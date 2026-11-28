import type { NextRequest } from "next/server";
import { DEFAULT_MODEL, GeminiError, generateItinerary } from "../../../lib/gemini";
import { LIMITS, parsePlanRequest, ValidationError, type PlanRequest } from "../../../lib/planner";
import { createRateLimiter } from "../../../lib/rate-limit";

export const maxDuration = 60;

const perClient = createRateLimiter({ limit: 5, windowMs: 60_000 });
const overall = createRateLimiter({ limit: 30, windowMs: 60_000 });

function failure(status: number, error: string, headers: Record<string, string> = {}) {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(request: NextRequest) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return failure(415, "Envía la solicitud en formato JSON.");
  if (Number(request.headers.get("content-length") ?? 0) > LIMITS.bodyBytes) return failure(413, "La solicitud es demasiado grande.");

  let plan: PlanRequest;
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > LIMITS.bodyBytes) return failure(413, "La solicitud es demasiado grande.");
    plan = parsePlanRequest(JSON.parse(raw));
  } catch (error) {
    return failure(400, error instanceof ValidationError ? error.message : "El JSON no es válido.");
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return failure(503, "El planificador con IA todavía no está configurado en este entorno.");

  // x-forwarded-for lo fija el proxy de alojamiento (p. ej. Vercel); sin proxy no es fiable y queda el límite global.
  const client = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "desconocido";
  for (const result of [perClient(client), overall("total")]) {
    if (!result.allowed) return failure(429, "Hay demasiadas solicitudes. Espera un momento y reintenta.", { "Retry-After": String(result.retryAfterSeconds) });
  }

  try {
    const itinerary = await generateItinerary(plan, { apiKey, model: process.env.GEMINI_MODEL || DEFAULT_MODEL });
    return Response.json({ itinerary }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Planificador:", error instanceof GeminiError ? `${error.kind} · ${error.message}` : error);
    const kind = error instanceof GeminiError ? error.kind : "upstream";
    if (kind === "quota") return failure(429, "El servicio de IA alcanzó su cuota. Inténtalo más tarde.");
    if (kind === "timeout") return failure(504, "La IA tardó demasiado. Reintenta con menos días.");
    if (kind === "invalid") return failure(502, "La IA devolvió una respuesta que no pudimos validar. Reintenta.");
    return failure(502, "El servicio de IA no está disponible en este momento.");
  }
}

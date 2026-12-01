import { buildGeminiRequest, parseItinerary, type Itinerary, type PlanRequest } from "./planner.ts";

export const DEFAULT_MODEL = "gemini-3.8-flash";

export class GeminiError extends Error {
  name = "GeminiError";
  kind: "quota" | "timeout" | "upstream" | "invalid";
  constructor(kind: GeminiError["kind"], message: string) {
    super(message);
    this.kind = kind;
  }
}

export async function generateItinerary(
  request: PlanRequest,
  { apiKey, model = DEFAULT_MODEL, fetcher = fetch, timeoutMs = 50_000 }: { apiKey: string; model?: string; fetcher?: typeof fetch; timeoutMs?: number },
): Promise<Itinerary> {
  let response: Response;
  let payload: unknown;
  try {
    response = await fetcher(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      // La clave viaja en un encabezado para que no aparezca en URLs ni registros.
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify(buildGeminiRequest(request)),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 500);
      throw new GeminiError(response.status === 429 ? "quota" : "upstream", `Gemini respondió ${response.status}: ${detail}`);
    }
    payload = await response.json();
  } catch (error) {
    if (error instanceof GeminiError) throw error;
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    throw new GeminiError(timedOut ? "timeout" : "upstream", timedOut ? "Gemini superó el tiempo de espera." : "No se pudo conectar con Gemini.");
  }

  const candidate = (payload as { candidates?: { finishReason?: string; content?: { parts?: { text?: string; thought?: boolean }[] } }[] })?.candidates?.[0];
  const output = candidate?.content?.parts?.filter((part) => !part.thought).map((part) => part.text ?? "").join("");
  if (!output || (candidate?.finishReason && candidate.finishReason !== "STOP")) {
    throw new GeminiError("invalid", `Respuesta incompleta o bloqueada (${candidate?.finishReason ?? "sin candidato"}).`);
  }
  try {
    return parseItinerary(JSON.parse(output), request.input.days);
  } catch (error) {
    throw new GeminiError("invalid", error instanceof Error ? error.message : "JSON no válido.");
  }
}

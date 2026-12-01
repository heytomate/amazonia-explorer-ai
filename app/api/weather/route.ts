import type { NextRequest } from "next/server";
import { getDestination } from "../../../lib/destinations";
import { TIMEZONE, WEATHER_SOURCE, type WeatherResponse } from "../../../lib/weather";
import { getCachedForecast } from "../../../lib/weather-cache";

function failure(status: number, error: string) {
  return Response.json({ error }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(request: NextRequest) {
  // Solo se acepta un slug del catálogo: el cliente nunca elige coordenadas ni URL.
  const slug = request.nextUrl.searchParams.get("destination");
  if (!slug) return failure(400, "Indica un destino.");
  const destination = getDestination(slug);
  if (!destination) return failure(404, "Destino no encontrado.");
  const { coordinates } = destination;
  if (!coordinates) return failure(422, "Este destino aún no tiene un punto de referencia verificado.");

  try {
    const forecast = await getCachedForecast(coordinates.latitude, coordinates.longitude);
    const body: WeatherResponse = {
      ...forecast,
      destination: { slug, name: destination.name, reference: coordinates.reference, coordinatesSource: coordinates.source },
      timezone: TIMEZONE,
      units: { temperature: "°C", humidity: "%", precipitation: "mm", windSpeed: "km/h" },
      source: WEATHER_SOURCE,
    };
    return Response.json(body);
  } catch (error) {
    console.error("No se pudo obtener el pronóstico", slug, error);
    return failure(502, "El servicio meteorológico no está disponible en este momento.");
  }
}

import type { Coordinates } from "./destinations";

export const WEATHER_SOURCE = { name: "Open-Meteo", url: "https://open-meteo.com/", license: "CC BY 4.0" } as const;
export const TIMEZONE = "America/Lima";

export type CurrentWeather = {
  time: string;
  temperature: number;
  humidity: number;
  precipitation: number;
  windSpeed: number;
  weatherCode: number;
};
export type HourlyForecast = {
  time: string;
  temperature: number;
  precipitationProbability: number | null;
  precipitation: number;
  weatherCode: number;
};
export type DailyForecast = {
  date: string;
  weatherCode: number;
  temperatureMax: number;
  temperatureMin: number;
  precipitation: number;
  precipitationProbability: number | null;
  sunrise: string;
  sunset: string;
  uvIndexMax: number | null;
};
/** Las horas son locales de Perú (sin sufijo de zona); fetchedAt es ISO en UTC. */
export type Forecast = {
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  fetchedAt: string;
};
export type WeatherResponse = Forecast & {
  destination: { slug: string; name: string; reference: string; coordinatesSource: Coordinates["source"] };
  timezone: typeof TIMEZONE;
  units: { temperature: "°C"; humidity: "%"; precipitation: "mm"; windSpeed: "km/h" };
  source: typeof WEATHER_SOURCE;
};

const conditions: Record<number, string> = {
  0: "Despejado", 1: "Mayormente despejado", 2: "Parcialmente nublado", 3: "Nublado",
  45: "Niebla", 48: "Niebla con escarcha",
  51: "Llovizna ligera", 53: "Llovizna", 55: "Llovizna intensa", 56: "Llovizna helada", 57: "Llovizna helada intensa",
  61: "Lluvia ligera", 63: "Lluvia", 65: "Lluvia intensa", 66: "Lluvia helada", 67: "Lluvia helada intensa",
  71: "Nevada ligera", 73: "Nevada", 75: "Nevada intensa", 77: "Granos de nieve",
  80: "Chubascos ligeros", 81: "Chubascos", 82: "Chubascos intensos", 85: "Chubascos de nieve", 86: "Chubascos de nieve intensos",
  95: "Tormenta", 96: "Tormenta con granizo", 99: "Tormenta con granizo intenso",
};
export type ConditionKind = "clear" | "partly" | "cloudy" | "fog" | "rain" | "snow" | "storm" | "unknown";

export function describeWeather(code: number): { label: string; kind: ConditionKind } {
  const label = conditions[code];
  if (!label) return { label: "Condición no disponible", kind: "unknown" };
  const kind: ConditionKind = code <= 1 ? "clear" : code === 2 ? "partly" : code === 3 ? "cloudy" : code < 50 ? "fog" :
    code >= 95 ? "storm" : (code >= 71 && code <= 77) || code === 85 || code === 86 ? "snow" : "rain";
  return { label, kind };
}

/** Categorías del índice UV según la OMS, sobre el valor redondeado. */
export function describeUv(index: number) {
  const value = Math.round(index);
  return value <= 2 ? "Bajo" : value <= 5 ? "Moderado" : value <= 7 ? "Alto" : value <= 10 ? "Muy alto" : "Extremo";
}

const periods = ["Madrugada", "Mañana", "Tarde", "Noche"] as const;
export type DayPart = {
  date: string;
  period: (typeof periods)[number];
  from: string;
  to: string;
  temperatureMax: number;
  precipitationProbability: number | null;
  weatherCode: number;
};

/** Agrupa horas consecutivas en bloques de 6 h sin mezclar días. La condición es la más severa del bloque. */
export function summarizeDayParts(hours: HourlyForecast[], limit = 4): DayPart[] {
  const parts: DayPart[] = [];
  for (const hour of hours) {
    const date = hour.time.slice(0, 10);
    const period = periods[Math.floor(Number(hour.time.slice(11, 13)) / 6)];
    const part = parts.at(-1);
    if (part && part.date === date && part.period === period) {
      part.to = hour.time;
      part.temperatureMax = Math.max(part.temperatureMax, hour.temperature);
      part.weatherCode = Math.max(part.weatherCode, hour.weatherCode);
      if (hour.precipitationProbability !== null) part.precipitationProbability = Math.max(part.precipitationProbability ?? 0, hour.precipitationProbability);
    } else {
      if (parts.length === limit) break;
      parts.push({ date, period, from: hour.time, to: hour.time, temperatureMax: hour.temperature, precipitationProbability: hour.precipitationProbability, weatherCode: hour.weatherCode });
    }
  }
  return parts;
}

export function buildForecastUrl({ latitude, longitude }: Pick<Coordinates, "latitude" | "longitude">) {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m",
    hourly: "temperature_2m,precipitation_probability,precipitation,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,sunrise,sunset,uv_index_max",
    temperature_unit: "celsius",
    wind_speed_unit: "kmh",
    precipitation_unit: "mm",
    timezone: TIMEZONE,
    forecast_days: "7",
    forecast_hours: "24",
  }).toString();
  return url.toString();
}

function invalid(field: string): never {
  throw new Error(`Respuesta meteorológica inválida: ${field}`);
}
function record(value: unknown, field: string): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : invalid(field);
}
function number(value: unknown, field: string): number {
  return typeof value === "number" && Number.isFinite(value) ? value : invalid(field);
}
function text(value: unknown, field: string): string {
  return typeof value === "string" && value ? value : invalid(field);
}
/** La probabilidad de lluvia puede no venir; nunca se sustituye por cero. */
function optionalNumber(value: unknown, field: string) {
  return value === null ? null : number(value, field);
}
function series(block: Record<string, unknown>, keys: string[], name: string) {
  const time = block.time;
  if (!Array.isArray(time) || time.length === 0) invalid(`${name}.time`);
  for (const key of keys) {
    const values = block[key];
    if (!Array.isArray(values) || values.length !== time.length) invalid(`${name}.${key}`);
  }
  return { length: time.length, at: (key: string, i: number) => (block[key] as unknown[])[i] };
}

export function normalizeForecast(payload: unknown, fetchedAt: string): Forecast {
  const root = record(payload, "raíz");
  const current = record(root.current, "current");
  const hourly = series(record(root.hourly, "hourly"), ["temperature_2m", "precipitation_probability", "precipitation", "weather_code"], "hourly");
  const daily = series(record(root.daily, "daily"), ["weather_code", "temperature_2m_max", "temperature_2m_min", "precipitation_sum", "precipitation_probability_max", "sunrise", "sunset", "uv_index_max"], "daily");
  return {
    fetchedAt,
    current: {
      time: text(current.time, "current.time"),
      temperature: number(current.temperature_2m, "current.temperature_2m"),
      humidity: number(current.relative_humidity_2m, "current.relative_humidity_2m"),
      precipitation: number(current.precipitation, "current.precipitation"),
      windSpeed: number(current.wind_speed_10m, "current.wind_speed_10m"),
      weatherCode: number(current.weather_code, "current.weather_code"),
    },
    hourly: Array.from({ length: hourly.length }, (_, i) => ({
      time: text(hourly.at("time", i), "hourly.time"),
      temperature: number(hourly.at("temperature_2m", i), "hourly.temperature_2m"),
      precipitationProbability: optionalNumber(hourly.at("precipitation_probability", i), "hourly.precipitation_probability"),
      precipitation: number(hourly.at("precipitation", i), "hourly.precipitation"),
      weatherCode: number(hourly.at("weather_code", i), "hourly.weather_code"),
    })),
    daily: Array.from({ length: daily.length }, (_, i) => ({
      date: text(daily.at("time", i), "daily.time"),
      weatherCode: number(daily.at("weather_code", i), "daily.weather_code"),
      temperatureMax: number(daily.at("temperature_2m_max", i), "daily.temperature_2m_max"),
      temperatureMin: number(daily.at("temperature_2m_min", i), "daily.temperature_2m_min"),
      precipitation: number(daily.at("precipitation_sum", i), "daily.precipitation_sum"),
      precipitationProbability: optionalNumber(daily.at("precipitation_probability_max", i), "daily.precipitation_probability_max"),
      sunrise: text(daily.at("sunrise", i), "daily.sunrise"),
      sunset: text(daily.at("sunset", i), "daily.sunset"),
      uvIndexMax: optionalNumber(daily.at("uv_index_max", i), "daily.uv_index_max"),
    })),
  };
}

export async function fetchForecast(
  coordinates: Pick<Coordinates, "latitude" | "longitude">,
  { fetcher = fetch, timeoutMs = 8000 }: { fetcher?: typeof fetch; timeoutMs?: number } = {},
) {
  const response = await fetcher(buildForecastUrl(coordinates), { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new Error(`Open-Meteo respondió ${response.status}`);
  return normalizeForecast(await response.json(), new Date().toISOString());
}

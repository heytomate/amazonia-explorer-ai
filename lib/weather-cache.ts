import { cacheLife } from "next/cache";
import { fetchForecast } from "./weather";

/** Comparte el pronóstico 10 minutos para no agotar la cuota gratuita. Los fallos no se guardan. */
export async function getCachedForecast(latitude: number, longitude: number) {
  "use cache";
  cacheLife({ stale: 300, revalidate: 600, expire: 1800 });
  return fetchForecast({ latitude, longitude });
}

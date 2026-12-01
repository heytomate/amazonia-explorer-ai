"use client";

import { useCallback, useEffect, useState } from "react";
import type { WeatherResponse } from "../../lib/weather";

type Result = { key: string; data?: WeatherResponse; error?: string };

export function useWeather(slug: string) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result>();
  const key = `${slug}:${attempt}`;

  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]);
    fetch(`/api/weather?destination=${encodeURIComponent(slug)}`, { signal })
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(typeof body.error === "string" ? body.error : "");
        setResult({ key, data: body as WeatherResponse });
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        const message = error instanceof Error && error.name === "Error" ? error.message : "";
        setResult({ key, error: message || "No pudimos consultar el clima. Revisa tu conexión." });
      });
    return () => controller.abort();
  }, [slug, key]);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);
  // Un resultado de otra consulta se trata como carga: nunca se muestran datos de otro destino.
  const current = result?.key === key ? result : undefined;
  return { data: current?.data, error: current?.error, loading: !current, retry };
}

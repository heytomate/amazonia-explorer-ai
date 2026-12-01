"use client";

import Link from "next/link";
import { describeWeather } from "../../lib/weather";
import { formatLocalDateTime, formatNumber, formatProbability } from "./weather-format";
import { WeatherIcon } from "./weather-icon";
import { WeatherError, WeatherLoading } from "./weather-states";
import { useWeather } from "./use-weather";

export function WeatherSummary({ slug }: { slug: string }) {
  const { data, error, loading, retry } = useWeather(slug);
  if (loading) return <WeatherLoading/>;
  if (error || !data) return <WeatherError message={error ?? "Sin datos."} onRetry={retry}/>;
  const condition = describeWeather(data.current.weatherCode);
  const today = data.daily[0];
  return <div className="mt-4">
    <p className="flex flex-wrap items-center gap-x-5 gap-y-2"><span className="data text-6xl font-semibold text-heat">{formatNumber(data.current.temperature)}°C</span><span className="flex items-center gap-3 text-lg font-semibold"><WeatherIcon kind={condition.kind} size={56}/>{condition.label}</span></p>
    {today && <p className="data mt-3">Hoy: mín. {formatNumber(today.temperatureMin)} °C · máx. {formatNumber(today.temperatureMax)} °C <span className="inline-block text-rain">· Prob. de lluvia: {formatProbability(today.precipitationProbability).toLowerCase()}</span></p>}
    <p className="mt-3 text-sm text-muted-foreground">Estimación de modelo, {formatLocalDateTime(data.current.time)} (hora de Perú). Referencia: {data.destination.reference}. Fuente: <a className="underline underline-offset-4" href={data.source.url} target="_blank" rel="noopener noreferrer">{data.source.name}</a> (CC BY 4.0).</p>
    <Link href={`/weather?destination=${slug}`} className="nav-link mt-2 font-medium text-primary underline underline-offset-4">Ver pronóstico completo</Link>
  </div>;
}

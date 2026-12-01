"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { destinations, getDestination } from "../../lib/destinations";
import { describeUv, describeWeather, summarizeDayParts, type DailyForecast, type WeatherResponse } from "../../lib/weather";
import { PhotoCredit } from "../components/photo-credit";
import { TemperatureChart } from "../components/temperature-chart";
import { formatDay, formatFetchedAt, formatHour, formatLocalDateTime, formatNumber, formatProbability } from "../components/weather-format";
import { WeatherIcon } from "../components/weather-icon";
import { WeatherError, WeatherLoading } from "../components/weather-states";
import { useWeather } from "../components/use-weather";

const available = destinations.filter((destination) => destination.coordinates);
const unavailable = destinations.filter((destination) => !destination.coordinates);

export function WeatherPanel() {
  const router = useRouter();
  const requested = useSearchParams().get("destination");
  const selected = available.find((destination) => destination.slug === requested) ?? available[0];
  const ignored = requested !== null && requested !== selected.slug;

  return <>
    <div className="mt-8 border-y border-border py-5">
      <label htmlFor="weather-destination" className="eyebrow block">Localidad o destino</label>
      <select id="weather-destination" value={selected.slug} onChange={(event) => router.replace(`/weather?destination=${event.target.value}`, { scroll: false })} className="mt-2 min-h-12 w-full max-w-xl border border-border bg-surface px-4 text-foreground">
        {available.map((destination) => <option key={destination.slug} value={destination.slug}>{destination.name}</option>)}
      </select>
      <p className="mt-3 text-sm text-muted-foreground">Sin clima por ahora, porque falta un punto de referencia verificado: {unavailable.map((destination) => destination.name).join(" y ")}.</p>
      {ignored && <p role="status" className="mt-3 text-sm font-medium">El destino solicitado no tiene clima disponible. Mostramos {selected.name}.</p>}
    </div>
    <Forecast key={selected.slug} slug={selected.slug}/>
  </>;
}

function Forecast({ slug }: { slug: string }) {
  const { data, error, loading, retry } = useWeather(slug);
  return <div className="mt-8" aria-busy={loading}>
    {loading && <WeatherLoading/>}
    {error && <WeatherError message={error} onRetry={retry}/>}
    {data && <ForecastData data={data} onRefresh={retry}/>}
  </div>;
}

function ForecastData({ data, onRefresh }: { data: WeatherResponse; onRefresh: () => void }) {
  const { current, destination } = data;
  const condition = describeWeather(current.weatherCode);
  const photo = getDestination(destination.slug)?.photo;
  const today = data.daily[0];
  const weekMin = Math.min(...data.daily.map((day) => day.temperatureMin));
  const weekRange = Math.max(Math.max(...data.daily.map((day) => day.temperatureMax)) - weekMin, 1);
  const cell = "border-b border-border px-2 py-3 text-right";
  return <>
    <p role="status" className="sr-only">Pronóstico de {destination.name} actualizado.</p>
    <div className="swiss-grid !gap-0 border border-border">
      {photo ? <figure className="planner-module flex flex-col bg-surface">
        <div className="relative min-h-64 flex-1 md:min-h-96"><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 66vw, 100vw" loading="eager" className="object-cover"/></div>
        <PhotoCredit photo={photo} className="border-t border-border text-muted-foreground"/>
      </figure> : <p className="planner-module flex min-h-40 items-center bg-surface p-6 text-muted-foreground">Aún no tenemos una fotografía con licencia de {destination.name}.</p>}
      <section aria-labelledby="current-title" className="forest weather-module flex flex-col justify-between gap-6 p-5 md:p-8">
        <div>
          <h2 id="current-title" className="eyebrow">Ahora · {destination.name}</h2>
          <p className="data mt-4 text-7xl font-semibold tracking-tighter text-accent">{formatNumber(current.temperature)}°C</p>
          <p className="mt-3 flex items-center gap-4 text-2xl font-semibold"><WeatherIcon kind={condition.kind} size={64}/>{condition.label}</p>
          {today && <p className="data mt-4">Hoy: mín. {formatNumber(today.temperatureMin)} °C · máx. {formatNumber(today.temperatureMax)} °C</p>}
        </div>
        <dl>
          {[["Humedad", `${formatNumber(current.humidity)} %`], ["Precipitación reciente", `${formatNumber(current.precipitation)} mm`], ["Viento", `${formatNumber(current.windSpeed)} km/h`]].map(([term, value]) => <div key={term} className="flex justify-between gap-4 border-t border-border/40 py-3"><dt>{term}</dt><dd className="data font-medium">{value}</dd></div>)}
        </dl>
        <p className="text-sm text-muted-foreground">Estimación de un modelo para las {formatLocalDateTime(current.time)} (hora de Perú). No es una medición de una estación en el lugar.</p>
      </section>
    </div>

    <section aria-labelledby="parts-title" className="mt-12">
      <h2 id="parts-title" className="section-title">Cómo vienen las próximas horas</h2>
      <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4">
        {summarizeDayParts(data.hourly).map((part) => {
          const partCondition = describeWeather(part.weatherCode);
          return <li key={part.from} className="border-t-4 border-primary pt-3">
            <h3 className="text-lg font-bold">{part.period}</h3>
            <p className="data text-xs text-muted-foreground"><span className="inline-block first-letter:uppercase">{formatDay(part.date)}</span> · {formatHour(part.from)}{part.to !== part.from && `–${formatHour(part.to)}`}</p>
            <div className="mt-3 text-primary"><WeatherIcon kind={partCondition.kind} size={56}/></div>
            <p className="data mt-3 text-3xl font-semibold text-heat">{formatNumber(part.temperatureMax)}°</p>
            <p className="font-medium">{partCondition.label}</p>
            <p className="data mt-1 text-sm text-rain">Lluvia: {formatProbability(part.precipitationProbability).toLowerCase()}</p>
          </li>;
        })}
      </ol>
      <p className="mt-4 text-sm text-muted-foreground">En cada bloque: temperatura y probabilidad de lluvia máximas, y la condición más severa.</p>
    </section>

    <div className="swiss-grid mt-12">
      <section aria-labelledby="hourly-title" className="planner-module border-t border-border pt-5">
        <h2 id="hourly-title" className="section-title">Pronóstico por hora</h2>
        <TemperatureChart hours={data.hourly}/>
        <details className="mt-5">
          <summary className="min-h-11 cursor-pointer py-3 font-medium underline underline-offset-4">Ver tabla por hora</summary>
          <div className="max-h-96 overflow-auto" tabIndex={0} role="region" aria-label="Tabla del pronóstico por hora">
            <table className="w-full text-sm">
              <thead><tr><th scope="col" className="border-b-2 border-border px-2 py-2 text-left">Hora</th><th scope="col" className="border-b-2 border-border px-2 py-2 text-right">Temp. (°C)</th><th scope="col" className="border-b-2 border-border px-2 py-2 text-right">Prob. lluvia</th><th scope="col" className="border-b-2 border-border px-2 py-2 text-right">Lluvia (mm)</th></tr></thead>
              <tbody className="data">{data.hourly.map((hour) => <tr key={hour.time}><th scope="row" className="border-b border-border px-2 py-3 text-left font-normal">{formatHour(hour.time)}</th><td className={cell}>{formatNumber(hour.temperature)}</td><td className={cell}>{formatProbability(hour.precipitationProbability)}</td><td className={cell}>{formatNumber(hour.precipitation)}</td></tr>)}</tbody>
            </table>
          </div>
        </details>
      </section>
      <aside className="weather-module border-t border-border pt-5">
        {today && <SunPanel day={today}/>}
        <h2 className="mt-8 text-xl font-semibold">Consejos para prepararte</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Lleva protección para la lluvia aunque el pronóstico cambie.</li>
          <li>Prevé agua y protección solar.</li>
          <li>Antes de salir, confirma las condiciones de ríos, caminos y visitas con operadores y autoridades locales.</li>
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">Consejos generales. El pronóstico no confirma que una actividad sea segura.</p>
      </aside>
    </div>

    <section aria-labelledby="daily-title" className="mt-12 border-t border-border pt-5">
      <h2 id="daily-title" className="section-title">Próximos {data.daily.length} días</h2>
      <p className="mt-2 text-sm text-muted-foreground">Las barras comparan el rango de temperatura, de mínima a máxima, dentro de la semana.</p>
      <ul className="mt-5 border-t-2 border-border">
        {data.daily.map((day) => {
          const dayCondition = describeWeather(day.weatherCode);
          return <li key={day.date} className="grid gap-x-6 gap-y-2 border-b border-border py-4 md:grid-cols-2 md:items-center lg:grid-cols-[8rem_13rem_minmax(0,1fr)_16rem]">
            <h3 className="font-semibold first-letter:uppercase"><time dateTime={day.date}>{formatDay(day.date)}</time></h3>
            <p className="flex items-center gap-3 text-primary"><WeatherIcon kind={dayCondition.kind} size={36}/>{dayCondition.label}</p>
            <div className="data flex items-center gap-3 text-sm">
              <span><span className="sr-only">Mínima </span>{formatNumber(day.temperatureMin)}°</span>
              <span aria-hidden="true" className="relative h-2 flex-1 bg-muted/25"><span className="absolute inset-y-0 bg-heat" style={{ left: `${((day.temperatureMin - weekMin) / weekRange) * 100}%`, width: `${((day.temperatureMax - day.temperatureMin) / weekRange) * 100}%` }}/></span>
              <span className="font-semibold"><span className="sr-only">Máxima </span>{formatNumber(day.temperatureMax)}°C</span>
            </div>
            <p className="data text-sm text-rain">Lluvia {formatNumber(day.precipitation)} mm · Prob. {formatProbability(day.precipitationProbability).toLowerCase()}</p>
          </li>;
        })}
      </ul>
    </section>

    <section aria-label="Fuente y actualización" className="mt-8 text-sm text-muted-foreground">
      <p>Datos meteorológicos: <a className="underline underline-offset-4" href={data.source.url} target="_blank" rel="noopener noreferrer">{data.source.name}</a> (<a className="underline underline-offset-4" href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener noreferrer">{data.source.license}</a>), presentados con traducción y redondeo. Consulta: {formatFetchedAt(data.fetchedAt)} (hora de Perú).</p>
      <p className="mt-2">Punto de referencia: {destination.reference} (<a className="underline underline-offset-4" href={destination.coordinatesSource.url} target="_blank" rel="noopener noreferrer">{destination.coordinatesSource.name}</a>). Puede no coincidir con la entrada ni con las condiciones exactas del atractivo.</p>
      <p className="mt-3"><Link className="nav-link font-medium text-foreground underline underline-offset-4" href={`/planner?destino=${destination.slug}`}>Planificar un viaje a {destination.name}</Link></p>
      <button type="button" onClick={onRefresh} className="mt-4 min-h-11 border border-border bg-surface px-4 font-medium text-foreground hover:bg-background">Actualizar</button>
    </section>
  </>;
}

function SunPanel({ day }: { day: DailyForecast }) {
  return <section aria-labelledby="sun-title" className="forest p-5">
    <h2 id="sun-title" className="text-xl font-semibold">Sol de hoy</h2>
    <svg aria-hidden="true" viewBox="0 0 200 100" className="mt-4 block w-full text-sun" fill="none">
      <path d="M20 88a80 80 0 0 1 160 0" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5"/>
      <path d="M0 88h200" stroke="currentColor"/>
      <path d="M82 88a18 18 0 0 1 36 0Z" fill="currentColor"/>
    </svg>
    <dl className="mt-3 flex justify-between gap-4">
      <div><dt className="eyebrow">Amanecer</dt><dd className="data text-2xl font-semibold">{formatHour(day.sunrise)}</dd></div>
      <div className="text-right"><dt className="eyebrow">Atardecer</dt><dd className="data text-2xl font-semibold">{formatHour(day.sunset)}</dd></div>
    </dl>
    <p className="mt-4 border-t border-border/40 pt-3">Índice UV máximo: {day.uvIndexMax === null ? "sin dato" : <strong className="data text-sun">{formatNumber(day.uvIndexMax)} · {describeUv(day.uvIndexMax)}</strong>}</p>
  </section>;
}

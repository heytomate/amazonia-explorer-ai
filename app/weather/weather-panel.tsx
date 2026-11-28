"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { destinations } from "../../lib/destinations";
import { describeWeather, type WeatherResponse } from "../../lib/weather";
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
  const cell = "border-b border-border px-2 py-3 text-right";
  return <>
    <p role="status" className="sr-only">Pronóstico de {destination.name} actualizado.</p>
    <div className="swiss-grid">
      <section aria-labelledby="current-title" className="planner-module border border-border bg-surface p-5 md:p-8">
        <h2 id="current-title" className="eyebrow">Ahora · {destination.name}</h2>
        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="data text-7xl font-semibold tracking-tighter text-primary md:text-8xl">{formatNumber(current.temperature)}°C</p>
          <p className="flex items-center gap-3 text-xl font-semibold"><WeatherIcon kind={condition.kind} size={48}/>{condition.label}</p>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Estimación de un modelo para las {formatLocalDateTime(current.time)} (hora de Perú). No es una medición de una estación en el lugar.</p>
      </section>
      <section aria-labelledby="details-title" className="weather-module border-t border-border pt-4">
        <h2 id="details-title" className="text-xl font-semibold">Detalles actuales</h2>
        <dl className="mt-3">
          {[["Humedad", `${formatNumber(current.humidity)} %`], ["Precipitación reciente", `${formatNumber(current.precipitation)} mm`], ["Viento", `${formatNumber(current.windSpeed)} km/h`]].map(([term, value]) => <div key={term} className="flex justify-between gap-4 border-b border-border py-3"><dt>{term}</dt><dd className="data font-medium">{value}</dd></div>)}
        </dl>
      </section>
    </div>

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
        <h2 className="text-xl font-semibold">Consejos para prepararte</h2>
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
      <ul className="mt-5 border-t-2 border-border">
        {data.daily.map((day) => {
          const dayCondition = describeWeather(day.weatherCode);
          return <li key={day.date} className="grid gap-x-6 gap-y-2 border-b border-border py-4 md:grid-cols-2 md:items-center lg:grid-cols-[10rem_minmax(0,1fr)_17rem_17rem]">
            <h3 className="font-semibold first-letter:uppercase"><time dateTime={day.date}>{formatDay(day.date)}</time></h3>
            <p className="flex items-center gap-3"><WeatherIcon kind={dayCondition.kind}/>{dayCondition.label}</p>
            <p className="data text-sm">Mín. {formatNumber(day.temperatureMin)} °C · Máx. {formatNumber(day.temperatureMax)} °C</p>
            <p className="data text-sm">Lluvia {formatNumber(day.precipitation)} mm · Prob. {formatProbability(day.precipitationProbability).toLowerCase()}</p>
          </li>;
        })}
      </ul>
    </section>

    <section aria-label="Fuente y actualización" className="mt-8 text-sm text-muted-foreground">
      <p>Datos meteorológicos: <a className="underline underline-offset-4" href={data.source.url} target="_blank" rel="noopener noreferrer">{data.source.name}</a> (<a className="underline underline-offset-4" href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener noreferrer">{data.source.license}</a>), presentados con traducción y redondeo. Consulta: {formatFetchedAt(data.fetchedAt)} (hora de Perú).</p>
      <p className="mt-2">Punto de referencia: {destination.reference} (<a className="underline underline-offset-4" href={destination.coordinatesSource.url} target="_blank" rel="noopener noreferrer">{destination.coordinatesSource.name}</a>). Puede no coincidir con la entrada ni con las condiciones exactas del atractivo.</p>
      <button type="button" onClick={onRefresh} className="mt-4 min-h-11 border border-border bg-surface px-4 font-medium text-foreground hover:bg-background">Actualizar</button>
    </section>
  </>;
}

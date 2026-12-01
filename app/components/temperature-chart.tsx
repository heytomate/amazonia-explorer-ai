"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { describeWeather, type HourlyForecast } from "../../lib/weather";
import { formatHour, formatNumber, formatProbability } from "./weather-format";

export function TemperatureChart({ hours }: { hours: HourlyForecast[] }) {
  const [active, setActive] = useState(0);
  const temperatures = hours.map((hour) => hour.temperature);
  const lowest = Math.min(...temperatures);
  const highest = Math.max(...temperatures);
  const floor = Math.floor((lowest - 1) / 2) * 2;
  const ceiling = Math.max(Math.ceil((highest + 1) / 2) * 2, floor + 4);
  const last = Math.max(hours.length - 1, 1);
  const x = (i: number) => (i / last) * 100;
  const y = (value: number) => ((ceiling - value) / (ceiling - floor)) * 100;
  const ticks = [ceiling, (ceiling + floor) / 2, floor];
  const index = Math.min(active, hours.length - 1);
  const selected = hours[index];
  const readout = `${formatHour(selected.time)} h: ${formatNumber(selected.temperature)} °C, ${describeWeather(selected.weatherCode).label.toLowerCase()}, probabilidad de lluvia ${formatProbability(selected.precipitationProbability).toLowerCase()}`;

  function point(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    setActive(Math.round(Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1) * last));
  }
  function move(event: KeyboardEvent) {
    const next = { ArrowLeft: index - 1, ArrowDown: index - 1, ArrowRight: index + 1, ArrowUp: index + 1, Home: 0, End: hours.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(Math.min(Math.max(next, 0), hours.length - 1));
  }

  return <figure className="mt-5">
    <figcaption className="text-sm text-muted-foreground">Temperatura en °C, hora de Perú. Entre {formatNumber(lowest)} y {formatNumber(highest)} °C en las próximas {hours.length} horas.</figcaption>
    <p className="data mt-4 min-h-12 border-l-2 border-primary pl-3 text-sm" aria-hidden="true">{readout}.</p>
    <div className="mt-4 grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2 pr-2">
      <div className="relative h-56" aria-hidden="true">
        {ticks.map((tick) => <span key={tick} className="data absolute right-0 -translate-y-1/2 text-xs text-muted-foreground" style={{ top: `${y(tick)}%` }}>{formatNumber(tick)}°</span>)}
      </div>
      <div role="slider" tabIndex={0} aria-label="Hora del gráfico de temperatura; usa las flechas" aria-valuemin={0} aria-valuemax={hours.length - 1} aria-valuenow={index} aria-valuetext={readout} onPointerMove={point} onPointerDown={point} onKeyDown={move} className="relative h-56 cursor-crosshair touch-pan-y">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
          {ticks.map((tick) => <line key={tick} x1="0" x2="100" y1={y(tick)} y2={y(tick)} stroke="var(--muted)" strokeOpacity=".45" vectorEffect="non-scaling-stroke"/>)}
          <line x1={x(index)} x2={x(index)} y1="0" y2="100" stroke="var(--control-border)" strokeDasharray="3 3" vectorEffect="non-scaling-stroke"/>
          <polygon points={`0,100 ${hours.map((hour, i) => `${x(i)},${y(hour.temperature)}`).join(" ")} 100,100`} fill="var(--heat)" fillOpacity=".1"/>
          <polyline points={hours.map((hour, i) => `${x(i)},${y(hour.temperature)}`).join(" ")} stroke="var(--heat)" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
        </svg>
        <span aria-hidden="true" className="rounded-badge absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 bg-heat outline-2 outline-surface" style={{ left: `${x(index)}%`, top: `${y(selected.temperature)}%` }}/>
      </div>
      <p aria-hidden="true" className="eyebrow col-start-2 mt-6 text-rain">Probabilidad de lluvia (0–100 %)</p>
      <div aria-hidden="true" className="relative mt-2 h-20">
        <span className="data absolute right-0 top-0 text-xs text-muted-foreground">100</span>
        <span className="data absolute bottom-0 right-0 text-xs text-muted-foreground">0</span>
      </div>
      <div aria-hidden="true" onPointerMove={point} onPointerDown={point} className="mt-2 flex h-20 touch-pan-y items-end gap-0.5 border-b border-border">
        {hours.map((hour, i) => <span key={hour.time} className={`flex-1 bg-rain ${i === index ? "" : "opacity-55"}`} style={{ height: `${hour.precipitationProbability ?? 0}%` }}/>)}
      </div>
      <div aria-hidden="true" className="data col-start-2 mt-2 flex justify-between text-xs text-muted-foreground">
        {[0, 0.25, 0.5, 0.75, 1].map((fraction) => <span key={fraction}>{formatHour(hours[Math.round(fraction * (hours.length - 1))].time)}</span>)}
      </div>
    </div>
  </figure>;
}

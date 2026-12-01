"use client";

import Form from "next/form";
import { useState, type KeyboardEvent } from "react";
import { categories, destinations } from "../../lib/destinations";

const tabs = [
  { id: "explore", label: "Destinos", icon: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" },
  { id: "weather", label: "Clima", icon: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z" },
  { id: "planner", label: "Planificador", icon: "M12 3l2 5.5L20 11l-6 2.5L12 19l-2-5.5L4 11l6-2.5L12 3Z" },
] as const;
type Tab = (typeof tabs)[number]["id"];

const field = "mt-1 min-h-12 w-full border bg-white px-3 text-base";

function Submit({ children }: { children: string }) {
  return <button type="submit" className="cta">{children}
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>
  </button>;
}

function Place({ name, label, only }: { name: string; label: string; only?: "weather" }) {
  const options = only ? destinations.filter((destination) => destination.coordinates) : destinations;
  return <label className="block text-sm font-semibold">{label}<select name={name} defaultValue="iquitos" className={field}>{options.map((destination) => <option key={destination.slug} value={destination.slug}>{destination.name}</option>)}</select></label>;
}

/** Cada pestaña envía a una función real mediante parámetros de la URL. */
export function TripFinder() {
  const [tab, setTab] = useState<Tab>("explore");
  function move(event: KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = tabs[(tabs.findIndex((item) => item.id === tab) + step + tabs.length) % tabs.length].id;
    setTab(next);
    document.getElementById(`tab-${next}`)?.focus();
  }
  return <>
    <div role="tablist" aria-label="¿Qué quieres hacer?" onKeyDown={move} className="flex flex-wrap gap-2">
      {tabs.map((item) => <button key={item.id} id={`tab-${item.id}`} type="button" role="tab" aria-selected={tab === item.id} aria-controls="finder-panel" tabIndex={tab === item.id ? 0 : -1} onClick={() => setTab(item.id)}
        className={`rounded-ui flex min-h-11 items-center gap-2 px-4 text-sm font-semibold ${tab === item.id ? "bg-white text-primary shadow-md" : "text-foreground hover:bg-white/60"}`}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={item.icon}/></svg>{item.label}
      </button>)}
    </div>
    <div id="finder-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="rounded-card mt-3 bg-white/70 p-3 text-left">
      {tab === "explore" && <Form key="explore" action="/explore" className="grid gap-3 md:grid-cols-[minmax(0,1fr)_14rem_auto] md:items-end">
        <label className="block text-sm font-semibold">¿Qué quieres descubrir?<input type="search" name="q" maxLength={100} placeholder="Lugar o interés" className={field}/></label>
        <label className="block text-sm font-semibold">Categoría<select name="categoria" defaultValue="" className={field}><option value="">Todas</option>{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>
        <Submit>Buscar</Submit>
      </Form>}
      {tab === "weather" && <Form key="weather" action="/weather" className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <Place name="destination" label="Localidad o destino" only="weather"/>
        <Submit>Consultar el clima</Submit>
      </Form>}
      {tab === "planner" && <Form key="planner" action="/planner" className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <Place name="destino" label="Destino de tu viaje"/>
        <Submit>Planificar con IA</Submit>
      </Form>}
    </div>
  </>;
}

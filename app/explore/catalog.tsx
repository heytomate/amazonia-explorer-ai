"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categories, filterDestinations, type Category } from "../../lib/destinations";
import { DestinationArt } from "../components/destination-art";

export function CatalogFromUrl() {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").slice(0, 100);
  const category = categories.find((item) => item === params.get("categoria")) ?? "Todos";
  return <Catalog key={JSON.stringify([query, category])} initialQuery={query} initialCategory={category}/>;
}

function Catalog({ initialQuery, initialCategory }: { initialQuery: string; initialCategory: Category | "Todos" }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<Category | "Todos">(initialCategory);
  const results = filterDestinations(query, category);
  const filters = ["Todos", ...categories] as const;
  return <>
    <div className="card grid gap-5 p-5 md:p-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
      <div>
      <label htmlFor="destination-search" className="eyebrow block">Buscar destinos</label>
      <input id="destination-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nombre, localidad o interés" className="mt-2 min-h-12 w-full max-w-xl border bg-surface px-4"/>
      </div>
      <fieldset>
        <legend className="eyebrow mb-2">Categoría</legend>
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className="chip">{item}</button>)}
        </div>
      </fieldset>
    </div>
    <p role="status" className="eyebrow my-6 text-muted-foreground">{results.length} {results.length === 1 ? "destino" : "destinos"}</p>
    {results.length === 0 ? <section className="card p-8 text-center"><h2 className="section-title">No encontramos destinos.</h2><p className="mt-3 text-muted-foreground">Prueba otro término o categoría.</p><button type="button" className="cta mt-6" onClick={() => { setQuery(""); setCategory("Todos"); }}>Limpiar filtros</button></section> :
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((destination) => <li key={destination.slug} className="card card-link flex min-w-0 flex-col">
          <DestinationArt destination={destination} flush/>
          <div className="flex flex-1 flex-col px-5 pt-4 pb-3">
          <p className="eyebrow text-primary">{destination.categories.join(" / ")}</p>
          <h2 className="mt-2 text-2xl font-bold"><Link href={`/destinations/${destination.slug}`} className="hover:underline underline-offset-4">{destination.name}</Link></h2>
          <p className="mt-1 text-sm text-muted-foreground">{destination.locality}</p>
          <p className="mt-3 leading-relaxed">{destination.description}</p>
          <Link href={`/destinations/${destination.slug}`} className="nav-link mt-auto gap-2 self-start pt-3 font-semibold text-primary" aria-label={`Ver ficha de ${destination.name}`}>Ver ficha <span aria-hidden="true">→</span></Link>
          </div>
        </li>)}
      </ul>}
  </>;
}

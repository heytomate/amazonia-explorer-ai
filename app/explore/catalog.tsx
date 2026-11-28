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
    <div className="grid gap-5 border-b border-border py-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
      <div>
      <label htmlFor="destination-search" className="eyebrow block">Buscar destinos</label>
      <input id="destination-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Nombre, localidad o interés" className="mt-2 min-h-12 w-full max-w-xl border border-border bg-surface px-4 text-foreground"/>
      </div>
      <fieldset>
        <legend className="eyebrow mb-2">Categoría</legend>
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-11 border px-3 text-sm font-medium ${category === item ? "border-border bg-accent text-accent-foreground" : "border-border bg-surface hover:bg-background"}`}>{item}</button>)}
        </div>
      </fieldset>
    </div>
    <p role="status" className="eyebrow my-6 text-muted-foreground">{results.length} {results.length === 1 ? "destino" : "destinos"}</p>
    {results.length === 0 ? <section className="border-b border-border py-8"><h2 className="section-title">No encontramos destinos.</h2><p className="mt-3 text-muted-foreground">Prueba otro término o categoría.</p><button type="button" className="cta mt-6" onClick={() => { setQuery(""); setCategory("Todos"); }}>Limpiar filtros</button></section> :
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((destination) => <li key={destination.slug} className="flex min-w-0 flex-col border-b-4 border-primary pb-4">
          <DestinationArt destination={destination}/>
          <p className="eyebrow mt-4 text-muted-foreground">{destination.categories.join(" / ")}</p>
          <h2 className="mt-2 text-2xl font-bold"><Link href={`/destinations/${destination.slug}`} className="hover:underline underline-offset-4">{destination.name}</Link></h2>
          <p className="mt-1 text-sm text-muted-foreground">{destination.locality}</p>
          <p className="mt-3 leading-relaxed">{destination.description}</p>
          <Link href={`/destinations/${destination.slug}`} className="nav-link mt-auto gap-2 self-start pt-3 font-semibold text-primary" aria-label={`Ver ficha de ${destination.name}`}>Ver ficha <span aria-hidden="true">↗</span></Link>
        </li>)}
      </ul>}
  </>;
}

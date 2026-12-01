import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "../components/page-hero";
import { CatalogFromUrl } from "./catalog";

export const metadata: Metadata = { title: "Explorar destinos | Amazonía Explorer AI", description: "Descubre destinos de Loreto y consulta sus fichas editoriales." };

export default function ExplorePage() {
  return <main id="main" className="flex-1">
    <PageHero eyebrow="Territorio · Loreto, Perú" title="Explora la Amazonía.">Encuentra destinos según tus intereses. Consulta sus fuentes y prepara tu visita con información de referencia.</PageHero>
    <div className="shell pb-10">
      <Suspense fallback={<p role="status" className="card eyebrow p-6 text-muted-foreground">Cargando catálogo…</p>}><CatalogFromUrl/></Suspense>
      <p className="mt-10 border-t border-border pt-4 text-sm text-muted-foreground">Las fichas no confirman apertura, disponibilidad ni precios actuales. Cada fotografía indica su autor y licencia; los destinos sin foto muestran una ilustración.</p>
    </div>
  </main>;
}

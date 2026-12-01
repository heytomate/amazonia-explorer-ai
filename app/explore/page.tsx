import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogFromUrl } from "./catalog";

export const metadata: Metadata = { title: "Explorar destinos | Amazonía Explorer AI", description: "Descubre destinos de Loreto y consulta sus fichas editoriales." };

export default function ExplorePage() {
  return <main id="main" className="flex-1">
    <header className="forest">
      <div className="shell py-10 md:py-16">
        <p className="eyebrow text-sun">Territorio · Loreto, Perú</p>
        <h1 className="editorial-title mt-4 text-accent">Explora la Amazonía.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Encuentra destinos según tus intereses. Consulta sus fuentes y prepara tu visita con información de referencia.</p>
      </div>
    </header>
    <div className="shell pb-10">
      <Suspense fallback={<p role="status" className="eyebrow my-8 text-muted-foreground">Cargando catálogo…</p>}><CatalogFromUrl/></Suspense>
      <p className="mt-10 border-t border-border pt-4 text-sm text-muted-foreground">Las fichas no confirman apertura, disponibilidad ni precios actuales. Cada fotografía indica su autor y licencia; los destinos sin foto muestran una ilustración.</p>
    </div>
  </main>;
}

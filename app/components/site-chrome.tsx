import Link from "next/link";
import { Suspense } from "react";
import { AccountLink } from "./account-link";

export function SiteHeader() {
  return <>
    <a href="#main" className="skip-link">Saltar al contenido</a>
    <header className="border-b border-border">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
        <Link href="/" className="flex min-h-11 flex-col justify-center leading-none" aria-label="Amazonía Explorer AI, inicio">
          <span className="text-3xl font-bold tracking-[-.07em]">amazonia.</span>
          <span className="eyebrow mt-1">Explorer / AI</span>
        </Link>
        <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-5 gap-y-0 text-sm font-medium">
          <Link className="nav-link" href="/explore">Explorar</Link>
          <Link className="nav-link" href="/weather">Clima</Link>
          <Link className="nav-link" href="/planner">Planificar con IA</Link>
          <Suspense fallback={<Link className="nav-link" href="/login">Ingresar</Link>}><AccountLink/></Suspense>
        </nav>
      </div>
    </header>
  </>;
}
export function SiteFooter() {
  return <footer className="border-t border-border">
    <div className="shell flex flex-wrap items-start justify-between gap-6 py-8">
      <div><p className="text-2xl font-bold tracking-tight">amazonia.</p><p className="mt-2 text-sm text-muted-foreground">Proyecto educativo en desarrollo · Loreto, Perú.</p></div>
      <p className="max-w-sm text-sm text-muted-foreground">Información editorial de referencia. Las propuestas de IA no están verificadas. No ofrece reservas ni pagos. Confirma las condiciones de visita con las fuentes oficiales.</p>
    </div>
  </footer>;
}

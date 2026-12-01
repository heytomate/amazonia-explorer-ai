import Link from "next/link";
import { Suspense } from "react";
import { AccountLink } from "./account-link";
import { ActiveNavLinks, NavLinks } from "./main-nav";

function Mark() {
  return <svg aria-hidden="true" width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="20" cy="20" r="17"/>
    <path d="M10 29C10 17 18 10 31 10c0 13-8 20-17 19M10 31l13-13"/>
  </svg>;
}

export function SiteHeader() {
  return <>
    <a href="#main" className="skip-link">Saltar al contenido</a>
    <header className="site-header">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
        <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="Amazonía Explorer AI, inicio">
          <Mark/>
          <span className="flex flex-col leading-none">
            <span className="text-2xl font-bold tracking-tight">amazonia.</span>
            <span className="mt-1 text-xs text-[#d3e4ff]">Explorer AI · Loreto, Perú</span>
          </span>
        </Link>
        <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-4 gap-y-0 text-sm font-medium md:gap-x-8">
          <Suspense fallback={<NavLinks/>}><ActiveNavLinks/></Suspense>
          <Suspense fallback={<Link className="nav-link" href="/login">Ingresar</Link>}><AccountLink/></Suspense>
        </nav>
      </div>
    </header>
  </>;
}
export function SiteFooter() {
  return <footer className="mt-auto bg-navy text-white">
    <div className="shell flex flex-wrap items-start justify-between gap-6 py-10">
      <div><p className="text-2xl font-bold tracking-tight">amazonia.</p><p className="mt-2 text-sm text-[#d3e4ff]">Proyecto educativo en desarrollo · Loreto, Perú.</p></div>
      <p className="max-w-sm text-sm text-[#d3e4ff]">Información editorial de referencia. Las propuestas de IA no están verificadas. No ofrece reservas ni pagos. Confirma las condiciones de visita con las fuentes oficiales.</p>
    </div>
  </footer>;
}

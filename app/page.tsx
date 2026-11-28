const destinations = [
  { name: "Iquitos", category: "Cultura / ciudad", number: "01" },
  { name: "Pacaya Samiria", category: "Naturaleza / biodiversidad", number: "02" },
  { name: "Quistococha", category: "Naturaleza / recreación", number: "03" },
  { name: "Nauta", category: "Cultura / ríos", number: "04" },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="shrink-0">{diagonal ? <path d="M5 19 19 5M5 5h14v14"/> : <path d="M3 12h17m-7-7 7 7-7 7"/>}</svg>;
}

function RiverIllustration() {
  return (
    <figure className="hero-art flex flex-col border border-border bg-primary">
      <svg viewBox="0 0 700 620" role="img" aria-label="Ilustración abstracta de un río entre bloques geométricos de selva" className="block h-auto w-full flex-1" preserveAspectRatio="xMidYMid meet">
        <rect width="700" height="620" fill="#183a2b"/>
        <path d="M0 0H280L180 160 0 210ZM700 620H460L575 455 700 390Z" fill="#79917b"/>
        <path d="M-25 580C125 460 390 620 435 443S170 339 202 202 470 130 512-25" stroke="#f4f3eb" strokeWidth="115" fill="none"/>
        <path d="M-25 580C125 460 390 620 435 443S170 339 202 202 470 130 512-25" stroke="#79917b" strokeWidth="2" fill="none" strokeDasharray="10 12"/>
        <circle cx="573" cy="150" r="74" fill="#d4f542"/>
        <g fill="none" stroke="#f4f3eb" opacity=".24">
          <path d="M20 290h100v100H20zm16 16h68v68H36zm508-18h136v136H544zm16 16h104v104H560z"/>
          <path d="M0 50h700M0 570h700M50 0v620M650 0v620" strokeDasharray="3 9"/>
        </g>
      </svg>
      <figcaption className="eyebrow flex flex-wrap justify-between gap-2 border-t border-border bg-background px-3 py-3 text-foreground"><span>01 / Amazonía peruana</span><span>Ilustración conceptual</span></figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <header className="border-b border-border">
        <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
          <a href="#main" className="flex min-h-11 flex-col justify-center leading-none" aria-label="Amazonía Explorer AI, inicio">
            <span className="text-3xl font-bold tracking-[-.07em]">amazonia.</span>
            <span className="eyebrow mt-1">Explorer / AI</span>
          </a>
          <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-x-5 gap-y-0 text-sm font-medium">
            <a className="nav-link" href="#explorar">Explorar</a>
            <a className="nav-link" href="#clima">Clima</a>
            <a className="nav-link" href="#planificador">Planificar con IA</a>
          </nav>
        </div>
      </header>
      <main id="main" className="shell flex-1">
        <section aria-labelledby="hero-title" className="swiss-grid pt-8 md:pt-12">
          <div className="hero-copy flex flex-col items-start justify-between gap-8 py-4 lg:py-10">
            <div className="eyebrow flex flex-wrap gap-3 text-muted-foreground"><span>Perú / Loreto</span><span aria-hidden="true">—</span><span>01 / Exploración</span></div>
            <div>
              <h1 id="hero-title" className="editorial-title text-primary">Explora lo<br className="hidden xl:block"/> indomable.</h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">Una nueva manera de descubrir la Amazonía. Naturaleza, cultura y tecnología para preparar tu próxima aventura.</p>
            </div>
            <a href="#explorar" className="cta">Explorar destinos <Arrow diagonal /></a>
          </div>
          <RiverIllustration />
        </section>

        <section id="explorar" aria-labelledby="explore-title" className="editorial-section scroll-mt-6 border-t border-border pt-6">
          <div className="swiss-grid">
            <div className="feature-left flex flex-col justify-between gap-8">
              <div>
                <p className="eyebrow text-muted-foreground">02 / Territorio</p>
                <h2 id="explore-title" className="section-title mt-3">Más allá del mapa.</h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">Desde la ciudad hasta la selva inundable, cada destino abre una perspectiva distinta del territorio amazónico.</p>
              </div>
              <p className="eyebrow text-muted-foreground">Selección editorial inicial / Loreto</p>
            </div>
            <div className="feature-right">
              <p className="eyebrow mb-3 text-muted-foreground">Destinos propuestos · fichas pendientes de verificación</p>
              <ul className="border-t border-border">
                {destinations.map((destination) => (
                  <li key={destination.number} className="flex items-center gap-4 border-b border-border py-4">
                    <span className="eyebrow text-muted-foreground">{destination.number}</span>
                    <div className="min-w-0 flex-1"><h3 className="text-xl font-semibold">{destination.name}</h3><p className="text-sm text-muted-foreground">{destination.category}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-label="Herramientas de exploración" className="editorial-section swiss-grid">
          <div id="clima" className="weather-module flex scroll-mt-6 flex-col justify-between gap-8 border border-border bg-primary p-6 text-primary-foreground md:p-8">
            <p className="eyebrow">03 / Clima</p>
            <div>
              <svg aria-hidden="true" width="56" height="56" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 29a9 9 0 0 1 12-9 12 12 0 0 1 22 5 7 7 0 0 1-1 14H16a8 8 0 0 1-8-10Z"/><path d="M12 4v5m-8 3 4 3m13-9-3 5"/></svg>
              <h2 className="section-title mt-5">Antes de salir.</h2>
              <p className="mt-4 leading-relaxed">Pronóstico, temperatura y lluvia para orientar tus decisiones de viaje.</p>
            </div>
            <p className="eyebrow border-t border-current pt-3">Integración meteorológica pendiente</p>
          </div>
          <div id="planificador" className="planner-module flex scroll-mt-6 flex-col justify-between gap-8 border border-border bg-surface p-6 md:p-8">
            <div className="flex items-center justify-between gap-4"><p className="eyebrow text-muted-foreground">04 / Inteligencia artificial</p><span className="bg-accent p-3 text-accent-foreground"><Arrow diagonal /></span></div>
            <div>
              <h2 className="section-title max-w-lg">Tu viaje.<br/>Tus reglas.</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">Elige tus intereses, el tiempo disponible y tu presupuesto. El planificador te ayudará a convertirlos en una propuesta de itinerario.</p>
            </div>
            <div className="border-t border-border pt-3"><p className="eyebrow text-muted-foreground">Planificador IA · próxima fase</p></div>
          </div>
        </section>

        <section aria-labelledby="how-title" className="editorial-section border-t border-border pt-6">
          <p className="eyebrow text-muted-foreground">05 / Experiencia</p>
          <h2 id="how-title" className="section-title mt-3">De la curiosidad a la aventura.</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              ["01", "Descubre", "Encuentra destinos que conecten con tus intereses."],
              ["02", "Personaliza", "Define cómo quieres vivir tu experiencia."],
              ["03", "Prepárate", "Consulta el clima y verifica los detalles antes de salir."],
            ].map(([number, title, description]) => <li key={number} className="border-t border-border pt-4"><span className="eyebrow text-muted-foreground">{number}</span><h3 className="mt-2 text-xl font-semibold">{title}</h3><p className="mt-2 text-muted-foreground leading-relaxed">{description}</p></li>)}
          </ol>
        </section>
      </main>
      <footer className="border-t border-border">
        <div className="shell flex flex-wrap items-start justify-between gap-6 py-8">
          <div><p className="text-2xl font-bold tracking-tight">amazonia.</p><p className="mt-2 text-sm text-muted-foreground">Proyecto educativo en desarrollo · Loreto, Perú.</p></div>
          <p className="max-w-sm text-sm text-muted-foreground">No ofrece reservas ni pagos. El catálogo y las integraciones están en preparación.</p>
        </div>
      </footer>
    </>
  );
}

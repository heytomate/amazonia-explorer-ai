import Image from "next/image";
import Link from "next/link";
import { categories, destinations, getDestination } from "../lib/destinations";
import { photos } from "../lib/photos";
import { DestinationArt } from "./components/destination-art";
import { PhotoCredit } from "./components/photo-credit";
import { TripFinder } from "./components/trip-finder";
import { WeatherIcon } from "./components/weather-icon";

function Arrow() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="shrink-0"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>;
}

const highlights = [
  { title: "Fichas con fuente", text: "Cada destino enlaza su referencia.", icon: "M6 3h12v18H6V3Zm3 5h6m-6 4h6m-6 4h3" },
  { title: "Pronóstico de 7 días", text: "De un modelo, con fuente y hora.", icon: "M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z" },
  { title: "Explora sin cuenta", text: "Destinos y clima, libremente.", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z" },
  { title: "Tu espacio privado", text: "Cada cuenta ve solo lo suyo.", icon: "M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4" },
];

export default function Home() {
  const featured = getDestination("pacaya-samiria") ?? destinations[0];
  const others = ["iquitos", "nauta", "quistococha"].flatMap((slug) => getDestination(slug) ?? []);
  const suggestions = [featured, ...others];
  const hero = photos.pacayaRiver;
  return (
    <main id="main" className="flex-1">
      <section aria-labelledby="hero-title" className="relative isolate bg-navy">
        <Image src={hero.src} alt={hero.alt} fill sizes="100vw" loading="eager" fetchPriority="high" className="-z-20 object-cover"/>
        <div aria-hidden="true" className="hero-shade absolute inset-0 -z-10"/>
        <div className="shell pt-10 pb-3 text-center text-white md:pt-14">
          <p className="rounded-badge inline-flex items-center gap-2 border border-white/45 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide uppercase">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M10 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6Zm9 11 1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z"/></svg>
            Planificador de viajes con IA
          </p>
          <h1 id="hero-title" className="on-photo mx-auto mt-6 max-w-3xl text-[clamp(2.75rem,7vw,5rem)] leading-[1.02] font-bold tracking-tight">Explora lo indomable.</h1>
          <p className="on-photo mx-auto mt-5 max-w-xl text-lg leading-relaxed">Ríos, selva y ciudad. Encuentra tu destino en la Amazonía y prepara la aventura.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/planner" className="cta">Planificar mi viaje <Arrow/></Link>
            <Link href="/explore" className="rounded-ui inline-flex min-h-12 items-center gap-3 border border-white/70 bg-[#05285f]/45 px-6 font-semibold text-white hover:bg-[#05285f]/70">Ver destinos <Arrow/></Link>
          </div>

          <div className="glass mx-auto mt-16 max-w-5xl p-3 text-foreground md:mt-24 md:p-4">
            <TripFinder/>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
              <h2 className="eyebrow">Destinos destacados</h2>
              <Link href="/explore" className="text-link text-sm">Ver todos <Arrow/></Link>
            </div>
            <ul className="grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
              {suggestions.map((destination) => <li key={destination.slug}>
                <Link href={`/destinations/${destination.slug}`} className="card card-link flex h-full min-h-20 items-center gap-3 p-2">
                  {destination.photo && <span className="rounded-ui relative h-16 w-16 shrink-0 overflow-hidden"><Image src={destination.photo.src} alt="" fill sizes="64px" className="object-cover"/></span>}
                  <span className="min-w-0"><span className="block text-sm font-bold">{destination.name}</span><span className="mt-1 block text-xs text-muted-foreground">{destination.categories.join(" · ")}</span></span>
                </Link>
              </li>)}
            </ul>
          </div>
          <PhotoCredit photo={hero} className="mt-3 text-right text-white" element="p"/>
        </div>
      </section>

      <div className="border-b border-border bg-[#e3eefd]">
        <ul className="shell grid gap-5 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => <li key={item.title} className="flex items-center gap-4">
            <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="shrink-0 text-primary"><path d={item.icon}/></svg>
            <div><h2 className="font-bold">{item.title}</h2><p className="text-sm text-muted-foreground">{item.text}</p></div>
          </li>)}
        </ul>
      </div>

      <div className="shell">
        <section id="explorar" aria-labelledby="explore-title" className="editorial-section scroll-mt-6 text-center">
          <p className="badge">Territorio</p>
          <h2 id="explore-title" className="section-title mt-4">Más allá del mapa.</h2>
          <article className="card swiss-grid mt-8 !gap-0 text-left">
            <div className="planner-module">
              <DestinationArt destination={featured} sizes="(min-width: 1024px) 66vw, 100vw" flush/>
            </div>
            <div className="weather-module flex flex-col justify-center p-6 md:p-8">
              <p className="eyebrow text-primary">{featured.categories.join(" / ")}</p>
              <h3 className="section-title mt-2">{featured.name}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{featured.description}</p>
              <Link href={`/destinations/${featured.slug}`} className="cta mt-6 self-start" aria-label={`Ver ficha de ${featured.name}`}>Ver ficha <Arrow/></Link>
            </div>
          </article>
          <ul className="mt-6 grid gap-6 text-left md:grid-cols-3">
            {others.map((destination) => <li key={destination.slug} className="card card-link">
              <DestinationArt destination={destination} sizes="(min-width: 768px) 33vw, 100vw" flush/>
              <div className="px-5 py-4">
                <h3 className="text-xl font-bold"><Link href={`/destinations/${destination.slug}`} className="nav-link gap-3">{destination.name} <Arrow/></Link></h3>
                <p className="text-sm text-muted-foreground">{destination.categories.join(" / ")}</p>
              </div>
            </li>)}
          </ul>
          <Link href="/explore" className="btn mt-8">Ver todos los destinos <Arrow/></Link>
        </section>

        <nav aria-label="Categorías de destinos" className="editorial-section">
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {categories.map((category) => <li key={category}><Link href={`/explore?categoria=${encodeURIComponent(category)}`} className="card card-link flex min-h-24 items-center justify-between gap-2 p-5 font-bold text-primary sm:text-xl">{category}<Arrow/></Link></li>)}
          </ul>
        </nav>

        <section aria-label="Herramientas de exploración" className="editorial-section swiss-grid">
          <div id="clima" className="sky-deep rounded-card weather-module flex scroll-mt-6 flex-col justify-between gap-8 p-6 md:p-8">
            <p className="eyebrow">Clima</p>
            <div>
              <WeatherIcon kind="partly" size={72}/>
              <h2 className="section-title mt-5">Antes de salir.</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">Pronóstico, temperatura y lluvia para orientar tus decisiones de viaje.</p>
            </div>
            <Link href="/weather" className="cta">Consultar el clima <Arrow/></Link>
          </div>
          <div id="planificador" className="card planner-module flex scroll-mt-6 flex-col justify-between gap-8 p-6 md:p-8">
            <p className="badge self-start">Inteligencia artificial</p>
            <div>
              <h2 className="section-title max-w-lg">Tu viaje.<br/>Tus reglas.</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">Elige tus intereses, el tiempo disponible y tu presupuesto. El planificador te ayudará a convertirlos en una propuesta de itinerario.</p>
            </div>
            <div><Link href="/planner" className="cta">Planificar con IA <Arrow/></Link></div>
          </div>
        </section>

        <section aria-labelledby="how-title" className="editorial-section text-center">
          <p className="badge">Experiencia</p>
          <h2 id="how-title" className="section-title mt-4">De la curiosidad a la aventura.</h2>
          <ol className="mt-8 grid gap-6 text-left sm:grid-cols-3">
            {[
              ["01", "Descubre", "Encuentra destinos que conecten con tus intereses."],
              ["02", "Personaliza", "Define días, viajeros, presupuesto e intereses y genera una propuesta."],
              ["03", "Prepárate", "Consulta el clima y verifica los detalles antes de salir."],
            ].map(([number, title, description]) => <li key={number} className="card p-6"><span className="rounded-ui data inline-flex h-12 w-12 items-center justify-center bg-[#e2edfd] text-lg font-semibold text-primary">{number}</span><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{description}</p></li>)}
          </ol>
        </section>
      </div>
    </main>
  );
}

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { categories, destinations, getDestination } from "../lib/destinations";
import { photos } from "../lib/photos";
import { DestinationArt } from "./components/destination-art";
import { PhotoCredit } from "./components/photo-credit";
import { WeatherIcon } from "./components/weather-icon";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="shrink-0">{diagonal ? <path d="M5 19 19 5M5 5h14v14"/> : <path d="M3 12h17m-7-7 7 7-7 7"/>}</svg>;
}

const field = "mt-1 min-h-12 w-full border border-border bg-surface px-3 text-base";

export default function Home() {
  const featured = getDestination("pacaya-samiria") ?? destinations[0];
  const others = ["iquitos", "nauta", "quistococha"].flatMap((slug) => getDestination(slug) ?? []);
  const hero = photos.pacayaRiver;
  return (
    <main id="main" className="flex-1">
      <section aria-labelledby="hero-title">
        <figure className="flex flex-col border-b border-border lg:flex-col-reverse">
          <div className="relative h-[52svh] min-h-72 lg:h-[64svh] lg:max-h-[46rem] lg:min-h-[30rem]">
            <Image src={hero.src} alt={hero.alt} fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover object-[50%_85%]"/>
          </div>
          <PhotoCredit photo={hero} className="border-y border-border text-right text-muted-foreground lg:border-t-0"/>
        </figure>
        <div className="shell">
          <div className="relative border-x border-b border-border bg-background p-5 md:p-8 lg:-mt-14 lg:border-t">
            <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:items-end">
              <div>
                <p className="eyebrow text-muted-foreground">Perú / Loreto</p>
                <h1 id="hero-title" className="editorial-title mt-3 text-primary">Explora lo indomable.</h1>
              </div>
              <div>
                <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">Ríos, selva y ciudad. Encuentra tu destino en la Amazonía y prepara la aventura.</p>
                <Form action="/explore" className="mt-5 grid gap-4 sm:grid-cols-[minmax(0,1fr)_12rem_auto] sm:items-end">
                  <label className="eyebrow block">¿Qué quieres descubrir?<input type="search" name="q" maxLength={100} placeholder="Lugar o interés" className={`${field} font-sans normal-case tracking-normal`}/></label>
                  <label className="eyebrow block">Categoría<select name="categoria" defaultValue="" className={`${field} font-sans normal-case tracking-normal`}><option value="">Todas</option>{categories.map((category) => <option key={category} value={category}>{category}</option>)}</select></label>
                  <button type="submit" className="cta">Explorar <Arrow diagonal /></button>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="forest editorial-section">
        <ul className="shell grid gap-x-8 sm:grid-cols-3">
          {[
            ["Fichas con fuente", "Cada destino enlaza la referencia que consultamos."],
            ["Pronóstico de 7 días", "Datos de un modelo meteorológico, con fuente y hora de consulta."],
            ["Explora sin cuenta", "Descubre destinos y revisa el clima libremente."],
          ].map(([title, text], index) => <li key={title} className="border-b border-border/40 py-6 sm:border-b-0 md:py-10">
            <span className="data text-sm text-sun">0{index + 1}</span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-accent">{title}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
          </li>)}
        </ul>
      </div>

      <div className="shell">
        <section id="explorar" aria-labelledby="explore-title" className="editorial-section scroll-mt-6">
          <p className="eyebrow text-muted-foreground">Territorio</p>
          <h2 id="explore-title" className="section-title mt-3">Más allá del mapa.</h2>
          <article className="swiss-grid mt-8">
            <div className="planner-module">
              <DestinationArt destination={featured} sizes="(min-width: 1024px) 66vw, 100vw"/>
            </div>
            <div className="weather-module flex flex-col justify-end border-b border-border pb-4">
              <p className="eyebrow text-muted-foreground">{featured.categories.join(" / ")}</p>
              <h3 className="section-title mt-2">{featured.name}</h3>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{featured.description}</p>
              <Link href={`/destinations/${featured.slug}`} className="nav-link mt-4 gap-2 font-medium text-primary" aria-label={`Ver ficha de ${featured.name}`}>Ver ficha <Arrow diagonal /></Link>
            </div>
          </article>
          <ul className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-3">
            {others.map((destination) => <li key={destination.slug} className="border-b border-border pb-4">
              <DestinationArt destination={destination} sizes="(min-width: 768px) 33vw, 100vw"/>
              <h3 className="mt-3 text-2xl font-bold"><Link href={`/destinations/${destination.slug}`} className="nav-link gap-3">{destination.name} <Arrow diagonal /></Link></h3>
              <p className="text-sm text-muted-foreground">{destination.categories.join(" / ")}</p>
            </li>)}
          </ul>
          <Link href="/explore" className="nav-link mt-4 gap-2 font-medium text-primary">Ver todos los destinos <Arrow diagonal /></Link>
        </section>

        <nav aria-label="Categorías de destinos" className="editorial-section">
          <ul className="grid grid-cols-2 border-l border-t border-border lg:grid-cols-4">
            {categories.map((category) => <li key={category} className="border-b border-r border-border"><Link href={`/explore?categoria=${encodeURIComponent(category)}`} className="flex min-h-24 items-end justify-between gap-2 p-4 text-lg font-bold hover:bg-accent sm:text-2xl">{category}<Arrow diagonal /></Link></li>)}
          </ul>
        </nav>

        <section aria-label="Herramientas de exploración" className="editorial-section swiss-grid">
          <div id="clima" className="forest weather-module flex scroll-mt-6 flex-col justify-between gap-8 p-6 md:p-8">
            <p className="eyebrow">Clima</p>
            <div>
              <WeatherIcon kind="partly" size={72}/>
              <h2 className="section-title mt-5 text-accent">Antes de salir.</h2>
              <p className="mt-4 leading-relaxed">Pronóstico, temperatura y lluvia para orientar tus decisiones de viaje.</p>
            </div>
            <Link href="/weather" className="cta">Consultar el clima <Arrow diagonal /></Link>
          </div>
          <div id="planificador" className="planner-module flex scroll-mt-6 flex-col justify-between gap-8 border border-border bg-surface p-6 md:p-8">
            <div className="flex items-center justify-between gap-4"><p className="eyebrow text-muted-foreground">Inteligencia artificial</p><span className="bg-accent p-3 text-accent-foreground"><Arrow diagonal /></span></div>
            <div>
              <h2 className="section-title max-w-lg">Tu viaje.<br/>Tus reglas.</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">Elige tus intereses, el tiempo disponible y tu presupuesto. El planificador te ayudará a convertirlos en una propuesta de itinerario.</p>
            </div>
            <div className="border-t border-border pt-5"><Link href="/planner" className="cta">Planificar con IA <Arrow diagonal /></Link></div>
          </div>
        </section>

        <section aria-labelledby="how-title" className="editorial-section border-t border-border pt-6">
          <p className="eyebrow text-muted-foreground">Experiencia</p>
          <h2 id="how-title" className="section-title mt-3">De la curiosidad a la aventura.</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-3">
            {[
              ["01", "Descubre", "Encuentra destinos que conecten con tus intereses."],
              ["02", "Personaliza", "Define días, viajeros, presupuesto e intereses y genera una propuesta."],
              ["03", "Prepárate", "Consulta el clima y verifica los detalles antes de salir."],
            ].map(([number, title, description]) => <li key={number} className="border-t-2 border-primary pt-4"><span className="data text-5xl font-semibold text-primary">{number}</span><h3 className="mt-3 text-xl font-semibold">{title}</h3><p className="mt-2 leading-relaxed text-muted-foreground">{description}</p></li>)}
          </ol>
        </section>
      </div>
    </main>
  );
}

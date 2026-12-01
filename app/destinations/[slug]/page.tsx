import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { destinations, getDestination } from "../../../lib/destinations";
import { FavoriteControl } from "../../components/favorite-control";
import { DestinationArt } from "../../components/destination-art";
import { PhotoCredit } from "../../components/photo-credit";
import { WeatherSummary } from "../../components/weather-summary";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const destination = getDestination((await params).slug);
  return destination ? { title: `${destination.name} | Amazonía Explorer AI`, description: destination.description } : { title: "Destino no encontrado" };
}

export default async function DestinationPage({ params }: Props) {
  const destination = getDestination((await params).slug);
  if (!destination) notFound();
  const { photo } = destination;
  const related = destinations.filter((item) => item.slug !== destination.slug && item.categories.some((category) => destination.categories.includes(category))).slice(0, 3);
  const heading = <>
    <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm"><Link href="/" className="nav-link underline underline-offset-4">Inicio</Link><span aria-hidden="true">/</span><Link href="/explore" className="nav-link underline underline-offset-4">Explorar</Link><span aria-hidden="true">/</span><span aria-current="page">{destination.name}</span></nav>
    <p className="eyebrow mt-4 text-muted-foreground">{destination.locality}</p>
    <h1 className="editorial-title mt-2 text-primary">{destination.name}</h1>
    <ul aria-label="Categorías" className="mt-5 flex flex-wrap gap-2">{destination.categories.map((category) => <li key={category}><Link href={`/explore?categoria=${encodeURIComponent(category)}`} className="flex min-h-11 items-center border border-[#121611] bg-accent px-3 text-sm font-semibold text-accent-foreground">{category}</Link></li>)}</ul>
  </>;

  return <main id="main" className="flex-1">
    {photo ? <header>
      <figure className="flex flex-col border-b border-border lg:flex-col-reverse">
        <div className="relative h-[42svh] min-h-64 lg:h-[60svh] lg:max-h-[40rem] lg:min-h-[26rem]"><Image src={photo.src} alt={photo.alt} fill sizes="100vw" loading="eager" fetchPriority="high" className="object-cover"/></div>
        <PhotoCredit photo={photo} className="border-y border-border text-right text-muted-foreground lg:border-t-0"/>
      </figure>
      <div className="shell"><div className="relative border-x border-b border-border bg-background p-5 md:p-8 lg:-mt-24 lg:w-2/3 lg:border-t">{heading}</div></div>
    </header> : <header className="shell swiss-grid py-8 md:py-12">
      <div className="hero-copy">{heading}</div>
      <div className="hero-art"><DestinationArt destination={destination} sizes="(min-width: 1024px) 58vw, 100vw"/></div>
    </header>}

    <div className="shell">
      <div className="swiss-grid mt-12">
        <div className="planner-module">
          <section aria-labelledby="about-title">
            <h2 id="about-title" className="section-title">Sobre el destino</h2>
            <p className="mt-4 max-w-3xl text-xl leading-relaxed md:text-2xl">{destination.description}</p>
          </section>
          <section aria-labelledby="activities-title" className="mt-12">
            <h2 id="activities-title" className="section-title">Qué explorar</h2>
            <ol className="mt-5 grid gap-x-6 gap-y-6 md:grid-cols-2">
              {destination.activities.map((activity, index) => <li key={activity} className="border-t-4 border-primary pt-3"><span aria-hidden="true" className="data text-4xl font-semibold text-primary">{String(index + 1).padStart(2, "0")}</span><p className="mt-2 text-lg font-medium leading-snug">{activity}</p></li>)}
            </ol>
            <div className="mt-6 flex flex-wrap items-start gap-x-6 gap-y-3">
              <Link href={`/planner?destino=${destination.slug}`} className="cta">Incluir en mi itinerario <span aria-hidden="true">↗</span></Link>
              <Suspense fallback={null}><FavoriteControl slug={destination.slug} name={destination.name}/></Suspense>
            </div>
          </section>
          <section aria-labelledby="destination-weather" className="mt-12 border border-border bg-surface p-5 md:p-8">
            <h2 id="destination-weather" className="section-title">Clima</h2>
            {destination.coordinates ? <WeatherSummary slug={destination.slug}/> : <p className="mt-4 text-muted-foreground">Clima no disponible: este destino aún no tiene un punto de referencia verificado.</p>}
          </section>
        </div>
        <aside aria-labelledby="visit-title" className="weather-module">
          <div className="forest p-5 md:p-8">
            <h2 id="visit-title" className="text-2xl font-bold text-accent">Antes de visitar</h2>
            <p className="mt-4 leading-relaxed">{destination.access}</p>
            <p className="mt-4 border-t border-border/40 pt-4 text-sm text-muted-foreground">Horarios, precios y apertura actual: sin confirmar.</p>
            <a className="cta mt-6" href={destination.source.url} target="_blank" rel="noopener noreferrer">Consultar fuente <span aria-hidden="true">↗</span></a>
          </div>
          <section aria-labelledby="source-title" className="mt-6 border-t border-border pt-4">
            <h2 id="source-title" className="text-xl font-semibold">Fuente editorial</h2>
            <a href={destination.source.url} target="_blank" rel="noopener noreferrer" className="nav-link break-words text-primary underline underline-offset-4">{destination.source.name}</a>
            <p className="text-sm text-muted-foreground">Consulta documental: <time dateTime={destination.reviewedOn}>28/11/2026</time>. No equivale a confirmación operativa.</p>
          </section>
        </aside>
      </div>

      {related.length > 0 && <section aria-labelledby="related-title" className="editorial-section border-t border-border pt-6">
        <h2 id="related-title" className="section-title">Sigue explorando</h2>
        <ul className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => <li key={item.slug} className="border-b border-border pb-3">
            <DestinationArt destination={item}/>
            <h3 className="mt-3 text-2xl font-bold"><Link href={`/destinations/${item.slug}`} className="nav-link gap-3">{item.name} <span aria-hidden="true">↗</span></Link></h3>
          </li>)}
        </ul>
      </section>}
      <Link href="/explore" className="cta my-10">Volver al catálogo <span aria-hidden="true">↗</span></Link>
    </div>
  </main>;
}

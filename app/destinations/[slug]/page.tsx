import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations, getDestination } from "../../../lib/destinations";
import { DestinationArt } from "../../components/destination-art";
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
  const related = destinations.filter((item) => item.slug !== destination.slug && item.categories.some((category) => destination.categories.includes(category))).slice(0, 3);
  return <main id="main" className="shell flex-1 py-8 md:py-12">
    <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm"><Link href="/" className="nav-link underline underline-offset-4">Inicio</Link><span aria-hidden="true">/</span><Link href="/explore" className="nav-link underline underline-offset-4">Explorar</Link><span aria-hidden="true">/</span><span aria-current="page">{destination.name}</span></nav>
    <p className="eyebrow mt-6 text-muted-foreground">{destination.locality} / {destination.categories.join(" / ")}</p>
    <h1 className="editorial-title mt-3 text-primary">{destination.name}</h1>
    <div className="swiss-grid mt-8">
      <div className="planner-module"><DestinationArt destination={destination} sizes="(min-width: 1024px) 66vw, 100vw" eager/></div>
      <aside className="weather-module border-t border-border pt-4">
        <h2 className="text-xl font-semibold">Antes de visitar</h2>
        <p className="mt-4 leading-relaxed">{destination.access}</p>
        <p className="mt-4 text-sm text-muted-foreground">Horarios, precios y apertura actual: sin confirmar.</p>
        <a className="nav-link mt-4 font-medium text-primary underline underline-offset-4" href={destination.source.url} target="_blank" rel="noopener noreferrer">Consultar fuente <span aria-hidden="true">↗</span></a>
      </aside>
    </div>
    <section className="mt-12 max-w-3xl border-t border-border pt-5"><h2 className="section-title">Sobre el destino</h2><p className="mt-4 text-lg leading-relaxed">{destination.description}</p></section>
    <section aria-labelledby="destination-weather" className="mt-8 max-w-3xl border-t border-border pt-5"><h2 id="destination-weather" className="section-title">Clima</h2>{destination.coordinates ? <WeatherSummary slug={destination.slug}/> : <p className="mt-4 text-muted-foreground">Clima no disponible: este destino aún no tiene un punto de referencia verificado.</p>}</section>
    <section className="mt-8 max-w-3xl border-t border-border pt-5"><h2 className="section-title">Qué explorar</h2><ul className="mt-4 list-disc space-y-2 pl-5">{destination.activities.map((activity) => <li key={activity}>{activity}</li>)}</ul><p className="mt-5 text-sm text-muted-foreground">Planificador de itinerarios: próximo incremento.</p></section>
    <section className="mt-8 border-t border-border pt-5"><h2 className="text-xl font-semibold">Fuente editorial</h2><a href={destination.source.url} target="_blank" rel="noopener noreferrer" className="nav-link break-words text-primary underline underline-offset-4">{destination.source.name}</a><p className="text-sm text-muted-foreground">Consulta documental: <time dateTime={destination.reviewedOn}>28/11/2026</time>. No equivale a confirmación operativa.</p></section>
    {related.length > 0 && <section className="mt-12 border-t border-border pt-5"><h2 className="section-title">Sigue explorando</h2><ul className="mt-4 grid gap-4 sm:grid-cols-3">{related.map((item) => <li key={item.slug} className="border-b border-border"><Link href={`/destinations/${item.slug}`} className="nav-link gap-3 font-medium">{item.name} <span aria-hidden="true">↗</span></Link></li>)}</ul></section>}
    <Link href="/explore" className="cta mt-10">Volver al catálogo <span aria-hidden="true">↗</span></Link>
  </main>;
}

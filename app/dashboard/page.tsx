import Link from "next/link";
import { getFavorites, getProfile, getTrips } from "../../lib/account-data";
import { Empty, formatDate, LoadError, Title } from "./parts";

export default async function DashboardPage() {
  const [profile, { trips, error: tripsError }, { favorites, error: favoritesError }] = await Promise.all([getProfile("/dashboard"), getTrips("/dashboard", 3), getFavorites("/dashboard")]);
  return <>
    <Title>{profile.displayName ? `Hola, ${profile.displayName}` : "Mi espacio"}</Title>
    {(tripsError || favoritesError) && <LoadError/>}
    <section aria-labelledby="recent-trips" className="mt-8">
      <h2 id="recent-trips" className="text-2xl font-bold">Itinerarios recientes</h2>
      {trips.length === 0 ? !tripsError && <Empty text="Aún no guardaste itinerarios." href="/planner" action="Planificar un viaje"/> :
        <ul>{trips.map((trip) => <li key={trip.id} className="border-b border-border"><Link href="/dashboard/trips" className="flex min-h-14 flex-wrap items-center justify-between gap-2 py-3 hover:underline"><span className="font-semibold">{trip.title}</span><span className="data text-sm text-muted-foreground">{formatDate(trip.createdAt)}</span></Link></li>)}</ul>}
    </section>
    <section aria-labelledby="recent-favorites" className="mt-10">
      <h2 id="recent-favorites" className="text-2xl font-bold">Favoritos</h2>
      {favorites.length === 0 ? !favoritesError && <Empty text="Aún no tienes favoritos." href="/explore" action="Explorar destinos"/> :
        <ul>{favorites.slice(0, 3).map((destination) => <li key={destination.slug} className="border-b border-border"><Link href={`/destinations/${destination.slug}`} className="flex min-h-14 items-center justify-between gap-3 py-3 font-semibold hover:underline">{destination.name}<span aria-hidden="true">↗</span></Link></li>)}</ul>}
    </section>
  </>;
}

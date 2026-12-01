import { getTrips } from "../../../lib/account-data";
import { LoadError, Title } from "../parts";
import { TripList } from "./trip-list";

export default async function TripsPage() {
  const { trips, error } = await getTrips("/dashboard/trips");
  return <><Title>Mis itinerarios</Title>{error ? <LoadError/> : <TripList trips={trips}/>}</>;
}

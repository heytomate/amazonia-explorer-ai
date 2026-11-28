"use client";

import { useActionState } from "react";
import { deleteItinerary } from "../../actions";
import { FormMessage } from "../../components/form-message";
import { ItineraryView } from "../../components/itinerary-view";
import type { Trip } from "../../../lib/account-data";
import { Empty, formatDate } from "../parts";

/** El estado vive en la lista para que la confirmación siga visible al desaparecer la fila. */
export function TripList({ trips }: { trips: Trip[] }) {
  const [state, action, pending] = useActionState(deleteItinerary, { ok: false, message: "" });
  return <>
    <FormMessage state={state}/>
    {trips.length === 0 ? <Empty text="Aún no guardaste itinerarios." href="/planner" action="Planificar un viaje"/> :
      <ul>{trips.map((trip) => <li key={trip.id} className="border-b border-border py-4">
        <h2 className="text-xl font-bold">{trip.title}</h2>
        <p className="data text-sm text-muted-foreground">Guardado el {formatDate(trip.createdAt)}</p>
        {trip.plan ? <details className="mt-2"><summary className="min-h-11 cursor-pointer py-2 font-medium underline underline-offset-4">Ver itinerario</summary><div className="mt-3"><ItineraryView itinerary={trip.plan.itinerary} input={trip.plan.input} headingLevel={3}/></div></details> : <p className="mt-2 text-danger">✕ Este registro no tiene un formato que podamos mostrar.</p>}
        <details className="mt-1">
          <summary className="min-h-11 cursor-pointer py-2 text-sm underline underline-offset-4">Eliminar…</summary>
          <form action={action} className="flex flex-wrap items-center gap-3 py-2">
            <input type="hidden" name="id" value={trip.id}/>
            <p className="text-sm">Esta acción no se puede deshacer.</p>
            <button type="submit" disabled={pending} className="min-h-11 border-2 border-danger bg-surface px-4 font-semibold text-danger disabled:opacity-60">Confirmar eliminación<span className="sr-only"> de {trip.title}</span></button>
          </form>
        </details>
      </li>)}</ul>}
  </>;
}

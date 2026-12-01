"use client";

import Link from "next/link";
import { useState } from "react";
import type { Destination } from "../../../lib/destinations";
import type { ActionState } from "../../actions";
import { DestinationArt } from "../../components/destination-art";
import { FavoriteButton } from "../../components/favorite-button";
import { FormMessage } from "../../components/form-message";
import { Empty } from "../parts";

/** La confirmación vive en la lista para que siga visible cuando la fila desaparece. */
export function FavoriteList({ favorites }: { favorites: Destination[] }) {
  const [state, setState] = useState<ActionState>({ ok: false, message: "" });
  return <>
    <FormMessage state={state}/>
    {favorites.length === 0 ? <Empty text="Aún no tienes favoritos." href="/explore" action="Explorar destinos"/> :
      <ul>{favorites.map((destination) => <li key={destination.slug} className="grid gap-4 border-b border-border py-5 sm:grid-cols-[14rem_minmax(0,1fr)]">
        <DestinationArt destination={destination} sizes="(min-width: 640px) 14rem, 100vw"/>
        <div><h2 className="text-2xl font-bold"><Link href={`/destinations/${destination.slug}`} className="hover:underline underline-offset-4">{destination.name}</Link></h2><p className="mb-3 text-sm text-muted-foreground">{destination.locality}</p><FavoriteButton slug={destination.slug} name={destination.name} initial onResult={setState}/></div>
      </li>)}</ul>}
  </>;
}

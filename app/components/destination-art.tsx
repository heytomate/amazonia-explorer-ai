import Image from "next/image";
import type { Destination } from "../../lib/destinations";
import { PhotoCredit } from "./photo-credit";

export function DestinationArt({ destination, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", flush = false }: { destination: Destination; sizes?: string; flush?: boolean }) {
  const { photo } = destination;
  // Dentro de una tarjeta (flush) el borde y el radio los pone el contenedor.
  const frame = flush ? "bg-surface" : "card";
  if (photo) return <figure className={frame}>
    <div className="relative aspect-[24/13] overflow-hidden"><Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover"/></div>
    <PhotoCredit photo={photo} className="border-t border-border text-muted-foreground"/>
  </figure>;
  const urban = destination.categories.includes("Cultura");
  return <figure className={frame}>
    <svg viewBox="0 0 480 260" aria-hidden="true" className="block h-auto w-full" fill="none">
      <rect width="480" height="260" fill="#dcebfd"/>
      <circle cx="370" cy="70" r="35" fill="var(--sun)"/>
      {urban ? <g stroke="var(--primary)" strokeWidth="3">
        <path d="M0 180H480M42 180V94H105V180M124 180V62H195V180M215 180V116H278V180M296 180V87H342V180"/>
        <path d="M57 110h32m-32 20h32m50-45h42m-42 23h42m-42 23h42m86 3h31"/>
      </g> : <g fill="var(--muted)" stroke="var(--primary)" strokeWidth="2">
        <path d="M0 180 85 68 160 180ZM100 180 207 35 320 180ZM282 180 380 92 480 180Z"/>
        <path d="M85 68V180M207 35V180M380 92V180"/>
      </g>}
      <path d="M-20 245C95 166 179 274 265 211S414 182 510 222" stroke="var(--primary)" strokeWidth="35"/>
      <path d="M-20 245C95 166 179 274 265 211S414 182 510 222" stroke="#fff" strokeWidth="2" strokeDasharray="7 10"/>
    </svg>
    <figcaption className="eyebrow border-t border-border px-3 py-2 text-muted-foreground">Ilustración conceptual · fotografía pendiente</figcaption>
  </figure>;
}

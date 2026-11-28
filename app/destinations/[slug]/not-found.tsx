import Link from "next/link";

export default function DestinationNotFound() {
  return <main id="main" className="shell flex-1 py-16"><p className="eyebrow text-muted-foreground">404 / Destino</p><h1 className="section-title mt-4">Destino no encontrado.</h1><p className="mt-4">Esta ficha no está disponible.</p><Link href="/explore" className="cta mt-6">Volver al catálogo</Link></main>;
}

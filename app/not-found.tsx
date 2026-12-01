import Link from "next/link";

export default function NotFound() {
  return <main id="main" className="shell flex-1 py-16 text-center"><p className="eyebrow text-muted-foreground">404</p><h1 className="section-title mt-4">Página no encontrada.</h1><p className="mt-4">La dirección no corresponde a ninguna página.</p><Link href="/" className="cta mt-6">Volver al inicio</Link></main>;
}

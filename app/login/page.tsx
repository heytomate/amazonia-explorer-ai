import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getSession } from "../../lib/auth";
import { photos } from "../../lib/photos";
import { safeNextPath } from "../../lib/safe-redirect";
import { PhotoCredit } from "../components/photo-credit";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Ingresar | Amazonía Explorer AI" };

type Props = { searchParams: Promise<{ next?: string | string[]; error?: string | string[] }> };

export default function LoginPage({ searchParams }: Props) {
  const photo = photos.nautaPort;
  return <main id="main" className="shell flex-1 py-8 md:py-12">
    <div className="swiss-grid">
      <div className="hero-copy py-4">
        <p className="eyebrow text-muted-foreground">Tu espacio</p>
        <h1 className="section-title mt-3 text-primary">Guarda tu aventura.</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">Necesitas una cuenta para guardar favoritos e itinerarios. Explorar, ver el clima y planificar no la requieren.</p>
        <div className="mt-6"><Suspense fallback={<p role="status" className="eyebrow">Cargando acceso…</p>}><Access searchParams={searchParams}/></Suspense></div>
      </div>
      <figure className="hero-art flex flex-col border border-border bg-surface">
        <div className="relative min-h-64 flex-1"><Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover"/></div>
        <PhotoCredit photo={photo} className="border-t border-border text-muted-foreground"/>
      </figure>
    </div>
  </main>;
}

async function Access({ searchParams }: Props) {
  const params = await searchParams;
  const next = safeNextPath(params.next);
  const { supabase, user } = await getSession();
  if (user) redirect(next);
  if (!supabase) return <div className="forest p-5"><h2 className="text-xl font-bold text-accent">Cuentas aún no habilitadas</h2><p className="mt-2">Este entorno no tiene configurado el servicio de cuentas. Puedes seguir explorando.</p><Link href="/explore" className="cta mt-5">Explorar destinos</Link></div>;
  return <>
    {params.error === "confirmacion" && <p role="alert" className="mb-5 border-l-4 border-danger pl-3 font-medium text-danger">✕ El enlace de confirmación no es válido o venció.</p>}
    <LoginForm next={next}/>
  </>;
}

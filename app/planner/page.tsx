import type { Metadata } from "next";
import { Suspense } from "react";
import { getSession } from "../../lib/auth";
import { PlannerApp } from "./planner-app";

export const metadata: Metadata = { title: "Planificar con IA | Amazonía Explorer AI", description: "Genera una propuesta de itinerario por días para tu viaje a Loreto." };

export default function PlannerPage() {
  return <main id="main" className="shell flex-1 py-10 md:py-12">
    <p className="eyebrow text-muted-foreground">Inteligencia artificial · Loreto, Perú</p>
    <h1 className="editorial-title mt-4 text-primary">Tu viaje, tus reglas.</h1>
    <Suspense fallback={<p role="status" className="eyebrow py-8">Preparando el planificador…</p>}><Planner/></Suspense>
  </main>;
}

async function Planner() {
  const { supabase, user } = await getSession();
  return <PlannerApp aiReady={Boolean(process.env.GEMINI_API_KEY)} accountsReady={Boolean(supabase)} signedIn={Boolean(user)}/>;
}

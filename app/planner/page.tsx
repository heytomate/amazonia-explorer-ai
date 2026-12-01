import type { Metadata } from "next";
import { Suspense } from "react";
import { getSession } from "../../lib/auth";
import { PageHero } from "../components/page-hero";
import { PlannerApp } from "./planner-app";

export const metadata: Metadata = { title: "Planificar con IA | Amazonía Explorer AI", description: "Genera una propuesta de itinerario por días para tu viaje a Loreto." };

export default function PlannerPage() {
  return <main id="main" className="flex-1">
    <PageHero eyebrow="Inteligencia artificial · Loreto, Perú" title="Tu viaje, tus reglas.">Define cómo quieres viajar y recibe una propuesta por días. Verifica cada detalle antes de salir.</PageHero>
    <div className="shell pb-12">
      <Suspense fallback={<p role="status" className="card eyebrow p-6">Preparando el planificador…</p>}><Planner/></Suspense>
    </div>
  </main>;
}

async function Planner() {
  const { supabase, user } = await getSession();
  return <PlannerApp aiReady={Boolean(process.env.GEMINI_API_KEY)} accountsReady={Boolean(supabase)} signedIn={Boolean(user)}/>;
}

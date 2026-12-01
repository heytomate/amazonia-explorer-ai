import type { Metadata } from "next";
import { Suspense } from "react";
import { WeatherLoading } from "../components/weather-states";
import { WeatherPanel } from "./weather-panel";

export const metadata: Metadata = { title: "Clima en Loreto | Amazonía Explorer AI", description: "Condiciones estimadas y pronóstico de destinos de Loreto con datos de Open-Meteo." };

export default function WeatherPage() {
  return <main id="main" className="shell flex-1 py-10 md:py-16">
    <p className="eyebrow text-muted-foreground">Clima · Loreto, Perú</p>
    <h1 className="editorial-title mt-4 text-primary">Antes de salir.</h1>
    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Condiciones estimadas por un modelo y pronóstico para orientar la preparación de tu visita.</p>
    <Suspense fallback={<div className="mt-8"><WeatherLoading/></div>}><WeatherPanel/></Suspense>
  </main>;
}

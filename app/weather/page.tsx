import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "../components/page-hero";
import { WeatherLoading } from "../components/weather-states";
import { WeatherPanel } from "./weather-panel";

export const metadata: Metadata = { title: "Clima en Loreto | Amazonía Explorer AI", description: "Condiciones estimadas y pronóstico de destinos de Loreto con datos de Open-Meteo." };

export default function WeatherPage() {
  return <main id="main" className="flex-1">
    <PageHero eyebrow="Clima · Loreto, Perú" title="Antes de salir.">Condiciones estimadas por un modelo y pronóstico para orientar la preparación de tu visita.</PageHero>
    <div className="shell pb-12">
      <Suspense fallback={<WeatherLoading/>}><WeatherPanel/></Suspense>
    </div>
  </main>;
}

import { BUDGETS, type Itinerary, type PlanInput } from "../../lib/planner";
import { WeatherIcon } from "./weather-icon";

const soles = new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN", maximumFractionDigits: 0 });

export function ItineraryView({ itinerary, input, headingLevel = 2 }: { itinerary: Itinerary; input: PlanInput; headingLevel?: 2 | 3 }) {
  const Title = `h${headingLevel}` as const;
  const DayTitle = `h${(headingLevel + 1) as 3 | 4}` as const;
  const ActivityTitle = `h${(headingLevel + 2) as 4 | 5}` as const;
  return <article>
    <header className="forest p-5 md:p-6">
      <p className="eyebrow text-sun">Propuesta generada por IA · sin verificar</p>
      <Title className="mt-3 text-3xl font-bold tracking-tight text-accent">{itinerary.title}</Title>
      <p className="mt-3 leading-relaxed">{itinerary.summary}</p>
      <p className="data mt-4 text-sm text-muted-foreground">{input.days} {input.days === 1 ? "día" : "días"} · {input.travelers} {input.travelers === 1 ? "persona" : "personas"} · Presupuesto {BUDGETS[input.budget].toLowerCase()}</p>
    </header>
    <ol>
      {itinerary.days.map((day) => <li key={day.day} className="mt-8">
        <DayTitle className="border-b-4 border-primary pb-2 text-xl font-bold"><span className="data text-heat">Día {day.day}</span> · {day.title}</DayTitle>
        <ul>
          {day.activities.map((activity, index) => <li key={index} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-3 border-b border-border py-4">
            <span className="flex h-12 w-12 items-center justify-center border border-border bg-surface text-primary"><WeatherIcon kind={activity.period === "Noche" ? "cloudy" : activity.period === "Tarde" ? "partly" : "clear"} size={28}/></span>
            <div className="min-w-0">
              <p className="eyebrow text-muted-foreground">{activity.period} · {activity.locality}</p>
              <ActivityTitle className="mt-1 text-lg font-semibold">{activity.title}</ActivityTitle>
              <p className="mt-1 leading-relaxed">{activity.description}</p>
              <p className="data mt-2 text-sm text-muted-foreground">{activity.estimatedCostPen === null ? "Costo: sin estimación" : `Estimación de la IA: ${soles.format(activity.estimatedCostPen)} para el grupo`}</p>
            </div>
          </li>)}
        </ul>
      </li>)}
    </ol>
    <section aria-label="Advertencias" className="mt-8 border-2 border-heat bg-surface p-4">
      <p className="font-bold">Antes de viajar</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>Esta propuesta no confirma reservas, precios, horarios, disponibilidad ni condiciones de seguridad.</li>
        {itinerary.warnings.map((warning, index) => <li key={index}>{warning}</li>)}
      </ul>
    </section>
  </article>;
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { categories, destinations, getDestination, type Category } from "../../lib/destinations";
import { BUDGETS, LIMITS, parseItinerary, parsePlanInput, type Budget, type Itinerary, type PlanInput } from "../../lib/planner";
import { saveItinerary, type ActionState } from "../actions";
import { FormMessage } from "../components/form-message";
import { ItineraryView } from "../components/itinerary-view";
import { PhotoCredit } from "../components/photo-credit";

type Props = { aiReady: boolean; accountsReady: boolean; signedIn: boolean };
type Plan = { input: PlanInput; itinerary: Itinerary; requests: string[] };
const STORAGE = "amazonia.plan.v1";

/** El borrador permite volver después de ingresar sin perder el itinerario. */
function readDraft(): Plan | null {
  try {
    const draft = JSON.parse(sessionStorage.getItem(STORAGE) ?? "null");
    if (!draft) return null;
    const input = parsePlanInput(draft.input);
    return { input, itinerary: parseItinerary(draft.itinerary, input.days), requests: Array.isArray(draft.requests) ? draft.requests.map(String).slice(-10) : [] };
  } catch {
    return null;
  }
}

const subscribe = () => () => {};
export function PlannerApp(props: Props) {
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const requested = useSearchParams().get("destino");
  const preset = requested && getDestination(requested) ? requested : null;
  if (!hydrated) return <p role="status" className="eyebrow py-8">Preparando el planificador…</p>;
  return <Planner key={preset ?? ""} preset={preset} {...props}/>;
}

const control = "mt-1 min-h-12 w-full border border-border bg-surface px-3";

function Planner({ preset, aiReady, accountsReady, signedIn }: Props & { preset: string | null }) {
  const [plan, setPlan] = useState<Plan | null>(() => {
    const draft = readDraft();
    return draft && (!preset || draft.input.destination === preset) ? draft : null;
  });
  const [form, setForm] = useState<PlanInput>(() => plan?.input ?? { destination: preset ?? "iquitos", days: 3, travelers: 2, budget: "moderado", interests: ["Naturaleza"], notes: "" });
  const [instruction, setInstruction] = useState("");
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<ActionState>({ ok: false, message: "" });
  const [saving, setSaving] = useState(false);
  const retry = useRef<(() => void) | null>(null);
  const controller = useRef<AbortController | null>(null);
  const result = useRef<HTMLDivElement>(null);
  useEffect(() => () => controller.current?.abort(), []);

  async function generate(input: PlanInput, change: string | null) {
    retry.current = () => generate(input, change);
    setError("");
    setStatus("loading");
    controller.current?.abort();
    const current = (controller.current = new AbortController());
    try {
      const response = await fetch("/api/planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input, refinement: change && plan ? { instruction: change, previous: plan.itinerary } : null }),
        signal: AbortSignal.any([current.signal, AbortSignal.timeout(65_000)]),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(typeof body.error === "string" ? body.error : "");
      const next: Plan = { input, itinerary: parseItinerary(body.itinerary, input.days), requests: change ? [...(plan?.requests ?? []), change] : [] };
      setPlan(next);
      setSaved({ ok: false, message: "" });
      setInstruction("");
      try { sessionStorage.setItem(STORAGE, JSON.stringify(next)); } catch { /* sin almacenamiento, el plan sigue en pantalla */ }
      requestAnimationFrame(() => result.current?.focus());
    } catch (caught) {
      if (current.signal.aborted) return;
      setError(caught instanceof Error && caught.name === "Error" && caught.message ? caught.message : "No pudimos generar el itinerario. Revisa tu conexión.");
    } finally {
      if (controller.current === current) setStatus("idle");
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!form.interests.length) return setError("Elige al menos un interés.");
    try { generate(parsePlanInput(form), null); } catch (caught) { setError(caught instanceof Error ? caught.message : "Revisa los datos."); }
  }
  async function save() {
    if (!plan) return;
    setSaving(true);
    try { setSaved(await saveItinerary(plan.input, plan.itinerary)); }
    catch { setSaved({ ok: false, message: "No pudimos guardar. Revisa tu conexión." }); }
    finally { setSaving(false); }
  }
  const toggle = (interest: Category) => setForm((value) => ({ ...value, interests: value.interests.includes(interest) ? value.interests.filter((item) => item !== interest) : [...value.interests, interest] }));
  const busy = status === "loading";
  const destination = plan ? getDestination(plan.input.destination) : undefined;
  const loginHref = `/login?next=${encodeURIComponent(`/planner${plan ? `?destino=${plan.input.destination}` : ""}`)}`;

  return <div className="swiss-grid mt-8 items-start">
    <div className={`hero-copy ${plan ? "order-2 lg:order-1" : ""}`}>
      <form onSubmit={submit} className="space-y-5 border border-border p-4 md:p-6" aria-labelledby="form-title">
        <h2 id="form-title" className="text-2xl font-bold">Tu viaje</h2>
        <label className="block font-medium">Destino<select className={control} value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })}>{destinations.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}</select></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block font-medium">Días<input className={control} type="number" inputMode="numeric" min={1} max={LIMITS.days} required value={form.days || ""} onChange={(e) => setForm({ ...form, days: Number(e.target.value) })}/></label>
          <label className="block font-medium">Viajeros<input className={control} type="number" inputMode="numeric" min={1} max={LIMITS.travelers} required value={form.travelers || ""} onChange={(e) => setForm({ ...form, travelers: Number(e.target.value) })}/></label>
        </div>
        <label className="block font-medium">Presupuesto<select className={control} value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value as Budget })}>{Object.entries(BUDGETS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        <fieldset>
          <legend className="font-medium">Intereses</legend>
          <div className="mt-2 flex flex-wrap gap-2">{categories.map((interest) => <button key={interest} type="button" aria-pressed={form.interests.includes(interest)} onClick={() => toggle(interest)} className={`min-h-11 border border-border px-3 text-sm font-medium ${form.interests.includes(interest) ? "bg-accent text-accent-foreground" : "bg-surface"}`}>{form.interests.includes(interest) && <span aria-hidden="true">✓ </span>}{interest}</button>)}</div>
        </fieldset>
        <label className="block font-medium">Notas <span className="font-normal text-muted-foreground">(opcional)</span><textarea className={`${control} py-2`} rows={3} maxLength={LIMITS.notes} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Ritmo, necesidades de acceso, alimentación…"/></label>
        <p className="text-sm text-muted-foreground">Lo que escribas se envía a Google Gemini para generar la propuesta. No incluyas datos personales.</p>
        <button type="submit" disabled={busy || !aiReady} className="cta w-full disabled:cursor-not-allowed disabled:opacity-60">{busy ? "Generando…" : plan ? "Generar de nuevo" : "Generar itinerario"} <span aria-hidden="true">↗</span></button>
        {!aiReady && <p className="border-l-4 border-heat pl-3 font-medium">El planificador con IA todavía no está configurado en este entorno.</p>}
      </form>

      {plan && <section aria-labelledby="refine-title" className="mt-6 border border-border bg-surface p-4 md:p-6">
        <h2 id="refine-title" className="text-xl font-bold">Ajusta tu itinerario</h2>
        {plan.requests.length > 0 && <ol className="mt-3 space-y-2">{plan.requests.map((request, index) => <li key={index} className="border-l-4 border-primary pl-3"><span className="eyebrow block text-muted-foreground">Pediste</span>{request}</li>)}</ol>}
        <form className="mt-4" onSubmit={(event) => { event.preventDefault(); if (instruction.trim()) generate(plan.input, instruction.trim()); }}>
          <label className="block font-medium">¿Qué quieres cambiar?<textarea className={`${control} py-2`} rows={2} maxLength={LIMITS.instruction} required value={instruction} onChange={(e) => setInstruction(e.target.value)} placeholder="Por ejemplo: un ritmo más tranquilo"/></label>
          <button type="submit" disabled={busy || !aiReady || !instruction.trim()} className="mt-3 min-h-12 border border-border bg-background px-4 font-semibold disabled:opacity-60">Aplicar cambio</button>
        </form>
      </section>}
    </div>

    <div ref={result} tabIndex={-1} aria-busy={busy} className={`hero-art min-w-0 ${plan ? "order-1 lg:order-2" : ""}`}>
      <p role="status" className={busy ? "eyebrow mb-4 border-y-2 border-primary py-4" : "sr-only"}>{busy ? "La IA está preparando tu itinerario. Puede tardar un momento…" : plan ? "Itinerario listo." : ""}</p>
      {error && <div role="alert" className="mb-5 border-y-2 border-danger py-4"><p className="font-semibold text-danger"><span aria-hidden="true">✕ </span>{error}</p>{plan && <p className="mt-1 text-sm">Conservamos tu último itinerario.</p>}{retry.current && <button type="button" disabled={busy} onClick={() => retry.current?.()} className="cta mt-4">Reintentar</button>}</div>}
      {plan ? <>
        {destination?.photo && <figure className="border border-border bg-surface"><div className="relative aspect-[24/9]"><Image src={destination.photo.src} alt={destination.photo.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover"/></div><PhotoCredit photo={destination.photo} className="text-muted-foreground"/></figure>}
        <ItineraryView itinerary={plan.itinerary} input={plan.input}/>
        <div className="mt-6">
          {!accountsReady ? <p className="text-muted-foreground">El guardado aún no está habilitado en este entorno.</p>
            : signedIn ? <><button type="button" onClick={save} disabled={saving || saved.ok} className="cta disabled:opacity-60">{saving ? "Guardando…" : saved.ok ? "Guardado" : "Guardar itinerario"}</button><FormMessage state={saved}/>{saved.ok && <Link href="/dashboard/trips" className="nav-link underline underline-offset-4">Ver mis itinerarios</Link>}</>
            : <><Link href={loginHref} className="cta">Ingresa para guardar</Link><p className="mt-3 text-sm text-muted-foreground">Conservamos esta propuesta en esta pestaña mientras ingresas.</p></>}
        </div>
      </> : !busy && <div className="forest p-6 md:p-10"><p className="eyebrow text-sun">Tu itinerario aparecerá aquí</p><h2 className="section-title mt-3 text-accent">Cuéntanos cómo quieres viajar.</h2><p className="mt-4 max-w-lg leading-relaxed">Elige destino, duración e intereses. La IA propondrá un plan por días a partir de las fichas del catálogo. Verifica cada detalle antes de salir.</p></div>}
    </div>
  </div>;
}

import type { ActionState } from "../actions";

/** La región existe siempre para que los lectores de pantalla anuncien los cambios. */
export function FormMessage({ state }: { state: ActionState }) {
  return <p aria-live="polite" className={state.message ? `mt-3 border-l-4 pl-3 font-medium ${state.ok ? "border-primary" : "border-danger text-danger"}` : "sr-only"}>
    {state.message && <><span aria-hidden="true">{state.ok ? "✓ " : "✕ "}</span>{state.message}</>}
  </p>;
}

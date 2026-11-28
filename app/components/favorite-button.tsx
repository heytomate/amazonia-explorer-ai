"use client";

import { useState, useTransition } from "react";
import { setFavorite, type ActionState } from "../actions";
import { FormMessage } from "./form-message";

type Props = { slug: string; name: string; initial: boolean; onResult?: (result: ActionState) => void };

/** Con onResult, quien lo usa muestra el mensaje; si no, aparece bajo el botón. */
export function FavoriteButton({ slug, name, initial, onResult }: Props) {
  const [favorite, setValue] = useState(initial);
  const [state, setState] = useState<ActionState>({ ok: false, message: "" });
  const [pending, start] = useTransition();
  return <div>
    <button type="button" aria-pressed={favorite} disabled={pending} aria-label={`${favorite ? "Quitar" : "Guardar"} ${name} ${favorite ? "de" : "en"} favoritos`}
      onClick={() => start(async () => {
        const result = await setFavorite(slug, !favorite);
        if (onResult) onResult(result);
        else setState(result);
        if (result.ok) setValue(!favorite);
      })}
      className={`inline-flex min-h-12 items-center gap-3 border border-[#121611] px-4 font-semibold disabled:cursor-wait disabled:opacity-60 ${favorite ? "bg-accent text-accent-foreground" : "bg-surface text-[#121611]"}`}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill={favorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg>
      {pending ? "Guardando…" : favorite ? "En favoritos" : "Guardar en favoritos"}
    </button>
    {!onResult && <FormMessage state={state}/>}
  </div>;
}

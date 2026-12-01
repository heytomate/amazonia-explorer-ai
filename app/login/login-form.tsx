"use client";

import { useActionState, useState } from "react";
import { authenticate } from "../actions";
import { FormMessage } from "../components/form-message";

const input = "mt-1 min-h-12 w-full border border-border bg-surface px-3";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(authenticate, { ok: false, message: "" });
  const [signingUp, setSigningUp] = useState(false);
  const [visible, setVisible] = useState(false);
  return <>
    <div role="group" aria-label="Tipo de acceso" className="flex gap-2">
      {[["Ingresar", false], ["Crear cuenta", true]].map(([label, value]) => <button key={String(label)} type="button" aria-pressed={signingUp === value} onClick={() => setSigningUp(value as boolean)} className={`min-h-11 border border-border px-4 font-medium ${signingUp === value ? "bg-accent text-accent-foreground" : "bg-surface"}`}>{label}</button>)}
    </div>
    <form action={action} className="mt-6 space-y-5">
      <input type="hidden" name="next" value={next}/>
      <input type="hidden" name="intent" value={signingUp ? "signup" : "signin"}/>
      <label className="block font-medium">Correo electrónico<input className={input} type="email" name="email" autoComplete="email" required maxLength={254} key={state.email} defaultValue={state.email}/></label>
      <div>
        <label htmlFor="password" className="block font-medium">Contraseña</label>
        <div className="flex gap-2">
          <input id="password" className={input} type={visible ? "text" : "password"} name="password" autoComplete={signingUp ? "new-password" : "current-password"} required minLength={8} maxLength={72} aria-describedby="password-help"/>
          <button type="button" onClick={() => setVisible(!visible)} aria-pressed={visible} className="mt-1 min-h-12 shrink-0 border border-border bg-surface px-3 text-sm font-medium">{visible ? "Ocultar" : "Mostrar"}</button>
        </div>
        <p id="password-help" className="mt-1 text-sm text-muted-foreground">Mínimo 8 caracteres.</p>
      </div>
      <button type="submit" disabled={pending} className="cta w-full disabled:cursor-wait disabled:opacity-60">{pending ? "Procesando…" : signingUp ? "Crear mi cuenta" : "Entrar"} <span aria-hidden="true">↗</span></button>
      <FormMessage state={state}/>
    </form>
  </>;
}

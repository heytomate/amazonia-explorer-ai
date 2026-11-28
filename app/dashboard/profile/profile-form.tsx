"use client";

import { useActionState } from "react";
import { updateProfile } from "../../actions";
import { FormMessage } from "../../components/form-message";

export function ProfileForm({ displayName }: { displayName: string }) {
  const [state, action, pending] = useActionState(updateProfile, { ok: false, message: "" });
  return <form action={action} className="mt-6 max-w-md">
    <label className="block font-medium">Nombre visible<input name="displayName" required maxLength={60} key={displayName} defaultValue={displayName} autoComplete="nickname" className="mt-1 min-h-12 w-full border border-border bg-surface px-3"/></label>
    <button type="submit" disabled={pending} className="cta mt-5 disabled:opacity-60">{pending ? "Guardando…" : "Guardar perfil"}</button>
    <FormMessage state={state}/>
  </form>;
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getSession, requireUser } from "../lib/auth";
import { getDestination } from "../lib/destinations";
import { parseItinerary, parsePlanInput, ValidationError } from "../lib/planner";
import { safeNextPath } from "../lib/safe-redirect";

export type ActionState = { ok: boolean; message: string; email?: string };
const failed = (message: string): ActionState => ({ ok: false, message });
const done = (message: string): ActionState => ({ ok: true, message });
const field = (form: FormData, name: string) => {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
};

export async function authenticate(_state: ActionState, form: FormData): Promise<ActionState> {
  const { supabase } = await getSession();
  if (!supabase) return failed("Las cuentas todavía no están configuradas en este entorno.");
  const email = field(form, "email").trim();
  const password = field(form, "password");
  const signingUp = field(form, "intent") === "signup";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return { ...failed("Escribe un correo válido."), email };
  if (password.length < 8 || password.length > 72) return { ...failed("La contraseña debe tener entre 8 y 72 caracteres."), email };

  if (signingUp) {
    const site = process.env.NEXT_PUBLIC_SITE_URL;
    const { data, error } = await supabase.auth.signUp({ email, password, options: site ? { emailRedirectTo: new URL("/auth/confirm", site).toString() } : undefined });
    if (error) {
      console.error("Registro:", error.code ?? error.message);
      return { ...failed(error.code === "over_email_send_rate_limit" ? "Se alcanzó el límite de correos. Inténtalo más tarde." : "No pudimos crear la cuenta. Revisa los datos o intenta ingresar."), email };
    }
    if (!data.session) return { ...done("Revisa tu correo para confirmar la cuenta y luego ingresa."), email };
  } else {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { ...failed(error.code === "email_not_confirmed" ? "Confirma tu correo antes de ingresar." : "Correo o contraseña incorrectos."), email };
  }
  redirect(safeNextPath(field(form, "next")));
}

export async function signOut() {
  const { supabase } = await getSession();
  await supabase?.auth.signOut({ scope: "local" });
  redirect("/");
}

export async function setFavorite(slug: string, favorite: boolean): Promise<ActionState> {
  if (typeof slug !== "string" || !getDestination(slug)) return failed("Destino no válido.");
  const { supabase, user } = await requireUser(`/destinations/${slug}`);
  const { data: row } = await supabase.from("destinations").select("id").eq("slug", slug).maybeSingle();
  if (!row) return failed("El destino aún no está en la base de datos.");
  const { error } = favorite
    ? await supabase.from("favorites").upsert({ user_id: user.id, destination_id: row.id }, { onConflict: "user_id,destination_id", ignoreDuplicates: true })
    : await supabase.from("favorites").delete().eq("user_id", user.id).eq("destination_id", row.id);
  if (error) {
    console.error("Favorito:", error.code);
    return failed("No pudimos actualizar tus favoritos.");
  }
  revalidatePath("/dashboard", "layout");
  return done(favorite ? "Guardado en tus favoritos." : "Quitado de tus favoritos.");
}

export async function saveItinerary(rawInput: unknown, rawItinerary: unknown): Promise<ActionState> {
  const { supabase, user } = await getSession();
  if (!supabase) return failed("Las cuentas todavía no están configuradas en este entorno.");
  if (!user) return failed("Tu sesión terminó. Vuelve a ingresar para guardar.");
  try {
    const input = parsePlanInput(rawInput);
    const itinerary = parseItinerary(rawItinerary, input.days);
    const { error } = await supabase.from("itineraries").insert({ user_id: user.id, title: itinerary.title, input, itinerary });
    if (error) {
      console.error("Guardar itinerario:", error.code);
      return failed("No pudimos guardar el itinerario.");
    }
  } catch (error) {
    if (error instanceof ValidationError) return failed(error.message);
    throw error;
  }
  revalidatePath("/dashboard", "layout");
  return done("Itinerario guardado.");
}

export async function deleteItinerary(_state: ActionState, form: FormData): Promise<ActionState> {
  const { supabase, user } = await requireUser("/dashboard/trips");
  const id = field(form, "id");
  if (!/^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id)) return failed("Itinerario no válido.");
  const { data, error } = await supabase.from("itineraries").delete().eq("id", id).eq("user_id", user.id).select("id");
  if (error || !data?.length) return failed("No pudimos eliminar el itinerario.");
  revalidatePath("/dashboard", "layout");
  return done("Itinerario eliminado.");
}

export async function updateProfile(_state: ActionState, form: FormData): Promise<ActionState> {
  const { supabase, user } = await requireUser("/dashboard/profile");
  const name = field(form, "displayName").trim();
  if (!name || name.length > 60) return failed("El nombre debe tener entre 1 y 60 caracteres.");
  const { error } = await supabase.from("profiles").upsert({ user_id: user.id, display_name: name, updated_at: new Date().toISOString() });
  if (error) {
    console.error("Perfil:", error.code);
    return failed("No pudimos guardar tu perfil.");
  }
  revalidatePath("/dashboard", "layout");
  return done("Perfil guardado.");
}

import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createClient } from "./supabase/server";

export async function getSession() {
  await connection();
  const supabase = await createClient();
  if (!supabase) return { supabase: null, user: null };
  // getClaims verifica la firma del token; getSession no es fiable en el servidor.
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims ? { id: data.claims.sub, email: typeof data.claims.email === "string" ? data.claims.email : "" } : null;
  return { supabase, user };
}

export async function requireUser(next: string) {
  const { supabase, user } = await getSession();
  if (!supabase || !user) redirect(`/login?next=${encodeURIComponent(next)}`);
  return { supabase, user };
}

import "server-only";
import { requireUser } from "./auth";
import { getDestination, type Destination } from "./destinations";
import { parseItinerary, parsePlanInput, type Itinerary, type PlanInput } from "./planner";

export type Trip = { id: string; title: string; createdAt: string; plan: { input: PlanInput; itinerary: Itinerary } | null };

export async function getTrips(next: string, limit = 50) {
  const { supabase, user } = await requireUser(next);
  const { data, error } = await supabase.from("itineraries").select("id,title,input,itinerary,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(limit);
  if (error) return { error: true as const, trips: [] };
  const trips: Trip[] = data.map((row) => {
    // La base permite escribir JSON propio vía API: se valida otra vez antes de mostrarlo.
    let plan: Trip["plan"] = null;
    try {
      const input = parsePlanInput(row.input);
      plan = { input, itinerary: parseItinerary(row.itinerary, input.days) };
    } catch { /* registro con formato no compatible */ }
    return { id: row.id, title: row.title, createdAt: row.created_at, plan };
  });
  return { error: false as const, trips };
}

export async function getFavorites(next: string) {
  const { supabase, user } = await requireUser(next);
  const { data, error } = await supabase.from("favorites").select("created_at,destinations(slug)").eq("user_id", user.id).order("created_at", { ascending: false });
  if (error) return { error: true as const, favorites: [] as Destination[] };
  const favorites = data.flatMap((row) => {
    const related = row.destinations as unknown as { slug: string } | null;
    return (related && getDestination(related.slug)) ?? [];
  });
  return { error: false as const, favorites };
}

export async function getProfile(next: string) {
  const { supabase, user } = await requireUser(next);
  const { data, error } = await supabase.from("profiles").select("display_name").eq("user_id", user.id).maybeSingle();
  return { error: Boolean(error), email: user.email, displayName: (data?.display_name as string | undefined) ?? "" };
}

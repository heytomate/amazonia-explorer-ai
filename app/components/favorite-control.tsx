import Link from "next/link";
import { getSession } from "../../lib/auth";
import { FavoriteButton } from "./favorite-button";

export async function FavoriteControl({ slug, name }: { slug: string; name: string }) {
  const { supabase, user } = await getSession();
  if (!supabase) return null;
  if (!user) return <Link className="nav-link font-medium text-primary underline underline-offset-4" href={`/login?next=${encodeURIComponent(`/destinations/${slug}`)}`}>Ingresa para guardar en favoritos</Link>;
  const { data, error } = await supabase.from("favorites").select("destinations!inner(slug)").eq("destinations.slug", slug).limit(1);
  if (error) return <p className="text-sm text-danger">✕ No pudimos consultar tus favoritos.</p>;
  return <FavoriteButton slug={slug} name={name} initial={data.length > 0}/>;
}

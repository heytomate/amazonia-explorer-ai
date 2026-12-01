-- Amazonía Explorer AI · esquema del MVP con seguridad por filas.

create table public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  locality text not null,
  categories text[] not null default '{}',
  description text not null default '',
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  source jsonb not null default '{}'::jsonb,
  published boolean not null default false
);

create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 60),
  updated_at timestamptz not null default now()
);

create table public.favorites (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  destination_id uuid not null references public.destinations (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, destination_id)
);

create table public.itineraries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  input jsonb not null check (pg_column_size(input) <= 8192),
  itinerary jsonb not null check (pg_column_size(itinerary) <= 65536),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index itineraries_user_created on public.itineraries (user_id, created_at desc);

alter table public.destinations enable row level security;
alter table public.profiles enable row level security;
alter table public.favorites enable row level security;
alter table public.itineraries enable row level security;

-- Privilegios mínimos: primero se retira todo y luego se concede lo necesario.
revoke all on public.destinations, public.profiles, public.favorites, public.itineraries from anon, authenticated;
grant select on public.destinations to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, delete on public.favorites to authenticated;
grant select, insert, delete on public.itineraries to authenticated;

create policy "catálogo publicado visible" on public.destinations
  for select to anon, authenticated using (published);

create policy "leer perfil propio" on public.profiles
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "crear perfil propio" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "editar perfil propio" on public.profiles
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "leer favoritos propios" on public.favorites
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "crear favoritos propios" on public.favorites
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "borrar favoritos propios" on public.favorites
  for delete to authenticated using ((select auth.uid()) = user_id);

create policy "leer itinerarios propios" on public.itineraries
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "crear itinerarios propios" on public.itineraries
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "borrar itinerarios propios" on public.itineraries
  for delete to authenticated using ((select auth.uid()) = user_id);

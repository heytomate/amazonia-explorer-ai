begin;
create extension if not exists pgtap with schema extensions;
select plan(16);

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'a@example.test'),
  ('00000000-0000-0000-0000-00000000000b', 'b@example.test');
insert into public.destinations (slug, name, locality, published) values ('borrador', 'Borrador', 'Loreto', false);

-- Visitante
set local role anon;
select is((select count(*) from public.destinations)::int, 6, 'visitante ve solo el catálogo publicado');
select throws_ok('select * from public.favorites', '42501', null, 'visitante no lee favoritos');
select throws_ok('select * from public.itineraries', '42501', null, 'visitante no lee itinerarios');
select throws_ok('select * from public.profiles', '42501', null, 'visitante no lee perfiles');
select throws_ok($$update public.destinations set name = 'x'$$, '42501', null, 'visitante no edita el catálogo');

-- Usuaria A crea sus datos
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}';
select lives_ok($$insert into public.profiles (user_id, display_name) values ('00000000-0000-0000-0000-00000000000a', 'A')$$, 'A crea su perfil');
select lives_ok($$insert into public.favorites (destination_id) select id from public.destinations where slug = 'iquitos'$$, 'A guarda un favorito');
select throws_ok($$insert into public.favorites (destination_id) select id from public.destinations where slug = 'iquitos'$$, '23505', null, 'el favorito no se duplica');
select lives_ok($$insert into public.itineraries (title, input, itinerary) values ('Viaje A', '{}', '{}')$$, 'A guarda un itinerario');
select throws_ok($$insert into public.itineraries (user_id, title, input, itinerary) values ('00000000-0000-0000-0000-00000000000b', 'x', '{}', '{}')$$, '42501', null, 'A no crea datos a nombre de B');

-- B no ve ni modifica los datos de A
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}';
select is((select count(*) from public.favorites)::int + (select count(*) from public.itineraries)::int + (select count(*) from public.profiles)::int, 0, 'B no ve datos de A');
delete from public.itineraries;
delete from public.favorites;
update public.profiles set display_name = 'intruso';
select throws_ok($$update public.itineraries set title = 'x'$$, '42501', null, 'los itinerarios no se editan directamente');
select throws_ok($$delete from public.destinations$$, '42501', null, 'una cuenta no borra el catálogo');

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}';
select is((select count(*) from public.itineraries)::int, 1, 'el itinerario de A sigue intacto');
select is((select count(*) from public.favorites)::int, 1, 'el favorito de A sigue intacto');
select is((select display_name from public.profiles), 'A', 'el perfil de A sigue intacto');

select * from finish();
rollback;

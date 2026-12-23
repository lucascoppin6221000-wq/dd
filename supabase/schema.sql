-- =============================================================================
-- CODE PÉNAL IMPERIVM — stockage Supabase
-- Projet : rwwjfwhqfqzyjydjatod
-- À exécuter dans Supabase → SQL Editor → New query → Run.
--
-- La table `public.pn_store` stocke l'état de l'application par clé JSON :
--   grades            → { version, grades: [...] }
--   generated_codes   → [ { code, grade, corps, holderName, ... } ]
--   pv_reports        → [ { id, text, createdAt, createdByCode, ... } ]
--   pv_history        → [ ... ]
--   dossier:<code>    → { ... }  (dossier en cours par code agent)
--
-- /!\ Site statique sans serveur d'authentification : les politiques RLS
-- ci-dessous autorisent la clé publishable (rôle anon) à lire et écrire.
-- C'est volontaire pour permettre la synchronisation depuis le navigateur,
-- mais cela signifie que toute personne disposant de la clé publishable peut
-- lire/écrire ces données. Ne pas y stocker de secrets.
-- =============================================================================

create table if not exists public.pn_store (
  key text primary key
    check (char_length(key) between 1 and 120 and key ~ '^[a-z0-9:_-]+$'),
  value jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by text
);

comment on table public.pn_store is
  'État JSON de l''application Imperivm (grades, codes générés, PV, historique, dossiers).';
comment on column public.pn_store.updated_by is
  'Code agent à l''origine de la dernière écriture (informatif).';

create or replace function public.pn_store_touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists pn_store_touch_updated_at on public.pn_store;
create trigger pn_store_touch_updated_at
  before insert or update on public.pn_store
  for each row execute function public.pn_store_touch_updated_at();

alter table public.pn_store enable row level security;

drop policy if exists "pn_store_read_public" on public.pn_store;
create policy "pn_store_read_public"
  on public.pn_store
  for select
  to anon, authenticated
  using (true);

drop policy if exists "pn_store_insert_public" on public.pn_store;
create policy "pn_store_insert_public"
  on public.pn_store
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "pn_store_update_public" on public.pn_store;
create policy "pn_store_update_public"
  on public.pn_store
  for update
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "pn_store_delete_public" on public.pn_store;
create policy "pn_store_delete_public"
  on public.pn_store
  for delete
  to anon, authenticated
  using (true);

grant select, insert, update, delete on table public.pn_store to anon, authenticated;

-- Demande à PostgREST (API REST Supabase) de recharger le cache du schéma.
notify pgrst, 'reload schema';

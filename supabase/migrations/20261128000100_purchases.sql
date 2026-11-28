-- Prepared for a future one-time purchase (checklist item 12). NOTHING uses it
-- yet: all of Daftar stays free and no payment provider is integrated.
--
-- Rules:
--   * a signed-in user can READ only their own purchases (RLS select-own);
--   * there are NO insert/update/delete policies or grants for anon or
--     authenticated, so no browser/app can grant itself access. Rows will only
--     be written by a future server-side webhook that verifies the payment
--     provider's signature, using a server-only credential (never shipped in
--     the site, the APK or the desktop app).
create table public.purchases (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  product text not null check (char_length(product) <= 64),
  provider text not null check (char_length(provider) <= 32),
  provider_ref text not null check (char_length(provider_ref) <= 128),
  created_at timestamptz not null default now(),
  unique (provider, provider_ref)
);
create index purchases_user_id_idx on public.purchases (user_id);

alter table public.purchases enable row level security;

create policy "purchases: read own" on public.purchases
  for select to authenticated using ((select auth.uid()) = user_id);

revoke all on public.purchases from anon, authenticated;
grant select on public.purchases to authenticated;

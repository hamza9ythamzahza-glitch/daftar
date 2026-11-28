-- Daftar backend schema (Supabase project "daftar").
-- Applied with the Supabase migration tooling (not scripts/migrate.mjs, which
-- only handles the template's migrations/ directory).
--
-- Tables:
--   profiles       one row per account (created automatically on sign-up)
--   progress       one row per account: lesson checks + finished units, each
--                  item stored as {"v": boolean, "t": epoch-ms} for merging
--   error_reports  insert-only client error log (no reads from the API)
-- Row Level Security: every user can only read/write their own rows.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  checks jsonb not null default '{}'::jsonb,
  done jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint progress_checks_object check (jsonb_typeof(checks) = 'object'),
  constraint progress_done_object check (jsonb_typeof(done) = 'object'),
  -- abuse guard: real progress is a few KB; refuse anything huge
  constraint progress_size check (pg_column_size(checks) + pg_column_size(done) < 262144)
);

create table public.error_reports (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  user_id uuid default auth.uid() references auth.users (id) on delete set null,
  source text not null check (char_length(source) <= 40),
  message text not null check (char_length(message) <= 1000),
  context jsonb check (context is null or pg_column_size(context) < 4096)
);
create index error_reports_created_at_idx on public.error_reports (created_at);
create index error_reports_user_id_idx on public.error_reports (user_id);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.error_reports enable row level security;

-- profiles: read own row only (rows are created by the trigger below)
create policy "profiles: read own" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

-- progress: full access to own row only
create policy "progress: read own" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "progress: insert own" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "progress: update own" on public.progress
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "progress: delete own" on public.progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- error_reports: insert only (no select/update/delete through the API)
create policy "error_reports: insert" on public.error_reports
  for insert to anon, authenticated
  with check (user_id is null or user_id = (select auth.uid()));

revoke all on public.profiles, public.progress, public.error_reports from anon;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.progress to authenticated;
grant insert (source, message, context) on public.error_reports to anon, authenticated;

-- keep updated_at honest (server clock)
create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end;
$$;
create trigger progress_touch before insert or update on public.progress
  for each row execute function public.touch_updated_at();

-- rate limit error reports: max 20 per account (or 200 anonymous in total)
-- per 10 minutes
create function public.error_reports_rate_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  recent int;
begin
  if new.user_id is not null then
    select count(*) into recent from public.error_reports
      where user_id = new.user_id and created_at > now() - interval '10 minutes';
    if recent >= 20 then
      raise exception 'rate limit' using errcode = 'P0001';
    end if;
  else
    select count(*) into recent from public.error_reports
      where user_id is null and created_at > now() - interval '10 minutes';
    if recent >= 200 then
      raise exception 'rate limit' using errcode = 'P0001';
    end if;
  end if;
  return new;
end;
$$;
create trigger error_reports_rate_limit before insert on public.error_reports
  for each row execute function public.error_reports_rate_limit();

-- profile row for every new account
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id) on conflict do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- "delete my account": removes the auth user; profiles/progress cascade,
-- error reports keep no link (user_id set null).
create function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not signed in' using errcode = '28000';
  end if;
  delete from public.error_reports where user_id = uid;
  delete from auth.users where id = uid;
end;
$$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.error_reports_rate_limit() from public, anon, authenticated;
revoke execute on function public.touch_updated_at() from public, anon, authenticated;

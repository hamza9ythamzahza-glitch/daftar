-- Least privilege: Supabase gives anon/authenticated broad table grants by
-- default. RLS already blocks other users' rows; these revokes also stop a
-- signed-in user from e.g. backdating error_reports.created_at to dodge the
-- rate limit, or updating/deleting their profile row directly.
revoke all on public.profiles, public.progress, public.error_reports, public.purchases
  from anon, authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.progress to authenticated;
grant select on public.purchases to authenticated;
grant insert (source, message, context) on public.error_reports to anon, authenticated;

-- Future tables in public must opt in to grants explicitly.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on functions from anon, authenticated, public;

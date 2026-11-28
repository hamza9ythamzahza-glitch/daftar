-- Retention and a tighter, concurrency-safe rate limit for error_reports
-- (review notes from Hamza and lm9ewd, before going live).
--
-- 1. Anonymous inserts: 50 per 10 minutes (was 200). Signed-in: still 20.
-- 2. The count is taken under pg_advisory_xact_lock so concurrent requests
--    cannot slip past the cap (a 40-at-once test previously accepted 35).
-- 3. pg_cron deletes rows older than 7 days every night (03:15 UTC).
-- Message already capped at 1000 chars, context at 4 KB — unchanged.

create or replace function public.error_reports_rate_limit() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  recent int;
begin
  -- Namespace 8811001 is unique to this limiter (avoids colliding with other locks).
  -- Authenticated: lock on the user id; anonymous: lock on a fixed key (0).
  if new.user_id is not null then
    perform pg_advisory_xact_lock(8811001, hashtext(new.user_id::text));
    select count(*) into recent from public.error_reports
      where user_id = new.user_id and created_at > now() - interval '10 minutes';
    if recent >= 20 then
      raise exception 'rate limit' using errcode = 'P0001';
    end if;
  else
    perform pg_advisory_xact_lock(8811001, 0);
    select count(*) into recent from public.error_reports
      where user_id is null and created_at > now() - interval '10 minutes';
    if recent >= 50 then
      raise exception 'rate limit' using errcode = 'P0001';
    end if;
  end if;
  return new;
end;
$$;

revoke execute on function public.error_reports_rate_limit() from public, anon, authenticated;

create or replace function public.purge_old_error_reports() returns integer
language plpgsql security definer set search_path = '' as $$
declare
  n int;
begin
  delete from public.error_reports where created_at < now() - interval '7 days';
  get diagnostics n = row_count;
  return n;
end;
$$;

revoke execute on function public.purge_old_error_reports() from public, anon, authenticated;

create extension if not exists pg_cron with schema extensions;

-- Idempotent: drop a previous schedule with the same name, then (re)create it.
do $$
declare
  jid bigint;
begin
  for jid in select jobid from cron.job where jobname = 'purge-error-reports' loop
    perform cron.unschedule(jid);
  end loop;
end;
$$;

select cron.schedule(
  'purge-error-reports',
  '15 3 * * *',
  'select public.purge_old_error_reports()'
);

# Daftar backend (accounts + progress sync)

Daftar stays **offline-first**: every lesson works without an account or
internet. An optional account syncs progress between the site, the Android
app and the desktop app.

## Production checklist status

| # | Item | Status |
|---|------|--------|
| 01 | Frontend | Vite/TanStack Start on Vercel; new pages `/account` (sign in / sign up / reset / delete) and `/privacy`. |
| 02 | Database | Supabase project `daftar` (ref `axywjobzprjaflhuhcrj`, region eu-west-3 Paris, Free plan). Schema in `supabase/migrations/`. Tables: `profiles`, `progress`, `error_reports`, `purchases` (unused yet). |
| 03 | Login | Supabase Auth, email + password, email confirmation and password reset. Optional. |
| 04 | Permissions | Row Level Security on every table: users read/write only their own `progress`; read own `profiles`/`purchases`; `error_reports` insert-only; least-privilege grants. No service-role key in any client. |
| 05 | Secrets | Only `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` (public by design) via env vars (`.env.example`). `.env*` is git-ignored. Server-only keys never go in `VITE_` vars. |
| 06 | Hosting | Vercel. Security headers in `vercel.json`: CSP (only self, Google Fonts, the Supabase project and the grok.com "Created with Grok" pill script required by the template), HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy. |
| 07 | Domain & HTTPS | `daftar-psi-six.vercel.app` (HTTPS by Vercel). No custom domain (owner decision). |
| 08 | Rate limiting | Supabase Auth built-in limits (sign-in/sign-up/OTP/emails per hour). Client: sync is debounced (2 s) and throttled (≥ 5 s between requests). DB: progress size cap (256 KB), error reports limited by trigger (20 per account / 50 anonymous per 10 min, under an advisory lock so concurrent requests cannot slip past the cap). A nightly pg_cron job (`purge-error-reports`, 03:15 UTC) deletes error reports older than 7 days. |
| 09 | Logs | `src/lib/cloud/log.ts`: structured JSON console errors; max 5 per session stored in `error_reports` (view in Supabase Table editor). Supabase dashboard → Logs for Auth/API; Vercel → Logs for the site. |
| 10 | Alerts | `docs/github-workflows/uptime.yml` (copy to `.github/workflows/` to enable — needs a GitHub login with workflow permission): every 30 min, opens/updates a GitHub issue labelled `uptime` on failure and closes it on recovery. Set repo variable `SUPABASE_ANON_KEY` to also check Supabase (this also keeps the Free project from pausing for inactivity). |
| 11 | Backups | Free plan has **no** downloadable daily backups (Pro: 7 days). Use `scripts/db-export.sh` (pg_dump) manually. The script writes outside the repo (`$HOME/daftar-backups/…` by default, mode 700/600) and refuses a path inside git. `auth-data.sql` contains emails and password hashes — treat it as a secret (never commit, email or share). Upgrade to Pro ($25/month) for automatic daily backups — owner decision. |
| 12 | Payments | Pending owner decision (one-time purchase: what it unlocks, price, provider). Only the `purchases` table exists: RLS read-own, **no** client insert/update/delete; rows will be written only by a server-side webhook that verifies the provider signature. Everything is free today. Paid content must later be served from the server (not bundled in APK/desktop). |
| 13 | Emails | Account emails only (sign-up confirmation, password reset) via Supabase Auth. Note: Supabase's built-in sender only delivers to the project team's addresses and is heavily rate-limited; real users need custom SMTP (see below). |
| 14 | Privacy policy | `/privacy` in Arabic + short French. Contact placeholder to fill in `src/components/daftar/privacy.tsx`. |

## Sync and merge

`src/lib/cloud/merge.ts` (tested in `merge.test.ts`): each check/finished unit
is `{v, t}` (value + last-change time). Merge keeps the newest change per item;
old progress without times counts as `t = 0`; on a tie `true` wins, so local
progress is never lost when signing in. `src/lib/cloud/sync.ts` pulls, merges,
saves locally and pushes on sign-in, app start, reconnect and (debounced) after
each change. Sign-out keeps local progress unless the user chooses «مسح البيانات المحلية». A different account signing in on the same device loads only that account's server progress (it does not inherit the previous account's local checks). Deleting the account
(`delete_my_account()` RPC, callable only for the caller's own account) removes
the auth user, profile, progress and the user's error reports.

## Apps

* Android (Capacitor): same code; syncs when online and signed in, offline otherwise.
* Desktop (Electron): `desktop/main.cjs` blocks every network request except
  HTTPS/WSS to `axywjobzprjaflhuhcrj.supabase.co`.
* App builds need the two `VITE_SUPABASE_*` variables at build time (e.g.
  `.env.local`). New app builds are not published yet.

## Owner actions in the Supabase dashboard (need Hamza's sign-in)

The connector cannot change Auth settings, so these have to be set in the
dashboard of project `daftar` (`axywjobzprjaflhuhcrj`) only:

1. Authentication → URL Configuration:
   - Site URL: `https://daftar-psi-six.vercel.app` (exact, no trailing slash).
   - Redirect URLs (exact list, **no** wildcard `*.vercel.app`):
     - `https://daftar-psi-six.vercel.app/account`
     - the current Vercel preview URL + `/account` only while testing `feat/backend`
       (remove it after go-live).
   Until this is set, confirmation/reset links fall back to Supabase's default
   `localhost` site URL and will not open the real site.
2. Authentication → Providers → Email: minimum password length **8**.
3. Authentication → SMTP: add a custom SMTP sender so real users receive emails
   (free tiers exist, e.g. Resend or Brevo; needs an account in the owner's name).
4. Authentication → Rate limits: defaults are fine; optionally lower
   "sign-ups/sign-ins per 5 min per IP".
5. Optional: Authentication → Attack protection → enable CAPTCHA, leaked-password protection (Pro).
6. After go-live, open Database → Extensions / Scheduled jobs and confirm
   `purge-error-reports` (`15 3 * * *`) has a successful run in its history.

Email links from the APK and the desktop app always point at the production
`/account` page (never `localhost`).

# Daftar — guide de handoff pour une autre IA

This file replaces the leftover Grok Build workspace contract. It is the
project handoff for any developer or AI continuing Daftar. Paste it into
another AI along with the repo.

**Full product overview** (architecture, 14-point launch checklist, tests,
security review): [Daftar — تقرير كامل للتطبيق](https://app.notion.com/p/426509dbbde481d291eef8c5134f4d71).
This file is the technical companion: how to run, test, build and change the
code without breaking production.

Current baseline: branch `main` = `feat/backend` = commit `b500a8d`.

---

## Projet

Daftar is a Spanish course in Arabic (A1–C2, 36 units). Offline-first;
optional email/password accounts sync progress between the website, the
Android app and the desktop app. **Fully free** — no payment, paywall or
subscription. Production site: <https://daftar-psi-six.vercel.app>.

## Dépôt

- Public repo: <https://github.com/hamza9ythamzahza-glitch/daftar>
- Read `docs/BACKEND.md` for the accounts/sync backend and the launch checklist.
- Schema changes go only in new files under `supabase/migrations/` (not the
  leftover `migrations/` directory — see “Code héritage” below).

## Pile technique

- Web: Vite + TanStack Start (Nitro) + React + TypeScript, Tailwind / Radix UI
- Hosting: Vercel (Hobby). A push to `main` auto-deploys production.
- Backend: Supabase project `daftar`, ref `axywjobzprjaflhuhcrj` (Free, eu-west-3 Paris). Auth emails use custom SMTP (Brevo), configured in the Supabase dashboard — not in this repo.
- Android: Capacitor (`android/`), `appId` `app.daftar.notebook`, `webDir` `dist/client`
- Desktop: Electron (`desktop/`, entry `desktop/main.cjs`)
- Fonts (self-hosted, no visitor request to Google): Reem Kufi, Rubik, Young Serif in `public/fonts/`

## Carte des dossiers

| Path | Role |
| --- | --- |
| `src/routes/` | Pages: `index` (`/`), `toc` (`/toc`), `u.$id` (`/u/:id` lesson), `account` (`/account`), `privacy` (`/privacy`) |
| `src/components/daftar/` | UI: home, lesson view (`page-view`, `blocks`), account, privacy, search, toc, shell, progress store, app download section |
| `src/lib/curriculum/` | Course content (units A1–C2, conjugation, reviews) |
| `src/lib/cloud/` | Supabase client, sync, merge (newest change wins per item), logging, email redirect, ownership |
| `src/lib/app-target.ts` | `IS_ANDROID_APP` when `VITE_DAFTAR_APP=1` (offline app builds) |
| `src/lib/app-release.ts` | Download links / hashes for published APK and desktop builds |
| `supabase/migrations/` | Daftar DB schema (4 SQL migrations) |
| `public/fonts/` | Self-hosted web fonts + `fonts.css` |
| `vercel.json` | Security headers (CSP: `self` + this Supabase project only; HSTS, etc.) |
| `scripts/app-offline-fonts.mjs` | After `vite build`, embeds fonts into `dist/client/fonts/` for APK/desktop |
| `scripts/desktop-build.mjs` | Packs the desktop app (`npm run desktop:pack`) |
| `scripts/db-export.sh` | Manual Supabase backup (writes **outside** the repo) |
| `docs/github-workflows/uptime.yml` | Uptime workflow **not enabled yet** — copy to `.github/workflows/` to activate |
| `android/` | Capacitor Android project |
| `desktop/` | Electron app; outputs go to `desktop/release/` (gitignored) |
| `.env.example` | Public env var names to copy into `.env.local` |

### Routes

- `/` home
- `/toc` table of contents
- `/u/:id` lesson / unit page
- `/account` sign up, sign in, password reset, delete account, clear local data
- `/privacy` privacy policy (Arabic + short French), with the owner contact email

## Installation locale

Node is not pinned in `package.json`. Vite 8 / Nitro require **Node `^20.19.0` or `>=22.12.0`**. Use current Node 22 LTS or Node 24.

```bash
git clone https://github.com/hamza9ythamzahza-glitch/daftar.git
cd daftar
cp .env.example .env.local   # fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (public values only)
npm install
npm run dev                  # Vite via scripts/with-app-env.mjs, host 0.0.0.0, port 8080
npm run typecheck
npm run lint
npm run build                # vite build, then npm run db:migrate (see warning below)
npm run preview
```

`npm run build` also runs `npm run db:migrate`. That script applies files in
the leftover `migrations/` directory (not `supabase/migrations/`) only if
`DATABASE_URL` is set; if it is unset, it exits 0 and does nothing. **Never**
point `DATABASE_URL` at the production Supabase database, and never run
`db:setup` or destructive tests against production.

## Tests

The `test` script in `package.json` is two commands:

1. `node --test 'scripts/**/*.test.mjs'`
2. `node --experimental-strip-types --test` followed by this list:
   `src/lib/app-data/app-data.test.ts`
   `src/lib/app-data/readiness-schedule.test.ts`
   `src/lib/auth/gate-identity.test.ts`
   `src/lib/auth/sign-in-gate.test.ts`
   `src/lib/curriculum/conjugation.test.ts`
   `src/lib/cloud/merge.test.ts`
   `src/lib/cloud/redirect.test.ts`
   `src/lib/cloud/ownership.test.ts`

**`npm test` currently fails.** The first part loads leftover script tests that
read `.grok/skills/og/references` (and related `.grok` paths). `.grok` is
gitignored and is not in this repo, so that directory is missing. Do not
“fix” this by adding Grok builder files.

For Daftar-relevant unit tests, run the second command, or at least:

```bash
node --experimental-strip-types --test \
  src/lib/curriculum/conjugation.test.ts \
  src/lib/cloud/merge.test.ts \
  src/lib/cloud/redirect.test.ts \
  src/lib/cloud/ownership.test.ts
```

RLS and `error_reports` rate-limit tests (20 per account, 50 anonymous / 10 min)
are **not in the repo**; they were run by the tester against a separate database
copy. Do not run those (or any destructive DB test) against production.
If they are later added to the repo, run them on a scratch Supabase project
before changing schema or triggers.

## Android (Capacitor)

```bash
npm run app:icons    # optional: regenerate icons from resources/*.svg
npm run app:build    # DAFTAR_APP=1 VITE_DAFTAR_APP=1 vite build, then
                     # scripts/app-offline-fonts.mjs, then cap sync android
npm run app:apk      # app:build + cd android && ./gradlew --no-daemon assembleRelease
```

- Web bundle lives in `dist/client` (`capacitor.config.ts` `webDir`).
- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` must be present at **build**
  time (e.g. `.env.local`). The published v1.1.0 APK does not yet include the
  backend or the current self-hosted fonts — rebuilding is an open TODO.
- Release signing: the keystore and passwords live **outside git**. Gradle
  reads `DAFTAR_KEYSTORE_PROPERTIES` (default path
  `/workspace/daftar-keystore/keystore.properties`) with `storeFile`,
  `storePassword`, `keyAlias`, `keyPassword`. `.gitignore` already excludes
  `*.jks`, `*.keystore`, `keystore.properties`, `password.txt`, APKs.
- **Never give the keystore (or its password) to an AI, never commit it, never
  print the password.** Losing it means you cannot update the app on Play Store.

## Desktop (Electron)

```bash
npm run desktop:pack -- dir     # unpacked Linux directory (default if omitted: dir)
npm run desktop:pack -- linux   # x64 AppImage
npm run desktop:pack -- win     # NSIS installer + portable exe
```

`scripts/desktop-build.mjs` builds the same offline `dist/client` bundle
(`VITE_DAFTAR_APP=1` + `app-offline-fonts.mjs`), copies it to `desktop/app`,
and runs electron-builder. Outputs go to `desktop/release/` (gitignored).
Builds are unsigned. Needs the two `VITE_SUPABASE_*` variables at build time.
`desktop/main.cjs` allows network only to this project's Supabase host
(HTTPS/WSS). If you add another external host, update that allowlist **and**
the CSP in `vercel.json`.

## Variables d'environnement (noms uniquement — jamais les valeurs)

**Used by Daftar (set these):**

| Name | Where | Notes |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | Vercel Production (and Preview if needed); `.env.local` for local and app builds | Public. Ends up in the site, APK and desktop app. |
| `VITE_SUPABASE_ANON_KEY` | Same | Public anon/publishable key only. **Never** a `service_role` key. |
| `VITE_DAFTAR_APP` / `DAFTAR_APP` | Set to `1` by `app:build` / `desktop:pack` | Offline app build flag. |
| `DAFTAR_KEYSTORE_PROPERTIES` | Local Android release builds only | Path to the keystore properties file, kept outside the repo. |
| `DAFTAR_DB_URL` | Owner's machine only, for `scripts/db-export.sh` | Session pooler URL. Type it in a local terminal; never paste it in chat or commit it. |

**Leftover names still referenced in template code — do not confuse them with Daftar accounts, and do not put production secrets in them:**

| Name | Role |
| --- | --- |
| `VITE_AUTH_ENABLED` | Old better-auth / preview gate. Daftar accounts use Supabase via `src/lib/cloud/`, not this. |
| `DATABASE_URL` | Used by `scripts/migrate.mjs` and `src/lib/db.ts` (PGLite / leftover SQL in `migrations/`). Leave unset for normal Daftar work. Never point it at production Supabase. |
| `VITE_STUN_URLS` | Leftover `src/lib/multiplayer/p2p.ts`, unused by the Daftar UI. |
| `SUPABASE_URL` / `SUPABASE_ANON_KEY` | Repo variables for the **optional** uptime workflow (`docs/github-workflows/uptime.yml`), not `VITE_` prefixed. |

SMTP (Brevo) is configured in the **Supabase dashboard** (Authentication → SMTP). Do not put the SMTP password or any Brevo key in env files, Vercel `VITE_` vars, the repo, or a chat.

## Backend (Supabase)

- Project ref: `axywjobzprjaflhuhcrj` (org separate from any other app; never use another project's database).
- Tables: `profiles`, `progress` (jsonb, 256 KB cap), `error_reports` (insert-only; trigger rate limit under an advisory lock: **20 / account / 10 min**, **50 anonymous / 10 min**; purged after 7 days), `purchases` (empty, kept for a possible future paid add-on; read-own only, **no** client insert/update/delete).
- RLS on every table. `delete_my_account()` RPC deletes only the caller's data; other functions are not executable by `anon` / `authenticated`.
- Migrations: `supabase/migrations/` (`20261128000000` … `000300`). Apply with Supabase migration tooling, not `scripts/migrate.mjs`.
- pg_cron job `purge-error-reports` at **03:15 UTC** (`15 3 * * *`).
- Auth: email + password, confirmation and reset emails via Brevo SMTP (dashboard). Site URL must stay the production site root (`https://daftar-psi-six.vercel.app`); the production `/account` page goes in Redirect URLs (apps also redirect there, never `localhost`). Password minimum length 8.

## Déploiement

- Push to `main` **auto-deploys** Vercel production: <https://daftar-psi-six.vercel.app>
- Other branches get **SSO-protected** preview deployments (not a public demo link).
- Work on a feature branch, test on a preview, merge to `main` only after the owner explicitly approves a production deploy.
- Do not force-push, amend, or rebase already-pushed commits. Stage files by path.

## Clés localStorage

Do not rename these or existing users lose progress:

- `daftar-checks-v1`, `daftar-done-v1`, `daftar-hide-ar`, `daftar-theme`, `daftar-last`
- also `daftar-sync-times-v1` (per-item merge timestamps) and `daftar-cloud-user-v1` (last signed-in user on the device)

## Code héritage (ne pas réactiver)

The repo still contains leftover builder-template code that is **not** the
Daftar account system: `src/lib/auth/`, `src/lib/db.ts`, `src/lib/app-data/`,
`src/lib/multiplayer/`, `migrations/` (including `migrations/auth/`), and some
`scripts/*` tests. Do not reintroduce builder branding, a `.grok/` tree, or a
service-role key in the frontend. Daftar cloud features live in `src/lib/cloud/`.

## Règles à respecter

- Keep the app working **offline**; accounts stay **optional**.
- The app stays **free**. Keep the empty `purchases` table. If paid content is ever added, serve it from the server only after a verified purchase; **never** ship it inside the APK or desktop app; only a signed server webhook may write `purchases`.
- Keep the Daftar Supabase project separate from any other database.
- **RLS on every table.** Never drop it.
- Never add the Supabase `service_role` key (or any server secret) to the frontend, to a `VITE_` variable, to the APK, or to the desktop app.
- No secrets in code, in git, or in chat. Use `.env.local`, Vercel env, or the Supabase dashboard.
- Never run `db:setup`, migrations against production via `DATABASE_URL`, or destructive tests on production.
- Keep fonts self-hosted. If you add an external host, update the CSP in `vercel.json` and the desktop allowlist in `desktop/main.cjs`.
- Change the database only through new files in `supabase/migrations/`.
- Never claim a feature works until it has been tested.
- Manual backups (`scripts/db-export.sh`) write outside the repo. `auth-data.sql` contains emails and password hashes — never commit, email or share it. Restore has not been tested yet.

## Note de sécurité (remettre le projet à une autre IA)

- Give the other AI this repo and the Notion page. They already describe the project **without secrets**.
- **Never paste keys, passwords, SMTP credentials, or the database URL into an AI chat.** If a tool needs a secret, use that tool's secret/vault field or a dashboard (Vercel, Supabase), not the conversation.
- **Keep the Android keystore off the AI and out of git.** If it is copied or lost, Play Store updates become impossible.
- If you grant an AI access to Vercel or Supabase, **revoke that access when the work is done** and rotate any keys it could have used.
- A Brevo SMTP key was pasted in a group chat and may still be in use (owner decision). Rotating it in Brevo and updating only the Supabase SMTP password field is recommended.

## Travail ouvert (TODO)

- Test signup: confirm that the confirmation email actually arrives (check spam). Not verified yet.
- Enable the GitHub uptime workflow (`docs/github-workflows/uptime.yml` → `.github/workflows/`).
- Test a backup **restore** (export exists; restore has not been rehearsed).
- Rebuild the APK and desktop apps with the backend and the current self-hosted fonts, then publish a new GitHub Release and update `src/lib/app-release.ts`.
- Rotate the leaked Brevo SMTP key (and put the new key only in the Supabase dashboard).
- A custom domain would improve auth-email deliverability (today the sender is Gmail, so messages may land in spam).
- Confirm the first successful run of `purge-error-reports` after 03:15 UTC on 29 November 2026.

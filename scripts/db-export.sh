#!/usr/bin/env bash
# Manual backup of Daftar's Supabase database (checklist 11).
# The Supabase Free plan has no downloadable daily backups, so run this
# regularly (e.g. weekly) and keep the files somewhere PRIVATE (your own
# computer / private drive). auth-data.sql contains user emails AND password
# hashes (bcrypt) — treat the whole directory as a secret: never commit it
# (this repo is public), never email it, never upload it to a shared drive.
#
# Usage:
#   DAFTAR_DB_URL='postgresql://postgres.<ref>:<password>@aws-0-eu-west-3.pooler.supabase.com:5432/postgres' \
#     scripts/db-export.sh [output-dir]
# Get the URL (Session pooler) from Supabase → Project Settings → Database.
# Type it in your own terminal; do not paste it into chats or files in the repo.
#
# Restore (into a NEW/empty Supabase project, after running the migrations in
# supabase/migrations/): psql "$NEW_DB_URL" -f auth-data.sql && psql "$NEW_DB_URL" -f public-data.sql
set -euo pipefail
: "${DAFTAR_DB_URL:?Set DAFTAR_DB_URL (see header)}"
out="${1:-$HOME/daftar-backups}/$(date -u +%Y%m%dT%H%M%SZ)"
case "$out" in "$(git rev-parse --show-toplevel 2>/dev/null || echo /nonexistent)"/*)
  echo "Refusing to write backups inside the git repo." >&2; exit 1;;
esac
mkdir -p "$out"
chmod 700 "$out"
umask 077
# accounts (auth.users + identities): data only, schema is managed by Supabase
pg_dump "$DAFTAR_DB_URL" --data-only --no-owner --no-privileges \
  --table=auth.users --table=auth.identities -f "$out/auth-data.sql"
# app tables: data only (schema = supabase/migrations)
pg_dump "$DAFTAR_DB_URL" --data-only --no-owner --no-privileges --schema=public \
  --exclude-table=public._migrations -f "$out/public-data.sql"
# full schema snapshot, for reference
pg_dump "$DAFTAR_DB_URL" --schema-only --no-owner --no-privileges --schema=public -f "$out/public-schema.sql"
chmod 600 "$out"/*.sql
ls -l "$out"
echo "Backup written to $out."
echo "WARNING: auth-data.sql contains password hashes and emails. Keep this folder private (mode 700/600). Never commit or share it."

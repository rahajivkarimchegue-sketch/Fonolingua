-- Fonolingua Phase 0 — foundation database test (pgTAP).
--
-- Proves the minimum viable Supabase security foundation before any
-- product table exists:
--   1. the `extensions` schema exists (required by the migration),
--   2. RLS is enabled on the `public.profiles` table, and
--   3. the `anon` role cannot SELECT from `public.profiles`
--      (so there is no public read path at the database level).
--
-- Run locally with `supabase test db` (requires Docker) or, as a
-- substitute, against a local PostgreSQL with pgTAP installed:
--   psql -d <db> -f supabase/tests/database/000-foundation.test.sql
-- The file is designed to run standalone; it creates and drops its own
-- test database objects (none — it only reads the migrated schema).
BEGIN;
SELECT plan(3);

SELECT has_schema('extensions');

-- pgTAP 1.3 has no RLS-enable test function, and PostgreSQL's built-in
-- row_security_active() reports false for the table owner / superuser
-- (who bypass RLS). Check pg_class.relrowsecurity directly: it is true
-- whenever RLS is enabled, regardless of the querying role.
SELECT ok(
  (SELECT relrowsecurity FROM pg_class WHERE oid = 'public.profiles'::regclass),
  'RLS is enabled on public.profiles'
);

-- The anon role must not be able to read the profiles table at all.
-- has_privilege returns false when the role lacks SELECT; the table is
-- RLS-protected with no policy granting anon access, so even a granted
-- SELECT would return zero rows. The privilege check is the direct
-- assertion of "no public read path".
SELECT ok(
  NOT has_table_privilege('anon', 'public.profiles', 'SELECT'),
  'anon role cannot SELECT from public.profiles'
);

SELECT * FROM finish();
ROLLBACK;

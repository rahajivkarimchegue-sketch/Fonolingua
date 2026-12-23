-- Fonolingua Phase 0 — foundation database test (pgTAP).
--
-- Proves the minimum viable Supabase security foundation before any
-- product table exists (CEO correction, 2026-12-23):
--   1. the `extensions` schema exists (required by the migration),
--   2. the `private` schema exists,
--   3. PUBLIC, `anon` and `authenticated` have no USAGE on `private`,
--   4. `public.profiles` does NOT exist yet (it moves to Phase 1), and
--   5. the `private` schema contains no tables.
--
-- Run with `supabase test db` (requires Docker).
BEGIN;
SELECT plan(7);

SELECT has_schema('extensions');
SELECT has_schema('private');

SELECT ok(
  NOT has_schema_privilege('public', 'private', 'USAGE'),
  'PUBLIC has no USAGE on schema private'
);
SELECT ok(
  NOT has_schema_privilege('anon', 'private', 'USAGE'),
  'anon has no USAGE on schema private'
);
SELECT ok(
  NOT has_schema_privilege('authenticated', 'private', 'USAGE'),
  'authenticated has no USAGE on schema private'
);

SELECT hasnt_table('public', 'profiles',
  'public.profiles is not created in Phase 0');

SELECT ok(
  (SELECT count(*) FROM pg_tables WHERE schemaname = 'private') = 0,
  'schema private contains no tables in Phase 0'
);

SELECT * FROM finish();
ROLLBACK;

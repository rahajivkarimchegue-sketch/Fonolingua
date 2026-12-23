-- Fonolingua Phase 0 — foundation migration.
--
-- Purpose: establish the minimum viable Supabase security foundation
-- before any product table exists (CEO correction, 2026-12-23).
--
-- Contents:
--   1. `extensions` schema (required by Supabase tooling).
--   2. `private` schema for future server-only objects, with ALL
--      privileges revoked from PUBLIC, `anon` and `authenticated`,
--      including default privileges for objects created later.
--   3. NO product tables. In particular, `public.profiles` is NOT
--      created in Phase 0; it moves to Phase 1, when auth exists.
--
-- No auth, matching, chat, location, Nivel 0, or videocall objects are
-- created here. No seed data is inserted by this migration.
-- Reversible: `DROP SCHEMA IF EXISTS private;`
--              `DROP SCHEMA IF EXISTS extensions;`

-- 1. Extensions schema.
CREATE SCHEMA IF NOT EXISTS extensions;

-- 2. Private schema, closed to every client-facing role.
CREATE SCHEMA IF NOT EXISTS private;

REVOKE ALL ON SCHEMA private FROM PUBLIC;
REVOKE ALL ON SCHEMA private FROM anon;
REVOKE ALL ON SCHEMA private FROM authenticated;

-- Future objects in `private` must not become reachable by default:
-- Supabase grants privileges on new objects to anon/authenticated, so
-- revoke those defaults up front for tables, sequences and functions.
ALTER DEFAULT PRIVILEGES IN SCHEMA private
  REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA private
  REVOKE ALL ON SEQUENCES FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES IN SCHEMA private
  REVOKE ALL ON FUNCTIONS FROM PUBLIC, anon, authenticated;

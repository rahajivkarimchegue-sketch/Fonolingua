-- Fonolingua Phase 0 — foundation migration.
--
-- Purpose: establish the minimum viable Supabase security foundation
-- for a private, invite-only beta before any product table exists.
--
-- Contents:
--   1. `extensions` schema (required by Supabase tooling).
--   2. `public.profiles` table — the future user profile table, created
--      now with only its identity columns so RLS can be proven before
--      any product data is stored. No product tables are created.
--   3. Row Level Security enabled on `public.profiles` with NO policies
--      granting the `anon` role access, so there is no public read path
--      at the database level.
--   4. SELECT on `public.profiles` explicitly revoked from `anon`
--      (Supabase grants it by default; see section 4 below).
--
-- No auth, matching, chat, location, Nivel 0, or videocall objects are
-- created here. No seed data is inserted by this migration.
-- Reversible: `DROP TABLE IF EXISTS public.profiles;`
--              `DROP SCHEMA IF EXISTS extensions;`

-- 1. Extensions schema.
CREATE SCHEMA IF NOT EXISTS extensions;

-- 2. Profiles table (identity columns only; RLS proof target).
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Row Level Security: enabled, with no anon access.
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- No policy grants SELECT/INSERT/UPDATE/DELETE to `anon`.
-- (Authenticated-user policies are out of scope for Phase 0 and will be
-- added when auth is implemented; until then the table is closed to all
-- non-superuser roles.)

-- 4. Explicit privilege removal (2026-12-08): Supabase grants SELECT on
-- new tables in the `public` schema to `anon` by default, so RLS alone
-- does not make `has_table_privilege` report false — and the pgTAP test
-- that proves "no public read path" fails on the real Supabase stack
-- even though it passes on plain PostgreSQL. Remove it explicitly so
-- the table is closed until policies exist.
REVOKE SELECT ON public.profiles FROM anon;

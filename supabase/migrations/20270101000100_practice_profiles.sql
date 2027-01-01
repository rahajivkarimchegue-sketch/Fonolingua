-- Optional pilot. One private snapshot per signed-in learner, no audio or email.
create table public.practice_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  snapshot jsonb not null check (
    jsonb_typeof(snapshot) = 'object' and octet_length(snapshot::text) <= 4096
    and snapshot ?& array['version','goal','target','support','known','preferences','progress']
    and snapshot->'version' = '1'::jsonb
    and coalesce(snapshot->>'goal','') in ('order','sound')
    and coalesce(snapshot->>'target','') in ('en','es','fr')
    and coalesce(snapshot->>'support','') in ('en','es','fr')
    and jsonb_typeof(snapshot->'known') = 'array'
    and jsonb_typeof(snapshot->'preferences') = 'object'
    and jsonb_typeof(snapshot->'progress') = 'object'
  ),
  revision integer not null default 1 check (revision > 0)
);
alter table public.practice_profiles enable row level security;
revoke all on table public.practice_profiles from public, anon, authenticated;
grant select, insert, delete on table public.practice_profiles to authenticated;
grant update (snapshot, revision) on table public.practice_profiles to authenticated;
create policy own_practice on public.practice_profiles for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

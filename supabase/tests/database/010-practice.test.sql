-- Run against a local database only. Everything rolls back.
begin;
select plan(8);
insert into auth.users(id) values ('00000000-0000-4000-8000-000000000001'),('00000000-0000-4000-8000-000000000002');
select ok(not has_table_privilege('anon','public.practice_profiles','SELECT'),'guest cannot read');
select ok(not has_table_privilege('anon','public.practice_profiles','INSERT'),'guest cannot write');
set local role authenticated;
set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
insert into public.practice_profiles(user_id,snapshot) values (auth.uid(),
  '{"version":1,"goal":"sound","target":"en","support":"fr","known":["fr"],"preferences":{},"progress":{}}');
select is((select count(*) from public.practice_profiles),1::bigint,'owner can read');
update public.practice_profiles set revision=2;
select is((select revision from public.practice_profiles),2,'owner can update');
set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000002';
select is((select count(*) from public.practice_profiles),0::bigint,'other user cannot read');
select throws_ok($$insert into public.practice_profiles(user_id,snapshot)
  values ('00000000-0000-4000-8000-000000000001','{"version":1,"goal":"sound","target":"es","support":"en","known":[],"preferences":{},"progress":{}}')$$,
  '42501',null,'other user cannot insert for owner');
update public.practice_profiles set revision=3;
delete from public.practice_profiles;
set local request.jwt.claim.sub = '00000000-0000-4000-8000-000000000001';
select is((select revision from public.practice_profiles),2,'other user cannot change or delete');
delete from public.practice_profiles;
select is((select count(*) from public.practice_profiles),0::bigint,'owner can remove');
reset role;
select * from finish();
rollback;

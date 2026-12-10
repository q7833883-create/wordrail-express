-- Apply as the database owner. For optional direct connection mode only, the
-- owner may pre-create a dedicated wordrail_runtime login role without BYPASSRLS.
begin;
create schema if not exists wordrail_private;
revoke all on schema wordrail_private from public, anon, authenticated;
set local search_path = wordrail_private;
create table if not exists profiles (
  owner text primary key,
  revision bigint not null default 0,
  best_revision bigint not null default 0,
  best integer not null default 0,
  updated_at bigint not null default 0,
  mutation uuid
);
create table if not exists progress (
  owner text not null references profiles(owner),
  key text not null, value jsonb, updated_at bigint not null,
  mutation uuid not null, revision bigint not null,
  primary key (owner,key)
);
create table if not exists vocab_marks (like progress including all);
create index if not exists progress_revision on progress(owner,revision);
create index if not exists marks_revision on vocab_marks(owner,revision);
create table if not exists auth_sessions (
  id uuid primary key, owner text not null references profiles(owner),
  refresh_hash text not null, expires_at bigint not null
);
create table if not exists auth_challenges (
  id uuid primary key, provider_id text not null, existing boolean not null,
  attempts integer not null default 0, expires_at bigint not null, email text not null
);
create table if not exists auth_limits (
  key text primary key, bucket bigint not null, n integer not null
);
revoke all on all tables in schema wordrail_private from public, anon, authenticated;
do $$
begin
 if exists (select 1 from pg_roles where rolname='wordrail_runtime') then
 grant usage on schema wordrail_private to wordrail_runtime;
grant select,insert,update on profiles,progress,vocab_marks to wordrail_runtime;
grant select,insert,update,delete on auth_sessions,auth_challenges,auth_limits to wordrail_runtime;
 end if;
end $$;
do $$
declare t text;
begin
  foreach t in array array['profiles','progress','vocab_marks','auth_sessions'] loop
    execute format('alter table %I enable row level security',t);
    if exists(select 1 from pg_roles where rolname='wordrail_runtime') and not exists(select 1 from pg_policies where schemaname='wordrail_private' and tablename=t and policyname='own_rows') then
      execute format('create policy own_rows on %I to wordrail_runtime using (owner = current_setting(''wordrail.owner'',true)) with check (owner = current_setting(''wordrail.owner'',true))',t);
    end if;
  end loop;
end $$;
commit;

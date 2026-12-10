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
alter table profiles add column if not exists score integer not null default 0;
alter table profiles add column if not exists score_revision bigint not null default 0;
alter table profiles add column if not exists score_updated_at bigint not null default 0;
alter table profiles add column if not exists score_mutation uuid;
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
create table if not exists wallets (
  owner text primary key references profiles(owner),
  balance bigint not null default 0 check (balance between 0 and 9007199254740991),
  paints text[] not null default '{}',
  tickets integer not null default 0 check (tickets between 0 and 999),
  imported boolean not null default false
);
create table if not exists wallet_credits (
  owner text not null references wallets(owner),
  id uuid not null,
  result text,
  primary key (owner,id)
);
alter table wallets add column if not exists board_passes integer not null default 0 check (board_passes between 0 and 999);
alter table wallets add column if not exists epic_misses integer not null default 0 check (epic_misses between 0 and 9);
alter table wallets add column if not exists legend_misses integer not null default 0 check (legend_misses between 0 and 39);
create table if not exists wordrail_private.run_item_reservations (
  owner text not null references wordrail_private.wallets(owner) on delete cascade,
  id uuid not null,
  item text not null check (item in ('feather','board')),
  expires_at timestamptz not null,
  primary key (owner,id)
);
revoke all on wordrail_private.run_item_reservations from public, anon, authenticated;

-- The caller has already authenticated the owner. Lock one wallet for the
-- whole operation so concurrent devices cannot spend the same coins.
create or replace function apply_wallet(account text, command jsonb)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, pg_temp as $$
declare
  w wordrail_private.wallets%rowtype;
  credit jsonb;
  legacy jsonb := command->'legacy';
  purchase jsonb := command->'purchase';
  sku text := purchase->>'sku';
  purchase_id uuid := (purchase->>'id')::uuid;
  ranked boolean := coalesce(command->>'catalog'='3',false);
  random_color boolean := coalesce(command->>'catalog' in ('2','3'),false);
  legacy_pool text[] := array['sea','pine','ice'];
  price integer;
  drawn text;
  prizes text[] := '{}';
  materials text[];
  tier integer;
  rolls integer;
  chance double precision;
  purchase_result text;
  reserved_kind text;
  stock integer;
  reserved integer;
begin
  insert into wordrail_private.wallets(owner) values(account) on conflict do nothing;
  select * into strict w from wordrail_private.wallets where owner=account for update;

  if not w.imported and legacy is not null then
    w.balance := least(9007199254740991, w.balance + (legacy->>'balance')::bigint);
    w.tickets := least(999,w.tickets + (legacy->>'tickets')::integer);
    w.board_passes := least(999,w.board_passes + coalesce((legacy->>'boardPasses')::integer,0));
    select array(select distinct p from unnest(w.paints || array(select jsonb_array_elements_text(legacy->'paints'))) as saved(p))
    into w.paints;
    w.imported := true;
  end if;

  for credit in select value from jsonb_array_elements(command->'credits') loop
    insert into wordrail_private.wallet_credits(owner,id) values(account,(credit->>'id')::uuid) on conflict do nothing;
    if found then
      w.balance := least(9007199254740991, w.balance + (credit->>'amount')::bigint);
    end if;
  end loop;

  if sku is not null then
    select result into purchase_result from wordrail_private.wallet_credits where owner=account and id=purchase_id;
    if not found then
      price := case sku when 'draw' then 100 when 'draw10' then 1000 when 'feather' then 400 when 'board' then 250
        when 'use-feather' then 0 when 'use-board' then 0 when 'fuse-0' then 0 when 'fuse-1' then 0 when 'fuse-2' then 0
        when 'redeem-hellfire' then 0 when 'prepare-feather' then 0 when 'prepare-board' then 0
        when 'release-feather' then 0 when 'release-board' then 0 end;
      if sku ~ '^(use|prepare|release)-(feather|board)$' then
        reserved_kind := split_part(sku,'-',2);
        stock := case reserved_kind when 'feather' then w.tickets else w.board_passes end;
        delete from wordrail_private.run_item_reservations r where r.owner=account and r.expires_at<=clock_timestamp();
        select count(*) into reserved from wordrail_private.run_item_reservations r
          where r.owner=account and r.item=reserved_kind and r.id<>purchase_id;
      end if;
      if price is null then
        raise invalid_parameter_value using message = 'unknown shop item';
      elsif sku = 'redeem-hellfire' then
        purchase_result := 'collected';
        if not 'hellfire'=any(w.paints) then
          w.paints := array_append(w.paints,'hellfire');
          purchase_result := 'draw:hellfire';
        end if;
      elsif sku in ('prepare-feather','prepare-board') then
        purchase_result := 'no_ticket';
        if stock>reserved then
          insert into wordrail_private.run_item_reservations(owner,id,item,expires_at)
            values(account,purchase_id,reserved_kind,clock_timestamp()+interval '90 seconds')
            on conflict(owner,id) do update set expires_at=excluded.expires_at
            where run_item_reservations.item=excluded.item;
          if found then purchase_result := 'prepared'; end if;
        end if;
      elsif sku in ('release-feather','release-board') then
        delete from wordrail_private.run_item_reservations r where r.owner=account and r.id=purchase_id and r.item=reserved_kind;
        purchase_result := 'released';
      elsif sku in ('use-feather','use-board') then
        purchase_result := 'no_ticket';
        if sku='use-feather' and stock>reserved then
          w.tickets := w.tickets - 1;
          purchase_result := 'used';
        elsif sku='use-board' and stock>reserved then
          w.board_passes := w.board_passes - 1;
          purchase_result := 'used';
        end if;
        if purchase_result='used' then
          delete from wordrail_private.run_item_reservations r where r.owner=account and r.id=purchase_id and r.item=reserved_kind;
        end if;
      elsif sku = 'draw' and not random_color and w.paints @> legacy_pool then
        purchase_result := 'collected';
      elsif w.balance < price then
        purchase_result := 'insufficient';
      elsif (sku = 'feather' and w.tickets = 999) or (sku='board' and w.board_passes=999) then
        purchase_result := 'full';
      else
        w.balance := w.balance - price;
        if sku = 'feather' then
          w.tickets := w.tickets + 1;
          purchase_result := 'redeemed';
        elsif sku='board' then
          w.board_passes := w.board_passes + 1;
          purchase_result := 'redeemed';
        else
          rolls := case when sku='draw10' then 10 else 1 end;
          if sku like 'fuse-%' then
            tier := right(sku,1)::integer;
            select array(select distinct p from jsonb_array_elements_text(purchase->'materials') as pool(p)
              where p=any(w.paints) and p<>'hellfire' and p is distinct from purchase->>'equipped' and
                (case when p ~ '-[123]$' then right(p,1)::integer else 0 end)=tier)
            into materials;
            if cardinality(materials)<>10 then
              purchase_result := 'no_materials';
              rolls := 0;
            end if;
          end if;
          for i in 1..rolls loop
            tier := 0;
            if sku like 'fuse-%' then
              tier := right(sku,1)::integer + 1;
            elsif ranked then
              chance := random();
              tier := case when chance<.02 or w.legend_misses>=39 then 3
                when chance<.10 or w.epic_misses>=9 then 2 when chance<.35 then 1 else 0 end;
              w.legend_misses := case when tier=3 then 0 else w.legend_misses+1 end;
              w.epic_misses := case when tier>=2 then 0 else w.epic_misses+1 end;
            end if;
            if random_color then
              loop
                drawn := 'color-' || lpad(to_hex(floor(random()*16777216)::integer),6,'0')
                  || case when tier>0 then '-' || tier else '' end;
                exit when not drawn = any(w.paints);
              end loop;
            else
              select p into strict drawn from unnest(legacy_pool) as pool(p)
                where not p = any(w.paints) order by random() limit 1;
            end if;
            w.paints := array_append(w.paints,drawn);
            prizes := array_append(prizes,drawn);
          end loop;
          if rolls>0 then
            if materials is not null then
              w.paints := array(select p from unnest(w.paints) as owned(p) where not p=any(materials));
            end if;
            purchase_result := 'draw:' || array_to_string(prizes,',');
          end if;
        end if;
      end if;
      if purchase_result in ('redeemed','used') or purchase_result like 'draw:%' then
        insert into wordrail_private.wallet_credits(owner,id,result) values(account,purchase_id,purchase_result);
      end if;
    end if;
  end if;

  update wordrail_private.wallets set balance=w.balance,paints=w.paints,tickets=w.tickets,imported=w.imported,
    board_passes=w.board_passes,epic_misses=w.epic_misses,legend_misses=w.legend_misses
  where owner=account and (balance,paints,tickets,imported,board_passes,epic_misses,legend_misses)
    is distinct from (w.balance,w.paints,w.tickets,w.imported,w.board_passes,w.epic_misses,w.legend_misses);
  return jsonb_build_object('balance',w.balance,'paints',w.paints,'tickets',w.tickets,'boardPasses',w.board_passes,
    'epicMisses',w.epic_misses,'legendMisses',w.legend_misses,'imported',w.imported,'purchase',purchase_result);
end;
$$;
revoke all on function apply_wallet(text,jsonb) from public, anon, authenticated;

create table if not exists daily_settings (
  owner text primary key references profiles(owner),
  goal integer not null default 30,
  goal_at bigint not null default 0,
  goal_id uuid not null default '00000000-0000-0000-0000-000000000000',
  imported boolean not null default false,
  legacy_from date,
  legacy_through date
);
create table if not exists daily_totals (
  owner text not null references daily_settings(owner),
  day date not null,
  answered bigint not null, correct bigint not null, fresh bigint not null,
  completed boolean not null,
  primary key (owner,day)
);
create table if not exists daily_answers (
  owner text not null references daily_settings(owner),
  id uuid not null,
  primary key (owner,id)
);

create or replace function apply_daily(account text, command jsonb)
returns jsonb language plpgsql security invoker set search_path = pg_catalog, pg_temp as $$
declare
  settings wordrail_private.daily_settings%rowtype;
  totals wordrail_private.daily_totals%rowtype;
  legacy jsonb := command->'legacy';
  setting jsonb := command->'goal';
  target_day date := (command->>'day')::date;
  streak_day date;
  streak_count integer := 0;
  last_day date;
begin
  insert into wordrail_private.daily_settings(owner) values(account) on conflict do nothing;
  select * into strict settings from wordrail_private.daily_settings where owner=account for update;
  if not settings.imported and legacy is not null then
    update wordrail_private.daily_settings set imported=true,
      goal=case when goal_at=0 then coalesce((legacy->>'goal')::integer,goal) else goal end,
      legacy_through=(legacy->>'lastDay')::date,
      legacy_from=(legacy->>'lastDay')::date - ((legacy->>'streak')::integer - 1)
    where owner=account returning * into settings;
    if legacy ? 'daily' then
      insert into wordrail_private.daily_totals as d(owner,day,answered,correct,fresh,completed)
      select account,(x->>'day')::date,(x->>'answered')::bigint,(x->>'correct')::bigint,(x->>'fresh')::bigint,
        (x->>'answered')::bigint>=settings.goal
      from (select legacy->'daily' as x) s
      on conflict(owner,day) do update set answered=d.answered+excluded.answered,correct=d.correct+excluded.correct,
        fresh=d.fresh+excluded.fresh,completed=d.completed or d.answered+excluded.answered>=settings.goal;
    end if;
  end if;
  if setting is not null and ((setting->>'at')::bigint,(setting->>'id')::uuid)>(settings.goal_at,settings.goal_id) then
    update wordrail_private.daily_settings set goal=(setting->>'value')::integer,
      goal_at=(setting->>'at')::bigint,goal_id=(setting->>'id')::uuid
    where owner=account returning * into settings;
  end if;
  with events as (
    select * from jsonb_to_recordset(command->'answers') as e(id uuid, day date, correct boolean, fresh boolean)
  ), accepted as (
    insert into wordrail_private.daily_answers(owner,id) select account,id from events on conflict do nothing returning id
  ), counted as (
    select day,count(*) as answered,count(*) filter (where correct) as correct,count(*) filter (where fresh) as fresh
    from (select distinct on (events.id) day,correct,fresh from events join accepted on accepted.id=events.id order by events.id) unique_events
    group by day
  )
  insert into wordrail_private.daily_totals as d(owner,day,answered,correct,fresh,completed)
  select account,day,answered,correct,fresh,answered>=settings.goal from counted
  on conflict(owner,day) do update set answered=d.answered+excluded.answered,correct=d.correct+excluded.correct,
    fresh=d.fresh+excluded.fresh,completed=d.completed or d.answered+excluded.answered>=settings.goal;

  -- Lowering the goal may complete today. Completed days remain credited.
  update wordrail_private.daily_totals set completed=true
    where owner=account and day=target_day and not completed and answered>=settings.goal;
  select * into totals from wordrail_private.daily_totals where owner=account and day=target_day;
  select greatest(max(day),case when settings.legacy_through>=target_day-1 and settings.legacy_from<=target_day
    then least(settings.legacy_through,target_day) end)
  into last_day from wordrail_private.daily_totals where owner=account and day between target_day-1 and target_day and completed;
  streak_day := last_day;
  while streak_day is not null loop
    if streak_day between settings.legacy_from and settings.legacy_through then
      streak_count := streak_count + (streak_day - settings.legacy_from + 1);
      streak_day := settings.legacy_from - 1;
    elsif exists(select 1 from wordrail_private.daily_totals where owner=account and day=streak_day and completed) then
      streak_count := streak_count + 1;
      streak_day := streak_day - 1;
    else exit;
    end if;
  end loop;
  return jsonb_build_object('goal',settings.goal,'imported',settings.imported,'streak',streak_count,'lastDay',last_day,
    'daily',jsonb_build_object('day',target_day,'answered',coalesce(totals.answered,0),
      'correct',coalesce(totals.correct,0),'fresh',coalesce(totals.fresh,0)));
end;
$$;
revoke all on function apply_daily(text,jsonb) from public, anon, authenticated;

create table if not exists leaderboard_players (
  owner text primary key references profiles(owner),
  nickname text not null,
  visible boolean not null default false
);
alter table leaderboard_players enable row level security;
create or replace function leaderboard(account text, command jsonb)
returns jsonb language plpgsql security definer set search_path = pg_catalog, pg_temp as $$
declare
  action text := command->>'action';
  by_score boolean := coalesce(command->>'metric'='score',false);
  metric_key text := case when by_score then 'score' else 'distance' end;
  current_name text;
  listed boolean;
  current_best integer;
  ranking jsonb;
  position bigint;
begin
  if action='publish' then
    insert into wordrail_private.leaderboard_players(owner,nickname,visible) values(account,command->>'nickname',true)
    on conflict(owner) do update set nickname=excluded.nickname,visible=true;
  elsif action='nickname' then
    insert into wordrail_private.leaderboard_players(owner,nickname) values(account,command->>'nickname')
    on conflict(owner) do update set nickname=excluded.nickname;
    return jsonb_build_object('nickname',command->>'nickname');
  elsif action='profile' then
    select nickname into current_name from wordrail_private.leaderboard_players where owner=account;
    return jsonb_build_object('nickname',current_name);
  elsif action='hide' then
    update wordrail_private.leaderboard_players set visible=false where owner=account;
  elsif action<>'read' or action is null then
    raise invalid_parameter_value using message = 'invalid leaderboard action';
  end if;
  select case when by_score then score else best end into strict current_best
  from wordrail_private.profiles where owner=account;
  select nickname,visible into current_name,listed from wordrail_private.leaderboard_players where owner=account;
  if listed and current_best>0 then
    select 1+count(*) into position from wordrail_private.leaderboard_players l
      join wordrail_private.profiles p using(owner) where l.visible and (case when by_score then p.score else p.best end)>current_best;
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('nickname',nickname,metric_key,points,'rank',place,'mine',mine)
    order by points desc, owner),'[]'::jsonb)
  into ranking from (
    select nickname,points,owner,owner=account as mine,rank() over(order by points desc) as place
    from (select l.nickname,l.owner,case when by_score then p.score else p.best end as points
      from wordrail_private.leaderboard_players l join wordrail_private.profiles p using(owner) where l.visible) public_scores
    where points>0 order by points desc,owner limit 20
  ) leaders;
  return jsonb_build_object('leaders',ranking,'nickname',current_name,'listed',coalesce(listed,false),metric_key,current_best,'rank',position);
end;
$$;
revoke all on function leaderboard(text,jsonb) from public, anon, authenticated;
revoke all on all tables in schema wordrail_private from public, anon, authenticated;
do $$
begin
 if exists (select 1 from pg_roles where rolname='wordrail_runtime') then
 grant usage on schema wordrail_private to wordrail_runtime;
grant select,insert,update on profiles,progress,vocab_marks to wordrail_runtime;
grant select,insert,update on wallets to wordrail_runtime;
grant select,insert on wallet_credits to wordrail_runtime;
grant select,insert,update,delete on run_item_reservations to wordrail_runtime;
grant execute on function apply_wallet(text,jsonb) to wordrail_runtime;
grant select,insert,update on daily_settings,daily_totals to wordrail_runtime;
grant select,insert on daily_answers to wordrail_runtime;
grant execute on function apply_daily(text,jsonb) to wordrail_runtime;
grant execute on function leaderboard(text,jsonb) to wordrail_runtime;
grant select,insert,update,delete on auth_sessions,auth_challenges,auth_limits to wordrail_runtime;
 end if;
end $$;
do $$
declare t text;
begin
  foreach t in array array['profiles','progress','vocab_marks','auth_sessions','wallets','wallet_credits','daily_settings','daily_totals','daily_answers'] loop
    execute format('alter table %I enable row level security',t);
    if exists(select 1 from pg_roles where rolname='wordrail_runtime') and not exists(select 1 from pg_policies where schemaname='wordrail_private' and tablename=t and policyname='own_rows') then
      execute format('create policy own_rows on %I to wordrail_runtime using (owner = current_setting(''wordrail.owner'',true)) with check (owner = current_setting(''wordrail.owner'',true))',t);
    end if;
  end loop;
end $$;
commit;

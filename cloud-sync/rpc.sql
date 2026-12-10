-- Run after schema.sql. The exposed function rejects missing claims and all client
-- roles even if the gateway does not enforce EXECUTE grants. No dynamic SQL.
begin;
create or replace function public.wordrail_store(op text, args jsonb)
returns jsonb language plpgsql security definer set search_path = pg_catalog, pg_temp as $$
declare
  account text := args->>'owner';
  p wordrail_private.profiles%rowtype;
  old wordrail_private.progress%rowtype;
  item jsonb;
  kind text;
  sid uuid;
  k text;
  m uuid;
  rev bigint;
  stamp bigint;
  val jsonb;
  result jsonb := '[]'::jsonb;
  row_value jsonb;
  row_status text;
  c bigint;
  touched bigint;
begin
  if (nullif(current_setting('request.jwt.claims',true),'')::jsonb->>'role') is distinct from 'service_role' then
    raise insufficient_privilege using message = 'service credential required';
  end if;
  if op in ('createSession','active','rotate','revoke','pull','push','accountState','leaderboard')
    and (account is null or account !~ '^[A-Za-z0-9_.:''-]{1,160}$') then
    raise invalid_parameter_value using message = 'invalid account';
  end if;
  case op
    when 'limit' then
      insert into wordrail_private.auth_limits as a(key,bucket,n)
      values(args->>'key',(args->>'bucket')::bigint,1)
      on conflict(key) do update set bucket=excluded.bucket,n=case when a.bucket<>excluded.bucket then 1 else a.n+1 end
      where a.bucket<>excluded.bucket or a.n<(args->>'max')::integer;
      get diagnostics touched = row_count;
      return to_jsonb(touched=1);
    when 'challenge' then
      delete from wordrail_private.auth_challenges where expires_at < (extract(epoch from now())*1000)::bigint;
      insert into wordrail_private.auth_challenges(id,provider_id,existing,expires_at,email)
      values((args->>'id')::uuid,args->>'providerId',(args->>'existing')::boolean,(args->>'expires')::bigint,args->>'email');
      return 'true'::jsonb;
    when 'tryChallenge' then
      update wordrail_private.auth_challenges set attempts=attempts+1
      where id=(args->>'id')::uuid and attempts<5 and expires_at>(args->>'now')::bigint
      returning jsonb_build_object('provider_id',provider_id,'existing',existing,'email',email) into result;
      return result;
    when 'consumeChallenge' then
      delete from wordrail_private.auth_challenges where id=(args->>'id')::uuid;
      get diagnostics touched = row_count;
      return to_jsonb(touched=1);
    when 'createSession' then
      sid := (args->>'id')::uuid;
      insert into wordrail_private.profiles(owner) values(account) on conflict do nothing;
      delete from wordrail_private.auth_sessions where owner=account and expires_at < (extract(epoch from now())*1000)::bigint;
      insert into wordrail_private.auth_sessions(id,owner,refresh_hash,expires_at)
      values(sid,account,args->>'hash',(args->>'expires')::bigint);
      return 'true'::jsonb;
    when 'active' then
      return to_jsonb(exists(select 1 from wordrail_private.auth_sessions
        where owner=account and id=(args->>'id')::uuid and expires_at>(args->>'now')::bigint));
    when 'rotate' then
      update wordrail_private.auth_sessions set refresh_hash=args->>'next'
      where owner=account and id=(args->>'id')::uuid and refresh_hash=args->>'oldHash' and expires_at>(args->>'now')::bigint;
      get diagnostics touched = row_count;
      return to_jsonb(touched=1);
    when 'revoke' then
      delete from wordrail_private.auth_sessions where owner=account and id=(args->>'id')::uuid;
      return 'true'::jsonb;
    when 'accountState' then
      row_value := wordrail_private.apply_wallet(account,args->'command'->'wallet');
      result := jsonb_build_object('wallet',row_value,'daily',wordrail_private.apply_daily(account,args->'command'->'daily'));
      if args->'command' ? 'cursor' then
        result := result || jsonb_build_object('learning',public.wordrail_store('pull',jsonb_build_object('owner',account,'cursor',args->'command'->>'cursor')));
      end if;
      return result;
    when 'leaderboard' then
      return wordrail_private.leaderboard(account,args->'command');
    when 'pull' then
      c := (args->>'cursor')::bigint;
      with ordered as (
        select * from (
          select 'progress' as typ,key,value,updated_at,mutation,revision from wordrail_private.progress where owner=account and revision>c
          union all select 'mark',key,value,updated_at,mutation,revision from wordrail_private.vocab_marks where owner=account and revision>c
          union all select 'best','best',to_jsonb(best),updated_at,mutation,best_revision from wordrail_private.profiles where owner=account and best_revision>c
          union all select 'score','score',to_jsonb(score),score_updated_at,score_mutation,score_revision from wordrail_private.profiles where owner=account and score_revision>c
        ) s order by revision limit 101
      ), page as (select * from ordered order by revision limit 100)
      select jsonb_build_object('changes',coalesce(jsonb_agg(jsonb_build_object(
          'kind',typ,'key',key,'value',value,'updatedAt',updated_at,'mutation',mutation) order by revision),'[]'::jsonb),
          'cursor',coalesce(max(revision),c)::text,'more',(select count(*)>100 from ordered))
      into result from page;
      return result;
    when 'push' then
      select * into strict p from wordrail_private.profiles where owner=account for update;
      rev := p.revision;
      for item in select v from jsonb_array_elements(args->'changes') as x(v) loop
        kind := item->>'kind'; k := item->>'key'; val := item->'value';
        m := (item->>'mutation')::uuid; stamp := (item->>'updatedAt')::bigint;
        old := null;
        if kind='progress' then
          select * into old from wordrail_private.progress where owner=account and key=k;
        elsif kind='mark' then
          select * into old from wordrail_private.vocab_marks where owner=account and key=k;
        elsif kind='best' and k='best' then
          old.mutation := p.mutation; old.updated_at := p.updated_at; old.value := to_jsonb(p.best);
        elsif kind='score' and k='score' then
          old.mutation := p.score_mutation; old.updated_at := p.score_updated_at; old.value := to_jsonb(p.score);
        else
          raise invalid_parameter_value using message = 'invalid save type';
        end if;
        if old.mutation=m then
          row_status := 'duplicate';
        elsif old.mutation is not null and (case when kind='score' then (val#>>'{}')::int<=(old.value#>>'{}')::int
          else (stamp,m)<(old.updated_at,old.mutation)
            or (kind='best' and (val#>>'{}')::int<(old.value#>>'{}')::int) end) then
          row_status := 'conflict';
        else
          rev := rev+1;
          if kind='progress' then
            insert into wordrail_private.progress(owner,key,value,updated_at,mutation,revision)
            values(account,k,val,stamp,m,rev)
            on conflict(owner,key) do update set value=excluded.value,updated_at=excluded.updated_at,mutation=excluded.mutation,revision=excluded.revision;
          elsif kind='mark' then
            insert into wordrail_private.vocab_marks(owner,key,value,updated_at,mutation,revision)
            values(account,k,val,stamp,m,rev)
            on conflict(owner,key) do update set value=excluded.value,updated_at=excluded.updated_at,mutation=excluded.mutation,revision=excluded.revision;
          elsif kind='score' then
            p.score := (val#>>'{}')::int; p.score_updated_at := stamp; p.score_mutation := m;
            update wordrail_private.profiles set score=p.score,score_updated_at=stamp,score_mutation=m,score_revision=rev where owner=account;
          else
            p.best := (val#>>'{}')::int; p.updated_at := stamp; p.mutation := m;
            update wordrail_private.profiles set best=p.best,updated_at=stamp,mutation=m,best_revision=rev where owner=account;
          end if;
          row_status := 'saved';
        end if;
        if row_status='saved' then row_value := item;
        else row_value := jsonb_build_object('kind',kind,'key',k,'value',old.value,'updatedAt',old.updated_at,'mutation',old.mutation);
        end if;
        result := result || jsonb_build_array(jsonb_build_object('status',row_status,'row',row_value));
      end loop;
      if rev<>p.revision then update wordrail_private.profiles set revision=rev where owner=account; end if;
      return result;
    else raise invalid_parameter_value using message = 'unknown store operation';
  end case;
end;
$$;
revoke all on function public.wordrail_store(text,jsonb) from public, anon, authenticated;
grant execute on function public.wordrail_store(text,jsonb) to service_role;
notify pgrst, 'reload schema';
commit;

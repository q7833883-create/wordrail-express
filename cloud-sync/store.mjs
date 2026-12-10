import {ApiError} from './api.mjs';
const tables=Object.freeze({progress:'progress',mark:'vocab_marks'});
export function pgStore(pool) {
  const db=(query,args)=>pool.query(query,args);
  async function tx(owner,callback) {
    const c=await pool.connect();
    try {
      await c.query('begin');
      await c.query("select set_config('wordrail.owner',$1,true)",[owner]);
      const out=await callback(c.query.bind(c));
      await c.query('commit');
      return out;
    }catch(e){await c.query('rollback').catch(()=>{});throw e;}finally{c.release();}
  }
  const wire = r => ({kind:r.kind,key:r.key,value:r.value,updatedAt:Number(r.updated_at),mutation:r.mutation});
  async function pullRows(q,owner,cursor){
    const {rows}=await q(`select kind,key,value,updated_at,mutation,revision from (
      select 'progress' as kind,key,value,updated_at,mutation,revision from wordrail_private.progress where owner=$1 and revision>$2
      union all select 'mark',key,value,updated_at,mutation,revision from wordrail_private.vocab_marks where owner=$1 and revision>$2
      union all select 'best','best',to_jsonb(best),updated_at,mutation,best_revision from wordrail_private.profiles where owner=$1 and best_revision>$2
      union all select 'score','score',to_jsonb(score),score_updated_at,score_mutation,score_revision from wordrail_private.profiles where owner=$1 and score_revision>$2
    ) ordered order by revision limit 101`,[owner,cursor]);
    const page=rows.slice(0,100);
    return {changes:page.map(wire),cursor:String(page.at(-1)?.revision??cursor),more:rows.length>100};
  }
  return {
    async limit(key,bucket,max,retry) {
      const {rowCount}=await db(`insert into wordrail_private.auth_limits as a(key,bucket,n) values($1,$2,1)
        on conflict(key) do update set bucket=excluded.bucket,n=case when a.bucket<>excluded.bucket then 1 else a.n+1 end
        where a.bucket<>excluded.bucket or a.n<$3 returning key`,[key,bucket,max]);
      if(!rowCount) throw new ApiError(429,'rate_limited',retry);
    },
    async challenge(id,providerId,existing,expires,email) {
      await db('delete from wordrail_private.auth_challenges where expires_at < $1',[Date.now()]);
      await db('insert into wordrail_private.auth_challenges(id,provider_id,existing,expires_at,email) values($1,$2,$3,$4,$5)',[id,providerId,existing,expires,email]);
    },
    async tryChallenge(id,now) {
      const {rows}=await db('update wordrail_private.auth_challenges set attempts=attempts+1 where id=$1 and attempts<5 and expires_at>$2 returning provider_id,existing,email',[id,now]);
      return rows[0];
    },
    async consumeChallenge(id){return (await db('delete from wordrail_private.auth_challenges where id=$1 returning id',[id])).rowCount===1;},
    async createSession(owner,id,hash,expires) {
      await tx(owner,async q=>{
        await q('insert into wordrail_private.profiles(owner) values($1) on conflict do nothing',[owner]);
        await q('delete from wordrail_private.auth_sessions where owner=$1 and expires_at<$2',[owner,Date.now()]);
        await q('insert into wordrail_private.auth_sessions(owner,id,refresh_hash,expires_at) values($1,$2,$3,$4)',[owner,id,hash,expires]);
      });
    },
    async active(owner,id,now){return tx(owner,async q=>(await q('select 1 from wordrail_private.auth_sessions where owner=$1 and id=$2 and expires_at>$3',[owner,id,now])).rowCount===1);},
    async rotate(owner,id,oldHash,next,now){return tx(owner,async q=>(await q('update wordrail_private.auth_sessions set refresh_hash=$4 where owner=$1 and id=$2 and refresh_hash=$3 and expires_at>$5 returning id',[owner,id,oldHash,next,now])).rowCount===1);},
    async revoke(owner,id){return tx(owner,q=>q('delete from wordrail_private.auth_sessions where owner=$1 and id=$2',[owner,id]));},
    async accountState(owner,command){
      return tx(owner,async q=>{
        const {rows:[{wallet}]}=await q('select wordrail_private.apply_wallet($1,$2) as wallet',[owner,JSON.stringify(command.wallet)]);
        const {rows:[{daily}]}=await q('select wordrail_private.apply_daily($1,$2) as daily',[owner,JSON.stringify(command.daily)]);
        const learning=command.cursor===undefined?undefined:await pullRows(q,owner,command.cursor);
        return {wallet,daily,learning};
      });
    },
    async leaderboard(owner,command){
      return tx(owner,async q=>(await q('select wordrail_private.leaderboard($1,$2) as leaderboard',[owner,JSON.stringify(command)])).rows[0].leaderboard);
    },
    async pull(owner,cursor){return tx(owner,q=>pullRows(q,owner,cursor));},
    async push(owner,changes){
      return tx(owner,async q=>{
        const {rows:[profile]}=await q('select revision,best,updated_at,mutation,score,score_updated_at,score_mutation from wordrail_private.profiles where owner=$1 for update',[owner]);
        let revision=BigInt(profile.revision);
        const results=[];
        for (const change of changes) {
          const table=tables[change.kind];
          let old;
          if(table)old=(await q(`select value,updated_at,mutation from wordrail_private.${table} where owner=$1 and key=$2`,[owner,change.key])).rows[0];
          else if(change.kind==='score'){
            if(profile.score_mutation)old={value:profile.score,updated_at:profile.score_updated_at,mutation:profile.score_mutation};
          }else if(profile.mutation)old={value:profile.best,updated_at:profile.updated_at,mutation:profile.mutation};
          if (old?.mutation===change.mutation) {
            results.push({status:'duplicate',row:wire({...old,kind:change.kind,key:change.key})});continue;
          }
          if(old&&(change.kind==='score'?change.value<=old.value:change.updatedAt<Number(old.updated_at)||(change.updatedAt===Number(old.updated_at)&&change.mutation<old.mutation)||
            (change.kind==='best'&&change.value<old.value))) {
            results.push({status:'conflict',row:wire({...old,kind:change.kind,key:change.key})});continue;
          }
          revision++;
          if(table) await q(`insert into wordrail_private.${table}(owner,key,value,updated_at,mutation,revision) values ($1,$2,$3,$4,$5,$6)
            on conflict (owner,key) do update set value=excluded.value,updated_at=excluded.updated_at,mutation=excluded.mutation,revision=excluded.revision`,
            [owner,change.key,JSON.stringify(change.value),change.updatedAt,change.mutation,String(revision)]);
          else if(change.kind==='score'){
            await q('update wordrail_private.profiles set score=$2,score_updated_at=$3,score_mutation=$4,score_revision=$5 where owner=$1',
              [owner,change.value,change.updatedAt,change.mutation,String(revision)]);
            Object.assign(profile,{score:change.value,score_updated_at:change.updatedAt,score_mutation:change.mutation});
          }else {
            await q('update wordrail_private.profiles set best=$2,updated_at=$3,mutation=$4,best_revision=$5 where owner=$1',
              [owner,change.value,change.updatedAt,change.mutation,String(revision)]);
            Object.assign(profile,{best:change.value,updated_at:change.updatedAt,mutation:change.mutation});
          }
          results.push({status:'saved',row:change});
        }
        if(String(revision)!==profile.revision) await q('update wordrail_private.profiles set revision=$2 where owner=$1',[owner,String(revision)]);
        return results;
      });
    }
  };
}

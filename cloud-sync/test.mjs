import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {PGlite} from '@electric-sql/pglite';
import {createCore,cors,ORIGIN,ANDROID_ORIGIN} from './api.mjs';
import {pgStore} from './store.mjs';
import {rpcStore} from './rpc-store.mjs';

const pg=new PGlite();
await pg.exec('create role anon; create role authenticated; create role wordrail_runtime; create role service_role;');
const schema=await readFile(new URL('./schema.sql',import.meta.url),'utf8');
await pg.exec(schema);
await pg.exec(schema);
await pg.exec('set role anon');
await assert.rejects(pg.query('select * from wordrail_private.profiles'),/permission denied/);
await pg.exec('set role authenticated');
await assert.rejects(pg.query('select * from wordrail_private.profiles'),/permission denied/);
await pg.exec('set role wordrail_runtime');
const query=async(...a)=>{const ret=await pg.query(...a);return {...ret,rowCount:ret.rows.length||ret.affectedRows||0}};
const pool={query,async connect(){return {query,release(){}}}};
const viaRpc=process.argv.includes('--rpc');
if(viaRpc){
  await pg.exec('reset role');
  await pg.exec(await readFile(new URL('./rpc.sql',import.meta.url),'utf8'));
  await assert.rejects(pg.query("select public.wordrail_store('pull','{}'::jsonb)"),/service credential required/);
  await pg.query("select set_config('request.jwt.claims',$1,false)",[JSON.stringify({role:'anon'})]);
  await assert.rejects(pg.query("select public.wordrail_store('pull','{}'::jsonb)"),/service credential required/);
  await pg.query("select set_config('request.jwt.claims',$1,false)",[JSON.stringify({role:'authenticated'})]);
  await assert.rejects(pg.query("select public.wordrail_store('pull','{}'::jsonb)"),/service credential required/);
  await pg.query("select set_config('request.jwt.claims',$1,false)",[JSON.stringify({role:'service_role'})]);
  await pg.exec('set role service_role');
}
const store=viaRpc?rpcStore(async(op,args)=>(await pg.query('select public.wordrail_store($1,$2) as value',[op,JSON.stringify(args)])).rows[0].value):pgStore(pool);
let now=Date.now();
const core=createCore({store,secret:'a-fake-test-secret-at-least-32-bytes',clock:()=>now,provider:{
 async send(email){return {id:email,expiresIn:600,existing:false}},
 async verify(c,code){if(code!=='123456'){const e=new Error('bad code');throw e}return c.provider_id.startsWith('one')?'account1':'account2'}
}});
assert.deepEqual(cors(ORIGIN)['Access-Control-Allow-Origin'],ORIGIN);
assert.deepEqual(cors('https://other.example'),{});
assert.deepEqual(cors(ANDROID_ORIGIN),{});
assert.equal(cors(ANDROID_ORIGIN,true)['Access-Control-Allow-Origin'],ANDROID_ORIGIN);
assert.deepEqual(cors('https://appassets.androidplatform.net.example',true),{});
async function api(method,path,body,token,query=''){
 return core({method,path,body,auth:token&&'Bearer '+token,clientIp:'127.0.0.1',query:new URLSearchParams(query)});
}
const send=email=>api('POST','/v1/auth/email/send',{email});
const verify=(id,code='123456')=>api('POST','/v1/auth/email/verify',{id,code});
const first=await send('one@example.test');
assert.ok(!('existing' in first));
await assert.rejects(send('one@example.test'),{status:429});
await assert.rejects(verify(first.id,'000000'),/bad code/);
const a=await verify(first.id);
await assert.rejects(verify(first.id),{status:400});
const second=await send('two@example.test'),b=await verify(second.id);
const third=await send('three@example.test');
for(let i=0;i<5;i++)await assert.rejects(verify(third.id,'000000'),/bad code/);
await assert.rejects(verify(third.id),{status:400});
assert.notEqual(a.account.id,b.account.id);
await assert.rejects(api('GET','/v1/save'),{status:401});
await assert.rejects(api('GET','/v1/save',undefined,a.accessToken+'x'),{status:401});
const push=(s,...changes)=>api('POST','/v1/save',{changes},s.accessToken);
const pull=(s,cursor)=>api('GET','/v1/save',undefined,s.accessToken,cursor?'cursor='+cursor:'');
function mark(key,value,at=now){return {kind:'mark',key:'4:normal:'+key,value,updatedAt:at,mutation:randomUUID()}}
const word=mark('specific',true);
await assert.rejects(push(a,{...word,owner:b.account.id}),{status:400});
assert.equal((await push(a,word)).results[0].status,'saved');
assert.equal((await push(a,word)).results[0].status,'duplicate');
assert.deepEqual((await pull(b)).changes,[]);
now+=60_000;
const secondDevice=await verify((await send('one@example.test')).id);
assert.equal(secondDevice.account.id,a.account.id);
assert.notEqual(secondDevice.accessToken,a.accessToken);
assert.deepEqual((await pull(secondDevice)).changes,[word]);
if(!viaRpc){
await pg.exec("select set_config('wordrail.owner','account2',false)");
assert.equal((await pg.query('select * from wordrail_private.vocab_marks where owner=$1',[a.account.id])).rows.length,0);
assert.equal((await pg.query('update wordrail_private.vocab_marks set value=$1 where owner=$2 returning key',['true',a.account.id])).rows.length,0);
await assert.rejects(pg.query('insert into wordrail_private.vocab_marks(owner,key,updated_at,mutation,revision) values ($1,$2,1,$3,1)',[a.account.id,'4:normal:unauthorized',randomUUID()]),/row-level security/);
}
const deleted=mark('specific',null,now+1);
const cursor=(await pull(a)).cursor;
assert.equal((await push(a,deleted)).results[0].status,'saved');
assert.equal((await push(a,word)).results[0].status,'conflict');
assert.deepEqual((await pull(a,cursor)).changes,[deleted]);
const r={kind:'progress',key:'ec.specific',updatedAt:now,mutation:randomUUID(),value:{seen:now,attempts:2,correct:1,stage:1,due:now+1.5,missed:false}};
await push(a,r);
const group=Array.from({length:100},(_,i)=>mark('test'+i,true));
await push(a,...group);
const page=await pull(a), next=await pull(a,page.cursor);
assert.equal(page.changes.length,100);assert.equal(page.more,true);
assert.equal(next.changes.length,2);assert.equal(next.more,false);
assert.equal(new Set([...page.changes,...next.changes].map(r=>r.key)).size,102);
now+=16*60*1000;
await assert.rejects(pull(a),{status:401});
const refresh=s=>api('POST','/v1/auth/refresh',{refreshToken:s.refreshToken},s.accessToken);
const newer=await refresh(a);
await assert.rejects(refresh(a),{status:401});
assert.equal((await pull(newer)).changes.length,100);
await api('POST','/v1/auth/logout',{},newer.accessToken);
await assert.rejects(pull(newer),{status:401});
await assert.rejects(refresh(newer),{status:401});
await pg.close();
console.log((viaRpc?'RPC: ':'Cloud-save: ')+'migrations, database roles, OTP attempts, JWT rotation, isolation, revision cursor, conflict and tombstone passed.');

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
const core=createCore({store,secret:'a-fake-test-secret-at-least-32-bytes',hellfireCode:'test-spark-9',clock:()=>now,provider:{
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
const day='2026-12-10', yesterday='2026-12-09';
const accountState=async(s,wallet={},daily={})=>(await api('POST','/v1/save',{accountState:{
 wallet:{credits:[],...wallet},daily:{day,answers:[],...daily},
}},s.accessToken)).accountState;
const seed={balance:500,paints:[],tickets:0}, goal={at:now,id:randomUUID(),value:5};
const answer=(day,correct=true)=>({id:randomUUID(),day,correct,fresh:correct});
const credit={id:randomUUID(),amount:75};
const purchase=sku=>({id:randomUUID(),sku});
await assert.rejects(accountState(a,{credits:[{id:randomUUID(),amount:-4}]}),{status:400});
await assert.rejects(accountState(a,{}, {day:'2026-02-30'}),{status:400});
assert.equal((await accountState(b)).wallet.balance,0);
const firstAnswer=answer(day);
const seeded=await accountState(a,{legacy:seed,credits:[credit]},{
 legacy:{daily:{day,answered:2,correct:1,fresh:0},goal:15,lastDay:yesterday,streak:3},
 goal,answers:[firstAnswer,firstAnswer],
});
assert.equal(seeded.wallet.balance,575);
assert.equal(seeded.daily.daily.answered,3);
assert.equal(seeded.daily.goal,5);
const synced=await accountState(secondDevice,{legacy:{...seed,balance:1000},credits:[credit]},{
 answers:[firstAnswer,answer(day),answer(day,false)],
 goal:{id:randomUUID(),at:now-1,value:30},
});
assert.equal(synced.wallet.balance,575);
assert.deepEqual(synced.daily.daily,{day,answered:5,correct:3,fresh:2});
assert.equal(synced.daily.streak,4);
assert.equal(synced.daily.goal,5);
const draw=purchase('draw');
const prize=await accountState(a,{purchase:draw});
assert.match(prize.wallet.purchase,/^draw:(sea|pine|ice)$/);
assert.equal(prize.wallet.balance,475);
assert.equal((await accountState(secondDevice,{purchase:draw})).wallet.purchase,prize.wallet.purchase);
const ticket=purchase('feather');
const bought=await accountState(secondDevice,{purchase:ticket});
assert.equal(bought.wallet.balance,75);
assert.equal(bought.wallet.tickets,1);
assert.equal((await accountState(a,{purchase:ticket})).wallet.tickets,1);
const use=purchase('use-feather');
assert.equal((await accountState(a,{purchase:use})).wallet.purchase,'used');
assert.equal((await accountState(a,{purchase:use})).wallet.purchase,'used');
assert.equal((await accountState(secondDevice,{purchase:purchase('use-feather')})).wallet.purchase,'no_ticket');
assert.equal((await accountState(secondDevice,{purchase:purchase('draw')})).wallet.purchase,'insufficient');
const extra={id:randomUUID(),amount:250};
const nextPrize=await accountState(a,{credits:[extra],purchase:purchase('draw')});
assert.notEqual(nextPrize.wallet.purchase,prize.wallet.purchase);
const collected=await accountState(secondDevice,{purchase:purchase('draw')});
assert.equal(collected.wallet.balance,125);
assert.equal(collected.wallet.paints.length,3);
assert.equal((await accountState(a,{purchase:purchase('draw')})).wallet.purchase,'collected');
const expanded=await accountState(secondDevice,{catalog:2,purchase:purchase('draw')});
assert.match(expanded.wallet.purchase,/^draw:color-[0-9a-f]{6}$/);
assert.equal(expanded.wallet.balance,25);
assert.equal(expanded.wallet.paints.length,4);
assert.equal((await accountState(a,{purchase:purchase('draw')})).wallet.purchase,'collected');
await assert.rejects(accountState(a,{catalog:55}),{status:400});
const starterPaints=Array.from({length:11},(_,i)=>'color-'+(0xe31001+i).toString(16));
const rankedArgs={catalog:3,legacy:{balance:6000,paints:starterPaints,tickets:0}};
const rankedStart=await accountState(b,rankedArgs);
assert.equal(rankedStart.wallet.balance,6000);
const ten=purchase('draw10');
const tenResult=(await accountState(b,{catalog:3,purchase:ten})).wallet;
assert.equal(tenResult.balance,5000);
assert.equal(tenResult.paints.length,21);
assert.match(tenResult.purchase,/-[23](?:,|$)/,'ten draws guarantee epic or legendary');
assert.equal((await accountState(b,{catalog:3,purchase:ten})).wallet.purchase,tenResult.purchase);
assert.equal((await accountState(b,{catalog:3})).wallet.balance,5000);
const selected=starterPaints.slice(1);
const fuse={...purchase('fuse-0'),materials:selected,equipped:starterPaints[0]};
const fused=(await accountState(b,{catalog:3,purchase:fuse})).wallet;
assert.match(fused.purchase,/^draw:color-[a-f0-9]{6}-1$/);
assert.equal(fused.paints.length,12);
assert.ok(fused.paints.includes(starterPaints[0])&&selected.every(id=>!fused.paints.includes(id)));
assert.equal((await accountState(b,{catalog:3,purchase:fuse})).wallet.paints.length,12);
const boardBought=(await accountState(b,{catalog:3,purchase:purchase('board')})).wallet;
assert.equal(boardBought.balance,4750);assert.equal(boardBought.boardPasses,1);
const heldBoard=purchase('prepare-board');
const reservedBoard=(await accountState(b,{catalog:3,purchase:heldBoard})).wallet;
assert.equal(reservedBoard.purchase,'prepared');
assert.equal(reservedBoard.boardPasses,1,'preparation does not spend stock');
assert.equal((await accountState(b,{catalog:3,purchase:purchase('use-board')})).wallet.purchase,'no_ticket');
assert.equal((await accountState(b,{catalog:3,purchase:{...heldBoard,sku:'release-board'}})).wallet.purchase,'released');
assert.equal((await accountState(b,{catalog:3,purchase:heldBoard})).wallet.purchase,'prepared');
const boardUse={...heldBoard,sku:'use-board'};
assert.equal((await accountState(b,{catalog:3,purchase:boardUse})).wallet.purchase,'used');
assert.equal((await accountState(b,{catalog:3,purchase:boardUse})).wallet.boardPasses,0);
const exchange={...purchase('redeem-hellfire'),code:' TEST-SPARK-9 '};
await assert.rejects(accountState(b,{catalog:3,purchase:{...exchange,code:'wrong'}}),{status:422});
await assert.rejects(accountState(a,{catalog:3,legacy:{balance:0,paints:['hellfire'],tickets:0}}),{status:400});
const rare=(await accountState(b,{catalog:3,purchase:exchange})).wallet;
assert.equal(rare.purchase,'draw:hellfire');
assert.equal(rare.balance,4750);
assert.equal((await accountState(b,{catalog:3,purchase:exchange})).wallet.purchase,'draw:hellfire');
assert.equal((await accountState(b,{catalog:3,purchase:{...exchange,id:randomUUID()}})).wallet.purchase,'collected');
assert.equal(rare.paints.filter(x=>x==='hellfire').length,1);
assert(!(await accountState(a)).wallet.paints.includes('hellfire'));
const tomorrow=await accountState(secondDevice,{}, {day:'2026-12-11'});
assert.equal(tomorrow.daily.daily.answered,0);
assert.equal(tomorrow.daily.streak,4);
const isolated=await accountState(b);
assert.equal(isolated.wallet.balance,4750);
assert.equal(isolated.daily.daily.answered,0);
const rank=async(s,action,nickname)=>(await api('POST','/v1/save',{leaderboard:{action,...(nickname===undefined?{}:{nickname})}},s.accessToken)).leaderboard;
const best=value=>({kind:'best',key:'best',value,updatedAt:now,mutation:randomUUID()});
await push(a,best(240));await push(b,best(500));
assert.equal((await accountState(b,{},{})).wallet.balance,4750);
await assert.rejects(rank(a,'nickname','someone@example.test'),{status:400});
assert.deepEqual(await rank(a,'nickname','四季旅客'),{nickname:'四季旅客'});
assert.deepEqual(await rank(secondDevice,'profile'),{nickname:'四季旅客'});
assert.deepEqual((await rank(b,'read')).leaders,[]);
assert.equal((await rank(a,'publish','四季旅客')).rank,1);
const board=await rank(b,'publish','站台学员');
assert.deepEqual(board.leaders,[
 {rank:1,nickname:'站台学员',distance:500,mine:true},
 {rank:2,nickname:'四季旅客',distance:240,mine:false},
]);
assert.equal((await rank(secondDevice,'read')).rank,2);
assert.equal((await rank(secondDevice,'hide')).listed,false);
assert.deepEqual(await rank(a,'profile'),{nickname:'四季旅客'});
assert.equal((await rank(b,'read')).leaders.length,1);
const bundled=await api('POST','/v1/save',{accountState:{cursor:'0',wallet:{credits:[]},daily:{day,answers:[]}}},secondDevice.accessToken);
assert.equal(bundled.accountState.learning.changes.find(change=>change.kind==='best').value,240);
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
assert.equal(next.changes.length,3);assert.equal(next.more,false);
assert.equal(new Set([...page.changes,...next.changes].map(r=>r.key)).size,103);
const score=(value,stamp=now)=>({kind:'score',key:'score',value,updatedAt:stamp,mutation:randomUUID()});
const scoreRank=async(s,action,nickname)=>(await api('POST','/v1/save',{leaderboard:{
 action,metric:'score',...(nickname===undefined?{}:{nickname}),
}},s.accessToken)).leaderboard;
await scoreRank(a,'publish','四季旅客');
assert.deepEqual((await scoreRank(b,'read')).leaders,[],'old distance alone does not create a score entry');
await push(a,score(500));
await push(secondDevice,score(950,now-60000));
assert.equal((await push(a,score(550))).results[0].status,'conflict');
await push(b,score(700));
assert.deepEqual((await scoreRank(a,'read')).leaders,[
 {rank:1,nickname:'四季旅客',score:950,mine:true},
 {rank:2,nickname:'站台学员',score:700,mine:false},
]);
assert.equal((await scoreRank(secondDevice,'read')).score,950);
assert.equal((await rank(a,'read')).leaders[0].distance,500,'old clients retain their distance ranking');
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
console.log((viaRpc?'RPC: ':'Cloud-save: ')+'auth, migration, wallet receipts, daily goals, nickname privacy, ranking, account isolation and learning cursors passed.');

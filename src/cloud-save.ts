import {accountClient,observeAccount,saveRequest,SyncError,type Account} from './cloud-account';
import {persist,setSaveProjection,type Save,type Study} from './study';
import {createCloudEconomy} from './cloud-economy';
import type {BoardPaintId,CloudShopItem} from './board-shop';

type Kind='best'|'progress'|'mark'|'score';
type Value=number|Study|true|null;
type Row={kind:Kind;key:string;value:Value;updatedAt:number;mutation:string};
type Replica={cursor:string;rows:Record<string,Row>;pending:Record<string,Row>;boot:boolean};
type PullPage={changes:Row[];cursor:string;more:boolean};
const claimKey='wordrail.sync.import-owner.v1';
const groups=['4:normal','4:hard','6:normal','6:hard'];
const isID=(key:string)=>/^[a-zA-Z0-9_.:'-]{1,150}$/.test(key);
const rowID=(kind:Kind,key:string)=>kind+'|'+key;
const uuid=()=>crypto.randomUUID();
const map=()=>Object.create(null) as Record<string,Row>;
function snapshot(s:Save){
 const m=new Map<string,{kind:Kind;key:string;value:Value}>();
 const set=(kind:Kind,key:string,v:Value)=>m.set(rowID(kind,key),{kind,key,value:v});
 if(s.best>0)set('best','best',Math.floor(s.best));
 if(Number.isSafeInteger(s.bestScore)&&(s.bestScore??0)>0)set('score','score',s.bestScore!);
 for(const [id,r] of Object.entries(s.records)) if(isID(id))set('progress',id,{...r});
 for(const group of groups)for(const id of s.cardUnknown?.[group]??[])if(isID(id))set('mark',group+':'+id,true);
 return m;
}
function readReplica(owner:string):Replica {
 try {
  const data=JSON.parse(localStorage.getItem('wordrail.sync.replica.v1.'+owner)??'null');
  if(data&&/^\d+$/.test(data.cursor)&&data.rows&&data.pending) return data;
 }catch{}
 return {cursor:'0',rows:map(),pending:map(),boot:false};
}
function isNewer(a:Row,b?:Row){
 if(b&&a.kind==='score'&&a.value!==b.value)return Number(a.value)>Number(b.value);
 return !b||a.updatedAt>b.updatedAt||(a.updatedAt===b.updatedAt&&a.mutation>b.mutation);
}
export function startCloudSaves(save:Save, safe:()=>boolean, onChange:()=>void){
 let guest={best:save.best,bestScore:save.bestScore,records:save.records,cardUnknown:save.cardUnknown};
 let legacy=snapshot(save);
 let ctx:{owner:string;data:Replica}|null=null,inFlight:Promise<void>|undefined,timer:number|undefined,delay=1500;
 let last=snapshot(save),expired=false;
 const economy=createCloudEconomy(save,()=>schedule(2000));
 const persistReplica=(c:NonNullable<typeof ctx>)=>{
  try{localStorage.setItem('wordrail.sync.replica.v1.'+c.owner,JSON.stringify(c.data))}catch{}
 };
 const restore=()=>{
  Object.assign(save,guest);last=snapshot(save);
 };
 function view(c:NonNullable<typeof ctx>){
  const all={...c.data.rows,...c.data.pending};
  save.best=0;save.bestScore=0;save.records=Object.create(null);save.cardUnknown=Object.create(null);
  for(const r of Object.values(all)){
   if(r.kind==='best'){save.best=Number(r.value)||0;continue}
   if(r.kind==='score'){save.bestScore=Number(r.value)||0;continue}
   if(r.kind==='progress'&&r.value&&typeof r.value==='object'&&isID(r.key)){save.records[r.key]=r.value;continue}
   if(r.kind==='mark'&&r.value===true){
    const group=r.key.split(':').slice(0,2).join(':'),id=r.key.slice(group.length+1);
    if(groups.includes(group)&&isID(id))(save.cardUnknown![group]??=[]).push(id);
   }
  }
  last=snapshot(save);
 }
 function note(){
  if(!ctx)return;
  const c=ctx,latest=snapshot(save),now=Date.now();
  let changed=false;
  for(const id of new Set([...last.keys(),...latest.keys()])){
   const old=last.get(id),next=latest.get(id);
   if(JSON.stringify(old?.value)===JSON.stringify(next?.value))continue;
   const row=next??old!;
   const date=Math.max(now,Math.min(now+1000,(c.data.pending[id]?.updatedAt??c.data.rows[id]?.updatedAt??0)+1));
   c.data.pending[id]={...row,value:next?.value??null,updatedAt:date,mutation:uuid()};
   changed=true;
  }
  last=latest;
  if(changed){persistReplica(c);schedule(2000)}
 }
 setSaveProjection(s=>{
  if(ctx){note();return {...economy.project(s),...guest}}
  guest={best:s.best,bestScore:s.bestScore,records:s.records,cardUnknown:s.cardUnknown};
  return economy.project(s);
 });
 function schedule(ms:number){
  if(!ctx)return;
  clearTimeout(timer);
  timer=window.setTimeout(()=>void cycle(),ms);
 }
 function merge(c:NonNullable<typeof ctx>,row:Row){
  const id=rowID(row.kind,row.key);
  if(isNewer(row,c.data.rows[id])||row.mutation===c.data.rows[id]?.mutation)c.data.rows[id]=row;
  if(c.data.pending[id]&&!isNewer(c.data.pending[id],c.data.rows[id]))delete c.data.pending[id];
 }
 function cycle(){
  if(!inFlight)inFlight=syncCycle().finally(()=>{inFlight=undefined});
  return inFlight;
 }
 async function syncCycle(){
  if(!ctx)return;
  if(!safe()||document.hidden||!navigator.onLine){schedule(4000);return}
  if(expired){switchAccount(null);expired=false;return}
  const c=ctx;
  try{
   await economy.flushRunItems();
   if(ctx!==c)return;
   const economyResult=await economy.sync<PullPage>(undefined,c.data.cursor);
   if(ctx!==c)return;
   let more=false;
   for(let i=0;i<4;i++){
    const page=(i===0?economyResult.learning:undefined)??await saveRequest<PullPage>(c.owner,'/v1/save?cursor='+c.data.cursor);
    if(ctx!==c)return;
    for(const row of page.changes)merge(c,row);
    c.data.cursor=page.cursor;more=page.more;persistReplica(c);
    if(!more)break;
   }
   if(!more&&!c.data.boot){
    c.data.boot=true;
    // Only the first signed-in account may import this device's legacy guest copy.
    try{
     const claimed=localStorage.getItem(claimKey);
     if(!claimed||claimed===c.owner){
      localStorage.setItem(claimKey,c.owner);
      for(const [id,row] of legacy)if(!c.data.rows[id]&&!c.data.pending[id])
       c.data.pending[id]={...row,updatedAt:0,mutation:uuid()};
     }
    }catch{}
    persistReplica(c);
   }
   const pending=Object.values(c.data.pending),score=c.data.pending['score|score'];
   const sent=score?[score,...pending.filter(r=>r!==score).slice(0,59)]:pending.slice(0,60);
   if(sent.length&&!more){
    const result=await saveRequest<{results:{status:string;row:Row}[]}>(c.owner,'/v1/save',{changes:sent});
    if(ctx!==c)return;
    result.results.forEach(({row},i)=>{
     const original=sent[i];if(!original)return;
     const id=rowID(original.kind,original.key);
     if(c.data.pending[id]?.mutation===original.mutation)delete c.data.pending[id];
     merge(c,row);
    });
    persistReplica(c);
   }
   if(safe()){view(c);economy.view();persist(save);onChange()}
   delay=more||economyResult.more||Object.keys(c.data.pending).length?350:45000;
  }catch(error){
   if(error instanceof SyncError&&error.status===401&&ctx===c&&!await accountClient.current()){
    if(safe())switchAccount(null);else expired=true;
   }
   delay=Math.min(Math.max(3000,2*delay),120000);
  }finally{if(ctx)schedule(delay);}
 }
 function switchAccount(a:Account|null){
  if(!a){if(ctx){ctx=null;clearTimeout(timer);restore();economy.switchAccount();persist(save);if(safe())onChange()}return;}
  if(ctx?.owner===a.id)return;
  expired=false;
  if(!ctx)legacy=snapshot(save);
  ctx={owner:a.id,data:readReplica(a.id)};
  economy.switchAccount(a.id);
  const hasUserCopy=ctx.data.boot||Object.keys(ctx.data.pending).length>0||Object.keys(ctx.data.rows).length>0;
  if(hasUserCopy)view(ctx);
  else {
   save.best=0;save.bestScore=0;save.records=Object.create(null);save.cardUnknown=Object.create(null);last=snapshot(save);
  }
  if(safe())onChange();
  schedule(0);
 }
 observeAccount(switchAccount);
 window.addEventListener('online',()=>schedule(0));
 window.addEventListener('wordrail-foreground',()=>schedule(0));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(0)});
 return {signedIn:economy.signedIn,earn:economy.earn,answer:economy.answer,goal:economy.goal,
  runItemStatus:economy.runItemStatus,
  prepareRunItem:economy.prepareRunItem,
  useRunItem(kind:Parameters<typeof economy.queueRunItem>[0]){
   if(!economy.queueRunItem(kind))return false;
   void economy.flushRunItems().then(()=>economy.viewWallet()).catch(()=>schedule(2000));
   return true;
  },
  releasePreparedItems:economy.releasePreparedItems,
  async refresh(){
   await cycle();
   if(ctx?.data.pending['score|score']&&!document.hidden&&navigator.onLine)await cycle();
  },
  async shop(item:CloudShopItem,materials?:BoardPaintId[],code?:string){
   const {result}=await economy.sync(item,undefined,materials,code);
   if(safe())economy.view();else economy.viewWallet();
   return result;
  },
 };
}

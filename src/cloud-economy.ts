import {isBoardPaint,RUN_ITEMS,selectedBoardPaint,ticketCount,type BoardPaintId,type RunItem,type CloudShopItem,type ShopResult} from './board-shop';
import {saveRequest} from './cloud-account';
import {dayKey,type Daily,type Save} from './study';

type Credit={id:string;amount:number};
type Answer={id:string;day:string;correct:boolean;fresh:boolean};
type Goal={id:string;at:number;value:number};
type RunReceipt={id:string;ready:boolean;delivered?:boolean};
type Reservation={id:string;until:number;checking:boolean};
type Event={credit:Credit}|{answer:Answer}|{goal:Goal};
type Economy={
 wallet:{balance:number;paints:NonNullable<Save['boardPaints']>;tickets:number;boardPasses?:number;epicMisses?:number;legendMisses?:number;imported:boolean;purchase:ShopResult|null};
 daily:{daily:Daily;goal:number;streak:number;lastDay:string|null;imported:boolean};
};
type Guest=Pick<Save,'bank'|'boardPaints'|'featherTickets'|'boardPasses'|'epicMisses'|'legendMisses'|'daily'|'goal'|'lastGoalDay'|'streakDays'>;
const snapshot=(s:Save):Guest=>({bank:s.bank,boardPaints:s.boardPaints,featherTickets:s.featherTickets,
 boardPasses:s.boardPasses,epicMisses:s.epicMisses,legendMisses:s.legendMisses,
 daily:s.daily&&{...s.daily},goal:s.goal,lastGoalDay:s.lastGoalDay,streakDays:s.streakDays});
const validCount=(n:unknown):n is number=>typeof n==='number'&&Number.isSafeInteger(n)&&n>=0;
const validDay=(s:unknown):s is string=>typeof s==='string'&&/^20\d{2}-\d{2}-\d{2}$/.test(s)&&
 Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
const validGoal=(n:unknown):n is number=>validCount(n)&&n>=5&&n<=200;
function load<T>(key:string):T|undefined{
 try{return JSON.parse(localStorage.getItem(key)??'null')??undefined}catch{return undefined}
}
function store(key:string,value:unknown){
 try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}
}
function forget(key:string){try{localStorage.removeItem(key)}catch{}}

export function createCloudEconomy(save:Save,wake:()=>void){
 let guest=snapshot(save), owner:string|undefined, state:Economy|undefined;
 const runReceipts:Partial<Record<RunItem,RunReceipt>>={};
 const reservations:Partial<Record<RunItem,Reservation>>={};
 const unstored=new Map<string,Event>();
 let requests=Promise.resolve<unknown>(undefined);
 const key=(owner:string)=>'wordrail.sync.economy.v1.'+encodeURIComponent(owner)+'.';
 // Account and tab scope match the login session. The Android game has one WebView.
 const receiptStorage=()=>import.meta.env.MODE==='android'?localStorage:sessionStorage;
 const receiptKey=(active:string,kind:RunItem)=>key(active)+'run-item.'+kind;
 function readReceipt(active:string,kind:RunItem):RunReceipt|undefined{
  try{return JSON.parse(receiptStorage().getItem(receiptKey(active,kind))??'null')??undefined}catch{return undefined}
 }
 function writeReceipt(active:string,kind:RunItem,receipt?:RunReceipt){
  if(active===owner)runReceipts[kind]=receipt;
  try{
   const storage=receiptStorage(),k=receiptKey(active,kind);
   if(receipt)storage.setItem(k,JSON.stringify(receipt));else storage.removeItem(k);
  }catch{/* session still owns the in-memory receipt */}
 }
 function events(owner:string){
  const prefix=key(owner)+'pending.';
  const pending=new Map([...unstored].filter(([k])=>k.startsWith(prefix)));
  try{
   for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    if(!k?.startsWith(prefix))continue;
    const entry=load<Event>(k);
    if(entry)pending.set(k,entry);
   }
  }catch{}
  return [...pending];
 }
 function record(id:string,event:Event){
  if(!owner)return false;
  const k=key(owner)+'pending.'+id;
  if(!store(k,event))unstored.set(k,event);
  wake();
  return true;
 }
 function viewWallet(){
  if(!owner)return;
  save.bank=state?.wallet.balance??0;
  save.boardPaints=state?.wallet.paints??[];
  save.featherTickets=state?.wallet.tickets??0;
  save.boardPasses=state?.wallet.boardPasses??0;
  save.epicMisses=state?.wallet.epicMisses??0;
  save.legendMisses=state?.wallet.legendMisses??0;
 }
 function view(){
  if(!owner)return;
  const today=dayKey(), daily=state?.daily.daily;
  viewWallet();
  save.daily=daily?.day===today?{...daily}:{day:today,answered:0,correct:0,fresh:0};
  save.goal=state?.daily.goal??30;
  save.lastGoalDay=state?.daily.lastDay??undefined;
  save.streakDays=state?.daily.streak??0;
  let goal:Goal|undefined;
  for(const [,event] of events(owner)){
   if('answer' in event&&event.answer.day===today){
    save.daily.answered++;
    save.daily.correct+=Number(event.answer.correct);
    save.daily.fresh+=Number(event.answer.fresh);
   }
   if('goal' in event&&(!goal||event.goal.at>goal.at||(event.goal.at===goal.at&&event.goal.id>goal.id)))goal=event.goal;
  }
  if(goal)save.goal=goal.value;
 }
 function switchAccount(next?:string){
  owner=next;
  state=next?load<Economy>(key(next)+'snapshot'):undefined;
  for(const kind of RUN_ITEMS){
   runReceipts[kind]=next?readReceipt(next,kind):undefined;
   delete reservations[kind];
  }
  if(next)view();
  else Object.assign(save,guest);
 }
 function project(s:Save){
  if(owner)return {...s,...guest};
  guest=snapshot(s);return s;
 }
 function legacyFor(active:string){
  const claimKey='wordrail.sync.economy.import-owner.v1';
  const claim=load<string>(claimKey);
  if(claim&&claim!==active)return {};
  const balance=validCount(guest.bank)?guest.bank:0;
  const paints=Array.isArray(guest.boardPaints)?[...new Set(guest.boardPaints.filter(p=>isBoardPaint(p)&&p!=='classic'&&p!=='hellfire'))]:[];
  const tickets=validCount(guest.featherTickets)?Math.min(guest.featherTickets,999):0;
  const boardPasses=ticketCount(guest,'board');
  const wallet=balance||paints.length||tickets||boardPasses?{balance,paints,tickets,boardPasses}:undefined;
  const g=guest.daily;
  const daily=g&&validDay(g.day)&&validCount(g.answered)&&g.answered>0&&g.answered<=1_000_000&&
    validCount(g.correct)&&g.correct<=g.answered&&validCount(g.fresh)&&g.fresh<=g.answered?g:undefined;
  const goal=validGoal(guest.goal)?guest.goal:undefined;
  const lastDay=validDay(guest.lastGoalDay)&&validCount(guest.streakDays)&&guest.streakDays>0&&guest.streakDays<=3660?guest.lastGoalDay:undefined;
  const progress=daily||goal||lastDay?{daily,goal,lastDay,streak:lastDay?guest.streakDays:undefined}:undefined;
  if(!claim&&(wallet||progress)&&!store(claimKey,active))return {};
  return {wallet,progress};
 }
 function operationId(active:string,item:CloudShopItem){
  const k=key(active)+'shop.'+item;
  try{
   const id=sessionStorage.getItem(k)??crypto.randomUUID();
   sessionStorage.setItem(k,id);
   return {id,complete:()=>{try{sessionStorage.removeItem(k)}catch{}}};
  }catch{return {id:crypto.randomUUID(),complete:()=>{}}}
 }
 function runItemOperation(active:string,kind:RunItem){
  // Reuse the operation ID after a lost response so a retry can recover the ticket.
  const receipt=runReceipts[kind]??{id:crypto.randomUUID(),ready:false};
  writeReceipt(active,kind,receipt);
  return {id:receipt.id,complete:(result:ShopResult|null)=>writeReceipt(active,kind,
   result==='used'&&!receipt.delivered?{id:receipt.id,ready:true}:undefined)};
 }
 function sync<T=never>(item?:CloudShopItem,cursor?:string,materials?:BoardPaintId[],code?:string,reservationId?:string){
  const active=owner;
  if(!active)return Promise.resolve({result:null,more:false,learning:undefined as T|undefined});
  const job=requests.catch(()=>{}).then(async ()=>{
   if(active!==owner)return {result:null,more:false,learning:undefined as T|undefined};
   const kind=item==='use-feather'?'feather':item==='use-board'?'board':undefined;
   if(kind&&reservationId&&runReceipts[kind]?.id!==reservationId)return {result:null,more:false,learning:undefined as T|undefined};
   if(kind&&runReceipts[kind]?.ready)return {result:'used' as const,more:false,learning:undefined as T|undefined};
   const transaction=kind?runItemOperation(active,kind):reservationId?{id:reservationId,complete:()=>{}}:item?operationId(active,item):undefined;
   let more:boolean;
   let result:ShopResult|null=null;
   let learning:T|undefined;
   do {
    const list=events(active);
    const credits=list.filter((entry):entry is [string,{credit:Credit}]=>'credit' in entry[1]).slice(0,60);
    const answers=list.filter((entry):entry is [string,{answer:Answer}]=>'answer' in entry[1]).slice(0,60);
    const goals=list.filter((entry):entry is [string,{goal:Goal}]=>'goal' in entry[1]);
    const goal=goals.map(([,event])=>event.goal).sort((a,b)=>b.at-a.at||b.id.localeCompare(a.id))[0];
    const sent=[...credits,...answers,...goals];
    const final=sent.length===list.length;
    const legacy=legacyFor(active);
    const next=await saveRequest<{accountState:Economy&{learning?:T}}>(active,'/v1/save',{accountState:{
     cursor,
     wallet:{catalog:3,credits:credits.map(([,e])=>e.credit),legacy:legacy.wallet,
      purchase:item&&transaction&&final?{sku:item,id:transaction.id,equipped:selectedBoardPaint(save),materials,code}:undefined},
     daily:{day:dayKey(),answers:answers.map(([,e])=>e.answer),goal,legacy:legacy.progress},
    }});
    if(!next.accountState?.wallet||!next.accountState?.daily)throw new Error('account_state_unavailable');
    for(const [k] of sent){forget(k);unstored.delete(k)}
    const {wallet,daily}=next.accountState;
    store(key(active)+'snapshot',{wallet,daily});
    if(active===owner)state={wallet,daily};
    result=wallet.purchase;
    learning=next.accountState.learning;
    more=!final;
   }while(item&&more&&active===owner);
   transaction?.complete(result);
   return {result:active===owner?result:null,more,learning};
  });
  requests=job;
  return job;
 }
 return {switchAccount,project,view,viewWallet,sync,
  signedIn:()=>!!owner,
  async prepareRunItem(kind:RunItem){
   if(!owner||!ticketCount(save,kind)||runReceipts[kind]||!navigator.onLine)return;
   const now=performance.now(),pass=reservations[kind]??={id:crypto.randomUUID(),until:0,checking:false};
   if(pass.checking||pass.until>now+15_000)return;
   pass.checking=true;
   try{
    const {result}=await sync(`prepare-${kind}`,undefined,undefined,undefined,pass.id);
    if(result==='prepared')pass.until=now+55_000;
   }catch{/* retry on a later preparation window */}
   finally{pass.checking=false}
  },
  takePreparedItem(kind:RunItem){
   const pass=reservations[kind];
   if(!owner||!navigator.onLine||runReceipts[kind]||!pass||pass.until<=performance.now())return false;
   writeReceipt(owner,kind,{id:pass.id,ready:false,delivered:true});
   delete reservations[kind];
   return true;
  },
  releasePreparedItems(){
   for(const kind of RUN_ITEMS){
    const pass=reservations[kind];
    if(!pass)continue;
    delete reservations[kind];
    void sync(`release-${kind}`,undefined,undefined,undefined,pass.id).catch(()=>{});
   }
  },
  async flushRunItems(){
   for(const kind of RUN_ITEMS){
    const receipt=runReceipts[kind];
    if(receipt?.delivered)await sync(`use-${kind}`,undefined,undefined,undefined,receipt.id);
   }
  },
  runItemStatus(kind:RunItem){const receipt=runReceipts[kind];return receipt?receipt.ready?'ready':'retry':undefined},
  claimRunItem(kind:RunItem){
   if(!owner||!runReceipts[kind]?.ready)return false;
   writeReceipt(owner,kind);
   return true;
  },
  earn(amount:number){const id=crypto.randomUUID();return record(id,{credit:{id,amount}})},
  answer(day:string,correct:boolean,fresh:boolean){const id=crypto.randomUUID();record(id,{answer:{id,day,correct,fresh}})},
  goal(value:number){const id=crypto.randomUUID();record(id,{goal:{id,value,at:Date.now()}})},
 };
}

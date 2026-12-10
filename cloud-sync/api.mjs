import {createHmac, randomBytes, randomUUID, timingSafeEqual} from 'node:crypto';

export const ORIGIN = 'https://cmd.kingwang.me';
export const ANDROID_ORIGIN = 'https://appassets.androidplatform.net';
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const fields = new Set(['seen','attempts','correct','stage','due','missed','ef','lapse','rt','recheck']);
const keyPattern = /^[A-Za-z0-9_.:'-]{1,160}$/;
const day = 86400000;
export class ApiError extends Error {
  constructor(status, code, retry) {super(code);this.status=status;this.retry=retry;}
}
function bad() {throw new ApiError(400,'invalid_input');}
function denied() {throw new ApiError(401,'sign_in_required');}
const digest = (secret,input) => createHmac('sha256',secret).update(input).digest('base64url');
const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url');
const header = encode({alg:'HS256',typ:'JWT'});
function same(a,b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const x=Buffer.from(a),y=Buffer.from(b);
  return x.length===y.length && timingSafeEqual(x,y);
}
export function tokens(secret, clock=Date.now) {
  if (typeof secret !== 'string' || Buffer.byteLength(secret)<32) throw new Error('Missing JWT signing secret');
  function sign(id,sid) {
    const data=header+'.'+encode({iss:'wordrail-sync',aud:'wordrail-game',sub:id,sid,exp:Math.floor(clock()/1000)+900});
    return data+'.'+digest(secret,'access:'+data);
  }
  function read(auth, restoring=false) {
    try {
      const parts=/^Bearer ([\w-]+)\.([\w-]+)\.([\w-]+)$/.exec(auth??'');
      if (!parts || parts[1]!==header || !same(parts[3],digest(secret,'access:'+parts[1]+'.'+parts[2]))) return denied();
      const t=JSON.parse(Buffer.from(parts[2],'base64url'));
      if(t.iss!=='wordrail-sync'||t.aud!=='wordrail-game'||!keyPattern.test(t.sub)||!uuid.test(t.sid)||
         !Number.isSafeInteger(t.exp)||(!restoring&&t.exp<=Math.floor(clock()/1000))) return denied();
      return t;
    }catch{return denied();}
  }
  return {sign,read,hash:(kind,value)=>digest(secret,kind+':'+value)};
}
function obj(x) {return !!x && typeof x==='object' && !Array.isArray(x);}
function validStudy(x) {
  if (!obj(x) || Object.keys(x).some(k=>!fields.has(k))) return false;
  if (typeof x.missed!=='boolean' || ('recheck' in x && typeof x.recheck!=='boolean')) return false;
  return Number.isFinite(x.due)&&x.due>=0&&['seen','attempts','correct','stage'].every(k=>Number.isSafeInteger(x[k])&&x[k]>=0) &&
    x.correct<=x.attempts && x.stage<=20 && ['ef','lapse','rt'].every(k=>!(k in x)||(Number.isFinite(x[k])&&x[k]>=0));
}
export function validateChanges(body,now) {
  if (!obj(body) || !Array.isArray(body.changes) || body.changes.length<1 || body.changes.length>100) bad();
  return body.changes.map(r=>{
    if(!obj(r)||!['best','progress','mark','score'].includes(r.kind)||typeof r.key!=='string'||!keyPattern.test(r.key)||
       typeof r.mutation!=='string'||!uuid.test(r.mutation)||!Number.isSafeInteger(r.updatedAt)||
       r.updatedAt<0||r.updatedAt>now+120000||('owner' in r)||('userId' in r)) bad();
    if(r.kind==='best' && (r.key!=='best'||!Number.isInteger(r.value)||r.value<0||r.value>2147483647)) bad();
    if(r.kind==='score' && (r.key!=='score'||!Number.isInteger(r.value)||r.value<1||r.value>2147483647)) bad();
    if(r.kind==='progress' && r.value!==null && !validStudy(r.value)) bad();
    if(r.kind==='mark' && (!/^[46]:(normal|hard):.+$/.test(r.key)||(r.value!==null && r.value!==true))) bad();
    return {kind:r.kind,key:r.key,value:r.value,mutation:r.mutation,updatedAt:r.updatedAt};
  });
}
const paintIds = new Set(['sea','pine','ice']);
const validPaint = p => paintIds.has(p)||(typeof p==='string'&&/^color-[0-9a-f]{6}(?:-[123])?$/.test(p));
const shopIds = new Set(['draw','feather','use-feather']);
const rankedShopIds = new Set([...shopIds,'draw10','board','use-board','fuse-0','fuse-1','fuse-2','redeem-hellfire',
  'prepare-board','prepare-feather','release-board','release-feather']);
const redeemCode=s=>typeof s==='string'&&s.length<=32?s.trim().toLowerCase():'';
const coins = n => Number.isSafeInteger(n) && n>=0;
const mutationId = id => typeof id==='string' && uuid.test(id);
function validateWallet(w) {
  if (!obj(w) ||
      Object.keys(w).some(k=>!['catalog','credits','legacy','purchase'].includes(k)) ||
      (w.catalog!==undefined&&w.catalog!==2&&w.catalog!==3) ||
      !Array.isArray(w.credits) || w.credits.length>60) bad();
  const credits=w.credits.map(c=>{
    if(!obj(c)||Object.keys(c).length!==2||typeof c.id!=='string'||!uuid.test(c.id)||!coins(c.amount)||c.amount===0) bad();
    return {id:c.id,amount:c.amount};
  });
  const {legacy,purchase}=w;
  if(legacy!==undefined&&(!obj(legacy)||Object.keys(legacy).some(k=>!['balance','paints','tickets','boardPasses'].includes(k))||!coins(legacy.balance)||
    !coins(legacy.tickets)||legacy.tickets>999||
    (legacy.boardPasses!==undefined&&(!coins(legacy.boardPasses)||legacy.boardPasses>999))||
    !Array.isArray(legacy.paints)||!legacy.paints.every(validPaint)||
    (!legacy.balance&&!legacy.paints.length&&!legacy.tickets&&!legacy.boardPasses))) bad();
  if(purchase!==undefined&&(!obj(purchase)||Object.keys(purchase).some(k=>!['sku','id','equipped','materials','code'].includes(k))||
    !(w.catalog===3?rankedShopIds:shopIds).has(purchase.sku)||!mutationId(purchase.id)||
    (purchase.equipped!==undefined&&!['classic','hellfire'].includes(purchase.equipped)&&!validPaint(purchase.equipped))||
    (purchase.sku==='redeem-hellfire'?!/^[a-z0-9-]{1,24}$/.test(redeemCode(purchase.code)):purchase.code!==undefined)||
    (purchase.sku.startsWith('fuse-')?(!Array.isArray(purchase.materials)||purchase.materials.length!==10||
      new Set(purchase.materials).size!==10||!purchase.materials.every(validPaint)):purchase.materials!==undefined))) bad();
  return {catalog:w.catalog,credits,legacy,purchase};
}
function validDay(s) {
  if(typeof s!=='string'||!/^20\d{2}-\d{2}-\d{2}$/.test(s))return false;
  const t=Date.parse(s);
  return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s;
}
const validGoal = n => Number.isInteger(n)&&n>=5&&n<=200;
function validateDaily(d,now) {
  if(!obj(d)||Object.keys(d).some(k=>!['day','answers','legacy','goal'].includes(k))||
    !validDay(d.day)||!Array.isArray(d.answers)||d.answers.length>60) bad();
  for(const a of d.answers)if(!obj(a)||Object.keys(a).length!==4||!mutationId(a.id)||!validDay(a.day)||
    typeof a.correct!=='boolean'||typeof a.fresh!=='boolean') bad();
  const {legacy,goal}=d;
  if(goal!==undefined&&(!obj(goal)||Object.keys(goal).length!==3||!validGoal(goal.value)||!mutationId(goal.id)||
    !Number.isSafeInteger(goal.at)||goal.at<1||goal.at>now+120000)) bad();
  if(legacy!==undefined){
    if(!obj(legacy)||Object.keys(legacy).some(k=>!['daily','goal','lastDay','streak'].includes(k))||
      (legacy.goal!==undefined&&!validGoal(legacy.goal))||
      ((legacy.lastDay!==undefined||legacy.streak!==undefined)&&
        (!validDay(legacy.lastDay)||!Number.isInteger(legacy.streak)||legacy.streak<1||legacy.streak>3660))) bad();
    const l=legacy.daily;
    if(l!==undefined&&(!obj(l)||Object.keys(l).length!==4||!validDay(l.day)||!coins(l.answered)||l.answered<1||
      l.answered>1_000_000||!coins(l.correct)||!coins(l.fresh)||l.correct>l.answered||l.fresh>l.answered)) bad();
    if(l===undefined&&legacy.goal===undefined&&legacy.lastDay===undefined) bad();
  }
  return d;
}
function validateLeaderboard(body) {
  const command=body.leaderboard;
  if(Object.keys(body).length!==1||!obj(command))bad();
  const {action,metric}=command;
  if(metric!==undefined&&metric!=='score')bad();
  const keys=Object.keys(command).filter(k=>k!=='metric');
  if(['read','hide','profile'].includes(action)&&keys.length===1)return {action,metric};
  if(['publish','nickname'].includes(action)&&keys.length===2&&typeof command.nickname==='string'){
    const nickname=command.nickname.normalize('NFC').trim();
    if(/^[\p{L}\p{N}][\p{L}\p{M}\p{N} _-]{1,15}$/u.test(nickname))return {action,metric,nickname};
  }
  bad();
}
export function cors(origin, allowAndroid=false) {
  if (origin!==ORIGIN && !(allowAndroid && origin===ANDROID_ORIGIN)) return {};
  return {'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers':'Authorization, Content-Type','Access-Control-Max-Age':'300'};
}
export function createCore({store,provider,secret,hellfireCode,clock=Date.now}) {
  const t=tokens(secret,clock);
  const exchangeDigest=redeemCode(hellfireCode)?Buffer.from(digest(secret,redeemCode(hellfireCode))):null;
  const issue=(owner,id,refresh)=>({account:{id:owner,label:'邮箱已登录'},accessToken:t.sign(owner,id),refreshToken:id+'.'+refresh,expiresIn:900});
  const fresh=()=>randomBytes(32).toString('base64url');
  async function authorized(auth) {
    const {sub,sid}=t.read(auth);
    if(!await store.active(sub,sid,clock())) denied();
    return {sub,sid};
  }
  return async ({method,path,query,body,auth,clientIp})=>{
    const now=clock(), action=method+' '+path;
    if(action==='GET /v1/health') return {ok:true};
    if(action==='POST /v1/auth/email/send') {
      const email=typeof body?.email==='string'?body.email.trim().toLowerCase():'';
      if(email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad();
      await store.limit(t.hash('ip',clientIp||'unknown'),Math.floor(now/3600000),8,600);
      await store.limit(t.hash('email',email),Math.floor(now/day),5,3600);
      await store.limit(t.hash('cooldown',email),Math.floor(now/60000),1,60);
      await store.limit('global',Math.floor(now/day),80,3600);
      const mail=await provider.send(email);
      const id=randomUUID(), expiresIn=Math.min(mail.expiresIn,600);
      await store.challenge(id,mail.id,mail.existing,now+expiresIn*1000,email);
      return {id,expiresIn,retryAfter:60};
    }
    if(action==='POST /v1/auth/email/verify') {
      if(typeof body?.id!=='string'||!uuid.test(body.id)||typeof body.code!=='string'||!/^\d{6}$/.test(body.code)) bad();
      const challenge=await store.tryChallenge(body.id,now);
      if(!challenge) throw new ApiError(400,'code_invalid');
      const owner=await provider.verify(challenge,body.code);
      if(typeof owner!=='string'||!keyPattern.test(owner)) throw new ApiError(503,'provider_unavailable');
      if(!await store.consumeChallenge(body.id)) throw new ApiError(400,'code_invalid');
      const sid=randomUUID(), refresh=fresh();
      await store.createSession(owner,sid,t.hash('refresh',refresh),now+14*day);
      return issue(owner,sid,refresh);
    }
    if(action==='POST /v1/auth/refresh') {
      const parts=typeof body?.refreshToken==='string' && /^([a-f\d-]{36})\.([\w-]{43})$/.exec(body.refreshToken);
      if(!parts||!uuid.test(parts[1])) denied();
      // Keep ownership scoped during refresh without exposing the user ID in client input.
      const {sub,sid}=t.read(auth,true);
      if(sid!==parts[1]) denied();
      const next=fresh();
      if(!await store.rotate(sub,sid,t.hash('refresh',parts[2]),t.hash('refresh',next),now)) denied();
      return issue(sub,sid,next);
    }
    if(action==='POST /v1/auth/logout') {
      const {sub,sid}=await authorized(auth);
      await store.revoke(sub,sid);
      return {ok:true};
    }
    if(action==='GET /v1/save') {
      const {sub}=await authorized(auth), cursor=query.get('cursor')??'0';
      if(!/^\d{1,18}$/.test(cursor)) bad();
      return store.pull(sub,cursor);
    }
    if(action==='POST /v1/save') {
      const {sub}=await authorized(auth);
      if(obj(body)&&Object.hasOwn(body,'leaderboard'))return {leaderboard:await store.leaderboard(sub,validateLeaderboard(body))};
      if(obj(body)&&Object.hasOwn(body,'accountState')){
        const c=body.accountState;
        if(Object.keys(body).length!==1||!obj(c)||Object.keys(c).some(k=>!['wallet','daily','cursor'].includes(k))||
          (c.cursor!==undefined&&(typeof c.cursor!=='string'||!/^\d{1,18}$/.test(c.cursor))))bad();
        const wallet=validateWallet(c.wallet),daily=validateDaily(c.daily,now);
        if(wallet.purchase?.sku==='redeem-hellfire'){
          if(!exchangeDigest)throw new ApiError(503,'exchange_unavailable');
          const {code,...purchase}=wallet.purchase;
          if(!timingSafeEqual(exchangeDigest,Buffer.from(digest(secret,redeemCode(code))))){
            await store.limit(t.hash('exchange',sub),Math.floor(now/300000),8,300);
            throw new ApiError(422,'exchange_code_invalid');
          }
          wallet.purchase=purchase;
        }
        return {accountState:await store.accountState(sub,{wallet,daily,cursor:c.cursor})};
      }
      return {results:await store.push(sub,validateChanges(body,now))};
    }
    throw new ApiError(404,'not_found');
  };
}

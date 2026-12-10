export type Account = { id: string; label: string };
export type VerifyCode = (code: string) => Promise<Account>;
export interface AccountClient {
 current(): Promise<Account | null>;
 requestCode(email: string): Promise<VerifyCode>;
 github(): Promise<void>;
 signOut(): Promise<void>;
 nickname?(owner:string,value?:string):Promise<string|null>;
}
type Session={account:Account;accessToken:string;refreshToken:string;expiresIn:number;expiresAt:number};
const endpoint = (import.meta.env.VITE_WORDRAIL_SYNC_API ?? '').trim().replace(/\/$/,'');
const assetOrigin = 'https://appassets.androidplatform.net';
const androidBuild = import.meta.env.MODE === 'android';
const android = androidBuild && location.origin === assetOrigin;
const web = !androidBuild && location.protocol === 'https:' && location.origin !== assetOrigin;
export const accountEnabled = Boolean(endpoint && (android || web || import.meta.env.DEV));
export const githubEnabled = false;
const sessionKey = 'wordrail.sync.session.v1';
const sessionStore = () => android ? localStorage : sessionStorage;
let session:Session|null=null, refresh:Promise<Session>|null=null;
try {
 if(accountEnabled){
  const candidate=JSON.parse(sessionStore().getItem(sessionKey)??'null');
  if(typeof candidate?.account?.id==='string'&&typeof candidate.accessToken==='string'&&
     typeof candidate.refreshToken==='string'&&Number.isFinite(candidate.expiresAt)) session=candidate;
 }
}catch{}
const saveSession=(next:Session|null)=>{
 session=next;
 try{if(next)sessionStore().setItem(sessionKey,JSON.stringify(next));else sessionStore().removeItem(sessionKey)}catch{}
};
function setSession(data:Omit<Session,'expiresAt'>){
 if(typeof data?.account?.id!=='string'||typeof data.accessToken!=='string'||
    typeof data.refreshToken!=='string'||!Number.isFinite(data.expiresIn)||data.expiresIn<=0) throw new Error('invalid_session');
 const next={...data,expiresAt:Date.now()+data.expiresIn*1000};
 saveSession(next);return next;
}
export class SyncError extends Error {constructor(public readonly status:number){super('sync_request_failed')}}
async function request<T>(path:string, body?:unknown, token?:string):Promise<T>{
 if(!accountEnabled)throw new SyncError(503);
 const res=await fetch(endpoint+path,{method:body===undefined?'GET':'POST',
  headers:{...(body===undefined?{}:{'Content-Type':'application/json'}),...(token?{Authorization:'Bearer '+token}:{})},
  body:body===undefined?undefined:JSON.stringify(body),credentials:'omit',redirect:'error',
  cache:'no-store',signal:AbortSignal.timeout(9000)});
 if(!res.ok)throw new SyncError(res.status);
 return res.json() as Promise<T>;
}
async function getSession(){
 if(!session)throw new SyncError(401);
 if(session.expiresAt>Date.now()+45_000)return session;
 const previous=session;
 if(!refresh){
  refresh=request<Session>('/v1/auth/refresh',{refreshToken:previous.refreshToken},previous.accessToken)
   .then(next=>{if(session!==previous)throw new SyncError(401);return setSession(next)})
   .catch(e=>{if(e instanceof SyncError&&e.status===401&&session===previous)saveSession(null);throw e})
   .finally(()=>{refresh=null});
 }
 return refresh;
}
export async function saveRequest<T>(owner:string,path:string,body?:unknown):Promise<T>{
 const active=await getSession();
 if(session!==active||active.account.id!==owner)throw new SyncError(401);
 return await request<T>(path,body,active.accessToken);
}
let accountListener:((account:Account|null)=>void)|undefined;
export function observeAccount(listener:(account:Account|null)=>void){
 accountListener=listener;
 if(session)listener(session.account);
}
export const accountClient:AccountClient={
 async current(){return session?.account??null},
 async nickname(owner,value){
  const command=value===undefined?{action:'profile'}:{action:'nickname',nickname:value};
  const {leaderboard}=await saveRequest<{leaderboard:{nickname:string|null}}>(owner,'/v1/save',{leaderboard:command});
  return leaderboard.nickname;
 },
 async requestCode(email){
  const {id}=await request<{id:string}>('/v1/auth/email/send',{email});
  if(typeof id!=='string')throw new Error('otp_unavailable');
  return async code=>{
   const result=await request<Session>('/v1/auth/email/verify',{id,code});
   const a=setSession(result).account;accountListener?.(a);return a;
  };
 },
 async github(){throw new Error('disabled')},
 async signOut(){
  if(!session)return;
  const active=await getSession();
  await request('/v1/auth/logout',{},active.accessToken);
  if(session===active){saveSession(null);accountListener?.(null)}
 },
};

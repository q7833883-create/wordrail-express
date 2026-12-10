import http from 'node:http';
import {timingSafeEqual} from 'node:crypto';
import {ApiError,createCore,cors} from './api.mjs';
import {rpcStore} from './rpc-store.mjs';

const env=process.env;
const production=env.WORDRAIL_DEPLOYMENT==='production';
const storeRpc=production?'wordrail_production_store':'wordrail_store';
const environmentId=env.WR_CB_ENV_ID??env.TCB_ENV;
const serviceKey=env.WR_CB_SERVICE_API_KEY??env.CLOUDBASE_APIKEY;
const proxySecret=Buffer.from(env.WORDRAIL_PROXY_SECRET??'');
const ready=serviceKey && env.WORDRAIL_JWT_SECRET && environmentId && env.WR_CB_PUBLISHABLE_KEY;
if(production && (!ready || proxySecret.length<32)) throw new Error('Production credentials are incomplete');
if(ready && !/^[a-z0-9-]+$/.test(environmentId)) throw new Error('Invalid CloudBase environment');
if(ready){
  function role(key) {
    try{return JSON.parse(Buffer.from(key.split('.')[1],'base64url')).role;}catch{return null;}
  }
  if(role(serviceKey)!=='service_role' || role(env.WR_CB_PUBLISHABLE_KEY)!=='anon')
    throw new Error('CloudBase credentials have the wrong roles');
}
const store=rpcStore(async (op,args)=>{
  let res;
  try{
    res=await fetch(`https://${environmentId}.api.tcloudbasegateway.com/v1/rdb/rest/rpc/${storeRpc}`,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(5000),headers:{
        'Content-Type':'application/json',Authorization:'Bearer '+serviceKey},
      body:JSON.stringify({op,args})});
    if(res.ok)return await res.json();
  }catch{}
  throw new ApiError(503,'save_unavailable');
});
async function providerCall(path,payload,device) {
  let response, data;
  try {
    response=await fetch(`https://${environmentId}.api.tcloudbasegateway.com/auth/v1/${path}`,{
      method:'POST',redirect:'error',signal:AbortSignal.timeout(5000),headers:{
        'Content-Type':'application/json',apikey:env.WR_CB_PUBLISHABLE_KEY,...(device?{'x-device-id':device}:{})},
      body:JSON.stringify(payload)});
    data=await response.json();
  }catch{throw new ApiError(503,'provider_unavailable');}
  if(response.status===429||Number(data.error_code)===4029) throw new ApiError(429,'rate_limited',60);
  if(!response.ok||data.error_code||data.error) {
    if(response.status>=500 || response.status===401 || response.status===403) throw new ApiError(503,'provider_unavailable');
    throw new ApiError(400,path==='verification/verify'?'code_invalid':'provider_rejected');
  }
  return data;
}
const provider={
  async send(email){
    const data=await providerCall('verification',{email,target:'ANY'});
    if(typeof data.verification_id!=='string'||!Number.isFinite(data.expires_in)||data.expires_in<=0) throw new ApiError(503,'provider_unavailable');
    return {id:data.verification_id,existing:data.is_user===true,expiresIn:data.expires_in};
  },
  async verify(challenge,code){
    const verified=await providerCall('verification/verify',{verification_id:challenge.provider_id,verification_code:code});
    if(typeof verified.verification_token!=='string') throw new ApiError(503,'provider_unavailable');
    const result=await providerCall(challenge.existing?'signin':'signup',{verification_token:verified.verification_token,...(!challenge.existing?{email:challenge.email}:{})});
    return result.sub??result.user?.id;
  }
};
const serve=ready?createCore({store,provider,secret:env.WORDRAIL_JWT_SECRET,hellfireCode:env.WORDRAIL_HELLFIRE_CODE}):null;
async function read(req){
  if(!(req.headers['content-type']??'').toLowerCase().startsWith('application/json')) throw new ApiError(415,'json_required');
  let size=0;const pieces=[];
  for await(const chunk of req){size+=chunk.length;if(size>65536) throw new ApiError(413,'too_large');pieces.push(chunk);}
  try{return JSON.parse(Buffer.concat(pieces).toString());}catch{throw new ApiError(400,'invalid_input');}
}
const routes=new Set(['/v1/auth/email/send','/v1/auth/email/verify','/v1/auth/refresh','/v1/auth/logout','/v1/save']);
http.createServer(async(req,res)=>{
  const origin=req.headers.origin, corsHeaders=cors(origin,production);
  const headers={...corsHeaders,'Vary':'Origin','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  const finish=(status,obj,extra={})=>{
    if(res.destroyed || res.headersSent) return;
    res.writeHead(status,{...headers,...extra,...(obj?{'Content-Type':'application/json; charset=utf-8'}:{})});
    res.end(obj?JSON.stringify(obj):undefined);
  };
  try{
    if(production){
      const presented=Buffer.from(req.headers['x-wordrail-proxy']??'');
      if(presented.length!==proxySecret.length||!timingSafeEqual(presented,proxySecret)) throw new ApiError(403,'proxy_required');
    }
    if(origin&&!corsHeaders['Access-Control-Allow-Origin']) throw new ApiError(403,'origin_denied');
    const u=new URL(req.url,'http://localhost');
    if(req.method==='OPTIONS'){
      if(!corsHeaders['Access-Control-Allow-Origin']||(!routes.has(u.pathname)&&u.pathname!=='/v1/health')) throw new ApiError(403,'origin_denied');
      return finish(204);
    }
    if(req.method==='GET'&&u.pathname==='/v1/health') return finish(200,{ok:true});
    if(!routes.has(u.pathname)) throw new ApiError(404,'not_found');
    if(!serve) throw new ApiError(503,'not_configured');
    // Only trust a provider-confirmed single-valued header when explicitly configured.
    const ipHeader=production?'x-wordrail-client-ip':env.WORDRAIL_GATEWAY_IP_HEADER?.toLowerCase();
    const ip=ipHeader?req.headers[ipHeader]:undefined;
    const clientIp=typeof ip==='string' && /^[a-f0-9:.]{3,45}$/i.test(ip)?ip:'unknown';
    const result=await serve({method:req.method,path:u.pathname,query:u.searchParams,
      auth:req.headers.authorization,clientIp,body:req.method==='POST'?await read(req):undefined});
    return finish(200,result);
  }catch(err){
    if(err instanceof ApiError) return finish(err.status,{error:err.message},err.retry?{'Retry-After':String(err.retry)}:{});
    console.error('Cloud save request failed');
    return finish(503,{error:'service_unavailable'});
  }
}).listen(Number(env.PORT??9000),'0.0.0.0');

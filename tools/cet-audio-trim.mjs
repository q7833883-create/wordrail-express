// Copy only complete original frames; a decoder checks the retained PCM.
import {spawn} from 'node:child_process';
import {createHash} from 'node:crypto';
import {availableParallelism} from 'node:os';
import {createInterface} from 'node:readline';
import {fileURLToPath} from 'node:url';

export const tailGuardSamples=5760; // 240 ms at the source's 24 kHz
const quietPeak=18,quietRMS=3; // <= -65 dBFS peak and -80.8 dBFS RMS
const probeSamples=240; // 10 milliseconds
function quietWindow(pcm,lo,hi){
 let energy=0;
 for(let i=lo;i<hi;i++){
  const x=pcm.readInt16LE(i*2);
  if(Math.abs(x)>quietPeak)return false;
  energy+=x*x;
 }
 return energy<=(hi-lo)*quietRMS**2;
}
const samplesPerFrame=576, frameBytes=144;
const sha=data=>createHash('sha256').update(data).digest('hex');
export async function ffmpegPCM(bytes){
 return new Promise((resolve,reject)=>{
  const p=spawn(process.env.FFMPEG||'ffmpeg',['-hide_banner','-loglevel','error','-f','mp3','-i','pipe:0',
   '-map','0:a:0','-ar','24000','-ac','1','-f','s16le','pipe:1'],{windowsHide:true});
  const data=[],errors=[];let size=0;
  const timer=setTimeout(()=>{p.kill();reject(Error('CET FFmpeg audio verification timed out'))},8000);
  p.stdout.on('data',chunk=>{size+=chunk.length;if(size>512*1024){p.kill();reject(Error('CET PCM is too long'));return}data.push(chunk)});
  p.stderr.on('data',chunk=>errors.push(chunk));
  p.stdin.on('error',()=>{}); // child exit is reported separately
  p.on('error',e=>{clearTimeout(timer);reject(e)});
  p.on('close',code=>{
   clearTimeout(timer);
   if(code!==0)reject(Error('CET FFmpeg decoder failed: '+Buffer.concat(errors).toString().slice(0,300)));
   else resolve(Buffer.concat(data));
  });
  p.stdin.end(bytes);
 });
}
export function rawFixedFrames(bytes) {
 if(bytes.length<frameBytes*4||bytes.length%frameBytes)return false;
 if(Buffer.from(bytes.subarray(0,frameBytes)).includes(Buffer.from('Xing'))||
    Buffer.from(bytes.subarray(0,frameBytes)).includes(Buffer.from('Info')))return false;
 for(let at=0;at<bytes.length;at+=frameBytes){
  // MPEG-2 Layer III, 48 kbps, 24 kHz, no padding, mono.
  if(bytes[at]!==0xff||(bytes[at+1]&0xfe)!==0xf2||(bytes[at+2]&0xfe)!==0x64||(bytes[at+3]&0xc0)!==0xc0)return false;
 }
 return true;
}
export async function verifiedTrim(bytes,decode=ffmpegPCM) {
 const original=Buffer.from(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 if(!rawFixedFrames(original))return {bytes:original,pcm:undefined,cut:false};
 const pcm=await decode(original);
 const frames=original.length/frameBytes;
 if(pcm.length!==frames*samplesPerFrame*2)return {bytes:original,pcm:undefined,cut:false};
 let end=pcm.length/2;
 while(end>0&&quietWindow(pcm,Math.max(0,end-probeSamples),end))end=Math.max(0,end-probeSamples);
 const keep=Math.min(frames,Math.ceil((end+tailGuardSamples)/samplesPerFrame));
 if(!end||frames-keep<4)return {bytes:original,pcm:sha(pcm),cut:false};
 const candidate=original.subarray(0,keep*frameBytes), decoded=await decode(candidate);
 // The candidate has to decode to a bit-identical prefix, keep the guard,
 // and omit only the conservatively verified near-silent tail. Otherwise keep the original.
 if(decoded.length!==keep*samplesPerFrame*2||!decoded.equals(pcm.subarray(0,decoded.length))||
    decoded.length/2-end<tailGuardSamples)return {bytes:original,pcm:sha(pcm),cut:false};
 return {bytes:candidate,pcm:sha(decoded),cut:true};
}
// One decoder process avoids launching ~17,000 FFmpeg processes on CI.
// If the platform lacks libmpg123, the FFmpeg path remains equivalent and safe.
export async function openPCMDecoder(){
 const p=spawn(process.env.PYTHON||'python3',['-u',fileURLToPath(new URL('./cet-pcm-decoder.py',import.meta.url))],
  {stdio:['pipe','pipe','ignore'],windowsHide:true});
 const lines=createInterface({input:p.stdout});
 let alive=false,counter=0;
 const waiting=new Map();
 p.stdin.on('error',()=>{});
 const ready=await new Promise(resolve=>{
  const timer=setTimeout(()=>{p.kill();resolve(false)},2000);
  const finish=yes=>{clearTimeout(timer);resolve(yes)};
  lines.once('line',line=>finish(line==='ready'));
  p.once('error',()=>finish(false));p.once('exit',()=>finish(false));
 });
 if(!ready){p.kill();return {decode:ffmpegPCM,close(){}}}
 alive=true;
 lines.on('line',line=>{
  const i=line.indexOf(' '), id=line.slice(0,i), result=line.slice(i+1), cb=waiting.get(id);
  if(!cb)return;
  waiting.delete(id);
  if(result==='-')cb.reject(Error('libmpg123 could not decode this clip'));
  else cb.resolve(Buffer.from(result,'base64'));
 });
 p.on('close',()=>{
  alive=false;
  for(const cb of waiting.values())cb.reject(Error('CET decoder stopped'));
  waiting.clear();
 });
 return {
  async decode(bytes){
   if(!alive)return ffmpegPCM(bytes);
   try{
    return await new Promise((resolve,reject)=>{
     const id=String(++counter);
     waiting.set(id,{resolve,reject});p.stdin.write(id+' '+Buffer.from(bytes).toString('base64')+'\n');
    });
   }catch{return ffmpegPCM(bytes)}
  },
  close(){p.stdin.end()},
 };
}

export async function optimizeCetAudio(clips,decode=ffmpegPCM) {
 const input=[...clips], out=new Map();let cursor=0,trimmed=0,shared=[];
 const n=Math.max(1,Math.min(10,availableParallelism()));
 await Promise.all(Array.from({length:n},async()=>{
  while(cursor<input.length){
   const [key,source]=input[cursor++];
   const result=await verifiedTrim(source,decode);
   if(result.cut)trimmed++;
   out.set(key,result);
  }
 }));
 for(const key of [...out.keys()].sort()){
  if(!key.startsWith('4/'))continue;
  const a=out.get(key), b=out.get('6/'+key.slice(2));
  if(b&&(a.bytes.equals(b.bytes)||a.pcm&&a.pcm===b.pcm)){
   // Use the same recording while retaining both vocabulary and lookup identities.
   if(a.bytes.length<b.bytes.length)out.set('6/'+key.slice(2),a);
   shared.push(key.slice(2,-4));out.delete(key);
  }
 }
 const assets=new Map([...out].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([key,a])=>[key,a.bytes]));
 return {assets,trimmed,shared,rawBytes:input.reduce((sum,[,v])=>sum+v.length,0),
  finalBytes:[...assets.values()].reduce((sum,v)=>sum+v.length,0)};
}

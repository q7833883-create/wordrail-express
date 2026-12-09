import {recordings} from './recordings';
import {SPEECH_LINES,SPEECH_SLOTS} from './speech-index';

export type VoicePurpose='auto'|'manual'|'feedback'|'listen';
type Spelling={word:string};
export type CETVoiceLevel='4'|'6';
export const cetVoiceWord=(word:string)=>word.normalize('NFKC').toLowerCase().trim().replace(/[\s_]+/g,' ');
type Asset={ipa?:string;index:number};
type Job={w:Spelling;key:string;cet?:CETVoiceLevel;purpose:VoicePurpose;scope?:number;started:boolean;resolve:(ok:boolean)=>void;cancel?:()=>void;timer?:ReturnType<typeof setTimeout>};
type BankOptions={context:()=>AudioContext|undefined;duck:(active:boolean)=>void;cetVoice?:(word:string)=>CETVoiceLevel|undefined};
let aliases:Map<string,Asset>|undefined;
function catalogue(){
 if(!aliases){
  aliases=new Map();let i=0;
  for(const line of SPEECH_LINES.split('\n')){
   const [key,ipa,legacy]=line.split('\t');
   if(key)aliases.set(key,{ipa:ipa||undefined,index:legacy?-1:i++});
  }
 }
 return aliases;
}
const VOICE_REVISION='?v=kokoro-q8';
const keyOf=(w:Spelling)=>w.word.normalize('NFC').toLowerCase();
const clipKey=(word:string,level?:CETVoiceLevel)=>level?`cet:${level}:${cetVoiceWord(word)}`:word;
export function pronunciationIPA(w:Spelling){return catalogue().get(keyOf(w))?.ipa}
const boundary=(p:Promise<unknown>,ms:number)=>{
 let timer:ReturnType<typeof setTimeout>;
 return Promise.race([p,new Promise<void>(ok=>{timer=setTimeout(ok,ms)})]).finally(()=>clearTimeout(timer));
};
/** Decode one independent clip from a bounded asset shard. */
export function extractVoiceClip(p:ArrayBuffer,slot:number):ArrayBuffer{
 if(p.byteLength<16||p.byteLength>200000)throw new Error('Invalid speech pack size');
 const d=new DataView(p), count=d.getUint32(4,true);
 if(d.getUint32(0,false)!==0x57525631||count<1||count>SPEECH_SLOTS||slot<0||slot>=count||!Number.isInteger(slot))
  throw new Error('Invalid speech pack header');
 const at=8+slot*8,offset=d.getUint32(at,true),length=d.getUint32(at+4,true);
 if(offset<8+count*8||length<128||offset+length>p.byteLength)throw new Error('Invalid speech clip bounds');
 return p.slice(offset,offset+length);
}

/** A single word channel. A new ordinary request never cuts an audible
 * word; repeat/prefetch lifetime for a listening gate is explicitly scoped. */
export class Pronouncer{
 private volume=0;private enabled=false;
 private current?:Job;private waiting:Job[]=[];
 private media?:HTMLAudioElement;private gain?:GainNode;
 private packs=new Map<number,Promise<ArrayBuffer>>();
 private decoded=new Map<string,AudioBuffer>();
 private lengths=new Map<string,number>();
 private cetInventory?:Promise<Set<string>>;
 constructor(private base:string,private out:BankOptions){}
 prepareCET(){
  if(this.cetInventory)return this.cetInventory;
  const p=Promise.resolve().then(async()=>{
   const response=await fetch(this.base+'cet-v1/inventory.json?v=trim2',{signal:AbortSignal.timeout(1500)});
   if(!response.ok)throw Error('CET inventory unavailable');
   const data=await response.json();
   if(data.format!==2||!Array.isArray(data.shared)||data.shared.length>3442)throw Error('Invalid CET inventory');
   return new Set<string>(data.shared.filter((v:unknown):v is string=>typeof v==='string'&&v.length<=64));
  }).catch(()=>{
   if(this.cetInventory===p)this.cetInventory=undefined;
   return new Set<string>();
  });
  this.cetInventory=p;return p;
 }
 has(w:Spelling){const key=keyOf(w);return !!this.out.cetVoice?.(w.word)||recordings.has(key)||catalogue().has(key)}
 set(volume:number,enabled:boolean){
  this.volume=Math.max(0,Math.min(1,volume));this.enabled=enabled&&this.volume>0;
  if(this.media)this.media.volume=this.enabled?this.volume:0;
  if(this.gain)this.gain.gain.value=this.enabled?this.volume:0;
  if(!this.enabled)this.hush();
 }
 speak(w:Spelling,purpose:Exclude<VoicePurpose,'listen'>='auto'){void this.enqueue(w,purpose)}
 listen(w:Spelling,scope=0){return this.has(w)?this.enqueue(w,'listen',scope):Promise.resolve(false)}
 canReplay(w:Spelling,seconds:number){
  const duration=this.lengths.get(clipKey(keyOf(w),this.out.cetVoice?.(w.word)));
  return duration!==undefined&&!this.current&&!this.waiting.length&&seconds>=duration+.52;
 }
 clearListening(scope?:number){
  const matches=(j:Job)=>j.purpose==='listen'&&(scope===undefined||j.scope===scope);
  this.dropWaiting(matches);
  if(this.current&&!this.current.started&&matches(this.current))this.dropCurrent();
 }
 /** Result screen may open before a slow wrong-answer word ends. */
 finishFeedback(){
  this.dropWaiting(j=>j.purpose!=='feedback');
  if(this.current&&!this.current.started&&this.current.purpose!=='feedback')this.dropCurrent();
 }
 hush(){
  this.dropWaiting(()=>true);this.dropCurrent();
 }
 private dropWaiting(fn:(j:Job)=>boolean){
  this.waiting=this.waiting.filter(j=>{if(!fn(j))return true;j.resolve(false);return false});
 }
 private dropCurrent(){
  const j=this.current;this.current=undefined;
  if(j){clearTimeout(j.timer);j.resolve(false);j.cancel?.()}
  this.out.duck(false);this.next();
 }
 private alive(j:Job){return this.enabled&&this.current===j}
 private begin(j:Job,duration?:number){
  if(!this.alive(j))return;
  clearTimeout(j.timer);
  // A sustained media stall or a system voice that never emits 'end' must
  // not block future prompts. The budget is much longer than the whole clip.
  const seconds=duration&&Number.isFinite(duration)?duration:3;
  j.timer=setTimeout(()=>{if(this.alive(j))this.dropCurrent()},(Math.max(6,seconds+4))*1000);
  if(duration&&Number.isFinite(duration)){
   if(this.lengths.size>=128)this.lengths.delete(this.lengths.keys().next().value!);
   this.lengths.set(clipKey(j.key,j.cet),duration);
  }
  this.out.duck(true);
  if(!j.started){j.started=true;j.resolve(true)}
 }
 private enqueue(w:Spelling,purpose:VoicePurpose,scope?:number):Promise<boolean>{
  if(!this.enabled)return Promise.resolve(false);
  const key=keyOf(w),cet=this.out.cetVoice?.(w.word);
  if(!key)return Promise.resolve(false);
  return new Promise(resolve=>{
   const same=(j:Job)=>j.key===key&&j.cet===cet&&j.purpose===purpose&&j.scope===scope;
   if(this.current&&same(this.current)){
    // Double taps and auto re-renders are coalesced. Gameplay repeats use
    // canReplay(), so the second deliberate listen is only after end.
    resolve(this.current.started);return;
   }
   const old=this.waiting.find(j=>same(j));
   if(old){const prev=old.resolve;old.resolve=(ok)=>{prev(ok);resolve(ok)};return}
   if(purpose==='listen'){
    this.dropWaiting(j=>j.purpose==='listen'||j.purpose==='auto');
    // Don't wait behind an old request that has not emitted sound yet.
    if(this.current&&!this.current.started&&(this.current.purpose==='listen'||this.current.purpose==='auto'))
     this.dropCurrent();
   }else if(purpose==='manual'){
    this.dropWaiting(j=>j.purpose==='manual'||j.purpose==='auto');
   }else if(purpose==='auto'){
    this.dropWaiting(j=>j.purpose==='auto');
   }else{
    this.dropWaiting(j=>j.purpose==='feedback'||j.purpose==='auto');
   }
   const job={w,key,cet,purpose,scope,started:false,resolve};
   if(purpose==='listen'||purpose==='manual')this.waiting.unshift(job);else this.waiting.push(job);
   this.next();
  });
 }
 private next(){
  if(!this.enabled||this.current||!this.waiting.length)return;
  const j=this.current=this.waiting.shift()!;
  j.timer=setTimeout(()=>{if(this.alive(j)&&!j.started)this.dropCurrent()},j.purpose==='manual'?6500:j.purpose==='listen'?3900:5000);
  void this.perform(j).catch(()=>{}).finally(()=>{
   if(this.current!==j)return;
   clearTimeout(j.timer);j.resolve(j.started);this.current=undefined;this.out.duck(false);this.next();
  });
 }
 private shard(pack:number){
  const hit=this.packs.get(pack);if(hit){this.packs.delete(pack);this.packs.set(pack,hit);return hit}
  if(this.packs.size>=8)this.packs.delete(this.packs.keys().next().value!);
  const target=`${this.base}us-v1/${String(pack).padStart(3,'0')}.bin${VOICE_REVISION}`;
  const p=fetch(target).then(async response=>{
   const n=Number(response.headers.get('content-length')??0);
   if(!response.ok||n>200000)throw new Error('Speech pack unavailable');
   return await response.arrayBuffer()
  }).catch(e=>{if(this.packs.get(pack)===p)this.packs.delete(pack);throw e});
  this.packs.set(pack,p);return p;
 }
 private async perform(j:Job){
  if(j.cet){
   const word=cetVoiceWord(j.w.word);
   const bucket=j.cet==='4'&&(await this.prepareCET()).has(word)?'6':j.cet;
   if(!this.alive(j))return;
   const url=`${this.base}cet-v1/${bucket}/${encodeURIComponent(word)}.mp3?v=20261210-trim2`;
   if(await this.html(j,url)||j.started||!this.alive(j))return;
   // Queued HTML media may be denied on mobile; reuse the unlocked audio graph.
   if(this.out.context()?.decodeAudioData){
    let b:ArrayBuffer|undefined;
    try{
     const response=await fetch(url,{signal:AbortSignal.timeout(1400)});
     if(response.ok)b=await response.arrayBuffer();
    }catch{/* try the previous bundled recording */}
    if(b&&b.byteLength<=65_536&&await this.web(j,b,clipKey(j.key,j.cet)))return;
   }
   if(j.started||!this.alive(j))return;
  }
  if(recordings.has(j.key)){
   const url=this.base+'words/'+encodeURIComponent(j.key)+'.mp3'+VOICE_REVISION;
   if(await this.html(j,url))return;
   // Android may reject queued element playback even after a gesture. The
   // unlocked game graph does not need a second click once resumed.
   if(this.alive(j)&&this.out.context()?.decodeAudioData){
    const b=await fetch(url).then(r=>{if(!r.ok)throw new Error('Pronunciation file unavailable');return r.arrayBuffer()}).catch(()=>undefined);
    if(b&&await this.web(j,b))return;
   }
  }else{
   const entry=catalogue().get(j.key);
   if(entry&&entry.index>=0){
    try{
     const pack=Math.floor(entry.index/SPEECH_SLOTS),slot=entry.index%SPEECH_SLOTS;
     const b=extractVoiceClip(await this.shard(pack),slot);
     if(this.alive(j)&&await this.web(j,b))return;
     if(this.alive(j)&&typeof URL.createObjectURL==='function'){
      const url=URL.createObjectURL(new Blob([b],{type:'audio/mpeg'}));
      // html() resolves only after end, terminal error, or intentional cancel.
      try{if(await this.html(j,url))return}finally{URL.revokeObjectURL(url)}
     }
    }catch{/* cached voice unavailable */}
   }
  }
  // Listening quizzes require the known bundled US recording. Play ordinary
  // words on a device only with an explicitly local en-US voice.
  if(this.alive(j)&&j.purpose!=='listen')await this.device(j);
 }
 private async web(j:Job,bytes:ArrayBuffer,assetKey=j.key){
  const ctx=this.out.context();if(!this.alive(j)||!ctx?.decodeAudioData)return false;
  if(ctx.state!=='running')await boundary(ctx.resume().catch(()=>{}),300);
  if(!this.alive(j)||ctx.state!=='running')return false;
  let b=this.decoded.get(assetKey);
  if(!b){
   try{b=await ctx.decodeAudioData(bytes.slice(0))}catch{return false}
   if(!this.alive(j))return false;
   if(this.decoded.size>=12)this.decoded.delete(this.decoded.keys().next().value!);
   this.decoded.set(assetKey,b);
  }
  if(!this.alive(j))return false;
  return new Promise<boolean>(ok=>{
   const source=ctx.createBufferSource(),gain=this.gain??=ctx.createGain();
   if(gain.numberOfOutputs>0){try{gain.disconnect()}catch{}gain.connect(ctx.destination)}
   gain.gain.value=this.volume;source.buffer=b!;source.connect(gain);
   let done=false;
   const end=(played:boolean)=>{
    if(done)return;done=true;
    source.onended=null;source.disconnect();
    if(j.cancel===stop)j.cancel=undefined;ok(played);
   };
   const stop=()=>{try{source.stop()}catch{/* already ended */}end(false)};
   j.cancel=stop;source.onended=()=>end(true);
   try{source.start();this.begin(j,b!.duration)}catch{end(false)}
  });
 }
 private html(j:Job,url:string):Promise<boolean>{
  if(!this.alive(j)||typeof Audio==='undefined')return Promise.resolve(false);
  return new Promise(resolve=>{
   const a=new Audio(url);a.preload='auto';a.playbackRate=1;a.volume=this.volume;this.media=a;let done=false,started=false;
   const startWatch=setTimeout(()=>{if(!started){a.pause();end(false)}},1280);
   const end=(played:boolean)=>{
    if(done)return;done=true;clearTimeout(startWatch);
    a.onended=a.onerror=null;if(this.media===a)this.media=undefined;
    if(j.cancel===stop)j.cancel=undefined;resolve(played);
   };
   const stop=()=>{a.pause();end(false)};
   j.cancel=stop;a.onerror=()=>{a.pause();end(false)};a.onended=()=>end(started);
   try{void a.play().then(()=>{
    if(done||!this.alive(j)){a.pause();return}
    started=true;clearTimeout(startWatch);this.begin(j,a.duration);
   }).catch(()=>end(false))}catch{end(false)}
  });
 }
 private device(j:Job):Promise<boolean>{
  if(!('speechSynthesis'in globalThis)||!this.alive(j))return Promise.resolve(false);
  const s=speechSynthesis,voices=s.getVoices().filter(v=>v.localService&&/^en[-_]us$/i.test(v.lang));
  const voice=voices.find(v=>v.default)??voices[0];if(!voice)return Promise.resolve(false);
  return new Promise(resolve=>{
   const u=new SpeechSynthesisUtterance(j.w.word);u.voice=voice;u.lang='en-US';u.rate=.86;u.volume=this.volume;
   let done=false;
   const end=(ok:boolean)=>{
    if(done)return;done=true;
    u.onstart=u.onend=u.onerror=null;if(j.cancel===stop)j.cancel=undefined;resolve(ok);
   };
   const stop=()=>{try{s.cancel()}catch{}end(false)};
   j.cancel=stop;
   u.onstart=()=>{if(this.alive(j))this.begin(j)};
   u.onend=()=>end(true);u.onerror=()=>end(false);
   try{s.speak(u)}catch{end(false)}
  });
 }
}

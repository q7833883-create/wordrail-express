import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import ts from 'typescript';
import {audioModule} from './audio-loader.mjs';
const typed=async f=>import('data:text/javascript;base64,'+Buffer.from(ts.transpileModule(
 readFileSync(new URL('../src/'+f+'.ts',import.meta.url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText).toString('base64'));
const {WORDS}=await typed('words'),{SPEECH_SLOTS,SPEECH_LINES}=await typed('speech-index');
const {recordings}=await typed('recordings'),{extractVoiceClip,pronunciationIPA}=await import(audioModule().voice);
const rows=SPEECH_LINES.split('\n').map(s=>s.split('\t'));
const bank=new Set(WORDS.map(w=>w.word.normalize('NFC').toLowerCase()));
assert.equal(rows.length,bank.size);
assert.deepEqual(new Set(rows.map(r=>r[0])),bank);
const packs=rows.filter(a=>a[2]!=='L'),stable=rows.filter(a=>a[2]==='L'),ipa=new Map(rows.map(([w,phonetic])=>[w,phonetic]));
assert.deepEqual(new Set(stable.map(r=>r[0])),recordings);
assert(packs.length>6900&&stable.length===359);
for(const word of ['use','lead','read','wind','bass','tear','résumé','colonel','record','graduate','content','separate','the']){
 assert(ipa.get(word),'US pronunciation label for '+word);
 assert.equal(pronunciationIPA({word}),ipa.get(word));
}
const examples={use:'juz',lead:'lid',read:'ɹid',wind:'wɪnd',bass:'beɪs',tear:'tɪɹ','résumé':'ˈɹɛzəmeɪ',colonel:'ˈkɝnəl',
 content:'ˈkɑntɛnt',graduate:'ˈɡɹædʒuət',the:'ði'};
for(const [word,label] of Object.entries(examples))assert.equal(ipa.get(word),label,word+' uses the taught American pronunciation');
const dir=new URL('../public/audio/us-v1/',import.meta.url), files=readdirSync(dir).filter(s=>s.endsWith('.bin')).sort();
assert.equal(files.length,Math.ceil(packs.length/SPEECH_SLOTS));
const selected=new Set(['laboratory','debt','b.c.','i.e.','p.m.','résumé','comfortable','air-conditioning','well-being','father-in-law','use','read','the','wind','colonel','bass','tear','graduate','content']);
let largest=0, total=0, voices=0;
for(const [pack,name] of files.entries()){
 const raw=readFileSync(new URL(name,dir)),p=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength);
 total+=raw.length;largest=Math.max(largest,raw.length);
 assert.equal(name,String(pack).padStart(3,'0')+'.bin');assert.equal(raw.toString('ascii',0,4),'WRV1');
 const n=raw.readUInt32LE(4),count=Math.min(SPEECH_SLOTS,packs.length-pack*SPEECH_SLOTS);assert.equal(n,count);
 let next=8+n*8;
 for(let j=0;j<n;j++){
  const [word]=packs[pack*SPEECH_SLOTS+j],start=raw.readUInt32LE(8+j*8),len=raw.readUInt32LE(12+j*8);
  assert.equal(start,next,word+' has contiguous shard bounds');next=start+len;
  const clip=Buffer.from(extractVoiceClip(p,j));
  assert.equal(clip.length,len);assert.equal(clip[0],0xff);assert.equal(clip[1]&0xe0,0xe0);
  if(process.env.WORDRAIL_VERIFY_PCM==='1'&&selected.has(word)){
   const v=spawnSync(process.env.FFMPEG??'ffmpeg',['-nostdin','-hide_banner','-v','error','-i','pipe:0','-ar','16000','-ac','1','-f','s16le','pipe:1'],{input:clip});
   assert.equal(v.status,0,String(v.stderr));assert(v.stdout.length>8000&&v.stdout.length<160000);
   const s=v.stdout, samples=s.length/2;
   let first=-1,last=-1,peak=0;
   for(let k=0;k<samples;k++){const x=Math.abs(s.readInt16LE(k*2));if(x>570){if(first<0)first=k;last=k}peak=Math.max(peak,x)}
   assert(first>0&&last-first>=1440&&samples-last>=1050&&peak<32000,word+' has audible content plus a quiet release margin');
   voices++;
  }
 }
 assert.equal(next,raw.length);
}
assert(largest<110000,'small first-party cold download');assert(total<27*1024*1024);
assert.throws(()=>extractVoiceClip(new ArrayBuffer(16),0),/header/);
if(process.env.WORDRAIL_VERIFY_PCM==='1')assert.equal(voices,selected.size);
console.log(`PASS: ${bank.size} unique spellings, ${files.length} shards, ${largest} B largest, ${total} B total; ${voices} selected MPEG decodes`);

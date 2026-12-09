import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {zipSync} from 'fflate';
import {readCetVoices,sourceSHA,voiceWord} from '../tools/cet-audio-assets.mjs';
import {audioModule} from './audio-loader.mjs';
import {cetVoiceFileWord} from '../src/cet-voice-key.ts';
import {verifiedTrim,optimizeCetAudio} from '../tools/cet-audio-trim.mjs';

const clip=(payload=0)=>Uint8Array.from([0xff,0xfb,...new Array(150).fill(payload)]);
const expected=new Set(['4/up to date.mp3','6/up to date.mp3']);
const good=zipSync({'CET-4/up_to_date.mp3':clip(1),'CET-6/up_to_date.mp3':clip(2)});
const assets=readCetVoices(good,expected);
assert.equal(voiceWord(' WELL_KNOWN '),'well known');
assert.equal(cetVoiceFileWord('cliche\u0301'),'clich_e9_');
assert.deepEqual([...assets.keys()],[...expected]);
assert.notDeepEqual(assets.get('4/up to date.mp3'),assets.get('6/up to date.mp3'));
assert.throws(()=>readCetVoices(zipSync({'CET-4/../../no.mp3':clip()}),expected),/Unexpected CET archive/);
assert.throws(()=>readCetVoices(zipSync({'CET-4/up_to_date.mp3':clip()}),expected),/does not cover/);
assert.throws(()=>readCetVoices(zipSync({'CET-4/up_to_date.mp3':clip(),'CET-4/UP TO DATE.mp3':clip()}),expected),/duplicate/);
assert.throws(()=>readCetVoices(zipSync({'CET-4/up_to_date.mp3':new Uint8Array(150),'CET-6/up_to_date.mp3':clip()}),expected),/Invalid MP3/);

const media=[];
globalThis.Audio=class {
 constructor(src){this.src=src;this.duration=1.872;media.push(this)}
 play(){return Promise.resolve()}
 pause(){}
 finish(){this.onended?.()}
};
const {Pronouncer}=await import(audioModule({mock:true}).voice);
const realFetch=globalThis.fetch;
globalThis.fetch=async url=>{
 assert.equal(url,'/audio/cet-v1/inventory.json?v=trim4');
 return {ok:true,json:async()=>({format:2,shared:['well known']})};
};
let level='4';
const voice=new Pronouncer('/audio/',{context:()=>undefined,duck:()=>{},cetVoice:word=>word==='up to date'||word==='maintain'||word==='well known'?level:undefined});
voice.set(.8,true);
assert(voice.has({word:'up to date'}),'a new CET word can join listening mode');
assert.equal(await voice.listen({word:'up to date'},9),true);
assert.equal(media.at(-1).src,'/audio/cet-v1/4/up_20_to_20_date.mp3?v=20261210-trim4');
media.at(-1).finish();await new Promise(resolve=>setImmediate(resolve));
assert(voice.canReplay({word:'up to date'},3));
level='6';
assert(!voice.canReplay({word:'up to date'},3),'length cache separates the two recordings');
assert.equal(await voice.listen({word:'up to date'},10),true);
assert.equal(media.at(-1).src,'/audio/cet-v1/6/up_20_to_20_date.mp3?v=20261210-trim4');
media.at(-1).finish();await new Promise(resolve=>setImmediate(resolve));
level='4';
assert.equal(await voice.listen({word:'well known'},22),true);
assert.equal(media.at(-1).src,'/audio/cet-v1/6/well_20_known.mp3?v=20261210-trim4','only inventory-marked words reuse the CET-6 URL');
media.at(-1).finish();await new Promise(resolve=>setImmediate(resolve));
globalThis.Audio.prototype.play=function(){return this.src.includes('/cet-v1/')?Promise.reject(Error('blocked')):Promise.resolve()};
assert.equal(await voice.listen({word:'maintain'},11),true);
assert.equal(media.at(-1).src,'/audio/words/maintain.mp3?v=kokoro-q8');
voice.hush();
globalThis.fetch=realFetch;

const frame=Buffer.alloc(144);frame.set([0xff,0xf3,0x64,0xc4]);
const raw=Buffer.concat(new Array(72).fill(frame));
const audio=async input=>{
 const b=Buffer.alloc(input.length/144*576*2);
 for(let i=300;i<12800;i++)b.writeInt16LE(i%2===0?2000:-2000,i*2);
 return b;
};
const cut=await verifiedTrim(raw,audio);
assert(cut.cut&&cut.bytes.length<raw.length);
assert.deepEqual(cut.bytes,raw.subarray(0,cut.bytes.length),'kept MPEG frames are the exact source bytes');
const rejected=await verifiedTrim(raw,async input=>{const b=await audio(input);if(input.length<raw.length)b[128]=2;return b});
assert(!rejected.cut&&rejected.bytes.length===raw.length,'any PCM difference retains the original');
const activeTail=await verifiedTrim(raw,async input=>{const b=await audio(input);b.writeInt16LE(20,b.length-2);return b});
assert(!activeTail.cut,'even very quiet non-silent tail remains');
const shared=await optimizeCetAudio(new Map([['4/same.mp3',raw],['6/same.mp3',Buffer.from(raw)]]),audio);
assert.deepEqual(shared.shared,['same']);assert(!shared.assets.has('4/same.mp3'));
const d1=Buffer.from(raw),d2=Buffer.from(raw);
d1[41]=1;d2[41]=2;
const distinct=await optimizeCetAudio(new Map([['4/distinct.mp3',d1],['6/distinct.mp3',d2]]),async input=>{
 const b=await audio(input);b[900]=input[41];return b;
});
assert.equal(distinct.shared.length,0,'different decoded words may not share');

try{
 const at=new URL('../public/audio/cet-v1/',import.meta.url);
 const inventory=JSON.parse(await readFile(new URL('inventory.json',at),'utf8'));
 assert.equal(inventory.source,sourceSHA);assert.equal(inventory.format,2);
 const four=await readdir(new URL('4/',at)),six=await readdir(new URL('6/',at));
 assert.equal(four.length+inventory.shared.length,3442);assert.equal(six.length,5117);
 for(const file of [...four,...six])assert.match(file,/^[a-z0-9_-]+\.mp3$/,'filename must pass the Android WebView allowlist');
 for(const [w,slug] of [["up to date","up_20_to_20_date"],["it's","it_27_s"],["cliché","clich_e9_"]])assert.equal(cetVoiceFileWord(w),slug);
 for(const [l,w] of [['4','federal'],['6','federal'],['6','alleviate'],['6','well known'],['6','cliché']]){
  const bucket=l==='4'&&inventory.shared.includes(w)?'6':l;
  const b=await readFile(new URL(bucket+'/'+encodeURIComponent(cetVoiceFileWord(w))+'.mp3',at));assert(b.length>128);
 }
 if(process.env.CET_AUDIO_TRIM==='1'){
  assert(inventory.optimized&&inventory.trimmed>0&&inventory.finalBytes<inventory.rawBytes);
 }
 console.log('PASS: exact 3,442 / 5,117 clip coverage, frame-only PCM validation and exact sharing');
}catch(e){
 if(e.code!=='ENOENT'||process.env.CET_AUDIO_VERIFY==='1')throw e;
}
console.log('PASS: safe ZIP path/coverage checks, filename normalization, level-specific playback and fallback to the previous clip');

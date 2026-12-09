import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {zipSync} from 'fflate';
import {readCetVoices,sourceSHA,voiceWord} from '../tools/cet-audio-assets.mjs';
import {audioModule} from './audio-loader.mjs';

const clip=(payload=0)=>Uint8Array.from([0xff,0xfb,...new Array(150).fill(payload)]);
const expected=new Set(['4/up to date.mp3','6/up to date.mp3']);
const good=zipSync({'CET-4/up_to_date.mp3':clip(1),'CET-6/up_to_date.mp3':clip(2)});
const assets=readCetVoices(good,expected);
assert.equal(voiceWord(' WELL_KNOWN '),'well known');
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
let level='4';
const voice=new Pronouncer('/audio/',{context:()=>undefined,duck:()=>{},cetVoice:word=>word==='up to date'||word==='maintain'?level:undefined});
voice.set(.8,true);
assert(voice.has({word:'up to date'}),'a new CET word can join listening mode');
assert.equal(await voice.listen({word:'up to date'},9),true);
assert.equal(media.at(-1).src,'/audio/cet-v1/4/up%20to%20date.mp3?v=20261210');
media.at(-1).finish();await new Promise(resolve=>setImmediate(resolve));
assert(voice.canReplay({word:'up to date'},3));
level='6';
assert(!voice.canReplay({word:'up to date'},3),'length cache separates the two recordings');
assert.equal(await voice.listen({word:'up to date'},10),true);
assert.equal(media.at(-1).src,'/audio/cet-v1/6/up%20to%20date.mp3?v=20261210');
media.at(-1).finish();await new Promise(resolve=>setImmediate(resolve));
globalThis.Audio.prototype.play=function(){return this.src.includes('/cet-v1/')?Promise.reject(Error('blocked')):Promise.resolve()};
assert.equal(await voice.listen({word:'maintain'},11),true);
assert.equal(media.at(-1).src,'/audio/words/maintain.mp3?v=kokoro-q8');
voice.hush();

try{
 const at=new URL('../public/audio/cet-v1/',import.meta.url);
 assert.equal((await readFile(new URL('.archive.sha256',at),'utf8')).trim(),sourceSHA);
 assert.equal((await readdir(new URL('4/',at))).length,3442);
 assert.equal((await readdir(new URL('6/',at))).length,5117);
 for(const path of ['4/federal.mp3','6/federal.mp3','6/alleviate.mp3','6/well%20known.mp3']){
  const b=await readFile(new URL(path,at));assert(b.length>128);
 }
 const hash=async file=>createHash('sha256').update(await readFile(new URL(file,at))).digest('hex');
 assert.notEqual(await hash('4/federal.mp3'),await hash('6/federal.mp3'));
 console.log('PASS: restored exact 3,442 / 5,117 clip inventory and different recordings for shared spellings');
}catch(e){
 if(e.code!=='ENOENT'||process.env.CET_AUDIO_VERIFY==='1')throw e;
}
console.log('PASS: safe ZIP path/coverage checks, filename normalization, level-specific playback and fallback to the previous clip');

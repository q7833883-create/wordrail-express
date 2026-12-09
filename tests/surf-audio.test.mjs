import assert from 'node:assert/strict';
import {audioModule} from './audio-loader.mjs';

const {AudioDeck,renderSfx}=await import(audioModule({mock:true}).audio);
const clicks=['surf-clack','surf-land'].map(cue=>{
 const pcm=renderSfx(cue),{left,right,rate}=pcm;
 assert.equal(rate,24000);assert.equal(left.length,right.length);
 assert(left.every(Number.isFinite)&&right.every(Number.isFinite));
 assert(left.at(-1)===0&&right.at(-1)===0);
 assert(left.some((x,i)=>Math.abs(x-right[i])>.012),'mechanical layers have position but remain mono-compatible');
 assert.deepEqual(pcm,renderSfx(cue),'the generated patch is reproducible');
 return pcm;
});
const [clack,landing]=clicks;
function rms({left,right,rate},t1,t2){
 let ss=0;const a=Math.round(t1*rate),b=Math.round(t2*rate);
 for(let i=a;i<b;i++)ss+=(left[i]*left[i]+right[i]*right[i])*.5;
 return Math.sqrt(ss/(b-a));
}
assert.equal(clack.left.length/clack.rate,.078);
assert(rms(clack,0,.011)>.065,'joint attack starts promptly');
assert(rms(clack,.021,.031)>.037,'the second wheel truck is audible');
assert(rms(clack,.055,.075)<.009,'no ongoing metallic ringing over fast successive joints');
assert(rms(landing,.008,.030)>rms(clack,0,.022)*2,'landing has a body clearly distinct from the joint clicks');
assert(rms(landing,.058,.079)>.038&&rms(landing,.18,.22)<.003,'short suspension rebound then quiet');
assert(Math.max(...landing.left.map(Math.abs))<.45,'landing keeps headroom before its mixer gain');

class Node {
 connections=[];connect(target){this.connections.push(target)}disconnect(){}
}
const param=()=>({value:1, setTargetAtTime(x){this.value=x},cancelScheduledValues(){}});
class Context {
 static current;
 currentTime=0; state='running';destination=new Node();sources=[];gains=[];buffers=[];
 constructor(){Context.current=this}
 createGain(){const n=Object.assign(new Node(),{gain:param()});this.gains.push(n);return n}
 createDynamicsCompressor(){return Object.assign(new Node(),Object.fromEntries(['threshold','knee','ratio','attack','release'].map(k=>[k,param()])))}
 createBuffer(ch,n,rate){const pcm=Array.from({length:ch},()=>new Float32Array(n));const b={duration:n/rate,getChannelData:i=>pcm[i]};this.buffers.push(b);return b}
 createBufferSource(){const s=Object.assign(new Node(),{playbackRate:param(),start(t){this.at=t},stop(t){this.off=t}});this.sources.push(s);return s}
}
globalThis.AudioContext=Context;
const deck=new AudioDeck();deck.setMix(deck.mix,true);deck.unlock();
const c=Context.current;
deck.surfClack(NaN);deck.surfClack(.22);deck.surfClack(.22);
assert.equal(c.sources.length,1,'only one joint hit in one tick');
c.currentTime=.045;deck.surfClack(.98);
assert.equal(c.sources.length,1,'a large catch-up tick cannot emit a flurry');
c.currentTime=.175;deck.surfClack(1);
assert.equal(c.sources.length,2);
const [low,fast]=c.sources;
assert(fast.playbackRate.value>low.playbackRate.value);
assert(fast.connections[0].gain.value>low.connections[0].gain.value);
assert.equal(low.buffer,fast.buffer,'all pulse speeds reuse one PCM buffer');
assert.equal(low.connections[0].connections[0],c.gains[2],'joint clicks duck along with coins and warning accents');
c.currentTime=.183;deck.surfLanding();deck.surfLanding();deck.surfClack(1);
assert.equal(c.sources.length,3,'one suspension sound suppresses redundant clicks right at contact');
assert(fast.off>.183,'contact fades any click already in flight');
assert.equal(c.sources[2].connections[0].connections[0],c.gains[2],'landing also yields to narration');
c.currentTime=.282;deck.surfClack(.8);
assert.equal(c.sources.length,4,'the distance-driven clicks can resume shortly after contact');
c.currentTime=.444;deck.setMix({...deck.mix,sfx:0},true);deck.surfLanding();deck.surfClack(.9);
assert.equal(c.sources.length,4,'SFX mute independently suppresses both surf cues');
assert.equal(c.buffers.length,2);
console.log('PASS: crisp two-wheel clack, low suspension landing, shared speech-priority bus, speed variation, mute and duplicate protection');

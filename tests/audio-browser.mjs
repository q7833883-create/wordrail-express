/** Browser regression without any app/server/network or physical audio device:
 * render the AudioDeck graph through Chromium's native OfflineAudioContext. */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright-core';
import ts from 'typescript';

const source=readFileSync(new URL('../src/audio.ts',import.meta.url),'utf8')
 .replace("import {recordings} from './recordings';","const recordings=new Set();")
 .replace('import.meta.env.BASE_URL',"'/'");
const module='data:text/javascript;base64,'+Buffer.from(ts.transpileModule(source,{compilerOptions:{
 target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022
}}).outputText).toString('base64');
const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
try {
 const page=await b.newPage();
 const report=await page.evaluate(async url=>{
  let time=0;const rate=48000, ctx=new OfflineAudioContext(2,rate*6,rate);
  // The test advances scheduling time, but all nodes/envelopes and sample
  // playback execute on Chromium's unmocked audio graph.
  globalThis.AudioContext=class {
   get state(){return 'running'}get currentTime(){return time} get destination(){return ctx.destination}
   createGain(){return ctx.createGain()} createDynamicsCompressor(){return ctx.createDynamicsCompressor()}
   createBuffer(...a){return ctx.createBuffer(...a)}createBufferSource(){return ctx.createBufferSource()}
  };
  const {AudioDeck}=await import(url), deck=new AudioDeck();deck.unlock();
  time=.10;deck.coin(.10,7);
  time=.31;deck.letter(0);deck.letter(1);
  time=.63;deck.wordComplete();
  time=2.32;deck.no();
  time=2.81;deck.trainWarning();
  time=3.41;deck.crash();
  time=4.34;deck.yes(6);
  time=5.20;deck.setMix(deck.mix,false);deck.wordComplete();
  const signal=await ctx.startRendering(), L=signal.getChannelData(0), R=signal.getChannelData(1);
  const rms=(a,b)=>{let s=0,i=Math.round(rate*a),end=Math.round(rate*b);const len=end-i;
   for(;i<end;i++)s+=(L[i]**2+R[i]**2)*.5;return Math.sqrt(s/len)};
  return [
   rms(0,.09),rms(.10,.145),rms(.31,.367),rms(.68,.86),rms(1.38,1.51),rms(1.88,2.00),rms(2.06,2.26),
   rms(2.32,2.56),rms(2.83,3.07),rms(3.41,3.46),rms(3.64,3.84),
   rms(4.36,4.56),rms(5.3,5.8),L.reduce((m,x,i)=>Math.max(m,Math.abs(x),Math.abs(R[i])),0)
  ];
 },module);
 const [quiet, coin, letter, intro, chord, tail, voiceBed, wrong, horn, impact, flight, right, muted, peak]=report;
 assert(quiet<.001&&muted<.001,'silence outside cue scheduling');
 assert(coin>.029&&letter>.050&&intro>.045&&chord>intro*1.20&&tail>.004&&voiceBed<chord*.08,'clearly audible pickups, orchestral arrival and clear narration bed');
 assert(wrong>.021&&horn>.036&&impact>.075&&flight>.035&&right>.039,'clear quiz, warning, collision, and flight');
 assert(peak<.99,'headroom in native Chromium audio graph');
 console.log('PASS: Chromium native stereo graph, cue attacks and tails, horn, bounce/flight, mute and headroom');
 console.log(JSON.stringify({coin,letter,intro,chord,tail,voiceBed,wrong,horn,impact,flight,right,peak}));
} finally {await b.close()}

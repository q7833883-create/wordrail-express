/** Browser regression without any app/server/network or physical audio device:
 * render the AudioDeck graph through Chromium's native OfflineAudioContext. */
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {audioModule} from './audio-loader.mjs';

const module=audioModule({mock:true}).audio;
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
 const speechFocus=await page.evaluate(async url=>{
  const rate=48000,{AudioDeck}=await import(url);
  const run=async withReading=>{
   let time=0,reading;const ctx=new OfflineAudioContext(2,rate*2.6,rate);
   globalThis.AudioContext=class {
    get state(){return 'running'}get currentTime(){return time} get destination(){return ctx.destination}
    createGain(){return ctx.createGain()}createDynamicsCompressor(){return ctx.createDynamicsCompressor()}
    createBuffer(...a){return ctx.createBuffer(...a)}createBufferSource(){return ctx.createBufferSource()}
   };
   globalThis.Audio=class {
    duration=.7;play(){reading=this;return Promise.resolve()}pause(){}
   };
   const deck=new AudioDeck();deck.setMix(deck.mix,true);deck.unlock();
   const cues=(a,b)=>{time=a;deck.coin(a);time=b;deck.pursuitWarning()};
   cues(.05,.22);
   time=.60;
   if(withReading&&!await deck.listen({word:'maintain'}))throw new Error('Test speech did not start');
   cues(.79,.96);
   time=1.16;
   if(withReading){reading.onended();await new Promise(ok=>setTimeout(ok,0))}
   cues(1.83,2);
   const pcm=await ctx.startRendering(), ch=pcm.getChannelData(0);
   const rms=(start,secs)=>{
    const first=Math.round(start*rate), N=Math.round(secs*rate);let energy=0;
    for(let i=first;i<first+N;i++)energy+=ch[i]**2;
    return Math.sqrt(energy/N);
   };
   return [rms(.05,.035),rms(.79,.035),rms(1.83,.035),rms(.22,.073),rms(.96,.073),rms(2,.073)];
  };
  // Compare the exact same cue/timing, so Chromium compressor startup,
  // attack and release don't bias A/B by changing a note or render block.
  const plain=await run(false), focused=await run(true);
  return focused.map((v,k)=>v/plain[k]);
 },module);
 const [coinBefore,coinUnderSpeech,coinAfter,whistleBefore,whistleUnderSpeech,whistleAfter]=speechFocus;
 for(const ratio of [coinUnderSpeech,whistleUnderSpeech])
  assert(ratio>.24&&ratio<.43,`background cues yield without disappearing; native A/B ratios: ${speechFocus}`);
 for(const ratio of [coinBefore,coinAfter,whistleBefore,whistleAfter])
  assert(ratio>.93&&ratio<1.07,`normal cues keep or recover their levels once speech ends; native A/B ratios: ${speechFocus}`);
 console.log('PASS: native coin and pursuit whistle duck only under speech and then recover; gain ratios',speechFocus.map(x=>x.toFixed(3)).join(', '));
} finally {await b.close()}

import assert from 'node:assert/strict';
import {writeFileSync, mkdirSync} from 'node:fs';
import path from 'node:path';
import {audioModule} from './audio-loader.mjs';

const {AudioDeck,renderSfx}=await import(audioModule({mock:true}).audio);
const names=['coin','letter','complete','yes','no','train','chase','crash'], patches={};
const clipDir=process.env.WORDRAIL_SFX_WAVS;
if(clipDir)mkdirSync(clipDir,{recursive:true});
for(const name of names){
 const pcm=patches[name]=renderSfx(name),{left,right,rate}=pcm;
 assert.equal(left.length,right.length);
 assert.equal(rate,24000);
 assert(left.every(Number.isFinite)&&right.every(Number.isFinite),'no non-finite sample in '+name);
 const peak=left.reduce((m,x,i)=>Math.max(m,Math.abs(x),Math.abs(right[i])),0);
 assert(peak>.10 && peak<.80,'audible and with headroom: '+name);
 assert(left.at(-1)===0&&right.at(-1)===0);
 assert(left.some((x,i)=>Math.abs(x-right[i])>.007),'stereo rather than duplicated mono: '+name);
 assert.deepEqual(left,renderSfx(name).left,'deterministic render: '+name);
 if(clipDir){
  const data=Buffer.alloc(44+left.length*4);
  data.write('RIFF',0);data.writeUInt32LE(data.length-8,4);data.write('WAVEfmt ',8);
  data.writeUInt32LE(16,16);data.writeUInt16LE(1,20);data.writeUInt16LE(2,22);
  data.writeUInt32LE(rate,24);data.writeUInt32LE(rate*4,28);
  data.writeUInt16LE(4,32);data.writeUInt16LE(16,34);data.write('data',36);data.writeUInt32LE(left.length*4,40);
  for(let i=0;i<left.length;i++){data.writeInt16LE(Math.round(left[i]*32767),44+i*4);data.writeInt16LE(Math.round(right[i]*32767),46+i*4)}
  writeFileSync(path.join(clipDir,name+'.wav'),data);
 }
}
const rms=(name,start,end)=>{
 const {left,right,rate}=patches[name];
 let sum=0,i=Math.round(start*rate),stop=Math.min(left.length,Math.round(end*rate));const count=stop-i;
 for(;i<stop;i++)sum+=(left[i]**2+right[i]**2)*.5;
 return Math.sqrt(sum/count);
};
assert(rms('coin',0,.022)>.08,'coin has an immediate attack');
assert(rms('crash',0,.036)>rms('no',0,.036)*1.8,'hard crash distinct from wrong answer');
assert(rms('crash',.235,.43)>.022,'airborne bend is not just a single thud');
assert(rms('crash',.584,.65)>.012,'fly-by punctuation');
const intro=rms('complete',.08,.27), arrival=rms('complete',.72,.87);
assert(arrival>intro*1.55,'the orchestral arrival has a distinct, timed swell');
assert(rms('complete',1.24,1.35)>.003,'chapel coda remains audible');
assert(rms('complete',1.4,1.62)<arrival*.065,'the coda yields to optional narration');
assert(rms('train',.063,.225)>.065,'rail warning audible');
assert(rms('chase',.013,.06)>.045&&rms('chase',.13,.18)>.045,'both pursuit whistle pulses are audible');
assert(rms('chase',.097,.11)<rms('chase',.13,.18)*.7,'whistle is two distinct pulses');
assert(rms('no',.25,.42)<.037,'wrong cue leaves room for spoken correction');
console.log('PASS: 8 bounded, deterministic stereo cues; attack, flight, decay, tail and headroom');

class Param {
 value=1;changes=[];
 setTargetAtTime(x,t,k){this.value=x;this.changes.push(['target',x,t,k])}
 cancelScheduledValues(t){this.changes.push(['cancel',t])}
}
class Node {
 targets=[];disconnected=false;
 connect(to){this.targets.push(to)}
 disconnect(){this.disconnected=true}
}
class Source extends Node{
 playbackRate=new Param(); starts=[];stops=[];
 start(t){this.starts.push(t)}
 stop(t){this.stops.push(t)}
}
class MockContext {
 static last;
 currentTime=0;state='running';sampleRate=48000;destination=new Node();sources=[];buffers=[];gains=[];
 constructor(){MockContext.last=this}
 createDynamicsCompressor(){return Object.assign(new Node(),Object.fromEntries(['threshold','knee','ratio','attack','release'].map(k=>[k,new Param()])))}
 createGain(){const n=Object.assign(new Node(),{gain:new Param()});this.gains.push(n);return n}
 createBuffer(ch,n,rate){const data=Array.from({length:ch},()=>new Float32Array(n));const b={getChannelData:i=>data[i],duration:n/rate};this.buffers.push(b);return b}
 createBufferSource(){const n=new Source;this.sources.push(n);return n}
 async resume(){this.state='running'}
}
class MockAudio extends Node{
 static instances=[];
 volume=1;paused=true;loop=false;playbackRate=1;startCount=0;duration=1.4;
 constructor(url){super();this.src=url;MockAudio.instances.push(this)}
 async play(){this.startCount++;this.paused=false}
 pause(){this.paused=true}
 finish(){this.pause();this.onended?.()}
}
globalThis.AudioContext=MockContext;globalThis.Audio=MockAudio;
const deck=new AudioDeck(), mix={music:.72,sfx:.8,voice:.93,autoSpeak:true};
deck.setMix(mix,true);deck.unlock();const c=MockContext.last;
assert(c);assert.equal(c.gains[0].gain.value,.8);
deck.coin(2.1,1000);
const first=c.sources.slice();
assert.equal(first.length,3);assert.equal(c.buffers.length,1,'coincident coins use one cached patch');
assert.deepEqual(first.map(s=>s.starts[0]),[0,.023,.046]);
assert(first.at(-1).playbackRate.value>first[0].playbackRate.value);
for(let k=0;k<100;k++)deck.coin(2.1);
assert.equal(c.sources.length,3,'simultaneous burst is bounded');
c.currentTime=.2;deck.coin(2.18);assert(c.sources.at(-1).playbackRate.value>1);
c.currentTime=.4;deck.coin(.002);assert.equal(c.sources.at(-1).playbackRate.value,1,'fresh game clock resets pitch');
c.currentTime=.5;deck.letter(0);deck.letter(1);deck.letter(2);deck.letter(3);deck.letter(4);
assert.equal(c.sources.slice(-4)[0].playbackRate.value,1);
assert(c.sources.slice(-4).every(v=>v.buffer===c.buffers[1]));
assert.deepEqual(c.sources.slice(-4).map(s=>Math.round(s.starts[0]*1000)),[500,527,554,581]);
deck.wordComplete();const completion=c.sources.at(-1);
assert(completion.buffer.duration>1.5 && completion.starts[0]>=.5);
c.currentTime=.56;deck.crash();assert(c.sources.at(-1).buffer.duration>.8);
assert(c.sources.some(s=>s.buffer===c.buffers[1]&&s.stops.length));
const count=c.sources.length;deck.crash();assert.equal(c.sources.length,count,'no crash double-trigger');
c.currentTime=1.1;deck.trainWarning();deck.trainWarning();assert.equal(c.sources.length,count+1,'one soft horn per short window');
c.currentTime=1.5;deck.pursuitWarning();deck.pursuitWarning();
assert.equal(c.sources.length,count+2,'one distinct two-tone warning at pursuit start');
assert(c.sources.at(-1).buffer.duration<.5);
c.currentTime=2;deck.yes(5);deck.no();
assert(c.sources.at(-2).playbackRate.value>1,'streak gives a small lift');
assert(c.sources.at(-1).buffer.duration<.44);
deck.playMusic(true);const music=MockAudio.instances.at(-1), vol=music.volume;
assert(music.loop&&music.startCount===1);
assert.equal(await deck.listen({word:'maintain'}),true);
const speech=MockAudio.instances.at(-1);assert(speech.src.endsWith('/maintain.mp3?v=kokoro-q8'));assert(music.volume<vol);
assert.deepEqual(c.gains[1].gain.changes.at(-1),['target',.59,2,.019]);
assert.deepEqual(c.gains[2].gain.changes.at(-1),['target',.48,2,.019]);
assert.equal(first[0].targets[0].targets[0],c.gains[2],'coin uses the dedicated brighter-effect bus');
assert.equal(completion.targets[0].targets[0],c.gains[0],'the celebration is not a near-field coin/whistle');
speech.finish();await new Promise(ok=>setTimeout(ok,0));assert.equal(music.volume,vol,'recording ducks and restores music');
assert.deepEqual(c.gains[2].gain.changes.at(-1),['target',1,2.07,.091],'duck release holds briefly before easing back');
assert.equal(await deck.listen({word:'unknown'}),false);
deck.speak({word:'maintain'});const reading=MockAudio.instances.at(-1);assert(!reading.paused);
deck.setMix({...mix,voice:.37},true);assert.equal(reading.volume,.37,'mix remains live for spoken recording');
deck.setMix(mix,false);assert(reading.paused && c.gains[0].gain.value===0 && music.volume===0);
const mutedCount=c.sources.length;deck.coin(10);deck.letter(0);deck.trainWarning();deck.pursuitWarning();deck.wordComplete();deck.no();deck.crash();
assert.equal(c.sources.length,mutedCount,'master mute does not start any new cue');
deck.setMix({...mix,sfx:0},true);deck.letter(0);assert.equal(c.sources.length,mutedCount,'SFX slider at zero mutes cues independently');
assert.equal(await deck.listen({word:'maintain'}),true,'SFX slider does not mute the vocabulary audio');
deck.hush();
for(const src of c.sources)src.onended?.();
assert(c.sources.every(s=>s.disconnected),'finished cue nodes detach');
console.log('PASS: cached picks, bounded audio burst, new-run reset, cue/mix controls, local speech and cleanup');

// Two rapid book taps must be serial and a playing 1.4 s clip cannot be preempted to repeat at 1.1 s.
const until=()=>new Promise(ok=>setTimeout(ok,0));
deck.setMix(mix,true);
const firstWord={word:'maintain'}, secondWord={word:'accelerate'};
deck.speak(firstWord,'manual');await until();
const firstReading=MockAudio.instances.at(-1);
deck.speak(secondWord,'manual');await until();
assert.equal(MockAudio.instances.at(-1),firstReading);assert.equal(firstReading.paused,false);
firstReading.finish();await until();
const secondReading=MockAudio.instances.at(-1);
assert(secondReading.src.endsWith('/accelerate.mp3?v=kokoro-q8')&&!secondReading.paused);
secondReading.finish();await until();
assert.equal(await deck.listen(firstWord,1),true);
const firstListen=MockAudio.instances.at(-1);
assert.equal(deck.canReplay(firstWord,2.9),false,'do not restart a word still speaking');
firstListen.finish();await until();
assert.equal(deck.canReplay(firstWord,1.4),false,'do not start a replay with insufficient remaining gate time');
assert.equal(deck.canReplay(firstWord,2.9),true);
assert.equal(await deck.listen(firstWord,1),true);
const replay=MockAudio.instances.at(-1);
const next=deck.listen(secondWord,1);
deck.clearListening(1);
assert.equal(await next,false,'unstarted obsolete listening jobs disappear at the gate boundary');
assert.equal(replay.paused,false,'no cut of an already audible word at an ordinary gate transition');
replay.finish();await until();
deck.speak(firstWord,'feedback');await until();
const correction=MockAudio.instances.at(-1);
deck.finishFeedback();assert.equal(correction.paused,false,'showing results does not cut a correction');
correction.finish();await until();
deck.hush();
console.log('PASS: serial taps, gate repeat only after end, no obsolete queued listening, and full result correction');

// On mobile browsers where HTML media volume can't be set, the music bus
// uses a Web Audio envelope. The same deck keeps HTML pronunciation native.
class RoutedMusicContext extends MockContext {
 mediaSources=[];
 createMediaElementSource(element){const n=Object.assign(new Node(),{element});this.mediaSources.push(n);return n}
}
globalThis.AudioContext=RoutedMusicContext;
const routed=new AudioDeck();routed.setMix(mix,true);routed.unlock();routed.playMusic(true);
const g=MockContext.last, m=MockAudio.instances.at(-1), musicBus=g.mediaSources[0].targets[0], ordinary=.9*.36*mix.music;
assert.equal(g.mediaSources[0].element,m);
assert.equal(m.volume,1,'use the graph rather than unreliable mobile element volume');
assert.equal(musicBus.gain.value,ordinary);
g.currentTime=1.25;assert.equal(await routed.listen({word:'maintain'}),true);
assert.deepEqual(musicBus.gain.changes.at(-1),['target',.245*.36*mix.music,1.25,.019]);
MockAudio.instances.at(-1).finish();await until();
assert.deepEqual(musicBus.gain.changes.at(-1),['target',ordinary,1.32,.091]);
routed.setMix(mix,false);assert.equal(musicBus.gain.value,0);
console.log('PASS: voice-priority music and effects envelopes, mobile graph and bare-media fallback');

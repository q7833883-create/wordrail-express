/** WORDRAIL audio: one Web Audio graph for synthesized SFX, plus HTMLAudio
 * for the music loop and recorded word pronunciations. Three user buses
 * (music / sfx / voice) are scaled by the master sound switch. */
import type {Word} from './words';
import type {Mix} from './study';
import {Pronouncer,pronunciationIPA,type VoicePurpose} from './pronunciation';
export type PowerSound='magnet'|'shield'|'double'|'slow'|'spring';
const base=import.meta.env.BASE_URL+'audio/';
// These are original, procedural cues. The short stereo PCM is generated
// locally the first time a cue is needed. No streamed SFX or score fragments.
const TAU=Math.PI*2, HZ=(midi:number)=>440*2**((midi-69)/12);
export type SoundCue='coin'|'letter'|'complete'|'yes'|'no'|'train'|'chase'|'crash'|'surf-clack'|'surf-land';
const SFX_TIME:Record<SoundCue,number>={coin:.145,letter:.300,complete:1.82,yes:.71,no:.435,train:.53,chase:.44,crash:.810,'surf-clack':.078,'surf-land':.244};
const COIN_STEPS=[0,2,4,7,9,12,14,16,19], LETTER_STEPS=[0,4,7,9,12,14,16,19];
const cap=(x:number,l:number,h:number)=>Math.min(h,Math.max(l,x));
const env=(t:number,attack:number,life:number,damp:number,release=.014)=>
 (1-Math.exp(-t/attack))*Math.exp(-t/damp)*Math.min(1,Math.max(0,(life-t)/release));
type Patch={rate:number;left:Float32Array;right:Float32Array};

/** Narrow, internally generated sound set; kept pure so it can also be
 * rendered and checked without a browser or user gesture. */
export function renderSfx(cue:SoundCue,rate=24000):Patch{
 const life=SFX_TIME[cue],n=Math.ceil(rate*life),left=new Float32Array(n),right=new Float32Array(n);
 let rng=((cue.length+19)*0x735eed1)|0;
 const noise=()=>{rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return ((rng>>>0)/2147483648)-1};
 function lay(at:number,dur:number,pan:number|((t:number)=>number),wave:(t:number,i:number)=>number){
  const start=Math.round(at*rate),N=Math.min(n-start,Math.ceil(dur*rate));
  const L=typeof pan==='number'?Math.sqrt(.5-pan*.5):0,R=typeof pan==='number'?Math.sqrt(.5+pan*.5):0;
  for(let i=0;i<N;i++){
   const t=i/rate,j=start+i,value=wave(t,i);
   if(typeof pan==='number'){left[j]+=value*L;right[j]+=value*R}
   else{const p=pan(t);left[j]+=value*Math.sqrt(.5-p*.5);right[j]+=value*Math.sqrt(.5+p*.5)}
  }
 }
 function bell(midi:number,at:number,a:number,dur:number,pan=0,soft=false){
  const f=HZ(midi)*TAU,atk=soft?.011:.0026;
  lay(at,dur,pan,t=>{
   const x=f*t, bed=.78*Math.sin(x)*env(t,atk,dur,dur*.36,.047);
   const tines=(.25*Math.sin(x*2.009)+.095*Math.sin(x*3.018))*env(t,.0025,dur,soft?.034:.053,.032);
   const air=(.082*Math.sin(x*4.137)+.026*Math.sin(x*5.083))*env(t,.0015,dur,.018);
   return a*(bed+tines+air);
  });
 }
 function reed(midi:number,at:number,a:number,dur:number,pan=0,atk=.022){
  const f=HZ(midi)*TAU;
  lay(at,dur,pan,t=>{const x=t*f,quiver=.27*Math.sin(t*TAU*4.7)*Math.min(1,t*4);
   return a*env(t,atk,dur,dur*.63,.19)*(.84*Math.sin(x+quiver)+.13*Math.sin(x*2+.23)+.055*Math.sin(x*3.004+quiver));});
 }
 function buzz(at:number,dur:number,a:number,from:number,to:number,damp:number,pan=0,odd=.15,atk=.004){
  const ratio=Math.log(to/from)/dur;
  lay(at,dur,pan,t=>{const p=TAU*from*(Math.expm1(ratio*t)/ratio);
   return a*env(t,atk,dur,damp,.028)*(Math.sin(p)+odd*Math.sin(p*2.018)+.087*Math.sin(p*3+.58));});
 }
 function air(at:number,dur:number,a:number,hi0:number,hi1:number,lo:number,damp:number,pan:number|((t:number)=>number),atk=.018){
  let loS=0,hiS=0;
  const lp=1-Math.exp(-TAU*lo/rate),scale=hi1/hi0-1;
  lay(at,dur,pan,t=>{const white=noise(),freq=hi0*(1+scale*t/dur);
   hiS+=(white-hiS)*(1-Math.exp(-TAU*freq/rate));loS+=(hiS-loS)*lp;
   return a*env(t,atk,dur,damp,.032)*(hiS-loS);});
 }
 function room(wet:number,taps:readonly number[]){
  // A compact tap hall (cross-fed and low-passed), not a convolution with
  // someone else's recording. The dry attack stays sample-accurate.
  const dryL=left.slice(),dryR=right.slice();
  for(let k=0;k<taps.length;k++){
   const lag=Math.round(taps[k]*rate),level=wet*Math.pow(.73,k);let l=0,r=0;
   for(let i=lag;i<n;i++){const j=i-lag;l+=(dryL[j]-l)*.27;r+=(dryR[j]-r)*.27;
    if(k%2===0){left[i]+=level*r;right[i]+=level*l*.82}
    else{left[i]+=level*l*.72;right[i]+=level*r}}
  }
 }
 // Original small orchestral section with slightly split ensemble voices.
 // Moving partials distinguish brass, bowed strings and choir.
 function orchestra(part:'brass'|'strings'|'choir',midi:number,at:number,dur:number,a:number,pan:number,art=.55){
  const w=HZ(midi)*TAU, detune=part==='strings'?1.0034:part==='choir'?1.0025:1.0010;
  const rise=part==='brass'?.023:part==='strings'?.034:.077;
  const release=part==='brass'?.092:part==='strings'?.101:.145;
  const phase0=(midi%9)*.297, breadth=part==='strings'?.38:part==='brass'?.22:.31;
  lay(at,dur,pan,t=>{
   const x=w*t, vibrato=(part==='brass'?.12:.29)*Math.sin(TAU*t*(part==='choir'?4.35:5.37)+phase0)*Math.min(1,t*7.0);
   const u=x+vibrato+phase0,v=x*detune-vibrato*.42+phase0*.56;
   const swell=Math.min(1,t/(.10+art*.11)), finish=cap((dur-t)/release,0,1);
   const body=(1-Math.exp(-t/rise))*finish*finish*(.78+.22*swell)*Math.exp(-t*(1.05-art*.41));
   let harmonics:number;
   if(part==='brass'){
    const b=.65+.29*swell;
    harmonics=.66*Math.sin(u)+(.35*Math.sin(u*2)+.20*Math.sin(u*3+.37)+.15*Math.sin(u*4+.6)+.079*Math.sin(u*5)+.044*Math.sin(u*6+.18))*b;
   }else if(part==='strings'){
    const bite=.72+.28*Math.exp(-t*4.3);
    harmonics=.55*Math.sin(u)*(.91+.09*swell)+bite*(.32*Math.sin(u*2+.4)+.26*Math.sin(u*3+.25)+.14*Math.sin(u*4+.27)+.119*Math.sin(u*5)+.088*Math.sin(u*6+.33)+.049*Math.sin(u*8+.07));
   }else{
    const vowel=.45+swell*.55;
    harmonics=.78*Math.sin(u)+.19*Math.sin(u*2+.17)+vowel*(.12*Math.sin(u*3+.24)+.076*Math.sin(u*4)+.064*Math.sin(u*5+.31));
   }
   return a*body*((1-breadth)*harmonics+breadth*(.72*Math.sin(v)+.26*Math.sin(v*2+.21)+.145*Math.sin(v*3+.24)));
  });
 }
 function timp(at:number,dur:number,a:number){
  const f=HZ(38)*TAU;
  lay(at,dur,.11,t=>{
   const x=f*(t+.0105*(1-Math.exp(-t*36)));
   const head=Math.sin(x)+.30*Math.sin(1.51*x+.39)+.22*Math.sin(2.118*x+.11);
   return a*env(t,.0039,dur,.161,.034)*head;
  });
 }
 switch(cue){
  case 'coin':
   bell(82,0,.315,.122,.04);bell(94,.012,.073,.067,-.22);
   air(0,.026,.085,5400,2900,1650,.010,0,.0014);
   room(.10,[.016,.032,.051]);
   break;
  case 'letter':
   bell(76,0,.34,.196,-.14);bell(88,.021,.074,.129,.26);
   reed(64,.018,.122,.156,.10,.022);
   air(.022,.104,.075,5200,6800,2100,.061,-.22,.009);
   room(.16,[.033,.067,.108,.159]);
   break;
  case 'complete': {
   // "Harbor Laurels": original orchestral cadence. G/D–A(sus)–Dadd9;
   // skip-step strings lead into bright trumpets and an open-fifth choir.
   // Clear tonic around .69 s, then space for narration at 1.4 s.
   orchestra('strings',50,.003,.84,.147,-.27,.84);orchestra('choir',57,.018,.96,.071,.22,.77);
   orchestra('strings',55,.030,.41,.114,.31,.83);orchestra('strings',71,.051,.498,.106,-.37,.80);
   orchestra('choir',62,.084,.465,.079,-.17,.63);
   const climb=[[69,.004,.192],[74,.128,.154],[76,.257,.187],[79,.376,.148],[81,.525,.163],[85,.612,.121]] as const;
   for(let j=0;j<climb.length;j++){
    const [m,t,d]=climb[j], sides=[-.38,.34,-.23,.36,-.34,.23];
    orchestra('strings',m,t,d,.239+j*.010,sides[j],.43);
    if(j<5)orchestra('strings',m-12,t+.006,d*.79,.118,sides[j]*-.68,.37);
    if(j===0||j===3||j===5)bell(m+12,t+.010,.070,.167,sides[j]*-.78,true);
   }
   orchestra('brass',57,.332,.377,.125,.15,.75);orchestra('brass',64,.349,.359,.132,-.17,.77);
   orchestra('strings',69,.347,.373,.097,.31,.78);orchestra('brass',73,.521,.214,.112,.23,.64);
   timp(.266,.270,.079);timp(.675,.495,.199);
   air(.333,.445,.215,6880,2870,1810,.562,t=>Math.sin(t*4.3)*.39,.135);
   air(.680,.558,.203,7200,1940,1500,.320,t=>.51*Math.cos(t*3.4),.013);
   orchestra('brass',62,.681,.524,.254,-.27,.89);orchestra('brass',66,.692,.523,.183,.29,.91);
   orchestra('brass',69,.686,.511,.193,.12,.91);orchestra('brass',74,.680,.460,.194,-.08,.81);
   orchestra('strings',74,.683,.560,.157,.44,.90);orchestra('strings',78,.678,.502,.171,-.43,.88);
   orchestra('strings',86,.687,.447,.174,.27,.85);
   orchestra('choir',50,.675,.642,.141,-.18,.90);orchestra('choir',57,.686,.638,.130,.27,.83);
   orchestra('choir',64,.692,.587,.131,-.36,.83);orchestra('choir',69,.704,.566,.101,.34,.95);
   bell(86,.696,.092,.55,-.20,true);bell(93,.707,.046,.35,.25,true);
   room(.35,[.034,.067,.102,.143,.187,.229,.273,.337,.402,.473,.528,.576,.632]);
   break;
  }
  case 'yes':
   bell(73,0,.26,.274,.20);bell(78,.047,.163,.277,-.23);
   bell(81,.111,.193,.368,.23);reed(62,.072,.095,.385,-.13,.034);
   bell(76,.172,.126,.301,-.24,true);
   room(.19,[.038,.079,.13,.182,.245,.313]);
   break;
  case 'no':
   // Soft A→F# cue, short enough to leave room for the spoken correction.
   reed(69,0,.210,.133,-.12,.009);bell(69,0,.133,.125,-.15,true);
   reed(66,.101,.187,.213,.13,.015);bell(54,.102,.056,.223,.16,true);
   room(.12,[.041,.079,.121]);
   break;
  case 'chase':
   // Two close whistle pulses, separate from the train's low horn.
   reed(79,.003,.50,.093,-.20,.005);reed(86,.012,.20,.076,-.14,.007);
   reed(82,.116,.41,.119,.18,.007);bell(82,.117,.066,.117,.15,true);
   air(.003,.100,.11,4700,2710,1620,.056,-.13,.004);
   air(.115,.125,.095,5150,2600,1550,.065,.12,.003);
   room(.09,[.038,.068,.105,.163]);
   break;
  case 'train':
   // Original low dual-register rail horn. A softer second voice arrives
   // shortly after the first; a small vibrating overtone works on phones.
   reed(52,0,.230,.333,-.064,.024);reed(64,0,.086,.307,-.052,.027);
   reed(59,.083,.162,.324,.09,.024);reed(71,.089,.050,.303,.11,.020);
   air(.008,.279,.079,2200,1070,405,.127,.10,.031);
   room(.09,[.043,.082,.151]);
   break;
  case 'surf-clack':
   // Offset hits from the two trucks: a dry, inharmonic steel tick over
   // the duller wheel body. No pitched bell or sustained grinding.
   air(0,.029,.32,3820,1940,830,.008,-.15,.0009);
   buzz(.001,.040,.235,431,292,.012,-.09,.22,.0016);
   lay(.002,.044,-.10,t=>.113*env(t,.0011,.044,.010,.013)*
    (Math.sin(TAU*1063*t)+.53*Math.sin(TAU*1719*t+.21)+.23*Math.sin(TAU*2393*t+.32)));
   air(.019,.029,.205,2940,1520,760,.010,.20,.0013);
   buzz(.020,.044,.182,365,247,.013,.16,.16,.0017);
   room(.067,[.019,.034]);
   break;
  case 'surf-land':
   // Board contacts the rail once; a soft second mechanical sound is
   // the suspension settling, not another landing cue.
   air(0,.032,.42,4100,1780,940,.010,-.08,.0011);
   buzz(.001,.122,.53,208,86,.035,-.035,.29,.0020);
   air(.006,.093,.27,2440,680,430,.029,.05,.0034);
   buzz(.050,.100,.17,285,137,.026,.12,.41,.0038);
   air(.059,.111,.15,1850,490,340,.033,.18,.008);
   room(.085,[.026,.050,.071]);
   break;
  case 'crash': {
   // Contact tick, rubber squash, released bend and a short lofting rush.
   // High and mid layers carry the impact even without a bass speaker.
   air(0,.057,.67,6300,2500,1300,.017,.05,.0009);
   air(.004,.144,.42,3050,600,315,.047,-.16,.003);
   buzz(.002,.123,.51,176,53,.043,0,.27,.0014);
   buzz(.014,.173,.19,403,105,.056,.04,.41,.002);
   air(.073,.153,.246,1820,510,365,.087,-.13,.014);
   buzz(.068,.159,.12,266,148,.076,.15,.39,.010);
   const flight=.427;
   let phase=0;
   lay(.212,flight,t=>-.27+1.12*cap(t/.48,0,.8),t=>{
    const knee=.105, f=t<knee?219+306*Math.sin((t/knee)*Math.PI/2):150+375*Math.exp(-(t-knee)*10.3);
    phase+=TAU*f/rate;
    return .288*env(t,.011,flight,.203,.069)*(.84*Math.sin(phase)+.244*Math.sin(phase*2.023)+.075*Math.sin(phase*3.067+.38));
   });
   air(.234,.493,.37,4500,970,450,.22,t=>-.04+.6*Math.sin(Math.PI*cap(t/.55,0,1)),.028);
   // The low, soft fly-by punctuation ends before the fade to the quiz; the
   // courier is still airborne, so this is cloth/rubber, not a ground landing.
   buzz(.594,.106,.121,146,55,.048,-.13,.20,.007);
   air(.600,.133,.14,2930,910,330,.041,-.16,.012);
   room(.14,[.031,.065,.109,.167,.234,.301]);
   break;
  }
 }
 // Peak is purposefully below full digital scale before compressor/bus gain.
 // Also feather the final millisecond so cancellation never adds a hard seam.
 const bound=cue==='crash'?.79:cue==='complete'?.68:.55;
 for(let i=0;i<n;i++){
  const t=i/rate;
  const voiceRoom=cue==='complete'?1-.76*cap((t-1.16)/.24,0,1):1;
  const fade=Math.min(1,(n-i-1)/(rate*(cue==='complete'?.009:.005)))*voiceRoom;
  left[i]=bound*Math.tanh(left[i]/bound)*fade;right[i]=bound*Math.tanh(right[i]/bound)*fade;
 }
 return {rate,left,right};
}
type CueHandle={kind:SoundCue;src:AudioBufferSourceNode;gain:GainNode;end:number;cancelled:boolean};

export class AudioDeck{
 private ctx?:AudioContext;private out?:GainNode;private effectsBed?:GainNode;private brightBed?:GainNode;private noise?:AudioBuffer;
 private music?:HTMLAudioElement;private musicBus?:GainNode;private musicFade?:number;private ducked=false;
 private cetVoice?:(w:string)=>'4'|'6'|undefined;
 private words=new Pronouncer(base,{context:()=>this.ctx,duck:on=>this.duck(on),cetVoice:w=>this.cetVoice?.(w)});
 useCETVoices(lookup:(w:string)=>'4'|'6'|undefined){this.cetVoice=lookup;void this.words.prepareCET()}
 usesCETVoice(w:Word){return !!this.cetVoice?.(w.word)}
 private coinChain=0;private coinAt=-1;private coinNext=0;private letterNext=0;
 private surfAlt=false;
 private clips=new Map<SoundCue,AudioBuffer>();private handles=new Set<CueHandle>();
 private cueAt:Partial<Record<SoundCue,number>>={};
 enabled=true;mix:Mix={music:.7,sfx:.8,voice:.9,autoSpeak:true};
 rate=1;
 /** Call from a user gesture. */
 unlock(){
  if(!this.enabled)return;
  try{
   if(!this.ctx){
    this.ctx=new AudioContext();
    const comp=this.ctx.createDynamicsCompressor();comp.threshold.value=-14;comp.knee.value=12;comp.ratio.value=4;comp.attack.value=.004;comp.release.value=.18;
    this.out=this.ctx.createGain();this.effectsBed=this.ctx.createGain();this.brightBed=this.ctx.createGain();
    this.effectsBed.gain.value=this.ducked?.59:1;this.brightBed.gain.value=this.ducked?.48:1;
    this.brightBed.connect(this.out);this.out.connect(comp);comp.connect(this.effectsBed);this.effectsBed.connect(this.ctx.destination);
   }
   if(this.ctx.state==='suspended')void this.ctx.resume().then(()=>this.routeMusic()).catch(()=>{});
   else this.routeMusic();
   this.applyMix();
  }catch{/* optional sound */}
 }
 setMix(m:Mix,enabled:boolean){
  this.mix=m;this.enabled=enabled;this.applyMix();
  if(!enabled||m.sfx<=0){for(const h of this.handles)this.fadeCue(h);this.coinNext=this.letterNext=0;this.cueAt={}}
  this.words.set(m.voice,enabled);
 }
 private applyMix(){
  if(this.out&&this.ctx)this.out.gain.setTargetAtTime(this.enabled?this.mix.sfx:0,this.ctx.currentTime,.02);
  this.applyMusicLevel();
 }
 private musicLevel(){return this.enabled?(this.ducked?.245:.9)*.36*this.mix.music:0}
 private soften(node:GainNode|undefined,value:number,releasing=false){
  if(!node||!this.ctx)return;
  const now=this.ctx.currentTime;
  node.gain.cancelScheduledValues(now);
  // Keep the background down across adjacent words, then return gradually.
  node.gain.setTargetAtTime(value,now+(releasing?.070:0),releasing?.091:.019);
 }
 private routeMusic(){
  const c=this.ctx,a=this.music;
  if(this.musicBus||!a||c?.state!=='running'||typeof c.createMediaElementSource!=='function')return;
  try{
   const bus=c.createGain(), source=c.createMediaElementSource(a);
   bus.gain.value=this.musicLevel();
   source.connect(bus);bus.connect(c.destination);this.musicBus=bus;
   a.volume=1;
   if(this.musicFade!==undefined&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(this.musicFade);
   this.musicFade=undefined;
  }catch{/* media-only playback remains available without a usable graph */}
 }
 private applyMusicLevel(fade=false){
  const a=this.music;if(!a)return;
  const level=this.musicLevel();
  if(this.musicBus){
   if(fade)this.soften(this.musicBus,level,!this.ducked);
   else{
    this.musicBus.gain.cancelScheduledValues(this.ctx!.currentTime);
    this.musicBus.gain.setTargetAtTime(level,this.ctx!.currentTime,.020);
   }
   return;
  }
  if(this.musicFade!==undefined&&typeof cancelAnimationFrame==='function')cancelAnimationFrame(this.musicFade);
  this.musicFade=undefined;
  // Bare media fallback: a single brief audio envelope, never a game-loop
  // animation. Repeated voice events replace the old fade rather than overlap.
  if(!fade||!this.enabled||a.paused||typeof requestAnimationFrame!=='function'){a.volume=level;return}
  const from=a.volume, start=performance.now()+(this.ducked?0:70), duration=this.ducked?62:245;
  const step=(t:number)=>{
   if(this.musicBus||this.music!==a){this.musicFade=undefined;return}
   const u=cap((t-start)/duration,0,1);
   a.volume=from+(level-from)*u*(2-u);
   this.musicFade=u<1?requestAnimationFrame(step):undefined;
  };
  this.musicFade=requestAnimationFrame(step);
 }
 private live(){return !!(this.enabled&&this.mix.sfx>0&&this.ctx&&this.out&&this.ctx.state==='running')}
 private osc(hz:number,at:number,decay:number,vol:number,wave:OscillatorType='sine',glide?:number,attack=.008){
  const c=this.ctx!,o=c.createOscillator(),g=c.createGain(),t=c.currentTime+at;
  o.type=wave;o.frequency.setValueAtTime(hz,t);if(glide)o.frequency.exponentialRampToValueAtTime(glide,t+decay);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+decay);
  o.connect(g);g.connect(this.out!);o.start(t);o.stop(t+decay+.02);
 }
 private hiss(at:number,dur:number,vol:number,f0:number,f1:number,q=.9,type:BiquadFilterType='bandpass'){
  const c=this.ctx!,t=c.currentTime+at;
  if(!this.noise){this.noise=c.createBuffer(1,Math.floor(c.sampleRate*.6),c.sampleRate);const d=this.noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.noise;f.type=type;f.Q.value=q;
  f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.03,dur*.3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f);f.connect(g);g.connect(this.out!);s.start(t);s.stop(t+dur+.02);
 }
 private bufferFor(kind:SoundCue){
  const found=this.clips.get(kind);if(found)return found;
  const pcm=renderSfx(kind),buffer=this.ctx!.createBuffer(2,pcm.left.length,pcm.rate);
  buffer.getChannelData(0).set(pcm.left);buffer.getChannelData(1).set(pcm.right);
  this.clips.set(kind,buffer);return buffer;
 }
 private fadeCue(h:CueHandle){
  if(h.cancelled||!this.ctx)return;
  h.cancelled=true;const now=this.ctx.currentTime;
  h.gain.gain.cancelScheduledValues(now);h.gain.gain.setTargetAtTime(0,now,.006);
  try{h.src.stop(now+.031)}catch{/* a stale source can already have ended */}
 }
 private cue(kind:SoundCue,at=0,level=1,pitch=1){
  const ctx=this.ctx!,now=ctx.currentTime,t=now+at;
  const voices=[...this.handles].filter(h=>!h.cancelled&&h.end>now);
  const family=voices.filter(h=>h.kind===kind),limit=kind==='coin'?5:kind==='letter'?4:kind==='yes'?2:1;
  if(family.length>=limit)this.fadeCue(family[0]);
  if(voices.length>=12)this.fadeCue(voices[0]);
  const src=ctx.createBufferSource(),gain=ctx.createGain();
  src.buffer=this.bufferFor(kind);src.playbackRate.value=pitch;gain.gain.value=level;
  src.connect(gain);gain.connect(kind==='coin'||kind==='chase'||kind==='surf-clack'||kind==='surf-land'?this.brightBed!:this.out!);
  const h:CueHandle={kind,src,gain,end:t+src.buffer.duration/pitch,cancelled:false};
  this.handles.add(h);
  src.onended=()=>{this.handles.delete(h);src.disconnect();gain.disconnect()};
  src.start(t);
 }
 private throttle(kind:SoundCue,interval:number){
  const t=this.ctx!.currentTime,last=this.cueAt[kind]??-1;
  if(t-last<interval)return false;
  this.cueAt[kind]=t;return true;
 }
 /** At most three tiny accents per collected bunch. The first fires now;
  * later accents occupy a narrow window even when the magnet pulls in bursts. */
 coin(now:number,count=1){
  if(!this.live()||!Number.isFinite(now)||!Number.isFinite(count)||count<1)return;
  if(now<this.coinAt||now-this.coinAt>.52)this.coinChain=0;
  this.coinAt=now;
  const ctxNow=this.ctx!.currentTime,n=Math.min(3,Math.floor(count));
  for(let i=0;i<n;i++){
   const at=Math.max(this.coinNext,ctxNow);if(at-ctxNow>.055)break;
   const step=COIN_STEPS[Math.min(this.coinChain++,COIN_STEPS.length-1)];
   this.cue('coin',at-ctxNow,(i===0?1:.79)*(at-ctxNow>.027?.77:1)*(1-step*.009),2**(step/12));
   this.coinNext=at+.023;
  }
  this.coinChain=Math.min(this.coinChain,COIN_STEPS.length-1);
 }
 /** Zero-based count of collected letters, not the letter's ASCII value. */
 letter(index:number){
  if(!this.live()||!Number.isFinite(index))return;
  const now=this.ctx!.currentTime,t=Math.max(now,this.letterNext);
  if(t-now>.082)return;
  const step=LETTER_STEPS[Math.min(Math.max(0,Math.floor(index)),LETTER_STEPS.length-1)];
  this.cue('letter',t-now,t-now>.027?.83:1.01,2**(step/12));this.letterNext=t+.027;
 }
 wordComplete(){
  if(!this.live()||!this.throttle('complete',.16))return;
  for(const h of this.handles)if(h.kind==='coin')this.fadeCue(h);
  this.cue('complete',.023,1.07);
 }
 pursuitWarning(){if(this.live()&&this.throttle('chase',.24))this.cue('chase',0,1.05)}
 trainWarning(){if(this.live()&&this.throttle('train',.24))this.cue('train',0,.99)}
 /** Call at a rail joint, with normalized speed/intensity. Cadence follows
  * gameplay distance; the limiter only absorbs duplicate or catch-up hits. */
 surfClack(strength:number){
  if(!this.live()||!Number.isFinite(strength))return;
  if(this.ctx!.currentTime-(this.cueAt['surf-land']??-1)<.092||!this.throttle('surf-clack',.072))return;
  const weight=cap(strength,0,1);
  this.surfAlt=!this.surfAlt;
  this.cue('surf-clack',0,.50+weight*.19,.975+weight*.085+(this.surfAlt?.018:-.018));
 }
 surfLanding(){
  if(!this.live()||!this.throttle('surf-land',.135))return;
  for(const h of this.handles)if(h.kind==='surf-clack'&&h.end>this.ctx!.currentTime)this.fadeCue(h);
  this.cue('surf-land',0,.74);
 }
 springJump(){if(!this.live())return;this.osc(207,0,.19,.056,'triangle',770);this.osc(415,.044,.19,.035,'sine',1120);this.hiss(.012,.092,.032,1300,3500,.8,'highpass')}
 jump(){if(!this.live())return;this.osc(260,0,.16,.07,'triangle',520);this.hiss(0,.12,.03,1800,4200,.6,'highpass')}
 land(hard=false){if(!this.live())return;this.osc(hard?110:140,0,.11,hard?.12:.08,'sine',55);this.hiss(0,.07,hard?.06:.035,900,300,.7)}
 swoosh(dir:number){if(!this.live())return;this.hiss(0,.14,.05,dir<0?2400:1400,dir<0?1100:3000,1.4)}
 roll(){if(!this.live())return;this.hiss(0,.26,.12,970,275,.8)}
 graze(){if(!this.live())return;this.osc(170,0,.14,.09,'triangle',80);this.hiss(0,.1,.06,2600,700,1.6)}
 crash(){
  if(!this.live()||!this.throttle('crash',.21))return;
  for(const h of this.handles)if(h.kind==='coin'||h.kind==='letter'||h.kind==='surf-clack'||h.kind==='surf-land')this.fadeCue(h);
  this.coinChain=0;this.coinNext=this.letterNext=0;this.cue('crash');
 }
 /** Higher streaks shade the crystal chord rather than produce a louder buzz. */
 yes(streak:number){
  if(!this.live()||!this.throttle('yes',.045))return;
  this.cue('yes',0,1+Math.min(7,Math.max(0,streak-1))*.019,streak>=5?1.126:streak>=3?1.059:1);
 }
 /** Brief and distinct from a collision; the word reading may follow immediately. */
 no(){if(this.live()&&this.throttle('no',.11))this.cue('no',0,.91)}
 power(kind:PowerSound){
  if(!this.live())return;
  const notes={magnet:[440,554,659,880],shield:[330,494,659,988],double:[523,659,784,1047],slow:[880,659,523,392],spring:[349,523,698,1047]}[kind];
  notes.forEach((f,i)=>this.osc(f,i*.05,.2,.06,kind==='shield'?'triangle':'sine'));
  this.hiss(0,.32,.04,kind==='slow'?4000:800,kind==='slow'?500:5000,.8);
 }
 shieldBreak(){if(!this.live())return;this.hiss(0,.4,.14,5200,900,3);[1568,1175,880].forEach((f,i)=>this.osc(f,i*.03,.25,.05,'triangle'))}
 tick(n:number){if(!this.live())return;this.osc(n>0?660:990,0,n>0?.12:.3,.08,'square');}
 click(){if(!this.live())return;this.osc(1200,0,.05,.03,'triangle',900)}
 goal(){if(!this.live())return;[523,659,784,1047,1319].forEach((f,i)=>{this.osc(f,i*.09,.35,.06,'triangle');this.osc(f*2,i*.09,.2,.015)})}
 revive(){if(!this.live())return;[392,523,659,784,1047].forEach((f,i)=>this.osc(f,i*.06,.3,.06,'sine'));this.hiss(0,.5,.05,600,6000,.7)}
 // --- music & voice -------------------------------------------------------
 playMusic(on:boolean){
  if(on&&this.enabled&&this.mix.music>0){
   this.music??=new Audio(base+'harbor-loop.mp3');this.music.loop=true;
   this.routeMusic();this.applyMusicLevel();
   if(this.music.paused)void this.music.play().catch(()=>{});
  }else{
   this.music?.pause();this.applyMusicLevel();
  }
 }
 /** Music tempo follows run speed; preservesPitch keeps the key. */
 setRate(r:number){
  if(!this.music)return;const v=Math.max(.8,Math.min(1.1,r));if(Math.abs(v-this.rate)<.01)return;this.rate=v;
  try{(this.music as HTMLAudioElement&{preservesPitch?:boolean}).preservesPitch=true;this.music.playbackRate=v}catch{/* optional */}
 }
 private duck(on:boolean){
  if(this.ducked===on)return;
  this.ducked=on;
  this.soften(this.effectsBed,on?.59:1,!on);
  this.soften(this.brightBed,on?.48:1,!on);
  this.applyMusicLevel(true);
 }
 hasRecording(w:Word){return this.words.has(w)}
 phonetic(w:Word){return pronunciationIPA(w)}
 listen(w:Word,scope=0){return this.words.listen(w,scope)}
 canReplay(w:Word,seconds:number){return this.words.canReplay(w,seconds)}
 clearListening(scope?:number){this.words.clearListening(scope)}
 speak(w:Word,purpose:Exclude<VoicePurpose,'listen'>='auto'){this.words.speak(w,purpose)}
 finishFeedback(){this.words.finishFeedback()}
 hush(){this.words.hush()}
}

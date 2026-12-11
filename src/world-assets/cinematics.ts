import {RAIL,type Runner} from '../runner.ts';
export type Reel={crash:number|null;caught?:boolean;party:number|null;letters:string;word:string;chase:boolean};
export const quietReel:Reel={crash:null,party:null,letters:'',word:'',chase:false};
const PI=Math.PI;
export const cap=(t:number)=>Math.min(1,Math.max(0,t));
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export const ease=(lo:number,hi:number,x:number)=>{const t=cap((x-lo)/(hi-lo));return t*t*(3-2*t)};
export const holdout=(lo:number,hi:number,x:number)=>1-ease(lo,hi,x);
export const spellingText=(text:string)=>text.toLowerCase().replace(/[^a-z]/g,'');
export const letterGlyph=(text:string,i:number)=>spellingText(text).charAt(i);
// UI-only reading time after the runner has already resumed. Longer words
// keep full contrast a little longer, then fade without moving the panel.
export function wordRibbonOpacity(elapsed:number,length:number){
 const long=length>=8;
 return holdout(long?.5:.28,long?1.75:1.2,elapsed);
}

export const letterSize=1.09;
export const letterHeight=(t:number,z:number)=>.085*Math.sin(t*3.8+z*.06);
export type Cinematic={kind:'crash'|'party'|'none';x:number;y:number;z:number;wide:number;high:number;deep:number;pitch:number;yaw:number;bank:number;reach:number;salute:number;smile:number};
type BodyFrame=Pick<Runner,'x'|'y'>&Partial<Pick<Runner,'z'|'entities'>>;
function noseDepth(r:BodyFrame){
 let depth=.37;
 if(r.z!==undefined&&r.entities)for(const shape of r.entities){
  if(shape.kind!=='train'||Math.abs(shape.x-r.x)>1.48)continue;
  const nose=shape.z-r.z-(shape.length??1)*.50;
  if(nose< -1.5||nose>2.1)continue;
  // The bumpers and headlamp lenses project beyond the raw collision plane.
  depth=Math.max(depth,.45-nose);
 }
 return Math.min(depth,1.14);
}
export function poseReel(r:BodyFrame,reel:Reel,reduced:boolean):Cinematic {
 const p:Cinematic={kind:'none',x:r.x,y:r.y,z:0,wide:1,high:1,deep:1,pitch:0,yaw:0,bank:0,reach:0,salute:0,smile:0};
 if(reel.crash!==null){
  if(reel.caught){
   const t=cap(reel.crash),brake=ease(.02,.72,t);
   p.kind='crash';p.pitch=.29*brake;p.y-=.11*brake;p.reach=.63*brake;
   p.yaw=-.14*brake;p.wide=1+.07*brake;p.high=1-.085*brake;
   return p;
  }
  const t=cap(reel.crash),strike=ease(.045,.22,t)*holdout(.26,.43,t);
  const throwOff=ease(.252,.94,t),up=Math.sin(PI*.77*throwOff),anchor=noseDepth(r);
  p.kind='crash';p.reach=ease(.065,.225,t)*holdout(.78,1,t);
  p.wide=1+.22*strike;p.high=1-.35*strike;p.deep=1-.81*strike;
  if(reduced){p.y+=.22*up;p.z=anchor+.18*throwOff;p.reach*=.56;return p}
  p.x=r.x*(1-.59*throwOff)+(r.x<0?1:-1)*.13*up;
  p.y+=1.98*up+1.07*throwOff;
  // z is world-space toward the chase camera (toward the viewer; not into the train).
  p.z=mix(anchor+.069*strike,3.90,throwOff);p.pitch=-.13*strike+1.13*throwOff;p.yaw=(r.x>0?-1:1)*.75*throwOff;p.bank=(r.x>0?.48:-.48)*up;
  return p;
 }
 if(reel.party!==null){
  const t=cap(reel.party), airborne=cap((t-.105)/.78), arc=Math.pow(Math.sin(airborne*PI),.82);
  const load=ease(0,.09,t)*holdout(.09,.156,t),land=ease(.86,.928,t)*holdout(.937,1,t);
  // Turn towards the camera as the feet lift, hold the smile at the apex,
  // then finish the same rotation and return to the running direction.
  const turn=ease(.16,.379,t)+ease(.653,.906,t);
  p.kind='party';p.reach=arc;
  p.salute=ease(.20,.397,t)*holdout(.646,.862,t);
  p.smile=ease(.302,.398,t)*holdout(.650,.752,t);
  p.wide=1+.12*load+.095*land;p.high=1-.19*load-.13*land;
  if(reduced){p.y+=.23*arc;p.yaw=PI*ease(.22,.385,t)*holdout(.65,.86,t);return p}
  p.x=r.x*(1-.31*arc);p.y+=1.81*arc-.09*load;p.z=.71*arc;p.pitch=-.047*p.salute;p.yaw=PI*turn;p.bank=-.069*arc;
 }
 return p;
}
type Pose=Pick<Runner,'x'|'elapsed'|'stumble'|'dead'|'surfaceY'|'teacherUntil'|'teacherVisible'|'lastHit'|'speed'>;
export function chaseTarget(r:Pose,blocked:boolean,enabled:boolean){
 if(blocked||!enabled||!r.teacherVisible)return 0;
 return .55+.45*ease(0,2.4,r.teacherUntil-r.elapsed);
}
export class TeacherTrack {
 x=0;strength=0;previous=-1;stride=0;turn=1;
 reset(){this.x=0;this.strength=0;this.previous=-1;this.stride=0;this.turn=1}
 sample(r:Pose,blocked:boolean,enabled:boolean){
  const t=r.elapsed,target=chaseTarget(r,blocked,enabled),dt=Math.max(0,Math.min(.065,t-this.previous));
  // Follow the runner's trajectory, not a neighboring lane. Only a small
  // short-lived lateral lag keeps the pursuit from looking glued on.
  const x=r.x;
  if(this.previous<0||t<this.previous){this.x=x;this.strength=target}
  else if(dt>0){this.x=mix(this.x,x,1-Math.exp(-9.1*dt));this.strength=mix(this.strength,target,1-Math.exp(-(target>this.strength?13:7)*dt))}
  const facing=x>.5?-1:1;
  if(this.previous<0||t<this.previous){this.stride=0;this.turn=facing}
  else{
   this.stride=(this.stride+dt*(10.4+r.speed*.16))%(2*PI);
   this.turn=mix(this.turn,facing,1-Math.exp(-8*dt));
  }
  this.previous=t;
  const half=RAIL.lane*.5;
  const lo=x< -half?-Infinity:x>half?half+.001:-half;
  const hi=x>half?Infinity:x< -half?-half-.001:half;
  this.x=Math.max(x-.34,lo,Math.min(x+.34,hi,this.x));
  if(blocked||!enabled)return null;
  if(r.dead&&r.lastHit==='caught')return {x:this.x,z:1.22,y:r.surfaceY,strength:1,turn:r.x>0?1:-1};
  if(!target||this.strength<.21)return null;
  return {x:this.x,z:2.57+1.24*(1-this.strength),y:.037+Math.sin(t*22)*.038,strength:this.strength,turn:this.turn};
 }
}
export function eachMissionGlyph(reel:Reel,r:Pick<Runner,'x'|'y'>,reduced:boolean,emit:(glyph:string,x:number,y:number,z:number,scale:number,alpha:number)=>void){
 if(reel.party===null)return;
 const p=cap(reel.party),alpha=ease(.04,.22,p)*holdout(.75,.99,p),word=spellingText(reel.word||reel.letters).slice(0,13);
 if(alpha<.005||!word.length)return;
 const wave=reduced?0:Math.sin(p*PI),pitch=Math.min(.65,4.70/(word.length-1||1)),spread=reduced?1:mix(.65,1.06,ease(.07,.31,p))*holdout(.90,1.045,p);
 const xCenter=r.x*(1-.48*ease(.38,2.59,Math.abs(r.x)));
 for(let i=0;i<word.length;i++){
  const d=i-(word.length-1)/2,x=xCenter+d*pitch*spread, y=r.y+2.63+wave*1.24-Math.abs(d)*.056+Math.sin(i*.73+p*PI)*wave*.125;
  emit(word[i],x,y,-1.43-(reduced?0:Math.cos(i*.93+p*PI*2)*.35),word.length>8?.59:.68,alpha);
 }
}
export function eachSceneStar(reel:Reel,r:BodyFrame,reduced:boolean,emit:(x:number,y:number,z:number,radius:number,tilt:number,hue:number)=>void){
 const crash=reel.crash,party=reel.party;
 if(crash!==null){
  if(reel.caught)return;
  const scale=ease(.08,.25,crash)*holdout(.36,.84,crash);
  if(scale<=.002)return;
  const outside=reduced?1:.48+ease(.12,.66,crash)*.95;
  for(let i=0;i<(reduced?4:10);i++){
   const a=i*PI*2/(reduced?4:10)+.16,rx=Math.cos(a),ry=Math.sin(a);
   emit(r.x+rx*outside,r.y+1.17+ry*outside*.89,noseDepth(r)+.18+ease(.19,.85,crash)*.48,.12*scale*(i%3===0?1.49:.82),a, i%3?0xffd768:0xfff4cf)
  }
 }else if(party!==null&&!reduced){
  const scale=ease(.09,.24,party)*holdout(.65,.91,party),d=.80+ease(.1,.73,party)*1.29;
  if(scale<=.002)return;
  for(let i=0;i<15;i++){
   const a=i*2.39996,p=i%4*.175,side=i%2?-1:1;
   emit(r.x+side*(.78+d*p),r.y+.62+d*.54+((i%7)/6)*1.49,-1.23+Math.sin(a)*.71,.071*scale*(i%3===0?1.62:.88),a, i%3?0xffe17d:0xa5edff)
  }
 }
}

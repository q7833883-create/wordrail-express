import {FIRST_DRIVE,firstGateLine,firstGateEnd,firstDrivePace,firstDriveEnd} from './onboarding.ts';
import {SURF,clampSurf,exitCenter,exitHeight,makeSurf,railBounce,railLength,railRear,railX,surfRailX,type SurfRoute,type SurfShape,type SurfState} from './surf.ts';
/** 词轨快线 / deterministic, DOM-free railway simulation.
 * Units: metres, seconds. +z is forwards. Feet at y. All entity positions
 * are centres in z; ramp surfaces rise along +z unless variant === 2.
 * Renderers can cache by id (never recycled); entity objects themselves are pooled.
 */
export type Action = 'left'|'right'|'jump'|'slide';
export type IncomingTrain = {speed:number;start:number;initialZ:number};
export type Entity = {id:number;kind:'train'|'ramp'|'hurdle'|'bar'|'coin'|'gate'|'sign'|'power'|'letter';x:number;z:number;y:number;length?:number;variant?:number;appearsAt?:number;incoming?:IncomingTrain;windState?:'launched'|'cleared';surf?:SurfShape;endX?:number;surfRail?:SurfRoute;cleared?:boolean;deckId?:number;rampEnd?:-1|1};
export type LetterEvent = {index:number;serial:number;at:number};
export type Zone = {id:number;kind:'teach'|'quiz';start:number;end:number;line:number;reveal?:number};
const POWER_KIND=['magnet','shield','double','rocket','spring','board'] as const;
export const BOARD_SECONDS=10;
export type PowerKind = typeof POWER_KIND[number];
export type PowerEvent = {kind:PowerKind;event:'pickup'|'used';at:number;serial:number};
export function runScore(distance:number,coins:number,correct:number,answered:number){
  return answered>0?Math.floor((Math.floor(distance)+5*coins)*correct/answered):0;
}
type ImpactPoint={x:number;y:number;z:number};
export type ProtectionBurst=ImpactPoint&{at:number;kind:'shield'|'board';obstacles:ImpactPoint[]};
export const QUIZ=Object.freeze({glance:.70,choices:2.65,feedback:1.10});
export const CHASE=Object.freeze({seconds:5,wallCooldown:.20,wallLean:1.05});
export const WIND_COIN_VARIANT=3;
export const ROCKET_COIN_VARIANT=4;
export const ROCKET=Object.freeze({seconds:4.8,height:8.4,speed:32,firstCoin:8.5,spacing:3.9});
export const WIND_PAD_OFFSET=6, WIND_PAD_HALF=2.55, WIND_PAD_HALF_WIDTH=1.03, WIND_PAD_TOP=.39;
export const WIND_RING_HEIGHT=5.0, WIND_CLEAR_BONUS=4, RAIL_CHALLENGE_BONUS=12;
export type WallContact={side:-1|1;at:number;serial:number};
export const POWER = Object.freeze({magnetSeconds:9,doubleSeconds:9,attractionDistance:8.8,wordAttractionDistance:19,slowSeconds:7,slowFactor:.74,springSeconds:8,springJumpSpeed:13.25,featherJumpSpeed:13.65,featherGlideSeconds:.82,featherGlideFall:2.85});
export const RAIL = Object.freeze({ lane:2.6, roof:2.55, roofHalfWidth:1.21, rampHalfWidth:1.21, hurdle:.85, barBottom:1.16, jumpSpeed:10.25, gravity:23.8, tick:1/120, startSpeed:13.2, maxSpeed:25 });
/** Preview only. The collection and attraction gates still use appearsAt. */
export function entityVisible(e:Entity,playerZ:number){
  return !e.cleared&&(e.appearsAt===undefined||playerZ>=e.appearsAt||
    (e.z>playerZ&&(e.kind==='coin'||e.kind==='power')));
}
type Lane = 0|1|2;
type Solid = {kind:'train'|'ramp'|'hurdle'|'bar'; lane:Lane; from:number; to:number; variant:number; toward?:number};
type Stroke = {x:number;z:number;y:number;variant:number;arcMid?:number};
type Pickup = {lane:Lane;z:number;variant:number};
export type SectionInfo = {
  id:number; name:string; start:number; end:number;
  entryMask:number; exitMask:number; entryY:[number,number,number]; exitY:[number,number,number];
  actions:Action[];
};
type Draft = {name:string;length:number; solids:Solid[]; coins:Stroke[]; pickups:Pickup[]; actions:Action[]};
type Live = Entity & {hit?:boolean;contacting?:boolean;oldZ?:number};
type LetterSlot = {z:number;y:number;lane:Lane;appearsAt?:number};
const LX=[-RAIL.lane,0,RAIL.lane];
const ROOF_LAND_GRACE=.11;
// Assisted impulses are still ballistic: no waived nose/side collision,
// snap to deck, or changed horizontal movement. The cap rules out hops
// launched nearly at the bumper.
const BOOST_BOARD=Object.freeze({minGap:3.2,maxGap:14.8,minLead:.17,clearance:.13,maxVy:22.4,maxGravity:89});
const EMPTY_HEIGHTS=():[number,number,number]=>[0,0,0];
const bound=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
const laneOf=(x:number)=>bound(Math.round(x/RAIL.lane)+1,0,2) as Lane;
const FLAT=7, TICK=RAIL.tick;
/** Broad body/foot catchment followed by three-axis time clipping. A fast
 * jump, descent or lane move can touch part-way through a physics tick. */
function sweptPickup(e:Entity,x0:number,y0:number,z0:number,x1:number,y1:number,z1:number,
  lateral:number,lead:number,tail:number,below:number,above:number){
  if(e.z>z1+lead||e.z<z0-tail)return false;
  if(e.x<Math.min(x0,x1)-lateral||e.x>Math.max(x0,x1)+lateral)return false;
  if(e.y<Math.min(y0,y1)-below||e.y>Math.max(y0,y1)+above)return false;
  let a=0,b=1;
  function clip(start:number,end:number,lo:number,hi:number){
    const d=end-start;
    if(Math.abs(d)<1e-6)return start>=lo&&start<=hi;
    const c=(lo-start)/d,f=(hi-start)/d;
    a=Math.max(a,Math.min(c,f));b=Math.min(b,Math.max(c,f));return a<=b;
  }
  return clip(z0,z1,e.z-lead,e.z+tail)&&clip(x0,x1,e.x-lateral,e.x+lateral)&&clip(y0,y1,e.y-above,e.y+below);
}
const rng32=(seed:number)=>{
  let a=seed>>>0;
  return ()=>{let t=a=(a+0x6D2B79F5)>>>0;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296;};
};
const SPEED_STAGES=[
  [144,RAIL.startSpeed],[382,14.9],[765,16.7],[1310,18.7],[2070,20.7],
  [2910,22.9],[Infinity,RAIL.maxSpeed],
] as const;
function targetSpeed(z:number){
  for(const [edge,speed] of SPEED_STAGES)if(z<edge)return speed;
  return RAIL.maxSpeed;
}
/** Earliest theoretical arrival: allow the next speed stage instantly.
 * Runtime accelerates gradually, so actual reading time can only be longer. */
function advanceAtLimit(z:number,seconds:number){
  for(const [edge,speed] of SPEED_STAGES){
    if(z>=edge)continue;
    const dt=(edge-z)/speed;
    if(seconds<=dt)return z+seconds*speed;
    z=edge;seconds-=dt;
  }
  return z;
}

function blank(name:string,length:number,actions:Action[]=[]):Draft{return {name,length,solids:[],coins:[],pickups:[],actions};}
function solid(d:Draft,kind:Solid['kind'],lane:Lane,from:number,to:number,variant=0){
  d.solids.push({kind,lane,from,to,variant}); 
}
function dot(d:Draft,x:number,z:number,y=.93,variant=0){d.coins.push({x,z,y,variant});}
function row(d:Draft,lane:Lane,from:number,to:number,spacing=3.5,y=.93,variant=0){
  for(let z=from;z<=to+.001;z+=spacing)dot(d,LX[lane],z,y,variant);
}
function diagonal(d:Draft,from:Lane,to:Lane,z0:number,z1:number,n:number){
  for(let i=0;i<n;i++){const k=n===1?0:i/(n-1);dot(d,LX[from]*(1-k)+LX[to]*k,z0+(z1-z0)*k);}
}
function jumpArc(d:Draft,lane:Lane,mid:number,span=10,base=.85,height=1.55){
  // A slightly longer arch remains intelligible at high speeds.
  for(let i=0;i<7;i++){const k=i/6;d.coins.push({x:LX[lane],z:mid+span*(k-.5),y:base+height*Math.sin(Math.PI*k),variant:1,arcMid:mid});}
}
function ringFlight(ringTime:number){
  const airTime=Math.max(.57,ringTime*1.62,ringTime+.22);
  const height=WIND_RING_HEIGHT-.8-WIND_PAD_TOP;
  return {airTime,gravity:2*height/(ringTime*(airTime-ringTime))};
}
function ringCoins(d:Draft,lane:Lane,center:number,speed:number){
  const x=LX[lane];
  // Replace the arc for this hurdle only. The neighboring roof ribbon stays.
  d.coins=d.coins.filter(c=>c.x!==x||c.arcMid===undefined||Math.abs(c.arcMid-center)>.25);
  const ringTime=WIND_PAD_OFFSET/speed;
  const {airTime,gravity}=ringFlight(ringTime);
  const landing=speed*airTime-WIND_PAD_OFFSET;
  for(const offset of [-WIND_PAD_OFFSET-1.6,-3.8,-1.9,0,landing*.45,landing*.84]){
    if(center+offset>=d.length)continue;
    const t=(WIND_PAD_OFFSET+offset)/speed;
    const y=offset===0?WIND_RING_HEIGHT:t<=0?.93:WIND_PAD_TOP+.8+.5*gravity*t*(airTime-t);
    dot(d,x,center+offset,y,WIND_COIN_VARIANT);
  }
}
function makeRoof(roofLane:Lane,leftLane:Lane,opening:boolean):Draft{
  const d=blank(opening?'启运 · 双车桥':'检修车桥',opening?98:104,['left','right','jump']);
  const third=(3-roofLane-leftLane) as Lane;
  // 11 m lead-in coins, then ramp (24→34), roof (34→55), 5 m gap,
  // second roof (60→80) and a clearly marked downhill apron (80→90).
  diagonal(d,1,roofLane,5.5,19.5,5);
  solid(d,'train',leftLane,26,44,1);
  solid(d,'hurdle',third,31,31.84);
  solid(d,'ramp',roofLane,24,34);
  solid(d,'train',roofLane,34,55,0);
  solid(d,'train',roofLane,60,80,0);
  solid(d,'ramp',roofLane,80,90,2);
  for(let z=23;z<=33;z+=2.5)dot(d,LX[roofLane],z,.9+RAIL.roof*bound((z-24)/10,0,1),1);
  row(d,roofLane,36.5,48.5,3.6,RAIL.roof+.93,1);
  jumpArc(d,roofLane,57.5,13,RAIL.roof+.93,1.25);
  row(d,roofLane,67,78,3.5,RAIL.roof+.93,1);
  for(let z=81;z<=91;z+=3)dot(d,LX[roofLane],z,.93+RAIL.roof*bound((90-z)/10,0,1),1);
  return d;
}
/** The approach to any boundary is a flat apron. Before adding each piece,
 * certify a ground route at top speed, via either safe lane changes or a
 * tested low obstacle input. The higher roof route remains optional. */
export function safeExitMask(d:{length:number;solids:Solid[]},entryMask:number):number{
  let mask=entryMask;
  // Maintain a 340ms step at the higher cap, not a frozen metre distance.
  const width=RAIL.maxSpeed*.34;
  // A ground jump/roll witness also certifies roof-choice segments: a player
  // who doesn't want the elevated coin ribbon can stay in this lane. A row of
  // a ramp, a carriage and a hurdle is thus not misclassified as a dead end.
  let witnesses=0;
  // Conservatively reserve the incoming train's entire swept lane, from its
  // closest possible nose to the farthest rear, when certifying a route.
  const near=(s:Solid)=>s.toward?1.1:s.from;
  const first=Math.min(d.length,...d.solids.map(near));
  const apronOut=d.length-Math.max(0,...d.solids.map(q=>q.to));
  for(let lane=0;lane<3;lane++){
    const obs=d.solids.filter(q=>q.lane===lane).sort((a,b)=>a.from-b.from);
    if(obs.some(q=>q.kind==='train'||q.kind==='ramp'))continue;
    let enter=false;
    for(let old=0;old<3;old++)if((entryMask&(1<<old)) && first>=RAIL.maxSpeed*(Math.abs(old-lane)*.30+.09))enter=true;
    if(!enter)continue;
    let prev=-100,ok=true;
    for(const q of obs){
      // Launch ~0.27 s before a hurdle, or start a roll ~0.18 s before
      // a beam. The following neutral interval admits recovery at top speed.
      if(q.from-prev<RAIL.maxSpeed*1.05 || q.to-q.from>(q.kind==='bar'?2.6:1.4))ok=false;
      prev=q.to;
    }
    if(ok)for(let dest=0;dest<3;dest++){
      if(dest===lane||apronOut>=RAIL.maxSpeed*(Math.abs(dest-lane)*.30+.05))witnesses|=1<<dest;
    }
  }
  for(let z=0;z<d.length-.001;z+=width){
    const end=Math.min(d.length,z+width);let open=FLAT;
    for(const s of d.solids)if(s.to+.5>z && near(s)-.5<end)open&=~(1<<s.lane);
    const same=mask&open;
    const canShift=end-z>=RAIL.maxSpeed*.315;
    mask=same | (canShift?(((same<<1)|(same>>1))&open&FLAT):0);
    if(!mask)break;
  }
  return mask|witnesses;
}
function handPiece(index:number,lanes:Lane[],tier:number):Draft{
  const [a,b,c]=lanes;
  switch(index){
    case 0:{ // One reward line over the hurdle; the low-risk bypass stays clear.
      const d=blank('潮堤矮栏',68,['jump','left','right']);
      solid(d,'hurdle',b,25,25.8);solid(d,'train',a,21,40,1);
      if(tier>0)solid(d,'bar',c,47,48.4);
      jumpArc(d,b,25.4,tier>1?13.5:10);row(d,b,36,54,4.5);
      return d;
    }
    case 1:{
      const d=blank('低梁通廊',67,['slide','right']);
      solid(d,'bar',a,24,25.45);solid(d,'train',c,21,37,1);
      if(tier>1)solid(d,'hurdle',b,47,47.9);
      row(d,a,17,33,3.25,.63,1);diagonal(d,a,b,37,43,4);
      if(tier>1)jumpArc(d,b,47.4,12);else row(d,b,48,60,4);return d;
    }
    case 2:{ // Full-size trains never span all three tracks.
      const d=blank('交错股道',84,['left','right']);
      solid(d,'train',a,16,33,1);solid(d,'train',c,48,65,0);
      if(tier>1)solid(d,'bar',b,22,23.5);
      diagonal(d,b,c,9,22,4);row(d,c,26,32,3);diagonal(d,c,a,35,48,5);
      row(d,a,53,66,3.3);return d;
    }
    case 3:{
      const d=blank('铆钉工棚',79,['jump','slide','right']);
      solid(d,'bar',c,22,23.5);solid(d,'hurdle',b,22,22.9);
      if(tier>0)solid(d,'train',a,50,63,1);
      jumpArc(d,b,22.4,10.3);diagonal(d,b,c,36,48,4);
      row(d,c,52,65,4.3);return d;
    }
    case 4:return makeRoof(a,b,false);
    case 5:{
      const d=blank('滨水货栈',86,['left','right','jump']);
      solid(d,'train',a,21,40,1);solid(d,'train',b,21,39,0);
      if(tier>0)solid(d,'hurdle',c,58,59);
      diagonal(d,b,c,8,18,4);row(d,c,24,39,4);
      if(tier>0)jumpArc(d,c,58.5,14);else diagonal(d,c,a,49,64,5);
      return d;
    }
    case 6:{
      const d=blank('伸缩门廊',94,['slide','left','jump']);
      solid(d,'train',a,19,36,1);solid(d,'bar',c,24,26);
      solid(d,'train',b,60,76,0);solid(d,'hurdle',c,65,66);
      row(d,c,17,32,3,.59,1);row(d,c,40,51,5.5);
      jumpArc(d,c,65.5,14);diagonal(d,c,a,77,88,4);return d;
    }
    default:{
      const d=blank('潮汐信号阵',99,['left','right','slide']);
      solid(d,'train',a,17,31,1);solid(d,'train',b,17,31,0);
      solid(d,'hurdle',c,47,47.8);
      solid(d,'train',c,67,81,0);solid(d,'bar',b,70,71.4);
      row(d,c,17,31,3.5);jumpArc(d,c,47.4,13);diagonal(d,c,a,51,65,5);row(d,a,69,82,4);return d;
    }
  }
}

// Quiet half-second connection after an answer. On alternate connections the
// next power type is visible as soon as the answer has been committed.
function shortLink(after:number,lane:Lane,earlySpring=false,allowBoard=false):Draft{
  const variant=allowBoard&&after%12===2?5:earlySpring&&after===3?4:after%2===1?Math.floor(after/2)%5:-1;
  const d=blank(variant<0?'海风短桥':'补给踏板',10.5,['left','right']);
  if(variant>=0)d.pickups.push({lane,variant,z:7.7});
  else if(after%4===2)row(d,lane,3.2,7,3.8); // Other connector stays genuinely quiet.
  return d;
}

// Alternating neutral links and short move/jump/roll patterns. Leave a flat
// apron at each end so recognition never shares space with a collision.
function swiftPiece(index:number,lanes:Lane[],slot:number):Draft{
  const [a,b,c]=lanes;
  switch(index){
    case 0:{
      const d=blank('潮堤短跃',24,['jump','left','right']);
      solid(d,'train',a,7.5,16.5,1);solid(d,'hurdle',b,11,11.85);
      jumpArc(d,b,11.3,13);dot(d,LX[b],20.6);return d;
    }
    case 1:{
      const d=blank('检修短廊',25,['slide','left','right']);
      solid(d,'train',c,7.5,16.5,0);solid(d,'bar',a,11,12.4);
      row(d,a,6,18,3,.64,1);return d;
    }
    case 2:{
      const d=blank('湾桥错车',27,['left','right']);
      solid(d,'train',a,7.5,16.5,1);solid(d,'train',c,9.5,18.5,0);
      diagonal(d,a,b,1.4,8,4);row(d,b,11,19,4);return d;
    }
    default:{
      const d=blank('机棚快道',26,['jump','slide','right']);
      solid(d,'bar',a,10,11.4);solid(d,'hurdle',b,12.3,13.19);
      if((slot+a)%2===0)row(d,a,5.4,18.5,3.25,.62,1);else jumpArc(d,b,12.7,13);
      return d;
    }
  }
}

/** A dedicated meet-and-pass track, separate from the quiz corridor.
 * Two tracks are continuously open. The lane certificate treats the whole
 * sweep as closed even before the locomotive starts moving. */
function meetingPiece(lanes:Lane[],tier:number):Draft{
  const [trainLane,b,c]=lanes,d=blank('对向会车',65,['left','right']);
  solid(d,'train',trainLane,43,58,2);
  d.solids[0].toward=13.2+Math.min(2.4,tier*.65);
  row(d,c,12,48,5.25);
  if(tier>=2&&trainLane===1){dot(d,LX[b],37.5);dot(d,LX[b],45);} // Sparse alternative, not a parallel carpet.
  return d;
}

export class Runner {
  x=0;y=0;z=0;speed:number=RAIL.startSpeed;lane=1;targetLane=1;coins=0;elapsed=0;dead=false;
  sliding=false;rollProgress:number|null=null;stumble=0;grounded=true;onRoof=false;vy=0;surfaceY=0;
  surface:'ground'|'ramp'|'roof'|'air'='ground';groundLane=1;segmentIndex=0;
  /** Monotonic telemetry for UI, QA and accessibility, not player commands. */
  roofs=0;roofGapCrossings=0;lastHit='';lastCoinTime=-100;lastHitTime=-100;roofLandedAt=-100;
  entities:Entity[]=[];zones:Zone[]=[];sections:SectionInfo[]=[];
  seed:number;training:boolean;
  surf?:SurfState;
  featherTicket=false;
  featherGlideUntil=0;
  // Render-only timestamps: wing deployment begins on the second tap.
  featherBoostAt=-Infinity;
  featherFoldAt=-Infinity;
  get featherGliding(){return !this.dead&&!this.grounded&&this.vy<0&&this.featherGlideUntil>this.elapsed}
  mintStamp=false;
  windSail=false;windLaunchAt=-100;windRewardAt=-100;ringPadBounceAt=-100;ringPadId=0;
  switchOpens=0;windClears=0;
  grantStudyPrize(correctCount:number){
    if(correctCount<=0||correctCount%2!==0)return;
    if(correctCount%4===2)this.featherTicket=true;
    else this.mintStamp=true;
  }
  magnetUntil=0;wordMagnetUntil=0;doubleUntil=0;slowUntil=0;springUntil=0;springBoostAt=-100;boardUntil=0;shield=false;
  rocketUntil=0;
  rocketQuiz?:Zone;
  get rocketing(){return !this.dead&&this.rocketUntil>this.elapsed}
  get rocketCamera(){return this.rocketUntil>0&&this.elapsed<this.rocketUntil+1.1}
  get rocketGateHeight(){return this.rocketing||this.rocketCamera&&this.y>1.6?ROCKET.height:0}
  protectionBurst?:ProtectionBurst;
  // Animation telemetry only; these are never inputs to jump or collision.
  skateJumpAt=-Infinity;skateLandAt=-Infinity;skateLandForce=0;
  get boardRiding(){return !this.dead&&this.boardUntil>this.elapsed}
  get crouchProgress(){
    if(this.dead||!this.duckSlide)return null;
    if(this.landRoll)return .24;
    return this.slideTime>0?bound(1-this.slideTime/this.slideLength,0,1):null;
  }
  lastPower:PowerEvent|null=null;
  teacherUntil=0;teacherPursuits=0;lastWall:WallContact|null=null;
  private wallSerial=0;private wallIntent:-1|0|1=0;private reviveGraceUntil=0;
  get teacherChasing(){return this.teacherUntil>this.elapsed}
  private pursuitSheltered(){return this.surfaceY>1.2}
  get teacherVisible(){return this.teacherChasing&&!this.dead&&!this.pursuitSheltered()}
  powerPickups=0;shieldBlocks=0;revives=0;coinPicks=0;
  lettersCollected=0;letterTarget=0;lastLetter:LetterEvent|null=null;
  private letterSerial=0;private activeLetter=0;private letterLastSlot=-Infinity;
  private letterSlots:LetterSlot[]=[];
  private random:()=>number;private buffer=0;private sinceGround=.0;private coyote=0;
  private jumpGravity:number=RAIL.gravity;
  private featherGlideArmed=false;
  private jumpBuffer=0;private slideTime=0;private slideLength=.68;private duckSlide=false;private rollBuffer=0;private landRoll=false;private invulnerable=0;private id=0;
  private zoneIndex=0;private nextEnd=0;private flatExit=7;private serial=0;private untilZone=0;
  private lastPattern=-1;
  private eligibleHurdles=0;
  private recycled:Live[]=[];private recentlyOnRoof=false;private airborneFromRoof=false;
  private hadGap=false;private lastRoofId=-1;private phaseSection=0;
  readonly beginner:boolean;
  get beginnerQuiet(){return this.beginner&&this.z<firstDriveEnd}
  constructor(seed:number,training=false,surfTrial=false,beginner=false){
    this.seed=seed>>>0;this.random=rng32(this.seed);this.training=training;
    this.beginner=beginner&&!training;
    if(this.beginner){
      this.speed=FIRST_DRIVE.startSpeed;
      const lesson=blank('换道和起跳',FIRST_DRIVE.firstGate,['right','jump']);
      diagonal(lesson,1,2,5,14,4);
      jumpArc(lesson,2,FIRST_DRIVE.jumpCenter,9,.87,1.30);
      solid(lesson,'hurdle',2,FIRST_DRIVE.jumpCenter-.40,FIRST_DRIVE.jumpCenter+.40);
      this.addPiece(lesson,true);
      this.addQuiz(true);
      const rest=blank('道具初见',FIRST_DRIVE.rest);
      rest.pickups.push({lane:1,z:FIRST_DRIVE.firstPickup,variant:0});
      this.addPiece(rest,true);
      this.untilZone=1;
    }else{
      this.addPiece(makeRoof(2,0,true));
      this.addQuiz();
      if(training&&surfTrial){this.addSurf();this.addQuiz();}
      this.untilZone=2;
    }
    this.extend();
  }
  /** Physical lane used to judge crossing; targetLane can differ during a swipe. */
  action(a:Action){
    if(this.dead)return;
    if(a==='left'||a==='right'){
      const ss=this.surf;
      if(ss?.active&&ss.target){
        if(a==='right'&&ss.route==='red'&&ss.target==='red'&&this.canSurfTransfer()){
          if(this.grounded)ss.rightIntent=this.elapsed;
          else ss.target='slow';
        }
        return;
      }
      const dir=a==='left'?-1:1,next=this.targetLane+dir;
      if(next<0||next>2){
        this.wallIntent=dir;
        // Respond on the input when near the border. During a quick double
        // swipe from center, keep the intent until the body reaches it.
        this.touchWall();
      }
      else {this.wallIntent=0;this.targetLane=next;}
      return;
    }
    if(this.rocketing)return;
    if(a==='jump'){
      this.jumpBuffer=.135;
      if(this.grounded||this.coyote>0)this.jumpNow(false,true);
      else if(this.featherTicket){
        this.featherTicket=false;
        this.jumpNow(true,true);
      }
    }else if(a==='slide'){
      this.jumpBuffer=0;
      if(this.grounded){
        if(this.slideTime<=0)this.lowNow(this.boardRiding?.68:.42);
        else if(this.slideTime<=.12)this.rollBuffer=.13;
      }else {
        // Tuck for a fast fall; board riders land into a crouch, not a roll.
        const abovePad=!this.surf?.active&&this.y>WIND_PAD_TOP&&
          !this.zones.some(q=>q.kind==='quiz'&&this.z>=q.start&&this.z<q.end)&&
          this.entities.some(e=>this.onRingPad(e,this.x,this.z));
        // Faster down only over the spring itself, so a centre-plate input
        // still strikes the visible plate at sprint pace.
        this.clearFeatherGlide();this.jumpGravity=RAIL.gravity;
        this.vy=Math.min(this.vy,abovePad?-27:-15.5);
        this.duckSlide=this.boardRiding;this.landRoll=true;this.sliding=true;this.rollProgress=null;
      }
    }
  }
  private lowNow(duration:number,duck=this.boardRiding){
    this.slideTime=this.slideLength=duration;this.landRoll=false;this.rollBuffer=0;
    this.duckSlide=duck;this.sliding=true;this.rollProgress=duck?null:0;
  }
  /** Aim a powered jump at the nearest stationary car in the chosen lane.
   * At the sprint cap the same distance is much less reaction time. Fit
   * lift at the real front before contact, then enough downward curvature
   * to settle on even a short car rather than floating past its far edge.
   * Never try to bypass an earlier or oncoming train to reach one behind it.
   */
  private boostedBoarding(baseVy:number){
    if(this.airborneFromRoof||this.surf?.active)return;
    let closest:Entity|undefined,gap=Infinity;
    const laneX=LX[this.targetLane];
    for(const e of this.entities){
      if(e.kind!=='train'||e.surf||Math.abs(e.x-laneX)>.21||e.appearsAt!==undefined&&e.appearsAt>this.z)continue;
      const len=e.length??0,near=e.z-len*.5,d=near-this.z;
      if(e.z+len*.5<this.z||d>=gap||d>BOOST_BOARD.maxGap)continue;
      closest=e;gap=d;
    }
    if(!closest||closest.incoming||gap<BOOST_BOARD.minGap||Math.abs(this.x-closest.x)>RAIL.lane+.15)return;
    const pace=Math.max(7,this.speed),length=closest.length??0;
    // Predict slightly ahead of the usual .22 m body-front contact check.
    const face=(gap-.30)/pace,early=(gap+Math.min(1.05,length*.19))/pace,late=(gap+length*.77)/pace;
    if(face<BOOST_BOARD.minLead||late<=early)return;
    const height=closest.y+RAIL.roof-this.y;
    for(let g:number=RAIL.gravity;g<=BOOST_BOARD.maxGravity;g+=2.4){
      // This is the exact height equation of the semi-implicit 120 Hz step
      // at tick boundaries; both checks keep a small clearance for the
      // projection between ticks and ordinary gradual speed changes.
      const rise=(d:number,t:number)=>d/t+.5*g*(t+TICK);
      const vy=Math.max(baseVy,rise(height+BOOST_BOARD.clearance,face),rise(height+.045,early));
      if(vy>BOOST_BOARD.maxVy)continue;
      if(vy<=rise(height-.045,late)&&vy<g*(late+TICK*.5))return {vy,g};
    }
  }
  private clearFeatherGlide(){
    this.featherGlideArmed=false;this.featherGlideUntil=0;
    if(this.featherFoldAt<this.featherBoostAt)this.featherFoldAt=this.elapsed;
  }
  private jumpNow(feather=false,boardingInput=false){
    if(this.boardRiding&&!feather){this.skateJumpAt=this.elapsed;this.skateLandAt=-Infinity;}
    this.airborneFromRoof=this.onRoof||this.recentlyOnRoof;
    const boosted=this.springUntil>this.elapsed;
    if(boosted)this.springBoostAt=this.elapsed;
    const base=boosted?POWER.springJumpSpeed:RAIL.jumpSpeed;
    const vy=feather?Math.max(base,POWER.featherJumpSpeed):base;
    const lift=boardingInput&&(boosted||feather)?this.boostedBoarding(vy):undefined;
    this.clearFeatherGlide();
    // Let the certified vertical arc settle onto the parked roof; floating
    // there would carry the runner past the chosen car at top speed.
    this.featherGlideArmed=feather&&!lift&&!this.surf?.active;
    if(feather){this.featherBoostAt=this.elapsed;this.featherFoldAt=-Infinity;}
    this.jumpGravity=lift?.g??RAIL.gravity;
    this.hadGap=false;this.grounded=false;this.onRoof=false;this.surface='air';this.vy=lift?.vy??vy;
    if(this.surf?.route==='red'&&this.surf.target==='red'&&this.elapsed-this.surf.rightIntent<.25&&this.canSurfTransfer())this.surf.target='slow';
    this.coyote=0;this.jumpBuffer=0;this.slideTime=0;this.landRoll=false;this.sliding=false;this.rollProgress=null;this.rollBuffer=0;
  }
  /** The answer bonus is minted only after crossing.
   * Returns the number added to the track, not directly to the player's balance. */
  spawnReward(lane:number=this.groundLane,count=5){
    const n=Math.floor(bound(count,0,7)),start=this.z+2.0;
    const spacing=bound(this.speed*.145,1.4,3);
    for(let i=0;i<n;i++)this.add('coin',LX[bound(Math.round(lane),0,2)],start+spacing*i,.94,0,2);
    return n;
  }
  /** Arm a new spelling task. Missing a token never burns that letter: the
   * same index returns in the next safe slot. The UI owns text/sound. */
  setLetterTarget(length:number){
    for(let i=this.entities.length-1;i>=0;i--)if(this.entities[i].kind==='letter')this.removeAt(i);
    if(this.surf)this.surf.letterId=0;
    this.letterTarget=Number.isFinite(length)?Math.floor(bound(length,0,40)):0;
    this.lettersCollected=0;this.lastLetter=null;this.activeLetter=0;this.letterLastSlot=-Infinity;
    this.placeLetter();
  }
  private placeLetter(){
    if(this.surf&&this.z>=this.surf.start&&this.z<this.surf.end)return;
    if(!this.letterTarget||this.lettersCollected>=this.letterTarget||this.activeLetter)return;
    const slot=this.letterSlots.find(s=>{
      const dist=Math.abs(s.lane-this.targetLane);
      const lead=Math.max(5.4+dist*2.3,this.speed*(.32+dist*.075));
      return s.z>this.letterLastSlot&&s.z>this.z+lead;
    });
    if(!slot)return;
    this.letterLastSlot=slot.z;
    this.activeLetter=this.add('letter',LX[slot.lane],slot.z,slot.y,0,this.lettersCollected,slot.appearsAt).id;
  }
  private markLetterSlots(d:Draft,start:number){
    if(start===0){
      // Reward the rehearsable right-ramp path without making it mandatory;
      // a missed letter is carried into one of the ordinary connectors.
      this.letterSlots.push({z:20.8,y:1.16,lane:2},{z:44.9,y:RAIL.roof+1.16,lane:2},{z:94.2,y:1.16,lane:2});
      return;
    }
    const lane=([1,2,0] as Lane[]).find(x=>d.solids.every(s=>s.lane!==x));
    if(lane===undefined)return;
    const z=start+(d.length<=11?4.0:Math.min(d.length*.48,15.2));
    this.letterSlots.push({z,y:1.16,lane,appearsAt:(this.zones.at(-1)?.line??0)+.5});
  }
  /** Second chance after a fatal crash (earned in the UI, e.g. by answering words).
   * Clears solids close ahead, lands on the ground and grants a short grace. */
  revive(){
    if(!this.dead)return false;
    const clearedDecks=new Set<number>();
    for(const e of this.entities){
      const half=(e.length??0)*.5;
      if(e.deckId!==undefined&&e.z-half<this.z+34&&e.z+half>this.z-3)clearedDecks.add(e.deckId);
    }
    for(let i=this.entities.length-1;i>=0;i--){
      const e=this.entities[i],half=(e.length??0)*.5;
      if(e.deckId!==undefined?clearedDecks.has(e.deckId):
         (e.kind==='train'||e.kind==='ramp'||e.kind==='hurdle'||e.kind==='bar')&&e.z-half<this.z+34&&e.z+half>this.z-3)this.removeAt(i);
    }
    if(this.surf?.active){this.surf.active=false;this.surf.departed=true;this.surf.target=null;}
    this.dead=false;this.revives++;this.lastHit='revive';
    this.y=0;this.vy=0;this.clearFeatherGlide();this.jumpGravity=RAIL.gravity;this.surfaceY=0;this.grounded=true;this.onRoof=false;this.surface='ground';
    this.airborneFromRoof=false;this.recentlyOnRoof=false;this.hadGap=false;
    this.sliding=false;this.rollProgress=null;this.slideTime=0;this.landRoll=false;this.rollBuffer=0;this.jumpBuffer=0;
    this.targetLane=this.lane;this.x=LX[this.lane];
    this.stumble=0;this.invulnerable=1.6;this.teacherUntil=0;this.wallIntent=0;this.lastWall=null;this.reviveGraceUntil=this.elapsed+1.6;this.speed=Math.min(this.speed,targetSpeed(this.z)*.7);
    return true;
  }
  step(dt:number){
    if(this.dead||!Number.isFinite(dt)||dt<=0)return;
    // Ignore long wall-clock gaps. App-level pause freezes all clocks and inputs.
    this.buffer+=Math.min(dt,.15);
    while(this.buffer+1e-10>=TICK&&!this.dead){this.buffer-=TICK;this.tick(TICK);}
  }
  private add(kind:Entity['kind'],x:number,z:number,y:number,length:number,variant=0,appearsAt?:number){
    const e=this.recycled.pop()??({} as Live);
    e.id=++this.id;e.kind=kind;e.x=x;e.z=z;e.y=y;e.length=length;e.variant=variant;e.hit=false;e.contacting=false;e.appearsAt=appearsAt;e.incoming=undefined;e.oldZ=undefined;
    e.windState=undefined;e.surf=undefined;e.endX=undefined;e.surfRail=undefined;e.cleared=false;e.deckId=undefined;e.rampEnd=undefined;
    this.entities.push(e);
    return e;
  }
  private removeAt(i:number){
    const old=this.entities[i] as Live;
    const last=this.entities.pop()!;
    if(i<this.entities.length)this.entities[i]=last;
    this.recycled.push(old);
  }
  private addPiece(d:Draft,quiet=false){
    const entry=this.flatExit;
    const exit=safeExitMask(d,entry);
    if(!exit)return false;
    const start=this.nextEnd;
    const hasTraffic=d.solids.some(s=>s.toward);
    const showTraffic=hasTraffic?this.zones.at(-1)?.end:undefined;
    const firstSolid=this.entities.length;
    for(const s of d.solids){
      const center=start+(s.from+s.to)*.5;
      const e=this.add(s.kind,LX[s.lane],center,0,s.to-s.from,s.variant,s.toward?showTraffic:undefined);
      // Keep the plate and barrier inside the same obstacle section.
      if(!quiet&&s.kind==='hurdle'&&s.from>=9)e.variant=this.eligibleHurdles++%2===0?9:8;
      if(e.variant===9&&s.kind==='hurdle')ringCoins(d,s.lane,center-start,targetSpeed(center));
      if(s.toward)e.incoming={speed:s.toward,start,initialZ:center};
    }
    // Pair only touching ends in this piece. Never bridge the intentional roof gap.
    for(let i=firstSolid;i<this.entities.length;i++){
      const slope=this.entities[i];if(slope.kind!=='ramp')continue;
      const end=slope.variant===2?1:-1;
      for(let k=firstSolid;k<this.entities.length;k++){
        const car=this.entities[k];
        if(car.kind!=='train'||car.incoming||car.x!==slope.x)continue;
        if(Math.abs(car.z+end*car.length!*.5-(slope.z-end*slope.length!*.5))>.001)continue;
        car.deckId=slope.deckId=car.id;car.rampEnd=end;
        break;
      }
    }
    // Coins can be seen during the approach, but the next ribbon is not
    // collectible (even with a word magnet) during the preceding quiz.
    const collectCoinsAt=this.zones.at(-1)?.end;
    for(const c of d.coins)this.add('coin',c.x,start+c.z,c.y,0,c.variant,collectCoinsAt);
    for(const p of d.pickups)this.add('power',LX[p.lane],start+p.z,.95,0,p.variant,(this.zones.at(-1)?.line??0)+.5);
    if(!quiet)this.markLetterSlots(d,start);
    this.sections.push({id:this.serial++,name:d.name,start,end:start+d.length,entryMask:entry,exitMask:exit,entryY:EMPTY_HEIGHTS(),exitY:EMPTY_HEIGHTS(),actions:d.actions});
    this.nextEnd+=d.length;this.flatExit=exit;return true;
  }
  private addQuiz(first=false){
    const start=this.nextEnd;
    // All three labels share one fast, speed-bounded reveal; the lead-in exposes
    // the prompt, and only a new word exposes its gloss. Position remains verdict.
    const reveal=first?start+FIRST_DRIVE.glance:advanceAtLimit(start,QUIZ.glance);
    const line=first?firstGateLine:advanceAtLimit(reveal,QUIZ.choices),end=first?firstGateEnd:advanceAtLimit(line,QUIZ.feedback);
    const id=this.zoneIndex++;
    this.zones.push({id,kind:'quiz',start,reveal,line,end});
    this.add('gate',0,line,0,.25,0);
    // Keep reading and lane selection clear of collectibles and collisions.
    this.sections.push({id:this.serial++,name:'词义道岔',start,end,entryMask:this.flatExit,exitMask:FLAT,entryY:EMPTY_HEIGHTS(),exitY:EMPTY_HEIGHTS(),actions:[]});
    this.nextEnd=end;this.flatExit=FLAT;
  }
  private shuffledLanes(slot:number):Lane[]{
    if(this.training)return slot%2===0?[2,0,1]:[0,1,2];
    const lanes:Lane[]=[0,1,2];
    for(let j=2;j>0;j--){const k=Math.floor(this.random()*(j+1));[lanes[k],lanes[j]]=[lanes[j],lanes[k]];}
    return lanes;
  }
  private extend(){
    while(this.nextEnd<this.z+255){
      if(this.untilZone===0){
        this.addQuiz();this.untilZone=2;
        continue;
      }
      const slot=this.zoneIndex-(this.surf?1:0);
      if(this.untilZone===2){
        // Training always presents pickup in the easy-to-find central lane.
        this.addPiece(shortLink(slot,this.training?1:Math.floor(this.random()*3) as Lane,!this.training&&this.seed%3===1,!this.training||!!this.surf));
      } else {
        const lanes=this.shuffledLanes(slot);
        let ok=false;
        // Preserve occasional long-form routes and roof chains, without
        // setting the pace of every question to the longest course piece.
        if(slot%8===0){
          const tier=this.nextEnd<600?0:this.nextEnd<1600?1:2;
          const i=slot%16===8?4:this.training?2:Math.floor(this.random()*8);
          ok=this.addPiece(handPiece(i,lanes,tier));
        }
        if(!ok&&!this.training&&slot%7===2){
          const tier=this.nextEnd<600?0:this.nextEnd<1600?1:this.nextEnd<2900?2:4;
          ok=this.addPiece(meetingPiece(lanes,tier));
        }
        if(!ok){
          let i=this.training?(slot-1)%4:Math.floor(this.random()*4);
          if(!this.training&&i===this.lastPattern)i=(i+1)%4;
          ok=this.addPiece(swiftPiece(i,lanes,slot));this.lastPattern=i;
        }
        if(!ok){
          const rest=blank('海风直道',24);row(rest,1,9,15,3);this.addPiece(rest);
        }
      }
      this.untilZone--;
    }
  }
  private powerEvent(kind:PowerKind,event:PowerEvent['event']){
    this.lastPower={kind,event,at:this.elapsed,serial:(this.lastPower?.serial??0)+1};
  }
  private collectPower(e:Entity){
    const kind=POWER_KIND[e.variant??0];
    if(!kind)return;
    this.powerPickups++;
    if(kind==='magnet')this.magnetUntil=this.elapsed+POWER.magnetSeconds;
    else if(kind==='shield')this.shield=true;
    else if(kind==='rocket'){
      this.rocketUntil=this.elapsed+ROCKET.seconds;
      this.rocketQuiz=this.zones.find(zone=>zone.kind==='quiz'&&zone.start>this.z);
      this.clearFeatherGlide();
      this.grounded=false;this.slideTime=0;this.landRoll=false;this.vy=0;
      const end=this.rocketQuiz?this.rocketQuiz.line-.4:this.z+ROCKET.speed*ROCKET.seconds-3;
      for(let z=this.z+ROCKET.firstCoin;z<end-1;z+=ROCKET.spacing){
        this.add('coin',LX[this.targetLane],z,ROCKET.height+.9,0,ROCKET_COIN_VARIANT);
      }
      this.add('coin',LX[this.targetLane],end,ROCKET.height+.9,0,ROCKET_COIN_VARIANT);
    }
    else if(kind==='spring')this.springUntil=this.elapsed+POWER.springSeconds;
    else if(kind==='board')this.mountBoard();
    else this.doubleUntil=this.elapsed+POWER.doubleSeconds;
    this.powerEvent(kind,'pickup');
  }
  guideRocketCoins(correct:number){
    const gate=this.rocketQuiz;
    if(!gate)return;
    const turnEnd=gate.reveal??gate.start;
    const turnStart=Math.max(this.z+ROCKET.firstCoin,turnEnd-16);
    for(const e of this.entities){
      if(e.kind!=='coin'||e.variant!==ROCKET_COIN_VARIANT||e.z<this.z)continue;
      const part=bound((e.z-turnStart)/Math.max(1,turnEnd-turnStart),0,1);
      e.x+=(LX[correct]-e.x)*part;
    }
  }
  mountBoard(){
    if(!this.boardRiding){this.skateJumpAt=this.skateLandAt=-Infinity;this.skateLandForce=0;}
    this.boardUntil=this.elapsed+BOARD_SECONDS;
    if(this.sliding){this.duckSlide=true;this.rollProgress=null;}
  }
  private escapeLane(e:Entity){
    let best=-1,bestCost=Infinity;
    for(let lane=0;lane<3;lane++){
      if(Math.abs(LX[lane]-e.x)<.1)continue;
      let blocked=false;
      for(const other of this.entities){
        const half=(other.length??1)*.5;
        if(!other.cleared&&other.kind==='train' && Math.abs(other.x-LX[lane])<.2 &&
          other.z-half<this.z+2.6 && other.z+half>this.z-0.4){blocked=true;break;}
      }
      const cost=Math.abs(LX[lane]-this.x)+(blocked?8:0);
      if(cost<bestCost){bestCost=cost;best=lane;}
    }
    this.targetLane=best<0?1:best;
    // A graze redirects but never teleports a full lane.
    const dir=Math.sign(LX[this.targetLane]-e.x)||1;
    this.x=e.x+dir*Math.max(Math.abs(this.x-e.x),1.29);
  }
  private startPursuit(){
    if(this.beginner&&this.z<firstGateEnd)return;
    if(!this.teacherChasing)this.teacherPursuits++;
    this.teacherUntil=this.elapsed+CHASE.seconds;
  }
  private touchWall(){
    const side=this.wallIntent;if(side===0)return;
    if(Math.abs(this.x-side*RAIL.lane)>CHASE.wallLean)return;
    this.wallIntent=0;
    if(this.lastWall&&this.elapsed-this.lastWall.at<CHASE.wallCooldown)return;
    this.lastWall={side,at:this.elapsed,serial:++this.wallSerial};
    this.startPursuit();
    this.stumble=Math.max(this.stumble,.36);
    // A small rebound, still on the same outer rail. A border touch cannot kill.
    this.x=side*Math.min(Math.abs(this.x),RAIL.lane-.30);
  }
  private breakBoard(){
    if(!this.boardRiding)return false;
    this.boardUntil=0;this.powerEvent('board','used');
    this.lastHit='board';this.lastHitTime=this.elapsed;
    this.stumble=.26;this.invulnerable=Math.max(this.invulnerable,.32);
    this.clearTrack('board');
    return true;
  }
  private breakShield(){
    this.shield=false;this.shieldBlocks++;this.powerEvent('shield','used');
    this.lastHit='shield';this.lastHitTime=this.elapsed;this.stumble=.25;
    this.invulnerable=Math.max(this.invulnerable,.22);
    this.clearTrack('shield');
  }
  private clearTrack(kind:ProtectionBurst['kind']){
    const obstacles:ImpactPoint[]=[];
    const ahead=Math.max(8,this.speed*.44);
    for(const e of this.entities){
      if(e.cleared||e.surf||(e.kind!=='train'&&e.kind!=='bar'&&e.kind!=='hurdle'))continue;
      const half=(e.length??0)*.5,near=e.z-half;
      if(near>this.z+ahead||e.z+half<this.z-.8)continue;
      if(e.kind==='train'&&this.onRoof&&e.id===this.lastRoofId)continue;
      if(e.deckId!==undefined){
        const slope=this.entities.find(s=>s.kind==='ramp'&&s.deckId===e.deckId);
        if(slope&&this.surface==='ramp'&&Math.abs(this.x-slope.x)<=RAIL.rampHalfWidth&&Math.abs(this.z-slope.z)<=slope.length!*.5+.01)continue;
        if(slope)slope.cleared=true;
      }
      e.cleared=true;
      if(obstacles.length<8)obstacles.push({x:e.x,y:e.y+(e.kind==='hurdle'?.55:1.1),z:Math.max(this.z+.65,near)});
    }
    this.protectionBurst={kind,at:this.elapsed,x:this.x,y:this.y+.24,z:this.z,obstacles};
  }
  private catchOrShield(){
    if(this.elapsed<this.reviveGraceUntil)return false;
    if(this.breakBoard())return true;
    this.lastHitTime=this.elapsed;
    if(this.shield)this.breakShield();
    else{this.dead=true;this.lastHit='caught';}
    return true;
  }
  private scrape(name:string){
    if(this.teacherChasing&&this.catchOrShield())return;
    if(this.invulnerable<=0&&this.breakBoard())return;
    if(this.invulnerable<=0){
      this.stumble=.74;this.invulnerable=.90;this.lastHitTime=this.elapsed;
      this.lastHit=name;this.startPursuit();
    }
  }
  private onRingPad(e:Live,x:number,z:number){
    return e.kind==='hurdle'&&e.variant===9&&!e.surf&&!e.hit&&!e.windState&&
      (e.appearsAt===undefined||this.z>=e.appearsAt)&&
      Math.abs(x-e.x)<=WIND_PAD_HALF_WIDTH&&Math.abs(z-(e.z-WIND_PAD_OFFSET))<=WIND_PAD_HALF;
  }
  private bounceRingPad(e:Entity,contactZ:number,remaining:number){
    // Fit the launch to the remaining run-up, then settle before the next
    // section. A late sprint-speed stomp gets a sharper spring, not a
    // launch that floats halfway into the next question.
    const ringTime=(e.z-contactZ)/Math.max(this.speed,6);
    const {airTime,gravity}=ringFlight(ringTime);
    this.clearFeatherGlide();
    this.jumpGravity=gravity;
    this.vy=.5*this.jumpGravity*(airTime+TICK)-this.jumpGravity*remaining;
    this.y=WIND_PAD_TOP+this.vy*remaining;
    this.grounded=false;this.onRoof=false;this.surface='air';
    this.airborneFromRoof=false;this.recentlyOnRoof=false;this.hadGap=false;this.sinceGround=0;
    this.coyote=0;this.jumpBuffer=0;this.slideTime=0;this.landRoll=false;this.sliding=false;this.rollProgress=null;this.rollBuffer=0;
    e.windState='launched';this.windLaunchAt=this.ringPadBounceAt=this.elapsed;this.ringPadId=e.id;
  }
  private awardWindRing(e:Entity,oldX:number,oldY:number,oldZ:number){
    if(e.windState!=='launched'||oldZ>=e.z||this.z<e.z)return;
    const k=(e.z-oldZ)/(this.z-oldZ);
    if(Math.abs(oldX+(this.x-oldX)*k-e.x)>1||Math.abs(oldY+(this.y-oldY)*k+.8-WIND_RING_HEIGHT)>1)return;
    e.windState='cleared';this.windRewardAt=this.elapsed;
    this.coins+=WIND_CLEAR_BONUS;
    if(++this.windClears===1&&this.switchOpens>0)this.coins+=RAIL_CHALLENGE_BONUS;
  }

  private windImpulse(height:number,flight:number){
    this.clearFeatherGlide();
    this.jumpGravity=RAIL.gravity; // Existing wind-platform trajectory supersedes a manual boost.
    this.vy=(height-this.y)/flight+.5*RAIL.gravity*flight;
  }
  private addSurf(){
    const q=this.surf=makeSurf(this.nextEnd);
    for(const route of ['red','slow'] as const){
      const x=railX(route),rear=railRear(q,route);
      const deck=this.add('train',x,rear+railLength(route)*.5,0,railLength(route),0,q.start);
      deck.surf=`${route}-deck`;deck.surfRail=route;
      const wagon=this.add('train',x,rear-6.65,0,12.8,0,q.start);
      wagon.surf=`${route}-cargo`;wagon.surfRail=route;
      const cab=this.add('train',x,rear-18.2,0,9.2,0,q.start);
      cab.surf=`${route}-cab`;cab.surfRail=route;
      const exit=this.add('ramp',x,rear+railLength(route)+SURF.exitLength*.5,0,SURF.exitLength,2,q.start);
      exit.surf='exit';exit.surfRail=route;exit.endX=SURF.padX;
    }
    for(const off of SURF.pads){
      this.add('sign',SURF.padX,q.start+off,0,SURF.padLength,0,q.start).surf='pad';
    }
    this.add('sign',SURF.redX,q.start+SURF.tubeNear+SURF.tubeLength*.5,0,SURF.tubeLength,0,q.start).surf='tube';
    this.sections.push({id:this.serial++,name:'列车冲浪 · 红色货运支线',start:q.start,end:q.end,entryMask:FLAT,exitMask:FLAT,entryY:EMPTY_HEIGHTS(),exitY:EMPTY_HEIGHTS(),actions:['right','jump']});
    this.nextEnd=q.end;this.flatExit=FLAT;
  }
  get surfTransferOpen(){return this.canSurfTransfer()}
  private canSurfTransfer(){
    const q=this.surf;
    if(!q?.active||q.route!=='red'||q.target!=='red'||this.elapsed-q.landedAt<.26)return false;
    const redLocal=this.z-q.redRear;
    const predicted=this.z-q.slowRear+(this.speed-SURF.slowV)*.83;
    return redLocal<SURF.redLength-4&&predicted>=.9&&predicted<=SURF.slowLength-8;
  }
  private moveSurf(dt:number){
    const q=this.surf;if(!q||this.z<q.start||this.z>q.end+35)return;
    q.time+=dt;
    const cruise=38+(10.4-38)*clampSurf((q.time-2.4)/1.40);
    // The bend is visible in the siding; the same consist then accelerates,
    // even on the ground path after both boarding opportunities have closed.
    const accelerate=q.landedAt>=0||this.z>=q.start+SURF.pads[1]+13;
    q.redSpeed=accelerate?Math.min(22.2,q.redSpeed+4.0*dt):cruise;
    q.redRear+=q.redSpeed*dt;q.slowRear+=SURF.slowV*dt;
    const age=this.elapsed-q.landedAt;
    q.pullback=q.active&&age>=0?clampSurf(age/.28)*clampSurf((2.25-age)/.88):0;
    if(q.active&&q.route)q.railMetres+=(q.route==='red'?q.redSpeed:SURF.slowV)*dt;
    if(q.route==='red'&&q.active&&this.z>=q.start+SURF.tubeNear&&this.z<=q.start+SURF.tubeNear+SURF.tubeLength)q.tubePassed=true;
    if(!q.letterId&&!q.letterAwarded&&this.lettersCollected<this.letterTarget&&q.time>=.24&&this.z<q.end-20){
      const l=this.add('letter',SURF.slowX,q.slowRear+39,RAIL.roof+1.16,0,this.lettersCollected,q.start);
      l.surfRail='slow';q.letterId=l.id;
    }
    for(const e of this.entities){
      if(e.id===q.letterId){
        e.z=q.slowRear+39;e.x=surfRailX('slow',e.z-q.start);e.y=RAIL.roof+1.16+railBounce(q,'slow',this.elapsed);
      }
      const route=e.surfRail;
      if(!route||!e.surf)continue;
      const rear=railRear(q,route),len=railLength(route);
      if(e.surf.endsWith('deck'))e.z=rear+len*.5;
      else if(e.surf.endsWith('cargo'))e.z=rear-6.65;
      else if(e.surf.endsWith('cab'))e.z=rear-18.2;
      else if(e.surf==='exit')e.z=rear+len+SURF.exitLength*.5;
      e.x=surfRailX(route,e.z-q.start-(e.surf==='exit'?SURF.exitLength*.5:0));e.y=railBounce(q,route,this.elapsed);
    }
  }
  private attemptSurfLaunch(){
    const q=this.surf;
    if(!q||q.active||q.departed||this.z<q.start||this.z>=q.end||Math.abs(this.x-SURF.padX)>1)return;
    const which=SURF.pads.findIndex(p=>Math.abs(this.z-q.start-p)<=SURF.padLength*.5);
    if(which<0||which<=q.launchPad)return;
    if(!(this.vy>0&&this.y<1.5)){
      if(!this.windSail||!this.grounded||this.y>.1)return;
      this.windSail=false;this.jumpNow();
    }
    q.launchPad=which;q.launchAt=this.elapsed;q.active=true;q.target='red';
    // Shared wind impulse/jump integrator, with extra lift for the flatbed.
    this.windImpulse(RAIL.roof+.77,.44);
  }
  private tick(dt:number){
    const oldX=this.x,oldY=this.y,oldZ=this.z,wasGrounded=this.grounded,wasRoof=this.onRoof;
    const wasRocketing=this.rocketing;
    // Roofs still suspend the chase. Word corridors are on the ground and
    // do not hide the teacher or interrupt the same five-second clock.
    if(this.teacherChasing&&(this.rocketing||this.pursuitSheltered()))this.teacherUntil+=dt;
    this.elapsed+=dt;
    this.stumble=Math.max(0,this.stumble-dt);this.invulnerable=Math.max(0,this.invulnerable-dt);
    const slow=this.slowUntil>this.elapsed?POWER.slowFactor:1;
    const q=this.surf;
    const rocketQuiz=wasRocketing?this.rocketQuiz:undefined;
    const airQuiz=rocketQuiz&&rocketQuiz.start<=this.z&&this.z<rocketQuiz.line+1.5;
    if(rocketQuiz){
      if(this.z<rocketQuiz.line+1.5)this.rocketUntil=Math.max(this.rocketUntil,this.elapsed+.15);
      else {this.rocketQuiz=undefined;this.rocketUntil=this.elapsed;}
    }
    const flying=this.rocketing;
    const mounted=q?.active&&q.route;
    const trainV=mounted?(mounted==='red'?q!.redSpeed:SURF.slowV):0;
    const normalPace=targetSpeed(this.z);
    const pace=this.beginner?firstDrivePace(this.z,normalPace):normalPace;
    const target=mounted?trainV+7.4:pace*(this.stumble>0?.85:1)*slow;
    if(flying)this.speed=airQuiz?target:Math.max(ROCKET.speed,target);
    else if(mounted)this.speed=target; // Platform motion + the player's running pace.
    else {
      if(wasRocketing)this.speed=Math.min(this.speed,RAIL.maxSpeed);
      this.speed+=bound(target-this.speed,-dt*10,dt*(this.stumble>0?4.4:2.7));
    }
    this.z+=this.speed*dt;
    this.moveSurf(dt);
    for(const entity of this.entities){
      const e=entity as Live, move=e.incoming;
      if(!move)continue;
      e.oldZ=e.z;
      if(this.z<=move.start)continue;
      const dtActive=dt*bound((this.z-move.start)/(this.z-oldZ),0,1);
      const limit=move.start+(e.length??0)*.5+1.1;
      e.z=Math.max(limit,e.z-move.speed*dtActive);
    }
    let aimX=LX[this.targetLane];
    if(q?.active&&q.target){
      const route=q.target,front=railRear(q,route)+railLength(route);
      // Aim ahead by the amount lateral smoothing trails the real slope.
      aimX=exitCenter(railX(route),SURF.padX,(this.z-front+.44)/SURF.exitLength);
      if(!q.route&&this.vy>0&&this.y<RAIL.roof-.12)aimX=Math.min(aimX,3.84);
    }
    const dx=aimX-this.x;
    this.x+=Math.abs(dx)<.001?dx:bound(dx*(1-Math.exp(-18.7*dt)),-dt*17,dt*17);
    this.touchWall();
    this.groundLane=this.lane=laneOf(this.x);
    this.slideTime=Math.max(0,this.slideTime-dt);this.jumpBuffer=Math.max(0,this.jumpBuffer-dt);
    this.rollBuffer=Math.max(0,this.rollBuffer-dt);
    this.coyote=Math.max(0,this.coyote-dt);
    if(flying){
      this.grounded=false;this.vy=0;this.y+=(ROCKET.height-this.y)*Math.min(1,dt*12);
    }else if(!this.grounded){
      const ballistic=Math.max(-29,this.vy-this.jumpGravity*dt);
      // Second-tap flight retains its rising arc. Give a short, capped
      // float only after the first descending tick. Horizontal pace and
      // every collision surface stay live.
      if(this.featherGlideArmed&&ballistic<0){
        this.featherGlideArmed=false;
        this.featherGlideUntil=this.elapsed+POWER.featherGlideSeconds;
      }
      this.vy=this.featherGlideUntil>this.elapsed
        ?Math.max(-POWER.featherGlideFall,Math.min(0,this.vy)-5.8*dt)
        :ballistic;
      this.y+=this.vy*dt;
    }
    const landingVy=this.vy;
    const inQuiz=this.zones.some(q=>q.kind==='quiz'&&this.z>=q.start&&this.z<q.end);
    const ringEnabled=!inQuiz&&!q?.active;
    const stomp=ringEnabled&&this.landRoll&&!wasGrounded&&this.vy<0&&oldY>=WIND_PAD_TOP&&this.y<=WIND_PAD_TOP;
    const sail=ringEnabled&&this.windSail&&wasGrounded&&oldY<.025;
    // Test x/z at the exact feet-plane crossing, not when the input was
    // pressed and not at a later tick where the runner might look aligned.
    const impact=stomp?(oldY-WIND_PAD_TOP)/(oldY-this.y):1;
    const impactX=oldX+(this.x-oldX)*impact,impactZ=oldZ+(this.z-oldZ)*impact;
    const cap=wasGrounded?oldY+.13:Math.max(oldY,this.y)+.045;
    let floor=0,tag:'ground'|'ramp'|'roof'='ground',floorId=-1,rampCrossed=false,physicalRoofUnder=false,support:Entity|undefined,ringPad:Entity|undefined;
    for(const e of this.entities){
      if((stomp||sail)&&this.onRingPad(e,impactX,impactZ))ringPad=e;
      if(e.kind!=='train'&&e.kind!=='ramp')continue;
      if(e.cleared||e.surf&&(!q?.active||!e.surfRail||!(e.surf.endsWith('deck')||e.surf==='exit'&&e.surfRail===q.route)))continue;
      const len=e.length??1,near=e.z-len*.5;
      const train=e.kind==='train';
      // The visible roof is 2.42 m wide. A descending foot inside that
      // surface must land before the slightly wider body hitbox can graze.
      const supportHalfWidth=train||e.surf==='exit'?RAIL.roofHalfWidth:RAIL.rampHalfWidth;
      const t=bound((this.z-near)/len,0,1);
      const floorX=e.endX!==undefined?exitCenter(e.x,e.endX,t):
        train&&e.surfRail&&this.surf?surfRailX(e.surfRail,this.z-this.surf.start):e.x;
      if(this.z<near-.006||this.z>near+len+.006||Math.abs(this.x-floorX)>supportHalfWidth)continue;
      if(e.kind==='train')physicalRoofUnder=true;
      const h=e.surf==='exit'?exitHeight(e.y+RAIL.roof,t):e.y+RAIL.roof*(e.kind==='train'?1:e.variant===2?1-t:t);
      const landingEdge=train&&!wasGrounded&&this.vy<=0&&oldY>=h-ROOF_LAND_GRACE&&this.y<=h+.005;
      // Descending relative to the surface, not necessarily to the ground:
      // on a fast uphill or a slam the next plane can be >7 cm higher than
      // the old feet in one tick. Test the signed crossing of the actual
      // surface, starting at its toe if this tick entered from flat ground.
      let sweptRamp=false;
      if(!train&&!e.surf&&!wasGrounded&&this.y<=h+.005){
        const entered=bound((near-oldZ)/Math.max(.001,this.z-oldZ),0,1);
        const from=bound((oldZ-near)/len,0,1);
        const prior=e.y+RAIL.roof*(e.variant===2?1-from:from);
        const feet=oldY+(this.y-oldY)*entered;
        sweptRamp=feet>=prior-.016 && Math.abs(oldX+(this.x-oldX)*entered-e.x)<=supportHalfWidth+.014;
      }
      if(h>cap&&!landingEdge&&!sweptRamp||h<floor-1e-6)continue;
      rampCrossed=sweptRamp;
      floor=h;tag=e.kind==='train'?'roof':'ramp';floorId=e.id;support=e;
    }
    if(this.airborneFromRoof&&!physicalRoofUnder)this.hadGap=true;
    this.surfaceY=floor;
    if(ringPad&&floor<WIND_PAD_TOP-.03){
      if(sail)this.windSail=false;
      this.bounceRingPad(ringPad,impactZ,dt*(1-impact));
    }else if(wasGrounded&&floor>=oldY-.15){
      this.y=floor;this.vy=0;this.grounded=true;
    }else if(!wasGrounded && this.y<=floor+.005 && (rampCrossed||this.vy<=0 && oldY>=floor-(tag==='roof'?ROOF_LAND_GRACE:.07))){
      this.y=floor;this.vy=0;this.grounded=true;
      if(this.landRoll){
        const duck=this.duckSlide||this.boardRiding;
        this.lowNow(duck?.60:.42,duck);
        if(duck)this.slideTime-=.10;
      }
    }else{
      if(wasGrounded){
        this.grounded=false;this.vy=-.2;this.coyote=.092;
        this.recentlyOnRoof=wasRoof;this.sinceGround=0;
      }else this.sinceGround+=dt;
      if(this.sinceGround>.1)this.recentlyOnRoof=false;
    }
    if(q?.active&&this.grounded){
      const line=support?.surfRail;
      if(line&&support?.surf?.endsWith('deck')&&q.route!==line){
        q.route=line;q.target=line;
        if(line==='red')q.landedAt=this.elapsed;
        else q.transferAt=this.elapsed;
      }else if(!support&&this.y<=.01){
        q.active=false;q.target=null;
        if(q.route){q.departed=true;q.exitAt=this.elapsed;}
      }
    }
    if(!wasGrounded&&this.grounded&&this.boardRiding){
      this.skateLandAt=this.elapsed;
      this.skateLandForce=bound(-landingVy/11,0,1);
    }
    this.onRoof=this.grounded&&tag==='roof';
    this.surface=this.grounded?tag:'air';
    if(this.onRoof && (!wasRoof||floorId!==this.lastRoofId)){
      if(floorId!==this.lastRoofId){
        this.roofs++;this.roofLandedAt=this.elapsed;
        if(this.airborneFromRoof&&this.hadGap)this.roofGapCrossings++;
      }
      this.lastRoofId=floorId;
    }
    if(this.grounded){
      this.clearFeatherGlide();
      this.jumpGravity=RAIL.gravity;
      this.recentlyOnRoof=this.onRoof;this.sinceGround=0;this.airborneFromRoof=false;this.hadGap=false;
    }
    this.attemptSurfLaunch();
    if(this.jumpBuffer>0&&this.grounded)this.jumpNow(false,true);
    if(this.grounded&&this.slideTime<=0&&this.rollBuffer>0)this.lowNow(.42);
    this.sliding=this.slideTime>0||this.landRoll;
    this.rollProgress=this.grounded&&this.slideTime>0&&!this.duckSlide?bound(1-this.slideTime/this.slideLength,0,1):null;
    const head=this.y+(this.sliding?.80:1.59);
    const x1=this.x,y1=this.y,descending=y1<oldY-.001||this.vy<-.35;
    const lead=1.48+Math.min(.63,this.speed*.024);
    const tail=1.62+Math.min(.65,this.speed*.027)+(descending?.20:0);
    const foot=descending?Math.min(1.28,.99+.016*Math.max(0,-this.vy)):.44;
    const reach=this.sliding?1.28:1.96;
    const magnet=this.magnetUntil>this.elapsed, wordMagnet=magnet&&this.wordMagnetUntil>this.elapsed;
    const attraction=wordMagnet?POWER.wordAttractionDistance:POWER.attractionDistance;
    for(let i=this.entities.length-1;i>=0;i--){
      const e=this.entities[i] as Live,len=e.length??0,near=e.z-len*.5,far=e.z+len*.5;
      if(e.cleared){this.removeAt(i);continue}
      if(e.surf){
        if(q&&this.z>q.end+35)this.removeAt(i);
        continue; // Surf sidings are outside the ground lane; only deck/support interacts.
      }
      if(e.id===q?.letterId){
        if(q.letterAwarded||this.z>q.end||this.lettersCollected>=this.letterTarget){
          q.letterId=0;this.removeAt(i);
        }else if(q.route==='slow'&&q.active&&e.variant===this.lettersCollected&&
          sweptPickup(e,oldX,oldY,oldZ,x1,y1,this.z,1.12,lead,tail,foot,reach)){
          q.letterAwarded=true;q.letterId=0;
          this.lastLetter={index:this.lettersCollected++,serial:++this.letterSerial,at:this.elapsed};
          this.removeAt(i);
        }
        continue;
      }
      if(far<this.z-16){this.removeAt(i);continue;}
      if(e.kind==='hurdle'&&e.variant===8&&!inQuiz){
        const plateZ=e.z-6;
        const onPlate=Math.abs(this.x-e.x)<1.05&&this.grounded&&this.y<.2&&this.slideTime>0;
        if(oldZ<plateZ+1&&this.z>=plateZ-1&&onPlate){
          e.kind='coin';e.variant=0;e.y=.94;
          if(++this.switchOpens===1&&this.windClears>0)this.coins+=RAIL_CHALLENGE_BONUS;
        }
      }
      if(e.kind==='hurdle'&&e.variant===9&&!inQuiz)this.awardWindRing(e,oldX,oldY,oldZ);
      if(e.kind==='coin'){
        if(e.variant===ROCKET_COIN_VARIANT&&!flying){this.removeAt(i);continue;}
        if((e.appearsAt!==undefined&&this.z<e.appearsAt)||(inQuiz&&e.variant!==2&&e.variant!==ROCKET_COIN_VARIANT))continue;
        const dz=e.z-this.z;
        if(magnet && e.variant!==WIND_COIN_VARIANT && e.variant!==ROCKET_COIN_VARIANT && dz>-.58 && dz<=attraction &&
          Math.abs(e.x-x1)<6.2 && Math.abs(e.y-y1-.93)<3.65){
          const pull=1-Math.exp(-(wordMagnet?22:13)*dt);
          e.x+=(x1-e.x)*pull;e.y+=(y1+.73-e.y)*pull;
          e.z-=Math.min(Math.max(0,dz)*pull*(wordMagnet?.46:.23),(wordMagnet?10:3.5)*dt);
        }
        // 1.12 m < the 1.30 m lane half-width, so no passive adjacent pickup.
        if(sweptPickup(e,oldX,oldY,oldZ,x1,y1,this.z,1.12,lead,tail,foot,reach)){
          this.coins+=this.doubleUntil>this.elapsed?2:1;this.coinPicks++;
          if(this.mintStamp&&this.slideTime>0){
            this.mintStamp=false;
            this.coins+=5;
          }
          this.lastCoinTime=this.elapsed;this.removeAt(i);
        }
        continue;
      }
      if(e.kind==='letter'){
        if(e.z<this.z-3.1){if(e.id===this.activeLetter)this.activeLetter=0;this.removeAt(i);continue;}
        if((!e.appearsAt||this.z>=e.appearsAt)&&e.variant===this.lettersCollected&&
          this.lettersCollected<this.letterTarget&&
          sweptPickup(e,oldX,oldY,oldZ,x1,y1,this.z,1.12,lead,tail,foot,reach)){
          this.lastLetter={index:this.lettersCollected++,serial:++this.letterSerial,at:this.elapsed};
          if(e.id===this.activeLetter)this.activeLetter=0;
          this.removeAt(i);
        }
        continue;
      }
      if(e.kind==='power'){
        if(e.appearsAt!==undefined&&this.z<e.appearsAt)continue;
        if(Math.abs(e.z-this.z)<=1.0 && Math.abs(e.x-this.x)<.81 && e.y>=this.y-.10 && e.y<=head+.25){
          this.collectPower(e);this.removeAt(i);
        }
        continue;
      }
      if(flying||e.hit||e.kind==='gate'||e.kind==='sign'||e.kind==='ramp')continue;
      const prevCenter=e.oldZ??e.z,prevNear=prevCenter-len*.5,prevFar=prevCenter+len*.5;
      if(this.z+.22<near||oldZ-.20>Math.max(far,prevFar)){e.contacting=false;continue;}
      const ax=Math.abs(this.x-e.x);
      if(ax>=1.255){e.contacting=false;continue;}
      if(e.kind==='train'){
        if(this.y>=e.y+RAIL.roof-.105){e.contacting=false;continue;}
        if(e.contacting){this.escapeLane(e);this.groundLane=this.lane=laneOf(this.x);continue;}
        e.contacting=true;
        const front=oldZ<=prevNear+.39 && this.z+.22>=near;
        if(this.teacherChasing&&this.catchOrShield()){
          if(this.dead)break;
          continue;
        }
        if(front&&ax<=.85&&this.invulnerable<=0){
          if(this.breakBoard())continue;
          if(!this.shield){this.dead=true;this.lastHit='train';this.lastHitTime=this.elapsed;break;}
          this.breakShield();
          continue;
        }
        // Register each distinct train only once; the flank must not be its
        // own 'second collision' across two physics ticks.
        this.scrape('graze');if(e.cleared)continue;
        this.escapeLane(e);
        this.groundLane=this.lane=laneOf(this.x);
      } else {
        if(e.kind==='hurdle'&&this.y>=e.y+RAIL.hurdle-.07)continue;
        if(e.kind==='bar'&&(head<=e.y+RAIL.barBottom+.015||this.y>2.15))continue;
        this.scrape(e.kind);e.hit=true;if(this.dead)break;
      }
    }
    if(this.dead)this.clearFeatherGlide();
    while(this.phaseSection+1<this.sections.length && this.z>=this.sections[this.phaseSection+1].start)this.phaseSection++;
    this.segmentIndex=this.sections[this.phaseSection]?.id??0;
    // Bounded history and object counts even on an hours-long run.
    if(this.phaseSection>12){this.sections.splice(0,this.phaseSection-2);this.phaseSection=2;}
    while(this.zones.length>0 && this.zones[0].end<this.z-20)this.zones.shift();
    while(this.letterSlots.length&&this.letterSlots[0].z<this.z-6)this.letterSlots.shift();
    if(!this.dead){this.extend();this.placeLetter();}
  }
}

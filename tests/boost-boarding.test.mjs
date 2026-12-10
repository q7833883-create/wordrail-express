// Genuine jump inputs against isolated copies of the real train entity; keep
// cruise speed stable without involving a particular procedural section.
import assert from 'node:assert/strict';
import {POWER, RAIL, Runner} from '../src/runner.ts';

const dt=RAIL.tick, results=[];
function fresh(pace){
 const r=new Runner(721041,false);
 r.entities=[];r.zones=[];r.sections=[];
 r.z=pace==='top'?3500:190;
 r.speed=pace==='top'?RAIL.maxSpeed:14.9;
 // Suspend only procedural generation so these scenarios exercise the chosen
 // hazard. The live simulation's acceleration and collision loops run as-is.
 r.nextEnd=r.z+500;
 return r;
}
function equip(r,kind){
 if(kind==='spring'){
  r.entities.push({id:-1,kind:'power',x:0,y:.95,z:r.z+1.4,length:0,variant:4});
  for(let i=0;i<24;i++)r.step(dt);
  assert(r.springUntil>r.elapsed&&r.y===0&&r.lastPower?.kind==='spring');
 }else if(kind==='feather'){
  r.grantStudyPrize(2);assert(r.featherTicket);
 }
}
function train(r,gap,length,incoming=false,y=0){
 const e={id:-2,kind:'train',x:0,y,z:r.z+gap+length*.5,length};
 if(incoming)e.incoming={speed:14,start:r.z-14,initialZ:e.z};
 r.entities.push(e);
 return e;
}
function launch(r,kind,taps=0){
 r.action('jump');
 if(kind==='feather'){
  for(let i=0;i<taps&&!r.dead;i++)r.step(dt);
  if(!r.dead){r.action('jump');assert(!r.featherTicket);}
 }
}
function board(pace,kind,gap,taps,length){
 const r=fresh(pace);equip(r,kind);
 const car=train(r,gap,length),nose=car.z-length*.5;
 launch(r,kind,taps);
 let peak=r.y,contact,land;
 for(let i=0;i<240&&!r.dead&&r.z<nose+length+.3;i++){
  r.step(dt);peak=Math.max(peak,r.y);
  if(contact===undefined&&r.z>=nose-.22)contact=r.y;
  assert(!r.featherGliding,'no drift past an explicitly planned car landing');
  if(r.onRoof){
   land=r.z-nose;
   assert.equal(r.roofs,1);assert.equal(r.lastHit,'');assert(!r.teacherChasing);
   assert(Math.abs(r.y-RAIL.roof)<1e-7&&r.vy===0);
   for(let j=0;j<8;j++)r.step(dt);
   assert(r.onRoof,'stays on real support under ongoing physics');
   break;
  }
 }
 assert(!r.dead&&land>0&&land<length-1&&contact>=RAIL.roof,
  JSON.stringify({pace,kind,gap,taps,length,dead:r.dead,contact,land,y:r.y,peak}));
 results.push({pace,kind,gap,car:length,landing:+land.toFixed(2),peak:+peak.toFixed(2)});
}
for(const pace of ['ordinary','top'])for(const length of [9,15,21]){
 for(const gap of [5.3,7,9.5,12.6])board(pace,'spring',gap,0,length);
 for(const [gap,taps] of [[6,3],[7.5,0],[9.6,15],[12.8,22]])board(pace,'feather',gap,taps,length);
}
for(const pace of ['ordinary','top'])for(const kind of ['normal','spring','feather']){
 for(const mode of ['too-late','oncoming']){
  const r=fresh(pace);equip(r,kind);
  train(r,mode==='oncoming'?4.8:1.65,10,mode==='oncoming');
  if(mode==='too-late')r.entities.push({id:-3,kind:'train',x:0,y:0,z:r.z+17.4,length:9.5});
  launch(r,kind,mode==='oncoming'?3:0);
  for(let i=0;i<80&&!r.dead;i++)r.step(dt);
  assert(r.dead&&r.lastHit==='train'&&r.roofs===0&&!r.featherGliding,JSON.stringify({pace,kind,mode,y:r.y}));
 }
}
// An oncoming car still collides at its front below roof height. Once the
// player clears the front, its moving deck is a real landing surface.
for(const [pace,gap] of [['ordinary',18],['top',24]]){
 const r=fresh(pace);equip(r,'spring');
 const car=train(r,gap,16,true);
 launch(r,'spring');
 let clearedFront=false,landed=false;
 for(let i=0;i<180&&!r.dead;i++){
  r.step(dt);
  if(!clearedFront&&r.z>=car.z-8){
   assert(r.y>=RAIL.roof,'feet cleared the moving front');
   clearedFront=true;
  }
  if(r.onRoof){
   assert(clearedFront&&r.y===RAIL.roof&&r.vy===0);
   assert(r.z>=car.z-8&&r.z<=car.z+8);
   landed=true;
  }
  if(r.z>car.z+9)break;
 }
 assert(clearedFront&&landed&&r.roofs===1&&!r.dead);
 assert(!r.onRoof&&r.lastHit===''&&!r.teacherChasing);
}
function airborne(r,n=180){
 let peak=r.y;
 for(let i=0;i<n&&!r.dead&&!r.grounded;i++){r.step(dt);peak=Math.max(peak,r.y);}
 return peak;
}
const sprung=fresh('ordinary'),normal=fresh('ordinary');
equip(sprung,'spring');normal.action('jump');sprung.action('jump');
const ordinaryPeak=airborne(normal),shoePeak=airborne(sprung);
assert(ordinaryPeak>2.13&&ordinaryPeak<2.20&&shoePeak>3.58&&shoePeak-ordinaryPeak>1.38);
const saved=fresh('ordinary');equip(saved,'feather');saved.action('jump');
let priorDescent=false;
for(let i=0;i<120&&!saved.grounded;i++){
 saved.step(dt);if(saved.vy<0)priorDescent=true;
 assert(!saved.featherGliding&&saved.featherGlideUntil===0);
}
assert(priorDescent&&saved.featherTicket,'a first jump never spends the ticket or floats');
function featherAir(){
 const r=fresh('top');
 equip(r,'feather');launch(r,'feather',16);
 const t0=r.elapsed,y=r.y,v=r.vy-.5*RAIL.gravity*dt;
 const ballisticLanding=(v+Math.sqrt(v*v+2*RAIL.gravity*y))/RAIL.gravity;
 let rose=false;
 while(r.elapsed<t0+1&&!r.featherGliding){
  if(r.vy>0)rose=true;
  assert.equal(r.featherGlideUntil,0);r.step(dt);
 }
 assert(rose&&r.featherGliding&&r.vy<0&&!r.grounded);
 assert(Math.abs(r.featherGlideUntil-r.elapsed-POWER.featherGlideSeconds)<.008);
 return {r,t0,ballisticLanding};
}
const f=featherAir();
let glideTicks=0;
while(!f.r.grounded&&!f.r.dead&&f.r.elapsed<f.t0+3){
 if(f.r.featherGliding){
  glideTicks++;assert(f.r.vy<0&&f.r.vy>=-POWER.featherGlideFall-.001);
 }
 f.r.step(dt);
}
assert(f.r.grounded&&!f.r.dead&&f.r.featherGlideUntil===0&&glideTicks*dt>.78);
assert(f.r.elapsed-f.t0>f.ballisticLanding+.42,'the effect prolongs real air time');
const cut=featherAir().r;
cut.action('slide');
assert(!cut.featherGliding&&cut.featherGlideUntil===0&&cut.vy<=-15.5);
airborne(cut,70);assert(cut.grounded&&cut.rollProgress!==null);
const crash=featherAir().r;
train(crash,3.4,11,false,4); // Elevated side fixture with a true collision surface.
airborne(crash,40);
assert(crash.dead&&crash.lastHit==='train'&&!crash.featherGliding&&crash.featherGlideUntil===0);
assert(crash.revive()&&!crash.featherGliding&&crash.featherGlideUntil===0);
console.log('PASS: '+results.length+' real powered boarding arcs at 14.9/25 m/s, 9–21 m cars, and still-fatal late/oncoming/ordinary attempts.');
console.log(`PASS: ordinary apex ${ordinaryPeak.toFixed(2)}m, spring apex ${shoePeak.toFixed(2)}m; Wind Feather glides on second-tap descent only, adds real airtime, cancels on down/landing/death/revive, and does not overshoot the roof.`);

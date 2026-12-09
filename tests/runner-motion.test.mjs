import assert from 'node:assert/strict';
import {RAIL,Runner} from '../src/runner.ts';
import {runCadence,runLeg,wingFrame,wingPoint,wakePoints,WING_FACES} from '../src/world-assets/runner-motion.ts';

assert(runCadence(25)>runCadence(10));
for(const reduced of [false,true])for(const pace of [7.4,14,25]){
 let top=0;
 for(let i=0;i<240;i++){
  const phase=i*Math.PI/120,pair=[runLeg(phase,0,pace,reduced),runLeg(phase,1,pace,reduced)];
  assert(pair.filter(x=>x.stance).length<=1);
  for(const leg of pair){
   assert(Object.values(leg).every(v=>typeof v==='boolean'||Number.isFinite(v)));
   top=Math.max(top,leg.lift);
   if(leg.stance){
    const sole=leg.footY-.132*Math.cos(leg.pitch)-Math.sin(leg.pitch)*(leg.pitch>0?.122:-.239);
    assert(Math.abs(sole)<.003,'heel or toe follows the floor through stance');
   }
  }
 }
 assert(top>.22,'the swing lifts the foot away from the track');
}
function fresh(){
 const r=new Runner(721041,false);r.entities=[];r.zones=[];r.sections=[];r.nextEnd=500;
 return r;
}
for(const cancel of [false,true]){
 const r=fresh(),dt=RAIL.tick;r.grantStudyPrize(2);
 assert.equal(wingFrame(r,false),null);
 r.action('jump');for(let k=0;k<14;k++)r.step(dt);
 assert(r.featherTicket);assert.equal(wingFrame(r,false),null);
 r.action('jump');assert.equal(wingFrame(r,false).open,0);
 for(let k=0;k<31;k++)r.step(dt);
 const f=wingFrame(r,false);assert.equal(f.open,1);
 assert.equal(wingFrame(r,true).wake,0);assert.equal(wingFrame(r,false,true),null);
 assert.deepEqual(f,wingFrame(r,false),'pause freezes simulation-time animation');
 assert(WING_FACES.length>160&&WING_FACES.length<250);
 const a=wingPoint([1.66,.17,.20],-1,f),b=wingPoint([1.66,.17,.20],1,f);
 assert(b[0]-a[0]>3&&Math.abs(b[0]+a[0])<1e-6);
 let sparks=0;wakePoints(f,0,r.y,r.speed,()=>sparks++);assert(sparks>=6&&sparks<=10);
 while(!r.featherGliding&&!r.grounded)r.step(dt);
 assert(r.featherGliding);
 if(cancel)r.action('slide');else while(!r.grounded)r.step(dt);
 const fold=wingFrame(r,false);assert(fold&&fold.wake===0);
 for(let k=0;k<12;k++)r.step(dt);
 assert(wingFrame(r,false).open<.70);
 for(let k=0;k<18;k++)r.step(dt);
 assert.equal(wingFrame(r,false),null);
}
console.log('PASS: heel/toe ground contact, running recovery, second-tap wings, glide, fold on cancel/landing, frozen clocks and reduced-motion wake.');

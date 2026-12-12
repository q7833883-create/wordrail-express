import assert from 'node:assert/strict';
import {RAIL,Runner} from '../src/runner.ts';
import {TeacherTrack} from '../src/world-assets/cinematics.ts';

function scenario(pace,lane,length=10,incoming=false,ramp=true){
 const r=new Runner(721041,false),base=pace===25?3500:190,nose=base+19,x=lane*RAIL.lane;
 r.z=base;r.speed=pace;r.x=x;r.targetLane=lane+1;
 r.entities=[{id:-452,kind:'train',x,y:0,z:nose+10.5,length:21}];r.sections=[];r.zones=[];r.nextEnd=base+500;
 if(incoming)r.entities[0].incoming={speed:7,start:nose-5,initialZ:r.entities[0].z};
 if(ramp)r.entities.unshift({id:-451,kind:'ramp',x,y:0,z:nose-length/2,length});
 return {r,nose,toe:nose-length};
}
let paths=0;
for(const hz of [15,30,60,120])for(const pace of [14.9,25])for(const lane of [-1,0,1]){
 for(const [move,offset,slamAfter] of [
  ['walk',0,0],['jump',-2.75,0],['jump',-1.25,0],['jump',.25,0],['jump',2.5,0],['jump',6,0],
  ['slam',-2,.12],['slam',.25,.06],['slam',2.5,.19],['slam',4,.12],['slam',7,.06]
 ]){
  const {r,nose,toe}=scenario(pace,lane);
  let jumped=-1,slammed=false,onSlope=false,roof=false;
  for(let i=0;i<hz*5&&!r.dead&&r.z<nose+21;i++){
   if(jumped<0&&move!=='walk'&&r.z>=toe+offset){r.action('jump');jumped=r.elapsed;}
   if(move==='slam'&&jumped>=0&&!slammed&&r.elapsed-jumped>=slamAfter){r.action('slide');slammed=true;}
   r.step(1/hz);onSlope||=r.surface==='ramp';roof||=r.onRoof;
  }
  assert(!r.dead&&onSlope&&roof,JSON.stringify({hz,pace,lane,move,offset,slamAfter,onSlope,roof,y:r.y,hit:r.lastHit}));
  assert.equal(slammed,move==='slam');paths++;
 }
}
for(const [incoming,ramp] of [[false,false],[true,true]]){
 const {r}=scenario(25,0,10,incoming,ramp);
 for(let i=0;i<420&&!r.dead;i++)r.step(RAIL.tick);
 assert.equal(r.lastHit,'train','unprotected train fronts remain solid');
}

const track=new TeacherTrack(),lane=x=>Math.abs(x)<=1.3?1:x<0?0:2;
const teacher={speed:18,x:0,elapsed:1,teacherUntil:6,teacherVisible:true,dead:false,stumble:0,surfaceY:0,lastHit:''};
for(const x of [0, .1, .46,1.25,1.31,1.43,2.55,2.6,2.24,1.29,.2,-.65,-1.31,-2.6]){
 teacher.x=x;teacher.elapsed+=.017;
 const pose=track.sample(teacher,false,true);
 assert.equal(lane(pose.x),lane(x));assert(Math.abs(pose.x-x)<=.340001);assert(pose.z>=2.5);
}
teacher.elapsed=180;teacher.teacherUntil=185;
track.sample(teacher,false,true);
for(const speed of [8,10,14,18,22]){
 const before=track.stride;
 teacher.speed=speed;teacher.elapsed+=1/60;
 assert(track.sample(teacher,false,true));
 const step=(track.stride-before+2*Math.PI)%(2*Math.PI);
 assert(Math.abs(step-(10.4+speed*.16)/60)<1e-8);
 const paused=track.stride;track.sample(teacher,false,true);assert.equal(track.stride,paused);
}
teacher.dead=true;teacher.lastHit='caught';
assert.equal(lane(track.sample(teacher,false,true).x),lane(teacher.x));
console.log(`PASS: ${paths} ordinary, jump and stomp ramp approaches across 3 lanes, 2 paces and 4 update rates; bare/oncoming trains still collide; teacher follows the same rail during switches.`);

for(const [z,action] of [[0,'revive'],[40,'revive'],[55,'shield'],[55,'board']]){
 const r=new Runner(721041,true);
 const pairs=r.entities.filter(e=>e.deckId!==undefined&&e.z<95);
 assert.deepEqual(pairs.map(e=>e.rampEnd),[undefined,-1,1,undefined]);
 assert.equal(pairs[0].deckId,pairs[1].deckId);
 assert.equal(pairs[2].deckId,pairs[3].deckId);
 assert.notEqual(pairs[1].deckId,pairs[2].deckId);
 r.z=z;
 if(action==='revive'){r.dead=true;r.revive()}else r.clearTrack(action);
 const alive=pairs.filter(e=>r.entities.includes(e)&&!e.cleared);
 assert.deepEqual(alive,z===0?pairs.slice(2):[]);
}

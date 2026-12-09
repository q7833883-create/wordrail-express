import assert from 'node:assert/strict';
import {Runner,RAIL,BOARD_SECONDS} from '../src/runner.ts';
import {FIRST_DRIVE,firstDriveCue,firstDriveEnd,firstGateEnd,firstGateLine} from '../src/onboarding.ts';

const endAt=(r,z,hz=120)=>{
 for(let n=0;n<120*30&&r.z<z&&!r.dead;n++)r.step(1/hz);
 assert(r.z>=z,'still running at '+z);
};
for(const hz of [120,60,15]){
 const r=new Runner(721041,false,false,true),q=r.zones[0];
 assert(r.beginner&&r.beginnerQuiet&&r.speed<RAIL.startSpeed*.72);
 assert.equal(q.start,FIRST_DRIVE.firstGate);
 assert.equal(q.end,firstGateEnd);
 assert(!r.entities.some(e=>['power','letter','train','ramp'].includes(e.kind)&&e.z<=q.end));
 assert.equal(r.entities.filter(e=>e.kind==='hurdle'&&e.z<q.start).length,1);
 assert.equal(firstDriveCue(0),'move');
 endAt(r,4,hz);r.action('right');
 endAt(r,32.6,hz);
 assert.equal(r.lane,2);assert.equal(firstDriveCue(r.z),'jump');
 r.action('jump');
 endAt(r,FIRST_DRIVE.jumpCenter,hz);assert(r.y>RAIL.hurdle);
 endAt(r,50,hz);assert(!r.stumble);
 r.action('left');
 endAt(r,q.reveal,hz);assert.equal(firstDriveCue(r.z),'answer');const began=r.elapsed;
 endAt(r,q.line,hz);assert(r.elapsed-began>=4);
 assert(r.z>=firstGateLine&&r.powerPickups===0&&r.teacherPursuits===0);
 endAt(r,firstGateEnd+FIRST_DRIVE.firstPickup,hz);
 assert.equal(r.lastPower?.kind,'magnet');
 assert(!r.dead&&r.lettersCollected===0);
 endAt(r,firstDriveEnd+3,hz);assert(!r.beginnerQuiet&&r.speed>FIRST_DRIVE.learningSpeed);
}
const novice=new Runner(12,false,false,true);
novice.action('right');endAt(novice,25);novice.action('right'); // bump the outer wall.
endAt(novice,firstGateLine);assert(!novice.dead&&novice.teacherPursuits===0,'a missed learner hop and wall tap never cause an early pursuit');
const classic=new Runner(721041,false),surf=new Runner(721041,true,true,true);
assert.equal(classic.speed,RAIL.startSpeed);assert.equal(classic.zones[0].start,98);
assert(!surf.beginner&&surf.surf&&surf.zones[0].start===98);

function boardFixture(){
 const r=new Runner(721041);
 r.entities.splice(0,r.entities.length,
  {id:-1,kind:'power',x:0,z:5,y:.95,variant:5,length:0},
  {id:-2,kind:'train',x:0,z:27,y:0,variant:0,length:8});
 return r;
}
{
 const r=boardFixture();r.shield=true;
 endAt(r,6);assert(r.boardRiding&&r.lastPower?.kind==='board');const timer=r.boardUntil-r.elapsed;
 assert(timer>BOARD_SECONDS-.3&&timer<=BOARD_SECONDS);
 const t=r.elapsed;r.step(0);assert.equal(r.elapsed,t);assert.equal(r.boardUntil-r.elapsed,timer);
 endAt(r,25);assert(!r.dead&&!r.boardRiding&&r.lastPower?.kind==='board'&&r.lastPower.event==='used');
 assert(r.shield,'slide board is used before a separate shield');
}
{
 const r=boardFixture();r.entities.pop();
 endAt(r,7);
 for(let n=0;n<1500&&!r.dead;n++)r.step(1/120);
 assert(!r.boardRiding&&r.lastPower?.event==='pickup','expires without an artificial collision');
}
console.log('PASS: three fixed frame rates, one cue at a time, four-second first gate, no early powers, original trial, board pickup and one impact.');

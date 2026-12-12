// Run with Node 24+ (native type stripping); no DOM or downloaded dependencies.
import assert from 'node:assert/strict';
import { Runner, RAIL, POWER, CHASE, ROCKET, ROCKET_COIN_VARIANT, safeExitMask,runScore } from '../src/runner.ts';
assert.equal(runScore(250.9,30,0,0),0);
assert.equal(runScore(250.9,30,2,4),200);
assert.equal(runScore(250.9,30,2,3),266);
assert.equal(runScore(250.9,30,4,4),400);
let count=0;
const check=(desc,fn)=>{fn();console.log('✓ '+desc);count++};
const t=1/120;
function stepTo(r,z,play){
  let guard=0;
  while(!r.dead&&r.z<z&&guard++<z*65+1000){play?.(r);r.step(t)}
}
function go(r,l){
  while(r.targetLane<l)r.action('right');
  while(r.targetLane>l)r.action('left');
}
check('At most one lane per input; rapid successive inputs span both lanes and clamp at the edge',()=>{
 const r=new Runner(0);go(r,0);stepTo(r,4);assert.equal(r.lane,0);
 r.action('right');r.action('right');r.action('right');assert.equal(r.targetLane,2);
 assert.equal(r.lane,0);for(let i=0;i<54;i++)r.step(t);assert.equal(r.lane,2);assert(r.x>2.53);
});
check('Integrating 30/60/120 Hz display updates produces the same simulation',()=>{
 const arr=[30,60,120].map(hz=>{const r=new Runner(42);for(let i=0;i<hz*6;i++)r.step(1/hz);return [r.z,r.y,r.coins,r.speed,r.stumble]});
 assert.deepEqual(arr[0],arr[1]);assert.deepEqual(arr[0],arr[2]);
});
check('Fast-fall changes lanes in midair, tucks without rotation, then begins a real monotonic ground tumble',()=>{
 const r=new Runner(12);r.action('jump');for(let i=0;i<25;i++)r.step(t);
 assert(r.y>.9&&r.y<2.4);r.action('left');r.action('slide');
 assert(r.sliding&&!r.grounded&&r.rollProgress===null);
 while(!r.grounded){assert.equal(r.rollProgress,null);r.step(t)}
 assert(r.grounded&&r.sliding&&r.rollProgress===0);
 for(let i=0;i<18;i++)r.step(t);
 assert(r.lane===0&&r.rollProgress>.34&&r.rollProgress<.37);
 let last=r.rollProgress;for(let i=0;i<22;i++){r.step(t);assert(r.rollProgress===null||r.rollProgress>last);last=r.rollProgress}
 let completed=false;for(let i=0;i<40;i++){r.step(t);if(!r.sliding){completed=true;break}}
 assert(completed&&!r.sliding);
 assert.equal(r.rollProgress,null);
 r.action('slide');assert(r.rollProgress===null||r.rollProgress===0);
 for(let i=0;i<14;i++)r.step(t);assert(r.rollProgress>.25);
 r.action('slide');assert(r.rollProgress>.25,'mid-roll swipe must not snap the animation back');
 for(let i=0;i<46;i++)r.step(t);r.action('slide');
 for(let i=0;i<8;i++)r.step(t);assert(r.sliding&&r.rollProgress>=0&&r.rollProgress<.20);
});
check('An opening right swipe and a real timed jump climb 2 roofs, clear the gap and descend',()=>{
 let r=new Runner(721041,true),jumped=false,heights=[];
 stepTo(r,99,u=>{if(u.z>=10)go(u,2);if(u.z>=53&&!jumped){u.action('jump');jumped=true;}if(u.z>55.7&&u.z<60.2)heights.push(u.y)});
 assert(!r.dead);assert.equal(r.roofs,2);assert.equal(r.roofGapCrossings,1);
 assert(heights.length>10&&Math.min(...heights)>RAIL.roof+.4);assert.equal(r.y,0);assert.equal(r.surface,'ground');assert(r.coins>=15);
});
check('Going straight into a carriage is fatal; missing the roof jump cannot phase through its next carriage',()=>{
 const a=new Runner(3,true);go(a,0);stepTo(a,55);assert(a.dead&&a.z<27&&a.lastHit==='train');
 const b=new Runner(3,true);go(b,2);stepTo(b,77);assert(b.dead&&b.z>58&&b.z<61);
});
check('A ground hurdle causes a nonfatal stumble; a well-timed jump avoids it',()=>{
 const a=new Runner(8,true);stepTo(a,32);assert(a.stumble>0&&!a.dead&&a.lastHit==='hurdle');
 const b=new Runner(8,true);stepTo(b,28);b.action('jump');stepTo(b,34);assert(b.stumble===0&&!b.dead);
});
check('Grazing the flank redirects the runner into a neighboring lane',()=>{
 const r=new Runner(8,true);stepTo(r,27.6);r.action('jump');stepTo(r,38.2);r.action('left');stepTo(r,40.7);assert(!r.dead&&r.lastHit==='graze'&&r.stumble>0);assert(r.targetLane!==0);
});
check('Rolling under a low beam works; a standing runner clips the beam',()=>{
 for(const roll of [true,false]){
  const a=new Runner(801,true);go(a,2);stepTo(a,51.7);a.action('jump');stepTo(a,110);
  const beam=a.entities.find(e=>e.kind==='bar'&&Math.abs(e.x-RAIL.lane)<.1);assert(beam);
  stepTo(a,beam.z-3.2);if(roll)a.action('slide');stepTo(a,beam.z+2.2);
  assert(!a.dead&& (roll ? a.lastHit!=='bar' : a.lastHit==='bar'));
 }
});
check('A running/paused simulation never advances on zero, negative or non-finite delta',()=>{
 const r=new Runner(1);stepTo(r,9);const state=[r.x,r.y,r.z,r.elapsed,r.coins,JSON.stringify(r.zones)];
 for(let i=0;i<200;i++)for(const dt of [0,-1,NaN,Infinity])r.step(dt);
 assert.deepEqual([r.x,r.y,r.z,r.elapsed,r.coins,JSON.stringify(r.zones)],state);
});
check('Seeded ordinary routes repeat like-for-like; fixed practice ignores random seed',()=>{
 const route=(seed,training)=>{const r=new Runner(seed,training);stepTo(r,120);return JSON.stringify(r.sections.map(s=>[s.name,s.start,s.end]))+JSON.stringify(r.entities.filter(e=>e.kind==='train'||e.kind==='power').map(e=>[e.x,e.z,e.variant]))};
 assert.equal(route(2,false),route(2,false));assert.notEqual(route(2,false),route(5823,false));assert.equal(route(2,true),route(5823,true));
});
check('The seam validator rejects an impassable three-train wall and certifies a required low jump as an optional ground route',()=>{
 const wall=[0,1,2].map(lane=>({kind:'train',lane,from:26,to:44,variant:0}));
 assert.equal(safeExitMask({length:75,solids:wall},7),0);assert.equal(safeExitMask({length:75,solids:[]},0),0);
 const hop=[...wall.slice(0,2),{kind:'hurdle',lane:2,from:30,to:30.85,variant:0}];assert(safeExitMask({length:75,solids:hop},7));
});
check('First choices before 8.3 s, no quiz collectibles, still a late two-lane answer',()=>{
 const r=new Runner(721041,true);assert.equal(r.speed,RAIL.startSpeed);
 const q=r.zones[0];assert.equal(q.kind,'quiz');
 stepTo(r,q.start);assert(r.elapsed<8);
 const zoneEntities=r.entities.filter(e=>e.z>q.start&&e.z<q.end);
 assert.deepEqual(zoneEntities.map(e=>e.kind),['gate']);
 stepTo(r,q.reveal);assert(r.elapsed<8.3);
 const revealAt=r.elapsed;
 go(r,0);stepTo(r,q.line-7);assert.equal(r.lane,0);go(r,2);stepTo(r,q.line+.02);
 assert.equal(r.lane,2);assert(r.elapsed-revealAt>=2.64&&r.elapsed-revealAt<=2.80);
 const before=r.coins;assert.equal(r.spawnReward(2,7),7);stepTo(r,q.end-.02);
 assert(r.coins>=before+7);
 const magnet=r.entities.find(e=>e.kind==='power'&&e.variant===0);assert(magnet);
 assert(magnet.z>q.end&&magnet.appearsAt>q.line);
 const q1=r.zones.find(z=>z.id===1);assert(q1);
 stepTo(r,q1.start);assert(!r.dead&&r.elapsed<14.7&&r.segmentIndex===4);
 go(r,0);const q2=r.zones.find(z=>z.id===2);assert(q2);
 stepTo(r,q2.start);assert(!r.dead&&r.elapsed<21.6&&r.segmentIndex===7);
 for(const z of r.zones)assert.equal(z.kind,'quiz');
});
// Isolate one physics event from the long seeded route without altering runner
// position, speed or the public input path.
function fixture(entities){
 const r=new Runner(721041,true);
 r.entities.splice(0,r.entities.length,...entities.map((e,i)=>({id:-1-i,x:0,y:.93,length:0,variant:0,...e})));
 return r;
}
function advance(r,seconds){for(let n=Math.round(seconds/t);n>0&&!r.dead;n--)r.step(t);}
function singleHurdle(variant,x=0){
 return fixture([{kind:'hurdle',x,y:0,z:18,length:.88,variant}]);
}
function slamPad(r,ring){
 stepTo(r,ring-11);r.action('jump');
 stepTo(r,ring-7.1);r.action('slide');
 stepTo(r,ring-4.8);
}
check('Only rolling on the plate opens the gate, even with either magnet',()=>{
 const rolled=singleHurdle(8);
 stepTo(rolled,10.5);rolled.action('slide');stepTo(rolled,20);
 assert.equal(rolled.coinPicks,1);assert.equal(rolled.lastHit,'');
 const remote=singleHurdle(8,RAIL.lane);
 remote.entities.push({id:-20,kind:'power',x:0,y:.95,z:4,variant:0});
 stepTo(remote,20);
 assert.equal(remote.lane,1);assert.equal(remote.coinPicks,0);assert.equal(remote.switchOpens,0);
 for(const word of [false,true]){
  const upright=singleHurdle(8),sliding=singleHurdle(8);
  for(const r of [upright,sliding]){r.magnetUntil=30;if(word)r.wordMagnetUntil=30;stepTo(r,10.5)}
  sliding.action('slide');stepTo(sliding,20);stepTo(upright,20);
  assert.equal(upright.switchOpens,0);assert.equal(upright.lastHit,'hurdle');
  assert.equal(sliding.switchOpens,1);assert.equal(sliding.coinPicks,1);
 }
 const standing=singleHurdle(8);stepTo(standing,20);
 assert.equal(standing.lastHit,'hurdle');assert.equal(standing.coinPicks,0);
});
check('A stomp landing on the wind spring pad rebounds and pays once for clearing its hurdle',()=>{
 const wind=singleHurdle(9),plain=singleHurdle(0);
 for(const r of [wind,plain])slamPad(r,18);
 assert(wind.vy>plain.vy);
 assert.equal(wind.coins,0,'takeoff alone earns no coins');
 for(const r of [wind,plain])stepTo(r,21);
 assert.equal(wind.lastHit,'');assert.equal(wind.coins,4);assert.equal(wind.coinPicks,0);
 assert.equal(plain.coins,0);
 stepTo(wind,32);assert.equal(wind.coins,4,'bonus remains single-use across ticks');
});
check('A wind sail launches only at a matching pad and is spent once, while a neighbouring pad is optional',()=>{
 const automatic=singleHurdle(9);automatic.windSail=true;
 stepTo(automatic,14);assert(!automatic.grounded&&!automatic.windSail);
 stepTo(automatic,21);assert.equal(automatic.coins,4);
 const manual=singleHurdle(9);manual.windSail=true;
 slamPad(manual,18);stepTo(manual,21);
 assert.equal(manual.coins,4);assert(manual.windSail,'landing a manual stomp saves the sail');
 const adjacent=singleHurdle(9,RAIL.lane);adjacent.windSail=true;stepTo(adjacent,21);
 assert(adjacent.grounded&&adjacent.windSail);assert.equal(adjacent.coins,0);
 const missed=singleHurdle(9);stepTo(missed,21);
 assert.equal(missed.lastHit,'hurdle');assert.equal(missed.coins,0);
});
check('A rider who changes lane after launch earns no wind hurdle bonus',()=>{
 const r=singleHurdle(9);
 slamPad(r,18);r.action('right');stepTo(r,21);
 assert.equal(r.lane,2);assert.equal(r.lastHit,'');assert.equal(r.coins,0);
});
check('A wind pad in a quiz cannot spend a sail or start a launch',()=>{
 const r=singleHurdle(9);r.windSail=true;
 r.zones=[{id:0,kind:'quiz',start:2,reveal:5,line:22,end:30}];
 stepTo(r,15);assert(r.grounded&&r.windSail);assert.equal(r.coins,0);
});
check('Railway challenge pays 12 extra coins once for using both mechanisms, in either order',()=>{
 for(const variants of [[8,9,8,9],[9,8,9,8]]){
  const r=fixture(variants.map((variant,i)=>({kind:'hurdle',y:0,length:.88,z:18+i*20,variant})));
  let earned=0;
  variants.forEach((variant,i)=>{
   const gate=18+i*20;
   if(variant===8){stepTo(r,gate-6);r.action('slide');}
   else slamPad(r,gate);
   stepTo(r,gate+3);
   earned+=(variant===8?1:4)+(i===1?12:0);
   assert.equal(r.coins,earned,'reward after obstacle '+(i+1));
  });
  assert.equal(r.switchOpens,2);assert.equal(r.windClears,2);
 }
});
function leaveQuizForCollectibleFixture(r){
 const q=r.zones.find(z=>r.z<z.end&&r.z+8>=z.start);
 if(q)stepTo(r,q.end+.08);
}
check('Either invisible edge rebounds and starts a chase; wall contacts alone can never catch the runner',()=>{
 for(const d of [-1,1]){
  const a=fixture([]), dir=d<0?'left':'right', outer=d<0?0:2;
  a.action(dir);advance(a,.35);assert.equal(a.targetLane,outer);assert.equal(a.lastWall,null);
  for(let i=0;i<7;i++){a.action(dir);advance(a,.39);assert(!a.dead&&a.teacherChasing);assert.equal(a.lane,outer)}
  assert.equal(a.lastWall.side,d);assert.equal(a.lastWall.serial,7);
  assert(Math.abs(a.x)<=RAIL.lane&&a.elapsed<a.teacherUntil);
 }
 const cancelled=fixture([]);cancelled.action('right');cancelled.action('right');cancelled.action('left');
 advance(cancelled,.42);assert(!cancelled.teacherChasing,'turning away before the boundary does not hit it');
});
check('Outward input at either edge cues a pursuit immediately, and quick double swipes cue it on arrival only',()=>{
 for(const dir of ['left','right']){
  const a=fixture([]);a.action(dir);advance(a,.125);
  assert(!a.teacherChasing);a.action(dir);
  assert.equal(a.lastWall.at,a.elapsed);assert.equal(a.teacherPursuits,1);
  advance(a,.25);a.action(dir);
  assert.equal(a.lastWall.serial,2);assert.equal(a.teacherPursuits,1,'refresh does not cue another warning');
  a.zones=[];advance(a,CHASE.seconds+.025);assert(!a.teacherChasing);
  a.action(dir);assert.equal(a.teacherPursuits,2,'separate chase gets a new cue');
  const b=fixture([]);b.action(dir);b.action(dir);
  assert(!b.teacherChasing,'not touching from center');
  advance(b,.14);assert(b.teacherChasing);assert(b.lastWall.at<=.13);
 }
});
check('A distinct real obstacle while chased catches; a clean timer expiry restores a normal nonfatal first scrape',()=>{
 const chased=fixture([]);go(chased,2);advance(chased,.4);chased.action('right');advance(chased,.1);
 assert(chased.teacherChasing);
 chased.entities.push({id:-201,kind:'hurdle',x:RAIL.lane,y:0,z:chased.z+4,length:.88});
 stepTo(chased,chased.z+5);assert(chased.dead&&chased.lastHit==='caught');
 assert(chased.revive());assert(!chased.teacherChasing&&!chased.dead&&!chased.lastWall);
 const escaped=fixture([]);go(escaped,0);advance(escaped,.4);escaped.action('left');advance(escaped,.15);
 escaped.zones=[];const t=escaped.teacherUntil;advance(escaped,CHASE.seconds+.03);
 assert(escaped.elapsed>t&&!escaped.teacherChasing);
 escaped.entities.push({id:-202,kind:'hurdle',x:-RAIL.lane,y:0,z:escaped.z+4,length:.88});
 stepTo(escaped,escaped.z+5);
 assert(!escaped.dead&&escaped.lastHit==='hurdle'&&escaped.teacherChasing);
});
check('A wall tap during a question starts a visible five-second chase without shortening or blocking the answer',()=>{
 assert.equal(CHASE.seconds,5);
 const a=fixture([]), zone={id:0,kind:'quiz',start:10,reveal:16,line:44,end:62};a.zones=[zone];
 stepTo(a,zone.reveal+.05);go(a,2);advance(a,.24);assert.equal(a.lane,2);assert(!a.teacherVisible);
 a.action('right');
 assert(a.teacherVisible&&a.teacherChasing&&!a.dead);assert.equal(a.teacherPursuits,1);
 const started=a.elapsed, deadline=a.teacherUntil;
 assert(Math.abs(deadline-started-5)<1e-9);
 // Pausing does not advance the runner, question position, or pursuit clock.
 const pos=a.z;for(let i=0;i<90;i++)a.step(0);
 assert.equal(a.z,pos);assert.equal(a.elapsed,started);assert.equal(a.teacherUntil,deadline);
 go(a,0);stepTo(a,zone.line+.05);
 assert(a.lane===0&&a.teacherChasing&&a.teacherVisible&&!a.dead);
 assert.equal(a.teacherUntil,deadline);assert(deadline-a.elapsed<3.5);
 stepTo(a,zone.end+.05);assert(!a.dead&&a.teacherVisible&&a.teacherUntil===deadline);
});
check('An existing pursuit keeps its original deadline and can expire naturally while a later question is still on the track',()=>{
 const a=fixture([]), zone={id:0,kind:'teach',start:30,reveal:37,line:79,end:86};a.zones=[zone];
 go(a,0);advance(a,.4);a.action('left');
 const deadline=a.teacherUntil;
 stepTo(a,zone.reveal+.05);
 assert(a.teacherChasing&&a.teacherVisible&&a.teacherUntil===deadline);
 advance(a,deadline-a.elapsed+.03);
 assert(a.z>=zone.reveal&&a.z<zone.line&&a.elapsed>deadline);
 assert(!a.dead&&!a.teacherChasing&&!a.teacherVisible);
});
check('The elevated rooftop still shelters the runner and preserves the chase clock',()=>{
 const r=new Runner(721041,true);
 stepTo(r,8);go(r,2);stepTo(r,40);assert(r.onRoof);
 r.action('right');assert(r.teacherChasing&&!r.teacherVisible);
 const left=r.teacherUntil-r.elapsed;
 advance(r,.51);
 assert(r.onRoof&&!r.teacherVisible);
 assert(Math.abs(r.teacherUntil-r.elapsed-left)<.01);
 stepTo(r,52);r.action('jump');stepTo(r,96);
 assert(!r.dead&&r.y===0&&r.roofGapCrossings===1&&r.teacherVisible);
 const deadline=r.teacherUntil;
 stepTo(r,104);assert(r.teacherVisible&&r.teacherUntil===deadline);
});
check('Spring shoes boost only chosen jumps; timer expires, and a downward swipe still fast-falls',()=>{
 const target=()=>fixture([{kind:'power',variant:4,z:2.9}]);
 const normal=fixture([]),boosted=target();
 stepTo(normal,3.4);stepTo(boosted,3.4);
 assert(boosted.lastPower?.kind==='spring'&&boosted.springUntil>boosted.elapsed);
 assert(boosted.grounded&&boosted.y===0,'collecting shoes does not bounce the runner');
 assert.equal(boosted.springBoostAt,-100);
 normal.action('jump');boosted.action('jump');
 assert.equal(normal.vy,RAIL.jumpSpeed);assert.equal(boosted.vy,POWER.springJumpSpeed);
 for(let frames=0;frames<62;frames++){normal.step(t);boosted.step(t);}
 assert(boosted.y>3.1&&boosted.y>normal.y+.85);
 boosted.action('slide');assert(boosted.vy<=-15.5&&boosted.rollProgress===null);
 advance(boosted,.29);assert(boosted.grounded&&boosted.rollProgress!==null);
 const expired=target();stepTo(expired,3.4);
 const until=expired.springUntil;expired.step(0);assert.equal(expired.springUntil,until);
 advance(expired,POWER.springSeconds+.06);assert(expired.springUntil<=expired.elapsed&&expired.grounded);
 expired.action('jump');assert.equal(expired.vy,RAIL.jumpSpeed);
 const routes=[new Runner(1,false),new Runner(3,false),new Runner(1,true)];
 stepTo(routes[0],155);assert(routes[0].entities.some(e=>e.kind==='power'&&e.variant===4));
 for(const r of routes)assert(r.entities.every(e=>e.kind!=='power'||e.variant!==4||r.zones.every(q=>e.z>q.end||e.z<q.start)));
});
check('Spring descent onto either visible roof edge settles on the roof instead of starting a teacher pursuit',()=>{
 // Measure the lip crossing of the new free spring arc; test actual edge
 // tolerance on either side of it, not the old jump's absolute frame number.
 const reference=fixture([{kind:'power',variant:4,z:2.9,y:.95}]);stepTo(reference,3.4);reference.action('jump');
 let lipTick=0;
 do{reference.step(t);lipTick++;}while(lipTick<145&&(reference.vy>=0||reference.y>=RAIL.roof));
 assert(lipTick<145);
 for(const dir of [-1,1])for(const shift of [lipTick-11,lipTick-9,lipTick-8]){
  const r=fixture([{kind:'power',variant:4,z:2.9,y:.95}]);
  stepTo(r,3.4);assert(r.springUntil>r.elapsed);
  r.entities.push({id:-552,kind:'train',x:dir*RAIL.lane,y:0,z:r.z+20,length:24});
  r.action('jump');
  for(let i=0;i<115;i++){if(i===shift)r.action(dir<0?'left':'right');r.step(t);}
  assert(!r.dead&&r.onRoof&&r.roofs===1,`direction=${dir}, lateral input at tick ${shift}`);
  assert.equal(r.y,RAIL.roof);
  assert.equal(r.teacherPursuits,0);assert.equal(r.lastHit,'');assert.equal(r.stumble,0);
 }
 const side=fixture([{kind:'power',variant:4,z:2.9,y:.95}]);stepTo(side,3.4);
 side.entities.push({id:-552,kind:'train',x:RAIL.lane,y:0,z:side.z+20,length:24});side.action('jump');
 for(let i=0;i<115;i++){if(i===lipTick-3)side.action('right');side.step(t);}
 assert(!side.onRoof&&side.teacherPursuits===1&&side.lastHit==='graze','landing below the lip still scrapes the train side');
});
check('A shield stays intact at the wall, then can block one catch while a second distinct collision still ends the run',()=>{
 const a=fixture([]);a.shield=true;go(a,2);advance(a,.4);a.action('right');advance(a,.15);
 assert(a.shield&&a.teacherChasing);
 a.entities.push({id:-211,kind:'hurdle',x:RAIL.lane,y:0,z:a.z+3.8,length:.88});
 stepTo(a,a.z+4.4);
 assert(!a.dead&&!a.shield&&a.teacherChasing&&a.shieldBlocks===1);
 a.entities.push({id:-212,kind:'hurdle',x:RAIL.lane,y:0,z:a.z+3.8,length:.88});
 stepTo(a,a.z+4.4);
 assert(a.dead&&a.lastHit==='caught');
});
check('Swept pickups grab coins earlier, keep the lane boundary, and distinguish pickup count from boosted credits',()=>{
 const r=fixture([
  {kind:'coin',x:0,z:5.2},{kind:'coin',x:RAIL.lane,z:5.2},{kind:'coin',x:-RAIL.lane,z:5.2},
  {kind:'power',z:8,variant:2},{kind:'coin',z:14}
 ]);
 stepTo(r,3.8);assert.equal(r.coins,1,'front reach catches the coin before the runner centre touches it');
 stepTo(r,8.1);assert.equal(r.coins,1,'adjacent lanes require a magnet or an actual lane change');
 stepTo(r,15);assert.equal(r.coins,3);assert.equal(r.coinPicks,2);
 r.coins+=7;assert.equal(r.coinPicks,2,'credit awards do not masquerade as physical pickups');
});
check('Swept descending feet retain their ground coin through the previous short pickup window',()=>{
 const r=fixture([{kind:'coin',z:6.3},{kind:'coin',z:6.3,y:.93,x:RAIL.lane}]);
 r.action('jump');stepTo(r,5.8);
 assert(r.y>1.9&&r.coins===0,'floating high above the coin does not collect it immediately');
 stepTo(r,8.6);assert(r.vy<0&&r.y>1.35,'still in descending jump when the scoop happens');
 assert.equal(r.coinPicks,1);assert.equal(r.coins,1);
});
check('Letter mission is physical and sequential; missed letters retry, and resetting replaces the token',()=>{
 const miss=new Runner(721041,true);miss.setLetterTarget(2);
 const first=miss.entities.find(e=>e.kind==='letter');assert(first?.variant===0&&first.x===RAIL.lane);
 const firstId=first.id;stepTo(miss,24.5);
 const retry=miss.entities.find(e=>e.kind==='letter');
 assert(retry&&retry.id!==firstId&&retry.variant===0&&retry.z>24.5&&miss.lettersCollected===0);
 miss.setLetterTarget(1);
 const reset=miss.entities.filter(e=>e.kind==='letter');
 assert.equal(reset.length,1);assert.equal(reset[0].variant,0);assert.equal(miss.lastLetter,null);
 miss.setLetterTarget(0);assert.equal(miss.entities.filter(e=>e.kind==='letter').length,0);

 const r=new Runner(721041,true);r.setLetterTarget(3);let jumped=false,recorded=0,picks=[];
 stepTo(r,97,u=>{
  if(u.z>8)go(u,2);
  if(u.z>53&&!jumped){u.action('jump');jumped=true;}
  if(u.lastLetter&&u.lastLetter.serial!==recorded){
   picks.push([u.lastLetter.index,u.y,u.z]);recorded=u.lastLetter.serial;
  }
 });
 assert(!r.dead&&r.lettersCollected===3&&r.roofs===2&&r.roofGapCrossings===1);
 assert.deepEqual(picks.map(c=>c[0]),[0,1,2]);
 assert(picks[0][2]<22&&picks[1][1]===RAIL.roof&&picks[2][1]===0);
 assert(!r.entities.some(e=>e.kind==='letter'),'completed mission stops spawning');
 r.setLetterTarget(4);assert.equal(r.lettersCollected,0);assert.equal(r.lastLetter,null);
 stepTo(r,101);
 const letter=r.entities.find(e=>e.kind==='letter');assert(letter);
 assert(r.zones.every(q=>letter.z<q.start||letter.z>q.end),'lesson corridors do not contain letters');
});
function firstMeeting(dodge){
 const r=new Runner(721041,false);let moved=false;
 stepTo(r,8);go(r,2);stepTo(r,52);r.action('jump');stepTo(r,100);
 assert.equal(r.roofGapCrossings,1);
 const train=r.entities.find(e=>e.kind==='train'&&e.incoming);assert(train);
 const m=train.incoming, fullStart=train.z;
 assert.equal(fullStart,m.initialZ);
 const predecessor=r.zones.find(q=>q.end===train.appearsAt);assert(predecessor);
 assert(train.z-(train.length??0)*.5>predecessor.end&&m.start>predecessor.end);
 stepTo(r,160);go(r,0);stepTo(r,196);go(r,1);stepTo(r,predecessor.end+.03);
 const shown=r.elapsed;assert(!r.dead&&train.z===fullStart&&r.lane===1);
 // Pass beside an optional board if this seed places it on the collision
 // lane: this experiment measures an unprotected nose, not a board rescue.
 const board=r.entities.find(e=>e.kind==='power'&&e.variant===5&&e.x===0&&e.z>r.z+4&&e.z<m.start);
 if(board){go(r,0);stepTo(r,board.z+1.06);go(r,1);}
 stepTo(r,m.start+6);
 assert(!r.dead&&!r.boardRiding&&train.z<fullStart-2&&train.z>m.start+(train.length??0)*.5);
 const frozen=train.z;r.step(0);assert.equal(train.z,frozen);
 if(dodge){go(r,2);moved=true}
 stepTo(r,m.start+63);
 if(dodge)assert(moved&&!r.dead&&r.lane===2);
 else {
  assert(r.dead&&r.lastHit==='train');
  assert(r.z<fullStart-(train.length??0)*.5-10,'collision comes from motion, not a stationary collider');
  assert(r.elapsed-shown>1.35,'visible car grants a full reaction window');
 }
}
check('An oncoming train moves toward the player outside quiz zones, kills head-on, and leaves two escape lanes',()=>{
 firstMeeting(false);firstMeeting(true);
 assert(!new Runner(721041,true).entities.some(e=>e.incoming),'fixed demo stays scripted');
});
check('A collected magnet visibly pulls the opposite lane and gathers all three; time pauses and effect expires',()=>{
 const far={kind:'coin',z:12,x:-RAIL.lane}, r=fixture([
  {kind:'power',z:2,variant:0},{kind:'coin',z:12},far,{kind:'coin',z:12,x:RAIL.lane},
 ]);
 const coin=r.entities.find(e=>e.kind==='coin'&&e.x===-RAIL.lane);assert(coin);
 stepTo(r,2.5);assert(r.magnetUntil>r.elapsed);assert.equal(r.lastPower.kind,'magnet');
 assert.equal(coin.x,-RAIL.lane,'coin outside attraction radius waits');
 stepTo(r,4.5);assert(coin.x>-.95&&coin.x<-.05,'coin travels toward runner');
 stepTo(r,13);assert.equal(r.coins,3);
 const anchor=r.elapsed;for(let i=0;i<180;i++)r.step(0);assert.equal(r.elapsed,anchor);
 advance(r,POWER.magnetSeconds+.1);assert(r.elapsed>r.magnetUntil);
 leaveQuizForCollectibleFixture(r);
 r.entities.push({id:-101,kind:'coin',x:RAIL.lane,y:.93,z:r.z+6});
 stepTo(r,r.z+7.5);assert.equal(r.coins,3,'opposite lane not collected after expiry');
});
check('Word magnet extends visible attraction without crossing the hidden/quiz boundary; expiry restores normal radius',()=>{
 const fixtures=()=>fixture([{kind:'coin',z:18,x:RAIL.lane},{kind:'coin',z:12,x:-RAIL.lane,appearsAt:22}]);
 const ordinary=fixtures();ordinary.magnetUntil=12;
 const boosted=fixtures();boosted.magnetUntil=12;boosted.wordMagnetUntil=2;
 const timedOnly=fixtures();timedOnly.wordMagnetUntil=2;
 const at=(r,z)=>r.entities.find(e=>e.kind==='coin'&&Math.abs(e.z-z)<4&&e.x>0);
 stepTo(ordinary,2.6);stepTo(boosted,2.6);stepTo(timedOnly,2.6);
 assert.equal(at(ordinary,18).x,RAIL.lane);assert.equal(at(timedOnly,18).x,RAIL.lane);
 assert(at(boosted,18).x<.5&&at(boosted,18).z<18,'the extended offset animates across lanes');
 assert(boosted.entities.some(e=>e.z===12&&e.x===-RAIL.lane),'hidden coin stayed in place');
 stepTo(boosted,16);assert.equal(boosted.coinPicks,1,'hidden coin was not grabbed');
 advance(boosted,1.2);assert(boosted.elapsed>boosted.wordMagnetUntil&&boosted.elapsed<boosted.magnetUntil);
 boosted.entities.push({id:-98,kind:'coin',z:boosted.z+14,x:RAIL.lane,y:.93});
 const distant=boosted.entities.find(e=>e.id===-98);
 stepTo(boosted,boosted.z+3);assert.equal(distant.x,RAIL.lane,'normal radius resumes after the boost');
 const gate=fixture([{kind:'coin',z:106,x:RAIL.lane}]);stepTo(gate,98.3);
 gate.magnetUntil=20;gate.wordMagnetUntil=20;
 const guard=gate.entities.find(e=>e.z===106);
 stepTo(gate,108);assert(guard&&guard.x===RAIL.lane&&gate.coinPicks===0,'not moved or consumed during quiz');
});
check('Shield clears nearby obstacles on every lane without redirecting the runner; distant obstacles stay live',()=>{
 const front=fixture([{kind:'power',z:1.8,variant:1},{kind:'hurdle',z:3.7,length:.8,y:0}]);
 stepTo(front,4.3);assert(front.shield&&front.lastHit==='hurdle');assert.equal(front.shieldBlocks,0);
 const r=fixture([{kind:'power',z:2,variant:1},{kind:'coin',z:13},
  {kind:'train',z:11.5,length:7,y:0},{kind:'train',x:-RAIL.lane,z:14,length:6,y:0},
  {kind:'bar',x:RAIL.lane,z:13.8,y:0},{kind:'train',z:25,length:6,y:0}]);
 stepTo(r,4);assert(r.shield);assert.equal(r.lastPower.kind,'shield');
 stepTo(r,8.5);assert(!r.dead&&!r.shield);assert.equal(r.shieldBlocks,1);
 assert.equal(r.lastHit,'shield');assert.equal(r.lastPower.event,'used');
 assert.equal(r.protectionBurst.obstacles.length,3);
 assert.equal(r.targetLane,1);assert.equal(r.x,0);
 stepTo(r,15);assert.equal(r.coinPicks,1);
 stepTo(r,25);assert(r.dead&&r.lastHit==='train');assert.equal(r.shieldBlocks,1);
 const board=fixture([{kind:'train',z:11.5,length:7,y:0},{kind:'hurdle',x:RAIL.lane,z:12,y:0}]);
 board.boardUntil=20;stepTo(board,9);
 assert.equal(board.lastHit,'board');assert.equal(board.targetLane,1);
 assert.equal(board.protectionBurst.obstacles.length,2);
});
check('Double coins count 2 per pickup while active, but not after simulated expiry',()=>{
 const r=fixture([{kind:'power',z:2,variant:2},{kind:'coin',z:6},{kind:'coin',z:9}]);
 stepTo(r,11);assert.equal(r.coins,4);assert(r.doubleUntil>r.elapsed);
 assert.equal(r.lastPower.kind,'double');
 advance(r,POWER.doubleSeconds+.1);assert(r.elapsed>=r.doubleUntil);
 leaveQuizForCollectibleFixture(r);
 r.entities.push({id:-99,kind:'coin',x:0,y:.94,z:r.z+5});
 stepTo(r,r.z+6);assert.equal(r.coins,5);
});
check('Fixed practice encounters magnet, shield and double in order on compact neutral links',()=>{
 const r=new Runner(721041,true), feed=[];
 const arrived=new Set(),powerById=new Map();
 let lastS=-1;
 stepTo(r,695,u=>{
   if(u.segmentIndex!==lastS){
     lastS=u.segmentIndex;
     const lane=([2,1,1,2,1,0,0,1,1,1,1,1,1,1,1])[lastS]??1;
     go(u,lane);
   }
   if(u.z>=52&&u.z<52.11)u.action('jump');
   for(const e of u.entities){
    if(e.kind!=='power'||powerById.has(e.id))continue;
    powerById.set(e.id,e.variant);
    const zone=u.zones.find(q=>q.line+.5===e.appearsAt);
    assert(zone&&e.z>zone.end,'pickup must be outside and initially hidden');
   }
   if(u.lastPower&&!arrived.has(u.lastPower.serial)){
     arrived.add(u.lastPower.serial);
     if(u.lastPower.event==='pickup')feed.push(u.lastPower.kind);
   }
 });
 assert(!r.dead&&r.powerPickups===3&&r.shield&&r.doubleUntil>r.elapsed);
 assert.deepEqual(feed,['magnet','shield','double']);
});
check('Rocket takes the runner over obstacles and expires cleanly; revive clears hazards ahead and grants grace',()=>{
 const r=fixture([{kind:'power',z:2,variant:3},{kind:'train',z:15,length:8,y:0}]);
 r.zones=[];r.nextEnd=800;
 stepTo(r,8);assert(r.rocketing);assert.equal(r.lastPower.kind,'rocket');
 advance(r,.3);assert(r.speed>RAIL.maxSpeed&&r.y>RAIL.roof*2);
 advance(r,3);assert(r.rocketing&&r.y>8&&r.coins>10);
 advance(r,2.2);assert(!r.dead&&!r.rocketing&&r.speed<=RAIL.maxSpeed);
 assert(!r.entities.some(e=>e.kind==='coin'&&e.variant===ROCKET_COIN_VARIANT));
 const air=fixture([{kind:'power',z:2,variant:3}]);
 air.nextEnd=800;
 air.zones=[{id:0,kind:'quiz',start:105,reveal:111,line:153,end:164}];
 stepTo(air,3);
 air.guideRocketCoins(2);
 const last=air.entities.find(e=>e.variant===ROCKET_COIN_VARIANT&&e.kind==='coin'&&e.z>152);
 assert(last.z>152&&last.x>1.3,'the coin trail ends on the correct lane at the verdict');
 stepTo(air,16);
 assert(air.coinPicks>0,'the first coins can be collected as soon as the runner reaches the sky');
 stepTo(air,101);
 air.action('right');
 stepTo(air,108);
 assert(air.rocketing&&air.rocketGateHeight===ROCKET.height&&air.coins>10);
 const atGate=air.coins;
 stepTo(air,153);
 assert(air.rocketing&&!air.grounded&&air.x>1.3&&air.y>8);
 assert(air.coins>atGate,'the correct lane keeps paying coins until the answer line');
 advance(air,1.3);assert(!air.rocketing&&air.grounded);
 const crash=fixture([{kind:'train',z:9,length:10,y:0},{kind:'train',z:22,length:8,y:0}]);
 stepTo(crash,20);assert(crash.dead);
 assert.equal(crash.revive(),true);assert(!crash.dead&&crash.revives===1&&crash.grounded&&crash.y===0);
 assert.equal(crash.entities.filter(e=>e.kind==='train').length,0,'nearby obstacles ahead cleared on revive');
 stepTo(crash,crash.z+28);assert(!crash.dead);
});
// Sample new generated pieces while still ahead; no pickups or magnet
// motion have changed the authored lanes. Eight metre bands describe what
// the runner sees together, not every lane touched by a diagonal ribbon.
function sampleCoinLayout(r,known,layout){
 for(const section of r.sections){
  if(known.has(section.id))continue;known.add(section.id);
  for(const e of r.entities){
   if(e.kind!=='hurdle'||e.z<section.start||e.z>=section.end||![8,9].includes(e.variant))continue;
   assert(e.z-6>=section.start&&section.name!=='词义道岔','the pad and obstacle belong to one ordinary section');
   if(e.variant===9)layout.windPads++;else layout.greenPlates++;
  }
  const coins=r.entities.filter(e=>e.kind==='coin'&&e.variant!==ROCKET_COIN_VARIANT&&e.z>=section.start&&e.z<section.end);
  if(section.name==='词义道岔'){
   assert.equal(coins.length,0,'no normal coin lines in an unanswered quiz');
   layout.quizzes++;continue;
  }
  layout.ordinary++;
  if(!coins.length){layout.quiet++;continue;}
  const centers=[], bands=new Map();
  for(const coin of coins){
   const lane=Math.round(coin.x/RAIL.lane);
   if(Math.abs(coin.x-lane*RAIL.lane)<1e-5)centers.push([coin.z,1<<(lane+1)]);
   else layout.diagonalDots++;
   if(coin.y>1.8&&coin.variant===1)layout.raisedDots++;
  }
  for(const [z,bit] of centers){
   const b=Math.floor((z-section.start)/8);
   bands.set(b,(bands.get(b)??0)|bit);
   const three=centers.reduce((mask,[s,m])=>Math.abs(s-z)<1.2?mask|m:mask,0);
   if(three===7)layout.fullRows++;
  }
  for(const mask of bands.values()){
   layout.bands++;
   if(mask===1||mask===2||mask===4)layout.single++;
   if(mask===7)layout.threeLaneBands++;
  }
 }
}
/** A physical controller for a cheap complete path, not an invincibility hack.
 * It only sends the four public inputs, never mutates runner position or state. */
function tour(seed,distance){
 const r=new Runner(seed,false);let cur=-1,visited=0,quiz=0,fastQuizzes=0,actioned=new Set();
 let at=-1,enter=0,revealEnter=-1,switched=false, maxEntities=0, maxSections=0, roofSections=0;
 let lastCappedStart=null, intervals=[],minChoices=Infinity;
 let snapshot,change=null;
 const sampled=new Set(),layout={ordinary:0,quiet:0,quizzes:0,bands:0,single:0,threeLaneBands:0,fullRows:0,diagonalDots:0,raisedDots:0,windPads:0,greenPlates:0};
 stepTo(r,distance,s=>{
  if(s.rocketing)lastCappedStart=null;
  const info=s.sections.find(p=>s.z>=p.start&&s.z<p.end);assert(info);
  if(info.id!==cur){
    cur=info.id;visited++;actioned.clear();change=null;
    sampleCoinLayout(s,sampled,layout);
    if(info.name==='检修车桥')roofSections++;
    if(info.name==='词义道岔'){
      go(s,0);at=info.id;enter=s.elapsed;revealEnter=-1;switched=false;
      if(!s.rocketing&&s.speed>=RAIL.maxSpeed-.03&&s.slowUntil<=s.elapsed){
        if(lastCappedStart!==null)intervals.push(s.elapsed-lastCappedStart);
        lastCappedStart=s.elapsed;
      }else lastCappedStart=null;
    }
    else{
      const group=s.entities.filter(e=>['bar','hurdle','ramp','train'].includes(e.kind)&&e.z>info.start&&e.z<info.end);
      const cost=[0,1,2].map(n=>group.filter(e=>Math.abs(e.x-(n-1)*RAIL.lane)<.1).reduce((a,e)=>a+(e.kind==='train'||e.kind==='ramp'?200:1),Math.abs(n-s.lane)*.005));
      if(Math.min(...cost)<100){go(s,cost.indexOf(Math.min(...cost)));}
      else {
        // Signal array has a split leading pair and a single trailing train.
        const early=group.filter(e=>e.kind==='train'&&e.z<info.start+40);
        const late=group.filter(e=>e.z>=info.start+55);
        const first=[0,1,2].find(n=>early.every(e=>Math.abs(e.x-(n-1)*RAIL.lane)>.1));
        const last=[0,1,2].find(n=>late.every(e=>Math.abs(e.x-(n-1)*RAIL.lane)>.1));
        assert(first!==undefined&&last!==undefined);go(s,first);change={at:info.start+36,lane:last};
      }
    }
  }
  if(change&&s.z>change.at){go(s,change.lane);change=null}
  if(at===info.id){
    const zone=s.zones.find(v=>v.start===info.start);assert(zone);
    if(revealEnter<0&&s.z>=zone.reveal)revealEnter=s.elapsed;
    if(!switched&&revealEnter>=0&&s.elapsed-revealEnter>=1.88){assert.equal(s.lane,0);s.action('right');s.action('right');switched=true;}
    if(s.z>=zone.line){
      const choices=s.elapsed-revealEnter;
      assert.equal(s.lane,2);assert(choices>=2.64);assert(s.elapsed-enter>=3.34);
      minChoices=Math.min(minChoices,choices);
      if(s.speed>=RAIL.maxSpeed-.03)fastQuizzes++;quiz++;at=-1;
    }
  }else{
    for(const e of s.entities){
      if(actioned.has(e.id)||Math.abs(e.x-(s.targetLane-1)*RAIL.lane)>.1||e.z<info.start||e.z>info.end)continue;
      const gap=e.z-(e.length??0)*.5-s.z;
      if(gap>0&&gap/s.speed<=(e.kind==='hurdle'?.28:e.kind==='bar'?.18:-1)){s.action(e.kind==='bar'?'slide':'jump');actioned.add(e.id)}
    }
  }
  maxEntities=Math.max(maxEntities,s.entities.length);maxSections=Math.max(maxSections,s.sections.length);
  snapshot={name:info.name,x:s.x,at:s.z,speed:s.speed,lane:s.lane};
 });
 assert.equal(r.dead,false,JSON.stringify(snapshot));assert(r.z>=distance);assert.equal(r.lastHitTime,-100,JSON.stringify(snapshot));assert(visited>60&&quiz>10&&fastQuizzes>2);
 const cappedMean=intervals.reduce((a,b)=>a+b,0)/intervals.length;
 assert(cappedMean<6.90,`cap mean: ${cappedMean.toFixed(2)}s: ${intervals}`);
 assert(maxEntities<240&&maxSections<=21);
 return {seed,distance:Math.floor(r.z),visited,quiz,fastQuizzes,maxEntities,maxSections,roofSections,cappedMean:+cappedMean.toFixed(2),minChoices:+minChoices.toFixed(2),layout};
}
const metrics=[];
check('Six seeded 6 km tours at 120 Hz, physical controls only; two-lane decision at the 25 m/s cap',()=>{
 for(const seed of [1,44,97,44219,99817,0xfedb34aa])metrics.push(tour(seed,6000));
 assert(metrics.some(t=>t.roofSections>0));console.log(metrics);
});
check('Six seeds: ordinary lines leave empty lanes, no 3-lane carpets, and preserve diagonal and elevated cues',()=>{
 const totals=Object.fromEntries(Object.keys(metrics[0].layout).map(k=>[k,metrics.reduce((n,r)=>n+r.layout[k],0)]));
 assert(totals.ordinary>480&&totals.quizzes>240);
 assert(totals.quiet/totals.ordinary>.24);
 assert(totals.single/totals.bands>=.90);
 assert.equal(totals.fullRows,0);assert.equal(totals.threeLaneBands,0);
 assert(totals.diagonalDots>80&&totals.raisedDots>80);
 assert(totals.greenPlates>0&&totals.windPads>0,'ordinary seeded routes offer both mechanisms');
 console.log({ordinary:totals.ordinary,quiet:totals.quiet,measuredBands:totals.bands,
  oneLanePercent:Math.round(100*totals.single/totals.bands),threeLaneBands:totals.threeLaneBands,quiz:totals.quizzes});
});
console.log(`${count} simulation acceptance checks passed.`);

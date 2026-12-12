import assert from 'node:assert/strict';
import {
 Runner, RAIL, POWER, WIND_PAD_HALF, WIND_PAD_HALF_WIDTH, WIND_PAD_OFFSET,
 WIND_PAD_TOP, WIND_RING_HEIGHT, WIND_CLEAR_BONUS, WIND_COIN_VARIANT, entityVisible,
} from '../src/runner.ts';

function course({base=0,speed=RAIL.startSpeed,lane=1,hz=120,slow=false}={}){
 const r=new Runner(721041,true);
 const e={id:-1,kind:'hurdle',variant:9,x:(lane-1)*RAIL.lane,y:0,z:base+32,length:.88};
 // Reach the tightest production ring→quiz spacing without waiting for the
 // procedural route to reach top speed. Everything after launch uses real
 // input, fixed steps, ordinary surfaces, and quiz collision rules.
 const quiz=e.z+12.57,pad=e.z-WIND_PAD_OFFSET;
 r.z=base;r.speed=speed;r.nextEnd=base+550;
 r.entities.splice(0,r.entities.length,e);
 r.zones.splice(0,r.zones.length,{id:0,kind:'quiz',start:quiz,reveal:quiz+15,line:quiz+55,end:quiz+70});
 if(slow){r.slowUntil=60;r.speed*=POWER.slowFactor;}
 function to(z){
  for(let i=0;r.z<z&&i<1500&&!r.dead;i++)r.step(1/hz);
  assert(r.z>=z&&!r.dead);
 }
 return {r,e,pad,quiz,to};
}

let scenarios=0;
for(const hz of [30,60,120])for(const [base,speed,slow] of [[0,RAIL.startSpeed,false],[500,16.7,false],[3400,RAIL.maxSpeed,false],[0,RAIL.startSpeed,true]]){
 for(const lane of [0,1,2])for(const shoulder of [-.46,1.78,2.20]){
  const {r,e,pad,quiz,to}=course({base,speed,lane,hz,slow});
  if(lane!==1)r.action(lane===0?'left':'right');
  to(pad-Math.max(4.4,r.speed*.39));r.action('jump');
  to(pad-WIND_PAD_HALF+shoulder);
  assert(!r.grounded&&r.y>WIND_PAD_TOP&&r.windLaunchAt<0,'leave the ground before the deliberate stomp');
  r.action('slide');
  assert(!r.grounded&&r.vy<0&&r.sliding&&!r.rollProgress,'down first descends; it cannot trigger a rebound in midair');
  to(pad+WIND_PAD_HALF+.34);
  assert.equal(e.windState,'launched','the feet land on the pad');
  assert.equal(r.ringPadId,e.id);
  assert.equal(r.ringPadBounceAt,r.windLaunchAt);
  assert(r.vy>0&&!r.grounded&&!r.sliding&&r.rollProgress===null);
  assert.equal(r.coins,0,'a rebound itself does not award coins');
  to(e.z);
  assert.equal(r.lastHit,'','the arc clears the physical hurdle');
  assert(r.y>RAIL.roof+1,'feet clear a train roof by over a metre at the ring');
  assert(Math.abs(r.y+.8-WIND_RING_HEIGHT)<.92,'the character goes through the visible ring');
  assert.equal(e.windState,'cleared');
  assert.equal(r.coins,WIND_CLEAR_BONUS);
  to(quiz+.03);
  assert(r.grounded&&r.y===0&&r.surface==='ground','natural landing before the tight following quiz');
  assert.equal(r.windClears,1);
  assert.equal(r.coins,WIND_CLEAR_BONUS,'no duplicate reward');
  scenarios++;
 }
}

for(const kind of ['running','ground roll','natural jump','early stomp','late stomp','adjacent stomp','same-tick jump and down']){
 const {r,e,pad,to}=course({lane:kind==='adjacent stomp'?2:1});
 if(kind==='ground roll'){to(pad-WIND_PAD_HALF-.25);r.action('slide');}
 if(kind==='natural jump'){to(pad-4.8);r.action('jump');}
 if(kind==='early stomp'){to(pad-9);r.action('jump');to(pad-5.5);r.action('slide');to(pad-2.5);assert(r.grounded&&r.rollProgress>0);}
 if(kind==='late stomp'){to(pad-4.8);r.action('jump');to(pad+WIND_PAD_HALF-.20);r.action('slide');to(pad+4);assert(r.grounded&&r.rollProgress>0);}
 if(kind==='adjacent stomp'){to(pad-4.8);r.action('jump');to(pad-1.3);r.action('slide');to(pad+1);assert(r.grounded&&r.rollProgress>0);}
 if(kind==='same-tick jump and down'){to(pad-1.3);r.action('jump');r.action('slide');}
 to(e.z+.3);
 assert.equal(e.windState,undefined,kind);
 assert.equal(r.ringPadBounceAt,-100,kind);
 assert.equal(r.windClears,0,kind);
 assert.equal(r.coins,0,kind);
}
{
 const {r,e,pad,to}=course({base:3400,speed:RAIL.maxSpeed});
 r.springUntil=99;to(pad-9);r.action('jump');
 to(pad-2);assert(r.y>2.3);r.action('slide');
 to(e.z+.18);
 assert.equal(e.windState,'cleared','stomp accepts the higher spring-shoes arc when feet actually meet the pad');
 assert(!r.grounded&&r.y>RAIL.roof+1);
}
{
 const {r,e,pad,to}=course();
 r.windSail=true;to(pad-.9);assert(r.ringPadBounceAt>0&&r.y>=WIND_PAD_TOP&&!r.windSail);
 r.action('right');to(e.z+.2);
 assert(r.x>WIND_PAD_HALF_WIDTH,'the lateral move takes the runner outside the ring');
 assert.equal(r.coins,0);
 assert.equal(r.windClears,0);
}
{
 const {r,e,pad,to}=course();
 r.zones[0].start=pad-2.5;r.windSail=true;
 to(pad-5);r.action('jump');to(pad-1.3);r.action('slide');
 to(pad+3);assert(r.grounded&&r.windSail);
 assert.equal(e.windState,undefined,'quiz suppression covers both spring mechanisms');
}
console.log(`PASS: ${scenarios} spring-pad stomps at 30/60/120 Hz across 3 lanes and 4 paces; physical misses, normal rolls, sail fallback, quiz safety and once-only rewards.`);

const production=new Runner(721041,true);
const openingRing=production.entities.find(e=>e.kind==='hurdle'&&e.variant===9);
const ribbon=production.entities.filter(e=>e.kind==='coin'&&e.variant===WIND_COIN_VARIANT&&e.x===openingRing.x&&Math.abs(e.z-openingRing.z)<10);
assert.equal(ribbon.filter(e=>e.z===openingRing.z&&e.y===WIND_RING_HEIGHT).length,1,'one coin at exact ring center');
assert(ribbon.some(e=>e.z<openingRing.z)&&ribbon.some(e=>e.z>openingRing.z),'coins guide into and out of the ring');
for(const speed of [RAIL.startSpeed,RAIL.maxSpeed])for(const sail of [false,true]){
 const {r,e,pad,to}=course({base:speed===RAIL.maxSpeed?3400:0,speed});
 const center={...ribbon.find(c=>c.z===openingRing.z),z:e.z,appearsAt:undefined};
 r.entities.push(center);
 if(sail)r.windSail=true;
 else {to(pad-Math.max(4.4,r.speed*.39));r.action('jump');to(pad-2.4);r.action('slide');}
 to(e.z+.2);
 assert.equal(r.windClears,1);
 assert(r.y>RAIL.roof+1,'both sail and manual rebounds clear the train roof');
 assert.equal(r.coinPicks,1,'center coin is reachable at normal and maximum speed');
 assert(!r.entities.includes(center));
}
{
 const {r,to}=course();
 const hiddenCoin={kind:'coin',id:-5,x:0,y:.93,z:7,appearsAt:5};
 const hiddenPower={kind:'power',id:-6,x:0,y:.95,z:11,appearsAt:10,variant:0};
 const concealedTrain={kind:'train',id:-7,x:0,y:0,z:11,appearsAt:10};
 r.entities.push(hiddenCoin,hiddenPower);
 assert(entityVisible(hiddenCoin,r.z)&&entityVisible(hiddenPower,r.z),'upcoming pickups preview before becoming interactive');
 assert(!entityVisible(concealedTrain,r.z),'traffic keeps its appearance gate');
 r.magnetUntil=30;r.wordMagnetUntil=30;
 to(4);assert.equal(hiddenCoin.z,7,'magnet cannot pull a preview coin');
 assert.equal(r.coinPicks,0);
 to(9);assert.equal(r.coinPicks,1);assert.equal(r.powerPickups,0);
 to(10.3);assert.equal(r.powerPickups,1);
}
console.log('PASS: generated ring-centered coin ribbon, real pickup at both speeds, and early previews with locked magnet and collection.');

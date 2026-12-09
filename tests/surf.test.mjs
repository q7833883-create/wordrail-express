import assert from 'node:assert/strict';
import {Runner,RAIL} from '../src/runner.ts';
import {SURF,exitCenter,exitHeight} from '../src/surf.ts';

function play(route, hz=120, entry=84, sail=false){
  const r=new Runner(721041,true,true), s=r.surf;
  assert(s && !new Runner(721041,false,true).surf);
  // Ordinary input and natural crossing; keep the opening as the existing
  // two-roof rehearsal. Never set player position, velocity or target directly.
  r.setLetterTarget(9);
  let firstLane=false,roofJump=false,aim=false,board=false,transfer=false,ready=false;
  let firstRed,passed=false,slowed=false,roofTicks=0,rampTicks=0,routeLetters=0,lastSerial=0;
  let suspensionSeen=false,firstRedGap,lastRedGap,quiz;
  for(let n=0;n<43*hz&&!r.dead;n++){
    const u=r.z-s.start;
    if(!firstLane&&r.z>5){r.action('right');firstLane=true;}
    if(!roofJump&&r.z>=51.5){r.action('jump');roofJump=true;}
    if(!aim&&u>=29){while(r.targetLane<2)r.action('right');aim=true;}
    if(route!=='miss'&&!board&&u>=entry){if(sail)r.windSail=true;else r.action('jump');board=true;}
    if(route==='slow'&&!transfer&&r.surfTransferOpen){
      r.action('jump');r.action('right');transfer=true;
    }
    if(!ready&&s.active&&s.route){
      // A paused runner receives no wall-clock tick. Resuming must keep the
      // same platform, relative position and first-letter serial.
      const snapshot=JSON.stringify([r.x,r.y,r.z,r.elapsed,s,r.entities.filter(e=>e.surf)]);
      for(const ignored of [0,0,0,-5,NaN])r.step(ignored);
      assert.equal(JSON.stringify([r.x,r.y,r.z,r.elapsed,s,r.entities.filter(e=>e.surf)]),snapshot);
      ready=true;
    }
    r.step(1/hz);
    if(r.lastLetter?.serial&&r.lastLetter.serial!==lastSerial){
      lastSerial=r.lastLetter.serial;
      if(r.z>=s.start&&r.z<s.end)routeLetters++;
    }
    if(r.z>=s.start&&u<88){
      const red=r.entities.find(e=>e.surf==='red-deck');
      assert(red);
      if(!firstRed){firstRed=red.id;assert(red.z<r.z);}
      assert.equal(red.id,firstRed,'one continuous red consist');
      if(red.z>r.z+17)passed=true;
      if(passed&&s.redSpeed<r.speed&&red.z>r.z)slowed=true;
    }
    if(s.active&&s.route==='red'){
      const gap=s.redRear-s.slowRear;
      firstRedGap??=gap;lastRedGap=gap;
      if(r.onRoof){
        const deck=r.entities.find(e=>e.surf==='red-deck');
        assert(Math.abs(r.x-deck.x)<=RAIL.roofHalfWidth);
        const walk=r.z-(deck.z-deck.length/2);
        assert(walk>=-.007&&walk<deck.length+.007);
        assert(Math.abs(r.y-deck.y-RAIL.roof)<1e-8,'collision height is the visible deck');
        suspensionSeen ||= deck.y<-.06;
        roofTicks++;
      }
    }
    if(s.active&&s.route&&r.surface==='ramp'){
      const e=r.entities.find(e=>e.surf==='exit'&&e.surfRail===s.route);
      const t=(r.z-e.z+e.length/2)/e.length;
      assert(Math.abs(r.y-exitHeight(e.y+RAIL.roof,t))<1e-8);
      assert(Math.abs(r.x-exitCenter(e.x,e.endX,t))<.32);
      rampTicks++;
    }
    quiz ??=r.zones.find(z=>z.start===s.end);
    if(quiz && r.z>=quiz.start){
      assert(!s.active&&r.grounded&&r.y===0,'dismount before the clue');
      const physical=route==='slow'?0:1;
      while(r.targetLane!==physical)r.action(r.targetLane>physical?'left':'right');
    }
    if(quiz && r.z>=quiz.line+.2){assert.equal(r.lane,route==='slow'?0:1);break;}
  }
  assert(!r.dead&&quiz&&r.z>=quiz.line,'can run past the following answer line');
  if(sail)assert(!r.windSail&&s.launchPad===0,'existing sail launches from blue pad');
  assert(passed&&slowed,'overtakes and visibly slows before any boarding');
  if(route==='miss'){
    assert.equal(s.route,null);assert.equal(s.landedAt,-100);assert.equal(routeLetters,0);
  }else{
    assert.equal(s.route,route);assert(s.departed&&s.landedAt<30&&roofTicks>0&&rampTicks>0);
    if(route==='red'){
      assert(s.tubePassed);assert.equal(routeLetters,0);
      assert(suspensionSeen&&lastRedGap-firstRedGap>17,'real relative movement, independent of particles or sound');
    }else{
      assert(s.letterAwarded);assert.equal(routeLetters,1);
    }
  }
}
for(const hz of [120,60,15]){
  for(const route of ['red','slow','miss'])play(route,hz);
  play('red',hz,116);
}
play('red',120,79.05);play('red',120,90.75);play('red',60,73,true);
console.log('PASS: train surfing red, neighbour (one mission letter), miss and second pad; answer line, continuous deck, slope, train-relative speed and pause at 120/60/15 Hz.');

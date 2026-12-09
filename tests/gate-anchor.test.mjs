import assert from 'node:assert/strict';
import {trackCue,paintBoxes,GATE_LANES,STOP_PAINT,TRACK_WORD} from '../src/world-assets/gate-signs.ts';

const line=134.98;
for(const player of [line-66.25,line-35,line-12,line-.01,line,line+2.5]){
 const rel=line-player,cue=trackCue(rel);
 assert.equal(cue.physical,rel);
 assert.equal(cue.depth,rel);
 const calls=[];
 const g=paintBoxes((x,y,z)=>{calls.push([x,y,z]);return {x,y:-y+z*.004}},cue);
 assert.equal(g.orientation,'upright');
 assert.equal(g.lanes.length,3);
 for(const [i,lane] of g.lanes.entries()){
  assert.equal((lane.plate.left+lane.plate.right)/2,GATE_LANES[i]);
  assert(lane.plate.bottom>lane.plate.top);
 }
 for(const [,,z] of calls.slice(0,-4))assert.equal(z,rel);
 for(const [,y] of calls.slice(-4))assert.equal(y,STOP_PAINT.y);
 assert.equal(TRACK_WORD.base>=STOP_PAINT.y,true);
}
console.log('PASS: upright answer footprints share the scoring stripe from first reveal to crossing and feedback');

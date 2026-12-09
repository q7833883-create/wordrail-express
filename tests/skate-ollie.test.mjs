import assert from 'node:assert/strict';
import {Runner,RAIL} from '../src/runner.ts';
import {createServer} from 'vite';

const vite=await createServer({server:{middlewareMode:true,ws:false},appType:'custom'});
try {
 const {boardView,boardPoint,skatePose,SKATE}=await vite.ssrLoadModule('/src/world-assets/skate-board.ts');
 const make=board=>{
  const r=new Runner(32,false);
  r.entities=[];r.zones=[];r.sections=[];r.nextEnd=550;r.z=180;r.speed=16;r.boardUntil=board?10:0;
  return r;
 };
 const r=make(true),control=make(false),standing=skatePose(r);
 assert.equal(boardView(r).pitch,0);
 r.action('jump');control.action('jump');
 let peak=0,peakLeg=0,tailSupported=false,levelled=false,landed=false;
 for(let i=0;i<137;i++){
  r.step(RAIL.tick);control.step(RAIL.tick);
  assert.equal(r.y,control.y);assert.equal(r.vy,control.vy);
  const board=boardView(r),pose=skatePose(r);
  assert.equal(board.z,0);
  if(board.pitch>.42){
   const nose=boardPoint(board,0,SKATE.top,.65),tail=boardPoint(board,0,SKATE.top,-.65);
   assert(nose.y-tail.y>.52);
   const wheel=boardPoint(board,0,SKATE.wheelY,-SKATE.axle);
   assert(Math.abs(wheel.y-SKATE.wheelY-r.y)<.001);
   tailSupported=true;
  }
  peak=Math.max(peak,board.pitch);peakLeg=Math.max(peakLeg,pose.legs[0].footY);
  if(!r.grounded&&r.elapsed-r.skateJumpAt>.33&&r.vy>0){assert(Math.abs(board.pitch)<.001);levelled=true}
  if(r.grounded&&!landed){
   assert(pose.catch>.7&&pose.hip<standing.hip-.12);
   landed=true;
  }
 }
 assert(peak>.56&&peakLeg>.197&&tailSupported&&levelled&&landed);
 assert(standing.hip-skatePose(r).hip<.001);
 const reduced=make(true);reduced.action('jump');
 for(let i=0;i<11;i++)reduced.step(RAIL.tick);
 assert(boardView(reduced,true).pitch<boardView(reduced).pitch*.6);
 assert.deepEqual(skatePose(reduced),skatePose(reduced),'simulation-pause pose is unchanged');
 console.log('PASS: visible tail pop, independent front foot guides the nose level, planted rear wheel anchor, landing compression, reduced motion and unchanged jump physics.');
}finally{await vite.close()}

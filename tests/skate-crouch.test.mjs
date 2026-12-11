import assert from 'node:assert/strict';
import {Runner,RAIL} from '../src/runner.ts';
import {createServer} from 'vite';
const vite=await createServer({server:{middlewareMode:true,ws:false},appType:'custom'});
try{
 const {skatePose}=await vite.ssrLoadModule('/src/world-assets/skate-board.ts');
 const dt=RAIL.tick;
 function make(board=true){
  const r=new Runner(721041,false);
  r.entities=[];r.zones=[];r.sections=[];r.nextEnd=550;r.z=200;r.speed=15;
  if(board)r.entities.push({id:-1,kind:'power',variant:5,x:0,y:.9,z:r.z+.3,length:0});
  r.step(dt);assert.equal(r.boardRiding,board);return r;
 }
 const r=make(),front=r.z+5.0,high=skatePose(r);
 r.entities.push({id:-2,kind:'bar',x:0,y:0,z:front,length:.72});
 r.action('slide');assert.equal(r.crouchProgress,0);assert.equal(r.rollProgress,null);
 for(let i=0;i<52;i++){r.step(dt);assert.equal(r.rollProgress,null);}
 const low=skatePose(r);
 assert(r.z>front+.38&&r.boardRiding&&!r.lastHit,'duck passes beneath bar without sacrificing the board');
 assert(high.hip-low.hip>.40&&low.lean<-.7);
 assert.deepEqual(low.legs.map(x=>x.footZ),high.legs.map(x=>x.footZ));
 for(const pose of [low,high])for(const leg of pose.legs){
  assert(Math.abs(leg.thigh+leg.shin+leg.foot)<1e-6);
  assert(Math.abs(pose.hip-.374*Math.cos(leg.thigh)-.345*Math.cos(leg.thigh+leg.shin)-.132)<.001);
 }
 const air=make();
 air.action('jump');for(let i=0;i<15;i++)air.step(dt);air.action('slide');
 assert(air.vy< -15&&air.crouchProgress!==null);
 for(let i=0;i<18;i++){air.step(dt);assert.equal(air.rollProgress,null);}
 assert(air.grounded&&air.crouchProgress!==null);
 const expiring=make();
 expiring.boardUntil=expiring.elapsed+.04;expiring.action('slide');
 for(let i=0;i<36;i++){expiring.step(dt);assert.equal(expiring.rollProgress,null);}
 assert(!expiring.boardRiding&&expiring.crouchProgress!==null);
 for(let i=0;i<59;i++)expiring.step(dt);
 expiring.action('slide');assert.equal(expiring.crouchProgress,null);assert.equal(expiring.rollProgress,0);
 const pickup=make(false);pickup.action('slide');
 pickup.entities.push({id:-3,kind:'power',variant:5,x:0,y:.8,z:pickup.z+.4,length:0});
 pickup.step(dt);assert(pickup.boardRiding&&pickup.crouchProgress!==null&&pickup.rollProgress===null);
 const roll=make(false);roll.action('slide');
 let last=roll.rollProgress;
 while(roll.sliding){roll.step(dt);assert(roll.rollProgress===null||roll.rollProgress>=last);last=roll.rollProgress;}
 assert(roll.elapsed<.48&&last===null&&!roll.sliding,'ground roll completes quickly');
 const stand=make(),nose=stand.z+3;
 stand.entities.push({id:-4,kind:'train',x:0,y:0,z:nose+5,length:10});
 while(stand.z<nose+.4&&!stand.dead)stand.step(dt);
 assert(stand.lastHit==='board'&&!stand.boardRiding&&!stand.dead,'ordinary board shield remains active');
 console.log('PASS: foot-planted crouch, crossbar, air dive, expiry, pickup mid-roll, unmounted roll and board protection');
}finally{await vite.close()}

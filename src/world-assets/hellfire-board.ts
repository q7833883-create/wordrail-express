import {boardPoint,SKATE} from './skate-board';

type Board=Parameters<typeof boardPoint>[0];
type Beam=(ink:number,ax:number,ay:number,az:number,bx:number,by:number,bz:number,width:number)=>void;
type Ember=(ink:number,x:number,y:number,z:number,width:number,height:number)=>void;
const cracks=[
 [-.17,-.51,.02,-.31], [.02,-.31,-.08,-.12], [-.08,-.12,.12,.12],
 [.12,.12,.006,.31], [.006,.31,.19,.51], [-.08,-.12,-.22,.05], [.12,.12,.23,.27], [.006,.31,-.16,.44],
] as const;
export const HELLFIRE_EFFECT={sparks:22,flowSpeed:5.2,tailLength:2.1} as const;

// Paired swept flames taper to separate tips at the tail. The 3D and 2D
// renderers share the same points in board space.
export const FLAME_WING_ROOT=[.19,.23,-.36] as const;
export const FLAME_WING_EDGE=[
 [.21,.34,-.31],[.50,.73,-.44],[.46,.54,-.54],[.86,.85,-.66],
 [.73,.59,-.69],[1.09,.89,-.92],[.94,.52,-.91],[.71,.39,-.81],
 [.99,.39,-1.16],[.55,.24,-.96],[.69,.18,-1.38],[.34,.18,-.92],[.2,.2,-.51],
] as const;
export function flameWingPulse(elapsed:number,animate:boolean){
 return animate?.94+.06*Math.sin(elapsed*7.6):1;
}

/** Pitch follows the deck. A traveling hot edge runs over the fixed cracks. */
export function magmaLines(board:Board,elapsed:number,animate:boolean,beam:Beam){
 for(const [ax,az,bx,bz] of cracks){
  const a=boardPoint(board,ax,SKATE.top+.018,az),b=boardPoint(board,bx,SKATE.top+.018,bz);
  const hot=animate&&Math.sin(elapsed*HELLFIRE_EFFECT.flowSpeed-az*10)>.32;
  beam(0x992718,a.x,a.y,a.z,b.x,b.y,b.z,.036);
  beam(hot?0xffd389:0xff5729,a.x,a.y+.007,a.z,b.x,b.y+.007,b.z,.015);
 }
}

/** Fixed-size analytic particles. No spawned objects, buffers, or history. */
export function emberTrail(board:Board,elapsed:number,quality:number,beam:Beam,ember:Ember){
 const count=Math.round(HELLFIRE_EFFECT.sparks*quality);
 if(!count)return;
 const pulse=.78+.22*Math.sin(elapsed*4.2);
 for(let i=0;i<count;i++){
  const cycle=elapsed*(1.4+(i%4)*.13)+i*.61803399,age=cycle-Math.floor(cycle);
  const side=i%2?1:-1,angle=i*2.39996;
  const x=board.x+side*.14+Math.sin(angle+age*2)*(.08+.21*age);
  const y=board.y+.11+age*(.41+(i%5)*.095);
  const z=board.z-.49-age*HELLFIRE_EFFECT.tailLength;
  const size=(.041+(i%3)*.011)*(1-.8*age)*pulse;
  ember(age<.34?0xffb34e:age<.71?0xff5a27:0xac261e,x,y,z,size,size*(1.5+age));
 }
 // Twin jets are anchored to the actual kicktail even in the air.
 for(const side of [-1,1]){
  const root=boardPoint(board,side*.225,.25,-.71);
  let x=root.x,y=root.y,z=root.z;
  for(let i=1;i<=7;i++){
   const t=i/7,phase=elapsed*12-8*t;
   const u=root.x+side*t*(.28+.07*Math.sin(phase)),v=root.y+t*(.3+.11*Math.cos(phase)),d=root.z-t*(1.4+.28*pulse);
   const width=(1.1-t)*.135;
   beam(i<3?0xffae18:0xff3010,x,y,z,u,v,d,width);
   if(i<6)beam(i<3?0xfff4be:0xff8118,x,y+.016,z,u,v+.016,d,width*.45);
   x=u;y=v;z=d;
  }
 }
}

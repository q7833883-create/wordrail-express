import {RAIL,type Runner} from '../runner';
import {ease} from './runner-motion';

/** Original track board proportions and paints; also used by Canvas so
 * the low-clearance silhouette and identifier agree across backends. */
export const SKATE={
 width:.65,length:1.52,top:.236,edge:.183,wheel:.102,wheelY:.104,wheelX:.271,axle:.46,
 rose:0xe681a8,cream:0xffe4b8,frame:0x51354b,deck:0xd45e73,grip:0x293d4e,
 ply:0xd8ad75,truck:0x6c838b,tire:0xb9694d,hub:0xf2cd94,
} as const;

export function boardView(r:Runner){
 if(!r.boardRiding||r.dead)return null;
 let pitch=0;
 if(r.surface==='ramp')for(const e of r.entities){
  if(e.kind!=='ramp'||Math.abs(r.z-e.z)>(e.length??1)*.5+.007)continue;
  if(e.surf&&e.surfRail!==r.surf?.route||!e.surf&&Math.abs(r.x-e.x)>1.22)continue;
  pitch=Math.atan(((e.surf==='exit'?RAIL.roof+e.y:RAIL.roof)*(e.variant===2||e.surf==='exit'?-1:1))/(e.length??1));
  break;
 }
 return {x:r.x,y:r.y,z:0,pitch};
}


// A staggered flat-foot stance. As the hips drop, both knees bend to
// maintain the same two contacts on the deck; no root somersault.
export function skatePose(r:Runner,reduced=false){
 const p=r.crouchProgress,d=p===null?0:.81*ease(p/.17)*(1-ease((p-.73)/.27));
 const air=!r.grounded?.055:0;
 const hip=.758-.465*d/.81-air,forward=.05-.12*d;
 const lean=-.14-.69*d/.81;
 const legs=[.266,-.284].map((footZ,i)=>{
  const z=footZ-forward,down=hip-.132,dist=Math.hypot(down,z),A=.374,B=.345;
  const acos=(v:number)=>Math.acos(Math.max(-1,Math.min(1,v)));
  const thigh=Math.atan2(-z,down)-acos((A*A+dist*dist-B*B)/(2*A*dist));
  const shin=Math.PI-acos((A*A+B*B-dist*dist)/(2*A*B));
  return {x:i?.178:-.178,thigh,shin,foot:-thigh-shin,kneeY:hip-A*Math.cos(thigh),kneeZ:forward-A*Math.sin(thigh),footZ};
 });
 const turn=Math.max(-1,Math.min(1,((r.targetLane-1)*RAIL.lane-r.x)/1.35))*(reduced?.4:1);
 return {duck:d,hip,forward,lean,turn,legs};
}

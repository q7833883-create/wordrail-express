import {RAIL,type Runner} from '../runner';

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
 const tumble=r.rollProgress;
 return {x:r.x,y:r.y,z:tumble===null?0:-.24*Math.sin(Math.PI*tumble),pitch,stance:!r.sliding&&tumble===null};
}

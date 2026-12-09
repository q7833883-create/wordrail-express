import {RAIL,type Runner} from '../runner';
import {ease} from './runner-motion';

/** Original track board proportions and paints; also used by Canvas so
 * the low-clearance silhouette and identifier agree across backends. */
export const SKATE={
 width:.65,length:1.52,top:.236,edge:.183,wheel:.102,wheelY:.104,wheelX:.271,axle:.46,
 rose:0xe681a8,cream:0xffe4b8,frame:0x51354b,deck:0xd45e73,grip:0x293d4e,
 ply:0xd8ad75,truck:0x6c838b,tire:0xb9694d,hub:0xf2cd94,
} as const;

type BoardTransform={x:number;y:number;z:number;pitch:number};

/** Single deck transform shared by both renderers and the rider. +v points down the track. */
export function boardPoint(b:BoardTransform,u:number,h:number,v:number){
 const s=Math.sin(b.pitch),c=Math.cos(b.pitch);
 return {x:b.x+u,y:b.y+h*c+v*s,z:b.z+v*c-h*s};
}

function trick(r:Runner){
 const age=r.elapsed-r.skateJumpAt,landAge=r.elapsed-r.skateLandAt;
 // Wind up for two frames, tap the tail, then level the nose with the front foot.
 const load=!r.grounded&&age>=0?ease(age/.018)*(1-ease((age-.027)/.055)):0;
 const pop=!r.grounded&&age>=0?ease((age-.023)/.069)*(1-ease((age-.10)/.18)):0;
 const catchLand=r.grounded&&landAge>=0?Math.max(.22,r.skateLandForce)*(1-ease(landAge/.24)):0;
 return {load,pop,catchLand};
}

export function boardView(r:Runner,reduced=false){
 if(!r.boardRiding||r.dead)return null;
 let pitch=0,lift=0;
 if(r.surface==='ramp')for(const e of r.entities){
  if(e.kind!=='ramp'||Math.abs(r.z-e.z)>(e.length??1)*.5+.007)continue;
  if(e.surf&&e.surfRail!==r.surf?.route||!e.surf&&Math.abs(r.x-e.x)>1.22)continue;
  pitch=Math.atan(((e.surf==='exit'?RAIL.roof+e.y:RAIL.roof)*(e.variant===2||e.surf==='exit'?-1:1))/(e.length??1));
  break;
 }
 if(!r.grounded){
  const {pop}=trick(r),motion=reduced?.54:1;
  const level=1-ease(Math.max(0,r.y-r.surfaceY)/1.4);
  pitch=motion*(.59*pop-(r.vy<0?.105*level*(1-ease((.23-Math.max(0,r.y-r.surfaceY))/.23)):0));
  // During the tail tap the board rotates around its rear wheel instead of
  // lifting from its center; blend that correction away as it levels out.
  if(pitch>0)lift=SKATE.axle*Math.sin(pitch)+SKATE.wheelY*(1-Math.cos(pitch));
 }
 return {x:r.x,y:r.y+lift,z:0,pitch};
}

// Solve both knees towards their individual board-space ankle points. Ramps,
// flight and camera movement then transform the rig and deck together.
export function skatePose(r:Runner,reduced=false){
 const p=r.crouchProgress,d=p===null?0:.81*ease(p/.17)*(1-ease((p-.73)/.27));
 const {load,pop,catchLand}=r.boardRiding?trick(r):{load:0,pop:0,catchLand:0},motion=reduced?.64:1;
 const air=!r.grounded?.07:0;
 const compression=Math.max(.465*d/.81,.185*load*motion,.235*catchLand*motion);
 const hip=.758-compression-air-.095*pop*motion,forward=.05-.12*d-(.125*load+.066*pop)*motion;
 const lean=-.14-.69*d/.81+(.28*pop-.28*catchLand-.22*load)*motion;
 const legs=[.266,-.284].map((base,i)=>{
  const footZ=base+(i?-.039*load:.093*pop)*motion,footY=.132+(i===0?.072*pop*motion:0);
  const z=footZ-forward,down=hip-footY,dist=Math.hypot(down,z),A=.374,B=.345;
  const acos=(v:number)=>Math.acos(Math.max(-1,Math.min(1,v)));
  const thigh=Math.atan2(z,down)+acos((A*A+dist*dist-B*B)/(2*A*dist));
  const shin=acos((A*A+B*B-dist*dist)/(2*A*B))-Math.PI;
  return {x:i?.159:-.159,thigh,shin,foot:-thigh-shin,kneeY:hip-A*Math.cos(thigh),kneeZ:forward+A*Math.sin(thigh),footZ,footY};
 });
 const turn=Math.max(-1,Math.min(1,((r.targetLane-1)*RAIL.lane-r.x)/1.35))*(reduced?.4:1);
 return {duck:d,hip,forward,lean,turn,legs,pop:pop*motion,catch:catchLand*motion};
}

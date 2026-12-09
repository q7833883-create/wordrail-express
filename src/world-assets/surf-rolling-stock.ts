/** A continuous playable deck made from visible, coupled short wagons.
 * Wagon frames follow the rail chord; wheel centres follow the track itself.
 * The suspension moves the sprung body and the runway, not the wheel tread. */
import {RAIL,type Entity} from '../runner';
import {surfRailX,type SurfState} from '../surf';
import type {SurfPainter,SurfPoint,SurfSide} from './surf-track';

export const SURF_GAUGE=.733,SURF_RAIL_TOP=.147,SURF_WHEEL_RADIUS=.37;
const WHITE=0xfff5e1, STEEL=0x344953, UNDER=0x26343a, BLACK=0x202b32, RIM=0x879396;
const ANGLES=Array.from({length:9},(_,i)=>[Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)] as const);
const SIDES=[-1,1] as const;
const RED={wall:0xb64b40,shade:0x7f3835,light:0xe98869,top:0xa8624f,indoor:0xd67c64,glass:0x4d7587};
const BLUE={wall:0x436779,shade:0x304b5a,light:0x8ba5a9,top:0x7e8980,indoor:0xe7b55e,glass:0x446b7a};

/** Gauge offset is applied about the local tangent, not in global X. */
export function railPoint(route:NonNullable<Entity['surfRail']>,distance:number,across:number,y:number,z:number):SurfPoint{
 const cx=surfRailX(route,distance),slope=surfRailX(route,distance+.5)-surfRailX(route,distance-.5);
 const scale=1/Math.hypot(1,slope);
 return [cx+across*scale,y,z-across*slope*scale];
}
export function paintRollingStock(p:SurfPainter,e:Entity,z:number,cameraX:number,scene?:SurfState){
 const route=e.surfRail??(e.surf?.startsWith('red')?'red':'slow');
 const L=e.length??1,N=z-L*.5,F=z+L*.5,w=RAIL.roofHalfWidth;
 const y=e.y,roof=y+RAIL.roof,deck=e.surf?.endsWith('deck'),cab=e.surf?.endsWith('cab');
 const color=route==='red'?RED:BLUE;
 const count=deck?Math.max(1,Math.round(L/11)):1, unit=L/count;
 const abs=(s:number)=>e.z-z+s;
 const track=(d:number)=>scene?surfRailX(route,abs(d)-scene.start):e.x;

 // Each bogie is guided by its two rail contact points; the spring stroke
 // on the body cannot push a wheel into (or pull it off) the track.
 const wheels=(at:number,cameraSide:SurfSide)=>{
  const atPoint=(across:number,h:number,s:number):SurfPoint=>
   scene?railPoint(route,abs(s)-scene.start,across,h,s):[e.x+across,h,s];
  for(const d of [at-.49,at+.49]){
   if(d< -6.8||d>34)continue;
   const cy=SURF_RAIL_TOP+SURF_WHEEL_RADIUS;
   const face=(r:number,a:number)=>{
    const [c,s]=ANGLES[a];return atPoint(cameraSide*(SURF_GAUGE+.038),cy+s*r,d+c*r);
   };
   const tip=face(0,0);
   for(let i=0;i<8;i++)p.face(i<4?0x39454a:BLACK,tip,face(SURF_WHEEL_RADIUS,i),face(SURF_WHEEL_RADIUS,i+1));
   p.face(RIM,face(.19,0),face(.19,2),face(.19,4),face(.19,6),undefined,true);
  }
  const a=cameraSide*.92;
  p.face(STEEL,atPoint(a,.48,at-.61),atPoint(a,.48,at+.61),
   atPoint(a,.59,at+.74),atPoint(a,.59,at-.74),undefined,true);
 };

 for(let i=count-1;i>=0;i--){
  const low=N+i*unit,high=low+unit;
  if(high< -8.8||low>136)continue;
  const a=low+(deck?.28:.10),b=high-(deck?.28:.10);
  const slope=(track(b)-track(a))/(b-a),norm=1/Math.hypot(1,slope);
  const pt=(o:number,h:number,s:number):SurfPoint=>[track(a)+(s-a)*slope+o*norm,h,s-o*slope*norm];
  const mid=track((a+b)*.5),side:SurfSide=cameraX<=mid?-1:1;
  const top=(ink:number,h:number,hw:number,from:number,to:number,paint=false)=>{
   p.face(ink,pt(-hw,h,from),pt(hw,h,from),pt(hw,h,to),pt(-hw,h,to),undefined,paint);
  };
  const flank=(ink:number,from:number,to:number,bot:number,t:number,hw:number,paint=false)=>{
   const k=side*hw;
   p.face(ink,pt(k,bot,from),pt(k,bot,to),pt(k,t,to),pt(k,t,from),side,paint);
  };
  const end=(ink:number,d:number,bot:number,t:number,hw:number,paint=false)=>{
   p.face(ink,pt(-hw,bot,d),pt(hw,bot,d),pt(hw,t,d),pt(-hw,t,d),undefined,paint);
  };
  const shell=(c:number,tint:number,bot:number,t:number,hw:number,from:number,to:number)=>{
   flank(c,from,to,bot,t,hw);
   // WebGL sees both faces; Canvas suppresses the opposite side.
   const k=-side*hw;
   p.face(c,pt(k,bot,from),pt(k,bot,to),pt(k,t,to),pt(k,t,from),(-side) as SurfSide);
   top(tint,t,hw,from,to);
   end(c,to,bot,t,hw);
   end(c,from,bot,t,hw);
  };
  const chassis=y+.62,bodyBase=deck?roof-.67:chassis;
  const height=deck?roof:y+(cab?3.04:2.83);
  // Tops bridge the tiny coupler gap at exactly the simulated walking Y.
  // The black split underneath and end panels still mark a real joint.
  if(deck){
   if(i===0)top(STEEL,roof,w,low,a);
   top(STEEL,roof,w,b,high+(i<count-1?.28:0));
   shell(UNDER,STEEL,chassis+.17,chassis+.55,.82,a+.02,b-.02);
   for(const d of [a+1.17,b-1.17])shell(STEEL,UNDER,chassis+.10,bodyBase+.08,.81,d-.50,d+.50);
  }
  shell(UNDER,STEEL,chassis-.08,chassis+.14,.94,a-.14,b+.14);
  wheels(a+1.03,side);wheels(b-1.03,side);
  shell(STEEL,STEEL,y+.59,y+.72,.21,low-.36,a+.40);
  shell(color.wall,color.top,bodyBase,height,w,a,b);
  flank(color.shade,a+.015,b-.015,bodyBase+.06,bodyBase+.24,w+.006,true);
  flank(color.light,a+.015,b-.015,height-.12,height-.048,w+.006,true);
  if(deck){
   // Ribbed sides read as freight frames rather than passenger windows.
   // The patterned edge separates the otherwise clear runway from a cab.
   for(let j=1;j<6;j++){
    const d=a+(b-a)*j/6;
    flank(color.shade,d-.035,d+.035,bodyBase+.18,height-.12,w+.009,true);
   }
   for(const sg of SIDES){
    const k=sg*.97,m=sg*1.016;
    p.face(0xdacba0,pt(k,roof,a),pt(m,roof,a),pt(m,roof,b),pt(k,roof,b),undefined,true);
   }
   for(let j=0;j<3;j++){
    const d=a+.82+j*.62, k=side*(w+.012);
    p.face(route==='red'?WHITE:0xeac88b,pt(k,roof-.50,d),pt(k,roof-.50,d+.25),
     pt(k,roof-.14,d+.75),pt(k,roof-.14,d+.50),side,true);
   }
  }else if(cab){
   flank(color.glass,a+.55,a+2.40,y+2.08,y+2.68,w+.01,true);
   flank(UNDER,a+1.40,a+1.48,y+2.08,y+2.68,w+.014,true);
   end(UNDER,a-.012,y+1.96,y+2.81,1.03,true);
   end(color.glass,a-.02,y+2.06,y+2.72,.92,true);
   for(const sg of SIDES){
    const d=a-.032,k=sg*.77;
    p.face(0xfbe1a4,pt(k-.13,y+1.30,d),pt(k+.13,y+1.30,d),pt(k+.13,y+1.48,d),pt(k-.13,y+1.48,d),undefined,true);
   }
  }else{
   for(let j=1;j<9;j++){
    const d=a+(b-a)*j/9;
    flank(color.shade,d-.042,d+.042,y+1.00,height-.15,w+.008,true);
   }
  }
  if(!deck&&a>-6.3&&a<50){
   const d=a-.011;
   end(color.shade,d,bodyBase+.11,bodyBase+.54,w-.10,true);
   for(let k=-2;k<=2;k++){
    const h=k*.34;
    p.face(route==='red'?WHITE:0xeac88b,pt(h,y+.84,d),pt(h+.13,y+.84,d),
     pt(h+.39,y+1.18,d),pt(h+.26,y+1.18,d),undefined,true);
   }
  }
 }
}

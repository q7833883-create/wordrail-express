/** Shared artwork for the train-surfing spur. Coordinates are in simulation
 * metres (+z forward); opaque relief never alters the gameplay surfaces. */
import {RAIL,type Entity,type Runner} from '../runner';
import {SURF,exitCenter,exitHeight,surfRailX,type SurfState} from '../surf';
import {paintRollingStock,railPoint,SURF_GAUGE,SURF_RAIL_TOP} from './surf-rolling-stock';

export type SurfPoint=readonly [x:number,y:number,z:number];
export type SurfSide=-1|1;
export interface SurfPainter{
 block:(x:number,y:number,z:number,w:number,h:number,l:number,face:number,top:number,side:number)=>void;
 face:(color:number,a:SurfPoint,b:SurfPoint,c:SurfPoint,d?:SurfPoint,side?:SurfSide,painted?:boolean)=>void;
}
const S=[-1,1] as const;
const smooth=(a:number,b:number,n:number)=>{const q=Math.min(1,Math.max(0,(n-a)/(b-a)));return q*q*(3-2*q)};
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
export const SURF_SPUR_START=-84, SURF_SPUR_END=SURF.length+54;
export const surfDamp=(old:number,next:number,rate:number,step:number)=>lerp(old,next,1-Math.exp(-rate*step));
export function surfGroundY(s:SurfState|undefined,x:number,y:number,z:number){
 if(!s||y<=-.245||x<=4.32||x>=13.9||z<s.start+SURF_SPUR_START-12||z>s.start+SURF_SPUR_END+12)return y;
 const u=z-s.start,k=smooth(4.32,4.71,x)*(1-smooth(10.42,13.9,x))*smooth(SURF_SPUR_START-12,SURF_SPUR_START,u)*(1-smooth(SURF_SPUR_END,SURF_SPUR_END+12,u));
 return lerp(y,-.245,k);
}
export function surfHidesProp(s:SurfState|undefined,x:number,z:number){
 return !!s&&x>4.7&&x<12.1&&z>=s.start+SURF_SPUR_START&&z<=s.start+SURF_SPUR_END+1;
}

/** Keep ordinary play unchanged. The rightward hold is essential framing;
 * pullback and advance anticipation are only cinematic garnish. */
export function surfView(r:Runner,reduced:boolean){
 const s=r.surf,outside=Math.max(0,r.x-RAIL.lane);
 const anticipating=!!s&&r.z>=s.start-16&&r.z<s.end;
 const progress=anticipating?r.z-s.start:-17;
 const proximity=smooth(-16,13,progress)*(s?.active?1:1-smooth(117,145,progress));
 return {
  pan:outside*.92+proximity*(reduced?.23:.58),
  minimum:Math.max(0,outside-1.47),
  aim:smooth(.35,2.75,outside),
  extra:!reduced&&s?.active?Math.max(0,Math.min(1,s.pullback)):0,
 };
}
export const SURF_LENS={back:1.65,lift:.86,look:.51} as const;

export function surfObject(p:SurfPainter,e:Entity,z:number,time:number,reduced:boolean,cameraX:number,scene?:SurfState){
 const kind=e.surf;if(!kind)return;
 const {x,y}=e,L=e.length??1,n=z-L*.5,f=z+L*.5,w=RAIL.roofHalfWidth,roof=y+RAIL.roof;
 const horizontal=(color:number,cx:number,a:number,b:number,half:number,top:number)=>{
  p.face(color,[cx-half,top,a],[cx+half,top,a],[cx+half,top,b],[cx-half,top,b],undefined,true);
 };
 if(kind==='pad'){
  const top=.18;
  p.block(x,.066,z,2.17,.114,L,0x2c5875,0x2a6485,0x274859);
  horizontal(0x407d9d,x,n+.035,f-.035,1.045,top);
  horizontal(0x284d6e,x,n+.13,f-.13,.86,top);
  for(const sg of S)horizontal(0x8fd2da,x+sg*.94,n+.20,f-.20,.034,top);
  // Identical geometric guidance even with motion turned off. The running
  // sheen is paint, not a sprite hiding the touchdown.
  const steps=Math.min(6,Math.max(2,Math.floor(L/1.75)));
  for(let i=0;i<steps;i++){
   const d=n+(i+.52)*L/steps,ink=reduced||Math.sin(time*5-i*1.16)>.1?0xd7f7ef:0x83c4d3;
   p.face(ink,[x-.56,top,d-.51],[x+.53,top,d-.04],[x+.53,top,d+.09],[x-.56,top,d-.33],undefined,true);
   p.face(ink,[x+.53,top,d-.04],[x+.53,top,d+.09],[x-.50,top,d+.50],[x-.50,top,d+.30],undefined,true);
  }
  return;
 }
 if(kind==='exit'){
  const endX=e.endX??RAIL.lane;
  const pt=(off:number,t:number):SurfPoint=>[exitCenter(x,endX,t)+off,exitHeight(roof,t),lerp(n,f,t)];
  const plane=(color:number,a:number,b:number,t0:number,t1:number,ink=true)=>p.face(color,pt(a,t0),pt(b,t0),pt(b,t1),pt(a,t1),undefined,ink);
  for(let i=0;i<12;i++){
   const u=i/12,v=(i+1)/12;
   for(const sg of S){
    const a=pt(sg*w,u),b=pt(sg*w,v);
    p.face(sg<0?0x314b57:0x3f5964,a,b,[b[0],Math.max(-.09,b[1]-.35),b[2]],[a[0],Math.max(-.09,a[1]-.35),a[2]],sg);
   }
   plane(0x496879,-w,w,u,v,false);
   plane(0x638592,-.82,.82,u,v);
   for(const sg of S)plane(0xf3ce86,sg*1.055-.04,sg*1.055+.04,u,v);
  }
  for(const t of [.17,.38,.59,.79]){
   const a=pt(-.49,t-.027),b=pt(0,t+.024),c=pt(.49,t-.027),d=pt(.49,t-.067),h=pt(0,t-.012),j=pt(-.49,t-.067);
   p.face(0xffe3a6,a,b,h,j,undefined,true);p.face(0xffe3a6,b,c,d,h,undefined,true);
  }
  plane(0xf9df9d,-w,w,.959,.985);
  return;
 }
 if(kind==='tube'){
  // Airy railway windbreak: flared ribs and a clear span above both the
  // rider and a high jump. No side panels or low crossbar in the lane.
  const arch=[[-1.96,1.12],[-1.96,5.58],[-1.51,7.49],[-.76,8.25],[0,8.48],[.76,8.25],[1.51,7.49],[1.96,5.58],[1.96,1.12]] as const;
  const lip=(i:number,depth:number,off:number):SurfPoint=>[x+arch[i][0]*(1+off),y+arch[i][1]*(1+off),depth];
  const rib=(s:number,ink:number)=>{for(let i=0;i<arch.length-1;i++){
   p.face(ink,lip(i,s,-.016),lip(i+1,s,-.016),lip(i+1,s,.021),lip(i,s,.021));
  }};
  // The open ends are brighter; long crown strips show the tube even
  // when the runner is already past its first arch.
  for(const i of [2,3,4,5]){
   p.face(i===3||i===4?0x7196a5:0x50717e,lip(i,n,0),lip(i+1,n,0),lip(i+1,f,0),lip(i,f,0));
  }
  for(const j of [1,7]){
   p.face(0xe0aa6a,lip(j,n,-.008),lip(j,f,-.008),lip(j,f,.013),lip(j,n,.013));
  }
  rib(f,0x557d8b);rib(n+L*.66,0x608b9b);rib(n+L*.34,0x6d97a2);rib(n,0xe6bd80);
  for(const sg of S)for(const depth of [n,f]){
   p.block(x+sg*1.96,y+.04,depth,.38,1.2,.44,0x415d6a,0xb2bbc0,0x657b80);
   p.block(x+sg*1.96,y+.76,depth,.41,.055,.47,0xf4bd75,0xf9d796,0xd18f57);
  }
  return;
 }
 paintRollingStock(p,e,z,cameraX,scene);
}
/** Low ballast and steel. No game objects or collision in this structure. */
export function surfSidings(p:SurfPainter,r:Runner){
 const s=r.surf;if(!s)return;
 const offset=s.start-r.z;
 const lo=Math.max(SURF_SPUR_START,-7-offset),hi=Math.min(SURF_SPUR_END,138-offset);if(lo>=hi)return;
 for(const route of ['slow','red'] as const){
  const first=lo,curveIn=23,curveOut=79;if(hi<=first)continue;
  const span=(color:number,delta:number,half:number,y:number,a:number,b:number)=>{
   if(a>=b)return;
   const left=(d:number)=>railPoint(route,d,delta-half,y,offset+d),right=(d:number)=>railPoint(route,d,delta+half,y,offset+d);
   p.face(color,left(a),right(a),right(b),left(b));
  };
  const each=(color:number,c:number,w:number,y:number)=>{
   span(color,c,w,y,first,Math.min(hi,curveIn));
   for(let a=Math.max(first,curveIn);a<Math.min(hi,curveOut);){
    const b=Math.min(hi,curveOut,a+5.6);span(color,c,w,y,a,b);a=b;
   }
   span(color,c,w,y,Math.max(first,curveOut),hi);
  };
  each(0x7c8277,0,1.285,-.093);
  each(0x91998b,0,1.173,-.052);
  for(let a=Math.ceil(first/2.42)*2.42;a+1.1<hi;a+=2.42){
   if(a+offset>94&&Math.round(a/2.42)%2!==0)continue;
   span(0x5d5b52,0,1.06,.037,a,a+.29);
  }
  for(const side of S){
   each(0x4e5f65,side*SURF_GAUGE,.060,.097);
   each(0x9fada5,side*SURF_GAUGE,.043,SURF_RAIL_TOP);
  }
 }

 // Crossover from the right main line to the freight siding. Keep its
 // visible rail heads inset at the ends to avoid depth fighting at the frog.
 const from=43,to=83;
 const point=(u:number,gauge:number,y:number):SurfPoint=>[
  lerp(RAIL.lane,surfRailX('red',u),smooth(from,to,u))+gauge,y,offset+u];
 if(hi>from&&lo<to)for(let u=from;u<to;u+=4){
  const a=Math.max(u,lo),b=Math.min(u+4,to,hi);if(a>=b)continue;
  for(const sg of S){
   const c=sg*SURF_GAUGE;
   p.face(0x506261,point(a,c-.055,.104),point(a,c+.055,.104),point(b,c+.055,.104),point(b,c-.055,.104));
   p.face(0xb0bab0,point(a,c-.042,.144),point(a,c+.042,.144),point(b,c+.042,.144),point(b,c-.042,.144));
  }
 }
}

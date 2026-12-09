/** Shared artwork for the train-surfing spur. Coordinates are in simulation
 * metres (+z forward); opaque relief never alters the gameplay surfaces. */
import {RAIL,type Entity,type Runner} from '../runner';
import {SURF,exitCenter,exitHeight,surfRailX,type SurfState} from '../surf';

export type SurfPoint=readonly [x:number,y:number,z:number];
export type SurfSide=-1|1;
export interface SurfPainter{
 block:(x:number,y:number,z:number,w:number,h:number,l:number,face:number,top:number,side:number)=>void;
 face:(color:number,a:SurfPoint,b:SurfPoint,c:SurfPoint,d?:SurfPoint,side?:SurfSide,painted?:boolean)=>void;
}
const S=[-1,1] as const;
const smooth=(a:number,b:number,n:number)=>{const q=Math.min(1,Math.max(0,(n-a)/(b-a)));return q*q*(3-2*q)};
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
export const SURF_SPUR_END=SURF.length+24;
export const surfDamp=(old:number,next:number,rate:number,step:number)=>lerp(old,next,1-Math.exp(-rate*step));
export function surfGroundY(s:SurfState|undefined,x:number,y:number,z:number){
 if(!s||y<=-.245||x<=4.32||x>=13.9||z<s.start-9||z>s.start+SURF_SPUR_END+12)return y;
 const u=z-s.start,k=smooth(4.32,4.71,x)*(1-smooth(10.42,13.9,x))*smooth(-9,0,u)*(1-smooth(SURF_SPUR_END,SURF_SPUR_END+12,u));
 return lerp(y,-.245,k);
}
export function surfHidesProp(s:SurfState|undefined,x:number,z:number){
 return !!s&&x>4.7&&x<12.1&&z>=s.start-1&&z<=s.start+SURF_SPUR_END+1;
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

const RED={skin:0xc64e40,flank:0x923943,rim:0xf8b578,deck:0xb55752,inlay:0xffe6b8,base:0x334452,shadow:0x662f40,hood:0xf38b62,glass:0x324e66,light:0xb7dee1};
const SLOW={skin:0x517685,flank:0x33576c,rim:0xe7b758,deck:0x758c82,inlay:0xf6dd9c,base:0x2f4452,shadow:0x345361,hood:0xc7874d,glass:0x29485e,light:0xbbded9};

export function surfObject(p:SurfPainter,e:Entity,z:number,time:number,reduced:boolean,cameraX:number){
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
 const red=kind.startsWith('red'),deck=kind.endsWith('deck'),cab=kind.endsWith('cab'),paint=red?RED:SLOW;
 const close=n<38,nearVisible=n> -5.7,paintSide:SurfSide=cameraX<=x?-1:1;
 const count=Math.min(16,Math.max(1,Math.round(L/8.75)));
 p.block(x,y+.17,z,1.76,.34,L,paint.base,paint.base,paint.base);
 p.block(x,y+.38,z,2*w,RAIL.roof-.38,L,paint.skin,paint.deck,paint.flank);
 // A continuous clear deck is painted flush: these lines add no height.
 horizontal(paint.deck,x,n,f,w,roof);
 for(const sg of S){
  horizontal(paint.inlay,x+sg*1.038,n,f,.029,roof);
  horizontal(paint.shadow,x+sg*1.155,n,f,.020,roof);
 }
 const nearStrip=(color:number,ox:number,ax:number,v0:number,v1:number)=>{
  if(!nearVisible)return;
  p.face(color,[x+ox,y+v0,n-.007],[x+ax,y+v0,n-.007],[x+ax,y+v1,n-.007],[x+ox,y+v1,n-.007],undefined,true);
 };
 const sideAt=(color:number,side:SurfSide,sv0:number,sv1:number,a:number,b:number)=>{
  if(side!==paintSide)return;
  const sx=x+side*(w+.003);
  p.face(color,[sx,y+sv0,a],[sx,y+sv0,b],[sx,y+sv1,b],[sx,y+sv1,a],side,true);
 };
 sideAt(paint.shadow,paintSide,.43,.77,n,f);
 sideAt(paint.rim,paintSide,.80,.91,n,f);
 sideAt(paint.hood,paintSide,2.29,2.43,n,f);
 const sx=x+paintSide*(w+.007);
 for(let i=0;i<count;i++){
  const nose=n+i*L/count,step=L/count;
  for(const q of [.22,.36,.50]){
   const a=nose+q*step,b=Math.min(f-.06,a+(red?.72:.61)),end=Math.min(f-.03,b+.66);
   if(a+1.22<-7||a>92)continue;
   p.face(red?0xfff5e1:0xe6c587,[sx,y+.93,a],[sx,y+.93,b],[sx,y+(red?1.55:1.37),end],[sx,y+(red?1.55:1.37),Math.min(f-.05,a+.66)],paintSide,true);
  }
 }
 if(deck){
  for(let i=1;i<count;i++){
   const edge=n+L*i/count;
   horizontal(paint.shadow,x,edge-.024,edge+.024,w,roof);
   // Continuity marker also visible above the side panels; keep the middle
   // of the red deck completely clear as the landing surface.
   if(red)for(const sign of S)for(let k=0;k<3;k++){
    const s=edge+.32+k*.29,a=x+sign*.82,b=x+sign*1.16;
    p.face(0xfff5e1,[a,roof,s],[a,roof,s+.11],[b,roof,s+.29],[b,roof,s+.18],undefined,true);
   }
  }
  const step=L/count;
  for(let j=0;j<count;j++){
   const center=n+(j+.5)*step;if(center>88)continue;
   const pane=Math.min(1.45,step*.21);
   for(const sign of S){
    const s0=center+sign*pane*.74;
    sideAt(paint.base,paintSide,1.45,2.11,s0-pane*.55,s0+pane*.55);
    if(close)sideAt(paint.glass,paintSide,1.54,2.04,s0-pane*.47,s0+pane*.47);
   }
  }
  if(close){
   nearStrip(paint.shadow,-1.02,1.02,.51,1.13);
   nearStrip(paint.flank,-.92,.92,1.37,2.20);
  }
  return;
 }
 // Cab and cargo have a bolder end-face hatch. The platform
 // stays empty and marks only its edges.
 if(nearVisible){
  nearStrip(paint.shadow,-w,w,.43,1.17);
  nearStrip(paint.hood,-1.085,1.085,1.19,2.31);
  nearStrip(paint.inlay,-.99,.99,.835,.875);
  for(let i=-2;i<=2;i++){
   const a=i*.364-.172,b=a+.163;
   p.face(paint.inlay,[x+a,y+.51,n-.013],[x+b,y+.51,n-.013],[x+b+.31,y+1.066,n-.013],[x+a+.31,y+1.066,n-.013],undefined,true);
  }
  if(cab){
   nearStrip(paint.base,-1.024,1.024,1.44,2.314);
   nearStrip(paint.glass,-.923,.923,1.53,2.217);
   nearStrip(paint.light,-.875,.28,2.13,2.214);
   nearStrip(paint.base,-.028,.028,1.52,2.225);
   for(const sg of S)nearStrip(0xffe2a7,sg*.77-.16,sg*.77+.16,1.18,1.356);
  }else{
   nearStrip(paint.skin,-.83,.83,1.37,2.219);
   for(const sg of S)nearStrip(paint.inlay,sg*.72-.027,sg*.72+.027,1.40,2.15);
  }
 }
 // Deckward edge of the hazard has legible striped paint from above.
 const strip0=n+Math.min(.20,L*.13),strip1=strip0+Math.min(.43,L*.26);
 horizontal(paint.shadow,x,strip0,strip1,1.06,roof);
 for(let i=-2;i<=2;i++){
  const a=x+i*.352-.134;
  p.face(paint.inlay,[a,roof,strip0],[a+.14,roof,strip0],[a+.31,roof,strip1],[a+.17,roof,strip1],undefined,true);
 }
}
/** Low ballast and steel. No game objects or collision in this structure. */
export function surfSidings(p:SurfPainter,r:Runner){
 const s=r.surf;if(!s)return;
 const offset=s.start-r.z;
 const lo=Math.max(0,-6-offset),hi=Math.min(SURF_SPUR_END,138-offset);if(lo>=hi)return;
 for(const route of ['slow','red'] as const){
  const first=lo,curveIn=23,curveOut=79;if(hi<=first)continue;
  const span=(color:number,delta:number,half:number,y:number,a:number,b:number)=>{
   if(a>=b)return;
   const n=surfRailX(route,a)+delta,f=surfRailX(route,b)+delta;
   p.face(color,[n-half,y,offset+a],[n+half,y,offset+a],[f+half,y,offset+b],[f-half,y,offset+b]);
  };
  const each=(color:number,c:number,w:number,y:number)=>{
   span(color,c,w,y,first,Math.min(hi,curveIn));
   for(let a=Math.max(first,curveIn);a<Math.min(hi,curveOut);){
    const b=Math.min(hi,curveOut,a+5.6);span(color,c,w,y,a,b);a=b;
   }
   span(color,c,w,y,Math.max(first,curveOut),hi);
  };
  each(0x7c8277,0,1.35,-.093);
  each(0x91998b,0,1.173,-.052);
  for(let a=Math.ceil(first/2.42)*2.42;a+1.1<hi;a+=2.42){
   if(a+offset>94&&Math.round(a/2.42)%2!==0)continue;
   span(0x596666,0,1.012,.037,a,a+.29);
  }
  for(const side of S){
   each(0x4e5f65,side*.733,.058,.097);
   each(0xc5d2cd,side*.733,.041,.147);
  }
 }
}

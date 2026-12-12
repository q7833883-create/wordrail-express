import {STOP_PAINT,TRACK_PAINT,stopDepth,type TrackCue} from './gate-signs';
import {SKATE} from './skate-board';
import * as T from 'three';
import {RAIL} from '../runner';
import {BOARD_PAINTS,type BoardPaint} from '../board-shop';
export const PI=Math.PI;
export const P={ink:0x243e46,teal:0x127c7e,sea:0x298f88,aqua:0x53d2b3,light:0xcde7ce,white:0xfff4d8,amber:0xffb326,orange:0xf8753f,red:0xce493e,rail:0x435c5a,steel:0xa6b5a6,slab:0x899b8b,sleeper:0x54675e};
export type Shape='box'|'round'|'disc'|'post'|'wedge'|'gem'|'bush'|'coach'|'cab'|'bevel';
function wedge(){
 // z+ is the approaching low end; z- is the tall end.
 const a=[-.5,-.5,.5],b=[.5,-.5,.5],c=[.5,-.5,-.5],d=[-.5,-.5,-.5],e=[-.5,.5,-.5],f=[.5,.5,-.5];
 const p=[...a,...b,...f,...a,...f,...e,...a,...e,...d,...c,...f,...b,...d,...e,...f,...d,...f,...c,...a,...d,...c,...a,...c,...b];
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;
}
// Unit swept profiles with gently chamfered shoulders, hitbox-sized roof
// deck and broad, blunt cab. +Z is the approaching face in view space.
const carProfile=[[-.397,-.5],[.397,-.5],[.478,-.430],[.5,-.224],[.497,.238],[.473,.386],[.442,.5],[-.442,.5],[-.473,.386],[-.497,.238],[-.5,-.224],[-.478,-.430]];
const panelProfile=[[-.42,-.5],[.42,-.5],[.5,-.32],[.5,.32],[.42,.5],[-.42,.5],[-.5,.32],[-.5,-.32]];
function swept(profile:number[][],cab=false){
 const rings=([-0.5,...(cab?[.12]:[]),.5]).map((z,r)=>profile.map(([x,y])=>{
  const end=cab&&r===2,shoulder=cab&&r===1;
  const shoulderCut=end?.89:shoulder?.97:1;
  // Two sloped brows form a compact helmet silhouette: small lead at the
  // centre, raked window and tucked-under chin. Same vertex budget as v1.5.
  const bevel=end?(Math.max(0,y-.08)*.255+Math.max(0,-y-.27)*.20):0;
  return [x*shoulderCut,y,z-bevel];
 }));
 const a:number[]=[],face=(p:number[],q:number[],r:number[])=>{a.push(...p,...q,...r)};
 for(let i=0;i<rings.length-1;i++){
  const [r,q]=[rings[i],rings[i+1]];
  for(let j=0;j<r.length;j++){const k=(j+1)%r.length;face(r[j],r[k],q[k]);face(r[j],q[k],q[j])}
 }
 const lo=rings[0],hi=rings.at(-1)!;
 for(let i=1;i<profile.length-1;i++){face(lo[0],lo[i+1],lo[i]);face(hi[0],hi[i],hi[i+1])}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();return g;
}
export const GEOS:Record<Shape,T.BufferGeometry>={
 box:new T.BoxGeometry(1,1,1),round:new T.SphereGeometry(.5,12,8),disc:new T.CylinderGeometry(.5,.5,1,18,1),
 post:new T.CylinderGeometry(.5,.5,1,8,1),wedge:wedge(),gem:new T.OctahedronGeometry(.5),bush:new T.IcosahedronGeometry(.5,0),
 coach:swept(carProfile),cab:swept(carProfile,true),bevel:swept(panelProfile),
};
export const MAT=new T.MeshLambertMaterial({color:0xffffff,flatShading:true});
const temp=new T.Object3D(),col=new T.Color(),v0=new T.Vector3(),v1=new T.Vector3(),up=new T.Vector3(0,1,0);
export interface Builder{
 add:(k:Shape,c:number,x:number,y:number,s:number,w:number,h:number,l:number,rx?:number,ry?:number,rz?:number)=>void;
 beam:(c:number,x1:number,y1:number,s1:number,x2:number,y2:number,s2:number,w:number,d?:number)=>void;
}
type Slots=Partial<Record<Shape,{m:T.Matrix4[];c:number[]}>>;
export class StaticBatch implements Builder{
 data:Slots={};target:T.Group;
 constructor(target:T.Group){this.target=target}
 put(k:Shape,c:number){const l=this.data[k]??={m:[],c:[]};l.m.push(temp.matrix.clone());l.c.push(c)}
 add(k:Shape,c:number,x:number,y:number,s:number,w:number,h:number,l:number,rx=0,ry=0,rz=0){
  temp.position.set(x,y,-s);temp.rotation.set(rx,ry,rz);temp.scale.set(w,h,l);temp.updateMatrix();this.put(k,c)
 }
 beam(c:number,x1:number,y1:number,s1:number,x2:number,y2:number,s2:number,w:number,d=w){
  v0.set(x2-x1,y2-y1,-s2+s1);const len=v0.length();if(len<.001)return;
  temp.position.set((x1+x2)/2,(y1+y2)/2,-(s1+s2)/2);temp.quaternion.setFromUnitVectors(up,v0.multiplyScalar(1/len));
  temp.scale.set(w,len,d);temp.updateMatrix();this.put('box',c)
 }
 finish(){for(const [k,data] of Object.entries(this.data)){
  const s=data!;const mesh=new T.InstancedMesh(GEOS[k as Shape],MAT,s.m.length);
  for(let i=0;i<s.m.length;i++){mesh.setMatrixAt(i,s.m[i]);mesh.setColorAt(i,col.setHex(s.c[i]))}
  mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
  mesh.computeBoundingSphere();this.target.add(mesh)
 }this.data={}}
}
// Fixed-capacity dynamic batches. Draw calls depend on the number of primitive shapes, not the number of coins or windows.
export class DynamicBatch implements Builder{
 target:T.Group; maps:Partial<Record<Shape,T.InstancedMesh>>={};
 constructor(target:T.Group,private material:T.Material=MAT,private capacity?:number){this.target=target}
 begin(){for(const m of Object.values(this.maps))if(m)m.count=0}
 put(k:Shape,c:number){let m=this.maps[k];if(!m){m=new T.InstancedMesh(GEOS[k],this.material,this.capacity??(k==='box'?6500:1600));m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.frustumCulled=false;m.count=0;this.target.add(m);this.maps[k]=m}
  const i=m.count;if(i>=m.instanceMatrix.count)return;m.setMatrixAt(i,temp.matrix);m.setColorAt(i,col.setHex(c));m.count=i+1
 }
 add(k:Shape,c:number,x:number,y:number,s:number,w:number,h:number,l:number,rx=0,ry=0,rz=0){temp.position.set(x,y,-s);temp.rotation.set(rx,ry,rz);temp.scale.set(w,h,l);temp.updateMatrix();this.put(k,c)}
 beam(c:number,x1:number,y1:number,s1:number,x2:number,y2:number,s2:number,w:number,d=w){v0.set(x2-x1,y2-y1,-s2+s1);const len=v0.length();if(len<.001)return;temp.position.set((x2+x1)/2,(y1+y2)/2,-(s2+s1)/2);temp.quaternion.setFromUnitVectors(up,v0.multiplyScalar(1/len));temp.scale.set(w,len,d);temp.updateMatrix();this.put('box',c)}
 end(){for(const m of Object.values(this.maps)){
  if(!m)continue;
  // In WebGL's bufferSubData a zero length means "to the end", not
  // "upload nothing". Do not submit inactive shapes or mark their buffers.
  m.visible=m.count>0;if(!m.visible)continue;
  m.instanceMatrix.clearUpdateRanges();m.instanceMatrix.addUpdateRange(0,m.count*16);m.instanceMatrix.needsUpdate=true;
  if(m.instanceColor){m.instanceColor.clearUpdateRanges();m.instanceColor.addUpdateRange(0,m.count*3);m.instanceColor.needsUpdate=true}
 }}
}
export const TRAIN_WIDTH=2*RAIL.roofHalfWidth, TRAIN_ROOF=RAIL.roof, COIN_DIAMETER=.76;
type RailPaint={shell:number;face:number;side:number;stripe:number;pin:number;roof:number;deck:number};
const RAIL_LIVERIES:readonly RailPaint[]=[
 {shell:0xf3e4c5,face:0xe6f1d8,side:0x237f76,stripe:0xe39242,pin:0xe9ae55,roof:0x467370,deck:0x80aa95},
 {shell:0xffebd0,face:0xf6e2c5,side:0xb74f3f,stripe:0xf2905e,pin:0xe7ad62,roof:0x445f70,deck:0x70909a},
 {shell:0xe9e5d2,face:0xe2eddf,side:0x43667f,stripe:0x5d9aaf,pin:0xeac072,roof:0x49676b,deck:0x789b90},
];
const EXPRESS:RailPaint={shell:0xf4dbb8,face:0xca503d,side:0xac453b,stripe:0xec9450,pin:0xffbc64,roof:0x435b69,deck:0x648994};
const SIDES=[-1,1] as const;
export function train(b:Builder,x:number,z:number,y:number,L:number,v:number,coming=false,rampEnd?:-1|1){
 const add=(shape:Shape,c:number,xx:number,yy:number,zz:number,w:number,h:number,l:number,rx=0,ry=0,rz=0)=>
  b.add(shape,c,x+xx,y+yy,z+zz,w,h,l,rx,ry,rz);
 const box=(c:number,xx:number,yy:number,zz:number,w:number,h:number,l:number)=>add('box',c,xx,yy,zz,w,h,l);
 const paint=coming?EXPRESS:RAIL_LIVERIES[Math.abs(v|0)%RAIL_LIVERIES.length];
 const W=TRAIN_WIDTH,nose=Math.min(1.53,L*.195),middle=Math.max(.12,L-nose*2);
 const distance=z-L*.5, close=distance<34, readable=distance<66;
 const charcoal=0x233b45,gasket=0x253d4c,glass=0x385d79,glaze=0x9ebec0;
 const sill=.357,shellTop=2.458, bodyY=(shellTop+sill)*.5,bodyH=shellTop-sill;
 // Opaque two-tone mechanical belly, and a thin, shoulder-shaped occlusion
 // patch under close cars. The contact patch is within a single lane.
 if(close)box(0x384c4b,0,.057,0,2.27,.012,L-.34);
 box(charcoal,0,.285,0,1.71,.221,L-.54);
 add('coach',paint.shell,0,bodyY,0,W,bodyH,middle);
 for(const end of SIDES){
  const f=end*L*.5, lead=end===-1, tilt=end*.20;
  if(end===rampEnd){
   // Square gangway end: no glass, lamps or cab nose poking through the incline.
   box(paint.shell,0,bodyY,f-end*nose*.5,W,bodyH,nose);
   box(paint.side,0,.735,f-end*nose*.5,W+.012,.73,nose);
   box(paint.stripe,0,1.216,f-end*nose*.5,W+.014,.18,nose);
   continue;
  }
  add('cab',paint.shell,0,bodyY,f-end*nose*.5,W,bodyH,nose,0,end>0?PI:0);
  // A high-contrast visor is recognisably a cab at the farthest view. The
  // raked shoulder, paint cheek, pale eyelids and central badge join as one
  // compact shape. The rear carriage does not repeat distant minute details.
  add('bevel',paint.face,0,1.510,f+end*.035,2.18,.808,.133);
  add('bevel',gasket,0,1.906,f+end*.013,2.12,.677,.109,tilt);
  add('bevel',glass,0,1.923,f+end*.066,1.98,.515,.055,tilt);
  box(gasket,0,1.924,f+end*.103,.051,.440,.027);
  add('bevel',paint.side,0,.850,f+end*.047,2.22,.569,.163);
  box(paint.pin,0,1.317,f+end*.108,1.88,.060,.024);
  add('bevel',charcoal,0,.440,f+end*.065,2.068,.253,.177);
  for(const side of SIDES){
   const lamp=side*.795;
   add('bevel',gasket,lamp,1.030,f+end*.129,.414,.237,.074);
   add('bevel',lead?(coming?0xffe6a0:0xf7d497):0xe78b65,lamp,1.030,f+end*.174,.294,.131,.032);
  }
  if(lead&&!coming&&readable){
   add('disc',charcoal,0,.935,f-.15,.42,.05,.42,PI/2);
   add('disc',paint.pin,0,.935,f-.182,.309,.035,.309,PI/2);
   for(const s of SIDES)for(let k=0;k<2;k++)
    add('box',paint.face,s*(.34-.034*k),.94-.078*k,f-.146,.29-.05*k,.047,.038,0,0,s*.18);
  }
  if(lead){
   // Window has an offset ribbon reflection, not repeated shiny detailing.
   if(readable){
    add('bevel',glaze,-.526,2.082,f+end*.091,.663,.053,.027,tilt,0,-.027);
    add('bevel',0x62899d,.608,1.965,f+end*.107,.115,.237,.019,tilt,0,-.15);
   }
   box(coming?0xffe4a2:paint.pin,0,2.331,f-end*.035,.267,.081,.076);
   if(coming){
    // Broad ivory forward chevron on the coral pilot; useful independently
    // of its movement and the separate halo/light cast rendered by World.
    for(const side of SIDES)add('box',0xffdc9b,side*.223,.796,f+end*.140,.413,.089,.023,0,0,-side*.39);
   }
   if(close)add('bevel',0x536774,0,.459,f+end*.185,.631,.167,.087);
  }
 }
 // Low crown with a flush safety-edged walkway. No roof decorations extend
 // high enough to misrepresent its physical elevation on the runner's ramp.
 // Partition the visible roof surface: a lower shell, a distinct walking
 // deck, and side paint alongside the deck rather than coplanar over it.
 add('coach',paint.roof,0,2.391,0,2.312,.256,L-.160);
 // Single full-length support under the two inset safety strips.
 box(paint.deck,0,TRAIN_ROOF-.024,0,W,.044,L);
 box(paint.deck,0,TRAIN_ROOF-.003,0,1.932,.006,L);
 for(const side of SIDES){
  box(paint.pin,side*1.014,TRAIN_ROOF-.003,0,.096,.006,L);
  box(paint.side,side*1.186,.788,0,.059,.555,middle+.510);
  box(paint.stripe,side*1.201,1.261,0,.045,.167,L-.691);
  box(gasket,side*1.196,1.892,0,.039,.599,middle+.051);
  if(close){
   // Broad shoulder reflection and a narrow polished separation above the skirt.
   box(0xd4e0d9,side*1.162,2.242,0,.055,.124,middle-.06);
   box(0xa1acaa,side*1.224,1.362,0,.013,.025,L-.82);
  }
 }
 const bays=Math.max(1,Math.floor(middle/(readable?2.24:3.24)));
 for(let j=0;j<bays;j++){
  const dz=(-.5+(j+.5)/bays)*middle, unit=middle/bays;
  const pane=Math.min(2.55,unit-.299);
  for(const side of SIDES){
   add(close?'bevel':'box',glass,side*1.223,1.890,dz,.023,.413,pane);
   if(close){
    box(0x96cdd5,side*1.237,2.028,dz-.03,.009,.043,pane*.76);
    box(0x44697a,side*1.238,1.796,dz,.011,.112,pane*.97);
    box(gasket,side*1.246,1.89,dz,.013,.411,.044);
   }
  }
 }
 if(close){
  for(const side of SIDES){
   // One restrained station-door seam per side and a short brass door latch.
   const s=-middle*.34;
   box(0x59696b,side*1.213,1.601,s,.025,.854,.050);
   box(paint.pin,side*1.232,1.595,s+.148,.030,.097,.118);
  }
  for(const dz of [-L*.29,L*.29]){
   box(charcoal,0,.292,dz,1.726,.216,1.56);
   for(const side of SIDES)for(const axle of SIDES)
    add('disc',0x273c45,side*.809,.259,dz+axle*.524,.405,.121,.405,0,0,PI/2);
  }
  for(const p of [-.24,.24])box(0xc5c9a3,0,TRAIN_ROOF+.010,L*p,.581,.006,.084);
 }
}
export function ramp(b:Builder,x:number,z:number,y:number,L:number,descending:boolean){
 const dir=descending?-1:1,h=TRAIN_ROOF,paint=RAIL_LIVERIES[0];
 const high=z+dir*L*.5,low=z-dir*L*.5,angle=dir*Math.atan2(h,L);
 b.add('wedge',paint.deck,x,y+h*.5,z,TRAIN_WIDTH,h,L,0,descending?PI:0);
 for(const s of SIDES){
  const edge=x+s*1.014,wall=x+s*(RAIL.rampHalfWidth+.004);
  b.beam(paint.pin,edge,y+.008,low,edge,y+h+.008,high,.096,.016);
  // Inset side girders and end post meet the painted train skirt.
  b.beam(paint.side,wall,y+.11,low+dir*L*.12,wall,y+h-.196,high,.032,.31);
  b.beam(paint.stripe,wall+s*.006,y+.27,low+dir*L*.14,wall+s*.006,y+h-.087,high,.033,.065);
  for(let i=1;i<=4;i++){
   const t=i*.245,hh=t*h-.23;
   b.add('box',paint.side,wall,y+hh*.5,z+dir*(t-.5)*L,.032,hh,.105);
  }
 }
 for(let i=1;i<10;i++){
  const t=i/10;
  b.add('box',0x659483,x,y+h*t+.009,z+dir*(t-.5)*L,1.91,.015,.065,angle)
 }
 // Chevron feet and point follow the same plane, even on the downhill.
 for(const s of SIDES)for(const t of [.25,.58,.82]){
  const a=t-dir*.19/L,c=t+dir*.19/L;
  b.beam(P.white,x+.36*s,y+h*a+.033,z+dir*(a-.5)*L,x,y+h*c+.033,z+dir*(c-.5)*L,.066,.072)
 }
}

// The same segmented hoop is projected by both renderers. The old fan and
// floating upward arrows would contradict the new spring pad's stomp cue.
type WindStroke=(color:number,x1:number,y1:number,z1:number,x2:number,y2:number,z2:number,width:number)=>void;
const hoopCorners=Array.from({length:9},(_,i)=>{
 const angle=(i+.5)*Math.PI/4;
 return {x:1.05*Math.cos(angle),y:.98*Math.sin(angle)};
});
export function windStrokes(x:number,z:number,ringY:number,state:'launched'|'cleared'|undefined,stroke:WindStroke){
 const rim=state==='cleared'?0xa9f2b1:state==='launched'?0xfdf5d2:0x5486c9;
 for(let i=0;i<8;i++){
  const a=hoopCorners[i],b=hoopCorners[i+1];
  stroke(0x345468,x+a.x,ringY+a.y,z+.045,x+b.x,ringY+b.y,z+.045,.19);
  stroke(i%2?rim:0xffdd80,x+a.x,ringY+a.y,z-.045,x+b.x,ringY+b.y,z-.045,.112);
 }
}
export function hurdle(b:Builder,x:number,z:number,y:number){
 // Apricot jump sign on two squat end posts. The top still reads as 0.85 m,
 // and the climbing mark is a single raised arrow rather than noisy stripes.
 for(const s of SIDES){
  b.add('box',0x324751,x+s*.819,y+.333,z,.120,.650,.172);
  b.add('box',0x435864,x+s*.819,y+.064,z,.348,.128,.502);
 }
 b.add('bevel',0xed7637,x,y+.580,z,1.98,.420,.250);
 b.add('box',0xffdf99,x,y+.810,z,1.92,.074,.237);
 for(const s of SIDES)b.add('disc',0xffcf51,x+s*.865,y+.58,z-.146,.118,.033,.118,PI/2);
 b.add('box',0xffedbc,x,y+.581,z-.132,1.560,.258,.043);
 for(const s of SIDES)b.add('box',0xb8573d,x+s*.147,y+.606,z-.163,.370,.071,.037,0,0,-s*.56);
}
export function bar(b:Builder,x:number,z:number,y:number){
 // The contrasting underside is the actual 1.16 m slide limit. Two chevrons
 // stay readable from the chase camera without a forest of repeating marks.
 for(const s of SIDES)b.add('box',0x253e4a,x+s*.996,y+1.006,z,.128,2.012,.192);
 b.add('bevel',0x157c87,x,y+1.647,z,2.106,.974,.321);
 b.add('box',0xffd67f,x,y+2.089,z,1.934,.090,.267);
 b.add('box',0x314d59,x,y+1.242,z-.156,1.990,.164,.048);
 for(const a of SIDES)for(const s of SIDES){
  b.add('box',0x465362,x+a*.462+s*.111,y+1.684,z-.168,.284,.083,.045,0,0,s*.55);
 }
}
export function trackMarkings(b:Builder,q:TrackCue,altitude=0){
 const z=q.physical,y=altitude+STOP_PAINT.y,W=TRACK_PAINT.stopWidth,H=stopDepth(z);
 // One flat finish stripe at the real submission coordinate, spanning all
 // tracks. The upright answers share this same coordinate.
 b.add('box',STOP_PAINT.shade,0,y-.008,z,W+.065,.012,H+.11);
 b.add('box',altitude>0?0x79d7ff:STOP_PAINT.fill,0,y+.003,z,W,.012,H);
 for(let j=-6;j<=6;j++)b.add('box',STOP_PAINT.dashes,j*.556,y+.012,z,.055,.003,H*.86);

}
export function stationSign(b:Builder,z:number){
 // A wayside vocabulary marker. An open span, with nothing on the rails.
 for(const side of [-1,1]){b.add('box',0x286e6e,side*4.17,1.86,z,.15,3.72,.28);b.add('box',0xdaf3c0,side*4.17,2.22,z, .19,.71,.31);b.add('box',P.ink,side*4.17,3.72,z,.68,.76,.40);b.add('disc',P.amber,side*4.17,3.73,z-.22,.35,.08,.35,PI/2)}
}
export function coin(b:Builder,x:number,z:number,y:number,t:number){
 // Large, readable gold medallion. Oscillates in yaw without ever turning
 // edge-on; no pulsation changes the size of an obstacle-vs-coin decision.
 const turn=.48*Math.sin(t*4.25+z*.071), si=Math.sin(turn),co=Math.cos(turn),D=COIN_DIAMETER;
 const fx=(u:number,face:number)=>x+u*co-face*si;
 const fz=(u:number,face:number)=>z-u*si-face*co;
 const disk=(c:number,d:number,h:number,depth:number)=>b.add('disc',c,fx(0,depth),y,fz(0,depth),d,h,d,PI/2,0,turn);
 disk(0xbd6412,D,.152,0);disk(0xffe896,D*.979,.057,.067);
 if(z>32)return;
 disk(0xe08a16,D*.86,.023,.091);disk(0xffc133,D*.73,.018,.105);
 // Four elongated facets pick up the same star motif as Xiaomei's jacket.
 for(const s of SIDES){
  b.beam(0xfff6bc,fx(0,.132),y,fz(0,.132),fx(.172*s,.132),y,fz(.172*s,.132),.061,.033);
  b.beam(0xfff6bc,fx(0,.132),y,fz(0,.132),fx(0,.132),y+.213*s,fz(0,.132),.066,.035);
 }
 b.add('gem',0xfff1a6,fx(0,.146),y,fz(0,.146),.27,.29,.07,0,-turn);

}

export function skateboard(b:Builder,x:number,z:number,y:number,pitch=0,paint:BoardPaint=BOARD_PAINTS.classic){
 const s=Math.sin(pitch),c=Math.cos(pitch),d=SKATE;
 const add=(shape:Shape,ink:number,a:number,h:number,l:number,w:number,thick:number,len:number,rx=0,ry=0,rz=0)=>{
  b.add(shape,ink,x+a,y+h*c+l*s,z+l*c-h*s,w,thick,len,rx+pitch,ry,rz);
 };
 for(const end of SIDES){
  add('box',d.truck,0,.152,end*d.axle,.27,.052,.192);
  add('box',d.truck,0,d.wheelY,end*d.axle,.552,.046,.05);
  for(const side of SIDES){
   add('disc',paint.tire,side*d.wheelX,d.wheelY,end*d.axle,d.wheel*2,.101,d.wheel*2,0,0,PI/2);
   add('disc',paint.hub,side*(d.wheelX+.052),d.wheelY,end*d.axle,d.wheel*1.27,.014,d.wheel*1.27,0,0,PI/2);
   add('disc',d.truck,side*(d.wheelX+.062),d.wheelY,end*d.axle,.054,.014,.054,0,0,PI/2);
  }
 }
 add('bevel',paint.deck,0,.173,0,d.width,d.length,.048,PI/2);
 add('bevel',paint.ply,0,.202,0,d.width*.982,d.length*.994,.024,PI/2);
 add('bevel',paint.grip,0,.218,0,d.width*.889,d.length*.942,.036,PI/2);
 for(const side of SIDES){
  add('bevel',paint.cream,side*.306,.194,0,.032,1.09,.043,PI/2);
  for(const end of SIDES){
   add('bevel',paint.accent,side*.182,.25,end*.638,.067,.215,.018,PI/2+end*.15,side*end*.28);
   add('box',paint.cream,side*.084,.251,end*.667,.192,.014,.042,end*.15,side*end*.42);
   add('disc',paint.accent,side*(d.wheelX+.057),d.wheelY,end*d.axle,.092,.018,.092,0,0,PI/2);
  }
  add('bevel',paint.ply,side*.218,.194,-.723,.132,.103,.142);
  add('bevel',paint.accent,side*.218,.194,-.798,.101,.078,.018);
  add('gem',paint.cream,side*.218,.194,-.812,.07,.06,.03);
  add('box',paint.accent,side*.177,.238,0,.012,.005,.69);
 }
 // Blunt upward tails stay clear of both the actor's planted stance and the
 // rails. The thin print is part of the deck, not a trail effect.
 for(const end of SIDES){
  add('box',paint.cream,0,.235,end*.516,.45,.008,.035);
  for(const side of SIDES){
   add('disc',paint.hub,side*.139,.238,end*.431,.028,.006,.028);
   add('disc',paint.hub,side*.139,.238,end*.370,.024,.006,.024);
  }
  add('bevel',paint.deck,0,.224,end*.648,.487,.249,.024,PI/2+end*.15);
 }
 // Twin bolts printed on the grip; the dash shape reads even at chase scale.
 add('box',paint.accent,-.069,.237,0,.243,.006,.065,0,.32);
 add('box',paint.accent,.116,.237,0,.133,.006,.060,0,-.43);
 if(paint.tier===1)for(const side of SIDES)add('box',paint.accent,side*.1,.238,0,.032,.007,.63);
 if(paint.tier===2)for(let i=-2;i<=2;i++)add('box',i%2?0x7eeaff:0xc09aff,0,.239,i*.115,.32,.008,.036,0,.37);
 if(paint.tier===3&&!paint.effect){
  add('box',paint.cream,0,.241,0,.33,.009,.034);
  add('box',paint.cream,0,.241,0,.032,.009,.31);
  add('gem',0xffebb2,0,.245,0,.12,.027,.12);
 }
}

export function rocketPack(b:Builder,x:number,y:number,t:number,reduced:boolean){
 b.add('bevel',0x33445e,x,y+1.25,-.31,.38,.48,.23);
 b.add('box',0x81dce9,x,y+1.33,-.435,.27,.048,.018);
 for(const side of SIDES){
  const u=x+side*.235,lift=reduced?.45:.63+.12*Math.sin(t*28+side);
  b.add('post',0xa2d6e0,u,y+1.24,-.29,.17,.48,.18);
  b.add('post',0x594b68,u,y+1.007,-.30,.20,.108,.19);
  b.beam(0xff8747,u,y+.97,-.303,u+side*.044,y+.97-lift,-.59,.102);
  b.beam(0xffe7aa,u,y+.974,-.315,u+side*.024,y+.80-.30*lift,-.51,.062);
 }
}

// Enamel pickups exposed as actual objects rather than glyphs inside the
// same token. Stamps share the world's existing instance batches; acrylic
// highlights are opaque accents, so no order-dependent sorting is needed.
export const POWER_LIVERIES=[
 {body:0xed6151,shade:0x793833,light:0xffebc4,trim:0xcc493f},
 {body:0x42cadd,shade:0x155261,light:0xd9ffe8,trim:0x2c8794},
 {body:0xffc359,shade:0xa7582e,light:0xffefab,trim:0xd78c39},
 {body:0xa08fda,shade:0x4b3d71,light:0xeee2ff,trim:0xffcd78},
 {body:0x74d8a7,shade:0x255753,light:0xeaffd5,trim:0xffd679},
 {body:0xe786a1,shade:0x524051,light:0xffeac9,trim:0xdcb978},
] as const;
const MAGNET_ARC=[[-.303,.241],[-.303,-.028],[-.259,-.152],[-.151,-.252],[0,-.282],[.151,-.252],[.259,-.152],[.303,-.028],[.303,.241]] as const;
const CHECK_MARK=[[-.144,.014],[-.036,-.092],[.181,.152]] as const;
const BOOT_SPRING=[[-.114,-.165],[.092,-.200],[-.101,-.241],[.102,-.279],[-.077,-.314]] as const;
export function power(b:Builder,x:number,z:number,y:number,variant:number,t:number){
 const kind=variant>=0&&variant<=5?variant|0:2, {body,shade,light,trim}=POWER_LIVERIES[kind];
 const cy=y+.091*Math.sin(t*3.9+z*.082),yaw=.24*Math.sin(t*2.55+z*.033);
 const co=Math.cos(yaw),si=Math.sin(yaw),px=(u:number,f:number)=>x+u*co-f*si,pz=(u:number,f:number)=>z-u*si-f*co;
 const add=(shape:Shape,ink:number,u:number,v:number,f:number,w:number,h:number,l:number,rx=0,roll=0)=>
  b.add(shape,ink,px(u,f),cy+v,pz(u,f),w,h,l,rx,-yaw,roll);
 const plate=(ink:number,u:number,v:number,f:number,w:number,h:number,l=.06,roll=0)=>add('bevel',ink,u,v,f,w,h,l,0,roll);
 const gem=(ink:number,u:number,v:number,f:number,w:number,h:number,l:number,roll=0)=>add('gem',ink,u,v,f,w,h,l,0,roll);
 const line=(ink:number,w:number,pts:readonly (readonly [number,number])[],f=.16,d=w)=>{
  for(let i=1;i<pts.length;i++){const [a,c]=pts[i-1],[e,g]=pts[i];b.beam(ink,px(a,f),cy+c,pz(a,f),px(e,f),cy+g,pz(e,f),w,d)}
 };
 const disk=(ink:number,u:number,v:number,f:number,w:number,d=.07)=>add('disc',ink,u,v,f,w,d,w,PI/2);
 if(kind===0){
  // Thick horseshoe, square brushed pole shoes and a warm enamel contrast.
  line(body,.188,MAGNET_ARC,.012,.25);
  plate(trim,0,-.276,.047,.298,.149,.25);
  plate(light,0,-.255,.178,.150,.023,.020);
  for(const side of SIDES){
   plate(shade,side*.303,.212,.018,.212,.131,.269);
   plate(light,side*.303,.264,.032,.211,.129,.278);
   plate(0xfff8dc,side*.303,.270,.181,.141,.031,.018);
  }
 }else if(kind===1){
  // A convex metal crest with a wide cap and a pointed protective keel.
  gem(shade,0,-.078,0,1.001,.855,.346);
  plate(shade,0,.216,0,.820,.373,.305);
  gem(body,0,-.066,.105,.887,.776,.227);
  plate(body,0,.207,.115,.724,.303,.175);
  gem(trim,0,-.047,.226,.623,.625,.089);
  plate(trim,0,.140,.235,.547,.251,.048);
  plate(light,0,.262,.267,.583,.024,.018);
  line(shade,.106,CHECK_MARK,.274,.020);
  line(light,.070,CHECK_MARK,.293,.019);
 }else if(kind===2){
  // Two visibly separate medallions, rim, face, and a coined split-bar.
  for(const [u,v,f,d] of [[-.221,.091,-.050,.632],[.222,-.064,.128,.662]] as const){
   disk(shade,u,v,f,d,.167);
   disk(body,u,v,f+.091,d*.970,.049);
   disk(trim,u,v,f+.119,d*.807,.026);
   disk(light,u,v,f+.134,d*.706,.017);
   for(const side of SIDES)plate(trim,u+side*.046,v,f+.147,.036,.232,.014,-.31);
  }
 }else if(kind===3){
  gem(light,0,.27,0,.34,.47,.32);
  plate(body,0,-.04,0,.36,.47,.36);
  plate(shade,0,-.22,0,.39,.11,.40);
  plate(trim,0,-.12,.013,.37,.05,.38);
  plate(light,-.095,.045,.196,.041,.23,.022);
  disk(0x54bed5,0,.07,.20,.14,.02);
  for(const side of SIDES)gem(body,side*.245,-.16,0,.28,.31,.30,side*.35);
  gem(0xffb84a,0,-.34,0,.19,.27+.04*Math.sin(t*20),.20);
  gem(light,0,-.45,0,.12,.12,.14);
 }else if(kind===4){
  // Laced spring boot, exposed sole and coil. Keep the two levels separate.
  plate(shade,-.023,-.050,0,.755,.116,.442);
  plate(body,-.177,.139,0,.365,.407,.366,-.09);
  plate(body,.099,.048,.012,.523,.212,.386,-.10);
  plate(light,-.184,.310,.010,.367,.084,.379,-.09);
  plate(light,.091,-.023,.034,.627,.068,.392,-.015);
  for(let i=0;i<3;i++)plate(light,-.132+i*.087,.233-i*.060,.207,.088,.021,.026,-.23);
  line(trim,.068,BOOT_SPRING,.077,.119);
  plate(shade,-.016,-.359,0,.668,.112,.363);
  plate(body,-.016,-.307,.004,.613,.058,.348);
 }else{
  // Side-on maple deck, turned-up ends and working-looking wheel hubs.
  plate(shade,0,.031,0,.956,.124,.401,.214);
  plate(body,0,.087,.029,.951,.091,.414,.214);
  plate(light,0,.121,.024,.813,.034,.371,.214);
  plate(shade,0,.144,.024,.715,.032,.328,.214);
  plate(body,-.462,.031,.022,.172,.088,.365,-.20);
  plate(body,.457,.187,.022,.172,.092,.365,.53);
  for(const [u,v] of [[-.270,-.121],[.267,-.009]] as const){
   plate(shade,u,v+.082,0,.108,.140,.311,.214);
   disk(shade,u,v,.181,.203,.093);
   disk(trim,u,v,.230,.128,.029);
   disk(light,u,v,.251,.067,.016);
  }
  plate(body,0,.143,.201,.234,.038,.018,.214);
 }
}

export function springSparks(b:Builder,x:number,y:number,elapsed:number){
 const p=elapsed/.35;if(p<0||p>1)return;
 for(const side of [-1,1])for(let i=0;i<3;i++){
  const sideX=x+side*(.28+p*.46+i*.12),size=(.084-i*.014)*(1-p*.83);
  b.add('gem',i===1?0xffe9a1:0x83e6b7,sideX,Math.max(.07,y-.22-i*.17),-.12-i*.52,size,.21*(1-p)+.045,size,0,0,side*.36);
 }
}

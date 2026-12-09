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
export const TRAIN_WIDTH=2.42, TRAIN_ROOF=2.55, COIN_DIAMETER=.76;
type RailPaint={shell:number;face:number;side:number;stripe:number;pin:number;roof:number;deck:number};
const RAIL_LIVERIES:readonly RailPaint[]=[
 {shell:0xf3e4c5,face:0xe6f1d8,side:0x237f76,stripe:0xe39242,pin:0xe9ae55,roof:0x467370,deck:0x80aa95},
 {shell:0xffebd0,face:0xf6e2c5,side:0xb74f3f,stripe:0xf2905e,pin:0xe7ad62,roof:0x445f70,deck:0x70909a},
 {shell:0xe9e5d2,face:0xe2eddf,side:0x43667f,stripe:0x5d9aaf,pin:0xeac072,roof:0x49676b,deck:0x789b90},
];
const EXPRESS:RailPaint={shell:0xf4dbb8,face:0xca503d,side:0xac453b,stripe:0xec9450,pin:0xffbc64,roof:0x435b69,deck:0x648994};
const SIDES=[-1,1] as const;
export function train(b:Builder,x:number,z:number,y:number,L:number,v:number,coming=false){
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
 box(paint.deck,0,TRAIN_ROOF-.006,0,1.895,.012,L-.035);
 for(const side of SIDES){
  box(paint.pin,side*1.009,TRAIN_ROOF-.006,0,.079,.012,L-.223);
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
   if(close)box(0x7398ac,side*1.237,2.028,dz-.03,.009,.043,pane*.76);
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
 const dir=descending?-1:1, h=TRAIN_ROOF;
 b.add('wedge',0x69837b,x,y+h/2,z,RAIL.rampHalfWidth*2,h,L,0,descending?PI:0);
 for(const side of [-1,1])b.beam(P.amber,x+side*1.04,y+.04,z-L*.50*dir,x+side*1.04,y+h+.04,z+L*.50*dir,.09,.10);
 const angle=Math.atan2(h,L)*dir;
 const count=Math.max(4,Math.round(L/1.2));
 for(let i=0;i<count;i++){const a=(i+.30)/count;
  b.add('box',i%2?0x9faf9b:0x849e8e,x,y+h*a+.026,z+dir*(a-.5)*L,1.92,.035,.12,angle)}
 for(const s of [-1,1])for(const a of [.22,.60]){const yy=y+h*a+.052,zz=z+dir*(a-.5)*L;b.beam(P.white,x+(.29*s),yy-.06,zz-dir*.12,x,yy+.04,zz+dir*.22,.08,.09)}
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
 b.add('bevel',0xeea44f,x,y+.580,z,1.98,.420,.250);
 b.add('box',0xffdf99,x,y+.810,z,1.92,.074,.237);
 b.add('box',0xffedbc,x,y+.581,z-.132,1.560,.258,.043);
 for(const s of SIDES)b.add('box',0xb8573d,x+s*.147,y+.606,z-.163,.370,.071,.037,0,0,-s*.56);
}
export function bar(b:Builder,x:number,z:number,y:number){
 // The contrasting underside is the actual 1.16 m slide limit. Two chevrons
 // stay readable from the chase camera without a forest of repeating marks.
 for(const s of SIDES)b.add('box',0x253e4a,x+s*.996,y+1.006,z,.128,2.012,.192);
 b.add('bevel',0xd69a45,x,y+1.647,z,2.106,.974,.321);
 b.add('box',0xffd67f,x,y+2.089,z,1.934,.090,.267);
 b.add('box',0x314d59,x,y+1.242,z-.156,1.990,.164,.048);
 for(const a of SIDES)for(const s of SIDES){
  b.add('box',0x465362,x+a*.462+s*.111,y+1.684,z-.168,.284,.083,.045,0,0,s*.55);
 }
}
export function trackMarkings(b:Builder,q:TrackCue){
 const z=q.physical,y=STOP_PAINT.y,W=TRACK_PAINT.stopWidth,H=stopDepth(z);
 // One flat finish stripe at the real submission coordinate, spanning all
 // tracks. The upright answers share this same coordinate.
 b.add('box',STOP_PAINT.shade,0,y-.008,z,W+.065,.012,H+.11);
 b.add('box',STOP_PAINT.fill,0,y+.003,z,W,.012,H);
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
 disk(0x995017,D,.152,0);disk(0xffd45f,D*.979,.057,.067);
 if(z>32)return;
 disk(0xd38523,D*.860,.023,.091);disk(0xffd16b,D*.735,.018,.105);
 for(const s of [-1,1])b.beam(0xa95815,fx(s*.065-.035,.122),y-.116,fz(s*.065-.035,.122),
  fx(s*.065+.035,.122),y+.119,fz(s*.065+.035,.122),.046,.046);
 for(const k of [-1,1])b.beam(0xa95815,fx(-.076+k*.025,.122),y+k*.041,fz(-.076+k*.025,.122),
  fx(.076+k*.025,.122),y+k*.041,fz(.076+k*.025,.122),.022,.022);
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
  }
 }
 add('bevel',paint.deck,0,.173,0,d.width,d.length,.048,PI/2);
 add('bevel',paint.ply,0,.202,0,d.width*.982,d.length*.994,.024,PI/2);
 add('bevel',paint.grip,0,.218,0,d.width*.889,d.length*.942,.036,PI/2);
 // Blunt upward tails stay clear of both the actor's planted stance and the
 // rails. The thin print is part of the deck, not a trail effect.
 for(const end of SIDES){
  add('box',paint.cream,0,.235,end*.516,.45,.008,.035);
  add('bevel',paint.deck,0,.224,end*.648,.487,.249,.024,PI/2+end*.15);
 }
 add('box',paint.accent,0,.236,0,.437,.006,.048,0,-.25);
}

export function power(b:Builder,x:number,z:number,y:number,variant:number,t:number){
 const kind=variant>=0&&variant<=5?variant|0:2, c=[0xff7355,0x4adae9,0xfac950,0xb58cff,0x68deaf,SKATE.rose][kind];
 const accent=[0xfeab7f,0x9cf7e1,0xffe7a5,0xeadcff,0xffe29b,SKATE.cream][kind], dark=[0x4f222b,0x0b4860,0x554121,0x2f2257,0x184c41,SKATE.frame][kind];
 const hover=.108*Math.sin(t*3.9+z*.082), turn=.17*Math.sin(t*2.6+z*.028);
 const cy=y+hover,co=Math.cos(turn),si=Math.sin(turn),px=(u:number,f:number)=>x+u*co-f*si,pz=(u:number,f:number)=>z-u*si-f*co;
 // All bonuses have a large open diamond housing. Their different
 // inset silhouettes remain readable with brightness or color vision changes.
 b.add('bevel',dark,x,cy,z,.826,.826,.21,0,-turn,PI*.25);
 b.add('bevel',c,px(0,.088),cy,pz(0,.088),.761,.761,.108,0,-turn,PI*.25);
 b.add('bevel',dark,px(0,.139),cy,pz(0,.139),.618,.618,.058,0,-turn,PI*.25);
 const path=(color:number,w:number,pts:number[][],f=.202)=>{
  for(let i=1;i<pts.length;i++){const [a,b0]=pts[i-1],[d,e]=pts[i];b.beam(color,px(a,f),cy+b0,pz(a,f),px(d,f),cy+e,pz(d,f),w,w)}
 };
 if(kind===0){
  path(c,.115,[[-.202,.167],[-.202,-.072],[-.145,-.175],[-.051,-.221],[.051,-.221],[.145,-.175],[.202,-.072],[.202,.167]]);
  for(const side of [-1,1]){const u=side*.202,f=.203;b.add('bevel',0xfff1d2,px(u,f),cy+.147,pz(u,f),.14,.123,.090,0,-turn)}
 }else if(kind===1){
  path(c,.077,[[0,.249],[.211,.143],[.183,-.087],[.110,-.160],[0,-.232],[-.110,-.160],[-.183,-.087],[-.211,.143],[0,.249]]);
  path(0xd7fff1,.063,[[-.10,.006],[-.015,-.074],[.114,.071]],.232);
 }else if(kind===3){
  // Hourglass: two triangles meeting at a waist, with falling sand.
  path(accent,.07,[[-.19,.23],[.19,.23],[0,0],[-.19,-.23],[.19,-.23],[0,0],[-.19,.23]]);
  path(0xffe08a,.05,[[-.09,-.19],[.09,-.19]],.226);
  const fall=(t*1.6)%1;path(0xffe08a,.034,[[0,-.01],[0,-.02-.15*fall]],.226);
 }else if(kind===4){
  // A chunky boot on a tiny visible spring and ground plate.
  path(0xfff0b4,.066,[[-.218,.199],[.034,.199],[.034,.032],[.205,-.012],[.236,-.064],[.19,-.106],[-.214,-.106],[-.218,.199]]);
  path(c,.048,[[-.168,.110],[-.039,.110]]);path(c,.048,[[-.168,.036],[-.039,.036]]);
  path(0xffe4a1,.048,[[-.034,-.114],[-.134,-.16],[.048,-.186],[-.118,-.222],[.060,-.256]]);
  path(c,.050,[[-.213,-.276],[.162,-.276]]);
 }else if(kind===5){
  path(accent,.069,[[-.295,.094],[-.219,.009],[-.116,-.003],[.191,.062],[.255,.102],[.292,.211]],.222);
  path(c,.047,[[-.147,.105],[-.01,.127],[.103,.144]],.222);
  for(const [u,v] of [[-.128,-.117],[.145,-.054]]){
   b.add('disc',accent,px(u,.232),cy+v,pz(u,.232),.139,.029,.139,PI/2,0,-turn);
   b.add('disc',dark,px(u,.255),cy+v,pz(u,.255),.054,.017,.054,PI/2,0,-turn);
  }
 }else{
  path(accent,.072,[[-.235,.131],[-.183,.194],[-.08,.194],[-.039,.132],[-.06,.072],[-.227,-.092],[-.236,-.167],[-.038,-.167]]);
  path(accent,.056,[[.047,.06],[.208,-.128]]);path(accent,.056,[[.047,-.128],[.208,.06]]);
 }
 for(let i=0;i<3;i++){
  const a=t*1.8+i*PI*2/3; b.add('gem',accent,x+.63*Math.cos(a),cy-.28+.14*Math.sin(a*2),z+.36*Math.sin(a),.098,.160,.094,0,a,PI/5);
 }
}

export function springSparks(b:Builder,x:number,y:number,elapsed:number){
 const p=elapsed/.35;if(p<0||p>1)return;
 for(const side of [-1,1])for(let i=0;i<3;i++){
  const sideX=x+side*(.28+p*.46+i*.12),size=(.084-i*.014)*(1-p*.83);
  b.add('gem',i===1?0xffe9a1:0x83e6b7,sideX,Math.max(.07,y-.22-i*.17),-.12-i*.52,size,.21*(1-p)+.045,size,0,0,side*.36);
 }
}

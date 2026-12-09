import * as T from 'three';
import {PI,StaticBatch,type Builder} from './models';
import {TERRAIN_CELL,SCENIC_LOOP,featureSeason,groundAt,hash,blendHex,terrainRow,WATER_LEVEL,type SeasonIndex} from './seasons';

const cone=new T.ConeGeometry(.5,1,6,1),resin=new T.MeshLambertMaterial({flatShading:true,color:0xffffff});
// Wide landforms keep smooth light gradients; the separate foliage,
// boulders, rails and characters keep their sharp illustration facets.
const terrainM=new T.MeshLambertMaterial({vertexColors:true,color:0xffffff});
function peaks(){
 const rocks:number[]=[], snow:number[]=[];
 const n=10, peak=[-.12,1,-.06], base:number[][]=[], rim:number[][]=[];
 for(let i=0;i<n;i++){
  const a=i*PI*2/n, r=.37+hash(i*4+31)*.16, x= Math.cos(a)*r, z=Math.sin(a)*r, y=.62+hash(i*7+13)*.24;
  base.push([x,0,z]);rim.push([x*(1-y)+peak[0]*y,y,z*(1-y)+peak[2]*y]);
 }
 // Reverse ring order viewed from top for outward faces.
 for(let i=0;i<n;i++){const j=(i+1)%n;
  rocks.push(...base[i],...rim[i],...base[j],...base[j],...rim[i],...rim[j]);
  snow.push(...rim[i],...peak,...rim[j]);
 }
 const geo=(points:number[])=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.computeVertexNormals();return g};
 return {peakRock:geo(rocks),peakSnow:geo(snow)}
}
const geos={cone,...peaks()};
const scratch=new T.Object3D(), color=new T.Color();
type NatureKind=keyof typeof geos;
class Nature {
 private items:Record<NatureKind,{m:T.Matrix4[];c:number[]}>={
  cone:{m:[],c:[]},peakRock:{m:[],c:[]},peakSnow:{m:[],c:[]}
 };
 add(k:NatureKind,tint:number,x:number,y:number,s:number,w:number,h:number,l:number,rx=0,ry=0,rz=0){
  scratch.position.set(x,y,-s);scratch.rotation.set(rx,ry,rz);scratch.scale.set(w,h,l);scratch.updateMatrix();this.items[k].m.push(scratch.matrix.clone());this.items[k].c.push(tint);
 }
 finish(group:T.Group){
  for(const k of Object.keys(this.items) as NatureKind[]){const {m,c}=this.items[k];if(!m.length)continue;
   const mesh=new T.InstancedMesh(geos[k],resin,m.length);for(let i=0;i<m.length;i++){mesh.setMatrixAt(i,m[i]);mesh.setColorAt(i,color.setHex(c[i]))}mesh.computeBoundingSphere();group.add(mesh)
  }
 }
}
const W=[-186,-147,-117,-94,-76,-62,-51,-43,-36,-30,-25,-21,-18,-15,-12.7,-10.4,-8.8,-6.95,-5.62,-4.72,-3,0,3,4.72,5.62,6.95,8.8,10.4,12.7,15,18,21,25,30,36,43,51,62,76,94,117,147,186];
function surface(tile:number){
 const g=new T.BufferGeometry(),pts:number[]=[],rgb:number[]=[],indices:number[]=[],N=8,w=W.length,start=tile*TERRAIN_CELL;
 for(let j=0;j<=N;j++){const s=TERRAIN_CELL*j/N,row=terrainRow(start+s);for(const x of W){
  pts.push(x,row.height(x),-s);
  color.setHex(row.color(x));rgb.push(color.r,color.g,color.b);
 }}
 for(let j=0;j<N;j++)for(let i=0;i<w-1;i++){const a=j*w+i,b=a+1,c=a+w,d=c+1;indices.push(a,b,c,b,d,c)}
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(indices);g.computeVertexNormals();g.computeBoundingSphere();
 return new T.Mesh(g,terrainM)
}
export function railway(b:Builder){
 // Scrolling cells butt together; millimetre overlaps yield coplanar
 // running surfaces and flickering highlight pixels at each join.
 b.add('box',0x807363,0,-.37,16,9.42,.38,TERRAIN_CELL);b.add('box',0x99a8a3,0,-.222,16,9.17,.15,TERRAIN_CELL);
 for(const s of [-1,1])b.add('box',0xd6c9ac,s*4.56,-.107,16,.32,.13,TERRAIN_CELL);
 for(const x of [-2.6,0,2.6]){
  b.add('box',0x7a8785,x,-.123,16,2.49,.114,TERRAIN_CELL);
  for(let j=0;j<24;j++)b.add('box',j%7===0?0x81705d:0x626864,x,-.002,(j+.5)*32/24,2.06,.095,.32);
  for(const sign of [-1,1]){b.add('box',0x48545a,x+.73*sign,.069,16,.107,.141,TERRAIN_CELL);b.add('box',0xcadadc,x+.73*sign,.148,16,.085,.025,TERRAIN_CELL)}
 }
 for(const side of [-1,1])for(const s of [6,23]){
  b.add('box',0x465e62,side*4.79,.215,s,.15,.61,.18);b.add('box',0xeeeed0,side*4.79,.45,s,.154,.12,.184);
 }
}
function lawn(b:Builder,x:number,y:number,s:number,seed:number,kind:SeasonIndex,dim=1){
 const colors=kind===0?[0x638e57,0x8cac65,0xbbc981]:kind===1?[0x7b9b70,0xa4ad70,0xcdc18b]:[0x93744c,0xbc8c53,0xd0a164];
 for(let j=0;j<(Math.abs(x)<13.5?4:2);j++){const theta=hash(seed+j*14)*PI*2,h=(.30+hash(seed+6+j*56)*.40)*dim;
  b.beam(colors[j%3],x+.085*Math.cos(theta),y,s-.09*Math.sin(theta),x+.35*dim*Math.cos(theta),y+h,s+.27*dim*Math.sin(theta),.033*dim,.062*dim)
 }
}
function blossom(b:Builder,x:number,y:number,s:number,seed:number){
 const H=4.35+hash(seed)*1.45, crown=hash(seed+4)<.58?0xf7baa7:0xf8dbb5;
 b.beam(0x8b6d57,x,y,s,x-.38,y+H*.81,s+.36,.38,.41);
 for(let j=0;j<6;j++){
  const a=hash(seed+j*12)*2*PI, r=.75+hash(seed+j*8)*1.63,bx=x+r*Math.sin(a),bz=s+r*Math.cos(a);
  b.beam(0x96755b,x-.35,y+H*.42,s+.29,bx,y+H*.72,bz,.13,.14);
  const petal=j%3===0?blendHex(crown,0xab6c88,.31):j%3===1?blendHex(crown,0xffeed3,.28):crown;
  b.add('bush',petal,bx,y+H*(.77+hash(j*6+seed)*.35),bz,2.4+hash(j+seed)*1.32,1.65+hash(seed+j)*1.2,2.88);
 }
}
function pine(b:Builder,n:Nature,x:number,y:number,s:number,H:number,tint:number,seed:number,snow=false){
 b.add('post',0x775d4e,x,y+H*.32,s,H*.077,H*.65,H*.077);
 const nLayers=3+((H>5.5)?1:0), ry=hash(seed+8)*PI, w=H*(.38+.10*hash(seed+99));
 for(let j=0;j<nLayers;j++){
  const h=H*(.45-.032*j), D=w*(1-.136*j), yy=y+H*(.41+.146*j);
  const layer=blendHex(tint,j===0?0x395c70:snow?0xc1d5ed:0xe8c184,j===0?.29:j*.067);
  n.add('cone',layer,x,yy,s,D,h,D,0,ry+j*.13);
  if(snow)n.add('cone',j%2?0xe9f3ff:0xf9fbff,x,yy+h*.133+.028,s,D*.77,h*.748,D*.77,0,ry+j*.13);
 }
}
function palm(b:Builder,x:number,y:number,s:number,h:number,seed:number){
 const dx=Math.sin(seed)*.92,dz=Math.cos(seed)*.66;
 b.beam(0xb59c77,x,y,s,x+dx*.38,y+h*.51,s+dz*.38,.19,.20);
 b.beam(0xccae7e,x+dx*.38,y+h*.51,s+dz*.38,x+dx,y+h,s+dz,.15,.15);
 for(let j=0;j<8;j++){
  const a=(j/8+hash(seed)*.12)*PI*2,R=1.7+hash(seed+j*5)*.78,bx=x+dx,bz=s+dz,tint=j%2?0x568e71:0x88b779;
  b.beam(tint,bx,y+h,bz,bx+Math.cos(a)*R*.54,y+h+.32,bz+Math.sin(a)*R*.54,.23,.30);
  b.beam(tint,bx+Math.cos(a)*R*.54,y+h+.32,bz+Math.sin(a)*R*.54,bx+Math.cos(a)*R,y+h-.35,bz+Math.sin(a)*R,.14,.22);
 }
 b.add('bush',0x8e704f,x+dx,y+h-.06,s+dz,.38,.44,.41);
}
function sail(b:Builder,n:Nature,x:number,s:number,large:boolean,seed:number){
 const w=large?1.37:.83,l=large?4.34:2.85,h=large?3.90:2.8,y=WATER_LEVEL+.05;
 b.add('round',large?0xda7f64:0xf7eed1,x,y+.11,s,w,.59,l);
 b.add('box',0xf7eecb,x,y+.28,s,w*.81,.07,l*.73);
 b.add('post',0x706d66,x,y+h*.52,s,.07,h,.068);
 // Double-sided cloth facets: every sail reads from its foreshortened side.
 b.add('wedge',0xf8f1d8,x+.57*w,y+h*.54,s-.5,.75*w,h*.85,1.62,0,PI*.59);
 b.add('wedge',0xef987d,x-.4*w,y+h*.47,s+.54,.50*w,h*.68,1.23,0,-PI*.57);
 if(large)for(let k=0;k<4;k++)b.add('box',0xebfbf1,x+.22*Math.sin(k+s),y+.011,s-k*.8-2.6,.31,.02,.53,0,.24)
}
function mountain(n:Nature,x:number,y:number,s:number,w:number,h:number,l:number,seed:number,white:boolean){
 const ry=hash(seed)*PI;
 n.add('peakRock',white?0x8c9fbb:0x7e98a0,x,y,s,w,h,l,0,ry);
 n.add('peakSnow',white?0xf6f9ff:0xb4c4ce,x,y,s,w,h,l,0,ry);
}
function decorate(b:Builder,n:Nature,cell:number){
 const origin=cell*TERRAIN_CELL, mid=origin+16, season=featureSeason(mid,cell*19), stage=cell%7;
 for(const side of [-1,1]){
  // Sparse coloured grass / needles are far outside pickup range and never look like a trail.
  for(let j=0;j<21;j++){
   const seed=cell*371+j*19+side*9,z=.45+hash(seed+10)*31, s=origin+z;
   const kind=featureSeason(s,seed), d=5.72+Math.pow(hash(seed),1.42)*18,x=side*d,y=groundAt(x,s);
   if(kind===0||kind===2||kind===1&&y>WATER_LEVEL+.4){
    lawn(b,x,y,z,seed,kind,.61+hash(seed+2)*.58);
    if(kind===0&&j%3<2&&d<14.2){for(let f=0;f<5;f++){
     const fx=x+(hash(seed+f*13)-.5)*1.66,fz=z+(hash(seed+f*29)-.5)*1.35,fy=groundAt(fx,origin+fz);
     b.add('bush',f%3!==2?0xf4c6a4:0xd7b6d7,fx,fy+.24,fz,.13,.074,.138);
     b.add('post',0x659f57,fx,fy+.106,fz,.021,.22,.021)
    }}
   }else if(kind===3&&j%3===0){
    b.add('bush',j%2===0?0xf9fcff:0xc4d5e5,x,y+.047,z,.90+hash(seed+99)*1.24,.14,.88+hash(seed+28)*1.97);
    if(j%2===0)b.add('bush',0xa1b3c2,x,y+.23,z,.91,.57,.64);
   }
  }
  // Conifer corridor: depth stagger from the shoulder to the hillside.
  for(let j=0;j<18;j++){
   const seed=cell*391+j*31+side*17,z=2+hash(seed+11)*29,s=origin+z,k=featureSeason(s,seed+81);
   if(k===2||(k===3&&j%3===0)){
    const x=side*(6.34+Math.pow(hash(seed+12),1.21)*(k===2?21:29)),y=groundAt(x,s);
    const arr=[0x456e67,0x618274,0xba995a,0x91754e,0xc19056];const H=(k===2?3.65:2.80)+hash(seed+5)*(k===2?5.9:4.8);
    pine(b,n,x,y-.035,z,H,k===2?arr[(j+cell+side+5)%arr.length]:0x4c7278,seed,k===3)
   }
  }
  // Footpath field posts, natural boulders or shoreline palms, depending on season.
  if(season===0&&stage%2===0){
   const s=stage===0?19:10,x=side*(stage===0?10.6:13.9);
   if(stage!==0||side<0)blossom(b,x,groundAt(x,origin+s),s,cell*23+side);
   if(stage===0||stage===4){for(let j=0;j<6;j++){
     const sz=4+j*4.3,sx=side*(5.31+.24*Math.sin(j)),yy=groundAt(sx,origin+sz);
     b.add('post',0x9d8b5d,sx,yy+.31,sz,.095,.60,.095);
     if(j<5){const x2=side*(5.31+.24*Math.sin(j+1)),y2=groundAt(x2,origin+sz+4.3);b.beam(0xd9c79e,sx,yy+.35,sz,x2,y2+.35,sz+4.3,.067,.075)}
   }}
  }
  if(season===1){
   if(side>0){
    for(let j=0;j<3;j++){const z=7+8.5*j, x=5.8+hash(cell*5+j*62)*2.7,y=groundAt(x,origin+z);if(y>WATER_LEVEL+.42)palm(b,x,y,z,4.2+hash(j+cell*19)*1.5,j*11+cell)}
    if(stage%2===0&&stage<6)sail(b,n,13+hash(cell)*7,23,true,cell+4);
    if(stage%3===0)sail(b,n,35+hash(cell+14)*15,31,false,cell);
   }else for(let j=0;j<5;j++){
     const s=4+hash(cell*21+j*9)*26,x=side*(9+hash(cell*17+j*6)*8),y=groundAt(x,origin+s);
     b.add('bush',j%2?0xa19b84:0xc2ad89,x,y+.36,s,1.4+hash(j+cell)*1.9,1.03+hash(j+2)*1.1,1.66,0,hash(j+cell)*PI)
   }
  }
  if(season===3&&stage<6){
   // Jagged, offset summits and connected foothills. Their base stays well clear of the rails.
   const s=16, sign=side, k=cell+5*side, x=sign*(36+hash(k)*14), h=18+hash(k+62)*12;
   mountain(n,x,groundAt(x,origin+s)-1.5,s,35,h,35,k,true);
   const x2=sign*(60+hash(k+8)*13),s2=25;
   mountain(n,x2,groundAt(x2,origin+s2)-3,s2,48,25+hash(k+51)*16,52,k+9,true);
   if(stage%2===0){const x3=sign*22,s3=27;n.add('peakRock',0xa4b2bd,x3,groundAt(x3,origin+s3)-.4,s3,16,9,18,0,k);n.add('peakSnow',0xf1f7fc,x3,groundAt(x3,origin+s3)-.4,s3,16,9,18,0,k)}
  }
 }
}
export function makeLandscapeCell(i:number){
 const g=new T.Group(),b=new StaticBatch(g),n=new Nature();
 g.add(surface(i));railway(b);decorate(b,n,i);b.finish();n.finish(g);return g
}
export const SCENERY_CELLS=SCENIC_LOOP/TERRAIN_CELL;

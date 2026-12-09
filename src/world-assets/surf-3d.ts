import * as T from 'three';
import type {Builder} from './models';
import type {SurfPainter,SurfPoint,SurfSide} from './surf-track';

class SurfStream{
 private readonly positions=new T.BufferAttribute(new Float32Array(3*3*2550),3).setUsage(T.DynamicDrawUsage);
 private readonly colors=new T.BufferAttribute(new Float32Array(3*3*2550),3).setUsage(T.DynamicDrawUsage);
 private readonly geo=new T.BufferGeometry();
 private readonly mesh:T.Mesh;
 private readonly tint=new T.Color();
 private count=0;
 constructor(scene:T.Scene,paint:boolean){
  this.geo.setAttribute('position',this.positions);this.geo.setAttribute('color',this.colors);
  // Stencils test against the same opaque roof but never write depth onto
  // one another. This preserves the exact playable Y without flickering
  // layers or raised trim.
  this.mesh=new T.Mesh(this.geo,new T.MeshBasicMaterial({
   vertexColors:true,side:T.DoubleSide,depthWrite:!paint,polygonOffset:paint,polygonOffsetFactor:-1,polygonOffsetUnits:-3,
  }));
  this.geo.setDrawRange(0,0);this.mesh.frustumCulled=false;this.mesh.visible=false;
  this.mesh.renderOrder=paint?4:1;scene.add(this.mesh);
 }
 begin(){this.count=0}
 private vert(v:SurfPoint){
  this.positions.setXYZ(this.count,v[0],v[1],-v[2]);
  this.colors.setXYZ(this.count,this.tint.r,this.tint.g,this.tint.b);
  this.count++;
 }
 face(color:number,a:SurfPoint,b:SurfPoint,c:SurfPoint,d?:SurfPoint){
  if(this.count+(d?6:3)>this.positions.count)return;
  this.tint.setHex(color);
  this.vert(a);this.vert(b);this.vert(c);
  if(d){this.vert(a);this.vert(c);this.vert(d)}
 }
 end(){
  this.mesh.visible=this.count>0;if(!this.mesh.visible)return;
  this.geo.setDrawRange(0,this.count);
  for(const attr of [this.positions,this.colors]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,this.count*3);attr.needsUpdate=true;
  }
 }
}

/** Structural skewed planes and decals are at most two mobile draw calls;
 * the rest of the train uses the same regular instance batch. */
export class SurfInk implements SurfPainter{
 private readonly structure:SurfStream;
 private readonly decals:SurfStream;
 constructor(scene:T.Scene,private readonly batch:Builder){
  this.structure=new SurfStream(scene,false);this.decals=new SurfStream(scene,true);
 }
 begin(){this.structure.begin();this.decals.begin()}
 block(x:number,y:number,z:number,w:number,h:number,l:number,face:number,_top:number,_side:number){
  this.batch.add('box',face,x,y+h*.5,z,w,h,l);
 }
 face(color:number,a:SurfPoint,b:SurfPoint,c:SurfPoint,d?:SurfPoint,_side?:SurfSide,painted=false){
  (painted?this.decals:this.structure).face(color,a,b,c,d);
 }
 end(){this.structure.end();this.decals.end()}
}

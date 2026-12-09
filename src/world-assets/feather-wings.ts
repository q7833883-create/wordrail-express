import * as T from 'three';
import {WING_FACES,type WingFrame} from './runner-motion';
const material=new T.MeshStandardMaterial({
 vertexColors:true,side:T.DoubleSide,roughness:.74,emissive:0x48847c,emissiveIntensity:.25,
});
material.name='Feather ticket • enamel and brass';
function featherMesh(side:number){
 const pos:number[]=[],colors:number[]=[],ink=new T.Color(),g=new T.BufferGeometry();
 for(const {a,b,c,ink:rgb} of WING_FACES){
  ink.setHex(rgb);
  for(const [x,y,z] of side>0?[a,b,c]:[a,c,b]){
   pos.push(x*side,y,z);colors.push(ink.r,ink.g,ink.b);
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.computeVertexNormals();g.computeBoundingSphere();
 return new T.Mesh(g,material);
}
/** Each layered wing is one opaque mesh, with no texture or extra passes. */
export class FeatherWings{
 private hinge=[featherMesh(-1),featherMesh(1)];
 constructor(anchor:T.Group){
  this.hinge.forEach((wing,i)=>{
   wing.position.set(i?.21:-.21,.36,.26);wing.rotation.order='YXZ';
   wing.visible=false;anchor.add(wing);
  });
 }
 pose(frame:WingFrame|null,bank:number){
  this.hinge.forEach((wing,i)=>{
   wing.visible=!!frame;if(!frame)return;
   const sign=i?1:-1;
   wing.scale.setScalar(.39+.61*frame.open);
   wing.rotation.set(0,sign*frame.sweep,sign*frame.rise+bank*(i?.26:.15),'YXZ');
  });
 }
}

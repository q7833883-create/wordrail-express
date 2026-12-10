import * as T from 'three';
import {FLAME_WING_EDGE,FLAME_WING_ROOT,flameWingPulse} from './hellfire-board';
import type {boardPoint} from './skate-board';

export class HellfireWings {
 private readonly mesh:T.Mesh<T.BufferGeometry,T.MeshBasicMaterial>;
 constructor(scene:T.Scene){
  const positions:number[]=[],colors:number[]=[];
  const ember=new T.Color(0xff4c23),core=new T.Color(0xffc567);
  for(const side of [-1,1])for(let i=1;i<FLAME_WING_EDGE.length;i++){
   for(const [x,y,z] of [FLAME_WING_ROOT,FLAME_WING_EDGE[i-1],FLAME_WING_EDGE[i]])positions.push(x*side,y,-z);
   colors.push(core.r,core.g,core.b,ember.r,ember.g,ember.b,ember.r,ember.g,ember.b);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const material=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.67,side:T.DoubleSide,
   forceSinglePass:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
  this.mesh=new T.Mesh(geometry,material);this.mesh.visible=false;scene.add(this.mesh);
 }
 pose(board:Parameters<typeof boardPoint>[0]|null,elapsed:number,animate:boolean){
  this.mesh.visible=!!board;
  if(!board)return;
  const pulse=flameWingPulse(elapsed,animate);
  this.mesh.position.set(board.x,board.y,-board.z);
  this.mesh.rotation.x=board.pitch;
  this.mesh.scale.set(1,pulse,1);
  this.mesh.material.opacity=.67*pulse;
 }
}

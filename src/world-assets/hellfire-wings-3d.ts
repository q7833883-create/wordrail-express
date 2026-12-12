import * as T from 'three';
import {FLAME_WING_EDGE,FLAME_WING_ROOT,flameWingPulse} from './hellfire-board';
import type {boardPoint} from './skate-board';

export class HellfireWings {
 private readonly mesh:T.Mesh<T.BufferGeometry,T.MeshBasicMaterial>;
 constructor(scene:T.Scene){
  const positions:number[]=[],colors:number[]=[];
  // Three nested flame fans share one mesh. The dark crimson rim stays
  // visible on bright snow, while the inner blades burn almost white.
  const [rx,ry,rz]=FLAME_WING_ROOT;
  for(const side of [-1,1])for(const [scale,hot,cold] of [[1,0xff5815,0xbe0624],[.83,0xffe35b,0xff5108],[.55,0xffffee,0xffb613]]){
   const core=new T.Color(hot),tip=new T.Color(cold);
   for(let i=1;i<FLAME_WING_EDGE.length;i++){
    for(const [x,y,z] of [FLAME_WING_ROOT,FLAME_WING_EDGE[i-1],FLAME_WING_EDGE[i]])
     positions.push((rx+(x-rx)*scale)*side,ry+(y-ry)*scale,-rz-(z-rz)*scale);
    colors.push(core.r,core.g,core.b,tip.r,tip.g,tip.b,tip.r,tip.g,tip.b);
   }
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const material=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.67,side:T.DoubleSide,
   forceSinglePass:true,depthWrite:false,blending:T.NormalBlending,toneMapped:false});
  this.mesh=new T.Mesh(geometry,material);this.mesh.visible=false;scene.add(this.mesh);
 }
 pose(board:Parameters<typeof boardPoint>[0]|null,elapsed:number,animate:boolean){
  this.mesh.visible=!!board;
  if(!board)return;
  const pulse=flameWingPulse(elapsed,animate);
  this.mesh.position.set(board.x,board.y,-board.z);
  this.mesh.rotation.x=board.pitch;
  this.mesh.scale.set(1,pulse,animate?1+.046*Math.sin(elapsed*10):1);
  this.mesh.material.opacity=.96*pulse;
 }
}

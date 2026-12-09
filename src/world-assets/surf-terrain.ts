import * as T from 'three';
import type {Runner} from '../runner';
import {TERRAIN_CELL} from './seasons';
import {SURF_SPUR_END,SURF_SPUR_START,surfGroundY,surfHidesProp} from './surf-track';

type Edit={origin:number;start:number;undo:()=>void};
/** Carve only the siding's active landscape cells. Heights and instances
 * are updated once per entering cell, not continuously with the camera. */
export class SurfTerrain{
 private readonly edited=new Map<T.Group,Edit>();
 reset(){for(const v of this.edited.values())v.undo();this.edited.clear()}
 update(groups:readonly T.Group[],r:Runner){
  const s=r.surf;
  if(!s){if(this.edited.size)this.reset();return}
  for(const g of groups){
   // The environment scrolls by signed scene metres. The reconstructed
   // world origin is stable while the cell stays in the same ring slot.
   const origin=Math.round(r.z-g.position.z);
   const usable=g.parent&&origin+TERRAIN_CELL>=s.start+SURF_SPUR_START-12&&origin<=s.start+SURF_SPUR_END+12;
   const edit=this.edited.get(g);
   if(usable&&edit&&edit.origin===origin&&edit.start===s.start)continue;
   if(edit){edit.undo();this.edited.delete(g)}
   if(!usable)continue;
   const changes:(()=>void)[]=[];
   for(const o of g.children){
    if((o as T.InstancedMesh).isInstancedMesh){
     const mesh=o as T.InstancedMesh,attr=mesh.instanceMatrix,m=attr.array,hidden:number[]=[];
     for(let i=0;i<mesh.count;i++){
      const k=i*16;
      if(surfHidesProp(s,m[k+12],origin-m[k+14])){hidden.push(k+13,m[k+13]);m[k+13]-=50}
     }
     if(hidden.length){
      attr.needsUpdate=true;
      changes.push(()=>{for(let i=0;i<hidden.length;i+=2)m[hidden[i]]=hidden[i+1];attr.needsUpdate=true});
     }
     continue;
    }
    if(!(o as T.Mesh).isMesh)continue;
    const geo=(o as T.Mesh).geometry,p=geo.getAttribute('position'),lowered:number[]=[];
    for(let i=0;i<p.count;i++){
     const before=p.getY(i),after=surfGroundY(s,p.getX(i),before,origin-p.getZ(i));
     if(after===before)continue;
     lowered.push(i,before);p.setY(i,after);
    }
    if(lowered.length){
     const normal=geo.getAttribute('normal'),saved=normal.array.slice();
     p.needsUpdate=true;geo.computeVertexNormals();
     changes.push(()=>{
      for(let i=0;i<lowered.length;i+=2)p.setY(lowered[i],lowered[i+1]);
      normal.array.set(saved);normal.needsUpdate=true;p.needsUpdate=true;
     });
    }
   }
   this.edited.set(g,{origin,start:s.start,undo:()=>{for(const undo of changes)undo()}});
  }
 }
}

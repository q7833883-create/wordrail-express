import * as T from 'three';
import {GateCards,GATE_LANES,TRACK_WORD,type GateVerdict,type TrackCue} from './gate-signs';
const face=new T.PlaneGeometry(TRACK_WORD.width,1);
export class GateInk{
 private cards=new GateCards();
 private letters:T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>[];
 private maps:T.CanvasTexture[];
 constructor(scene:T.Scene){
  this.maps=this.cards.canvases.map(c=>{const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6;return tex});
  this.letters=this.maps.map(map=>{const mesh=new T.Mesh(face,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false,fog:false}));
   // No opaque backing: only the cream strokes exist in the world.
   mesh.visible=false;scene.add(mesh);return mesh});
 }
 render(q:TrackCue|null,choices:readonly string[]|null,v:GateVerdict,altitude=0){
  if(!q||!choices||q.physical< -3||!Number.isFinite(q.depth)){for(const m of this.letters)m.visible=false;return}
  this.cards.sync(choices,v);
  for(let i=0;i<3;i++){
   const mesh=this.letters[i];mesh.visible=this.cards.visible[i];
   if(mesh.visible){if(this.cards.updated[i])this.maps[i].needsUpdate=true;
    mesh.position.set(GATE_LANES[i],altitude+TRACK_WORD.base+q.span*.5,-q.depth);mesh.scale.y=q.span}
  }
 }
}

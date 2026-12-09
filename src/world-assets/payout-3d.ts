import * as T from 'three';
import type {Runner} from '../runner';
import { DynamicBatch,PI } from './models';
import { type Payout,paintPayout,payoutAlpha } from './payout';
export class Payout3D{
 private root:T.Group;
 private haloMaterial=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,fog:false,transparent:true,depthWrite:false});
 private coreMaterial=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,fog:false,transparent:true,depthWrite:false});
 private halo:DynamicBatch;
 private core:DynamicBatch;
 constructor(scene:T.Scene){
  const root=new T.Group(), glow=new T.Group(), shine=new T.Group();
  root.add(glow,shine);this.root=root;this.root.visible=false;glow.renderOrder=4;shine.renderOrder=5;scene.add(root);
  this.halo=new DynamicBatch(glow,this.haloMaterial,112);this.core=new DynamicBatch(shine,this.coreMaterial,112);
 }
 render(award:Payout|undefined,r:Runner,reduced:boolean){
  const alpha=award?payoutAlpha(r.elapsed-award.at,reduced):0;
  this.root.visible=alpha>0;if(!this.root.visible||!award)return;
  this.haloMaterial.opacity=alpha*.61;this.coreMaterial.opacity=Math.min(1,alpha*1.12);
  this.halo.begin();this.core.begin();
  paintPayout(award,r,reduced,{
   arc:(a,b,w)=>{
    this.halo.beam(0xff9626,a.x,a.y,a.z,b.x,b.y,b.z,w*2.37,w*2.37);
    this.core.beam(0xffdc86,a.x,a.y,a.z,b.x,b.y,b.z,w,w);
   },
   spark:(p,d,k,token)=>{
    if(token){
     const dx=-Math.sin(k)*d*.17,dz=-Math.cos(k)*d*.17;
     this.halo.add('disc',0xffa73b,p.x,p.y,p.z,d*1.27,d*.30,d*1.30,PI/2,0,k);
     this.core.add('disc',0xffd367,p.x+dx,p.y,p.z+dz,d,d*.12,d,PI/2,0,k);
     this.core.add('disc',0xfff1b6,p.x+dx*1.38,p.y+d*.02,p.z+dz*1.38,d*.49,d*.10,d*.49,PI/2,0,k);
    }else{
     this.halo.add('gem',0xffa22c,p.x,p.y,p.z,d*1.55,d*2.8,d*1.40,k,0,k);
     this.core.add('gem',0xffef9c,p.x,p.y,p.z,d,d*2.2,d,k,0,k);
    }
   }
  });
  this.halo.end();this.core.end();
 }
}

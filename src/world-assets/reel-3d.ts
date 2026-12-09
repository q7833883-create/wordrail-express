import * as T from 'three';
import type {Runner} from '../runner';
import type {Courier} from './courier';
import {DynamicBatch,PI} from './models';
import {eachMissionGlyph,eachSceneStar,letterHeight,letterSize,poseReel,mix,type Reel} from './cinematics';

function lettering(glyph:string){
 const c=document.createElement('canvas');c.width=128;c.height=128;
 const g=c.getContext('2d')!;
 const round=(x:number,y:number,w:number,h:number,r:number)=>{
  g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);
  g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath();g.fill();
 };
 g.fillStyle='rgba(133, 236, 240, .20)';round(3,3,122,122,25);
 g.fillStyle='#26394e';round(9,8,110,112,20);g.fillStyle='#72d9df';round(13,11,102,103,18);
 const glaze=g.createLinearGradient(0,15,128,117);glaze.addColorStop(0,'#514192');glaze.addColorStop(.9,'#193b60');
 g.fillStyle=glaze;round(19,17,90,91,15);
 g.fillStyle='#a9dade';for(const x of [27,100])for(const y of [26,96]){g.beginPath();g.arc(x,y,2.65,0,2*PI);g.fill()}
 g.textAlign='center';g.textBaseline='middle';g.font='900 75px system-ui,sans-serif';g.lineWidth=4;g.strokeStyle='#1b385e';g.strokeText(glyph,64,65);g.fillStyle='#fff6dd';g.fillText(glyph,64,64);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}
export class TrackReel {
 private glyphs=new Map<string,T.CanvasTexture>();
 private ticketRoot=new T.Group();private tickets:T.Sprite[]=[];private count=0;
 private stageFX:DynamicBatch;
 private floorFX:DynamicBatch;
 constructor(scene:T.Scene){
  scene.add(this.ticketRoot);
  const sparkRoot=new T.Group(),floorRoot=new T.Group();
  sparkRoot.renderOrder=2;floorRoot.renderOrder=0;scene.add(sparkRoot,floorRoot);
  this.stageFX=new DynamicBatch(sparkRoot,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.94,depthWrite:false,toneMapped:false,fog:false}),72);
  this.floorFX=new DynamicBatch(floorRoot,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.30,depthWrite:false,toneMapped:false,fog:true}),75);
 }
 begin(){this.count=0;this.stageFX.begin();this.floorFX.begin()}
 ticket(letter:string,x:number,y:number,z:number,size:number,alpha=1){
  if(!letter||this.count>=46)return;
  let map=this.glyphs.get(letter);if(!map){map=lettering(letter);this.glyphs.set(letter,map)}
  let s=this.tickets[this.count++];
  if(!s){s=new T.Sprite(new T.SpriteMaterial({map,color:0xffffff,transparent:true,depthWrite:false,fog:true}));this.ticketRoot.add(s);this.tickets.push(s)}
  if(s.material.map!==map)s.material.map=map;
  s.material.opacity=alpha;s.position.set(x,y,-z);s.scale.set(size,size,1);s.visible=true;
 }
 pickup(letter:string,x:number,y:number,z:number,time:number){this.ticket(letter,x,y+letterHeight(time,z),z,letterSize)}
 headlight(x:number,z:number,y:number,active:boolean){
  const f=z-.176;if(f<-3.4||f>125)return;
  for(const s of [-1,1]){
   this.stageFX.add('round',0xffbe5d,x+s*.795,y+1.03,f-.029,.335,.220,.043);
   this.stageFX.add('round',0xfff4ce,x+s*.795,y+1.035,f-.057,.239,.129,.046);
   this.floorFX.add('bevel',0xffdb85,x+s*.69,y+.165,f-1.34,.49,.034,2.87,0,s*.038);
   if(active&&f<27)this.floorFX.add('bevel',0xffc65f,x+s*.757,y+.158,f-2.07,.76,.016,3.40,0,s*.057);
  }
  this.stageFX.add('round',0xffe7a3,x,y+2.33,f+.145,.235,.10,.043)
 }
 apply(hero:Courier,r:Runner,reel:Reel,reduced:boolean){
  const p=poseReel(r,reel,reduced);
  hero.smile.visible=p.kind==='party'&&p.smile>.32;
  hero.upper[1].position.y=.47+(p.kind==='party'?.15*p.salute:0);
  if(p.kind==='none')return;
  hero.root.position.x=p.x;hero.root.position.y+=p.y-r.y;hero.root.position.z=p.z;
  hero.root.scale.set(p.wide,p.high,p.deep);hero.root.rotation.set(0,p.yaw,p.bank);
  hero.tumble.rotation.x=p.pitch;hero.tumble.position.y=.90;hero.body.position.y=-.90;
  const q=p.reach;
  for(let i=0;i<2;i++){
   const s=i?1:-1;
   if(p.kind==='crash'){
    hero.upper[i].rotation.x=mix(-1.46,.46,Math.min(1,(reel.crash??0)*1.56));
    hero.upper[i].rotation.z=s*(.23+.63*q);
    hero.fore[i].rotation.x=mix(.29,.92,q);
    hero.thigh[i].rotation.x=s*.40*q;hero.shin[i].rotation.x=.27+q*(i?.56:.36);
    hero.head.rotation.x=.16*q;
   }else{
    const raise=i===1?p.salute:0;
    hero.upper[i].rotation.x=mix(-.14,-.12,raise);
    hero.upper[i].rotation.z=s*mix(.17+.29*q,2.78,raise);
    hero.fore[i].rotation.x=mix(.51,.10,raise);
    hero.fore[i].rotation.z=s*.095*raise;
    hero.thigh[i].rotation.x=s*.53*q;hero.shin[i].rotation.x=.25+q*(i?.68:.98);
    hero.head.rotation.x=.285*p.smile;

   }
  }
  hero.shadow.position.x=p.x;hero.shadow.position.z=p.z;
  (hero.shadow.material as T.MeshBasicMaterial).opacity=Math.max(.15,.66-(p.y-r.y)*.13);
 }
 finish(reel:Reel,r:Runner,reduced:boolean){
  eachMissionGlyph(reel,r,reduced,(l,x,y,z,s,a)=>this.ticket(l,x,y,-z,s,a));
  eachSceneStar(reel,r,reduced,(x,y,z,s,angle,color)=>{
   this.stageFX.add('gem',color,x,y,-z,s*2.4,s*2.4,.068,0,0,angle);
   this.stageFX.add('box',0xfff8e4,x,y,-z-.039,s*.39,s*2.89,.022,0,0,angle);
   this.stageFX.add('box',color,x,y,-z-.034,s*.39,s*2.58,.022,0,0,angle+PI/2);
  });
  for(let i=this.count;i<this.tickets.length;i++)this.tickets[i].visible=false;
  this.stageFX.end();this.floorFX.end();
 }
}

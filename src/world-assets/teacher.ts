import * as T from 'three';
import type {Runner} from '../runner';
import {StaticBatch,PI} from './models';
import {TeacherTrack} from './cinematics';

const plum=0x68567a,pale=0xfbf2d4, dark=0x263849, blue=0x398182, skin=0xb97958, bronze=0x2a353b;
const m=(target:T.Object3D,x:number,y:number,z:number,populate?:(b:StaticBatch)=>void)=>{
 const g=new T.Group();g.position.set(x,y,z);target.add(g);
 if(populate){const b=new StaticBatch(g);populate(b);b.finish()}return g;
};
function initials(){
 const c=document.createElement('canvas');c.width=256;c.height=192;
 const g=c.getContext('2d')!;g.fillStyle='#347b8c';g.fillRect(0,0,c.width,c.height);g.fillStyle='#eed996';g.fillRect(0,0,18,192);
 g.strokeStyle='#97c4c3';g.lineWidth=5;g.strokeRect(29,16,206,159);
 g.font='900 77px system-ui,sans-serif';g.fillStyle='#fff7d8';g.textAlign='center';g.fillText('ABC',131,105);
 g.fillStyle='#f0d28e';g.fillRect(55,123,130,5);g.fillRect(55,141,87,4);
 const color=new T.CanvasTexture(c);color.colorSpace=T.SRGBColorSpace;return color;
}
function titleCard(){
 const c=document.createElement('canvas');c.width=256;c.height=80;
 const g=c.getContext('2d')!;
 g.fillStyle='#2d2e46e8';g.beginPath();
 if(g.roundRect)g.roundRect(2,3,252,74,22);else g.rect(2,3,252,74);
 g.fill();g.strokeStyle='#baafc7';g.lineWidth=3;g.stroke();
 g.fillStyle='#f9efd1';g.textAlign='center';g.textBaseline='middle';g.font='bold 44px system-ui,sans-serif';g.fillText('英语老师',128,38);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map;
}
export class Teacher{
 private root:T.Group;private chest:T.Group;private head:T.Group;
 private thighs:T.Group[]=[];private shins:T.Group[]=[];private arms:T.Group[]=[];private wrists:T.Group[]=[];
 private track=new TeacherTrack();private nameplate:T.Sprite;
 constructor(scene:T.Scene){
  this.root=m(scene,0,0,0);
  this.nameplate=new T.Sprite(new T.SpriteMaterial({map:titleCard(),transparent:true,depthWrite:false}));
  this.nameplate.position.set(0,2.48,.061);this.nameplate.scale.set(1.13,.352,1);this.root.add(this.nameplate);
  const belt=m(this.root,0,1.02,0,b=>{
   b.add('round',dark,0,-.043,0,.57,.36,.36);
   b.add('bevel',plum,0,.106,-.065,.622,.29,.393);
  });
  this.chest=m(belt,0,.09,0,b=>{
   b.add('round',plum,0,.295,0,.69,.782,.486);
   b.add('bevel',0x776585,0,.178,-.05,.63,.47,.49);
   b.add('bevel',pale,0,.503,.202,.31,.282,.092);
   b.add('bevel',0xd3c5a8,0,.23,.212,.155,.372,.068);
   b.add('bevel',blue,.01,.427,.254,.113,.289,.036,0,0,.1);
   for(const s of [-1,1]){
    b.add('bevel',0x534461,s*.203,.23,.202,.09,.417,.054,0,0,s*.17);
    b.add('bevel',0x927895,s*.259,.163,-.218,.10,.14,.040,0,0,s*.09);
   }
  });
  this.head=m(this.chest,0,.722,0,b=>{
   b.add('post',skin,0,-.036,0,.262,.26,.246);
   b.add('round',skin,0,.193,.045,.488,.528,.427);
   b.add('round',0x584b47,0,.292,-.043,.513,.414,.421);
   b.add('round',0x72615b,-.053,.389,.008,.468,.229,.408,0,.18,-.17);
   b.add('round',0x998479,-.161,.293,-.037,.169,.193,.347,0,-.18,.14);
   for(const s of [-1,1]){
    b.add('round',skin,s*.241,.173,.012,.101,.13,.123);
    // Glasses are raised dark shells; the pale lenses and pupils stay visible at low pixel density.
    b.add('bevel',bronze,s*.117,.229,.250,.206,.143,.036);
    b.add('bevel',0xcdd6c5,s*.117,.231,.272,.167,.104,.018);
    b.add('round',0x475058,s*.103,.222,.293,.051,.070,.012);
    b.add('box',bronze,s*.221,.238,.195,.033,.039,.163);
    b.add('box',0xe2f1df,s*.117+.032,.259,.286,.072,.022,.008);
   }
   b.add('bevel',bronze,0,.241,.265,.075,.036,.041);
   b.add('round',skin,0,.165,.251,.145,.083,.096);
   b.add('bevel',0x68483f,0,.093,.22,.121,.030,.025);
  });
  for(const s of [-1,1]){
   const hip=m(this.root,s*.169,1,-.004,b=>{b.add('round',dark,0,-.209,.012,.283,.49,.302)});
   const shin=m(hip,0,-.423,.009,b=>{
    b.add('round',0x37475b,0,-.17,.005,.221,.431,.249);
    b.add('bevel',0x3b393b,0,-.386,.093,.234,.144,.383);
    b.add('box',0x75746b,0,-.448,.09,.205,.042,.329);
   });this.thighs.push(hip);this.shins.push(shin);
   const arm=m(this.chest,s*.307,.502,0,b=>{b.add('round',plum,s*.028,-.139,0,.238,.398,.275)});
   const wrist=m(arm,s*.038,-.285,0,b=>{
    b.add('round',0x75607f,0,-.132,0,.177,.288,.184);
    b.add('post',pale,0,-.211,.004,.177,.070,.171);
    b.add('round',skin,0,-.262,.010,.153,.142,.146);
   });this.arms.push(arm);this.wrists.push(wrist);
  }
  const book=m(this.wrists[1],.14,-.209,.09,b=>{
   b.add('bevel',0x295968,0,0,0,.432,.528,.104);b.add('bevel',0xf5ead0,.022,-.008,-.025,.359,.467,.067);
   b.add('bevel',0x317988,0,.004,-.063,.426,.497,.046);
  });
  book.rotation.set(-.4,.24,-.23);
  const plate=new T.Mesh(new T.PlaneGeometry(.382,.440),new T.MeshBasicMaterial({map:initials(),side:T.DoubleSide}));
  plate.position.set(0,.004,.089);book.add(plate);
 }
 get onScreen(){return this.root.visible}
 get trackX(){return this.root.visible?this.root.position.x:null}
 reset(){this.track.reset();this.root.visible=false}
 tick(r:Runner,blocked:boolean,enabled:boolean,reduced:boolean){
  const loc=this.track.sample(r,blocked,enabled);
  this.root.visible=!!loc;
  if(!loc)return;
  const badge=r.lastHit==='caught'?1:Math.min(1,Math.max(0,(r.teacherUntil-r.elapsed-4.16)/.47));
  this.nameplate.visible=badge>0;this.nameplate.material.opacity=badge;
  const t=r.elapsed, cadence=t*(10.4+r.speed*.16),s=Math.sin(cadence),v=Math.cos(cadence),squeeze=.79+.13*loc.strength;
  this.root.position.set(loc.x,loc.y,loc.z);this.root.scale.setScalar(squeeze);
  this.root.rotation.set(-.075,-loc.turn*.27,.029*s);
  this.chest.rotation.y=.16*loc.turn+v*.039;
  this.chest.rotation.z=s*.036;
  this.head.rotation.set(.08,-loc.turn*(1.27+.24*loc.strength)+.14*Math.sin(t*2.4),-.08*loc.turn);
  for(let i=0;i<2;i++){const sg=i?1:-1,flare=s*sg;
   this.thighs[i].rotation.x=flare*(reduced?.40:.74);
   this.shins[i].rotation.x=.16+.86*Math.max(0,-v*sg);
   this.arms[i].rotation.z=(i?.36:-.17);
   this.arms[i].rotation.x=i?-.42+.12*flare:-.26-.56*flare;
   this.wrists[i].rotation.x=i?1.43:1.07;
  }
 }
}

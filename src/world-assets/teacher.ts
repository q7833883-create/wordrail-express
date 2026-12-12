import * as T from 'three';
import type {Runner} from '../runner';
import {PI} from './models';
import {PaintedLimb} from './courier';
import {TeacherTrack} from './cinematics';

const plum=0x4b456b,pale=0xffefd7, dark=0x253649, blue=0x338476, skin=0xb97859, bronze=0x37303a;
const lapel=0x4c3850, wool=0x9c89ae, grey=0x635755, silver=0xb5aa9e;
const m=(target:T.Object3D,x:number,y:number,z:number,populate?:(b:PaintedLimb)=>void)=>{
 const g=new T.Group();g.position.set(x,y,z);target.add(g);
 if(populate){const b=new PaintedLimb();populate(b);b.finish(g,'Teacher surface')}return g;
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
   b.form(dark,[[-.231,.177,.123],[-.146,.243,.171],[-.048,.283,.193],[.097,.230,.169]],.82,20);
   b.form(lapel,[[.022,.241,.180],[.048,.294,.200],[.142,.294,.193],[.188,.268,.183]],.76,20);
  });
  this.chest=m(belt,0,.09,0,b=>{
   // A continuous tailored coat, not a stack of overlapping rounded blocks.
   b.form(plum,[[.01,.272,.189,.008],[.073,.296,.210,.005],[.191,.279,.215],
    [.352,.302,.231,-.006],[.481,.338,.206,-.011],[.553,.317,.170,.002],[.643,.201,.135,.008],[.674,.122,.096,.009]],.78,24);
   b.form(pale,[[.204,.085,.022,-.227],[.365,.122,.048,-.209],[.485,.142,.051,-.176],[.575,.118,.040,-.145],[.643,.094,.034,-.114]],.87,16);
   for(const side of [-1,1]){
    b.seam(lapel,[side*.156,.597,.148],[side*.118,.472,.238],.082,.049);
    b.seam(lapel,[side*.118,.472,.238],[side*.070,.235,.254],.071,.026);
    b.seam(wool,[side*.169,.585,.174],[side*.137,.475,.257],.024,.014);
    b.seam(wool,[side*.142,.153,.213],[side*.263,.211,.146],.028,.023);
    b.seam(wool,[side*.203,.467,-.167],[side*.229,.386,-.204],.027,.026);
   }
   // Contrast piping and two brass cuff marks on the back of the coat.
   for(const side of [-1,1]){
    b.seam(wool,[side*.226,.49,-.19],[side*.099,.402,-.221],.017,.018);
    b.add('disc',0xf1bf66,side*.112,.11,-.208,.037,.02,.037,PI/2);
   }
   b.seam(blue,[.021,.513,.224],[.016,.334,.266],.066,.027);
   b.add('round',0x62ad91,.021,.510,.249,.083,.066,.034);
   for(const y of [.121,.195,.268])b.add('disc',0xcea779,.013,y,.246,.040,.016,.040,PI/2);
  });
  this.head=m(this.chest,0,.722,0,b=>{
   b.form(skin,[[-.097,.093,.102],[-.040,.132,.123],[.028,.153,.134],[.111,.132,.119]],.91,16);
   b.form(skin,[[-.034,.108,.106,-.027],[.006,.159,.160,-.024],[.064,.194,.189,-.028],
    [.144,.233,.221,-.019],[.245,.235,.218,-.014],[.336,.211,.199,.004],[.403,.139,.143,.005],[.436,.061,.061,.002]],.92,24);
   b.form(grey,[[.211,.184,.147,.062],[.274,.245,.190,.042],[.344,.257,.214,.007],
    [.406,.232,.202,-.011],[.479,.158,.159,-.001,-.061],[.496,.071,.073,.010,-.099]],.87,24);
   // Two sculpted wedges give the silver comb-over a clear directional sheen.
   b.form(silver,[[.343,.081,.081,-.053,-.135],[.369,.125,.154,-.018,-.115],
    [.425,.143,.171,-.033,-.100],[.476,.143,.154,-.041,-.074],[.492,.079,.080,-.017,-.074]],.72,16);
   b.add('round',0x887a72,-.176,.303,-.036,.149,.183,.325,0,-.18,.14);
   for(const s of [-1,1]){
    b.add('round',skin,s*.241,.173,.012,.101,.13,.123);
    // Glasses are raised dark shells; the pale lenses and pupils stay visible at low pixel density.
    b.add('box',bronze,s*.117,.229,.250,.206,.143,.036);
    b.add('box',0xcdd6c5,s*.117,.231,.272,.167,.104,.018);
    b.add('round',0x475058,s*.103,.222,.293,.051,.070,.012);
    b.add('box',bronze,s*.221,.238,.195,.033,.039,.163);
    b.add('box',0xe2f1df,s*.117+.032,.259,.286,.072,.022,.008);
   }
   b.add('box',bronze,0,.241,.265,.075,.036,.041);
   b.add('round',skin,0,.165,.251,.145,.083,.096);
   b.seam(0x68483f,[-.052,.103,.244],[.052,.094,.240],.018,.018);
   b.add('round',0xd9a17f,-.011,.175,.295,.069,.044,.018);
  });
  for(const s of [-1,1]){
   const hip=m(this.root,s*.169,1,-.004,b=>{b.form(dark,[[-.454,.089,.095],[-.384,.112,.130],[-.285,.132,.144],[-.147,.148,.154],[.009,.115,.126]],.83,18)});
   const shin=m(hip,0,-.423,.009,b=>{
    b.form(0x435166,[[-.358,.083,.097],[-.271,.102,.112],[-.132,.108,.123],[-.038,.112,.124],[.035,.094,.102]],.81,18);
    b.form(0x473c3e,[[-.454,.091,.168,-.075],[-.429,.110,.190,-.088],[-.392,.117,.190,-.081],[-.347,.098,.155,-.066],[-.307,.074,.078,-.032]],.72,18);
    b.form(0xad977e,[[-.462,.093,.162,-.075],[-.448,.109,.184,-.077],[-.428,.112,.182,-.071]],.76,18);
   });this.thighs.push(hip);this.shins.push(shin);
   const arm=m(this.chest,s*.307,.502,0,b=>{b.form(plum,[[-.313,.079,.081,0,s*.038],[-.227,.095,.098,0,s*.030],[-.099,.118,.127,0,s*.023],[.021,.112,.121,0,s*.009],[.068,.088,.093,0,s*.007]],.86,18)});
   const wrist=m(arm,s*.038,-.285,0,b=>{
    b.form(wool,[[-.214,.073,.078],[-.182,.084,.087],[-.098,.089,.093],[-.010,.09,.095],[.039,.072,.077]],.88,16);
    b.add('disc',pale,0,-.211,.004,.177,.070,.171);
    b.add('round',skin,0,-.262,.010,.153,.142,.146);
   });this.arms.push(arm);this.wrists.push(wrist);
  }
  const book=m(this.wrists[1],.14,-.209,.09,b=>{
   b.form(0x295968,[[-.266,.179,.036],[-.247,.215,.054],[.235,.215,.054],[.263,.187,.036]],.66,18);
   b.form(0xf5ead0,[[-.233,.153,.039,0,.018],[-.222,.182,.044,0,.018],[.204,.182,.043,0,.018],[.226,.158,.032,0,.018]],.76,16);
   b.form(0x317988,[[-.247,.182,.014,.064],[-.226,.213,.025,.058],[.222,.213,.025,.058],[.247,.185,.015,.064]],.64,18);
   b.seam(0xc9a975,[.194,.208,-.096],[.194,-.200,-.095],.023,.018);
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
  const t=r.elapsed, cadence=this.track.stride,s=Math.sin(cadence),v=Math.cos(cadence),squeeze=.79+.13*loc.strength;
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

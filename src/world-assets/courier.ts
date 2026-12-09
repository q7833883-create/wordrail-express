import * as T from 'three';
import {PI} from './models';
import type {Runner} from '../runner';
import {runCadence,runLeg} from './runner-motion';
const lerp=T.MathUtils.lerp;
const smooth=(a:number,b:number,p:number)=>T.MathUtils.smoothstep(p,a,b);
// "Tide courier": sun-warmed wax jacket, cool denim and patinated teal
// field bag. Keep major values readable at the small chase-camera size.
const C={
 ink:0x23354d, indigo:0x324d66, denim:0x405d74, seam:0x668c98,
 amber:0xe9a05a, light:0xffc684, ochre:0xc97043, stitch:0xf6d393, terracotta:0xaa4c3c, cap:0xffd69b,
 lining:0x2a5a66, teal:0x387a81, sea:0x5b9b99, packShade:0x235761, cream:0xf9ebd6,
 sole:0x354456, peach:0xd09177, peachLit:0xe1a68c, blush:0xc87972, hair:0x372b34,
 mouth:0x743d49, eyes:0x2e263c, gold:0xffd581,
};
const paint=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.82,metalness:0});
paint.name='Wordrail • courier paint';
type Ring=readonly [y:number,rx:number,rz:number,z?:number,x?:number];
const geom={
 round:new T.SphereGeometry(.5,16,11), box:new T.BoxGeometry(1,1,1),
 disc:new T.CylinderGeometry(.5,.5,1,18,1),
};
type Primitive=keyof typeof geom;
/** A loft through asymmetric, slightly squared elliptical rings. Its edge
 * silhouettes are modelled in geometry; broad faces keep smooth normals. */
function loft(rings:readonly Ring[],shape=1,sections=16){
 const p:number[]=[],i:number[]=[];
 for(const [height,rx,rz,z=0,x=0] of rings)for(let a=0;a<sections;a++){
  const t=a/sections*2*PI,c=Math.cos(t),s=Math.sin(t);
  p.push(x+Math.sign(c)*Math.pow(Math.abs(c),shape)*rx,height,z+Math.sign(s)*Math.pow(Math.abs(s),shape)*rz);
 }
 for(let j=1;j<rings.length;j++)for(let k=0;k<sections;k++){
  const a=(j-1)*sections+k,b=(j-1)*sections+(k+1)%sections,c=a+sections,d=b+sections;
  i.push(a,c,b,c,d,b);
 }
 const end=rings[0],top=rings[rings.length-1],last=(rings.length-1)*sections;
 p.push(end[4]??0,end[0],end[3]??0,top[4]??0,top[0],top[3]??0);
 for(let k=0;k<sections;k++){const n=(k+1)%sections;i.push(last+sections,k,n,last+sections+1,last+n,last+k);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setIndex(i);g.computeVertexNormals();return g;
}
const pos=new T.Vector3(),nrm=new T.Vector3(),dir=new T.Vector3(),vertical=new T.Vector3(0,1,0);
const m4=new T.Matrix4(),m3=new T.Matrix3(),q4=new T.Quaternion(),shift=new T.Vector3(),scale=new T.Vector3(),rot=new T.Euler(),tint=new T.Color();
/** A single draw per articulated part instead of one InstancedMesh per shape.
 * Colors are vertex-baked but illumination stays in the scene's material. */
export class PaintedLimb{
 private ps:number[]=[];private ns:number[]=[];private cs:number[]=[];private ix:number[]=[];
 private use(g:T.BufferGeometry,c:number){
  const p=g.getAttribute('position'),n=g.getAttribute('normal'),idx=g.getIndex(),base=this.ps.length/3;
  if(!g.boundingBox)g.computeBoundingBox();
  const bounds=g.boundingBox!,rise=Math.max(.001,bounds.max.y-bounds.min.y);
  m3.getNormalMatrix(m4);tint.setHex(c);
  for(let k=0;k<p.count;k++){
   const t=T.MathUtils.clamp((p.getY(k)-bounds.min.y)/rise,0,1);
   pos.fromBufferAttribute(p,k).applyMatrix4(m4);nrm.fromBufferAttribute(n,k).applyMatrix3(m3).normalize();
   // Restrained fabric/patina color variation, not a second cast shadow.
   const tone=.94+.075*t;
   this.ps.push(pos.x,pos.y,pos.z);this.ns.push(nrm.x,nrm.y,nrm.z);
   this.cs.push(tint.r*tone*(.98+.043*t),tint.g*tone,tint.b*(1-.017*t));
  }
  for(let j=0;j<(idx?.count??p.count);j++)this.ix.push(base+(idx?idx.getX(j):j));
 }
 add(k:Primitive,c:number,x:number,y:number,s:number,w:number,h:number,l:number,rx=0,ry=0,rz=0){
  m4.compose(shift.set(x,y,-s),q4.setFromEuler(rot.set(rx,ry,rz)),scale.set(w,h,l));this.use(geom[k],c);
 }
 form(c:number,r:readonly Ring[],shape=1,sides=16){
  m4.identity();const part=loft(r,shape,sides);this.use(part,c);part.dispose();
 }
 seam(c:number,A:readonly [number,number,number],B:readonly [number,number,number],w=.032,d=w){
  dir.set(B[0]-A[0],B[1]-A[1],-B[2]+A[2]);const len=dir.length();if(len<.001)return;
  m4.compose(shift.set((A[0]+B[0])*.5,(A[1]+B[1])*.5,-(A[2]+B[2])*.5),q4.setFromUnitVectors(vertical,dir.multiplyScalar(1/len)),scale.set(w,len,d));
  this.use(geom.box,c);
 }
 finish(parent:T.Object3D,name='Courier surface'){
  const g=new T.BufferGeometry();
  for(const [name,buf] of [['position',this.ps],['normal',this.ns],['color',this.cs]] as const)g.setAttribute(name,new T.Float32BufferAttribute(buf,3));
  g.setIndex(this.ix);g.computeBoundingSphere();g.computeBoundingBox();
  const m=new T.Mesh(g,paint);m.name=name;parent.add(m);
 }
}
function bone(parent:T.Object3D,x:number,y:number,z:number,f?:(b:PaintedLimb)=>void){
 const g=new T.Group();g.position.set(x,y,z);parent.add(g);
 if(f){const b=new PaintedLimb();f(b);b.finish(g)}
 return g;
}
function boxTexture(){
 const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d')!,grad=g.createRadialGradient(64,64,6,64,64,62);
 grad.addColorStop(0,'rgba(27,50,64,0.57)');grad.addColorStop(.48,'rgba(36,59,70,.35)');grad.addColorStop(1,'rgba(42,69,73,0)');
 g.fillStyle=grad;g.fillRect(0,0,128,128);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
export class Courier{
 root:T.Group;smile:T.Group;tumble:T.Group;body:T.Group;torso:T.Group;head:T.Group;thigh:T.Group[]=[];shin:T.Group[]=[];upper:T.Group[]=[];fore:T.Group[]=[];sock:T.Group[]=[];scarf:T.Group;shadow:T.Mesh;
 lastX=0;bank=0;airTuck=0;stride=0;wasTime=-1;
 private contacts:{g:T.Object3D;v:T.Vector3;h:number;d:number}[]=[];
 private scratch=new T.Vector3();
 private contact(g:T.Object3D,x:number,y:number,z:number,h:number,d=h){this.contacts.push({g,v:new T.Vector3(x,y,z),h,d})}
 /** Ground-contact correction for the low rotating pose. Use rig anchors,
  * not visual bounding boxes on every mesh, to limit work to one roll. */
 private settleOnSurface(floor:number){
  this.root.updateMatrixWorld(true);
  let min=Infinity;
  for(const {g,v,h,d} of this.contacts){
   this.scratch.copy(v).applyMatrix4(g.matrixWorld);
   const m=g.matrixWorld.elements;
   const radius=Math.hypot(m[5]*h,m[9]*d)+Math.abs(m[1])*.081;
   min=Math.min(min,this.scratch.y-radius);
  }
  return Math.min(.25,Math.max(-.22,floor+.023-min));
 }

 constructor(scene:T.Scene){
 this.root=bone(scene,0,0,0);this.tumble=bone(this.root,0,0,0);this.body=bone(this.tumble,0,0,0);
 this.torso=bone(this.body,0,.99,0,b=>{
  b.form(C.ink,[[-.207,.119,.100],[-.164,.218,.144],[-.071,.276,.175],[-.019,.265,.161],[.096,.191,.108]],.78);
  // Continuous waxed-cotton jacket cut: broad shoulders, close hem, front zipper.
  b.form(C.amber,[[.018,.229,.153,.008],[.082,.269,.189,.005],[.183,.267,.210],
   [.303,.285,.217,-.004],[.470,.322,.209,-.006],[.556,.286,.161,.004],[.646,.170,.127,.014],[.671,.110,.098,.009]],.84);
  b.form(C.ochre,[[.017,.231,.154,.008],[.044,.262,.176,.005],[.072,.267,.187,.006],[.095,.259,.184,.006]],.90);
  b.form(C.lining,[[.576,.162,.154,.009],[.611,.191,.150,.012],[.659,.170,.138,.011],[.681,.120,.110,.008]],.89);
  b.add('round',C.peach,0,.671,.004,.185,.151,.188);
  // Shaped shoulder cape and raised back collar stay legible from five metres.
  b.form(C.light,[[.455,.318,.210,-.005],[.500,.320,.202,-.003],[.547,.286,.183,.003],[.577,.237,.166,.006]],.88,20);
  b.form(C.terracotta,[[.607,.164,.153,.013],[.621,.198,.159,.012],[.667,.178,.151,.017],[.693,.133,.121,.012]],.87,20);
  b.seam(C.stitch,[-.223,.523,.148],[-.132,.541,.169],.028,.017);
  b.seam(C.stitch,[.223,.523,.148],[.132,.541,.169],.028,.017);
  const zip=[[0,.112,.206],[0,.182,.222],[0,.300,.233],[0,.465,.227],[0,.548,.179],[0,.602,.157]] as const;
  for(let j=1;j<zip.length;j++)b.seam(C.ochre,zip[j-1],zip[j],.040,.020);
  for(let j=1;j<zip.length;j++){
   const [x,y,z]=zip[j-1],[xx,yy,zz]=zip[j];
   b.seam(C.stitch,[x,y,z+.010],[xx,yy,zz+.010],.014,.013);
  }
  b.add('box',C.gold,.003,.466,.248,.037,.060,.018,0,0,-.20);
  for(const side of [-1,1]){
   b.seam(C.ochre,[side*.096,.169,.200],[side*.222,.231,.153],.040,.026);
   b.seam(C.stitch,[side*.102,.177,.223],[side*.216,.231,.173],.015,.018);
   // Woven pack straps sit in front of coat, brass/reinforced adjustment.
   b.seam(C.lining,[side*.207,.594,.114],[side*.241,.417,.142],.079,.073);
   b.seam(C.lining,[side*.241,.417,.142],[side*.215,.208,.163],.073,.059);
   b.add('box',C.gold,side*.225,.343,.193,.073,.047,.020,0,0,side*.12);
   b.add('box',C.packShade,side*.225,.343,.205,.042,.023,.013,0,0,side*.12);
  }

  // Roll-top dispatch bag: slate bottom, wide teal padded front, folded flap
  // and a bold ivory letter mark visible from the chase camera.
  b.form(C.packShade,[[.057,.111,.065,.218],[.090,.191,.102,.240],[.144,.218,.109,.251],
   [.397,.232,.118,.250],[.479,.222,.100,.242],[.539,.149,.062,.231]],.61);
  b.form(C.teal,[[.108,.154,.075,.283],[.146,.211,.099,.272],[.207,.220,.102,.278],
   [.335,.224,.103,.275],[.433,.217,.091,.258],[.502,.161,.057,.251]],.64);
  b.form(C.sea,[[.378,.176,.052,.326],[.399,.208,.062,.321],[.452,.210,.062,.319],
   [.504,.171,.060,.282],[.529,.139,.046,.266]],.64);
  b.add('round',C.packShade,0,.536,-.264,.202,.051,.102);
  b.add('round',C.sea,0,.544,-.260,.155,.032,.061);
  for(const side of [-1,1]){
   b.seam(C.sea,[side*.186,.156,-.349],[side*.206,.207,-.357],.028,.025);
   b.seam(C.sea,[side*.206,.207,-.357],[side*.206,.365,-.358],.029,.025);
   b.seam(C.packShade,[side*.179,.396,-.371],[side*.169,.465,-.357],.040,.032);
   b.add('box',C.cream,side*.169,.393,-.393,.056,.042,.018);
  }
  b.seam(C.packShade,[-.136,.145,-.369],[.136,.145,-.369],.025,.025);
  // Fold-over cargo pocket, visible from the chase camera at low scale.
  b.form(C.packShade,[[.146,.111,.024,.377],[.171,.157,.044,.366],[.246,.163,.044,.370],[.273,.138,.034,.373]],.71,20);
  b.form(C.cream,[[.151,.111,.022,.386],[.175,.147,.037,.384],[.223,.149,.038,.385],[.242,.128,.028,.387]],.75,20);
  b.seam(C.ochre,[-.112,.225,-.422],[.113,.225,-.422],.020,.018);
  b.add('disc',C.gold,0,.335,-.384,.220,.027,.220,PI/2);
  b.add('disc',C.packShade,0,.335,-.400,.196,.019,.196,PI/2);
  b.add('disc',C.cream,0,.335,-.413,.163,.012,.163,PI/2);
  b.seam(C.teal,[-.043,.375,-.424],[-.043,.297,-.424],.018,.017);
  b.seam(C.teal,[-.043,.375,-.424],[.043,.297,-.424],.018,.016);
  b.seam(C.teal,[.043,.375,-.424],[.043,.297,-.424],.018,.016);
  b.add('round',C.gold,0,.434,-.382,.075,.046,.034);
  // Cast brass lower rail and tied cord: large enough to read while running.
  for(const side of [-1,1]){
   b.seam(C.packShade,[side*.106,.153,-.371],[side*.143,.172,-.371],.032,.024);
   b.add('box',C.gold,side*.148,.172,-.377,.067,.045,.021,0,0,side*.24);
   b.add('box',C.teal,side*.148,.172,-.390,.039,.021,.013,0,0,side*.24);
  }
  b.seam(C.gold,[-.112,.150,-.377],[.112,.150,-.377],.018,.014);
  b.add('round',C.ochre,.214,.180,-.288,.120,.203,.141,0,0,.12);
  b.add('round',C.stitch,.234,.254,-.280,.114,.055,.114);
 });
 this.head=bone(this.torso,0,.735,-.005,b=>{
  // An asymmetric cap, clouded dark hair and a squared-soft jaw rather
  // than stacked primitives forming a spherical head.
  b.form(C.peach,[[-.147,.073,.101,-.030],[-.123,.131,.137,-.029],[-.079,.183,.174,-.025],
   [-.017,.205,.195,-.019],[.069,.228,.207,-.017],[.162,.230,.209,-.006],[.233,.195,.181,.014],[.293,.097,.106,.021]],.90,20);
  b.form(C.hair,[[-.080,.101,.071,.061],[-.058,.164,.112,.076],[.010,.190,.138,.087],
   [.092,.229,.180,.062],[.155,.235,.211,.035],[.207,.207,.199,.031],[.270,.141,.147,.024]],.89,18);
  for(const side of [-1,1]){
   b.add('round',C.peach,side*.226,.044,.002,.096,.137,.114,0,0,side*-.18);
   b.add('round',C.blush,side*.248,.048,.047,.045,.077,.040,0,0,side*-.18);
   b.add('round',C.hair,side*.184,.152,.143,.092,.140,.073,0,0,side*.32);
  }
  b.form(C.ochre,[[.166,.203,.193,.017],[.180,.241,.212,.023],[.211,.258,.227,.020],[.227,.250,.225,.011]],.76,20);
  b.form(C.cap,[[.200,.244,.220,.019],[.227,.254,.232,.019],[.271,.249,.224,.026],
   [.327,.210,.208,.034],[.378,.152,.154,.033,-.024],[.409,.087,.089,.026,-.021],[.417,.041,.042,.024,-.017]],.82,28);
  // Piping follows the actual back and supports the readable yellow silhouette.
  for(let j=0;j<8;j++){
   const a=(.48+j*.27),c=a+.27;
   const at=(t:number)=>[Math.cos(t)*.251,.213,-(.019+Math.sin(t)*.224)] as const;
   b.seam(C.light,at(a),at(c),.027,.021);
  }
  // Visor is projected forward and softly drops at edges.
  b.form(C.terracotta,[[.168,.149,.112,-.172],[.188,.212,.142,-.173],[.203,.214,.146,-.172],[.219,.169,.116,-.170]],.67,16);
  b.form(C.light,[[.208,.180,.125,-.173],[.220,.210,.141,-.174],[.231,.177,.117,-.169],[.242,.122,.079,-.167]],.69,16);
  for(const side of [-1,1]){
   b.seam(C.ochre,[side*.162,.231,-.196],[side*.131,.305,-.198],.015,.012);
   b.seam(C.ochre,[side*.131,.305,-.198],[side*.066,.376,-.167],.013,.012);
   b.seam(C.ochre,[side*.066,.376,-.167],[side*.030,.405,-.095],.012,.011);
  }
  b.add('round',C.light,-.024,.413,-.028,.068,.031,.064);
  b.add('round',C.lining,0,.244,-.243,.112,.063,.028);
  b.add('round',C.stitch,0,.245,-.260,.076,.037,.014);
  // Animated front remains a designed face even between celebrations.
  for(const side of [-1,1]){
   b.add('round',C.peachLit,side*.126,.036,.177,.099,.073,.058,0,side*.25,0);
   b.add('round',C.cream,side*.082,.075,.217,.069,.077,.022,0,side*.10,0);
   b.add('round',C.eyes,side*.083,.078,.229,.034,.050,.018,0,side*.12,0);
   b.add('round',0xfff9e5,side*.082-.007,.092,.239,.011,.014,.008);
   b.add('round',C.hair,side*.085,.126,.214,.070,.022,.022,0,side*.10,side*.18);
  }
  b.add('round',C.peach,0,.021,.221,.099,.090,.071);
  b.add('round',C.peachLit,-.005,.035,.250,.054,.047,.032);
  b.add('round',C.mouth,0,-.057,.199,.074,.018,.010);
 });
 this.smile=bone(this.head,0,0,0,b=>{
  b.add('round',C.mouth,0,-.043,.207,.143,.072,.027);
  b.add('round',C.cream,0,-.031,.226,.094,.025,.011);
  b.add('round',C.blush,0,-.061,.224,.066,.024,.012);
  for(const side of [-1,1]){
   b.add('round',C.blush,side*.126,.016,.214,.060,.027,.014,0,side*.17,side*-.10);
   b.add('round',C.mouth,side*.053,-.044,.217,.047,.024,.015,0,0,side*.42);
  }
 });this.smile.visible=false;
 // Contact envelopes stay consistent with the existing somersault samples.
 this.contact(this.torso,0,-.040,0,.170,.172);
 this.contact(this.torso,0,.307,-.013,.366,.226);
 this.contact(this.torso,0,.288,.279,.264,.141);
 this.contact(this.torso,0,.242,.353,.165,.073);
 this.contact(this.head,0,.131,.015,.290,.245);
 this.contact(this.head,0,.208,-.191,.042,.131);
 this.scarf=bone(this.torso,.137,.56,.145,b=>{
  b.form(C.terracotta,[[-.277,.026,.029,.042,.140],[-.253,.058,.032,.041,.125],
   [-.164,.070,.037,.045,.091],[-.071,.063,.040,.045,.061],[.014,.053,.029,.007,.027]],.65,12);
  b.seam(C.stitch,[.071,-.224,-.067],[.144,-.242,-.075],.024,.019);
  b.form(C.ochre,[[-.301,.021,.016,.049,.157],[-.277,.032,.029,.045,.146],[-.245,.057,.031,.041,.129]],.72,12);
 });
 for(const side of [-1,1]){
  const a=bone(this.body,side*.159,.96,-.005,b=>{
   b.form(C.indigo,[[-.420,.096,.104,.003],[-.364,.116,.123,.008],[-.266,.139,.144,.010],
    [-.137,.151,.160,.004],[-.021,.130,.132,-.001],[.046,.101,.102,.005]],.89);
   b.seam(C.denim,[side*.130,-.312,-.047],[side*.146,-.164,-.049],.032,.044);
   b.add('round',C.ink,0,-.369,-.004,.187,.095,.207);
   b.form(C.seam,[[-.336,.067,.025,-.104],[-.314,.094,.043,-.097],[-.266,.104,.048,-.100],[-.232,.064,.028,-.113]],.82,14);
  });
  const aa=bone(a,0,-.374,.008,b=>{
   b.form(C.denim,[[-.365,.072,.077,.004],[-.318,.096,.102,-.005],[-.207,.103,.115,-.010],
    [-.088,.115,.126,-.006],[.024,.104,.106,.007],[.060,.072,.074,.018]],.90);
   b.form(C.seam,[[-.344,.075,.080,.006],[-.321,.096,.102,.005],[-.273,.095,.095,.006]],.85);
   b.seam(C.seam,[side*.106,-.241,-.027],[side*.115,-.098,-.024],.021,.026);
  });
  const foot=bone(aa,0,-.345,.008,b=>{
   b.form(C.sole,[[-.126,.092,.161,-.050],[-.111,.115,.181,-.057],[-.089,.117,.183,-.060],[-.074,.099,.162,-.056]],.66);
   b.form(C.cream,[[-.095,.111,.177,-.053],[-.072,.119,.186,-.054],[-.052,.111,.176,-.053]],.68);
   b.form(C.terracotta,[[-.059,.107,.166,-.049],[-.012,.111,.175,-.054],[.024,.100,.150,-.054],
    [.068,.088,.095,.002],[.109,.058,.053,.008]],.68);
   b.add('round',C.ochre,0,-.007,.147,.193,.073,.176);
   b.add('round',C.stitch,0,-.033,.176,.176,.049,.110);
   b.add('round',C.lining,0,-.036,-.106,.193,.083,.080);
   b.add('box',C.cream,side*.098,-.029,.060,.020,.040,.121,0,0,-side*.10);
   for(let j=0;j<3;j++){
    b.add('box',C.stitch,0,.038-j*.009,.050+j*.033,.110-j*.010,.015,.019,0,0,.070);
    b.add('box',C.seam,0,-.131,-.037+j*.074,.145,.006,.022);
   }
  });
  this.thigh.push(a);this.shin.push(aa);this.sock.push(foot);
  const arm=bone(this.torso,side*.314,.47,0,b=>{
   b.form(C.amber,[[-.288,.074,.075,.011,side*.031],[-.237,.090,.094,.009,side*.040],
    [-.162,.106,.107,.004,side*.039],[-.080,.125,.124,0,side*.026],
    [.005,.116,.123,-.011,side*.009],[.078,.073,.086,-.008,-side*.006]],.87);
   b.add('round',C.light,side*.108,-.083,.005,.066,.145,.154,0,0,side*.25);
   b.seam(C.cream,[side*.104,-.120,-.051],[side*.106,-.162,-.048],.030,.028);
  });
  const fore=bone(arm,side*.040,-.236,0,b=>{
   b.form(C.amber,[[-.187,.070,.073,.002],[-.154,.085,.088,.002],[-.077,.090,.095,-.007],[.037,.079,.083,.007]],.91);
   b.form(C.lining,[[-.193,.073,.074,.001],[-.161,.083,.090,.002],[-.127,.080,.086,.004]],.88);
   b.add('round',C.peach,0,-.232,.011,.149,.154,.144,0,0,side*.075);
   b.add('round',C.peachLit,-side*.050,-.223,.049,.085,.080,.089,0,0,-side*.17);
   if(side===1)b.add('round',C.gold,side*.018,-.155,-.087,.078,.056,.025);
  });
  this.upper.push(arm);this.fore.push(fore);
  this.contact(a,0,-.183,.004,.236,.166);this.contact(aa,0,-.163,-.010,.214,.119);
  this.contact(foot,0,-.055,-.057,.084,.190);this.contact(fore,0,-.230,-.018,.088,.088);
 }
 this.shadow=new T.Mesh(new T.PlaneGeometry(1.21,1.62),new T.MeshBasicMaterial({map:boxTexture(),transparent:true,opacity:.78,depthWrite:false}));
 this.shadow.rotation.x=-PI/2;this.shadow.renderOrder=1;scene.add(this.shadow);
 }
 reset(){this.lastX=0;this.bank=0;this.airTuck=0;this.stride=0;this.wasTime=-1;this.tumble.rotation.x=0}
 tick(r:Runner,dt:number,surface:number,reduced=false){
 const t=r.elapsed, step=dt>0&&this.wasTime!==t?Math.min(dt,.065):0;
 if(this.wasTime<0)this.lastX=r.x;
 this.wasTime=t;
 const dx=step?(r.x-this.lastX)/step:0, air=Math.max(0,r.y-surface);
 this.bank=T.MathUtils.damp(this.bank,T.MathUtils.clamp(-dx*.035,-.29,.29),13,step);
 this.stride=(this.stride+step*runCadence(r.surf?.route?7.4:r.speed))%(PI*2);
 const phase=this.stride, move=Math.sin(phase),run=r.dead?.35:1;
 const p=r.rollProgress;
 const rolling=typeof p==='number'&&r.grounded;
 const rollP=rolling?T.MathUtils.clamp(p,0,1):0;
 const descending=r.sliding&&!r.grounded;
 this.airTuck=T.MathUtils.damp(this.airTuck,descending?.91:0,descending?42:28,step);
 const rollTuck=rolling?smooth(.00,.135,rollP)*(1-smooth(.735,.995,rollP)):0;
 const q=T.MathUtils.clamp(Math.max(this.airTuck,rollTuck),0,1);
 const sprint=r.grounded&&!r.dead&&!rolling;
 const paces=r.surf?.route?7.4:r.speed;
 const gait=sprint?[runLeg(phase,0,paces,reduced),runLeg(phase,1,paces,reduced)]:null;
 const j=T.MathUtils.clamp(air*2.3,0,1)*(1-q),bounce=(.032+.044*Math.sin(phase*2))*(1-q)*(1-j);

 // Full forward rotation: top of the body goes into screen (negative scene
 // z); tuck, roll onto the shoulder/back, then use the soles to recover.
 // Spin is a function of simulation progress so it does not move while paused.
 const spin=rolling?-2*PI*smooth(.037,.935,rollP):this.airTuck*-.25;
 const motion=reduced?.55:1,shift=Math.cos(phase)*.037*motion;
 this.root.position.set(r.x,r.y+(gait?gait[0].hip-.96:lerp(-.133+bounce,.495,q)),0);
 this.root.rotation.z=this.bank*(1-.77*q)+Math.sin(t*42)*Math.min(1,r.stumble||0)*.029;
 this.tumble.rotation.x=spin;
 this.body.position.set(gait?shift:0,gait?0:lerp(-.012,-.960,q),.335*q);
 this.body.scale.set(1-.024*q,1-.150*q,1-.200*q);
 this.body.rotation.x=gait?0:lerp(-.055-.079*j,-.037,q);
 this.torso.rotation.x=gait?-.16-.054*Math.cos(2*phase)*motion:lerp(-.103+j*.073,-1.118,q);
 this.torso.rotation.y=gait?Math.cos(phase)*.175*motion:move*.089*(1-j)*(1-q);
 this.torso.rotation.z=gait?-shift*1.95:0;
 this.head.rotation.z=-this.bank*.43*(1-q)-this.torso.rotation.z*.55;this.head.rotation.x=gait?-.58*this.torso.rotation.x:lerp(.084,-.618,q);
 this.scarf.rotation.x=lerp(-.69+.20*Math.cos(phase*2)*motion,-.98,q);
 this.scarf.rotation.z=gait?shift*3.5:0;
 for(let k=0;k<2;k++){
  const sg=k?1:-1,sw=move*sg;
  const h=sw*.81*run-.02,knee=.13+1.16*Math.max(0,-Math.cos(phase)*sg);
  this.thigh[k].rotation.x=lerp(lerp(h,k?.58:-.58,j),1.62+sg*.098,q);
  this.shin[k].rotation.x=lerp(lerp(knee,k?.72:1.38,j),-2.07+sg*.105,q);
  this.sock[k].rotation.x=lerp(-.17-knee*.20,-.31,q);
  this.upper[k].rotation.x=lerp(sw*-.64-.21+j*.21,-1.10+sg*.17,q);
  this.upper[k].rotation.z=sg*lerp(.18+j*.42,.105,q);
  this.fore[k].rotation.x=lerp(.91+.16*sw,1.38+sg*.07,q);
  if(gait){
   const leg=gait[k],drive=Math.cos(phase)*sg;
   this.thigh[k].rotation.x=leg.thigh;this.shin[k].rotation.x=leg.shin;this.sock[k].rotation.x=leg.foot;
   this.upper[k].rotation.x=-.17+drive*(reduced?.43:.70);
   this.fore[k].rotation.x=1.02+.27*drive*motion;
  }
 }
 if(rolling&&q>.011)this.root.position.y+=this.settleOnSurface(r.y)*smooth(.018,.58,q);
 this.shadow.position.set(r.x,surface+.052,0);
 this.shadow.scale.set(1+Math.min(.57,air*.2),1+Math.min(.57,air*.2)+q*.13,1);
 (this.shadow.material as T.MeshBasicMaterial).opacity=.76-Math.min(.48,air*.22);
 this.lastX=r.x;
 }
}

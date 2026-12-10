/** Ordinary course spring deck. Distinct from the surfing spur's windstrip. */
export type PadBeam=(c:number,x1:number,y1:number,z1:number,x2:number,y2:number,z2:number,w:number)=>void;
type PadBox=(x:number,y:number,z:number,w:number,h:number,l:number,front:number,top:number,side:number)=>void;
export const PAD_SHELL=0x7a4617,PAD_TOP=0xf3b647,PAD_ARROW=0xfff1aa;

export function paintSpringPad(box:PadBox,beam:PadBeam,x:number,z:number,half:number,halfWidth:number,nominal:number,age:number,reduced:boolean){
 const impact=age>=0&&age<.34;
 const press=!reduced&&impact ? .105*Math.exp(-age*11)*Math.cos(age*19) : 0;
 const h=nominal-press,L=half*2,W=halfWidth*2;
 const deckBottom=h-.075;
 box(x,.012,z,W+.075,.050,L,0x253d43,0x55747a,0x1b2f36);
 for(const side of [-1,1])for(const end of [-1,1]){
  const cx=x+side*halfWidth*.70,cz=z+end*(half-.20);
  box(cx,.062,cz,.49,.023,.41,0x435964,0x93a9ac,0x30444e);
  if(z>=49)continue;
  const radius=.207,steps=14;
  let px=cx+radius,py=.107,pz=cz;
  for(let i=1;i<=steps;i++){
   const angle=i*Math.PI*4/steps;
   const nx=cx+radius*Math.cos(angle),ny=.107+(deckBottom-.126)*i/steps,nz=cz+radius*Math.sin(angle);
   const steel=(pz+nz)*.5<cz?0xdeeff2:0x738e9c;
   beam(steel,px,py,pz,nx,ny,nz,.060);
   px=nx;py=ny;pz=nz;
  }
 }
 box(x,deckBottom,z,W,.075,L,PAD_SHELL,impact?0xffdf83:PAD_TOP,0xa36627);
 box(x,h-.013,z,W*.79,.016,L-.30,0x163839,0x205253,0x193d3f);
 for(const s of [-1,1]){
  box(x+s*halfWidth*.87,h-.009,z,.085,.014,L-.22,0xca8235,0xffd978,0xc37d32);
  const near=z-half+.15;
  box(x+s*halfWidth*.68,h-.009,near,.18,.014,.21,0x8b592c,0xfff4ba,0xc4893b);
 }
 // Low, wide V points back toward the camera (down the screen), showing
 // the landing input without putting another floating arrow in the lane.
 const at=h+.008;
 for(const d of [-.50,0,.50]){
  const center=z+d*half;
  beam(PAD_ARROW,x-.62,at,center+.21,x,at,center-.21,.115);
  beam(PAD_ARROW,x,at,center-.21,x+.62,at,center+.21,.115);
 }
}

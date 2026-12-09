/** Ordinary course spring deck. Distinct from the surfing spur's windstrip. */
export type PadBeam=(c:number,x1:number,y1:number,z1:number,x2:number,y2:number,z2:number,w:number)=>void;
type PadBox=(x:number,y:number,z:number,w:number,h:number,l:number,front:number,top:number,side:number)=>void;
export const PAD_SHELL=0x3769a0,PAD_TOP=0x5295c4,PAD_ARROW=0xffe7a9;

export function paintSpringPad(box:PadBox,beam:PadBeam,x:number,z:number,half:number,halfWidth:number,nominal:number,age:number,reduced:boolean){
 const impact=age>=0&&age<.34;
 const press=!reduced&&impact ? .041*Math.exp(-age*10.4)*Math.cos(age*15) : 0;
 const h=nominal-press,L=half*2,W=halfWidth*2;
 box(x,.006,z,W+.075,.025,L,0x345568,0x426779,0x263e51);
 if(z<49){
  for(const side of [-1,1])for(const end of [-1,1]){
   const cx=x+side*halfWidth*.861,cz=z+end*half*.66;
   box(cx,.029,cz,.315,.013,.31,0x563f36,0xcb9a5e,0x775748);
   let u=cx+.112,v=cz,w=.042;
   for(let i=1;i<=8;i++){
    const a=i*Math.PI*.59,u1=cx+.112*Math.cos(a),v1=cz+.112*Math.sin(a),w1=.042+(h-.074)*i/8;
    beam(i%2?0xf1bb6e:0xbc7955,u,w,v,u1,w1,v1,.043);
    u=u1;v=v1;w=w1;
   }
  }
 }
 box(x,h-.037,z,W,.037,L,PAD_SHELL,impact?0x69abc5:PAD_TOP,0x2e5b83);
 box(x,h-.008,z,W*.827,.009,L-.23,0x264c71,0x315e86,0x2c577b);
 for(const s of [-1,1]){
  box(x+s*halfWidth*.89,h-.004,z,.048,.009,L-.20,0x92cddb,0xbde6e9,0x6fabc8);
  const near=z-half+.12;box(x+s*halfWidth*.71,h-.004,near,.13,.011,.13,0xe2ab64,0xffd296,0xb58050);
 }
 // Low, wide V points back toward the camera (down the screen), showing
 // the landing input without putting another floating arrow in the lane.
 const at=h+.008;
 for(const d of [-.28,.30]){
  const center=z+d*half;
  beam(PAD_ARROW,x-.54,at,center+.21,x,at,center-.21,.088);
  beam(PAD_ARROW,x,at,center-.21,x+.54,at,center+.21,.088);
 }
}

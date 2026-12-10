/** Ordinary course spring deck. Distinct from the surfing spur's windstrip. */
export type PadBeam=(c:number,x1:number,y1:number,z1:number,x2:number,y2:number,z2:number,w:number)=>void;
type PadBox=(x:number,y:number,z:number,w:number,h:number,l:number,front:number,top:number,side:number)=>void;
export const PAD_SHELL=0x7a4617,PAD_TOP=0xf3b647,PAD_ARROW=0xfff1aa;

export function paintSpringPad(box:PadBox,beam:PadBeam,x:number,z:number,half:number,halfWidth:number,nominal:number,age:number,reduced:boolean){
 const impact=age>=0&&age<.34;
 const press=!reduced&&impact ? .041*Math.exp(-age*10.4)*Math.cos(age*15) : 0;
 const h=nominal-press,L=half*2,W=halfWidth*2;
 box(x,.006,z,W+.075,.025,L,0x5a381c,0x785228,0x342e2e);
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
 box(x,h-.037,z,W,.037,L,PAD_SHELL,impact?0xffdf83:PAD_TOP,0xa36627);
 box(x,h-.008,z,W*.79,.009,L-.30,0x163839,0x205253,0x193d3f);
 for(const s of [-1,1]){
  box(x+s*halfWidth*.87,h-.004,z,.075,.009,L-.22,0xca8235,0xffd978,0xc37d32);
  const near=z-half+.14;box(x+s*halfWidth*.68,h+.002,near,.17,.011,.21,0x8b592c,0xfff4ba,0xc4893b);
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

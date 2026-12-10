import type {Runner} from '../runner';
import type {PadBeam} from './spring-pad';

export function paintProtectionBurst(r:Runner,reduced:boolean,beam:PadBeam){
 const fx=r.protectionBurst;
 if(!fx)return;
 const age=r.elapsed-fx.at,t=age/(reduced?.21:.42);
 if(t<0||t>=1)return;
 const ink=fx.kind==='board'?0xffca68:0x82f5d7,light=0xfff4ce,fade=1-t;
 const radius=reduced?2.5:1.15+3.35*t,z=fx.z+1.3+8*t-r.z;
 for(let i=0;i<14;i++){
  const a=i*Math.PI/7,b=(i+1)*Math.PI/7;
  beam(ink,fx.x+radius*Math.cos(a),fx.y,z+.66*radius*Math.sin(a),
   fx.x+radius*Math.cos(b),fx.y,z+.66*radius*Math.sin(b),.09*fade);
 }
 if(reduced)return;
 for(const p of fx.obstacles){
  for(let i=0;i<5;i++){
   const a=i*2.399,push=.55+2.35*t;
   const x=p.x+Math.cos(a)*push,y=p.y+.12+(i%3)*.28+t-.7*t*t,depth=p.z-r.z+Math.sin(a)*push;
   beam(i%2?ink:light,x,y,depth,x+.25*Math.cos(a),y+.24,depth+.25*Math.sin(a),.07*fade);
  }
 }
}

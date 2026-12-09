import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { Matrix4,Euler } from 'three';
const vite=await createServer({server:{middlewareMode:true,ws:false},appType:'custom'});
try {
 const {POWER_LIVERIES,power}=await vite.ssrLoadModule('/src/world-assets/models.ts');
 assert.equal(POWER_LIVERIES.length,6);
 const sample=(kind,time)=>{
  const parts=[];
  power({
   add(tag,ink,x,y,z,w,h,d,...angles){parts.push({tag,ink,x,y,z,w,h,d,angles})},
   beam(ink,x1,y1,z1,x2,y2,z2,w,d){
    parts.push({tag:'beam',ink,x:(x1+x2)/2,y:(y1+y2)/2,z:(z1+z2)/2,w,h:Math.hypot(x1-x2,y1-y2,z1-z2),d,angles:[]})
   }
  },2.6,12,1.2,kind,time);
  return parts;
 };
 for(let kind=0;kind<6;kind++){
  const parts=sample(kind,0.9),inks=new Set(parts.map(p=>p.ink)),paint=POWER_LIVERIES[kind];
  assert(parts.length>=10&&parts.length<=18,'use existing instanced primitives, at most 18 per prop');
  assert(inks.has(paint.body)&&inks.has(paint.light)&&inks.has(paint.shade),'all three enamel value bands must exist');
  for(const {tag,x,y,z,w,h,d,angles} of parts){
   assert([x,y,z,w,h,d,...angles].every(Number.isFinite));
   assert(w>0&&h>0&&d>0);
   if(tag==='beam')continue; // diagonal lines don't share the stamp's local axes
   const m=new Matrix4().makeRotationFromEuler(new Euler(...angles)).elements;
   const ext=i=>(Math.abs(m[i])*w+Math.abs(m[i+4])*h+Math.abs(m[i+8])*d)/2;
   assert(Math.abs(x-2.6)+ext(0)<.80&&Math.abs(y-1.2)+ext(1)<.71&&Math.abs(z-12)+ext(2)<.48,
    `bounded pickup silhouette ${kind}: ${tag} @ ${x},${y},${z}`);
  }
  const later=sample(kind,1.2);
  assert.notEqual(parts[0].y,later[0].y,'existing hover cue remains');
 }
 assert.deepEqual(sample(-1,.8),sample(2,.8),'unsupported variant retains default double coin');
 const signatures=new Set(POWER_LIVERIES.map((_,i)=>sample(i,.5).map(p=>p.tag+':'+Math.round(p.w*100)).join(',')));
 assert.equal(signatures.size,6,'not six paint swaps of the same model');
}finally{await vite.close()}
console.log('PASS: 6 distinct bounded pickup-prop silhouettes, stable hover and shared instance budget.');

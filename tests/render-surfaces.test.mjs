import assert from 'node:assert/strict';
import {createServer} from 'vite';

// Inspect the same geometry the runtime queues, independent of GPU hardware.
const vite=await createServer({server:{middlewareMode:true,ws:false},appType:'custom'});
try{
 const {train,TRAIN_ROOF}=await vite.ssrLoadModule('/src/world-assets/models.ts');
 const {railway}=await vite.ssrLoadModule('/src/world-assets/terrain-objects.ts');
 const {TERRAIN_CELL}=await vite.ssrLoadModule('/src/world-assets/seasons.ts');
 const batch=()=>{const shapes=[];return {shapes,add(k,c,x,y,z,w,h,l){shapes.push({k,c,x,y,z,w,h,l})},beam(){}}};
 const top=s=>s.y+s.h/2;
 const overlap=(a0,a1,b0,b1)=>Math.min(a1,b1)-Math.max(a0,b0)>1e-6;
 for(const incoming of [true,false])for(const lane of [-2.6,0,2.6])for(const length of [15,21]){
  const trainProbe=batch();train(trainProbe,lane,19,0,length,0,incoming);
  const crown=trainProbe.shapes.find(v=>v.k==='coach'&&v.y>2);
  assert(top(crown)<TRAIN_ROOF-.025);
  const deck=trainProbe.shapes.find(v=>v.k==='box'&&v.x===lane&&Math.abs(top(v)-TRAIN_ROOF)<1e-6);
  const edge=trainProbe.shapes.filter(v=>v.k==='box'&&v.x!==lane&&Math.abs(top(v)-TRAIN_ROOF)<1e-6);
  assert(deck&&edge.length===2);
  for(const strip of edge)assert(!overlap(deck.x-deck.w/2,deck.x+deck.w/2,strip.x-strip.w/2,strip.x+strip.w/2),'roof strips must never cover the deck at the same depth');
  const body=trainProbe.shapes.find(v=>v.k==='coach'&&v.y<2);
  for(const cab of trainProbe.shapes.filter(v=>v.k==='cab')){
   assert(!overlap(body.z-body.l/2,body.z+body.l/2,cab.z-cab.l/2,cab.z+cab.l/2),'train panels join rather than overlap');
  }
 }
 const rails=batch();railway(rails);
 assert.equal(rails.shapes.filter(v=>v.l===TERRAIN_CELL).length,19);
 for(const row of rails.shapes)assert(row.z-row.l/2>=-1e-8&&row.z+row.l/2<=TERRAIN_CELL+1e-8,'no rail surface crosses the tile seam');
 console.log('PASS: roof/stripe depth segregation and non-overlapping rails across cell seams');
}finally{await vite.close()}

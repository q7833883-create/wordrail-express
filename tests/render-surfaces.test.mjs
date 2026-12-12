import assert from 'node:assert/strict';
import {createServer} from 'vite';

// Inspect the same geometry the runtime queues, independent of GPU hardware.
const vite=await createServer({server:{middlewareMode:true,ws:false},appType:'custom'});
try{
 const {train,ramp:drawRamp,TRAIN_ROOF,TRAIN_WIDTH}=await vite.ssrLoadModule('/src/world-assets/models.ts');
 const {railway}=await vite.ssrLoadModule('/src/world-assets/terrain-objects.ts');
 const {TERRAIN_CELL}=await vite.ssrLoadModule('/src/world-assets/seasons.ts');
 const batch=()=>{const shapes=[];return {shapes,add(k,c,x,y,z,w,h,l){shapes.push({k,c,x,y,z,w,h,l})},beam(){}}};
 const top=s=>s.y+s.h/2;
 const overlap=(a0,a1,b0,b1)=>Math.min(a1,b1)-Math.max(a0,b0)>1e-6;
 for(const end of [-1,1]){
  const probe=batch();
  train(probe,0,0,0,20,0,false,end);
  drawRamp(probe,0,end*15,0,10,end===1);
  const wedge=probe.shapes.find(s=>s.k==='wedge');
  const deck=probe.shapes.find(s=>s.k==='box'&&s.x===0&&Math.abs(top(s)-TRAIN_ROOF)<1e-6);
  assert.equal(wedge.w,TRAIN_WIDTH);
  assert.equal(wedge.c,deck.c);
  assert.equal(top(wedge),TRAIN_ROOF);
  assert.equal(wedge.z-end*wedge.l/2,deck.z+end*deck.l/2);
  assert.equal(probe.shapes.filter(s=>s.k==='cab').length,1);
 }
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
 const {surfObject}=await vite.ssrLoadModule('/src/world-assets/surf-track.ts');
 const {RAIL}=await vite.ssrLoadModule('/src/runner.ts');
 const {exitCenter,exitHeight}=await vite.ssrLoadModule('/src/surf.ts');
 const ink={blocks:[],faces:[],block(...v){this.blocks.push(v)},face(...v){this.faces.push(v)}};
 const e={kind:'train',id:1,surf:'red-deck',x:5.25,y:-.096,z:34,length:33};
 surfObject(ink,e,20,.09,true,5.25);
 const tolerance=1e-7, roof=e.y+RAIL.roof;
 const spans=ink.faces.flatMap(([,a,b,c,d,,paint])=>{
   const corners=[a,b,c,d];
   if(!d||paint||!corners.every(pt=>Math.abs(pt[1]-roof)<tolerance))return [];
   const xs=corners.map(pt=>pt[0]),zs=corners.map(pt=>pt[2]);
   if(Math.abs(Math.max(...xs)-Math.min(...xs)-RAIL.roofHalfWidth*2)>tolerance)return [];
   return [[Math.min(...zs),Math.max(...zs)]];
 }).sort((a,b)=>a[0]-b[0]);
 assert(spans.length>=7,'three separate wagons and flush gangway plates');
 let reached=20-e.length/2;
 for(const [from,to] of spans){assert(Math.abs(from-reached)<tolerance,'no visible or physical hole at a coupler');reached=to;}
 assert(Math.abs(reached-(20+e.length/2))<tolerance);
 const {SURF_RAIL_TOP,SURF_GAUGE,railPoint}=await vite.ssrLoadModule('/src/world-assets/surf-rolling-stock.ts');
 const {surfRailX}=await vite.ssrLoadModule('/src/surf.ts');
 const tread=ink.faces.flatMap(f=>f.slice(1,4)).filter(pt=>pt&&Math.abs(pt[1]-SURF_RAIL_TOP)<tolerance);
 assert(tread.length>0,'wheel treads physically reach the head of the rails during suspension travel');
 const left=railPoint('red',50,-SURF_GAUGE,SURF_RAIL_TOP,30);
 const right=railPoint('red',50,SURF_GAUGE,SURF_RAIL_TOP,30);
 assert(Math.abs((left[0]+right[0])*.5-surfRailX('red',50))<tolerance);
 assert(Math.abs(Math.hypot(right[0]-left[0],right[2]-left[2])-2*SURF_GAUGE)<tolerance);
 ink.blocks.length=0;ink.faces.length=0;
 const ramp={...e,kind:'ramp',surf:'exit',endX:2.6,z:28,length:16};
 surfObject(ink,ramp,28,.09,true,5.25);
 const deckFaces=ink.faces.filter(([color])=>color===0x496879);
 assert(deckFaces.length>=8);
 for(const [,a,b,c,d] of deckFaces)for(const pair of [[a,b],[d,c]]){
   const [left,right]=pair,t=(left[2]-(28-8))/16;
   const center=exitCenter(ramp.x,ramp.endX,t),y=exitHeight(ramp.y+RAIL.roof,t);
   assert(Math.abs(left[0]-center+RAIL.roofHalfWidth)<1e-8);
   assert(Math.abs(right[0]-center-RAIL.roofHalfWidth)<1e-8);
   assert(Math.abs(left[1]-y)<1e-8&&Math.abs(right[1]-y)<1e-8);
 }
 const rails=batch();railway(rails);
 assert.equal(rails.shapes.filter(v=>v.l===TERRAIN_CELL).length,19);
 for(const row of rails.shapes)assert(row.z-row.l/2>=-1e-8&&row.z+row.l/2<=TERRAIN_CELL+1e-8,'no rail surface crosses the tile seam');
 console.log('PASS: roof/stripe depth segregation, surf support geometry and non-overlapping rails across cell seams');
}finally{await vite.close()}

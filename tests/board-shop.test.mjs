import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {BOARD_PAINTS,boardBalance,equipBoardPaint,ownsBoardPaint,ownedPaints,paintFor,localShop,featherCount,selectedBoardPaint,fusionMaterials,paintRarity} from '../src/board-shop.ts';

const s={bank:700,records:{'ec.entrepreneur':{score:2}}};
assert.equal(selectedBoardPaint(s),'classic');
assert(!equipBoardPaint(s,'ice'));
const drawn=localShop(s,'draw').slice(5);
assert.equal(boardBalance(s),600);assert.equal(selectedBoardPaint(s),'classic');
assert(equipBoardPaint(s,drawn));assert.equal(selectedBoardPaint(s),drawn);
assert.equal(localShop(s,'feather'),'redeemed');
assert.equal(boardBalance(s),200);assert.equal(featherCount(s),1);
assert.equal(localShop(s,'draw').startsWith('draw:'),true);
assert.equal(localShop(s,'draw').startsWith('draw:'),true);
assert.equal(ownedPaints(s).length,4);assert.equal(localShop(s,'draw'),'insufficient');
assert.equal(localShop(s,'use-feather'),'used');
assert.equal(localShop(s,'use-feather'),'no_ticket');assert.equal(boardBalance(s),0);
const copy=JSON.parse(JSON.stringify(s));
assert(ownsBoardPaint(copy,drawn)&&equipBoardPaint(copy,drawn));
assert.equal(selectedBoardPaint(copy),drawn);
assert.deepEqual(copy.records,{'ec.entrepreneur':{score:2}});
assert.equal(localShop({bank:-1},'draw'),'insufficient');assert.equal(selectedBoardPaint({boardPaint:'ice'}),'classic');
const full={bank:1600,boardPaints:['sea','pine','ice']};
const results=Array.from({length:16},()=>localShop(full,'draw'));
assert.equal(new Set(results).size,16);
assert.ok(results.every(result=>/^draw:color-[0-9a-f]{6}(?:-[123])?$/.test(result)));
const generated=paintFor(results[0].slice(5));
assert.equal(generated.deck,Number.parseInt(generated.name.slice(-6),16));
assert.equal(localShop(full,'draw'),'insufficient');assert.equal(full.bank,0);
const draws={bank:4000};
const original=Math.random;
let rng=0;
try{
 Math.random=()=>++rng%2?.9:rng/1000;
 for(let batch=0;batch<4;batch++){
  const rewards=localShop(draws,'draw10').slice(5).split(',');
  assert.equal(rewards.length,10);
  assert.equal(Math.max(...rewards.map(paintRarity)),batch===3?3:2);
 }
}finally{Math.random=original}
const common=fusionMaterials(draws,0).slice(1,11);
assert.equal(common.length,10);
const spared=fusionMaterials(draws,0)[0];
assert.equal(localShop(draws,'fuse-0'),'no_materials');
assert.equal(localShop(draws,'fuse-0',common.slice(0,9)),'no_materials');
assert.match(localShop(draws,'fuse-0',common),/-1$/);
assert.ok(common.every(id=>!ownsBoardPaint(draws,id)));
assert(ownsBoardPaint(draws,spared));
assert.equal(paintRarity('hellfire'),3);
assert(!ownsBoardPaint(draws,'hellfire'));
assert(!fusionMaterials({boardPaints:['hellfire']},0).includes('hellfire'));
const vite=await createServer({server:{middlewareMode:true,ws:false},appType:'custom'});
try {
 const {skateboard}=await vite.ssrLoadModule('/src/world-assets/models.ts');
 const {emberTrail,magmaLines}=await vite.ssrLoadModule('/src/world-assets/hellfire-board.ts');
 const sample=paint=>{const calls=[];skateboard({add(...a){calls.push(a)}},0,0,0,.07,paint);return calls};
 const classic=sample(BOARD_PAINTS.classic);
 for(const paint of Object.values(BOARD_PAINTS)){
  const shapes=sample(paint);
  assert(shapes.some(x=>x[1]===paint.deck));
  assert(shapes.some(x=>x[1]===paint.grip));
  assert.deepEqual(shapes.map(([type,ink,...geo])=>[type,...geo]),classic.map(([type,ink,...geo])=>[type,...geo]));
 }
 const deck={x:0,y:0,z:0,pitch:.22};
 let particles=0,lines=0;
 emberTrail(deck,2,0,()=>lines++,()=>particles++);
 assert.equal(lines+particles,0);
 emberTrail(deck,2,.5,()=>lines++,()=>particles++);
 assert.equal(particles,11);
 emberTrail(deck,2,1,()=>{},()=>particles++);
 assert.equal(particles,33);
 magmaLines(deck,2,true,(...params)=>assert(params.every(Number.isFinite)));
}finally{await vite.close()}
console.log('PASS: earned-coin purchase, funds/duplicate checks, persistence, free re-equip, vocabulary records and all board dimensions unchanged.');

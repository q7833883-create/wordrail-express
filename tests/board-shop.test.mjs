import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {BOARD_PAINTS,boardBalance,equipBoardPaint,ownsBoardPaint,drawPool,localShop,featherCount,selectedBoardPaint} from '../src/board-shop.ts';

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
assert.equal(drawPool(s).length,0);assert.equal(localShop(s,'draw'),'collected');
assert.equal(localShop(s,'use-feather'),'used');
assert.equal(localShop(s,'use-feather'),'no_ticket');assert.equal(boardBalance(s),0);
const copy=JSON.parse(JSON.stringify(s));
assert(ownsBoardPaint(copy,drawn)&&equipBoardPaint(copy,drawn));
assert.equal(selectedBoardPaint(copy),drawn);
assert.deepEqual(copy.records,{'ec.entrepreneur':{score:2}});
assert.equal(localShop({bank:-1},'draw'),'insufficient');assert.equal(selectedBoardPaint({boardPaint:'ice'}),'classic');
const vite=await createServer({server:{middlewareMode:true,ws:false},appType:'custom'});
try {
 const {skateboard}=await vite.ssrLoadModule('/src/world-assets/models.ts');
 const sample=paint=>{const calls=[];skateboard({add(...a){calls.push(a)}},0,0,0,.07,paint);return calls};
 const classic=sample(BOARD_PAINTS.classic);
 for(const paint of Object.values(BOARD_PAINTS)){
  const shapes=sample(paint);
  assert(shapes.some(x=>x[1]===paint.deck));
  assert(shapes.some(x=>x[1]===paint.grip));
  assert.deepEqual(shapes.map(([type,ink,...geo])=>[type,...geo]),classic.map(([type,ink,...geo])=>[type,...geo]));
 }
}finally{await vite.close()}
console.log('PASS: earned-coin purchase, funds/duplicate checks, persistence, free re-equip, vocabulary records and all board dimensions unchanged.');

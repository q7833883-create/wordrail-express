import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {BOARD_PAINTS,boardBalance,equipBoardPaint,ownsBoardPaint,redeemBoardPaint,selectedBoardPaint} from '../src/board-shop.ts';

const s={bank:200,records:{'ec.entrepreneur':{score:2}}};
assert.equal(selectedBoardPaint(s),'classic');
assert(!equipBoardPaint(s,'ice'));
assert(!redeemBoardPaint(s,'toString'));
assert(redeemBoardPaint(s,'sea'));
assert.equal(boardBalance(s),140);assert.equal(selectedBoardPaint(s),'sea');
assert(!redeemBoardPaint(s,'sea'));assert(!redeemBoardPaint(s,'ice'));
assert(equipBoardPaint(s,'classic'));assert.equal(boardBalance(s),140);
const copy=JSON.parse(JSON.stringify(s));
assert(ownsBoardPaint(copy,'sea')&&equipBoardPaint(copy,'sea'));
assert.equal(selectedBoardPaint(copy),'sea');
assert.deepEqual(copy.records,{'ec.entrepreneur':{score:2}});
assert(!redeemBoardPaint({bank:-1},'sea'));assert.equal(selectedBoardPaint({boardPaint:'ice'}),'classic');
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

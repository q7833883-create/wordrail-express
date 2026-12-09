import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const code=ts.transpileModule(readFileSync(new URL('../src/world-assets/seasons.ts',import.meta.url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const {SEASONS,SEASON_METERS,SCENIC_LOOP,seasonFor,seasonBlend,seasonCoordinate,groundAt,terrainColor}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
assert.equal(SEASONS.length,4);
assert.deepEqual(SEASONS.map(x=>x.key),['spring','summer','autumn','winter']);
for(let start=0;start<4;start++){
 assert.equal(seasonFor(0,start),start);
 for(let i=1;i<=16;i++){
  const z=SEASON_METERS*i, axis=seasonCoordinate(z,start), before=seasonCoordinate(z-.001,start);
  assert.equal(seasonFor(z,start),(start+i)%4);
  assert.equal(seasonFor(z-.001,start),(start+i+3)%4);
  assert(seasonBlend(before).t>.99);
  assert.equal(seasonBlend(axis).t,0);
  for(const x of [-3.9,-2.6,0,2.6,3.9])assert(Math.abs(groundAt(x,axis)-groundAt(x,before))<.03);
  for(const x of [-47,18,63])assert(Math.abs(groundAt(x,axis)-groundAt(x,before))<.03);
  assert.equal(terrainColor(0,axis),terrainColor(0,axis+SCENIC_LOOP));
 }
}
console.log('PASS: all four departures, twelve-plus continuous seasonal boundaries, lane surfaces and repeatable terrain');

import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const source=ts.transpileModule(readFileSync(new URL('../src/word-eggs.ts',import.meta.url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const {activateWordEgg,giveWordPower,spellExtra,spellingLineup,SPELL_REST_SECONDS}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const used=new Set();const r={elapsed:42,magnetUntil:0,wordMagnetUntil:0,doubleUntil:0,shield:false};
const w={id:'ec.magnetic'};
assert.equal(activateWordEgg(w,false,used,r),undefined);
assert.deepEqual([r.magnetUntil,r.wordMagnetUntil,used.size],[0,0,0]);
assert.equal(activateWordEgg(w,true,used,r)?.kind,'magnet');
assert.deepEqual([r.magnetUntil,r.wordMagnetUntil,used.size],[48,48,1]);
r.elapsed=49;assert.equal(activateWordEgg(w,true,used,r),undefined);
assert.equal(r.magnetUntil,48);
assert.equal(activateWordEgg({id:'ec.shield'},true,used,r)?.kind,'shield');assert(r.shield);
assert.equal(activateWordEgg({id:'ex.double'},true,used,r)?.kind,'double');assert.equal(r.doubleUntil,56);
assert.equal(activateWordEgg({id:'__proto__'},true,used,r),undefined);
console.log('PASS: word eggs require a correct gate result, grant themed rewards, and are once per word per run');

const vocab=ts.transpileModule(readFileSync(new URL('../src/words.ts',import.meta.url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const {WORDS}=await import('data:text/javascript;base64,'+Buffer.from(vocab).toString('base64'));
const sample=WORDS.filter(w=>!spellExtra(w.id)&&/^[a-z]{6,9}$/i.test(w.word)&&w.rank>3000).slice(0,100);
for(const level of ['4','6']){
 const route=WORDS.filter(w=>w.levels.includes(level)), limited=sample.filter(w=>w.levels.includes(level));
 const first=limited[0];
 const line=spellingLineup(route,limited,()=>.47,[first]);
 assert(line.length>=16);
 for(let i=0;i+4<=line.length;i+=4)assert.equal(line.slice(i,i+4).filter(w=>spellExtra(w.id)).length,1,level);
 assert(line.some(w=>w.id==='ec.magnetic'));
 assert.equal(line[0].id,first.id,'due difficult words arrive before new candidates');
 const plain=line.filter(w=>!spellExtra(w.id));assert.equal(new Set(plain.map(w=>w.word.toLowerCase())).size,plain.length);
}
assert.equal(SPELL_REST_SECONDS,30);
const spellingRunner={elapsed:18,magnetUntil:0,wordMagnetUntil:0,doubleUntil:0,shield:false};
giveWordPower(spellExtra('ec.magnetic'),spellingRunner);
assert.equal(spellingRunner.wordMagnetUntil,24);
assert.equal(spellExtra('route.path'),undefined);
console.log('PASS: both levels mix 3 varied study words with 1 themed reward, prioritize review, and preserve the 30-second cooldown');

import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
const compile=(f)=>ts.transpileModule(readFileSync(new URL('../src/'+f+'.ts',import.meta.url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const url=(s)=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const wordsUrl=url(compile('words'));
const {pickDistractors,bank,random,clash,tally,today,streakOf,load,dayKey}=await import(url(compile('study').replace("'./cet-selection.ts'",JSON.stringify(new URL('../src/cet-selection.ts',import.meta.url).href)).replace(/'\.\/words(?:\.ts)?'/,JSON.stringify(wordsUrl))));
let mem={};globalThis.localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=v}};
const verbose=process.argv.includes('-v');
for(const level of ['4','6']){
 const list=bank(level), rnd=random(level==='4'?11:12);
 let dynamic=0, total=0;const foilUse=new Map();
 for(let i=0;i<list.length;i+=7){
  const w=list[i], d=pickDistractors(w,level,rnd);total++;
  assert.equal(d.length,2);assert(d[0]&&d[1],'two distractors for '+w.word);
  assert.equal(new Set([w.meaning,...d]).size,3,'distinct options for '+w.word);
  // Never offer a foil that shares wording with the right answer.
  if(d.some(x=>!w.options.includes(x))){dynamic++;for(const x of d)if(!w.options.includes(x))assert(!clash(x,w.meaning),w.word+': '+x+' vs '+w.meaning)}
  for(const x of d)foilUse.set(x,(foilUse.get(x)??0)+1);
  if(verbose&&i<400)console.log(w.word.padEnd(14),w.pos.padEnd(6),w.meaning.padEnd(8),'|',d.join(' / '));
 }
 assert(dynamic/total>.85,'most quizzes use fresh, same-POS distractors');
 const top=Math.max(...foilUse.values());
 assert(top/total<.03,'no single foil dominates, so it cannot be rejected by habit');
}
console.log('PASS: same-POS dynamic distractors, no overlap with the answer, no dominant foil');
{
 const s=load(), t=new Date(2026,0,10,12).getTime(), d=86400000;s.goal=5;
 for(let i=0;i<4;i++)assert.equal(tally(s,true,false,t),false);
 assert.equal(tally(s,true,false,t),true);assert.equal(s.streakDays,1);assert.equal(today(s,t).answered,5);
 assert.equal(tally(s,false,false,t),false);
 for(let i=0;i<5;i++)tally(s,true,false,t+d);assert.equal(s.streakDays,2);assert.equal(streakOf(s,t+d*2),2);
 assert.equal(streakOf(s,t+d*3),0,'a skipped day breaks the streak');
 for(let i=0;i<5;i++)tally(s,true,false,t+d*4);assert.equal(s.streakDays,1);assert.equal(s.lastGoalDay,dayKey(t+d*4));
}
console.log('PASS: daily goal and day streak');

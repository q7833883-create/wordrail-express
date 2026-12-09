import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import ts from 'typescript';
const js=(f)=>ts.transpileModule(readFileSync(new URL('../src/'+f+'.ts',import.meta.url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const inline=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const source=inline(js('words')), {WORDS}=await import(source);
const {chooseQuizMode,confusables,bank,Lesson,random,logAnswer,load,due,semanticClash,pickDistractors,LEARNING_DELAY}=await import(inline(js('study').replace("'./cet-selection.ts'",JSON.stringify(new URL('../src/cet-selection.ts',import.meta.url).href)).replace(/'\.\/words(?:\.ts)?'/,JSON.stringify(source))));
const {recordings}=await import(inline(js('recordings')));
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
const day=86400000, time=1700000000000;
const get=id=>WORDS.find(w=>w.id===id);
const maintain=get('maintain.upkeep'), evidence=get('evidence.support'), adapt=get('adapt.adjust');
const make=(w,stage=0)=>{const s=load();s.records[w.id]={seen:time,attempts:4,correct:4,stage,due:time,missed:false};return s};
assert.equal(chooseQuizMode(maintain,make(maintain,0),'4',()=>.10,true),undefined);
assert.equal(chooseQuizMode(maintain,make(maintain,0),'4',()=>.10,true,false,true).mode,'zh2en');
assert.equal(chooseQuizMode(maintain,make(maintain,0),'4',()=>.10,true,true,true),undefined);
assert.equal(chooseQuizMode(maintain,make(maintain,2),'4',()=>.10,true,true),undefined);
const cloze=chooseQuizMode(maintain,make(maintain,2),'4',()=>.35,true);
assert.equal(cloze.mode,'cloze');assert.equal(cloze.prompt,'____ the equipment');assert.deepEqual(cloze.foils,['ship','remove']);
assert.equal(chooseQuizMode(evidence,make(evidence,2),'4',()=>.10,true).mode,'audio2zh');
assert.notEqual(chooseQuizMode(evidence,make(evidence,2),'4',()=>.10,false)?.mode,'audio2zh');
const reverse=chooseQuizMode(adapt,make(adapt,1),'4',()=>.10,false);
assert.equal(reverse.mode,'zh2en');assert.equal(reverse.foils.length,2);assert(!reverse.foils.includes(adapt.word));
assert(confusables(get('ec.conscious'),'4').some(w=>w.word==='conscience'));
assert(!confusables(adapt,'4').some(w=>w.word==='adopt'));
const audioFiles=readdirSync(new URL('../public/audio/words/',import.meta.url)).filter(f=>f.endsWith('.mp3')).map(f=>f.slice(0,-4)).sort();
assert.deepEqual([...recordings].sort(),audioFiles);
const ipa=WORDS.filter(w=>w.phonetic).length;assert(ipa>6500);assert(maintain.phonetic);assert.equal(WORDS.length,7324);
for(const level of ['4','6']){
 const list=bank(level), rnd=random(83);
 for(let i=0;i<list.length;i+=3){
  const w=list[i];
  const pairs=pickDistractors(w,level,rnd);
  assert.equal(new Set([w.meaning,...pairs]).size,3,w.id);
  if(pairs.some(x=>!w.options.includes(x)))for(const x of pairs){
   assert(![w.meaning,...w.otherGlosses??[]].some(m=>semanticClash(x,m)),w.id+' '+x);
  }
 }
}
for(const [remaining,want] of [[.1,2],[.4,3],[.8,3]]){
 const s=make(maintain,2);
 logAnswer(maintain,s,true,time,false,{remaining,seconds:.44});
 assert.equal(s.records[maintain.id].stage,want);assert.equal(s.records[maintain.id].rt,440);
 assert(!due(maintain,s,time),'slow correct choices respect their next date instead of forcing an immediate repeat');
 assert.equal(s.records[maintain.id].due,time+day*(remaining<.2?1:remaining>.55?18.9:14));
}
const active=bank('4').find(w=>w.word==='federal');
const qsave=make(active,2), l=new Lesson(qsave,'4',0,[active]);
assert.equal(l.quiz(2).w.id,active.id);l.finish(active,true,2,false,{remaining:.12,seconds:2.5});
assert.equal(qsave.records[active.id].stage,2);
assert.equal(l.quiz(4),undefined);assert.equal(l.quiz(120),undefined);
for(let i=0;i<3;i++)logAnswer(maintain,qsave,false,time);
assert.equal(qsave.records[maintain.id].lapse,3);assert(qsave.records[maintain.id].missed);
assert(!due(maintain,qsave,time+LEARNING_DELAY-1));assert(due(maintain,qsave,time+LEARNING_DELAY));
const guided=make(maintain,2);logAnswer(maintain,guided,true,time,true);assert.equal(guided.records[maintain.id].stage,2);assert.equal(guided.records[maintain.id].rt,undefined);
console.log(`PASS: staged review modes, reviewed cloze, confusable foils, safe alternate gloss checks, audio manifest (${recordings.size}), IPA (${ipa}), latency and delayed retries, legacy mastery stages`);

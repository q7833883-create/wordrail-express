import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import ts from 'typescript';
const compile=(f)=>ts.transpileModule(readFileSync(new URL('../src/'+f+'.ts',import.meta.url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const url=(s)=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const wordsUrl=url(compile('words'));
const {WORDS}=await import(wordsUrl);
import {Runner,RAIL} from '../src/runner.ts';
const {Lesson,LEARNING_DELAY,bank,currentCardPack,newCardPack,seekCard,markCard,pendingCards,removePendingCard,restorePendingCard,finishCardRunWord,cardRunWords,CARD_GROUP,vocabularyEligible,highFrequency,wordDifficulty,logAnswer,see,due,load,persist}=await import(url(compile('study').replace("'./cet-selection.ts'",JSON.stringify(new URL('../src/cet-selection.ts',import.meta.url).href)).replace(/'\.\/words(?:\.ts)?'/,JSON.stringify(wordsUrl))));
let mem={};globalThis.localStorage={getItem:k=>mem[k]??null,setItem:(k,v)=>{mem[k]=v}};
const oneDay=86400000, base=1700000000000, blank=()=>({...load(),records:{},quizRecent:undefined});
for(const tier of ['4','6'])assert.ok(bank(tier).length>=30);
assert.equal(WORDS.length,new Set(WORDS.map(w=>w.id)).size);
for(const w of WORDS){assert.equal(new Set([w.meaning,...w.options]).size,3);assert.ok(w.levels.length&&w.cue);if(w.question)assert.ok(w.question.toLowerCase().includes(w.word.toLowerCase()));}
const save=blank(), lesson=new Lesson(save,'4',15,[]);
const a=lesson.teach(10,2);assert(a);
assert.equal(lesson.quiz(13),undefined);
const quiz=lesson.quiz(14);assert.equal(quiz.w.id,a.id);assert.equal(quiz.mode,'zh2en');assert.equal(quiz.options[quiz.correct],a.word);
assert.equal(load().records[a.id].attempts,0);
const wrongAt=Date.now();lesson.finish(a,false,14);
const wrong=load().records[a.id];
assert.equal(wrong.attempts,1);assert(wrong.missed);assert(wrong.due>=wrongAt+LEARNING_DELAY);
assert.equal(lesson.quiz(120),undefined,'an independent miss is not requeued inside the same run');
assert(!due(a,load(),wrong.due-1));assert(due(a,load(),wrong.due));

const s2=blank(), w=bank('6').find(w=>w.id!==a.id);
see(w,s2,base);assert(!due(w,s2,base));assert(due(w,s2,base+LEARNING_DELAY));
logAnswer(w,s2,true,base);assert(!due(w,s2,base));assert.equal(s2.records[w.id].due,base+oneDay);
logAnswer(w,s2,true,base+500);assert.equal(s2.records[w.id].stage,0);
let t=base;
for (const days of [1,3,7,14]){t+=oneDay*days;assert(due(w,s2,t));logAnswer(w,s2,true,t)}
assert.equal(s2.records[w.id].stage,4);assert(!due(w,s2,t));
persist(s2);assert.equal(load().records[w.id].stage,4);
console.log('PASS: word inventory, level scopes, independent retry is clock-based, 1/3/7/14-day mastery');

{
 const previous={...mem}, now=Date.now(), cohort=bank('4');
 const past={seen:now-oneDay,attempts:2,correct:2,stage:1,due:now-1,missed:false};
 const profile={...blank(),prodigy:true,records:Object.fromEntries(cohort.slice(0,36).map(w=>[w.id,{...past}]))};
 const prodigy=new Lesson(profile,'4',550,[]);
 assert.equal(prodigy.teach(5,1),undefined);
 const reviewGates=[], words=new Set();
 for(let n=1;n<=25;n++){
  const question=prodigy.quiz(n*3,n*6);
  assert.ok(question&&question.options.length===3&&!question.guided);
  assert.ok(!words.has(question.w.id),'questions stay distinct within the run');
  words.add(question.w.id);
  if(question.review)reviewGates.push(n);
  else {
   assert.equal(question.fresh,true);
   assert.ok(!profile.records[question.w.id],'showing a question does not create a learning record');
  }
  prodigy.finish(question.w,true,n*3);
  assert.ok(profile.records[question.w.id].correct);
 }
 assert.deepEqual(reviewGates,[12,24]);
 const selected=cohort[20], practice=new Lesson(profile,'4',107,[selected]);
 assert.equal(practice.quiz(1,4).w.id,selected.id);
 const complete={...profile,records:Object.fromEntries(cohort.map(w=>[w.id,{...past,due:now+oneDay}]))};
 const replay=new Lesson(complete,'4',107,[]);
 assert.ok(replay.quiz(1,4)?.review,'a fully seen deck still provides questions in prodigy mode');
 const trial=new Lesson(profile,'4',721041,[],true);
 assert.equal(trial.prodigy,false);
 mem=previous;
 console.log('PASS: prodigy skips teaching, records only completed answers, and allows one auto review every 12 gates while unseen words remain.');
}

for(const tier of ['4','6']){
 const list=bank(tier);
 const attempts=Array.from({length:100},(_,seed)=>new Lesson(blank(),tier,seed,[]).teach(6,1));
 if(list.length>=1000){
  assert(attempts.filter(w=>highFrequency(w,tier)).length>=78,'frequent forms should dominate new reveals');
  assert(list.some(w=>w.generated),'the dictionary tail must stay eligible');
 }
 const frequent=list.find(w=>highFrequency(w,tier)), isolated=blank();
 const l=new Lesson(isolated,tier,41,[frequent]);
 const q=l.quiz(1);l.finish(q.w,true,1);
 assert.equal(l.quiz(100),undefined,'there is no automatic success echo');
 assert.equal(new Lesson(isolated,tier,42,[]).quiz(1),undefined,'restarting cannot pull a one-day review forward');
 assert.equal(isolated.records[q.w.id].stage,0);
}
{
 const isolated=blank(), l=new Lesson(isolated,'4',721041,[],true);
 assert.equal(l.quiz(1),undefined,'strict callers never get a preview automatically');
 const first=l.quiz(1,7.4);
 assert(first.guided);assert.equal(first.w.word,'federal');assert.equal(first.mode,'en2zh');
 assert.equal(isolated.records[first.w.id].attempts,0,'opening a lane never counts as an answer');
 l.finish(first.w,true,1,first.guided);
 assert.equal(l.answered,1);assert.equal(l.correct,1);assert.equal(l.streak,1);
 const guidedRecord=load().records[first.w.id];
 assert.equal(guidedRecord.attempts,1);assert.equal(guidedRecord.correct,0);
 assert.equal(guidedRecord.stage,0);assert.equal(guidedRecord.due,guidedRecord.seen+LEARNING_DELAY);
 assert(!due(first.w,load(),guidedRecord.due-1));
 assert(due(first.w,load(),guidedRecord.due),'a player who exits after the guide can find the word when due');
 assert.equal(l.quiz(6),undefined,'the tutorial waits for a separate question before one unaided check');
 const second=l.quiz(4,13.8);assert(second.guided&&second.w.id!==first.w.id);
 l.finish(second.w,false,4,second.guided);
 const recall=l.quiz(7,21.5);
 assert.equal(recall.w.id,first.w.id);assert.equal(recall.guided,undefined);
 assert.equal(recall.mode,'zh2en');assert.equal(recall.prompt,first.w.meaning);
 assert.equal(recall.options[recall.correct],first.w.word);assert.notEqual(recall.correct,first.correct);
 l.finish(recall.w,true,7,recall.guided);
 assert.equal(isolated.records[recall.w.id].correct,1);
 assert(isolated.records[recall.w.id].due>Date.now()+oneDay-1000);
 assert.equal(l.quiz(15),undefined,'no automatic hard replay after the demonstration check');
}
{
 const recordedAt=Date.now(), cohort=bank('4');
 const table=Object.fromEntries(cohort.map(w=>[w.id,{seen:recordedAt-1000,attempts:4,correct:4,stage:2,due:recordedAt+oneDay,missed:false}]));
 const isolated={...blank(),records:table};
 const l=new Lesson(isolated,'4',509,[]);
 for(let i=0;i<12;i++)assert.equal(l.quiz(10+i,70+i*3),undefined,'a finished deck with no due words must not pull reviews forward');
 const focus=cohort[0];const user=new Lesson(isolated,'4',300,[focus]);
 assert.equal(user.quiz(1,7.4).w.id,focus.id,'explicit wordbook practice can opt into an early check');
 assert.equal(isolated.records[focus.id].stage,2);
}
{
 const isolated=blank(), w=bank('6')[0], t=Date.now();
 isolated.records[w.id]={seen:t-10,attempts:7,correct:4,stage:2,due:t-1,missed:true};
 const l=new Lesson(isolated,'6',3,[]);
 l.finish(w,true,2,true);
 assert.deepEqual(isolated.records[w.id],{seen:t-10,attempts:8,correct:4,stage:2,due:t-1,missed:true},
   'a preview can never erase a real miss or advance cross-day mastery even if asked to practice a familiar card');
 const [old,newer]=bank('6').slice(1,3);
 isolated.records[old.id]={seen:t-200,attempts:2,correct:2,stage:1,due:t-100,missed:false};
 isolated.records[newer.id]={seen:t-150,attempts:2,correct:2,stage:1,due:t-40,missed:false};
 delete isolated.records[w.id];
 const queued=new Lesson(isolated,'6',9,[]);
 assert.equal(queued.quiz(1).w.id,old.id);
 assert.equal(queued.quiz(2).w.id,newer.id);
}
for(const level of ['4','6']){
 const isolated=blank(), l=new Lesson(isolated,level,72,[]);let last,guides=0,reverse=0;
 const independent=new Set(), first=new Map(), pace=[];
 for(let i=0;i<36;i++){
  const segment=1+3*i, z=l.quiz(segment,7.4+i*6.4);
  assert(z,'ordinary play fills every safe quiz zone');
  assert.notEqual(z.w.word.toLowerCase(),last,'avoid the preceding spelling');
  assert(z.w.levels.includes(level));last=z.w.word.toLowerCase();
  if(z.guided){guides++;assert(!first.has(z.w.id));first.set(z.w.id,i)}
  else{
   assert(!independent.has(z.w.id),'no card gets a second unaided test in a short run');independent.add(z.w.id);
   assert(i-first.get(z.w.id)>=4,'the same term is separated by at least three other gates');
   if(z.mode==='zh2en'){reverse++;assert.equal(z.prompt,z.w.meaning);assert.equal(z.options[z.correct],z.w.word)}
  }
  pace.push(z.difficulty);l.finish(z.w,i%7!==0,segment,z.guided);
 }
 assert.equal(guides,29);assert.equal(independent.size,7);assert(reverse>=3);
 assert.deepEqual(pace.slice(0,8),['easy','hard','easy','hard','easy','hard','easy','hard']);
}
console.log('PASS: 58 of 72 standard gates introduce distinct words; 14 spaced unaided checks and no quick repeated misses');

// Follow real seeded runner boundaries using only physical public controls.
// Drive the first five gates to ensure the normal, non-fixture flow really
// alternates difficulty and shows a non-guided Chinese prompt for English.
function routeStudy(level,seed){
 const r=new Runner(seed,false),l=new Lesson(blank(),level,seed,[]),onRoad=[];
 const actions=new Set();let section=-1, next=undefined, active, moved=false;
 const go=(lane)=>{while(r.targetLane!==lane)r.action(r.targetLane<lane?'right':'left')};
 for(let step=0;step<8400&&!r.dead&&onRoad.length<6;step++){
  const s=r.sections.find(p=>r.z>=p.start&&r.z<p.end);assert(s);
  if(s.id!==section){
   section=s.id;actions.clear();next=undefined;moved=false;
   if(s.name==='词义道岔'){
    const zone=r.zones.find(z=>z.start===s.start);
    assert(zone);
    const q=l.quiz(s.id,r.elapsed);
    assert(q);active={q,zone,section:s.id};onRoad.push({q,section:s.id,at:r.elapsed});
   }else{
    const group=r.entities.filter(e=>['bar','hurdle','ramp','train'].includes(e.kind)&&e.z>s.start&&e.z<s.end);
    const belongs=(e,n)=>Math.abs(e.x-(n-1)*RAIL.lane)<.1;
    const cost=[0,1,2].map(n=>group.reduce((num,e)=>num+(belongs(e,n)?e.kind==='train'||e.kind==='ramp'?200:1:0),Math.abs(n-r.lane)*.005));
    if(Math.min(...cost)<100)go(cost.indexOf(Math.min(...cost)));
    else {
     const early=group.filter(e=>e.kind==='train'&&e.z<s.start+40);
     const late=group.filter(e=>e.kind==='train'&&e.z>=s.start+55);
     const a=[0,1,2].find(n=>early.every(e=>!belongs(e,n)));
     const b=[0,1,2].find(n=>late.every(e=>!belongs(e,n)));
     assert(a!==undefined&&b!==undefined);go(a);next={at:s.start+36,lane:b};
    }
   }
  }
  if(next&&r.z>next.at){go(next.lane);next=undefined}
  if(active?.section===s.id){
   if(!moved&&r.z>=active.zone.reveal){
    go(onRoad.length===1&&seed%2?(active.q.correct+1)%3:active.q.correct);
    moved=true;
   }
   if(r.z>=active.zone.line){
    l.finish(active.q.w,r.lane===active.q.correct,s.id,active.q.guided);active=undefined;
   }
  }else for(const e of r.entities){
   if(actions.has(e.id)||Math.abs(e.x-(r.targetLane-1)*RAIL.lane)>.1||e.z<s.start||e.z>s.end)continue;
   const gap=e.z-(e.length??0)*.5-r.z;
   if(gap>0&&gap/r.speed<=(e.kind==='hurdle'?.28:e.kind==='bar'?.18:-1)){r.action(e.kind==='bar'?'slide':'jump');actions.add(e.id)}
  }
  r.step(RAIL.tick);
 }
 assert.equal(r.dead,false,JSON.stringify({seed,section,z:r.z,hit:r.lastHit}));
 assert.equal(onRoad.length,6);
 const first=onRoad.slice(0,4);
 assert.deepEqual(first.map(a=>a.q.difficulty),['easy','hard','easy','hard']);
 assert(first.every(a=>a.q.guided&&a.q.mode==='en2zh'));
 assert.equal(new Set(first.map(a=>a.q.w.id)).size,4);
 const at=onRoad.findIndex(a=>a.q.mode==='zh2en');
 assert(at>=4&&at<6,'Chinese to English appears after exposure but by gate six: '+JSON.stringify({level,seed,road:onRoad.map(x=>[x.section,x.q.w.word,x.q.w.meaning,x.q.mode,x.q.guided])}));
 const reverse=onRoad[at];
 assert(!reverse.q.guided&&reverse.q.w.id===first[seed%2].q.w.id);
 assert.equal(reverse.q.prompt,reverse.q.w.meaning);
 assert(!reverse.q.prompt.includes(reverse.q.w.word));
 assert.equal(reverse.q.options[reverse.q.correct],reverse.q.w.word);
 assert(reverse.section-first[seed%2].section>=12);
 return {level,seed,sections:onRoad.map(x=>x.section),seconds:+reverse.at.toFixed(2),reverseGate:at+1,first:first.map(x=>x.q.w.word)};
}
const traces=[];
for(const tier of ['4','6'])for(const seed of [1,44,97,44219,99817,0xfedb34aa])traces.push(routeStudy(tier,seed));
console.log('PASS: Chinese → English without an answer preview on actual normal Runner routes:',JSON.stringify(traces));

{
 const routes=(level,seed,past=false)=>{
  const saved=blank(), real=bank(level).find(w=>w.id==='ec.magnetic');assert(real);
  if(past)see(real,saved);
  const lesson=new Lesson(saved,level,seed,[]), out=[];
  for(let i=0;i<16;i++){
   const segment=1+i*3,q=lesson.quiz(segment,7.4+6.5*i);assert(q);
   if(q.w.id===real.id)out.push([i+1,q.mode,q.guided,q.difficulty]);
   lesson.finish(q.w,true,segment,q.guided);
  }
  return out;
 };
 for(const level of ['4','6']){
  const draws=Array.from({length:40},(_,seed)=>[seed,routes(level,seed)]);
  const fresh=draws.filter(([,q])=>q.some(([,_,guided])=>guided));
  assert(fresh.length>=8&&fresh.length<=26,'seeded, deliberately uncommon encounter');
  for(const [,q] of fresh){
   const guides=q.filter(([,_,guided])=>guided);
   assert.equal(guides.length,1);assert(guides[0][0]>=8&&guides[0][0]<=14);
   assert.equal(guides[0][3],'hard');
  }
  const seed=fresh[0][0];assert.deepEqual(routes(level,seed),fresh[0][1]);
  assert.deepEqual(routes(level,seed,true),[],'no bias toward an already-seen word');
 }
}
console.log('PASS: the real tagged magnetic item has a deterministic, optional late introduction in both decks');
// Sample independent ordinary runs from fresh profiles, not one save whose
// seen-word filter would hide a narrow choice window. This guards the actual
// first gates that players reach, rather than only an isolated teach() call.
function opening(level,seed,{profile=blank(),training=false,count=7}={}){
 const lesson=new Lesson(profile,level,seed,[],training), gates=[];
 for(let i=0;i<count;i++){
  const segment=1+3*i, q=lesson.quiz(segment,7.4+i*6.5);assert(q);
  gates.push(q);lesson.finish(q.w,!training||i!==0,segment,q.guided);
 }
 return gates;
}
const trace=q=>[q.w.id,q.correct,q.mode,q.options];
for(const level of ['4','6']){
 const starters=new Set(), four=new Map();let frequent=0;
 for(let i=0;i<72;i++){
  const seed=Math.imul(i+1,2654435761)>>>0;
  const routes=opening(level,seed), head=routes.slice(0,4);
  assert.deepEqual(head.map(q=>q.difficulty),['easy','hard','easy','hard']);
  assert(head.every(q=>q.guided&&q.w.levels.includes(level)));
  assert(routes.slice(4,6).some(q=>q.mode==='zh2en'&&!q.guided));
  starters.add(head[0].w.word.toLowerCase());
  for(const q of head){
   const k=q.w.word.toLowerCase();four.set(k,(four.get(k)??0)+1);
   if(highFrequency(q.w,level))frequent++;
  }
 }
 assert(starters.size>=60,'previous fixed opening slice yielded only 40/72 first words');
 assert(four.size>=210,'previous four gates yielded 81 distinct words across the same independent seeds');
 assert(Math.max(...four.values())<=7,'no small set of repeated early words can dominate replays');
 assert(frequent>=228,'a clear majority of diversified choices must still be high-frequency');
 assert.deepEqual(opening(level,0x23901fff).map(trace),opening(level,0x23901fff).map(trace),
  'the same seed with the same starting profile is fully reproducible');
 console.log('PASS: varied ordinary CET-'+level+' openers',JSON.stringify({runs:72,uniqueFirst:starters.size,uniqueFirstFour:four.size,
  mostReplayed:Math.max(...four.values()),highFrequency:frequent,total:288}));
}
const fixed4=['ec.federal','vulnerable.atrisk','ec.federal','discourage.dissuade','ec.gene','vulnerable.atrisk'];
const fixed6=['alleviate.relieve','ec.sector','alleviate.relieve','advocate.support','trace.track','ec.sector'];
for(const [level,expected] of [['4',fixed4],['6',fixed6]]){
 const save=blank(), fixed=opening(level,721041,{profile:save,training:true,count:6});
 assert.deepEqual(fixed.map(q=>q.w.id),expected,'the demo retains its new six-word sequence reproducibly');
 assert.equal(save.quizRecent,undefined,'practice does not modify ordinary run novelty history');
}
{
 // Start a new Lesson from the saved profile, with the same RNG seed, to
 // model replaying soon after exiting or refreshing the page.
 const save=blank(), now=Date.now();
 const list=bank('4'), cool=list.find(w=>w.id==='ex.march'), other=list.find(w=>w.word==='magnetic');
 assert(cool&&other);
 for(const w of list)if(w!==cool&&w!==other)
  save.records[w.id]={seen:now-10,attempts:4,correct:4,stage:4,due:Number.MAX_SAFE_INTEGER,missed:false};
 save.quizRecent=['MaRcH'];
 persist(save);
 const sameProfile=load(), l=new Lesson(sameProfile,'4',44181,[]);
 assert.equal(l.quiz(1,7.4).w.id,other.id,'a related recently-seen spelling yields to an unseen spelling after a reload');
 assert.deepEqual(load().quizRecent,['magnetic','march']);
 assert.equal(l.quiz(4,13.9).w.id,cool.id,'cooldown does not permanently hide an eligible word');
 const forced=cool;
 const replay=new Lesson(load(),'4',44181,[forced]);
 assert.equal(replay.quiz(1,7.4).w.id,forced.id,'explicit practice bypasses the novelty filter');
 assert(!due(forced,load()),'novelty cannot mutate learned mastery/deadlines');
}
{
 // Bounded, de-duplicated persisted history across actual ordinary runs.
 const save=blank(), emitted=new Set();
 for(let run=0;run<24;run++){
  const l=new Lesson(save,'4',131711+run,[]);
  for(let gate=0;gate<4;gate++){
   const q=l.quiz(1+3*gate,7.4+6.5*gate), k=q.w.word.toLowerCase();
   assert(q.guided&&!emitted.has(k),'independent restarts continue the learner’s recent-word rotation');
   emitted.add(k);
  }
 }
 assert.equal(load().quizRecent.length,72);assert.equal(new Set(load().quizRecent).size,72);
}
console.log('PASS: bounded recent-spelling persistence, fresh replay variety, intentional review, and the exact fixed practice sequence');

// Hashes were independently calculated from the two supplied headword columns.
const expectedDecks={'4':[3442,'7a9c70200932323ea45e726e53055cc2eb479bd77a19b0efb25213bc4d55a43f'],
 '6':[5117,'7bfa1aad0c60f2d39dc71df70c8341f86e176482209a1fe3aee5ed4cb46d6f1d']};
for(const level of ['4','6']){
 const standard=bank(level),hard=bank(level,'hard'), words=[...new Set(standard.map(w=>w.word.toLowerCase()))].sort();
 assert.deepEqual([words.length,createHash('sha256').update(words.join('\n')).digest('hex')],expectedDecks[level]);
 assert.strictEqual(standard,bank(level,'normal'));
 assert.ok(hard.length>standard.length*.85&&hard.length<standard.length);
 assert.ok(standard.some(w=>w.id==='cet.democrat'));
 assert.ok(standard.some(w=>w.id==='ec.federal'));
 assert.ok(standard.some(w=>w.id==='cet.pole'&&w.meaning==='杆子'));
 assert.ok(!standard.some(w=>w.id==='ex.march.month'));
 for(const word of ['apple','banana','cat','yellow','maintain']){
  assert.ok(!standard.some(w=>w.word===word),word);
  assert.ok(!hard.some(w=>w.word===word),word);
 }
 const apple=WORDS.find(w=>w.word==='apple');
 const dueSave=blank();delete dueSave.vocabularyMode;persist(dueSave);
 assert.equal(load().vocabularyMode,'normal');
 logAnswer(apple,dueSave,false,Date.now()-2*LEARNING_DELAY);
 const data=structuredClone(dueSave.records);
 for(const mode of ['normal','hard']){
  dueSave.vocabularyMode=mode;persist(dueSave);
  assert.equal(new Lesson(load(),level,41,[apple]).quiz(1),undefined,'excluded words cannot return as due or forced review');
  assert.deepEqual(load().records,data,'removed words are not erased from the save');
  const fresh=new Lesson(load(),level,71,[]);
  for(let i=1;i<=28;i++){
   const q=fresh.quiz(i*3,i*26);
   if(!q)continue;
   assert.ok(bank(level,mode).includes(q.w));
   if(q.mode==='zh2en'||q.mode==='cloze')assert.ok(q.options.every(o=>!['apple','banana','cat','teacher','yellow'].includes(o)));
   fresh.finish(q.w,true,i*3,q.guided);
  }
 }
}
assert(!bank('4').some(w=>w.word==='alleviate'));
assert.ok(bank('6').some(w=>w.word==='alleviate'));
console.log('PASS: exact supplied CET word sets, starters excluded from both modes, removed saves retained, new and existing cards');

for(const level of ['4','6']){
 const profile={...blank(),level,vocabularyMode:'hard',cardPacks:undefined,cardUnknown:undefined,cardRecent:undefined,daily:undefined};
 const source=bank(level), apple=WORDS.find(w=>w.word==='apple'),
   maintain=source.find(w=>w.word==='federal'), yieldWord=source.find(w=>w.word==='yield');
 logAnswer(yieldWord,profile,false,base);
 const previous=structuredClone(profile.records);
 const auto=newCardPack(profile,undefined,[],base+LEARNING_DELAY+1);
 assert.equal(auto.words.length,CARD_GROUP);assert.equal(auto.words[0].id,yieldWord.id);
 assert.ok(auto.words.every(w=>vocabularyEligible(w,'hard')));
 const picked=newCardPack(profile,[apple,maintain,yieldWord,maintain]);
 assert.deepEqual(picked.words.map(w=>w.id),[maintain.id,yieldWord.id]);
 seekCard(profile,1,maintain);
 assert.deepEqual(cardRunWords(load()),[],'swiping does not add anything');
 assert.equal(currentCardPack(load()).at,1);
 assert.equal(currentCardPack(load()).fromBook,true);
 assert.ok(markCard(profile,maintain.id,'know'));
 assert.ok(markCard(profile,yieldWord.id,'again'));
 assert.ok(markCard(profile,yieldWord.id,'again'));assert.equal(pendingCards(profile).length,1);
 assert.ok(!markCard(profile,apple.id,'again'));
 const restored=load();
 assert.deepEqual(restored.records,previous,'card marks do not count as answers or change due dates');
 assert.equal(restored.daily,undefined);
 const queued=cardRunWords(restored);
 assert.deepEqual(queued.map(w=>w.id),[yieldWord.id],'only explicit unfamiliar words enter the run');
 restored.vocabularyMode='normal';assert.deepEqual(cardRunWords(restored),[]);
 restored.vocabularyMode='hard';
 const run=new Lesson(restored,level,1259,queued,false,()=>false,true);
 assert.equal(run.teach(2,0),undefined);
 const q=run.quiz(1,9);assert.equal(q.w.id,yieldWord.id);assert.ok(!q.guided);
 assert.equal(run.wasTested(yieldWord),false);
 assert.equal(pendingCards(restored).length,1,'revealing a gate is not an answer');
 run.finish(q.w,true,1);finishCardRunWord(restored,q.w.id,true);
 assert.equal(run.wasTested(q.w),true);assert.deepEqual(cardRunWords(restored),[]);
 assert.ok(run.quiz(4,22),'the standard lesson resumes after the carried words');
}
const stream={...blank(),cardPacks:undefined,cardUnknown:undefined,cardRecent:undefined,vocabularyMode:'normal'};
const pack1=newCardPack(stream);
for(const w of pack1.words)markCard(stream,w.id,'again');
const pack2=newCardPack(stream,undefined,pack1.words);
assert.deepEqual(cardRunWords(load()).map(w=>w.id),pack1.words.map(w=>w.id),'queue survives a new browse batch');
assert(markCard(stream,pack2.words[0].id,'again'));
assert.equal(cardRunWords(stream).length,CARD_GROUP+1);assert.equal(pendingCards(stream).length,CARD_GROUP+1);
{
 const carried=cardRunWords(stream), run=new Lesson(stream,'4',1259,carried,false,()=>false,true);
 const unseen=new Set(carried.map(w=>w.id)), ordered=[];
 const start=Date.now();
 for(let gate=1;unseen.size&&gate<=carried.length*2;gate++){
  const question=run.quiz(gate,gate*4);
  assert(question);
  if(unseen.delete(question.w.id))ordered.push(question.w.id);
  if(gate===4)assert.equal(question.w.id,carried[0].id,'the first miss comes back after two other questions');
  run.finish(question.w,gate!==1,gate);
  if(gate===1)assert(stream.records[question.w.id].due<=start+11*60_000);
  if(gate===2)assert(stream.records[question.w.id].due<=start+121*60_000);
 }
 assert.deepEqual(ordered,carried.map(w=>w.id));
 const sky=run.airQuiz(30,120);
 assert.equal(sky.airborne,true);
 assert.equal(sky.guided,true);
 assert.equal(sky.mode,'en2zh');
 assert.equal(sky.options[sky.correct],sky.w.meaning);
 assert.equal(stream.records[sky.w.id].attempts,0);
}
finishCardRunWord(stream,pack1.words[0].id,false);
assert.equal(pendingCards(stream).at(-1).id,pack1.words[0].id,'a miss stays queued without occupying the first slot every run');
newCardPack(stream,[pack1.words[0]]);
markCard(stream,pack1.words[0].id,'know');
assert.ok(!pendingCards(load()).some(w=>w.id===pack1.words[0].id),'marking known removes a previous unfamiliar mark');
const beforeEdit=pendingCards(stream).map(w=>w.id);
const beforeRecords=structuredClone(stream.records), beforePack=structuredClone(stream.cardPacks);
const removed=removePendingCard(stream,beforeEdit[1]);
assert.deepEqual(removed,{id:beforeEdit[1],at:1});
assert.ok(!cardRunWords(load()).some(w=>w.id===removed.id),'removal persists and omits the word from the next run');
assert.equal(removePendingCard(stream,removed.id),undefined);
assert.deepEqual(load().records,beforeRecords);assert.deepEqual(load().cardPacks,beforePack);
assert(restorePendingCard(stream,removed));assert(!restorePendingCard(stream,removed));
assert.deepEqual(pendingCards(load()).map(w=>w.id),beforeEdit,'undo restores the original place without duplicates');
console.log('PASS: pending run words can be removed and restored without touching the card deck or learning records');
const legacy={...blank(),cardUnknown:undefined,cardPacks:{'4:normal':{ids:[pack1.words[0].id],marks:{[pack1.words[0].id]:'again'},queue:[{id:pack1.words[0].id,mark:'again'}]}}};
assert.deepEqual(cardRunWords(legacy),[],'old dwell-based queue is not treated as an explicit mark');
console.log('PASS: all carried words are prioritized, misses return promptly, and air gates teach a new word.');

const exampleModule=await import(url(compile('card-examples').replaceAll('import.meta.env.BASE_URL',JSON.stringify('./'))));
const {exampleShard,loadCardExample,examplePieces}=exampleModule;
const byId=new Map(WORDS.map(w=>[w.id,w]));
let coverage=0;
for(let shard=0;shard<32;shard++){
 const path=new URL('../public/study-examples/v1/'+shard.toString(16).padStart(2,'0')+'.json',import.meta.url);
 const values=JSON.parse(readFileSync(path,'utf8'));
 for(const [id,row] of Object.entries(values)){
  assert.ok(byId.has(id));assert.equal(exampleShard(id),shard);
  const [source,en,zh,related,origin]=row;
  assert.ok(['original','atlas','tatoeba'].includes(source));assert.ok(typeof en==='string'&&/[.?!]$/.test(en));
  assert.ok(zh===null||typeof zh==='string');assert.equal(typeof related,'boolean');
  if(source==='tatoeba')assert.ok(Number.isInteger(origin)&&origin>0&&related);
  coverage++;
 }
}
assert.ok(coverage>=6500&&coverage<=WORDS.length);
const originalFetch=globalThis.fetch;
let fetches=0;
globalThis.fetch=async target=>{
 fetches++;const local=new URL('../public/'+target.replace(/^\.\//,''),import.meta.url);
 return {ok:true,json:async()=>JSON.parse(readFileSync(local,'utf8'))};
};
const sentence=await loadCardExample('maintain.upkeep');
assert.equal(sentence.en,'The technicians maintain the equipment every week.');
assert.equal(sentence.zh,'技术人员每周维护设备。');
assert.equal(sentence.related,false);
assert.deepEqual(await loadCardExample('maintain.upkeep'),sentence);
assert.equal(fetches,1,'bundle fragments are loaded once on demand');
assert.deepEqual(examplePieces('Settle it; then resettle.','settle').filter(v=>v.target).map(v=>v.text),['Settle']);
assert.deepEqual(examplePieces('Test C++ today.','C++').filter(v=>v.target).map(v=>v.text),['C++']);
const settle=await loadCardExample('ec.settle');
assert.ok(settle.en.includes('settle')&&settle.zh.includes('解决')&&!settle.related);
const newExamples=JSON.parse(readFileSync(new URL('../public/study-examples/cet-selection.json',import.meta.url),'utf8'));
assert.equal(Object.keys(newExamples).length,351);
const activeById=new Map(bank('6').map(w=>[w.id,w]));
for(const [id,[source,en,zh,related]] of Object.entries(newExamples)){
 assert.equal(source,'atlas');assert.equal(related,true);assert.ok(typeof zh==='string'||zh===null);
 const word=activeById.get(id);assert.ok(word?.id.startsWith('cet.')&&examplePieces(en,word.word).some(p=>p.target),id);
}
const newest=await loadCardExample('cet.democrat');
assert.ok(newest.en.includes('democrat')&&newest.related);
const revised=JSON.parse(readFileSync(new URL('../tools/cet-bilingual.json',import.meta.url),'utf8'));
assert.equal(Object.keys(revised).length,2110);
for(const id of Object.keys(revised))assert.ok(activeById.has(id),id);
for(const level of ['4','6']){
 const deck=bank(level);
 assert.equal(deck.length,level==='4'?3442:5117);
 for(const w of deck){
  const sample=await loadCardExample(w.id);
  assert.ok(sample?.en?.trim()&&sample.zh?.trim()&&/[一-龥]/.test(sample.zh),w.id);
  assert.match(sample.en,/[.?!]$/,w.id);
  if(revised[w.id]){
   assert.equal(sample.en,revised[w.id][1]);assert.equal(sample.zh,revised[w.id][2]);
   assert.ok(examplePieces(sample.en,w.word).some(p=>p.target),w.id);
  }
 }
}
for(const [word,meaning,phrase] of [['accord','符合','accord with'],['mere','仅仅的','mere handful'],['intellectual','知识分子','leading intellectual'],['peer','同辈','a peer']]){
 const card=bank('4').find(w=>w.word===word);
 assert.equal(card.meaning,meaning);
 const sample=await loadCardExample(card.id);
 assert.ok(!sample.related&&sample.en.includes(phrase),word);
}
console.log('PASS: all active CET cards load bilingual examples and revised senses');
globalThis.fetch=originalFetch;
console.log('PASS: '+coverage+' known-card examples have valid shards, attribution and offline lookup');

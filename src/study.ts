import type {BoardPaintId} from './board-shop.ts';
import type {GraphicsMode} from './graphics-budget';
import type {RunnerSkin} from './world-assets/runner-skins';
import {WORDS,type Word} from './words.ts';
import {selectCET} from './cet-selection.ts';
const ACTIVE_WORDS=selectCET(WORDS);
export type Level='4'|'6';
export type VocabularyMode='normal'|'hard';
export type CardMark='again'|'know';
export type CardPack={ids:string[]; at?:number; fromBook?:boolean};
export type Study={seen:number;attempts:number;correct:number;stage:number;due:number;missed:boolean;ef?:number;lapse?:number;rt?:number;recheck?:boolean};
export type Mix={music:number;sfx:number;voice:number;autoSpeak:boolean};
export type Daily={day:string;answered:number;correct:number;fresh:number};
export type Save={level:Level;sound:boolean;intro:boolean;best:number;bestScore?:number;records:Record<string,Study>;vocabularyMode?:VocabularyMode;cardPacks?:Record<string,CardPack>;cardRecent?:string[]; cardUnknown?:Record<string,string[]>; cardShowChinese?:boolean;runnerSkin?:RunnerSkin;
 graphics?:GraphicsMode;mix?:Mix;daily?:Daily;goal?:number;prodigy?:boolean;streakDays?:number;lastGoalDay?:string;bank?:number;boardPaint?:BoardPaintId;boardPaints?:BoardPaintId[];featherTickets?:number;boardPasses?:number;epicMisses?:number;legendMisses?:number;revives?:number;spellingRecent?:string[];quizRecent?:string[];powerHints?:string[]};
const KEY='wordrail.learning.v1', day=86400000, delays=[1,3,7,14];
export const LEARNING_DELAY=20*60_000;
const CARD_MISS_DELAY=10*60_000,CARD_RECALL_DELAY=2*60*60_000;
export const DEFAULT_MIX:Mix=Object.freeze({music:.7,sfx:.8,voice:.9,autoSpeak:true});
export function load():Save{
 const defaults:Save={level:'4',sound:true,intro:false,best:0,records:{},vocabularyMode:'normal'};
 try {const v=JSON.parse(localStorage.getItem(KEY)||'null');return v&&typeof v==='object'?{...defaults,...v,level:v.level==='6'?'6':'4',vocabularyMode:v.vocabularyMode==='hard'?'hard':'normal',records:v.records&&typeof v.records==='object'?v.records:{}}:defaults} catch{return defaults}
}
export function mix(s:Save):Mix{
 const m=s.mix&&typeof s.mix==='object'?s.mix:{} as Partial<Mix>, n=(v:unknown,d:number)=>typeof v==='number'&&v>=0&&v<=1?v:d;
 return {music:n(m.music,DEFAULT_MIX.music),sfx:n(m.sfx,DEFAULT_MIX.sfx),voice:n(m.voice,DEFAULT_MIX.voice),autoSpeak:m.autoSpeak!==false};
}
/** Local calendar day, so a streak follows the learner's own midnight. */
export function dayKey(t=Date.now()){const d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
export function today(s:Save,t=Date.now()):Daily{
 const k=dayKey(t);if(!s.daily||s.daily.day!==k)s.daily={day:k,answered:0,correct:0,fresh:0};return s.daily;
}
export function goalOf(s:Save){return s.goal&&s.goal>=5&&s.goal<=200?s.goal:30}
/** Current streak; a streak is still alive today if yesterday's goal was met. */
export function streakOf(s:Save,t=Date.now()){
 if(!s.lastGoalDay||!s.streakDays)return 0;
 const k=s.lastGoalDay;return k===dayKey(t)||k===dayKey(t-day)?s.streakDays:0;
}
/** Counts a gate answer towards today's goal. Returns true when the goal was just reached. */
export function tally(s:Save,correct:boolean,fresh=false,t=Date.now()){
 const d=today(s,t), before=d.answered>=goalOf(s);
 d.answered++;if(correct)d.correct++;if(fresh)d.fresh++;
 const reached=!before&&d.answered>=goalOf(s);
 if(reached){const k=dayKey(t);s.streakDays=s.lastGoalDay===dayKey(t-day)?(s.streakDays??0)+1:s.lastGoalDay===k?(s.streakDays??1):1;s.lastGoalDay=k}
 persist(s);return reached;
}
let projectSave:((s:Save)=>Save)|undefined;
export function setSaveProjection(project:(s:Save)=>Save){projectSave=project}
export function persist(s:Save){try{localStorage.setItem(KEY,JSON.stringify(projectSave?.(s)??s))}catch{/* muted private storage */}}
const generalRank=(w:Word)=>typeof w.rank==='number'&&w.rank>0&&w.rank<1_000_000_000?w.rank:Infinity;
const freq=(w:Word)=>{
 const corpus=(w as Word&{examRank?:number}).examRank;
 return typeof corpus==='number'&&corpus>0&&Number.isFinite(corpus)?corpus:10_000+generalRank(w);
};
const banks=new Map<Level,Word[]>(), highRanks=new Map<Level,Set<string>>();
// A conservative, editorial starter list, not a length or corpus-rank cutoff:
// short exam words like levy, bias and yield are allowed in both modes.
const starterTerms=new Set((
 'a an the i me my mine you your yours he him his she her hers it its we us our ours they them their theirs '+
 'am is are was were be been being yes no hello hi goodbye bye please thanks okay ok '+
 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty '+
 'monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december '+
 'spring summer autumn winter morning afternoon evening night today tomorrow yesterday '+
 'red blue green yellow black white pink purple grey gray brown '+
 'apple apples banana bananas pear pears peach peaches watermelon strawberry grape grapes lemon pineapple fruit rice bread milk egg eggs beef pork chicken tomato potato carrot sugar salt water '+
 'dog dogs cat cats bird fish pig cow duck rabbit horse sheep goat mouse lion tiger bear panda monkey elephant zoo '+
 'mother father mom mum dad brother sister grandma grandpa baby boy girl man woman son daughter family friend teacher student school classroom homework '+
 'book notebook pen pencil ruler eraser desk chair table sofa bed door window room kitchen bathroom bedroom house home '+
 'hat cap shirt skirt trousers shoes shoe sock socks coat jacket umbrella bag backpack '+
 'eye eyes ear ears nose mouth hair hand hands foot feet head leg arm tooth teeth '+
 'bus bike bicycle car train taxi subway beach sun moon star sky rain snow tree flower grass mountain river sea road '+
 'big small little good bad happy sad hot cold tall short long old new young easy sorry love name '+
 'eat drink sleep walk run sit stand read write sing swim jump play ask tell talk look see hear go come buy like want have'
).split(' '));
export const vocabularyEligible=(w:Word,mode:VocabularyMode='normal')=>
 mode==='normal'||!starterTerms.has(term(w))&&!w.aliases?.some(a=>starterTerms.has(normalizeTerm(a)));
const hardBanks=new Map<Level,Word[]>();
export function bank(level:Level,mode:VocabularyMode='normal'){
 let list=banks.get(level);
 if(!list){
  list=ACTIVE_WORDS.filter(w=>w.levels.includes(level)).sort((a,b)=>(freq(a)-freq(b))||a.word.localeCompare(b.word,'en')||a.id.localeCompare(b.id));
  banks.set(level,list);highRanks.set(level,new Set(list.filter(w=>Number.isFinite(freq(w))).slice(0,Math.ceil(list.length*.25)).map(w=>w.id)));
 }
 if(mode==='normal')return list;
 let filtered=hardBanks.get(level);
 if(!filtered){filtered=list.filter(w=>vocabularyEligible(w,mode));hardBanks.set(level,filtered)}
 return filtered;
}
export function highFrequency(w:Word,level:Level){bank(level);return highRanks.get(level)!.has(w.id)}
function nextReviewAt(r?:Study){
 if(!r?.seen||r.stage>=4)return Infinity;
 // Keep existing positive timestamps. Early releases stored zero for a
 // preview, so give those records the same short learning interval.
 return Number.isFinite(r.due)&&r.due>0?r.due:r.seen+LEARNING_DELAY;
}
export function due(w:Word,s:Save,t=Date.now()){return nextReviewAt(s.records[w.id])<=t}
export function see(w:Word,s:Save,t=Date.now()){
 const r=s.records[w.id];if(r?.seen)return;
 s.records[w.id]={seen:t,attempts:0,correct:0,stage:0,due:t+LEARNING_DELAY,missed:false};persist(s)
}
export type RecallEvidence={remaining:number;seconds:number};
export const recallRating=(e?:RecallEvidence)=>!e?'normal':e.remaining>.55?'easy':e.remaining<.20?'hard':'normal';
export function logAnswer(w:Word,s:Save,success:boolean,t=Date.now(),guided=false,evidence?:RecallEvidence,carried=false){
 const r=s.records[w.id]??(s.records[w.id]={seen:t,attempts:0,correct:0,stage:0,due:t+LEARNING_DELAY,missed:false});
 const first=r.correct===0, wasMissed=r.missed;
 r.attempts++;
 if(guided&&success){persist(s);return}
 if(evidence&&!guided&&Number.isFinite(evidence.seconds)&&evidence.seconds>=0)r.rt=Math.round(evidence.seconds*1000);
 const rating=recallRating(evidence);
 r.recheck=success&&rating==='hard'&&r.stage<4;
 if(!success){r.missed=true;r.stage=0;r.due=t+(carried?CARD_MISS_DELAY:LEARNING_DELAY);r.lapse=(r.lapse??0)+1;r.ef=Math.max(.75,(r.ef??1)-.1)}

 else{
  r.correct++;r.missed=false;
  if(rating==='easy')r.ef=Math.min(1.35,(r.ef??1)+.1);
  if(first||wasMissed){r.stage=0;r.due=t+(carried?CARD_RECALL_DELAY:day)}
  else if(r.stage<4&&t>=r.due){
   if(rating==='hard')r.due=t+day;
   else{r.stage++;r.due=r.stage===4?Number.MAX_SAFE_INTEGER:t+delays[r.stage]*day*(rating==='easy'?1.35:Math.max(.85,r.ef??1))}
  }
 }
 persist(s);
}
export function random(seed:number){let n=seed|0;return ()=>{n=(n+0x6d2b79f5)|0;let t=Math.imul(n^(n>>>15),1|n);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296}}
// --- Distractors -----------------------------------------------------------
// Fixed per-word distractors (often unrelated concrete nouns) let a player
// learn to reject familiar wrong labels instead of recalling the meaning.
// Draw plausible same-part-of-speech meanings from nearby frequency instead.
const posKey=(p:string)=>(p.trim().split(/[\s,&/]+/)[0]||'').replace(/\.$/,'').toLowerCase();
const bigrams=(s:string)=>{const out=new Set<string>(),t=s.replace(/[的地得了着（）()·，,；;…\s]/g,'');for(let i=0;i<t.length-1;i++)out.add(t.slice(i,i+2));if(t.length===1)out.add(t);return out};
// High-risk Chinese synonym families observed during the 1.3 acceptance pass.
const families=[
 '适应 适合 习惯 适应于','维护 保养 修理 维修 维持','弥补 补偿 补充 补足','评估 估算 评价 估价 评判','确保 保证 担保','消减 减轻 缓和 缓解 减缓 减少','忽略 无视 忽视 漠视','计算 估算 测算 算出','促进 推动 推进','取消 撤销 废止','采用 采纳 选用','反差 差异 不同 区别','入口 进口','出口 输出','完成 实现 达成 达到','扩大 扩张 扩展','方式 方法 办法 途径','利益 好处 益处','犹豫 迟疑 踌躇','讨论 议论','成果 结果 成效','形势 情势 局势 情况','获得 取得 获取 得到','预留 保留 留出','弃用 放弃 抛弃 舍弃','影响 效果 作用'
].map(x=>new Set(x.split(' ')));
export const semanticClash=(a:string,b:string)=>clash(a,b)||families.some(g=>g.has(a)&&g.has(b));
const posBanks=new Map<string,Map<string,Word[]>>(), senses=new Map<string,Set<string>>();
function posBank(level:Level,pos:string,mode:VocabularyMode){
 const key=level+mode;let m=posBanks.get(key);
 if(!m){m=new Map();for(const w of bank(level,mode)){const k=posKey(w.pos);let a=m.get(k);if(!a)m.set(k,a=[]);a.push(w)}posBanks.set(key,m)}
 return m.get(posKey(pos))??[];
}
function meaningsOf(word:string){
 const k=word.toLowerCase();let s=senses.get(k);
 if(!s){s=new Set(ACTIVE_WORDS.filter(w=>w.word.toLowerCase()===k).map(w=>w.meaning));senses.set(k,s)}
 return s;
}
export function clash(a:string,b:string){
 if(!a||!b)return true;if(a===b||a.includes(b)||b.includes(a))return true;
 const x=bigrams(a);for(const g of bigrams(b))if(x.has(g))return true;return false;
}
/** Two plausible wrong meanings. Curated items sometimes keep a hand-picked foil. */
export function pickDistractors(w:Word,level:Level,rnd:()=>number,mode:VocabularyMode='normal'):[string,string]{
 // Keep context-verified alternatives where the entire phrase fixes a sense.
 if(w.question&&!w.generated)return [...w.options];
 const pool=posBank(level,w.pos,mode), own=new Set([...meaningsOf(w.word),...(w.otherGlosses??[])]), stem=w.word.toLowerCase().slice(0,4);
 const banned=(m:string,chosen:string[])=>semanticClash(m,w.meaning)||[...own].some(o=>semanticClash(o,m))||chosen.some(c=>semanticClash(c,m));
 const chosen:string[]=[];
 if(!w.generated&&rnd()<.5){const f=w.options[rnd()<.5?0:1];if(!banned(f,chosen))chosen.push(f)}
 if(pool.length>8){
  const at=Math.max(0,pool.indexOf(w)), span=Math.min(pool.length,240);
  for(let tries=0;tries<40&&chosen.length<2;tries++){
   const near=tries<28, i=near?Math.max(0,Math.min(pool.length-1,at+Math.round((rnd()*2-1)*span/2))):Math.floor(rnd()*pool.length);
   const c=pool[i];if(!c||c.id===w.id||c.word.toLowerCase().startsWith(stem)||w.word.toLowerCase().startsWith(c.word.toLowerCase().slice(0,4)))continue;
   if(c.meaning.length>12||banned(c.meaning,chosen))continue;
   chosen.push(c.meaning);
  }
 }
 for(const f of w.options)if(chosen.length<2&&!banned(f,chosen))chosen.push(f);
 if(chosen.length<2){for(const c of pool){
  if(chosen.length===2)break;
  if(c.id!==w.id&&c.meaning.length<=12&&!banned(c.meaning,chosen))chosen.push(c.meaning)
 }}
 if(chosen.length<2)for(const c of bank(level,mode)){
  if(chosen.length===2)break;
  if(c.id!==w.id&&c.meaning.length<=6&&!banned(c.meaning,chosen))chosen.push(c.meaning);
 }
 if(chosen.length<2)return [...w.options]; // backstop for rare parts of speech
 return [chosen[0],chosen[1]];
}
type JobKind='missed'|'forced'|'first'|'due'|'demo';
type Job={w:Word;earliest:number;kind:JobKind};
export type QuizMode='en2zh'|'audio2zh'|'zh2en'|'cloze';
export type Difficulty='easy'|'hard';
export type Quiz={w:Word;correct:number;options:string[];review:boolean;guided?:true;fresh?:true;airborne?:true;mode:QuizMode;prompt?:string;difficulty:Difficulty};
const clusters=[
 'adapt adopt adept','aboard abroad board','altitude attitude aptitude','complement compliment compliance',
 'accept except expect','access assess excess','affect effect effort','economic economical ecological',
 'desert dessert deserve','personal personnel parental','principle principal principled',
 'conscious conscience conscientious','precede proceed preclude','sensitive sensible sensory',
 'stationary stationery station','ensure insure assure','adverse averse diverse'
].map(g=>[...new Set(g.split(' '))]);
const wordsByTerm=new Map<string,Word>();
for(const word of ACTIVE_WORDS)if(!wordsByTerm.has(word.word.toLowerCase()))wordsByTerm.set(word.word.toLowerCase(),word);
export function confusables(w:Word,level:Level){
 const k=w.word.toLowerCase();
 return [...new Set(clusters.filter(g=>g.includes(k)).flat())].filter(x=>x!==k)
  .map(x=>wordsByTerm.get(x)).filter((x):x is Word=>!!x&&x.levels.includes(level));
}
// Each option set was reviewed against the exact cloze INCLUDING its Chinese sense.
const contextual:Record<string,[string,string]>={
 'maintain.upkeep':['ship','remove'], 'address.tackle':['describe','hide'],
 'charge.bill':['refund','transfer'], 'charge.battery':['discharge','remove'],
 'conduct.carryout':['cancel','avoid'], 'issue.publish':['withdraw','ignore'],
 'decline.refuse':['accept','forward'], 'achieve.reach':['abandon','defer'],
 'adopt.use':['question','compare'], 'adapt.adjust':['object','refer'],
 'reserve.setaside':['move','clean'], 'reflect.mirror':['absorb','block'],
 'assess.evaluate':['repair','hide'], 'principal.main':['indirect','unexpected'],
 'complement.enhance':['replace','obscure']
};
function wordFoils(foils:[string,string]|undefined){
 return foils?.every(w=>!starterTerms.has(normalizeTerm(w)))?foils:undefined;
}
function englishClue(w:Word,level:Level,rnd:()=>number,mode:VocabularyMode):[string,string]|undefined{
 // assure/ensure/insure are intentionally comparison-only: spellings differ but
 // several of their senses are interchangeable in a context-free question.
 if(['ensure','insure','assure'].includes(w.word))return wordFoils(contextual[w.id]);
 const sourceGlosses=[w.meaning,...(w.otherGlosses??[])];
 const norm=(v:string)=>v.toLowerCase();
 const blocked=new Set([w.word,...w.aliases??[]].map(norm));
 const usable=(x:Word)=>vocabularyEligible(x,mode)&&x.id!==w.id&&/^[a-z-]{2,14}$/i.test(x.word)&&
  ![x.word,...x.aliases??[]].some(v=>blocked.has(norm(v)))&&
  ![x.meaning,...(x.otherGlosses??[])].some(m=>sourceGlosses.some(ours=>semanticClash(m,ours)));
 const choices=confusables(w,level).filter(x=>posKey(x.pos)===posKey(w.pos)&&usable(x));
 const first=choices[0]?.word;
 const reviewed=wordFoils(contextual[w.id]);
 if(first&&choices[1])return [first,choices[1].word];
 if(reviewed&&first){const other=reviewed.find(v=>v!==first);if(other)return [first,other]}
 if(reviewed)return [...reviewed];
 // Prefer shape neighbours (including the curated clusters above). When
 // none fit, use a different same-POS word of similar rank and length.
 if(w.word.length>14||w.meaning.length<2||!['n','v','adj','adv'].includes(posKey(w.pos)))return undefined;
 const pool=posBank(level,w.pos,mode), at=pool.indexOf(w), seen=new Set<string>(), ranked:{word:string;score:number}[]=[];
 const spelling=bigrams(norm(w.word));
 for(let pass=0;pass<48&&pool.length;pass++){
  const c=pool[(Math.max(0,at)+pool.length+Math.round((rnd()*2-1)*Math.min(110,pool.length-1)))%pool.length];
  const key=norm(c.word), delta=Math.abs(c.word.length-w.word.length);
  if(seen.has(key)||delta>4||!usable(c))continue;
  seen.add(key);const grams=bigrams(key);let same=0;for(const g of grams)if(spelling.has(g))same++;
  ranked.push({word:c.word,score:4*same/Math.max(1,grams.size+spelling.size-same)-.12*delta});
 }
 ranked.sort((a,b)=>b.score-a.score);
 const options=[...choices.map(v=>v.word),...ranked.map(v=>v.word)].filter((v,i,a)=>a.findIndex(x=>norm(x)===norm(v))===i);
 return options.length>=2?[options[0],options[1]]:undefined;
}
export function chooseQuizMode(w:Word,s:Save,level:Level,rnd:()=>number,canListen:boolean,guided=false,preferReverse=false,mode:VocabularyMode='normal'){
 const r=s.records[w.id], n=rnd();
 if(guided)return;
 if(preferReverse){
  const foils=englishClue(w,level,rnd,mode);
  if(foils)return {mode:'zh2en' as const,prompt:w.meaning,foils};
 }
 if(!r||r.missed||r.stage<1)return;
 if(r.stage>=2&&n<.30&&canListen&&!w.question)return {mode:'audio2zh' as const};
 const reviewed=wordFoils(contextual[w.id]);
 if(r.stage>=2&&n<.60&&w.question&&reviewed){
  const at=w.question.toLowerCase().indexOf(w.word.toLowerCase());
  if(at>=0)return {mode:'cloze' as const,prompt:w.question.slice(0,at)+'____'+w.question.slice(at+w.word.length),foils:reviewed};
 }
 if(n<.35||r.stage>=2&&n<.7){
  const foils=englishClue(w,level,rnd,mode);if(foils)return {mode:'zh2en' as const,prompt:w.meaning,foils};
 }
 return;
}

const reviewEvery=5, prodigyReviewEvery=12, firstGap=12, demoGap=6;
const normalizeTerm=(s:string)=>s.trim().normalize('NFKC').toLowerCase();
const termCache=new WeakMap<Word,string>();
const term=(w:Word)=>{
 const before=termCache.get(w);if(before!==undefined)return before;
 const value=normalizeTerm(w.word);termCache.set(w,value);return value;
};
const recentLimit=72;
function readRecent(s:Save){
 if(Array.isArray(s.quizRecent))return [...new Set(s.quizRecent
  .filter((v):v is string=>typeof v==='string'&&v.length<=64).map(normalizeTerm).filter(Boolean))].slice(0,recentLimit);
 // Legacy saves already retain the last new sightings even without a word
 // roulette history. Reuse at most the newest terms; no record migration.
 if(!Object.keys(s.records).length)return [];
 return [...new Set(WORDS.filter(w=>s.records[w.id]?.seen>0)
  .sort((a,b)=>s.records[b.id].seen-s.records[a.id].seen).slice(0,recentLimit).map(term))];
}
// The feed and its explicit practice queue are separate. Swipe/listen/reveal
// never imply that a word is unfamiliar, and v1.13.0 dwell marks are ignored.
export const CARD_GROUP=8;
const cardKey=(s:Save)=>`${s.level}:${s.vocabularyMode??'normal'}`;
const cardDeck=(s:Save)=>bank(s.level,s.vocabularyMode);
const cardIndexes=new Map<string,Map<string,Word>>();
function cardIndex(s:Save){
 const key=cardKey(s);
 let index=cardIndexes.get(key);
 if(!index){index=new Map(cardDeck(s).map(w=>[w.id,w]));cardIndexes.set(key,index)}
 return index;
}
function cardsByIds(s:Save,ids:unknown,limit=CARD_GROUP,dedupeTerms=true):Word[]{
 if(!Array.isArray(ids))return [];
 const index=cardIndex(s),seen=new Set<string>(),words:Word[]=[];
 for(const id of ids){
  const w=typeof id==='string'?index.get(id):undefined;
  if(!w)continue;
  const key=dedupeTerms?term(w):w.id;
  if(seen.has(key))continue;
  seen.add(key);words.push(w);if(words.length>=limit)break;
 }
 return words;
}
export function currentCardPack(s:Save){
 const previous=s.cardPacks?.[cardKey(s)],words=cardsByIds(s,previous?.ids);
 const at=Number.isInteger(previous?.at)?Math.max(0,Math.min(words.length,previous!.at!)):0;
 return {words,at,fromBook:previous?.fromBook===true};
}
export function newCardPack(s:Save,selected?:readonly Word[],omit:readonly Word[]=[],t=Date.now()){
 const list=cardDeck(s),skip=new Set(omit.map(term));
 const recent=new Set(Array.isArray(s.cardRecent)?s.cardRecent.filter(x=>typeof x==='string').slice(0,80):[]);
 const notRecent=(w:Word)=>!recent.has(term(w))&&!skip.has(term(w));
 const dueList=list.filter(w=>due(w,s,t)).sort((a,b)=>
  Number(!!s.records[b.id]?.missed)-Number(!!s.records[a.id]?.missed)||nextReviewAt(s.records[a.id])-nextReviewAt(s.records[b.id]));
 const fresh=list.filter(w=>!s.records[w.id]?.seen);
 const useful=fresh.filter(w=>!functionWord(w)&&generalRank(w)>=160);
 const candidates=selected??[...dueList.filter(notRecent),...useful.filter(notRecent),
  ...fresh.filter(notRecent),...dueList,...useful,...fresh];
 const words=cardsByIds(s,candidates.map(w=>w.id));
 s.cardPacks={...s.cardPacks,[cardKey(s)]:{ids:words.map(w=>w.id),at:0,fromBook:!!selected}};
 persist(s);return currentCardPack(s);
}
export function seekCard(s:Save,at:number,viewed?:Word){
 const pack=s.cardPacks?.[cardKey(s)];
 if(!pack||!Number.isInteger(at)||at<0||at>pack.ids.length)return;
 pack.at=at;
 if(viewed){
  const recent=Array.isArray(s.cardRecent)?s.cardRecent.filter(x=>typeof x==='string'&&x!==term(viewed)):[];
  s.cardRecent=[term(viewed),...recent].slice(0,80);
 }
 persist(s);
}
export function pendingCards(s:Save){
 return cardsByIds(s,s.cardUnknown?.[cardKey(s)],Infinity,false);
}
export function markCard(s:Save,id:string,mark:CardMark){
 if(mark!=='again'&&mark!=='know'||!currentCardPack(s).words.some(w=>w.id===id))return false;
 const ids=pendingCards(s).map(w=>w.id);
 if(mark==='again'&&!ids.includes(id))ids.push(id);
 s.cardUnknown={...s.cardUnknown,[cardKey(s)]:mark==='know'?ids.filter(x=>x!==id):ids};
 persist(s);return true;
}
export function cardRunWords(s:Save){
 return pendingCards(s);
}
export function removePendingCard(s:Save,id:string){
 const ids=pendingCards(s).map(w=>w.id), at=ids.indexOf(id);
 if(at<0)return undefined;
 ids.splice(at,1);
 s.cardUnknown={...s.cardUnknown,[cardKey(s)]:ids};
 persist(s);return {id,at};
}
export function restorePendingCard(s:Save,entry:{id:string;at:number}){
 const ids=pendingCards(s).map(w=>w.id);
 if(!cardIndex(s).has(entry.id)||ids.includes(entry.id)||!Number.isInteger(entry.at)||entry.at<0)return false;
 ids.splice(Math.min(ids.length,entry.at),0,entry.id);
 s.cardUnknown={...s.cardUnknown,[cardKey(s)]:ids};
 persist(s);return true;
}
export function finishCardRunWord(s:Save,id:string,correct:boolean){
 const ids=pendingCards(s).map(w=>w.id);
 if(!ids.includes(id)&&correct)return;
 if(!cardIndex(s).has(id))return;
 const remaining=ids.filter(x=>x!==id);
 if(!correct)remaining.push(id);
 s.cardUnknown={...s.cardUnknown,[cardKey(s)]:remaining};
 persist(s);
}

const priority:Record<JobKind,number>={forced:0,demo:1,missed:2,due:2,first:3};
const functionWord=(w:Word)=>['art','det','pron','prep','conj','aux','num','interj'].includes(posKey(w.pos));

/** Practical pacing cue, not a formal exam-level or mastery classification. */
export function wordDifficulty(w:Word,level:Level):Difficulty{
 const size=w.word.normalize('NFD').replace(/[^a-z]/gi,'').length,
  corpus=generalRank(w), exam=w.examRank??Infinity;
 if(functionWord(w)&&exam<=850)return 'easy';
 if(exam<130&&size<9)return 'easy';
 return (size>=9&&exam>=130)||(size>=5&&corpus>=(level==='4'?2500:3000))||
  (size>=7&&exam>=1200)?'hard':'easy';
}
const bandCache=new Map<Level,Map<Word,Difficulty>>();
function difficultyOf(w:Word,level:Level){
 let cache=bandCache.get(level);
 if(!cache){cache=new Map();bandCache.set(level,cache)}
 const old=cache.get(w);if(old)return old;
 const result=wordDifficulty(w,level);cache.set(w,result);return result;
}
export class Lesson{
 private queue:Job[]=[];private introduced=new Set<string>();private tested=new Set<string>();
 private cycle=-1;private count=0;private gates=0;private lastReviewGate=0;private lastDueScan=0;
 private lastTerm='';private lastDifficulty?:Difficulty;private previousReverse=false;
 private random:()=>number;private foil:()=>number;private modal:()=>number;private freshRng:()=>number;private recentTerms:string[];
 private cardOrder=new Set<string>();
 private cardFirst:Job[]=[];
 private cardNext=0;
 private cardRepeats:{w:Word;after:number}[]=[];
 private lastCardRepeat=0;
 private optionLanes=new Map<string,number>();private earlyFoils=new Map<string,[string,string]>();private magneticPending:boolean;
 readonly vocabularyMode:VocabularyMode;
 answered=0;correct=0;streak=0;misses=new Map<string,Word>(); learned=new Map<string,Word>();
 constructor(public save:Save,public level:Level,seed:number,force:Word[],private training=false,private canListen:(w:Word)=>boolean=()=>false,fromCards=false,
  readonly prodigy=!training&&save.prodigy===true){
  this.vocabularyMode=save.vocabularyMode??'normal';
  this.random=random(seed^0x55434);this.foil=random(seed^0x9e3779b);this.modal=random(seed^0xd00d4);
  this.freshRng=random(seed^0xb5d923a7);
  this.recentTerms=training?[]:readRecent(save);
  this.magneticPending=!training&&random(seed^0x71c9e3)()<.40;
  this.refreshDue(0,true);
  const byId=new Map(this.queue.map(q=>[q.w.id,q]));
  const allowed=force.length?new Map(bank(level,this.vocabularyMode).map(w=>[w.id,w])):undefined;
  for(const input of force){
   const w=allowed?.get(input.id);if(!w)continue;
   if(fromCards&&!this.cardOrder.has(w.id)){
    this.cardOrder.add(w.id);
    this.cardFirst.push({w,earliest:0,kind:'forced'});
   }
   const existing=byId.get(w.id);
   if(existing)existing.kind='forced';
   else {
    const q:Job={w,earliest:0,kind:'forced'};this.queue.push(q);byId.set(w.id,q);
   }
  }
 }
 private updateCycle(elapsed:number){
  const c=Math.floor(elapsed/120);if(c!==this.cycle){this.cycle=c;this.count=0}
  return c;
 }
 private wanted():Difficulty{return this.lastDifficulty==='easy'?'hard':'easy'}
 private practiceFresh(fresh:Word[],cycle:number){
  const preferred=this.level==='4'?'federal':'alleviate';
  const fixed=this.count===0&&cycle===0?fresh.find(v=>v.word===preferred):undefined;
  if(fixed)return fixed;
  const wanted=this.wanted(), match=fresh.filter(w=>wordDifficulty(w,this.level)===wanted);
  const tier=match.length?match:fresh, varied=tier.filter(w=>!functionWord(w)&&generalRank(w)>=160);
  const ranked=varied.length>=12?varied:tier, draw=this.random();
  let pool=draw<.96?ranked:tier;
  let span=draw<.82?Math.min(36,pool.length):draw<.96?Math.min(160,pool.length):pool.length;
  if(this.gates<=6&&wanted==='hard'){
   const reviewed=ranked.filter(w=>!w.generated&&w.question&&
    (w.word.length>=8||generalRank(w)>=2800));
   if(reviewed.length>=4){pool=reviewed;span=Math.min(22,reviewed.length)}
  }
  return pool[Math.floor(this.random()*span)];
 }
 private fresh(cycle:number){
  const queued=new Set(this.queue.map(q=>q.w.id));
  const unknown=bank(this.level,this.vocabularyMode).filter(w=>!this.save.records[w.id]?.seen&&
   !this.introduced.has(w.id)&&!queued.has(w.id));
  if(!unknown.length)return;
  const other=unknown.filter(w=>term(w)!==this.lastTerm);
  if(this.training)return other.length?this.practiceFresh(other,cycle):undefined;
  const fresh=other.length?other:unknown;
  // Catch alternate senses and spellings as well as IDs when restarting a
  // short run. Relax the recent-spelling cooldown only if it leaves no new card.
  const recent=new Set(this.recentTerms);
  const novel=fresh.filter(w=>!recent.has(term(w))&&!w.aliases?.some(a=>recent.has(normalizeTerm(a))));
  const eligible=novel.length?novel:fresh, wanted=this.wanted();
  const match=eligible.filter(w=>difficultyOf(w,this.level)===wanted);
  if(this.magneticPending&&this.gates>=8&&this.gates<=14&&wanted==='hard'){
   // A low-key occasion to discover the word effect, not an extra review or
   // a tutorial giveaway. Only use the real tagged item if still unseen.
   this.magneticPending=false;
   const magnetic=match.find(w=>w.id==='ec.magnetic');if(magnetic)return magnetic;
  }
  let tier=match.length?match:eligible;
  const firstPair=this.gates<=2;
  if(firstPair){
   // Seed the first independent Chinese → English check with viable foils.
   const possible=tier.filter(w=>contextual[w.id]||w.meaning.length>=2&&w.word.length<=14&&
    /^[a-z-]+$/i.test(w.word)&&['n','v','adj','adv'].includes(posKey(w.pos)));
   if(possible.length>=12)tier=possible;
  }
  const content=tier.filter(w=>!functionWord(w)&&generalRank(w)>=160);
  const ranked=content.length>=12?content:tier, high=highRanks.get(this.level)!;
  const draw=this.freshRng();
  let pool=tier;
  if(draw<.97){
   // Use the full frequency band's eligible words, not a hard-coded opening
   // slice. A fresh run seed draws a different location in the same band.
   const preferred=ranked.filter(w=>draw<.86?high.has(w.id):!high.has(w.id)&&Number.isFinite(freq(w)));
   pool=preferred.length?preferred:ranked;
  }
  // This smooth bias favors the head of each band without repeatedly drawing
  // from a short list. A small unweighted tail roll keeps rarer words reachable.
  const pick=Math.floor(this.freshRng()**(draw<.97?1.42:1)*pool.length), first=pool[pick];
  if(firstPair){
   for(let i=0;i<Math.min(8,pool.length);i++){
    const candidate=pool[(pick+i)%pool.length],foils=englishClue(candidate,this.level,this.modal,this.vocabularyMode);
    if(foils){this.earlyFoils.set(candidate.id,foils);return candidate}
   }
  }
  return first;
 }
 private introduce(w:Word,preview=true){
  this.introduced.add(w.id);this.learned.set(w.id,w);this.lastDifficulty=difficultyOf(w,this.level);
  if(!this.training){
   const k=term(w);
   this.recentTerms=[k,...this.recentTerms.filter(v=>v!==k)].slice(0,recentLimit);
   this.save.quizRecent=this.recentTerms;
  }
  this.count++;
  if(preview)see(w,this.save);
 }
 private schedule(w:Word,earliest:number,kind:JobKind){
  this.queue=this.queue.filter(q=>q.w.id!==w.id);
  this.queue.push({w,earliest,kind});
 }
 private refreshDue(segment:number,force=false){
  const now=Date.now();if(!force&&now-this.lastDueScan<30_000)return;
  this.lastDueScan=now;
  const queued=new Set(this.queue.map(q=>q.w.id));
  for(const w of bank(this.level,this.vocabularyMode)){
   if(!queued.has(w.id)&&!this.tested.has(w.id)&&due(w,this.save,now))
    this.queue.push({w,earliest:segment,kind:this.save.records[w.id]?.missed?'missed':'due'});
  }
 }
 teach(elapsed:number,segment:number){
  if(this.prodigy)return;
  if(this.cardNext<this.cardFirst.length)return;
  const c=this.updateCycle(elapsed);
  if(this.count>=5)return;
  const w=this.fresh(c);if(!w)return;
  this.introduce(w);this.schedule(w,segment+firstGap,'first');
  return w;
 }
 private take(segment:number,keep:(j:Job)=>boolean,preferFirst=false){
  let index=-1, best=Infinity, when=Infinity;
  for(let i=0;i<this.queue.length;i++){
   const q=this.queue[i];
   if(q.earliest>segment||this.tested.has(q.w.id)||!keep(q))continue;
   const same=term(q.w)===this.lastTerm, match=wordDifficulty(q.w,this.level)===this.wanted();
   // Explicit selections and the one tutorial correction take precedence.
   // Reviews then favor a different term, an alternating difficulty when
   // feasible, and stable old-to-new deadline order within that class.
   const fixed=q.kind==='forced'||q.kind==='demo';
   const group=(preferFirst&&q.kind==='first'?-1:priority[q.kind]);
   const value=(fixed?0:20)+(same?40:0)+group*8+(match||q.kind==='missed'||q.kind==='due'?0:3);
   const dueAt=nextReviewAt(this.save.records[q.w.id]);
   if(value<best||(value===best&&dueAt<when)){index=i;best=value;when=dueAt}
  }
  return index<0?undefined:this.queue.splice(index,1)[0];
 }
 private present(job:Job,guided?:true,fresh?:true):Quiz{
  const w=job.w,difficulty=wordDifficulty(w,this.level), prior=this.optionLanes.get(w.id);
  const lanes=[0,1,2].filter(l=>l!==prior), correct=lanes[Math.floor(this.random()*lanes.length)];
  this.optionLanes.set(w.id,correct);this.lastTerm=term(w);this.lastDifficulty=difficulty;
  // The first independent recall deliberately offers Chinese → English even
  // at stage zero. A guided presentation never reveals the English answer
  // and then immediately poses the reverse task on the same gate.
  const wantReverse=!guided&&(job.kind!=='forced'||this.cardOrder.has(w.id))&&!this.previousReverse;
  const ready=wantReverse?this.earlyFoils.get(w.id):undefined;
  const next=ready?{mode:'zh2en' as const,prompt:w.meaning,foils:ready}:
   chooseQuizMode(w,this.save,this.level,this.modal,this.canListen(w),guided,wantReverse,this.vocabularyMode);
  if(!guided)this.earlyFoils.delete(w.id);
  if(!guided)this.previousReverse=next?.mode==='zh2en';
  const candidates=next?.foils?[...next.foils]:pickDistractors(w,this.level,this.foil,this.vocabularyMode);
  if(this.random()<.5)candidates.reverse();
  const options=[0,1,2].map(l=>l===correct?(next?.foils?w.word:w.meaning):candidates.shift()!);
  return {w,correct,options,difficulty,mode:next?.mode??'en2zh',prompt:next?.prompt,
   review:!guided&&!fresh,...(guided?{guided}:{}),...(fresh?{fresh}:{})};
 }
 quiz(segment:number,elapsed?:number):Quiz|undefined{
  if(elapsed===undefined){
   const job=this.take(segment,()=>true);return job?this.present(job):undefined;
  }
  this.gates++;
  // Space repeats out while keeping the first pass in the player's order.
  if(this.gates-this.lastCardRepeat>=3){
   const at=this.cardRepeats.findIndex(q=>q.after<=this.gates&&term(q.w)!==this.lastTerm);
   if(at>=0){
    this.lastCardRepeat=this.gates;
    return this.present({w:this.cardRepeats.splice(at,1)[0].w,earliest:segment,kind:'forced'});
   }
  }
  while(this.cardNext<this.cardFirst.length){
   const card=this.cardFirst[this.cardNext++];
   if(!this.tested.has(card.w.id))return this.present(card);
  }
  let job=this.take(segment,q=>q.kind==='forced'||q.kind==='demo');
  if(job)return this.present(job);
  if(this.gates-this.lastReviewGate>=(this.prodigy?prodigyReviewEvery:reviewEvery)){
   this.refreshDue(segment);
   // Keep one retrieval early after exposure on a brand-new save. Later slots
   // put overdue items ahead of same-session introductory checks.
   job=this.take(segment,q=>term(q.w)!==this.lastTerm,this.lastReviewGate===0);
   if(job){this.lastReviewGate=this.gates;return this.present(job);}
  }
  const w=this.fresh(this.updateCycle(elapsed));
  if(w){
   this.introduce(w,!this.prodigy);
   const job:Job={w,earliest:segment,kind:'first'};
   return this.prodigy?this.present(job,undefined,true):this.present(job,true);
  }
  // A finished deck only serves genuine due or explicitly scheduled cards.
  // Do not pull a future-due item out of its memory interval to fill a gate.
  this.refreshDue(segment);
  job=this.take(segment,()=>true);
  if(job)return this.present(job);
  if(this.prodigy){
   // With no new or due cards, keep the run playable without repeating words
   // the player already answered in this run.
   const candidates=bank(this.level,this.vocabularyMode).filter(v=>!this.tested.has(v.id)&&
    !this.introduced.has(v.id)&&term(v)!==this.lastTerm);
   const next=candidates[Math.floor(this.random()*candidates.length)];
   if(next)return this.present({w:next,earliest:segment,kind:'due'});
  }
 }
 airQuiz(segment:number,elapsed:number):Quiz{
  this.gates++;
  const w=this.fresh(this.updateCycle(elapsed));
  if(w)this.introduce(w);
  const available=bank(this.level,this.vocabularyMode);
  const word=w??available.find(v=>term(v)!==this.lastTerm&&!this.cardOrder.has(v.id))??available[0];
  return {...this.present({w:word,earliest:segment,kind:'first'},true),airborne:true};
 }
 finish(w:Word,yes:boolean,segment:number,guided=false,evidence?:RecallEvidence){
  const carried=!guided&&this.cardOrder.has(w.id);
  this.answered++;logAnswer(w,this.save,yes,Date.now(),guided,evidence,carried);
  if(yes){this.correct++;this.streak++;if(!guided)this.misses.delete(w.id)}
  else{this.streak=0;this.misses.set(w.id,w)}
  if(guided){
   // At most one unaided introduction check, interleaved through the scarce
   // review slots. The fixed tutorial keeps one short demonstration retry.
   const demo=this.training&&this.gates===1;
   if((yes||demo)&&this.introduced.has(w.id)&&!this.tested.has(w.id))
    this.schedule(w,segment+(demo?demoGap:firstGap),demo?'demo':'first');
   return;
  }
  if(carried&&!this.tested.has(w.id))this.cardRepeats.push({w,after:this.gates+(yes?5:3)});
  this.tested.add(w.id);this.queue=this.queue.filter(q=>q.w.id!==w.id);
 }
 wasTested(w:Word){return this.tested.has(w.id)}
 recap(){return [...new Map([...this.misses.values(),...this.learned.values()].map(w=>[w.id,w])).values()].slice(0,3)}
}

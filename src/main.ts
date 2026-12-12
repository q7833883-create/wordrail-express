import {paintFor,paintRarity,ownedPaints,boardBalance,selectedBoardPaint,equipBoardPaint,ticketCount,fusionMaterials,localShop,DRAW_PRICE,FEATHER_PRICE,BOARD_PRICE,FUSION_COUNT,RARITIES,RUN_ITEMS,isBoardPaint,type BoardPaint,type BoardPaintId,type RunItem,type ShopItem} from './board-shop';
import './style.css';
import {accountClient,accountEnabled,githubEnabled,SyncError} from './cloud-account';
import {showLeaderboard} from './leaderboard-view';
import {openAccount} from './account-view';
import {startCloudSaves} from './cloud-save';
import { Runner,runScore,CHASE,WIND_PAD_OFFSET,WIND_PAD_HALF,RAIL_CHALLENGE_BONUS,WIND_CLEAR_BONUS,type Action,type Zone } from './runner';
import { World } from './world';
import { SURF } from './surf';
import {firstDriveCue,firstGateEnd} from './onboarding';
import {PowerRail,pickupBadges,powerHelp,powerIcon,powerLabel} from './power-hud';
import {version as releaseVersion} from '../package.json';
import {graphicsMode} from './graphics-budget';
import {RUNNER_SKINS,runnerSkin} from './world-assets/runner-skins';
import {SEASONS,seasonFor} from './world-assets/seasons';
import {poseReel,quietReel,spellingText,wordRibbonOpacity} from './world-assets/cinematics';
import { type Word } from './words';
import { loadCardExample, examplePieces } from './card-examples';
import { type Level,type VocabularyMode,vocabularyEligible,load,persist,bank,due,highFrequency,Lesson,mix,today,goalOf,streakOf,tally,pickDistractors,random,confusables,wordDifficulty,currentCardPack,newCardPack,seekCard,markCard,pendingCards,removePendingCard,restorePendingCard,finishCardRunWord,cardRunWords,type CardMark,type RecallEvidence } from './study';
import { AudioDeck,type PowerSound } from './audio';
import {cetVoiceWord} from './pronunciation';
import {activateWordEgg,giveWordPower,spellExtra,spellingLineup,SPELL_REST_SECONDS,type Egg} from './word-eggs';
const by=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id)! as T;
const save=load(), app=by('app'),canvas=by<HTMLCanvasElement>('world'), screen=by('screen'),hud=by('hud'), learning=by('learning'), card=by('wordcard'),lanes=by('lanes'), toast=by('toast'), hint=by('runnerhint'), countdown=by('countdown'), powerbox=by('powers'), powerannounce=by('powerannounce'), seasonHud=by('seasonHud'), combo=by('combo'), dailyHud=by('dailyhud');
type Phase='title'|'help'|'words'|'cards'|'run'|'pause'|'count'|'over'|'settings'|'shop'|'leaderboard'|'revive'|'party'|'impact';
const wallFlash=by('wall-flash'),chaseAlert=by('chase-alert');
function updateQuestionClearance(){
 // The HUD and prompt use the same app-relative coordinate space.
 if(!hud.hidden)app.style.setProperty('--hud-bottom',`${hud.offsetTop+hud.offsetHeight}px`);
}
const questionHudObserver=new ResizeObserver(updateQuestionClearance);
questionHudObserver.observe(hud);
questionHudObserver.observe(app);
window.addEventListener('resize',updateQuestionClearance);

let shownSwitches=0,shownWindClears=0,shownWindLaunch=-100;
let surfContact=-100,surfJoint=0;
let shownWall=0,shownPursuit=0,springCueAt=-100;
const letterhud=by('letterhud'),lettersParty=by('letters-party'),impact=by('impact'),railWarning=by('rail-warning');
const eggsUsed=new Set<string>();
let mission:Word|undefined,missionsThisRun=0,lastLetterCount=0,letterDeck:Word[]=[];
let spellReward:Egg|undefined,nextSpellAt=0;
let pendingParty=false,cinematicTime=0,coinPickupPrev=0,grazeAt=-1,delayedSpeech=0,lastRailWarning=-1;
function surfHint(){
 const s=r.surf;
 if(!s||r.z<s.start+10||r.z>=s.end)return '';
 const u=r.z-s.start;
 if(s.active&&s.route==='slow')return s.letterAwarded?'字母已到手 · 沿检修坡下车':'蓝色邻车 · 跑向前方字母';
 if(s.active&&s.route==='red'){
  if(s.target==='slow')return '对准邻车平板 · 落稳再跑';
  if(r.surfTransferOpen)return '留车进隧道  ·  上滑后右滑换车';
  return s.tubePassed?'红车出洞 · 沿前端坡道回主线':'已登红车 · 前方有隧道和邻车';
 }
 if(s.active)return '借风跳向红车平板';
 if(s.departed)return r.elapsed-s.exitAt<1.65?'回到主线 · 前方准备答题':'';
 const next=SURF.pads.find(p=>u<=p+SURF.padLength*.5);
 if(next===undefined)return u<143?'走地面也能通关 · 前方准备答题':'';
 if(u<next-20)return next===SURF.pads[0]?'红白货车从右边超过 · 前方蓝台上车':'还有一次机会 · 找下一个蓝台';
 if(r.targetLane!==2)return '靠右找蓝色风台';
 return r.windSail?'经过蓝色风台 · 风帆自动起跳':u<next-SURF.padLength*.5?'右轨蓝台 · 踩到蓝色再上滑':'现在上滑 · 跳上红车';
}
const PARTY_SECONDS=1.82, CRASH_SECONDS=.88;
let ribbonTail:{start:number;length:number}|undefined;
let phase:Phase='title';
let cloudSaves:ReturnType<typeof startCloudSaves>|undefined;
let world:World|undefined,r:Runner,lesson:Lesson,seed=0,forced:Word[]=[], mode=false, runFromCards=false, began=0, cueTime=0,acc=0,last=performance.now(),frame=0,nextPart=120;
let latestCoins=0, lastMiles=-1, filters='all', bookQuery='', bookPage=0, lastCount=-1;
const powerRail=new PowerRail(powerbox);
const inventory=document.createElement('aside');
inventory.className='run-inventory';inventory.hidden=true;inventory.setAttribute('aria-label','可用道具');
inventory.innerHTML=RUN_ITEMS.map(kind=>`<button type="button" data-item="${kind}">${powerIcon(kind)}<b aria-hidden="true"></b></button>`).join('');
app.append(inventory);
const inventoryButtons=[...inventory.querySelectorAll<HTMLButtonElement>('button')];
let inventorySignature='',nextItemPreparation=0;
const itemActive=(kind:RunItem)=>kind==='feather'?r.featherTicket||r.featherBoostAt>r.featherFoldAt:r.boardRiding;
function updateRunInventory(){
 const visible=phase==='run';
 const feather=visible?ticketCount(save,'feather'):0,board=visible?ticketCount(save,'board'):0;
 const featherStatus=visible?cloudSaves?.runItemStatus('feather'):undefined;
 const boardStatus=visible?cloudSaves?.runItemStatus('board'):undefined;
 const signature=[visible,feather,board,featherStatus,boardStatus,itemActive('feather'),r.boardRiding].join('|');
 if(signature===inventorySignature)return;
 inventorySignature=signature;
 inventory.hidden=!visible||!(feather||board||featherStatus||boardStatus);
 for(const b of inventoryButtons){
  const kind=b.dataset.item as RunItem,isFeather=kind==='feather';
  const status=isFeather?featherStatus:boardStatus,pending=status==='pending';
  const count=Math.max(0,(isFeather?feather:board)+Number(status==='ready')-Number(pending));
  b.hidden=!(count||status);
  b.disabled=pending||itemActive(kind);
  b.setAttribute('aria-busy',String(pending));
  b.setAttribute('aria-label',`使用${powerLabel(kind)}，剩余 ${count}${pending?'，扣除同步中':''}`);
  b.querySelector('b')!.textContent=String(count);
 }
}
for(const button of inventoryButtons)button.onclick=()=>{
 const kind=button.dataset.item as RunItem;
 if(phase!=='run'||button.disabled||r.dead||itemActive(kind))return;
 const cloud=cloudSaves?.signedIn()?cloudSaves:undefined;
 if(cloud?!cloud.useRunItem(kind):localShop(save,`use-${kind}`)!=='used')return;
 if(kind==='feather')r.featherTicket=true;else r.mountBoard();
 deck.click();
 note(kind==='feather'?'风羽票就绪 · 空中再跳':'轨道滑板已启用',1.25,'good');
 if(!cloud)persist(save);
 nextItemPreparation=0;updateRunInventory();
};
const seenPowerHelp=new Set(Array.isArray(save.powerHints)?save.powerHints.filter(k=>typeof k==='string').slice(0,12):[]);
const pendingPowerHelp=new Set<Parameters<typeof powerHelp>[0]>();
const deck=new AudioDeck();deck.setMix(mix(save),save.sound);
const cetVoiceWords=new Map<Level,Set<string>>();
deck.useCETVoices(word=>{
 const level=save.level;
 let names=cetVoiceWords.get(level);
 if(!names){names=new Set(bank(level).map(w=>cetVoiceWord(w.word)));cetVoiceWords.set(level,names)}
 return names.has(cetVoiceWord(word))?level:undefined;
});
const seasonKey='wordrail.departure.v1';
const routeShort=['春 · 草原','夏 · 海岸','秋 · 针叶林','冬 · 雪山'];
const routeLong=['春季草原','夏季海岸','秋季针叶林','冬季雪山'];
let startSeason:0|1|2|3=0, currentSeason=-1, powerAt=-1, powerCue=0;
try{const n=Number(localStorage.getItem(seasonKey));if(n>=0&&n<=3&&Number.isInteger(n))startSeason=n as typeof startSeason}catch{}
let processedZone=-1,wasRolling=false,wasGrounded=true,airSince=0;
// Per-run bookkeeping for the result screen, revive and the coin bank.
let savedExit:{score:number;coins:number;answered:number}|undefined;
let maxStreak=0, reviveUsed=false, banked=false, bestBefore=0, goalHit=false;
const correctThisRun=new Map<string,Word>();
let feedback:{until:number}|undefined;
const active=new Map<number,{zone:Zone;w:Word;quiz?:NonNullable<ReturnType<Lesson['quiz']>>;done:boolean;listen?:{state:'pending'|'ready'|'failed';at:number;again:boolean};commit?:RecallEvidence;target?:number;opened?:number}>();
const html=(x:string)=>x.replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]!));
const mark=`<span class="mark" aria-hidden="true"><img draggable="false" alt="" src="${new URL('../favicon.svg',import.meta.url).href}"></span>`;
const speaker='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 7h3l4-3v10l-4-3H2zM12 6c1 1 1 5 0 6m3-8c2 3 2 7 0 10"/></svg>';
const spokenPhonetic=(w:Word)=>{
 const us=deck.phonetic(w);
 if(deck.usesCETVoice(w)){const ref=w.phonetic||us;return ref?`参考音标 /${ref}/`:''}
 return us?`美音 /${us}/`:w.phonetic?`参考音标 /${w.phonetic}/`:'';
};
const ipa=(w:Word)=>{const label=spokenPhonetic(w);return label?`<small class="ipa">${html(label)}</small>`:''};
const compare=(w:Word)=>{const related=confusables(w,save.level).slice(0,2);return related.length?`<small class="compare">易混对比：${related.map(v=>html(v.word)+'（'+html(v.meaning)+'）').join(' · ')}</small>`:''};
const gear='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
function clearRibbonTail(){
 if(!ribbonTail)return;
 ribbonTail=undefined;
 lettersParty.hidden=true;
 lettersParty.classList.remove('is-fading');
 lettersParty.style.removeProperty('opacity');
}
function set(s:Phase){clearRibbonTail();phase=s;app.dataset.phase=s;hud.hidden=!['run','pause','count'].includes(s);screen.hidden=['run','count','party','impact'].includes(s);if(!['run','count'].includes(s)){learning.hidden=true;hint.hidden=true;powerannounce.hidden=powerbox.hidden=true;combo.hidden=true}countdown.hidden=s!=='count';
 letterhud.hidden=s!=='run'||!mission;lettersParty.hidden=s!=='party';impact.hidden=s!=='impact';railWarning.hidden=true;wallFlash.hidden=true;chaseAlert.hidden=true;
 app.classList.toggle('slowmo',false);syncMusic()}
const studyBank=()=>bank(save.level,save.vocabularyMode);
function countDue(){return studyBank().filter(w=>due(w,save)).length}
function dailyCard(){
 const d=today(save), goal=goalOf(save), p=Math.min(1,d.answered/goal), streak=streakOf(save);
 return `<div class="daily" style="--p:${p.toFixed(3)}"><div class="ring" aria-hidden="true"><b>${d.answered}</b><small>/${goal}</small></div><div class="daily-copy"><strong>${p>=1?'今日目标已达成':'今日目标'}</strong><small>${streak?`连续打卡 <b>${streak}</b> 天`:'达成目标开始连续打卡'} · 金库 <b>${(save.bank??0).toLocaleString('zh-CN')}</b></small></div><button id="settings" class="gear" aria-label="设置">${gear}</button></div>`;
}
function splash(){
 set('title'); frame=0;delete app.dataset.beginner;
 r=new Runner(721041,true);mission=undefined;
 if(world){world.startSeason=startSeason;world.boardPaint=selectedBoardPaint(save);world.chaseEnabled=false;world.reset?.()}
 const list=studyBank(), studied=list.filter(w=>save.records[w.id]?.attempts).length, mastered=list.filter(w=>save.records[w.id]?.stage===4).length;
 const runSaved=savedExit?`<p class="run-saved" role="status">本局已保存 · ${savedExit.score.toLocaleString('zh-CN')} 分 · ${savedExit.coins} 金币 · 作答 ${savedExit.answered} 题</p>`:'';
 const accountEntry=accountEnabled?'<button class="notice-entry" id="account-entry" aria-label="账号登录" aria-haspopup="dialog">登录</button>':'';
 screen.innerHTML=`<div class="terminal"><header class="brand${accountEnabled?' brand-with-account':''}">${mark}<div class="brand-copy"><strong>WORD RUN</strong><small>四季铁路</small></div><span class="brand-actions"><button class="notice-entry" id="notice-entry" aria-haspopup="dialog">公告</button>${accountEntry}</span><span class="service">v${releaseVersion}</span></header><div class="hero"><div class="eyebrow"><i></i> SEASON LINE <b>·</b> 四季长线</div><h1>单词<span>快跑</span></h1><p>沿着四季铁路，跑进单词的答案门。</p></div><div class="dock">${runSaved}${dailyCard()}<div class="legendl"><span>选择词库</span></div><div class="levels">${(['4','6'] as Level[]).map(l=>`<button class="level" data-level="${l}" aria-pressed="${l===save.level}"><b>${l==='4'?'四级':'六级'}</b><span>CET-${l}</span></button>`).join('')}</div><div class="vocab-mode"><span>词汇难度</span><div class="chips" role="group" aria-label="词汇难度（均已去除基础词）">${(['normal','hard'] as VocabularyMode[]).map(m=>`<button data-vocab-mode="${m}" aria-pressed="${m===(save.vocabularyMode??'normal')}">${m==='normal'?'普通':'困难'}</button>`).join('')}</div></div><div class="departures" aria-label="选择出发季节">${SEASONS.map((_,i)=>`<button class="depart" data-depart="${i}" data-season="${i}" aria-pressed="${i===startSeason}">${routeShort[i]}</button>`).join('')}</div><div class="summary"><span>已练 ${studied} / ${list.length}</span><span>掌握 ${mastered}</span><span>待复习 <b>${countDue()}</b></span></div><div class="progress" aria-hidden="true"><i style="width:${(studied/Math.max(1,list.length)*100).toFixed(2)}%"></i><i class="m" style="width:${(mastered/Math.max(1,list.length)*100).toFixed(2)}%"></i></div><div class="launch-actions"><button class="primary" id="study-cards">背单词</button><button class="secondary" id="start">直接开跑</button></div><div class="mini"><button id="book">打开词本</button><button id="how">操作说明</button><button id="demo">试跑线路</button><button id="first-drive">新手试跑</button></div><div class="station-links"><button class="shop-entry" id="station-shop"><span>商店</span><small>金库 ${boardBalance(save)} 金币</small></button><button class="shop-entry" id="leaderboard-entry">排行榜</button></div></div><footer>草原 <i></i> 海岸 <i></i> 针叶林 <i></i> 雪山 <a class="credits-link" href="./credits.html">词库来源与隐私</a></footer></div>`;
 screen.querySelectorAll<HTMLButtonElement>('[data-level]').forEach(b=>b.onclick=()=>{deck.click();save.level=b.dataset.level as Level;persist(save);splash()});
 screen.querySelectorAll<HTMLButtonElement>('[data-vocab-mode]').forEach(b=>b.onclick=()=>{
  const difficulty=b.dataset.vocabMode as VocabularyMode;
  if(difficulty===(save.vocabularyMode??'normal'))return;
  deck.click();save.vocabularyMode=difficulty;persist(save);bookPage=0;splash();
  screen.querySelector<HTMLButtonElement>(`[data-vocab-mode="${difficulty}"]`)?.focus({preventScroll:true});
 });
 screen.querySelectorAll<HTMLButtonElement>('[data-depart]').forEach(b=>b.onclick=()=>{
  deck.click();startSeason=Number(b.dataset.depart) as typeof startSeason;
  try{localStorage.setItem(seasonKey,String(startSeason))}catch{}
  splash();screen.querySelector<HTMLButtonElement>(`[data-depart="${startSeason}"]`)?.focus({preventScroll:true});
 });
 by<HTMLButtonElement>('notice-entry').onclick=openNotice;
 if(accountEnabled){
  const account=by<HTMLButtonElement>('account-entry');
  account.onclick=()=>openAccount(account,accountClient,githubEnabled,()=>{
   savedExit=undefined;
   if(phase!=='title')return;
   splash();by<HTMLButtonElement>('account-entry').focus({preventScroll:true});
  });
 }
 by<HTMLButtonElement>('station-shop').onclick=()=>openShop();
 by<HTMLButtonElement>('study-cards').onclick=()=>openCards();
 by<HTMLButtonElement>('start').onclick=()=>start([],false,undefined,undefined,!save.intro&&save.prodigy!==true);
 by<HTMLButtonElement>('first-drive').onclick=()=>start([],false,undefined,undefined,true);
 by<HTMLButtonElement>('book').onclick=()=>{bookQuery='';bookPage=0;book()};by<HTMLButtonElement>('how').onclick=()=>help(false);
 by<HTMLButtonElement>('demo').onclick=()=>start([],true);
 by<HTMLButtonElement>('settings').onclick=()=>{getAudio();settings(splash)};
 by<HTMLButtonElement>('leaderboard-entry').onclick=()=>{
  set('leaderboard');
  showLeaderboard(screen,splash,()=>{splash();by<HTMLButtonElement>('account-entry')?.click()},()=>cloudSaves?.refresh());
 };
}
function openNotice(){
 const existing=by<HTMLDialogElement>('release-notice');
 if(existing?.open)return;
 const trigger=by<HTMLButtonElement>('notice-entry');
 const dialog=document.createElement('dialog');
 dialog.id='release-notice';dialog.className='release-notice';
 dialog.setAttribute('aria-labelledby','release-notice-title');
 dialog.innerHTML=`<div class="notice-top"><h2 id="release-notice-title">更新日志</h2><form method="dialog"><button type="submit" class="notice-close" aria-label="关闭公告" autofocus>关闭</button></form></div>
 <section class="notice-release" aria-labelledby="notice-latest">
  <h3 id="notice-latest">v${releaseVersion} <span>地狱火与自选合成</span></h3>
  <ul><li>传说滑板「地狱火」可在商店兑换。合成时可以自己选择 10 款同级涂装。</li><li>开跑时预先确认道具库存。火箭背包飞得更高、更久，可以在空中收集金币和答题。</li></ul>
 </section>
 <section class="notice-release" aria-labelledby="notice-items">
  <h3 id="notice-items">v1.16.16 <span>主动道具</span></h3>
  <ul><li>风羽票和滑板改用图标。账号库存确认时仍可继续跑酷和滑动。</li></ul>
 </section>
 <section class="notice-release" aria-labelledby="notice-run-results">
  <h3 id="notice-run-results">v1.16.15 <span>成绩结算与跑道体验</span></h3>
  <ul><li>排行榜按正确率折算后的单局最高分排名，主动返回站台也会保存成绩。</li><li>答题时用大字分列显示三个选项，长答案自动换行。</li><li>穿环踏板下方有可见的弹簧，踩下时会压缩回弹。</li></ul>
 </section>
 <section class="notice-release" aria-labelledby="notice-previous">
  <h3 id="notice-previous">v1.16.14 <span>炫彩涂装与局内道具</span></h3>
  <ul><li>结算分乘以本局正确率。涂装支持四档、十连抽、保底与十合一。</li><li>风羽票和滑板可在跑酷时点按使用，跑道新增推进火箭。</li></ul>
 </section>`;
 dialog.addEventListener('close',()=>{dialog.remove();if(trigger.isConnected)trigger.focus({preventScroll:true});},{once:true});
 screen.append(dialog);dialog.showModal();
}
function paintPreview(p:BoardPaint){
 const c=(n:number)=>'#'+n.toString(16).padStart(6,'0');
 return `<svg aria-hidden="true" viewBox="0 0 112 54">
  <ellipse cx="56" cy="46" rx="48" ry="5" fill="#132f33" opacity=".18"/>
  <g transform="rotate(-11 56 27)">
  ${p.effect==='hellfire'?`<g fill="#ee2831" fill-opacity=".96" stroke="#ffc780" stroke-opacity=".7" stroke-width=".75">
  <path d="M25 29Q15 23 8 12L18 16Q10 10 13 3Q18 10 27 13L25 8Q35 13 39 30Z"/>
  <path d="M24 32Q17 39 19 48L23 43Q24 49 30 50L29 45Q37 44 42 33Z"/>
  <path fill="#ff9d14" d="M34 27L15 16L24 19L17 8L30 17ZM37 31L22 43L25 34Z"/>
  <path fill="#fff2ab" d="M36 26L22 16L28 24L17 21Z"/></g>`:''}
  <path d="M10 23Q4 27 11 33L91 39Q102 40 106 31L99 29L19 22Z" fill="${c(p.deck)}"/>
  <path d="M12 23Q14 16 25 16L93 23Q104 25 104 31Q102 34 92 34L20 28Z" fill="${c(p.ply)}"/>
  <path d="M16 22Q19 17 27 18L90 24Q99 25 101 29Q98 32 92 32L22 26Z" fill="${c(p.grip)}"/>
  <path d="M29 19l-5 7m61-1-5 7" stroke="${c(p.cream)}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M53 22l-8 6m13-5-9 5" stroke="${c(p.accent)}" stroke-width="2" stroke-linecap="round"/>
  ${p.tier===1?`<path d="M31 22l46 4m-45-1 44 4" stroke="${c(p.accent)}" stroke-width="1.3"/>`:
   p.tier===2?`<path d="M41 20l-4 8m11-8-4 8m11-7-4 8m11-7-4 8m11-7-4 8m11-7-4 8" stroke="#b18aff" stroke-width="1.2"/><path d="M31 25l52 4" stroke="#75e4fd" stroke-width="1"/>`:
   p.effect==='hellfire'?`<path d="M18 26l19 2 8-6 8 7 9-6 7 5 12-4 12 1M44 22l-4-4m21 5 3-5m5 10 4 5" fill="none" stroke="#ff702d" stroke-width="3" stroke-linejoin="round"/><path d="M34 28l11-6 8 7 9-6 7 5 12-4" fill="none" stroke="#ffe0a1" stroke-width="1" stroke-linejoin="round"/>`:
   p.tier===3?`<path d="M57 19l2 5 6 1-6 2-2 5-2-5-6-2 6-1Z" fill="#ffe28c"/>`:''}
  <path d="M13 30L93 36M32 19l5 3-6 3m44-1-5 3 5 3" stroke="${c(p.cream)}" stroke-width="1.35" fill="none"/>
  <circle cx="24" cy="36" r="6" fill="${c(p.tire)}"/><circle cx="24" cy="36" r="2.8" fill="${c(p.hub)}"/>
  <circle cx="87" cy="42" r="6" fill="${c(p.tire)}"/><circle cx="87" cy="42" r="2.8" fill="${c(p.hub)}"/>
  </g></svg>`;
}
let shopBusy=false,shopMessage='',shopSignature='';
const openRanks=new Set([0]);
const shopBalance=()=>[boardBalance(save),ticketCount(save,'feather'),ticketCount(save,'board'),save.epicMisses,save.legendMisses,selectedBoardPaint(save),...ownedPaints(save)].join('|');
function openShop(message=''){
 set('shop');
 shopMessage=message;shopSignature=shopBalance();
 const current=selectedBoardPaint(save),balance=boardBalance(save);
 const collection=ownedPaints(save).reverse(),groups=RARITIES.map((_,rank)=>collection.filter(id=>paintRarity(id)===rank));
 screen.innerHTML=`<section class="panel shop-panel" aria-labelledby="shop-title">
  <header class="shop-heading"><button class="notice-close" id="shop-back">返回站台</button><h2 id="shop-title">商店</h2><div class="shop-wallet"><span>${balance.toLocaleString('zh-CN')} 金币</span><button type="button" class="notice-close" id="shop-exchange">兑换</button></div></header>
  <section class="shop-draw">
   <div class="shop-draw-art" aria-hidden="true">${paintPreview(paintFor(current))}<i class="shop-spectrum"></i></div>
   <div class="shop-draw-copy"><h3>随机涂装</h3>
   <p>普通 · 勇者 · 史诗 · 传说</p><p>最多再抽 ${10-(save.epicMisses??0)} 次出史诗或以上，${40-(save.legendMisses??0)} 次出传说</p>
   <div class="shop-draw-actions"><button class="shop-draw-button" id="shop-draw"${balance<DRAW_PRICE?' disabled':''}>单抽 <span>${DRAW_PRICE} 金币</span></button>
   <button class="shop-draw-button" id="shop-draw10"${balance<DRAW_PRICE*10?' disabled':''}>十连抽 <span>${DRAW_PRICE*10} 金币</span></button></div>
   <details><summary>查看抽取概率</summary><p>普通 65% · 勇者 25% · 史诗 8% · 传说 2%。达到保底时按对应等级发放。</p></details></div>
  </section>
  ${RUN_ITEMS.map(kind=>{
   const label=powerLabel(kind),price=kind==='feather'?FEATHER_PRICE:BOARD_PRICE;
   return `<section class="shop-ticket"><div class="shop-ticket-icon" data-item="${kind}" aria-hidden="true">${powerIcon(kind)}</div>
   <div><h3>${label}</h3><p>库存 ${ticketCount(save,kind)} · 跑酷时点右侧道具栏使用</p></div>
   <button class="notice-close" data-purchase="${kind}"${balance<price?' disabled':''}>购买${label} · ${price} 金币</button></section>`;
  }).join('')}
  <p class="shop-response" role="status">${html(message)}</p>
  <h3 class="shop-collection-title">我的涂装 <small>${collection.length} 款</small></h3>
  <details class="shop-fusion"><summary>合成涂装</summary><p>消耗 ${FUSION_COUNT} 款同级涂装，生成 1 款高一级涂装。</p>
  <div>${[0,1,2].map(n=>`<button class="notice-close" data-fuse="${n}"${fusionMaterials(save,n).length<FUSION_COUNT?' disabled':''}>${RARITIES[n]} → ${RARITIES[n+1]}</button>`).join('')}</div></details>
  ${groups.map((group,rank)=>`<details class="shop-rank" data-rarity="${rank}"${openRanks.has(rank)?' open':''}>
   <summary>${RARITIES[rank]} <small>${group.length} 款</small></summary><div class="shop-grid"></div>
   <button class="notice-close shop-more" hidden>显示更多</button></details>`).join('')}
 </section>`;
 by<HTMLButtonElement>('shop-back').onclick=()=>{splash();by<HTMLButtonElement>('station-shop').focus({preventScroll:true})};
 for(const section of screen.querySelectorAll<HTMLDetailsElement>('.shop-rank')){
  const rank=Number(section.dataset.rarity),group=groups[rank],grid=section.querySelector('.shop-grid')!;
  const more=section.querySelector<HTMLButtonElement>('.shop-more')!;
  let shown=0;
  function appendGroup(){
   if(!group.length){grid.innerHTML='<p>暂无涂装</p>';return}
   grid.insertAdjacentHTML('beforeend',group.slice(shown,shown+12).map(id=>{
    const p=paintFor(id),equipped=id===current;
    return `<article class="shop-item${equipped?' selected':''}" data-rarity="${rank}">${paintPreview(p)}<h3>${p.name}</h3>
     <button data-board-paint="${id}"${equipped?' disabled':''}>${equipped?'装备中':'装备'}</button></article>`;
   }).join(''));
   shown+=12;more.hidden=shown>=group.length;
  }
  section.ontoggle=()=>{
   if(section.open){openRanks.add(rank);if(!shown)appendGroup()}else openRanks.delete(rank);
  };
  more.onclick=appendGroup;
  grid.addEventListener('click',event=>{
   const button=(event.target as HTMLElement).closest<HTMLButtonElement>('[data-board-paint]');
   if(!shopBusy&&button&&equipBoardPaint(save,button.dataset.boardPaint)){
    persist(save);if(world)world.boardPaint=selectedBoardPaint(save);
    openShop(`已装备「${paintFor(selectedBoardPaint(save)).name}」`);
   }
  });
  if(section.open)appendGroup();
 }
 by<HTMLButtonElement>('shop-draw').onclick=()=>confirmShop('draw');
 by<HTMLButtonElement>('shop-draw10').onclick=()=>confirmShop('draw10');
 by<HTMLButtonElement>('shop-exchange').onclick=openExchange;
 for(const button of screen.querySelectorAll<HTMLButtonElement>('[data-purchase]'))button.onclick=()=>confirmShop(button.dataset.purchase as ShopItem);
 for(const button of screen.querySelectorAll<HTMLButtonElement>('[data-fuse]'))button.onclick=()=>chooseFusion(Number(button.dataset.fuse));
}
function confirmShop(item:ShopItem){
 const draw=item.startsWith('draw');
 const label=draw?(item==='draw10'?'十连抽涂装':'抽一次滑板涂装'):(item==='board'?'购买轨道滑板':'购买风羽票');
 const price=item==='draw10'?DRAW_PRICE*10:draw?DRAW_PRICE:item==='board'?BOARD_PRICE:FEATHER_PRICE;
 const dialog=document.createElement('dialog');
 dialog.className='shop-modal';
 dialog.setAttribute('aria-label',draw?'确认抽取涂装':'确认购买');
 dialog.innerHTML=`<form method="dialog"><h3>${label}</h3><p>花费 ${price} 金币</p>
 <div class="shop-modal-actions"><button value="cancel" class="notice-close" autofocus>取消</button>
 <button value="confirm" class="notice-close shop-modal-primary">${draw?'确认抽取':'确认购买'}</button></div></form>`;
 dialog.addEventListener('close',()=>{dialog.remove();if(dialog.returnValue==='confirm')void runShopAction(item)},{once:true});
 screen.append(dialog);dialog.showModal();
}
function chooseFusion(rank:number){
 const options=fusionMaterials(save,rank);
 if(options.length<FUSION_COUNT)return;
 const selected=new Set<BoardPaintId>(),dialog=document.createElement('dialog');
 dialog.className='shop-modal fusion-picker';
 dialog.setAttribute('aria-label','选择合成材料');
 dialog.innerHTML=`<form method="dialog"><h3>${RARITIES[rank]} → ${RARITIES[rank+1]}</h3>
 <p>选择要消耗的 ${FUSION_COUNT} 款涂装</p><p class="fusion-count" role="status"></p>
 <div class="fusion-options">${options.map(id=>{
  const paint=paintFor(id);
  return `<button type="button" data-material="${id}" aria-pressed="false"><i style="background:#${paint.deck.toString(16).padStart(6,'0')}"></i>${paint.name}</button>`;
 }).join('')}</div>
 <div class="shop-modal-actions"><button value="cancel" class="notice-close" autofocus>取消</button>
 <button value="confirm" class="notice-close shop-modal-primary" disabled>确认合成</button></div></form>`;
 const choices=[...dialog.querySelectorAll<HTMLButtonElement>('[data-material]')];
 const submit=dialog.querySelector<HTMLButtonElement>('[value=confirm]')!,count=dialog.querySelector('.fusion-count')!;
 function update(){
  count.textContent=`已选 ${selected.size} / ${FUSION_COUNT}`;
  submit.disabled=selected.size!==FUSION_COUNT;
  for(const button of choices){
   const chosen=selected.has(button.dataset.material as BoardPaintId);
   button.setAttribute('aria-pressed',String(chosen));
   button.disabled=!chosen&&selected.size===FUSION_COUNT;
  }
 }
 for(const button of choices)button.onclick=()=>{
  const id=button.dataset.material as BoardPaintId;
  if(!selected.delete(id)&&selected.size<FUSION_COUNT)selected.add(id);
  update();
 };
 dialog.addEventListener('close',()=>{
  dialog.remove();
  if(dialog.returnValue==='confirm'&&selected.size===FUSION_COUNT)void runShopAction(`fuse-${rank}` as ShopItem,[...selected]);
 },{once:true});
 update();screen.append(dialog);dialog.showModal();
}
function openExchange(){
 const dialog=document.createElement('dialog'),signedIn=!!cloudSaves?.signedIn();
 dialog.className='shop-modal shop-exchange';
 dialog.setAttribute('aria-label','兑换滑板');
 dialog.innerHTML=`<form><h3>兑换滑板</h3><div class="exchange-preview">${paintPreview(paintFor('hellfire'))}<b>地狱火 · 传说</b></div>
 ${signedIn?'<label>兑换码<input type="text" name="code" maxlength="24" required autocomplete="off" autocapitalize="off" spellcheck="false" autofocus></label>':'<p>登录邮箱账号后兑换，收藏会同步到同账号的设备。</p>'}
 <p role="status"></p><div class="shop-modal-actions"><button type="button" class="notice-close" data-close>取消</button>
 ${signedIn?'<button class="notice-close shop-modal-primary">确认兑换</button>':accountEnabled?'<button class="notice-close shop-modal-primary">登录</button>':''}</div></form>`;
 const form=dialog.querySelector('form')!,status=dialog.querySelector('[role=status]')!;
 const close=dialog.querySelector<HTMLButtonElement>('[data-close]')!;
 const submit=dialog.querySelector<HTMLButtonElement>('button:not([type])');
 close.onclick=()=>dialog.close();
 dialog.addEventListener('cancel',e=>{if(shopBusy)e.preventDefault()});
 dialog.addEventListener('close',()=>dialog.remove(),{once:true});
 form.onsubmit=async e=>{
  e.preventDefault();
  if(shopBusy)return;
  if(!signedIn){dialog.close();splash();by<HTMLButtonElement>('account-entry')?.click();return}
  if(!cloudSaves?.signedIn()){status.textContent='登录已失效，请重新登录。';return}
  const code=String(new FormData(form).get('code')??'').trim();
  shopBusy=true;close.disabled=true;if(submit)submit.disabled=true;status.textContent='正在兑换…';
  try{
   const result=await cloudSaves.shop('redeem-hellfire',undefined,code);
   if(result==='draw:hellfire'||result==='collected'){
    dialog.close();openRanks.add(3);openShop(result==='collected'?'你已拥有「地狱火」。':'已兑换「地狱火」。');
    if(result==='draw:hellfire')revealPaint(['hellfire']);
   }else status.textContent='暂时无法兑换，请重试。';
  }catch(error){
   status.textContent=error instanceof SyncError&&[400,422].includes(error.status)?'兑换码不正确。':
    error instanceof SyncError&&error.status===429?'尝试过于频繁，请稍后再试。':'暂时无法兑换，请检查网络后重试。';
  }finally{shopBusy=false;close.disabled=false;if(submit)submit.disabled=false}
 };
 screen.append(dialog);dialog.showModal();
}
function revealPaint(ids:BoardPaintId[]){
 const featured=ids.reduce((a,b)=>paintRarity(b)>paintRarity(a)?b:a);
 const p=paintFor(featured),dialog=document.createElement('dialog');
 const single=ids.length===1;
 dialog.className='shop-modal shop-reveal';
 dialog.dataset.prize=String(paintRarity(featured));
 const showPrize=()=>{
  if(!dialog.open)return;
  dialog.setAttribute('aria-label',single?`获得${p.name}`:'十连抽结果');
  dialog.innerHTML=`<form method="dialog">${single?`<div class="shop-reveal-art" aria-hidden="true"><div class="reveal-beams"></div>
 ${paintPreview(p)}<div class="reveal-sparks">${Array.from({length:16},(_,i)=>
  `<i style="--spin:${i*22.5}deg;--travel:${64+i%4*16}px;--spark:${[45,174,198,267,318][i%5]};--wait:${i%4*23}ms"></i>`).join('')}</div></div>
 <div class="shop-reveal-copy" data-rarity="${paintRarity(featured)}"><p>获得新涂装</p><h3>${p.name}</h3><small>${RARITIES[paintRarity(featured)]}</small></div>`
 :`<div class="shop-reveal-copy"><h3>十连抽结果</h3></div><ul class="shop-roll-results">${ids.map(id=>{
  const paint=paintFor(id),rarity=paintRarity(id);
  return `<li data-rarity="${rarity}"><div class="shop-roll-preview">${paintPreview(paint)}</div><b>${paint.name}</b><span>${RARITIES[rarity]}</span></li>`;
 }).join('')}</ul>`}
 <div class="shop-modal-actions"><button class="notice-close" value="close">收下</button>
 <button class="notice-close shop-modal-primary" value="equip" autofocus>${single?'立即装备':'装备最高稀有度'}</button></div></form>`;
  dialog.querySelector<HTMLButtonElement>('[autofocus]')?.focus();
  deck.goal();
 };
 let openingTimer:ReturnType<typeof setTimeout>|undefined;
 dialog.addEventListener('close',()=>{
  clearTimeout(openingTimer);
  dialog.remove();
  if(dialog.returnValue==='equip'&&equipBoardPaint(save,featured)){
   persist(save);if(world)world.boardPaint=featured;
   openShop(`已装备「${p.name}」`);
  }
 },{once:true});
 dialog.setAttribute('aria-label','正在揭晓涂装');
 screen.append(dialog);dialog.showModal();
 if(reduced()){showPrize();return;}
 dialog.innerHTML='<div class="shop-draw-opening"><i aria-hidden="true"></i><span role="status">正在揭晓涂装</span></div>';
 const finishOpening=()=>{clearTimeout(openingTimer);showPrize();};
 dialog.querySelector('i')?.addEventListener('animationend',finishOpening,{once:true});
 openingTimer=setTimeout(finishOpening,1050);
}
async function runShopAction(item:ShopItem,materials?:BoardPaintId[]){
 if(shopBusy||phase!=='shop')return;
 shopBusy=true;
 screen.querySelectorAll<HTMLButtonElement>('button').forEach(b=>b.disabled=true);
 const status=screen.querySelector('.shop-response');
 if(status)status.textContent='正在确认…';
 getAudio();
 try{
  const result=cloudSaves?.signedIn()?await cloudSaves.shop(item,materials):localShop(save,item,materials);
  persist(save);
  if(phase!=='shop')return;
  const paints=result?.startsWith('draw:')?result.slice(5).split(',').filter(isBoardPaint):[];
  openShop(paints.length?'':result==='redeemed'?(item==='board'?'已购买 1 个轨道滑板。':'已购买 1 张风羽票。'):
   result==='insufficient'?'金币不足。':result==='full'?'道具库存已满。':result==='no_materials'?'这 10 款涂装已不可用，请重新确认。':
   result==='no_ticket'?'没有可用的风羽票。':result==='collected'?'涂装已集齐。':'暂时无法确认，请重试。');
  if(paints.length)revealPaint(paints);
 }catch{if(phase==='shop')openShop('暂时无法确认，请联网后重试。')}
 finally{shopBusy=false}
}
function help(first:boolean){set('help');screen.innerHTML=`<div class="panel"><div class="eyebrow">BRIEFING</div><h2>上车前看一眼</h2><div class="guide"><p><b>← →</b><span>左右滑：换道<br><small>键盘 ← → / A D；撞边不出局，但老师会追近</small></span></p><p><b>↑ ↓</b><span>上滑跳、下滑前滚翻<br><small>键盘 ↑ ↓ / W S，空中下滑先速降再翻滚</small></span></p><p><b>门</b><span>读轨道上的词，踩线提交<br><small>英文选中文、中文选英文；复习还有听音和语境题</small></span></p><p><b>＋</b><span>弹簧鞋跳得更高；轨道滑板挡一次撞击，下滑屈膝过横杆<br><small>风羽票：空中再跳后滑翔，下滑结束</small></span></p><p><b>闸</b><span>沿绿色连杆找踏板<br><small>在同一轨道向下滑，翻滚压板收起前方矮栏</small></span></p><p><b>风</b><span>跳起后在弹簧垫上方下滑，反弹穿环<br><small>风帆经过机关垫会自动起飞；列车冲浪仍在蓝台上起跳</small></span></p><p><b>A</b><span>收集字母，拼出奖金单词<br><small>试跑也可跳上邻车收集字母；迎面列车亮灯时及时换道</small></span></p><p><b>♥</b><span>撞车后可用单词复活一次<br><small>被老师抓住也能复活：连续答对 3 个词</small></span></p></div><button id="go" class="primary">${first?'知道了，开跑':'返回站台'}</button>${first?'<button id="skip" class="text-btn">跳过教学</button>':''}</div>`;const go=()=>{save.intro=true;persist(save);first?start():splash()};by<HTMLButtonElement>('go').onclick=go;if(first)by<HTMLButtonElement>('skip').onclick=go}
function getAudio(){deck.setMix(mix(save),save.sound);deck.unlock()}
function syncMusic(){deck.playMusic(save.sound&&phase==='run')}
// ---------------------------------------------------------------- settings
function settings(back:()=>void){
 set('settings');
 const m=mix(save), goal=goalOf(save), software=world?.backend==='canvas', graphics=graphicsMode(save.graphics,!software);
 const slider=(k:'music'|'sfx'|'voice',label:string)=>`<label class="slider"><span>${label}</span><input type="range" min="0" max="100" step="5" data-mix="${k}" value="${Math.round(m[k]*100)}" aria-label="${label}音量"><output>${Math.round(m[k]*100)}</output></label>`;
 const updates=import.meta.env.MODE==='android'&&location.origin==='https://appassets.androidplatform.net'
  ?`<div class="update-row"><small>当前版本 v${releaseVersion}</small><a href="/settings/check-update">检查更新</a></div>`:'';
 const prodigy=`<label class="switch"><input type="checkbox" id="prodigy-mode" aria-describedby="prodigy-note"${save.prodigy===true?' checked':''}>神童模式</label>
 <p class="quality-note" id="prodigy-note">直接出题，优先练新词。下一局生效。</p>`;
 screen.innerHTML=`<div class="panel settings"><div class="eyebrow">SETTINGS</div><h2>设置</h2>${prodigy}<button class="secondary" id="master" aria-pressed="${save.sound}">声音总开关 · ${save.sound?'开启':'关闭'}</button><div class="sliders"${save.sound?'':' data-off'}>${slider('music','音乐')}${slider('sfx','音效')}${slider('voice','发音')}</div><label class="switch"><input type="checkbox" id="autospeak" ${m.autoSpeak?'checked':''}><span>新词出现时自动朗读</span></label><div class="legendl"><span>画面模式</span><small>卡顿时可选流畅优先</small></div><div class="chips quality-picks" aria-label="画面模式"><button data-graphics="auto" aria-pressed="${graphics==='auto'}">自动</button><button data-graphics="smooth" aria-pressed="${graphics==='smooth'}">流畅优先</button><button data-graphics="cinema" aria-pressed="${graphics==='cinema'}"${software?' disabled':''}>电影 · 4K</button></div><p class="quality-note">${software?'当前使用兼容渲染，电影 4K 档不可用。':'WebGL 最高 4K，视屏幕比例和性能；持续掉帧会自动回落。'}</p><div class="legendl"><span>每日目标（作答题数）</span><small>达成后连续打卡 +1</small></div><div class="chips goal">${[15,30,50,80].map(n=>`<button data-goal="${n}" aria-pressed="${n===goal}">${n} 题</button>`).join('')}</div>${updates}<button class="primary" id="done">完成</button></div>`;
 const commit=()=>{persist(save);deck.setMix(mix(save),save.sound)};
 if(world?.hasRunnerAvatar){
  const label=document.createElement('label'),select=document.createElement('select');
  label.className='switch';label.textContent='角色皮肤';
  for(const skin of Object.values(RUNNER_SKINS))select.add(new Option(`${skin.name} · ${skin.rarity}`,skin.id));
  select.value=runnerSkin(save.runnerSkin);
  select.onchange=()=>{save.runnerSkin=runnerSkin(select.value);world?.setRunnerSkin(save.runnerSkin);commit()};
  label.append(select);by('done').before(label);
 }
 screen.querySelectorAll<HTMLInputElement>('[data-mix]').forEach(input=>{
  input.oninput=()=>{const k=input.dataset.mix as 'music'|'sfx'|'voice';save.mix={...mix(save),[k]:Number(input.value)/100};(input.nextElementSibling as HTMLOutputElement).value=input.value;commit()};
  input.onchange=()=>{const k=input.dataset.mix;if(k==='sfx'){deck.unlock();deck.coin(performance.now()/1000)}else if(k==='voice'){deck.unlock();deck.speak(bank(save.level).find(w=>w.word==='maintain')??bank(save.level)[0],'manual')}};
 });
 by<HTMLInputElement>('autospeak').onchange=e=>{save.mix={...mix(save),autoSpeak:(e.target as HTMLInputElement).checked};commit()};
 by<HTMLInputElement>('prodigy-mode').onchange=e=>{save.prodigy=(e.target as HTMLInputElement).checked;persist(save)};
 by<HTMLButtonElement>('master').onclick=()=>{save.sound=!save.sound;commit();if(save.sound)getAudio();settings(back)};
 screen.querySelectorAll<HTMLButtonElement>('[data-goal]').forEach(b=>b.onclick=()=>{save.goal=Number(b.dataset.goal);cloudSaves?.goal(save.goal);commit();deck.click();screen.querySelectorAll('[data-goal]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 screen.querySelectorAll<HTMLButtonElement>('[data-graphics]').forEach(b=>b.onclick=()=>{
  save.graphics=graphicsMode(b.dataset.graphics);persist(save);world?.setGraphicsMode(save.graphics);deck.click();
  screen.querySelectorAll<HTMLButtonElement>('[data-graphics]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 });
 by<HTMLButtonElement>('done').onclick=()=>{deck.click();back()};
 settingsBack=back;
}
let settingsBack:(()=>void)|undefined;
// ---------------------------------------------------------------- run
function start(words:Word[]=[], training=false, qaSeed?:number, qaMission?:Word,beginner=false,fromCards=false){
 if(!world){set('help');screen.innerHTML='<div class="panel"><h2>这个浏览器未能启用 3D</h2><p>请用支持 WebGL 2 的新版浏览器打开，或在浏览器设置中启用硬件加速。</p><button class="primary" id="back">返回</button></div>';by<HTMLButtonElement>('back').onclick=splash;return}
 savedExit=undefined;nextItemPreparation=0;getAudio();deck.hush();listenScope=undefined;forced=words;mode=training;runFromCards=fromCards;
 seed=qaSeed??(training?721041:crypto.getRandomValues(new Uint32Array(1))[0]);r=new Runner(seed,training,training&&qaSeed===undefined,beginner);app.dataset.beginner=r.beginner?'true':'false';lesson=new Lesson(save,save.level,seed,forced,training&&forced.length===0,w=>save.sound&&mix(save).voice>0&&deck.hasRecording(w),fromCards,save.prodigy===true&&!training&&!beginner);
 world.startSeason=startSeason;world.chaseEnabled=true;world.reset?.();active.clear();processedZone=-1;displayId=-1;displayPreview=false;acc=0;last=performance.now();latestCoins=0;lastMiles=-1;nextPart=120;cueTime=0;
 shownSwitches=0;shownWindClears=0;shownWindLaunch=-100;surfContact=-100;surfJoint=0;
 currentSeason=-1;powerAt=-1;powerCue=0;pendingPowerHelp.clear();powerRail.reset();wasRolling=false;wasGrounded=true;powerbox.hidden=powerannounce.hidden=true;updateRouteHUD();
 eggsUsed.clear();shownWall=0;shownPursuit=0;springCueAt=-100;missionsThisRun=0;coinPickupPrev=0;grazeAt=-1;lastRailWarning=-1;cinematicTime=0;delayedSpeech=0;
 const recentTerms=new Set(Array.isArray(save.spellingRecent)?save.spellingRecent.slice(0,12):[]);
 const routeWords=studyBank().filter(w=>!recentTerms.has(w.word.toLowerCase()));
 const difficult=routeWords.filter(w=>/^[a-z]{5,10}$/i.test(w.word)&&/^(n|v|adj|adv)\./.test(w.pos)&&!spellExtra(w.id)&&wordDifficulty(w,save.level)==='hard');
 const worthReview=difficult.filter(w=>due(w,save)).sort((a,b)=>Number(!!save.records[b.id]?.missed)-Number(!!save.records[a.id]?.missed));
 // Common exam words are preferred, with a rotating sample from the wider
 // deck so the bonus words aren't the same few in every run.
 const rnd=random(seed^0x11e77e2),front=difficult.slice(0,160),sample=difficult.slice(160).filter(()=>rnd()<.025).slice(0,95);
 letterDeck=qaMission?[qaMission]:spellingLineup(routeWords,[...front,...sample],rnd,worthReview);
 nextSpellAt=0;spellReward=undefined;
 if(r.beginner){mission=undefined;lastLetterCount=0;pendingParty=false;world.missionLetters='';updateLetters()}else nextMission();
 maxStreak=0;reviveUsed=false;banked=false;bestBefore=save.best;feedback=undefined;goalHit=today(save).answered>=goalOf(save);card.hidden=false;
 correctThisRun.clear();
 toast.hidden=learning.hidden=hint.hidden=true;by('coins').textContent='0';by('distance').innerHTML='0 <span>m</span>';set('run');deck.tick(0);updateCombo();updateDaily();
 if(r.beginner)openingCue('move');
}
function note(message:string,duration:number,theme=''){toast.textContent=message;toast.dataset.theme=theme;toast.hidden=false;cueTime=r.elapsed+duration}
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function pop(el:Element|null|undefined,frames:Keyframe[],duration=380){if(!el||reduced())return;el.getAnimations?.().forEach(a=>a.cancel());el.animate?.(frames,{duration,easing:'cubic-bezier(.2,.8,.25,1)'})}
function celebrate(actual:number,word:Word,egg?:Egg){
 const streak=lesson.streak;
 const amount=(6+2*Math.min(5,streak-1)+(streak%3===0?4:0))*(r.doubleUntil>r.elapsed?2:1);
 r.coins+=amount;r.spawnReward(actual,3);
 world?.reward(r,streak);
 deck.yes(streak);if(egg)deck.power(egg.kind);
 if(save.sound&&!reduced()&&navigator.vibrate){try{navigator.vibrate(streak>=3?[18,24,22]:18)}catch{/* optional haptic */}}
 toast.dataset.theme='good';toast.innerHTML=`<small>${streak>=2?'连续答对 ×'+streak:'答对！'}</small><b>+${amount} 金币</b><small class="answer-gloss">${html(word.word)} ＝ ${html(word.meaning)}</small>${egg?`<small class="egg-perk">${html(egg.label)}</small>`:''}`;
 toast.hidden=false;cueTime=r.elapsed+1.85;
 pop(toast,[{opacity:0,scale:'.78'},{opacity:1,scale:'1.07',offset:.38},{opacity:1,scale:'1'}],320);
 pop(by('coins').closest('.meter'),[{scale:'1',backgroundColor:'#06282d'},{scale:'1.16',backgroundColor:'#795528',offset:.32},{scale:'1',backgroundColor:'#06282d'}],420);
}
function updateCombo(){
 const s=lesson?.streak??0;
 if(s<2||!['run','count'].includes(phase)){combo.hidden=true;return}
 const tier=s>=10?3:s>=5?2:s>=3?1:0;
 combo.hidden=false;combo.dataset.tier=String(tier);
 combo.innerHTML=`<small>${tier>=2?'手感火热':'连对'}</small><b>×${s}</b>`;
 pop(combo,[{scale:'1.3'},{scale:'1'}],300);
}
function updateDaily(){
 const d=today(save),goal=goalOf(save);
 dailyHud.style.setProperty('--p',String(Math.min(1,d.answered/goal)));
 dailyHud.textContent=d.answered>=goal?`今日 ${d.answered} ✓`:`今日 ${d.answered}/${goal}`;
 dailyHud.dataset.done=String(d.answered>=goal);
}
function answered(w:Word,correct:boolean,fresh:boolean){
 if(correct)correctThisRun.set(w.id,w);else correctThisRun.delete(w.id);
 if(correct)r.grantStudyPrize(lesson.correct);
 if(correct)maxStreak=Math.max(maxStreak,lesson.streak);
 const reached=tally(save,correct,fresh);
 cloudSaves?.answer(today(save).day,correct,fresh);
 updateCombo();updateDaily();
 if(reached&&!goalHit){goalHit=true;setTimeout(()=>{if(phase!=='run')return;powerannounce.dataset.theme='goal';powerannounce.textContent=`今日目标达成 · 连续打卡 ${streakOf(save)} 天`;powerannounce.hidden=false;powerCue=r.elapsed+2.4;deck.goal()},700)}
 return w;
}
function showEvent(e:typeof active extends Map<number,infer V>?V:never,announce=true,preview=false){
 clearRibbonTail();learning.hidden=false;card.hidden=false;card.className=preview?'teach quick-teach':e.quiz?'question':'teach';
 const autoSpeak=mix(save).autoSpeak, quiz=e.quiz, m=quiz?.mode;
 const audio=m==='audio2zh', reversed=m==='zh2en'||m==='cloze';
 const wave='<span class="listening-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
 const title=audio?wave+'听词选义':reversed?html(quiz?.prompt??''):'';
 const target=e.w.question??e.w.word;
 const step=!lesson.prodigy&&(save.records[e.w.id]?.lapse??0)>=3&&!audio;
 if(world)world.gateOptions=preview||!quiz?null:quiz.options;
 if(preview){
  const guided=!!quiz?.guided, first=r.beginner&&e.zone.id===0;
  card.innerHTML=guided?`<small>速记 · 先看一眼</small><b>${html(e.w.word)} <em>${html(e.w.meaning)}</em></b>${first?'':ipa(e.w)}`
   :`<small>复习 · 先看一眼</small><b>${audio||reversed?title:html(target)}</b>`;
  lanes.innerHTML='';if(announce&&guided&&autoSpeak)deck.speak(e.w);return;
 }
 if(quiz){
  const idx=target.toLowerCase().indexOf(e.w.word.toLowerCase());
  const spell=idx<0?html(target):html(target.slice(0,idx))+'<em>'+html(target.slice(idx,idx+e.w.word.length))+'</em>'+html(target.slice(idx+e.w.word.length));
  const heading=r.beginner&&e.zone.id===0?'跑进答案那条轨':m==='cloze'?'语境填空':m==='zh2en'?'中文选英文':audio?'听音选中文':quiz.review?'复习 · 踩线':'踩线选词';
  const context=quiz.airborne||m==='cloze'?`<span>${html(e.w.meaning)}</span>`:step&&!reversed&&e.w.cue!==target?`<span>重点巩固 · ${html(e.w.cue)}</span>`:'';
  card.innerHTML=`<small>${quiz.airborne?'空中新词 · 跟着金币选释义':r.beginner&&e.zone.id===0?heading:heading+' · '+html(e.w.pos)+(quiz.difficulty==='hard'?' · 进阶词':'')}</small><b>${quiz.airborne?html(e.w.word):audio||reversed?title:spell}</b>${context}${audio&&!lesson.prodigy?`<span class="initial" hidden>${html(e.w.word[0])}…</span>`:''}<div class="timer"><i></i></div>`;
  if(quiz.airborne&&announce&&autoSpeak)deck.speak(e.w);
  lanes.innerHTML=quiz.options.map((option,i)=>`<button type="button" class="lane-tag" data-lane="${i}" aria-pressed="${i===r.targetLane}"><small>${["左轨","中轨","右轨"][i]}</small><span>${html(option)}</span></button>`).join('');
 }else{
  card.innerHTML=`<small>${highFrequency(e.w,save.level)?'高频词 · NEW WORD':'新词亮相 · NEW WORD'}</small><b>${html(e.w.word)} <em>${html(e.w.meaning)}</em></b>${ipa(e.w)}<span>${html(e.w.cue)}</span>`;
  lanes.innerHTML='';if(announce&&autoSpeak)deck.speak(e.w);
 }
}
let displayId=-1,displayPreview=false,listenScope:number|undefined;
let rocketLesson:{zone:NonNullable<Runner['rocketQuiz']>;quiz:ReturnType<Lesson['airQuiz']>}|undefined;
function listeningScope(next?:number){
 if(listenScope===next)return;
 if(listenScope!==undefined)deck.clearListening(listenScope);
 listenScope=next;
}
function events(before:number){
 const segment=r.segmentIndex;
 const airGate=r.rocketQuiz;
 if(airGate&&airGate!==rocketLesson?.zone){
  const quiz=lesson.airQuiz(segment,r.elapsed);
  r.guideRocketCoins(quiz.correct);
  rocketLesson={zone:airGate,quiz};
 }
 for(const zone of r.zones){
  if(zone.id<=processedZone||r.z<zone.start||r.z>zone.end)continue;
  processedZone=zone.id;
  const quiz=zone===rocketLesson?.zone?rocketLesson.quiz:zone.kind==='quiz'?lesson.quiz(segment,r.elapsed):undefined;
  const w=zone.kind==='teach'?lesson.teach(r.elapsed,segment):quiz?.w;
  if(w)active.set(zone.id,{zone,w,quiz,done:false});
 }
 let display:ReturnType<typeof active.get>;
 for(const e of active.values()){
  if(e.done){active.delete(e.zone.id);continue;}
  const {zone,quiz,w}=e;
  if(quiz && before<zone.line&&r.z>=zone.line&&!r.dead){
   const actual=r.x<-1.3?0:r.x>1.3?2:1, correct=actual===quiz.correct;
   if(r.beginner&&zone.id===0&&!save.intro){save.intro=true;persist(save)}
   e.done=true;lesson.finish(w,correct,segment,quiz.guided,e.commit);answered(w,correct,!!(quiz.fresh||quiz.guided));
   if(runFromCards&&!quiz.guided&&forced.some(v=>v.id===w.id))finishCardRunWord(save,w.id,correct);
   card.hidden=true;feedback={until:r.elapsed+.95};if(world)world.gateVerdict={correct:quiz.correct,chosen:actual};
   if(correct){celebrate(actual,w,activateWordEgg(w,true,eggsUsed,r))}
   else{
    deck.no();deck.speak(w,'feedback');note(`${w.word} ＝ ${w.meaning}`,1.85,'fix');
    pop(toast,[{opacity:.3,scale:'.94'},{opacity:1,scale:'1.04',offset:.57},{opacity:1,scale:'1'}],270);
    if(save.sound&&!reduced()&&navigator.vibrate){try{navigator.vibrate([16,38,22])}catch{/* optional */}}
   }
  }else if(r.z>zone.end)e.done=true;
  else if(r.z>=zone.start)display=e;
 }
 listeningScope(display?.quiz?.mode==='audio2zh'?display.zone.id:undefined);
 if(display){
  feedback=undefined;if(world)world.gateVerdict=null;
  const showAt=display.quiz&&!display.quiz.airborne&&!lesson.prodigy?(display.zone.reveal??display.zone.start):display.zone.start;
  const preview=!!display.quiz&&r.z<showAt;
  const q=display.quiz;
  if(q?.mode==='audio2zh'){
   const e=display;
   if(!e.listen){
    const l:{state:'pending'|'ready'|'failed';at:number;again:boolean}={state:'pending',at:r.elapsed,again:false};
    e.listen=l;void deck.listen(e.w,e.zone.id).then(ok=>{l.state=ok?'ready':'failed'});
   }
   const l=e.listen;
   const left=(e.zone.line-r.z)/Math.max(1,r.speed);
   if(l.state==='failed'||!preview&&l.state==='pending'&&(r.elapsed-l.at>.95||left<2.1)||!save.sound||!mix(save).voice){
    q.mode='en2zh';listeningScope();displayId=-1;
   }else if(l.state==='ready'&&!l.again&&r.elapsed-l.at>=1.10&&deck.canReplay(e.w,left)){
    l.again=true;void deck.listen(e.w,e.zone.id);
   }
  }
  if(world){world.learningMarker=preview?null:display.quiz?'gate':'sign';world.learningZ=display.zone.line;}
  if(displayId!==display.zone.id||displayPreview!==preview||learning.hidden){
   const announce=displayId!==display.zone.id;displayId=display.zone.id;displayPreview=preview;showEvent(display,announce,preview)
  }
  if(display.quiz&&!preview){const t=Math.min(1,Math.max(0,(display.zone.line-r.z)/Math.max(1,display.zone.line-showAt)));card.style.setProperty('--remaining',String(t));card.classList.toggle('hurry',t<.3);
   const label=card.querySelector<HTMLElement>('.initial');if(label)label.hidden=(display.zone.line-r.z)/Math.max(1,r.speed)>.9;
   const selected=String(r.targetLane);
   if(lanes.dataset.selected!==selected){
    lanes.dataset.selected=selected;
    for(const button of lanes.querySelectorAll<HTMLButtonElement>('button'))button.setAttribute('aria-pressed',String(button.dataset.lane===selected));
   }
   display.opened??=r.elapsed;display.target??=r.targetLane;
   if(display.target!==r.targetLane){display.target=r.targetLane;display.commit=r.targetLane===display.quiz.correct?{remaining:t,seconds:r.elapsed-display.opened}:undefined;}
  }
 }else if(feedback&&r.elapsed<feedback.until){learning.hidden=false;displayId=-1;displayPreview=false}
 else {learning.hidden=true;card.hidden=false;feedback=undefined;displayId=-1;displayPreview=false;if(world){world.learningMarker=null;world.gateOptions=null;world.gateVerdict=null}}
}
function challengeProgress(){
 if(r.switchOpens&&r.windClears)return `双机关挑战已完成 · +${RAIL_CHALLENGE_BONUS} 金币`;
 return `双机关挑战 · 开闸 ${r.switchOpens?'✓':'0/1'} · 反弹穿环 ${r.windClears?'✓':'0/1'}`;
}
function updateMechanismFeedback(){
 const opened=r.switchOpens>shownSwitches,cleared=r.windClears>shownWindClears;
 const completedBefore=shownSwitches>0&&shownWindClears>0;
 let message='';
 if(r.windLaunchAt>shownWindLaunch){
  shownWindLaunch=r.windLaunchAt;
  message=r.elapsed-r.ringPadBounceAt<.16?'弹起 · 沿原轨穿环':'沿原轨穿环';
  deck.springJump();
 }
 if(opened)message='闸门开启';
 if(cleared)message=`穿环 +${WIND_CLEAR_BONUS}`;
 if(opened||cleared){
  if(!completedBefore&&r.switchOpens&&r.windClears)message+=` · 双机关 +${RAIL_CHALLENGE_BONUS}`;
  else if(!r.windClears)message+=' · 再试试弹簧垫';
  else if(!r.switchOpens)message+=' · 再找绿色踏板';
 }
 shownSwitches=r.switchOpens;shownWindClears=r.windClears;
 if(message&&learning.hidden){
  powerannounce.dataset.theme='wind';powerannounce.textContent=message;
  powerannounce.hidden=false;powerCue=r.elapsed+1.55;
 }
}
function updateRouteHUD(){
 const here=seasonFor(r.z,startSeason);
 if(here!==currentSeason){
  seasonHud.textContent=routeLong[here];seasonHud.dataset.season=String(here);
  currentSeason=here;
 }
 const list=pickupBadges(r);
 const visible=phase==='run'&&(!r.beginner||r.z>=firstGateEnd);
 for(const key of powerRail.update(list,r.elapsed,visible))if(!seenPowerHelp.has(key))pendingPowerHelp.add(key);
 for(const key of pendingPowerHelp)if(!list.some(b=>b.key===key))pendingPowerHelp.delete(key);
 app.classList.toggle('rocket-flight',r.rocketing&&phase==='run');
 const event=r.lastPower;
 if(event&&event.at>powerAt){
  powerAt=event.at;
  if(event.event==='used'){
   deck.shieldBreak();
   if(learning.hidden){
    const cleared=r.protectionBurst?.obstacles.length;
    powerannounce.dataset.theme=event.kind;
    powerannounce.textContent=(event.kind==='board'?'滑板保护':'护盾保护')+(cleared?' · 前方障碍已清除':' · 挡下撞击');
    powerannounce.hidden=false;powerCue=r.elapsed+1.23;
    pop(powerannounce,[{scale:.85,opacity:.55},{scale:1.08,opacity:1},{scale:1,opacity:1}],340);
   }
  }else deck.power(event.kind==='board'?'shield':event.kind as PowerSound);
 }
 if(visible&&learning.hidden&&pendingPowerHelp.size&&(powerannounce.hidden||r.elapsed>=powerCue)){
  const first=pendingPowerHelp.values().next().value;
  if(first){
   pendingPowerHelp.delete(first);seenPowerHelp.add(first);save.powerHints=[...seenPowerHelp];persist(save);
   powerannounce.dataset.theme=first;powerannounce.textContent=powerHelp(first);
   powerannounce.hidden=false;powerCue=r.elapsed+2.1;
  }
 }
 if(!learning.hidden||r.elapsed>powerCue)powerannounce.hidden=true;
}
const finePointer=matchMedia('(pointer:fine)');
function openingCue(step:'move'|'jump'){
 const keyboard=finePointer.matches;
 const label=step==='move'?(keyboard?'← →　换道':'左右滑　换道'):(keyboard?'↑　跳过矮栏':'上滑　跳过矮栏');
 if(hint.textContent!==label)hint.textContent=label;
 hint.dataset.step=step;hint.hidden=false;
}
function freeze(){if(phase!=='run'&&phase!=='count')return;deck.hush();
 for(const e of active.values())if(e.quiz?.mode==='audio2zh'){e.quiz.mode='en2zh';displayId=-1}
 set('pause');toast.hidden=true;pauseScreen()}
function pauseScreen(){
 set('pause');
 const d=today(save);
 screen.innerHTML=`<div class="panel"><div class="eyebrow">SIGNAL HOLD</div><h2>临时停车</h2><p>跑酷和学习进度已暂停。本局答对 ${lesson.correct} / ${lesson.answered}，今日 ${d.answered}/${goalOf(save)}。</p><p class="route-challenge">${challengeProgress()}</p><button class="primary" id="resume">继续跑</button><button class="secondary" id="sound">发音与音效 · ${save.sound?'开启':'关闭'}</button><div class="mini"><button id="restart">重新开始</button><button id="opensettings">设置</button></div><button class="secondary" id="exit">保存并返回站台</button></div>`;
 by<HTMLButtonElement>('resume').onclick=resume;
 by<HTMLButtonElement>('sound').onclick=()=>{save.sound=!save.sound;persist(save);if(save.sound)getAudio();else{deck.setMix(mix(save),false)}pauseScreen()};
 by<HTMLButtonElement>('opensettings').onclick=()=>settings(pauseScreen);
 by<HTMLButtonElement>('restart').onclick=()=>{settle();start(forced,mode,undefined,undefined,r.beginner&&r.z<firstGateEnd,runFromCards)};
 by<HTMLButtonElement>('exit').onclick=()=>{
  savedExit={score:settle(),coins:r.coins,answered:lesson.answered};
  splash();
  void cloudSaves?.refresh();
 };
}
function resume(){if(phase!=='pause')return;getAudio();began=performance.now();lastCount=-1;set('count');countdown.textContent='3'}
/** Save the run's results and bank its coins once. */
function settle(){
 const score=runScore(r.z,r.coins,lesson.correct,lesson.answered);
 if(!banked){
  banked=true;
  cloudSaves?.releasePreparedItems();
  save.best=Math.max(save.best,Math.floor(r.z));
  save.bestScore=Math.max(save.bestScore??0,Math.min(2147483647,score));
  if(r.coins>0&&!cloudSaves?.earn(r.coins))save.bank=boardBalance(save)+r.coins;
  persist(save);
 }
 return score;
}
// ---------------------------------------------------------------- revive
type ReviveQ={w:Word;options:string[];correct:number};
let revive:{qs:ReviveQ[];i:number;left:number;locked:boolean}|undefined;
function parkMission(){
 mission=undefined;nextSpellAt=r.elapsed+SPELL_REST_SECONDS;pendingParty=false;lastLetterCount=0;
 r.setLetterTarget(0);if(world)world.missionLetters='';updateLetters();
}
function nextMission(){
 mission=letterDeck.length?letterDeck[missionsThisRun%letterDeck.length]:undefined;
 lastLetterCount=0;pendingParty=false;r.setLetterTarget(mission?.word.length??0);
 if(world)world.missionLetters=spellingText(mission?.word??'');
 updateLetters();
}
function updateLetters(pulse=false){
 if(!mission){letterhud.hidden=true;return}
 const n=r.lettersCollected, total=mission.word.length;
 letterhud.hidden=phase!=='run'||!learning.hidden;
 const l=[...spellingText(mission.word)];
 letterhud.setAttribute('aria-label',`字母 ${n} / ${total}`);
 letterhud.innerHTML=`<div class="letter-slots">${l.map((c,i)=>`<b class="${i<n?'found':''}">${i<n?html(c):'·'}</b>`).join('')}</div><strong>${n}/${total}</strong>`;
 if(pulse)pop(letterhud,[{scale:'.97'},{scale:'1.075',offset:.38},{scale:'1'}],270);
}
function checkMission(){
 if(r.dead||r.beginnerQuiet){letterhud.hidden=true;return;}
 if(!mission&&letterDeck.length&&r.elapsed>=nextSpellAt&&learning.hidden)nextMission();
 if(!mission)return;
 if(lastLetterCount!==r.lettersCollected){
  for(let i=lastLetterCount;i<r.lettersCollected;i++)deck.letter(i);
  lastLetterCount=r.lettersCollected;updateLetters(true);
  if(lastLetterCount>=mission.word.length)pendingParty=true;
 }
 const nearby=r.entities.some(e=>e.kind==='letter'&&e.z-r.z<27&&e.z>=r.z-1&&r.z>=(e.appearsAt??0));
 letterhud.hidden=!learning.hidden||!nearby&&r.elapsed-(r.lastLetter?.at??-100)>2.1;
 if(!pendingParty||!learning.hidden||r.surf?.active||r.zones.some(v=>r.z<=v.end&&v.start-r.z<Math.max(12,r.speed*.65)))return;
 const word=mission;spellReward=spellExtra(word.id);pendingParty=false;cinematicTime=0;gesture=undefined;acc=0;
 const sailReward=r.windSail?'':' · 风帆 ×1';
 r.windSail=true;
 const bonus=25;r.coins+=bonus;by('coins').textContent=String(r.coins);
 const glyphs=spellingText(word.word);
 lettersParty.innerHTML=`<div class="word-ribbon" style="--glyph-count:${glyphs.length}"><small>WORD COMPLETE · 字母拼齐</small><div>${[...glyphs].map((c,i)=>`<b style="--reveal:${i}">${html(c)}</b>`).join('')}</div><strong class="word-meaning">${html(word.meaning)}</strong><span class="word-bonus">+${bonus} 金币${sailReward}${spellReward?' · '+html(spellReward.label.replace('奖励 · ','')):''}</span></div>`;
 lettersParty.style.setProperty('--party','0');
 if(world){world.partyLetters=spellingText(word.word);world.wordPartyProgress=0;}
 set('party');deck.wordComplete();delayedSpeech=reduced()?.96:1.46;
 if(!reduced()&&navigator.vibrate){try{navigator.vibrate([13,44,22])}catch{/* optional */}}
}
function revivePool(){
 const run=[...lesson.misses.values(),...[...lesson.learned.values()].reverse()];
 const seen=studyBank().filter(w=>save.records[w.id]?.seen&&due(w,save));
 const pool:Word[]=[];const ids=new Set<string>();
 for(const w of [...run,...seen,...studyBank().slice(0,60)]){if(vocabularyEligible(w,lesson.vocabularyMode)&&!ids.has(w.word.toLowerCase())){ids.add(w.word.toLowerCase());pool.push(w)}if(pool.length>=24)break}
 return pool;
}
function crashed(){
 const caught=r.lastHit==='caught';
 deck.hush();if(caught){deck.graze();deck.no()}else deck.crash();
 impact.dataset.kind=caught?'caught':'crash';
 impact.querySelector('b')!.textContent=caught?'抓到了！':'砰！';
 impact.querySelector('span')!.textContent=caught?'没甩开老师，又碰到了障碍':'撞车 · 紧急制动';delayedSpeech=0;gesture=undefined;acc=0;toast.hidden=true;cinematicTime=0;
 if(!reduced()&&navigator.vibrate){try{navigator.vibrate([40,30,60])}catch{/* optional */}}
 if(world){world.crashProgress=0;world.wordPartyProgress=null;world.learningMarker=null;world.gateOptions=null;world.gateVerdict=null;}
 impact.style.setProperty('--impact','0');set('impact');
}
function afterImpact(){
 if(world)world.crashProgress=1;
 if(reviveUsed){end();return}
 set('revive');
 screen.innerHTML=`<div class="panel revive"><div class="eyebrow">EMERGENCY BRAKE</div><h2>${r.lastHit==='caught'?'老师追上你了！':'紧急制动！'}</h2><p>连续答对 <b>3</b> 个词，列车就能重新出发。<br><small>每局一次 · 每题 7 秒 · 答错直接结算</small></p><button class="primary" id="revivego"><span>用单词复活</span><small>ENTER</small></button><button class="text-btn" id="giveup">直接结算</button></div>`;
 by<HTMLButtonElement>('revivego').onclick=beginRevive;by<HTMLButtonElement>('giveup').onclick=end;
 by<HTMLButtonElement>('revivego').focus({preventScroll:true});
}
function beginRevive(){
 reviveUsed=true;getAudio();
 const pool=revivePool(),rnd=random(seed^0x5eed);
 // Preserve priority: this run’s mistakes, then newly learned and due words.
 const head=pool.slice(0,3);
 revive={qs:head.map(w=>{const d=pickDistractors(w,save.level,rnd,lesson.vocabularyMode),correct=Math.floor(rnd()*3),o=[...d];o.splice(correct,0,w.meaning);return {w,options:o,correct}}),i:0,left:7,locked:false};
 reviveQuestion();
}
function reviveQuestion(){
 if(!revive)return;const q=revive.qs[revive.i];
 screen.innerHTML=`<div class="panel revive quiz"><div class="eyebrow">REVIVE · ${revive.i+1} / 3</div><div class="dots">${revive.qs.map((_,i)=>`<i class="${i<revive!.i?'ok':i===revive!.i?'now':''}"></i>`).join('')}</div><h2 class="rword">${html(q.w.word)}<button class="hear" id="rhear" aria-label="朗读 ${html(q.w.word)}">${speaker}</button></h2><p class="rpos">${spokenPhonetic(q.w)?html(spokenPhonetic(q.w))+' · ':''}${html(q.w.pos)}${q.w.question&&q.w.question!==q.w.word?' · '+html(q.w.question):''}</p><div class="rtimer"><i></i></div><div class="ropts">${q.options.map((o,i)=>`<button class="ropt" data-r="${i}"><kbd>${i+1}</kbd>${html(o)}</button>`).join('')}</div><button class="text-btn" id="reviveexit">跳过复活，直接结算</button></div>`;
 by<HTMLButtonElement>('reviveexit').onclick=()=>{revive=undefined;deck.hush();end()};
 by<HTMLButtonElement>('rhear').onclick=()=>{getAudio();deck.speak(q.w,'manual')};
 screen.querySelectorAll<HTMLButtonElement>('[data-r]').forEach(b=>b.onclick=()=>reviveAnswer(Number(b.dataset.r)));
 if(mix(save).autoSpeak)deck.speak(q.w);
 revive.left=7;revive.locked=false;
}
function reviveAnswer(i:number){
 if(!revive||revive.locked||phase!=='revive')return;revive.locked=true;
 const q=revive.qs[revive.i],ok=i===q.correct;
 screen.querySelectorAll<HTMLButtonElement>('[data-r]').forEach((b,k)=>{b.disabled=true;b.classList.add(k===q.correct?'ok':k===i?'bad':'dim')});
 screen.querySelector('.rtimer')?.classList.add('stop');
 if(i>=0){lesson.finish(q.w,ok,r.segmentIndex);answered(q.w,ok,false)}
 if(ok){deck.yes(revive.i+1);setTimeout(()=>{if(!revive)return;revive.i++;if(revive.i>=3){revive=undefined;revived()}else reviveQuestion()},520)}
 else{deck.no();deck.speak(q.w,'feedback');const p=screen.querySelector('.revive p.rpos');if(p)p.innerHTML=`${i<0?'时间到 · ':''}<b>${html(q.w.word)}</b> ＝ ${html(q.w.meaning)}`;setTimeout(()=>{revive=undefined;end()},1500)}
}
function revived(){
 r.revive();shownWall=0;if(world)world.crashProgress=null;deck.revive();save.revives=(save.revives??0)+1;persist(save);
 feedback=undefined;learning.hidden=true;if(world){world.learningMarker=null;world.gateOptions=null;world.gateVerdict=null}
 began=performance.now();lastCount=-1;set('count');countdown.textContent='3';
 hint.textContent='复活成功 · 前方已清障';hint.hidden=false;
}
// ---------------------------------------------------------------- results
function end(){
 deck.finishFeedback();const score=settle();set('over');toast.hidden=true;
 const missed=[...lesson.misses.values()], fresh=[...lesson.learned.values()].filter(w=>!lesson.misses.has(w.id));
 const words=lesson.recap(),
  retryCards=runFromCards?cardRunWords(save):[];
 const d=today(save), goal=goalOf(save), acc=lesson.answered?Math.round(lesson.correct/lesson.answered*100):0;
 const record=Math.floor(r.z)>bestBefore&&bestBefore>0;
 const row=(w:Word,cls='')=>`<p class="${cls}"><button class="hear" aria-label="朗读 ${html(w.word)}" data-hear="${html(w.id)}">${speaker}</button><b>${html(w.word)}</b><span>${html(w.meaning)}</span>${cls?compare(w):''}</p>`;
 const list=[...missed.slice(0,6).map(w=>row(w,'miss')),...fresh.slice(0,Math.max(0,6-Math.min(6,missed.length))).map(w=>row(w))].join('');
 screen.innerHTML=`<div class="panel result"><div class="eyebrow">RUN COMPLETE</div><h2>抵达终点${record?' <span class="badge">新纪录</span>':''}</h2><div class="stats"><div><small>本局距离</small><b>${Math.floor(r.z)}<span> m</span></b></div><div><small>个人最远</small><b>${save.best}<span> m</span></b></div><div><small>答对 / 作答</small><b>${lesson.correct}<span> / ${lesson.answered} · ${acc}%</span></b></div><div><small>最高连对</small><b>×${maxStreak}</b></div><div><small>本局金币</small><b>${r.coins}</b></div><div><small>今日进度</small><b>${d.answered}<span> / ${goal}</span></b></div></div><p class="route-challenge">${challengeProgress()}</p><h3>跑酷得分 ${score} <small>（距离 + 金币 × 5）× ${lesson.correct}/${lesson.answered||1}${missionsThisRun?` · 拼成 ${missionsThisRun} 个词`:''}</small></h3><h3>${missed.length?`本局错词 ${missed.length} 个`:'本局词汇'} <small>今日待复习 ${countDue()} 个</small></h3><div class="recap" id="recap">${list||'<p>下次经过词牌时，试着记住它的意思。</p>'}</div><button class="primary" id="again">${runFromCards?(retryCards.length?'继续练这组词':'再跑一局'):missed.length?'带着错词再跑':words.length?'带着这些词再跑':'再跑一局'}</button><div class="mini"><button id="back">返回站台</button><button id="afterbook">${runFromCards?'返回背单词':'打开词本'}</button></div></div>`;
 const pool=[...missed,...fresh];
 const guessed:Word[]=[];
 if(correctThisRun.size){
  const review=document.createElement('details');
  review.className='guess-review';
  review.innerHTML=`<summary>答对的词 · 标记蒙对</summary><ul>${[...correctThisRun.values()].map(w=>
   `<li><span><strong>${html(w.word)}</strong><small>${html(w.meaning)}</small></span>
   <button type="button" data-guess="${html(w.id)}" aria-label="${html(w.word)} 蒙对了">蒙对了</button></li>`).join('')}</ul>`;
  by('recap').after(review);
  for(const button of review.querySelectorAll<HTMLButtonElement>('[data-guess]'))button.onclick=()=>{
   const w=correctThisRun.get(button.dataset.guess??'');
   if(!w)return;
   restorePendingCard(save,{id:w.id,at:Number.MAX_SAFE_INTEGER});
   guessed.push(w);
   button.textContent='已加入待带跑';button.setAttribute('aria-label',`${w.word} 已加入待带跑`);button.disabled=true;
   by('again').textContent='带着待练词再跑';
  };
 }
 by('recap').onclick=e=>{const b=(e.target as Element).closest<HTMLButtonElement>('[data-hear]'),w=pool.find(x=>x.id===b?.dataset.hear);if(w){getAudio();deck.speak(w,'manual')}};
 by<HTMLButtonElement>('again').onclick=()=>{
  if(guessed.length){
   const review=[...new Map([...cardRunWords(save),...missed].map(w=>[w.id,w])).values()];
   start(review,false,undefined,undefined,!save.intro&&save.prodigy!==true,true);
  }else if(runFromCards)start(retryCards,false,undefined,undefined,!save.intro&&save.prodigy!==true,!!retryCards.length);
  else start(missed.length?missed.slice(0,8):words,mode);
 };
 by<HTMLButtonElement>('back').onclick=splash;
 by<HTMLButtonElement>('afterbook').onclick=()=>runFromCards?openCards():book();
}
// ---------------------------------------------------------------- word stream
let cardAt=0, cardFeedback='';
let switchCard:(delta:number)=>void=()=>{};
function openCards(selected?:Word[]){
 deck.hush();getAudio();cardFeedback='';
 if(selected||!currentCardPack(save).words.length)newCardPack(save,selected);
 cardAt=currentCardPack(save).at;
 set('cards');screen.scrollTop=0;renderCards(0,true);
}
function renderCards(direction=0,autoRead=false){
 const {words,fromBook}=currentCardPack(save);
 const w=words[cardAt], queued=pendingCards(save), chinese=save.cardShowChinese===true;
 const label=save.level==='4'?'四级':'六级';
 const focus=(id:string)=>by(id)?.focus({preventScroll:true});
 const readLabel=w?'朗读 '+html(w.word):'';
 const cue=w&&(w.question||w.cue!==w.word+' · '+w.pos)?w.question||w.cue:'';
 screen.innerHTML=`<section class="panel study-panel" aria-labelledby="cards-heading">
  <header class="study-head"><button id="cards-back">站台</button><h2 id="cards-heading">背单词</h2>
   <details class="card-config"><summary>设置</summary><label><input id="card-chinese" type="checkbox"${chinese?' checked':''}> 直接显示中文</label></details></header>
  ${w?`<div class="flip-card word-stream" id="swipe-card">
   <div class="stream-hint"><span>${label} · ${save.vocabularyMode==='hard'?'困难':'普通'}</span><span>${cardAt+1} / ${words.length}</span></div>
   <div class="stream-word"><h3 lang="en">${html(w.word)}</h3><div class="stream-sound">
    <p class="card-phonetic">${html(spokenPhonetic(w))}</p><button class="hear" id="card-hear" aria-label="${readLabel}">${speaker}</button></div></div>
   <div class="stream-gloss"><button class="card-reveal" id="card-reveal" aria-expanded="${chinese}" aria-controls="stream-meaning">${chinese?'收起释义':'显示释义'}</button>
    <div class="flip-definition" id="stream-meaning" aria-live="polite"${chinese?'':' hidden'}><strong>${html(w.pos)} ${html(w.meaning)}</strong></div>
   </div>
   <div class="stream-context">
    <span class="stream-context-label">例句</span>
    <div class="card-example" id="stream-example" aria-live="polite"><small>正在读取例句…</small></div>
    <button class="card-reveal" id="example-reveal" aria-expanded="false" aria-controls="stream-example-zh" hidden>显示译文</button>
    <p class="stream-example-zh" id="stream-example-zh" aria-live="polite" hidden></p>
   </div>
  </div>
  <div class="card-vote"><button id="card-unknown">不认识</button><button id="card-known">认识</button></div>
  <nav class="study-foot" aria-label="切换单词"><button id="cards-prev"${cardAt===0?' disabled':''}>上一个</button><span>上滑换词</span><button id="cards-next">下一个</button></nav>`
  :'<div class="card-finished"><h3>这组看完了</h3><p>可以带词开跑，也可以继续刷。</p></div><button class="card-reveal" id="card-pick">继续刷词</button>'}
  <div class="card-queue-bar">
   <span id="card-queue-status" class="card-queue-status" role="status">${cardFeedback?html(cardFeedback)+' · ':''}${queued.length?`待带跑 ${queued.length} 个词`:'点「不认识」加入跑酷'}</span>
   <button class="card-queue-link" id="card-queue-open" aria-haspopup="dialog">编辑待带跑词</button>
  </div>
  <button class="primary card-run" id="card-run"${queued.length?'':' disabled'}>${queued.length?`带 ${queued.length} 个词开跑`:'暂无待跑词'}</button>
  <dialog class="card-queue-dialog" id="card-queue-dialog" aria-labelledby="queue-title">
   <header><h3 id="queue-title">待带跑词</h3><button id="card-queue-close" autofocus>完成</button></header>
   <p class="card-queue-count" id="card-queue-count"></p>
   <ul class="card-queue-list" id="card-queue-list"></ul>
   <footer><span id="card-queue-message" role="status"></span><button id="card-queue-undo" hidden>撤销</button></footer>
  </dialog>
 </section>`;
 by<HTMLInputElement>('card-chinese').onchange=(event)=>{
  save.cardShowChinese=(event.target as HTMLInputElement).checked;persist(save);
  if(w){setMeaning(save.cardShowChinese);setTranslation(save.cardShowChinese)}
 };
 function setMeaning(shown:boolean){
  const def=by('stream-meaning'),button=by<HTMLButtonElement>('card-reveal');
  def.hidden=!shown;button.setAttribute('aria-expanded',String(shown));button.textContent=shown?'收起释义':'显示释义';
 }
 function setTranslation(shown:boolean){
  const translation=by('stream-example-zh'),button=by<HTMLButtonElement>('example-reveal');
  const available=!!translation.textContent;
  translation.hidden=!available||!shown;
  button.hidden=!available;
  button.setAttribute('aria-expanded',String(available&&shown));button.textContent=available&&shown?'收起译文':'显示译文';
 }
 switchCard=(delta:number)=>{
  if(!w||delta<0&&cardAt===0)return;
  if(delta>0&&cardAt+1>=words.length){
   seekCard(save,words.length,w);
   if(fromBook){cardAt=words.length;deck.hush();renderCards(1);return}
   newCardPack(save,undefined,words);cardAt=0;
  }else{cardAt+=delta;seekCard(save,cardAt,delta>0?w:undefined)}
  deck.hush();renderCards(delta,true);
 };
 if(w){
  const panel=by('swipe-card'),def=by('stream-meaning'),example=by('stream-example'),translation=by('stream-example-zh');
  by<HTMLButtonElement>('card-reveal').onclick=()=>setMeaning(def.hidden);
  by<HTMLButtonElement>('example-reveal').onclick=()=>setTranslation(translation.hidden);
  // The English sentence is part of the card, not part of its Chinese reveal.
  void loadCardExample(w.id).then(sentence=>{
   if(!example.isConnected)return;
   if(sentence){
    const label=panel.querySelector('.stream-context-label');
    if(label)label.textContent=sentence.related?'用法参考 · 可能为其他义项':'例句';
    const en=examplePieces(sentence.en,w.word).map(part=>part.target?`<strong>${html(part.text)}</strong>`:html(part.text)).join('');
    example.innerHTML=`<p lang="en">${en}</p>`;
    translation.textContent=sentence.zh??'';setTranslation(save.cardShowChinese===true);
   }else{example.innerHTML=cue&&!cue.includes(' · ')?`<small>暂无例句 · 常用搭配</small><p lang="en">${html(cue)}</p>`:'<small>这张卡暂时没有例句。</small>';}
  });
  const rate=(mark:CardMark)=>{
   if(!markCard(save,w.id,mark))return;
   cardFeedback=mark==='again'?`${w.word} 已加入`:'';
   switchCard(1);
   if(!by('card-unknown'))focus('card-run');
  };
  by<HTMLButtonElement>('card-unknown').onclick=()=>rate('again');
  by<HTMLButtonElement>('card-known').onclick=()=>rate('know');
  by<HTMLButtonElement>('card-hear').onclick=()=>{getAudio();deck.speak(w,'manual')};
  if(autoRead&&!document.hidden&&mix(save).autoSpeak)deck.speak(w,'manual');
  by<HTMLButtonElement>('cards-prev').onclick=()=>switchCard(-1);
  by<HTMLButtonElement>('cards-next').onclick=()=>switchCard(1);
  let drag:{id:number;x:number;y:number}|undefined;
  panel.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||(e.target as Element).closest('button'))return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY};panel.setPointerCapture?.(e.pointerId);
  };
  panel.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   const dy=e.clientY-drag.y;
   if(!reduced())panel.style.transform=`translateY(${Math.max(-56,Math.min(56,dy*.46))}px)`;
  };
  panel.onpointerup=e=>{
   if(drag?.id!==e.pointerId)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=undefined;panel.style.transform='';
   if(Math.abs(dy)>=40&&Math.abs(dy)>Math.abs(dx)*1.15)switchCard(dy<0?1:-1);
  };
  panel.onpointercancel=()=>{drag=undefined;panel.style.transform=''};
  if(direction&&!reduced())pop(panel,[{transform:`translateY(${direction*30}px)`,opacity:.6},{transform:'none',opacity:1}],180);
 }else{
  by<HTMLButtonElement>('card-pick').onclick=()=>{
   const next=newCardPack(save,undefined,words);
   if(!next.words.length){bookQuery='';bookPage=0;book();return}
   cardAt=0;renderCards(1,true);
  };
 }
 mountCardQueue();
 by<HTMLButtonElement>('card-run').onclick=()=>{
  const picked=cardRunWords(save);
  if(picked.length)start(picked,false,undefined,undefined,!save.intro&&save.prodigy!==true,true);
 };
 by<HTMLButtonElement>('cards-back').onclick=()=>{deck.hush();splash();focus('study-cards')};
}
function mountCardQueue(){
 const dialog=by<HTMLDialogElement>('card-queue-dialog'),list=by('card-queue-list'),
  trigger=by<HTMLButtonElement>('card-queue-open'),done=by<HTMLButtonElement>('card-queue-close'),
  undo=by<HTMLButtonElement>('card-queue-undo'),run=by<HTMLButtonElement>('card-run');
 let last:({word:string}&NonNullable<ReturnType<typeof removePendingCard>>)|undefined;
 const render=()=>{
  const words=pendingCards(save),n=words.length;
  list.innerHTML=n?words.map(w=>`<li><div><b lang="en">${html(w.word)}</b><small>${html(w.meaning)}</small></div><button data-remove="${html(w.id)}" aria-label="移除 ${html(w.word)}">移除</button></li>`).join('')
   :'<li class="queue-empty">清单是空的。点「不认识」可加入。</li>';
  by('card-queue-count').textContent=n?`${n} 个词 · 全部带入本局`:'0 个词';
  by('card-queue-status').textContent=n?`待带跑 ${n} 个词`:'点「不认识」加入跑酷';
  run.disabled=!n;run.textContent=n?`带 ${n} 个词开跑`:'暂无待跑词';
  undo.hidden=!last;
 };
 trigger.onclick=()=>{last=undefined;by('card-queue-message').textContent='';render();dialog.showModal()};
 done.onclick=()=>dialog.close();
 dialog.onclose=()=>{if(trigger.isConnected)trigger.focus({preventScroll:true})};
 list.onclick=e=>{
  const button=(e.target as Element).closest<HTMLButtonElement>('[data-remove]');
  const word=button&&pendingCards(save).find(w=>w.id===button.dataset.remove);
  if(!word)return;
  const removed=removePendingCard(save,word.id);
  if(!removed)return;
  cardFeedback='';last={...removed,word:word.word};
  by('card-queue-message').textContent=`${word.word} 已移除`;
  render();
  const buttons=list.querySelectorAll<HTMLButtonElement>('button');
  (buttons[Math.min(removed.at,buttons.length-1)]??undo).focus({preventScroll:true});
 };
 undo.onclick=()=>{
  if(!last||!restorePendingCard(save,last))return;
  by('card-queue-message').textContent=`已恢复 ${last.word}`;last=undefined;
  render();done.focus({preventScroll:true});
 };
}
function book(){
 set('words');const all=studyBank(), pageSize=24;
 screen.innerHTML=`<div class="panel book"><div class="eyebrow">VOCABULARY · CET-${save.level}</div><h2>线路词本</h2><div class="chips">${(['4','6'] as Level[]).map(l=>`<button data-tier="${l}" aria-pressed="${save.level===l}">${l==='4'?'四级':'六级'}</button>`).join('')}</div><div class="chips">${[['all','全部'],['high','高频'],['due','待复习'],['wrong','错过'],['master','已掌握']].map(([k,v])=>`<button data-filter="${k}" aria-pressed="${filters===k}">${v}</button>`).join('')}</div><div class="word-query"><label class="sr-only" for="wordsearch">搜索词本</label><input type="search" id="wordsearch" placeholder="搜英文或中文释义" autocomplete="off" spellcheck="false"></div><p class="wordtotal" id="wordtotal"></p><div class="entries" id="entries"></div><div class="book-nav"><button id="prevpage">上一页</button><span id="bookpage"></span><button id="nextpage">下一页</button></div><div class="book-actions"><button class="primary" id="cards-from-book">背本页词</button><button class="secondary" id="use">用本页词开跑</button></div><button class="text-btn" id="back">返回站台</button></div>`;
 const search=by<HTMLInputElement>('wordsearch'), prev=by<HTMLButtonElement>('prevpage'), next=by<HTMLButtonElement>('nextpage'), use=by<HTMLButtonElement>('use'), cardsButton=by<HTMLButtonElement>('cards-from-book'), entries=by('entries');let page:Word[]=[];
 search.value=bookQuery;
 const matches=(w:Word)=>{
  const rec=save.records[w.id];
  if(filters==='high'&&!highFrequency(w,save.level)||filters==='due'&&!due(w,save)||filters==='master'&&rec?.stage!==4||filters==='wrong'&&!(rec&&(rec.lapse!==undefined?rec.lapse>0:rec.missed)))return false;
  const query=bookQuery.toLowerCase().trim();
  return !query||w.word.toLowerCase().includes(query)||w.meaning.includes(query)||(w as Word&{aliases?:string[]}).aliases?.some(alias=>alias.toLowerCase().includes(query));
 };
 const stageDots=(w:Word)=>{const rec=save.records[w.id];if(!rec?.seen)return '';const s=rec.stage;return `<i class="stage" title="掌握度 ${s}/4" aria-label="掌握度 ${s}/4">${[0,1,2,3].map(k=>`<u class="${k<s?'on':''}${rec.missed?' miss':''}"></u>`).join('')}</i>`};
 function render(){
  const deck2=all.filter(matches), pages=Math.max(1,Math.ceil(deck2.length/pageSize));bookPage=Math.min(bookPage,pages-1);
  page=deck2.slice(bookPage*pageSize,(bookPage+1)*pageSize);
  by('wordtotal').textContent=`${deck2.length.toLocaleString('zh-CN')} 条 · 考试语料优先 · 通用词频补充`;
  by('bookpage').textContent=`${bookPage+1} / ${pages}`;prev.disabled=bookPage===0;next.disabled=bookPage>=pages-1;use.disabled=cardsButton.disabled=!page.length;
  entries.innerHTML=page.map(w=>`<article><button class="hear" aria-label="朗读 ${html(w.word)}" data-hear="${html(w.id)}">${speaker}</button><b>${html(w.word)}${highFrequency(w,save.level)?'<small class="high-badge">高频</small>':''}${stageDots(w)}</b><span>${html(w.pos)} · ${html(w.meaning)}</span>${ipa(w)}${compare(w)}${w.cue?`<small>${html(w.cue)}</small>`:''}</article>`).join('')||'<p>没有匹配的词。</p>';
  entries.scrollTop=0;
 }
 search.oninput=()=>{bookQuery=search.value;bookPage=0;render()};
 prev.onclick=()=>{bookPage=Math.max(0,bookPage-1);render()};next.onclick=()=>{bookPage++;render()};
 screen.querySelectorAll<HTMLButtonElement>('[data-tier]').forEach(b=>b.onclick=()=>{save.level=b.dataset.tier as Level;persist(save);bookPage=0;book()});
 screen.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(b=>b.onclick=()=>{filters=b.dataset.filter!;bookPage=0;book()});
 entries.onclick=e=>{const button=(e.target as Element).closest<HTMLButtonElement>('[data-hear]'),word=page.find(w=>w.id===button?.dataset.hear);if(word){getAudio();deck.speak(word,'manual')}};
 cardsButton.onclick=()=>openCards(page);use.onclick=()=>start(page);by<HTMLButtonElement>('back').onclick=()=>{deck.hush();splash()};render();
}
// ---------------------------------------------------------------- input
lanes.addEventListener('click',event=>{
 const button=event.target instanceof Element?event.target.closest<HTMLButtonElement>('button[data-lane]'):null;
 if(!button||phase!=='run'||card.hidden||learning.hidden||displayPreview||!active.get(displayId)?.quiz)return;
 const distance=Number(button.dataset.lane)-r.targetLane;
 for(let step=0;step<Math.abs(distance);step++)action(distance<0?'left':'right');
});
const keys:Record<string,Action>={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'jump',w:'jump',ArrowDown:'slide',s:'slide',' ':'jump'};
function action(k:Action){
 if(phase!=='run')return;const grounded=r.grounded,lane=r.targetLane;r.action(k);
 if(k==='jump'&&grounded&&r.springBoostAt!==r.elapsed)deck.jump();
 else if((k==='left'||k==='right')&&r.targetLane!==lane)deck.swoosh(k==='left'?-1:1);
}
document.addEventListener('keydown',e=>{if(by<HTMLDialogElement>('account-dialog')?.open)return;const key=e.key.length===1?e.key.toLowerCase():e.key;
 if(key==='Escape'&&powerRail.close()){e.preventDefault();return}
 if(phase==='revive'){
  if(key==='Escape'){e.preventDefault();revive=undefined;end();return}
  if(e.repeat)return;
  if(revive){const pick=({'1':0,'2':1,'3':2,ArrowLeft:0,a:0,ArrowDown:1,ArrowUp:1,s:1,w:1,ArrowRight:2,d:2} as Record<string,number>)[key];if(pick!==undefined){e.preventDefault();reviveAnswer(pick)}}
  else if(key==='Enter'&&document.activeElement?.id!=='giveup'){e.preventDefault();beginRevive()}
  return;
 }
 if(phase==='impact'||phase==='party')return;
 if(phase==='cards'){
  if(by<HTMLDialogElement>('card-queue-dialog')?.open)return;
  if(key==='Escape'){by<HTMLButtonElement>('cards-back').click();return}
  if(['ArrowUp','ArrowDown','PageUp','PageDown'].includes(key)){e.preventDefault();if(!e.repeat)switchCard(key==='ArrowUp'||key==='PageDown'?1:-1)}
  return;
 }
 if(phase==='settings'&&key==='Escape'){settingsBack?.();return}
 if(phase==='shop'&&key==='Escape'){by<HTMLButtonElement>('shop-back').click();return}
 if(key==='Escape'||key==='p'){if(phase==='pause')resume();else freeze();return}
 const k=keys[key];if(k&&phase==='run'){e.preventDefault();if(!e.repeat)action(k)}
});
let gesture:{id:number;x:number;y:number;handled:boolean}|undefined;
canvas.addEventListener('pointerdown',e=>{
 if(phase!=='run'||gesture)return;
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,handled:false};
 canvas.setPointerCapture?.(e.pointerId);
});
function swipe(e:PointerEvent){
 const g=gesture;
 if(!g||g.id!==e.pointerId||g.handled||phase!=='run')return;
 const dx=e.clientX-g.x,dy=e.clientY-g.y;
 if(Math.abs(dx)>Math.abs(dy)){
  if(Math.abs(dx)<22)return;
  g.handled=true;
  const lane=r.targetLane+Math.sign(dx);
  if(lane>=0&&lane<=2)action(dx>0?'right':'left');
 }else if(Math.abs(dy)>=23){
  g.handled=true;
  action(dy>0?'slide':'jump');
 }
}
canvas.addEventListener('pointermove',swipe);
function clearGesture(e:PointerEvent){if(gesture?.id===e.pointerId)gesture=undefined}
canvas.addEventListener('pointerup',e=>{swipe(e);clearGesture(e)});
canvas.addEventListener('pointercancel',clearGesture);
canvas.addEventListener('lostpointercapture',clearGesture);
by<HTMLButtonElement>('pause').onclick=freeze;
function foregroundFrame(){
 gesture=undefined;last=performance.now();acc=0;visualPhase=undefined;world?.refresh();
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){gesture=undefined;deck.hush();freeze();last=performance.now();acc=0}
 else foregroundFrame();
});
window.addEventListener('pageshow',foregroundFrame);
window.addEventListener('wordrail-foreground',()=>{
 // Android can resume the Activity without a visibilitychange in its page.
 freeze();foregroundFrame();
});
// ---------------------------------------------------------------- loop
let visualPhase:Phase|undefined;
function tick(now:number){
 const frameMs=now-last,dt=document.hidden?0:Math.min(.05,frameMs/1e3);last=now;
 if((phase==='count'||phase==='run')&&!document.hidden&&cloudSaves?.signedIn()&&now>=nextItemPreparation){
  nextItemPreparation=now+12_000;
  for(const kind of RUN_ITEMS)if(!itemActive(kind))void cloudSaves.prepareRunItem(kind);
 }
 updateRunInventory();
 if(phase==='run'&&!document.hidden&&learning.hidden)world?.observeFrame(frameMs);
 if(phase==='impact'){
  cinematicTime+=dt;const p=Math.min(1,cinematicTime/(reduced()?.44:CRASH_SECONDS));
  if(world)world.crashProgress=p;impact.style.setProperty('--impact',String(p));
  if(p>=1)afterImpact();
 }
 if(phase==='party'){
  cinematicTime+=dt;const p=Math.min(1,cinematicTime/(reduced()?1.16:PARTY_SECONDS));
  if(world)world.wordPartyProgress=p;lettersParty.style.setProperty('--party',String(p));
  if(mission&&delayedSpeech&&cinematicTime>=delayedSpeech){delayedSpeech=0;if(mix(save).autoSpeak)deck.speak(mission)}
  if(p>=1){missionsThisRun++;if(world)world.wordPartyProgress=null;
   if(mission){const picked=mission.word.toLowerCase(),old=Array.isArray(save.spellingRecent)?save.spellingRecent:[];
    save.spellingRecent=[picked,...old.filter(v=>typeof v==='string'&&v!==picked)].slice(0,12);persist(save);
   }
   const length=mission?spellingText(mission.word).length:0;
   const reward=spellReward;spellReward=undefined;parkMission();set('run');updateCombo();acc=0;
   if(length){
    ribbonTail={start:r.elapsed,length};
    lettersParty.classList.add('is-fading');
    lettersParty.hidden=false;
   }
   if(reward){giveWordPower(reward,r);powerannounce.dataset.theme=reward.kind;powerannounce.textContent=reward.label;powerannounce.hidden=false;powerCue=r.elapsed+1.45;}
  }
 }
 if(phase==='revive'&&revive&&!revive.locked&&!document.hidden){
  revive.left=Math.max(0,revive.left-dt);
  screen.querySelector<HTMLElement>('.rtimer')?.style.setProperty('--revive-left',String(revive.left/7));
  if(revive.left===0)reviveAnswer(-1);
 }
 if(phase==='count'){const n=3-Math.floor((now-began)/850);countdown.textContent=String(Math.max(1,n));if(n!==lastCount){lastCount=n;deck.tick(n);pop(countdown,[{scale:'1.5',opacity:.2},{scale:'1',opacity:1}],300)}if(n<=0){set('run');acc=0;updateCombo()}}
 if(phase==='run'){
  acc+=dt;while(acc>=1/120&&phase==='run'){
   const before=r.z;r.step(1/120);if(r.dead)crashed();else events(before);
   acc-=1/120;
  }
  if((import.meta.env.DEV||import.meta.env.MODE==='qa')&&new URLSearchParams(location.search).has('qa'))(globalThis as any).__qa={phase,backend:world?.backend,renderScale:world?.renderScale,z:r.z,x:r.x,y:r.y,speed:r.speed,elapsed:r.elapsed,lane:r.lane,targetLane:r.targetLane,coins:r.coins,letterCount:r.lettersCollected,beginner:r.beginner,beginnerQuiet:r.beginnerQuiet,surf:r.surf,surfTransferOpen:r.surfTransferOpen,mission:mission?.word,missionsThisRun,windSail:r.windSail,windLaunchAt:r.windLaunchAt,ringPadBounceAt:r.ringPadBounceAt,windClears:r.windClears,switchOpens:r.switchOpens,wordMagnetUntil:r.wordMagnetUntil,crashProgress:world?.crashProgress,partyProgress:world?.wordPartyProgress,coinPicks:r.coinPicks,onRoof:r.onRoof,slide:r.sliding,roll:r.rollProgress,crouch:r.crouchProgress,stumble:r.stumble,teacherPursuits:r.teacherPursuits,teacherChasing:r.teacherChasing,teacherVisible:r.teacherVisible,teacherOnScreen:world?.teacherOnScreen??false,teacherX:world?.teacherX??null,teacherUntil:r.teacherUntil,lastWall:r.lastWall,lastHit:r.lastHit,season:currentSeason,magnetUntil:r.magnetUntil,doubleUntil:r.doubleUntil,slowUntil:r.slowUntil,springUntil:r.springUntil,springBoostAt:r.springBoostAt,boardRiding:r.boardRiding,skateJumpAt:r.skateJumpAt,skateLandAt:r.skateLandAt,boardPaint:world?.boardPaint,boardUntil:r.boardUntil,featherGliding:r.featherGliding,featherTicket:r.featherTicket,featherBoostAt:r.featherBoostAt,featherFoldAt:r.featherFoldAt,shield:r.shield,lastPower:r.lastPower,revealed:!displayPreview&&!learning.hidden&&lanes.children.length===3,segment:r.segmentIndex,gateOptions:world?.gateOptions??null,gateLayout:world?.gateLayout(r)??null,answer:active.get(displayId)?.quiz??null,zone:active.get(displayId)?.zone??null,seen:lesson.answered,correct:lesson.correct,streak:lesson.streak,entities:r.entities,seed};
  if(Math.floor(r.z)!==lastMiles){lastMiles=Math.floor(r.z);by('distance').innerHTML=lastMiles+' <span>m</span>'}
  if(r.coins!==latestCoins){latestCoins=r.coins;by('coins').textContent=String(r.coins)}
  if(coinPickupPrev!==r.coinPicks){deck.coin(r.elapsed,r.coinPicks-coinPickupPrev);coinPickupPrev=r.coinPicks;pop(by('coins'),[{scale:1.17,color:'#fff0a5'},{scale:1,color:'#fff'}],125);}
  if(r.dead||phase!=='run'){hint.hidden=powerbox.hidden=powerannounce.hidden=true;}
  if(phase==='run'){
   if(r.teacherPursuits!==shownPursuit){
    shownPursuit=r.teacherPursuits;deck.pursuitWarning();
    if(r.teacherVisible)pop(chaseAlert,[{scale:1.08,filter:'brightness(1.45)'},{scale:1,filter:'brightness(1)'}],270);
   }
   const wall=r.lastWall,fresh=!!wall&&r.elapsed-wall.at<.32;
   wallFlash.hidden=!fresh||!learning.hidden;
   if(wall){
    wallFlash.dataset.side=wall.side<0?'left':'right';
    wallFlash.style.setProperty('--wall-alpha',String(Math.max(0,1-(r.elapsed-wall.at)/.32)));
    if(wall.serial!==shownWall){shownWall=wall.serial;deck.graze();}
   }
   chaseAlert.hidden=!r.teacherVisible;
   if(!chaseAlert.hidden)chaseAlert.style.setProperty('--chase-left',String(Math.min(1,(r.teacherUntil-r.elapsed)/CHASE.seconds)));
  }
  if(phase==='run'&&!r.dead){
   updateRouteHUD();updateMechanismFeedback();checkMission();
   if(r.springBoostAt>springCueAt){springCueAt=r.springBoostAt;deck.springJump();}
   const danger=learning.hidden&&phase==='run'?r.entities.find(e=>{
    if(!e.incoming||r.z<(e.appearsAt??0)||Math.abs(e.x-(r.targetLane-1)*2.6)>1.35)return false;
    const near=(e.z-(e.length??0)*.5-r.z)/(r.speed+e.incoming.speed);
    return near>=0&&near<2.35;
   }):undefined;
   if(ribbonTail){
    const alpha=wordRibbonOpacity(r.elapsed-ribbonTail.start,ribbonTail.length);
    if(alpha<=0||danger||!learning.hidden)clearRibbonTail();
    else lettersParty.style.opacity=String(alpha);
   }
   railWarning.hidden=!danger;
   if(danger&&danger.id!==lastRailWarning){lastRailWarning=danger.id;deck.trainWarning();}
   const rolling=r.rollProgress!==null;if(rolling&&!wasRolling)deck.roll();wasRolling=rolling;
   if(!r.grounded&&wasGrounded)airSince=r.elapsed;
   const surf=r.surf,contact=surf?Math.max(surf.landedAt,surf.transferAt):-100;
   if(contact>surfContact){surfContact=contact;deck.surfLanding()}
   else if(r.grounded&&!wasGrounded&&!rolling)deck.land(r.elapsed-airSince>.6);
   if(surf?.active&&surf.route){
    const joint=Math.floor(surf.railMetres/2.85);
    if(joint>surfJoint){surfJoint=joint;deck.surfClack(surf.route==='red'?Math.max(0,Math.min(1,(surf.redSpeed-10)/12)):.30)}
   }
   wasGrounded=r.grounded;
   const slow=r.slowUntil>r.elapsed;deck.setRate(slow?.9:1+(r.speed-13.2)/(25-13.2)*.06);
  }
  const opening=r.beginner?firstDriveCue(r.z):null;
  const quiet=r.beginnerQuiet?'true':'false';
  if(app.dataset.beginner!==quiet)app.dataset.beginner=quiet;
  const routeCue=learning.hidden?surfHint():'';
  const ringPad=!routeCue&&learning.hidden&&r.windClears===0?r.entities.find(e=>{
   const ahead=e.z-WIND_PAD_OFFSET-r.z;
   return e.kind==='hurdle'&&e.variant===9&&!e.windState&&Math.abs(e.x-r.x)<1.05&&
     ahead>=-WIND_PAD_HALF&&ahead<r.speed*1.25;
  }):undefined;
  if(r.dead||phase!=='run'){/* hint hidden above */}
  else if(opening==='move'||opening==='jump')openingCue(opening);
  else if(r.beginner&&r.z<firstGateEnd){hint.hidden=true;delete hint.dataset.step}
  else if(routeCue){hint.textContent=routeCue;hint.hidden=false;delete hint.dataset.step}
  else if(ringPad){
   const ahead=ringPad.z-WIND_PAD_OFFSET-r.z;
   hint.textContent=r.windSail?'风帆就绪 · 经过垫子自动弹起':r.grounded?
    ahead>Math.max(4.2,r.speed*.40)?'前方弹簧垫':'现在起跳':
    ahead>Math.max(WIND_PAD_HALF+.35,r.speed*.18)?'靠近垫子再下滑':'现在下滑 · 砸垫反弹';
   hint.hidden=false;
  }
  else if(mode&&r.z>=11&&r.z<48&&(r.targetLane===2||r.z<25)){hint.textContent='右轨 · 沿金币上检修坡道';hint.hidden=false}
  else if(mode&&r.z>=48&&r.z<60&&r.onRoof){hint.textContent='车顶间隙 · 上滑起跳';hint.hidden=false}
  else if(!routeCue&&r.revives===0){hint.hidden=true;delete hint.dataset.step}
  else if(r.revives>0&&r.elapsed>r.lastHitTime+3)hint.hidden=true;
  if(r.elapsed>cueTime)toast.hidden=true;
  if(phase==='run'&&r.stumble>0&&r.lastHitTime>grazeAt&&r.lastHit!=='shield'&&r.lastHit!=='board'&&!r.dead){
   grazeAt=r.lastHitTime;deck.graze();if(learning.hidden&&toast.hidden&&r.teacherChasing){note('擦碰！老师追近了',.8,'graze');pop(toast,[{opacity:.4,translate:'-4px 0'},{opacity:1,translate:'0 0'}],230)}
  }
  if(r.elapsed>=nextPart){if(learning.hidden&&phase==='run')note(`学习小节完成 · 已答对 ${lesson.correct} 题`,1.8);nextPart+=120}
 }
 if((import.meta.env.DEV||import.meta.env.MODE==='qa')&&new URLSearchParams(location.search).has('qa')&&phase!=='run'){
  const qa=globalThis as any; if(qa.__qa)Object.assign(qa.__qa,{phase,crashProgress:world?.crashProgress,partyProgress:world?.wordPartyProgress,lastHit:r.lastHit,surf:r.surf,teacherPursuits:r.teacherPursuits,teacherChasing:r.teacherChasing,teacherVisible:r.teacherVisible,teacherOnScreen:world?.teacherOnScreen??false,teacherX:world?.teacherX??null,teacherUntil:r.teacherUntil,lastWall:r.lastWall,partyFrame:phase==='party'?poseReel(r,{...quietReel,party:world?.wordPartyProgress??0},reduced()):null,letterCount:r.lettersCollected,missionsThisRun});
 }
 if(world){
  try{
   if(!document.hidden){
    const moving=phase==='run'||phase==='party'||phase==='impact';
    if(moving||visualPhase!==phase||world.needsResize||phase==='title'&&frame++<3){
     world.render(r,phase==='run'?dt:phase==='party'?dt*.20:phase==='title'?dt:0);
     visualPhase=phase;
    }
   }
  }catch(e){
   console.error(e);
   try{if(world.useCanvas())visualPhase=undefined;else world=undefined}
   catch{world=undefined}
  }
 }
 requestAnimationFrame(tick)
}
try{world=new World(canvas,graphicsMode(save.graphics),new URLSearchParams(location.search).get('graphics-recovery')==='1');world.setRunnerSkin(runnerSkin(save.runnerSkin))}catch(e){console.warn('WebGL unavailable',e)}
document.addEventListener('pointerdown',()=>{if(save.sound)deck.unlock()},{once:true});
r=new Runner(721041,true);splash();
if(accountEnabled)cloudSaves=startCloudSaves(save,()=>phase==='title'||phase==='settings'||phase==='shop'||phase==='leaderboard',()=>{
 if(phase==='title'&&!by<HTMLDialogElement>('account-dialog')?.open)splash();
 if(phase==='settings')screen.querySelectorAll<HTMLButtonElement>('[data-goal]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.goal)===goalOf(save))));
 if(phase==='shop'&&!shopBusy&&!screen.querySelector('dialog[open]')&&shopSignature!==shopBalance())openShop(shopMessage);
});
requestAnimationFrame(tick);
if((import.meta.env.DEV||import.meta.env.MODE==='qa')&&new URLSearchParams(location.search).has('qa')){
 Object.assign(globalThis,{__qaLegacyPractice:()=>start([],true,721041),__qaBoardRun:(bar=false)=>{
  start([],false,721041);letterDeck=[];mission=undefined;r.setLetterTarget(0);updateLetters();
  r.entities.splice(0,r.entities.length,
   {id:-551,kind:'power',variant:5,x:0,y:.95,z:8,length:0},
   bar?{id:-552,kind:'bar',variant:0,x:0,y:0,z:18,length:.75}:{id:-552,kind:'train',variant:0,x:0,y:0,z:29,length:12});
 },__qaFeatherRun:()=>{
  start([],false,721041);letterDeck=[];mission=undefined;r.setLetterTarget(0);updateLetters();
  r.entities.splice(0);r.grantStudyPrize(2);
 },__qaRingPadRun:()=>{
  start([],false,721041);letterDeck=[];mission=undefined;r.setLetterTarget(0);updateLetters();
  r.entities.splice(0,r.entities.length,{id:-553,kind:'hurdle',variant:9,x:0,y:0,z:32,length:.80});
 },__qaSpringRun:()=>{
  start([],true,721041);letterDeck=[];mission=undefined;r.setLetterTarget(0);updateLetters();
  r.entities.push({id:-554,kind:'power',variant:4,x:0,y:.95,z:8,length:0});
 },__qaRocketRun:()=>{
  start([],true,721041);letterDeck=[];mission=undefined;r.setLetterTarget(0);updateLetters();
  r.entities.splice(0,r.entities.length,{id:-556,kind:'power',variant:3,x:0,y:.95,z:3,length:0});
 },__qaTrafficRun:()=>{
  start([],false,721041);letterDeck=[];mission=undefined;r.setLetterTarget(0);updateLetters();
 },__qaLetterRun:(long=false)=>{
  // Test from the final pickup; these fixtures never enter a learner's deck.
  const word=long?'extraordinary':'a';
  start([],true,721041,{id:'qa.final-letter',word,pos:long?'adj.':'art.',meaning:long?'非凡的':'一个',levels:['4'],cue:word,options:['多个','零个'],rank:1});
  if(long){
   r.lettersCollected=word.length-1;lastLetterCount=r.lettersCollected;
   for(const e of r.entities)if(e.kind==='letter')e.variant=r.lettersCollected;
  }
 },__qaStartReview:(id:string,qaSeed:number)=>{
  const w=bank(save.level).find(x=>x.id===id);if(w)start([w],true,qaSeed);
 }});
}

import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
const base=process.argv[2], staticPath=process.env.STATIC_BUILD&&path.resolve(process.env.STATIC_BUILD);
if(!base)throw new Error('Usage: node tests/browser.mjs <dev server URL>');
const recording=process.env.RECORD==='1';
const out=process.env.QA_OUTPUT||'qa-output';await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const url=new URL(base);url.searchParams.set('qa','1');
const setup=async(mobile)=>{
 const context=await browser.newContext(mobile?{viewport:{width:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true}:{viewport:{width:1280,height:900}});
 if(staticPath){
  await context.route('**/*',async route=>{
   const u=new URL(route.request().url());const relative=decodeURIComponent(u.pathname.replace(/^\//,'')||'index.html');
   const file=path.resolve(staticPath,relative);
   if(u.origin!==new URL(base).origin||!file.startsWith(staticPath+'/'))return route.abort();
   try{await fs.access(file);return route.fulfill({path:file})}catch{return route.fulfill({status:404,body:'not found'})}
  })
 }
 const p=await context.newPage();const logs=[];p.on('pageerror',e=>logs.push(String(e)));
 await p.goto(url.toString());await p.getByRole('heading',{name:'单词快跑'}).waitFor();return {context,p,logs};
};
const {context,p,logs}=await setup(true), cdp=await context.newCDPSession(p), video=[];
let take=[];
if(recording){
 await fs.mkdir(out+'/frames',{recursive:true});
 cdp.on('Page.screencastFrame',e=>{
  void cdp.send('Page.screencastFrameAck',{sessionId:e.sessionId}).catch(()=>{});
  if(!e.metadata.timestamp)return;
  const path=`frames/f${String(video.length).padStart(6,'0')}.jpg`;
  video.push({path,t:e.metadata.timestamp});take.push(fs.writeFile(out+'/'+path,Buffer.from(e.data,'base64')));
 });
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:75,maxWidth:390,maxHeight:844,everyNthFrame:1});
}
async function swipe(dir){
 const offsets={left:[-92,0],right:[92,0],jump:[0,-98],slide:[0,98]}, [dx,dy]=offsets[dir], x=194,y=681;
 const fire=(type, q)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:q});
 await fire('touchStart',[{x,y,id:0}]);
 await fire('touchMove',[{x:x+dx,y:y+dy,id:0}]);
 await fire('touchEnd',[]);
}
const state=()=>p.evaluate(()=>globalThis.__qa);
const range=(n)=>p.waitForFunction(t=>globalThis.__qa?.z>=t,n,{timeout:35000});
const fail=async where=>{throw new Error(where+': '+JSON.stringify(await state(),null,1).slice(0,2200))};
async function lane(l){
 for(let i=0;i<3;i++){
  const s=await state();if(s.targetLane===l)break;const target=s.targetLane+(s.targetLane<l?1:-1);
  await swipe(s.targetLane>l?'left':'right');
  await p.waitForFunction(t=>globalThis.__qa?.targetLane===t,target,{timeout:2000});
 }
 await p.waitForFunction(l=>globalThis.__qa?.lane===l,l,{timeout:2300});
}
async function reachQuestion(which){
 await p.waitForFunction(w=>globalThis.__qa?.answer&&globalThis.__qa.revealed&&globalThis.__qa.seen===w,which,{timeout:35000});
 return state();
}
const report=[];
try {
 // Preserve the original fixed-course power/recall regression. The public
 // button and its three new paths are covered in surf-browser.mjs.
 await p.evaluate(()=>globalThis.__qaLegacyPractice());
 await p.waitForFunction(()=>globalThis.__qa?.z>4);
 await lane(2);await range(38);
 assert((await state()).onRoof,'entered rooftop via ramp');assert.equal((await state()).backend,'webgl2');
 await range(51.5);await swipe('jump');await range(60.8);
 assert((await state()).y>2.55,'jump stayed above the second roof');
 await range(73);assert((await state()).onRoof,'landed on second roof');await range(95);assert((await state()).y<.45,'returned to ground');
 await swipe('slide');await p.waitForFunction(()=>globalThis.__qa?.roll>.24&&globalThis.__qa.roll<.86);
 report.push('390×844 touch: right lane, ramp, jump gap, second roof, return to ground, down-swipe forward roll');
 await p.locator('#wordcard.quick-teach').waitFor({timeout:3000});
 const preview=await state();assert(preview.answer.guided);assert(preview.elapsed<8.4);assert.equal(await p.locator('.lane-tag').count(),0);
 const q1=await reachQuestion(0);
 assert(q1.elapsed<9.6);assert.equal(q1.answer.w.word,'maintain');
 assert(await p.locator('.lane-tag').count()===3);
 const beforeCommit=await p.evaluate(id=>JSON.parse(localStorage.getItem('wordrail.learning.v1')).records[id],q1.answer.w.id);
 assert.equal(beforeCommit.attempts,0);
 assert(!q1.entities.some(e=>e.kind==='coin'&&e.z>=q1.zone.start&&e.z<q1.zone.line));
 assert.deepEqual(q1.gateOptions,q1.answer.options,'the world receives all three answers in physical lane order');
 assert.equal(await p.locator('#lanes').evaluate(e=>getComputedStyle(e).clip),'rect(0px, 0px, 0px, 0px)','no floating visible menu');
 const wrong=q1.answer.correct===2?0:2;
 await lane(wrong===2?0:2);await lane(wrong);
 await p.waitForFunction(()=>globalThis.__qa?.seen===1,null,{timeout:9000});
 assert.equal((await state()).correct,0);
 const firstAfter=await state();assert(firstAfter.elapsed-q1.elapsed>=2.5&&firstAfter.elapsed-q1.elapsed<2.86);
 assert.equal(firstAfter.coins,q1.coins,'no ordinary pickups or bonuses during an incorrect answer');
 assert.equal(await p.locator('#toast').textContent(),q1.answer.w.word+' ＝ '+q1.answer.w.meaning);
 report.push('First guided preview in under 8.4 s; three scene-bound gate options (no HUD menu); two-lane wrong answer and correction');
 await lane(1);await range(166.9);
 assert((await state()).magnetUntil>(await state()).elapsed);
 assert.match(await p.locator('[data-perk=magnet]').getAttribute('aria-label'),/磁铁/);
 await lane(2);
 const q2=await reachQuestion(1);
 assert(q2.elapsed<15.3&&q2.answer.w.id!==q1.answer.w.id);
 await lane(q2.answer.correct);
 const justBeforeReward=(await state()).coins;
 await p.waitForFunction(()=>globalThis.__qa?.seen===2,null,{timeout:9000});
 assert.equal((await state()).correct,1);assert((await state()).coins>=justBeforeReward+6);
 assert.match(await p.locator('#toast').textContent(),/答对！\+6 金币/);
 assert.equal((await state()).season,1);assert.match(await p.locator('#seasonHud').textContent(),/夏季海岸/);
 report.push('Next distinct question around 15 s and reward; magnet pickup and automatic spring-to-summer transition');
 await range(260.6);await lane(0);
 const q3=await reachQuestion(2);assert(q3.elapsed<22.8&&q3.answer.review&&!q3.answer.guided);
 assert.equal(q3.answer.w.id,q1.answer.w.id);assert.notEqual(q3.answer.correct,q1.answer.correct);await lane(q3.answer.correct);
 await p.waitForFunction(()=>globalThis.__qa?.seen===3,null,{timeout:9000});
 assert.equal((await state()).correct,2);report.push('After an intervening different word, the missed word returns without a hint on a different lane');
 await lane(1);await range(370);
 assert((await state()).shield);assert.match(await p.locator('[data-perk=shield]').getAttribute('aria-label'),/护盾/);
 await lane(0);
 await p.waitForFunction(()=>globalThis.__qa?.lastPower?.event==='used',null,{timeout:4500});
 assert.equal((await state()).phase,'run');assert.equal((await state()).shield,false);
 assert.match(await p.locator('#powerannounce').textContent(),/抵挡/);
 await p.locator('#pause').tap();await p.getByRole('button',{name:'重新开始'}).tap();
 await p.waitForFunction(()=>globalThis.__qa?.phase==='run'&&globalThis.__qa.z<14,null,{timeout:5000});
 await lane(0);
 await p.getByRole('heading',{name:'紧急制动！'}).waitFor({timeout:10000});
 await p.getByRole('button',{name:'直接结算'}).tap();
 await p.getByRole('heading',{name:/抵达终点/}).waitFor({timeout:10000});
 await p.getByRole('button',{name:/带着错词再跑|带着这些词再跑|再跑一局/}).tap();
 await p.waitForFunction(()=>globalThis.__qa?.z>4&&globalThis.__qa?.z<20,null,{timeout:5000});
 report.push('Shield absorbs a train hit, restart resets powers, normal collision still resolves and restarts');
 await p.reload();
 const afterReload=await p.evaluate(id=>JSON.parse(localStorage.getItem('wordrail.learning.v1')).records[id],q1.answer.w.id);
 assert.equal(afterReload.attempts,2);assert.equal(afterReload.correct,1);
 for(const w of [320,375,430]){
  await p.setViewportSize({width:w,height:700});
  const b=await p.locator('#start').boundingBox();
  assert(b&&b.x>=0&&b.x+b.width<=w,'fits phone width '+w);
 }
 report.push('Reload retained 2 committed answers; start button usable at 320/375/430 widths');
 await p.setViewportSize({width:390,height:844});
 const seasons=['春 · 草原','夏 · 海岸','秋 · 针叶林','冬 · 雪山'];
 const seasonNames=['春季草原','夏季海岸','秋季针叶林','冬季雪山'];
 for(let i=0;i<4;i++){
  await p.getByRole('button',{name:seasons[i],exact:true}).tap();
  await p.getByRole('button',{name:'试跑线路'}).tap();
  await p.waitForFunction(i=>globalThis.__qa?.phase==='run'&&globalThis.__qa.season===i&&globalThis.__qa.z>19,i);
  assert.equal(await p.locator('#seasonHud').textContent(),seasonNames[i]);
  await p.screenshot({path:out+'/season-'+i+'.png'});
  await p.locator('#pause').tap();await p.getByRole('button',{name:'返回站台'}).tap();
 }
 report.push('All four selectable railway environments render on 390×844 mobile');
 if(recording){await p.waitForTimeout(200);await cdp.send('Page.stopScreencast')}
 const desktop=await setup(false), d=desktop.p;
 await d.getByRole('button',{name:/六级.*CET-6/}).click();await d.getByRole('button',{name:'试跑线路'}).click();
 await d.waitForFunction(()=>globalThis.__qa?.z>3);
 await d.keyboard.press('a');await d.waitForFunction(()=>globalThis.__qa?.lane===0);
 await d.keyboard.press('ArrowRight');await d.keyboard.press('d');await d.waitForFunction(()=>globalThis.__qa?.lane===2);
 await d.keyboard.press('w');await d.waitForFunction(()=>globalThis.__qa?.y>.5);
 await d.keyboard.press('s');await d.waitForFunction(()=>globalThis.__qa?.y<.15&&globalThis.__qa.roll!==null);await d.waitForFunction(()=>globalThis.__qa?.roll>.4);
 await d.keyboard.press('Escape');assert(await d.getByRole('heading',{name:'临时停车'}).isVisible());
 const paused=await d.locator('#distance').textContent();await d.waitForTimeout(500);assert.equal(await d.locator('#distance').textContent(),paused);
 await d.getByRole('button',{name:'继续跑'}).click();await d.waitForFunction(()=>document.querySelector('#app').dataset.phase==='run');
 await d.reload();assert(await d.getByRole('button',{name:/六级.*CET-6/}).getAttribute('aria-pressed')==='true');
 await d.getByRole('button',{name:'打开词本'}).click();assert(await d.getByRole('heading',{name:'线路词本'}).isVisible());
 assert.match(await d.locator('#wordtotal').textContent(), /[3-9],\d{3} 条/);
 assert.equal(await d.locator('.entries article').count(),24);
 await d.getByRole('button',{name:'下一页'}).click();assert.match(await d.locator('#bookpage').textContent(),/^2 \/ /);
 await d.getByRole('button',{name:'高频'}).click();assert.equal(await d.locator('.high-badge').count(),24);
 await d.getByRole('button',{name:'全部',exact:true}).click();
 await d.getByRole('searchbox',{name:'搜索词本'}).fill('maintain');assert((await d.locator('.entries article').count())>0);
 assert.match(await d.locator('.entries article').first().textContent(),/maintain/i);
 await d.getByRole('button',{name:'待复习'}).click();assert.equal(await d.locator('.entries article').count(),0);
 report.push('1280×900 keyboard: consecutive lane changes, jump/fast-fall, pause/resume freeze, Tier 6 persists after reload; glossary filter');
 assert.deepEqual([...logs,...desktop.logs],[]);
 await d.screenshot({path:out+'/desktop-glossary.png'});
 await fs.writeFile(out+'/results.json',JSON.stringify(report,null,2)+'\n');console.log(report.join('\n'));
} catch(e){await p.screenshot({path:out+'/failure.png'}).catch(()=>{});console.error(e);process.exitCode=1}
finally {
 if(recording&&video.length>3){
  try{await cdp.send('Page.stopScreencast')}catch{}
  await Promise.all(take);
  const list=video.map((f,i)=>`file '${f.path}'\nduration ${Math.max(.015,(video[i+1]?.t??f.t+.035)-f.t).toFixed(5)}\n`).join('')+`file '${video.at(-1).path}'\n`;
  await fs.writeFile(out+'/frames.txt',list);
  const result=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','concat','-safe','0','-i',out+'/frames.txt','-vf','fps=20,format=yuv420p','-c:v','libx264','-preset','fast','-crf','24','-movflags','+faststart',out+'/wordrail-mobile.mp4'],{stdio:'inherit'});
  if(result.status!==0)process.exitCode=1;
 }
 await browser.close()
}

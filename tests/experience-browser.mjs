import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import path from 'node:path';

const root=process.env.STATIC_BUILD&&path.resolve(process.env.STATIC_BUILD);
const site=new URL(process.argv[2]??'http://wordrail.test/');site.searchParams.set('qa','1');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
const map=(f)=>JSON.stringify(f);
async function page(width,canvas=false){
 const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 if(root)await context.route('**/*',async route=>{
  const u=new URL(route.request().url()),p=path.resolve(root,decodeURIComponent(u.pathname.slice(1)||'index.html'));
  if(u.origin!==site.origin||!p.startsWith(root+'/'))return route.abort();
  try{await route.fulfill({path:p})}catch{return route.fulfill({status:404,body:'not found'})}
 });
 if(canvas)await context.addInitScript(()=>{const native=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(t,...a){return /^webgl/i.test(t)?null:native.call(this,t,...a)};
 });
 const p=await context.newPage(), errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(site.href);await p.getByRole('heading',{name:'单词快跑'}).waitFor();
 return {p,context,errors};
}
const frame=(p)=>p.evaluate(()=>globalThis.__qa);

try{
 if(process.env.EGG_ONLY!=='1'&&process.env.WALL_ONLY!=='1'){
 for(const fallback of [false,true]){
  const {p,context,errors}=await page(fallback?320:390,fallback);
  await p.evaluate(()=>globalThis.__qaLetterRun());
  const l=await p.waitForFunction(()=>globalThis.__qa?.entities.find(e=>e.kind==='letter'&&e.z>globalThis.__qa.z),null,{timeout:12000}).then(h=>h.jsonValue());
  assert(l.z<30,'fixed-course QA letter is on the early flat apron: '+map(l));
  const target=Math.round(l.x/2.6)+1;
  for(let i=0;i<2&&(await frame(p)).targetLane!==target;i++)await p.keyboard.press((await frame(p)).targetLane>target?'ArrowLeft':'ArrowRight');
  await p.locator('#letters-party').waitFor({timeout:17000});
  const text=await p.locator('#letters-party').innerText();
  assert.match(text,/字母拼齐/);assert.match(text,/\+25 金币/);
  assert.match(await p.locator('.word-ribbon .word-meaning').innerText(),/[\u3400-\u9fff]/);
  assert.equal((await frame(p)).backend,fallback?'canvas':'webgl2');
  const before=await frame(p);
  await p.waitForFunction(()=>globalThis.__qa?.partyProgress>.25,null,{timeout:9000});
  assert.equal(before.z,(await frame(p)).z,'no runner progress during slow-motion celebration');
  await p.waitForFunction(()=>{const s=globalThis.__qa,c=s?.partyFrame;return s?.partyProgress>.45&&s.partyProgress<.66&&c?.y>s.y+1.45&&Math.abs(Math.PI-c.yaw)<.03&&c.salute>.94&&c.smile>.95},null,{timeout:8000});
  if(process.env.SPIN_SHOTS)await p.screenshot({path:process.env.SPIN_SHOTS+'/'+(fallback?'canvas':'webgl')+'-salute.png'});
  await p.waitForFunction(()=>globalThis.__qa?.missionsThisRun===1&&globalThis.__qa.phase==='run',null,{timeout:10000});
  assert((await frame(p)).coins>=25);assert.equal((await frame(p)).letterCount,0);
  await context.close();assert.deepEqual(errors,[]);
  console.log('PASS:('+ (fallback?'Canvas, 320 px':'WebGL, 390 px') +') actual letter pickup, no jump input needed, word reveal/+25, one-arm front-facing smile above the rails, then resume');
 }
 if(process.env.CELEBRATION_ONLY!=='1'){
 const {p,context,errors}=await page(390);
 await p.getByRole('button',{name:'试跑线路'}).tap();
 await p.waitForFunction(()=>globalThis.__qa?.z>=3);
 await p.keyboard.press('ArrowLeft');
 await p.locator('#impact').waitFor({timeout:12000});
 await p.waitForFunction(()=>globalThis.__qa?.crashProgress>.26&&globalThis.__qa?.phase==='impact',null,{timeout:7500});
 assert.match(await p.locator('#impact').innerText(),/撞车/);
 await p.getByRole('heading',{name:'紧急制动！'}).waitFor({timeout:5000});
 await p.getByRole('button',{name:'直接结算'}).click();
 await p.getByRole('heading',{name:/抵达终点/}).waitFor();
 assert.deepEqual(errors,[]);await context.close();
 console.log('PASS: actual side-lane train collision advances through cartoon impact before the revive/score menu');
 const traffic=await page(390), t=traffic.p;
 const waitZ=z=>t.waitForFunction(x=>(globalThis.__qa?.phase==='run')&&globalThis.__qa.z>=x,z,{timeout:17000});
 await t.evaluate(()=>globalThis.__qaTrafficRun());
 await waitZ(8);await t.keyboard.press('ArrowRight');await waitZ(51.6);await t.keyboard.press('ArrowUp');
 await waitZ(160);await t.keyboard.press('ArrowLeft');await t.keyboard.press('ArrowLeft');
 await waitZ(196);await t.keyboard.press('ArrowRight');
 await waitZ(259);await t.locator('#rail-warning').waitFor({timeout:12000});
 const first=(await frame(t)).entities.find(e=>e.incoming&&e.z>250);
 assert(first?.incoming?.speed>10,'approaching livery on a moving entity');
 await waitZ(279);
 const moving=(await frame(t)).entities.find(e=>e.id===first.id);
 assert(moving.z<first.incoming.initialZ-1,'train actually moved toward the player');
 await t.keyboard.press('ArrowRight');await waitZ(331);
 assert.equal((await frame(t)).targetLane,2);assert.deepEqual(traffic.errors,[]);
 await traffic.context.close();console.log('PASS: visible oncoming warning, actual train motion and successful escape to the next lane');
 }
 }
 if(process.env.CELEBRATION_ONLY!=='1'&&process.env.EGG_ONLY!=='1'){
 const wall=await page(390), p=wall.p;
 await p.getByRole('button',{name:'试跑线路'}).tap();
 await p.waitForFunction(()=>globalThis.__qa?.z>2);
 await p.keyboard.press('ArrowRight');
 await p.waitForFunction(()=>globalThis.__qa?.x>2.10);
 await p.keyboard.press('ArrowRight');
 await p.locator('#chase-alert').waitFor({timeout:7000});
 const hit=await frame(p);assert(hit.lastWall.side===1&&hit.teacherChasing);
 await p.waitForFunction(t=>globalThis.__qa?.elapsed>t+.4,hit.lastWall.at);
 await p.keyboard.press('ArrowRight');
 await p.waitForFunction(()=>globalThis.__qa?.lastWall?.serial>=2,null,{timeout:7000});
 assert.equal((await frame(p)).phase,'run');
 await p.keyboard.press('ArrowLeft');
 await p.getByText('抓到了！',{exact:true}).waitFor({timeout:12000});
 assert.equal((await frame(p)).lastHit,'caught');
 await p.getByRole('heading',{name:'老师追上你了！'}).waitFor({timeout:7000});
 await p.getByRole('button',{name:'直接结算'}).click();
 await p.getByRole('heading',{name:/抵达终点/}).waitFor({timeout:7000});
 assert.deepEqual(wall.errors,[]);await wall.context.close();
 console.log('PASS: two sustained boundary bumps start/refresh the chase and stay playable; only the next actual obstacle catches and opens a separate result');
 }
 if(process.env.CELEBRATION_ONLY!=='1'&&process.env.WALL_ONLY!=='1'){
 const egg=await page(390), e=egg.p, until=z=>e.waitForFunction(x=>globalThis.__qa?.z>=x,z,{timeout:16500});
 await e.evaluate(()=>globalThis.__qaStartReview('ec.magnetic',721041));
 await until(5);await e.keyboard.press('ArrowRight');await until(51.6);await e.keyboard.press('ArrowUp');
 await e.waitForFunction(()=>globalThis.__qa?.answer?.w.id==='ec.magnetic'&&globalThis.__qa.revealed,null,{timeout:17000});
 let q=await frame(e);assert.equal(q.wordMagnetUntil,0);assert.equal(await e.locator('.egg-perk').count(),0);
 for(let i=0;i<2&&q.targetLane!==q.answer.correct;i++){
  const step=q.targetLane+(q.targetLane<q.answer.correct?1:-1);
  await e.keyboard.press(q.targetLane<step?'ArrowRight':'ArrowLeft');
  await e.waitForFunction(v=>globalThis.__qa?.targetLane===v,step,{timeout:2300});q=await frame(e);
 }
 await e.getByText(/MAGNETIC · 磁力全开/).waitFor({timeout:10000});
 q=await frame(e);assert(q.wordMagnetUntil-q.elapsed>5);assert.equal(q.correct,1);
 assert.deepEqual(egg.errors,[]);await egg.context.close();
 console.log('PASS: magnetic hides its perk during the question, then activates cross-lane attraction only after the correct gate');
 }
}finally{await browser.close();}

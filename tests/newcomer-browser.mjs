import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';

const url=new URL(process.argv[2]??'http://localhost:5173/');url.searchParams.set('qa','1');
const launch={headless:true,executablePath:process.env.CHROMIUM??'/usr/bin/chromium',
 args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']};
const backend=process.env.NEWCOMER_BACKEND??'webgl2';
const browser=await chromium.launch(launch);
try{
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:'reduce'});
 await mobile.addInitScript(backend=>{
  const storage='wordrail.learning.v1';
  if(!localStorage.getItem(storage))localStorage.setItem(storage,JSON.stringify({graphics:'smooth',sound:false,level:'4',records:{}}));
  if(backend==='canvas'){
   const get=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...args){return /^webgl/i.test(type)?null:get.call(this,type,...args)};
  }
 },backend);
 const p=await mobile.newPage(),cdp=await mobile.newCDPSession(p),warnings=[];
 p.on('pageerror',e=>warnings.push(String(e)));
 const qa=()=>p.evaluate(()=>globalThis.__qa);
 const wait=(fn,a)=>p.waitForFunction(fn,a,{timeout:50000}).catch(async error=>{
  const now=await qa().catch(()=>null);
  if(now){delete now.entities;console.error(JSON.stringify(now).slice(0,5600))}
  throw error;
 });
 const dist=z=>wait(z=>globalThis.__qa?.phase==='run'&&globalThis.__qa.z>=z,z);
 const gesture=async(d)=>{
  const x=195,y=595,[dx,dy]=d==='right'?[90,0]:d==='left'?[-90,0]:d==='slide'?[0,80]:[0,-80];
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx,y:y+dy,id:1}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 };
 const toLane=async(target)=>{
  const q=await qa();
  for(let n=q.targetLane;n!==target;n+=n<target?1:-1)await gesture(n<target?'right':'left');
  await wait(t=>globalThis.__qa?.lane===t,target);
 };
 await p.goto(url.href);
 if(process.env.NEWCOMER_ONLY!=='ring'){
 await p.locator('#start').tap();
 await dist(3);
 const start=await qa();assert(start.beginner);assert.equal(start.backend,backend);
 assert.match(await p.locator('#runnerhint').innerText(),/左右滑.*换道/);
 assert(!await p.locator('#powers').isVisible()&&!await p.locator('#letterhud').isVisible());
 await toLane(2);
 await dist(32.5);
 assert.match(await p.locator('#runnerhint').innerText(),/上滑.*跳过矮栏/);
 await gesture('jump');await dist(37);
 assert((await qa()).y>.85&&!(await qa()).stumble);
 await dist(52);await toLane(1);
 await wait(()=>globalThis.__qa?.revealed&&globalThis.__qa.seen===0);
 const before=await qa();
 assert.match(await p.locator('#wordcard small').innerText(),/跑进答案那条轨/);
 assert(!await p.locator('#runnerhint').isVisible()&&!await p.locator('#powers').isVisible());
 await toLane(before.answer.correct);
 await wait(()=>globalThis.__qa?.seen===1&&globalThis.__qa.correct===1);
 assert((await qa()).elapsed-before.elapsed>3.9);
 assert(await p.evaluate(()=>JSON.parse(localStorage.getItem('wordrail.learning.v1')).intro));
 await toLane(1);
 await wait(()=>globalThis.__qa?.lastPower?.kind==='magnet');
 const item=p.locator('[data-perk=magnet]');
 await item.waitFor();
 assert.equal(await item.textContent(),'');
 assert.match(await item.getAttribute('aria-label'),/磁铁，剩余/);
 const value=()=>item.evaluate(e=>e.style.getPropertyValue('--power-left'));
 await wait(()=>Number(document.querySelector('[data-perk=magnet]')?.style.getPropertyValue('--power-left'))>.1);
 const initial=Number(await value());
 await wait(start=>{
  const chip=document.querySelector('[data-perk=magnet]');
  return !!chip&&Number(chip.style.getPropertyValue('--power-left'))<start-.02;
 },initial);
 await p.locator('#pause').tap();
 const stalled=await qa();await p.waitForTimeout(350);
 assert.equal((await qa()).z,stalled.z);
 await p.reload();await p.locator('#start').tap();await dist(5);
 assert(!(await qa()).beginner,'a returning player skips the intro');
 await p.evaluate(()=>globalThis.__qaBoardRun());
 await wait(()=>globalThis.__qa?.boardRiding);
 const board=p.locator('[data-perk=board]');
 await board.waitFor();assert.equal(await board.textContent(),'');
 assert.match(await board.getAttribute('aria-label'),/轨道滑板，剩余/);
 await wait(()=>globalThis.__qa?.lastPower?.kind==='board'&&globalThis.__qa.lastPower.event==='used');
 assert.equal((await qa()).phase,'run');assert(!(await qa()).boardRiding);
 await p.evaluate(()=>globalThis.__qaFeatherRun());
 await wait(()=>globalThis.__qa?.featherTicket&&globalThis.__qa.z>1);
 await gesture('jump');await wait(()=>globalThis.__qa?.y>.6);
 assert(!(await qa()).featherGliding);
 await gesture('jump');await wait(()=>globalThis.__qa?.featherGliding);
 assert(!(await qa()).featherTicket);
 await p.locator('[data-perk=glide]').waitFor();
 await gesture('slide');await wait(()=>globalThis.__qa?.featherGliding===false);
 assert.equal((await qa()).phase,'run');
}
 if(process.env.NEWCOMER_ONLY!=='intro'){
 await p.evaluate(()=>globalThis.__qaRingPadRun());
 // Wait for the first frame of the new run, not the previous hover frame.
 await wait(()=>globalThis.__qa?.phase==='run'&&globalThis.__qa.z<8);
 const ringInput=(a)=>p.keyboard.press(a==='jump'?'ArrowUp':'ArrowDown');
 await dist(17.5);await ringInput('jump');
 await wait(()=>globalThis.__qa?.z>=23.05&&globalThis.__qa.y>1.2);
 await ringInput('slide');
 await wait(()=>globalThis.__qa?.ringPadBounceAt>0);
 await wait(()=>globalThis.__qa?.windClears===1);
 assert.equal((await qa()).phase,'run');
 }
 assert.deepEqual(warnings,[]);
 console.log('PASS: '+backend+(process.env.NEWCOMER_ONLY==='ring'?', keyboard jump + slam + spring ring':', 390px touch onboarding, ring HUD, board impact, glide cancel; keyboard spring-pad slam'));
 await mobile.close();
}finally{await browser.close()}

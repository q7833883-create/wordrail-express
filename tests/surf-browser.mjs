import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';

const url=new URL(process.argv[2]??'http://localhost:5173/');
url.searchParams.set('qa','1');
const backends=(process.env.SURF_BACKENDS??'webgl2,canvas').split(',');
const routes=(process.env.SURF_ROUTES??'red,slow,miss').split(',');
const out=process.env.QA_OUTPUT??'qa-output/surf';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM??'/usr/bin/chromium',
 args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
for(const backend of backends)for(const route of routes){
 const keys=route==='miss'&&backend==='webgl2';
 const context=await browser.newContext(keys?{viewport:{width:1120,height:800}}:{
  viewport:backend==='canvas'?{width:320,height:720}:{width:390,height:844},
  deviceScaleFactor:1,hasTouch:true,isMobile:true,reducedMotion:backend==='canvas'?'reduce':'no-preference',
 });
 await context.addInitScript(backend=>{
  // Visually verify relative speed without help from sound.
  localStorage.setItem('wordrail.learning.v1',JSON.stringify({graphics:'smooth',sound:false,level:'4',intro:true,records:{}}));
  sessionStorage.clear();
  if(backend==='canvas'){
   const original=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...args){
    return /^webgl/i.test(type)?null:original.call(this,type,...args);
   };
  }
 },backend);
 const page=await context.newPage(),cdp=await context.newCDPSession(page),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 const state=()=>page.evaluate(()=>globalThis.__qa);
 const wait=(p,a)=>page.waitForFunction(p,a,{timeout:62000});
 const dist=z=>wait(v=>globalThis.__qa?.phase==='run'&&globalThis.__qa.z>=v,z);
 const screenshot=(name)=>process.env.SURF_NO_SCREENSHOTS==='1'?Promise.resolve():page.screenshot({path:`${out}/${backend}-${route}-${name}.png`,timeout:10000});
 const press=async a=>{
  const {width,height}=page.viewportSize(),x=width*.49,y=height*.66;
  if(keys){await page.keyboard.press(({right:'ArrowRight',left:'ArrowLeft',jump:'ArrowUp'})[a]);return;}
  const [dx,dy]=({right:[75,0],left:[-75,0],jump:[0,-80]})[a];
  const touch=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
  await touch('touchStart',[{x,y,id:1}]);await touch('touchMove',[{x:x+dx,y:y+dy,id:1}]);await touch('touchEnd',[]);
 };
 const lane=async target=>{
  const p=(await state()).targetLane;
  for(let from=p;from!==target;from+=from<target?1:-1)await press(from<target?'right':'left');
  await wait(target=>globalThis.__qa?.lane===target,target);
 };
 try{
  if(backend==='canvas'&&route==='slow')await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  await page.goto(url.href);
  await page.getByRole('button',{name:'试跑线路'}).click();
  await dist(5);await lane(2);await dist(51.4);await press('jump');await dist(94);
  const begin=await state();
  assert.equal(begin.backend,backend);assert(begin.surf);
  const start=begin.surf.start,end=begin.surf.end;
  await wait(()=>globalThis.__qa?.revealed&&globalThis.__qa.seen===0);
  const q1=await state();await lane(q1.answer.correct===1?0:1);
  await wait(()=>globalThis.__qa?.seen===1);
  await dist(start+19);await lane(2);
  const beforeOvertake=await state();
  const red=beforeOvertake.entities.find(e=>e.surf==='red-deck');
  assert(red.z<beforeOvertake.z,'the same deck begins by coming from behind');
  await dist(start+53);const afterOvertake=await state();
  const deck=afterOvertake.entities.find(e=>e.surf==='red-deck');
  assert.equal(red.id,deck.id);assert(deck.z>afterOvertake.z+17);
  const priorLetters=afterOvertake.letterCount;
  if(route!=='miss'){
   if(backend==='webgl2'&&route==='red'){await dist(start+72);await screenshot('blue-pad');}
   await dist(start+84);await press('jump');
   await wait(()=>globalThis.__qa?.surf?.route==='red'&&globalThis.__qa.onRoof);
   const landing=await state();assert(landing.elapsed<30);
   await wait(()=>globalThis.__qa?.surfTransferOpen);
   if(route==='slow'){
    await press('jump');await press('right');
    await wait(()=>globalThis.__qa?.surf?.route==='slow'&&globalThis.__qa.onRoof);
    await wait(()=>globalThis.__qa?.surf?.letterAwarded);
    const got=await state();assert.equal(got.letterCount,priorLetters+1);
    if(backend==='canvas')await screenshot('letter');
   }else {
    await wait(()=>globalThis.__qa?.surf?.pullback>.5);
    await page.locator('#pause').click();
    await wait(()=>globalThis.__qa?.phase==='pause');
    const stopped=await state();await page.waitForTimeout(320);
    const paused=await state();assert.equal(paused.z,stopped.z);assert.equal(paused.surf.redRear,stopped.surf.redRear);
    await page.getByRole('button',{name:'继续跑'}).click();
    await wait(()=>globalThis.__qa?.phase==='run');
    await wait(()=>globalThis.__qa?.surf?.tubePassed);
    const initialGap=landing.surf.redRear-landing.surf.slowRear;
    // Tube entry and the speed crossover are distinct moments. A slightly
    // later accepted launch can reach the arch before gaining three metres.
    await wait(gap=>{const s=globalThis.__qa?.surf;return s?.active&&s.route==='red'&&s.redRear-s.slowRear>gap+3;},initialGap);
    if(backend==='webgl2')await screenshot('tunnel');
   }
   await wait(()=>globalThis.__qa?.surf?.departed);
  }
  await dist(end-.15);
  const exit=await state();assert.equal(exit.y,0);assert(!exit.surf.active);
  assert.equal(exit.surf.route,route==='miss'?null:route);
  assert.equal(exit.letterCount,priorLetters+(route==='slow'?1:0));
  await wait(()=>globalThis.__qa?.revealed&&globalThis.__qa.seen===1);
  const question=await state();assert(question.zone.start>=end);await lane(question.answer.correct);
  await wait(()=>globalThis.__qa?.seen===2);
  assert.equal((await state()).correct,1);assert.deepEqual(errors,[]);
  console.log(`PASS: ${backend}, ${route}, ${keys?'keyboard':'touch'}: live menu, normal input and next answer committed.`);
 }catch(error){await screenshot('failure').catch(()=>{});const qa=await state().catch(()=>null);if(qa){delete qa.entities;console.error(JSON.stringify(qa).slice(0,4500));}throw error;
 }finally{await context.close();}
}
}finally{await browser.close();}

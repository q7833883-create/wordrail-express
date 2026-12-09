import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {mkdir} from 'node:fs/promises';
import path from 'node:path';
const root=process.env.STATIC_BUILD&&path.resolve(process.env.STATIC_BUILD);
const url=new URL(process.argv[2]??'http://wordrail.test/');url.searchParams.set('qa','1');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const wait=(page,fn)=>page.waitForFunction(fn,null,{timeout:20000});
try{
 for(const [backend,motion,width] of [['webgl2','no-preference',390],['canvas','reduce',320]]){
  const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:motion});
  if(backend==='canvas')await context.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /^webgl/i.test(t)?null:g.call(this,t,...a)}});
  if(root)await context.route('**/*',async r=>{
   const u=new URL(r.request().url()),p=path.resolve(root,decodeURIComponent(u.pathname.slice(1)||'index.html'));
   if(u.origin!==url.origin||!p.startsWith(root+'/'))return r.abort();
   try{await r.fulfill({path:p})}catch{await r.fulfill({status:404,body:'not found'})}
  });
  const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(url.href);await p.evaluate(()=>globalThis.__qaFeatherRun());
  await wait(p,()=>globalThis.__qa?.phase==='run');
  assert.equal(await p.evaluate(()=>globalThis.__qa.backend),backend);
  const cdp=await context.newCDPSession(p);
  const swipe=async(d,side=0)=>{const x=147,y=624;
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:0}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+side*84,y:y+d*84,id:0}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  await swipe(-1);
  const first=await wait(p,()=>globalThis.__qa?.y>.55&&globalThis.__qa);
  const q=await first.jsonValue();
  assert(q.featherTicket&&!Number.isFinite(q.featherBoostAt));
  await swipe(-1);
  await wait(p,()=>globalThis.__qa?.featherGliding);
  if(process.env.WING_FRAMES){
   await mkdir(process.env.WING_FRAMES,{recursive:true});
   await p.screenshot({path:path.join(process.env.WING_FRAMES,backend+'.png')});
  }
  await p.keyboard.press('Escape');await p.locator('#resume').waitFor();
  const paused=await p.evaluate(()=>globalThis.__qa.elapsed);
  await p.waitForTimeout(300);
  assert.equal(await p.evaluate(()=>globalThis.__qa.elapsed),paused);
  await p.locator('#resume').click();
  await wait(p,()=>globalThis.__qa?.phase==='run');
  if(backend==='webgl2')await swipe(1);
  await wait(p,()=>Number.isFinite(globalThis.__qa?.featherFoldAt)&&globalThis.__qa?.y<.01);
  assert.equal(await p.evaluate(()=>globalThis.__qa.featherTicket),false);
  await p.evaluate(()=>globalThis.__qaLegacyPractice());
  await wait(p,()=>globalThis.__qa?.phase==='run');
  await swipe(0,1);
  await wait(p,()=>globalThis.__qa?.z>=25.7);
  assert.equal(await p.evaluate(()=>globalThis.__qa.lane),2);
  await swipe(-1);
  if(backend==='canvas'){
   await wait(p,()=>globalThis.__qa?.y>1.6);
   await swipe(1);
  }
  await wait(p,()=>globalThis.__qa?.onRoof);
  assert.equal(await p.evaluate(()=>globalThis.__qa.lastHit),'');
  assert.deepEqual(errors,[]);
  console.log('PASS '+backend+' '+width+'px '+motion+': two touch swipes, boosted glide, pause/resume, '+(backend==='webgl2'?'dive':'landing')+' and fold; ramp '+(backend==='canvas'?'jump/slam':'jump')+' reaches roof');
  await context.close();
 }
}finally{await browser.close()}

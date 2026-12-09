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
  await p.goto(url.href);
  await p.evaluate(()=>globalThis.__qaBoardRun(true));
  await wait(p,()=>globalThis.__qa?.boardRiding&&globalThis.__qa?.z>=12);
  const cdp=await context.newCDPSession(p);
  if(backend==='webgl2'){
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:147,y:570,id:0}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:147,y:659,id:0}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else await p.keyboard.press('ArrowDown');
  await wait(p,()=>globalThis.__qa?.crouch>.18&&globalThis.__qa?.crouch<.72);
  assert.equal(await p.evaluate(()=>globalThis.__qa.roll),null);
  if(process.env.BOARD_FRAMES){
   await mkdir(process.env.BOARD_FRAMES,{recursive:true});
   await p.screenshot({path:path.join(process.env.BOARD_FRAMES,backend+'.png')});
  }
  await wait(p,()=>globalThis.__qa?.z>=19);
  const q=await p.evaluate(()=>globalThis.__qa);
  assert.equal(q.phase,'run');assert.equal(q.lastHit,'');assert.equal(q.boardRiding,true);
  await wait(p,()=>globalThis.__qa?.crouch===null);
  if(backend==='webgl2'){
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:147,y:649,id:0}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:147,y:555,id:0}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  }else await p.keyboard.press('ArrowUp');
  await wait(p,()=>Number.isFinite(globalThis.__qa?.skateJumpAt)&&globalThis.__qa?.y>.3);
  await wait(p,()=>Number.isFinite(globalThis.__qa?.skateLandAt)&&globalThis.__qa?.y<.03);
  assert.equal(await p.evaluate(()=>globalThis.__qa.boardRiding),true);
  assert.deepEqual(errors,[]);
  console.log('PASS '+backend+': normal input ducks under crossbar on the board then jumps and lands on the same board, without a roll.');
  await context.close();
 }
}finally{await browser.close()}

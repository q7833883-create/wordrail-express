import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import path from 'node:path';
const root=process.env.STATIC_BUILD&&path.resolve(process.env.STATIC_BUILD);
const url=new URL(process.argv[2]??'http://wordrail.test/');url.searchParams.set('qa','1');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const backend of ['webgl2','canvas']){
  const context=await browser.newContext({viewport:{width:backend==='canvas'?320:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  if(backend==='canvas')await context.addInitScript(()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /^webgl/i.test(t)?null:g.call(this,t,...a)}});
  if(root)await context.route('**/*',async r=>{
   const u=new URL(r.request().url()),p=path.resolve(root,decodeURIComponent(u.pathname.slice(1)||'index.html'));
   if(u.origin!==url.origin||!p.startsWith(root+'/'))return r.abort();
   try{await r.fulfill({path:p})}catch{await r.fulfill({status:404,body:'not found'})}
  });
  const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(url.href);
  const cdp=await context.newCDPSession(p);
  const swipe=async(d)=>{const x=147,y=624;
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:0}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y+d*84,id:0}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  await p.evaluate(()=>globalThis.__qaSpringRun());
  await p.locator('.power-chip.spring').waitFor({timeout:12000});
  assert.match(await p.locator('.power-chip.spring').getAttribute('aria-label'),/弹簧鞋，剩余 8 秒/);
  let s=await p.evaluate(()=>globalThis.__qa);
  assert.equal(s.backend,backend);assert.equal(s.y,0);
  await swipe(-1);
  await p.waitForFunction(()=>globalThis.__qa?.y>2.75,null,{timeout:6500});
  const high=await p.evaluate(()=>globalThis.__qa);
  assert(high.springBoostAt>0);
  await swipe(1);
  await p.waitForFunction(()=>globalThis.__qa?.roll!==null&&globalThis.__qa?.y<.2,null,{timeout:4500});
  assert.deepEqual(errors,[]);
  console.log('PASS '+backend+': physical shoes pickup, onscreen timer, no auto-bounce, touch-swiped high jump and manual fast-fall/roll');
  await context.close();
 }
}finally{await browser.close()}

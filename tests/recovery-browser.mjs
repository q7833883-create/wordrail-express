import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import path from 'node:path';
const root=process.env.STATIC_BUILD&&path.resolve(process.env.STATIC_BUILD);
const url=new URL(process.argv[2]??'https://wordrail.test/');url.searchParams.set('qa','1');
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 if(root) await ctx.route('**/*',async r=>{
  const u=new URL(r.request().url()),p=path.resolve(root,decodeURIComponent(u.pathname.slice(1)||'index.html'));
  if(u.origin!==url.origin||!p.startsWith(root+'/'))return r.abort();
  try{await r.fulfill({path:p})}catch{await r.fulfill({status:404,body:'not found'})}
 });
 await ctx.addInitScript(()=>{
  localStorage.setItem('wordrail.learning.v1',JSON.stringify({graphics:'smooth',intro:true,sound:false,level:'4',best:123,records:{}}));
  const original=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(t,...a){
   const gl=original.call(this,t,...a);if(t==='webgl2'&&gl)globalThis.testGraphics=gl;return gl;
  };
 });
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 const state=()=>p.evaluate(()=>globalThis.__qa);
 await p.goto(url.href);
 await p.getByRole('button',{name:'直接开跑'}).tap();
 await p.waitForFunction(()=>globalThis.__qa?.z>1);
 assert.equal((await state()).backend,'webgl2');
 await p.evaluate(()=>{
  Object.defineProperty(document,'hidden',{configurable:true,value:true});
  document.dispatchEvent(new Event('visibilitychange'));
  globalThis.testGraphics.getExtension('WEBGL_lose_context').loseContext();
 });
 await p.getByRole('button',{name:'继续跑'}).waitFor();
 const before=await state();
 await p.locator('[data-graphics-fallback]').waitFor({state:'attached'});
 await p.evaluate(()=>{
  delete document.hidden;
  document.dispatchEvent(new Event('visibilitychange'));
  window.dispatchEvent(new Event('wordrail-foreground'));
 });
 await p.waitForFunction(()=>{
  const c=document.querySelector('[data-graphics-fallback]');
  if(!c)return false;
  const g=c.getContext('2d');if(!g||c.width<100)return false;
  const [a,b]=[[c.width/2,30],[c.width/2,c.height-40]].map(([x,y])=>Array.from(g.getImageData(x,y,1,1).data).join());
  return a!==b;
 });
 assert.equal((await state()).z,before.z);
 await p.getByRole('button',{name:'继续跑'}).tap();
 await p.waitForFunction(start=>globalThis.__qa?.phase==='run'&&globalThis.__qa.z>start+.6,before.z);
 assert.equal((await state()).backend,'canvas');
 await p.evaluate(()=>window.dispatchEvent(new Event('wordrail-foreground')));
 await p.getByRole('button',{name:'继续跑'}).waitFor();
 const safe=new URL(url);safe.searchParams.set('graphics-recovery','1');
 await p.goto(safe.href);await p.getByRole('button',{name:'直接开跑'}).tap();
 await p.waitForFunction(()=>globalThis.__qa?.z>1);
 assert.equal((await state()).backend,'canvas');
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('wordrail.learning.v1')).best),123);
 assert.deepEqual(errors,[]);
 console.log('PASS: hidden WebGL context loss, Canvas repaint behind pause, same run resumes, native foreground event, fresh safe-mode boot and saved record.');
}finally{await browser.close()}

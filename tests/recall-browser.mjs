import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import path from 'node:path';
const staticPath=process.env.STATIC_BUILD&&path.resolve(process.env.STATIC_BUILD);
const url=new URL(process.argv[2]??'http://wordrail.test/');url.searchParams.set('qa','1');
const flags=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:flags,headless:true});
const k='wordrail.learning.v1';
const stage=(id,n)=>({[id]:{seen:1700000000000,attempts:3,correct:3,stage:n,due:0,missed:false}});
function findSeed(filter){
 for(let seed=0;seed<1000;seed++){
  let n=((seed^0xd00d4)+0x6d2b79f5)|0,t=Math.imul(n^(n>>>15),1|n);t=(t+Math.imul(t^(t>>>7),61|t))^t;
  if(filter(((t^(t>>>14))>>>0)/4294967296))return seed;
 }
 throw new Error('Missing seed');
}
const audioSeed=findSeed(x=>x<.3), clozeSeed=findSeed(x=>x>=.30&&x<.60);
async function setup({id,stageNum=2,sound=true,reject=false,small=false}={}){
 const context=await browser.newContext({viewport:{width:small?320:390,height:844},deviceScaleFactor:1,hasTouch:true,isMobile:true});
 const errors=[];
 if(staticPath)await context.route('**/*',async route=>{
  const u=new URL(route.request().url()),f=path.resolve(staticPath,decodeURIComponent(u.pathname.slice(1)||'index.html'));
  if(u.origin!==url.origin||!f.startsWith(staticPath+'/'))return route.abort();
  try{await route.fulfill({path:f})}catch{await route.fulfill({status:404,body:'not found'})}
 });
 await context.addInitScript(({sound,records,reject,k})=>{
  localStorage.setItem(k,JSON.stringify({level:'4',sound,intro:true,best:0,records}));
  if(reject){
   const p=HTMLMediaElement.prototype.play;
   const unavailable=url=>/\/audio\/(words\/|us-v1\/|cet-v1\/)/.test(url);
   HTMLMediaElement.prototype.play=function(){return unavailable(this.src)?Promise.reject(new Error('test: blocked pronunciation')):p.call(this)};
   const fetchAsset=globalThis.fetch.bind(globalThis);
   globalThis.fetch=(url,...options)=>unavailable(String(url))?Promise.reject(new Error('test: blocked pronunciation fetch')):fetchAsset(url,...options);
  }
 },{sound,records:id?stage(id,stageNum):{},reject,k});
 const p=await context.newPage();p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(url.href);
 return {context,p,errors};
}
async function accessQuiz({p},id,seed){
 await p.evaluate(([id,seed])=>globalThis.__qaStartReview(id,seed),[id,seed]);
 await p.waitForFunction(()=>globalThis.__qa?.z>2,null,{timeout:15000});
 await p.keyboard.press('ArrowRight');
 await p.waitForFunction(()=>globalThis.__qa?.z>=51.5,null,{timeout:15000});
 await p.keyboard.press('ArrowUp');
 await p.waitForFunction(()=>globalThis.__qa?.revealed,null,{timeout:18000});
 return p.evaluate(()=>globalThis.__qa.answer);
}
async function close(o){assert.deepEqual(o.errors,[]);await o.context.close()}
try{
 const a=await setup({id:'abundant.plentiful'});
 const first=await accessQuiz(a,'abundant.plentiful',audioSeed);
 assert.equal(first.mode,'audio2zh');
 assert(!((await a.p.locator('#wordcard').textContent()).includes('abundant')));
 assert.equal(await a.p.locator('.lane-tag').count(),3);
 const requests=await a.p.evaluate(()=>performance.getEntriesByType('resource').map(x=>x.name));
 assert(requests.some(u=>/\/cet-v1\/[46]\/abundant\.mp3$/.test(new URL(u).pathname)),'local audio really loaded');
 await close(a);console.log('PASS: local audio plays and English is hidden on a listening gate');
 const b=await setup({id:'abundant.plentiful',reject:true});
 const fallback=await accessQuiz(b,'abundant.plentiful',audioSeed);
 assert.equal(fallback.mode,'en2zh');
 assert.match(await b.p.locator('#wordcard').textContent(),/abundant/i);
 await close(b);console.log('PASS: blocked pronunciation falls back before the choice window');
 const c=await setup({id:'principal.main',small:true});
 const cloze=await accessQuiz(c,'principal.main',clozeSeed);
 assert.equal(cloze.mode,'cloze');
 assert.match(await c.p.locator('#wordcard').textContent(),/the ____ reason/);
 assert.equal(await c.p.getByText('principal',{exact:true}).count(),1);
 assert.deepEqual(await c.p.evaluate(()=>globalThis.__qa.gateOptions),cloze.options);
 assert.equal(await c.p.locator('#lanes').evaluate(e=>getComputedStyle(e).clip),'rect(0px, 0px, 0px, 0px)');
 await close(c);console.log('PASS: reviewed cloze fits at 320px');
 const d=await setup({id:'principal.main',stageNum:1,sound:false});
 const r=await accessQuiz(d,'principal.main',audioSeed);
 assert.equal(r.mode,'zh2en');assert(r.options.includes('principal'));
 assert.match(await d.p.locator('#wordcard').textContent(),/主要的/);
 await close(d);console.log('PASS: muted zh→en review has distinct options');
 const e=await setup();
 await e.p.getByRole('button',{name:'试跑线路'}).tap();
 await e.p.waitForFunction(()=>globalThis.__qa?.z>3);
 await e.p.keyboard.press('ArrowLeft');
 await e.p.getByRole('button',{name:'用单词复活'}).click({timeout:14000});
 await e.p.getByRole('button',{name:'跳过复活，直接结算'}).waitFor();
 await e.p.waitForFunction(()=>document.querySelector('.rtimer')?.style.getPropertyValue('--revive-left')!=='',null,{timeout:3000});
 const freeze=await e.p.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));return document.querySelector('.rtimer').style.getPropertyValue('--revive-left')});
 await e.p.waitForTimeout(400);
 assert.equal(await e.p.locator('.rtimer').evaluate(n=>n.style.getPropertyValue('--revive-left')),freeze);
 await e.p.evaluate(()=>{Reflect.deleteProperty(document,'hidden');document.dispatchEvent(new Event('visibilitychange'))});
 await e.p.getByRole('heading',{name:/抵达终点/}).waitFor({timeout:22000});
 const after=await e.p.evaluate(k=>JSON.parse(localStorage.getItem(k)),k);
 assert.equal(after.daily?.answered??0,0);assert(Object.values(after.records).every(r=>!r.attempts));
 await close(e);console.log('PASS: revive freezes in a hidden tab and timeout never becomes an answer');
}finally{await browser.close()}

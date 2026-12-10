import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import path from 'node:path';
const url=new URL(process.argv[2]??'http://wordrail.test/');url.searchParams.set('qa','1');
const base=process.env.STATIC_BUILD&&path.resolve(process.env.STATIC_BUILD);
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 for(const backend of process.env.GATE_BACKEND?[process.env.GATE_BACKEND]:['webgl2','canvas']){
  const width=backend==='webgl2'?390:320;
  const ctx=await browser.newContext({viewport:{width,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
  if(backend==='canvas')await ctx.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(t,...args){return /^webgl/i.test(t)?null:get.call(this,t,...args)};});
  if(base)await ctx.route('**/*',async r=>{
   const u=new URL(r.request().url()),f=path.resolve(base,decodeURIComponent(u.pathname.slice(1)||'index.html'));
   if(u.origin!==url.origin||path.relative(base,f).startsWith('..'))return r.abort();
   try{await r.fulfill({path:f})}catch{await r.fulfill({status:404,body:'not found'})}
  });
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(url.href);
  await p.getByRole('button',{name:'试跑线路'}).tap();
  await p.waitForFunction(()=>globalThis.__qa?.z>4,null,{timeout:10000});
  await p.keyboard.press('ArrowRight');
  await p.waitForFunction(()=>globalThis.__qa?.z>51.6,null,{timeout:16000});
  await p.keyboard.press('ArrowUp');
  await p.waitForFunction(()=>globalThis.__qa?.revealed,null,{timeout:17000});
  const s=await p.evaluate(()=>globalThis.__qa);
  assert.equal(s.backend,backend);assert(s.zone.line-s.z>31);
  assert.equal(s.gateOptions.length,3);
  assert.deepEqual(s.gateOptions,s.answer.options);
  assert.deepEqual(s.gateLayout.options,s.answer.options);
  assert.equal(s.gateLayout.mode,'rails');
  assert.equal(s.gateLayout.orientation,'upright');
  const labels=p.locator('#lanes .lane-tag span');
  assert(await p.locator('#lanes').isVisible());
  assert.deepEqual(await labels.allTextContents(),s.answer.options);
  const textFit=await labels.first().evaluate(label=>{
   const original=label.textContent;
   label.textContent='这是一段需要换行的较长中文答案';
   const style=getComputedStyle(label);
   const size=parseFloat(style.fontSize),lineHeight=parseFloat(style.lineHeight);
   const fit={size,lines:label.offsetHeight/lineHeight,clips:label.scrollWidth>label.clientWidth};
   label.textContent=original;
   return fit;
  });
  assert(textFit.size>=15&&textFit.lines>=2&&!textFit.clips,'long options wrap legibly');
  for(let i=s.targetLane;i!==s.answer.correct;i+=Math.sign(s.answer.correct-s.targetLane)){
   await p.keyboard.press(s.answer.correct>s.targetLane?'ArrowRight':'ArrowLeft');
  }
  assert.equal(await p.locator('#lanes').getAttribute('data-selected'),String(s.answer.correct));
  if(process.env.GATE_SHOTS)await p.screenshot({path:process.env.GATE_SHOTS+'/' + backend + '-far-gates.png'});
  assert.equal(s.gateLayout.depth,s.gateLayout.physical,'words appear at the physical stripe from the first visible frame');
  assert(Math.abs(s.gateLayout.physical-(s.zone.line-s.z))<.3,'decision line uses the actual scoring distance');
  assert(s.gateLayout.line&&s.gateLayout.line.right>s.gateLayout.line.left,'one projected physical crossing stripe');
  for(const [i,{plate:a,opening:b}] of s.gateLayout.lanes.entries()){
   assert(a.right-a.left>=16,`initial answer stays visible on narrow device, got ${a.right-a.left}px at depth ${s.gateLayout.depth}`);
   assert(a.left>=0&&a.right<=width&&a.top>40&&a.bottom<750);
   assert(a.top>=b.top-1&&a.bottom<=b.bottom+1&&a.left>=b.left-3&&a.right<=b.right+3,'word ink stays inside its own track');
   if(i){const prev=s.gateLayout.lanes[i-1].plate;
    assert((a.left+a.right)*.5-(prev.left+prev.right)*.5>24,'text is separated into the physical lanes');
   }
  }
  await p.waitForFunction(()=>globalThis.__qa?.revealed&&globalThis.__qa?.gateLayout?.physical<12,null,{timeout:8000});
  const near=await p.evaluate(()=>globalThis.__qa);
  assert.equal(near.zone.line,s.zone.line);
  assert.equal(near.gateLayout.depth,near.gateLayout.physical,'words stay at the line as the runner approaches');
  assert(near.gateLayout.lanes.every(({plate:a})=>a.right-a.left>=38),'words naturally grow near the line');
  assert.match(await p.locator('#wordcard').innerText(),/federal/i);
  await p.waitForFunction(()=>globalThis.__qa?.seen===1,null,{timeout:11000});
  const finished=await p.evaluate(()=>({correct:globalThis.__qa.correct,coins:globalThis.__qa.coins}));
  assert.equal(finished.correct,1);
  await p.getByRole('button',{name:'暂停',exact:true}).click();
  await p.getByRole('button',{name:'保存并返回站台',exact:true}).click();
  assert.match(await p.locator('.run-saved').textContent(),/本局已保存/);
  const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('wordrail.learning.v1')));
  assert(saved.bestScore>0&&saved.daily.answered===1);
  assert.equal(saved.bank,finished.coins);
  await p.reload();
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('wordrail.learning.v1')).bestScore),saved.bestScore);
  assert.deepEqual(errors,[]);
  console.log(`PASS: ${backend} at ${width}px, large, wrapping text mirrors the physical lanes and a correct answer is saved on manual exit`);
  await ctx.close();
 }
}finally{await browser.close()}

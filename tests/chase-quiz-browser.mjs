import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';

const url=new URL(process.argv[2]??'http://localhost:5173/');
url.searchParams.set('qa','1');
const backend=process.env.CHASE_BACKEND??'webgl2';
const browser=await chromium.launch({
 headless:true,executablePath:process.env.CHROMIUM??'/usr/bin/chromium',
 args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'],
});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,deviceScaleFactor:1});
 await context.addInitScript(backend=>{
  // This browser can use software WebGL: don't ask it to supersample up to 4K.
  localStorage.setItem('wordrail.learning.v1',JSON.stringify({graphics:'smooth',sound:false,level:'4',intro:true,records:{}}));
  if(backend==='canvas'){
   const original=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...args){
    return /^webgl/i.test(type)?null:original.call(this,type,...args);
   };
  }
 },backend);
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 const state=()=>page.evaluate(()=>globalThis.__qa);
 const waitZ=z=>page.waitForFunction(x=>globalThis.__qa?.phase==='run'&&globalThis.__qa.z>=x,z,{timeout:22000});
 await page.goto(url.href);
 await page.getByRole('button',{name:'试跑线路'}).tap();
 await waitZ(4);
 await page.keyboard.press('ArrowRight');
 await waitZ(51.6);
 await page.keyboard.press('ArrowUp');
 await page.waitForFunction(()=>globalThis.__qa?.revealed&&globalThis.__qa?.answer,null,{timeout:22000});

 const quiz=await state();
 assert.equal(quiz.backend,backend);
 const wrongLane=quiz.answer.correct===2?0:2;
 const key=wrongLane===0?'ArrowLeft':'ArrowRight';
 for(let step=0;step<2&&(await state()).targetLane!==wrongLane;step++)await page.keyboard.press(key);
 await page.waitForFunction(lane=>Math.abs(globalThis.__qa.x-(lane-1)*2.6)<.45,wrongLane,{timeout:3000});
 await page.keyboard.press(key);
 await page.waitForFunction(()=>globalThis.__qa?.teacherOnScreen&&globalThis.__qa?.revealed,null,{timeout:3500});
 const chase=await state();

 const layout=await page.waitForFunction(()=>{
  const badge=document.querySelector('#chase-alert'),card=document.querySelector('#wordcard');
  if(!badge||!card||badge.hidden||card.hidden)return false;
  const b=badge.getBoundingClientRect(),c=card.getBoundingClientRect();
  return b.height>0&&c.height>0?{badgeTop:b.top,cardBottom:c.bottom}:false;
 },null,{timeout:2000}).then(h=>h.jsonValue());
 assert(layout.cardBottom<layout.badgeTop,'teacher status should not cover the question');
 assert.equal(chase.teacherPursuits,1);
 await page.waitForFunction(at=>globalThis.__qa.elapsed>=at+.3,chase.elapsed,{timeout:3000});
 const later=await state();
 assert.equal(Math.round(later.teacherX/2.6)+1,later.lane,'teacher and courier run on the same railway track');
 assert(Math.abs(later.teacherX-later.x)<.36);
 assert(later.revealed&&later.teacherVisible&&later.teacherOnScreen&&later.teacherChasing);
 assert(Math.abs(later.teacherUntil-chase.teacherUntil)<.025,'the chase clock keeps running while choosing');
 assert(later.teacherUntil-later.elapsed<chase.teacherUntil-chase.elapsed-.27);
 await page.waitForFunction(()=>globalThis.__qa?.seen===1,null,{timeout:10000});
 const crossed=await state();
 assert.equal(crossed.phase,'run','a wrong choice in a chase does not end the run');
 assert.equal(crossed.correct,0);
 assert(crossed.teacherChasing);
 assert.deepEqual(errors,[]);
 console.log(`PASS: ${backend} 390px, visible teacher starts inside first question, countdown ticks and wrong answer does not catch the runner`);
}finally{await browser.close()}

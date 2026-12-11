import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {resolve,relative,isAbsolute} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright-core';
import ts from 'typescript';

const [humanForge,out]=process.argv.slice(2);
assert(out,'Usage: node tools/export-xiaomei-donor.mjs /path/to/HumanForge donor.glb');
const modules=fileURLToPath(new URL('../node_modules/',import.meta.url));
const root=resolve(humanForge);
const origin='https://xiaomei-donor.test';
const entry=`
<script type="importmap">{"imports":{"three":"/lib/three/build/three.module.js","three/addons/":"/lib/three/examples/jsm/","fflate":"/lib/fflate/esm/browser.js"}}</script>
<script type="module">
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {HumanAvatar,loadHumanPackage} from '/humanforge/src/human/runtime.ts';
try {
 const pkg=await loadHumanPackage('/humanforge/assets/human');
 const avatar=new HumanAvatar(pkg);
 avatar.textureSize='1k';
 await avatar.setConfig({gender:0,age:.10,muscle:.40,weight:.32,height:.47,proportions:.64,
  cupSize:.38,firmness:.53,asian:.80,african:.04,caucasian:.16,skin:'young_asian_female',
  detail:{waist:-.32,hips:-.10,shoulders:-.12},hair:null,eyebrows:null,eyelashes:null,clothes:['shoes06']});
 const group=new T.Group();
 for(const node of [...avatar.group.children]){
  if(node.name!=='body'&&!node.name.startsWith('clothes-shoes'))continue;
  node.geometry.morphAttributes={};
  node.morphTargetInfluences=undefined;
  node.material=new T.MeshStandardMaterial();
  group.add(node);
 }
 const exported=await new GLTFExporter().parseAsync(group,{binary:true,onlyVisible:false});
 window.result=await new Promise((resolve,reject)=>{
  const reader=new FileReader();
  reader.onload=()=>resolve(reader.result.split(',')[1]);
  reader.onerror=reject;
  reader.readAsDataURL(new Blob([exported]));
 });
} catch(error) {window.failure=error.stack??String(error)}
</script>`;
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
 const page=await browser.newPage();
 await page.route(origin+'/**',async route=>{
  const path=decodeURIComponent(new URL(route.request().url()).pathname);
  if(path==='/')return route.fulfill({contentType:'text/html',body:entry});
  const base=path.startsWith('/lib/')?modules:root;
  let file=resolve(base,path.replace(/^\/(?:lib|humanforge)\//,''));
  const rel=relative(base,file);
  if(rel.startsWith('..')||isAbsolute(rel))return route.abort();
  let data=await readFile(file).catch(()=>null);
  if(!data){file+='.ts';data=await readFile(file).catch(()=>null)}
  if(!data)return route.fulfill({status:404});
  if(file.endsWith('.ts')){
   const {outputText}=ts.transpileModule(data.toString(),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}});
   return route.fulfill({contentType:'text/javascript',body:outputText});
  }
  return route.fulfill({path:file,contentType:file.endsWith('.js')?'text/javascript':undefined});
 });
 await page.goto(origin+'/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction('window.result || window.failure');
 const {result,failure}=await page.evaluate(()=>({result:window.result,failure:window.failure}));
 assert(result,failure);
 await writeFile(out,Buffer.from(result,'base64'));
}finally{
 await browser.close();
}

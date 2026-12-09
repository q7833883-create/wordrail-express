// Deterministic, vendored transport for the distributable pronunciation files.
// Runtime URLs are unchanged. npm ci with Node 24 restores them offline.
import {createHash} from 'node:crypto';
import {readdir,readFile,writeFile,mkdir,rm,rename} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';

const base=fileURLToPath(new URL('../',import.meta.url));
const dir=join(base,'voice-source'), audio=join(base,'public','audio');
const max=48*1024*1024, chunk=480*1024;
const index=join(dir,'manifest.json');
const sha=d=>createHash('sha256').update(d).digest('hex');
const clip=/^(?:words\/[\p{L}0-9][\p{L}0-9_. '\-]*\.mp3|us-v1\/\d{3}\.bin)$/u;
const partName=i=>`part-${String(i).padStart(3,'0')}.bin`;
const sources=[['words','.mp3'],['us-v1','.bin']];
const readIfExists=async p=>{try{return await readFile(p)}catch(e){if(e.code==='ENOENT')return;throw e}};

async function pack(){
 const paths=(await Promise.all(sources.map(async ([sub,ext])=>(await readdir(join(audio,sub)))
  .filter(n=>n.endsWith(ext)).map(n=>sub+'/'+n)))).flat().sort();
 if(!paths.length||paths.some(p=>!clip.test(p)))throw new Error('No voices found or invalid file name');
 const files=await Promise.all(paths.map(path=>readFile(join(audio,path))));
 const items=files.map((data,i)=>({path:paths[i],bytes:data.length,sha256:sha(data)}));
 const raw=Buffer.concat(files);
 if(raw.length>max)throw new Error('Pronunciation payload exceeds the size limit');
 const body=gzipSync(raw,{level:9});
 const parts=Math.ceil(body.length/chunk);
 const manifest={format:1,parts,sha256:sha(body),files:items};
 await mkdir(dir,{recursive:true});
 for(let i=0;i<parts;i++)await writeFile(join(dir,partName(i)),body.subarray(i*chunk,(i+1)*chunk));
 for(const n of await readdir(dir))if(/^part-\d{3}\.bin$/.test(n)&&Number(n.slice(5,8))>=parts)await rm(join(dir,n));
 await writeFile(index,JSON.stringify(manifest)+'\n');
 console.log(`Packed ${items.length} voices into ${parts} verified parts`);
}
async function restore(){
 const m=JSON.parse(await readFile(index,'utf8'));
 if(m.format!==1||!Number.isInteger(m.parts)||m.parts<1||m.parts>128||!Array.isArray(m.files)||m.files.length>2000)
  throw new Error('Invalid voice source manifest');
 let total=0;const paths=new Set();
 for(const f of m.files){
  if(typeof f.path!=='string'||!clip.test(f.path)||paths.has(f.path)||!Number.isInteger(f.bytes)||f.bytes<1||f.bytes>200_000||
     !/^[a-f0-9]{64}$/.test(f.sha256))throw new Error('Invalid voice manifest entry');
  total+=f.bytes;paths.add(f.path);
 }
 if(!total||total>max)throw new Error('Invalid voice payload size');
 const body=Buffer.concat(await Promise.all(Array.from({length:m.parts},(_,i)=>readFile(join(dir,partName(i))))));
 if(sha(body)!==m.sha256)throw new Error('The committed voice parts did not verify');
 const raw=gunzipSync(body,{maxOutputLength:max});
 if(raw.length!==total)throw new Error('Incomplete voice payload');
 let start=0;
 for(const f of m.files){
  const data=raw.subarray(start,start+=f.bytes);
  if(sha(data)!==f.sha256)throw new Error('Voice checksum mismatch: '+f.path);
 }
 await Promise.all(sources.map(([sub])=>mkdir(join(audio,sub),{recursive:true})));
 let changed=0;start=0;
 for(const f of m.files){
  const data=raw.subarray(start,start+=f.bytes), path=join(audio,f.path);
  const old=await readIfExists(path);
  if(old&&sha(old)===f.sha256)continue;
  const temp=path+'.voice-tmp-'+process.pid;
  await writeFile(temp,data);
  await rename(temp,path);
  changed++;
 }
 console.log(`Verified ${m.files.length} voices (${changed} files restored)`);
}
const action=process.argv[2]??'restore';
if(action==='pack')await pack();
else if(action==='restore')await restore();
else throw new Error('Usage: node tools/voice-assets.mjs [pack|restore]');

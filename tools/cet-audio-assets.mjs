import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {mkdir,mkdtemp,readFile,readdir,rename,rm,stat,writeFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {unzipSync} from 'fflate';
import {selectedRows} from '../src/cet-selection-data.ts';
import {cetVoiceWord as voiceWord,cetVoiceFileWord} from '../src/cet-voice-key.ts';
export {voiceWord};
import {openPCMDecoder,optimizeCetAudio} from './cet-audio-trim.mjs';

export const sourceURL='https://github.com/q7833883-create/wordrail-express/releases/download/audio-cet46-20261210/cet-audio.zip';
export const sourceSHA='457221b7e65bf8abba4ea5115bcea78b0fb66b313455d40fcd57afcf2106dd30';
const sourceSize=93936929; // separately check the pinned SHA before opening the ZIP
const cap=128*1024*1024, clipCap=64*1024;
const root=fileURLToPath(new URL('../',import.meta.url));
const target=join(root,'public/audio/cet-v1');
const marker='inventory.json',policy='frame-prefix-240ms-android-v3';
const counts={'4':3442,'6':5117};
const haveFFmpeg=spawnSync(process.env.FFMPEG||'ffmpeg',['-version'],{stdio:'ignore',windowsHide:true}).status===0;
const optimize=process.env.CET_AUDIO_TRIM!=='0'&&haveFFmpeg;
const diskPath=path=>path.slice(0,2)+cetVoiceFileWord(path.slice(2,-4))+'.mp3';
const safe=/^[\p{L}0-9]+(?:[ '\-][\p{L}0-9]+)*$/u;
function possiblePaths(){
 const keys=new Set();
 for(const [word,mask] of selectedRows){
  if(mask&1)keys.add('4/'+voiceWord(word)+'.mp3');
  if(mask&2)keys.add('6/'+voiceWord(word)+'.mp3');
 }
 return keys;
}
export function readCetVoices(bytes,expected=possiblePaths()){
 const paths=new Map();
 const clips=unzipSync(bytes,{filter:file=>{
  if(/^CET-[46]\/$/.test(file.name)&&file.originalSize===0)return false;
  const m=/^CET-([46])\/([^/\\]+)\.mp3$/i.exec(file.name);
  if(!m||file.originalSize<128||file.originalSize>clipCap)throw Error('Unexpected CET archive entry: '+file.name);
  const word=voiceWord(m[2]);
  if(!safe.test(word))throw Error('Invalid CET voice word: '+word);
  const key=m[1]+'/'+word+'.mp3';
  if(!expected.has(key)||paths.has(key))throw Error('Unexpected or duplicate CET voice word: '+key);
  paths.set(key,file.name);
  return true;
 }});
 if(paths.size!==expected.size)throw Error('CET archive does not cover the exact vocabulary selection');
 const checked=new Map();
 for(const [path,source] of paths){
  const b=clips[source];
  if(!b||b.length<128||b.length>clipCap||!(b[0]===0xff&&(b[1]&0xe0)===0xe0||b[0]===0x49&&b[1]===0x44&&b[2]===0x33))
   throw Error('Invalid MP3 header: '+path);
  checked.set(path,b);
 }
 return checked;
}
function download(archive){
 const temp=archive+'.part-'+process.pid;
 const r=spawnSync('curl',['-fsSL','--proto','=https','--proto-redir','=https','--retry','2','--max-time','180',
  '--max-filesize',String(cap),'-o',temp,sourceURL],{stdio:'inherit',windowsHide:true});
 if(r.status!==0||r.error)throw Error('Could not download cet-audio.zip. Supply a local copy with CET_AUDIO_ZIP.',{cause:r.error});
 return temp;
}
async function current(expected){
 try{
  const record=JSON.parse(await readFile(join(target,marker),'utf8'));
  if(record.format!==2||record.source!==sourceSHA||record.policy!==policy||record.optimized!==optimize||!Array.isArray(record.shared))return false;
  const required=new Set(expected);
  for(const word of record.shared){
   if(typeof word!=='string'||!required.delete('4/'+word+'.mp3')||!required.has('6/'+word+'.mp3'))return false;
  }
  const paths=(await Promise.all(['4','6'].map(async l=>(await readdir(join(target,l))).map(n=>l+'/'+n)))).flat();
  const onDisk=new Set([...required].map(diskPath));
  return paths.length===onDisk.size&&paths.every(p=>onDisk.has(p));
 }catch(e){if(e.code==='ENOENT'||e instanceof SyntaxError)return false;throw e}
}
async function checkedArchive(file){
 const size=(await stat(file)).size;
 if(size!==sourceSize||size>cap)throw Error('Unexpected CET ZIP size');
 const data=await readFile(file);
 if(createHash('sha256').update(data).digest('hex')!==sourceSHA)throw Error('CET ZIP SHA-256 does not match the pinned release');
 return data;
}
async function prepare(){
 if(process.env.CET_AUDIO_TRIM==='1'&&!optimize)throw Error('FFmpeg is required for release audio optimization');
 const expected=possiblePaths();
 if(await current(expected)){console.log('Verified local CET voice inventory');return}
 const cache=join(root,'.cache/cet-voice/cet-audio.zip');
 let file=process.env.CET_AUDIO_ZIP||cache,temp;
 await mkdir(dirname(cache),{recursive:true});
 try{await stat(file)}catch(e){if(e.code!=='ENOENT'||process.env.CET_AUDIO_ZIP)throw e;file=temp=download(cache);}
 try{
  const clips=readCetVoices(await checkedArchive(file),expected);
  if(temp)await rename(temp,cache);
  const rawBytes=[...clips.values()].reduce((sum,b)=>sum+b.length,0);
  let packed={assets:clips,trimmed:0,shared:[],rawBytes,finalBytes:rawBytes};
  if(optimize){const decoder=await openPCMDecoder();try{packed=await optimizeCetAudio(clips,decoder.decode)}finally{decoder.close()}}
  const stats={format:2,source:sourceSHA,policy,optimized:optimize,trimmed:packed.trimmed,shared:packed.shared,
    rawBytes:packed.rawBytes,finalBytes:packed.finalBytes};
  if(!optimize)console.warn('Using unmodified CET audio; install FFmpeg to enable verified trimming.');
  await mkdir(dirname(target),{recursive:true});
  const staged=await mkdtemp(join(dirname(target),'.cet-v1-stage-'));
  try{
   for(const l of ['4','6'])await mkdir(join(staged,l));
   const entries=[...packed.assets].map(([path,bytes])=>[diskPath(path),bytes]);
   if(new Set(entries.map(([path])=>path)).size!==entries.length||entries.some(([path])=>!/^([46])\/[a-z0-9_-]+\.mp3$/.test(path)))
    throw Error('Invalid or duplicate Android-compatible CET audio asset filename');
   for(let i=0;i<entries.length;i+=48)await Promise.all(entries.slice(i,i+48).map(([path,data])=>writeFile(join(staged,path),data)));
   await writeFile(join(staged,marker),JSON.stringify(stats)+'\n');
   await rm(target,{recursive:true,force:true});await rename(staged,target);
  }finally{await rm(staged,{recursive:true,force:true})}
  console.log(`Restored release audio: CET-4 ${counts['4']} / CET-6 ${counts['6']}`);
  console.log(`Verified frame-only trim: ${stats.trimmed}; exactly shared: ${stats.shared.length}; ${stats.rawBytes} → ${stats.finalBytes} bytes.`);
 }finally{if(temp)await rm(temp,{force:true});}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await prepare();

export type CardExample={en:string;zh?:string;related:boolean};
type Row=[source:'original'|'atlas'|'tatoeba',en:string,zh:string|null,related:boolean,id?:number];
type Shard=Record<string,Row>;
const shards=new Map<string,Promise<Shard>>();
export function exampleShard(id:string){
 let hash=2166136261;
 for(let i=0;i<id.length;i++)hash=Math.imul(hash^id.charCodeAt(i),16777619);
 return (hash>>>0)%32;
}
/** Read a bundled local data shard only when the player opens an example. */
export async function loadCardExample(id:string):Promise<CardExample|undefined>{
 const index=id.startsWith('cet.')?'cet-selection':'v1/'+exampleShard(id).toString(16).padStart(2,'0');
 let request=shards.get(index);
 if(!request){
  request=fetch(`${import.meta.env.BASE_URL}study-examples/${index}.json`).then(r=>{
   if(!r.ok)throw Error('example data unavailable');return r.json() as Promise<Shard>;
  });
  shards.set(index,request);
 }
 try{
  const row=(await request)[id];
  if(Array.isArray(row)&&typeof row[1]==='string')return {en:row[1],zh:row[2]??undefined,related:row[3]===true};
 }catch{shards.delete(index)}
}

/** Keep the original sentence and emphasize literal whole-word matches only. */
export function examplePieces(sentence:string,word:string):{text:string;target:boolean}[]{
 const phrase=word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 if(!phrase)return [{text:sentence,target:false}];
 const match=new RegExp(`(?<![a-z])(${phrase})(?![a-z])`,'gi');
 return sentence.split(match).map((text,i)=>({text,target:i%2===1})).filter(part=>part.text);
}

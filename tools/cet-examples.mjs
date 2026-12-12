import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {exampleShard} from '../src/card-examples.ts';

const root=new URL('../public/study-examples/',import.meta.url);
const read=path=>JSON.parse(readFileSync(new URL(path,root),'utf8'));
const filename=i=>i.toString(16).padStart(2,'0')+'.json';
const shards=Array.from({length:32},(_,i)=>read('v1/'+filename(i)));
const revisions=read('../../tools/cet-bilingual.json');
for(const rows of [read('cet-selection.json'),revisions]){
 for(const [id,row] of Object.entries(rows))shards[exampleShard(id)][id]=row;
}
mkdirSync(new URL('v2/',root),{recursive:true});
shards.forEach((data,i)=>writeFileSync(new URL('v2/'+filename(i),root),JSON.stringify(data)+'\n'));

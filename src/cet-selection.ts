import {selectedRows,supplementRows} from './cet-selection-data.ts';
import {revisions} from './cet-revisions.ts';
import type {Word} from './words.ts';

export const selectedTerm=(term:string)=>term.normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
const levels=(mask:number):Word['levels']=>mask===3?['4','6']:mask===1?['4']:['6'];
const glossFallback=['检修','限额','远景','凹槽','拒绝','紊乱','拦截','辩论','港口','迁徙'];

export function selectCET(legacy:readonly Word[]):Word[]{
 const byTerm=new Map<string,Word[]>();
 for(const w of legacy){
  // The selected lowercase pole and march are not the nationality or month.
  if(w.word==='Pole'||w.id==='ex.march.month')continue;
  const term=selectedTerm(w.word), list=byTerm.get(term)??[];
  list.push(w);byTerm.set(term,list);
 }
 const additions=new Map(supplementRows.map(row=>[row[0],row]));
 const cards=selectedRows.flatMap(([term,mask,previous]):Word[]=>{
  const existing=byTerm.get(previous??term);
  if(existing?.length)return existing.map(w=>previous?{
   // The provided spelling is displayed; the old card ID, meaning and
   // pronunciation/example lookup keys remain stable.
   ...w,word:term,levels:levels(mask),question:undefined,cue:term+' · '+w.pos,
   aliases:[...new Set([w.word,...w.aliases??[]])],
  }:{...w,levels:levels(mask)});
  const [,pos,meaning,phonetic,rank,otherGlosses]=additions.get(term)!;
  const clash=(s:string)=>[meaning,...otherGlosses].some(g=>g.includes(s)||s.includes(g));
  const offset=[...term].reduce((sum,c)=>sum+c.codePointAt(0)!,0)%glossFallback.length;
  const foils=[...glossFallback.slice(offset),...glossFallback.slice(0,offset)].filter(s=>!clash(s));
  return [{id:'cet.'+encodeURIComponent(term),word:term,levels:levels(mask),pos,meaning,phonetic,
   rank:rank||1_000_000_000,otherGlosses:[...otherGlosses],generated:true,cue:term+' · '+pos,
   options:[foils[0]!,foils[1]!]}];
 });
 return cards.map(w=>{
  const update=revisions[w.id];
  if(!update)return w;
  const [meaning,pos]=update;
  // Retain alternate senses for distractor exclusion, never as a stale prompt.
  const otherGlosses=[...new Set([w.meaning,...w.otherGlosses??[]])].filter(m=>m!==meaning);
  return {...w,pos,meaning,otherGlosses,question:undefined,cue:w.word+' · '+pos};
 });
}

import type {Word} from './words';
import type {Runner} from './runner';

export type WordEgg='magnet'|'shield'|'double';
const eggs={
 'ec.magnetic':{kind:'magnet',label:'MAGNETIC · 磁力全开',seconds:6},
 'ec.shield':{kind:'shield',label:'SHIELD · 护盾就绪',seconds:0},
 'ex.double':{kind:'double',label:'DOUBLE · 金币两倍',seconds:7}
} as const;
export type Egg={kind:WordEgg;label:string;seconds:number};
const spellingExtras:Record<string,Egg>={
 'ec.magnet':{kind:'magnet',label:'奖励 · 强力吸币',seconds:6},
 'ec.attract':{kind:'magnet',label:'奖励 · 强力吸币',seconds:6},
 'ec.protect':{kind:'shield',label:'奖励 · 护盾',seconds:0}
};
export const SPELL_REST_SECONDS=30;
type Powers=Pick<Runner,'elapsed'|'magnetUntil'|'wordMagnetUntil'|'doubleUntil'|'shield'>;
export function spellExtra(id:string):Egg|undefined{
 const power=Object.prototype.hasOwnProperty.call(eggs,id)?eggs[id as keyof typeof eggs]:
  Object.prototype.hasOwnProperty.call(spellingExtras,id)?spellingExtras[id]:undefined;
 return power?{...power,label:power.kind==='magnet'?'奖励 · 强力吸币':power.kind==='shield'?'奖励 · 护盾':'奖励 · 双倍金币'}:undefined;
}
/** Three varied study words for each themed bonus. Revisit actual due words
 * first without changing their study records; the spelling pickup is practice. */
export function spellingLineup<T extends Pick<Word,'id'|'word'>>(route:readonly T[],advanced:readonly T[],rnd:()=>number,reviewFirst:readonly T[]=[]):T[]{
 const shuffle=(list:T[])=>{for(let i=list.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[list[i],list[j]]=[list[j],list[i]]}return list};
 const unique=(list:readonly T[])=>[...new Map(list.map(w=>[w.word.toLowerCase(),w])).values()];
 const themed=shuffle(unique(route.filter(w=>/^[a-z]{4,8}$/i.test(w.word)&&!!spellExtra(w.id))));
 const byTerm=new Map<string,T>();
 for(const word of [...shuffle(unique(reviewFirst)).slice(0,15),...shuffle(unique(advanced))]){
  const term=word.word.toLowerCase();
  if(!spellExtra(word.id)&&!byTerm.has(term))byTerm.set(term,word);
 }
 const hard=[...byTerm.values()].slice(0,96);
 if(!hard.length)return themed;
 if(!themed.length)return hard;
 const out:T[]=[];
 for(let i=0;i<hard.length;i++){
  out.push(hard[i]);
  if(i%3===2)out.push(themed[Math.floor(i/3)%themed.length]);
 }
 return out;
}
export function giveWordPower(egg:Egg,r:Powers){
 const end=r.elapsed+egg.seconds;
 if(egg.kind==='magnet'){
  r.wordMagnetUntil=Math.max(r.wordMagnetUntil,end);
  r.magnetUntil=Math.max(r.magnetUntil,end);
 }else if(egg.kind==='double')r.doubleUntil=Math.max(r.doubleUntil,end);
 else r.shield=true;
}
/** Gate phase owns correctness; a repeat cannot fire this twice in one run. */
export function activateWordEgg(w:Pick<Word,'id'>,correct:boolean,used:Set<string>,r:Powers):Egg|undefined{
 if(!correct||used.has(w.id)||!Object.prototype.hasOwnProperty.call(eggs,w.id))return;
 const egg=eggs[w.id as keyof typeof eggs];
 used.add(w.id);giveWordPower(egg,r);return egg;
}

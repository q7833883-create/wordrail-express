import type {Runner} from './runner';

const art={
 sail:{label:'风帆',help:'风帆：经过机关垫自动起飞',path:'M5 16 19 4l-2 13-12-1Zm-1 4c5 2 10 2 15 0M9 16l8-9'},
 feather:{label:'风羽票',help:'风羽票：空中再跳，随后滑翔',path:'M4 20c3-6 6-10 12-14m-7 9h6m-2-4h5m-4-6c6-4 7-1 6 3-1 6-5 9-11 9'},
 glide:{label:'滑翔',help:'滑翔：下滑可以提前落地',path:'M3 15c4 1 8-3 9-10 1 7 5 11 9 10l-3 3-6-3-6 3-3-3'},
 mint:{label:'铸币章',help:'铸币章：翻滚中捡金币 +5',path:'M19 12a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-7-4v8m-3-4h6'},
 magnet:{label:'吸币磁铁',help:'吸币磁铁：自动吸附近金币',path:'M5 5v8a7 7 0 0 0 14 0V5h-4v8a3 3 0 0 1-6 0V5H5Zm0 4h4m6 0h4'},
 shield:{label:'护盾',help:'护盾：挡住一次碰撞',path:'M12 3 4 6v5c0 4 3 7 8 10 5-3 8-6 8-10V6l-8-3Zm-3 9 2 2 4-4'},
 double:{label:'双倍金币',help:'双倍金币：每枚金币算两枚',path:'M14 9a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm1-1a5 5 0 1 1-6 8m0-15v5'},
 slow:{label:'时停沙漏',help:'时停沙漏：短暂减速',path:'M7 3h10M7 21h10M8 3v3c0 3 2 4 4 6-2 2-4 3-4 6v3m8-18v3c0 3-2 4-4 6 2 2 4 3 4 6v3m-5-3h2'},
 board:{label:'轨道滑板',help:'轨道滑板：下滑蹲身，可挡一撞',path:'M6 16h12c2 0 4-2 4-4m-16 4c-2 0-4-2-4-4m5 8h1m8 0h1M6 12l3 1 3-1 3 1 3-1'},
 spring:{label:'弹簧鞋',help:'弹簧鞋：上滑起跳更高',path:'M2 13h5l2-5 5 3 2 3h5v3H2v-4Zm3 7h13m-10-3-2 3m9-3 2 3'},
} as const;
type Perk=keyof typeof art;
export type PowerBadge={key:Perk;until:number|null};
export const powerHelp=(key:Perk)=>art[key].help;
export function pickupBadges(r:Pick<Runner,'elapsed'|'windSail'|'featherTicket'|'featherGliding'|'featherGlideUntil'|'mintStamp'|'magnetUntil'|'shield'|'doubleUntil'|'slowUntil'|'springUntil'|'boardUntil'>):PowerBadge[]{
 const badges:PowerBadge[]=[];
 if(r.windSail)badges.push({key:'sail',until:null});
 if(r.featherTicket)badges.push({key:'feather',until:null});
 if(r.featherGliding)badges.push({key:'glide',until:r.featherGlideUntil});
 if(r.mintStamp)badges.push({key:'mint',until:null});
 if(r.shield)badges.push({key:'shield',until:null});
 for(const key of ['magnet','double','slow','spring','board'] as const){
  const until=r[`${key}Until`];
  if(until>r.elapsed)badges.push({key,until});
 }
 return badges;
}
export class PowerRail{
 private readonly nodes=new Map<Perk,{node:HTMLElement;clock:number|null;span:number;label:string}>();
 constructor(private readonly root:HTMLElement){}
 reset(){this.nodes.clear();this.root.replaceChildren();this.root.hidden=true}
 update(badges:readonly PowerBadge[],elapsed:number,visible:boolean){
  for(const [key,e] of this.nodes)if(!badges.some(b=>b.key===key)){e.node.remove();this.nodes.delete(key)}
  const newKeys:Perk[]=[];
  for(const b of badges){
   let entry=this.nodes.get(b.key);
   if(!entry){
    const node=document.createElement('span');
    node.className='power-chip '+b.key;node.dataset.perk=b.key;node.setAttribute('role','img');
    const ring=b.until!==null?'<circle class="power-track" cx="20" cy="20" r="17"/><circle class="power-left" cx="20" cy="20" r="17" pathLength="1" transform="rotate(-90 20 20)"/>':'';
    node.innerHTML=`<svg viewBox="0 0 40 40" aria-hidden="true">${ring}<path class="power-glyph" d="${art[b.key].path}" transform="translate(8 8)"/></svg>`;
    this.root.append(node);
    entry={node,clock:null,span:0,label:''};this.nodes.set(b.key,entry);newKeys.push(b.key);
   }
   if(entry.clock!==b.until){entry.clock=b.until;entry.span=b.until===null?0:Math.max(.001,b.until-elapsed)}
   const left=b.until===null?null:Math.max(0,b.until-elapsed);
   const label=art[b.key].label+(left===null?'':`，剩余 ${Math.ceil(left)} 秒`);
   if(entry.label!==label){entry.label=label;entry.node.setAttribute('aria-label',label);entry.node.title=label}
   if(left!==null)entry.node.style.setProperty('--power-left',Math.min(1,left/entry.span).toFixed(3));
  }
  this.root.hidden=!visible||!badges.length;
  return newKeys;
 }
}

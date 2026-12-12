// Earned in-game coins only. Catalog data is visual; no physics reads it.
export const BOARD_PAINTS={
 classic:{name:'原厂红',line:'站台经典',deck:0xd45e73,grip:0x293d4e,ply:0xd8ad75,tire:0xb9694d,hub:0xf2cd94,cream:0xffe4b8,accent:0xeaa1a1},
 sea:{name:'海盐蓝',line:'沿海线',deck:0x4abccf,grip:0x164860,ply:0xe0e7d0,tire:0x256779,hub:0xededbb,cream:0xd3fcf0,accent:0x65d8d6},
 pine:{name:'松林绿',line:'针叶林线',deck:0x6eae6b,grip:0x23493b,ply:0xd6ac70,tire:0x715240,hub:0xf4d08a,cream:0xf0d9a6,accent:0xacc878},
 ice:{name:'冰川白',line:'雪山线',deck:0xc4edf3,grip:0x567da1,ply:0xe7f6ee,tire:0x437085,hub:0x9edbec,cream:0xffffff,accent:0x97e2f2},
 hellfire:{name:'地狱火',line:'火山限定',deck:0x250e28,grip:0x1d1124,ply:0xdf2136,tire:0x311b23,hub:0xff6729,cream:0xffdf75,accent:0xff4908,tier:3,effect:'hellfire'},
} as const;
type FixedPaint=keyof typeof BOARD_PAINTS;
type CustomPaint=`color-${string}`;
export type BoardPaintId=FixedPaint|CustomPaint;
export type BoardPaint={name:string;line:string;deck:number;grip:number;ply:number;tire:number;hub:number;cream:number;accent:number;tier?:number;effect?:'hellfire'};
type BoardWallet={bank?:number;boardPaint?:BoardPaintId;boardPaints?:BoardPaintId[];featherTickets?:number;
 boardPasses?:number;epicMisses?:number;legendMisses?:number};
export const DRAW_PRICE=100, FEATHER_PRICE=400, BOARD_PRICE=250, MAX_TICKETS=999, FUSION_COUNT=10;
export const RARITIES=['普通','勇者','史诗','传说'] as const;
const rarityInk=[0xc8e9dc,0x77d7f5,0xd6a2ff,0xffd178];
export const RUN_ITEMS=['feather','board'] as const;
export type RunItem=typeof RUN_ITEMS[number];
export type ShopItem='draw'|'draw10'|RunItem|`use-${RunItem}`|'fuse-0'|'fuse-1'|'fuse-2';
export type CloudShopItem=ShopItem|'redeem-hellfire'|`prepare-${RunItem}`|`release-${RunItem}`;
export type ShopResult=`draw:${string}`|'redeemed'|'used'|'collected'|'insufficient'|'full'|'no_ticket'|'no_materials'|'prepared'|'released';
const colorId=(value:unknown):value is CustomPaint=>typeof value==='string'&&/^color-[0-9a-f]{6}(?:-[123])?$/.test(value);
export function isBoardPaint(value:unknown):value is BoardPaintId{
 return colorId(value)||(typeof value==='string'&&Object.hasOwn(BOARD_PAINTS,value));
}
const hex=(n:number)=>n.toString(16).padStart(6,'0');
export function paintRarity(id:BoardPaintId){return id==='hellfire'?3:colorId(id)&&id.length>12?Number(id.at(-1)):0}
function colorName(rgb:number){
 const r=rgb>>16,g=(rgb>>8)&255,b=rgb&255,high=Math.max(r,g,b),low=Math.min(r,g,b);
 if(high-low<25)return high>210?'雪原白':high<55?'夜轨黑':'云铁灰';
 if(r>=g&&r>=b)return g>b?(g>r*.69?'曙光金':'余晖橙'):(b>r*.68?'暮霞粉':'赤霞红');
 if(g>=b)return b>g*.72?'潮汐青':'松影绿';
 return r>b*.73?'星雾紫':'远海蓝';
}
let lastPaint:{id:CustomPaint;paint:BoardPaint}|undefined;
export function paintFor(id:BoardPaintId):BoardPaint{
 if(!colorId(id))return BOARD_PAINTS[id];
 if(lastPaint?.id===id)return lastPaint.paint;
 const color=id.slice(6,12),deck=Number.parseInt(color,16),rank=paintRarity(id);
 const mix=(other:number,weight:number)=>[16,8,0].reduce((rgb,shift)=>
  rgb|(Math.round(((deck>>shift)&255)*(1-weight)+((other>>shift)&255)*weight)<<shift),0);
 const paint:BoardPaint={name:`${colorName(deck)} #${color.toUpperCase()}`,line:RARITIES[rank],tier:rank,deck,grip:mix(0x192631,.82),
  ply:rank===3?0xe8b35a:mix(0xffeacd,.67),tire:mix(0x213449,.68),hub:rank?rarityInk[rank]:mix(0xffedb3,.58),
  cream:rank===3?0xffe6a1:mix(0xffffff,.82),accent:rank?rarityInk[rank]:mix(0xffffff,.31)};
 lastPaint={id,paint};
 return paint;
}
export function boardBalance(s:BoardWallet){return typeof s.bank==='number'&&Number.isSafeInteger(s.bank)&&s.bank>=0?s.bank:0}
export function ownsBoardPaint(s:BoardWallet,id:BoardPaintId){
 return id==='classic'||Array.isArray(s.boardPaints)&&s.boardPaints.includes(id);
}
export function selectedBoardPaint(s:BoardWallet):BoardPaintId{
 return isBoardPaint(s.boardPaint)&&ownsBoardPaint(s,s.boardPaint)?s.boardPaint:'classic';
}
export function ownedPaints(s:BoardWallet){
 const saved=Array.isArray(s.boardPaints)?s.boardPaints.filter(isBoardPaint):[];
 return [...new Set<BoardPaintId>(['classic',...saved])];
}
export function ticketCount(s:BoardWallet,item:RunItem){
 const n=item==='feather'?s.featherTickets:s.boardPasses;
 return typeof n==='number'&&Number.isInteger(n)&&n>0?Math.min(n,MAX_TICKETS):0;
}
export const featherCount=(s:BoardWallet)=>ticketCount(s,'feather');
export const fusionMaterials=(s:BoardWallet,rank:number)=>ownedPaints(s)
 .filter(id=>id!=='classic'&&id!=='hellfire'&&id!==selectedBoardPaint(s)&&paintRarity(id)===rank);
function drawColor(owned:Set<BoardPaintId>,rank:number){
 const suffix=rank?'-'+rank:'';
 let paint:CustomPaint;
 do{paint=`color-${hex(Math.floor(Math.random()*0x1000000))}${suffix}`}while(owned.has(paint));
 owned.add(paint);
 return paint;
}
export function localShop(s:BoardWallet,item:ShopItem,selected?:BoardPaintId[]):ShopResult{
 const wallet=boardBalance(s);
 if(!item.startsWith('draw')&&!item.startsWith('fuse')){
  const kind=item.endsWith('feather')?'feather':'board',using=item.startsWith('use-');
  const field=kind==='feather'?'featherTickets':'boardPasses',price=kind==='feather'?FEATHER_PRICE:BOARD_PRICE;
  const count=ticketCount(s,kind);
  if(using){if(!count)return 'no_ticket';s[field]=count-1;return 'used'}
  if(wallet<price)return 'insufficient';
  if(count>=MAX_TICKETS)return 'full';
  s.bank=wallet-price;s[field]=count+1;return 'redeemed';
 }
 const owned=new Set(ownedPaints(s));
 const removed:string[]=[],results:BoardPaintId[]=[];
 if(item.startsWith('fuse-')){
  const rank=Number(item.at(-1)),materials=selected??[];
  const eligible=new Set(fusionMaterials(s,rank));
  if(materials.length!==FUSION_COUNT||new Set(materials).size!==FUSION_COUNT||materials.some(id=>!eligible.has(id)))return 'no_materials';
  removed.push(...materials);
  results.push(drawColor(owned,rank+1));
 }else{
  const count=item==='draw10'?10:1;
  if(wallet<DRAW_PRICE*count)return 'insufficient';
  for(let i=0;i<count;i++){
   const roll=Math.random(), natural=roll<.02?3:roll<.10?2:roll<.35?1:0;
   const rank=(s.legendMisses??0)>=39?3:(s.epicMisses??0)>=9?Math.max(2,natural):natural;
   s.legendMisses=rank===3?0:(s.legendMisses??0)+1;
   s.epicMisses=rank>=2?0:(s.epicMisses??0)+1;
   results.push(drawColor(owned,rank));
  }
  s.bank=wallet-DRAW_PRICE*count;
 }
 owned.delete('classic');
 s.boardPaints=[...owned].filter(id=>!removed.includes(id));
 return `draw:${results.join(',')}`;
}
export function equipBoardPaint(s:BoardWallet,id:unknown){
 if(!isBoardPaint(id)||!ownsBoardPaint(s,id))return false;
 s.boardPaint=id;return true;
}

// Earned in-game coins only. Catalog data is visual; no physics reads it.
export const BOARD_PAINTS={
 classic:{name:'原厂红',line:'站台经典',deck:0xd45e73,grip:0x293d4e,ply:0xd8ad75,tire:0xb9694d,hub:0xf2cd94,cream:0xffe4b8,accent:0xeaa1a1},
 sea:{name:'海盐蓝',line:'沿海线',deck:0x4abccf,grip:0x164860,ply:0xe0e7d0,tire:0x256779,hub:0xededbb,cream:0xd3fcf0,accent:0x65d8d6},
 pine:{name:'松林绿',line:'针叶林线',deck:0x6eae6b,grip:0x23493b,ply:0xd6ac70,tire:0x715240,hub:0xf4d08a,cream:0xf0d9a6,accent:0xacc878},
 ice:{name:'冰川白',line:'雪山线',deck:0xc4edf3,grip:0x567da1,ply:0xe7f6ee,tire:0x437085,hub:0x9edbec,cream:0xffffff,accent:0x97e2f2},
} as const;
type FixedPaint=keyof typeof BOARD_PAINTS;
type CustomPaint=`color-${string}`;
export type BoardPaintId=FixedPaint|CustomPaint;
export type BoardPaint={name:string;line:string;deck:number;grip:number;ply:number;tire:number;hub:number;cream:number;accent:number};
type BoardWallet={bank?:number;boardPaint?:BoardPaintId;boardPaints?:BoardPaintId[];featherTickets?:number};
export const DRAW_PRICE=100, FEATHER_PRICE=400, MAX_FEATHER_TICKETS=999;
export type ShopItem='draw'|'feather'|'use-feather';
export type ShopResult=`draw:${BoardPaintId}`|'redeemed'|'used'|'collected'|'insufficient'|'full'|'no_ticket';
const colorId=(value:unknown):value is CustomPaint=>typeof value==='string'&&/^color-[0-9a-f]{6}$/.test(value);
export function isBoardPaint(value:unknown):value is BoardPaintId{
 return colorId(value)||(typeof value==='string'&&Object.hasOwn(BOARD_PAINTS,value));
}
const hex=(n:number)=>n.toString(16).padStart(6,'0');
let lastPaint:{id:CustomPaint;paint:BoardPaint}|undefined;
export function paintFor(id:BoardPaintId):BoardPaint{
 if(!colorId(id))return BOARD_PAINTS[id];
 if(lastPaint?.id===id)return lastPaint.paint;
 const color=id.slice(6),deck=Number.parseInt(color,16);
 const mix=(other:number,weight:number)=>[16,8,0].reduce((rgb,shift)=>
  rgb|(Math.round(((deck>>shift)&255)*(1-weight)+((other>>shift)&255)*weight)<<shift),0);
 const paint:BoardPaint={name:'#'+color.toUpperCase(),line:'随机涂装',deck,grip:mix(0x192631,.82),
  ply:mix(0xffeacd,.67),tire:mix(0x213449,.68),hub:mix(0xffedb3,.58),cream:mix(0xffffff,.82),accent:mix(0xffffff,.31)};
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
export function featherCount(s:BoardWallet){
 return Number.isInteger(s.featherTickets)&&s.featherTickets!>0?Math.min(s.featherTickets!,MAX_FEATHER_TICKETS):0;
}
export function localShop(s:BoardWallet,item:ShopItem):ShopResult{
 const wallet=boardBalance(s),tickets=featherCount(s);
 if(item==='use-feather'){
  if(!tickets)return 'no_ticket';
  s.featherTickets=tickets-1;return 'used';
 }
 if(item==='feather'){
  if(wallet<FEATHER_PRICE)return 'insufficient';
  if(tickets>=MAX_FEATHER_TICKETS)return 'full';
  s.bank=wallet-FEATHER_PRICE;s.featherTickets=tickets+1;return 'redeemed';
 }
 if(wallet<DRAW_PRICE)return 'insufficient';
 const owned=new Set(ownedPaints(s));
 if(owned.size>=0x1000004)return 'collected';
 let paint:CustomPaint;
 do{paint=`color-${hex(Math.floor(Math.random()*0x1000000))}`}while(owned.has(paint));
 s.bank=wallet-DRAW_PRICE;
 owned.delete('classic');
 s.boardPaints=[...owned,paint];
 return `draw:${paint}`;
}
export function equipBoardPaint(s:BoardWallet,id:unknown){
 if(!isBoardPaint(id)||!ownsBoardPaint(s,id))return false;
 s.boardPaint=id;return true;
}

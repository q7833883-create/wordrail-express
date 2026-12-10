// Earned in-game coins only. Catalog data is visual; no physics reads it.
export const BOARD_PAINTS={
 classic:{name:'原厂红',line:'站台经典',deck:0xd45e73,grip:0x293d4e,ply:0xd8ad75,tire:0xb9694d,hub:0xf2cd94,cream:0xffe4b8,accent:0xeaa1a1},
 sea:{name:'海盐蓝',line:'沿海线',deck:0x4abccf,grip:0x164860,ply:0xe0e7d0,tire:0x256779,hub:0xededbb,cream:0xd3fcf0,accent:0x65d8d6},
 pine:{name:'松林绿',line:'针叶林线',deck:0x6eae6b,grip:0x23493b,ply:0xd6ac70,tire:0x715240,hub:0xf4d08a,cream:0xf0d9a6,accent:0xacc878},
 ice:{name:'冰川白',line:'雪山线',deck:0xc4edf3,grip:0x567da1,ply:0xe7f6ee,tire:0x437085,hub:0x9edbec,cream:0xffffff,accent:0x97e2f2},
} as const;
export type BoardPaintId=keyof typeof BOARD_PAINTS;
export type BoardPaint=(typeof BOARD_PAINTS)[BoardPaintId];
type BoardWallet={bank?:number;boardPaint?:BoardPaintId;boardPaints?:BoardPaintId[];featherTickets?:number};
export const DRAW_PRICE=100, FEATHER_PRICE=400, MAX_FEATHER_TICKETS=999;
export type ShopItem='draw'|'feather'|'use-feather';
export type ShopResult=`draw:${BoardPaintId}`|'redeemed'|'used'|'collected'|'insufficient'|'full'|'no_ticket';
export const paints=Object.keys(BOARD_PAINTS) as BoardPaintId[];
export function isBoardPaint(value:unknown):value is BoardPaintId{return typeof value==='string'&&Object.hasOwn(BOARD_PAINTS,value)}
export function boardBalance(s:BoardWallet){return typeof s.bank==='number'&&Number.isSafeInteger(s.bank)&&s.bank>=0?s.bank:0}
export function ownsBoardPaint(s:BoardWallet,id:BoardPaintId){
 return id==='classic'||Array.isArray(s.boardPaints)&&s.boardPaints.includes(id);
}
export function selectedBoardPaint(s:BoardWallet):BoardPaintId{
 return isBoardPaint(s.boardPaint)&&ownsBoardPaint(s,s.boardPaint)?s.boardPaint:'classic';
}
export const drawPool=(s:BoardWallet)=>paints.filter(id=>!ownsBoardPaint(s,id));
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
 const pool=drawPool(s);
 if(!pool.length)return 'collected';
 if(wallet<DRAW_PRICE)return 'insufficient';
 const paint=pool[Math.floor(Math.random()*pool.length)];
 s.bank=wallet-DRAW_PRICE;
 s.boardPaints=[...paints.filter(p=>p!=='classic'&&ownsBoardPaint(s,p)),paint];
 return `draw:${paint}`;
}
export function equipBoardPaint(s:BoardWallet,id:unknown){
 if(!isBoardPaint(id)||!ownsBoardPaint(s,id))return false;
 s.boardPaint=id;return true;
}

export type GraphicsMode='auto'|'smooth'|'cinema';
const TIERS=[1,.86,.74] as const;
const FILM_TIERS=[1,.81,.64,.49,.38] as const;
export const UHD_PIXELS=3840*2160;
export const UHD_LONG=3840;
export function graphicsMode(raw:unknown,cinemaAvailable=true):GraphicsMode{
 if(raw==='smooth'||raw==='auto')return raw;
 return cinemaAvailable?'cinema':'auto';
}

/** Rendering-only governor. Never changes physics, input, or quiz clocks. */
export class GraphicsBudget{
 private tier=0;
 private span=0;
 private slow=0;
 private locked=0;
 mode:GraphicsMode;
 readonly mobile:boolean;
 constructor(mobile:boolean,mode:GraphicsMode='auto'){this.mobile=mobile;this.mode=mode}
 setMode(mode:GraphicsMode){if(this.mode!==mode){this.mode=mode;this.tier=0;this.span=this.slow=this.locked=0;}}
 get particleQuality(){return this.mode==='smooth'||this.tier>=2?0:this.mode==='cinema'&&this.tier===0?1:.5}
 sample(ms:number):boolean{
  if(this.mode==='smooth'||this.mode==='auto'&&!this.mobile||!Number.isFinite(ms)||ms<3)return false;
  // A tab switch or suspended OS frame is not persistent rendering pressure.
  if(ms>160){this.span=this.slow=0;return false;}
  if(this.locked>0){this.locked-=ms;return false;}
  this.span+=ms;if(ms>23)this.slow+=ms;
  if(this.span<850)return false;
  const down=this.slow>=this.span*.56&&this.tier<(this.mode==='cinema'?FILM_TIERS.length:TIERS.length)-1;
  this.span=this.slow=0;
  // Never oscillate up/down during a phone session. The manual mode and
  // reload give the player a deterministic way to choose a new quality.
  if(down){this.tier++;this.locked=1700;}
  return down;
 }
 ratio(dpr:number,width:number,height:number,maxEdge=UHD_LONG){
  const native=Number.isFinite(dpr)&&dpr>0?dpr:1;
  if(this.mode==='cinema'){
   const w=Math.max(1,width),h=Math.max(1,height);
   // Exact UHD for a supported 16:9 frame; no letterbox stretching and no
   // more than UHD pixels on other aspect ratios. Phones never supersample.
   const target=Math.min(UHD_LONG/Math.max(w,h),Math.sqrt(UHD_PIXELS/(w*h)),maxEdge/Math.max(w,h),this.mobile?Math.min(native,2.5):4);
   return Math.min(target,Math.max(this.mobile?.86:1,target*FILM_TIERS[this.tier]));
  }
  if(this.mode==='smooth')return Math.min(native,.84);
  if(this.mobile)return Math.min(native,Math.max(.82,1.16*TIERS[this.tier]));
  return Math.min(native,width*height>1_300_000?1.05:1.54);
 }
}

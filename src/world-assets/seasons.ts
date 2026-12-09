/** Shared route clock and palettes for the 3D renderer, Canvas, and the HUD.
 * World positions are physical metres; seasonal state is deterministic. */
export type SeasonIndex=0|1|2|3;
export const TERRAIN_CELL=32;
export const SEASON_METERS=224;
export const SCENIC_LOOP=4*SEASON_METERS;
// Warm sun colors and cool upper air stay separate. Far silhouettes are
// deliberately bluer and less saturated than the foreground materials.
export const SEASONS=[
 {key:'spring',name:'春日草原',label:'春日草原',short:'春',english:'SPRING GRASSLAND',top:0x68b5df,mid:0xa6d6e4,horizon:0xe9efd4,distant:0x79a39e,fog:0xd7e7cb,ground:0xa8c475,shade:0x608b64,stone:0x9eaa8f,sun:0xffdc9c,ambient:0xd4e9f4,earth:0xb5ad89},
 {key:'summer',name:'夏日海岸',label:'夏日海岸',short:'夏',english:'SUMMER COAST',top:0x49ade1,mid:0x9cd7e9,horizon:0xe4f5e6,distant:0x70a7b5,fog:0xcce9de,ground:0xeed29d,shade:0xb5ad85,stone:0x9da68e,sun:0xffe0a0,ambient:0xc8e8fa,earth:0xd8b993},
 {key:'autumn',name:'秋日针叶林',label:'秋日针叶林',short:'秋',english:'AUTUMN TAIGA',top:0x7c9dc6,mid:0xc1cfe1,horizon:0xf8dfba,distant:0x9b9eac,fog:0xe9d5bf,ground:0xd19e63,shade:0x93744f,stone:0xa48e75,sun:0xffce8c,ambient:0xd4e0f8,earth:0xbf996d},
 {key:'winter',name:'冬日雪山',label:'冬日雪山',short:'冬',english:'WINTER SUMMITS',top:0x7198ce,mid:0xb3d0eb,horizon:0xecf2fc,distant:0x8da9cf,fog:0xd6e7f4,ground:0xf1f5fa,shade:0xb2cae4,stone:0x8d9fb2,sun:0xffe5cd,ambient:0xcadfff,earth:0xb3c4de},
] as const;
export const mod=(n:number,d:number)=>((n%d)+d)%d;
export const clamp=(n:number)=>Math.max(0,Math.min(1,n));
export const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export const edge=(a:number,b:number,v:number)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
export const normalizedSeason=(n=0)=>mod(Math.floor(Number.isFinite(n)?n:0),4) as SeasonIndex;
export const seasonCoordinate=(z:number,start=0)=>mod(z+normalizedSeason(start)*SEASON_METERS,SCENIC_LOOP);
export function seasonFor(z:number,start=0):SeasonIndex{return Math.floor(seasonCoordinate(z,start)/SEASON_METERS) as SeasonIndex}
function blendAt(s:number){
 const a=Math.floor(s/SEASON_METERS) as SeasonIndex;
 return {a,b:normalizedSeason(a+1),t:edge(SEASON_METERS-53,SEASON_METERS,s%SEASON_METERS)};
}
export function seasonBlend(z:number,start=0){return blendAt(seasonCoordinate(z,start))}
export function blendHex(a:number,b:number,t:number){
 if(t===0)return a;if(t===1)return b;
 return (Math.round(mix((a>>16)&255,(b>>16)&255,t))<<16)|
        (Math.round(mix((a>>8)&255,(b>>8)&255,t))<<8)|Math.round(mix(a&255,b&255,t));
}
export const cssHex=(h:number)=>'#'+h.toString(16).padStart(6,'0');
export function hash(n:number){const v=Math.sin(n*12.9898+78.233)*43758.5453123;return v-Math.floor(v)}
const rate=2*Math.PI/SCENIC_LOOP;
export const shore=(s:number)=>8.2+2.2*Math.sin(s*rate*7)+1.8*Math.cos(s*rate*2);
export const WATER_LEVEL=-1.87;
export function rawGround(k:SeasonIndex,x:number,s:number,coast?:number){
 const d=Math.abs(x);
 if(d<4.59)return -.48;
 const away=edge(4.6,14,d),q=(s*rate*7+x*.081),roll=1+Math.sin(q)*.61+Math.cos(s*rate*13-x*.062)*.39;
 switch(k){
  case 0:return -.49+away*(1.37+roll*2.7)+edge(20,77,d)*Math.max(0,Math.sin(s*rate*5+x*.0527)+.58)*9;
  case 1:if(x>0){const beach=coast??shore(s);return -.49-2.77*edge(beach-1.8,beach+6.0,x)+.55*edge(4.7,8,x)*roll*(1-edge(8,12,x))}
   return -.48+away*(.47+roll*2.18)+edge(20,64,d)*Math.max(0,Math.sin(s*rate*3+x*.0332)+.13)*6.5;
  case 2:return -.48+away*(.97+roll*1.58)+edge(16,53,d)*Math.max(0,Math.sin(s*rate*5+x*.0607)+.42)*5.4;
  case 3:return -.48+away*(.22+roll*1.43)+edge(16,50,d)*Math.max(0,Math.sin(s*rate*4+x*.0478)+.27)*3.2;
 }
}
type Blend=ReturnType<typeof blendAt>;
function heightAt(x:number,s:number,q:Blend,coast?:number){
 const y=rawGround(q.a,x,s,coast);return q.t===0?y:mix(y,rawGround(q.b,x,s,coast),q.t);
}
export function groundAt(x:number,s:number){
 const loop=seasonCoordinate(s);return heightAt(x,loop,blendAt(loop));
}
function groundColor(x:number,s:number,q:Blend,coast:number){
 const d=Math.abs(x),f=s*rate;
 const roll=.32+.21*Math.sin(x*.137+f*7)+.10*Math.cos(x*.318-f*13);
 const texture=clamp(roll+.14*edge(12,42,d)+(x>0?.055:0));
 const aerial=edge(18,116,d)*.39,shoulder=(1-edge(5.5,12.6,d))*.10;
 const color=(k:SeasonIndex)=>{
  const pal=SEASONS[k],base=blendHex(pal.ground,pal.shade,k===1&&x>0?texture*.54:texture);
  if(k===1&&x>0)return blendHex(base,0x8ab9aa,edge(coast+.65,coast+11,x)*.54);
  return blendHex(blendHex(base,pal.sun,shoulder),pal.distant,aerial);
 };
 const base=color(q.a);return q.t===0?base:blendHex(base,color(q.b),q.t);
}
export function terrainColor(x:number,s:number){
 const loop=seasonCoordinate(s);return groundColor(x,loop,blendAt(loop),shore(loop));
}
/** A row shares the route phase and shore calculation across every vertex. */
export function terrainRow(s:number){
 const loop=seasonCoordinate(s),q=blendAt(loop),coast=shore(loop);
 return {coast,height:(x:number)=>heightAt(x,loop,q,coast),color:(x:number)=>groundColor(x,loop,q,coast)};
}
/** Stable feature allocation: intermingle plants where the two grounds blend,
 * not as a separate state switch. Model positions never change during a run. */
export function featureSeason(s:number,salt:number):SeasonIndex{const q=seasonBlend(s);return hash(salt)<q.t?q.b:q.a}

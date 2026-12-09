/** Practice-only railway siding. All coordinates are world-space metres. */
export type SurfShape='red-deck'|'red-cab'|'red-cargo'|'slow-deck'|'slow-cab'|'slow-cargo'|'exit'|'pad'|'tube';
export type SurfRoute='red'|'slow';
export const SURF={
 length:280,redX:5.25,slowX:7.85,redLength:33,slowLength:48,
 slowV:13.8,exitLength:16,padX:2.6,padLength:12,pads:[85,117],
 tubeNear:150,tubeLength:17,
} as const;
export type SurfState={
 start:number;end:number;time:number;redRear:number;redSpeed:number;slowRear:number;
 active:boolean;route:SurfRoute|null;pullback:number;landedAt:number;launchAt:number;
 transferAt:number;target:SurfRoute|null;departed:boolean;letterAwarded:boolean;letterId:number;
 launchPad:number;rightIntent:number;exitAt:number;railMetres:number;tubePassed:boolean;
};
export function makeSurf(start:number):SurfState{
 return {start,end:start+SURF.length,time:0,redRear:start-61,redSpeed:38,slowRear:start-9,
  active:false,route:null,pullback:0,landedAt:-100,launchAt:-100,transferAt:-100,
  target:null,departed:false,letterAwarded:false,letterId:0,launchPad:-1,
  rightIntent:-100,exitAt:-100,railMetres:0,tubePassed:false};
}
export const clampSurf=(n:number)=>Math.min(1,Math.max(0,n));
export function railRear(s:SurfState,route:SurfRoute){return route==='red'?s.redRear:s.slowRear}
export function railLength(route:SurfRoute){return route==='red'?SURF.redLength:SURF.slowLength}
export function railX(route:SurfRoute){return route==='red'?SURF.redX:SURF.slowX}
// Both sidings share the same shallow bend. Past the lookout the platform
// centres stay straight, so the wind launch and switch deck stay parallel.
export function surfRailX(route:SurfRoute,distance:number){
 const t=clampSurf((distance-23)/56);
 return railX(route)+.72*(1-t*t*(3-2*t));
}
export function suspension(seconds:number){
 // Nearly immediate compression, overshoot, then return to the same deck.
 return seconds<0||seconds>.78?0:-.235*Math.sin(seconds*9.8)*Math.exp(-seconds*4.35);
}
export function railBounce(s:SurfState,route:SurfRoute,elapsed:number){
 return suspension(elapsed-(route==='red'?s.landedAt:s.transferAt));
}
export function exitCenter(x:number,endX:number,u:number){
 const t=clampSurf(u);return x+(endX-x)*t*t*(3-2*t);
}
export function exitHeight(top:number,u:number){return Math.max(0,top*(1-clampSurf(u)))}

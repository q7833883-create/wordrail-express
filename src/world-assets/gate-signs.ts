/** Shared choices for the three answering tracks. Bare glyphs stand
 * vertically over their lanes. The stripe is still paint at the real
 * submission point, not part of the letters. */
export const GATE_LANES=[-2.6,0,2.6] as const;
export const TRACK_PAINT={stopWidth:7.58,stopHeight:.51} as const;
export const TRACK_WORD={width:2.5,base:.208,height:2.08} as const;
export type GateVerdict={correct:number;chosen:number}|null;
export type PortalPoint={x:number;y:number};
export type PortalBox={left:number;right:number;top:number;bottom:number};
export type TrackCue={depth:number;span:number;physical:number};
const bound=(n:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,n));

/** Both renderers share one geometry coordinate with the scoring stripe.
 * No visual depth clamp or animation can detach the words from that line. */
export function trackCue(physical:number):TrackCue{
 return {depth:physical,span:TRACK_WORD.height,physical};
}
export function feedbackMark(i:number,v:GateVerdict){return !v?0:v.correct===i?1:v.chosen===i?2:3}
const tones=[
 {ink:'#fff0cb',outline:'#25332c'},
 {ink:'#eef7c9',outline:'#20362b'},
 {ink:'#ffdac1',outline:'#442a22'},
 {ink:'#d1c6a7',outline:'#38443a'},
] as const;
export const STOP_PAINT={shade:0x795f43,fill:0xffdda0,dashes:0xc4a06b,y:.196} as const;
export function stopDepth(physical:number){const d=Math.max(0,physical);return Math.min(3.90,TRACK_PAINT.stopHeight+.0016*d*d)}
export function paintBoxes(p:(x:number,y:number,z:number)=>PortalPoint,q:TrackCue){
 const box=(p0:PortalPoint[]):PortalBox=>({left:Math.min(...p0.map(v=>v.x)),right:Math.max(...p0.map(v=>v.x)),
  top:Math.min(...p0.map(v=>v.y)),bottom:Math.max(...p0.map(v=>v.y))});
 const upright=(x:number,w:number,lo:number,hi:number)=>box([
  p(x-w*.5,hi,q.depth),p(x+w*.5,hi,q.depth),p(x-w*.5,lo,q.depth),p(x+w*.5,lo,q.depth),
 ]);
 const lanes=GATE_LANES.map(x=>({
  plate:upright(x,TRACK_WORD.width,TRACK_WORD.base,TRACK_WORD.base+q.span),
  opening:upright(x,2.56,0,TRACK_WORD.base+q.span+.18),
 }));
 const d=stopDepth(q.physical)*.5,w=TRACK_PAINT.stopWidth*.5,y=STOP_PAINT.y,z=q.physical;
 return {lanes,line:box([p(-w,y,z+d),p(w,y,z+d),p(-w,y,z-d),p(w,y,z-d)]),orientation:'upright' as const};
}
const FONT='system-ui,"PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
const TEX_W=512,TEX_H=418,MAX_TEXT_W=476;
const normalized=(text:string)=>text.replace(/\s+/gu,' ').trim();
const han=/\p{Script=Han}|[，；：。]/u;
export function fitLetters(g:CanvasRenderingContext2D,raw:string){
 const text=normalized(raw);
 g.font='850 100px '+FONT;
 const width=Math.max(1,g.measureText(text).width),max=han.test(text)?228:206;
 return {text,size:Math.min(max,MAX_TEXT_W*100/width)};
}
function paint(canvas:HTMLCanvasElement,word:string,mark:number){
 const g=canvas.getContext('2d')!,style=tones[bound(mark,0,3)];
 g.clearRect(0,0,TEX_W,TEX_H);if(!word)return;
 const {text,size}=fitLetters(g,word);
 g.font='850 '+size+'px '+FONT;g.textAlign='center';g.textBaseline='alphabetic';
 g.fillStyle=style.ink;g.strokeStyle=style.outline;g.lineWidth=bound(size*.075,5,12);g.lineJoin='round';g.miterLimit=2;
 const weight=g.measureText(text),ascent=weight.actualBoundingBoxAscent||size*.73,descent=weight.actualBoundingBoxDescent||size*.13;
 const y=TEX_H*.527+(ascent-descent)*.5;
 g.strokeText(text,TEX_W*.50,y,MAX_TEXT_W);g.fillText(text,TEX_W*.50,y,MAX_TEXT_W);
}
export class GateCards{
 readonly canvases=GATE_LANES.map(()=>{const c=document.createElement('canvas');c.width=TEX_W;c.height=TEX_H;return c});
 readonly keys=['','',''];
 readonly updated=[false,false,false];
 readonly visible=[false,false,false];
 sync(choices:readonly string[]|null,v:GateVerdict){
  for(let i=0;i<3;i++){
   const word=choices?.[i]?normalized(choices[i]):'',mark=feedbackMark(i,v),key=word?mark+'|'+word:'';
   this.visible[i]=!!word;this.updated[i]=key!==this.keys[i];
   if(this.updated[i]){this.keys[i]=key;if(word)paint(this.canvases[i],word,mark)}
  }
 }
}

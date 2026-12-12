/** Software fallback for disabled WebGL / low capability browsers. Same simulation, hazards, word gates and input. */
import {RAIL,entityVisible,WIND_COIN_VARIANT,WIND_PAD_HALF,WIND_PAD_HALF_WIDTH,WIND_PAD_OFFSET,WIND_PAD_TOP,WIND_RING_HEIGHT,type Runner,type Entity} from '../runner';
import {type Payout,paintPayout,payoutAlpha,payoutSpring} from './payout';
import {paintTerrain} from './terrain-canvas';
import {TERRAIN_CELL,clamp,cssHex} from './seasons';
import {TRAIN_WIDTH,COIN_DIAMETER,POWER_LIVERIES,windStrokes} from './models';
import {GateCards,GATE_LANES,STOP_PAINT,TRACK_PAINT,TRACK_WORD,stopDepth,trackCue,type GateVerdict} from './gate-signs';
import {TeacherTrack,eachMissionGlyph,eachSceneStar,letterGlyph,letterHeight,letterSize,poseReel,quietReel,type Reel} from './cinematics';
import {SURF_LENS,surfDamp,surfObject,surfSidings,surfView,type SurfPainter,type SurfPoint} from './surf-track';
import {boardPoint,boardView,skatePose,SKATE} from './skate-board';
import {paintFor,type BoardPaintId} from '../board-shop';
import {paintSpringPad} from './spring-pad';
import {paintProtectionBurst} from './protection-burst';
import {FLAME_WING_EDGE,FLAME_WING_ROOT,magmaLines} from './hellfire-board';
import {runCadence,runLeg,wingFrame,wingPoint,wakePoints,WING_CANVAS} from './runner-motion';
type Pt={x:number;y:number};
const fartherFirst=(a:Entity,b:Entity)=>b.z-a.z;
const coachColors=[
 ['#f2e5c6','#87afa0','#23776f','#edbd71','#294e61'],
 ['#f7e6cf','#8fa9ad','#ac5040','#f3bc86','#335368'],
 ['#ebe4d1','#7d9d96','#43677b','#efc283','#284f68'],
 ['#f0d8b8','#718e9a','#ae463c','#ffca82','#30485f'],
] as const;
const boardPlan=[[-.258,-.65],[-.148,-.756],[.148,-.756],[.258,-.65],[.323,-.47],[.323,.47],[.258,.65],[.148,.756],[-.148,.756],[-.258,.65],[-.323,.47],[-.323,-.47]] as const;
export class ScenicCanvas{
 canvas:HTMLCanvasElement;g:CanvasRenderingContext2D;w=1;h=1;
 cx=0;cy=5;d=7.38;spring=0;pitch=.16;f=400;level=0;last=-1;
 private pitchCos=Math.cos(this.pitch);private pitchSin=Math.sin(this.pitch);
 private baseD=this.d;private baseCY=this.cy;private spurPan=0;private spurPull=0;
 private surfCanvas:SurfPainter={
  block:(x,y,z,w,h,l,face,roof,side)=>{
   const n=Math.max(z-l*.5,-this.d+1.12),f=z+l*.5;
   if(f>n)this.box(x,y,(n+f)*.5,w,h,f-n,cssHex(face),cssHex(roof),cssHex(side));
  },
  face:(ink,a,b,c,d,side)=>{
   if(side&&(this.cx-a[0])*side<0)return;
   const corners=d?[a,b,c,d]:[a,b,c],D=this.d-.14*this.spring,Y=this.cy+this.level;
   const depth=(q:SurfPoint)=>(q[2]+D)*this.pitchCos-(q[1]-Y)*this.pitchSin-.60;
   const pts:Pt[]=[];let last=corners[corners.length-1],dLast=depth(last);
   for(const q of corners){
    const dNow=depth(q);
    if((dNow<0)!==(dLast<0)){
     const f=dLast/(dLast-dNow);
     pts.push(this.p(last[0]+(q[0]-last[0])*f,last[1]+(q[1]-last[1])*f,last[2]+(q[2]-last[2])*f));
    }
    if(dNow>=0)pts.push(this.p(q[0],q[1],q[2]));
    last=q;dLast=dNow;
   }
   if(pts.length<3||pts.every(q=>q.x<0)||pts.every(q=>q.x>this.w)||pts.every(q=>q.y<0)||pts.every(q=>q.y>this.h))return;
   this.poly(cssHex(ink),...pts);
  }
 }
 private visibleEntities:Entity[]=[];private chase=new TeacherTrack();private signs=new GateCards();
 private chaseDrawn=false;private stride=0;boardPaint:BoardPaintId='classic';
 get teacherOnScreen(){return this.chaseDrawn}
 get teacherX(){return this.chaseDrawn?this.chase.x:null}
 reset(){this.last=-1;this.stride=0;this.level=0;this.spurPan=this.spurPull=0;this.chase.reset();this.chaseDrawn=false}
 constructor(c:HTMLCanvasElement){this.canvas=c;const g=c.getContext('2d',{alpha:false});if(!g)throw new Error('No Canvas or WebGL graphics context');this.g=g}
 resize(w:number,h:number,p=Math.min(devicePixelRatio||1,1.5)){this.w=w;this.h=h;this.canvas.width=Math.round(w*p);this.canvas.height=Math.round(h*p);this.g.setTransform(p,0,0,p,0,0);const aspect=w/h,portrait=clamp((.77-aspect)/.286),tv=Math.max(Math.tan(55*Math.PI/360),Math.min(1.35,(.487+.020*portrait)/Math.max(.31,aspect)));this.pitch=Math.atan(tv*(.24-.052*portrait));this.pitchCos=Math.cos(this.pitch);this.pitchSin=Math.sin(this.pitch);this.baseD=this.d=7.38-1.40*portrait+Math.max(0,.42-aspect)*2.2;this.f=h*.5/tv;this.baseCY=this.cy=this.d*Math.tan(this.pitch+Math.atan(tv*.56))}
 p(x:number,y:number,s:number):Pt{const a=this.pitchCos,b=this.pitchSin,D=this.d-.14*this.spring,Y=this.cy+this.level,depth=Math.max(.2,(s+D)*a-(y-Y)*b);return{x:this.w/2+this.f*(x-this.cx)/depth,y:this.h/2-this.f*((y-Y)*a+(s+D)*b)/depth}}
 private ties(z:number){
  const {g,w,h,f,cx,pitchCos:a,pitchSin:b}=this,D=this.d-.14*this.spring,Y=.01-(this.cy+this.level),x0=w*.5,y0=h*.5;
  const spacing=TERRAIN_CELL/24,offset=z%spacing;
  g.fillStyle='#596760';g.beginPath();
  for(let k=99;k>=0;k--){
   const s=k*spacing-offset-3,u=s+D,v=s+.29+D;
   const n=Math.max(.2,u*a-Y*b),m=Math.max(.2,v*a-Y*b),near=y0-f*(Y*a+u*b)/n,far=y0-f*(Y*a+v*b)/m;
   // The three lane ties share one projection per depth and one canvas path.
   for(const x of GATE_LANES){
    const l=f*(x-1.01-cx),r=f*(x+1.01-cx);
    g.moveTo(x0+l/n,near);g.lineTo(x0+r/n,near);g.lineTo(x0+r/m,far);g.lineTo(x0+l/m,far);g.closePath();
   }
  }
  g.fill();
 }
 poly(c:string|CanvasGradient,...pts:Pt[]){const g=this.g;g.fillStyle=c;g.beginPath();g.moveTo(pts[0].x,pts[0].y);for(let k=1;k<pts.length;k++)g.lineTo(pts[k].x,pts[k].y);g.closePath();g.fill()}
 line(c:string,w:number,...pts:Pt[]){const g=this.g;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)g.lineTo(pts[i].x,pts[i].y);g.stroke()}
 box(x:number,y:number,s:number,w:number,h:number,l:number,front:string,roof:string,side:string){
 const u=x-w/2,v=x+w/2,n=s-l/2,e=s+l/2;if(e<-5||n>145)return;
 const a=this.p(u,y,n),b=this.p(v,y,n),c=this.p(v,y+h,n),d=this.p(u,y+h,n),ee=this.p(u,y+h,e),ff=this.p(v,y+h,e);
 if(x>=this.cx)this.poly(side,a,d,ee,this.p(u,y,e));else this.poly(side,b,c,ff,this.p(v,y,e));
 this.poly(roof,d,c,ff,ee);this.poly(front,a,b,c,d)
 }
 trackCue(physical:number){return trackCue(physical)}
 private trackWords(physical:number,options:readonly string[]|null,v:GateVerdict,altitude=0){
  const {g}=this,q=this.trackCue(physical),hex=(n:number)=>'#'+n.toString(16).padStart(6,'0');
  const w=TRACK_PAINT.stopWidth*.5,H=stopDepth(physical)*.5,z=physical,y=altitude+STOP_PAINT.y;
  const stripe=(c:number,x:number,u:number,n:number)=>this.poly(hex(c),this.p(x-u,y,z-n),this.p(x+u,y,z-n),this.p(x+u,y,z+n),this.p(x-u,y,z+n));
  this.signs.sync(options,v);
  GATE_LANES.forEach((x,i)=>{
   if(!this.signs.visible[i])return;
   const tex=this.signs.canvases[i],W=TRACK_WORD.width*.5,z=q.depth,a=altitude+TRACK_WORD.base+q.span,b=altitude+TRACK_WORD.base;
   const top=this.p(x,a,z),bottom=this.p(x,b,z);
   const width=Math.min(this.p(x+W,a,z).x-this.p(x-W,a,z).x,this.p(x+W,b,z).x-this.p(x-W,b,z).x);
   if(bottom.y<=top.y||bottom.y<0||top.y>this.h||Math.max(bottom.x,top.x)+width*.5<0||Math.min(bottom.x,top.x)-width*.5>this.w)return;
   // Project the upright, transparent glyphs at the same Z as WebGL.
   g.save();g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
   g.transform(width/tex.width,0,(bottom.x-top.x)/tex.height,(bottom.y-top.y)/tex.height,top.x-width*.5,top.y);
   g.drawImage(tex,0,0);g.restore();
  });
  stripe(STOP_PAINT.shade,0,w+.032,H+.055);stripe(altitude>0?0x79d7ff:STOP_PAINT.fill,0,w,H);
  for(let j=-6;j<=6;j++)stripe(STOP_PAINT.dashes,j*.556,.028,H*.86);
 }
 power(x:number,y:number,z:number,n:number,time:number){
  const g=this.g,p=this.p(x,y+.075*Math.sin(time*3.3+z*.07),z),size=Math.max(1.5,this.f*.58/(z+this.d));
  const {body,light,shade,trim}=POWER_LIVERIES[n]??POWER_LIVERIES[2];
  g.save();g.translate(p.x,p.y);g.scale(size,size);g.lineCap='round';g.lineJoin='round';
  const line=(c:string,w:number,...coords:number[])=>this.line(c,w,...coords.reduce<Pt[]>((a,v,i)=>{if(i%2===0)a.push({x:v,y:coords[i+1]});return a},[]));
  const shape=(c:string,...coords:number[])=>this.poly(c,...coords.reduce<Pt[]>((a,v,i)=>{if(i%2===0)a.push({x:v,y:coords[i+1]});return a},[]));
  const disk=(c:string,x:number,y:number,w:number,h:number=w,angle=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,angle,0,2*Math.PI);g.fill()};
  const rect=(c:string,x:number,y:number,w:number,h:number)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  if(n===0){
   const magnet=[-.48,-.45,-.48,.07,-.36,.38,-.12,.55,.16,.55,.39,.37,.50,.08,.50,-.45];
   line('#572a34',.29,...magnet);g.translate(-.035,-.045);
   line(cssHex(body),.245,...magnet);line('#fa9171',.062,-.46,-.38,-.46,.075,-.35,.35,-.14,.49,.11,.49);
   for(const k of [-1,1]){
    rect(cssHex(light),k*.48-.11,-.51,.22,.22);
    rect('#fff5df',k*.48-.11,-.53,.22,.07);
    rect('#937584',k*.48-.11,-.31,.22,.041);
   }
  }else if(n===1){
   shape(cssHex(shade),0,-.61,.60,-.37,.50,.25,0,.63,-.50,.25,-.60,-.37);
   shape(cssHex(body),-.025,-.65,.54,-.41,.43,.19,-.025,.56,-.49,.20,-.57,-.41);
   shape('#358f9a',-.025,-.52,.42,-.34,.36,.13,-.025,.46,-.39,.14,-.45,-.34);
   shape('#6bc6bd',-.025,-.52,.42,-.34,.35,.12,-.025,.21);
   line('#fff3c9',.115,-.22,.006,-.06,.18,.23,-.16);
  }else if(n===3){
   shape(cssHex(body),-.22,-.02,-.42,.36,-.16,.29,.16,.29,.42,.36,.22,-.02);
   shape(cssHex(light),0,-.65,.20,-.34,.19,.27,-.19,.27,-.20,-.34);
   disk('#52acd3',0,-.15,.108);
   shape('#ffab41',-.105,.26,.105,.26,0,.60+.06*Math.sin(time*20));
  }else if(n===4){
   shape('#244c53',-.55,-.52,-.12,-.56,.14,-.31,.50,-.12,.61,.15,.40,.29,-.59,.28);
   shape(cssHex(body),-.50,-.57,-.14,-.59,.05,-.33,.41,-.22,.58,-.02,.54,.10,-.53,.11);
   shape('#318d87',-.51,-.47,-.22,-.45,-.17,-.17,-.50,-.03);
   line('#fbedc0',.077,-.27,-.28,-.07,-.27,.18,-.34);
   line('#fff1ca',.095,-.51,.13,.45,.13,.54,.07);
   line(cssHex(trim),.116,-.16,.22,-.35,.32,.27,.38,-.30,.45,.25,.50);
   line('#8bd9ae',.126,-.50,.537,.40,.537);
  }else if(n===5){
   g.rotate(-.21);
   line('#412e4a',.16,-.58,-.22,-.45,-.05,-.21,.03,.29,.03,.47,-.03,.59,-.21);
   line(cssHex(body),.13,-.58,-.16,-.44,.018,-.22,.085,.29,.085,.49,.02,.59,-.16);
   line('#ffe2b8',.063,-.37,.05,.38,.05);
   for(const x of [-.34,.34]){line('#769098',.075,x,.10,x,.24);disk('#4a3b51',x,.31,.142);disk('#f8cb88',x,.31,.065);}
  }else{
   for(const [a,b] of [[.27,-.22],[-.22,.18]]){
    disk('#915226',a+.037,b+.052,.407,.443,-.30);disk('#e9a343',a,b,.398,.439,-.30);
    disk('#ffe2a0',a,b-.024,.342,.378,-.3);disk('#c17d36',a,b-.018,.282,.304,-.3);
    disk(cssHex(body),a,b-.028,.247,.276,-.30);
    line('#ad692a',.053,a-.11,b+.085,a-.035,b-.127);line('#ad692a',.053,a+.045,b+.095,a+.118,b-.117);
   }
  }
  g.restore();
 }
 private skateboard(board:NonNullable<ReturnType<typeof boardView>>){
  const paint=paintFor(this.boardPaint),d=SKATE,{g}=this;
  const project=(u:number,h:number,v:number)=>{const p=boardPoint(board,u,h,v);return this.p(p.x,p.y,p.z)};
  for(const end of [1,-1]){
   const a=end*d.axle,f=this.f/Math.max(1,this.d+board.z+a);
   this.line(cssHex(d.truck),Math.max(1,f*.044),project(-d.wheelX,d.wheelY,a),project(d.wheelX,d.wheelY,a));
   for(const side of [-1,1]){
    const wheel=project(side*d.wheelX,d.wheelY,a),r=f*d.wheel;
    g.fillStyle=cssHex(paint.tire);g.beginPath();g.ellipse(wheel.x,wheel.y,r*.73,r,0,0,Math.PI*2);g.fill();
    g.fillStyle=cssHex(paint.hub);g.beginPath();g.ellipse(wheel.x+side*r*.21,wheel.y-.014*r,r*.35,r*.57,0,0,Math.PI*2);g.fill();
   }
  }
  this.poly(cssHex(paint.deck),...boardPlan.map(([u,v])=>project(u,d.edge+Math.max(0,Math.abs(v)-.6)*.115,v)));
  this.poly(cssHex(paint.ply),...boardPlan.map(([u,v])=>project(u,d.top-.016+Math.max(0,Math.abs(v)-.6)*.107,v)));
  this.poly(cssHex(paint.grip),...boardPlan.map(([u,v])=>project(u*.891,d.top,v*.936)));
  for(const side of [-1,1]){
   this.line(cssHex(paint.cream),1,project(side*.234,d.edge,-.44),project(side*.234,d.edge,.44));
   this.line(cssHex(paint.accent),1,project(side*.177,d.top,-.345),project(side*.177,d.top,.345));
  }
  for(const end of [-1,1]){
   const pos=end*.535;
   this.line(cssHex(paint.cream),1.5,project(-.205,d.top,pos),project(.205,d.top,pos));
  }
  this.line(cssHex(paint.accent),1.55,project(-.19,d.top,-.039),project(.053,d.top,.037));
  this.line(cssHex(paint.accent),1.25,project(.063,d.top,.031),project(.187,d.top,-.024));
  if(paint.tier===1)for(const side of [-1,1])this.line(cssHex(paint.accent),1.8,project(side*.1,d.top,-.31),project(side*.1,d.top,.31));
  if(paint.tier===2)for(let i=-2;i<=2;i++)this.line(i%2?'#7eeaff':'#c09aff',1.45,project(-.16,d.top,i*.115-.06),project(.16,d.top,i*.115+.06));
  if(paint.effect==='hellfire'){
   magmaLines(board,0,false,(ink,x,y,z,bx,by,bz,w)=>
    this.line(cssHex(ink),w*56,this.p(x,y,z),this.p(bx,by,bz)));
   g.save();
   for(const side of [-1,1]){
    const [x,y,z]=FLAME_WING_ROOT,root=project(x*side,y,z);
    const tip=project(side*1.05,.66,-1);
    this.line('#ff531c',5,project(side*.22,.25,-.72),project(side*.4,.45,-2));
    const flame=g.createLinearGradient(root.x,root.y,tip.x,tip.y);
    flame.addColorStop(0,'#fffbd1');flame.addColorStop(.33,'#ffb51c');flame.addColorStop(.72,'#ff470c');flame.addColorStop(1,'#bf092bd9');
    this.poly(flame,root,...FLAME_WING_EDGE.map(([u,h,v])=>project(u*side,h,v)));
   }
   g.restore();
  }
  else if(paint.tier===3){
   this.line('#ffe6a1',2,project(-.16,d.top,0),project(.16,d.top,0));
   this.line('#ffe6a1',2,project(0,d.top,-.15),project(0,d.top,.15));
  }
 }
 private ticket(glyph:string,x:number,y:number,z:number,w:number,alpha=1){
 if(!glyph)return;
 const g=this.g,p=this.p(x,y,z),s=Math.max(1,this.f*w/(z+Math.max(3,this.d)));
 g.save();g.globalAlpha=alpha;g.translate(p.x,p.y);g.scale(s,s);
 const rect=(c:string,k:number,r:number)=>{g.fillStyle=c;g.beginPath();if(g.roundRect)g.roundRect(-k/2,-k/2,k,k,r);else g.rect(-k/2,-k/2,k,k);g.fill()};
 rect('rgba(139,235,247,.22)',1.06,.17);rect('#21334e',.94,.144);rect('#83d7e7',.874,.141);rect('#304d8b',.762,.122);
 for(const u of [-1,1])for(const v of [-1,1]){g.fillStyle='#badad6';g.beginPath();g.arc(u*.300,v*.30,.022,0,Math.PI*2);g.fill()}
 g.textAlign='center';g.textBaseline='middle';g.font='900 .625px system-ui,sans-serif';g.fillStyle='#fff5da';g.fillText(glyph,0,.015);g.restore()
 }
 private tutor(r:Runner,blocked:boolean,enabled:boolean,reduced:boolean){
 const q=this.chase.sample(r,blocked,enabled);this.chaseDrawn=!!q;if(!q)return;
 const g=this.g,p=this.p(q.x,q.y,-q.z),s=this.f/(this.d-q.z+1.0)*(.78+.08*q.strength),pace=Math.sin(this.chase.stride)*(reduced?.50:1);
 g.save();g.translate(p.x,p.y);g.scale(s,s);g.lineCap='round';g.rotate(.038*pace);
 for(const k of [-1,1]){
  const step=pace*k;this.line('#374358',.228,{x:k*.156,y:-.98},{x:k*.214,y:-.52+step*.129},{x:k*.189,y:-.11+step*.129});
  this.line('#3e383c',.148,{x:k*.187-.071,y:-.096+step*.129},{x:k*.187+.08,y:-.092+step*.129})
 }
 this.poly('#705782',{x:-.35,y:-1.60},{x:.31,y:-1.61},{x:.286,y:-.946},{x:-.277,y:-.936});
 this.poly('#ebdfcb',{x:-.19,y:-1.56},{x:.20,y:-1.57},{x:.027,y:-1.12});
 this.line('#428d7d',.066,{x:.013,y:-1.52},{x:.024,y:-1.31},{x:.056,y:-1.22});
 this.line('#9e7ba5',.025,{x:-.286,y:-1.50},{x:-.214,y:-1.35},{x:-.255,y:-1.14});
 this.line('#67537a',.201,{x:-.269,y:-1.50},{x:-.414,y:-1.241+.07*pace},{x:-.446,y:-1.06+.14*pace});
 this.line('#fbf0d3',.141,{x:-.421,y:-1.134+.14*pace},{x:-.443,y:-1.068+.14*pace});
 this.line('#776181',.196,{x:.261,y:-1.48},{x:.425,y:-1.302},{x:.396,y:-1.17});
 g.save();g.translate(.393,-1.253);g.rotate(.21);
 g.fillStyle='#eee3c4';g.fillRect(-.18,-.22,.344,.433);g.fillStyle='#347d89';g.fillRect(-.17,-.232,.342,.424);
 g.fillStyle='#ffe39c';g.fillRect(-.17,-.232,.039,.424);g.fillStyle='#fff4d6';g.textAlign='center';g.textBaseline='middle';
 g.font='bold .137px system-ui';g.fillText('ABC',.016,-.033);g.fillRect(-.080,.054,.202,.012);g.restore();
 g.save();g.translate(.073*q.turn,-1.81);
 g.fillStyle='#705d58';g.beginPath();g.ellipse(0,-.062,.25,.263,-.2,0,Math.PI*2);g.fill();
 g.fillStyle='#bb805f';g.beginPath();g.ellipse(q.turn*.083,.028,.204,.203,0,0,Math.PI*2);g.fill();
 g.fillStyle='#4c4755';g.beginPath();g.ellipse(-.033*q.turn,-.139,.238,.145,-.058,0,Math.PI*2);g.fill();
 g.fillStyle='#9da0a8';g.beginPath();g.moveTo(-.236,-.232);g.quadraticCurveTo(.04,-.382,.193,-.187);g.quadraticCurveTo(.056,-.242,-.14,-.141);g.closePath();g.fill();
 for(const k of [-1,1]){g.fillStyle='#263742';g.fillRect(.057*q.turn+k*.128-.094,-.042,.191,.131);g.fillStyle='#cedbcc';g.fillRect(.057*q.turn+k*.128-.070,-.019,.143,.085);g.fillStyle='#43575a';g.fillRect(.072*q.turn+k*.128-.022,-.005,.048,.054)}
 g.fillStyle='#283640';g.fillRect(-.053+.072*q.turn,.007,.108,.032);
 g.restore();
 const badge=r.lastHit==='caught'?1:Math.min(1,Math.max(0,(r.teacherUntil-r.elapsed-4.16)/.47));
 if(badge>0){
  g.globalAlpha=badge;g.fillStyle='#2d2e46e8';g.beginPath();
  if(g.roundRect)g.roundRect(-.551,-2.558,1.102,.319,.087);else g.rect(-.551,-2.558,1.102,.319);
  g.fill();g.strokeStyle='#c1adc4';g.lineWidth=.026;g.stroke();
  g.fillStyle='#fff4d6';g.textAlign='center';g.textBaseline='middle';g.save();g.translate(0,-2.393);g.scale(.0092,.0092);g.font='bold 23px system-ui';g.fillText('英语老师',0,0);g.restore()
 }
 g.restore()
 }
 render(r:Runner,m:'gate'|'sign'|null,at:number,payout:Payout|undefined,reduced:boolean,startSeason:number,verdict:{correct:number;chosen:number}|null=null,reel:Reel=quietReel,gateOptions:readonly string[]|null=null){
 const {g}=this,t=r.elapsed,surf=surfView(r,reduced),step=Math.max(0,Math.min(.075,t-this.last));this.spring=payout?payoutSpring(t-payout.at,reduced):0;
 if(t<this.last||this.last<0){this.level=0;this.spurPan=surf.pan;this.spurPull=surf.extra}
 else{
  this.level=surfDamp(this.level,Math.max(r.surfaceY*.65,r.rocketCamera?r.y*.82:0),r.rocketCamera?7:3.8,step);
  this.spurPan=surfDamp(this.spurPan,surf.pan,9.8,step);
  this.spurPull=surfDamp(this.spurPull,surf.extra,reduced?22:6.7,step);
 }
 this.cx=r.x*.22+Math.max(this.spurPan,surf.minimum);
 this.d=this.baseD+this.spurPull*SURF_LENS.back;
 this.cy=this.baseCY+this.spurPull*SURF_LENS.lift;
 this.stride=(this.stride+step*runCadence(r.surf?.route?7.4:r.speed))%(Math.PI*2);
 this.last=t;paintTerrain(this,r.z,t,startSeason,r.surf);
 const a=-5,e=151;this.poly('#807769',this.p(-4.72,-.19,a),this.p(4.72,-.19,a),this.p(4.72,-.19,e),this.p(-4.72,-.19,e));
 this.poly('#849188',this.p(-4.53,-.11,a),this.p(4.53,-.11,a),this.p(4.53,-.11,e),this.p(-4.53,-.11,e));
 this.ties(r.z);
 for(const x of [-2.6,0,2.6])for(const v of [-.735,.735]){
  this.poly('#52625f',this.p(x+v-.07,.075,a),this.p(x+v+.07,.075,a),this.p(x+v+.07,.075,e),this.p(x+v-.07,.075,e));
  this.poly('#c3cdc2',this.p(x+v-.052,.152,a),this.p(x+v+.052,.152,a),this.p(x+v+.052,.152,e),this.p(x+v-.052,.152,e));
 }
 for(const sg of [-1,1]){
  this.poly('#c3bda1',this.p(sg*4.38,-.03,a),this.p(sg*4.71,-.03,a),this.p(sg*4.71,-.03,e),this.p(sg*4.38,-.03,e));
  for(let k=13;k>=0;k--){const s=k*16-r.z%16,abs=r.z+s;if(s>-3&&!(sg>0&&r.surf&&abs>=r.surf.start-84&&abs<r.surf.end+54)){this.box(sg*4.78,-.27,s,.14,.71,.15,'#566b69','#d9e0c9','#546b69');this.box(sg*4.78,.372,s,.145,.113,.155,'#e4e7c8','#f3f3d2','#b6c2ab')}}
 }
 surfSidings(this.surfCanvas,r);
 const es=this.visibleEntities;es.length=0;
 for(const e of r.entities){const z=e.z-r.z,half=(e.length??0)*.5;if(entityVisible(e,r.z)&&z+half>(e.surf?-9:-2)&&z-half<125)es.push(e)}
 es.sort(fartherFirst);
 const physicalGate=at-r.z;
 if(m==='gate'&&physicalGate>=-3&&physicalGate<136)this.trackWords(physicalGate,gateOptions,verdict,r.rocketGateHeight);
 let stationed=m!=='sign'||physicalGate< -3||physicalGate>136;
 const drawStation=()=>{for(const sg of [-1,1])this.box(sg*4,0,physicalGate,.28,3.72,.28,'#426e61','#d9c66d','#3d6c61')};
 for(const e of es){if(!stationed&&e.z-r.z<physicalGate){drawStation();stationed=true}const x=e.x,z=e.z-r.z,L=e.length??1;
 if(e.surf){surfObject(this.surfCanvas,e,z,t,reduced,this.cx,r.surf);continue}
 if(e.kind==='train'){
  const [cream,roof,jacket,brass,glass]=coachColors[e.incoming?3:Math.abs(e.variant??0)%3];
  const nose=z-L*.5,tail=z+L*.5,face=nose-.075,half=TRAIN_WIDTH*.5,near=nose<42;
  const side=x>=this.cx?-1:1, sideX=x+side*(half+.004);
  if(near)this.poly('#354e4b',this.p(x-half+.08,.05,nose),this.p(x+half-.08,.05,nose),this.p(x+half-.08,.05,tail),this.p(x-half+.08,.05,tail));
  if(e.incoming&&nose>-3){
   const end=nose-.15;g.globalAlpha=.27;
   for(const sg of [-1,1])this.poly('#ffe2a3',this.p(x+sg*.79-.13,.166,end),this.p(x+sg*.79+.13,.166,end),this.p(x+sg*.79+.32,.167,end-3.08),this.p(x+sg*.79-.32,.167,end-3.08));
   g.globalAlpha=1;
  }
  this.box(x,.28,z,TRAIN_WIDTH,2.27,L,cream,roof,jacket);
  // Flush deck edges and stripe; keep the base height identical to WebGL.
  for(const sg of [-1,1])this.line(brass,Math.max(.58,this.f*.040/(Math.max(1,z+this.d))),this.p(x+sg*1.014,RAIL.roof,nose),this.p(x+sg*1.014,RAIL.roof,tail));
  if(e.rampEnd!==-1){
  this.poly('#233b4a',this.p(x-1.06,.41,face),this.p(x+1.06,.41,face),this.p(x+.97,.28,face),this.p(x-.97,.28,face));
  this.poly(jacket,this.p(x-1.122,1.256,face),this.p(x+1.122,1.256,face),this.p(x+1.04,.435,face),this.p(x-1.04,.435,face));
  this.poly('#203748',this.p(x-.99,2.234,face),this.p(x+.99,2.234,face),this.p(x+1.08,1.62,face),this.p(x-1.08,1.62,face));
  this.poly(glass,this.p(x-.895,2.173,face),this.p(x+.895,2.173,face),this.p(x+.997,1.68,face),this.p(x-.997,1.68,face));
  this.line(brass,Math.max(.58,this.f*.045/(Math.max(1,nose+this.d))),this.p(x-.934,1.335,face),this.p(x+.934,1.335,face));
  if(near){
   this.poly('#adc5c5',this.p(sideX+side*.022,2.31,nose+.42),this.p(sideX+side*.022,2.31,tail-.42),
    this.p(sideX+side*.022,2.21,tail-.55),this.p(sideX+side*.022,2.21,nose+.55));
   this.poly('#7fa2ae',this.p(x-.84,2.142,face),this.p(x+.21,2.142,face),this.p(x-.38,1.99,face),this.p(x-.91,2.02,face));
   this.line('#253c49',Math.max(.8,this.f*.055/(Math.max(1,nose+this.d))),this.p(x,2.213,face),this.p(x,1.645,face));
   this.line('#fff6dc',Math.max(.75,this.f*.038/(Math.max(1,nose+this.d))),this.p(x-.87,2.33,face),this.p(x+.78,2.33,face));
  }
  for(const sg of [-1,1]){
   this.box(x+sg*.795,.947,face,.306,.142,.059,'#ffe9b5',brass,'#e69559');
   if(e.incoming)this.line('#ffe2a1',Math.max(.7,this.f*.078/(Math.max(1,nose+this.d))),this.p(x+sg*.097,.68,face),this.p(x+sg*.425,.879,face));
  }
  }
  const windows=near?6:3;
  for(let j=0;j<windows;j++){
   const mid=nose+(j+.52)*L/windows,dz=Math.min(.74,L*.29/windows);
   this.poly(glass,this.p(sideX,2.16,mid-dz),this.p(sideX,2.16,mid+dz),this.p(sideX,1.67,mid+dz),this.p(sideX,1.67,mid-dz));
  }
 }
 else if(e.kind==='ramp'){
  const dir=e.variant===2?-1:1,n=z-L/2*dir,f=z+L/2*dir,w=RAIL.rampHalfWidth,h=e.y+RAIL.roof;
  const [,roof,jacket,brass]=coachColors[0];
  for(const sg of [-1,1]){
   const a=x+sg*w;
   this.poly(jacket,this.p(a,e.y,n),this.p(a,e.y,f),this.p(a,h,f));
  }
  this.poly(roof,this.p(x-w,e.y,n),this.p(x+w,e.y,n),this.p(x+w,h,f),this.p(x-w,h,f));
  for(const sg of [-1,1])this.line(brass,Math.max(.58,this.f*.04/Math.max(1,z+this.d)),this.p(x+sg*1.014,e.y,n),this.p(x+sg*1.014,h,f));
  for(const t of [.24,.51,.78])for(const sg of [-1,1]){
   const a=t+.055*dir;
   this.line('#fff1b2',2,this.p(x+sg*.55,e.y+RAIL.roof*t,n+(f-n)*t),this.p(x,e.y+RAIL.roof*a,n+(f-n)*a));
  }
 }
 else if(e.kind==='bar'||e.kind==='hurdle'){if(e.kind==='hurdle'&&e.variant===8){
  this.box(x,.02,z-3,.12,.06,5,'#199e98','#55c9ba','#23796f');
  this.box(x,.02,z-6,1.86,.14,2,'#199e98','#55c9ba','#23796f');
  this.box(x,.17,z-6,1.25,.04,.28,'#ffdf83','#ffdf83','#c59858');
  this.box(x,.86,z,1.8,.12,.24,'#199e98','#55c9ba','#23796f');
 }else if(e.kind==='hurdle'&&e.variant===9){
  const padZ=z-WIND_PAD_OFFSET;
  const beam=(color:number,x1:number,y1:number,z1:number,x2:number,y2:number,z2:number,width:number)=>{
   const pixels=Math.max(.7,width*this.f/Math.max(1,this.d+(z1+z2)*.5));
   this.line(cssHex(color),pixels,this.p(x1,y1,z1),this.p(x2,y2,z2));
  };
  if(padZ>-WIND_PAD_HALF-4){
   const age=r.ringPadId===e.id?t-r.ringPadBounceAt:Infinity;
   paintSpringPad((cx,cy,cz,w,h,l,front,top,side)=>this.box(cx,cy,cz,w,h,l,cssHex(front),cssHex(top),cssHex(side)),
    beam,x,padZ,WIND_PAD_HALF,WIND_PAD_HALF_WIDTH,WIND_PAD_TOP,age,reduced);
  }
  windStrokes(x,z,WIND_RING_HEIGHT,e.windState,beam);
 }const tall=e.kind==='bar',ht=tall?1.16:.40;for(const sg of [-1,1])this.box(x+sg*.88,0,z,.12,ht+.14,.18,'#495e58','#b2bf9c','#667970');this.box(x,ht,z,2.05,tall?.93:.45,.32,tall?'#efb64a':'#f4ddaa','#f5c265','#927761');for(let i=-2;i<=2;i++)this.line(tall?'#595e4d':'#d67645',Math.max(1,this.f*.12/(z+this.d)),this.p(x+i*.34-.08,ht+.08,z-.17),this.p(x+i*.34+.08,ht+(tall?.75:.38),z-.17))}
 else if(e.kind==='coin'){
  const p=this.p(x,e.y+(e.variant===WIND_COIN_VARIANT||reduced?0:.038*Math.sin(t*3+z*.1)),z),rad=Math.max(.67,this.f*(COIN_DIAMETER*.5)/(z+this.d)),wv=.93-.19*Math.abs(Math.sin((reduced?0:t)*3.2+e.z*.14));
  g.fillStyle='#9d4b1a';g.beginPath();g.ellipse(p.x,p.y,rad*wv,rad*1.03,0,0,2*Math.PI);g.fill();
  g.fillStyle='#ffcb4c';g.beginPath();g.ellipse(p.x-.043*rad,p.y-.045*rad,rad*wv*.87,rad*.94,0,0,2*Math.PI);g.fill();
  if(rad<3.3)continue;
  g.fillStyle='#d58a20';g.beginPath();g.ellipse(p.x-.047*rad,p.y-.061*rad,rad*wv*.68,rad*.72,0,0,2*Math.PI);g.fill();
  g.fillStyle=rad>=6?g.createLinearGradient(p.x,p.y-rad,p.x,p.y+rad):'#ffd875';
  if(typeof g.fillStyle!=='string'){g.fillStyle.addColorStop(0,'#fff0a3');g.fillStyle.addColorStop(.48,'#ffce62');g.fillStyle.addColorStop(1,'#d99029')}
  g.beginPath();g.ellipse(p.x-.05*rad,p.y-.064*rad,rad*wv*.57,rad*.64,0,0,2*Math.PI);g.fill();
  for(const sg of [-1,1])this.line('#a35b18',Math.max(.55,rad*.125),{x:p.x+sg*rad*.12-rad*.14,y:p.y+rad*.34},{x:p.x+sg*rad*.12+rad*.075,y:p.y-rad*.42})
 }
 else if(e.kind==='power')this.power(x,e.y,z,e.variant??0,t);
 else if(e.kind==='letter')this.ticket(letterGlyph(reel.letters,e.variant??0),x,e.y+letterHeight(t,z),z,letterSize);
 }
 if(!stationed)drawStation();
 paintProtectionBurst(r,reduced,(ink,a,b,c,d,e,f,width)=>
  this.line(cssHex(ink),Math.max(.55,width*this.f/Math.max(1,this.d+(c+f)*.5)),this.p(a,b,c),this.p(d,e,f)));
 const v=poseReel(r,reel,reduced),stage=v.kind!=='none',party=v.kind==='party',front=party&&Math.cos(v.yaw)<-.36;
 const board=stage?null:boardView(r,reduced),ride=!stage&&(board||r.crouchProgress!==null)?skatePose(r,reduced):null,planted=!!ride;
 const gliding=!stage&&r.featherGliding&&!r.sliding&&r.rollProgress===null;
 if(board)this.skateboard(board);
 const base=board?boardPoint(board,0,SKATE.top,0):null;
 const p=this.p(base?.x??v.x,base?.y??v.y,base?.z??-v.z),sz=this.f/(this.d+1.1-v.z),roll=stage?null:r.rollProgress,airTuck=!ride&&r.sliding&&!r.grounded,q=planted?.08:gliding?.17:roll===null?Math.cos(this.stride):.16;
 const stride=r.grounded&&!stage&&!planted&&!r.dead&&roll===null;
 const pace=r.surf?.route?7.4:r.speed,gait=stride?[runLeg(this.stride,0,pace,reduced),runLeg(this.stride,1,pace,reduced)]:null;
 const sway=stride?Math.cos(this.stride)*(reduced?.021:.038):0;
 const wings=wingFrame(r,reduced,stage);
 if(wings&&!(m==='gate'&&!verdict)){
  wakePoints(wings,r.x,r.y,r.speed,(ax,ay,az,bx,by,bz,width,ink)=>
   this.line(cssHex(ink),Math.max(.6,width*sz),this.p(ax,ay,az),this.p(bx,by,bz)));
 }
 if(wings)for(const side of [-1,1]){
  const project=(v:readonly [number,number,number])=>{
   const [x,y,z]=wingPoint(v,side,wings);return this.p(r.x+x,r.y+y,-z);
  };
  for(const {points,ink} of WING_CANVAS)this.poly(cssHex(ink),...points.map(project));
 }
 const puff=(r.elapsed-r.springBoostAt)/.35;
 if(!stage&&!reduced&&puff>=0&&puff<1){
  g.save();g.globalAlpha=1-puff;
  for(const side of [-1,1])for(let i=0;i<3;i++){
   const a=this.p(r.x+side*(.29+puff*.47+.12*i),Math.max(.05,r.y-.27-.17*i),-.12-.52*i);
   const size=1.4+2.1*(1-puff);g.fillStyle=i===1?'#ffe9a1':'#83e6b7';
   g.fillRect(a.x-size/2,a.y-size*1.1,size,size*1.75);
  }
  g.restore();
 }
 g.save();g.translate(p.x,p.y);g.scale(sz,sz);g.lineCap='round';
 if(stage){g.translate(0,-.94);g.rotate(-v.bank-v.pitch*.37);g.scale(v.wide*(party?(.37+.63*Math.abs(Math.cos(v.yaw))):(1-.18*Math.abs(v.yaw))),v.high);g.translate(0,.94)}
 if(roll!==null){
  const angle=roll*2*Math.PI,front=Math.cos(angle),spin=Math.sin(angle),fold=(front>=0?1:-1)*Math.max(.23,Math.abs(front));
  g.translate(0,-.68-.085*Math.sin(Math.PI*roll));g.rotate(.135*spin);
  g.scale(1+.12*Math.abs(spin),fold*(.72+.28*Math.abs(front)));g.translate(0,.68);
 }else if(airTuck){g.rotate(.16);g.scale(.92,.72)}

 const leg=(sx:number,dy:number)=>{
  const f=gait?.[sx===1?1:0];
  if(f){
   const local=(x:number,y:number,z:number)=>{const a=this.p(r.x+x+sway,r.y+y,z);return {x:(a.x-p.x)/sz,y:(a.y-p.y)/sz}};
   this.line('#233d57',.195,local(sx*.151,f.hip,0),local(sx*.183,f.kneeY,f.kneeZ),local(sx*.165,f.footY,f.footZ));
   this.line('#6e9b9f',.048,local(sx*.184,f.kneeY,f.kneeZ),local(sx*.166,f.footY+.075,f.footZ));
   const shoe=(z:number)=>local(sx*.165,f.footY-.067-z*Math.sin(f.pitch),f.footZ+z*Math.cos(f.pitch));
   this.line('#274658',.159,shoe(-.177),shoe(.092));
   this.line('#f5aa66',.113,shoe(-.172),shoe(.083));
   return;
  }
  if(ride){
   const f=ride.legs[sx===1?1:0];
   const xy=(x:number,y:number,z:number)=>{
    const a=board?boardPoint(board,x,SKATE.top+y,z):{x:r.x+x,y:r.y+y,z};
    const k=this.p(a.x,a.y,a.z);return {x:(k.x-p.x)/sz,y:(k.y-p.y)/sz};
   };
   this.line('#233d57',.183,xy(sx*.152,ride.hip,ride.forward),xy(f.x,f.kneeY,f.kneeZ),xy(f.x,f.footY,f.footZ));
   this.line('#293e52',.147,xy(f.x,f.footY-.07,f.footZ-.193),xy(f.x,f.footY-.07,f.footZ+.108));
   this.line('#ec9d60',.105,xy(f.x,f.footY-.047,f.footZ-.154),xy(f.x,f.footY-.047,f.footZ+.090));
   return;
  }
  const tuck=gliding&&!planted ? .127 : 0;
  this.line('#203f59',.19,{x:sx*.14,y:-.86},{x:sx*.20,y:-.48+dy*.13-tuck*.50},{x:sx*.18,y:-.12+dy*.13-tuck});
  this.line('#ec8e51',.14,{x:sx*.18-.04,y:-.10+dy*.13-tuck},{x:sx*.18+.06,y:-.075+dy*.13-tuck});
 };
 if(gait&&gait[0].footZ>gait[1].footZ){leg(-1,q);leg(1,-q)}else{leg(1,-q);leg(-1,q)}
 if(gait){g.translate(sway,.765-gait[0].hip);g.rotate(-sway*1.25)}
 if(ride){
  const anchor=board?boardPoint(board,0,SKATE.top+ride.hip,ride.forward):{x:r.x,y:r.y+ride.hip,z:ride.forward};
  const hip=this.p(anchor.x,anchor.y,anchor.z);
  g.translate((hip.x-p.x)/sz+ride.turn*.09,(hip.y-p.y)/sz);
  g.rotate(ride.turn*.075);
  g.scale(1,1-ride.duck*.27);
  g.translate(0,.86);
 }
 for(const sg of [-1,1]){
  const lift=party?(sg===1?v.salute*1.31:0):gliding?.27:ride?.pop?(.13+ride.pop*.19):planted?.13:v.reach*.35,span=stage?.23*v.reach:gliding?(reduced?.27:.38):planted?.17:0;
  this.line('#e99b44',.17,{x:sg*.26,y:-1.35},{x:sg*(.38+span),y:-1.08+sg*q*.19-lift*.57},{x:sg*(.34+span),y:-.95+sg*q*.20-lift});
  this.line('#bd795d',.14,{x:sg*(.34+span),y:-.97+sg*q*.20-lift},{x:sg*(.33+span),y:-.88+sg*q*.2-lift})
 }
 const jacket=g.createLinearGradient(-.29,-1.5,.32,-.92);
 jacket.addColorStop(0,'#ffe0a0');jacket.addColorStop(.54,'#ed9b42');jacket.addColorStop(1,'#bc6438');
 this.poly(jacket,{x:-.33,y:-1.49},{x:.32,y:-1.5},{x:.28,y:-.88},{x:-.25,y:-.88});
 this.poly('#9b523b',{x:.19,y:-1.36},{x:.32,y:-1.5},{x:.28,y:-.88},{x:.13,y:-.88});
 this.line('#ffdea3',.027,{x:-.30,y:-1.43},{x:-.27,y:-1.13});
 if(front){this.line('#dc683c',.046,{x:.01,y:-1.47},{x:.01,y:-.98});this.line('#fff0ab',.044,{x:.10,y:-1.36},{x:.18,y:-1.36})}
 else if(!stage&&r.rocketing){
  this.line('#33445e',.34,{x:0,y:-1.38},{x:0,y:-1.07});
  this.line('#81dce9',.038,{x:-.11,y:-1.32},{x:.11,y:-1.32});
  for(const side of [-1,1]){
   const x=side*.225,flame=reduced?.42:.61+.1*Math.sin(t*28+side);
   this.line('#a2d6e0',.145,{x,y:-1.46},{x,y:-1.04});
   this.line('#574a67',.15,{x,y:-1.045},{x,y:-.974});
   this.line('#ff8747',.082,{x,y:-.96},{x:x+side*.058,y:-.96+flame});
   this.line('#ffe7aa',.045,{x,y:-.96},{x:x+side*.025,y:-.96+flame*.6});
  }
 } else {
  this.line('#274b5f',.041,{x:-.207,y:-1.47},{x:-.19,y:-.94});this.line('#234053',.041,{x:.214,y:-1.45},{x:.18,y:-.93});
  this.poly('#24465a',{x:-.193,y:-1.384},{x:.159,y:-1.387},{x:.212,y:-1.324},{x:.207,y:-1.016},{x:.136,y:-.953},{x:-.21,y:-.983});
  this.poly('#407f88',{x:-.18,y:-1.361},{x:.126,y:-1.363},{x:.174,y:-1.3},{x:.169,y:-1.035},{x:-.186,y:-1.035});
  this.line('#99c0aa',.013,{x:-.162,y:-1.331},{x:.113,y:-1.331},{x:.157,y:-1.291});
  this.poly('#d8bf91',{x:-.152,y:-1.13},{x:.128,y:-1.13},{x:.141,y:-1.049},{x:-.144,y:-1.033});
  this.line('#fff0c2',.015,{x:-.147,y:-1.135},{x:.134,y:-1.135});
  g.fillStyle='#e3bc70';g.beginPath();g.arc(-.011,-1.241,.071,0,2*Math.PI);g.fill();
  g.fillStyle='#f7e9c8';g.beginPath();g.arc(-.011,-1.241,.054,0,2*Math.PI);g.fill();
  this.line('#397b75',.013,{x:-.036,y:-1.21},{x:-.036,y:-1.27},{x:.013,y:-1.216},{x:.013,y:-1.269});
  this.line('#c8614c',.046,{x:-.17,y:-1.51},{x:.124,y:-1.51});
  this.poly('#ad6046',{x:.144,y:-1.55},{x:.169,y:-1.49},{x:.25+sway,y:-1.18},{x:.173+sway,y:-1.22});
 }
 g.fillStyle=front?'#c88664':'#65473c';g.beginPath();g.ellipse(0,-1.65,.215,.22,0,0,7);g.fill();
 g.fillStyle='#bd764e';g.beginPath();g.ellipse(0,-1.797,.265,.116,-.036,0,Math.PI*2);g.fill();
 const cap=g.createLinearGradient(-.14,-1.97,.18,-1.77);
 cap.addColorStop(0,'#fff0bd');cap.addColorStop(.61,'#e3b277');cap.addColorStop(1,'#bf8456');
 g.fillStyle=cap;g.beginPath();g.moveTo(-.25,-1.804);g.quadraticCurveTo(-.228,-1.968,.015,-1.952);
 g.quadraticCurveTo(.220,-1.951,.253,-1.811);g.quadraticCurveTo(.020,-1.766,-.25,-1.804);g.fill();
 this.line('#fff0ca',.017,{x:-.214,y:-1.813},{x:.161,y:-1.807});
 this.line('#bd8e5f',.012,{x:-.11,y:-1.917},{x:-.151,y:-1.826});
 if(front){
  g.fillStyle='#40292c';for(const x of [-.078,.078]){g.beginPath();g.ellipse(x,-1.66,.018,.024,0,0,7);g.fill()}
  if(v.smile>.28){g.strokeStyle='#50282d';g.lineWidth=.022;g.beginPath();g.moveTo(-.068,-1.595);g.quadraticCurveTo(0,-1.52,.068,-1.595);g.stroke()}
  this.line('#d6763b',.037,{x:-.20,y:-1.749},{x:.20,y:-1.749});
 }
 g.restore();
 this.tutor(r,stage&&!reel.caught,reel.chase,reduced);
 eachMissionGlyph(reel,r,reduced,(l,x,y,z,size,alpha)=>this.ticket(l,x,y,-z,size,alpha));
 eachSceneStar(reel,r,reduced,(x,y,z,size,tilt,hue)=>{
  const a=this.p(x,y,-z),D=this.f*size/(this.d-z);
  g.save();g.translate(a.x,a.y);g.rotate(tilt);
  this.poly('#'+hue.toString(16).padStart(6,'0'),{x:0,y:-D*1.82},{x:D*.35,y:-D*.41},{x:D*1.79,y:0},{x:D*.35,y:D*.37},{x:0,y:D*1.82},{x:-D*.33,y:D*.37},{x:-D*1.79,y:0},{x:-D*.33,y:-D*.41});
  g.restore()
 });
 if(payout){
  const alpha=payoutAlpha(t-payout.at,reduced);
  if(alpha>0){
   g.save();
   paintPayout(payout,r,reduced,{
    arc:(a,b,w)=>{
     const pa=this.p(a.x,a.y,a.z),pb=this.p(b.x,b.y,b.z),px=this.f*w/(this.d+Math.max(-2,(a.z+b.z)/2));
     g.globalAlpha=alpha*.47;this.line('#ffad4d',px*2.15,pa,pb);
     g.globalAlpha=alpha;this.line('#fff0ac',Math.max(.67,px*.95),pa,pb);
    },
    spark:(a,d,k,token)=>{
     const p=this.p(a.x,a.y,a.z),px=this.f*d/(this.d+Math.max(-2,a.z)),x=p.x,y=p.y;
     g.globalAlpha=alpha;
     if(token){
      const w=Math.max(.85,px*Math.cos(k)*.65),h=px*.60;
      g.fillStyle='#d9872c';g.beginPath();g.ellipse(x,y,w*1.16,h*1.19,k*.32,0,2*Math.PI);g.fill();
      g.fillStyle='#ffcf58';g.beginPath();g.ellipse(x-.15,y-.25,w,h,k*.32,0,2*Math.PI);g.fill();
      g.fillStyle='#fff1a6';g.beginPath();g.ellipse(x-.26,y-.4,w*.48,h*.53,k*.32,0,2*Math.PI);g.fill();
     }else this.poly('#fff1ae',{x:x-px*.53,y},{x,y:y-px*.78},{x:x+px*.53,y},{x,y:y+px*.78});
    }
   });
   g.restore();
  }
 }
 }
}

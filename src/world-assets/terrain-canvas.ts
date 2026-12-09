/** Projected outdoor scenery for browsers without WebGL. Uses the same
 * metres, palette blend and shoreline as the 3D route. */
import {SEASONS,TERRAIN_CELL,WATER_LEVEL,blendHex,cssHex,edge,featureSeason,groundAt,hash,seasonBlend,seasonCoordinate,terrainRow} from './seasons';
import type {SurfState} from '../surf';
import {surfGroundY,surfHidesProp} from './surf-track';
type Pt={x:number;y:number};
type Painter={
 g:CanvasRenderingContext2D;w:number;h:number;
 p:(x:number,y:number,z:number)=>Pt;
 poly:(c:string,...v:Pt[])=>void;
 line:(c:string,w:number,...v:Pt[])=>void;
};
const xs=[-138,-78,-40,-25,-16,-10.6,-7.2,-4.6,4.6,7.2,10.6,13.6,19.6,31,48,83,138];
const mids=xs.slice(1).map((x,i)=>(x+xs[i])*.5);
export function paintTerrain(c:Painter,progress:number,time:number,start:number,surf?:SurfState){
 const {g,w,h}=c,world=seasonCoordinate(progress,start),q=seasonBlend(progress,start),a=SEASONS[q.a],b=SEASONS[q.b];
 const pick=(aa:number,bb:number)=>blendHex(aa,bb,q.t);
 const yH=c.p(0,0,1e6).y,horizon=pick(a.horizon,b.horizon),distant=pick(a.distant,b.distant),fog=pick(a.fog,b.fog),sunColor=pick(a.sun,b.sun);
 const sky=g.createLinearGradient(0,0,0,yH+34);
 sky.addColorStop(0,cssHex(pick(a.top,b.top)));sky.addColorStop(.44,cssHex(pick(a.mid,b.mid)));
 sky.addColorStop(.95,cssHex(horizon));g.fillStyle=sky;g.fillRect(0,0,w,h);
 const coast=q.a===1?1-q.t:q.b===1?q.t:0,snow=q.a===3?1-q.t:q.b===3?q.t:0;
 const sunX=w*(.198+.045*coast),sunY=yH-h*(.175+.024*coast),sunR=Math.min(w,h)*.047;
 const halo=Math.min(w,h)*.43,glow=g.createRadialGradient(sunX,sunY,sunR*.4,sunX,sunY,halo);
 glow.addColorStop(0,cssHex(sunColor)+'ce');glow.addColorStop(.24,cssHex(sunColor)+'54');glow.addColorStop(1,cssHex(sunColor)+'00');
 g.fillStyle=glow;g.fillRect(sunX-halo,sunY-halo,halo*2,halo*2);
 g.fillStyle='#fff7df';g.beginPath();g.arc(sunX,sunY,sunR,0,Math.PI*2);g.fill();
 const cloud=(x:number,y:number,rx:number,ry:number)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill()};
 const drift=Math.sin(time*.0561)*.014;
 g.globalAlpha=.40+.16*coast;g.fillStyle='#f2fcff';
 cloud(w*(.70+drift),yH-h*.185,w*.149,h*.0082);
 cloud(w*(.80+drift),yH-h*.196,w*.107,h*.0085);
 cloud(w*(.50+drift),yH-h*.147,w*.160,h*.0048);
 cloud(w*(.158+drift),yH-h*.249,w*.202,h*.0052);
 g.globalAlpha=1;
 const ridge=(t:number,base:number,amp:number,salt:number)=>{
  const points:Pt[]=[];
  for(let i=0;i<=24;i++)points.push({x:i/24*w,y:yH-h*(base+amp*(.53+.31*Math.sin(i*.26+salt)+.13*Math.sin(i*.67-salt))+
   snow*(.036*hash(i*2+18+salt)+.031*Math.abs(Math.sin(i*.35+salt))))});
  c.poly(cssHex(blendHex(horizon,distant,t)),...points,{x:w,y:yH+h*.11},{x:0,y:yH+h*.11});
 };
 ridge(.39,.034,.052,.91);ridge(.66,.014,.031,2.78);
 g.fillStyle=cssHex(pick(a.shade,b.shade));g.fillRect(0,yH+3,w,h-yH-3);
 const step=6;
 // Painter's algorithm with shared edges. Adjacent rows use each other's
 // already-projected vertices so the original shape costs 391, not 1320,
 // height samples and projections.
 const meshRow=(s:number)=>{
  const row=terrainRow(world+s),ys=surf?xs.map(x=>surfGroundY(surf,x,row.height(x),progress+s)):xs.map(row.height);
  return {ys,pts:xs.map((x,i)=>c.p(x,Math.max(ys[i],WATER_LEVEL),s))};
 };
 let outer=meshRow(22*step-4);
 for(let j=21;j>=0;j--){
  const s0=j*step-4,ss=world+s0+step*.5,row=terrainRow(ss),inner=meshRow(s0);
  const haze=edge(0,24,j)*.59;
  for(let i=0;i<mids.length;i++){
   if(i===7)continue; // actual railway hides the centre strip
   const x0=xs[i],x1=xs[i+1],mid=mids[i],wet=mid>0&&(inner.ys[i]+inner.ys[i+1]+outer.ys[i+1]+outer.ys[i])*.25<WATER_LEVEL;
   const color=wet?blendHex(0x60c8b6,0x3499b9,edge(row.coast+4.4,row.coast+16,mid)):row.color(mid);
   c.poly(cssHex(blendHex(color,fog,haze)),inner.pts[i],inner.pts[i+1],outer.pts[i+1],outer.pts[i]);
   if(wet&&j<17&&(i+j)%2===0){
    const x=x0+(x1-x0)*hash(i+Math.floor(ss/step)*11),z=s0+step*.5+.9*Math.sin(time*.83+j*.4);
    g.globalAlpha=(.35+.16*Math.sin(time+j))*(1-haze*.81);
    c.line('#bcf1d8',Math.max(.7,1.5*(1-j/23)),c.p(x,WATER_LEVEL+.045,z),c.p(x+1.4+(x1-x0)*.16,WATER_LEVEL+.045,z+.22));
    g.globalAlpha=1;
   }
  }
  outer=inner;
 }
 // Chunk-aligned sparse ornaments; use ambient blending for depth, not a scene cut.
 const cell=Math.floor(world/TERRAIN_CELL),offs=world%TERRAIN_CELL;
 type Placed={kind:number;x:number;z:number;seed:number;y:number;h:number;color:number};
 const plants:Placed[]=[];
 for(let j=-1;j<=4;j++){const base=(cell+j)*TERRAIN_CELL, center=j*TERRAIN_CELL-offs;
  for(const side of [-1,1]){
   for(let v=0;v<8;v++){
    const seed=base*113+side*21+v*43,local=2+hash(seed+18)*29, d=center+local;
    if(d<-3||d>136)continue;
    const k=featureSeason(base+local,seed+81),x=side*(5.85+Math.pow(hash(seed+12),1.21)*18.5),y=groundAt(x,base+local);
    if(k===2||k===3&&v%3===0){
     plants.push({kind:k===3?3:2,x,z:d,seed,y,h:3.55+hash(seed+5)*4.50,color:[0x405e56,0xa4824d,0x657657,0xb18b4a][v%4]});
    }else if(k===0&&v<4){plants.push({kind:v===0&&j%2===0?4:0,x,z:d,seed,y,h:.55+hash(seed)*.42,color:0x86ac59})}
    else if(k===1&&side>0&&v<3){const xx=5.7+hash(seed)*2.1,yy=groundAt(xx,base+local);if(yy>WATER_LEVEL+.37)plants.push({kind:1,x:xx,z:d,seed,y:yy,h:3.85+hash(seed)*1.60,color:0x5d9866})}
   }
   if(center+20>8&&center+20<155){const k=featureSeason(base+20,Math.abs(base*41+side));
    if(k===3){const x=side*(26+hash(base+side)*14),sz=center+28,y=groundAt(x,base+28)-1.8;
     plants.push({kind:5,x,z:sz,seed:base+side,y,h:17+hash(base+13+side)*13,color:0x8095ad})
    }else if(k===1&&side>0&&Math.floor(base/TERRAIN_CELL)%2===0){
     plants.push({kind:6,x:14+hash(base+2)*5,z:center+20,seed:base,y:WATER_LEVEL+.11,h:3.5,color:0xe8866c});
    }
   }
  }
 }
 const T=c.poly.bind(c),X=c.p.bind(c);
 for(const p of plants.sort((aa,bb)=>bb.z-aa.z)){
  const {x,y,z:sz,h:H,kind,seed}=p;
  if(surfHidesProp(surf,x,progress+sz))continue;
  const a0=c.p(x,y,sz),top=c.p(x,y+H,sz);
  const haze=edge(3,164,sz)*.67,color=cssHex(blendHex(p.color,fog,haze));
  if(kind===2||kind===3){
   c.line(kind===3?'#8c9290':'#826444',Math.max(1,(a0.y-top.y)*.053),a0,X(x,y+H*.54,sz));
   for(let j=0;j<3;j++){
    const radius=H*(.31-j*.063),lo=y+H*(.18+j*.179),hi=y+H*(.62+j*.195),apex=X(x,hi,sz),rr=X(x+radius,lo,sz),ll=X(x-radius,lo,sz),base=X(x,lo-.078,sz);
    T(color,apex,ll,base);T(cssHex(blendHex(blendHex(p.color,kind===3?0x6b858d:0x38554a,.32),fog,haze)),apex,base,rr);
    if(kind===3)T(cssHex(blendHex(0xeef6fd,fog,haze)),apex,X(x-radius*.76,lo+H*.10,sz),X(x,lo+H*.073,sz),X(x+radius*.74,lo+H*.105,sz));
   }
  }else if(kind===0){
   for(const s of [-1,1])c.line(color,Math.max(.8,(a0.y-top.y)*.15),a0,X(x+s*.29,y+H*(s===1?.95:.75),sz));
   if(seed%3===0)c.line('#e8b7a8',Math.max(1,(a0.y-top.y)*.32),X(x-.1,y+H*.8,sz),top)
  }else if(kind===4){
   const stem=X(x-.15,y+H*5.2,sz),w=Math.max(1,(a0.y-stem.y)*.06);c.line('#856c51',w,a0,stem);
   for(let i=0;i<5;i++){const a=X(x+Math.sin(i*7)*H*2.9,y+H*(4.6+hash(seed+i)*1.85),sz);g.fillStyle=i%2?'#edbfba':'#f2d1c3';g.beginPath();g.ellipse(a.x,a.y,w*(2.5+hash(i)),w*(2.3+hash(i+2)),0,0,Math.PI*2);g.fill()}
  }else if(kind===1){
   const tip=X(x+.57,y+H,sz),L=Math.max(1,(a0.y-tip.y)*.048);
   c.line('#b7946e',L,a0,X(x+.29,y+H*.57,sz),tip);
   for(let k=0;k<7;k++){const r=k*Math.PI/3.5,a=X(x+.57+Math.sin(r)*1.30,y+H+.18,sz+Math.cos(r)*.76),b=X(x+.57+Math.sin(r)*2.07,y+H-.52,sz+Math.cos(r)*1.34);
    c.line(color,L*.75,tip,a,b)
   }
  }else if(kind===5){
   const left=X(x-11,y,sz),right=X(x+10.8,y,sz),peak=X(x-2.2,y+H,sz-1),mid=X(x+.77,y-.25,sz);
   T(color,left,peak,mid);T(cssHex(blendHex(0xa4b8d3,fog,haze)),peak,right,mid);
   T(cssHex(blendHex(0xf1f7ff,fog,haze)),peak,X(x+2.1,y+H*.57,sz),X(x-1.74,y+H*.67,sz),X(x-3.69,y+H*.54,sz),X(x-5.90,y+H*.57,sz))
  }else if(kind===6){
   T('#d48972',X(x-.84,y,sz),X(x+.94,y,sz),X(x+.74,y-.38,sz),X(x-.58,y-.28,sz));
   T('#fff4dc',X(x-.93,y+.21,sz),X(x+.14,y+H,sz),X(x+.14,y+.25,sz));
   T('#f7bf98',X(x+.24,y+H*.69,sz),X(x+1.04,y+.22,sz),X(x+.24,y+.28,sz))
  }
 }
}

// Visual rig only: the simulation's position and collision hull never move.
// World units, with negative Z pointing down the track.
const TAU=2*Math.PI;
const upper=.374,lower=.345;
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
export const ease=(p:number)=>{p=clamp(p);return p*p*(3-2*p)};
export function runCadence(speed:number){return 9.7+Math.min(27,Math.max(0,speed))*.23}
export function runLeg(phase:number,index:number,speed:number,reduced=false){
 const cycle=((phase/TAU+index*.5)%1+1)%1,stance=cycle<.47,p=stance?cycle/.47:(cycle-.47)/.53;
 const reach=mix(.208,.272,clamp((speed-9)/17))*(reduced?.85:1);
 // Sweep back at constant pace under load, then recover high and forward.
 const z=stance?mix(-reach,reach,p):mix(reach,-reach,ease(p));
 const lift=stance?0:.274*Math.sin(Math.PI*p)**1.55*(reduced?.85:1);
 const hip=.765+.025*(1-Math.cos(2*phase))+.008*Math.sin(phase*2);
 const pitch=stance?mix(.24,0,ease(p*4))-.56*ease((p-.54)/.46):mix(-.56,.24,ease(p));
 // Roll the sole from heel to toe. The lower edge still meets the ground.
 const ankle=.132*Math.cos(pitch)+Math.sin(pitch)*(pitch>0?.122:-.239)+lift;
 const down=hip-ankle,dist=Math.min(upper+lower-.001,Math.hypot(down,z));
 const acos=(n:number)=>Math.acos(Math.max(-1,Math.min(1,n)));
 const thigh=Math.atan2(-z,down)-acos((upper*upper+dist*dist-lower*lower)/(2*upper*dist));
 const shin=Math.PI-acos((upper*upper+lower*lower-dist*dist)/(2*upper*lower));
 const foot=pitch-thigh-shin;
 return {hip,stance,lift,thigh,shin,foot,pitch,kneeY:hip-upper*Math.cos(thigh),kneeZ:-upper*Math.sin(thigh),
  footY:hip-upper*Math.cos(thigh)-lower*Math.cos(thigh+shin),footZ:-upper*Math.sin(thigh)-lower*Math.sin(thigh+shin)};
}

export type WingFrame={open:number;rise:number;sweep:number;wake:number;age:number};
export function wingFrame(r:{elapsed:number;featherBoostAt:number;featherFoldAt:number;featherGliding:boolean;dead:boolean},reduced:boolean,staged=false):WingFrame|null{
 const age=r.elapsed-r.featherBoostAt,foldAge=r.elapsed-r.featherFoldAt;
 const folding=r.featherFoldAt>=r.featherBoostAt;
 if(staged||r.dead||!Number.isFinite(age)||age<0||folding&&foldAge>=.19)return null;
 const deployed=ease((folding?r.featherFoldAt-r.featherBoostAt:age)/.23);
 const open=deployed*(folding?1-ease(foldAge/.19):1);
 const flutter=reduced?0:Math.sin(age*9)*.08*open;
 return {age,open,rise:mix(-1.05,r.featherGliding?.10:.23,open)+flutter,
  sweep:mix(-1.10,-.17,open),wake:reduced||folding?0:ease(age/.14)};
}

type Vec=readonly [number,number,number];
// Primary feathers, then secondaries, then the layered leading edge.
// Quad sections have a raised central vane, a shaded outer edge and tips.
const plumes=[
 [[.45,.08,.01],[1.66,.17,.20],.182,0],[[.44,.036,.045],[1.57,-.11,.31],.190,1],
 [[.38,-.055,.059],[1.40,-.36,.35],.199,2],[[.32,-.082,.071],[1.17,-.55,.34],.19,0],
 [[.26,-.112,.079],[.93,-.63,.32],.18,1],[[.18,-.112,.065],[.68,-.65,.28],.17,2],
 [[.12,-.101,.062],[.48,-.58,.24],.161,0],[[.075,-.07,.04],[.30,-.48,.16],.15,1],
 [[.03,-.035,.030],[.15,-.32,.12],.14,2],
 [[.12,.02,.11],[.69,-.29,.234],.15,3],[[.21,.068,.103],[.90,-.205,.234],.16,4],
 [[.31,.124,.104],[1.14,-.055,.233],.168,3],[[.43,.165,.090],[1.36,.124,.207],.154,4],
 [[.034,.082,.06],[.98,.255,.15],.172,5],[[.025,.028,.095],[.63,.072,.19],.14,5],
] as const satisfies readonly (readonly [Vec,Vec,number,number])[];
const palette=[
 [0xd0f4df,0x63b8b3,0xffedb8],[0xafebe1,0x59adad,0xffefcd],[0xc0eced,0x6eb9c1,0xe2fae8],
 [0x72c1ba,0x4b9394,0xffda92],[0x9edbd0,0x56a8aa,0xffebaf],[0xfacb76,0xb07849,0xfff1c1],
];
export type WingFace={a:Vec;b:Vec;c:Vec;ink:number};
export const WING_FACES:WingFace[]=[];
export const WING_CANVAS:{points:Vec[];ink:number}[]=[];
for(const [base,tip,width,style] of plumes){
 const dx=tip[0]-base[0],dy=tip[1]-base[1],l=Math.hypot(dx,dy);
 const rows=[0,.29,.62,.85,1].map((t,i)=>{
  const radius=width*[.14,.86,1,.68,0][i]/2,x=mix(base[0],tip[0],t),y=mix(base[1],tip[1],t),z=mix(base[2],tip[2],t);
  return [[x-dy/l*radius,y+dx/l*radius,z-.012],[x,y,z+radius*.42],[x+dy/l*radius,y-dx/l*radius,z-.018]] as Vec[];
 });
 const [lit,dark,gold]=palette[style];
 // A complete silhouette first prevents seams between antialiased Canvas
 // polygons. Detail uses three flat overlays rather than per-triangle paths.
 const edge=(column:number)=>rows.map(row=>row[column]);
 WING_CANVAS.push({points:[...edge(0),...edge(2).reverse()],ink:dark},
   {points:[...edge(0),...edge(1).reverse()],ink:lit},
   {points:[rows[3][0],rows[4][1],rows[3][2],rows[3][1]],ink:gold});
 for(let k=0;k<4;k++)for(let j=0;j<2;j++){
  const a=rows[k][j],b=rows[k+1][j],c=rows[k+1][j+1],d=rows[k][j+1];
  const ink=k===3?gold:j===0?lit:dark;
  if(k!==3)WING_FACES.push({a,b,c,ink});
  WING_FACES.push({a,b:c,c:d,ink});
 }
}
export function wingPoint(p:Vec,side:number,f:WingFrame):Vec{
 const scale=mix(.39,1,f.open),x=p[0]*scale,y=p[1]*scale,z=p[2]*scale;
 const cr=Math.cos(f.rise),sr=Math.sin(f.rise),cy=Math.cos(f.sweep),sy=Math.sin(f.sweep);
 return [side*(.21+cy*(cr*x-sr*y)+sy*z),1.35+sr*x+cr*y,.26-sy*cr*x+cy*z+sy*sr*y];
}
// Short wake anchored behind the wing, not across the question or lanes.
export function wakePoints(f:WingFrame,x:number,y:number,speed:number,emit:(ax:number,ay:number,az:number,bx:number,by:number,bz:number,width:number,ink:number)=>void){
 if(!f.wake)return;
 const burst=1-ease((f.age-.14)/.30);
 for(const side of [-1,1]){
  const tip=wingPoint([1.31,.12,.18],side,f);
  for(let i=0;i<3;i++){
   const a=i*.65,b=(i+1)*.65;
   const height=(n:number)=>y+tip[1]-.13*n+.07*Math.sin(f.age*10-n*1.8);
   emit(x+tip[0]-side*a*.15,height(a),-tip[2]-a*(.58+speed*.016),
        x+tip[0]-side*b*.15,height(b),-tip[2]-b*(.58+speed*.016),
        f.wake*(.037-i*.010),i===0?0xffefbc:i===1?0xbbefe1:0x94d6d2);
  }
  if(burst>.01){
   for(let j=0;j<2;j++){
    const spread=.12+f.age*(1+j*.6),u=x+tip[0]+side*spread,v=y+tip[1]+(j?.19:-.22),d=-tip[2]-.30-j*.35-f.age*2.5;
    emit(u,v,d,u+side*.09*burst,v+(.08+j*.035)*burst,d-.085,.027*burst*f.wake,j?0xc9fbdf:0xffe3a3);
   }
  }
 }
}

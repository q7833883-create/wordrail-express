/** Overground Four Seasons railway. Landscape cells wrap by physical progress;
 * geometry moves past the train while the global sky and lighting ease into the next biome. */
import * as T from 'three';
import {SEASONS,TERRAIN_CELL,WATER_LEVEL,mix,mod,seasonBlend,seasonCoordinate,blendHex} from './seasons';
import {makeLandscapeCell,SCENERY_CELLS} from './terrain-objects';
const vertex=`
 varying vec3 vDirection;
 void main(){
  vDirection=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
  gl_Position.z=gl_Position.w;
 }
`;
const skySource=`
 varying vec3 vDirection;
 uniform vec3 zenith,middle,haze,distant,sunColor;
 uniform float foliage,summits,seaCloud,t;
 float cloud(vec2 p,vec2 center,vec2 invRadius){vec2 q=(p-center)*invRadius;return 1.-smoothstep(.04,1.,dot(q,q));}
 float saw(float x){return 1.-abs(fract(x)*2.-1.);}
 void main(){
  vec3 n=normalize(vDirection);
  float h=n.y,u=atan(n.x,-n.z);
  vec3 col=mix(haze,middle,smoothstep(-.012,.34,h));
  col=mix(col,zenith,smoothstep(.16,.66,h));
  vec3 s=normalize(vec3(mix(-.365,-.29,seaCloud),.34+seaCloud*.055,-1.));
  vec3 delta=n-s;
  float d=dot(delta,delta),glow=exp2(-16.*d);
  col=mix(col,sunColor,.31*glow);
  col=mix(col,vec3(1.,.976,.902),(1.-smoothstep(.00110,.00166,d))*.95);
  // Feathered cloud groups with intervening clear sky, rather than a busy
  // noise field. Their warm edges sit over the cool gradient.
  vec2 p=vec2(u+.019*sin(t*.0560999),h);
  float cloudBank=cloud(p,vec2(.30,.363),vec2(3.5,40.))*.65+
   cloud(p,vec2(.47,.382),vec2(5.0,33.))*.55+cloud(p,vec2(.67,.348),vec2(3.6,63.))*.36+
   cloud(p,vec2(-.52,.473),vec2(2.8,66.))*.52+cloud(p,vec2(.11,.268),vec2(3.0,88.))*.36+
   cloud(p,vec2(-.16,.430),vec2(5.0,105.))*.22;
  // Soft-edged cumulus silhouettes with a warm sunward lip.
  vec2 bank=vec2(u+.039*sin(t*.0560999),h);
  float puff=max(cloud(bank,vec2(.25,.275),vec2(4.5,18.)),
    max(cloud(bank,vec2(.22,.312),vec2(10.,13.)),cloud(bank,vec2(.34,.294),vec2(9.,16.))));
  float west=max(cloud(bank,vec2(-.32,.185),vec2(4.4,19.)),cloud(bank,vec2(-.37,.209),vec2(10.,15.)));
  float edge=smoothstep(.04,.25,max(puff,west));
  col=mix(col,mix(vec3(.65,.82,.9),vec3(1.,.96,.83),smoothstep(.16,.36,h)),edge*.86);
  col=mix(col,mix(vec3(.964,.984,1.),sunColor,.22*glow),min(.88,cloudBank*(.86+.18*seaCloud)));
  // Three tones of air at the horizon: the third/more detailed layer is
  // actual terrain. The two distant layers stay soft, without scene blur.
  float shape=.53*saw(u*.73+.22)+.31*saw(u*1.85+.45)+.16*saw(u*4.31+.37);
  float farRidge=.024+(.125+.146*summits)*shape;
  float yonder=1.-smoothstep(farRidge-.013,farRidge+.012,h);
  col=mix(col,mix(haze,distant,.42),yonder*.87);
  float rolling=.52*saw(u*.99+.63)+.31*saw(u*2.30+.12)+.17*saw(u*5.54+.76);
  float nearRidge=.004+(.088+.108*summits)*rolling+foliage*.012*saw(u*20.7+.7);
  float ridge=1.-smoothstep(nearRidge-.008,nearRidge+.008,h);
  col=mix(col,mix(haze,distant,.74),ridge*(.91-seaCloud*.12));
  float snow=smoothstep(farRidge*.68,farRidge*.68+.034,h)*yonder*(1.-ridge)*summits;
  col=mix(col,mix(haze,vec3(.965,.982,1.),.68),snow*.75);
  // Localised, soft shaft fan. Only background pixels run this shader;
  // trains and word letters are never covered by a fog overlay.
  float beam=1.-smoothstep(.012,.135,abs(delta.x+delta.y*.39));
  float echo=1.-smoothstep(.008,.079,abs(delta.x-delta.y*.59-.049));
  float air=(.12*beam+.066*echo)*(1.-smoothstep(.22,.47,h))*smoothstep(-.037,.075,h);
  col=mix(col,sunColor,air);
  gl_FragColor=vec4(col,1.);
 }`;
const waterVertex=`
 varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}
`;
const waterSource=`
 varying vec3 wp; uniform float phase,t; uniform vec3 haze;
 void main(){
  float s=phase-wp.z;
  float shoreline=8.2+2.2*sin(s*6.2831853/896.*7.)+1.8*cos(s*6.2831853/896.*2.);
  float coastDistance=wp.x-shoreline;
  float shallow=smoothstep(4.4,16.,coastDistance);
  float aqua=sin(s*.49+wp.x*.36+sin(wp.x*.63+s*.112)+t*1.16);
  float ripple=sin(s*1.12-wp.x*.29+t*.91+sin(wp.x*.77)*1.05);
  float fog=smoothstep(1700.,23300.,dot(wp.xz,wp.xz));
  float lace=smoothstep(.80,.993,ripple)*smoothstep(-.16,.87,aqua)*(1.-fog);
  float foam=(1.-smoothstep(3.8,5.7,coastDistance))*.47;
  vec3 nearCol=mix(vec3(.37,.785,.708),vec3(.155,.579,.720),shallow);
  nearCol+=vec3(.012,.038,.039)*aqua;
  nearCol=mix(nearCol,vec3(.924,.988,.882),lace*.27+foam*smoothstep(.14,.90,aqua));
  gl_FragColor=vec4(mix(nearCol,haze,fog*.91),1.);
 }`;
const tint=(v:T.Vector3,hex:number)=>v.set(((hex>>>16)&255)/255,((hex>>>8)&255)/255,(hex&255)/255);
export class Harbor{
 readonly groups:T.Group[]=[];
 private scene:T.Scene;private sky:T.Mesh<T.SphereGeometry,T.ShaderMaterial>;private water:T.Mesh<T.PlaneGeometry,T.ShaderMaterial>;
 private activeCell=-1;private colorSeason=-1;private colorBlend=-1;
 constructor(scene:T.Scene,private sunlight?:T.DirectionalLight,private ambient?:T.HemisphereLight){
  this.scene=scene;
  const skyMat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{
   zenith:{value:new T.Vector3()},middle:{value:new T.Vector3()},haze:{value:new T.Vector3()},distant:{value:new T.Vector3()},sunColor:{value:new T.Vector3()},
   foliage:{value:0},summits:{value:0},seaCloud:{value:0},t:{value:0},
  },vertexShader:vertex,fragmentShader:skySource});
  // Draw at far depth after opaque scenery. Occluded sky pixels can skip
  // the procedural cloud shader, rather than shading the whole screen.
  this.sky=new T.Mesh(new T.SphereGeometry(195,32,15),skyMat);this.sky.frustumCulled=false;this.sky.renderOrder=10;scene.add(this.sky);
  const waterMat=new T.ShaderMaterial({vertexShader:waterVertex,fragmentShader:waterSource,
    uniforms:{phase:{value:0},t:{value:0},haze:{value:new T.Vector3()}}});
  this.water=new T.Mesh(new T.PlaneGeometry(182-5.25,272),waterMat);this.water.rotation.x=-Math.PI/2;
  this.water.position.set((5.25+182)*.5,WATER_LEVEL,0);this.water.renderOrder=2;scene.add(this.water);
  for(let i=0;i<SCENERY_CELLS;i++){
   const g=makeLandscapeCell(i);this.groups.push(g);
   // Cell meshes have no local transform changes; only their parent scrolls.
   for(const mesh of g.children)mesh.matrixAutoUpdate=false;
  }
 }
 tick(z:number,time:number,camera:T.PerspectiveCamera,start:number){
  const s=seasonCoordinate(z,start),cell=Math.floor(s/TERRAIN_CELL),sub=s%TERRAIN_CELL;
  if(cell!==this.activeCell){
   this.activeCell=cell;
   for(let i=0;i<this.groups.length;i++){
    const group=this.groups[i],k=mod(i-cell+2,SCENERY_CELLS)-2;
    // Three updates hidden descendants' matrices too. Keep the other 21
    // prebuilt cells pooled off-scene until they enter the visible ring.
    if(k>=-1&&k<=5){if(!group.parent)this.scene.add(group)}
    else if(group.parent)this.scene.remove(group);
   }
  }
  for(let k=-1;k<=5;k++)this.groups[mod(cell+k,SCENERY_CELLS)].position.z=sub-k*TERRAIN_CELL;
  const phase=seasonBlend(z,start),a=SEASONS[phase.a],b=SEASONS[phase.b],t=phase.t;
  const sky=this.sky.material.uniforms,w=this.water.material.uniforms,fog=this.scene.fog as T.Fog;
  this.sky.position.copy(camera.position);
  if(phase.a!==this.colorSeason||t!==this.colorBlend){
   this.colorSeason=phase.a;this.colorBlend=t;
   tint(sky.zenith.value,blendHex(a.top,b.top,t));tint(sky.middle.value,blendHex(a.mid,b.mid,t));
   tint(sky.haze.value,blendHex(a.horizon,b.horizon,t));w.haze.value.copy(sky.haze.value);
   tint(sky.distant.value,blendHex(a.distant,b.distant,t));tint(sky.sunColor.value,blendHex(a.sun,b.sun,t));
   sky.foliage.value=mix(phase.a===2?1:0,phase.b===2?1:0,t);sky.summits.value=mix(phase.a===3?1:0,phase.b===3?1:0,t);
   sky.seaCloud.value=mix(phase.a===1?1:0,phase.b===1?1:0,t);
   fog.color.setHex(blendHex(a.fog,b.fog,t));fog.near=47+sky.seaCloud.value*6;fog.far=154+sky.seaCloud.value*17;
   this.sunlight?.color.setHex(blendHex(a.sun,b.sun,t));
   this.ambient?.color.setHex(blendHex(a.ambient,b.ambient,t));this.ambient?.groundColor.setHex(blendHex(a.earth,b.earth,t));
  }
  sky.t.value=time%112;
  // Intersect the shore's world-space band with the old 272 m view
  // bounds in JS rather than drawing a large plane with per-pixel discard.
  const lo=Math.max(-220,s-448),hi=Math.min(52,s-174);
  this.water.visible=s>25&&s<490&&hi>lo;
  if(this.water.visible){
   this.water.position.z=(lo+hi)*.5;this.water.scale.y=(hi-lo)/272;
   w.phase.value=s;w.t.value=time%640;
  }
 }
}

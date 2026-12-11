import * as T from 'three';
import {RUNNER_CLIPS,RUNNER_SKINS,runnerClip,type RunnerClip,type RunnerSkin} from './runner-skins';
import {RUNNER_EMISSION_LAYER} from './runner-bloom';

const packageUrl=import.meta.glob<string>('../assets/character/runner.glb',{eager:true,query:'?url',import:'default'})['../assets/character/runner.glb'];
export const runnerAvatarAvailable=Boolean(packageUrl);
type Effect=NonNullable<(typeof RUNNER_SKINS)[RunnerSkin]['effects']>;
type AvatarFrame=Parameters<typeof runnerClip>[0]&{speed:number;detail:number;rollProgress?:number|null;laneVelocity?:number};
type TailJoint={bone:T.Bone;rest:T.Quaternion;side:number;depth:number};

function lightCloth(material:T.MeshStandardMaterial,effect:Effect,clock:{value:number},detail:{value:number}){
 const ink=new T.Color(effect.rim);
 material.onBeforeCompile=shader=>{
  shader.uniforms.runnerClock=clock;
  shader.uniforms.runnerDetail=detail;
  shader.uniforms.runnerRim={value:ink};
  shader.uniforms.runnerSpeed={value:effect.flowSpeed};
  shader.uniforms.runnerIntensity={value:effect.intensity};
  shader.uniforms.runnerSpectrum={value:effect.spectrum};
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`
   #include <common>
   uniform float runnerClock, runnerDetail, runnerSpeed, runnerIntensity, runnerSpectrum;
   uniform vec3 runnerRim;`).replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   float spectralAmount = runnerDetail * runnerSpectrum;
   vec3 spectralInk = runnerRim;
   if (spectralAmount > 0.) {
    float spectralPhase = runnerClock * runnerSpeed + vViewPosition.y * 2.5;
    spectralInk = .58 + .42 * cos(spectralPhase + vec3(0., 2.094, 4.189));
   }
   #ifdef USE_EMISSIVEMAP
    float weave = .68 + .32 * sin((vEmissiveMapUv.y - runnerClock * runnerSpeed * .14) * 16.);
    totalEmissiveRadiance *= mix(.64, weave, runnerDetail);
    float ray = max(max(totalEmissiveRadiance.r,totalEmissiveRadiance.g),totalEmissiveRadiance.b);
    totalEmissiveRadiance = mix(totalEmissiveRadiance,ray * spectralInk,spectralAmount);
   #endif
   float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
   totalEmissiveRadiance += mix(runnerRim,spectralInk,spectralAmount) * rim * runnerDetail * runnerIntensity;`);
 };
 material.customProgramCacheKey=()=> 'wordrail-runner-fresnel';
}

export class RunnerAvatar{
 readonly anchor=new T.Group();
 readonly featherMount=new T.Group();
 private readonly mixer:T.AnimationMixer;
 private readonly tails:TailJoint[]=[];
 private readonly tailOffset=new T.Quaternion();
 private readonly tailAngles=new T.Euler();
 private tailSwing=0;
 private tailVelocity=0;
 private readonly actions=new Map<RunnerClip,T.AnimationAction>();
 private readonly clothes=new Map<RunnerSkin,T.Object3D>();
 private readonly emission:{mesh:T.Mesh;regular:T.Material|T.Material[];mask:T.Material|T.Material[]}[]=[];
 private readonly clock={value:0};
 private readonly detail={value:1};
 private hips?:T.Object3D;
 private face?:{material:T.MeshStandardMaterial;neutral:T.Texture};
 private winking=false;
 private readonly particleOrigin=new T.Vector3();
 private readonly particles=new Float32Array(84);
 private readonly dustGeometry=new T.BufferGeometry();
 private readonly dustMaterial=new T.ShaderMaterial({
  uniforms:{ink:{value:new T.Color()},scale:{value:1}},
  vertexShader:'uniform float scale; void main(){vec4 eye=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*eye; gl_PointSize=clamp(31.*scale/max(1.,-eye.z),2.,10.);}',
  fragmentShader:'uniform vec3 ink; void main(){float a=1.-smoothstep(.08,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(ink,a*.72);}',
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 });
 private readonly dust=new T.Points(this.dustGeometry,this.dustMaterial);
 private effect:Effect|null=null;
 private active?:RunnerClip;
 private grounded=true;

 static async load(){
  if(!packageUrl)return undefined;
  const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
  const scene=await new GLTFLoader().loadAsync(packageUrl);
  const index=scene.parser.json.asset?.extras?.xiaomeiWinkTexture;
  const wink=Number.isInteger(index)?await scene.parser.getDependency('texture',index) as T.Texture:undefined;
  if(wink)wink.colorSpace=T.SRGBColorSpace;
  return new RunnerAvatar(scene.scene,scene.animations,wink);
 }
 constructor(private readonly model:T.Group,clips:T.AnimationClip[],private readonly wink?:T.Texture){
  model.rotation.y=Math.PI;
  model.scale.setScalar(1.20);
  this.featherMount.position.y=1.19;
  this.dustGeometry.setAttribute('position',new T.BufferAttribute(this.particles,3).setUsage(T.DynamicDrawUsage));
  this.dust.frustumCulled=false;
  this.anchor.add(model,this.featherMount,this.dust);
  this.mixer=new T.AnimationMixer(model);
  model.traverse(obj=>{
   if((obj as T.Bone).isBone&&/(?:^|mixamorig:?)Hips$/.test(obj.name))this.hips=obj;
   const joint=/^HairTail_([LR])_([0-2])$/.exec(obj.name);
   if(joint&&(obj as T.Bone).isBone)this.tails.push({
    bone:obj as T.Bone,rest:obj.quaternion.clone(),side:joint[1]==='L'?-1:1,depth:Number(joint[2]),
   });
  });
  for(const name of RUNNER_CLIPS){
   const clip=T.AnimationClip.findByName(clips,name);
   if(!clip)throw new Error(`Runner GLB 缺少 ${name} 动画`);
   const action=this.mixer.clipAction(clip);
   if(name==='jump'||name==='land'||name==='hit'||name==='cheer'){action.setLoop(T.LoopOnce,1);action.clampWhenFinished=true}
   this.actions.set(name,action);
  }
  model.traverse(obj=>{
   if(!(obj instanceof T.Mesh)||!obj.name.startsWith('Body_Skin'))return;
   const soften=(source:T.Material)=>{
    if(!(source instanceof T.MeshStandardMaterial))return source;
    const skin=source.clone();
    skin.roughness=Math.max(.68,skin.roughness);skin.metalness=0;
    skin.onBeforeCompile=shader=>{
     shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      #include <emissivemap_fragment>
      float softRim=1.-smoothstep(.18,.85,abs(dot(normal,normalize(vViewPosition))));
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.22,.076,.038)*softRim;`);
    };
    skin.customProgramCacheKey=()=> 'wordrail-runner-skin';
    return skin;
   };
   obj.material=Array.isArray(obj.material)?obj.material.map(soften):soften(obj.material);
   if(obj.name==='Body_Skin_Face'&&obj.material instanceof T.MeshStandardMaterial&&obj.material.map){
    this.face={material:obj.material,neutral:obj.material.map};
   }
  });
  for(const skin of Object.values(RUNNER_SKINS)){
   const outfit=model.getObjectByName(skin.mesh);
   if(!outfit)throw new Error(`Runner GLB 缺少 ${skin.mesh}`);
   this.clothes.set(skin.id,outfit);
   const effect=skin.effects;
   if(effect)outfit.traverse(obj=>{
    if(!(obj instanceof T.Mesh)||obj.name.startsWith('Body_Skin_Trim'))return;
    const decorate=(source:T.Material)=>{
     if(!(source instanceof T.MeshStandardMaterial))return source;
     const material=source.clone();lightCloth(material,effect,this.clock,this.detail);return material;
    };
    obj.material=Array.isArray(obj.material)?obj.material.map(decorate):decorate(obj.material);
    if(!effect.bloom)return;
    const toMask=(source:T.Material)=>source instanceof T.MeshStandardMaterial&&source.emissiveMap
     ?new T.MeshBasicMaterial({map:source.emissiveMap,color:source.emissive,toneMapped:false})
     :new T.MeshBasicMaterial({color:0x000000});
    obj.layers.enable(RUNNER_EMISSION_LAYER);
    this.emission.push({mesh:obj,regular:obj.material,mask:Array.isArray(obj.material)?obj.material.map(toMask):toMask(obj.material)});
   });
  }
  this.select('courier');
 }
 select(skin:RunnerSkin){
  for(const [id,outfit] of this.clothes)outfit.visible=id===skin;
  this.effect=RUNNER_SKINS[skin].effects;
  if(this.effect)this.dustMaterial.uniforms.ink.value.setHex(this.effect.rim);
 }
 tick(dt:number,frame:AvatarFrame){
  const landingAction=this.actions.get('land')!;
  const landing=frame.landing||this.active==='land'&&landingAction.isRunning();
  const next=runnerClip({...frame,landing});
  if(this.active!==next){
   const previous=this.active&&this.actions.get(this.active);
   const action=this.actions.get(next)!;
   action.reset().setEffectiveWeight(1).play();
   if(previous){
    const fade=next==='land'?.065:next==='hit'||next==='jump'||next==='slide'?.09:.14;
    action.crossFadeFrom(previous,fade,false);
   }
   this.active=next;
  }
  if(next==='cheer'){
   const salute=this.actions.get('cheer')!;
   salute.paused=true;
   salute.time=T.MathUtils.clamp(frame.celebration??0,0,1)*salute.getClip().duration;
  }
  const wink=next==='cheer'&&(frame.celebration??0)>=.46&&(frame.celebration??0)<=.61;
  if(this.face&&this.wink&&this.winking!==wink){
   this.face.material.map=wink?this.wink:this.face.neutral;
   this.winking=wink;
  }
  if(next==='run')this.actions.get(next)!.setEffectiveTimeScale(T.MathUtils.clamp(frame.speed/18,.82,1.26));
  this.grounded=frame.grounded;
  this.detail.value=frame.detail;
  this.clock.value+=dt;
  this.mixer.update(dt);
  // Keep the foot anchor on the track and rotate around the crouched body.
  const progress=next==='slide'&&frame.grounded&&!frame.riding?frame.rollProgress:null;
  const angle=-2*Math.PI*T.MathUtils.smoothstep(progress??0,.06,.94);
  const pivot=.82;
  this.model.rotation.x=angle;
  this.model.position.set(0,pivot*(1-Math.cos(angle)),-pivot*Math.sin(angle));
  this.swingHair(dt,frame);
  const count=Math.round((this.effect?.particles??0)*frame.detail);
  this.dust.visible=count>0;
  if(!count)return;
  const time=this.clock.value;
  const origin=this.particleOrigin.set(0,1,0);
  if(this.hips)this.anchor.worldToLocal(this.hips.getWorldPosition(origin));
  for(let i=0;i<count;i++){
   const a=i*2.39996+time*2.1,t=(i*.618+time*.83)%1,slot=i%3,p=i*3;
   this.particles[p]=Math.cos(a)*(slot===0?.52:.26+t*.26)+(slot===0?0:origin.x);
   this.particles[p+1]=slot===0?.08:origin.y+(slot===1?-.7+t*1.42:-.79+t*.42);
   this.particles[p+2]=slot===2?origin.z+.34+t*1.2:Math.sin(a)*.51;
  }
  this.dustGeometry.setDrawRange(0,count);
  this.dustGeometry.attributes.position.needsUpdate=true;
 }
 private swingHair(dt:number,frame:AvatarFrame){
  if(!this.tails.length||dt<=0)return;
  const turn=T.MathUtils.clamp((frame.laneVelocity??0)*.032,-.18,.18);
  const pace=frame.idle?0:T.MathUtils.clamp(frame.speed/24,0,1);
  const step=Math.min(dt,.035);
  this.tailVelocity+=(turn-this.tailSwing)*75*step;
  this.tailVelocity*=Math.exp(-10*step);
  this.tailSwing=T.MathUtils.clamp(this.tailSwing+this.tailVelocity*step,-.19,.19);
  for(const joint of this.tails){
   const {depth,side}=joint;
   const wave=Math.sin(this.clock.value*(4+pace*5)-depth*.8+side*.65);
   const lift=(frame.sliding?.17:.07)+wave*.08*pace;
   // Small envelopes keep the weighted tails behind the shoulders during lean.
   this.tailAngles.set(lift*(1-depth*.17),0,side*.038+this.tailSwing*(1-depth*.22));
   joint.bone.quaternion.copy(joint.rest).multiply(this.tailOffset.setFromEuler(this.tailAngles));
  }
 }
 get landedLastFrame(){return this.grounded}
 get bloomEnabled(){return this.effect?.bloom===true&&this.detail.value===1&&this.emission.length>0}
 drawEmission(draw:()=>void){
  for(const item of this.emission)item.mesh.material=item.mask;
  try{draw()}finally{for(const item of this.emission)item.mesh.material=item.regular}
 }
 dispose(){
  this.mixer.stopAllAction();this.mixer.uncacheRoot(this.model);
  this.dustGeometry.dispose();this.dustMaterial.dispose();
  for(const {mask} of this.emission)for(const material of Array.isArray(mask)?mask:[mask])material.dispose();
  this.anchor.removeFromParent();
 }
}

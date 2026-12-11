import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

const [basePath,sourcePath,outputPath]=process.argv.slice(2);
assert(outputPath,'Usage: node tools/retarget-xiaomei.mjs base.glb AnimationLibrary_Godot_Standard.gltf output.glb');
globalThis.ProgressEvent??=class extends Event{};
const base=await readFile(basePath);
const jsonEnd=20+base.readUInt32LE(12);
const gltf=JSON.parse(base.subarray(20,jsonEnd));
const original=base.subarray(jsonEnd+8);
// Blender emits geometry, skin matrices and textures before animation data.
let binary=original;
if(gltf.animations?.length){
 const firstTrack=Math.min(...gltf.animations.flatMap(clip=>clip.samplers.flatMap(track=>[track.input,track.output])));
 const firstMotionView=gltf.accessors[firstTrack].bufferView;
 assert(gltf.accessors.slice(0,firstTrack).every(a=>a.bufferView<firstMotionView));
 assert(gltf.images.every(image=>image.bufferView<firstMotionView));
 binary=original.subarray(0,gltf.bufferViews[firstMotionView].byteOffset);
 gltf.accessors.length=firstTrack;
 gltf.bufferViews.length=firstMotionView;
}
const dataUri=bytes=>'data:application/octet-stream;base64,'+bytes.toString('base64');

async function loadSkeleton(json,buffers){
 const data=structuredClone(json);
 for(const key of ['meshes','materials','textures','images'])delete data[key];
 for(const node of data.nodes){delete node.mesh;delete node.skin}
 data.buffers.forEach((buffer,i)=>{buffer.uri=dataUri(buffers[i])});
 return new GLTFLoader().parseAsync(JSON.stringify(data),'');
}

const sourceData=JSON.parse(await readFile(sourcePath,'utf8'));
const source=await loadSkeleton(sourceData,await Promise.all(sourceData.buffers.map(b=>readFile(resolve(dirname(sourcePath),b.uri)))));
const target=(await loadSkeleton({...gltf,animations:[]},[binary])).scene;
const hips=target.getObjectByName('mixamorigHips');
assert(hips);
const map={Hips:'hips',Spine:'spine001',Spine1:'spine002',Spine2:'spine003',Neck:'neck',Head:'head'};
for(const [side,initial] of [['Left','L'],['Right','R']]){
 for(const [joint,name] of Object.entries({Shoulder:'shoulder',Arm:'upper_arm',ForeArm:'forearm',Hand:'hand',UpLeg:'thigh',Leg:'shin',Foot:'foot',ToeBase:'toe'})){
  map[side+joint]=name+initial;
 }
 for(const [joint,name] of Object.entries({Thumb:'thumb',Index:'f_index',Middle:'f_middle',Ring:'f_ring',Pinky:'f_pinky'})){
  for(let n=1;n<=3;n++)map[side+'Hand'+joint+n]=name+'0'+n+initial;
 }
}
const v=()=>new T.Vector3(),q=()=>new T.Quaternion();
const position=node=>node.getWorldPosition(v());
const rotation=node=>node.getWorldQuaternion(q());
const nameOf=node=>node.name.replace('mixamorig','');
const sourceOf=node=>source.scene.getObjectByName('DEF-'+map[nameOf(node)]);
const mixer=new T.AnimationMixer(source.scene);
const tpose=mixer.clipAction(T.AnimationClip.findByName(source.animations,'A_TPose')).play();
mixer.update(.03);
const sourceHips=sourceOf(hips),sourceRoot=position(sourceHips),rest=hips.position.clone();
const chains=[];
hips.traverse(node=>{
 const src=sourceOf(node);
 if(!src)return;
 const end=node.children.find(child=>sourceOf(child));
 // Rotate the target bind limb into the source bind direction before applying
 // the captured motion. In particular, the target elbows start already bent.
 const align=q();
 if(end&&/Arm$|Leg$|Foot$/.test(nameOf(node))){
  const targetDirection=position(end).sub(position(node)).normalize();
  const sourceDirection=position(sourceOf(end)).sub(position(src)).normalize();
  align.setFromUnitVectors(targetDirection,sourceDirection);
 }
 chains.push({node,src,end,bindWorld:rotation(node),
  direction:end?position(end).sub(position(node)).normalize():undefined,
  restRotation:rotation(src).invert().multiply(align).multiply(rotation(node))});
});
assert(chains.length>=22,'Missing motion skeleton joints');
tpose.stop();
const sides=['Left','Right'];
const jumpLegs={
 LeftUpLeg:[.070,-.985,.13],LeftLeg:[.07,-.41,-.909],
 RightUpLeg:[-.057,-.995,.035],RightLeg:[-.053,-.997,.022],
};
const arms=sides.map(side=>{
 const upper=chains.find(joint=>nameOf(joint.node)===side+'Arm');
 const lower=chains.find(joint=>nameOf(joint.node)===side+'ForeArm');
 const normal=upper.direction.clone().cross(lower.direction).normalize();
 return {side,upper,lower,normal};
});

function axes(direction,normal){
 const across=normal.clone().cross(direction).normalize();
 return q().setFromRotationMatrix(new T.Matrix4().makeBasis(direction,across,normal));
}
const envelope=(p,a,b,c,d)=>T.MathUtils.smoothstep(p,a,b)*(1-T.MathUtils.smoothstep(p,c,d));
function armPose(name,progress){
 const result=new Map();
 for(const {side,upper,lower,normal:bindNormal} of arms){
  const sign=side==='Left'?1:-1;
  const axis=position(lower.src).sub(position(upper.src)).normalize();
  const fore=position(sourceOf(lower.end)).sub(position(lower.src)).normalize();
  let flex=T.MathUtils.clamp(axis.angleTo(fore),.20,1.95);
  if(name==='run'){
   const swing=-.16-sign*.40*Math.cos(progress*Math.PI*2);
   axis.set(sign*.16,-Math.cos(swing),Math.sin(swing)).normalize();
   flex=1.45-swing*.36;
  }else if(name==='cheer'){
   const lift=envelope(progress,.18,.385,.66,.89);
   const down=v().set(sign*.22,-.95,.15).normalize();
   if(side==='Right'){
    axis.copy(down).lerp(v().set(-.19,.965,.16).normalize(),lift).normalize();
    flex=T.MathUtils.lerp(.50,.28,lift);
   }else{
    axis.copy(down).lerp(v().set(.47,-.83,.17).normalize(),lift).normalize();
    flex=T.MathUtils.lerp(.37,.63,lift);
   }
  }else if(name==='fly'||name==='jump'||name==='land'){
   axis.lerp(v().set(sign*.24,-.78,.52).normalize(),.45).normalize();
  }
  const forward=v().set(-sign*.17,0,1);
  const normal=axis.clone().cross(forward).normalize();
  const bend=normal.clone().cross(axis).normalize();
  const lowerAxis=axis.clone().multiplyScalar(Math.cos(flex)).addScaledVector(bend,Math.sin(flex)).normalize();
  // Both bones use the same bend plane. Keeping the bind plane as a reference
  // also preserves axial roll from shoulder to wrist during the swing.
  for(const [joint,direction] of [[upper,axis],[lower,lowerAxis]]){
   const orientation=axes(direction,normal).multiply(axes(joint.direction,bindNormal).invert());
   result.set(joint.node,orientation.multiply(joint.bindWorld));
  }
 }
 return result;
}
const soles=scene=>sides.flatMap((side,i)=>{
 const glb=scene===target;
 const foot=scene.getObjectByName(glb?'mixamorig'+side+'Foot':'DEF-foot'+(i?'R':'L'));
 const toe=scene.getObjectByName(glb?'mixamorig'+side+'ToeBase':'DEF-toe'+(i?'R':'L'));
 // The ankle alone misses toe-off. Approximate the heel behind the ankle.
 const ankle=position(foot),tip=position(toe);
 return [tip.y,ankle.y+(ankle.y-tip.y)*.30-(glb?.058:.075)];
});
const floor=scene=>Math.min(...soles(scene));
const ground=floor(target);
const bind=new Map(chains.map(({node})=>[node,node.quaternion.clone()]));

const buffers=[binary];
let constantTime;
let start=binary.length;
gltf.animations=[];
function accessor(values,type,min,max){
 const bytes=Buffer.from(new Float32Array(values).buffer);
 gltf.bufferViews.push({buffer:0,byteOffset:start,byteLength:bytes.length});
 start+=bytes.length;buffers.push(bytes);
 const index=gltf.accessors.length;
 gltf.accessors.push({bufferView:gltf.bufferViews.length-1,componentType:5126,count:values.length/({SCALAR:1,VEC3:3,VEC4:4}[type]),type,...(min?{min,max}:{})});
 return index;
}
const nodeIndex=node=>gltf.nodes.findIndex(n=>n.name?.replace(':','')===node.name);
const landingStart=new Map();
const idlePose=new Map();
const clipNames={
 idle:{source:'Idle_Loop',loop:true,floor:true},
 run:{source:'Jog_Fwd_Loop',duration:.74,loop:true,floor:true},
 jump:{source:'Jump_Start',from:.126,to:.86,duration:.52},
 land:{source:'Jump_Land',from:0,to:.71,duration:.29,floor:true},
 slide:{source:'Crouch_Idle_Loop',duration:1.15,loop:true,floor:true},
 hit:{source:'Hit_Chest',floor:true},
 ride:{source:'Crouch_Idle_Loop',duration:1.15,loop:true,floor:true},
 fly:{source:'Jump_Loop',duration:1.5,loop:true},
 cheer:{source:'Jump_Start',from:.12,to:.91,duration:1}
};
for(const [name,config] of Object.entries(clipNames)){
 const clip=T.AnimationClip.findByName(source.animations,config.source);
 assert(clip,config.source);
 const action=mixer.clipAction(clip).setLoop(T.LoopOnce,1).reset().play();
 const from=config.from??0,to=config.to??clip.duration;
 const duration=config.duration??to-from,frames=Math.ceil(duration*30);
 const times=Array.from({length:frames+1},(_,i)=>i*duration/frames);
 const sampler=accessor(times,'SCALAR',[0],[Math.fround(duration)]);
 const tracks=chains.map(({node})=>({target:{node:nodeIndex(node),path:'rotation'},values:[]}));
 const translation={target:{node:nodeIndex(hips),path:'translation'},values:[]};
 for(let i=0;i<=frames;i++){
  const progress=i===frames&&config.loop?0:i/frames;
  mixer.setTime(Math.min(clip.duration-.00001,T.MathUtils.lerp(from,to,progress)));
  const sourcePosition=position(sourceHips);
  hips.position.copy(rest);
  hips.position.x+=(sourcePosition.x-sourceRoot.x)*.42;
  // Keep forward travel in game physics. A little shift over the planted feet
  // is needed for the braking, landing and skate poses.
  hips.position.z+=T.MathUtils.clamp((sourcePosition.z-sourceRoot.z)*.56,-.16,.10);
  hips.position.y+=(sourcePosition.y-sourceRoot.y)*(name==='jump'||name==='fly'?.30:.72);
  const world=new Map(),armRotations=armPose(name,progress);
  for(const {node,src,bindWorld,restRotation,direction} of chains){
   const key=nameOf(node);
   const parent=world.get(node.parent)??rotation(node.parent);
   const desired=rotation(src).multiply(restRotation);
   if(armRotations.has(node)){
    desired.copy(armRotations.get(node));
   }else if(key.endsWith('Shoulder')){
    desired.slerp(parent.clone().multiply(bind.get(node)),.88);
   }else if(/^(Left|Right)Hand/.test(key)){
    // Retain the relaxed wrist and finger alignment of the fitted mesh.
    desired.copy(parent).multiply(bind.get(node));
   }
   node.quaternion.copy(parent).invert().multiply(desired).normalize();
   if(name==='cheer'||name==='jump'){
    const lift=name==='cheer'?envelope(progress,.10,.38,.73,.96):envelope(progress,.055,.29,.70,.97);
    if(name==='cheer'&&!/(?:Arm|Hand)/.test(key))node.quaternion.slerp(idlePose.get(node),1-lift*.64);
    if(key==='Head'||key==='Neck'||key.startsWith('Spine')||key==='Hips'){
     // Keep the pelvis underneath the torso. Lift the chin and keep the
     // eyes toward the camera instead of following the tucked landing pose.
     const tilt=key==='Head'?-.14:key==='Neck'?-.045:0;
     const upright=q().setFromEuler(new T.Euler(tilt,0,key==='Head'?-.042:0)).multiply(bindWorld);
     node.quaternion.slerp(parent.clone().invert().multiply(upright),lift*.94);
    }
    const legAim=jumpLegs[key];
    if(legAim){
     const pose=q().setFromUnitVectors(direction,new T.Vector3(...legAim).normalize()).multiply(bindWorld);
     node.quaternion.slerp(parent.clone().invert().multiply(pose),lift*(name==='cheer'?1:.82));
    }
   }
   if(name==='run'&&(key==='Spine'||key==='Spine1'||key==='Spine2'))node.quaternion.slerp(bind.get(node),.32);
   if(name==='run'&&key==='Head'){
    // Keep the head looking along the course while the chest leans forward.
    const gaze=q().setFromAxisAngle(v().set(1,0,0),.09).multiply(bindWorld);
    node.quaternion.copy(parent).invert().multiply(gaze);
   }
   world.set(node,parent.clone().multiply(node.quaternion));
  }
  if(name==='ride'){
   // The skateboard stance is higher and more open than the low slide.
   for(const {node} of chains){
    if(/(Hips|Spine|Spine1|Spine2)$/.test(node.name))node.quaternion.slerp(bind.get(node),.52);
    else if(/(?:UpLeg|Leg)$/.test(node.name))node.quaternion.slerp(bind.get(node),.45);
   }
  }else if(name==='fly'||name==='jump'){
   for(const {node} of chains)if(/(?:Arm|ForeArm)$/.test(node.name))node.quaternion.slerp(bind.get(node),name==='fly'?.56:.24);
  }else if(name==='land'){
   // Keep the knee bend shallower than the source's full squat.
   for(const {node} of chains){
    if(i===0)landingStart.set(node,node.quaternion.clone());
    if(/(?:Hips|Spine[0-9]?|UpLeg|Leg|Foot)$/.test(node.name))node.quaternion.slerp(landingStart.get(node),.46);
   }
  }
  if(name==='cheer'){
   hips.position.z*=.30;
   hips.position.y+=T.MathUtils.lerp(1,.13,envelope(progress,.105,.40,.72,.91))*(ground-floor(target));
  }
  if(config.floor){
   // Follow the source takeoff clearance during the jog, and anchor the
   // contact poses to the ground height of this model's boot soles.
   const lift=name==='run'?T.MathUtils.clamp(floor(source.scene)-.025,0,.065)*.70:0;
   hips.position.y+=ground+lift-floor(target);
  }
  if(name==='idle'&&i===0)for(const {node} of chains)idlePose.set(node,node.quaternion.clone());
  translation.values.push(...hips.position.toArray());
  for(let n=0;n<chains.length;n++)tracks[n].values.push(...chains[n].node.quaternion.toArray());
 }
 action.stop();
 tracks.push(translation);
 const channels=[],samplers=[];
 for(const {target,values} of tracks){
  assert(target.node>=0);
  channels.push({sampler:samplers.length,target});
  const size=target.path==='rotation'?4:3;
  const constant=values.every((value,i)=>Math.abs(value-values[i%size])<1e-6);
  const input=constant?constantSampler():sampler;
  const output=accessor(constant?values.slice(0,size):values,size===4?'VEC4':'VEC3');
  samplers.push({input,output,interpolation:'LINEAR'});
 }
 gltf.animations.push({name,channels,samplers});
}

function constantSampler(){
 return constantTime??=accessor([0],'SCALAR',[0],[0]);
}


gltf.buffers[0].byteLength=start;
const json=Buffer.from(JSON.stringify(gltf));
const jsonPad=Buffer.alloc((4-json.length%4)%4,0x20);
const header=Buffer.alloc(20),binHeader=Buffer.alloc(8);
header.write('glTF');header.writeUInt32LE(2,4);
header.writeUInt32LE(28+json.length+jsonPad.length+start,8);
header.writeUInt32LE(json.length+jsonPad.length,12);header.write('JSON',16);
binHeader.writeUInt32LE(start);binHeader.write('BIN'+String.fromCharCode(0),4);
await writeFile(outputPath,Buffer.concat([header,json,jsonPad,binHeader,...buffers]));

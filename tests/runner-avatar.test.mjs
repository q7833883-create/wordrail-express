import assert from 'node:assert/strict';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {readFile} from 'node:fs/promises';
import {createServer} from 'vite';
import {RUNNER_CLIPS,RUNNER_SKINS,runnerClip,runnerSkin} from '../src/world-assets/runner-skins.ts';

async function checkLimbSkinning(){
 const bytes=await readFile(new URL('../src/assets/character/runner.glb',import.meta.url));
 const jsonEnd=20+bytes.readUInt32LE(12);
 const asset=JSON.parse(bytes.toString('utf8',20,jsonEnd));
 delete asset.images;
 delete asset.textures;
 delete asset.materials;
 for(const mesh of asset.meshes)for(const primitive of mesh.primitives)delete primitive.material;
 asset.buffers[0].uri='data:application/octet-stream;base64,'+bytes.subarray(jsonEnd+8).toString('base64');
 globalThis.ProgressEvent??=class extends Event{};
 const {scene,animations}=await new GLTFLoader().parseAsync(JSON.stringify(asset),'');
 const meshes=[scene.getObjectByName('Body_Skin'),scene.getObjectByName('Outfit_Courier').getObjectsByProperty('isSkinnedMesh',true)[0]];
 const samples=[];
 for(const side of ['Left','Right']){
  for(const part of ['Arm','ForeArm','UpLeg','Leg']){
   const name='mixamorig'+side+part;
   const indicesByMesh=meshes.map(mesh=>{
    const joint=mesh.skeleton.bones.findIndex(b=>b.name===name);
    assert(joint>=0,name);
    const {skinIndex,skinWeight}=mesh.geometry.attributes;
    const indices=[];
    for(let i=0;i<skinWeight.count;i++)if(skinIndex.getX(i)===joint&&skinWeight.getX(i)>.9999)indices.push(i);
    return indices;
   });
   assert(indicesByMesh.flat().length>=20,name+' needs a rigid middle section');
   indicesByMesh.forEach((indices,meshIndex)=>{
    if(indices.length<2)return;
    const mesh=meshes[meshIndex],a=indices[0],b=indices.at(-1);
    const position=i=>new T.Vector3().fromBufferAttribute(mesh.geometry.attributes.position,i);
    samples.push({mesh,a,b,position,distance:position(a).distanceTo(position(b))});
   });
  }
 }
 const arms=['Left','Right'].map(side=>{
  const [upper,lower,wrist]=['Arm','ForeArm','Hand'].map(part=>scene.getObjectByName('mixamorig'+side+part));
  const at=joint=>joint.getWorldPosition(new T.Vector3());
  const elbow=at(lower);
  const normal=elbow.clone().sub(at(upper)).cross(at(wrist).sub(elbow)).normalize();
  return [upper,lower].map(joint=>({
   joint,axis:normal.clone().applyQuaternion(joint.getWorldQuaternion(new T.Quaternion()).invert()),
  }));
 });
 const cheer=T.AnimationClip.findByName(animations,'cheer');
 const cheerMixer=new T.AnimationMixer(scene);
 const cheerAction=cheerMixer.clipAction(cheer).play();
 cheerMixer.setTime(cheer.duration*.53);
 const height=part=>scene.getObjectByName('mixamorig'+part).getWorldPosition(new T.Vector3()).y;
 assert(height('RightHand')>height('Head')+.18,'cheer raises the right hand overhead');
 assert(height('LeftHand')<height('LeftShoulder'),'cheer leaves the left hand down');
 const at=part=>scene.getObjectByName('mixamorig'+part).getWorldPosition(new T.Vector3());
 const torso=at('Neck').sub(at('Hips')).normalize();
 assert(torso.y>.96,'cheer holds an upright torso at the front-facing peak');
 assert(height('LeftFoot')>height('RightFoot')+.12,'the back-kicked leg lifts above the straight leg');
 assert(at('LeftFoot').z<at('LeftLeg').z-.12,'the left heel kicks back');
 cheerAction.stop();
 const mixer=new T.AnimationMixer(scene);
 for(const name of ['run','land','slide']){
  const clip=T.AnimationClip.findByName(animations,name);
  const action=mixer.clipAction(clip).play();
  for(const phase of [.08,.29,.52,.77]){
   mixer.setTime(clip.duration*phase);
   scene.updateMatrixWorld(true);
   for(const pair of arms){
    const [upper,lower]=pair.map(({joint,axis})=>axis.clone().applyQuaternion(joint.getWorldQuaternion(new T.Quaternion())));
    assert(upper.dot(lower)>.995,name+' twisted the upper arm against the forearm');
   }
   for(const {mesh,a,b,position,distance} of samples){
    const current=mesh.applyBoneTransform(a,position(a)).distanceTo(mesh.applyBoneTransform(b,position(b)));
    assert(Math.abs(current-distance)<.001,name+' distorted a rigid limb segment');
   }
  }
  action.stop();
 }
}

await checkLimbSkinning();

const server=await createServer({server:{middlewareMode:true,ws:false},appType:'custom'});
try{
 const {RunnerAvatar}=await server.ssrLoadModule('/src/world-assets/runner-avatar.ts');
 const model=new T.Group(),hips=new T.Bone();
 hips.name='Hips';model.add(hips);
 const hairRoot=new T.Bone(),hairTip=new T.Bone();
 hairRoot.name='HairTail_L_0';hairTip.name='HairTail_L_1';
 hips.add(hairRoot);hairRoot.add(hairTip);
 for(const skin of Object.values(RUNNER_SKINS)){
  const outfit=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial({emissive:0xffffff,emissiveMap:new T.Texture()}));
  outfit.name=skin.mesh;model.add(outfit);
 }
 const clips=RUNNER_CLIPS.map((name,i)=>new T.AnimationClip(name,1,[
  new T.NumberKeyframeTrack('Hips.position[x]',[0,1],[i,i]),
 ]));
 const neutralFace=new T.Texture(),winkFace=new T.Texture();
 const faceMesh=new T.Mesh(new T.BoxGeometry(),new T.MeshStandardMaterial({map:neutralFace}));
 faceMesh.name='Body_Skin_Face';model.add(faceMesh);
 const hero=new RunnerAvatar(model,clips,winkFace);
 const neutral={idle:true,hit:false,grounded:true,landing:false,sliding:false,speed:17,detail:1};
 assert.equal(runnerSkin('invalid'),'courier');
 assert.equal(runnerClip({...neutral,idle:false,grounded:false}),'jump');
 assert.equal(runnerClip({...neutral,idle:false,sliding:true,grounded:false}),'slide');
 assert.equal(runnerClip({...neutral,idle:false,riding:true,landing:true}),'ride');
 assert.equal(runnerClip({...neutral,idle:false,grounded:false,flying:true,sliding:true}),'fly');
 assert.equal(runnerClip({...neutral,idle:false,hit:true,flying:true}),'hit');
 hero.tick(.05,neutral);assert.equal(hips.position.x,0);
 hero.tick(.04,{...neutral,idle:false});assert(hips.position.x>0&&hips.position.x<1);
 for(let i=0;i<6;i++)hero.tick(.04,{...neutral,idle:false});
 assert(Math.abs(hips.position.x-1)<1e-4);
 const previousHair=hairTip.quaternion.clone();
 for(let i=0;i<32;i++)hero.tick(.01,{...neutral,idle:false,laneVelocity:12});
 assert(hairTip.quaternion.angleTo(previousHair)>.05,'the weighted tail responds to a lane change');
 assert(hairRoot.quaternion.angleTo(new T.Quaternion())<.32,'the root stays in its movement envelope');
 hero.select('nova');assert(hero.bloomEnabled);
 assert.equal(model.children.filter(n=>n.name.startsWith('Outfit_')&&n.visible).length,1);
 const nova=model.getObjectByName('Outfit_Nova'),regular=nova.material;
 hero.drawEmission(()=>assert(nova.material.isMeshBasicMaterial));
 assert.equal(nova.material,regular);
 hero.tick(.04,{...neutral,detail:0});assert(!hero.bloomEnabled);
 hero.select('courier');hero.tick(.04,neutral);assert(!hero.bloomEnabled);
 assert.equal(runnerClip({...neutral,celebration:0}),'cheer');
 hero.tick(.07,{...neutral,celebration:.53});assert.equal(faceMesh.material.map,winkFace);
 hero.tick(.07,{...neutral,celebration:.84});assert.equal(faceMesh.material.map,neutralFace);
 hero.tick(.07,{...neutral,celebration:.53});assert.equal(faceMesh.material.map,winkFace);
 hero.tick(.07,neutral);assert.equal(faceMesh.material.map,neutralFace);
 const rolling={...neutral,idle:false,sliding:true,rollProgress:.5};
 hero.tick(.03,rolling);assert(Math.abs(model.rotation.x+Math.PI)<1e-6);
 hero.tick(0,rolling);assert(Math.abs(model.rotation.x+Math.PI)<1e-6);
 for(const frame of [{...rolling,riding:true},{...rolling,grounded:false},neutral]){
  hero.tick(.03,frame);assert(Math.abs(model.rotation.x)<1e-6);assert(model.position.length()<1e-6);
 }
 hero.dispose();
 assert.throws(()=>new RunnerAvatar(model,clips.filter(c=>c.name!=='land')),/land/);
 console.log('PASS: bone mixer crossfade, different motion priorities, separate outfits, emission mask and quality limits.');
}finally{await server.close()}

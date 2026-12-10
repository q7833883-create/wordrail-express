import assert from 'node:assert/strict';
import * as T from 'three';
import {createServer} from 'vite';
import {RUNNER_CLIPS,RUNNER_SKINS,runnerClip,runnerSkin} from '../src/world-assets/runner-skins.ts';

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
 const hero=new RunnerAvatar(model,clips);
 const neutral={idle:true,hit:false,grounded:true,landing:false,sliding:false,speed:17,detail:1};
 assert.equal(runnerSkin('invalid'),'courier');
 assert.equal(runnerClip({...neutral,idle:false,grounded:false}),'jump');
 assert.equal(runnerClip({...neutral,idle:false,sliding:true,grounded:false}),'slide');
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
 hero.dispose();
 assert.throws(()=>new RunnerAvatar(model,clips.filter(c=>c.name!=='land')),/land/);
 console.log('PASS: bone mixer crossfade, different motion priorities, separate outfits, emission mask and quality limits.');
}finally{await server.close()}

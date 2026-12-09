import assert from 'node:assert/strict';
import * as T from 'three';
import {storyFragment,applyStoryLight} from '../src/world-assets/story-light.ts';

for(const lib of ['lambert','standard']){
 const source=T.ShaderLib[lib].fragmentShader;
 const foreground=storyFragment(source,true), background=storyFragment(source,false);
 for(const output of [foreground,background]){
  assert(output.includes('wrMidBand')&&output.includes('wrFeather'));
  assert.equal(output.split('float wrNdotL =').length,2,'modifies one direct-light function');
  assert(output.includes('#include <colorspace_fragment>'),'retains color conversion');
  assert(output.includes('#include <fog_fragment>'),'retains air perspective');
 }
 assert(foreground.includes('wrSilhouette'));
 assert(!background.includes('wrSilhouette'),'landscapes avoid character edge work');
}
const a=new T.MeshLambertMaterial(),b=new T.MeshLambertMaterial(),ui=new T.MeshBasicMaterial();
const before=ui.customProgramCacheKey();applyStoryLight(ui,true);assert.equal(ui.customProgramCacheKey(),before);
applyStoryLight(a);applyStoryLight(b,true);assert.notEqual(a.customProgramCacheKey(),b.customProgramCacheKey());
const once=b.onBeforeCompile;applyStoryLight(b);assert.equal(once,b.onBeforeCompile);
console.log('PASS: single-pass foreground and scenery shader variants, fog, and untouched UI materials');

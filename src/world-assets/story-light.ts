/** A single-pass animation look. No shadow maps, extra outline geometry,
 * float targets, or fullscreen blur. Used on the foreground and through
 * a weaker grade on scenery. Basic materials (text, lights) stay untouched. */
import * as T from 'three';
const applied=new WeakSet<T.Material>();
const lambertChunk='lights_lambert_pars_fragment', physicalChunk='lights_physical_pars_fragment';
const direct='float dotNL = saturate( dot( geometryNormal, directLight.direction ) );';

export function storyFragment(fragment:string,subject:boolean){
 const kind=fragment.includes('#include <'+lambertChunk+'>')?lambertChunk:physicalChunk;
 const marker='#include <'+kind+'>';
 if(!fragment.includes(marker))return fragment;
 const source=T.ShaderChunk[kind];
 const level=subject?'0.63':'0.34';
 const chunk=source.replace(direct,`
   float wrNdotL = dot( geometryNormal, directLight.direction );
   float wrFeather = clamp(fwidth(wrNdotL)*0.45, 0.024, 0.074);
   float wrMidBand = smoothstep(0.27-wrFeather, 0.27+wrFeather, wrNdotL);
   float wrSunBand = smoothstep(0.70-wrFeather, 0.70+wrFeather, wrNdotL);
   float wrBands = (0.13 * saturate(wrNdotL*5.0) + 0.48*wrMidBand + 0.30*wrSunBand);
   float dotNL = mix(saturate(wrNdotL), wrBands, ${level});
 `);
 const rim=subject?`
   vec3 wrEye = normalize(vViewPosition);
   float wrEdge = 1.0 - saturate(dot(normal, wrEye));
   float wrSilhouette = smoothstep(0.52, 0.91, wrEdge);
   float wrTop = smoothstep(-0.11, 0.73, dot(normal, vec3(-0.52,0.71,-0.34)));
   float wrCool = smoothstep(0.07, 0.78, dot(normal, vec3(0.62,0.48,0.04)));
   outgoingLight += wrSilhouette*(wrTop*vec3(0.096,0.064,0.026)+wrCool*vec3(0.022,0.043,0.062));
   #include <opaque_fragment>`:'#include <opaque_fragment>';
 return fragment.replace(marker,chunk).replace('#include <opaque_fragment>',rim);
}
export function applyStoryLight(material:T.Material,subject=false){
 if(applied.has(material)||!((material as T.MeshLambertMaterial).isMeshLambertMaterial||(material as T.MeshStandardMaterial).isMeshStandardMaterial))return;
 applied.add(material);
 const compile=material.onBeforeCompile;
 const key=material.customProgramCacheKey.bind(material);
 const oldKey=key();
 material.onBeforeCompile=function(shader,renderer){
  compile.call(this,shader,renderer);
  shader.fragmentShader=storyFragment(shader.fragmentShader,subject);
 };
 material.customProgramCacheKey=()=>oldKey+(subject?'|story-foreground-v1':'|story-landscape-v1');
 material.needsUpdate=true;
}
export function lightTree(root:T.Object3D,subject=false){
 root.traverse(o=>{
  const m=(o as T.Mesh).material;
  if(Array.isArray(m)){for(const one of m)applyStoryLight(one,subject)}
  else if(m)applyStoryLight(m,subject);
 });
}

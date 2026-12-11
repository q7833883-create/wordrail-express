import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {RUNNER_CLIPS,RUNNER_SKINS} from '../src/world-assets/runner-skins.ts';

const path=process.argv[2]??'src/assets/character/runner.glb';
const bytes=await readFile(path);
assert(bytes.length<=8_000_000,'Runner GLB exceeds 8 MB');
assert(bytes.length>=20&&bytes.toString('ascii',0,4)==='glTF');
assert.equal(bytes.readUInt32LE(4),2,'GLB 2 required');
assert.equal(bytes.readUInt32LE(8),bytes.length,'GLB length mismatch');
const length=bytes.readUInt32LE(12),header=20+length;
assert(header+8<=bytes.length&&bytes.toString('ascii',16,20)==='JSON','GLB JSON chunk missing');
const gltf=JSON.parse(bytes.toString('utf8',20,header));
const binary=bytes.subarray(header+8);
assert(bytes.toString('ascii',header+4,header+7)==='BIN','Assets must be embedded');
assert(gltf.buffers?.length===1&&!gltf.buffers[0].uri,'External buffers are not allowed');
const nodes=gltf.nodes??[],animations=gltf.animations??[];
for(const clip of RUNNER_CLIPS)assert(animations.some(a=>a.name===clip&&a.channels?.length),`Missing animation ${clip}`);

function subtree(root){
 const branch=[root],visited=new Set();
 for(let i=0;i<branch.length;i++){
  const id=branch[i];
  assert(nodes[id]&&!visited.has(id),'Invalid or repeated GLB node');
  visited.add(id);
  branch.push(...(nodes[id].children??[]));
 }
 return visited;
}
function dimensions(image){
 const view=gltf.bufferViews[image.bufferView],at=view?.byteOffset??0;
 assert(view&&image.mimeType,'Image must be embedded');
 const data=binary.subarray(at,at+view.byteLength);
 if(image.mimeType==='image/png'){
  assert(data.length>=24&&data.toString('ascii',12,16)==='IHDR','Invalid PNG');
  return [data.readUInt32BE(16),data.readUInt32BE(20)];
 }
 if(image.mimeType==='image/jpeg'){
  for(let at=2;at+9<=data.length;){
   const type=data.readUInt16BE(at),length=data.readUInt16BE(at+2);
   if([0xffc0,0xffc1,0xffc2].includes(type))return [data.readUInt16BE(at+7),data.readUInt16BE(at+5)];
   assert(length>=2&&type!==0xffda,'JPEG frame missing');
   at+=2+length;
  }
 }
 throw new Error(`Unsupported texture: ${image.mimeType}`);
}
const highResolution=new Set(gltf.materials.map(material=>material.pbrMetallicRoughness?.baseColorTexture?.index)
 .concat(gltf.asset.extras?.xiaomeiWinkTexture).filter(index=>index!==undefined)
 .map(index=>gltf.textures[index].source));
const images=(gltf.images??[]).map((image,index)=>{
 const [width,height]=dimensions(image);
 const size=highResolution.has(index)?2048:1024;
 assert.deepEqual([width,height],[size,size],`Texture ${index} must be ${size} × ${size}`);
 return {name:image.name??`image-${index}`,width,height,bytes:gltf.bufferViews[image.bufferView].byteLength};
});
const skinSets=new Map(Object.values(RUNNER_SKINS).map(s=>{
 const index=nodes.findIndex(n=>n.name===s.mesh);
 assert(index>=0,`Missing outfit ${s.mesh}`);
 return [s.id,subtree(index)];
}));
const allOutfits=new Set([...skinSets.values()].flatMap(group=>[...group]));
const sceneNodes=new Set((gltf.scenes?.[gltf.scene??0]?.nodes??[]).flatMap(id=>[...subtree(id)]));
const shared=[...sceneNodes].filter(id=>!allOutfits.has(id)&&nodes[id].mesh!==undefined);
assert(shared.some(id=>nodes[id].skin!==undefined),'A shared skinned body is required');
const skeleton=gltf.skins?.[nodes[shared.find(id=>nodes[id].skin!==undefined)].skin];
assert(skeleton?.joints?.length,'Missing shared skeleton');
const outfits=Object.values(RUNNER_SKINS).map(s=>{
 const own=[...skinSets.get(s.id)].filter(id=>nodes[id].mesh!==undefined);
 assert(own.length&&own.every(id=>sceneNodes.has(id)&&gltf.skins?.[nodes[id].skin]?.joints.join(',')===skeleton.joints.join(',')),`Outfit ${s.id} must bind to the shared skeleton`);
 let triangles=0;
 for(const id of [...shared,...own])for(const p of gltf.meshes[nodes[id].mesh].primitives){
  assert((p.mode??4)===4,'Use triangle-list primitives');
  const count=gltf.accessors[p.indices??p.attributes.POSITION].count;
  assert(count%3===0,'Unaligned triangle count');
  triangles+=count/3;
  if(!own.includes(id)||nodes[id].name?.startsWith('Body_Skin_Trim'))continue;
  const material=gltf.materials?.[p.material];
  const maps=[material?.pbrMetallicRoughness?.baseColorTexture,material?.normalTexture,material?.pbrMetallicRoughness?.metallicRoughnessTexture];
  if(s.effects)maps.push(material?.emissiveTexture);
  assert(maps.every(map=>gltf.textures?.[map?.index]?.source!==undefined),`Missing PBR maps for ${s.id}`);
 }
 assert(triangles<=30_000,`Outfit ${s.id} exceeds the 30,000 triangle budget`);
 return {id:s.id,triangles};
});
console.log(JSON.stringify({path,bytes:bytes.length,outfits,clips:animations.map(a=>a.name),images},null,2));

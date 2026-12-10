import * as T from 'three';

export const RUNNER_EMISSION_LAYER=6;

/** One reduced-resolution mask for the selected outfit and an additive
 * screen-space pass. The regular scene is still rendered only once. */
export class RunnerBloom{
 private readonly target=new T.WebGLRenderTarget(1,1,{minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 private readonly size=new T.Vector2();
 private readonly clear=new T.Color();
 private readonly scene=new T.Scene();
 private readonly camera=new T.Camera();
 private readonly quad=new T.PlaneGeometry(2,2);
 private readonly material=new T.ShaderMaterial({
  uniforms:{mask:{value:this.target.texture},pixel:{value:new T.Vector2()}},
  vertexShader:`varying vec2 sampleUV; void main(){sampleUV=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`uniform sampler2D mask;uniform vec2 pixel;varying vec2 sampleUV;
   void main(){
    vec3 glow=texture2D(mask,sampleUV).rgb*.23;
    for(int i=0;i<8;i++){
     float a=float(i)*.785398;
     vec2 d=vec2(cos(a),sin(a))*pixel;
     glow += texture2D(mask,sampleUV+d*2.5).rgb*.062;
     glow += texture2D(mask,sampleUV+d*5.).rgb*.034;
    }
    gl_FragColor=vec4(glow*.66,1.);
   }`,
  depthTest:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending,toneMapped:false,
 });
 constructor(){const mesh=new T.Mesh(this.quad,this.material);mesh.frustumCulled=false;this.scene.add(mesh)}
 render(renderer:T.WebGLRenderer,scene:T.Scene,camera:T.Camera,mask:(draw:()=>void)=>void){
  renderer.getDrawingBufferSize(this.size);
  const scale=Math.min(.25,480/Math.max(1,this.size.x,this.size.y));
  const width=Math.max(1,Math.round(this.size.x*scale)),height=Math.max(1,Math.round(this.size.y*scale));
  if(width!==this.target.width||height!==this.target.height)this.target.setSize(width,height);
  this.material.uniforms.pixel.value.set(1/width,1/height);
  const layers=camera.layers.mask,background=scene.background,target=renderer.getRenderTarget();
  const alpha=renderer.getClearAlpha(),autoClear=renderer.autoClear;
  renderer.getClearColor(this.clear);
  try{
   scene.background=null;camera.layers.set(RUNNER_EMISSION_LAYER);
   renderer.setRenderTarget(this.target);renderer.setClearColor(0x000000,0);renderer.autoClear=true;
   mask(()=>renderer.render(scene,camera));
   renderer.setRenderTarget(target);renderer.autoClear=false;
   renderer.render(this.scene,this.camera);
  }finally{
   camera.layers.mask=layers;scene.background=background;
   renderer.setRenderTarget(target);renderer.setClearColor(this.clear,alpha);renderer.autoClear=autoClear;
  }
 }
 dispose(){this.target.dispose();this.quad.dispose();this.material.dispose()}
}

/** WORDRAIL / 四季列车: original outdoor railway through four seasonal biomes.
 * Simulation +z points into the screen. Rendering relative to the runner keeps precision forever.
 */
import * as T from 'three';
import {entityVisible,RAIL,WIND_COIN_VARIANT,WIND_PAD_HALF,WIND_PAD_HALF_WIDTH,WIND_PAD_OFFSET,WIND_PAD_TOP,WIND_RING_HEIGHT,type Runner} from './runner';
import {GraphicsBudget,graphicsMode,type GraphicsMode} from './graphics-budget';
import {DynamicBatch,MAT,train,ramp,hurdle,bar,coin,power,rocketPack,skateboard,trackMarkings,stationSign,springSparks,windStrokes} from './world-assets/models';
import {Harbor} from './world-assets/harbor';
import {Courier} from './world-assets/courier';
import {FeatherWings} from './world-assets/feather-wings';
import {wingFrame,wakePoints} from './world-assets/runner-motion';
import {ScenicCanvas} from './world-assets/scenic-canvas';
import {type Payout,capturePayout,payoutSpring} from './world-assets/payout';
import {Payout3D} from './world-assets/payout-3d';
import {Teacher} from './world-assets/teacher';
import {TrackReel} from './world-assets/reel-3d';
import {ease,holdout,letterGlyph,poseReel,type Reel} from './world-assets/cinematics';
import {trackCue,paintBoxes} from './world-assets/gate-signs';
import {GateInk} from './world-assets/gate-signs-3d';
import {applyStoryLight,lightTree} from './world-assets/story-light';
import {SurfInk} from './world-assets/surf-3d';
import {SURF_LENS,surfDamp,surfObject,surfSidings,surfView} from './world-assets/surf-track';
import {SurfTerrain} from './world-assets/surf-terrain';
import {boardPoint,boardView,skatePose,SKATE} from './world-assets/skate-board';
import {paintFor,type BoardPaintId} from './board-shop';
import {PAD_ARROW,paintSpringPad} from './world-assets/spring-pad';
import {paintProtectionBurst} from './world-assets/protection-burst';
import {emberTrail,magmaLines} from './world-assets/hellfire-board';
import {HellfireWings} from './world-assets/hellfire-wings-3d';
import {RunnerAvatar,runnerAvatarAvailable} from './world-assets/runner-avatar';
import {RunnerBloom} from './world-assets/runner-bloom';
import type {RunnerSkin} from './world-assets/runner-skins';

export class World {
 readonly canvas:HTMLCanvasElement;
 private gl?:T.WebGLRenderer;private gpu?:WebGL2RenderingContext;private ctx?:ScenicCanvas; private scene?:T.Scene; private cam?:T.PerspectiveCamera; private env?:Harbor;
 private wings?:FeatherWings;private hero?:Courier; private teacher?:Teacher; private trackReel?:TrackReel; private gateInk?:GateInk; private objs?:DynamicBatch; private aspect=1;private width=1;private height=1;private camX=0;private level=0;
 private pitch=.16;private cameraDistance=7.35;private lateralFollow=.22;private y0=4.2;private v=new T.Vector3();private cameraLook=new T.Vector3();
 private surfInk?:SurfInk;private surfTerrain?:SurfTerrain;private spurPan=0;private spurPull=0;
 private boardGlow?:DynamicBatch;
 private hellfireWings?:HellfireWings;
 private runnerAvatar?:RunnerAvatar;
 private runnerBloom?:RunnerBloom;
 private avatarWings?:FeatherWings;
 private sharpPartyShot=false;
 private runnerSkin:RunnerSkin='courier';
 private budget:GraphicsBudget;private viewportDirty=true;private ratioDirty=true;private ratio=1;private bufferLimit=3840;
 private sizeWatcher?:ResizeObserver;
 private first=true;private tPrev=-1;private payout?:Payout;private rewardEffect?:Payout3D;
 private reduced=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):undefined;
 boardPaint:BoardPaintId='classic';
 learningMarker:'gate'|'sign'|null=null;learningZ=NaN;startSeason=0;gateVerdict:{correct:number;chosen:number}|null=null;gateOptions:readonly string[]|null=null;
 crashProgress:number|null=null;wordPartyProgress:number|null=null;missionLetters='';partyLetters='';chaseEnabled=true;
 constructor(canvas:HTMLCanvasElement,mode:GraphicsMode='auto',software=false){this.canvas=canvas;
  const phone=window.innerWidth<=900&&(window.matchMedia?.('(pointer: coarse)').matches||navigator.maxTouchPoints>0);
  this.budget=new GraphicsBudget(phone,mode);
  if(typeof ResizeObserver!=='undefined'){
   this.sizeWatcher=new ResizeObserver(()=>{this.viewportDirty=true;});this.sizeWatcher.observe(canvas);
  }
  window.addEventListener('resize',()=>{this.viewportDirty=true;});
  let gl:WebGL2RenderingContext|null=null;try{if(!software)gl=canvas.getContext('webgl2',{alpha:false,antialias:!phone,powerPreference:'high-performance',stencil:false})}catch{}
  if(!gl){this.ctx=new ScenicCanvas(canvas);this.setGraphicsMode(mode);this.resize();return}
  try{this.gl=new T.WebGLRenderer({canvas,context:gl,alpha:false,antialias:!phone,powerPreference:'high-performance',precision:'highp'});}catch(e){
   // Some GPUs expose a context but not the required extensions. Keep the input canvas, paint on a pointer-transparent sibling.
   this.useCanvas();return;
  }
  this.gpu=gl;
  canvas.addEventListener('webglcontextlost',()=>{this.useCanvas()},{once:true});
  this.bufferLimit=Math.min(3840,gl.getParameter(gl.MAX_RENDERBUFFER_SIZE)||3840);
  this.gl.outputColorSpace=T.SRGBColorSpace;this.gl.toneMapping=T.NoToneMapping;
  this.gl.setClearColor(0xc9e0ce);this.scene=new T.Scene();this.scene.fog=new T.Fog(0xc5e0d2,42,147);
  // The camera stays more than a metre from playable objects, even on
  // roof jumps. A nearer-than-needed .12 clip wastes distant depth precision.
  this.cam=new T.PerspectiveCamera(60,1,.60,210);
  const ambient=new T.HemisphereLight(0xd4edff,0xb19b8a,1.38);this.scene.add(ambient);
  const sunlight=new T.DirectionalLight(0xffe8be,2.22);sunlight.position.set(-26,38,30);this.scene.add(sunlight);
  const skyfill=new T.DirectionalLight(0xb8d8ff,.46);skyfill.position.set(34,24,-35);this.scene.add(skyfill);
  this.env=new Harbor(this.scene,sunlight,ambient);this.hero=new Courier(this.scene);this.rewardEffect=new Payout3D(this.scene);this.teacher=new Teacher(this.scene);this.trackReel=new TrackReel(this.scene);this.gateInk=new GateInk(this.scene);
  // Subject shaders differ from the broad scenery grade. Stable compile
  // keys keep the instanced foreground and terrain shading reusable.
  const foreground=MAT.clone();applyStoryLight(foreground,true);
  this.wings=new FeatherWings(this.hero.torso);
  if(runnerAvatarAvailable)void RunnerAvatar.load().then(avatar=>{
   if(!avatar)return;
   if(!this.scene){avatar.dispose();return}
   this.runnerAvatar=avatar;avatar.select(this.runnerSkin);
   this.avatarWings=new FeatherWings(avatar.featherMount);
   this.scene.add(avatar.anchor);
  }).catch(error=>console.warn('Runner asset could not be loaded',error));
  lightTree(this.hero.root,true);
  for(const cell of this.env.groups)lightTree(cell);
  lightTree(this.scene);
  const moving=new T.Group();this.scene.add(moving);this.objs=new DynamicBatch(moving,foreground);
  this.boardGlow=new DynamicBatch(moving,new T.MeshBasicMaterial({transparent:true,opacity:.68,blending:T.AdditiveBlending,depthWrite:false}),64);
  this.hellfireWings=new HellfireWings(this.scene);
  this.surfInk=new SurfInk(this.scene,this.objs);this.surfTerrain=new SurfTerrain();this.resize();
 }
 /** Rendering is only a view: swap backends without rebuilding Runner. */
 useCanvas(){
  if(this.ctx)return false;
  const spare=document.createElement('canvas');spare.dataset.graphicsFallback='';
  spare.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0';
  spare.setAttribute('aria-hidden','true');
  const fallback=new ScenicCanvas(spare);
  this.canvas.insertAdjacentElement('afterend',spare);
  this.ctx=fallback;
  this.runnerAvatar?.dispose();this.runnerAvatar=undefined;this.avatarWings=undefined;
  this.runnerBloom?.dispose();this.runnerBloom=undefined;
  try{this.gl?.dispose()}catch{/* Context already gone. */}
  this.gl=undefined;this.gpu=undefined;this.scene=undefined;this.cam=undefined;this.env=undefined;
  this.objs=undefined;this.boardGlow=undefined;this.hellfireWings=undefined;this.hero=undefined;this.wings=undefined;this.teacher=undefined;
  this.trackReel=undefined;this.gateInk=undefined;this.rewardEffect=undefined;this.surfInk=undefined;this.surfTerrain=undefined;
  this.ratio=0;this.refresh();
  return true;
 }
 refresh(){
  this.viewportDirty=this.ratioDirty=true;
  if(this.gpu?.isContextLost())this.useCanvas();
 }
 get needsResize(){return this.viewportDirty||this.ratioDirty}
 get renderScale(){return this.ratio}
 get hasRunnerAvatar(){return !!this.runnerAvatar}
 setGraphicsMode(mode:GraphicsMode){this.budget.setMode(graphicsMode(mode,!this.ctx));this.ratioDirty=true;}
 setRunnerSkin(skin:RunnerSkin){this.runnerSkin=skin;this.runnerAvatar?.select(skin)}
 observeFrame(ms:number){if(this.budget.sample(ms))this.ratioDirty=true;}
 get backend(){return this.ctx?'canvas':'webgl2'}
 get teacherOnScreen(){return this.ctx?.teacherOnScreen??this.teacher?.onScreen??false}
 get teacherX(){return this.ctx?.teacherX??this.teacher?.trackX??null}
 reset(){this.first=true;this.tPrev=-1;this.camX=0;this.level=0;this.spurPan=this.spurPull=0;this.payout=undefined;this.learningMarker=null;this.learningZ=NaN;this.gateVerdict=null;this.gateOptions=null;this.crashProgress=this.wordPartyProgress=null;this.partyLetters=this.missionLetters='';this.teacher?.reset();this.ctx?.reset();this.hero?.reset();this.surfTerrain?.reset()}
 reward(r:Runner,streak=1){this.payout=capturePayout(r,streak)}
 private resize(){
  if(!this.needsResize)return;
  const measure=this.viewportDirty;
  this.viewportDirty=this.ratioDirty=false;
  const w=measure?(this.canvas.clientWidth||window.innerWidth):this.width,h=measure?(this.canvas.clientHeight||window.innerHeight):this.height;
  const normalRatio=Math.min(this.budget.ratio(window.devicePixelRatio,w,h,this.bufferLimit),this.ctx?(this.budget.mobile?1.16:1.5):Infinity);
  const closeRatio=this.sharpPartyShot&&this.budget.mode!=='smooth'
   ?Math.min(Math.max(1.60,window.devicePixelRatio),2.5,this.bufferLimit/Math.max(w,h),Math.sqrt(2_200_000/(w*h))):0;
  const ratio=Math.max(normalRatio,closeRatio),dimensionsChanged=w!==this.width||h!==this.height;
  if(!dimensionsChanged&&ratio===this.ratio)return;
  this.width=w;this.height=h;this.aspect=w/h;this.ratio=ratio;
  if(this.ctx){this.ctx.resize(w,h,ratio);return}
  const gl=this.gl!,c=this.cam!;gl.setDrawingBufferSize(w,h,ratio);
  if(!dimensionsChanged)return;
  // Ensure three running lanes remain in frame at the player's feet even on tall portrait screens.
  const portrait=T.MathUtils.clamp((.77-this.aspect)/.286,0,1);
  const tv=Math.max(Math.tan(55*Math.PI/360),Math.min(1.35,(.487+.020*portrait)/Math.max(.31,this.aspect)));
  c.fov=T.MathUtils.radToDeg(2*Math.atan(tv));c.aspect=this.aspect;c.updateProjectionMatrix();
  this.pitch=Math.atan(tv*(.24-.052*portrait));this.cameraDistance=7.38-2.48*portrait+Math.max(0,.42-this.aspect)*3.3;
  this.lateralFollow=.22+.13*portrait;
  this.y0=this.cameraDistance*Math.tan(this.pitch+Math.atan(tv*.56));
 }
 render(r:Runner,dt:number){
  const reduced=this.reduced?.matches??false,locked=this.learningMarker==='gate'&&!this.gateVerdict;
  const reel:Reel={crash:this.crashProgress,caught:r.dead&&r.lastHit==='caught',party:locked||this.crashProgress!==null?null:this.wordPartyProgress,letters:this.missionLetters,word:this.partyLetters,chase:this.chaseEnabled};
  const partyTime=reel.party!==null&&this.runnerAvatar&&!reduced?reel.party:-1;
  // Let the player see the whole salute before moving in for the wink.
  const saluteShot=ease(.17,.32,partyTime)*holdout(.70,.90,partyTime);
  const closeShot=ease(.415,.525,partyTime)*holdout(.635,.765,partyTime);
  const sharp=reel.party!==null&&!!this.runnerAvatar&&reel.party>.22&&reel.party<.90;
  if(sharp!==this.sharpPartyShot){this.sharpPartyShot=sharp;this.ratioDirty=true}
  this.resize();
  if(this.ctx){this.ctx.boardPaint=this.boardPaint;this.ctx.render(r,this.learningMarker,this.learningZ,this.payout,reduced,this.startSeason,this.gateVerdict,reel,this.gateOptions);return}
  // Use the same roof/ramp contact as physics and Canvas, without rescanning
  // all entities or independently rounding the supported roof width.
  const sc=this.scene!,c=this.cam!,draw=this.objs!,g=r.surfaceY;const step=this.tPrev===r.elapsed?0:Math.max(0,Math.min(.07,dt));this.tPrev=r.elapsed;
  const surf=surfView(r,reduced);
  if(this.first){this.camX=r.x*this.lateralFollow+surf.pan;this.level=g*.67;this.spurPan=surf.pan;this.spurPull=surf.extra;this.first=false}
  this.spurPan=surfDamp(this.spurPan,surf.pan,9.8,step);
  this.spurPull=surfDamp(this.spurPull,surf.extra,reduced?22:6.7,step);
  this.camX=T.MathUtils.damp(this.camX,r.x*this.lateralFollow,5.8,step);
  const shift=Math.max(this.spurPan,surf.minimum),cameraX=this.camX+shift;
  const cameraHeight=Math.max(g*.66,r.rocketCamera?r.y*.82:0);
  this.level=T.MathUtils.damp(this.level,cameraHeight,r.rocketCamera?7:cameraHeight>this.level?3.8:3.2,step);
  const spring=this.payout?payoutSpring(r.elapsed-this.payout.at,reduced):0;
  c.position.set(cameraX,this.y0+this.level+.035*spring+this.spurPull*SURF_LENS.lift,this.cameraDistance-.14*spring+this.spurPull*SURF_LENS.back);
  this.cameraLook.set(this.camX*.46+shift*(.46+surf.aim*SURF_LENS.look),c.position.y-20*Math.tan(this.pitch),c.position.z-20);
  const party=reel.party!==null&&this.runnerAvatar?poseReel(r,reel,reduced):null;
  const zoom=1+saluteShot*.13+closeShot*.39;
  if(c.zoom!==zoom){c.zoom=zoom;c.updateProjectionMatrix()}
  if(party&&saluteShot>0){
   // Stage one keeps the overhead hand and both feet in the portrait view.
   // Bring the chase look target to a similar distance before blending it.
   this.cameraLook.sub(c.position).normalize().multiplyScalar(3.20).add(c.position);
   c.position.lerp(this.v.set(party.x+.025,party.y+1.41,party.z+3.35),saluteShot);
   this.cameraLook.lerp(this.v.set(party.x-.02,party.y+1.18,party.z+.08),saluteShot);
   // Stage two leaves the word ribbon clear while showing the wink.
   if(closeShot>0){
    c.position.lerp(this.v.set(party.x+.06,party.y+1.82,party.z+1.42),closeShot);
    this.cameraLook.lerp(this.v.set(party.x-.018,party.y+1.735,party.z+.08),closeShot);
   }
  }
  c.lookAt(this.cameraLook);c.updateMatrixWorld();
  this.env!.tick(r.z,r.elapsed,c,this.startSeason);
  this.surfTerrain!.update(this.env!.groups,r);
  const hero=this.hero!,fx=this.trackReel!;
  const board=reel.crash===null&&reel.party===null?boardView(r,reduced):null;
  hero.root.scale.setScalar(1);hero.root.rotation.x=hero.root.rotation.y=0;hero.tumble.position.y=0;
  hero.tick(r,step,g,reduced);
  if(reel.crash===null&&reel.party===null&&(board||r.crouchProgress!==null)){
   const pose=skatePose(r,reduced);
   const height=(board?SKATE.top:0)+pose.hip-.96;
   const root=board?boardPoint(board,0,height,0):{x:r.x,y:r.y+height,z:0};
   hero.root.position.set(root.x,root.y,-root.z);
   hero.root.rotation.x=board?.pitch??0;
   // Bank the shoulders, not the soles, so an edge change does not unplant
   // the far foot from the top of the deck.
   hero.root.rotation.z=board?0:-pose.turn*(.096-pose.duck*.043);
   hero.tumble.rotation.x=0;
   hero.body.position.set(0,0,-pose.forward);hero.body.rotation.x=0;hero.body.scale.setScalar(1);
   hero.torso.rotation.set(pose.lean,-.09+pose.turn*.15,pose.turn*.10);
   hero.head.rotation.set(.115-pose.lean*.48-(board?.pitch??0)*.44,pose.turn*.07,0);
   for(let i=0;i<2;i++){
    const side=i?1:-1,f=pose.legs[i],d=pose.duck;
    hero.thigh[i].rotation.x=f.thigh;hero.shin[i].rotation.x=f.shin;hero.sock[i].rotation.x=f.foot;
    hero.upper[i].rotation.x=(i?-.26:-.34)+(i?-.18:.20)*d+pose.turn*side*.12+(i?-.35:.29)*pose.pop;
    hero.upper[i].rotation.z=side*(.49-.24*d+.20*pose.pop+.08*pose.catch);
    hero.fore[i].rotation.x=.58+.34*d+.16*pose.catch;
   }
  }
  if(r.featherGliding&&!r.sliding&&r.rollProgress===null&&reel.crash===null&&reel.party===null){
   hero.torso.rotation.x=-.15;
   for(let i=0;i<2;i++){
    const side=i?1:-1;
    hero.upper[i].rotation.x=i?-.20:-.35;hero.upper[i].rotation.z=side*(reduced?.67:.86);
    hero.fore[i].rotation.x=.36;
    if(!board){
     hero.thigh[i].rotation.x=i?.34:.49;
     hero.shin[i].rotation.x=i?.63:.78;
     hero.sock[i].rotation.x=-.15;
    }
   }
  }
  const wings=wingFrame(r,reduced,reel.crash!==null||reel.party!==null);
  if(wings&&!r.grounded&&!r.sliding&&!r.featherGliding){
   hero.upper[0].rotation.z=-.32-.40*wings.open;
   hero.upper[1].rotation.z=.32+.40*wings.open;
  }
  this.wings!.pose(wings,hero.bank);
  fx.apply(hero,r,reel,reduced);
  const avatar=this.runnerAvatar;
  hero.root.visible=!avatar;
  if(avatar){
   const anchor=avatar.anchor,p=board?boardPoint(board,0,SKATE.top,0):null;
   anchor.position.copy(hero.root.position);
   if(p)anchor.position.set(p.x,p.y,-p.z);
   else if(party)anchor.position.y=party.y;
   else if(reel.crash===null)anchor.position.y=r.y;
   anchor.rotation.copy(hero.root.rotation);
   const supported=r.grounded||!!r.surf?.route;
   avatar.tick(reel.party===null?step:Math.min(.07,dt*5),{idle:!reel.chase,celebration:reel.party??undefined,hit:r.dead||reel.crash!==null||r.elapsed-r.lastHitTime<.24,sliding:r.sliding,rollProgress:r.rollProgress,
    grounded:supported,landing:supported&&!avatar.landedLastFrame,speed:r.speed,riding:!!board,flying:r.rocketing,
    laneVelocity:((r.targetLane-1)*RAIL.lane-r.x)*7,
    detail:reduced?0:this.budget.particleQuality});
   this.avatarWings?.pose(wings,hero.bank);
  }
  // Chase is independent of the question. Keep blocking only the
  // separate staged celebrations and standard crash animation.
  this.teacher?.tick(r,(reel.crash!==null&&!reel.caught)||reel.party!==null,reel.chase,reduced);
  const spurs=this.surfInk!;
  draw.begin();fx.begin();spurs.begin();
  const glow=this.boardGlow!;glow.begin();
  this.hellfireWings!.pose(this.boardPaint==='hellfire'?board:null,r.elapsed,!reduced&&this.budget.particleQuality>0);
  if(r.rocketing&&reel.crash===null&&reel.party===null)rocketPack(draw,r.x,r.y,r.elapsed,reduced);
  if(board){
   const paint=paintFor(this.boardPaint);
   skateboard(draw,board.x,board.z,board.y,board.pitch,paint);
   if(paint.effect==='hellfire'){
    const quality=reduced?0:this.budget.particleQuality;
    magmaLines(board,r.elapsed,quality>0,(ink,x,y,z,bx,by,bz,w)=>draw.beam(ink,x,y,z,bx,by,bz,w,w*.4));
    emberTrail(board,r.elapsed,quality,(ink,x,y,z,bx,by,bz,w)=>glow.beam(ink,x,y,z,bx,by,bz,w),
     (ink,x,y,z,w,h)=>glow.add('gem',ink,x,y,z,w,h,w));
   }
  }
  glow.end();
  if(wings&&!locked)wakePoints(wings,r.x,r.y,r.speed,(ax,ay,az,bx,by,bz,width,ink)=>draw.beam(ink,ax,ay,az,bx,by,bz,width));
  surfSidings(spurs,r);for(const e of r.entities){
   if(!entityVisible(e,r.z))continue;
   if(e.surf){const z=e.z-r.z,L=e.length??1;if(z+L*.5>=-9&&z-L*.5<=136)surfObject(spurs,e,z,r.elapsed,reduced,cameraX,r.surf);continue}
   const z=e.z-r.z, L=e.length??1;if(z+L*.5<-3.7||z-L*.5>136)continue;
   switch(e.kind){case 'train':train(draw,e.x,z,e.y,L,e.variant??0,!!e.incoming,e.rampEnd);
    if(e.incoming)fx.headlight(e.x,z-L*.5,e.y,r.z>=e.incoming.start);
    break;
   case 'ramp':ramp(draw,e.x,z,e.y,L,e.variant===2);break;
   case 'hurdle':
    if(e.variant===8){
     draw.add('box',0x1a9f98,e.x,.09,z-6,1.86,.16,2);
     draw.add('box',0xffdf83,e.x,.18,z-6,1.25,.04,.28);
     draw.add('box',0x1a9f98,e.x,.04,z-3,.12,.07,5);
     draw.add('box',0x1a9f98,e.x,.90,z,1.8,.12,.24);
    }else if(e.variant===9){
     const padZ=z-WIND_PAD_OFFSET;
     const beam=(color:number,x1:number,y1:number,z1:number,x2:number,y2:number,z2:number,width:number)=>draw.beam(color,x1,y1,z1,x2,y2,z2,width);
     if(padZ>-WIND_PAD_HALF-4){
      const age=r.ringPadId===e.id?r.elapsed-r.ringPadBounceAt:Infinity;
      paintSpringPad((x,y,z,w,h,l,front,top)=>{
       draw.add('box',front,x,y+h*.47,z,w,h*.94,l);
       draw.add('box',top,x,y+h*.959,z,w*.999,h*.082,l*.999);
      },(color,x1,y1,z1,x2,y2,z2,width)=>{
       if(color===PAD_ARROW)draw.add('box',color,(x1+x2)*.5,y1,(z1+z2)*.5,width,.004,Math.hypot(x2-x1,z2-z1),0,Math.atan2(x2-x1,z1-z2));
       else beam(color,x1,y1,z1,x2,y2,z2,width);
      },e.x,padZ,WIND_PAD_HALF,WIND_PAD_HALF_WIDTH,WIND_PAD_TOP,age,reduced);
     }
     windStrokes(e.x,z,WIND_RING_HEIGHT,e.windState,beam);
    }
    hurdle(draw,e.x,z,e.y);break;case 'bar':bar(draw,e.x,z,e.y);break;
   case 'coin':coin(draw,e.x,z,e.y+(e.variant===WIND_COIN_VARIANT||reduced?0:.055*Math.sin(r.elapsed*3.1+e.id)),reduced?0:r.elapsed);break;
   case 'power':power(draw,e.x,z,e.y,e.variant??0,r.elapsed);break;
   case 'letter':fx.pickup(letterGlyph(reel.letters,e.variant??0),e.x,e.y,z,r.elapsed);break;
   }
  }
  const zz=this.learningZ-r.z,open=this.learningMarker==='gate'&&zz>=-3&&zz<136;
  const cue=open?trackCue(zz):null;
  if(cue)trackMarkings(draw,cue,r.rocketGateHeight);
  else if(this.learningMarker==='sign'&&zz>-3&&zz<136)stationSign(draw,zz);
  this.gateInk!.render(cue,this.gateOptions,this.gateVerdict,r.rocketGateHeight);
  if(!reduced&&reel.crash===null&&reel.party===null)springSparks(draw,r.x,r.y,r.elapsed-r.springBoostAt);
  paintProtectionBurst(r,reduced,(ink,a,b,c,d,e,f,width)=>draw.beam(ink,a,b,c,d,e,f,width));
  draw.end();spurs.end();fx.finish(reel,r,reduced);this.rewardEffect?.render(this.payout,r,reduced);this.gl!.render(sc,c);
  if(avatar?.bloomEnabled){
   this.runnerBloom??=new RunnerBloom();
   this.runnerBloom.render(this.gl!,sc,c,draw=>avatar.drawEmission(draw));
  }
 }
 /** Geometry snapshot for viewport tests, not a drawing path. */
 gateLayout(r:Runner){
  if(this.learningMarker!=='gate'||!this.gateOptions||!Number.isFinite(this.learningZ))return null;
  const physical=this.learningZ-r.z;if(physical< -3||physical>136)return null;
  const rect=this.canvas.getBoundingClientRect();
  const cue=trackCue(physical);
  const altitude=r.rocketGateHeight;
  const project=(x:number,y:number,z:number)=>{
   if(this.ctx)return this.ctx.p(x,y+altitude,z);
   this.v.set(x,y+altitude,-z).project(this.cam!);return {x:(1+this.v.x)*rect.width*.5,y:(1-this.v.y)*rect.height*.5};
  };
  return {depth:cue.depth,physical,altitude,span:cue.span,mode:'rails' as const,options:[...this.gateOptions],...paintBoxes(project,cue)};
 }
}

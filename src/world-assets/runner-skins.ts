export const RUNNER_CLIPS=['idle','run','jump','land','slide','hit','ride','fly','cheer'] as const;
export type RunnerClip=typeof RUNNER_CLIPS[number];

export const RUNNER_SKINS={
 courier:{id:'courier',name:'小美 · CUSP 原版',mesh:'Outfit_Courier',textures:'Xiaomei-Original',rarity:'普通',effects:null},
 aurora:{id:'aurora',name:'小美 · 极光',mesh:'Outfit_Aurora',textures:'Xiaomei-Aurora',rarity:'稀有',
  effects:{rim:0x50d6ee,flowSpeed:1.9,intensity:.48,spectrum:0,particles:0,bloom:false}},
 nova:{id:'nova',name:'小美 · 虹焰',mesh:'Outfit_Nova',textures:'Xiaomei-Nova',rarity:'传说',
  effects:{rim:0xff8c5a,flowSpeed:2.6,intensity:.76,spectrum:.78,particles:28,bloom:true}},
} as const;
export type RunnerSkin=keyof typeof RUNNER_SKINS;
export function runnerSkin(value:unknown):RunnerSkin{
 return typeof value==='string'&&Object.hasOwn(RUNNER_SKINS,value)?value as RunnerSkin:'courier';
}

export function runnerClip(frame:{idle:boolean;hit:boolean;sliding:boolean;grounded:boolean;landing:boolean;riding?:boolean;flying?:boolean;celebration?:number}):RunnerClip{
 if(frame.celebration!==undefined)return 'cheer';
 if(frame.hit)return 'hit';
 if(frame.idle)return 'idle';
 if(frame.flying)return 'fly';
 if(frame.sliding)return 'slide';
 if(frame.riding)return 'ride';
 if(!frame.grounded)return 'jump';
 return frame.landing?'land':'run';
}

export const RUNNER_CLIPS=['idle','run','jump','land','slide','hit'] as const;
export type RunnerClip=typeof RUNNER_CLIPS[number];

export const RUNNER_SKINS={
 courier:{id:'courier',name:'晨线信使',mesh:'Outfit_Courier',textures:'Courier',rarity:'普通',effects:null},
 aurora:{id:'aurora',name:'极光巡线员',mesh:'Outfit_Aurora',textures:'Aurora',rarity:'稀有',
  effects:{rim:0x50d6ee,flowSpeed:1.9,intensity:.48,spectrum:0,particles:0,bloom:false}},
 nova:{id:'nova',name:'星火列车长',mesh:'Outfit_Nova',textures:'Nova',rarity:'传说',
  effects:{rim:0xff8c5a,flowSpeed:2.6,intensity:.76,spectrum:.78,particles:28,bloom:true}},
} as const;
export type RunnerSkin=keyof typeof RUNNER_SKINS;
export function runnerSkin(value:unknown):RunnerSkin{
 return typeof value==='string'&&Object.hasOwn(RUNNER_SKINS,value)?value as RunnerSkin:'courier';
}

export function runnerClip(frame:{idle:boolean;hit:boolean;sliding:boolean;grounded:boolean;landing:boolean}):RunnerClip{
 if(frame.hit)return 'hit';
 if(frame.idle)return 'idle';
 if(frame.sliding)return 'slide';
 if(!frame.grounded)return 'jump';
 return frame.landing?'land':'run';
}

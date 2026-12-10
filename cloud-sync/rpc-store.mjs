import {ApiError} from './api.mjs';
export function rpcStore(call){
 return {
  async limit(key,bucket,max,retry){if(!await call('limit',{key,bucket,max}))throw new ApiError(429,'rate_limited',retry);},
  challenge:(id,providerId,existing,expires,email)=>call('challenge',{id,providerId,existing,expires,email}),
  tryChallenge:(id,now)=>call('tryChallenge',{id,now}),
  consumeChallenge:id=>call('consumeChallenge',{id}),
  createSession:(owner,id,hash,expires)=>call('createSession',{owner,id,hash,expires}),
  active:(owner,id,now)=>call('active',{owner,id,now}),
  rotate:(owner,id,oldHash,next,now)=>call('rotate',{owner,id,oldHash,next,now}),
  revoke:(owner,id)=>call('revoke',{owner,id}),
  pull:(owner,cursor)=>call('pull',{owner,cursor}),
  push:(owner,changes)=>call('push',{owner,changes}),
  accountState:(owner,command)=>call('accountState',{owner,command}),
  leaderboard:(owner,command)=>call('leaderboard',{owner,command}),
 };
}

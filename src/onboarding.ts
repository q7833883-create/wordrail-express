/** A short optional first-drive only. The normal and surf routes keep their
 * geometry and speed curve after the ramp-up. Distances are in metres. */
export const FIRST_DRIVE={
 startSpeed:8.8,learningSpeed:10.2,moveEnd:21,jumpCenter:37,jumpEnd:49,
 firstGate:61,glance:10,choices:43,feedback:11,rest:27,firstPickup:12,blendOut:44,
} as const;
export const firstGateLine=FIRST_DRIVE.firstGate+FIRST_DRIVE.glance+FIRST_DRIVE.choices;
export const firstGateEnd=firstGateLine+FIRST_DRIVE.feedback;
export const firstDriveEnd=firstGateEnd+FIRST_DRIVE.rest;
const ease=(x:number)=>{const t=Math.min(1,Math.max(0,x));return t*t*(3-2*t)};
export function firstDrivePace(distance:number,normal:number){
 const warm=FIRST_DRIVE.startSpeed+(FIRST_DRIVE.learningSpeed-FIRST_DRIVE.startSpeed)*ease(distance/FIRST_DRIVE.firstGate);
 return warm+(normal-warm)*ease((distance-firstGateEnd)/FIRST_DRIVE.blendOut);
}
export type GuideCue='move'|'jump'|'answer'|null;
export function firstDriveCue(z:number):GuideCue{
 if(z<FIRST_DRIVE.moveEnd)return 'move';
 if(z<FIRST_DRIVE.jumpEnd)return 'jump';
 if(z>=FIRST_DRIVE.firstGate&&z<firstGateLine)return 'answer';
 return null;
}

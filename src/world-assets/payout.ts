/** Shared reward choreography for both rendering backends. Coordinates use the
 * runner's forward-positive Z and this animation cannot run without an award. */
import type {Runner} from '../runner';
type Pose=Pick<Runner,'x'|'y'|'z'|'elapsed'>;
export type Payout={at:number;x:number;y:number;z:number;tier:number};
type Vec={x:number;y:number;z:number};
type Painter={
 arc:(a:Vec,b:Vec,width:number)=>void;
 spark:(p:Vec,size:number,spin:number,token:boolean)=>void;
};
const PI=Math.PI, GOLDEN_ANGLE=2.399963229728653;
const clamp=(n:number)=>Math.min(1,Math.max(0,n));
const eased=(n:number)=>1-Math.pow(1-clamp(n),3);
const local=(n:number)=>Math.min(4.19,Math.max(-4.19,n));
export const payoutDuration=1.02;
export const capturePayout=(r:Pose,streak:number):Payout=>({
 at:r.elapsed,x:r.x,y:r.y,z:r.z,tier:Math.min(6,Math.max(1,Number.isFinite(streak)?Math.floor(streak):1))
});
export function payoutAlpha(age:number,reduced:boolean){
 if(age<0||age>=payoutDuration)return 0;
 return reduced?.76*(1-clamp((age-.43)/.29)):(.76+.24*clamp(age/.045))*(1-clamp((age-.63)/.39));
}
export function payoutSpring(age:number,reduced:boolean){
 if(reduced||age<=0||age>.49)return 0;
 const n=age/.49;return 1.96*Math.sin(PI*n)*Math.exp(-1.9*n);
}
export function paintPayout(award:Payout,r:Pose,reduced:boolean,p:Painter){
 const age=r.elapsed-award.at;
 if(payoutAlpha(age,reduced)<=0)return;
 const aX=award.x+(r.x-award.x)*clamp(age*5);
 // Each ribbon is an open pair of arcs. The middle of the running lane,
 // where the next obstacle will appear, stays clear.
 function ribbon(x:number,y:number,z:number,rx:number,rz:number,h:number,width:number){
  for(const side of [-1,1]){
   let prev:Vec|undefined;
   for(let j=0;j<=9;j++){
    const u=j/9, q=.39+u*2.22;
    const next={x:local(x+side*rx*Math.sin(q)),y:y+h*Math.sin(u*PI),z:z+rz*Math.cos(q)};
    if(prev)p.arc(prev,next,width*(.32+.68*Math.sin((j-.5)*PI/9)));prev=next;
   }
  }
 }
 if(reduced){ribbon(aX,r.y+.115,.22,.95,.92,.012,.062);return}
 // Impact at the gate plane. Let it fall behind the runner rather than
 // sticking a flash over the HUD. It never exists during question approach.
 if(age<.28){
  const t=eased(age/.28), z=award.z-r.z;
  ribbon(award.x,Math.min(award.y,.28)+.16,z,.68+.79*t,.46+.68*t,.19*(1-t),.11*(1-t)+.025);
 }
 // A trailing arc follows the avatar briefly as the prize fans up.
 if(age<.64){
  const t=eased(age/.50), yy=r.y+.23+.16*Math.sin(t*PI);
  ribbon(aX,yy,.53+.44*t,.56+.87*t,1.00+.86*t,.13+.26*t,.092*(1-clamp((age-.31)/.33))+.017);
  if(award.tier>=3&&age>.08&&age<.49){const e=eased((age-.08)/.41);
   ribbon(aX,r.y+.12,.32,.42+.78*e,.66+1.05*e,.065,.051*(1-e)+.01);
  }
 }
 // Larger tokens first, smaller glints on the trailing stream. Each token rises
 // and visibly reels in to the runner, as opposed to looking like a pickup to chase.
 const count=12+3*award.tier;
 for(let i=0;i<count;i++){
  const token=i%5<2, angle=i*GOLDEN_ANGLE, wing=i%2?1:-1;
  const start=.016+(i%5)*.022+Math.floor(i/10)*.018,life=.57+(i%6)*.032;
  const t=(age-start)/life;if(t<0||t>1)continue;
  const spread=Math.sin(PI*(.11+.89*t)), pull=eased((t-.58)/.42);
  const x=aX+wing*(.30+(i%8)*.122)*spread+Math.sin(angle)*.12*Math.sin(t*PI);
  const y=r.y+.77+(.57+(i%7)*.121)*spread-.37*pull;
  const z=.42+(.70+Math.cos(angle)*.55)*spread-1.03*pull;
  const grow=.61+.39*eased(t*5), shrink=1-.88*pull;
  p.spark({x:local(x),y,z},(token?.187+(i%4)*.020:.087+(i%5)*.018)*grow*shrink,Math.sin(angle+t*9.2)*.97,token);
 }
}

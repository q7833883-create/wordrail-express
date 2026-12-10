import {accountClient,accountEnabled,saveRequest,SyncError} from './cloud-account';

type Place={nickname:string;score:number;rank:number;mine:boolean};
type Ranking={leaders:Place[];nickname:string|null;listed:boolean;score:number;rank:number|null};
type Command={action:'read'|'hide'}|{action:'publish';nickname:string};
const number=(n:number)=>n.toLocaleString('zh-CN');

export function showLeaderboard(screen:HTMLElement,leave:()=>void,login:()=>void,flush:()=>Promise<void>|undefined){
 screen.innerHTML=`<section class="panel leaderboard" aria-labelledby="leaderboard-title">
  <header class="shop-heading"><button class="notice-close" data-back>返回站台</button><h2 id="leaderboard-title">排行榜</h2><button class="notice-close" data-refresh>刷新</button></header>
  <p class="leaderboard-caption">按正确率折算后的单局最高分排名</p>
  <p role="status" data-status></p>
  <section data-profile hidden aria-label="我的排名">
   <p data-place></p>
   <button class="notice-close" data-edit hidden>修改昵称</button>
   <form><label>榜单昵称<input name="nickname" maxlength="32" autocomplete="off" required></label>
   <button class="notice-close" data-publish>公开上榜</button><button type="button" class="notice-close" data-hide hidden>退出榜单</button></form>
  </section>
  <ol data-ranks></ol>
  <button class="notice-close" data-login hidden>邮箱登录</button>
 </section>`;
 const panel=screen.querySelector<HTMLElement>('.leaderboard')!;
 const field=<T extends HTMLElement>(name:string)=>panel.querySelector<T>('[data-'+name+']')!;
 const profile=field('profile'), status=field('status'), ranks=field('ranks'), place=field('place');
 const input=panel.querySelector<HTMLInputElement>('input')!, form=panel.querySelector<HTMLFormElement>('form')!;
 const refresh=field<HTMLButtonElement>('refresh'), publish=field<HTMLButtonElement>('publish'), hide=field<HTMLButtonElement>('hide');
 const edit=field<HTMLButtonElement>('edit');
 const loginButton=field<HTMLButtonElement>('login');
 let busy=false;
 const guest=()=>{
  status.textContent=accountEnabled?'登录后可查看榜单和选择上榜。':'此构建未启用在线排行榜。';
  refresh.hidden=true;loginButton.hidden=!accountEnabled;profile.hidden=true;ranks.replaceChildren();
 };
 async function request(command:Command){
  if(busy)return;
  busy=true;refresh.disabled=publish.disabled=hide.disabled=true;
  status.textContent='正在载入…';
  try{
   const account=await accountClient.current();
   if(!account){guest();return}
   await flush();
   const {leaderboard}=await saveRequest<{leaderboard:Ranking}>(account.id,'/v1/save',{leaderboard:{...command,metric:'score'}});
   if(!panel.isConnected)return;
   profile.hidden=false;
   hide.hidden=!leaderboard.listed;
   form.hidden=leaderboard.listed;
   edit.hidden=!leaderboard.listed;
   publish.textContent=leaderboard.listed?'保存昵称':'公开上榜';
   input.value=leaderboard.nickname??'';
   place.textContent=leaderboard.rank===null?(leaderboard.score>0?`我的最高分 ${number(leaderboard.score)} 分`:'完成一局答题后记录最高分'):
    `我的排名第 ${number(leaderboard.rank)} · ${number(leaderboard.score)} 分`;
   ranks.replaceChildren(...leaderboard.leaders.map(entry=>{
    const li=document.createElement('li');
    const rank=document.createElement('span'),label=document.createElement('strong'),score=document.createElement('span');
    rank.textContent=String(entry.rank);
    label.textContent=entry.nickname+(entry.mine?'（我）':'');
    score.textContent=number(entry.score)+' 分';
    li.dataset.mine=String(entry.mine);
    li.append(rank,label,score);
    return li;
   }));
   status.textContent=command.action==='hide'?'已退出榜单。':leaderboard.leaders.length?'':'榜单暂无成绩。';
  }catch(e){
   if(e instanceof SyncError&&e.status===401){guest();return}
   status.textContent=e instanceof SyncError&&e.status===400?
    '昵称需为 2–16 个字，可用字母、数字、空格、短横线和下划线。':'暂时无法加载，请联网后刷新。';
  }finally{busy=false;refresh.disabled=publish.disabled=hide.disabled=false}
 }
 field<HTMLButtonElement>('back').onclick=leave;
 loginButton.onclick=login;
 refresh.onclick=()=>void request({action:'read'});
 edit.onclick=()=>{form.hidden=false;edit.hidden=true;input.focus()};
 hide.onclick=()=>void request({action:'hide'});
 form.onsubmit=e=>{e.preventDefault();void request({action:'publish',nickname:input.value})};
 void request({action:'read'});
}

import {SyncError,type Account,type AccountClient,type VerifyCode} from './cloud-account';

const emailIsValid = (s: string) => s.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(s);
export function openAccount(trigger: HTMLButtonElement, client: AccountClient, github: boolean, onClose?: () => void) {
 if (document.getElementById('account-dialog')) return;
 const dlg = document.createElement('dialog');
 dlg.id = 'account-dialog';
 dlg.className = 'card-queue-dialog account-dialog';
 dlg.setAttribute('aria-labelledby','account-title');
 dlg.innerHTML = `<header><h3 id="account-title">账号</h3><form method="dialog"><button aria-label="关闭账号" autofocus>关闭</button></form></header>
 <p>登录可选，不登录也能背词和跑酷。</p>
 <p role="status" aria-live="polite">正在查看登录状态…</p>
 <div class="account-profile" hidden><p data-account-label></p>
  <form class="account-form account-nickname" ${client.nickname?'':'hidden'}>
   <label>昵称<input name="nickname" maxlength="32" autocomplete="off" required></label>
   <button type="submit" data-save-nickname>保存昵称</button>
  </form><button data-sign-out>退出登录</button></div>
 <form class="account-form" hidden>
  <label>邮箱<input type="email" autocomplete="email" maxlength="254" required></label>
  <button type="button" data-send>发送验证码</button>
  <label data-code-label hidden>验证码<input type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}"></label>
  <button type="submit" data-verify hidden>登录</button>
  <button type="button" data-github ${github ? '' : 'hidden'}>使用 GitHub 登录</button>
 </form>`;
 const get = <T extends HTMLElement>(q: string) => dlg.querySelector<T>(q)!;
 const form = get<HTMLFormElement>('.account-form:not(.account-nickname)'), profile = get('.account-profile'), status = get('[role=status]');
 const email = get<HTMLInputElement>('input[type=email]'), code = get<HTMLInputElement>('[autocomplete=one-time-code]');
 const send = get<HTMLButtonElement>('[data-send]'), verifyButton = get<HTMLButtonElement>('[data-verify]');
 const githubButton = get<HTMLButtonElement>('[data-github]'), signOut = get<HTMLButtonElement>('[data-sign-out]');
 const nicknameForm=get<HTMLFormElement>('.account-nickname'), nickname=get<HTMLInputElement>('[name=nickname]');
 const saveNickname=get<HTMLButtonElement>('[data-save-nickname]');
 let current:Account|null=null;
 let verify: VerifyCode | undefined, address = '', busy = false;
 let resendAt = 0, timer: ReturnType<typeof setTimeout> | undefined;
 const tell = (text: string) => {if (dlg.open) status.textContent = text};
 const showAccount = (account: Account | null) => {
  if (!dlg.open) return;
  current=account;
  profile.hidden = !account; form.hidden = Boolean(account);
  get('[data-account-label]').textContent = account?.label ?? '';
  tell(account ? '已登录' : '');
  nickname.value='';
  if(account&&client.nickname)void client.nickname(account.id).then(value=>{
   if(dlg.open&&current===account&&!nickname.value&&document.activeElement!==nickname)nickname.value=value??'';
  }).catch(()=>{});
 };
 const refresh = () => {
  const wait = Math.max(0, Math.ceil((resendAt-Date.now())/1000));
  send.disabled = busy || wait > 0; send.textContent = wait ? `重新发送（${wait}s）` : '发送验证码';
  verifyButton.disabled = busy; githubButton.disabled = busy; signOut.disabled = busy;
  saveNickname.disabled=busy;
  clearTimeout(timer);
  if (wait && dlg.open) timer = setTimeout(refresh, 1000);
 };
 const guarded = async (job: () => Promise<void>) => {
  if (busy || !dlg.open) return;
  busy = true; refresh();
  try {await job()} finally {busy=false;refresh()}
 };
 const hideCode = () => {
  verify = undefined; code.value = ''; verifyButton.hidden = true; get('[data-code-label]').hidden = true;
 };
 email.oninput = () => {if (email.value.trim() !== address) hideCode()};
 send.onclick = () => void guarded(async () => {
  const dest = email.value.trim();
  if (!emailIsValid(dest)) {tell('请输入有效的邮箱地址。');email.focus();return}
  hideCode(); tell('正在发送验证码…');
  try {
   const completion = await client.requestCode(dest);
   resendAt = Date.now()+60_000;
   if (!dlg.open || email.value.trim() !== dest) return;
   verify=completion;address=dest;get('[data-code-label]').hidden=false;verifyButton.hidden=false;
   code.focus();tell('验证码已发送，请查看邮箱（也可检查垃圾邮件）。');
  } catch {tell('暂时无法发码，请稍后再试。不影响游玩。')}
 });
 form.onsubmit = e => {
  e.preventDefault();
  if (!verify) {if(!send.disabled)send.click();return}
  void guarded(async () => {
   const complete = verify, token = code.value.trim();
   if (!complete || !/^[0-9]{6}$/.test(token)) {tell('请输入 6 位验证码。');return}
   try {const player=await complete(token);hideCode();showAccount(player)}
   catch {tell('验证码未通过，请检查验证码或重新发送。')}
  });
 };
 githubButton.onclick = () => void guarded(async () => {
  tell('正在打开 GitHub…');
  try {await client.github()} catch {tell('暂时无法打开 GitHub，可以用邮箱登录。')}
 });
 signOut.onclick = () => void guarded(async () => {
  try {await client.signOut();showAccount(null)}
  catch {tell('未能确认退出，请联网重试。')}
 });
 nicknameForm.onsubmit=e=>{
  e.preventDefault();
  void guarded(async ()=>{
   if(!current||!client.nickname)return;
   try{nickname.value=await client.nickname(current.id,nickname.value)??'';tell('已保存昵称')}
   catch(err){tell(err instanceof SyncError&&err.status===400?'请输入 2–16 个字的昵称。':'暂时无法保存昵称，请联网重试。')}
  });
 };
 dlg.addEventListener('close', () => {hideCode();clearTimeout(timer);dlg.remove();onClose?.();if(trigger.isConnected)trigger.focus()},{once:true});
 (trigger.closest('#screen') ?? document.body).append(dlg);
 dlg.showModal();
 void guarded(async () => {
  try {showAccount(await client.current())}
  catch {showAccount(null);tell('暂时无法检查登录状态，你可以继续玩。')}
 });
}

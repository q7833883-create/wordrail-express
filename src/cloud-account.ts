import type cloudbase from '@cloudbase/js-sdk';
type Auth = ReturnType<typeof cloudbase.init>['auth'];
export type Account = { id: string; label: string };
export type VerifyCode = (code: string) => Promise<Account>;
export interface AccountClient {
 current(): Promise<Account | null>;
 requestCode(email: string): Promise<VerifyCode>;
 github(): Promise<void>;
 signOut(): Promise<void>;
}
const env = (import.meta.env.VITE_CLOUDBASE_ENV_ID ?? '').trim();
const key = (import.meta.env.VITE_CLOUDBASE_PUBLISHABLE_KEY ?? '').trim();
const web = location.protocol === 'https:' && location.hostname !== 'appassets.androidplatform.net';
export const accountEnabled = Boolean(env && key && (web || import.meta.env.DEV));
export const githubEnabled = accountEnabled && web && import.meta.env.VITE_CLOUDBASE_GITHUB === '1';
let pending: Promise<Auth> | undefined;
function getAuth(): Promise<Auth> {
 return pending ??= import('@cloudbase/js-sdk').then(({ default: sdk }) =>
  sdk.init({env, region: 'ap-shanghai', accessKey: key, auth: {detectSessionInUrl: githubEnabled}}).auth
 ).catch(e => {pending = undefined; throw e});
}
function identity(user: {id?: string; email?: string} | null | undefined): Account | null {
 return user?.id ? {id: user.id, label: user.email || '已登录'} : null;
}
export const accountClient: AccountClient = {
 async current() {
  const {data, error} = await (await getAuth()).getSession();
  if (error) throw error;
  return identity(data?.session?.user ?? data?.user);
 },
 async requestCode(email) {
  const {data, error} = await (await getAuth()).signInWithOtp({email, options: {shouldCreateUser: true}});
  const verifyOtp = data?.verifyOtp;
  if (error || !verifyOtp) throw new Error('otp_unavailable');
  return async token => {
   const result = await verifyOtp({token});
   const player = identity(result.data?.user ?? result.data?.session?.user);
   if (result.error || !player) throw new Error('otp_invalid');
   return player;
  };
 },
 async github() {
  if (!githubEnabled) throw new Error('oauth_disabled');
  const redirectTo = location.origin + location.pathname;
  const {data, error} = await (await getAuth()).signInWithOAuth({
   provider: 'github', options: {redirectTo, skipBrowserRedirect: true}
  });
  if (error || !data?.url) throw new Error('oauth_unavailable');
  const url = new URL(data.url);
  if (url.protocol !== 'https:' || url.hostname !== 'github.com' || url.pathname !== '/login/oauth/authorize' ||
      url.username || url.password || url.port) throw new Error('oauth_invalid_url');
  location.assign(url);
 },
 async signOut() {
  const result = await (await getAuth()).signOut();
  if (result && 'error' in result && result.error) throw new Error('logout_failed');
 },
};
// Only load for a genuine OAuth return, not when a guest opens the game.
export function resumeAccountCallback() {
 if (!githubEnabled) return;
 const search = new URLSearchParams(location.search);
 if (search.has('code') && search.has('state')) void getAuth().catch(() => {});
}

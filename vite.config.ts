import {defineConfig,loadEnv} from 'vite';

export default defineConfig(({mode})=>{
 const config=loadEnv(mode,process.cwd(),'VITE_');
 if(config.VITE_CLOUDBASE_PUBLISHABLE_KEY||config.VITE_CLOUDBASE_ENV_ID||config.VITE_CLOUDBASE_GITHUB)
  throw new Error('Use the Wordrail HTTP gateway URL, not CloudBase client credentials.');
 const api=config.VITE_WORDRAIL_SYNC_API?.trim();
 if(api){
  if(mode==='android'&&api.replace(/\/$/,'')!=='https://sync.kingwang.me/wordrail-sync')
   throw new Error('Android sync requires the Wordrail production gateway.');
  const url=new URL(api);
  const supportedHost=url.hostname==='sync.kingwang.me'&&/^\/wordrail-sync\/?$/.test(url.pathname)
    || /^[a-z0-9-]+\.ap-shanghai\.app\.tcloudbase\.com$/.test(url.hostname);
  if(url.protocol!=='https:'||!supportedHost||
     url.username||url.password||url.port||url.search||url.hash||!/^\/[a-z0-9-]+\/?$/.test(url.pathname))
   throw new Error('Wordrail sync expects an approved HTTPS gateway route without credentials.');
 }
 return {base:'./',server:{host:'0.0.0.0'},build:{chunkSizeWarningLimit:850}};
});

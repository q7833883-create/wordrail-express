import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({mode}) => {
 const settings = loadEnv(mode, process.cwd(), 'VITE_CLOUDBASE_');
 const key = settings.VITE_CLOUDBASE_PUBLISHABLE_KEY?.trim();
 const env = settings.VITE_CLOUDBASE_ENV_ID?.trim();
 if (key || env) {
  let claims: {role?: string; meta?: {platform?: string}} | undefined;
  try {
   const parts = key?.split('.');
   if (parts?.length === 3 && parts.every(p=>/^[\w-]+$/.test(p))) {
    claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
   }
  } catch { /* report without echoing key material */ }
  if (!env || claims?.role !== 'anon' || claims?.meta?.platform !== 'PublishableKey')
   throw new Error('CloudBase login needs an environment ID and an anon Publishable Key; never embed a server key.');
 }
 return {base:'./',server:{host:'0.0.0.0'},build:{chunkSizeWarningLimit:850}};
});

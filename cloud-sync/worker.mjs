const upstream = 'https://wordrail-sync-d1gm0gyrv5e2be584-1541078463.ap-shanghai.app.tcloudbase.com/wordrail-sync-live';
const basePath = '/wordrail-sync';
const methods = {
  '/v1/health': ['GET', 'OPTIONS'],
  '/v1/save': ['GET', 'POST', 'OPTIONS'],
  '/v1/auth/email/send': ['POST', 'OPTIONS'],
  '/v1/auth/email/verify': ['POST', 'OPTIONS'],
  '/v1/auth/refresh': ['POST', 'OPTIONS'],
  '/v1/auth/logout': ['POST', 'OPTIONS'],
};
const forwardedHeaders = ['Origin', 'Authorization', 'Content-Type',
  'Access-Control-Request-Method', 'Access-Control-Request-Headers'];

function error(status, message) {
  return Response.json({error: message}, {status, headers: {'Cache-Control': 'no-store'}});
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.slice(basePath.length);
    if (url.hostname !== 'sync.kingwang.me' || !url.pathname.startsWith(basePath + '/') ||
        !Object.hasOwn(methods, path) || !methods[path].includes(request.method)) {
      return error(404, 'not_found');
    }
    if (!env.WORDRAIL_PROXY_SECRET) return error(503, 'not_configured');

    const headers = new Headers({'X-Wordrail-Proxy': env.WORDRAIL_PROXY_SECRET});
    for (const name of forwardedHeaders) {
      const value = request.headers.get(name);
      if (value) headers.set(name, value);
    }
    const ip = request.headers.get('CF-Connecting-IP');
    if (ip) headers.set('X-Wordrail-Client-IP', ip);
    try {
      const response = await fetch(upstream + path + url.search, {
        method: request.method, headers, body: request.body, redirect: 'manual', cache: 'no-store',
        signal: AbortSignal.timeout(15000),
      });
      if (response.status >= 300 && response.status < 400) return error(502, 'gateway_unavailable');
      return response;
    } catch {
      return error(502, 'gateway_unavailable');
    }
  },
};

import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {ORIGIN} from './api.mjs';

const production = process.argv[2] === '--production';
const gateway = production ? 'https://sync.kingwang.me/wordrail-sync'
  : 'https://wordrail-sync-d1gm0gyrv5e2be584-1541078463.ap-shanghai.app.tcloudbase.com/wordrail-sync-test';
const local = 'http://127.0.0.1:8793';
const routes = new Set(['POST /v1/auth/email/send', 'POST /v1/auth/email/verify',
  'POST /v1/auth/logout', 'POST /v1/save', 'GET /v1/save']);
const page = (await readFile(new URL('./acceptance.html', import.meta.url), 'utf8'))
  .replace('仅连接体验环境。', production ? '连接生产网关。请只使用验收账号与测试标记。' : '仅连接体验环境。');

async function preflight(origin) {
  const response = await fetch(gateway + '/v1/save', {
    method: 'OPTIONS', redirect: 'error', signal: AbortSignal.timeout(12000),
    headers: {Origin: origin, 'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'authorization,content-type'},
  });
  const allowed = response.headers.get('access-control-allow-origin');
  const methods = response.headers.get('access-control-allow-methods') ?? '';
  const headers = response.headers.get('access-control-allow-headers') ?? '';
  return origin === ORIGIN
    ? response.ok && allowed === origin && methods.toUpperCase().split(/\s*,\s*/).includes('POST')
      && ['authorization', 'content-type'].every(name => headers.toLowerCase().split(/\s*,\s*/).includes(name))
    : response.status === 403 && allowed === null;
}

const server = http.createServer(async (request, response) => {
  const send = (status, body, type = 'application/json') => {
    response.writeHead(status, {'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; form-action 'none'"});
    response.end(type === 'application/json' ? JSON.stringify(body) : body);
  };
  try {
    if (request.headers.host !== '127.0.0.1:8793' ||
        (request.headers.origin && request.headers.origin !== local) ||
        request.headers['sec-fetch-site'] === 'cross-site') return send(403, {error: 'local_only'});
    const url = new URL(request.url, local);
    if (request.method === 'GET' && url.pathname === '/') return send(200, page, 'text/html');
    if (request.headers['x-wordrail-test'] !== '1') return send(403, {error: 'local_only'});
    if (request.method === 'GET' && url.pathname === '/preflight') {
      const [official, foreign] = await Promise.all([preflight(ORIGIN), preflight('https://example.invalid')]);
      return send(200, {official, foreign});
    }
    if (!routes.has(request.method + ' ' + url.pathname)) return send(404, {error: 'not_found'});
    const headers = {};
    if (request.headers.authorization) headers.Authorization = request.headers.authorization;
    let body;
    if (request.method === 'POST') {
      const chunks = [];
      let size = 0;
      for await (const chunk of request) {
        size += chunk.length;
        if (size > 4096) return send(413, {error: 'too_large'});
        chunks.push(chunk);
      }
      headers['Content-Type'] = 'application/json';
      body = Buffer.concat(chunks);
    }
    const upstream = await fetch(gateway + url.pathname + url.search, {
      method: request.method, headers, body, redirect: 'error', signal: AbortSignal.timeout(15000),
    });
    return send(upstream.status, await upstream.json());
  } catch {
    return send(502, {error: 'test_gateway_unreachable'});
  }
});
server.listen(8793, '127.0.0.1', () => console.log('验收页 ' + local));

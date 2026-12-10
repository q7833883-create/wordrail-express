import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {PGlite} from '@electric-sql/pglite';
import worker from './worker.mjs';

const db = new PGlite();
await db.exec('create role anon; create role authenticated; create role service_role;');
for (const file of ['schema.sql', 'rpc.sql']) {
  await db.exec(await readFile(new URL(file, import.meta.url), 'utf8'));
}
const migration = execFileSync(process.execPath, [fileURLToPath(new URL('production-sql.mjs', import.meta.url))], {encoding: 'utf8'});
await db.exec(migration);
await db.exec(migration);
const productionCall = "select public.wordrail_production_store('limit', $1) as allowed";
const quota = JSON.stringify({key: 'same', bucket: 1, max: 1});
await assert.rejects(db.query(productionCall, [quota]), /service credential required/);
await db.query("select set_config('request.jwt.claims', $1, false)", [JSON.stringify({role: 'service_role'})]);
await db.exec('set role service_role');
const testCall = "select public.wordrail_store('limit', $1) as allowed";
assert.equal((await db.query(testCall, [quota])).rows[0].allowed, true);
assert.equal((await db.query(testCall, [quota])).rows[0].allowed, false);
assert.equal((await db.query(productionCall, [quota])).rows[0].allowed, true);
await db.close();

const env = {WORDRAIL_PROXY_SECRET: 'a-mock-proxy-secret-only-for-tests'};
const base = 'https://sync.kingwang.me/wordrail-sync';
assert.equal((await worker.fetch(new Request(base + '/v1/save'), {})).status, 503);
assert.equal((await worker.fetch(new Request(base + '/unexpected'), env)).status, 404);
assert.equal((await worker.fetch(new Request(base + '/v1/auth/email/send'), env)).status, 404);
const originalFetch = globalThis.fetch;
globalThis.fetch = async (url, options) => {
  assert.match(url, /\/wordrail-sync-live\/v1\/save\?cursor=1$/);
  assert.equal(options.method, 'POST');
  assert.equal(options.redirect, 'manual');
  assert.equal(options.cache, 'no-store');
  assert.equal(options.headers.get('X-Wordrail-Proxy'), env.WORDRAIL_PROXY_SECRET);
  assert.equal(options.headers.get('X-Wordrail-Client-IP'), '192.0.2.4');
  assert.equal(options.headers.get('Authorization'), 'Bearer fake-test-session');
  assert.equal(options.headers.get('Origin'), 'https://cmd.kingwang.me');
  assert.equal(await new Response(options.body).text(), '{}');
  return Response.json({error: 'sign_in_required'}, {status: 401});
};
try {
  const response = await worker.fetch(new Request(base + '/v1/save?cursor=1', {
    method: 'POST', body: '{}', headers: {
      'CF-Connecting-IP': '192.0.2.4', 'X-Wordrail-Client-IP': '192.0.2.5',
      'X-Wordrail-Proxy': 'untrusted', Authorization: 'Bearer fake-test-session',
      Origin: 'https://cmd.kingwang.me', 'Content-Type': 'application/json',
    },
  }), env);
  assert.equal(response.status, 401);
  assert.deepEqual(await response.json(), {error: 'sign_in_required'});
  globalThis.fetch = async () => new Response(null, {status: 302, headers: {'Location': 'https://example.invalid/'}});
  const redirected = await worker.fetch(new Request(base + '/v1/health'), env);
  assert.equal(redirected.status, 502);
  assert.equal(redirected.headers.get('Location'), null);
} finally {
  globalThis.fetch = originalFetch;
}
console.log('Production SQL and Worker: isolated quota, required credentials, and fixed upstream passed.');

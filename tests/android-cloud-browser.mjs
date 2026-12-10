import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {PGlite} from '@electric-sql/pglite';
import {chromium} from 'playwright-core';
import {ANDROID_ORIGIN, ApiError, ORIGIN, cors, createCore} from '../cloud-sync/api.mjs';
import {rpcStore} from '../cloud-sync/rpc-store.mjs';

const [webDir, androidDir] = process.argv.slice(2);
assert.ok(webDir && androidDir, 'Pass the production web and Android build directories');
const gateway = 'https://sync.kingwang.me/wordrail-sync';
const email = 'sync@example.test';
const player = 'browser-sync-test';
const db = new PGlite();
await db.exec('create role anon; create role authenticated; create role service_role;');
for (const file of ['schema.sql', 'rpc.sql']) {
  await db.exec(await readFile(new URL('../cloud-sync/' + file, import.meta.url), 'utf8'));
}
await db.query("select set_config('request.jwt.claims', $1, false)", [JSON.stringify({role: 'service_role'})]);
await db.exec('set role service_role');
const store = rpcStore(async (op, args) => (await db.query(
  'select public.wordrail_store($1,$2) as value', [op, JSON.stringify(args)],
)).rows[0].value);
let now = Date.now();
const calendar=new Date();
const today=[calendar.getFullYear(),calendar.getMonth()+1,calendar.getDate()].map((n,i)=>i?String(n).padStart(2,'0'):String(n)).join('-');
const core = createCore({store, clock: () => now, secret: 'synthetic-browser-test-configuration', hellfireCode:'test-spark-9', provider: {
  async send(address) {
    assert.equal(address, email);
    return {id: address, existing: true, expiresIn: 600};
  },
  async verify(challenge, code) {
    assert.equal(challenge.provider_id, email);
    assert.equal(code, '123456');
    return player;
  },
}});
const browser = await chromium.launch({executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});

const pendingResponses=new Map(),useRequests=[];
let blockBoardPreparation=false;
function holdUse(sku,drop=false){
  let received,release;
  const sent=new Promise(resolve=>{received=resolve});
  const released=new Promise(resolve=>{release=resolve});
  pendingResponses.set(sku,{received,released,drop});
  return {sent,release};
}

async function device(origin, directory, guest, ip) {
  const context = await browser.newContext({viewport: {width: 390, height: 844},isMobile:true,hasTouch:true});
  await context.route(origin + '/**', async route => {
    const pathname = new URL(route.request().url()).pathname;
    const file = pathname === '/' ? 'index.html' : pathname.slice(1);
    try {await route.fulfill({path: resolve(directory, file)})}
    catch {await route.fulfill({status: 404})}
  });
  await context.route(gateway + '/**', async route => {
    const request = route.request();
    const url = new URL(request.url());
    const method = request.method();
    const incoming = await request.allHeaders();
    assert.equal(incoming.origin, origin);
    const headers = cors(origin, true);
    if (method === 'OPTIONS') return route.fulfill({status: 204, headers});
    try {
      const body=request.postDataJSON();
      const purchase=body?.accountState?.wallet?.purchase;
      const block=blockBoardPreparation&&purchase?.sku==='prepare-board';
      if(block)delete body.accountState.wallet.purchase;
      const json = await core({method, path: url.pathname.slice('/wordrail-sync'.length),
        query: url.searchParams, auth: incoming.authorization, clientIp: ip, body});
      if(block)json.accountState.wallet.purchase='no_ticket';
      if(purchase?.sku.startsWith('use-')){
        useRequests.push(purchase);
        const held=pendingResponses.get(purchase.sku);
        if(held){
          pendingResponses.delete(purchase.sku);
          held.received();
          await held.released;
          if(held.drop)return route.abort('failed');
        }
      }
      return route.fulfill({status: 200, headers, json});
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
      return route.fulfill({status: error.status, headers, json: {error: error.message}});
    }
  });
  await context.addInitScript(save => {
    const key = 'wordrail.learning.v1';
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify(save));
  }, guest);
  const page = await context.newPage();
  await page.goto(origin + '/');
  return {context, page};
}

async function login(page) {
  const notice = page.locator('#notice-entry');
  const entry = page.getByRole('button', {name: '账号登录'});
  assert.equal(await notice.evaluate(el => el.nextElementSibling?.id), 'account-entry');
  await entry.click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('textbox', {name: '邮箱', exact: true}).fill(email);
  await dialog.getByRole('button', {name: '发送验证码', exact: true}).click();
  await dialog.getByRole('textbox', {name: '验证码', exact: true}).fill('123456');
  await dialog.getByRole('button', {name: '登录', exact: true}).click();
  await dialog.getByText('已登录', {exact: true}).waitFor();
  await dialog.getByRole('button', {name: '关闭账号'}).click();
}

async function waitForRow(page, id, value) {
  await page.waitForFunction(({key, row, expected}) =>
    JSON.parse(localStorage.getItem(key) || '{}').rows?.[row]?.value === expected,
  {key: 'wordrail.sync.replica.v1.' + player, row: id, expected: value});
}
async function gold(page,amount){
  await page.waitForFunction(amount=>document.querySelector('#station-shop small')?.textContent.includes(String(amount)),amount);
}
async function refresh(page){
  await page.bringToFront();
  await page.evaluate(()=>window.dispatchEvent(new Event('online')));
}

try {
  const commonPaints=Array.from({length:12},(_,i)=>'color-'+(0xb21001+i).toString(16));
  const web = await device(ORIGIN, webDir, {best: 700,bestScore:900,bank:650,boardPasses:2,boardPaints:commonPaints,goal:60,daily:{day:today,answered:8,correct:4,fresh:1}}, '192.0.2.4');
  await login(web.page);
  await waitForRow(web.page, 'best|best', 700);
  await gold(web.page,650);
  await web.page.getByRole('button',{name:'账号登录'}).click();
  await web.page.getByRole('textbox',{name:'昵称',exact:true}).fill('四季测试员');
  await web.page.getByRole('button',{name:'保存昵称'}).click();
  await web.page.getByText('已保存昵称',{exact:true}).waitFor();
  await web.page.getByRole('button',{name:'关闭账号'}).click();

  now += 60_000; // The same address cannot request codes on both devices in one minute.
  const android = await device(ANDROID_ORIGIN, androidDir, {best: 99, cardUnknown: {'4:normal': ['ec.test']}}, '192.0.2.5');
  await login(android.page);
  await waitForRow(android.page, 'best|best', 700);
  await waitForRow(android.page, 'score|score', 900);
  await waitForRow(android.page, 'mark|4:normal:ec.test', true);
  await gold(android.page,650);
  await android.page.waitForFunction(()=>document.querySelector('.daily .ring')?.textContent==='8/60');
  await android.page.locator('#settings').click();
  await android.page.getByRole('button',{name:'80 题'}).click();
  await android.page.getByRole('button',{name:'完成',exact:true}).click();
  await android.page.waitForFunction(()=>Object.entries(localStorage).some(([k,v])=>
    k.endsWith('.snapshot')&&JSON.parse(v).daily?.goal===80));
  await android.page.locator('#station-shop').click();
  await android.page.getByRole('button',{name:'单抽 100 金币'}).click();
  await android.page.getByRole('button',{name:'确认抽取'}).click();
  const reveal=android.page.getByRole('dialog',{name:/^获得/});
  await reveal.getByText('获得新涂装').waitFor();
  if(process.env.WORDRAIL_SCREENSHOT)await android.page.screenshot({path:process.env.WORDRAIL_SCREENSHOT,animations:'disabled'});
  await reveal.getByRole('button',{name:'立即装备'}).click();
  await android.page.getByRole('button',{name:'购买风羽票 · 400 金币'}).click();
  await android.page.getByRole('button',{name:'确认购买'}).click();
  await android.page.getByText('已购买 1 张风羽票。',{exact:true}).waitFor();
  await android.page.getByRole('button',{name:'兑换',exact:true}).click();
  const exchange=android.page.getByRole('dialog',{name:'兑换滑板'});
  await exchange.getByRole('textbox',{name:'兑换码'}).fill('wrong');
  await exchange.getByRole('button',{name:'确认兑换'}).click();
  await exchange.getByText('兑换码不正确。').waitFor();
  await exchange.getByRole('textbox',{name:'兑换码'}).fill('TEST-SPARK-9');
  await exchange.getByRole('button',{name:'确认兑换'}).click();
  const hellfire=android.page.getByRole('dialog',{name:'获得地狱火'});
  await hellfire.getByRole('heading',{name:'地狱火'}).waitFor();
  if(process.env.HELLFIRE_SCREENSHOT)await hellfire.screenshot({path:process.env.HELLFIRE_SCREENSHOT,animations:'disabled'});
  await hellfire.getByRole('button',{name:'立即装备'}).click();
  await android.page.getByText('已装备「地狱火」').waitFor();
  await android.page.getByText('合成涂装',{exact:true}).click();
  await android.page.getByRole('button',{name:'普通 → 勇者',exact:true}).click();
  const fusion=android.page.getByRole('dialog',{name:'选择合成材料'});
  const confirm=fusion.getByRole('button',{name:'确认合成'});
  assert(await confirm.isDisabled());
  const selected=commonPaints.slice(1,11);
  for(const id of selected)await fusion.locator(`[data-material="${id}"]`).click();
  await fusion.getByText('已选 10 / 10').waitFor();
  assert(await fusion.locator(`[data-material="${commonPaints[0]}"]`).isDisabled());
  await confirm.click();
  const fused=android.page.getByRole('dialog',{name:/^获得/});
  await fused.getByRole('button',{name:'收下'}).click();
  await android.page.waitForFunction(({selected,spared})=>Object.entries(localStorage).some(([k,v])=>{
    if(!k.endsWith('.snapshot'))return false;
    const owned=JSON.parse(v).wallet.paints;
    return owned.includes(spared)&&selected.every(id=>!owned.includes(id));
  }),{selected,spared:commonPaints[0]});
  await android.page.getByRole('button',{name:'返回站台'}).click();

  await refresh(web.page);
  await waitForRow(web.page, 'mark|4:normal:ec.test', true);
  await gold(web.page,150);
  await web.page.waitForFunction(()=>Object.entries(localStorage).some(([k,v])=>k.endsWith('.snapshot')&&JSON.parse(v).wallet.paints.includes('hellfire')));
  await web.page.waitForFunction(()=>document.querySelector('.daily .ring')?.textContent==='8/80');
  await web.page.getByRole('button',{name:'排行榜'}).click();
  const profile=web.page.getByRole('textbox',{name:'榜单昵称'});
  await web.page.waitForFunction(()=>document.querySelector('[data-profile] input')?.value==='四季测试员');
  assert.equal(await profile.inputValue(),'四季测试员');
  assert.equal(await web.page.locator('[data-ranks] li').count(),0);
  await web.page.getByRole('button',{name:'公开上榜'}).click();
  await web.page.getByText('四季测试员（我）',{exact:true}).waitFor();
  await web.page.locator('[data-ranks]').getByText('900 分',{exact:true}).waitFor();
  await profile.waitFor({state:'hidden'});
  assert.equal(await web.page.getByRole('button',{name:'修改昵称'}).isVisible(),true);
  await refresh(android.page);
  await android.page.getByRole('button',{name:'排行榜'}).click();
  await android.page.getByText('四季测试员（我）',{exact:true}).waitFor();

  const page=android.page;
  blockBoardPreparation=true;
  await page.getByRole('button',{name:'返回站台'}).click();
  await page.getByRole('button',{name:'试跑线路'}).click();
  const feather=page.locator('.run-inventory [data-item="feather"]');
  const board=page.locator('.run-inventory [data-item="board"]');
  await feather.waitFor();
  assert.equal(await feather.locator('svg path').count(),1);
  assert.notEqual(await feather.locator('path').getAttribute('d'),await board.locator('path').getAttribute('d'));
  const featherResponse=holdUse('use-feather');
  await feather.tap();
  await featherResponse.sent;
  await page.locator('.power-chip.feather').waitFor();
  const distance=parseInt(await page.locator('#distance').innerText(),10);
  assert.equal(await feather.getAttribute('aria-busy'),'true');
  await page.waitForFunction(before=>parseInt(document.querySelector('#distance').textContent,10)>before+3,distance);
  assert.equal(await feather.getAttribute('aria-busy'),'true','distance moves while the request is still held');
  assert(await board.isEnabled(),'one pending action does not disable the other button');
  featherResponse.release();
  await page.locator('.power-chip.feather').waitFor();

  const missing=holdUse('use-board',true);
  await board.tap();
  await missing.sent;
  missing.release();
  await page.getByRole('button',{name:'使用轨道滑板，点击重试'}).waitFor();
  const retry=holdUse('use-board');
  await board.tap();
  await retry.sent;
  const boardRequests=useRequests.filter(purchase=>purchase.sku==='use-board');
  assert.equal(boardRequests.length,2);
  assert.equal(boardRequests[0].id,boardRequests[1].id);
  await page.getByRole('button',{name:'暂停',exact:true}).tap();
  await page.getByRole('button',{name:'保存并返回站台',exact:true}).tap();
  retry.release();
  await page.waitForFunction(()=>Object.entries(localStorage).some(([key,value])=>
    key.endsWith('.run-item.board')&&JSON.parse(value).ready===true));
  await page.reload();
  await page.getByRole('button',{name:'试跑线路'}).click();
  await board.tap();
  await page.locator('.power-chip.board').waitFor();
  assert.equal(useRequests.filter(purchase=>purchase.sku==='use-board').length,2,'a deferred receipt never spends a new ticket');
  assert.equal(await board.locator('b').innerText(),'1');
  await page.getByRole('button',{name:'暂停',exact:true}).tap();
  await page.getByRole('button',{name:'保存并返回站台',exact:true}).tap();
  blockBoardPreparation=false;
  await page.getByRole('button',{name:'试跑线路'}).click();
  await board.waitFor();
  const prepaid=holdUse('use-board');
  await board.tap();
  await prepaid.sent;
  await page.locator('.power-chip.board').waitFor();
  if(process.env.HELLFIRE_RIDE_SCREENSHOT)await page.screenshot({path:process.env.HELLFIRE_RIDE_SCREENSHOT});
  prepaid.release();
  console.log('PASS: both prepared items activate before the response; held requests, retry IDs and deferred fallback behave correctly.');

  await android.page.close();
  const reopened = await android.context.newPage();
  await reopened.bringToFront();
  await reopened.goto(ANDROID_ORIGIN + '/');
  await reopened.getByRole('button', {name: '账号登录'}).click();
  await reopened.getByRole('button', {name: '退出登录'}).waitFor();
  await reopened.getByRole('button', {name: '退出登录'}).click();
  await reopened.getByRole('textbox', {name: '邮箱', exact: true}).waitFor();
  assert.equal(await reopened.evaluate(() => localStorage.getItem('wordrail.sync.session.v1')), null);
  console.log('PASS: Web and Android builds sync learning, wallet, ticket, daily goal and nickname, and restore and clear the Android session.');
} finally {
  await browser.close();
  await db.close();
}

import assert from 'node:assert/strict';
import {resolve, sep} from 'node:path';
import {chromium} from 'playwright-core';

const root = resolve(process.argv[2] ?? 'dist');
const origin = 'https://wordrail-gesture.test';
const browser = await chromium.launch({executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});

try {
  const context = await browser.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true});
  await context.route(origin + '/**', async route => {
    const relative = new URL(route.request().url()).pathname.slice(1) || 'index.html';
    const file = resolve(root, relative);
    if (!file.startsWith(root + sep)) return route.abort();
    try {await route.fulfill({path: file})}
    catch {await route.fulfill({status: 404})}
  });
  const page = await context.newPage();
  await page.goto(origin + '/?qa&graphics-recovery=1');
  await page.evaluate(() => globalThis.__qaFeatherRun());
  await page.waitForFunction(() => globalThis.__qa?.phase === 'run');
  const cdp = await context.newCDPSession(page);
  const touch = (type, x) => cdp.send('Input.dispatchTouchEvent', {
    type, touchPoints: x === undefined ? [] : [{x, y: 520, id: 1}],
  });
  const lane = n => page.waitForFunction(n => globalThis.__qa?.targetLane === n, n, {timeout: 1500});
  const quick = async dx => {
    await touch('touchStart', 195);
    await touch('touchMove', 195 + dx);
    await touch('touchEnd');
  };

  await touch('touchStart', 195);
  await touch('touchMove', 170);
  await lane(0); // Trigger before lift-off.
  await touch('touchMove', 65);
  await touch('touchMove', 310);
  await touch('touchEnd');
  assert.equal(await page.evaluate(() => globalThis.__qa.targetLane), 0, 'One touch can only change one lane');

  await quick(25);
  await quick(25); // No animation wait between the two swipes.
  await lane(2);
  await quick(25); // Swiping outwards at the edge must not hit the wall.
  await quick(-25);
  await lane(1);
  assert.equal(await page.evaluate(() => globalThis.__qa.lastWall), null);
  await quick(-25);
  await lane(0);
  console.log('PASS: short swipes trigger on movement, rapid separate swipes are detected, and a held touch cannot cross lanes twice.');
} finally {
  await browser.close();
}

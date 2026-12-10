import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const url = process.argv[2] || 'http://localhost:5173/';
const browser = await chromium.launch({
 executablePath: process.env.CHROMIUM || '/usr/bin/chromium',args:['--no-sandbox']
});
try {
 const page = await browser.newPage({viewport:{width:390,height:844}, isMobile:true, hasTouch:true});
 await page.goto(new URL('tests/fixtures/account.html', url).href);
 const entry=page.getByRole('button',{name:'账号登录'});
 const dlg=page.getByRole('dialog');
 const send=dlg.getByRole('button',{name:'发送验证码'});
 const status=dlg.getByRole('status');
 await entry.click();
 await send.click();
 assert.match(await status.innerText(),/有效/);
 await dlg.getByRole('textbox',{name:'邮箱',exact:true}).fill('player@example.test');
 await page.evaluate(()=>window.accountCheck.allow=false);
 await send.click();
 await page.waitForFunction(()=>document.querySelector('[role=status]').textContent.includes('暂时无法发码'));
 await page.evaluate(()=>window.accountCheck.allow=true);
 await send.click();
 const code=dlg.getByRole('textbox',{name:'验证码',exact:true});
 await code.waitFor();
 assert.equal(await dlg.getByRole('button',{name:/重新发送/}).isDisabled(),true);
 await code.fill('123455');
 await dlg.getByRole('button',{name:'登录',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('[role=status]').textContent.includes('验证码未通过'));
 await code.fill('123456');
 await dlg.getByRole('button',{name:'登录',exact:true}).click();
 await dlg.getByText('player@example.test',{exact:true}).waitFor();
 await dlg.getByRole('button',{name:'关闭账号'}).click();
 await entry.click();
 await dlg.getByText('player@example.test',{exact:true}).waitFor();
 await dlg.getByRole('button',{name:'退出登录',exact:true}).click();
 const github=dlg.getByRole('button',{name:'使用 GitHub 登录'});
 await github.click();
 await page.waitForFunction(()=>document.querySelector('[role=status]').textContent.includes('暂时无法打开 GitHub'));
 assert.equal(await page.evaluate(()=>window.accountCheck.signedOut),1);
 await page.keyboard.press('Escape');
 assert.equal(await dlg.count(),0);
 console.log('PASS: optional sign-in dialog; OTP network error, resend guard, bad code, success, session restore, sign-out and GitHub failure (mock provider).');
} finally {await browser.close()}

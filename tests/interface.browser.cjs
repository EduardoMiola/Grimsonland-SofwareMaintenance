// npm run test:interface (requires Chromium; executable can be overridden).
const assert = require('assert');
const fs = require('fs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const base = process.env.GAME_URL || 'http://127.0.0.1:3188';
const out = process.env.EVIDENCE_DIR || '/tmp/grimsonland-evidence';
fs.mkdirSync(out, { recursive: true });
(async () => {
 const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', headless: true, args: ['--no-sandbox'] });
 const errors = []; const results = [];
 const context = await browser.newContext(); const page = await context.newPage();
 page.on('pageerror', error => errors.push(error.message));
 async function menu(demo = true) {
  await page.goto(base + (demo ? '/?demo=1' : '/'));
  await page.getByRole('button', { name: 'START', exact: true }).waitFor();
 }
 async function fits(label) {
  const problem = await page.evaluate(() => {
   const card = document.querySelector('.panel');
   if (!card) return 'missing panel';
   if (document.documentElement.scrollWidth > innerWidth + 1) return 'page overflow';
   if (card.scrollWidth > card.clientWidth + 1) return 'panel overflow';
   for (const control of card.querySelectorAll('button, input, select')) {
    const a = control.getBoundingClientRect(), b = card.getBoundingClientRect();
    if (a.left < Math.max(0, b.left) || a.right > Math.min(innerWidth, b.right) + 1) return control.textContent + ' outside panel';
    if (control.scrollWidth > control.clientWidth + 1) return control.textContent + ' text overflow';
   }
   return null;
  }); assert.strictEqual(problem, null, label + ': ' + problem);
 }
 for (const [width, height] of [[320,568],[568,320],[640,400],[768,1024],[1024,768],[1366,768],[1920,1080]]) {
  await page.setViewportSize({width,height}); await menu(); await fits('menu '+width+'x'+height);
  await page.getByRole('button',{name:'SETTINGS',exact:true}).click(); await fits('settings '+width+'x'+height);
  await page.screenshot({path:out+'/settings-'+width+'x'+height+'.png'});
  await page.getByRole('button',{name:'BACK',exact:true}).click();
  await page.getByRole('button',{name:'START',exact:true}).click();
  await page.waitForFunction(()=>window.game.state.current==='Battle');
  assert.strictEqual(await page.locator('.panel .subtitle').count(),0);
  await page.keyboard.press('p'); await page.getByRole('heading',{name:'PAUSED'}).waitFor(); await fits('pause '+width+'x'+height);
  await page.getByRole('button',{name:'SETTINGS',exact:true}).click(); await fits('paused settings '+width+'x'+height);
  await page.getByRole('button',{name:'BACK',exact:true}).click();
  results.push({width,height,menus:'passed'});
 }
 await page.setViewportSize({width:1280,height:800}); await menu();
 await page.getByRole('button',{name:'SETTINGS',exact:true}).click();
 await page.getByRole('button',{name:'FULLSCREEN',exact:true}).click();
 await page.waitForFunction(()=>Boolean(document.fullscreenElement));
 await page.getByRole('button',{name:'FULLSCREEN',exact:true}).click();
 await page.waitForFunction(()=>!document.fullscreenElement);
 await page.locator('#volume-music').fill('42'); await page.locator('#volume-master').fill('55'); await page.locator('#details').selectOption('reduced');
 await page.reload(); await page.getByRole('button',{name:'SETTINGS',exact:true}).click();
 assert.strictEqual(await page.locator('#volume-music').inputValue(),'42');
 assert.strictEqual(await page.locator('#volume-master').inputValue(),'55');
 assert.strictEqual(await page.locator('#details').inputValue(),'reduced');
 await page.getByRole('button',{name:'BACK',exact:true}).click();
 await page.locator('#demo-wave').selectOption('15'); await page.getByRole('button',{name:'START',exact:true}).click();
 await page.waitForFunction(()=>window.game?.state.current==='Battle' && window.game.state.getCurrentState().gameLayer?.getObjectsByType('monster').some(enemy=>enemy.id.startsWith('monsterBoss-')));
 assert.strictEqual(await page.locator('#boss-health').count(),0);
 assert.strictEqual(await page.locator('#wave-title').textContent(),'WAVE 15');
 await page.screenshot({path:out+'/boss-real.png'});
 await page.keyboard.press('p');
 const before = await page.evaluate(()=>window.game.state.getCurrentState().parameters.gameTimer);
 await page.waitForTimeout(600);
 assert.strictEqual(await page.evaluate(()=>window.game.state.getCurrentState().parameters.gameTimer),before,'timer frozen during pause');
 await page.getByRole('button',{name:'RESUME',exact:true}).click(); await page.waitForTimeout(300);
 assert(await page.evaluate(()=>window.game.state.getCurrentState().parameters.gameTimer)>before,'timer resumes');
 await page.keyboard.press('Escape'); await page.getByRole('button',{name:'RESTART',exact:true}).click();
 await page.waitForTimeout(200); assert.strictEqual(await page.locator('#wave-title').textContent(),'WAVE 15');
 await page.keyboard.press('p'); await page.getByRole('button',{name:'MAIN MENU',exact:true}).click();
 await page.getByRole('button',{name:'START',exact:true}).waitFor();
 await menu(false); assert.strictEqual(await page.locator('#demo-wave').count(),0);
 await page.getByRole('button',{name:'START',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('#wave-title')?.textContent==='WAVE 1');
 // Force defeat through the real state method to verify restart and menu cleanup.
 await page.evaluate(()=>window.game.state.getCurrentState().stopBattle());
 await page.getByRole('button',{name:'RESTART',exact:true}).click();
 await page.waitForFunction(()=>window.game.state.getCurrentState().gameOver===false);
 // Storage may be denied entirely by browser privacy settings.
 const blocked = await browser.newContext();
 await blocked.addInitScript(() => Object.defineProperty(window, 'localStorage', {
  configurable: true, get() { throw new DOMException('Storage blocked', 'SecurityError'); }
 }));
 const blockedPage = await blocked.newPage(); blockedPage.on('pageerror', error => errors.push(error.message));
 await blockedPage.goto(base + '/');
 await blockedPage.getByRole('button',{name:'START',exact:true}).click();
 await blockedPage.waitForFunction(()=>document.querySelector('#wave-title')?.textContent==='WAVE 1');
 await blockedPage.evaluate(()=>{const battle=window.game.state.getCurrentState();battle.parameters.monstersKilled=5;battle.parameters.gameTimer=120;battle.stopBattle();});
 await blockedPage.getByRole('heading',{name:'YOU DIED!',exact:true}).waitFor();
 await blockedPage.getByRole('button',{name:'RESTART',exact:true}).click();
 await blockedPage.waitForFunction(()=>!window.game.state.getCurrentState().gameOver);
 await blocked.close();
 assert.deepStrictEqual(errors,[]);
 fs.writeFileSync(out+'/checks.json',JSON.stringify({viewports:results,persistence:true,pause:true,boss15:true,restart:true,normalWave1:true,defeat:true,fullscreen:true,storageBlocked:true,pageErrors:errors},null,2));
 console.log('Browser checks passed:',results.length,'viewport sizes; persistence, pause, boss, restart and defeat.');
 await browser.close();
})().catch(error=>{console.error(error);process.exit(1)});

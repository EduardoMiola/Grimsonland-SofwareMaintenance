// Captures the actual Chromium viewport. No synthetic game footage is generated.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const fs = require('fs');
const out = process.env.EVIDENCE_DIR || '/tmp/grimsonland-recordings';
fs.mkdirSync(out, {recursive:true});
(async () => {
 const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || '/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 async function capture(name, url, updated, boss = false) {
  const context = await browser.newContext({viewport:{width:1024,height:768},recordVideo:{dir:out+'/raw',size:{width:1024,height:768}}});
  await context.addInitScript(() => {let seed=291;Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};});
  const page = await context.newPage(); const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(url); await page.waitForFunction(()=>window.game?.state?.current==='MainMenu'); await page.waitForTimeout(1200);
  if (updated) {if(boss) await page.locator('#demo-wave').selectOption('15'); await page.getByRole('button',{name:'START',exact:true}).click();}
  else await page.mouse.click(512,384);
  await page.waitForFunction(()=>window.game.state.current==='Battle');
  async function move(key,ms) {await page.keyboard.down(key);await page.waitForTimeout(ms);await page.keyboard.up(key);}
  if (boss) {
   await page.mouse.move(350,330);await page.keyboard.down('Space');
   for(const key of ['d','s','a','w'])await move(key,800);
   await page.keyboard.up('Space');await page.keyboard.press('p');await page.waitForTimeout(1200);
   await page.screenshot({path:out+'/'+name+'-pause.png'});
   await page.keyboard.press('p');await move('d',800);
  } else {
   await page.mouse.move(800,320);await move('d',1200);await move('s',900);await move('Space',1500);
   await page.keyboard.press('p');await page.waitForTimeout(2500);
   await page.screenshot({path:out+'/'+name+'-pause.png'});
   await page.keyboard.press('p');await page.waitForTimeout(1000);await move('a',1200);
  }
  await page.screenshot({path:out+'/'+name+'-end.png'});
  const state=await page.evaluate(()=>{const b=window.game.state.getCurrentState();return {state:window.game.state.current,timer:b.parameters?.gameTimer,score:b.parameters?.monstersKilled,wave:b.gameLayer?.getObjectsByType('controller')[0]?.parameters.currentWave};});
  await page.waitForTimeout(800);const video=page.video();await context.close();await video.saveAs(out+'/'+name+'.webm');
  fs.writeFileSync(out+'/'+name+'.json',JSON.stringify({url,actualBrowserRecording:true,seed:291,viewport:[1024,768],state,errors},null,2));
  console.log(name,state,errors);if(errors.length)throw new Error(errors.join(';'));
 }
 await capture('original',process.env.ORIGINAL_URL || 'http://127.0.0.1:3189/',false);
 await capture('atualizado',process.env.GAME_URL || 'http://127.0.0.1:3188/',true);
 await capture('boss-real',(process.env.GAME_URL || 'http://127.0.0.1:3188/')+'?demo=1',true,true);
 await browser.close();
})().catch(error=>{console.error(error);process.exit(1);});

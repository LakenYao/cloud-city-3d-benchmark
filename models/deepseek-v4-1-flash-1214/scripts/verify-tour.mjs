import { chromium } from 'playwright-core';
import fs from 'node:fs';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errs = []; page.on('console', m => { if (m.type()==='error'||m.type()==='warning') errs.push('['+m.type()+'] '+m.text().slice(0,300)); }); page.on('pageerror', e => errs.push('[pageerror] '+e.message));
await page.goto('http://127.0.0.1:5173/?quality=0&ui=0&time=17.4', { waitUntil: 'load', timeout: 180000 });
await page.waitForFunction(() => window.__aurelia?.ready, null, { timeout: 180000 });
await page.waitForTimeout(1200);
fs.mkdirSync('.cache/tour', { recursive: true });
await page.evaluate(() => { window.__aurelia.hideUI(true); window.__aurelia.startTour(); });
await page.waitForTimeout(600);
const n = await page.evaluate(() => window.__aurelia.rig.tourState.count);
for (let i = 0; i < n; i++) {
  const info = await page.evaluate((i) => {
    const a = window.__aurelia, rig = a.rig;
    rig.tour.index = i - 1; rig._nextShot(); rig.tour.t = rig.tour.shot.dur * 0.55; rig.tour.blend = 1.0;
    return { id: rig.tour.shot.id, title: rig.tour.shot.title, dur: rig.tour.shot.dur };
  }, i);
  await page.waitForTimeout(2400);
  const s = await page.evaluate(() => { const a = window.__aurelia, c = a.camera.position, t = a.rig.target; return { cam: [c.x, c.y, c.z].map(v=>+v.toFixed(1)), tgt: [t.x,t.y,t.z].map(v=>+v.toFixed(1)), time:+a.state.time.toFixed(2), mode:a.rig.mode, title:a.rig.tourState.title }; });
  await page.screenshot({ path: `.cache/tour/${i+1}_${info.id}.png` });
  console.log(i+1, info.id, JSON.stringify(s));
}
console.log('ERRORS(' + errs.length + '): ' + [...new Set(errs)].slice(0,10).join('\n'));
await browser.close();

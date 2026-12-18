// Headless visual inspection helper.
// Usage: node scripts/shots.mjs "<query>" <outDir> <spec...>
//   spec: name:preset:time[:ui]   or  name:custom:<jsonCamera>:<time>
// Example: node scripts/shots.mjs "quality=0&ui=0" .cache/shots hero:hero:17.4 tower:tower:17.4
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
const base = process.env.AURELIA_URL || 'http://127.0.0.1:5173/';
const query = process.argv[2] || 'quality=0&ui=0';
const outDir = process.argv[3] || '.cache/shots';
const specs = process.argv.slice(4);
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errs = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(`[${m.type()}] ${m.text().slice(0, 500)}`); });
page.on('pageerror', (e) => errs.push(`[pageerror] ${e.message}`));
await page.goto(base + '?' + query, { waitUntil: 'load', timeout: 180000 });
await page.waitForFunction(() => window.__aurelia?.ready, null, { timeout: 120000 });
await page.waitForTimeout(1500);
for (const spec of specs) {
  const [name, mode, ...rest] = spec.split(':');
  const showUI = rest[rest.length - 1] === 'ui';
  const time = parseFloat(showUI ? rest[rest.length - 2] : rest[rest.length - 1]);
  const args = rest.slice(0, rest.length - (showUI ? 2 : 1));
  await page.evaluate(({ mode, args, time, showUI }) => {
    const a = window.__aurelia;
    if (time >= 0) a.setTime(time);
    a.ui.setUIHidden(!showUI); const _t = document.getElementById('toast'); if (_t) _t.classList.remove('show');
    if (mode === 'custom') {
      const cam = JSON.parse(args.join(':'));
      a.rig.setSphericalImmediate(cam);
    } else if (mode === 'select') {
      a.selectImmediate(args[0]);
    } else if (mode === 'focus') {
      a.jumpToFocus(args[0]);
    } else if (mode === 'exploded') {
      a.state.exploded = true; a.jumpTo(args[0] || 'underside'); a.setExplodedImmediate(1);
    } else {
      a.jumpTo(mode);
    }
  }, { mode, args, time, showUI });
  await page.waitForTimeout(3600);
  await page.screenshot({ path: path.join(outDir, name + '.png') });
  const snap = await page.evaluate(() => { const s = window.__aurelia.snapshot(); return { fps: +s.fps.toFixed(2), calls: s.drawCalls, tris: s.triangles, time: +s.time.toFixed(2) }; });
  console.log(name, JSON.stringify(snap));
}
console.log('ERRORS(' + errs.length + '): ' + errs.slice(0, 12).join('\n'));
await browser.close();

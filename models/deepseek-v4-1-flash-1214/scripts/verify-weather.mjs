import { chromium } from 'playwright-core';
import fs from 'node:fs';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errs=[]; page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push('['+m.type()+'] '+m.text().slice(0,300)); }); page.on('pageerror', e=>errs.push('[pageerror] '+e.message));
await page.goto('http://127.0.0.1:5173/?quality=0&ui=0&time=12.2', { waitUntil:'load', timeout:180000 });
await page.waitForFunction(()=>window.__aurelia?.ready, null, { timeout:180000 });
await page.waitForTimeout(1000);
await page.evaluate(()=>{ window.__aurelia.ui.setUIHidden(true); const t=document.getElementById('toast'); if(t) t.classList.remove('show'); });
fs.mkdirSync('.cache/weather', { recursive:true });
for (const w of ['overcast','rain','snow','clear']) {
  await page.evaluate((w)=>{ const a=window.__aurelia; a.setWeatherInstant(w); a.jumpTo('hero'); }, w);
  await page.waitForTimeout(2600);
  const s = await page.evaluate(()=>{ const a=window.__aurelia; return {w:a.env.weather, cloud:+a.env.cloudCover.toFixed(2), rain:+a.env.rain.toFixed(2), snow:+a.env.snow.toFixed(2), wet:+a.env.wetness.toFixed(2), snowCov:+a.env.snowCover.toFixed(2), wind:+a.env.wind.toFixed(2), fog:+a.env.fogDensity.toFixed(4), calls:a.snapshot().drawCalls}; });
  await page.screenshot({ path: `.cache/weather/${w}.png` });
  console.log(w, JSON.stringify(s));
}
console.log('ERRORS('+errs.length+'): '+[...new Set(errs)].slice(0,8).join('\n'));
await browser.close();

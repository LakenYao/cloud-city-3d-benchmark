import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1000, height: 640 } });
const errs=[]; page.on('pageerror', e=>errs.push(e.message)); page.on('console', m=>{ if(m.type()==='error') errs.push(m.text().slice(0,200)); });
await page.goto('http://127.0.0.1:5173/?quality=0&time=17.4', { waitUntil:'load', timeout:120000 });
await page.waitForFunction(()=>window.__aurelia?.ready, null, { timeout:180000 });
await page.waitForTimeout(800);
await page.mouse.click(995, 500); // empty area (right edge, no UI) — starts audio via trusted gesture
const out=[]; const st=()=>page.evaluate(()=>({preset:window.__aurelia.state.preset, discover:document.querySelector('#discoverPanel').classList.contains('open'), stats:document.querySelector('#statsPanel').classList.contains('open'), exploded:window.__aurelia.state.exploded, muted:window.__aurelia.state.muted, hidden:window.__aurelia.state.uiHidden, tour:window.__aurelia.state.tourActive, audio:window.__aurelia.audio.started, mode:window.__aurelia.rig.mode, quality:window.__aurelia.state.quality}));
for (const k of ['7','6','l','p','e','m','h','h','r',' ','Escape']) { await page.keyboard.press(k===' '?'Space':k); await page.waitForTimeout(450); out.push(k+' => '+JSON.stringify(await st())); }
console.log(out.join('\n')); console.log('ERRORS', errs.length, errs.slice(0,3));
await browser.close();

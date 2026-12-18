import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 960, height: 600 } });
await page.goto('http://127.0.0.1:5173/?quality=0&ui=0&time=17.4', { waitUntil:'load', timeout:180000 });
await page.waitForFunction(()=>window.__aurelia?.ready, null, { timeout:180000 });
await page.waitForTimeout(1500);
const stat = async (label, fn) => {
  await page.evaluate(fn);
  await page.waitForTimeout(2500);
  const s = await page.evaluate(()=>{ const a=window.__aurelia; const i=a.renderer.info.render; return {calls:i.calls, tris:i.triangles, fps:+a.measured.fps.toFixed(2), geoms:a.renderer.info.memory.geometries, tex:a.renderer.info.memory.textures}; });
  console.log(label, JSON.stringify(s));
};
await stat('base', ()=>{ const a=window.__aurelia; if(a.world.water.reflector) a.world.water.reflector.visible=true; });
await stat('noReflect', ()=>{ const a=window.__aurelia; a.world.water.reflector.visible=false; });
await stat('noReflect_noShadow', ()=>{ const a=window.__aurelia; a.world.sky.sunLight.castShadow=false; });
await stat('noReflect_noShadow_engineHidden', ()=>{ const a=window.__aurelia; a.world.engine.root.visible=false; });
await browser.close();

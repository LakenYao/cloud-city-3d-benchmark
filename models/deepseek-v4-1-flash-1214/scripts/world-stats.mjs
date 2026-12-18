import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto('http://127.0.0.1:5173/?quality=0&ui=0&time=17.4', { waitUntil: 'load', timeout: 180000 });
await page.waitForFunction(() => window.__aurelia?.ready, null, { timeout: 180000 });
await page.waitForTimeout(1000);
const info = await page.evaluate(() => {
  const a = window.__aurelia; const out = []; const root = a.world.root; a.scene.updateMatrixWorld(true);
  const count = (o) => { let meshes=0, tris=0, inst=0, mats=new Set(), geos=new Set(), cast=0; o.traverse(n=>{ if(!(n.isMesh||n.isPoints||n.isLine||n.isSprite)) return; meshes++; mats.add(n.material); geos.add(n.geometry); if(n.castShadow) cast++; const g=n.geometry; if(g){ const t=g.index?g.index.count/3:(g.attributes.position?g.attributes.position.count/3:0); tris += t*(n.isInstancedMesh?n.count:1); if(n.isInstancedMesh) inst+=n.count; } }); return {meshes, tris:Math.round(tris), inst, mats:mats.size, geos:geos.size, cast}; };
  for (const ch of root.children) out.push({name:ch.name||ch.type, ...count(ch)});
  out.push({name:'[scene non-world]', ...count(a.scene) - 0});
  const all = {meshes:0,tris:0};
  const sceneMeshes = []; a.scene.traverse(n=>{ if(n.isMesh||n.isPoints||n.isLine||n.isSprite) sceneMeshes.push(n); });
  const geos = new Set(), mats = new Set(); for(const n of sceneMeshes){geos.add(n.geometry); mats.add(n.material);} 
  const lights=[]; a.scene.traverse(n=>{ if(n.isLight) lights.push(n.type+':'+n.name+':'+n.intensity.toFixed(2)+(n.castShadow?'*':'')); });
  return { children: out, sceneMeshes: sceneMeshes.length, uniqueGeos: geos.size, uniqueMats: mats.size, lights, render: a.renderer.info.render, memory: a.renderer.info.memory, stats: a.world.stats };
});
console.log(JSON.stringify(info, null, 1));
await browser.close();

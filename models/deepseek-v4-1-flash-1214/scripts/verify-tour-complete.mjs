import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-dev-shm-usage'] });
const page = await browser.newPage({ viewport: { width: 800, height: 500 } });
const errs=[]; page.on('pageerror', e=>errs.push(e.message)); page.on('console', m=>{ if(m.type()==='error') errs.push(m.text().slice(0,200)); });
await page.goto('http://127.0.0.1:5173/?quality=0&ui=0', { waitUntil:'load', timeout:120000 });
await page.waitForFunction(()=>window.__aurelia?.ready, null, { timeout:180000 });
const res = await page.evaluate(()=>{ const a=window.__aurelia; const rig=a.rig; rig.startTour(); const seen=[]; let t=0, steps=0; let minY=1e9, maxY=-1e9; const pos=[]; for (let i=0;i<2200 && rig.tourState.active;i++){ rig.update(0.05,t); t+=0.05; steps++; const title=rig.tourState.title; if(!seen.length || seen[seen.length-1].title!==title) seen.push({title, at:+t.toFixed(2), index:rig.tourState.index}); if (i%20===0) pos.push([+a.camera.position.x.toFixed(1), +a.camera.position.y.toFixed(1), +a.camera.position.z.toFixed(1)]); } return {steps, duration:+t.toFixed(2), active:rig.tourState.active, mode:rig.mode, time:a.state.time, tourActive:a.state.tourActive, seen:seen.map(s=>s.title+'@'+s.at), sample:pos.filter((_,i)=>i%5===0)}; });
console.log(JSON.stringify(res,null,1)); console.log('ERRORS', errs.length, errs.slice(0,3));
await browser.close();

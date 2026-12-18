import { chromium } from 'playwright-core';
import fs from 'node:fs';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 }, acceptDownloads: true });
const page = await ctx.newPage();
const errs=[]; page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push('['+m.type()+'] '+m.text().slice(0,240)); }); page.on('pageerror', e=>errs.push('[pageerror] '+e.message));
const results=[]; const check=(name,ok,info='')=>{ results.push({name,ok}); console.log((ok?'PASS':'FAIL')+'  '+name+(info?'  — '+info:'')); };
await page.goto('http://127.0.0.1:5173/?quality=0&ui=0&time=17.4', { waitUntil:'load', timeout:180000 });
await page.waitForFunction(()=>window.__aurelia?.ready, null, { timeout:180000 });
await page.waitForTimeout(1500);
const snap = ()=>page.evaluate(()=>window.__aurelia.snapshot());
check('app ready', (await snap()).time > 17);

// 1. trusted click on Sound should start audio and remain unmuted
await page.click('#btnAudio', { force:true });
await page.waitForTimeout(400);
let audio = await page.evaluate(()=>({started:window.__aurelia.audio.started, ctx:window.__aurelia.audio.context?.state, muted:window.__aurelia.state.muted, label:document.querySelector('#audioLabel')?.textContent}));
check('audio starts on first trusted click', audio.started && audio.muted===false, JSON.stringify(audio));
await page.click('#btnAudio', { force:true }); await page.waitForTimeout(250);
audio = await page.evaluate(()=>({muted:window.__aurelia.state.muted}));
check('audio mute toggles', audio.muted===true);
await page.click('#btnAudio', { force:true }); await page.waitForTimeout(250);
check('audio unmute toggles', (await page.evaluate(()=>window.__aurelia.state.muted))===false);

// 2. canvas click picking (tower) in hero view
await page.evaluate(()=>{ const a=window.__aurelia; a.ui.setUIHidden(false); a.jumpTo('hero'); });
await page.waitForTimeout(2200);
const box = await page.locator('#scene').boundingBox();
// tower clock location found via projection
const proj = await page.evaluate(()=>{ const a=window.__aurelia; const v=new (a.camera.position.constructor)(0,21,0); v.project(a.camera); return {x:(v.x*.5+.5)*innerWidth, y:(-v.y*.5+.5)*innerHeight}; });
await page.mouse.click(proj.x, proj.y);
await page.waitForTimeout(800);
let sel = await page.evaluate(()=>({selectedId:window.__aurelia.state.selectedId, open:document.querySelector('#infoPanel').classList.contains('open'), title:document.querySelector('#infoTitle')?.textContent}));
check('clicking tower picks an object and opens info panel', !!sel.selectedId && sel.open, JSON.stringify(sel));
const wasSel = sel.selectedId;
if (wasSel) { await page.click('#infoBack'); await page.waitForTimeout(1600); const s2=await page.evaluate(()=>({selectedId:window.__aurelia.state.selectedId, mode:window.__aurelia.rig.mode})); check('Back returns to previous view & clears selection', s2.selectedId===null, JSON.stringify(s2)); }

// 3. exploded on/off reaches extremes and reverses
await page.evaluate(()=>window.__aurelia.jumpTo('underside'));
await page.waitForTimeout(800);
await page.click('#btnExplode', { force:true });
let onOk=true; try { await page.waitForFunction(()=>window.__aurelia.world.engine.state.exploded > 0.93, null, { timeout: 45000 }); } catch { onOk=false; }
let e1 = await page.evaluate(()=>({exploded:window.__aurelia.state.exploded, amount:window.__aurelia.world.engine.state.exploded}));
check('explode switch separates assemblies (>0.93)', onOk, JSON.stringify(e1));
await page.screenshot({ path: '.cache/ft2_exploded.png' });
await page.click('#btnExplode', { force:true });
let offOk=true; try { await page.waitForFunction(()=>window.__aurelia.world.engine.state.exploded < 0.04, null, { timeout: 45000 }); } catch { offOk=false; }
let e2 = await page.evaluate(()=>({exploded:window.__aurelia.state.exploded, amount:window.__aurelia.world.engine.state.exploded}));
check('explode switch reassembles (<0.04, no drift)', offOk, JSON.stringify(e2));

// 4. mechanism continuity across frames (gear ratios, crank-slider rod length)
const mech = await page.evaluate(async ()=>{ const a=window.__aurelia; a.state.engineSpeed=1; const e=a.world.engine; const before=a.snapshot().gearAngles; const s0=e.state.driveAngle; await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))); const s1=e.state.driveAngle; return { d:s1-s0, before, after:a.snapshot().gearAngles, ratios:e.ratios, rods:e.root.userData.rods?.length, pistons:e.root.userData.pistons?.length }; });
const ratiosOk = Array.isArray(mech.before) && Array.isArray(mech.after) && mech.before.length===mech.after.length && mech.before.every((g,i)=>{ const dk=mech.after[i].angle-g.angle; return Math.abs(dk - g.ratio*mech.d) < 1e-6; });
check('gear angles advance with exact ratios', ratiosOk && mech.d>0, 'driveΔ='+mech.d.toFixed(4)+' rods='+mech.rods+' pistons='+mech.pistons);

// 5. tour starts and user interruption returns manual control
await page.click('#btnTour', { force:true });
await page.waitForTimeout(1200);
let tour = await page.evaluate(()=>({active:window.__aurelia.rig.tourState.active, mode:window.__aurelia.rig.mode, title:window.__aurelia.rig.tourState.title}));
check('cinematic tour starts', tour.active && tour.mode==='tour', JSON.stringify(tour));
await page.mouse.move(box.x+box.width*0.5, box.y+box.height*0.45);
await page.mouse.down(); await page.mouse.move(box.x+box.width*0.55, box.y+box.height*0.47, { steps: 4 }); await page.mouse.up();
await page.waitForTimeout(500);
tour = await page.evaluate(()=>({active:window.__aurelia.rig.tourState.active, mode:window.__aurelia.rig.mode}));
check('dragging interrupts tour into manual orbit', !tour.active && (tour.mode==='free'||tour.mode==='orbit'), JSON.stringify(tour));

// 6. stats panel shows measured values
await page.click('#btnStats', { force:true }); await page.waitForTimeout(900);
const stats = await page.evaluate(()=>({open:document.querySelector('#statsPanel').classList.contains('open'), fps:document.querySelector('#stFps')?.textContent, calls:document.querySelector('#stCalls')?.textContent, tris:document.querySelector('#stTris')?.textContent, preset:document.querySelector('#stPreset')?.textContent, res:document.querySelector('#stRes')?.textContent, geoms:document.querySelector('#stGeoms')?.textContent, tex:document.querySelector('#stTextures')?.textContent}));
check('stats panel shows live measured values', stats.open && /\d/.test(stats.fps||'') && /\d/.test(stats.calls||'') && (stats.tris||'').length>2, JSON.stringify(stats));
await page.click('#btnStats', { force:true });

// 7. time & weather controls through the real UI
await page.locator('#timeRange').evaluate((el)=>{ el.value='12.5'; el.dispatchEvent(new Event('input',{bubbles:true})); });
await page.waitForTimeout(500);
check('time slider sets time', Math.abs((await page.evaluate(()=>window.__aurelia.state.time))-12.5)<0.2);
await page.click('[data-weather="rain"]', { force:true });
await page.waitForFunction(()=>window.__aurelia.env.wCur.rain > 0.35, null, { timeout: 40000 }).catch(()=>{});
let wr = await page.evaluate(()=>({weather:window.__aurelia.state.weather, rain:window.__aurelia.env.wCur.rain, wet:window.__aurelia.env.wCur.rain}));
check('weather button blends toward rain', wr.weather==='rain' && wr.rain>0.3, JSON.stringify(wr));
await page.click('[data-weather="clear"]', { force:true });

// 8. screenshot download, fullscreen, hide UI, reset
const dlPromise = page.waitForEvent('download', { timeout: 15000 }).catch(()=>null);
await page.click('#btnShot', { force:true });
const dl = await dlPromise;
check('screenshot button downloads PNG', !!dl && /aurelia-.*\.png/.test(dl.suggestedFilename()), dl?.suggestedFilename());
await page.click('#btnHide', { force:true }); await page.waitForTimeout(250);
check('Hide UI enters presentation mode', await page.evaluate(()=>document.body.classList.contains('ui-hidden')));
await page.keyboard.press('h'); await page.waitForTimeout(250);
check('H key restores interface', !(await page.evaluate(()=>document.body.classList.contains('ui-hidden'))));
await page.click('#btnReset', { force:true }); await page.waitForTimeout(400);
let rs = await page.evaluate(()=>({time:window.__aurelia.state.time, weather:window.__aurelia.state.weather, engine:window.__aurelia.state.engineSpeed}));
check('reset restores defaults', Math.abs(rs.time-17.4)<0.6 && rs.weather==='clear' && Math.abs(rs.engine-1)<0.01, JSON.stringify(rs));

// 9. responsive layout at 900x640 and 760x620
await page.setViewportSize({ width: 900, height: 640 }); await page.waitForTimeout(1200);
let resp = await page.evaluate(()=>({sw:document.documentElement.scrollWidth, iw:innerWidth, toggle:getComputedStyle(document.querySelector('#controlsToggle')).display, ctrl:getComputedStyle(document.querySelector('#controls')).opacity}));
check('900px layout has no horizontal overflow & controls collapse to drawer', resp.sw<=resp.iw+1 && resp.toggle!=='none', JSON.stringify(resp));
await page.click('#controlsToggle', { force:true }); await page.waitForTimeout(700);
resp = await page.evaluate(()=>({open:document.body.classList.contains('controls-open'), op:getComputedStyle(document.querySelector('#controls')).opacity, pe:getComputedStyle(document.querySelector('#controls')).pointerEvents}));
check('Controls drawer opens at 900px', resp.open && Number(resp.op)>0.8, JSON.stringify(resp));
await page.screenshot({ path: '.cache/ft2_900.png' });
await page.setViewportSize({ width: 1280, height: 760 }); await page.waitForTimeout(600);

// 10. quality switch
await page.click('[data-quality="1"]', { force:true }); await page.waitForTimeout(1500);
check('quality switch to Balanced', (await page.evaluate(()=>window.__aurelia.state.quality))===1);
await page.click('[data-quality="0"]', { force:true }); await page.waitForTimeout(1000);

console.log('ERRORS('+errs.length+'): '+[...new Set(errs)].slice(0,10).join('\n'));
const passed = results.filter(r=>r.ok).length; console.log('SUMMARY '+passed+'/'+results.length+' passed');
fs.writeFileSync('.cache/functest2_results.json', JSON.stringify({results, errs:[...new Set(errs)]}, null, 1));
await browser.close();

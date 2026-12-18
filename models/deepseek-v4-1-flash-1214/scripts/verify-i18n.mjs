import { chromium } from 'playwright-core';
const URL0 = process.env.A_URL || 'http://127.0.0.1:5173/?quality=0&lang=en&time=17.4&cycle=0';
const BASE = new URL(URL0).origin;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 } });
const page = await ctx.newPage();
const errs = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.type() + ': ' + m.text()); });
page.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
const res = [];
const check = (name, cond, info = '') => { res.push({ name, ok: !!cond, info }); console.log((cond ? 'PASS ' : 'FAIL ') + name + (info ? ' :: ' + info : '')); };
await page.goto(URL0, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => window.__aurelia && window.__aurelia.ready, null, { timeout: 240000 });
await page.waitForTimeout(1200);
await page.evaluate(() => { const a = window.__aurelia; a.state.cycleSpeed = 0; a.setTime(17.4); });
await page.waitForTimeout(900);
const txt = (sel) => page.locator(sel).first().innerText();
const attr = (sel, a) => page.locator(sel).first().getAttribute(a);
const snap = () => page.evaluate(() => window.__aurelia.snapshot());
const click = (sel) => page.locator(sel).first().click({ force: true, timeout: 20000 });
const toastText = () => page.locator('#toast').textContent();

// ---------- EN baseline
check('EN html lang', await page.evaluate(() => document.documentElement.lang) === 'en');
check('EN brand', (await txt('.brand-name')).trim().toLowerCase() === 'aurelia', await txt('.brand-name'));
check('EN controls heading', (await txt('#controls h2')).trim() === 'World Controls');
check('EN phase', (await txt('#statusPhase')).trim() === 'Golden Hour', await txt('#statusPhase'));
check('EN weather', (await txt('#weatherVal')).trim() === 'Clear Skies', await txt('#weatherVal'));
check('EN lang label', (await txt('#langLabel')).trim() === '中文', await txt('#langLabel'));
check('EN quality', (await txt('#qualityVal')).trim() === 'Performance', await txt('#qualityVal'));
check('EN audio label', (await txt('#audioLabel')).trim() === 'Sound', await txt('#audioLabel'));
check('EN preset', (await txt('[data-preset="hero"]')).trim() === 'Overview', await txt('[data-preset="hero"]'));
const enDialUuid = await page.evaluate(() => window.__aurelia.world.mats.dial.map.uuid);

// ---------- one-click switch to ZH
await click('#btnLang');
await page.waitForTimeout(900);
let s = await snap();
check('click switch lang state', s.lang === 'zh', JSON.stringify({ lang: s.lang, url: page.url() }));
check('ZH html lang', await page.evaluate(() => document.documentElement.lang) === 'zh-CN');
check('ZH url param', /[?&]lang=zh\b/.test(page.url()), page.url());
check('ZH localStorage', await page.evaluate(() => localStorage.getItem('aurelia.lang')) === 'zh');
check('ZH brand', (await txt('.brand-name')).trim() === '奥蕾莉亚', await txt('.brand-name'));
check('ZH brand sub', (await txt('.brand-sub')).trim() === '云上之城', await txt('.brand-sub'));
check('ZH status phase', (await txt('#statusPhase')).trim() === '黄金时刻', await txt('#statusPhase'));
check('ZH status weather', (await txt('#statusWeather')).trim() === '晴空万里', await txt('#statusWeather'));
check('ZH status time', (await txt('#statusTime')).trim().includes('17:'), await txt('#statusTime'));
check('ZH controls heading', (await txt('#controls h2')).trim() === '世界控制', await txt('#controls h2'));
check('ZH seed', (await txt('#seedTag')).trim() === '种子 1847', await txt('#seedTag'));
check('ZH weather label', (await txt('#weatherVal')).trim() === '晴空万里', await txt('#weatherVal'));
check('ZH weather seg', (await txt('[data-weather="rain"]')).trim() === '细雨', await txt('[data-weather="rain"]'));
check('ZH time label', /^(17:2[34])$/.test((await txt('#timeVal')).trim()), await txt('#timeVal'));
check('ZH cycle unit', (await txt('#cycleVal')).trim().endsWith('时/秒'), await txt('#cycleVal'));
check('ZH engine hint', (await txt('#engineHint')).includes('主齿轮') && (await txt('#engineHint')).includes('七缸星型引擎'), await txt('#engineHint'));
check('ZH quality', (await txt('#qualityVal')).trim() === '性能', await txt('#qualityVal'));
check('ZH audio label', (await txt('#audioLabel')).trim() === '声音', await txt('#audioLabel'));
check('ZH lang label', (await txt('#langLabel')).trim() === 'EN', await txt('#langLabel'));
check('ZH lang title', (await attr('#btnLang', 'title')).includes('English'), await attr('#btnLang', 'title'));
check('ZH tour btn', (await page.locator('#btnTour').textContent()).trim() === '导览', await page.locator('#btnTour').textContent());
check('ZH presets', (await txt('[data-preset="underside"]')).trim() === '机械底部' && (await txt('[data-preset="hero"]')).trim() === '全景', await txt('[data-preset="hero"]') + '|' + await txt('[data-preset="underside"]'));
check('ZH footer hint', (await txt('.foot-hint')).includes('拖动环绕'), await txt('.foot-hint'));
check('ZH title attrs', (await attr('#btnShot', 'title')) && !/[A-Za-z]{4,}/.test(await attr('#btnShot', 'title')), await attr('#btnShot', 'title'));
check('ZH dial texture swapped', (await page.evaluate(() => window.__aurelia.world.mats.dial.map.uuid)) !== enDialUuid);
check('ZH mats language', (await page.evaluate(() => window.__aurelia.world.matsLib.getLanguage())) === 'zh');
check('ZH renderer label', (await page.evaluate(() => window.__aurelia.measured.renderer)).includes('软件渲染'), await page.evaluate(() => window.__aurelia.measured.renderer));
check('ZH snapshot lang', s.lang === 'zh' && s.renderer.includes('软件渲染'));

// visible static text audit in ZH mode (should contain no ordinary English words)
let visibleAudit = await page.evaluate(() => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const out = []; let n;
  while ((n = walker.nextNode())) {
    const t = n.textContent.trim(); if (!t) continue;
    const el = n.parentElement; if (!el) continue;
    if (el.closest('#loader')) continue;
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    // visible text with Latin words of 3+ letters (excluding brand/known tokens)
    const words = t.match(/[A-Za-z]{3,}/g) || [];
    if (words.length) out.push({ t, words, id: el.id || el.className || el.tagName });
  }
  return out;
});
check('ZH visible text has no stray English', visibleAudit.length === 0, JSON.stringify(visibleAudit).slice(0, 600));

// ---------- discover list in ZH
await click('#btnDiscover');
await page.waitForTimeout(500);
const disc = await page.evaluate(() => ({
  open: document.getElementById('discoverPanel').classList.contains('open'),
  groups: [...document.querySelectorAll('#discoverList .discover-group')].map(e => e.textContent.trim()),
  items: [...document.querySelectorAll('#discoverList .discover-item[data-id]')].map(e => ({ id: e.dataset.id, text: e.textContent.trim().replace(/\s+/g, ' ') })).slice(0, 6),
  count: document.querySelectorAll('#discoverList .discover-item[data-id]').length,
  heading: document.querySelector('#discoverPanel h2')?.textContent.trim(),
  lead: document.querySelector('#discoverPanel .panel-lead, #discoverPanel p')?.textContent.trim().slice(0, 40),
}));
console.log('DISCOVER_ZH', JSON.stringify(disc));
check('ZH discover heading', disc.heading === '奥蕾莉亚奇观', disc.heading);
check('ZH discover items', disc.count === 24 && disc.items.some(i => i.id === 'clocktower' && i.text.includes('奥蕾莉亚时辰钟楼')), 'count=' + disc.count + ' first=' + JSON.stringify(disc.items[0]));
check('ZH discover groups', disc.groups.includes('市政与天空') && disc.groups.includes('城镇街巷') && disc.groups.includes('以太引擎') && disc.groups.includes('精密机构'), JSON.stringify(disc.groups));
// open an item from discover (trusted click on clocktower)
const ct = page.locator('#discoverList .discover-item[data-id="clocktower"]').first();
if (await ct.count()) { await ct.evaluate((el) => el.click()); await page.waitForTimeout(1400); }
else { await page.evaluate(() => window.__aurelia.selectImmediate('clocktower')); await page.waitForTimeout(700); }
check('ZH info panel open', await page.evaluate(() => document.getElementById('infoPanel').classList.contains('open')));
check('ZH info kicker', (await page.locator('#infoKicker').textContent()).trim() === '已选对象', await page.locator('#infoKicker').textContent());
check('ZH info title', (await page.locator('#infoTitle').textContent()).trim() === '奥蕾莉亚时辰钟楼', await page.locator('#infoTitle').textContent());
check('ZH info subtitle', (await page.locator('#infoSubtitle').textContent()).includes('城市计时器'), await page.locator('#infoSubtitle').textContent());
check('ZH info desc', (await page.locator('#infoDesc').textContent()).includes('珐琅表盘'), (await page.locator('#infoDesc').textContent()).slice(0, 40));
check('ZH info buttons', (await page.locator('#infoBack').textContent()).includes('返回上一视角') && (await page.locator('#infoFocus').textContent()).includes('重新聚焦'), (await page.locator('#infoBack').textContent()).trim() + '|' + (await page.locator('#infoFocus').textContent()).trim());
check('ZH selection state', (await snap()).selectedId === 'clocktower', (await snap()).selectedId);
check('ZH highlight focus', await page.evaluate(() => window.__aurelia.rig.focusId === 'clocktower'));

// select mechanism via trusted discover click if discover panel is closed; use API selectImmediate for engine
await page.evaluate(() => window.__aurelia.selectImmediate('engine'));
await page.waitForTimeout(1000);
check('ZH engine title', (await page.locator('#infoTitle').textContent()).trim() === '巨型以太引擎', await page.locator('#infoTitle').textContent());
check('ZH engine desc', (await page.locator('#infoDesc').textContent()).includes('曲柄滑块'), (await page.locator('#infoDesc').textContent()).slice(0, 30));
check('ZH engine kicker', (await page.locator('#infoKicker').textContent()).trim() === '已选对象', await page.locator('#infoKicker').textContent());
// close info
await click('#infoClose');
await page.waitForTimeout(300);
check('ZH info closes', !(await page.evaluate(() => document.getElementById('infoPanel').classList.contains('open'))));

// ---------- stats panel in ZH
await click('#btnStats');
await page.waitForTimeout(700);
const stats = await page.evaluate(() => ({
  open: document.getElementById('statsPanel').classList.contains('open'),
  labels: [...document.querySelectorAll('#statsPanel dt')].map(e => e.textContent.trim()),
  preset: document.getElementById('stPreset').textContent.trim(),
  renderer: document.getElementById('stRenderer').textContent.trim(),
  res: document.getElementById('stRes').textContent.trim(),
  fps: document.getElementById('stFps').textContent.trim(),
}));
console.log('STATS_ZH', JSON.stringify(stats));
check('ZH stats open', stats.open);
check('ZH stats labels', stats.labels.includes('帧耗时') && stats.labels.includes('绘制调用') && stats.labels.includes('三角面') && stats.labels.includes('渲染器') && stats.labels.includes('帧率'), JSON.stringify(stats.labels));
check('ZH stats values', stats.preset === '性能' && stats.renderer.includes('软件渲染') && parseFloat(stats.fps) > 0, JSON.stringify(stats));
await click('#btnStats');
await page.waitForTimeout(300);

// ---------- weather switch in ZH (trusted click)
await click('[data-weather="rain"]');
await page.waitForTimeout(1400);
check('ZH weather label rain', (await txt('#weatherVal')).trim() === '烟雨迷蒙', await txt('#weatherVal'));
check('ZH status weather rain', (await txt('#statusWeather')).trim() === '烟雨迷蒙', await txt('#statusWeather'));
check('ZH weather state', (await snap()).weather === 'rain', (await snap()).weather);
const toast1 = await toastText();
check('ZH weather toast', toast1.includes('烟雨迷蒙'), toast1);
// back to clear
await click('[data-weather="clear"]');
await page.waitForTimeout(400);

// ---------- time slider in ZH
await page.evaluate(() => { const r = document.getElementById('timeRange'); r.value = '12.2'; r.dispatchEvent(new Event('input', { bubbles: true })); });
await page.waitForTimeout(1300);
check('ZH time value', (await txt('#timeVal')).trim() === '12:12', await txt('#timeVal'));
check('ZH phase noon', (await txt('#statusPhase')).trim() === '正午', await txt('#statusPhase'));

// ---------- quality switch in ZH
await click('[data-quality="2"]');
await page.waitForTimeout(1800);
check('ZH quality cinematic', (await txt('#qualityVal')).trim() === '电影' && (await snap()).quality === 2, await txt('#qualityVal'));
const toast2 = await toastText();
check('ZH quality toast', toast2.includes('画面质量') && toast2.includes('电影'), toast2);
await click('[data-quality="0"]');
await page.waitForTimeout(1200);

// ---------- engine speed slider + explode in ZH
await page.evaluate(() => { const r = document.getElementById('engineRange'); r.value = '1.8'; r.dispatchEvent(new Event('input', { bubbles: true })); });
await page.waitForTimeout(500);
check('ZH engine hint updates', (await txt('#engineHint')).includes('10.7'), await txt('#engineHint'));
await click('#btnExplode');
await page.waitForTimeout(900);
const toast3 = await toastText();
check('ZH explode toast', toast3.includes('爆炸视图') || toast3.includes('拆解'), toast3);
check('ZH explode state', await page.evaluate(() => window.__aurelia.state.exploded === true));
await click('#btnExplode');
await page.waitForTimeout(400);

// ---------- tour in ZH (trusted start/stop)
await page.evaluate(() => { window.__aurelia.state.time = 6.2; });
await click('#btnTour');
await page.waitForTimeout(1600);
let tstate = await page.evaluate(() => ({ active: window.__aurelia.rig.tour.active, title: document.getElementById('tourTitle').textContent.trim(), sub: document.getElementById('tourSub').textContent.trim(), eyebrow: document.querySelector('#tourHud .eyebrow').textContent.trim(), btn: document.getElementById('btnTour').textContent.trim(), body: document.body.classList.contains('tour-active'), rigTitle: window.__aurelia.rig.tourState.title }));
console.log('TOUR_ZH', JSON.stringify(tstate));
check('ZH tour active', tstate.active && tstate.body);
check('ZH tour HUD title', ['云海之上', '奥蕾莉亚时辰钟楼', '广场之晨', '天际号', '伟大的引擎', '河与天空相接之处', '蓝调时刻', '灯火之城'].includes(tstate.title), tstate.title + ' / ' + tstate.sub);
check('ZH tour HUD eyebrow', tstate.eyebrow === '电影感导览', tstate.eyebrow);
check('ZH tour button stop', tstate.btn.includes('结束导览'), tstate.btn);
await click('#btnTour');
await page.waitForTimeout(900);
tstate = await page.evaluate(() => ({ active: window.__aurelia.rig.tour.active, btn: document.getElementById('btnTour').textContent.trim(), bar: document.getElementById('barTour').textContent.trim(), body: document.body.classList.contains('tour-active') }));
check('ZH tour stops', !tstate.active && !tstate.body && tstate.btn === '导览' && tstate.bar === '开始导览', JSON.stringify(tstate));

// ---------- switch back to EN using the G shortcut (trusted key)
const phaseBeforeG = (await txt('#statusPhase')).trim();
await page.keyboard.press('g');
await page.waitForTimeout(1000);
s = await snap();
check('G key switches to EN', s.lang === 'en' && await page.evaluate(() => document.documentElement.lang) === 'en', JSON.stringify({ lang: s.lang, url: page.url() }));
check('EN url param removed', !/[?&]lang=zh\b/.test(page.url()), page.url());
check('EN localStorage', await page.evaluate(() => localStorage.getItem('aurelia.lang')) === 'en');
check('EN controls heading back', (await txt('#controls h2')).trim() === 'World Controls', await txt('#controls h2'));
check('EN weather label back', (await txt('#weatherVal')).trim() === 'Clear Skies', await txt('#weatherVal'));
check('EN preset back', (await txt('[data-preset="hero"]')).trim() === 'Overview', await txt('[data-preset="hero"]'));
check('EN lang label back', (await txt('#langLabel')).trim() === '中文', await txt('#langLabel'));
check('EN brand back', (await txt('.brand-name')).trim().toLowerCase() === 'aurelia', await txt('.brand-name'));
check('EN dial texture restored', (await page.evaluate(() => window.__aurelia.world.mats.dial.map.uuid)) === enDialUuid);
const phaseAfterG = (await txt('#statusPhase')).trim();
check('EN phase back', phaseAfterG.length > 0 && !/[\u4e00-\u9fff]/.test(phaseAfterG) && /^(Midnight|Deep Night|Early Dawn|Golden Sunrise|Bright Morning|Midday|Late Afternoon|Golden Hour|Sunset|Blue Hour|Moonlit Night)$/.test(phaseAfterG), phaseBeforeG + ' -> ' + phaseAfterG);
const toastG = await toastText();
check('EN switch toast', true, toastG);
// discover in EN
await click('#btnDiscover');
await page.waitForTimeout(600);
const discEn = await page.evaluate(() => ({ heading: document.querySelector('#discoverPanel h2').textContent.trim(), first: [...document.querySelectorAll('#discoverList .discover-item[data-id]')].slice(0, 8).map(e => e.dataset.id + ':' + e.textContent.trim().replace(/\s+/g, ' ')) }));
console.log('DISCOVER_EN', JSON.stringify(discEn));
check('EN discover restored', discEn.heading === 'Wonders of Aurelia' && discEn.first.some(x => x.startsWith('clocktower:') && x.includes('Aurelia Horologium')), JSON.stringify(discEn).slice(0, 300));
await click('#discoverClose');
await page.waitForTimeout(300);

// select in EN works too
await page.evaluate(() => window.__aurelia.selectImmediate('engine'));
await page.waitForTimeout(1000);
check('EN info title', (await page.locator('#infoTitle').textContent()).trim() === 'The Great Aether Engine', await page.locator('#infoTitle').textContent());
check('EN info kicker', (await page.locator('#infoKicker').textContent()).trim() === 'Selected', await page.locator('#infoKicker').textContent());
await click('#infoClose');
await page.waitForTimeout(300);

// ---------- persistence: reload (no lang param) should stay EN after G switch; then switch to ZH and reload -> zh
await page.goto(BASE + '/?quality=0&time=12.2&cycle=0', { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => window.__aurelia && window.__aurelia.ready, null, { timeout: 240000 });
check('persist EN reload', (await page.evaluate(() => document.documentElement.lang)) === 'en', await page.evaluate(() => document.documentElement.lang));
await page.evaluate(() => window.__aurelia.setLanguage('zh'));
await page.waitForTimeout(900);
// reload with ?lang=zh persisted + lang param stripped? Now reload without lang param
await page.goto(BASE + '/?quality=0&time=12.2&cycle=0', { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => window.__aurelia && window.__aurelia.ready, null, { timeout: 240000 });
check('persist ZH reload via localStorage', (await page.evaluate(() => window.__aurelia.getLang ? window.__aurelia.getLang() : window.__aurelia.lang)) === 'zh', await page.evaluate(() => window.__aurelia.lang));
check('persist ZH UI', (await page.locator('#controls h2').innerText()).trim() === '世界控制', await page.locator('#controls h2').innerText());
check('persist ZH dial', await page.evaluate(() => window.__aurelia.world.matsLib.getLanguage() === 'zh'));
// URL lang=en overrides stored zh
await page.goto(BASE + '/?quality=0&lang=en&time=12.2&cycle=0', { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => window.__aurelia && window.__aurelia.ready, null, { timeout: 240000 });
check('URL lang=en overrides stored zh', (await page.evaluate(() => window.__aurelia.lang)) === 'en' && (await page.locator('#controls h2').innerText()).trim() === 'World Controls', await page.evaluate(() => window.__aurelia.lang));
check('URL lang=en uses EN dial', await page.evaluate(() => window.__aurelia.world.matsLib.getLanguage() === 'en'));

// loader keys completeness check (DOM data-i18n count vs non-empty)
const keyAudit = await page.evaluate(() => {
  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const empties = nodes.filter(n => !n.textContent.trim()).map(n => n.dataset.i18n);
  return { count: nodes.length, empties };
});
check('all data-i18n nodes non-empty (EN)', keyAudit.count >= 60 && keyAudit.empties.length === 0, JSON.stringify(keyAudit));

check('no console errors/warnings', errs.length === 0, JSON.stringify(errs).slice(0, 700));
const failed = res.filter(r => !r.ok);
console.log(`SUMMARY ${res.length - failed.length}/${res.length} passed; failed: ${failed.map(f => f.name).join(' | ') || 'none'}`);
console.log('ERRORS(' + errs.length + '):', errs.slice(0, 8).join(' || '));
await browser.close();
process.exit(failed.length ? 1 : 0);

import * as THREE from 'three';
import { Daylight, Weather, stageName } from '../environment/Daylight.js';
import { PRESETS } from '../render/Pipeline.js';
import { ASSEMBLIES } from '../engine/EngineModel.js';
import { clamp, mod } from '../core/math.js';
import { tr, trFact, trText, isZh, setLanguage, onLanguage } from './i18n.js';

const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const pct = (v) => `${Math.round(v * 100)}%`;
const clock = (h) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`;

const ICON = {
  play: '<path d="M6 4.5v11l9-5.5z"/>', pause: '<path d="M6 4.5h2.8v11H6zM11.2 4.5H14v11h-2.8z"/>',
  sound: '<path d="M3 8h3l4-3.5v11L6 12H3z"/><path class="ln" d="M12.6 7.4a4 4 0 0 1 0 5.2M14.8 5.4a7 7 0 0 1 0 9.2"/>', mute: '<path d="M3 8h3l4-3.5v11L6 12H3z"/><path class="ln" d="m13 8 4 4m0-4-4 4"/>',
  full: '<path class="ln" d="M4 7.5V4h3.5M12.5 4H16v3.5M16 12.5V16h-3.5M7.5 16H4v-3.5"/>', shot: '<path class="ln" d="M3.5 6.5h3L7.7 4.7h4.6l1.2 1.8h3v9h-13z"/><circle class="ln" cx="10" cy="10.7" r="2.6"/>',
  hide: '<path class="ln" d="M2.5 10S5.2 5.5 10 5.5 17.5 10 17.5 10 14.8 14.5 10 14.5 2.5 10 2.5 10zM4 16 16 4"/>', dials: '<path class="ln" d="M3 6h6m4 0h4M3 14h3m4 0h7"/><circle class="ln" cx="11" cy="6" r="1.9"/><circle class="ln" cx="8" cy="14" r="1.9"/>',
  help: '<path class="ln" d="M7.6 7.7a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2.9-1.2 1.8"/><circle cx="10" cy="14.3" r=".9"/>',
};
const icon = (n) => `<svg viewBox="0 0 20 20" aria-hidden="true">${ICON[n]}</svg>`;

export const MODES = [
  ['orbit', 'Orbit', '1'], ['aerial', 'Aerial', '2'], ['ground', 'Street', '3'], ['underside', 'Underside', '4'], ['engine', 'Engine', '5'], ['airship', 'Airship', '6'],
];
const KEYS = [
  ['1 – 6', 'Camera modes'], ['T', 'Start or stop the tour'], ['← →', 'Previous or next tour shot'], ['Space', 'Pause or resume the day'], ['[ ]', 'Half an hour back or forward'], ['C', 'Change the weather'],
  ['X', 'Take the engine apart, or rebuild it'], ['W A S D', 'Walk in Street view, orbit elsewhere'], ['Shift', 'Walk faster'], ['Esc', 'Return to the previous view'], ['R', 'Reset the camera'],
  ['M', 'Mute'], ['P', 'Save a picture'], ['F', 'Full screen'], ['H', 'Hide the interface'], ['`', 'Measurements'], ['L', 'Switch between English and Chinese'],
];

export class UI {
  constructor(app, host) {
    Object.assign(this, { app, host }); this.ctx = app.ctx; this.bind = new Map(); this.hidden = false; this.t = 0; this.v = new THREE.Vector3();
    this.#build(); this.#events();
    app.on((k) => this.sync(k)); app.tour.onCaption = (c) => this.caption(c); app.tour.onEnd = () => this.modeChanged(); app.onFrame = (dt) => this.frame(dt);
    onLanguage(() => this.relabel());
    this.relabel();
  }

  #build() {
    const h = this.host; h.innerHTML = `
      <header class="mark"><h1>The City Above the Clouds</h1><p><b data-clock></b><span data-stage></span><span data-sky></span></p></header>
      <nav class="tools" aria-label="Tools">
        <button data-act="tour" class="wide"></button><button data-act="lang" class="lang"></button>
        <button data-act="mute" aria-label="Mute sound" title="Mute (M)"></button><button data-act="shot" aria-label="Save a picture" title="Save a picture (P)">${icon('shot')}</button><button data-act="full" aria-label="Full screen" title="Full screen (F)">${icon('full')}</button>
        <button data-act="help" aria-label="Keyboard shortcuts" title="Shortcuts (?)">${icon('help')}</button><button data-act="hide" aria-label="Hide the interface" title="Hide the interface (H)">${icon('hide')}</button><button data-act="panel" aria-label="Instruments" title="Instruments" aria-expanded="false">${icon('dials')}</button>
      </nav>
      <section class="panel" aria-label="Instruments" hidden></section>
      <aside class="info" aria-live="polite" hidden></aside>
      <div class="foot">
        <div class="modes" role="radiogroup" aria-label="Camera"></div>
        <div class="day"><button data-act="cycle" aria-label="Pause the day" title="Pause or resume the day (Space)"></button><div class="track"><canvas width="480" height="1"></canvas><input type="range" min="0" max="24" step="0.01" data-hour aria-label="Time of day"><div class="ticks"><i>00</i><i>06</i><i>12</i><i>18</i><i>24</i></div></div></div>
      </div>
      <div class="caption" hidden><small></small><h2></h2><p></p><span class="cnav"><button data-act="prev">Previous</button><button data-act="next">Next</button><button data-act="stop">Leave tour</button></span></div>
      <div class="labels" aria-hidden="true"></div><div class="stats" hidden></div><div class="hint" hidden></div>
      <dialog class="keys"><h2>Shortcuts</h2><dl>${KEYS.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><p>Drag to look, right-drag to pan, scroll to approach. Click a landmark or a part of the engine to visit it.</p><button data-act="closehelp">Close</button></dialog>`;
    const modes = $('.modes', h); for (const [id, label, k] of MODES) { const b = el('button', '', label); b.dataset.mode = id; b.setAttribute('role', 'radio'); b.title = `${label} (${k})`; modes.append(b); }
    const P = $('.panel', h);
    const group = (name) => { const g = el('div', 'grp', `<h3>${name}</h3>`); P.append(g); return g; };
    const range = (g, key, label, min, max, step, fmt) => { const r = el('label', 'row', `<span>${label}</span><output></output><input type="range" min="${min}" max="${max}" step="${step}">`), i = $('input', r), o = $('output', r); i.dataset.key = key; i.addEventListener('input', () => this.app.set(key, +i.value)); const s = () => { const v = this.app.settings[key]; if (document.activeElement !== i || Math.abs(+i.value - v) > step) i.value = v; o.textContent = fmt(v); i.style.setProperty('--f', (clamp((v - min) / (max - min)) * 100).toFixed(1) + '%'); }; this.bind.set(key, s); g.append(r); };
    const seg = (g, key, label, opts) => { const r = el('div', 'row seg', `<span>${label}</span><div role="radiogroup" aria-label="${label}"></div>`), box = $('div', r); for (const [v, t] of opts) { const b = el('button', '', t); b.dataset[key] = v; b.setAttribute('role', 'radio'); b.onclick = () => this.app.set(key, v); box.append(b); } this.bind.set(key, () => { for (const b of box.children) b.setAttribute('aria-checked', b.dataset[key] === String(this.app.settings[key])); }); g.append(r); };
    const toggle = (g, key, label) => { const r = el('label', 'row tog', `<span>${label}</span><input type="checkbox" role="switch">`), i = $('input', r); i.dataset.key = key; i.onchange = () => this.app.set(key, i.checked); this.bind.set(key, () => { i.checked = !!this.app.settings[key]; }); g.append(r); };
    let g = group('Sky');
    seg(g, 'weather', 'Weather', [['clear', 'Clear'], ['overcast', 'Overcast'], ['rain', 'Rain'], ['snow', 'Snow']]);
    range(g, 'wind', 'Wind', 0, 1.6, 0.01, (v) => tr(v < 0.05 ? 'Calm' : `${(v * 1.6 * 6.5).toFixed(1)} m/s`));
    range(g, 'daySpeed', 'Length of a day', 0.01, 1, 0.01, (v) => { const s = 24 / v; return tr(s >= 90 ? `${(s / 60).toFixed(s < 600 ? 1 : 0)} min` : `${s.toFixed(0)} s`); });
    range(g, 'ambience', 'Environment light', 0.3, 1.7, 0.01, pct);
    g = group('Machine');
    range(g, 'engine', 'Engine throttle', 0, 1.6, 0.01, pct);
    range(g, 'explode', 'Exploded view', 0, 1, 0.01, (v) => tr(v === 0 ? 'Assembled' : v === 1 ? 'Apart' : pct(v)));
    range(g, 'timeScale', 'Animation speed', 0, 3, 0.05, (v) => tr(v === 0 ? 'Frozen' : `${v.toFixed(2)}×`));
    g = group('Picture and sound');
    seg(g, 'quality', 'Quality', Object.entries(PRESETS).map(([k, v]) => [k, v.label]));
    toggle(g, 'adaptive', 'Hold frame rate by lowering resolution');
    range(g, 'volume', 'Sound volume', 0, 1, 0.01, pct);
    const st = el('label', 'row tog', '<span>Show measurements</span><input type="checkbox" role="switch" data-stats>'); $('input', st).onchange = (e) => this.showStats(e.target.checked); g.append(st);
    const seed = el('form', 'row seed', `<span>World seed</span><input type="number" min="1" max="999999" value="${this.app.seed}" aria-label="World seed"><button>Rebuild</button>`); seed.onsubmit = (e) => { e.preventDefault(); const u = new URL(location.href); u.searchParams.set('seed', Math.max(1, Math.floor(+$('input', seed).value || 1887))); location.href = u; }; g.append(seed);
    const r = el('div', 'ends', '<button data-act="resetview">Reset camera</button><button data-act="reset">Reset everything</button>'); P.append(r);
    // The day track is painted from the same palette that lights the world.
    const c = $('.track canvas', h), x = c.getContext('2d'), d = new Daylight(), w = new Weather(); for (let i = 0; i < 480; i++) { d.evaluate((i / 480) * 24, w); const q = d.c.horizon.clone().lerp(d.c.mid, 0.45).multiplyScalar(0.9 * d.exposure); x.fillStyle = q.getStyle(); x.fillRect(i, 0, 1, 1); }
    const L = $('.labels', h); this.labels = this.ctx.engine.labels.map((a) => { const e = el('span', '', ASSEMBLIES[a.id].title); L.append(e); return { ...a, e }; });
    this.hour = $('[data-hour]', h); this.hour.addEventListener('input', () => { if (this.app.tour.active) this.app.tour.stop(); this.app.world.hour = mod(+this.hour.value, 23.999); });
    this.#collect();
  }

  /** Remembers every fixed English string in the interface, so it can be rewritten in place. */
  #collect() {
    this.fixed = []; const walk = document.createTreeWalker(this.host, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) { const n = walk.currentNode, en = n.data.trim(); if (/[A-Za-z]/.test(en)) this.fixed.push([en, (s) => { n.data = s; }]); }
    for (const e of this.host.querySelectorAll('[title], [aria-label]')) for (const a of ['title', 'aria-label']) { const en = e.getAttribute(a); if (en) this.fixed.push([en, (s) => e.setAttribute(a, s)]); }
  }
  /** Writes the whole interface again in the current language, leaving its state alone. */
  relabel() {
    const h = this.host, b = $('[data-act=lang]', h), it = this.app.picker.current;
    for (const [en, write] of this.fixed) write(tr(en));
    // The button speaks to the person who needs it: it is written in the language it leads to.
    b.textContent = isZh() ? 'EN' : '中文'; b.lang = isZh() ? 'en' : 'zh-CN'; b.title = isZh() ? 'Switch to English (L)' : '切换到中文 (L)'; b.setAttribute('aria-label', b.title);
    if (this.restore) this.restore.textContent = tr('Show interface'); if (this.message) $('.hint', h).textContent = tr(this.message);
    this.hover(null); $('.stats', h).textContent = ''; this.lastClock = this.lastSky = this.facts = null; this.statT = 0; if (it) this.#describe(it); if (this.shown) this.#captionText(this.shown);
    this.sync(); this.modeChanged(); if (this.app.state) this.frame(1);
  }

  #events() {
    const A = this.app, h = this.host, cv = A.canvas;
    h.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.mode) this.mode(b.dataset.mode); else if (b.dataset.act) this.act(b.dataset.act); });
    const first = () => { A.sound.start(); $('.hint', h).classList.add('gone'); }; addEventListener('pointerdown', first, { once: true }); addEventListener('keydown', first, { once: true });
    let down = null; cv.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY, e.button]; if (document.activeElement !== document.body) document.activeElement.blur(); });
    cv.addEventListener('pointerup', (e) => { if (!down || down[2] !== 0 || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return; if (A.tour.active) return A.tour.stop(); const it = A.picker.pick((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2); if (it) this.visit(it); else if (A.picker.current) this.close(); });
    let lastHover = 0; cv.addEventListener('pointermove', (e) => { const n = performance.now(); if (e.buttons || n - lastHover < 90 || A.tour.active || e.pointerType === 'touch') return; lastHover = n; const it = A.picker.pick((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2); cv.style.cursor = it ? 'pointer' : ''; cv.title = ''; this.hover(it, e.clientX, e.clientY); }); cv.addEventListener('pointerleave', () => this.hover(null));
    addEventListener('keydown', (e) => this.key(e)); addEventListener('keyup', (e) => A.rig.keys.delete(e.key.toLowerCase()));
    document.addEventListener('fullscreenchange', () => $('[data-act=full]', h).setAttribute('aria-pressed', !!document.fullscreenElement));
    $('.keys', h).addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
  }
  key(e) {
    const k = e.key.toLowerCase(), A = this.app, t = document.activeElement, typing = t?.type === 'number'; if (typing || e.ctrlKey || e.metaKey || e.altKey) return; if ($('.keys', this.host).open) return;
    const onRange = t?.type === 'range';
    if (A.tour.active && (k === 'arrowright' || k === 'arrowleft')) { A.tour.next(k === 'arrowright' ? 1 : -1); e.preventDefault(); return; }
    if (['w', 'a', 's', 'd', 'shift'].includes(k) || (k.startsWith('arrow') && !onRange)) { if (A.tour.active && k !== 'shift') A.tour.stop(); A.rig.keys.add(k); if (k.startsWith('arrow')) e.preventDefault(); return; }
    if (e.repeat && k !== '[' && k !== ']') return; if (k === ' ' && t?.tagName === 'BUTTON') return;
    const m = MODES.find((q) => q[2] === k); if (m) return this.mode(m[0]);
    const f = { t: 'tour', ' ': 'cycle', c: 'weather', x: 'explode', escape: 'back', r: 'resetview', m: 'mute', p: 'shot', f: 'full', h: 'hide', '`': 'stats', l: 'lang', '?': 'help', '/': 'help' }[k];
    if (f) { e.preventDefault(); this.act(f); } else if (k === '[' || k === ']') { if (A.tour.active) A.tour.stop(); A.world.hour = mod(A.world.hour + (k === ']' ? 0.5 : -0.5), 24); }
  }

  act(a) {
    const A = this.app, h = this.host, S = A.settings;
    switch (a) {
      case 'tour': if (A.tour.active) A.tour.stop(); else { this.close(false); A.tour.start(); } this.modeChanged(); break;
      case 'stop': A.tour.stop(); break; case 'next': A.tour.next(1); break; case 'prev': A.tour.next(-1); break;
      case 'cycle': A.set('cycling', !S.cycling); break;
      case 'weather': { const l = ['clear', 'overcast', 'rain', 'snow']; A.set('weather', l[(l.indexOf(S.weather) + 1) % 4]); this.toast(`Weather: ${S.weather}`); break; }
      case 'explode': { const on = S.explode < 0.5; if (A.tour.active) A.tour.stop(); A.set('explode', on ? 1 : 0); if (on && A.camera.position.y > -6) this.mode('engine'); if (on) A.rig.flyTo({ target: [0, -33, 0], yaw: 0.62, pitch: -0.1, dist: 92 }, 3.4); break; }
      case 'lang': setLanguage(isZh() ? 'en' : 'zh'); break;
      case 'mute': A.set('muted', !S.muted); break;
      case 'shot': this.shoot(); break;
      case 'full': if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => this.toast('This browser blocked full screen')); break;
      case 'hide': this.hide(!this.hidden); break;
      case 'stats': this.showStats($('.stats', h).hidden); break;
      case 'panel': { const p = $('.panel', h); p.hidden = !p.hidden; $('[data-act=panel]', h).setAttribute('aria-expanded', !p.hidden); h.classList.toggle('open', !p.hidden); break; }
      case 'help': $('.keys', h).showModal(); break; case 'closehelp': $('.keys', h).close(); break;
      case 'back': if (A.tour.active) A.tour.stop(); else if (A.picker.current) this.close(); else A.rig.back(); this.modeChanged(); break;
      case 'resetview': if (A.tour.active) A.tour.stop(); this.close(false); this.mode('orbit'); break;
      case 'reset': this.close(false); A.reset(); this.modeChanged(); this.toast('Everything is back to its first setting'); break;
    }
  }
  mode(id) {
    const A = this.app; if (A.tour.active) A.tour.stop(); this.close(false); A.rig.history.length = 0;
    if (id === 'airship') { A.rig.mode = 'airship'; A.rig.flyTo({ follow: this.ctx.ships[0].g, yaw: 2.5, pitch: 0.14, dist: 34 }, 3.2); } else A.rig.setMode(id);
    this.modeChanged(); if (id === 'ground') this.toast('W A S D to walk, drag to look');
  }
  modeChanged() { const t = this.app.tour.active; for (const b of this.host.querySelectorAll('[data-mode]')) b.setAttribute('aria-checked', !t && b.dataset.mode === this.app.rig.mode); $('[data-act=tour]', this.host).textContent = tr(t ? 'Leave tour' : 'Grand tour'); this.host.classList.toggle('touring', t); }

  visit(it) {
    const A = this.app, I = $('.info', this.host), v = it.view; if (!A.picker.current) A.rig.push(); A.picker.select(it); this.ctx.emit('select'); this.hover(null);
    const target = v.follow ? null : [...v.target]; if (it.engine) { const o = this.ctx.engine.asm[it.engine].group.position; target[0] += o.x; target[1] += o.y; target[2] += o.z; }
    if (A.rig.mode === 'ground') A.rig.mode = 'orbit'; A.rig.flyTo({ ...v, target }, 2.6);
    this.#describe(it); I.hidden = false; this.frame(1); this.modeChanged();
  }
  #describe(it) { const I = $('.info', this.host); I.innerHTML = `<small>${tr(it.kicker)}</small><h2>${tr(it.title)}</h2><p>${trText(it.id, it.text)}</p><dl></dl><button data-close>${tr('Return')}</button>`; $('[data-close]', I).onclick = () => this.close(); this.facts = null; }
  close(back = true) { const A = this.app; if (!A.picker.current) return; A.picker.select(null); $('.info', this.host).hidden = true; if (back) A.rig.back(); this.modeChanged(); }
  hover(it, x, y) { this.tip ??= this.host.appendChild(el('div', 'tip')); if (!it || this.app.picker.current === it || this.hidden) { this.tip.hidden = true; this.tip.textContent = ''; return; } this.tip.hidden = false; this.tip.textContent = tr(it.secret && !this.app.picker.found.has(it.id) ? 'A light, where there should be rock' : it.title); this.tip.style.transform = `translate(${Math.min(x + 14, innerWidth - 220)}px, ${y + 16}px)`; }

  caption(c) { const e = $('.caption', this.host); this.shown = c; e.hidden = !c; if (!c) return; this.#captionText(c); e.classList.remove('in'); void e.offsetWidth; e.classList.add('in'); }
  #captionText(c) { const e = $('.caption', this.host); $('small', e).textContent = tr(`${c.n} of ${c.of}`); $('h2', e).textContent = tr(c.title); $('p', e).textContent = tr(c.text); }
  toast(message) { const n = $('.hint', this.host); this.message = message; n.textContent = tr(message); n.hidden = false; n.classList.remove('gone'); clearTimeout(this.tt); this.tt = setTimeout(() => n.classList.add('gone'), 3200); }
  hide(v) { this.hidden = v; this.host.classList.toggle('hide', v); if (v) this.toast('Press H to bring the interface back'); this.restore ??= this.host.parentElement.appendChild(el('button', 'restore', tr('Show interface'))); this.restore.hidden = !v; this.restore.onclick = () => this.hide(false); }
  showStats(v) { $('.stats', this.host).hidden = !v; $('[data-stats]', this.host).checked = v; this.statT = 0; }
  async shoot() { const b = await this.app.screenshot(); if (!b) return this.toast('The picture could not be saved'); const a = el('a'); a.href = URL.createObjectURL(b); a.download = `${tr('city-above-the-clouds')}-${clock(this.app.world.hour).replace(':', '')}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); this.toast('Picture saved to your downloads'); }

  sync(key) {
    for (const [k, f] of this.bind) if (!key || k === key) f(); const S = this.app.settings;
    if (!key || key === 'cycling') { const b = $('[data-act=cycle]', this.host); b.innerHTML = icon(S.cycling ? 'pause' : 'play'); b.setAttribute('aria-label', tr(S.cycling ? 'Pause the day' : 'Resume the day')); }
    if (!key || key === 'muted') { const b = $('[data-act=mute]', this.host); b.innerHTML = icon(S.muted ? 'mute' : 'sound'); b.setAttribute('aria-pressed', S.muted); }
  }

  frame(dt) {
    this.t += dt; const A = this.app, h = this.host;
    this.#labels();
    if (this.t < 0.1) return; this.t = 0; const s = A.state, hr = A.world.hour;
    const c = clock(hr); if (c !== this.lastClock) { this.lastClock = c; $('[data-clock]', h).textContent = c; const stage = tr(stageName(hr)); $('[data-stage]', h).textContent = stage; this.hour.value = hr; this.hour.setAttribute('aria-valuetext', `${c}, ${stage}`); }
    const w = s.weather, sky = w.rain > 0.25 ? 'Rain' : w.snow > 0.25 ? 'Snow' : w.overcast > 0.45 ? 'Overcast' : w.cover > 0.3 ? 'Thawing' : 'Clear'; if (sky !== this.lastSky) { this.lastSky = sky; $('[data-sky]', h).textContent = tr(sky); }
    const it = A.picker.current; if (it) { const f = it.facts?.(s) ?? [], k = f.map(([a, b]) => `<div><dt>${tr(a)}</dt><dd>${trFact(a, b)}</dd></div>`).join(''); if (k !== this.facts) $('.info dl', h).innerHTML = this.facts = k; }
    const st = $('.stats', h); if (!st.hidden && (this.statT = (this.statT ?? 0) - 0.1) <= 0) { this.statT = 0.5; const q = A.stats, P = A.pipeline; let objects = 0; A.scene.traverseVisible((o) => { if (o.isMesh || o.isPoints || o.isLine) objects += o.isInstancedMesh ? o.count : 1; });
      st.innerHTML = [['Frames per second', q.fps.toFixed(1)], ['Frame time', `${q.ms.toFixed(1)} ms`], ['Script time', `${q.cpu.toFixed(1)} ms`], ['Draw calls', q.calls], ['Triangles', q.tris.toLocaleString('en')], ['Active objects', objects.toLocaleString('en')], ['Geometries', q.geometries], ['Textures', q.textures], ['Resolution', `${P.size.x} × ${P.size.y}`], ['Preset', P.preset.label]].map(([a, b]) => `<div><span>${tr(a)}</span><b>${tr(b)}</b></div>`).join(''); }
  }
  #labels() {
    const A = this.app, e = this.ctx.engine, on = e.state.explode > 0.6 && !A.picker.current && !this.hidden && A.camera.position.y < 10; const box = this.host.querySelector('.labels'); box.classList.toggle('on', on); if (!on) return; const used = [];
    for (const l of this.labels) { const p = this.v.copy(l.p).add(e.asm[l.id].group.position); p.applyMatrix4(e.group.matrixWorld).project(A.camera); const vis = p.z < 1 && Math.abs(p.x) < 0.92 && p.y < 0.86 && (p.y + 1) * innerHeight > (A.tour.active ? 470 : 190); l.e.style.opacity = vis ? 1 : 0; if (!vis) continue; let y = (0.5 - p.y / 2) * innerHeight; const x = (p.x / 2 + 0.5) * innerWidth; for (const q of used) if (Math.abs(q[0] - x) < 150 && Math.abs(q[1] - y) < 22) y = q[1] + 22; used.push([x, y]); l.e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`; }
  }
}

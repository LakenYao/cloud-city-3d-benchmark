// AURELIA — The City Above the Clouds
// Application entry point: boots the renderer and every subsystem, runs the main loop,
// coordinates UI state, picking, audio activation, screenshots, adaptive resolution and telemetry.
import * as THREE from 'three';
import { createEnvironment, WEATHER_LIST } from './systems/environment.js';
import { createMaterialLibrary } from './core/materials.js';
import { createWorld } from './world/world.js';
import { createPost } from './systems/post.js';
import { CameraRig, PRESETS, TOUR_SHOTS } from './systems/camera.js';
import { createAudio } from './systems/audio.js';
import { createUI, formatClock } from './ui/ui.js';
import { SEED, WATERFALL } from './world/geography.js';
import { BASE_OMEGA } from './world/mechanics.js';
import {
  initLanguage, getLang, setLang, toggleLang, onLangChange, t,
  localizeSelectables, localizeShots,
} from './core/i18n.js';

const $ = (id) => document.getElementById(id);
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const QUALITY = [
  { name: 'Performance', dpr: 0.8, bypass: true, shadow: 1024, reflection: 256, particles: 0 },
  { name: 'Balanced', dpr: 1.25, bypass: false, shadow: 2048, reflection: 512, particles: 1 },
  { name: 'Cinematic', dpr: 2.0, bypass: false, shadow: 4096, reflection: 768, particles: 2 },
];

const qp = new URLSearchParams(location.search);
const qpQuality = qp.has('quality') ? clamp(parseInt(qp.get('quality'), 10) || 0, 0, 2) : null;
// Resolve the interface language first (?lang=zh → saved choice → English) so the loading
// veil and every static label are already in the right language before boot begins.
initLanguage(qp.get('lang'));

function setLoaderEarly(pct, note) {
  const f = $('loaderFill'), n = $('loaderNote');
  if (f) f.style.width = pct + '%';
  if (n && note) n.textContent = note;
}

function fail(message, err) {
  console.error('[Aurelia]', message, err || '');
  const loader = $('loader');
  if (loader) {
    loader.innerHTML = `<div class="loader-inner"><p class="loader-kicker">${t('loader.failKicker')}</p><h1 class="loader-title" style="font-size:42px;letter-spacing:.08em">${t('loader.failTitle')}</h1>
      <p class="loader-sub" style="max-width:540px;font-style:normal;font-size:16px;line-height:1.5">${message}</p>
      <p class="loader-note" style="margin-top:18px">${t('loader.failHint')}</p></div>`;
    loader.style.opacity = '1'; loader.style.visibility = 'visible';
  }
  document.body.classList.remove('is-loading');
}

async function boot() {
  // ------------------------------------------------------------------ renderer
  const canvas = $('scene');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false, alpha: false });
  } catch (err) {
    fail(t('loader.webgl'), err);
    return;
  }
  if (!renderer.capabilities.isWebGL2) { fail(t('loader.webgl2')); return; }

  setLoaderEarly(14, t('loader.note1'));
  await nextFrame();

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // Shadow maps are refreshed on a cadence matched to the quality preset (see frame()).
  renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = false;
  renderer.setPixelRatio(1);
  renderer.setSize(window.innerWidth, window.innerHeight, false);

  // identify the GPU so software rasterisers get a sensible default preset & label
  let rendererLabel = 'WebGL 2';
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) rendererLabel = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL));
    else rendererLabel = String(gl.getParameter(gl.RENDERER));
  } catch { /* ignore */ }
  const softGPU = /swiftshader|llvmpipe|software|basic render/i.test(rendererLabel);
  const gpuLabel = rendererLabel.replace(/^ANGLE \(/, '').replace(/\)$/, '').split(',').slice(0, 2).join(' · ').slice(0, 42);
  rendererLabel = softGPU ? t('stats.rendererSoftware') : gpuLabel;

  // ------------------------------------------------------------------ scene, environment, materials
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 2400);

  const env = createEnvironment();
  const state = {
    time: 17.4, cycleSpeed: 0.15, weather: 'clear', wind: 0.55,
    engineSpeed: 1, animSpeed: 1, exploded: false, explodeAmount: 0,
    exposure: 1, quality: 1, volume: 0.65, muted: false,
    uiHidden: false, statsOpen: false, discoverOpen: false, tourActive: false,
    selectedId: null, preset: 'hero', dprScale: 1, resolution: '',
  };
  if (qp.has('time')) state.time = ((parseFloat(qp.get('time')) % 24) + 24) % 24;
  if (qp.has('weather') && WEATHER_LIST.some((w) => w.id === qp.get('weather'))) state.weather = qp.get('weather');
  if (qp.has('wind')) state.wind = clamp(parseFloat(qp.get('wind')) || 0, 0, 1);
  if (qp.has('exploded')) state.exploded = qp.get('exploded') === '1' || qp.get('exploded') === 'true';
  env.windLevel = state.wind;
  env.setWeather(state.weather);
  if (qp.has('weather')) { // URL-selected weather starts fully established rather than easing in
    for (const k of ['cloud', 'rain', 'snow', 'fog', 'sunMul', 'ambMul', 'windMul']) env.wCur[k] = env.wTargets[k];
    env.cloudCover = env.wCur.cloud; env.rain = env.wCur.rain; env.snow = env.wCur.snow; env.fogAmount = env.wCur.fog;
    env.wetness = clamp(env.rain + env.cloudCover * 0.18, 0, 1);
    env.snowCover = env.snow > 0.15 ? clamp(env.snow, 0, 1) : 0;
  }
  env.update(0, state.time);
  env.time = state.time;

  const mats = createMaterialLibrary();
  const initQuality = qpQuality !== null ? qpQuality : (softGPU ? 0 : 1);
  state.quality = initQuality;

  setLoaderEarly(34, t('loader.note2'));
  await nextFrame();

  // ------------------------------------------------------------------ the world
  const world = createWorld(scene, renderer, env, mats, {
    quality: initQuality, shadowSize: QUALITY[initQuality].shadow, reflectionSize: QUALITY[initQuality].reflection,
  });
  if (state.exploded) { world.engine.state.exploded = 1; world.engine.state.explodedTarget = 1; world.engine.applyExploded(); }

  setLoaderEarly(76, t('loader.note3'));
  await nextFrame();

  const post = createPost(renderer, scene, camera);

  // ------------------------------------------------------------------ camera rig, audio
  let ui = null, audio = null, ready = false;
  const audioState = { started: false, freshStart: false };

  const hooks = {
    getTime: () => state.time,
    setTime: (t) => { state.time = ((t % 24) + 24) % 24; env.time = state.time; if (ui) ui.syncTime(); },
    getAirship: (i) => world.transport.airships[i]?.root,
    onTourShot: (i, shot) => { if (ui) ui.setTourShot(i, shot.title, shot.subtitle, TOUR_SHOTS.length); },
  };

  const rig = new CameraRig(camera, canvas, {
    hooks,
    onUserInteract: () => { /* any drag/zoom immediately breaks tour or tweens inside the rig */ },
    onFocusChange: (id) => { if (id === null) { /* handled by selection UI */ } },
    onTweenEnd: (id) => { if (id) { const s = world.selectablesById[id]; if (s && ui) ui.markDiscover(id); } },
    onTourStateChange: () => {
      state.tourActive = rig.tour.active;
      if (ui) ui.setTourState();
    },
    onTourEnd: (completed) => {
      state.tourActive = false;
      if (ui) {
        ui.setTourState();
        ui.setTourProgress(0);
        if (completed) ui.showToast(t('toast.tourComplete'), 3200);
        else ui.showToast(t('toast.tourStopped'), 1800);
      }
      ui?.syncPreset(null); state.preset = null;
    },
    onReset: () => {},
  });

  try { audio = createAudio(); } catch (err) { console.warn('[Aurelia] Audio unavailable', err); }

  // ------------------------------------------------------------------ quality & resize
  function applyResolution() {
    const cfg = QUALITY[state.quality];
    const base = Math.min(window.devicePixelRatio || 1, cfg.dpr);
    const pr = Math.max(0.5, base * state.dprScale);
    renderer.setPixelRatio(pr);
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    post.setSize(window.innerWidth, window.innerHeight);
    state.resolution = `${renderer.domElement.width}×${renderer.domElement.height} @${pr.toFixed(2)}`;
  }

  function applyQuality(q, silent = false) {
    q = clamp(q, 0, 2);
    state.quality = q;
    const cfg = QUALITY[q];
    state.dprScale = 1;
    world.applyQuality(q);
    post.setQuality(q);
    post.setBypass(cfg.bypass);
    applyResolution();
    if (ui) ui.syncQuality();
    renderer.shadowMap.needsUpdate = true;
    if (!silent && ui) {
      ui.showToast(t('toast.quality', { q: t('quality.' + q), bypass: cfg.bypass ? t('toast.qualityBypass') : '' }), 2000);
    }
  }

  function onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(renderer.getPixelRatio());
    renderer.setSize(w, h, false);
    post.setSize(w, h);
    state.resolution = `${renderer.domElement.width}×${renderer.domElement.height} @${renderer.getPixelRatio().toFixed(2)}`;
  }
  window.addEventListener('resize', onResize);
  window.addEventListener('orientationchange', () => setTimeout(onResize, 120));

  // ------------------------------------------------------------------ picking / selection
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const MECH_IDS = new Set(['engine', 'turbines', 'pistons', 'clockwork']);
  let pointerDown = null;

  function focusPointOf(id) {
    const s = world.selectablesById[id];
    if (!s) return null;
    if (s.focus?.follow) { try { const p = s.focus.follow(); if (p) return p.clone ? p.clone() : new THREE.Vector3(p.x, p.y, p.z); } catch { /* ignore */ } }
    const p = s.focus?.position || [0, 0, 0];
    return new THREE.Vector3(p[0], p[1], p[2]);
  }

  function selectObject(id, point = null, opts = {}) {
    const s = world.selectablesById[id];
    if (!s) return false;
    if (state.tourActive) stopTour();
    document.body.classList.remove('controls-open');
    state.selectedId = id;
    const scale = MECH_IDS.has(id) ? 0.62 : (id === 'airship' || id === 'train' ? 0.55 : 0.95);
    world.highlight.setHighlight(point || focusPointOf(id), scale);
    ui.setSelected(id);
    ui.closeDiscover();
    if (opts.immediate) jumpToFocus(id);
    else rig.focusOn(s.focus, { id });
    return true;
  }

  function clearSelectionVisual() {
    state.selectedId = null;
    world.highlight.setHighlight(null);
    if (ui) ui.setSelected(null);
  }

  function deselect(returnView = false) {
    clearSelectionVisual();
    if (returnView) { if (rig.back()) { /* tween started */ } }
  }

  function jumpToFocus(id) {
    const s = world.selectablesById[id]; if (!s) return;
    const f = s.focus || {};
    const target = focusPointOf(id);
    const dist = f.distance ?? 30;
    const theta = f.azimuth !== undefined ? f.azimuth : rig.theta + 0.35;
    const phi = f.height !== undefined ? Math.acos(clamp(f.height / dist, -0.95, 0.95)) : rig.phi;
    rig.setSphericalImmediate({ target: [target.x, target.y, target.z], radius: dist, theta, phi, fov: f.fov ?? 45 });
    if (f.follow) { rig.followFn = f.follow; rig.focusId = id; }
    state.preset = null; ui?.syncPreset(null);
  }

  canvas.addEventListener('pointerdown', (e) => {
    pointerDown = (e.button === 0) ? { x: e.clientX, y: e.clientY, t: performance.now() } : null;
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!pointerDown || e.button !== 0) { pointerDown = null; return; }
    const moved = Math.hypot(e.clientX - pointerDown.x, e.clientY - pointerDown.y);
    const dt = performance.now() - pointerDown.t;
    pointerDown = null;
    if (moved > 6 || dt > 600) return;
    if (!ready) return;
    const rect = canvas.getBoundingClientRect();
    ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    let hit = null;
    try { hit = raycaster.intersectObjects(world.pickMeshes, false)[0] || null; } catch (err) { console.warn('pick failed', err); }
    if (hit && hit.object.userData._pickId) selectObject(hit.object.userData._pickId, hit.point);
    else if (state.selectedId) deselect(false);
  });

  // ------------------------------------------------------------------ tour control
  function startTour() {
    if (state.tourActive) return;
    clearSelectionVisual();
    ui.closeDiscover(); ui.toggleStats(false); document.body.classList.remove('controls-open');
    rig.startTour();
    state.tourActive = rig.tour.active;
    state.preset = null; ui.syncPreset(null);
    ui.setTourState(); ui.setTourShot(0, TOUR_SHOTS[0].title, TOUR_SHOTS[0].subtitle, TOUR_SHOTS.length);
  }
  function stopTour() {
    rig.stopTour();
    state.tourActive = false;
    ui.setTourState(); ui.syncPreset(null);
  }
  function toggleTour() { if (state.tourActive || rig.tour.active) stopTour(); else startTour(); }

  // ------------------------------------------------------------------ audio activation
  function ensureAudio() {
    if (!ready || !audio || audioState.started) return;
    try {
      audio.start();
      audio.setVolume(state.volume);
      audio.setMuted(state.muted);
      audioState.started = true;
      audioState.freshStart = true;
      if (audio.context && audio.context.state === 'suspended') audio.context.resume();
    } catch (err) { console.warn('[Aurelia] Could not start audio', err); }
  }
  const gestureHandler = (e) => {
    if (e.type === 'keydown' && e.key === 'Tab') return;
    ensureAudio();
  };
  window.addEventListener('pointerdown', gestureHandler, true);
  window.addEventListener('keydown', gestureHandler, true);

  // ------------------------------------------------------------------ UI context
  const ctx = {
    state, env, world, rig, post, renderer, camera, scene, domElement: canvas, seed: SEED,
    engineBaseOmega: BASE_OMEGA, audioState,
    setTime: (t) => {
      state.time = ((t % 24) + 24) % 24;
      env.time = state.time;
      env.update(0, state.time);
      ui.syncTime();
    },
    setWeather: (name) => {
      state.weather = name; env.setWeather(name);
      ui.showToast(t('toast.weather.' + name) || name, 1800);
    },
    setLanguage: (lang) => setLang(lang),
    toggleLanguage: () => toggleLang(),
    setQuality: (q) => applyQuality(q),
    toggleExplode: () => {
      state.exploded = !state.exploded;
      ui.syncExploded();
      if (state.exploded) ui.showToast(t('toast.explode'), 2400);
    },
    setVolume: (v) => { if (audio) audio.setVolume(v); },
    setMuted: (m) => { state.muted = m; if (audio) audio.setMuted(m); ui.syncVolume(); },
    toggleMute: (fromButton = false) => {
      // The very first trusted gesture may also be the Sound button itself. In that case
      // ensureAudio() has just started the soundscape; keep sound on instead of muting it.
      // Keyboard M (fromButton false) always toggles the mute state.
      if (fromButton && audioState.freshStart) {
        audioState.freshStart = false;
        state.muted = false;
        if (audio) { audio.setMuted(false); audio.setVolume(state.volume); }
        ui.showToast(t('toast.soundOn'), 1200);
        ui.syncVolume();
        return;
      }
      state.muted = !state.muted;
      if (audio && audioState.started) audio.setMuted(state.muted);
      if (state.muted) ui.showToast(t('toast.soundMuted'), 1200);
      else { ensureAudio(); ui.showToast(t('toast.soundOn'), 1200); }
      ui.syncVolume();
    },
    toggleFullscreen: () => {
      const d = document;
      if (!d.fullscreenElement) {
        (d.documentElement.requestFullscreen?.() || Promise.reject(new Error('unsupported'))).catch(() => ui.showToast(t('toast.fullscreen'), 2000));
      } else d.exitFullscreen?.();
    },
    capture: () => { captureRequested = true; },
    setPreset: (name) => {
      if (!PRESETS[name]) return;
      if (state.tourActive) stopTour();
      clearSelectionVisual();
      rig.setPreset(name);
      state.preset = name; ui.syncPreset(name);
      document.body.classList.remove('controls-open');
    },
    select: (id) => selectObject(id),
    deselect: () => deselect(true),
    back: () => { if (rig.back()) clearSelectionVisual(); else ui.showToast(t('toast.noPrev'), 1600); },
    refocus: () => {
      if (!state.selectedId) return;
      const s = world.selectablesById[state.selectedId];
      const pv = rig.prevView;
      rig.focusOn(s.focus, { id: state.selectedId });
      rig.prevView = pv;
      world.highlight.setHighlight(focusPointOf(state.selectedId), MECH_IDS.has(state.selectedId) ? 0.62 : 0.95);
    },
    toggleTour, startTour, stopTour,
    reset: () => {
      if (state.tourActive) stopTour();
      rig.reset();
      state.preset = 'hero'; ui.syncPreset('hero');
      state.time = 17.4; env.time = 17.4; env.setWeather('clear');
      state.weather = 'clear'; state.wind = 0.55; env.windLevel = 0.55;
      state.cycleSpeed = 0.15; state.engineSpeed = 1; state.animSpeed = 1;
      state.exploded = false; state.exposure = 1; state.volume = 0.65; state.muted = false;
      if (audio) { audio.setVolume(state.volume); audio.setMuted(false); }
      clearSelectionVisual();
      rig.prevView = null;
      ui.closeDiscover(); ui.toggleStats(false); ui.syncAll();
      ui.showToast(t('toast.reset'), 2000);
    },
  };

  // ------------------------------------------------------------------ UI
  ui = createUI(ctx);
  state.dprScale = 1;

  // URL-driven initial state
  if (qpQuality !== null) applyQuality(initQuality, true);
  else { world.applyQuality(initQuality); post.setQuality(initQuality); post.setBypass(QUALITY[initQuality].bypass); applyResolution(); }
  if (qp.has('ui') && qp.get('ui') === '0') ui.setUIHidden(true);
  if (qp.has('cam') && PRESETS[qp.get('cam')]) {
    rig.setViewImmediate(qp.get('cam')); state.preset = qp.get('cam'); ui.syncPreset(state.preset);
  }
  if (qp.has('select') && world.selectablesById[qp.get('select')]) {
    // jump straight to the object for tooling / deep links
    selectObject(qp.get('select'), null, { immediate: true });
  }
  if (qp.has('nofx') && qp.get('nofx') === '1') post.setBypass(true);
  ui.syncExploded();

  // ------------------------------------------------------------------ telemetry
  let last = performance.now();
  let simTime = 0;
  let frameCount = 0;
  let captureRequested = false;
  let fpsTime = 0, fpsFrames = 0, fps = 0;
  let msSum = 0, msFrames = 0, frameMs = 0;
  let statsAcc = 0;
  const measured = {
    fps: 0, frameMs: 0, drawCalls: 0, triangles: 0, objects: world.stats.worldMeshes, geometries: 0, textures: 0,
    preset: t('quality.' + state.quality), resolution: state.resolution || '—', renderer: rendererLabel,
  };
  const objectCount = world.stats.worldMeshes + world.clouds.meshes.length + 1;
  const renderInfo = {
    fps: 0, frameMs: 0, drawCalls: 0, triangles: 0, objects: objectCount, geometries: 0, textures: 0,
    preset: t('quality.' + state.quality), resolution: state.resolution || '—', renderer: rendererLabel,
  };

  // ------------------------------------------------------------------ language
  // One switch fans out to everything: static DOM (i18n.applyI18nDOM), dynamic UI copy,
  // landmark registry, tour captions, and the lettering painted on signs and clock dials.
  function applyLanguage(lang, meta = {}) {
    const code = lang === 'zh' ? 'zh' : 'en';
    mats.setLanguage(code);
    localizeSelectables(world.selectables, code);
    localizeShots(TOUR_SHOTS, code);
    rendererLabel = softGPU ? t('stats.rendererSoftware') : gpuLabel;
    measured.preset = t('quality.' + state.quality);
    measured.renderer = rendererLabel;
    Object.assign(renderInfo, measured);
    if (rig.tour.active && rig.tourState) {
      const shot = TOUR_SHOTS[rig.tourState.index] || TOUR_SHOTS[0];
      if (shot) { rig.tourState.title = shot.title; rig.tourState.subtitle = shot.subtitle; }
    }
    if (ui) {
      ui.refreshLanguage();
      if (meta.announce) ui.showToast(t('toast.lang'), 1800);
    }
    return code;
  }
  onLangChange((lang, meta) => applyLanguage(lang, meta));
  applyLanguage(getLang(), { announce: false });

  // adaptive resolution (only hardware GPUs and only without an explicit quality override)
  const adaptive = !softGPU && qpQuality === null;
  let adaptTime = 0, adaptFrames = 0, warmup = 0;

  function adapt(dtRaw) {
    if (!adaptive) return;
    warmup += dtRaw;
    if (warmup < 5) return;
    adaptTime += dtRaw; adaptFrames++;
    if (adaptTime < 3.2) return;
    const avgMs = (adaptTime / adaptFrames) * 1000;
    adaptTime = 0; adaptFrames = 0;
    let changed = false;
    if (avgMs > 30 && state.dprScale > 0.64) { state.dprScale = Math.max(0.6, state.dprScale * 0.86); changed = true; }
    else if (avgMs < 15.2 && state.dprScale < 1) { state.dprScale = Math.min(1, state.dprScale * 1.08); changed = true; if (state.dprScale > 0.985) state.dprScale = 1; }
    if (changed) applyResolution();
  }

  function takeScreenshot() {
    try {
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      const d = new Date();
      const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}${String(d.getSeconds()).padStart(2, '0')}`;
      a.download = `aurelia-${stamp}.png`; a.href = url;
      document.body.appendChild(a); a.click(); a.remove();
      if (ui) ui.showToast(t('toast.shotOk'), 2000);
    } catch (err) { console.warn('screenshot failed', err); if (ui) ui.showToast(t('toast.shotFail'), 2000); }
  }

  const waterfallPos = new THREE.Vector3(WATERFALL.x, WATERFALL.y + 3, WATERFALL.z);

  // ------------------------------------------------------------------ main loop
  function frame(now) {
    requestAnimationFrame(frame);
    const rawDt = Math.max(0.0001, (now - last) / 1000);
    last = now;
    const dtRaw = Math.min(rawDt, 0.25);
    const dt = Math.min(rawDt, 0.1);
    simTime += dt;
    frameCount++;

    // ---- camera & tour
    rig.update(dt, simTime);
    if (rig.tourState.active) ui.setTourProgress(rig.tourState.progress);

    // ---- time of day
    if (!state.tourActive) state.time = (state.time + state.cycleSpeed * dt) % 24;
    env.windLevel = state.wind;
    env.setWeather(state.weather);
    env.update(dt, state.time);
    renderer.toneMappingExposure = env.exposure * state.exposure;

    // ---- world simulation
    world.update(dt, simTime, {
      engineSpeed: state.engineSpeed, animSpeed: state.animSpeed, exploded: state.exploded ? 1 : 0,
      camera, height: window.innerHeight,
    });
    state.explodeAmount = world.engine.state.exploded;
    state.windLevel = state.wind;

    // moving-object highlight tracking
    if (state.selectedId) {
      const s = world.selectablesById[state.selectedId];
      if (s && s.focus && s.focus.follow) {
        try {
          const p = s.focus.follow();
          if (p) world.highlight.setHighlight(p, state.selectedId === 'airship' || state.selectedId === 'train' ? 0.55 : 0.62);
        } catch { /* ignore */ }
      }
    }

    // ---- audio
    if (audio && audioState.started) {
      try {
        audio.update(dt, simTime, {
          env, camera, engineSpeed: state.engineSpeed, animSpeed: state.animSpeed,
          airships: world.transport.airships, waterfallPos,
        });
      } catch (err) { console.warn('audio update failed', err); audioState.started = false; }
    }

    // ---- render
    post.update(dt, simTime, env, rig, camera);
    const shadowEvery = state.quality === 0 ? 3 : state.quality === 1 ? 2 : 1;
    if ((frameCount - 1) % shadowEvery === 0) renderer.shadowMap.needsUpdate = true;
    renderer.info.reset();
    post.render(dt);
    if (captureRequested) { captureRequested = false; takeScreenshot(); }

    // ---- measured telemetry
    fpsTime += rawDt; fpsFrames++;
    msSum += rawDt; msFrames++; // wall-clock frame time (unclamped, so slow devices report honestly)
    if (fpsTime >= 0.5) {
      fps = fpsFrames / fpsTime; fpsTime = 0; fpsFrames = 0;
      frameMs = (msSum / msFrames) * 1000; msSum = 0; msFrames = 0;
      measured.fps = fps; measured.frameMs = frameMs;
      measured.drawCalls = renderer.info.render.calls;
      measured.triangles = renderer.info.render.triangles;
      measured.geometries = renderer.info.memory.geometries;
      measured.textures = renderer.info.memory.textures;
      measured.objects = objectCount;
      measured.preset = t('quality.' + state.quality);
      measured.resolution = state.resolution || '—';
      measured.renderer = rendererLabel;
      Object.assign(renderInfo, measured);
    }
    ui.tick(dt);
    ui.updateStats(dtRaw, renderInfo);

    // ---- adaptive resolution
    adapt(dtRaw);

    // ---- finish loading after the first real frames
    if (!ready && frameCount >= 2) {
      ready = true;
      ui.hideLoader();
      if (api) api.ready = true;
      if (qp.get('tour') === '1') setTimeout(() => { if (ready) startTour(); }, 700);
    }
  }

  // ------------------------------------------------------------------ public API / debug hooks
  const api = {
    ready: false,
    get audioStarted() { return audioState.started; },
    state, env, world, rig, post, camera, scene, renderer, QUALITY, TOUR_SHOTS, PRESETS,
    get ui() { return ui; }, get audio() { return audio; }, ctx,
    get lang() { return getLang(); },
    setLanguage: (lang) => setLang(lang),
    toggleLanguage: () => toggleLang(),
    measured: renderInfo,
    setTime: (t) => { ctx.setTime(t); },
    setWeather: (name) => { state.weather = name; env.setWeather(name); },
    setWeatherInstant: (name) => {
      state.weather = name; env.setWeather(name);
      for (const k of ['cloud', 'rain', 'snow', 'fog', 'sunMul', 'ambMul', 'windMul']) env.wCur[k] = env.wTargets[k];
      env.cloudCover = env.wCur.cloud; env.rain = env.wCur.rain; env.snow = env.wCur.snow; env.fogAmount = env.wCur.fog;
      env.wetness = clamp(env.rain + env.cloudCover * 0.18, 0, 1);
      env.snowCover = env.snow > 0.15 ? clamp(env.snow, 0, 1) : 0;
      ui.syncWeather && ui.syncWeather();
    },
    setQuality: (q) => applyQuality(q, true),
    setPreset: (name) => { ctx.setPreset(name); },
    jumpTo: (name) => {
      if (!PRESETS[name]) return;
      if (state.tourActive) stopTour();
      rig.setViewImmediate(name); state.preset = name; ui.syncPreset(name); clearSelectionVisual();
    },
    jumpToFocus: (id) => { jumpToFocus(id); },
    select: (id) => selectObject(id),
    selectImmediate: (id) => selectObject(id, null, { immediate: true }),
    deselect: () => { clearSelectionVisual(); rig.prevView = null; },
    toggleExplode: () => ctx.toggleExplode(),
    setExploded: (on) => { state.exploded = !!on; ui.syncExploded(); },
    setExplodedImmediate: (v) => {
      state.exploded = v >= 0.5; ui.syncExploded();
      world.engine.state.exploded = v; world.engine.state.explodedTarget = v; world.engine.applyExploded();
    },
    startTour: () => startTour(), stopTour: () => stopTour(), toggleTour: () => toggleTour(),
    hideUI: (h) => ui.setUIHidden(!!h),
    snapshot: () => ({
      lang: getLang(), time: state.time, weather: state.weather, wind: state.wind, engineSpeed: state.engineSpeed, animSpeed: state.animSpeed,
      exploded: state.exploded, explodeAmount: state.explodeAmount, quality: state.quality, preset: state.preset,
      selectedId: state.selectedId, tourActive: state.tourActive, uiHidden: state.uiHidden,
      fps: renderInfo.fps, frameMs: renderInfo.frameMs, drawCalls: renderInfo.drawCalls, triangles: renderInfo.triangles,
      objects: renderInfo.objects, geometries: renderInfo.geometries, textures: renderInfo.textures,
      resolution: renderInfo.resolution, renderer: renderInfo.renderer,
      camera: { pos: camera.position.toArray(), target: rig.target.toArray(), radius: rig.radius, theta: rig.theta, phi: rig.phi },
      engine: { speed: world.engine.state.speed, rpm: world.engine.state.speed * BASE_OMEGA * 60 / (Math.PI * 2), exploded: world.engine.state.exploded },
      gearAngles: world.engine.gears.map((g) => ({ id: g.id, teeth: g.teeth, ratio: g.ratio, angle: g.pivot.rotation.z })),
      rigMode: rig.mode,
    }),
    captureNow: () => { takeScreenshot(); },
    // used by verification scripts to sample from the WebGL canvas
    canvas, camera,
  };
  window.__aurelia = api;

  // first frames
  last = performance.now();
  requestAnimationFrame(frame);

  // resize after fonts settle (cosmetic)
  window.addEventListener('load', () => setTimeout(onResize, 60));
}

boot().catch((err) => fail(t('loader.unexpected'), err));

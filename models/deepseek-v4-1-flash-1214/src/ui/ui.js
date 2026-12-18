// Interface layer: binds every visible control in index.html to the application
// context, updates readouts and live telemetry, and manages panels & keyboard shortcuts.
import { PRESETS } from '../systems/camera.js';
import { t, PHASE_KEYS, getLang } from '../core/i18n.js';

const $ = (id) => document.getElementById(id);
const pad2 = (n) => String(n).padStart(2, '0');

export function formatClock(t) {
  const tt = ((t % 24) + 24) % 24;
  const h = Math.floor(tt), m = Math.floor((tt - h) * 60);
  return `${pad2(h)}:${pad2(m)}`;
}

export function phaseFor(t) {
  const tt = ((t % 24) + 24) % 24;
  if (tt < 3.6) return 'Midnight';
  if (tt < 4.8) return 'Deep Night';
  if (tt < 6.0) return 'Early Dawn';
  if (tt < 7.4) return 'Golden Sunrise';
  if (tt < 10.8) return 'Bright Morning';
  if (tt < 14.6) return 'Midday';
  if (tt < 16.8) return 'Late Afternoon';
  if (tt < 18.6) return 'Golden Hour';
  if (tt < 19.5) return 'Sunset';
  if (tt < 20.6) return 'Blue Hour';
  if (tt < 22.6) return 'Moonlit Night';
  return 'Midnight';
}

// Phase names returned by phaseFor() are canonical English keys; the UI renders them through t().
export function phaseLabel(phase) {
  return t(PHASE_KEYS[phase] || 'phase.midnight');
}

const DISCOVER_GROUPS = [
  { key: 'discover.group.civic', ids: ['clocktower', 'observatory', 'dock', 'station', 'beacon', 'lift', 'train', 'airship', 'windmill0', 'windmill1', 'windmill2', 'windmill3'] },
  { key: 'discover.group.town', ids: ['meridian', 'wayfarer', 'factory', 'workshop', 'kettle', 'books', 'botanica', 'windward'] },
  { key: 'discover.group.engine', ids: ['engine', 'turbines', 'pistons'] },
  { key: 'discover.group.mech', ids: ['clockwork'] },
];

const TOUR_COUNT = 8;

export function createUI(ctx) {
  const { state, world, env, rig } = ctx;
  const selectablesById = world.selectablesById;
  let toastTimer = 0;
  let lastStatsSync = 0;
  let hudSyncAccum = 0;

  // --------------------------------------------------------------- element refs
  const el = {
    timeRange: $('timeRange'), timeVal: $('timeVal'), cycleRange: $('cycleRange'), cycleVal: $('cycleVal'),
    windRange: $('windRange'), windVal: $('windVal'), engineRange: $('engineRange'), engineVal: $('engineVal'),
    engineHint: $('engineHint'), animRange: $('animRange'), animVal: $('animVal'),
    exposureRange: $('exposureRange'), exposureVal: $('exposureVal'), volumeRange: $('volumeRange'), volumeVal: $('volumeVal'),
    weatherSeg: $('weatherSeg'), qualitySeg: $('qualitySeg'), weatherVal: $('weatherVal'), qualityVal: $('qualityVal'),
    btnExplode: $('btnExplode'), explodeFill: $('explodeFill'),
    statusTime: $('statusTime'), statusPhase: $('statusPhase'), statusWeather: $('statusWeather'),
    infoPanel: $('infoPanel'), infoKicker: $('infoKicker'), infoTitle: $('infoTitle'), infoSubtitle: $('infoSubtitle'), infoDesc: $('infoDesc'),
    discoverPanel: $('discoverPanel'), discoverList: $('discoverList'), statsPanel: $('statsPanel'),
    tourHud: $('tourHud'), tourCount: $('tourCount'), tourTitle: $('tourTitle'), tourSub: $('tourSub'), tourFill: $('tourFill'),
    cameraBar: document.querySelector('.camera-bar'), btnTour: $('btnTour'), barTour: $('barTour'),
    loaderFill: $('loaderFill'), loaderNote: $('loaderNote'), toast: $('toast'), revealUI: $('revealUI'),
    controls: $('controls'), controlsToggle: $('controlsToggle'),
    btnLang: $('btnLang'), langLabel: $('langLabel'), audioLabel: $('audioLabel'), seedTag: $('seedTag'),
    stats: {
      fps: $('stFps'), ms: $('stMs'), calls: $('stCalls'), tris: $('stTris'), objects: $('stObjects'),
      geoms: $('stGeoms'), textures: $('stTextures'), preset: $('stPreset'), res: $('stRes'),
      renderer: $('stRenderer'),
    },
  };

  // --------------------------------------------------------------- range fill helper
  function setRange(input, value) {
    const min = parseFloat(input.min), max = parseFloat(input.max);
    const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
    input.style.setProperty('--pct', pct + '%');
    input.value = String(value);
  }

  // --------------------------------------------------------------- readouts & sync
  function syncTime() {
    const t = state.time;
    el.timeVal.textContent = formatClock(t);
    el.statusTime.textContent = formatClock(t);
    el.statusPhase.textContent = phaseLabel(phaseFor(t));
    setRange(el.timeRange, t);
  }

  function syncWeather() {
    const id = state.weather;
    const label = t('weatherLong.' + id) || id;
    el.statusWeather.textContent = label;
    el.weatherVal.textContent = label;
    el.weatherSeg.querySelectorAll('button').forEach((b) => {
      const on = b.dataset.weather === id;
      b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on));
    });
  }

  function syncQuality() {
    const q = state.quality;
    el.qualityVal.textContent = t('quality.' + q);
    el.qualitySeg.querySelectorAll('button').forEach((b) => {
      const on = Number(b.dataset.quality) === q;
      b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on));
    });
  }

  function syncPreset(name) {
    el.cameraBar.querySelectorAll('button[data-preset]').forEach((b) => b.classList.toggle('on', b.dataset.preset === name));
  }

  function syncVolume() {
    el.volumeVal.textContent = Math.round(state.volume * 100) + '%';
    setRange(el.volumeRange, state.volume);
    document.body.classList.toggle('audio-muted', state.muted);
    el.audioLabel.textContent = state.muted ? t('btn.audioMuted') : t('btn.audio');
  }

  function syncLanguageButton() {
    if (!el.btnLang) return;
    el.langLabel.textContent = t('btn.lang');
    el.btnLang.setAttribute('title', t('btn.langTitle'));
    el.btnLang.setAttribute('aria-label', t('btn.langAria'));
  }

  function syncExploded() {
    el.btnExplode.setAttribute('aria-pressed', String(state.exploded));
  }

  function syncTourButton() {
    const active = state.tourActive;
    el.btnTour.classList.toggle('active', active);
    el.barTour.classList.toggle('on', active);
    el.btnTour.querySelector('span').textContent = active ? t('btn.tourStop') : t('btn.tour');
    el.btnTour.setAttribute('title', active ? t('btn.tourTitleStop') : t('btn.tourTitle'));
    el.btnTour.setAttribute('aria-label', active ? t('btn.tourTitleStop') : t('btn.tourAria'));
  }

  function syncAll() {
    syncTime();
    setRange(el.cycleRange, state.cycleSpeed);
    el.cycleVal.textContent = `${state.cycleSpeed.toFixed(2)} ${t('unit.hps')}`;
    setRange(el.windRange, state.wind); el.windVal.textContent = state.wind.toFixed(2);
    setRange(el.engineRange, state.engineSpeed); el.engineVal.textContent = `${state.engineSpeed.toFixed(2)}×`;
    setRange(el.animRange, state.animSpeed); el.animVal.textContent = `${state.animSpeed.toFixed(2)}×`;
    setRange(el.exposureRange, state.exposure); el.exposureVal.textContent = state.exposure.toFixed(2);
    setRange(el.volumeRange, state.volume);
    syncWeather(); syncQuality(); syncVolume(); syncExploded(); syncTourButton();
    syncEngineHint(); syncLanguageButton();
    el.seedTag.textContent = t('panel.seed', { seed: ctx.seed });
  }

  function syncEngineHint() {
    const rpm = (ctx.engineBaseOmega * state.engineSpeed * 60) / (Math.PI * 2);
    el.engineHint.textContent = t('hint.engine', { rpm: rpm.toFixed(1) });
  }

  // --------------------------------------------------------------- control events
  el.timeRange.addEventListener('input', () => {
    ctx.setTime(parseFloat(el.timeRange.value), { fromSlider: true });
  });
  el.cycleRange.addEventListener('input', () => {
    state.cycleSpeed = parseFloat(el.cycleRange.value);
    el.cycleVal.textContent = `${state.cycleSpeed.toFixed(2)} ${t('unit.hps')}`;
    setRange(el.cycleRange, state.cycleSpeed);
  });
  el.windRange.addEventListener('input', () => {
    state.wind = parseFloat(el.windRange.value);
    el.windVal.textContent = state.wind.toFixed(2);
    setRange(el.windRange, state.wind);
  });
  el.engineRange.addEventListener('input', () => {
    state.engineSpeed = parseFloat(el.engineRange.value);
    el.engineVal.textContent = `${state.engineSpeed.toFixed(2)}×`;
    setRange(el.engineRange, state.engineSpeed);
    syncEngineHint();
  });
  el.animRange.addEventListener('input', () => {
    state.animSpeed = parseFloat(el.animRange.value);
    el.animVal.textContent = `${state.animSpeed.toFixed(2)}×`;
    setRange(el.animRange, state.animSpeed);
  });
  el.exposureRange.addEventListener('input', () => {
    state.exposure = parseFloat(el.exposureRange.value);
    el.exposureVal.textContent = state.exposure.toFixed(2);
    setRange(el.exposureRange, state.exposure);
  });
  el.volumeRange.addEventListener('input', () => {
    state.volume = parseFloat(el.volumeRange.value);
    if (state.muted && state.volume > 0) { state.muted = false; ctx.setMuted(false); }
    syncVolume();
    ctx.setVolume(state.volume);
  });

  el.weatherSeg.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-weather]'); if (!b) return;
    state.weather = b.dataset.weather; syncWeather(); ctx.setWeather(state.weather);
  });
  el.qualitySeg.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-quality]'); if (!b) return;
    const q = Number(b.dataset.quality); state.quality = q; syncQuality(); ctx.setQuality(q);
  });

  el.btnExplode.addEventListener('click', () => ctx.toggleExplode());

  $('btnReset').addEventListener('click', () => ctx.reset());

  // camera bar
  el.cameraBar.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.preset) { ctx.setPreset(b.dataset.preset); }
    else if (b.id === 'barTour') ctx.toggleTour();
  });
  el.btnTour.addEventListener('click', () => ctx.toggleTour());

  // info panel
  $('infoClose').addEventListener('click', () => ctx.deselect());
  $('infoBack').addEventListener('click', () => ctx.back());
  $('infoFocus').addEventListener('click', () => ctx.refocus());

  // discover
  $('btnDiscover').addEventListener('click', () => toggleDiscover());
  $('discoverClose').addEventListener('click', () => closeDiscover());

  // stats
  $('btnStats').addEventListener('click', () => toggleStats());

  // audio
  $('btnAudio').addEventListener('click', () => { ctx.toggleMute(true); });

  // language (one click switches every visible string, including signs and dials in the world)
  if (el.btnLang) el.btnLang.addEventListener('click', () => ctx.toggleLanguage());

  // screenshot
  $('btnShot').addEventListener('click', () => ctx.capture());

  // hide UI / reveal
  $('btnHide').addEventListener('click', () => setUIHidden(true));
  el.revealUI.addEventListener('click', () => setUIHidden(false));

  // fullscreen
  $('btnFull').addEventListener('click', () => ctx.toggleFullscreen());

  // controls drawer (compact viewports)
  el.controlsToggle.addEventListener('click', () => document.body.classList.toggle('controls-open'));
  // clicking the scene on small screens closes the drawer
  ctx.domElement.addEventListener('pointerdown', () => {
    if (document.body.classList.contains('controls-open')) document.body.classList.remove('controls-open');
  }, { passive: true });

  // --------------------------------------------------------------- panels
  function toggleDiscover(force) {
    const open = force ?? !el.discoverPanel.classList.contains('open');
    el.discoverPanel.classList.toggle('open', open);
    if (open) el.statsPanel.classList.remove('open');
    $('btnDiscover').classList.toggle('active', open);
  }
  function closeDiscover() { toggleDiscover(false); }
  function toggleStats(force) {
    const open = force ?? !el.statsPanel.classList.contains('open');
    el.statsPanel.classList.toggle('open', open);
    if (open) { el.discoverPanel.classList.remove('open'); $('btnDiscover').classList.remove('active'); }
    $('btnStats').classList.toggle('active', open);
  }
  function setUIHidden(hidden) {
    state.uiHidden = hidden;
    document.body.classList.toggle('ui-hidden', hidden);
    if (hidden) {
      document.body.classList.remove('controls-open');
      showToast(t('toast.present'), 3200);
    }
  }
  function showToast(msg, ms = 2200) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), ms);
  }

  // discover list
  function buildDiscover() {
    let n = 0;
    const frag = document.createDocumentFragment();
    for (const g of DISCOVER_GROUPS) {
      const items = g.ids.map((id) => selectablesById[id]).filter(Boolean);
      if (!items.length) continue;
      const h = document.createElement('p'); h.className = 'discover-group'; h.textContent = t(g.key); frag.appendChild(h);
      for (const s of items) {
        n++;
        const b = document.createElement('button'); b.className = 'discover-item'; b.dataset.id = s.id; b.type = 'button';
        b.innerHTML = `<span class="num">${pad2(n)}</span><span class="txt"><strong></strong><small></small></span>`;
        b.querySelector('strong').textContent = s.title;
        b.querySelector('small').textContent = s.subtitle || '';
        b.addEventListener('click', () => ctx.select(s.id));
        frag.appendChild(b);
      }
    }
    el.discoverList.replaceChildren(frag);
  }

  // --------------------------------------------------------------- selection rendering
  function setSelected(id, focusId) {
    const s = id ? selectablesById[id] : null;
    if (!s) { el.infoPanel.classList.remove('open'); markDiscover(null); return; }
    el.infoKicker.textContent = t('info.selected');
    el.infoTitle.textContent = s.title;
    el.infoSubtitle.textContent = s.subtitle || '';
    el.infoDesc.textContent = s.description || '';
    el.infoPanel.classList.add('open');
    document.body.classList.add('has-selection');
    markDiscover(focusId ?? id);
  }
  function markDiscover(id) {
    el.discoverList.querySelectorAll('.discover-item').forEach((b) => b.classList.toggle('active', b.dataset.id === id));
  }

  // --------------------------------------------------------------- tour HUD
  function setTourState() {
    syncTourButton();
    const active = state.tourActive;
    document.body.classList.toggle('tour-active', active);
    if (active) {
      closeDiscover(); el.statsPanel.classList.remove('open'); $('btnStats').classList.remove('active');
      el.infoPanel.classList.remove('open');
      document.body.classList.remove('controls-open');
    }
  }
  function setTourShot(index, title, subtitle, count = TOUR_COUNT) {
    el.tourCount.textContent = `${pad2(index + 1)} / ${pad2(count)}`;
    el.tourTitle.textContent = title || '';
    el.tourSub.textContent = subtitle || '';
  }
  function setTourProgress(p) {
    el.tourFill.style.width = `${Math.max(0, Math.min(1, p)) * 100}%`;
  }

  // --------------------------------------------------------------- telemetry
  function updateStats(dt, info) {
    // throttle DOM writes; the numbers themselves are real measured values
    lastStatsSync += dt;
    if (lastStatsSync < 0.25) return;
    lastStatsSync = 0;
    const s = el.stats;
    s.fps.textContent = info.fps.toFixed(1);
    s.ms.textContent = `${info.frameMs.toFixed(2)} ms`;
    s.calls.textContent = info.drawCalls;
    s.tris.textContent = info.triangles.toLocaleString('en-US');
    s.objects.textContent = info.objects.toLocaleString('en-US');
    s.geoms.textContent = info.geometries;
    s.textures.textContent = info.textures;
    s.preset.textContent = info.preset;
    s.res.textContent = info.resolution;
    s.renderer.textContent = info.renderer;
  }

  // --------------------------------------------------------------- per-frame HUD sync
  function tick(dt) {
    // keep time readouts in step with the running day cycle
    hudSyncAccum += dt;
    if (hudSyncAccum > 0.2) {
      hudSyncAccum = 0;
      const clock = formatClock(state.time);
      if (el.timeVal.textContent !== clock) {
        el.timeVal.textContent = clock; el.statusTime.textContent = clock;
        el.statusPhase.textContent = phaseLabel(phaseFor(state.time));
      }
      // reflect time if scrubbed during a tour
      if (document.activeElement !== el.timeRange) setRange(el.timeRange, state.time);
    }
    // exploded-view progress meter
    el.explodeFill.style.width = `${Math.round((state.explodeAmount || 0) * 100)}%`;
  }

  function setLoading(progress, note) {
    if (el.loaderFill) el.loaderFill.style.width = `${Math.round(progress)}%`;
    if (note && el.loaderNote) el.loaderNote.textContent = note;
  }
  function hideLoader() {
    setLoading(100, t('loader.ready'));
    document.body.classList.remove('is-loading');
  }

  // Re-render every dynamic string after a language switch. main.js calls this after it has
  // localized the landmark registry and the tour captions, so the panels read the new copy.
  function refreshLanguage() {
    buildDiscover();
    syncAll();
    if (state.selectedId) {
      setSelected(state.selectedId, rig.focusId || state.selectedId);
      markDiscover(rig.focusId || state.selectedId);
    } else {
      el.infoPanel.classList.remove('open');
    }
    if (state.tourActive && rig.tourState) {
      const ts = rig.tourState;
      setTourShot(ts.index ?? 0, ts.title, ts.subtitle, ts.count ?? TOUR_COUNT);
    } else {
      setTourShot(0, t('tour.initTitle'), t('tour.initSub'), TOUR_COUNT);
    }
    // The stats panel is refreshed by the next telemetry tick (0.25 s).
  }

  // --------------------------------------------------------------- keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.isComposing) return;
    const tgt = e.target;
    const tag = tgt && tgt.tagName;
    const inRange = tag === 'INPUT' && tgt.type === 'range';
    const inButton = tag === 'BUTTON';
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (k === ' ' || k === 'Spacebar') {
      if (inButton) return; // let buttons activate with space
      e.preventDefault(); ctx.toggleTour(); return;
    }
    if (inRange) return; // arrows / home / end adjust sliders
    switch (k.toLowerCase()) {
      case 'h': e.preventDefault(); setUIHidden(!state.uiHidden); break;
      case 'p': e.preventDefault(); toggleStats(); break;
      case 'l': e.preventDefault(); toggleDiscover(); break;
      case 'm': e.preventDefault(); ctx.toggleMute(); break;
      case 'g': e.preventDefault(); ctx.toggleLanguage(); break;
      case 'e': e.preventDefault(); ctx.toggleExplode(); break;
      case 'c': e.preventDefault(); ctx.capture(); break;
      case 'f': e.preventDefault(); ctx.toggleFullscreen(); break;
      case 'r': e.preventDefault(); ctx.reset(); break;
      case 'escape': {
        if (document.body.classList.contains('controls-open')) { document.body.classList.remove('controls-open'); break; }
        if (state.uiHidden) { setUIHidden(false); break; }
        if (state.tourActive) { ctx.stopTour(); break; }
        if (el.discoverPanel.classList.contains('open')) { closeDiscover(); break; }
        if (el.statsPanel.classList.contains('open')) { toggleStats(false); break; }
        if (state.selectedId) ctx.deselect();
        break;
      }
      case '1': case '2': case '3': case '4': case '5': case '6': case '7': {
        const names = ['hero', 'tower', 'plaza', 'lake', 'harbor', 'underside', 'aerial'];
        ctx.setPreset(names[Number(k) - 1]);
        break;
      }
      default: break;
    }
  });

  // pause the auto-cycle when user explicitly scrubs time? No — leave cycle running; slider input works.
  el.timeRange.addEventListener('pointerdown', () => { el.timeRange.dataset.dragging = '1'; });
  window.addEventListener('pointerup', () => { delete el.timeRange.dataset.dragging; });

  // --------------------------------------------------------------- init
  buildDiscover();
  syncAll();
  el.btnExplode.setAttribute('aria-pressed', 'false');
  // discover button is not available on narrow screens in markup, stats likewise; shortcuts still work
  return {
    tick, updateStats, setSelected, markDiscover, setTourState, setTourShot, setTourProgress,
    syncAll, syncTime, syncWeather, syncQuality, syncPreset, syncVolume, syncExploded, syncTourButton, syncEngineHint,
    syncLanguageButton, refreshLanguage,
    toggleDiscover, closeDiscover, toggleStats, setUIHidden, showToast, setLoading, hideLoader, setTourStateUI: setTourState,
    el, formatClock, phaseFor, phaseLabel,
  };
}

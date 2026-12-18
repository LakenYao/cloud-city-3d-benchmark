import { applyDomTranslations, getDict, onLangChange, toggleLang } from '../i18n/translations.js';

/**
 * Connects every HUD element, slider, button, keyboard shortcut, contextual selection card,
 * live language toggle (Chinese / English), and live measured performance telemetry overlay
 * to the simulation state & subsystems.
 */
export function createUIController({
  state,
  defaultState,
  cameraSystem,
  audioSystem,
  interactionSystem,
  renderPipeline,
  skySystem,
  weatherSystem,
  scene,
  onResetAll,
}) {
  const $ = (id) => document.getElementById(id);

  const hudRoot = $('hud-root');
  const restoreUiBtn = $('restore-ui-btn');
  const controlDrawer = $('control-drawer');
  const statsPanel = $('stats-panel');
  const tourBanner = $('tour-banner');
  const tourSeqLabel = $('tour-seq-label');
  const selCard = $('selection-card');

  const ctrlTime = $('ctrl-time');
  const ctrlTimeSpeed = $('ctrl-time-speed');
  const ctrlWind = $('ctrl-wind');
  const ctrlExposure = $('ctrl-exposure');
  const ctrlEngineSpeed = $('ctrl-engine-speed');
  const ctrlExplode = $('ctrl-explode');
  const ctrlAnimSpeed = $('ctrl-anim-speed');
  const ctrlVolume = $('ctrl-volume');

  const valTime = $('val-time');
  const valTimeSpeed = $('val-time-speed');
  const valWind = $('val-wind');
  const valExposure = $('val-exposure');
  const valEngineSpeed = $('val-engine-speed');
  const valExplode = $('val-explode');
  const valAnimSpeed = $('val-anim-speed');
  const valVolume = $('val-volume');

  const hudClock = $('hud-clock');
  const hudPhase = $('hud-phase');
  const hudWeatherLabel = $('hud-weather-label');

  const btnLang = $('btn-lang');
  const btnTour = $('btn-tour');
  const btnExplode = $('btn-explode');
  const btnAudio = $('btn-audio');
  const icoAudio = $('ico-audio');
  const btnScreenshot = $('btn-screenshot');
  const btnStats = $('btn-stats');
  const btnFullscreen = $('btn-fullscreen');
  const btnHideUi = $('btn-hide-ui');
  const btnPanelToggle = $('btn-panel-toggle');
  const btnCamReset = $('btn-cam-reset');
  const btnResetAll = $('btn-reset-all');

  let lastPhaseKey = 'Golden Sunrise';
  let activeTourSeqIndex = -1;

  function formatClock(hoursFloat) {
    const h = ((hoursFloat % 24) + 24) % 24;
    const hrs = Math.floor(h);
    const mins = Math.floor((h - hrs) * 60);
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
  }

  function syncSlidersFromState() {
    ctrlTime.value = state.timeOfDay.toFixed(2);
    valTime.textContent = formatClock(state.timeOfDay);
    hudClock.textContent = formatClock(state.timeOfDay);

    ctrlTimeSpeed.value = state.timeSpeed;
    valTimeSpeed.textContent = `${state.timeSpeed.toFixed(1)}×`;

    ctrlWind.value = state.windStrength;
    valWind.textContent = `${Math.round(state.windStrength * 50)}%`;

    ctrlExposure.value = state.exposure;
    valExposure.textContent = state.exposure.toFixed(2);

    ctrlEngineSpeed.value = state.engineSpeed;
    valEngineSpeed.textContent = `${state.engineSpeed.toFixed(2)}×`;

    ctrlExplode.value = state.explodeAmount;
    valExplode.textContent = `${Math.round(state.explodeAmount * 100)}%`;
    btnExplode.classList.toggle('active', state.explodeAmount > 0.05);

    ctrlAnimSpeed.value = state.animSpeed;
    valAnimSpeed.textContent = `${state.animSpeed.toFixed(2)}×`;

    ctrlVolume.value = state.volume;
    valVolume.textContent = `${Math.round(state.volume * 100)}%`;

    const dict = getDict();
    hudWeatherLabel.textContent = dict.weatherLabels[state.weather] || state.weather;
    hudPhase.textContent = dict.phases[lastPhaseKey] || lastPhaseKey;
    document.querySelectorAll('#ctrl-weather button').forEach((b) => {
      b.classList.toggle('active', b.dataset.weather === state.weather);
    });
    document.querySelectorAll('#ctrl-quality button').forEach((b) => {
      b.classList.toggle('active', b.dataset.quality === state.quality);
    });
    $('stat-preset-badge').textContent = dict.qualityLabels[state.quality] || state.quality;
  }

  // ---- Sliders ----
  ctrlTime.addEventListener('input', () => {
    state.timeOfDay = parseFloat(ctrlTime.value);
    valTime.textContent = formatClock(state.timeOfDay);
    hudClock.textContent = formatClock(state.timeOfDay);
  });

  ctrlTimeSpeed.addEventListener('input', () => {
    state.timeSpeed = parseFloat(ctrlTimeSpeed.value);
    valTimeSpeed.textContent = `${state.timeSpeed.toFixed(1)}×`;
  });

  ctrlWind.addEventListener('input', () => {
    state.windStrength = parseFloat(ctrlWind.value);
    valWind.textContent = `${Math.round(state.windStrength * 50)}%`;
  });

  ctrlExposure.addEventListener('input', () => {
    state.exposure = parseFloat(ctrlExposure.value);
    valExposure.textContent = state.exposure.toFixed(2);
  });

  ctrlEngineSpeed.addEventListener('input', () => {
    state.engineSpeed = parseFloat(ctrlEngineSpeed.value);
    valEngineSpeed.textContent = `${state.engineSpeed.toFixed(2)}×`;
  });

  ctrlExplode.addEventListener('input', () => {
    state.explodeAmount = parseFloat(ctrlExplode.value);
    valExplode.textContent = `${Math.round(state.explodeAmount * 100)}%`;
    btnExplode.classList.toggle('active', state.explodeAmount > 0.05);
  });

  ctrlAnimSpeed.addEventListener('input', () => {
    state.animSpeed = parseFloat(ctrlAnimSpeed.value);
    valAnimSpeed.textContent = `${state.animSpeed.toFixed(2)}×`;
  });

  ctrlVolume.addEventListener('input', () => {
    state.volume = parseFloat(ctrlVolume.value);
    valVolume.textContent = `${Math.round(state.volume * 100)}%`;
    audioSystem.setVolume(state.volume);
  });

  // ---- Weather & Quality Segmented Controls ----
  document.querySelectorAll('#ctrl-weather button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.weather = btn.dataset.weather;
      syncSlidersFromState();
    });
  });

  document.querySelectorAll('#ctrl-quality button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.quality = btn.dataset.quality;
      renderPipeline.applyPreset(state.quality, skySystem, weatherSystem);
      syncSlidersFromState();
    });
  });

  // ---- Camera Mode Bar ----
  function setActiveCamButton(mode) {
    document.querySelectorAll('.cam-pill[data-cam]').forEach((b) => {
      b.classList.toggle('active', b.dataset.cam === mode);
    });
  }

  document.querySelectorAll('.cam-pill[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      interactionSystem.deselect(false);
      cameraSystem.setMode(btn.dataset.cam);
    });
  });

  btnCamReset.addEventListener('click', () => {
    interactionSystem.deselect(false);
    cameraSystem.reset();
  });

  // ---- Quick Action Bar ----
  btnLang.addEventListener('click', () => {
    toggleLang();
  });

  btnTour.addEventListener('click', () => {
    interactionSystem.deselect(false);
    cameraSystem.toggleTour();
  });
  $('tour-stop-btn').addEventListener('click', () => cameraSystem.stopTour());

  function toggleExplode() {
    state.explodeAmount = state.explodeAmount > 0.45 ? 0.0 : 1.0;
    syncSlidersFromState();
    // If toggling explode ON while looking from above, gently offer underside view if not already below!
    if (state.explodeAmount > 0.5 && cameraSystem.controls.target.y > -2) {
      cameraSystem.setMode('underside');
    }
  }
  btnExplode.addEventListener('click', toggleExplode);

  function toggleAudio() {
    const isMuted = audioSystem.toggleMute();
    icoAudio.textContent = isMuted ? '🔇' : '🔊';
    btnAudio.classList.toggle('active', !isMuted);
  }
  btnAudio.addEventListener('click', toggleAudio);

  btnScreenshot.addEventListener('click', () => {
    renderPipeline.captureScreenshot();
  });

  let statsVisible = false;
  function toggleStats() {
    statsVisible = !statsVisible;
    statsPanel.classList.toggle('hidden', !statsVisible);
    btnStats.classList.toggle('active', statsVisible);
  }
  btnStats.addEventListener('click', toggleStats);

  btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  let uiHidden = false;
  function setUiHidden(hidden) {
    uiHidden = hidden;
    hudRoot.classList.toggle('hidden', uiHidden);
    restoreUiBtn.classList.toggle('hidden', !uiHidden);
  }
  btnHideUi.addEventListener('click', () => setUiHidden(true));
  restoreUiBtn.addEventListener('click', () => setUiHidden(false));

  btnPanelToggle.addEventListener('click', () => {
    controlDrawer.classList.toggle('collapsed');
    btnPanelToggle.classList.toggle('active', !controlDrawer.classList.contains('collapsed'));
  });

  btnResetAll.addEventListener('click', () => {
    Object.assign(state, defaultState);
    renderPipeline.applyPreset(state.quality, skySystem, weatherSystem);
    interactionSystem.deselect(false);
    cameraSystem.reset();
    if (onResetAll) onResetAll();
    syncSlidersFromState();
  });

  // ---- Selection Info Card (Fully Localized!) ----
  let currentSelected = null;
  function updateSelectionCard(entry) {
    currentSelected = entry;
    if (!entry) {
      selCard.classList.add('hidden');
      return;
    }
    const dict = getDict();
    const loc = dict.landmarks && dict.landmarks[entry.id];
    $('sel-category').textContent = loc ? loc.category : entry.category;
    $('sel-title').textContent = loc ? loc.title : entry.title;
    $('sel-desc').textContent = loc ? loc.description : entry.description;
    renderSelectionSpecs(entry);
    selCard.classList.remove('hidden');
  }

  function renderSelectionSpecs(entry) {
    if (!entry) return;
    const dict = getDict();
    const loc = dict.landmarks && dict.landmarks[entry.id];
    const specs = loc && loc.specs ? loc.specs(state) : (entry.getSpecs ? entry.getSpecs(state) : []);
    const el = $('sel-specs');
    el.innerHTML = specs
      .map((s) => `<div class="spec-item"><span>${s.label}</span><strong>${s.value}</strong></div>`)
      .join('');
  }

  $('sel-close').addEventListener('click', () => interactionSystem.deselect(false));
  $('sel-return').addEventListener('click', () => interactionSystem.deselect(true));

  // ---- Tour Status Banner ----
  function updateTourBanner(active, seqIndex) {
    activeTourSeqIndex = active ? seqIndex : -1;
    btnTour.classList.toggle('active', active);
    tourBanner.classList.toggle('hidden', !active);
    if (active && seqIndex >= 0) {
      const seqs = getDict().tourSequences;
      tourSeqLabel.textContent = seqs[seqIndex] || seqs[0];
    }
  }

  // Subscribe to one-click language switch so every static & dynamic string refreshes instantaneously
  const unsubLang = onLangChange(() => {
    applyDomTranslations();
    syncSlidersFromState();
    if (activeTourSeqIndex >= 0) {
      const seqs = getDict().tourSequences;
      tourSeqLabel.textContent = seqs[activeTourSeqIndex] || seqs[0];
    }
    if (currentSelected) {
      updateSelectionCard(currentSelected);
    }
  });

  // ---- Keyboard Shortcuts ----
  const onKeyDown = (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const k = e.key.toLowerCase();
    if (k === '1') { interactionSystem.deselect(false); cameraSystem.setMode('orbit'); }
    else if (k === '2') { interactionSystem.deselect(false); cameraSystem.setMode('overview'); }
    else if (k === '3') { interactionSystem.deselect(false); cameraSystem.setMode('ground'); }
    else if (k === '4') { interactionSystem.deselect(false); cameraSystem.setMode('underside'); }
    else if (k === '5') { interactionSystem.deselect(false); cameraSystem.setMode('airship'); }
    else if (k === 'r') { interactionSystem.deselect(false); cameraSystem.reset(); }
    else if (k === 't') { interactionSystem.deselect(false); cameraSystem.toggleTour(); }
    else if (k === 'e') toggleExplode();
    else if (k === 'm') toggleAudio();
    else if (k === 'f') toggleStats();
    else if (k === 'h') setUiHidden(!uiHidden);
    else if (k === 'p') renderPipeline.captureScreenshot();
    else if (k === 'l') toggleLang();
    else if (k === 'c') {
      controlDrawer.classList.toggle('collapsed');
      btnPanelToggle.classList.toggle('active', !controlDrawer.classList.contains('collapsed'));
    } else if (k === 'escape' || k === 'backspace') {
      if (currentSelected) interactionSystem.deselect(k === 'backspace');
      else if (uiHidden) setUiHidden(false);
    }
  };
  window.addEventListener('keydown', onKeyDown);

  // ---- Live Measured Performance Telemetry (Zero Fabricated Numbers!) ----
  let framesSinceSample = 0;
  let elapsedSinceSample = 0;
  let hudTick = 0;
  let cachedMeshCount = 0;

  function countActiveMeshes() {
    let n = 0;
    scene.traverse((o) => {
      if (o.isMesh && o.visible) n++;
    });
    return n;
  }

  function updateHUD(rawDt, envState) {
    framesSinceSample++;
    elapsedSinceSample += rawDt;
    hudTick += rawDt;

    // Refresh clock, localized phase label & selection live specs at ~4 Hz
    if (hudTick >= 0.25) {
      hudTick = 0;
      const clockStr = formatClock(state.timeOfDay);
      hudClock.textContent = clockStr;
      lastPhaseKey = envState.phaseName;
      hudPhase.textContent = getDict().phases[lastPhaseKey] || lastPhaseKey;
      if (document.activeElement !== ctrlTime) {
        ctrlTime.value = state.timeOfDay.toFixed(2);
        valTime.textContent = clockStr;
      }
      if (currentSelected) renderSelectionSpecs(currentSelected);
    }

    // Refresh actual measured performance stats at 2 Hz when stats panel is open
    if (elapsedSinceSample >= 0.5) {
      const fps = framesSinceSample / elapsedSinceSample;
      const frameMs = (elapsedSinceSample / Math.max(1, framesSinceSample)) * 1000;
      framesSinceSample = 0;
      elapsedSinceSample = 0;

      if (statsVisible) {
        const st = renderPipeline.getFrameStats();
        cachedMeshCount = countActiveMeshes();
        $('stat-fps').textContent = fps.toFixed(1);
        $('stat-ms').textContent = `${frameMs.toFixed(1)} ms`;
        $('stat-calls').textContent = String(st.calls);
        $('stat-tris').textContent = st.triangles.toLocaleString();
        $('stat-objects').textContent = String(cachedMeshCount);
        $('stat-geoms').textContent = String(st.geometries);
        $('stat-texs').textContent = String(st.textures);
      }
    }
  }

  applyDomTranslations();
  syncSlidersFromState();

  function dispose() {
    window.removeEventListener('keydown', onKeyDown);
    unsubLang();
  }

  return {
    setActiveCamButton,
    updateTourBanner,
    updateSelectionCard,
    syncSlidersFromState,
    updateHUD,
    dispose,
  };
}

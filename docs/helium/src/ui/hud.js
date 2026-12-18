import { formatTimeOfDay, getDayPhaseLabel } from '../core/state.js';
import { getDict, toggleLang, onLangChange } from '../core/i18n.js';

export function createHUD({
  state,
  cameraController,
  soundscape,
  onQualityChange,
  onResetAll,
  onChime,
  onScreenshot
}) {
  const hudRoot = document.getElementById('hud-root');
  const panel = document.getElementById('control-panel');
  const btnPanel = document.getElementById('btn-panel');
  const btnPanelClose = document.getElementById('btn-panel-close');
  const btnTour = document.getElementById('btn-tour');
  const btnTourStop = document.getElementById('btn-tour-stop');
  const tourBanner = document.getElementById('tour-banner');
  const tourLabel = document.getElementById('tour-label');
  const btnExplode = document.getElementById('btn-explode');
  const btnAudio = document.getElementById('btn-audio');
  const iconOff = document.getElementById('icon-audio-off');
  const iconOn = document.getElementById('icon-audio-on');
  const btnStats = document.getElementById('btn-stats');
  const statsPanel = document.getElementById('stats-panel');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnHideUI = document.getElementById('btn-hide-ui');
  const btnShowUI = document.getElementById('btn-show-ui');
  const btnLang = document.getElementById('btn-lang');
  const lblLangBtn = document.getElementById('lbl-lang-btn');
  const btnScreenshot = document.getElementById('btn-screenshot');
  const btnChime = document.getElementById('btn-chime');
  const btnReset = document.getElementById('btn-reset');
  const btnCamReset = document.getElementById('btn-cam-reset');

  // Sliders
  const ctrlTime = document.getElementById('ctrl-time');
  const ctrlCycle = document.getElementById('ctrl-cycle');
  const ctrlWind = document.getElementById('ctrl-wind');
  const ctrlExposure = document.getElementById('ctrl-exposure');
  const ctrlEngine = document.getElementById('ctrl-engine');
  const ctrlAnim = document.getElementById('ctrl-anim');
  const ctrlExplode = document.getElementById('ctrl-explode');
  const ctrlVolume = document.getElementById('ctrl-volume');

  const valTime = document.getElementById('val-time');
  const valCycle = document.getElementById('val-cycle');
  const valWind = document.getElementById('val-wind');
  const valExposure = document.getElementById('val-exposure');
  const valEngine = document.getElementById('val-engine');
  const valAnim = document.getElementById('val-anim');
  const valExplode = document.getElementById('val-explode');
  const valVolume = document.getElementById('val-volume');

  const hudTime = document.getElementById('hud-time-text');
  const hudPhase = document.getElementById('hud-phase-text');
  const hudWeather = document.getElementById('hud-weather-text');

  // Selection card
  const selCard = document.getElementById('selection-card');
  const selCategory = document.getElementById('sel-category');
  const selTitle = document.getElementById('sel-title');
  const selDesc = document.getElementById('sel-desc');
  const selSpecs = document.getElementById('sel-specs');
  const selClose = document.getElementById('sel-close');
  const selBack = document.getElementById('sel-back');
  const selExplode = document.getElementById('sel-explode');

  // Stats DOM
  const stFps = document.getElementById('st-fps');
  const stMs = document.getElementById('st-ms');
  const stCalls = document.getElementById('st-calls');
  const stTris = document.getElementById('st-tris');
  const stObjs = document.getElementById('st-objs');
  const stGeos = document.getElementById('st-geos');
  const stTexs = document.getElementById('st-texs');
  const stPreset = document.getElementById('st-preset');
  const stRpm = document.getElementById('st-rpm');

  // Toggle panel
  const togglePanel = () => {
    const isCollapsed = panel.classList.toggle('collapsed');
    btnPanel.classList.toggle('active', !isCollapsed);
  };
  btnPanel.addEventListener('click', togglePanel);
  btnPanelClose.addEventListener('click', togglePanel);

  // Tour
  const toggleTour = () => {
    if (cameraController.isTourActive()) cameraController.stopTour();
    else cameraController.startTour();
  };
  btnTour.addEventListener('click', toggleTour);
  btnTourStop.addEventListener('click', () => cameraController.stopTour());

  let activeTourSeqIdx = -1;
  let currentSelectionEntry = null;

  function setTourUI(active, _label, seqIdx = activeTourSeqIdx) {
    activeTourSeqIdx = active ? (seqIdx >= 0 ? seqIdx : 0) : -1;
    btnTour.classList.toggle('active', active);
    tourBanner.hidden = !active;
    if (active) {
      const dict = getDict();
      tourLabel.textContent = dict.tourSeq[activeTourSeqIdx] || _label || dict.tourSeq[0];
    }
  }

  // Exploded view
  const toggleExplode = () => {
    state.explodeTarget = state.explodeTarget > 0.5 ? 0.0 : 1.0;
    syncControls();
  };
  btnExplode.addEventListener('click', toggleExplode);
  selExplode.addEventListener('click', () => {
    state.explodeTarget = state.explodeTarget > 0.5 ? 0.0 : 1.0;
    syncControls();
  });

  // Audio
  const toggleAudio = () => {
    state.audioEnabled = !state.audioEnabled;
    soundscape.setEnabled(state.audioEnabled);
    iconOff.hidden = state.audioEnabled;
    iconOn.hidden = !state.audioEnabled;
    btnAudio.classList.toggle('active', state.audioEnabled);
  };
  btnAudio.addEventListener('click', toggleAudio);

  // Stats toggle
  const toggleStats = () => {
    statsPanel.hidden = !statsPanel.hidden;
    btnStats.classList.toggle('active', !statsPanel.hidden);
  };
  btnStats.addEventListener('click', toggleStats);

  // Fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  };
  btnFullscreen.addEventListener('click', toggleFullscreen);

  // Presentation mode (hide all UI)
  const setUIHidden = (hidden) => {
    hudRoot.classList.toggle('ui-hidden', hidden);
    btnShowUI.hidden = !hidden;
  };
  btnHideUI.addEventListener('click', () => setUIHidden(true));
  btnShowUI.addEventListener('click', () => setUIHidden(false));

  btnScreenshot.addEventListener('click', onScreenshot);
  btnChime.addEventListener('click', onChime);
  btnReset.addEventListener('click', onResetAll);
  btnCamReset.addEventListener('click', () => {
    setActiveCamButton('hero');
    cameraController.goToPreset('hero');
  });

  // Slider bindings
  ctrlTime.addEventListener('input', () => {
    state.timeOfDay = parseFloat(ctrlTime.value);
    valTime.textContent = formatTimeOfDay(state.timeOfDay);
  });
  ctrlCycle.addEventListener('input', () => {
    state.cycleSpeed = parseFloat(ctrlCycle.value);
    valCycle.textContent = `${state.cycleSpeed.toFixed(1)}×`;
  });
  ctrlWind.addEventListener('input', () => {
    state.windStrength = parseFloat(ctrlWind.value);
    valWind.textContent = state.windStrength.toFixed(2);
  });
  ctrlExposure.addEventListener('input', () => {
    state.exposure = parseFloat(ctrlExposure.value);
    valExposure.textContent = state.exposure.toFixed(2);
  });
  ctrlEngine.addEventListener('input', () => {
    state.engineSpeed = parseFloat(ctrlEngine.value);
    valEngine.textContent = `${state.engineSpeed.toFixed(1)}×`;
  });
  ctrlAnim.addEventListener('input', () => {
    state.animSpeed = parseFloat(ctrlAnim.value);
    valAnim.textContent = `${state.animSpeed.toFixed(1)}×`;
  });
  ctrlExplode.addEventListener('input', () => {
    state.explodeTarget = parseFloat(ctrlExplode.value);
    valExplode.textContent = `${Math.round(state.explodeTarget * 100)}%`;
    btnExplode.classList.toggle('active', state.explodeTarget > 0.05);
  });
  ctrlVolume.addEventListener('input', () => {
    state.audioVolume = parseFloat(ctrlVolume.value);
    soundscape.setVolume(state.audioVolume);
    valVolume.textContent = `${Math.round(state.audioVolume * 100)}%`;
  });

  // Weather segmented buttons
  const weatherBtns = document.querySelectorAll('#ctrl-weather button');
  weatherBtns.forEach((b) => {
    b.addEventListener('click', () => {
      state.weather = b.dataset.weather;
      weatherBtns.forEach((x) => x.classList.toggle('active', x === b));
      hudWeather.textContent = b.textContent;
    });
  });

  // Quality segmented buttons
  const qualityBtns = document.querySelectorAll('#ctrl-quality button');
  qualityBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const q = b.dataset.quality;
      state.quality = q;
      qualityBtns.forEach((x) => x.classList.toggle('active', x === b));
      onQualityChange(q);
    });
  });

  // Camera dock buttons
  const camBtns = document.querySelectorAll('#camera-dock button[data-cam]');
  function setActiveCamButton(name) {
    camBtns.forEach((b) => b.classList.toggle('active', b.dataset.cam === name));
  }
  camBtns.forEach((b) => {
    b.addEventListener('click', () => {
      setActiveCamButton(b.dataset.cam);
      cameraController.goToPreset(b.dataset.cam);
    });
  });

  // Close selection
  const closeSelection = () => {
    currentSelectionEntry = null;
    selCard.hidden = true;
    cameraController.returnFromSelection();
  };
  selClose.addEventListener('click', closeSelection);
  selBack.addEventListener('click', closeSelection);

  function renderSelectionCard(entry) {
    const dict = getDict();
    const loc = dict.selectables[entry.id];
    selCategory.textContent = loc ? loc.category : entry.category;
    selTitle.textContent = loc ? loc.title : entry.title;
    selDesc.textContent = loc ? loc.description : entry.description;
    const specsObj = loc ? loc.specs : (entry.specs || {});
    selSpecs.innerHTML = Object.entries(specsObj)
      .map(([k, v]) => `<span>${k}</span><strong>${v}</strong>`)
      .join('');
    selExplode.hidden = !entry.isMechanical;
    selBack.textContent = dict.selBack;
    selExplode.textContent = dict.selExplode;
    selClose.title = dict.selCloseTitle;
  }

  function showSelection(entry) {
    currentSelectionEntry = entry || null;
    if (!entry) {
      selCard.hidden = true;
      return;
    }
    renderSelectionCard(entry);
    selCard.hidden = false;
  }

  function applyLanguage() {
    const dict = getDict();
    document.title = dict.pageTitle;
    document.querySelector('.brand-title').textContent = dict.brandTitle;
    const lt = document.querySelector('.loading-title');
    if (lt) lt.textContent = dict.loadingTitle;

    lblLangBtn.textContent = dict.langBtn;
    btnLang.title = dict.langTitle;
    btnTour.querySelector('span').textContent = dict.tour;
    btnTour.title = dict.tourTitle;
    btnTourStop.textContent = dict.stop;
    btnExplode.querySelector('span').textContent = dict.explode;
    btnExplode.title = dict.explodeTitle;
    btnAudio.title = dict.audioTitle;
    btnScreenshot.title = dict.screenshotTitle;
    btnStats.title = dict.statsTitle;
    btnFullscreen.title = dict.fullscreenTitle;
    btnHideUI.title = dict.hideUITitle;
    btnPanel.querySelector('span').textContent = dict.controls;
    btnPanel.title = dict.controlsTitle;
    btnPanelClose.title = dict.close;
    btnShowUI.textContent = dict.showUI;

    // Drawer header & section headings
    document.querySelector('.panel-header h2').textContent = dict.panelHeader;
    const sectionHeads = document.querySelectorAll('.panel-section h3');
    if (sectionHeads.length >= 4) {
      sectionHeads[0].textContent = dict.secAtmosphere;
      sectionHeads[1].textContent = dict.secMechanics;
      sectionHeads[2].textContent = dict.secGraphics;
      sectionHeads[3].textContent = dict.secExperience;
    }

    // Slider row labels (keep <strong> values intact)
    const setLabelFor = (id, text) => {
      const strong = document.getElementById(id);
      if (strong && strong.parentElement) {
        const sp = strong.parentElement.querySelector('span');
        if (sp) sp.textContent = text;
      }
    };
    setLabelFor('val-time', dict.lblTime);
    setLabelFor('val-cycle', dict.lblCycle);
    setLabelFor('val-wind', dict.lblWind);
    setLabelFor('val-exposure', dict.lblExposure);
    setLabelFor('val-engine', dict.lblEngine);
    setLabelFor('val-anim', dict.lblAnim);
    setLabelFor('val-explode', dict.lblExplode);
    setLabelFor('val-volume', dict.lblVolume);

    const weatherRowSpan = document.getElementById('ctrl-weather')?.previousElementSibling?.querySelector('span');
    if (weatherRowSpan) weatherRowSpan.textContent = dict.lblWeather;
    const qualityRowSpan = document.getElementById('ctrl-quality')?.previousElementSibling?.querySelector('span');
    if (qualityRowSpan) qualityRowSpan.textContent = dict.lblQuality;

    // Segmented controls
    weatherBtns.forEach((b) => { b.textContent = dict.weather[b.dataset.weather] || b.textContent; });
    qualityBtns.forEach((b) => { b.textContent = dict.quality[b.dataset.quality] || b.textContent; });

    btnChime.textContent = dict.btnChime;
    btnReset.textContent = dict.btnResetAll;
    const hint = document.querySelector('.hint-text');
    if (hint) hint.textContent = dict.hintText;

    // Camera dock buttons
    camBtns.forEach((b) => { b.textContent = dict.cams[b.dataset.cam] || b.textContent; });
    btnCamReset.textContent = dict.cams.reset;
    btnCamReset.title = dict.camResetTitle;

    // Live telemetry panel labels
    const stTitle = document.querySelector('.stats-title');
    if (stTitle) stTitle.textContent = dict.statsHeading;
    const stSpans = document.querySelectorAll('.stats-grid span');
    const stKeys = ['fps', 'ms', 'calls', 'tris', 'objs', 'geos', 'texs', 'preset', 'rpm'];
    stSpans.forEach((sp, i) => { if (stKeys[i]) sp.textContent = dict.stats[stKeys[i]]; });

    // Dynamic readouts
    hudWeather.textContent = dict.weather[state.weather] || state.weather;
    hudPhase.textContent = dict.phases[getDayPhaseLabel(state.timeOfDay)] || getDayPhaseLabel(state.timeOfDay);
    stPreset.textContent = dict.qualityFull[state.quality] || state.quality;

    if (activeTourSeqIdx >= 0) {
      tourLabel.textContent = dict.tourSeq[activeTourSeqIdx] || tourLabel.textContent;
    }
    if (currentSelectionEntry && !selCard.hidden) {
      renderSelectionCard(currentSelectionEntry);
    }
  }

  btnLang.addEventListener('click', () => toggleLang());
  onLangChange(() => applyLanguage());

  function syncControls() {
    ctrlTime.value = state.timeOfDay;
    valTime.textContent = formatTimeOfDay(state.timeOfDay);
    ctrlCycle.value = state.cycleSpeed;
    valCycle.textContent = `${state.cycleSpeed.toFixed(1)}×`;
    ctrlWind.value = state.windStrength;
    valWind.textContent = state.windStrength.toFixed(2);
    ctrlExposure.value = state.exposure;
    valExposure.textContent = state.exposure.toFixed(2);
    ctrlEngine.value = state.engineSpeed;
    valEngine.textContent = `${state.engineSpeed.toFixed(1)}×`;
    ctrlAnim.value = state.animSpeed;
    valAnim.textContent = `${state.animSpeed.toFixed(1)}×`;
    ctrlExplode.value = state.explodeTarget;
    valExplode.textContent = `${Math.round(state.explodeTarget * 100)}%`;
    btnExplode.classList.toggle('active', state.explodeTarget > 0.05);
    weatherBtns.forEach((b) => b.classList.toggle('active', b.dataset.weather === state.weather));
    qualityBtns.forEach((b) => b.classList.toggle('active', b.dataset.quality === state.quality));
    hudWeather.textContent = getDict().weather[state.weather] || state.weather;
  }

  function updateReadouts(fps, frameMs, renderer, sceneObjects) {
    const dict = getDict();
    hudTime.textContent = formatTimeOfDay(state.timeOfDay);
    const phaseKey = getDayPhaseLabel(state.timeOfDay);
    hudPhase.textContent = dict.phases[phaseKey] || phaseKey;
    if (document.activeElement !== ctrlTime) {
      ctrlTime.value = ((state.timeOfDay % 24) + 24) % 24;
      valTime.textContent = hudTime.textContent;
    }

    if (!statsPanel.hidden) {
      stFps.textContent = `${fps.toFixed(0)}`;
      stMs.textContent = `${frameMs.toFixed(1)} ms`;
      stCalls.textContent = `${renderer.info.render.calls}`;
      stTris.textContent = renderer.info.render.triangles.toLocaleString();
      stObjs.textContent = `${sceneObjects}`;
      stGeos.textContent = `${renderer.info.memory.geometries}`;
      stTexs.textContent = `${renderer.info.memory.textures}`;
      stPreset.textContent = dict.qualityFull[state.quality] || state.quality;
      stRpm.textContent = `${state.engineRPM.toFixed(1)}`;
    }
  }

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    const k = e.key.toLowerCase();
    if (k === 'c') togglePanel();
    else if (k === 't') toggleTour();
    else if (k === 'e') toggleExplode();
    else if (k === 'm') toggleAudio();
    else if (k === 's') toggleStats();
    else if (k === 'f') toggleFullscreen();
    else if (k === 'h') setUIHidden(!hudRoot.classList.contains('ui-hidden'));
    else if (k === 'p') onScreenshot();
    else if (k === 'r') onResetAll();
    else if (k === 'l') toggleLang();
    else if (k === 'escape') {
      if (cameraController.isTourActive()) cameraController.stopTour();
      if (!selCard.hidden) closeSelection();
    }
  });

  syncControls();
  applyLanguage();

  return { setTourUI, showSelection, syncControls, updateReadouts, setActiveCamButton, applyLanguage };
}

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

import { createInitialState, QUALITY_PRESETS } from './core/state.js';
import { getDict, setLang, toggleLang } from './core/i18n.js';
import { damp } from './core/rng.js';
import { createSelectableRegistry } from './core/selectables.js';
import { createMaterialLibrary } from './materials/library.js';
import { buildIsland } from './world/island.js';
import { buildWaterSystem } from './world/water.js';
import { buildClockTower } from './world/clockTower.js';
import { buildBuildingsAndDistricts } from './world/buildings.js';
import { buildNature } from './world/nature.js';
import { buildSatelliteIsland } from './world/satelliteIsland.js';
import { buildTransport } from './world/transport.js';
import { buildMechanicalEngine } from './mechanical/engine.js';
import { createSkySystem } from './environment/sky.js';
import { createCloudOcean } from './environment/clouds.js';
import { createLightingSystem } from './environment/lighting.js';
import { createWeatherSystem } from './environment/weather.js';
import { buildLivingWorld } from './environment/livingWorld.js';
import { createCameraController } from './camera/cameraController.js';
import { createSoundscape } from './audio/soundscape.js';
import { createHUD } from './ui/hud.js';

const loadingEl = document.getElementById('loading-screen');
const loadingBar = document.getElementById('loading-progress');
const loadingStatus = document.getElementById('loading-status');

function setProgress(pct, text) {
  if (loadingBar) loadingBar.style.width = `${pct}%`;
  if (loadingStatus && text) loadingStatus.textContent = text;
}

async function init() {
  const container = document.getElementById('canvas-container');
  const state = createInitialState();

  const d = getDict();
  setProgress(12, d.loading1);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_PRESETS[state.quality].maxPixelRatio));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = state.exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.info.autoReset = false;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.3, 620);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;

  setProgress(26, d.loading2);
  const matLib = createMaterialLibrary();
  const selectables = createSelectableRegistry();

  const islandRoot = new THREE.Group();
  islandRoot.name = 'AureliaRoot';
  scene.add(islandRoot);

  setProgress(40, d.loading3);
  const island = buildIsland({ materials: matLib.materials, selectables });
  islandRoot.add(island.group);

  const water = buildWaterSystem({ materials: matLib.materials });
  islandRoot.add(water.group);

  setProgress(56, d.loading4);
  const clockTower = buildClockTower({ materials: matLib.materials, selectables });
  islandRoot.add(clockTower.group);

  const districts = buildBuildingsAndDistricts({ materials: matLib.materials, selectables });
  islandRoot.add(districts.group);

  const nature = buildNature({ materials: matLib.materials });
  islandRoot.add(nature.group);

  const satellite = buildSatelliteIsland({ materials: matLib.materials, selectables });
  scene.add(satellite.group);

  setProgress(70, d.loading5);
  const engine = buildMechanicalEngine({ materials: matLib.materials, selectables });
  islandRoot.add(engine.group);

  setProgress(82, d.loading6);
  const transport = buildTransport({ materials: matLib.materials, selectables });
  islandRoot.add(transport.group);

  const living = buildLivingWorld({ materials: matLib.materials, chimneyTips: districts.chimneyTips });
  islandRoot.add(living.group);

  setProgress(90, d.loading7);
  const sky = createSkySystem();
  scene.add(sky.mesh);

  const clouds = createCloudOcean({ materials: matLib.materials });
  scene.add(clouds.group);

  const lighting = createLightingSystem(scene);
  const weather = createWeatherSystem(scene);
  const soundscape = createSoundscape();

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    QUALITY_PRESETS[state.quality].bloomStrength,
    0.42,
    0.86
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  let hud = null;
  const cameraController = createCameraController(camera, renderer.domElement, {
    airships: transport.airships,
    onTourChange: (active, label, seqIdx) => { if (hud) hud.setTourUI(active, label, seqIdx); }
  });

  function applyQuality(presetKey) {
    const p = QUALITY_PRESETS[presetKey] || QUALITY_PRESETS.balanced;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, p.maxPixelRatio));
    composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, p.maxPixelRatio));
    lighting.applyShadowPreset(p.shadowMapSize, p.shadowsEnabled);
    bloomPass.enabled = p.bloomEnabled;
    bloomPass.strength = p.bloomStrength;
  }

  function triggerChime() {
    state.chimePulse = 1.0;
    soundscape.playBellChime();
  }

  function captureScreenshot() {
    const preset = QUALITY_PRESETS[state.quality];
    renderer.info.reset();
    if (preset.bloomEnabled) composer.render();
    else renderer.render(scene, camera);
    const dataUrl = renderer.domElement.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `aurelia-city-above-the-clouds-${Date.now()}.png`;
    a.click();
  }

  function resetAll() {
    const fresh = createInitialState();
    Object.assign(state, fresh);
    state.weatherWeights = { clear: 1, overcast: 0, rain: 0, snow: 0 };
    applyQuality(state.quality);
    cameraController.goToPreset('hero', 1.0);
    hud.syncControls();
    hud.setActiveCamButton('hero');
    hud.showSelection(null);
  }

  hud = createHUD({
    state,
    cameraController,
    soundscape,
    onQualityChange: applyQuality,
    onResetAll: resetAll,
    onChime: triggerChime,
    onScreenshot: captureScreenshot
  });

  const selectRing = new THREE.Mesh(
    new THREE.RingGeometry(1.1, 1.32, 36),
    new THREE.MeshBasicMaterial({ color: '#f2cf88', transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false })
  );
  selectRing.rotation.x = -Math.PI / 2;
  selectRing.visible = false;
  scene.add(selectRing);
  let selectedEntry = null;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = { x: 0, y: 0 };

  renderer.domElement.addEventListener('pointerdown', (e) => { downPos = { x: e.clientX, y: e.clientY }; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (e.button !== 0 || Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(selectables.getPickables(), false);
    if (hits.length > 0) {
      const entry = selectables.findFromMesh(hits[0].object);
      if (entry) {
        selectedEntry = entry;
        cameraController.focusOnEntry(entry);
        hud.showSelection(entry);
        if (entry.id === 'clock-tower') triggerChime();
      }
    }
  });

  let totalObjects = 0;
  scene.traverse(() => { totalObjects++; });

  function handleResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.resolution.set(w, h);
  }
  window.addEventListener('resize', handleResize);

  let lastTime = performance.now();
  let elapsed = 0;
  let fpsAccum = 0;
  let fpsFrames = 0;
  let currentFps = 60;
  let lastFrameMs = 16.6;
  let statsTimer = 0;
  let rafId = 0;
  let lastHourTick = Math.floor(state.timeOfDay);

  function animate(now) {
    rafId = requestAnimationFrame(animate);
    const rawDt = Math.max(0.0001, (now - lastTime) * 0.001);
    lastTime = now;
    const dt = Number.isFinite(rawDt) ? Math.min(rawDt, 0.05) : 0.016;
    elapsed += dt;

    if (!cameraController.isTourActive() && state.cycleSpeed > 0) {
      state.timeOfDay = (state.timeOfDay + dt * state.cycleSpeed * 0.25) % 24;
    }
    const curHour = Math.floor(state.timeOfDay);
    if (curHour !== lastHourTick) {
      lastHourTick = curHour;
      if (state.audioEnabled) soundscape.playBellChime();
      state.chimePulse = 0.65;
    }
    state.chimePulse = Math.max(0, state.chimePulse - dt * 0.45);
    state.explodeAmount = damp(state.explodeAmount, state.explodeTarget, 4.2, dt);

    const omega = state.engineSpeed * 1.15;
    state.engineAngle += dt * omega;
    state.engineRPM = (omega / (Math.PI * 2)) * 60;

    state.islandBobY = Math.sin(elapsed * 0.42) * 0.48;
    islandRoot.position.y = state.islandBobY;

    weather.update(elapsed, dt, state, matLib.setWetness);
    const skyInfo = sky.update(elapsed, state.timeOfDay, state.weatherWeights);
    state.nightFactor = skyInfo.nightFactor;
    lighting.update(elapsed, { skyInfo, engineRatio: state.engineSpeed, chimePulse: state.chimePulse, weatherWeights: state.weatherWeights });
    clouds.update(elapsed, dt, { windStrength: state.windStrength, skyInfo });
    matLib.updateNightIllumination(skyInfo.nightFactor, state.engineSpeed, state.chimePulse);
    renderer.toneMappingExposure = state.exposure;

    water.update(elapsed, dt, { animSpeed: state.animSpeed, sunDir: skyInfo.sunDir, sunColor: skyInfo.sunColor, skyColor: skyInfo.topColor, nightFactor: skyInfo.nightFactor });
    clockTower.update(elapsed, dt, { timeOfDay: state.timeOfDay, engineAngle: state.engineAngle, windAngle: state.windAngle, animSpeed: state.animSpeed, chimePulse: state.chimePulse });
    districts.update(elapsed, dt, { windStrength: state.windStrength, animSpeed: state.animSpeed, weatherWeights: state.weatherWeights });
    nature.update(elapsed, dt, { windStrength: state.windStrength, windAngle: state.windAngle });
    satellite.update(elapsed, dt, { animSpeed: state.animSpeed, windStrength: state.windStrength });
    engine.update(elapsed, dt, { engineAngle: state.engineAngle, explodeAmount: state.explodeAmount, chimePulse: state.chimePulse });
    transport.update(elapsed, dt, { animSpeed: state.animSpeed });
    living.update(elapsed, dt, { animSpeed: state.animSpeed, windStrength: state.windStrength, windAngle: state.windAngle, nightFactor: skyInfo.nightFactor });

    if (selectedEntry) {
      const wp = new THREE.Vector3();
      selectedEntry.object.getWorldPosition(wp);
      const box = new THREE.Box3().setFromObject(selectedEntry.object);
      const size = box.getSize(new THREE.Vector3());
      const rad = Math.max(2.2, Math.min(13, Math.hypot(size.x, size.z) * 0.42));
      selectRing.visible = true;
      selectRing.position.set(wp.x, box.min.y + 0.15, wp.z);
      const pulse = 1 + Math.sin(elapsed * 3.8) * 0.04;
      selectRing.scale.set(rad * pulse, rad * pulse, 1);
    } else {
      selectRing.visible = false;
    }

    cameraController.update(dt, state);
    soundscape.update(camera.position, state);

    const preset = QUALITY_PRESETS[state.quality];
    renderer.info.reset();
    if (preset.bloomEnabled) composer.render();
    else renderer.render(scene, camera);

    lastFrameMs = rawDt * 1000;
    fpsAccum += rawDt;
    fpsFrames++;
    statsTimer += rawDt;
    if (fpsAccum >= 0.4) {
      currentFps = fpsFrames / fpsAccum;
      fpsAccum = 0;
      fpsFrames = 0;
    }
    if (statsTimer >= 0.18) {
      statsTimer = 0;
      hud.updateReadouts(currentFps, lastFrameMs, renderer, totalObjects);
    }
  }

  window.__CITY_APP__ = {
    state, camera, scene, renderer, cameraController, hud,
    setLang, toggleLang,
    setPreset(name) { cameraController.goToPreset(name, 0.01); hud.setActiveCamButton(name); },
    setTime(h) { state.timeOfDay = h; state.cycleSpeed = 0; hud.syncControls(); },
    setWeather(w) { state.weather = w; hud.syncControls(); },
    setExplode(v) { state.explodeTarget = v; state.explodeAmount = v; hud.syncControls(); },
    getStats() {
      return {
        fps: Number(currentFps.toFixed(1)),
        frameMs: Number(lastFrameMs.toFixed(2)),
        calls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        geometries: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
        objects: totalObjects,
        preset: state.quality
      };
    }
  };

  // Support optional URL state deep-links (view, time, weather, explode, stats)
  const params = new URLSearchParams(window.location.search);
  if (params.has('time')) { state.timeOfDay = parseFloat(params.get('time')); state.cycleSpeed = 0; }
  if (params.has('weather')) { state.weather = params.get('weather'); }
  if (params.has('explode')) { const ev = parseFloat(params.get('explode')); state.explodeTarget = ev; state.explodeAmount = ev; }
  if (params.has('view')) { const vw = params.get('view'); cameraController.goToPreset(vw, 0.001); hud.setActiveCamButton(vw); }
  if (params.get('stats') === '1') { document.getElementById('stats-panel').hidden = false; }
  if (params.get('panel') === '1') { document.getElementById('control-panel').classList.remove('collapsed'); document.getElementById('btn-panel').classList.add('active'); }
  hud.syncControls();

  setProgress(100, d.loadingDone);
  requestAnimationFrame(animate);
  setTimeout(() => loadingEl?.classList.add('fade-out'), 350);

  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', handleResize);
    cameraController.dispose();
    soundscape.dispose();
    matLib.dispose();
    pmrem.dispose();
    envTex.dispose();
    renderer.dispose();
  });
}

init().catch((err) => {
  console.error('Initialization failed:', err);
  if (loadingStatus) loadingStatus.textContent = `Initialization error: ${err.message}`;
});

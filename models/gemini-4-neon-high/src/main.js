import * as THREE from 'three';
import { createMaterialLibrary } from './materials/library.js';
import { createTerrainSystem } from './world/terrain.js';
import { createWaterSystem } from './world/water.js';
import { createClockTower } from './world/clockTower.js';
import { createCityDistricts } from './world/city.js';
import { createOriginalLandmarks } from './world/landmarks.js';
import { createNatureSystem } from './world/nature.js';
import { createUndersideEngine } from './world/engine.js';
import { createTransportSystem } from './world/transport.js';
import { createSkyAndLighting } from './environment/sky.js';
import { createCloudOcean } from './environment/clouds.js';
import { createWeatherAndWildlife } from './environment/weather.js';
import { createRenderingPipeline } from './systems/renderer.js';
import { createCameraSystem } from './systems/camera.js';
import { createSpatialAudioSystem } from './systems/audio.js';
import { createInteractionSystem } from './systems/interaction.js';
import { createUIController } from './ui/controller.js';
import { applyDomTranslations, getLang, setLang, toggleLang } from './i18n/translations.js';

/**
 * THE CITY ABOVE THE CLOUDS — Main Application Entrypoint
 * Orchestrates deterministic procedural world generation, real-time mechanical simulation,
 * dynamic day-night & weather atmosphere, spatial Web Audio, cinematography, and HUD.
 */

const WORLD_SEED = 20260412;

const DEFAULT_STATE = Object.freeze({
  timeOfDay: 6.75,    // Warm Golden Sunrise hero first impression!
  timeSpeed: 0.6,     // Gentle living solar progression
  weather: 'clear',   // 'clear' | 'overcast' | 'rain' | 'snow'
  windStrength: 0.9,  // 0 .. 2
  engineSpeed: 1.0,   // 0 .. 3
  explodeAmount: 0.0, // 0 .. 1
  animSpeed: 1.0,     // 0 .. 2.5
  exposure: 1.05,     // 0.6 .. 1.6
  quality: 'balanced',// 'performance' | 'balanced' | 'cinematic'
  volume: 0.65,       // 0 .. 1
});

const state = { ...DEFAULT_STATE };

const progressFill = document.getElementById('loading-progress');
const loadingStatus = document.getElementById('loading-status');
const loadingScreen = document.getElementById('loading-screen');

function setLoadStep(pct, textEn, textZh) {
  if (progressFill) progressFill.style.width = `${pct}%`;
  if (loadingStatus) loadingStatus.textContent = getLang() === 'zh' && textZh ? textZh : textEn;
}

async function bootstrap() {
  applyDomTranslations();
  setLoadStep(12, 'Initializing WebGL 2 renderer & PBR reflections…', '正在初始化 WebGL 2 渲染管线与 PBR 环境反射…');
  const container = document.getElementById('canvas-container');
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    44,
    (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight),
    0.35,
    650
  );

  const renderPipeline = createRenderingPipeline(container, scene, camera);

  // Subtle floating island root group (gentle buoyant hover oscillation!)
  const islandRoot = new THREE.Group();
  islandRoot.name = 'FloatingIslandRoot';
  scene.add(islandRoot);

  setLoadStep(26, 'Synthesizing procedural PBR textures & materials…', '正在合成程序化 PBR 材质与纹理…');
  const materialLib = createMaterialLibrary(WORLD_SEED);
  const { materials, textures } = materialLib;

  // Placeholder selection registry filled during world construction
  const pendingSelectables = [];
  const registerSelectable = (entry) => pendingSelectables.push(entry);

  setLoadStep(40, 'Sculpting stratified floating crag & hydrology…', '正在雕琢层状浮空岩岛与水文瀑布系统…');
  const terrain = createTerrainSystem(materials, WORLD_SEED);
  islandRoot.add(terrain.group);

  const water = createWaterSystem(terrain, textures, materials, WORLD_SEED);
  islandRoot.add(water.group);

  // Register waterfall as clickable landmark too
  registerSelectable({
    id: 'waterfall-cascade',
    object: water.wfMain,
    title: 'Cloudveil Waterfall Cascade',
    category: 'NATURAL WONDER',
    description:
      'Spring-fed waters flowing from the upper Mirror Reflecting Pond carve across the eastern canal before plunging 28 meters off the basalt cliff rim into billowing cloud mist.',
    cameraOffset: new THREE.Vector3(14, 5, 16),
    targetOffset: new THREE.Vector3(21, -5, 18),
    getSpecs: () => [
      { label: 'Plunge Drop', value: '28.0 m' },
      { label: 'Source Basin', value: 'Mirror Reflecting Pond' },
      { label: 'Flow Regime', value: 'Continuous Ballistic Veil' },
    ],
  });

  setLoadStep(56, 'Constructing Grand Horologium, village & landmarks…', '正在建造大时计钟楼、梯田村落与原创地标…');
  const clockTower = createClockTower(materials, registerSelectable);
  islandRoot.add(clockTower.group);

  const city = createCityDistricts(terrain, materials, textures, registerSelectable, WORLD_SEED);
  islandRoot.add(city.group);

  const landmarks = createOriginalLandmarks(terrain, materials, city.occupiedZones, registerSelectable);
  islandRoot.add(landmarks.group);

  const nature = createNatureSystem(terrain, materials, city.occupiedZones, WORLD_SEED);
  islandRoot.add(nature.group);

  setLoadStep(72, 'Assembling underside Chrono-Aether mechanical engine…', '正在装配岛底时序以太机械引擎…');
  const engine = createUndersideEngine(materials, registerSelectable);
  islandRoot.add(engine.group);

  setLoadStep(84, 'Launching airships, viaduct railway, sky & weather…', '正在启航飞艇、高架蒸汽电车与云海天气系统…');
  const transport = createTransportSystem(terrain, materials, landmarks.dockWorldTip, registerSelectable);
  islandRoot.add(transport.group);

  const sky = createSkyAndLighting(scene);
  scene.add(sky.group);

  const clouds = createCloudOcean(materials, WORLD_SEED);
  scene.add(clouds.group);

  const weather = createWeatherAndWildlife(textures, WORLD_SEED);
  scene.add(weather.group);

  setLoadStep(94, 'Calibrating cinematography, spatial audio & HUD…', '正在校准电影镜头、空间音频与交互界面…');
  const audio = createSpatialAudioSystem();
  audio.setVolume(state.volume);

  let uiController = null;
  const cameraSystem = createCameraSystem(
    camera,
    renderPipeline.renderer.domElement,
    transport.heroAirship,
    (active, seqName) => uiController?.updateTourBanner(active, seqName),
    (mode) => uiController?.setActiveCamButton(mode)
  );

  const interaction = createInteractionSystem(
    camera,
    renderPipeline.renderer.domElement,
    scene,
    cameraSystem,
    (entry) => {
      uiController?.updateSelectionCard(entry);
      if (entry && entry.id === 'clock-tower') {
        clockTower.triggerBellChime();
        audio.playBellChime();
      }
    }
  );
  for (const s of pendingSelectables) interaction.registerSelectable(s);

  uiController = createUIController({
    state,
    defaultState: DEFAULT_STATE,
    cameraSystem,
    audioSystem: audio,
    interactionSystem: interaction,
    renderPipeline,
    skySystem: sky,
    weatherSystem: weather,
    scene,
  });

  renderPipeline.applyPreset(state.quality, sky, weather);

  // Expose lightweight debug handle on window for programmatic inspection / verification
  window.__CITY_APP__ = {
    state,
    cameraSystem,
    interaction,
    renderPipeline,
    engine,
    clockTower,
    setTime: (h) => { state.timeOfDay = h; uiController.syncSlidersFromState(); },
    setWeather: (w) => { state.weather = w; uiController.syncSlidersFromState(); },
    setExplode: (v) => { state.explodeAmount = v; uiController.syncSlidersFromState(); },
    setQuality: (q) => {
      state.quality = q;
      renderPipeline.applyPreset(q, sky, weather);
      uiController.syncSlidersFromState();
    },
    setLang,
    toggleLang,
    getLang,
    getMetrics: () => ({
      ...renderPipeline.getFrameStats(),
      explodeProgress: engine.getExplodeProgress(),
    }),
  };

  window.addEventListener('resize', () => renderPipeline.resize());

  setLoadStep(100, 'Ready — Welcome to Aethelgard', '准备就绪 — 欢迎来到云端之城艾瑟加德');
  requestAnimationFrame(() => {
    setTimeout(() => loadingScreen?.classList.add('fade-out'), 260);
  });

  // ---- Main Frame-Rate Independent Real-Time Loop ----
  let lastTime = performance.now();
  let simTime = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const rawDt = Math.min(0.05, Math.max(0.0001, (now - lastTime) / 1000));
    lastTime = now;

    const simDt = rawDt * state.animSpeed;
    simTime += simDt;

    // 1) Advance continuous 24-hour clock (unless cinematic tour is steering time)
    if (!cameraSystem.isTourActive() && state.timeSpeed > 0) {
      // 1.0x speed = 1 simulated hour per ~50 real seconds (serene diorama pacing)
      state.timeOfDay = (state.timeOfDay + (simDt * state.timeSpeed) / 50.0) % 24;
    }

    // 2) Subtle living hover buoyancy of the entire floating island
    islandRoot.position.y = Math.sin(simTime * 0.45) * 0.34;
    islandRoot.rotation.z = Math.sin(simTime * 0.28) * 0.0045;

    // 3) Update Sky, Lighting, Weather & Materials
    const wMetrics = weather.update(simDt, simTime, state, sky.envState.nightFactor);
    const presetCfg = renderPipeline.getPresetConfig();
    const envState = sky.update(simTime, state, wMetrics, presetCfg.shafts);
    materialLib.updateEnvironmentState(envState.nightFactor, wMetrics.wetness, wMetrics.snowCover, state.engineSpeed, simTime);

    // 4) Update World Subsystems
    terrain.update(simTime);
    water.update(simDt, simTime, envState);
    clockTower.update(simDt, simTime, state, () => audio.playBellChime());
    city.update(simDt, simTime, state, envState.nightFactor, envState.cloudColor);
    landmarks.update(simDt, simTime, state, envState.nightFactor);
    nature.update(simTime, state.windStrength, wMetrics.snowCover);
    engine.update(simDt, simTime, state);
    transport.update(simDt, simTime, state);
    clouds.update(simDt, simTime, envState, wMetrics);

    // 5) Update Camera, Interaction Highlight, Spatial Audio & HUD
    cameraSystem.update(rawDt, state);
    interaction.update(simTime);
    audio.update(rawDt, camera.position, state, wMetrics, envState.nightFactor);
    uiController.updateHUD(rawDt, envState);

    // 6) Render Frame
    renderPipeline.render(envState.nightFactor, state.exposure);
  }

  requestAnimationFrame(animate);
}

bootstrap().catch((err) => {
  console.error('Fatal initialization error:', err);
  if (loadingStatus) {
    loadingStatus.textContent = `Initialization error: ${err.message}`;
  }
});

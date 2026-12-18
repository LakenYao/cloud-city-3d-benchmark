import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * WebGL 2 PBR Rendering Pipeline with Procedural PMREM Environment Reflections,
 * ACES Filmic Tone Mapping, Subtle Selective Bloom, Screenshot Capture,
 * and 3 Graphics Presets (Performance / Balanced / Cinematic).
 */
export function createRenderingPipeline(container, scene, camera) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: true, // Enables instant crisp PNG screenshot capture!
  });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  // Disable autoReset so we accumulate genuine draw calls & triangles across scene + shadows + post!
  renderer.info.autoReset = false;
  container.appendChild(renderer.domElement);

  // Synthesize crisp procedural PBR IBL environment reflections for brass, copper, bronze & glass
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.62;
  pmrem.dispose();

  // Post-processing EffectComposer with subtle selective Bloom (highlights warm night windows & aether core!)
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(container.clientWidth, container.clientHeight),
    0.26, // Gentle tasteful strength
    0.45, // Soft radius
    0.92  // High selective threshold so daylight surfaces never wash out
  );
  composer.addPass(bloomPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  let usePostProcessing = true;
  let currentPreset = 'balanced';

  const PRESETS = {
    performance: {
      maxDpr: 1.0,
      shadowSize: 1024,
      bloom: false,
      shafts: false,
      particleScale: 0.45,
    },
    balanced: {
      maxDpr: 1.5,
      shadowSize: 2048,
      bloom: true,
      shafts: true,
      particleScale: 0.78,
    },
    cinematic: {
      maxDpr: 2.0,
      shadowSize: 4096,
      bloom: true,
      shafts: true,
      particleScale: 1.0,
    },
  };

  function applyPreset(name, skySystem, weatherSystem) {
    const cfg = PRESETS[name] || PRESETS.balanced;
    currentPreset = name;
    const dpr = Math.min(window.devicePixelRatio || 1, cfg.maxDpr);
    renderer.setPixelRatio(dpr);
    composer.setPixelRatio(dpr);
    usePostProcessing = cfg.bloom;
    bloomPass.enabled = cfg.bloom;
    if (skySystem) skySystem.setShadowQuality(cfg.shadowSize);
    if (weatherSystem) weatherSystem.setQualityScale(cfg.particleScale);
    return cfg;
  }

  function resize() {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
  }

  let lastCalls = 0;
  let lastTriangles = 0;

  function render(nightFactor, exposure = 1.05) {
    renderer.toneMappingExposure = exposure;
    // Subtle selective bloom at night while keeping daytime razor-crisp
    bloomPass.strength = 0.16 + nightFactor * 0.22;
    scene.environmentIntensity = 0.54 - nightFactor * 0.24;

    renderer.info.reset();
    if (usePostProcessing) {
      composer.render();
    } else {
      renderer.render(scene, camera);
    }
    lastCalls = renderer.info.render.calls;
    lastTriangles = renderer.info.render.triangles;
  }

  function getFrameStats() {
    return {
      calls: lastCalls,
      triangles: lastTriangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
    };
  }

  function captureScreenshot() {
    const dataUrl = renderer.domElement.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `city-above-the-clouds-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function dispose() {
    envTex.dispose();
    composer.dispose();
    renderer.dispose();
  }

  return {
    renderer,
    composer,
    applyPreset,
    getPreset: () => currentPreset,
    getPresetConfig: () => PRESETS[currentPreset],
    resize,
    render,
    getFrameStats,
    captureScreenshot,
    dispose,
  };
}

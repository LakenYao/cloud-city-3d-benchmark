import * as THREE from 'three';
import { Rng, clamp, damp, mod, smoothstep } from './math.js';
import { Layout } from '../world/Layout.js';
import { createNoiseVolume } from '../materials/noiseTexture.js';
import { createSharedUniforms, createMaterials } from '../materials/Materials.js';
import { Pipeline, PRESETS } from '../render/Pipeline.js';
import { Sky } from '../environment/Sky.js';
import { Daylight, Weather, stageName } from '../environment/Daylight.js';
import { Puffs, Precipitation } from '../environment/Particles.js';
import { buildTerrain, buildRock, bakeLampMap } from '../world/Terrain.js';
import { Water } from '../world/Water.js';
import { buildTown } from '../world/Town.js';
import { buildClockTower } from '../world/ClockTower.js';
import { EngineSim } from '../engine/EngineSim.js';
import { buildEngine } from '../engine/EngineModel.js';
import { buildRailway, buildAirships, buildDocks } from '../world/Transport.js';
import { buildMills, buildBlossom, buildCistern, buildSatellite, buildEdgeworks } from '../world/Landmarks.js';
import { buildVegetation } from '../world/Vegetation.js';
import { buildTiles, buildFlags, buildWhale, buildLanterns, People, Birds } from '../world/Life.js';
import { CameraRig } from '../camera/CameraRig.js';
import { Tour } from '../camera/Tour.js';
import { Picker } from '../interaction/Picker.js';
import { Soundscape } from '../audio/Soundscape.js';

export const DEFAULTS = {
  hour: 16.9, cycling: true, daySpeed: 0.04, weather: 'clear', wind: 0.6, engine: 1, timeScale: 1, ambience: 1, quality: 'cinematic', volume: 0.6, muted: false, explode: 0, adaptive: true,
};

/** Owns the renderer, the world context and the frame loop. Systems only talk through `ctx`. */
export class App {
  constructor(canvas, { seed = 1887, quality } = {}) {
    this.canvas = canvas; this.seed = seed; this.settings = { ...DEFAULTS, ...(quality ? { quality } : {}) }; this.listeners = new Set(); this.disposables = []; this.running = false;
    const renderer = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false, stencil: false, depth: false }));
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false; renderer.info.autoReset = false;
    this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(34, innerWidth / innerHeight, 0.35, 4200);
    this.world = { hour: this.settings.hour, time: 0 };
    this.stats = { fps: 0, ms: 0, cpu: 0, calls: 0, tris: 0 }; this.acc = { n: 0, t: 0, cpu: 0 }; this.times = [];
  }

  on(fn) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  set(key, value) {
    if (this.settings[key] === value) return; this.settings[key] = value;
    if (key === 'weather') this.ctx.weather.set(value); if (key === 'engine') this.ctx.sim.target = value; if (key === 'explode') this.ctx.engine.state.target = value; if (key === 'quality') this.applyPreset(value); if (key === 'volume') this.sound.setVolume(value); if (key === 'muted') this.sound.setMuted(value); if (key === 'adaptive' && !value) this.pipeline.setScale(1);
    for (const f of this.listeners) f(key, value);
  }

  /** Builds the world in named steps, yielding between them so the loading screen can paint. */
  async build(progress) {
    const { scene, renderer, seed } = this, root = new THREE.Group(); root.name = 'island'; scene.add(root);
    const ctx = (this.ctx = {
      scene, root, seed, rng: new Rng(seed), rngLive: new Rng(seed ^ 0x5bd1e995), lamps: [], tiles: [], smoke: [], mist: [], flags: [], occupied: [], selectables: [], updates: [], presetHooks: [], weather: new Weather(), sim: new EngineSim(),
      onUpdate: (f) => ctx.updates.push(f), onPreset: (f) => ctx.presetHooks.push(f), select: (d) => ctx.selectables.push(d), emit: (n, p) => this.sound?.event(n, p), own: (r) => { this.disposables.push(r); return r; },
    });
    const steps = [
      ['Surveying the rock', () => { ctx.layout = new Layout(seed); ctx.noiseTex = ctx.own(createNoiseVolume(seed)); ctx.U = createSharedUniforms(ctx.noiseTex); ctx.mats = createMaterials(ctx.U); this.pipeline = new Pipeline(renderer, scene, this.camera, ctx.U); ctx.fxUniforms = { tDepth: this.pipeline.cam.tDepth, uNF: this.pipeline.cam.uNF, uFxRes: { value: this.pipeline.size } }; }],
      ['Raising the island', () => { buildTerrain(ctx); buildRock(ctx); }],
      ['Filling the river', () => { this.water = new Water(ctx); }],
      ['Setting the clock', () => buildClockTower(ctx)],
      ['Building the town', () => buildTown(ctx)],
      ['Lighting the boilers', () => buildEngine(ctx)],
      ['Laying track', () => { buildRailway(ctx); buildDocks0(ctx); }],
      ['Opening the observatory', () => { buildMills(ctx); buildBlossom(ctx); buildCistern(ctx); buildSatellite(ctx); buildEdgeworks(ctx); }],
      ['Planting the orchards', () => buildVegetation(ctx)],
      ['Waking everyone up', () => {
        buildTiles(ctx); buildFlags(ctx); buildLanterns(ctx); this.people = new People(ctx); this.birds = new Birds(ctx); bakeLampMap(ctx);
        for (const f of this.water.fallBases) { ctx.mist.push({ x: f.x, y: f.y + 8, z: f.z, sx: 5, sy: 4, n: 30, vy: 1.6, life: 7, s0: 4, s1: 15, alpha: 0.16, color: [1, 1, 1], wind: 0.5 }); ctx.mist.push({ x: f.top[0], y: f.top[1] - 3, z: f.top[2], sx: f.w * 0.6, sy: 2, n: 14, vy: 0.2, life: 3, s0: 0.5, s1: 3, alpha: 0.13, color: [1, 1, 1], wind: 0.4 }); }
        const puffs = new Puffs(ctx, [...ctx.smoke, ...ctx.mist]); root.add(puffs.mesh); ctx.trail = new Puffs(ctx, [], 260); scene.add(ctx.trail.mesh); this.precip = new Precipitation(ctx); buildWhale(ctx);
        this.#lights(); this.sky = new Sky(renderer, scene, ctx.U); this.day = new Daylight(); this.sound = new Soundscape(ctx); this.rig = new CameraRig(this.camera, this.canvas, ctx); this.tour = new Tour(this.rig, ctx, this); this.picker = new Picker(ctx, this.camera, this.pipeline); this.rig.onUser = () => this.tour.stop();
      }],
      ['Warming the lamps', async () => { this.applyPreset(this.settings.quality); this.step(0.016); this.rig.update(0); await renderer.compileAsync(scene, this.camera); this.render(0.016); this.render(0.016); }],
    ];
    function buildDocks0(c) { buildAirships(c); buildDocks(c); }
    for (let i = 0; i < steps.length; i++) { progress?.(i / steps.length, steps[i][0]); await new Promise((r) => setTimeout(r, 16)); const t = performance.now(); await steps[i][1](); (this.buildTimes ??= []).push([steps[i][0], Math.round(performance.now() - t)]); }
    progress?.(1, 'Ready');
    addEventListener('resize', (this.onResize = () => { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); this.pipeline.resize(); this.ctx.fxUniforms.uFxRes.value = this.pipeline.size; }));
  }

  #lights() {
    const sun = (this.sun = new THREE.DirectionalLight('#fff', 1)); sun.castShadow = true; const c = sun.shadow.camera; c.left = -78; c.right = 78; c.top = 78; c.bottom = -78; c.near = 40; c.far = 360; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.09; this.ctx.root.add(sun, sun.target); sun.target.position.set(0, -2, 0);
    this.hemi = new THREE.HemisphereLight('#fff', '#888', 0.2); this.scene.add(this.hemi);
  }
  applyPreset(id) {
    const p = PRESETS[id]; this.pipeline.setPreset(id); this.ctx.fxUniforms.uFxRes.value = this.pipeline.size;
    if (this.sun.shadow.mapSize.x !== p.shadow) { this.sun.shadow.mapSize.set(p.shadow, p.shadow); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
    for (const f of this.ctx.presetHooks) f(p); this.renderer.shadowMap.needsUpdate = true; this.adapt = { bad: 0, good: 0, cap: 1 };
  }

  /** Advances the world by dt seconds. Pure simulation: no rendering happens here. */
  step(real) {
    const { ctx, settings: S, world: w } = this, dt = real * S.timeScale, U = ctx.U; w.time += dt;
    if (S.cycling && !this.tour?.active) w.hour = mod(w.hour + dt * S.daySpeed, 24);
    const weather = ctx.weather.step(dt), d = this.day.evaluate(w.hour, weather, S.ambience), t = w.time;
    const angle = 0.35 + Math.sin(t * 0.013) * 0.5 + Math.sin(t * 0.031 + 2) * 0.22, gust = 1 + 0.16 * Math.sin(t * 0.37) + 0.1 * Math.sin(t * 0.83 + 1), speed = S.wind * 1.6 * weather.wind * gust;
    ctx.sim.step(dt, Math.sin(t * 0.43) * 0.012 * speed);
    const h = Math.floor(w.hour), m = Math.floor((w.hour % 1) * 60);
    const s = (this.state = { time: t, dt, hour: w.hour, clock: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`, stage: stageName(w.hour), night: d.night, weather, windAngle: angle, windSpeed: speed, engine: ctx.sim, cycling: S.cycling || this.tour?.active, daySpeed: S.daySpeed, engineLight: 1 });
    U.uTime.value = t; U.uWind.value.set(Math.cos(angle) * speed, 0, Math.sin(angle) * speed); U.uDrift.value.x += Math.cos(angle) * speed * dt * 2.2; U.uDrift.value.y += Math.sin(angle) * speed * dt * 2.2;
    U.uSnow.value = weather.cover; U.uWet.value = weather.wet * (1 - weather.cover); U.uNight.value = Math.max(d.night, weather.overcast * weather.rain * 0.42); U.uLate.value = w.hour > 12 ? smoothstep(21.6, 24.6, w.hour) : smoothstep(5.2, 4, w.hour) * (0.7 + 0.3 * smoothstep(0, 2, w.hour));
    U.uSunDir.value.copy(d.sun); U.uMoonDir.value.copy(d.moon); U.uLightDir.value.copy(d.light); U.uLightColor.value.copy(d.lightColor).multiplyScalar(d.lightPower);
    U.uZenith.value.copy(d.c.zenith); U.uMid.value.copy(d.c.mid); U.uHorizon.value.copy(d.c.horizon); U.uGlow.value.copy(d.c.glow); U.uSunDisc.value.copy(d.c.sun); U.uCloudLit.value.copy(d.c.lit); U.uCloudAmb.value.copy(d.c.amb); U.uCloudDeep.value.copy(d.c.deep); U.uOvercast.value = weather.overcast; U.uStars.value = d.stars; U.uFogDensity.value = d.fog; U.uCoverage.value = weather.coverage; U.uEngineGlow.value = 0.35 + 0.65 * Math.min(1.5, ctx.sim.speed); U.uAltitude.value = ctx.sim.altitude.x;
    this.sun.position.copy(d.light).multiplyScalar(200).add(this.sun.target.position); this.sun.color.copy(d.lightColor); this.sun.intensity = d.lightPower * 1.3;
    this.hemi.color.copy(d.c.mid); this.hemi.groundColor.copy(d.c.lit).lerp(d.c.deep, 0.35); this.hemi.intensity = 0.22 * S.ambience; this.scene.environmentIntensity = 0.72 * d.env;
    // The whole island rides gently on its springs of air.
    const r = ctx.root; r.position.y = Math.sin(t * 0.31) * 0.28 + Math.sin(t * 0.17 + 1) * 0.2 + ctx.sim.altitude.v * 0.35; r.rotation.z = Math.sin(t * 0.21) * 0.0016 * (1 + speed); r.rotation.x = Math.sin(t * 0.26 + 2) * 0.0014 * (1 + speed); r.updateMatrixWorld();
    for (const f of ctx.updates) f(dt, s);
    this.people.update(dt, s); this.birds.update(dt, s); this.water.update(dt, weather);
    this.precip.update(dt, weather, U.uWind.value, this.camera, (1 - d.night) * (1 - weather.overcast) * 0.8);
  }

  render(dt) {
    const { renderer: R, ctx, pipeline: P } = this; R.info.reset(); this.frames = (this.frames ?? 0) + 1;
    this.sky.update(dt, this.world.hour, ctx.weather);
    if (this.frames % P.preset.shadowEvery === 0 || this.frames < 4) R.shadowMap.needsUpdate = true;
    this.camera.updateMatrixWorld(); this.water.renderReflection(R, this.scene, this.camera);
    P.focus = damp(P.focus, this.rig.focus ?? 60, 5, dt); P.dofAmount = this.rig.mode === 'ground' ? 0.5 : 1;
    const U = ctx.U, low = clamp(1 - Math.abs(U.uLightDir.value.y) * 1.5), underBoost = 1 + 0.35 * smoothstep(-4, -22, this.camera.position.y) * (1 - this.day.night * 0.3);
    this.exposure = damp(this.exposure ?? this.day.exposure, this.day.exposure * underBoost, 2.5, dt || 1);
    P.render(dt, { exposure: this.exposure, shaftColor: U.uLightColor.value, shaftAmount: (0.035 + 0.12 * low) * (1 - ctx.weather.overcast * 0.85) * (this.day.night > 0.6 ? 0.25 : 1), fade: this.tour.fade });
    this.stats.calls = R.info.render.calls; this.stats.tris = R.info.render.triangles; this.stats.geometries = R.info.memory.geometries; this.stats.textures = R.info.memory.textures;
  }

  start() {
    this.running = true; let last = performance.now();
    const loop = (now) => {
      if (!this.running) return; this.raf = requestAnimationFrame(loop);
      const raw = (now - last) / 1000; last = now; if (raw <= 0) return; const dt = Math.min(raw, 0.1), c0 = performance.now();
      this.step(dt); this.rig.update(dt); this.tour.update(dt); this.picker.update(dt); this.render(dt); this.sound.update(dt, this.state, this.camera); this.onFrame?.(dt);
      if (this.shot) { const cb = this.shot; this.shot = null; this.canvas.toBlob(cb, 'image/png'); }
      const a = this.acc; a.n++; a.t += raw; a.cpu += performance.now() - c0; this.times.push(raw * 1000); if (this.times.length > 600) this.times.shift();
      if (a.t >= 0.5) { this.stats.fps = a.n / a.t; this.stats.ms = (a.t / a.n) * 1000; this.stats.cpu = a.cpu / a.n; this.acc = { n: 0, t: 0, cpu: 0 }; this.#adapt(); }
    };
    this.raf = requestAnimationFrame(loop);
  }
  /** Lowers internal resolution when frames run long and recovers it when there is headroom. */
  #adapt() {
    if (!this.settings.adaptive || document.hidden) return; const a = this.adapt, ms = this.stats.ms, P = this.pipeline, floor = P.presetId === 'performance' ? 0.6 : 0.62;
    if (ms > 19.5) { a.good = 0; if (++a.bad >= 3 && P.scale > floor) { a.cap = P.scale; P.setScale(Math.max(floor, P.scale * 0.88)); a.bad = 0; } }
    else { a.bad = 0; if (ms < 17.4 && ++a.good >= 24 && P.scale < Math.min(1, a.cap * 0.97)) { P.setScale(Math.min(1, P.scale * 1.06)); a.good = 0; } }
    this.ctx.fxUniforms.uFxRes.value = P.size;
  }
  screenshot() { return new Promise((r) => (this.shot = r)); }
  reset() { this.tour.stop(); this.picker.select(null); this.rig.history.length = 0; for (const [k, v] of Object.entries(DEFAULTS)) this.set(k, v); this.world.hour = DEFAULTS.hour; this.rig.setMode('orbit', 2.6); }
  dispose() {
    this.running = false; cancelAnimationFrame(this.raf); removeEventListener('resize', this.onResize); this.sound.dispose(); this.sky.dispose(); this.water.dispose(); this.pipeline.dispose(); const mats = new Set();
    this.scene.traverse((o) => { o.geometry?.dispose(); if (o.material) [o.material].flat().forEach((m) => mats.add(m)); if (o.isInstancedMesh) o.dispose(); }); mats.forEach((m) => m.dispose()); this.disposables.forEach((d) => d.dispose()); this.sun.shadow.map?.dispose(); this.renderer.dispose();
  }
}

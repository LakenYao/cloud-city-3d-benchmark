// World assembly: builds every procedural module, wires the dynamic systems together,
// registers selectable landmarks / mechanisms and exposes a single update loop.
import * as THREE from 'three';
import { WORLD, terrainHeight, LAKE, WATERFALL } from './geography.js';
import { buildTerrain } from './terrain.js';
import { buildWater } from './water.js';
import { buildPaths } from './paths.js';
import { buildRail } from './rail.js';
import { buildClockTower } from './tower.js';
import { buildTown, WINDMILL_SITES } from './town.js';
import { buildNature } from './nature.js';
import { buildStation, buildObservatory, buildDock, buildWindmill, buildBeacon, STATION, OBSERVATORY, DOCK, BEACON } from './landmarks.js';
import { buildAlcoveMechanism, buildEngine, ENGINE_CENTER } from './mechanics.js';
import { buildTransport } from './transport.js';
import { createSky } from './sky.js';
import { createClouds } from './clouds.js';
import { createParticles } from '../systems/particles.js';
import { clamp, TAU } from '../core/utils.js';

const HERO_PROXY = {
  meridian: { w: 7.2, d: 5.6, h: 11.0 },
  wayfarer: { w: 6.2, d: 5.0, h: 9.2 },
  factory: { w: 8.8, d: 6.0, h: 14.6 },
  workshop: { w: 6.0, d: 5.2, h: 10.0 },
  kettle: { w: 5.6, d: 4.8, h: 9.0 },
  books: { w: 5.0, d: 4.6, h: 10.6 },
  botanica: { w: 6.0, d: 6.6, h: 5.4 },
  windward: { w: 5.4, d: 4.8, h: 8.6 },
};

function makeRingTexture(inner, outer, color) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(inner, 'rgba(255,255,255,0)');
  g.addColorStop((inner + outer) * 0.5, color);
  g.addColorStop(outer, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createWorld(scene, renderer, env, matsLib, opts = {}) {
  const M = matsLib.M || matsLib;
  const mats = M;
  const lib = matsLib;
  const quality = opts.quality ?? 1;
  const root = new THREE.Group(); root.name = 'world';
  scene.add(root);

  // ---------------------------------------------------------------- sky, clouds, lights
  const sky = createSky(scene, renderer, env, { shadowSize: opts.shadowSize ?? 2048 });
  scene.add(sky.group);
  const clouds = createClouds(scene, env);
  scene.add(clouds.group);
  // cool sky-bounce fill so the rock underside and engine frame stay readable in shadow
  const underLight = new THREE.DirectionalLight(0x9db6ee, 0.5);
  underLight.name = 'underLight';
  underLight.position.set(14, -44, 30);
  underLight.target.position.set(0, -32, 0);
  scene.add(underLight); scene.add(underLight.target);

  // ---------------------------------------------------------------- static / semi-static world
  const terrain = buildTerrain(M);
  root.add(terrain);

  const water = buildWater(M, { reflectionSize: opts.reflectionSize ?? 512 });
  root.add(water.group);

  const paths = buildPaths(M);
  root.add(paths.group);

  const rail = buildRail(M);
  root.add(rail.group);

  const tower = buildClockTower(M);
  root.add(tower.root);

  const alcove = buildAlcoveMechanism(M);
  // The alcove gear train lives in the tower's local space (tower root sits at y = groundY).
  if (alcove.group.position.y < WORLD.groundY + 2) alcove.group.position.y += WORLD.groundY;
  tower.root.add(alcove.group);

  const town = buildTown(M, { samples: paths.samples });
  root.add(town.group);

  // --- landmarks
  const station = buildStation(M, paths.samples);
  root.add(station.group);

  const observatory = buildObservatory(M);
  root.add(observatory.group);

  const dock = buildDock(M);
  root.add(dock.group);

  const beacon = buildBeacon(M);
  root.add(beacon.group);

  const windmills = WINDMILL_SITES.map((site, i) => {
    const x = Math.cos(site.angle) * site.r, z = Math.sin(site.angle) * site.r;
    // sails face roughly inward toward the plaza, with a little variety
    const ry = Math.atan2(-x, -z) + (i % 2 ? 0.22 : -0.16);
    const mill = buildWindmill(M, x, z, ry, i, 1);
    root.add(mill.group);
    return mill;
  });

  // --- nature
  const nature = buildNature(M, { samples: paths.samples, placed: town.placed });
  root.add(nature.group);

  // --- the great engine
  const engine = buildEngine(M, {});
  root.add(engine.root);
  const engineSelection = {
    id: 'engine', title: 'The Great Aether Engine', subtitle: 'Underside heart of Aurelia · 7-cylinder radial',
    description: 'Suspended in the hollow keel, the great engine turns the island’s aether into lift. A 44-tooth brass wheel distributes power through seven meshing gears, two belt-driven turbines, counter-rotating lift rotors and a radial bank of seven pistons whose connecting rods follow exact crank–slider motion. Teal aether pulses travel along the conduits that climb into the rock.',
    focus: { position: [0, -31.2, 0], distance: 46, height: -10, azimuth: 0.78 },
    pickId: 'engine',
  };
  const turbineSelection = {
    id: 'turbines', title: 'Aether Turbines', subtitle: 'Belt-driven compressors · G1 & G4',
    description: 'Two five-blade turbines draw their motion from pulleys on the main train. G4 (18 teeth) drives the port turbine through a crossed belt, while G1 (14 teeth) drives the starboard one with an open belt. Brass fasteners ride the belt loop at true rim speed, and each turbine spins at the ratio of its pulley diameters.',
    focus: { position: [12.35, -31.2, 0.6], distance: 25, height: -5, azimuth: 0.5 },
    pickId: 'turbines',
  };
  const pistonSelection = {
    id: 'pistons', title: 'Radial Piston Bank', subtitle: 'Seven cylinders · 1.5 m stroke radius',
    description: 'Seven cylinders fire around the crankshaft. The crank pin, connecting rods and piston wrists are computed with exact crank–slider kinematics: rho(θ) = r·cos θ + √(L² − r²·sin² θ). The con-rods keep constant length 4.2 m through every revolution, and the flywheel stores energy between power strokes.',
    focus: { position: [0, -31.6, 0], distance: 28, height: -6, azimuth: 3.62 },
    pickId: 'pistons',
  };
  const clockworkSelection = {
    id: 'clockwork', title: 'The Tower Movement', subtitle: 'Brass, steel & copper gear train',
    description: 'Behind the glass of the tower’s movement alcove, a 20-tooth brass wheel drives a 10-tooth steel pinion, which in turn drives a 14-tooth copper wheel. The train demonstrates the fundamentals of every mechanism in Aurelia: neighbouring gears counter-rotate and their speeds follow their tooth counts.',
    focus: { position: [4.65, WORLD.groundY + 11.05, 0.2], distance: 7.5, height: 1.35, azimuth: 1.18 },
    pickId: 'clockwork',
  };

  // annotate selectable objects
  tower.root.userData.pickId = 'clocktower';
  alcove.group.userData.pickId = 'clockwork';
  station.group.userData.pickId = 'station';
  observatory.group.userData.pickId = 'observatory';
  dock.group.userData.pickId = 'dock';
  beacon.group.userData.pickId = 'beacon';
  windmills.forEach((m, i) => { m.group.userData.pickId = 'windmill' + i; });
  engine.root.userData.pickId = 'engine'; // sub-layers carry their own selectableRef (turbines / pistons)

  // ---------------------------------------------------------------- transport
  const transport = buildTransport(M, {
    gap: rail.gap, smoke: town.smoke, flagSpots: town.flagSpots, flagTextures: M.flagTextures, towerRoot: tower.root,
  });
  root.add(transport.group);

  // ---------------------------------------------------------------- selection registry
  const selectables = [];
  const selectablesById = {};
  function addSelectable(s) {
    if (!s || !s.id || selectablesById[s.id]) return;
    if (!s.focus) s.focus = {};
    selectables.push(s); selectablesById[s.id] = s;
  }
  // town heroes
  for (const s of town.selectables) addSelectable(s);
  // landmarks
  for (const lm of [tower, station, observatory, dock, beacon]) {
    const lr = lm.root || lm.group;
    if (lr && lr.userData.selectable) addSelectable({ ...lr.userData.selectable });
  }
  // clock tower focus tuned for a better framed view
  if (selectablesById.clocktower) selectablesById.clocktower.focus = { position: [0, 21, 0], distance: 57, height: 14, azimuth: 0.98 };
  // windmills
  windmills.forEach((m, i) => {
    if (m.group.userData.selectable) addSelectable({ ...m.group.userData.selectable });
  });
  // transport
  for (const s of transport.selectables) addSelectable(s);
  // mechanisms
  addSelectable(engineSelection);
  addSelectable(turbineSelection);
  addSelectable(pistonSelection);
  addSelectable(clockworkSelection);

  // pick-proxy boxes for the merged hero buildings (they are baked into the town mesh)
  const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
  const proxyGroup = new THREE.Group(); proxyGroup.name = 'pickProxies';
  root.add(proxyGroup);
  for (const [id, dims] of Object.entries(HERO_PROXY)) {
    const s = selectablesById[id];
    if (!s) continue;
    const px = s.focus.position[0], pz = s.focus.position[2];
    // recover base height from the selectable focus height (focus.y = baseY + focusHeight)
    const baseY = terrainHeight(px, pz);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(dims.w, dims.h, dims.d), proxyMat);
    mesh.position.set(px, baseY + dims.h * 0.5, pz);
    // buildings face their spoke/road: approximate yaw from azimuth - 0.5
    mesh.rotation.y = (s.focus.azimuth ?? 0) - 0.5;
    mesh.userData.pickId = id;
    mesh.updateMatrixWorld(true);
    proxyGroup.add(mesh);
  }

  // collect pickable meshes: every mesh under root that resolves to a selectable id
  const pickMeshes = [];
  function resolvePickId(obj) {
    let n = obj;
    while (n) {
      if (n.userData) {
        if (n.userData.selectableRef) return n.userData.selectableRef;
        if (n.userData.pickId) return n.userData.pickId;
      }
      n = n.parent;
    }
    return null;
  }
  // force world matrices so proxies are placed
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    if (!o.isMesh && !o.isInstancedMesh) return;
    if (o.userData.isProxy) return;
    const id = resolvePickId(o);
    if (id && selectablesById[id]) {
      o.userData._pickId = id;
      pickMeshes.push(o);
    }
  });
  // proxies
  for (const pm of proxyGroup.children) {
    pm.userData._pickId = pm.userData.pickId;
    pickMeshes.push(pm);
  }

  // ---------------------------------------------------------------- selection highlight marker
  const hlGroup = new THREE.Group(); hlGroup.name = 'selectionHighlight'; hlGroup.visible = false; scene.add(hlGroup);
  const glowTex = makeRingTexture(0.0, 0.92, 'rgba(255,214,140,0.85)');
  const ringTex = makeRingTexture(0.0, 0.86, 'rgba(255,236,190,0.95)');
  // hard-edged ring canvas
  const rc = document.createElement('canvas'); rc.width = rc.height = 256;
  const rx = rc.getContext('2d');
  rx.clearRect(0, 0, 256, 256);
  const rg = rx.createRadialGradient(128, 128, 70, 128, 128, 124);
  rg.addColorStop(0, 'rgba(255,255,255,0)'); rg.addColorStop(0.55, 'rgba(255,255,255,0)');
  rg.addColorStop(0.68, 'rgba(255,244,214,0.95)'); rg.addColorStop(0.8, 'rgba(255,210,130,0.55)');
  rg.addColorStop(1, 'rgba(255,200,110,0)');
  rx.fillStyle = rg; rx.fillRect(0, 0, 256, 256);
  const ringTex2 = new THREE.CanvasTexture(rc); ringTex2.colorSpace = THREE.SRGBColorSpace;
  const hlGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xffcf88, transparent: true, opacity: 0.55, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
  const hlRing = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex2, color: 0xffe2b0, transparent: true, opacity: 0.95, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
  const hlInner = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, color: 0xffd08a, transparent: true, opacity: 0.7, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
  hlGlow.renderOrder = 40; hlRing.renderOrder = 41; hlInner.renderOrder = 41;
  hlGroup.add(hlGlow, hlRing, hlInner);
  const hlLight = new THREE.PointLight(0xffd08a, 0, 16, 2);
  hlGroup.add(hlLight);
  hlGroup.renderOrder = 40;
  let highlightPoint = null, highlightScale = 1;

  function setHighlight(point, scale = 1) {
    if (!point) { highlightPoint = null; hlGroup.visible = false; return; }
    highlightPoint = point.clone(); highlightScale = scale;
    hlGroup.position.copy(point); hlGroup.visible = true;
  }

  // ---------------------------------------------------------------- smoke & particles
  const smokeSources = [
    ...town.smoke, ...(station.smoke || []),
    // observatory chimney (if any)
    ...(observatory.smoke || []),
  ];
  const particles = createParticles(scene, root, lib, {
    smokeSources,
    dynamicSmoke: () => transport.getSmokePoints(),
  });

  // ---------------------------------------------------------------- state & update
  const state = {
    quality, engineSpeed: 1, animSpeed: 1, exploded: 0,
    wind: new THREE.Vector2(0.7, 0.45),
  };
  const clock = { lastTime: 0 };
  let lightsDirty = true;

  function applyQuality(q) {
    state.quality = q;
    const shadow = q === 0 ? 1024 : q === 1 ? 2048 : 4096;
    const refl = q === 0 ? 256 : q === 1 ? 512 : 768;
    sky.setShadowSize(shadow);
    water.setReflectionSize(refl);
    water.setReflectionStride(q === 0 ? 3 : q === 1 ? 2 : 1);
    particles.setQuality(q);
    renderer.shadowMap.needsUpdate = true;
  }

  function updateHighlight(time, camera) {
    if (!highlightPoint) return;
    hlGroup.position.copy(highlightPoint);
    const dist = camera.position.distanceTo(highlightPoint);
    const s = clamp(dist * 0.055, 1.0, 5.5) * highlightScale;
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.6);
    hlGlow.scale.setScalar(s * (2.6 + pulse * 0.5));
    hlGlow.material.opacity = 0.28 + 0.18 * pulse;
    hlRing.scale.setScalar(s * (2.25 + pulse * 0.22));
    hlRing.material.rotation = time * 0.25;
    hlRing.material.opacity = 0.85;
    hlInner.scale.setScalar(s * (1.25 - pulse * 0.18));
    hlInner.material.opacity = 0.5 + 0.25 * pulse;
    hlLight.position.set(0, 0, 0);
    hlLight.intensity = 2.2 + 1.6 * pulse;
    hlLight.distance = 12 + s * 3;
  }

  function update(dt, time, params = {}) {
    const e = env;
    const engineSpeed = params.engineSpeed ?? state.engineSpeed;
    const animSpeed = params.animSpeed ?? state.animSpeed;
    const exploded = params.exploded ?? state.exploded;
    state.engineSpeed = engineSpeed; state.animSpeed = animSpeed; state.exploded = exploded;
    const camera = params.camera;

    // subtle floating motion of the whole island
    const bob = Math.sin(time * 0.34) * 0.16 + Math.sin(time * 0.19 + 1.2) * 0.08;
    const roll = Math.sin(time * 0.23 + 0.5) * 0.0022;
    root.position.y = bob;
    root.rotation.z = roll;

    // materials react to lamps / weather
    lib.update({ night: e.night, wetness: e.wetness, snow: e.snowCover, lamp: e.lamp });

    // sky, clouds, lights & reflections
    sky.update(dt, camera);
    clouds.applyEnv(e);
    clouds.update(dt, camera);
    water.update(time, e);
    scene.fog.color.copy(e.fogColor);
    scene.fog.density = e.fogDensity;
    underLight.intensity = (0.10 + 0.72 * e.daylight) * (1 - e.cloudCover * 0.3) * (1 - e.rain * 0.3) + 0.14 * e.lamp;
    underLight.color.copy(e.ambientSky).lerp(new THREE.Color(0x9db6ee), 0.5);

    // clock + movement
    tower.update(e.time);
    const clockAngle = time * (0.22 + 0.3 * engineSpeed) * animSpeed;
    alcove.update(clockAngle);

    // observatory & orrery
    observatory.update(time * animSpeed, e.time, e.sunDir);

    // beacon
    beacon.beamPivot.rotation.y = time * 0.42 + 0.6;
    beacon.update(time, e);

    // windmills turn with the wind (slightly different gearing per mill)
    windmills.forEach((m, i) => {
      m.sails.rotation.z = -time * m.speed * (0.45 + e.wind * 0.95) * animSpeed * (i % 2 ? 0.92 : 1.05);
      m.group.rotation.z = Math.sin(time * 0.7 + i * 1.3) * 0.004;
    });

    // vegetation sway
    nature.update(time, e.wind, animSpeed);

    // engine simulation (frame-rate independent crank & gear angle accumulation inside)
    engine.setSpeed(engineSpeed);
    engine.setExploded(exploded);
    engine.update(dt * Math.min(1, 0.5 + 0.5 * animSpeed), time, { engineSpeed, exploded, env: e });

    // transport
    transport.update(dt * animSpeed, time * animSpeed, { animSpeed, wind: e.wind });

    // particles & weather
    const wv = state.wind.set(e.wind * 1.4 + 0.5, e.wind * 0.9 + 0.25);
    particles.update(dt, time, { env: e, camera, windVec: wv, animSpeed, height: params.height });

    if (highlightPoint) updateHighlight(time, camera);
    clock.lastTime = time;
  }

  // initial material/env application
  clouds.applyEnv(env);
  lib.update({ night: env.night, wetness: env.wetness, snow: env.snowCover, lamp: env.lamp });
  setHighlight(null);

  // ---- debug / verification stats
  const stats = {};
  {
    let tris = 0, meshes = 0, instanced = 0;
    root.traverse((o) => {
      if (!(o.isMesh || o.isInstancedMesh || o.isLine || o.isPoints)) return;
      meshes++;
      if (o.isInstancedMesh) instanced++;
      const g = o.geometry;
      if (g) {
        const n = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0);
        tris += n * (o.isInstancedMesh ? o.count : 1);
      }
    });
    stats.worldTriangles = Math.round(tris);
    stats.worldMeshes = meshes; stats.worldInstanced = instanced;
    stats.smokeSources = smokeSources.length;
    stats.pickMeshes = pickMeshes.length;
    stats.collisionTris = 0;
  }

  return {
    root, sky, clouds, terrain, water, paths, rail, tower, alcove, town, station, observatory, dock, beacon, windmills,
    nature, engine, transport, particles, env, mats, matsLib: lib, underLight,
    selectables, selectablesById, pickMeshes, proxyGroup,
    highlight: { group: hlGroup, setHighlight },
    state, stats,
    update, applyQuality,
    getSmokeSources: () => smokeSources,
  };
}

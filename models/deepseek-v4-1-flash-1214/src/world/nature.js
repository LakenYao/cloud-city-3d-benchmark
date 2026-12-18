// Vegetation & natural dressing: instanced trees (oak, conifer, blossom, cypress),
// grass tufts, bushes, wildflowers, lake reeds, lily pads and boulders. Foliage sways
// in the wind through a small vertex-shader extension driven by shared uniforms.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  WORLD, islandRadius, terrainHeight, inWater, lakePoint, LAKE, inLake, lakeCoords, RIVER_PTS,
} from './geography.js';
import { TAU, clamp, lerp, RNG, distToPolyline } from '../core/utils.js';
import { trs } from '../core/builder.js';
import { STATION, OBSERVATORY, DOCK, BEACON } from './landmarks.js';
import { WINDMILL_SITES } from './town.js';

const C = (hex) => new THREE.Color(hex);

function swayMaterial(baseColor, opts = {}) {
  const mat = new THREE.MeshStandardMaterial({
    color: baseColor, roughness: opts.roughness ?? 0.85, metalness: 0, flatShading: !!opts.flatShading,
  });
  const { uTime, uWind } = opts.uniforms;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.uniforms.uWind = uWind;
    shader.vertexShader = 'uniform float uTime;\nuniform float uWind;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec4 swWp = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float swPh = swWp.x * 0.27 + swWp.z * 0.21 + swWp.y * 0.13;
        float swAmp = ${(opts.amp ?? 0.035).toFixed(4)} * uWind * ${opts.stiff ? '0.35' : '1.0'};
        float swH = max(transformed.y, 0.0);
        float sw = sin(uTime * 1.35 + swPh) + 0.45 * sin(uTime * 2.3 + swPh * 1.7 + 1.3);
        transformed.x += sw * swAmp * swH;
        transformed.z += cos(uTime * 1.1 + swPh * 1.3) * swAmp * 0.6 * swH;
      #endif
    `);
  };
  mat.customProgramCacheKey = () => 'aurelia-sway-' + (opts.amp ?? 0.035) + (opts.stiff ? '-s' : '');
  return mat;
}

// simple static merger for building one tree's canopy geometry
function mergeParts(parts) {
  return mergeGeometries(parts.map(([g, p, r, s]) => {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(...p),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...(r || [0, 0, 0]))),
      new THREE.Vector3(...(s || [1, 1, 1])),
    );
    g.applyMatrix4(m);
    return g;
  }), false);
}

function makeTreeGeos() {
  const trees = {};
  // --- oak / broadleaf: trunk + 4 rounded blobs
  {
    const trunk = mergeParts([
      [new THREE.CylinderGeometry(0.22, 0.42, 3.2, 7), [0, 1.6, 0]],
      [new THREE.CylinderGeometry(0.1, 0.17, 1.5, 6), [0.45, 3.2, 0.1], [0, 0, -0.55]],
      [new THREE.CylinderGeometry(0.09, 0.15, 1.4, 6), [-0.4, 3.25, -0.15], [0.2, 0, 0.6]],
      [new THREE.CylinderGeometry(0.07, 0.12, 1.2, 6), [0.05, 3.3, 0.4], [-0.5, 0, 0]],
    ]);
    const canopy = mergeParts([
      [new THREE.IcosahedronGeometry(1.85, 1), [0, 4.8, 0], [0, 0.3, 0], [1, 0.9, 1]],
      [new THREE.IcosahedronGeometry(1.45, 1), [1.35, 4.1, 0.25], [0, 0.8, 0], [1, 0.9, 1]],
      [new THREE.IcosahedronGeometry(1.4, 1), [-1.25, 4.25, -0.35], [0, 1.4, 0], [1, 0.9, 1]],
      [new THREE.IcosahedronGeometry(1.35, 1), [0.15, 4.15, 1.25], [0, 2.1, 0], [1, 0.85, 1]],
      [new THREE.IcosahedronGeometry(1.3, 1), [-0.25, 4.3, -1.25], [0, 0.4, 0], [1, 0.85, 1]],
      [new THREE.IcosahedronGeometry(1.1, 1), [0.35, 5.7, -0.2], [0, 1.1, 0], [1, 0.85, 1]],
    ]);
    trees.oak = { trunk, canopy, colors: ['#4e7a3b', '#5a8845', '#456f40', '#678c47', '#527f4a', '#74964b', '#3f6942'], w: 1.9 };
  }
  // --- conifer: trunk + 4 stacked cones
  {
    const trunk = mergeParts([[new THREE.CylinderGeometry(0.18, 0.32, 2.4, 7), [0, 1.2, 0]]]);
    const canopy = mergeParts([
      [new THREE.ConeGeometry(1.75, 2.6, 9), [0, 3.1, 0]],
      [new THREE.ConeGeometry(1.45, 2.4, 9), [0, 4.45, 0]],
      [new THREE.ConeGeometry(1.1, 2.2, 9), [0, 5.75, 0]],
      [new THREE.ConeGeometry(0.72, 2.0, 8), [0, 6.95, 0]],
    ]);
    trees.spruce = { trunk, canopy, colors: ['#2f5144', '#365b4b', '#3b6350', '#2b4a3f', '#416a54'], w: 1.35 };
  }
  // --- blossom tree
  {
    const trunk = mergeParts([
      [new THREE.CylinderGeometry(0.15, 0.3, 2.2, 7), [0, 1.1, 0]],
      [new THREE.CylinderGeometry(0.07, 0.12, 1.2, 6), [0.35, 2.5, 0.05], [0, 0, -0.55]],
      [new THREE.CylinderGeometry(0.06, 0.1, 1.1, 6), [-0.3, 2.45, -0.1], [0.15, 0, 0.55]],
    ]);
    const canopy = mergeParts([
      [new THREE.IcosahedronGeometry(1.5, 1), [0, 3.65, 0], [0, 0.3, 0], [1, 0.85, 1]],
      [new THREE.IcosahedronGeometry(1.15, 1), [1.0, 3.15, 0.2], [0, 1, 0], [1, 0.85, 1]],
      [new THREE.IcosahedronGeometry(1.1, 1), [-0.95, 3.2, -0.25], [0, 1.8, 0], [1, 0.85, 1]],
      [new THREE.IcosahedronGeometry(1.0, 1), [0.1, 3.2, 1.0], [0, 2.4, 0], [1, 0.85, 1]],
      [new THREE.IcosahedronGeometry(0.95, 1), [0.2, 4.3, -0.1], [0, 0.7, 0], [1, 0.85, 1]],
    ]);
    trees.blossom = { trunk, canopy, colors: ['#e9a9b8', '#f2c3c9', '#eab8cb', '#f4d5d0', '#de93ab', '#f0cbd1'], w: 1.45 };
  }
  // --- cypress / poplar
  {
    const trunk = mergeParts([[new THREE.CylinderGeometry(0.15, 0.28, 1.5, 7), [0, 0.75, 0]]]);
    const canopy = mergeParts([
      [new THREE.IcosahedronGeometry(1.05, 1), [0, 2.6, 0], [0, 0.4, 0], [1, 1.45, 1]],
      [new THREE.IcosahedronGeometry(0.88, 1), [0, 4.2, 0], [0, 1.3, 0], [1, 1.5, 1]],
      [new THREE.IcosahedronGeometry(0.62, 1), [0, 5.6, 0], [0, 0.2, 0], [1, 1.5, 1]],
    ]);
    trees.cypress = { trunk, canopy, colors: ['#33594a', '#3b6552', '#2f5145', '#456f58', '#385f4d'], w: 0.95 };
  }
  return trees;
}

export function buildNature(M, opts = {}) {
  const samples = opts.samples || [];
  const placed = opts.placed || [];
  const group = new THREE.Group(); group.name = 'nature';
  const rng = new RNG(0x6e617475);
  const swayU = { uTime: { value: 0 }, uWind: { value: 1 } };
  const dummy = new THREE.Object3D();
  const tmpC = new THREE.Color();

  const reserved = [
    { x: 0, z: 0, r: 9.4 },
    { x: Math.cos(STATION.angle) * 33.38, z: Math.sin(STATION.angle) * 33.38, r: 6.4 },
    { x: Math.cos(STATION.hallAngle) * STATION.hallR, z: Math.sin(STATION.hallAngle) * STATION.hallR, r: 4.6 },
    { x: OBSERVATORY.x, z: OBSERVATORY.z, r: 6.3 },
    { x: Math.cos(DOCK.angle) * DOCK.r, z: Math.sin(DOCK.angle) * DOCK.r, r: 8.2 },
    { x: Math.cos(BEACON.angle) * BEACON.r, z: Math.sin(BEACON.angle) * BEACON.r, r: 5.2 },
    ...WINDMILL_SITES.map(w => ({ x: Math.cos(w.angle) * w.r, z: Math.sin(w.angle) * w.r, r: 4.3 })),
  ];

  function nearRoad(x, z, margin) {
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      const dx = x - s.x, dz = z - s.z, rr = s.hw + margin;
      if (dx * dx + dz * dz < rr * rr) return true;
    }
    return false;
  }
  function inBox(p, x, z, grow) {
    const ca = Math.cos(p.ry), sa = Math.sin(p.ry);
    const dx = x - p.x, dz = z - p.z;
    const lx = ca * dx - sa * dz, lz = sa * dx + ca * dz;
    return Math.abs(lx) < (p.hw || 2.5) + grow && Math.abs(lz) < (p.hd || 2.5) + grow;
  }
  function siteOk(x, z, margin, { nearBuilding = 1.0, track = 2.4, roadMargin = 0.8 } = {}) {
    const rr = Math.hypot(x, z), ang = Math.atan2(z, x);
    if (rr > islandRadius(ang) - 2.0 - margin) return false;
    if (rr < 12.2) return false;
    if (Math.abs(rr - 35.6) < track + margin) return false;
    if (inWater(x, z, 1.1 + margin * 0.6)) return false;
    const h = terrainHeight(x, z);
    if (h < 2.02) return false;
    if (distToPolyline(x, z, RIVER_PTS).d < 3.2 + margin + 0.8) return false;
    if (nearRoad(x, z, roadMargin + margin)) return false;
    for (const r of reserved) { const dx = x - r.x, dz = z - r.z; if (dx * dx + dz * dz < (r.r + margin) * (r.r + margin)) return false; }
    for (const p of placed) {
      const dx = x - p.x, dz = z - p.z;
      if (dx * dx + dz * dz > (p.r + margin + nearBuilding + 2.5) ** 2) continue;
      if (inBox(p, x, z, margin * 0.7 + nearBuilding)) return false;
      if (dx * dx + dz * dz < (p.r * 0.8 + margin + nearBuilding) ** 2) return false;
    }
    return true;
  }

  // ------------------------------------------------------------ trees
  const geos = makeTreeGeos();
  const spots = { oak: [], spruce: [], blossom: [], cypress: [] };
  function tryTree(type, x, z, sMin = 0.85, sMax = 1.45) {
    const g = geos[type];
    const s = rng.range(sMin, sMax);
    const margin = g.w * s * 0.55;
    if (!siteOk(x, z, margin, { nearBuilding: 1.1, track: 2.5 })) return false;
    spots[type].push({ x, y: terrainHeight(x, z) - 0.08, z, s, rot: rng.range(0, TAU), tilt: rng.range(-0.05, 0.05) });
    return true;
  }
  // woodland belt outside the railway
  for (let i = 0; i < 420; i++) {
    const a = rng.range(0, TAU);
    const lim = islandRadius(a) - 3.2;
    const r = rng.range(39.2, Math.max(40.5, lim));
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const roll = rng.range(0, 1);
    const type = roll < 0.5 ? 'oak' : (roll < 0.82 ? 'spruce' : (roll < 0.93 ? 'cypress' : 'blossom'));
    tryTree(type, x, z, 0.9, 1.55);
  }
  // scattered town trees, lakeside willows and observatory grove
  for (let i = 0; i < 220; i++) {
    const a = rng.range(0, TAU), r = rng.range(14.8, 31.5);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const roll = rng.range(0, 1);
    const type = roll < 0.45 ? 'oak' : (roll < 0.68 ? 'blossom' : (roll < 0.86 ? 'cypress' : 'spruce'));
    tryTree(type, x, z, 0.75, 1.15);
  }
  // hand-placed accents near the lake promenade and observatory
  for (const [type, x, z, s] of [
    ['blossom', 2.0, 8.6, 1.05], ['blossom', -3.8, 8.8, 1.0], ['oak', 4.1, 28.9, 1.25], ['oak', 12.8, 27.9, 1.15],
    ['cypress', -17.9, -10.2, 1.0], ['cypress', -16.9, -18.3, 0.95], ['spruce', -25.9, -19.2, 1.15], ['spruce', -27.4, -9.6, 1.1],
    ['blossom', -20.4, -20.6, 0.95], ['oak', 16.3, 13.4, 1.05], ['oak', 5.2, 10.3, 0.95], ['cypress', 20.4, -3.5, 1.0],
    ['blossom', 13.2, -23.6, 0.9], ['blossom', 7.8, -25.5, 0.9], ['oak', -15.6, 26.8, 1.1], ['spruce', -28.6, 18.2, 1.05],
    ['spruce', 26.6, 20.4, 1.0], ['cypress', -8.2, 30.4, 0.95],
  ]) tryTree(type, x, z, s * 0.96, s * 1.04);

  const treeCounts = {};
  for (const type of Object.keys(geos)) {
    const list = spots[type];
    if (!list.length) continue;
    const g = geos[type];
    const trunkMat = M.woodDark;
    const trunkIM = new THREE.InstancedMesh(g.trunk, trunkMat, list.length);
    const leafMat = swayMaterial(0xffffff, { uniforms: swayU, amp: 0.022, roughness: 0.82 });
    const leafIM = new THREE.InstancedMesh(g.canopy, leafMat, list.length);
    leafIM.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3);
    const palette = g.colors.map(C);
    for (let i = 0; i < list.length; i++) {
      const t = list[i];
      dummy.position.set(t.x, t.y, t.z);
      dummy.rotation.set(t.tilt, t.rot, t.tilt * 0.6);
      dummy.scale.set(t.s, t.s * rng.range(0.92, 1.12), t.s);
      dummy.updateMatrix();
      trunkIM.setMatrixAt(i, dummy.matrix);
      leafIM.setMatrixAt(i, dummy.matrix);
      const col = palette[rng.int(0, palette.length - 1)];
      tmpC.copy(col).multiplyScalar(rng.range(0.86, 1.1));
      if (type === 'blossom' && rng.chance(0.08)) tmpC.set('#fff4ee');
      leafIM.setColorAt(i, tmpC);
    }
    trunkIM.castShadow = true; trunkIM.receiveShadow = true; trunkIM.frustumCulled = false;
    leafIM.castShadow = true; leafIM.receiveShadow = true; leafIM.frustumCulled = false;
    trunkIM.name = 'treeTrunks_' + type; leafIM.name = 'treeCanopy_' + type;
    trunkIM.instanceMatrix.needsUpdate = true; leafIM.instanceMatrix.needsUpdate = true;
    if (leafIM.instanceColor) leafIM.instanceColor.needsUpdate = true;
    group.add(trunkIM, leafIM);
    treeCounts[type] = list.length;
  }

  // ------------------------------------------------------------ grass tufts (instanced, swaying)
  {
    const blade = [];
    for (let k = 0; k < 4; k++) {
      const c = new THREE.ConeGeometry(0.07, 0.62, 4);
      c.translate(0, 0.31, 0);
      const m = new THREE.Matrix4().compose(
        new THREE.Vector3((k - 1.5) * 0.09, 0, (k % 2) * 0.08 - 0.04),
        new THREE.Quaternion().setFromEuler(new THREE.Euler((k % 2 ? 0.18 : -0.14), k * 1.4, k % 2 ? 0.25 : -0.22)),
        new THREE.Vector3(1, 0.8 + (k % 3) * 0.18, 1),
      );
      c.applyMatrix4(m);
      blade.push(c);
    }
    const tuft = mergeGeometries(blade, false);
    const list = [];
    let guard = 0;
    while (list.length < 1700 && guard++ < 9000) {
      const a = rng.range(0, TAU);
      const lim = islandRadius(a) - 2.2;
      const r = Math.sqrt(rng.range(13.0 * 13.0, lim * lim));
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!siteOk(x, z, 0.15, { nearBuilding: 0.35, track: 1.5, roadMargin: 0.35 })) continue;
      if (inLake(x, z, 0.15)) continue;
      list.push({ x, y: terrainHeight(x, z), z, s: rng.range(0.75, 1.55), rot: rng.range(0, TAU) });
    }
    const mat = swayMaterial(0xffffff, { uniforms: swayU, amp: 0.085, roughness: 0.9 });
    const im = new THREE.InstancedMesh(tuft, mat, list.length);
    im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3);
    const pal = ['#5d8a45', '#6b9550', '#4f7c40', '#7a9f57', '#648f4a', '#86a85e', '#587f46'].map(C);
    for (let i = 0; i < list.length; i++) {
      const t = list[i];
      dummy.position.set(t.x, t.y - 0.02, t.z); dummy.rotation.set(0, t.rot, 0); dummy.scale.set(t.s, t.s * rng.range(0.85, 1.3), t.s); dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
      tmpC.copy(pal[rng.int(0, pal.length - 1)]).multiplyScalar(rng.range(0.85, 1.08));
      im.setColorAt(i, tmpC);
    }
    im.receiveShadow = true; im.castShadow = false; im.frustumCulled = false; im.name = 'grassTufts';
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    group.add(im);
  }

  // ------------------------------------------------------------ bushes & wildflowers
  {
    const bushGeo = new THREE.IcosahedronGeometry(0.62, 1);
    bushGeo.scale(1.15, 0.78, 1.05);
    const list = [];
    let guard = 0;
    while (list.length < 150 && guard++ < 3000) {
      const a = rng.range(0, TAU);
      const lim = islandRadius(a) - 2.6;
      const r = rng.range(13.2, lim);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!siteOk(x, z, 0.55, { nearBuilding: 0.55, track: 2.0, roadMargin: 0.5 })) continue;
      list.push({ x, y: terrainHeight(x, z), z, s: rng.range(0.65, 1.35), rot: rng.range(0, TAU) });
    }
    const mat = swayMaterial(0xffffff, { uniforms: swayU, amp: 0.03, roughness: 0.88, flatShading: true });
    const im = new THREE.InstancedMesh(bushGeo, mat, list.length);
    im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3);
    const pal = ['#4f7a3d', '#5f8a47', '#42704a', '#6c934f', '#557f42', '#3d6845'].map(C);
    for (let i = 0; i < list.length; i++) {
      const t = list[i];
      dummy.position.set(t.x, t.y + 0.25 * t.s, t.z); dummy.rotation.set(0, t.rot, 0); dummy.scale.set(t.s, t.s, t.s); dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
      tmpC.copy(pal[rng.int(0, pal.length - 1)]).multiplyScalar(rng.range(0.86, 1.1));
      im.setColorAt(i, tmpC);
    }
    im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.name = 'bushes';
    group.add(im);

    // wildflower clusters (3 instances per patch; slender stems + blossom heads)
    const patches = [];
    guard = 0;
    while (patches.length < 260 && guard++ < 5000) {
      const a = rng.range(0, TAU);
      const r = rng.range(13.0, islandRadius(a) - 2.6);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!siteOk(x, z, 0.2, { nearBuilding: 0.45, track: 1.7, roadMargin: 0.4 })) continue;
      if (inLake(x, z, 0.25)) continue;
      patches.push(x, terrainHeight(x, z), z);
    }
    const flowerGeo = mergeGeometries([
      new THREE.CylinderGeometry(0.022, 0.03, 0.5, 4).translate(0, 0.25, 0),
      new THREE.SphereGeometry(0.1, 5, 4).translate(0, 0.54, 0),
      new THREE.SphereGeometry(0.07, 5, 4).translate(0.16, 0.42, 0.05),
      new THREE.SphereGeometry(0.065, 5, 4).translate(-0.13, 0.36, -0.08),
    ], false);
    const count = patches.length / 3 * 3;
    const fm = new THREE.InstancedMesh(flowerGeo, swayMaterial(0xffffff, { uniforms: swayU, amp: 0.11, roughness: 0.8 }), count);
    fm.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3);
    const fpal = ['#f4e6a4', '#f2b8c6', '#f6f2e6', '#f0c36a', '#d98fc2', '#f09a8a', '#f7e07c', '#e86f7a', '#c9b3f0'].map(C);
    const gpal = C('#5b8a44');
    for (let i = 0; i < count; i++) {
      const base = Math.floor(i / 3) * 3;
      const x = patches[base] + rng.range(-0.35, 0.35), z = patches[base + 2] + rng.range(-0.35, 0.35);
      const y = terrainHeight(x, z);
      const s = rng.range(0.7, 1.3);
      dummy.position.set(x, y - 0.02, z); dummy.rotation.set(rng.range(-0.12, 0.12), rng.range(0, TAU), rng.range(-0.15, 0.15)); dummy.scale.set(s, s * rng.range(0.9, 1.25), s); dummy.updateMatrix();
      fm.setMatrixAt(i, dummy.matrix);
      tmpC.copy(fpal[rng.int(0, fpal.length - 1)]);
      fm.setColorAt(i, tmpC);
    }
    fm.frustumCulled = false; fm.name = 'wildflowers'; fm.castShadow = false;
    group.add(fm);
  }

  // ------------------------------------------------------------ lake reeds, lily pads
  {
    // reeds: clusters around lake shore & river bank
    const reedGeo = mergeGeometries([
      new THREE.CylinderGeometry(0.022, 0.035, 1.25, 4).translate(0, 0.62, 0),
      new THREE.CylinderGeometry(0.02, 0.03, 0.95, 4).rotateZ(0.12).translate(0.1, 0.47, 0.03),
      new THREE.CylinderGeometry(0.018, 0.028, 1.05, 4).rotateZ(-0.14).translate(-0.09, 0.52, -0.04),
      new THREE.CylinderGeometry(0.04, 0.045, 0.26, 5).translate(0, 1.32, 0),
    ], false);
    const reeds = [];
    for (let i = 0; i < 300 && reeds.length < 120; i++) {
      const a = rng.range(0, TAU), q = rng.range(1.02, 1.09);
      const [x, z] = lakePoint(Math.cos(a) * LAKE.rx * q, Math.sin(a) * LAKE.rz * q);
      const h = terrainHeight(x, z);
      if (inLake(x, z, -0.35) || nearRoad(x, z, 0.3)) continue;
      reeds.push({ x, y: Math.max(h, LAKE.y - 0.22), z, s: rng.range(0.75, 1.35), rot: rng.range(0, TAU) });
    }
    // river reeds along RIVER_PTS
    for (let i = 0; i < 200 && reeds.length < 190; i++) {
      const t = rng.range(0.1, 0.95);
      const idx = Math.min(RIVER_PTS.length - 2, Math.floor(t * (RIVER_PTS.length - 1)));
      const f = t * (RIVER_PTS.length - 1) - idx;
      const px = lerp(RIVER_PTS[idx][0], RIVER_PTS[idx + 1][0], f), pz = lerp(RIVER_PTS[idx][1], RIVER_PTS[idx + 1][1], f);
      const dx = RIVER_PTS[idx + 1][0] - RIVER_PTS[idx][0], dz = RIVER_PTS[idx + 1][1] - RIVER_PTS[idx][1];
      const len = Math.hypot(dx, dz) || 1;
      const side = rng.sign(), off = rng.range(2.15, 2.9);
      const x = px + (-dz / len) * off * side, z = pz + (dx / len) * off * side;
      const h = terrainHeight(x, z);
      if (inWater(x, z, -0.25) || nearRoad(x, z, 0.4) || h < 0.5) continue;
      reeds.push({ x, y: Math.max(h, 0.55), z, s: rng.range(0.7, 1.25), rot: rng.range(0, TAU) });
    }
    const rm = swayMaterial(0xffffff, { uniforms: swayU, amp: 0.06, roughness: 0.86 });
    const rim = new THREE.InstancedMesh(reedGeo, rm, reeds.length);
    rim.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(reeds.length * 3), 3);
    const rpal = ['#6f8a4c', '#8a9a55', '#597546', '#7c9554', '#a39a5c'].map(C);
    for (let i = 0; i < reeds.length; i++) {
      const r = reeds[i];
      dummy.position.set(r.x, r.y, r.z); dummy.rotation.set(0, r.rot, 0); dummy.scale.set(r.s, r.s, r.s); dummy.updateMatrix();
      rim.setMatrixAt(i, dummy.matrix);
      rim.setColorAt(i, tmpC.copy(rpal[rng.int(0, rpal.length - 1)]));
    }
    rim.castShadow = false; rim.receiveShadow = true; rim.frustumCulled = false; rim.name = 'reeds';
    group.add(rim);

    // lily pads on the lake
    const padGeo = new THREE.CircleGeometry(0.42, 9, 0.35, TAU - 0.6);
    padGeo.rotateX(-Math.PI / 2);
    const pads = [];
    for (let i = 0; i < 120 && pads.length < 34; i++) {
      const a = rng.range(0, TAU), q = Math.sqrt(rng.range(0.08, 0.5));
      const [x, z] = lakePoint(Math.cos(a) * LAKE.rx * q, Math.sin(a) * LAKE.rz * q);
      if (nearRoad(x, z, 1.1)) continue;
      pads.push({ x, z, s: rng.range(0.7, 1.5), rot: rng.range(0, TAU) });
    }
    const padIM = new THREE.InstancedMesh(padGeo, new THREE.MeshStandardMaterial({ color: 0x4f7d45, roughness: 0.75, side: THREE.DoubleSide }), pads.length);
    for (let i = 0; i < pads.length; i++) {
      const p = pads[i];
      dummy.position.set(p.x, LAKE.y + 0.025 + (i % 4) * 0.004, p.z); dummy.rotation.set(0, p.rot, 0); dummy.scale.set(p.s, 1, p.s); dummy.updateMatrix();
      padIM.setMatrixAt(i, dummy.matrix);
    }
    padIM.receiveShadow = true; padIM.frustumCulled = false; padIM.name = 'lilyPads';
    group.add(padIM);
    // a few lotus blossoms
    const lotusGeo = mergeGeometries([
      new THREE.ConeGeometry(0.11, 0.2, 5).translate(0, 0.1, 0),
      new THREE.ConeGeometry(0.09, 0.17, 5).rotateZ(0.6).translate(0.12, 0.08, 0),
      new THREE.ConeGeometry(0.09, 0.17, 5).rotateZ(-0.6).translate(-0.12, 0.08, 0),
    ], false);
    const lotus = new THREE.InstancedMesh(lotusGeo, new THREE.MeshStandardMaterial({ color: 0xf5c6d3, roughness: 0.62, emissive: 0x3a1a22, emissiveIntensity: 0.25 }), Math.min(12, pads.length));
    for (let i = 0; i < lotus.count; i++) {
      const p = pads[(i * 3 + 1) % pads.length];
      dummy.position.set(p.x + 0.15, LAKE.y + 0.06, p.z - 0.1); dummy.rotation.set(0, i * 1.3, 0); dummy.scale.setScalar(rng.range(1.0, 1.6)); dummy.updateMatrix();
      lotus.setMatrixAt(i, dummy.matrix);
    }
    lotus.castShadow = false; lotus.frustumCulled = false; lotus.name = 'lotus';
    group.add(lotus);
  }

  // ------------------------------------------------------------ boulders & small rocks
  {
    const rockGeo = new THREE.IcosahedronGeometry(0.8, 1);
    { // jitter vertices for a natural faceted look
      const pos = rockGeo.attributes.position;
      const r2 = new RNG(9911);
      for (let i = 0; i < pos.count; i++) {
        const k = 0.78 + r2.range(0, 0.45);
        pos.setXYZ(i, pos.getX(i) * k, pos.getY(i) * k * 0.75, pos.getZ(i) * k);
      }
      rockGeo.computeVertexNormals();
    }
    const list = [];
    // shoreline rocks
    for (let i = 0; i < 140 && list.length < 26; i++) {
      const a = rng.range(0, TAU), q = rng.range(1.0, 1.13);
      const [x, z] = lakePoint(Math.cos(a) * LAKE.rx * q, Math.sin(a) * LAKE.rz * q);
      if (nearRoad(x, z, 0.8)) continue;
      list.push({ x, z, s: rng.range(0.45, 1.25), y: LAKE.y - 0.12 + rng.range(0, 0.18) });
    }
    // river rocks
    for (let i = 0; i < 90 && list.length < 44; i++) {
      const t = rng.range(0.05, 0.98);
      const idx = Math.min(RIVER_PTS.length - 2, Math.floor(t * (RIVER_PTS.length - 1)));
      const f = t * (RIVER_PTS.length - 1) - idx;
      const px = lerp(RIVER_PTS[idx][0], RIVER_PTS[idx + 1][0], f), pz = lerp(RIVER_PTS[idx][1], RIVER_PTS[idx + 1][1], f);
      const dx = RIVER_PTS[idx + 1][0] - RIVER_PTS[idx][0], dz = RIVER_PTS[idx + 1][1] - RIVER_PTS[idx][1];
      const len = Math.hypot(dx, dz) || 1;
      const side = rng.sign(), off = rng.range(1.8, 2.6);
      const x = px + (-dz / len) * off * side, z = pz + (dx / len) * off * side;
      if (nearRoad(x, z, 0.5) || Math.hypot(x, z) > islandRadius(Math.atan2(z, x)) - 3) continue;
      list.push({ x, z, s: rng.range(0.35, 0.85), y: terrainHeight(x, z) - 0.12 });
    }
    // meadow boulders
    for (let i = 0; i < 200 && list.length < 84; i++) {
      const a = rng.range(0, TAU), lim = islandRadius(a) - 3.2;
      const r = rng.range(13.4, lim);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!siteOk(x, z, 0.75, { nearBuilding: 0.7, track: 2.0, roadMargin: 0.6 })) continue;
      list.push({ x, z, s: rng.range(0.4, 1.45), y: terrainHeight(x, z) - 0.14 - rng.range(0, 0.12) });
    }
    const im = new THREE.InstancedMesh(rockGeo, new THREE.MeshStandardMaterial({ color: 0x8b8880, roughness: 0.93, metalness: 0.02, flatShading: true }), list.length);
    im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3);
    const pal = ['#8d8a82', '#7b7872', '#9a958a', '#6f6e6b', '#858078'].map(C);
    for (let i = 0; i < list.length; i++) {
      const r = list[i];
      dummy.position.set(r.x, r.y + 0.15 * r.s, r.z);
      dummy.rotation.set(rng.range(0, 3), rng.range(0, TAU), rng.range(0, 3));
      dummy.scale.set(r.s * rng.range(0.8, 1.4), r.s * rng.range(0.55, 1.0), r.s * rng.range(0.8, 1.3));
      dummy.updateMatrix();
      im.setMatrixAt(i, dummy.matrix);
      im.setColorAt(i, tmpC.copy(pal[rng.int(0, pal.length - 1)]));
    }
    im.castShadow = true; im.receiveShadow = true; im.frustumCulled = false; im.name = 'boulders';
    group.add(im);
  }

  return {
    group, swayUniforms: swayU, treeCounts,
    update(time, wind) {
      swayU.uTime.value = time;
      swayU.uWind.value = clamp(wind, 0.1, 2.4);
    },
  };
}

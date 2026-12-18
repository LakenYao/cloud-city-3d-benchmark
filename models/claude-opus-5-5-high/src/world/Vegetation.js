import * as THREE from 'three';
import { MeshBuilder, tube } from '../geometry/primitives.js';
import { LAYER_NOREFLECT } from '../render/Pipeline.js';
import { surface, WIND_GLSL } from '../materials/Materials.js';
import { SITES } from './Layout.js';
import { TAU, lerp, smoothstep } from '../core/math.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/** Grows a tree skeleton recursively, then hangs individually modelled leaves on its tips. */
export function growTree(rng, spec) {
  const bark = [], tips = [];
  const branch = (p, dir, len, r, depth) => {
    const pts = [p.clone()], d = dir.clone(), q = p.clone();
    for (let i = 0; i < 4; i++) {
      d.add(V(rng.gauss() * spec.wander, spec.lift * 0.25, rng.gauss() * spec.wander)).normalize();
      q.addScaledVector(d, len / 4);
      pts.push(q.clone());
    }
    bark.push(tube(pts, r, depth === 0 ? 7 : 5, { caps: false, radius: (t) => 1 - t * 0.42 }));
    if (depth >= spec.depth) { tips.push({ p: q.clone(), r: spec.clump * rng.range(0.8, 1.2) }); return; }
    if (depth > 0) tips.push({ p: pts[3].clone(), r: spec.clump * 0.75 });
    const n = spec.split + (rng.chance(0.4) ? 1 : 0), a0 = rng.range(0, TAU);
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / n) * TAU + rng.gauss() * 0.3, side = V(Math.cos(a), 0, Math.sin(a));
      const nd = d.clone().multiplyScalar(1 - spec.spread).addScaledVector(side, spec.spread).normalize();
      branch(pts[rng.chance(0.5) ? 4 : 3], nd, len * rng.range(0.62, 0.8), r * 0.56, depth + 1);
    }
  };
  if (spec.kind === 'conifer' || spec.kind === 'column') {
    const h = spec.height;
    bark.push(tube([[0, -0.4, 0], [0, h * 0.5, 0], [rng.gauss() * 0.08, h * 0.96, rng.gauss() * 0.08]], spec.trunk, 6, { caps: false, radius: (t) => 1 - t * 0.85 }));
    const rows = spec.rows;
    for (let i = 0; i < rows; i++) {
      const t = i / (rows - 1), y = lerp(h * spec.base, h, t), R = spec.radius * (spec.kind === 'conifer' ? 1 - t * 0.93 : Math.sin(Math.PI * Math.min(0.97, 0.16 + t * 0.82)) ** 0.8);
      const n = Math.max(2, Math.round(R * 8));
      for (let k = 0; k < n; k++) { const a = (k / n) * TAU + i * 1.3; tips.push({ p: V(Math.cos(a) * R * 0.72, y - (spec.kind === 'conifer' ? R * 0.28 : 0), Math.sin(a) * R * 0.72), r: spec.clump * (0.5 + 0.6 * (1 - t)), out: V(Math.cos(a), spec.kind === 'conifer' ? -0.35 : 0.6, Math.sin(a)) }); }
    }
  } else branch(V(0, -0.35, 0), V(0, 1, 0), spec.height, spec.trunk, 0);

  // Leaves are folded diamonds whose normals follow the clump, giving soft volume shading.
  const pos = [], nor = [], col = [], centre = V(0, 0, 0);
  tips.forEach((t) => centre.add(t.p)); centre.divideScalar(tips.length);
  const order = [];
  for (const t of tips) for (let i = 0; i < spec.leaves; i++) order.push(t);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rng.next() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  let far = 0;
  tips.forEach((t) => (far = Math.max(far, t.p.distanceTo(centre) + t.r)));
  for (const t of order) {
    const d = V(rng.gauss(), rng.gauss() * 0.8, rng.gauss()).normalize(), rr = t.r * Math.pow(rng.next(), 0.42);
    const p = t.p.clone().addScaledVector(d, rr);
    if (t.out) p.addScaledVector(t.out, t.r * 0.4);
    const n = d.clone().multiplyScalar(0.55).add(p.clone().sub(centre).normalize().multiplyScalar(0.6)).add(V(0, 0.35, 0)).normalize();
    const ax = V(rng.gauss(), rng.gauss() - (spec.droop ?? 0), rng.gauss()).cross(d).normalize(), bx = ax.clone().cross(d).normalize();
    const L = spec.leaf * rng.range(0.7, 1.3), W = L * spec.aspect;
    const a = p.clone().addScaledVector(ax, -L), b = p.clone().addScaledVector(bx, W), c = p.clone().addScaledVector(ax, L), e = p.clone().addScaledVector(bx, -W);
    b.addScaledVector(d, W * 0.35); e.addScaledVector(d, W * 0.35);
    const depthShade = 0.45 + 0.65 * smoothstep(0.25, 0.95, p.distanceTo(centre) / far) * lerp(0.75, 1.15, (d.y + 1) / 2), j = rng.range(0.86, 1.14);
    for (const v of [a, b, c, a, c, e]) { pos.push(v.x, v.y, v.z); nor.push(n.x, n.y, n.z); col.push(depthShade * j, depthShade, depthShade * rng.range(0.8, 1.05)); }
  }
  const leaves = new THREE.BufferGeometry();
  leaves.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  leaves.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  leaves.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return { bark: mergeSimple(bark), leaves };
}

function mergeSimple(list) {
  const pos = [], nor = [], idx = [];
  for (const g of list) { const o = pos.length / 3; pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); for (const i of g.index.array) idx.push(o + i); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(pos.length).fill(1), 3));
  g.setIndex(idx);
  return g;
}

export const SPECIES = {
  oak: { height: 1.25, trunk: 0.17, depth: 2, split: 3, spread: 0.55, wander: 0.14, lift: 0.5, clump: 0.62, leaves: 78, leaf: 0.108, aspect: 0.55, tints: ['#6f8f35', '#86983c', '#5f8236', '#9a9a3e'] },
  birch: { height: 1.7, trunk: 0.09, depth: 2, split: 2, spread: 0.4, wander: 0.1, lift: 0.7, clump: 0.46, leaves: 66, leaf: 0.09, aspect: 0.6, tints: ['#a7ad4a', '#c0a945', '#93a548'] },
  blossom: { height: 0.95, trunk: 0.12, depth: 2, split: 3, spread: 0.62, wander: 0.2, lift: 0.4, clump: 0.5, leaves: 74, leaf: 0.082, aspect: 0.8, tints: ['#f2b8bd', '#f5cdc8', '#ea9fae', '#f7dcd4'] },
  pine: { kind: 'conifer', height: 4.4, trunk: 0.13, rows: 10, base: 0.2, radius: 1.15, clump: 0.36, leaves: 13, leaf: 0.17, aspect: 0.26, droop: 0.8, tints: ['#3f6240', '#4a6c45', '#365640'] },
  cypress: { kind: 'column', height: 4.0, trunk: 0.1, rows: 13, base: 0.1, radius: 0.46, clump: 0.27, leaves: 18, leaf: 0.12, aspect: 0.4, tints: ['#48683c', '#557340'] },
  shrub: { height: 0.16, trunk: 0.05, depth: 1, split: 4, spread: 0.8, wander: 0.3, lift: 0.3, clump: 0.34, leaves: 38, leaf: 0.1, aspect: 0.6, tints: ['#6d8638', '#7f9145', '#5c7a3c', '#b0743c'] },
};

export function buildVegetation(ctx) {
  const { layout, mats, U, root, mask, occupied } = ctx;
  const rng = ctx.rng.fork('vegetation'), group = new THREE.Group();
  group.name = 'vegetation';
  const free = (x, z, r) => {
    if (!layout.inside(x, z, 1.5)) return false;
    if (layout.riverDistance(x, z) < r + 0.5 || layout.lakeQ(x, z) < 1.12) return false;
    if (layout.streetDistance(x, z) < 1.4 + r * 0.8 || mask.sample(x, z, 1) > 0.1) return false;
    for (const o of occupied) if ((x - o.x) ** 2 + (z - o.z) ** 2 < (o.r + r) ** 2) return false;
    return true;
  };
  ctx.isFree = free;

  const placed = Object.fromEntries(Object.keys(SPECIES).map((k) => [k, []]));
  const spots = [];
  const tryPlace = (kind, x, z, s, r = 0.7 * s) => {
    if (!free(x, z, r) || layout.railDistance(x, z) < (kind === 'shrub' ? 1.5 : 2.6)) return false;
    const gy = layout.groundAt(x, z), n = layout.normalAt(x, z);
    if (n[1] < (kind === 'pine' ? 0.66 : 0.8)) return false;
    for (const p of spots) if ((p.x - x) ** 2 + (p.z - z) ** 2 < ((p.r + r) * 0.82) ** 2) return false;
    spots.push({ x, z, r });
    placed[kind].push({ x, y: gy, z, s: s * rng.range(0.82, 1.22), a: rng.range(0, TAU), t: rng.pick(SPECIES[kind].tints) });
    return true;
  };
  // Intentional planting first: orchard rows, lakeside blossoms, cypress avenues.
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) tryPlace('blossom', -4 + i * 2.1 + rng.gauss() * 0.2, -34 + j * 2.2 + rng.gauss() * 0.2, 0.8);
  for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU; const r = rng.range(1.25, 1.5); tryPlace(rng.chance(0.7) ? 'blossom' : 'birch', SITES.lake.x + Math.cos(a) * SITES.lake.rx * r, SITES.lake.z + Math.sin(a) * SITES.lake.rz * r, rng.range(0.9, 1.2)); }
  for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; tryPlace('cypress', Math.cos(a) * 13.4, Math.sin(a) * 13.4, 1, 0.5); }
  for (let i = 0; i < 2600; i++) {
    const a = rng.range(0, TAU), r = Math.sqrt(rng.next()) * 62, x = Math.cos(a) * r, z = Math.sin(a) * r, y = layout.groundAt(x, z);
    const grove = layout.noise.fbm2(x * 0.06 + 50, z * 0.06, 3);
    const high = y > 10 || Math.hypot(x - SITES.mountain.x, z - SITES.mountain.z) < 24;
    if (high) { if (y < 21 && grove > -0.22) tryPlace('pine', x, z, rng.range(0.7, 1.15), 0.62); }
    else if (grove > (r > 44 ? -0.1 : 0.06)) tryPlace(rng.chance(0.62) ? 'oak' : rng.chance(0.5) ? 'birch' : 'pine', x, z, rng.range(0.85, 1.35), 0.95);
    else if (rng.chance(0.2)) tryPlace('shrub', x, z, rng.range(0.7, 1.4), 0.3);
  }

  const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
  const detail = [];
  for (const [kind, list] of Object.entries(placed)) {
    const variants = kind === 'shrub' ? 2 : 3;
    for (let v = 0; v < variants; v++) {
      const sub = list.filter((_, i) => i % variants === v);
      if (!sub.length) continue;
      const { bark, leaves } = growTree(rng.fork(kind + v), SPECIES[kind]);
      const a = new THREE.InstancedMesh(bark, mats.bark, sub.length), b = new THREE.InstancedMesh(leaves, mats.leaf, sub.length);
      sub.forEach((p, i) => {
        M.compose(V(p.x, p.y, p.z), q.setFromEuler(e.set(rng.gauss() * 0.04, p.a, rng.gauss() * 0.04)), V(p.s, p.s * rng.range(0.9, 1.12), p.s));
        a.setMatrixAt(i, M); b.setMatrixAt(i, M);
        a.setColorAt(i, c.set(kind === 'birch' ? '#cfc6b4' : '#6b4f38')); b.setColorAt(i, c.set(p.t).multiplyScalar(rng.range(0.82, 1.12)));
      });
      for (const m of [a, b]) { m.castShadow = m.receiveShadow = true; m.name = `${kind}:${m === a ? 'wood' : 'leaves'}`; group.add(m); }
      if (kind === 'shrub') b.castShadow = false;
      const n = leaves.attributes.position.count;
      detail.push((d) => leaves.setDrawRange(0, Math.floor((n * lerp(0.55, 1, d)) / 6) * 6));
    }
  }
  ctx.treeCount = spots.length;

  // Grass: instanced tufts that shrink away with distance instead of popping.
  const tuft = new MeshBuilder();
  const tr = rng.fork('tuft');
  for (let i = 0; i < 6; i++) {
    const a = tr.range(0, TAU), x = tr.gauss() * 0.13, z = tr.gauss() * 0.13, w = 0.026, h = tr.range(0.2, 0.46), lx = Math.cos(a) * h * 0.4, lz = Math.sin(a) * h * 0.4;
    tuft.tri([x - Math.sin(a) * w, 0, z + Math.cos(a) * w], [x + Math.sin(a) * w, 0, z - Math.cos(a) * w], [x + lx, h, z + lz]);
  }
  const tg = tuft.build();
  const tcol = [];
  for (let i = 0; i < tg.attributes.position.count; i++) { const k = 0.55 + tg.attributes.position.getY(i) * 2.9; tcol.push(k, k, k * 0.9); tg.attributes.normal.setXYZ(i, 0, 1, 0); }
  tg.setAttribute('color', new THREE.Float32BufferAttribute(tcol, 3));
  const fade = (near, far) => `{
    vec3 b_ = (modelMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).xyz; float k_ = 1. - smoothstep(${near.toFixed(1)}, ${far.toFixed(1)}, distance(b_, cameraPosition));
    vec3 o_ = swayWind(b_, position.y * .5, fract(b_.x * 3.1 + b_.z * 1.7)); transformed += (transpose(mat3(instanceMatrix)) * o_) / max(.05, dot(instanceMatrix[0].xyz, instanceMatrix[0].xyz)); transformed *= k_; transformed.y *= 1. - uSnow * .55; }`;
  const grassMat = surface(U, 'leaf', { side: THREE.DoubleSide }, { vertexHead: 'uniform float uSnow;', vertexBody: fade(48, 92) });
  const G = 64000, grass = new THREE.InstancedMesh(tg, grassMat, G);
  let n = 0;
  for (let i = 0; i < G * 4 && n < G; i++) {
    const a = rng.range(0, TAU), r = Math.sqrt(rng.next()) * 64, x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!layout.inside(x, z, 0.6)) continue;
    const y = layout.groundAt(x, z), nn = layout.normalAt(x, z);
    if (nn[1] < 0.86 || y > 13 || !free(x, z, -0.15)) continue;
    const s = rng.range(0.7, 1.5) * (1 + layout.noise.n2(x * 0.2, z * 0.2) * 0.5);
    M.compose(V(x, y - 0.02, z), q.setFromEuler(e.set(0, rng.range(0, TAU), 0)), V(s, s, s));
    grass.setMatrixAt(n, M);
    grass.setColorAt(n, c.setHSL(0.17 + rng.gauss() * 0.025 + layout.noise.n2(x * 0.05, z * 0.05) * 0.03, 0.46, rng.range(0.2, 0.3)));
    n++;
  }
  grass.count = n;
  grass.receiveShadow = true;
  grass.name = 'grass';
  grass.frustumCulled = false;
  grass.layers.set(LAYER_NOREFLECT);
  group.add(grass);
  detail.push((d) => (grass.count = Math.round(n * d)));

  // Wildflowers close up at night and in the rain.
  const fb = new MeshBuilder(), fc = [];
  const petal = (a) => { const c0 = Math.cos(a), s0 = Math.sin(a), c1 = Math.cos(a + 0.5), s1 = Math.sin(a + 0.5), c2 = Math.cos(a - 0.5), s2 = Math.sin(a - 0.5); fb.quad([0, 0.2, 0], [c1 * 0.035, 0.215, s1 * 0.035], [c0 * 0.075, 0.23, s0 * 0.075], [c2 * 0.035, 0.215, s2 * 0.035], [0, 1, 0]); for (let i = 0; i < 6; i++) fc.push(1, 1, 1); };
  for (let i = 0; i < 5; i++) petal((i / 5) * TAU);
  fb.tri([-0.006, 0, 0], [0.006, 0, 0], [0, 0.2, 0]); for (let i = 0; i < 3; i++) fc.push(0.25, 0.5, 0.15);
  const fg = fb.build();
  fg.setAttribute('color', new THREE.Float32BufferAttribute(fc, 3));
  const flowerMat = surface(U, 'plain', { side: THREE.DoubleSide, roughness: 0.8 }, { vertexHead: 'uniform float uSnow, uNight, uWet;', vertexBody: `transformed.xz *= step(.19, position.y) * -.75 * max(uNight, uWet * .7) + 1.; ${fade(26, 60)}` });
  const F = 4200, flowers = new THREE.InstancedMesh(fg, flowerMat, F);
  n = 0;
  const hues = ['#f4e4b0', '#e8a44a', '#d9605a', '#b9a2e0', '#f2f0ea', '#7ea0e0'];
  for (let i = 0; i < F * 8 && n < F; i++) {
    const a = rng.range(0, TAU), r = Math.sqrt(rng.next()) * 60, x = Math.cos(a) * r, z = Math.sin(a) * r;
    const patch = layout.noise.n2(x * 0.11 + 90, z * 0.11);
    if (patch < 0.12 || !free(x, z, 0)) continue;
    const y = layout.groundAt(x, z);
    if (y > 11 || layout.normalAt(x, z)[1] < 0.9) continue;
    const s = rng.range(0.9, 1.7);
    M.compose(V(x, y, z), q.setFromEuler(e.set(rng.gauss() * 0.2, rng.range(0, TAU), rng.gauss() * 0.2)), V(s, s, s));
    flowers.setMatrixAt(n, M);
    flowers.setColorAt(n, c.set(hues[Math.floor(Math.abs(layout.noise.n2(x * 0.06, z * 0.06 + 30)) * 14) % hues.length]));
    n++;
  }
  flowers.count = n;
  flowers.name = 'flowers';
  flowers.frustumCulled = false;
  flowers.layers.set(LAYER_NOREFLECT);
  group.add(flowers);
  detail.push((d) => (flowers.count = Math.round(n * d)));

  {
    // Ivy and roots trailing off the lip of the island.
    const vr = rng.fork('vine'), P = [], N = [], C = [];
    for (let i = 0; i < 80; i++) {
      const t = i / 80, y = -t * 5.5, x = Math.sin(t * 9) * 0.16 * t, z = Math.cos(t * 7) * 0.14 * t, a = vr.range(0, TAU), L = 0.2 * (1 - t * 0.55), ca = Math.cos(a) * L, sa = Math.sin(a) * L;
      const v = [[x, y, z], [x + ca * 0.7 - sa * 0.5, y - L * 0.4, z + sa * 0.7 + ca * 0.5], [x + ca * 1.3, y - L * 1.1, z + sa * 1.3], [x + ca * 0.7 + sa * 0.5, y - L * 0.6, z + sa * 0.7 - ca * 0.5]];
      for (const k of [0, 1, 2, 0, 2, 3]) { P.push(...v[k]); N.push(Math.cos(a) * 0.8, 0.5, Math.sin(a) * 0.8); const s = vr.range(0.6, 1.1); C.push(s, s, s); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
    const K = 230, vines = new THREE.InstancedMesh(g, mats.leaf, K);
    for (let i = 0; i < K; i++) {
      const a = rng.range(0, TAU), [r, y] = layout.rock(a, rng.range(0.005, 0.07)), s = rng.range(0.5, 1.5);
      M.compose(V(Math.cos(a) * (r + 0.12), y + 0.1, Math.sin(a) * (r + 0.12)), q.setFromEuler(e.set(0, rng.range(0, TAU), 0)), V(s, s * rng.range(0.6, 1.5), s));
      vines.setMatrixAt(i, M); vines.setColorAt(i, c.set(rng.pick(['#5f7d36', '#73893c', '#4d6b35', '#8f7a3a'])));
    }
    vines.castShadow = true; vines.name = 'ivy';
    group.add(vines);
  }

  // Lily pads and reeds.
  const lily = new MeshBuilder();
  for (let i = 0; i < 9; i++) { const a = 0.35 + (i / 9) * (TAU - 0.7), b = 0.35 + ((i + 1) / 9) * (TAU - 0.7); lily.tri([0, 0, 0], [Math.cos(a) * 0.32, 0.012, Math.sin(a) * 0.32], [Math.cos(b) * 0.32, 0.012, Math.sin(b) * 0.32], [0, 1, 0]); }
  const lg = lily.build(); lg.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(lg.attributes.position.count * 3).fill(1), 3));
  const pads = new THREE.InstancedMesh(lg, surface(U, 'plain', { side: THREE.DoubleSide, roughness: 0.5 }), 90);
  n = 0;
  for (let i = 0; i < 900 && n < 90; i++) {
    const x = SITES.lake.x + rng.range(-11, 11), z = SITES.lake.z + rng.range(-8, 8), q0 = layout.lakeQ(x, z);
    if (q0 > 0.93 || q0 < 0.55 || layout.noise.n2(x * 0.3, z * 0.3) < 0.05) continue;
    const s = rng.range(0.5, 1.1);
    M.compose(V(x, SITES.lake.y + 0.02 + n * 0.0002, z), q.setFromEuler(e.set(0, rng.range(0, TAU), 0)), V(s, s, s));
    pads.setMatrixAt(n, M); pads.setColorAt(n, c.set(rng.pick(['#55803c', '#6b8f45', '#48703c']))); n++;
  }
  pads.count = n; pads.renderOrder = 1102; pads.name = 'lilies';
  group.add(pads);
  const reed = new MeshBuilder();
  for (let i = 0; i < 7; i++) { const a = rng.range(0, TAU), x = rng.gauss() * 0.16, z = rng.gauss() * 0.16, h = rng.range(0.6, 1.2); reed.tri([x - 0.02, 0, z], [x + 0.02, 0, z], [x + Math.cos(a) * 0.12, h, z + Math.sin(a) * 0.12]); }
  const rg = reed.build(); rg.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(rg.attributes.position.count * 3).fill(1), 3));
  const reeds = new THREE.InstancedMesh(rg, surface(U, 'leaf', { side: THREE.DoubleSide }, { sway: 0.8 }), 170);
  n = 0;
  for (let i = 0; i < 2000 && n < 170; i++) {
    const a = rng.range(0, TAU), k = rng.range(0.95, 1.1), x = SITES.lake.x + Math.cos(a) * SITES.lake.rx * k, z = SITES.lake.z + Math.sin(a) * SITES.lake.rz * k;
    if (Math.abs(layout.lakeQ(x, z) - 1) > 0.05 || layout.noise.n2(a * 2, 4) < -0.05) continue;
    const s = rng.range(0.7, 1.2);
    M.compose(V(x, layout.groundAt(x, z) - 0.05, z), q.setFromEuler(e.set(0, a * 9, 0)), V(s, s, s));
    reeds.setMatrixAt(n, M); reeds.setColorAt(n, c.set(rng.pick(['#8f9a4a', '#a39c50', '#74883f']))); n++;
  }
  reeds.count = n; reeds.name = 'reeds';
  group.add(reeds);

  root.add(group);
  ctx.onPreset((p) => detail.forEach((f) => f(p.detail)));
}
export { WIND_GLSL };

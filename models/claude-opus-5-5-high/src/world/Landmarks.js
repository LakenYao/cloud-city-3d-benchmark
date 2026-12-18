import * as THREE from 'three';
import { Batch } from '../geometry/Batch.js';
import { Kit, PAL } from './Kit.js';
import { T, box, cyl, extrude, lathe, tube, torus, sphere, MeshBuilder, circlePts, pipe } from '../geometry/primitives.js';
import { addGear } from '../geometry/gears.js';
import { floatingRock } from './Terrain.js';
import { SITES } from './Layout.js';
import { growTree, SPECIES } from './Vegetation.js';
import { TAU, lerp, smoothstep, Spring, clamp, angleDelta, damp } from '../core/math.js';

const UP = Math.PI / 2;

/* ---------------- Windmills: rotor speed follows wind strength and yaw error -------------------- */
export function buildMills(ctx) {
  const { root, mats } = ctx, rng = ctx.rng.fork('mills');
  [SITES.millA, SITES.millB, SITES.millC].forEach((site, i) => {
    const b = new Batch(), k = new Kit(ctx, b, rng), H = 6.2 + i * 0.5, col = ['#efe3cc', '#e3cdb0', '#dfd6c2'][i];
    b.within(T(site.x, site.y, site.z, 0, Math.atan2(-site.x, -site.z)), () => {
      b.add('stone', lathe([[2.0, -1.5], [2.0, 0.5], [1.85, 0.6], [1.85, 0.7], [0, 0.7]], 16), T(), PAL.stone);
      b.add('plaster', lathe([[1.75, 0.6], [1.12, H]], 16, { crease: 0.1 }), T(), col);
      for (const y of [2.4, 4.4]) b.add('wood', torus(lerp(1.75, 1.12, (y - 0.6) / (H - 0.6)) + 0.02, 0.06, 24, 5), T(0, y, 0), PAL.timber);
      for (let q = 0; q < 8; q++) { const a = (q / 8) * TAU, y = [1.2, 3.0, 4.9][q % 3], r = lerp(1.75, 1.12, (y + 0.3 - 0.6) / (H - 0.6)); if (q) k.window(T(Math.sin(a) * r, y, Math.cos(a) * r, -0.1, a), 0.36, 0.55, { arched: true }); }
      k.door(T(0, 0.7, 1.74), 0.55, 1.05, { color: PAL.navy, steps: 4 });
      b.cyl('wood', 2.35, 2.35, 0.1, 0, 2.7, 0, '#8f6c4b', 24); k.railing(circlePts(2.25, 14).map(([x, z]) => [x, 2.76, z]), { h: 0.5, gap: 0.25, closed: true, key: 'wood', color: PAL.timber }); for (let q = 0; q < 10; q++) { const a = (q / 10) * TAU; b.beam('wood', [Math.cos(a) * 2.2, 2.66, Math.sin(a) * 2.2], [Math.cos(a) * 1.5, 1.7, Math.sin(a) * 1.5], 0.08, 0.1, PAL.timberDark); }
      k.barrel(1.9, 0, 1.6, 0.5); k.crate(-2.1, 0, 1.3, 0.45, 0.4);
    });
    root.add(b.build(mats, { name: 'mill' }));
    const cap = new THREE.Group(), cb = new Batch(), ck = new Kit(ctx, cb, rng);
    cap.position.set(site.x, site.y + H, site.z);
    cb.add('wood', lathe([[1.3, -0.1], [1.3, 0.12], [1.2, 0.12]], 18), T(), PAL.timber);
    cb.add('verdigris', lathe([[1.28, 0.1], [1.22, 0.5], [0.95, 1.0], [0.5, 1.35], [0.1, 1.5], [0, 1.5]], 16, { crease: 0.6 }), T(), PAL.verdigris); cb.add('iron', cyl(0.16, 0.16, 1.5, 12), T(0, 0.55, 1.1, UP), PAL.iron); cb.ball('brass', 0.08, 0, 1.6, 0, PAL.brass, 8);
    for (const s of [-1, 1]) cb.beam('wood', [s * 0.4, 0.9, -0.9], [0, 0.2, -2.9], 0.07, 0.07, PAL.timber); for (let q = 0; q < 6; q++) cb.box('paint', 0.04, 0.7, 0.16, 0, 0.55 + 0.05 * q, -2.0 - q * 0.17, '#a8402f');
    cap.add(cb.build(mats, { name: 'mill-cap' }));
    const rotor = new THREE.Group(), q = new Batch(), n = i === 2 ? 5 : 4, L = 4.3;
    q.add('brass', sphere(0.3, 14, 9), T(0, 0, 0.1), PAL.brass);
    for (let s = 0; s < n; s++) q.within(T(0, 0, 0, 0, 0, (s / n) * TAU), () => {
      q.beam('wood', [0, 0, 0], [0, L, 0], 0.14, 0.12, PAL.timberDark);
      const tw = (y) => lerp(0.42, 0.14, y / L), at = (x, y) => [x * Math.cos(tw(y)), y, -x * Math.sin(tw(y)) + 0.02], m = new MeshBuilder();
      for (let j = 0; j < 8; j++) { const y0 = lerp(0.8, L, j / 8), y1 = lerp(0.8, L, (j + 1) / 8); q.rod('wood', at(-0.08, y1), at(0.85, y1), 0.022, PAL.timber, 5); m.quad(at(0.06, y0), at(0.8, y0), at(0.8, y1), at(0.06, y1), [0, 0, 1]); }
      for (const x of [0.44, 0.85]) q.add('wood', tube(Array.from({ length: 7 }, (_, j) => at(x, lerp(0.8, L, j / 6))), 0.022, 5), T(), PAL.timber);
      q.add('fabric', m.build(), T(0, 0, -0.03), ['#f1e6cc', '#e9c9a0', '#d7dfd4'][i]);
    });
    rotor.add(q.build(mats, { name: 'sails' })); rotor.position.set(0, 0.55, 1.85); cap.add(rotor); root.add(cap);
    const st = { w: 0.5, a: rng.range(0, 6), yaw: 0 };
    ctx.onUpdate((dt, s) => {
      const want = Math.atan2(-Math.cos(s.windAngle), -Math.sin(s.windAngle)), err = angleDelta(st.yaw, want);
      st.yaw += clamp(err, -0.12, 0.12) * (1 - Math.exp(-dt * 0.9)) * 2;
      const drive = s.windSpeed * (0.82 + i * 0.1) * Math.max(0, Math.cos(err));
      st.w = damp(st.w, drive * 1.15, 0.35, dt); // rotor inertia
      st.a += st.w * dt; cap.rotation.y = st.yaw; rotor.rotation.z = -st.a;
    });
    if (i === 0) ctx.select({ id: 'mill', title: 'West Rim Mills', kicker: 'Grain, then rope, then rumour', objects: [cap], text: 'Each cap turns itself into the wind. When the sails slow, the bakers start kneading by hand and everyone hears about it by evening.', facts: (s) => [['Wind', `${(s.windSpeed * 6.5).toFixed(1)} m/s`], ['Sails', `${((st.w * 60) / TAU).toFixed(1)} rpm`]], proxy: [{ c: [site.x, site.y + 5, site.z], s: [5, 12, 5] }], view: { target: [site.x, site.y + 5, site.z], yaw: -0.9, pitch: 0.1, dist: 20 } });
  });
}

/* ---------------- The Barometer House: a pavilion that opens like a flower in fair weather ------- */
export function buildBlossom(ctx) {
  const { root, mats } = ctx, S = SITES.blossom, b = new Batch(), k = new Kit(ctx, b, ctx.rng.fork('blossom')), rng = k.rng;
  b.within(T(S.x, S.y, S.z), () => {
    b.add('stone', lathe([[0, -1.2], [5.2, -1.2], [5.2, 0.12], [4.9, 0.12], [4.9, 0.3], [4.5, 0.3], [4.5, 0.48], [0, 0.48]], 48), T(), PAL.stone);
    b.add('stone', lathe([[2.9, 0.4], [3.05, 0.5], [2.95, 0.95], [3.1, 1.05], [2.75, 1.05], [2.7, 0.5]], 40), T(), PAL.trim);
    b.add('bark', lathe([[2.72, 0.85], [0, 0.95]], 30), T(), '#4b3a28');
    b.add('brass', torus(3.0, 0.07, 56, 7), T(0, 1.07, 0), PAL.brass);
    // The seed tree, brought up from the ground in a coat pocket.
    b.add('bark', tube([[0, 0.8, 0], [0.12, 1.6, 0.05], [-0.1, 2.5, 0.1], [0.05, 3.4, 0]], 0.2, 8, { radius: (t) => 1 - t * 0.6 }), T(), '#6b4f38');
    for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, r = rng.range(0.7, 1.2), y = rng.range(3.2, 4.4); b.add('bark', tube([[0, rng.range(2.2, 3), 0], [Math.cos(a) * r * 0.5, y - 0.4, Math.sin(a) * r * 0.5], [Math.cos(a) * r, y, Math.sin(a) * r]], 0.05, 5), T(), '#6b4f38'); for (let j = 0; j < 26; j++) { const m = new MeshBuilder(), L = 0.16; m.quad([-L, 0, 0], [0, 0.03, L * 0.5], [L, 0, 0], [0, 0.03, -L * 0.5], [0, 1, 0]); b.add('leaf', m.build(), T(Math.cos(a) * r + rng.gauss() * 0.34, y + rng.gauss() * 0.26, Math.sin(a) * r + rng.gauss() * 0.34, rng.gauss(), rng.next() * 6, rng.gauss()), rng.pick(['#f5c6c0', '#f0aeb0', '#fbe3d6', '#e6919a'])); } }
    b.add('lamp', sphere(0.14, 10, 7), T(0.0, 2.7, 0.3), '#ffb45a', [0.02, 0]); k.lampAt(0, 2.5, 0, 1.6, 8);
    for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * TAU; k.bench(Math.cos(a) * 4.1, 0.48, Math.sin(a) * 4.1, -a + UP); }
  });
  root.add(b.build(mats, { name: 'blossom-base' }));
  const petals = [], N = 8, build = () => {
    const q = new Batch(), H = 5.2, pt = (u, v) => { const w = 1.42 * Math.pow(Math.sin(Math.PI * (0.16 + 0.80 * v)), 0.8), x = u * w, out = Math.sin(v * Math.PI * 0.95) * 1.15 - v * v * 2.2, bulge = -u * u * w * 0.28; return [x, v * H, out + bulge]; };
    const U1 = 6, V1 = 12, m = new MeshBuilder(); for (let j = 0; j < V1; j++) for (let i = 0; i < U1; i++) m.quad(pt(-1 + (2 * i) / U1, j / V1), pt(-1 + (2 * (i + 1)) / U1, j / V1), pt(-1 + (2 * (i + 1)) / U1, (j + 1) / V1), pt(-1 + (2 * i) / U1, (j + 1) / V1), [0, 0, 1]);
    q.add('glass', m.build(), T(), '#bfe3d4');
    for (const u of [-1, -0.5, 0, 0.5, 1]) q.add('brass', tube(Array.from({ length: 15 }, (_, j) => pt(u, j / 14)), Math.abs(u) === 1 || !u ? 0.06 : 0.03, 6), T(), PAL.brass);
    for (const v of [0.02, 0.2, 0.4, 0.6, 0.8]) q.add('copper', tube(Array.from({ length: 9 }, (_, i) => pt(-1 + i / 4, v)), 0.032, 5), T(), PAL.copper);
    q.add('brass', cyl(0.13, 0.13, 1.5, 12), T(0, 0, 0, 0, 0, UP), PAL.brass); q.ball('brass', 0.1, ...pt(0, 1), PAL.brass, 8);
    return q.build(mats, { name: 'petal' });
  };
  const proto = build();
  const grp = new THREE.Group(); grp.position.set(S.x, S.y + 1.15, S.z); root.add(grp);
  for (let i = 0; i < N; i++) { const h = new THREE.Group(), p = i ? proto.clone() : proto; h.rotation.y = (i / N) * TAU; p.position.z = 2.85; h.add(p); grp.add(h); petals.push({ p, s: new Spring(0.2, 0.16 + (i % 3) * 0.012, 0.42) }); }
  const st = { open: 1 };
  ctx.onUpdate((dt, s) => {
    const w = s.weather, fair = clamp(1 - w.rain * 1.4 - w.snow * 1.2 - Math.max(0, w.overcast - 0.5) * 0.6) * (1 - s.night * 0.82);
    st.open = fair;
    petals.forEach((q, i) => { q.s.target = lerp(-0.07, 1.02, fair); q.s.step(dt); q.p.rotation.x = q.s.x + Math.sin(s.time * 0.8 + i) * 0.008 * s.windSpeed; });
  });
  ctx.select({ id: 'blossom', title: 'The Barometer House', kicker: 'Opens for fair weather', objects: [grp], text: 'Eight glass petals on sprung hinges, trimmed by mercury columns in the wall. They fold over the last tree carried up from the ground whenever rain, snow or night comes near, and the town plans its washing accordingly.', facts: (s) => [['Petals', `${Math.round(clamp(petals[0].s.x / 1.02) * 100)}% open`], ['Forecast', s.weather.rain > 0.2 ? 'Wet' : s.weather.snow > 0.2 ? 'Snow' : s.weather.overcast > 0.4 ? 'Unsettled' : 'Fair']], proxy: [{ c: [S.x, S.y + 3, S.z], s: [10, 7, 10] }], view: { target: [S.x, S.y + 2.6, S.z], yaw: 0.8, pitch: 0.3, dist: 21 } });
}

/* ---------------- The Rain Ledger: a cistern whose level is simulated ----------------------------- */
export function buildCistern(ctx) {
  const { root, mats } = ctx, S = SITES.cistern, b = new Batch(), k = new Kit(ctx, b, ctx.rng.fork('cistern'));
  b.within(T(S.x, S.y, S.z), () => {
    b.add('stone', lathe([[0, -1.3], [3.1, -1.3], [3.1, 0.3], [2.8, 0.3], [2.8, 0.45], [0, 0.45]], 32), T(), PAL.stone);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, c = Math.cos(a) * 2.2, s = Math.sin(a) * 2.2; b.add('stone', lathe([[0.3, 0.4], [0.3, 0.6], [0.2, 0.75], [0.19, 2.8], [0.32, 3.0], [0.32, 3.2]], 10), T(c, 0, s), PAL.trim); }
    b.add('stone', lathe([[0, 3.15], [2.65, 3.15], [2.65, 3.5], [2.45, 3.6], [0, 3.6]], 32), T(), PAL.stone);
    b.add('copper', lathe([[2.3, 3.6], [2.4, 3.8], [2.4, 6.6], [2.3, 6.8], [1.9, 7.2]], 40, { crease: 0.4 }), T(), '#c98259');
    for (const y of [3.95, 4.8, 5.65, 6.5]) { b.add('brass', lathe([[2.38, y - 0.08], [2.47, y - 0.08], [2.47, y + 0.08], [2.38, y + 0.08]], 40), T(), PAL.brass); for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU; b.rivet('iron', Math.cos(a) * 2.48, y, Math.sin(a) * 2.48, 0.035, PAL.iron); } }
    // Rain-catching dish with gutters.
    b.add('verdigris', lathe([[0.3, 7.1], [1.9, 7.25], [3.5, 8.1], [3.6, 8.2], [3.5, 8.18], [1.9, 7.4], [0.3, 7.25], [0.3, 7.1]], 40, { crease: 0.8 }), T(), PAL.verdigris);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; b.rod('brass', [Math.cos(a) * 0.4, 7.28, Math.sin(a) * 0.4], [Math.cos(a) * 3.5, 8.2, Math.sin(a) * 3.5], 0.035, PAL.brass, 5); b.rod('iron', [Math.cos(a) * 2.35, 6.6, Math.sin(a) * 2.35], [Math.cos(a) * 3.1, 7.8, Math.sin(a) * 3.1], 0.035, PAL.iron, 5); }
    b.box('paint', 0.62, 3.1, 0.12, 0, 5.2, 2.44, PAL.cream, { b: 0.03 }); for (let i = 0; i <= 10; i++) b.box('iron', i % 5 ? 0.14 : 0.26, 0.03, 0.03, -0.12, 3.8 + i * 0.28, 2.52, '#23252b'); b.rod('brass', [0.16, 3.7, 2.56], [0.16, 6.7, 2.56], 0.02, PAL.brass, 6);
    k.pipeRun([[2.4, 4, 0.4], [3.0, 4, 0.4], [3.0, 0.4, 0.4], [3.0, -0.8, 0.4]], 0.11); k.pipeRun([[-2.4, 4, -0.4], [-2.9, 4, -0.4], [-2.9, -0.8, -0.4]], 0.11); k.stairs([0, 0.45, 2.7], [0, 0.0, 3.6], 1.2, { rail: false });
  });
  root.add(b.build(mats, { name: 'cistern' }));
  const f = new Batch(); f.add('paint', extrude([[-0.1, 0], [0.12, 0.13], [0.12, -0.13]], 0.06), T(), '#b02a1c'); f.ball('copper', 0.09, 0.16, 0, 0, PAL.copper, 10);
  const float = f.build(mats, { name: 'gauge' }); float.position.set(S.x, 0, S.z + 2.58); root.add(float);
  ctx.onUpdate((dt, s) => { float.position.y = S.y + 3.8 + 2.8 * s.weather.reservoir; });
  ctx.select({ id: 'cistern', title: 'The Rain Ledger', kicker: 'Everything drinks from the sky', objects: [float], text: 'Rain is the only water this city gets. The level on the board is real: rain and snowmelt fill it, the town and the river drain it, and when it runs high the falls at the rim run heavier.', facts: (s) => [['Level', `${(s.weather.reservoir * 100).toFixed(1)}%`], ['Inflow', s.weather.rain > 0.05 ? 'Raining' : s.weather.cover > 0.1 && s.weather.snow < 0.5 ? 'Snowmelt' : 'None'], ['River flow', `${Math.round((0.65 + s.weather.reservoir * 0.7) * 100)}%`]], proxy: [{ c: [S.x, S.y + 4, S.z], s: [6, 9, 6], cyl: 1 }], view: { target: [S.x, S.y + 4.4, S.z], yaw: 0.25, pitch: 0.12, dist: 17 } });
}

/* ---------------- The observatory isle: a working orrery ------------------------------------------- */
export function buildSatellite(ctx) {
  const { root, mats } = ctx, S = SITES.satellite, g = new THREE.Group(), rng = ctx.rng.fork('satellite'), n = ctx.layout.noise;
  g.position.set(S.x, S.y, S.z); g.name = 'observatory-isle';
  const top = (x, z) => n.fbm2(x * 0.12 + 9, z * 0.12, 3) * 0.7 * smoothstep(3, 8, Math.hypot(x, z));
  const rock = floatingRock(ctx, { radius: 11, depth: 17, seed: 31, top }), m = new THREE.Mesh(rock.geometry, mats.rock); m.castShadow = m.receiveShadow = true; g.add(m);
  const b = new Batch(), k = new Kit(ctx, b, rng); k.lampAt = () => {};
  // Observatory drum
  b.within(T(-3.2, 0, -2.4), () => {
    b.add('stone', lathe([[3.4, -1], [3.4, 0.4], [3.15, 0.5], [3.15, 0.6], [0, 0.6]], 32), T(), PAL.stone); b.add('plaster', lathe([[2.75, 0.5], [2.7, 3.6]], 32), T(), '#eadfc8'); b.add('stone', lathe([[2.7, 3.5], [3.0, 3.6], [3.0, 3.85], [2.75, 3.95], [0, 3.95]], 32), T(), PAL.trim);
    for (let i = 0; i < 7; i++) { const a = ((i + 1) / 8) * TAU + 0.8; k.window(T(Math.sin(a) * 2.73, 1.2, Math.cos(a) * 2.73, 0, a), 0.55, 1.5, { arched: true, rows: 4, data: [0.03, 0] }); } k.door(T(Math.sin(0.8) * 2.74, 0.6, Math.cos(0.8) * 2.74, 0, 0.8), 0.7, 1.4, { color: PAL.navy, steps: 2 });
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; b.box('stone', 0.18, 0.2, 0.2, Math.cos(a) * 2.86, 3.42, Math.sin(a) * 2.86, PAL.stone, { ry: -a }); }
  });
  for (const [x, z, a] of [[5.6, -5.4, 0.5], [7.2, 2.6, 1.4], [0.6, 8.2, 2]]) k.streetLamp(x, top(x, z), z, a, 1.7);
  k.bench(2.0, 0, 7.6, 2.9); k.crate(0.4, 0, -4.6, 0.5, 0.4);
  // The isle's own thicket: the same grown plants as the city, parented here so they drift with the rock.
  const beds = { shrub: [], pine: [], blossom: [] };
  for (let i = 0; i < 46; i++) {
    const a = rng.range(0, TAU), r = rng.range(6.6, 9.8), x = Math.cos(a) * r, z = Math.sin(a) * r;
    if ((x > 4.6 && z > -3 && z < 5.4) || Math.hypot(x - 3.4, z - 3.4) < 4.1 || Math.hypot(x + 3.2, z + 2.4) < 3.9) continue;
    beds[i % 9 === 0 ? 'blossom' : i % 5 === 0 ? 'pine' : 'shrub'].push([x, top(x, z) - 0.08, z]);
  }
  for (const [kind, list] of Object.entries(beds)) if (list.length) {
    const tree = growTree(rng.fork(kind), SPECIES[kind]), mx = new THREE.Matrix4(), tint = new THREE.Color(), size = { shrub: 1, pine: 0.62, blossom: 0.8 }[kind];
    for (const [geo, mat, wood] of [[tree.bark, mats.bark, true], [tree.leaves, mats.leaf, false]]) {
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((p, i) => { const s = size * (0.8 + ((i * 0.37) % 1) * 0.5); im.setMatrixAt(i, mx.copy(T(p[0], p[1], p[2], 0, i * 2.4, 0, s))); im.setColorAt(i, tint.set(wood ? '#6b4f38' : SPECIES[kind].tints[i % SPECIES[kind].tints.length])); });
      im.castShadow = im.receiveShadow = true; im.name = `isle:${kind}`; g.add(im);
    }
  }
  // Landing stage level with the cable-car floor, on posts, with a stair down to the grass.
  for (let i = 0; i < 13; i++) b.box('wood', 0.26, 0.09, 3.0, 6.75 + i * 0.28, 1.92, 2.4, i % 4 ? '#8f6c4b' : '#7c5b3e');
  for (const z of [1.1, 3.7]) { b.beam('paint', [6.6, 1.78, z], [10.3, 1.78, z], 0.14, 0.2, '#33524f'); for (const x of [6.8, 8.4, 9.9]) b.beam('paint', [x, top(x, z) - 1.2, z], [x, 1.75, z], 0.16, 0.16, '#33524f'); }
  k.railing([[6.65, 1.97, 3.85], [10.25, 1.97, 3.85], [10.25, 1.97, 0.95], [8.1, 1.97, 0.95]], { h: 0.62, gap: 0.3 });
  for (let i = 0; i < 9; i++) b.box('wood', 1.1, 0.07, 0.34, 7.3, 1.92 - (i + 1) * 0.2, 0.78 - i * 0.3, '#8f6c4b');
  for (const x of [6.78, 7.82]) b.beam('paint', [x, 1.84, 0.95], [x, 0.0, -1.95], 0.08, 0.2, '#33524f');
  g.add(b.build(mats, { name: 'observatory' }));
  // Dome with a travelling slit, and a telescope that follows the moon.
  const dome = new THREE.Group(); dome.position.set(-3.2, 3.95, -2.4); const dq = new Batch(), gap = 0.3;
  const shell = []; for (let i = 0; i <= 12; i++) { const a = (i / 12) * UP; shell.push([Math.cos(a) * 2.7, Math.sin(a) * 2.7]); } dq.add('verdigris', lathe(shell, 40, { start: gap, length: TAU - gap * 2, crease: 0.9 }), T(), PAL.verdigris);
  for (let i = 1; i < 12; i++) { const a = gap + ((TAU - gap * 2) * i) / 12; dq.add('brass', tube(shell.map(([r, y]) => [Math.cos(a) * r * 1.01, y * 1.01, Math.sin(a) * r * 1.01]), 0.035, 5), T(), PAL.brass); } for (const s of [-1, 1]) dq.add('brass', tube(shell.map(([r, y]) => [Math.cos(gap * s) * r * 1.01, y * 1.01, Math.sin(gap * s) * r * 1.01]), 0.07, 6), T(), PAL.brass); dq.add('brass', torus(2.74, 0.09, 48, 7), T(), PAL.brass);
  dome.add(dq.build(mats, { name: 'dome' }));
  const shutter = new THREE.Group(), sq = new Batch(), sm = shell.map(([r, y]) => [r * 1.03, y * 1.03]); sq.add('copper', lathe(sm, 8, { start: -gap * 1.15, length: gap * 2.3, crease: 0.9 }), T(), PAL.copper); shutter.add(sq.build(mats, { name: 'shutter' })); dome.add(shutter);
  const scope = new THREE.Group(), tq = new Batch(); tq.add('brass', lathe([[0.3, -1.5], [0.34, -1.4], [0.34, 1.1], [0.46, 1.3], [0.46, 2.3], [0.5, 2.35], [0.5, 2.5], [0.4, 2.5]], 24, { crease: 0.5 }), T(0, 0, 0, 0, 0, -UP), PAL.brass); tq.add('copper', torus(0.36, 0.05, 22, 6), T(-0.4, 0, 0, 0, 0, UP), PAL.copper); tq.add('glass', cyl(0.4, 0.4, 0.04, 22), T(2.4, 0, 0, 0, 0, UP), '#cfe6ff'); tq.rod('iron', [-1.5, 0, 0], [-1.95, 0.15, 0], 0.1, PAL.iron, 9); scope.add(tq.build(mats, { name: 'telescope' })); scope.position.y = 0.6; dome.add(scope); g.add(dome);
  // Orrery: five worlds on geared arms. Periods follow Kepler's third law, T² = a³.
  const orrery = new THREE.Group(); orrery.position.set(3.4, 0.15, 3.4); g.add(orrery);
  const oq = new Batch(); oq.add('stone', lathe([[0, -0.8], [3.6, -0.8], [3.6, 0.05], [3.4, 0.1], [3.4, 0.2], [0, 0.2]], 48), T(), PAL.stone); oq.add('brass', lathe([[0.5, 0.2], [0.3, 0.35], [0.14, 0.6], [0.12, 2.3], [0.2, 2.4], [0, 2.5]], 18), T(), PAL.brass); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; oq.box('brass', 0.4, 0.03, 0.06, Math.cos(a) * 3.1, 0.215, Math.sin(a) * 3.1, PAL.brass, { ry: -a }); } oq.add('brass', torus(2.85, 0.03, 72, 5), T(0, 0.21, 0), PAL.brass);
  oq.add('glow', sphere(0.42, 20, 13), T(0, 2.75, 0), '#ffb24d'); orrery.add(oq.build(mats, { name: 'orrery-base' }));
  const arms = [[0.95, 0.11, '#c98259', 1.1], [1.4, 0.17, '#e6cf9a', 1.3], [1.95, 0.19, '#4f93a8', 1.5], [2.6, 0.14, '#b5503a', 1.7], [3.3, 0.36, '#d9b48a', 1.95]].map(([a, r, c, y], i) => {
    const h = new THREE.Group(), q = new Batch(); addGear(q, i % 2 ? 'brass' : 'copper', { N: 40 - i * 4, m: 0.028, width: 0.05, bore: 0.1, spokes: 5, color: i % 2 ? PAL.brass : PAL.copper, m4: T(0, y - 0.35, 0, -UP) }); q.add('brass', tube([[0.12, y - 0.35, 0], [a * 0.7, y - 0.3, 0], [a, y + 0.1, 0], [a, 2.62 - r, 0]], 0.028, 6), T(), PAL.brass); q.add('paint', sphere(r, 18, 12), T(a, 2.75, 0), c); if (i === 4) q.add('brass', lathe([[r * 1.35, -0.015], [r * 1.9, -0.015], [r * 1.9, 0.015], [r * 1.35, 0.015]], 36), T(a, 2.75, 0, 0.4), PAL.brass); if (i === 2) q.ball('plain', 0.055, a + 0.32, 2.85, 0, '#dcdcd6', 8);
    h.add(q.build(mats, { name: 'planet' })); orrery.add(h); return { h, w: Math.pow(a / 1.95, -1.5), p: i * 1.9 };
  });
  root.add(g);
  const st = { open: 0, az: 0, alt: 0.6 };
  ctx.onUpdate((dt, s) => {
    g.position.y = S.y + Math.sin(s.time * 0.23 + 1) * 0.5; g.rotation.z = Math.sin(s.time * 0.17) * 0.006;
    const clear = s.night * (1 - s.weather.overcast); st.open = damp(st.open, clear > 0.4 ? 1 : 0, 0.5, dt); shutter.rotation.y = st.open * 0.68;
    const d = s.night > 0.5 ? ctx.U.uMoonDir.value : ctx.U.uSunDir.value, az = Math.atan2(-d.z, d.x); st.az += angleDelta(st.az, az) * (1 - Math.exp(-0.25 * dt)); st.alt = damp(st.alt, clamp(Math.asin(clamp(d.y, 0.1, 0.95)), 0.2, 1.3), 0.3, dt);
    dome.rotation.y = st.az; scope.rotation.z = st.alt;
    for (const a of arms) a.h.rotation.y = -(s.time * 0.16 * a.w + a.p);
  });
  const sun = new THREE.PointLight('#ffb765', 0, 24, 1.8); sun.position.set(3.4, 4.2, 3.4); g.add(sun); ctx.onUpdate((dt, s) => { sun.intensity = 34 * s.night; });
  ctx.select({ id: 'observatory', title: 'Quiet Hour Observatory', kicker: 'A smaller island that would not stay put', objects: [g], text: 'It drifted in one winter with nobody aboard and an orrery already running. The five arms keep Kepler’s third law exactly. The telescope follows the moon on clear nights; what it was built to watch for is not written down.', facts: () => [['Dome', st.open > 0.5 ? 'Open' : 'Shut'], ['Telescope', `${Math.round((st.alt * 180) / Math.PI)}° altitude`], ['Orrery law', 'T² = a³']], parent: g, proxy: [{ c: [0, -2, 0], s: [20, 20, 20] }], view: { target: [S.x + 1, S.y + 2.2, S.z + 1], yaw: 0.75, pitch: 0.26, dist: 24 } });
}

/* ---------------- Cloud-fishers' wharf, broken anchor chain, hidden workshop, engine lift ------------ */
export function buildEdgeworks(ctx) {
  const { root, mats, layout } = ctx, rng = ctx.rng.fork('edge'), hung = [];
  let b = new Batch(), k = new Kit(ctx, b, rng);
  const A = SITES.wharf.angle, R = layout.rim(A), gy = layout.groundAt(Math.cos(A) * (R - 2.5), Math.sin(A) * (R - 2.5)), F = T(Math.cos(A) * R, 0, Math.sin(A) * R, 0, UP - A);
  const nets = [];
  b.within(F, () => {
    const y = gy + 0.35, deck = (x, yy, z, w, d) => { for (let i = 0; i < d / 0.28; i++) b.box('wood', w, 0.08, 0.25, x, yy, z + i * 0.28, i % 4 ? '#8f6c4b' : '#7c5b3e'); for (const s of [-1, 1]) b.beam('iron', [x + s * w * 0.42, yy - 0.18, z], [x + s * w * 0.42, yy - 0.18, z + d], 0.14, 0.26, PAL.iron); };
    deck(0, y, -3.4, 4.2, 9.4); deck(4.0, y - 4.2, 0.6, 3.6, 4.6); deck(-3.6, y - 8.2, 0.4, 3.4, 4.0);
    k.stairs([2.0, y - 4.16, 4.6], [2.0, y, 1.2 + 4.6 - 8.4 + 2.2], 0.9, { solid: false, key: 'wood', color: '#7d5f44' });
    for (const [x, yy, z] of [[1.9, y, 5.6], [-1.9, y, 5.6], [5.6, y - 4.2, 4.6], [2.5, y - 4.2, 4.6], [-5.1, y - 8.2, 3.8], [-2.1, y - 8.2, 3.8]]) { b.beam('paint', [x, yy - 0.2, z - 0.2], [x * 0.7, yy - 5, -2.2], 0.2, 0.24, '#33524f'); }
    k.railing([[-2.0, y + 0.04, 0.5], [-2.0, y + 0.04, 5.9], [2.0, y + 0.04, 5.9], [2.0, y + 0.04, 2.6]], { h: 0.6, gap: 0.3 }); k.railing([[5.7, y - 4.16, 0.6], [5.7, y - 4.16, 5.1], [2.4, y - 4.16, 5.1]], { h: 0.6, gap: 0.3 }); k.railing([[-5.2, y - 8.16, 0.5], [-5.2, y - 8.16, 4.3], [-2.0, y - 8.16, 4.3], [-2.0, y - 8.16, 0.5]], { h: 0.6, gap: 0.3 });
    b.box('wood', 2.2, 1.5, 1.7, -0.6, y + 0.78, -2.6, '#7a6a55', { b: 0.02 }); b.within(T(-0.6, 0, -2.6, 0, UP), () => k.gable(1.7, 2.2, y + 1.52, 0.8, PAL.teal, { wall: '#7a6a55', wallKey: 'wood' })); k.window(T(-0.6, y + 0.6, -1.74), 0.7, 0.5, { data: [0.05, 0] }); k.streetLamp(1.6, y, 5.2, 2.4, 1.7);
    for (const [x, yy, z, yaw] of [[-1.5, y, 4.8, -0.5], [5.2, y - 4.2, 4.0, 0.7], [-4.7, y - 8.2, 3.2, -0.6]]) b.within(T(x, yy, z, 0, yaw), () => {
      b.cyl('iron', 0.28, 0.34, 0.5, 0, 0.25, 0, PAL.iron, 14); b.beam('wood', [0, 0.4, 0], [0, 4.6, 5.0], 0.17, 0.17, PAL.timber); b.rod('iron', [0, 4.6, 5.0], [0, 2.8, -0.9], 0.02, PAL.iron, 4); b.rod('wood', [0, 0.4, 0], [0, 2.9, -0.9], 0.07, PAL.timber, 6); b.cyl('brass', 0.2, 0.2, 0.5, 0, 0.75, -0.35, PAL.brass, 12);
      for (const s of [-1, 1]) b.beam('wood', [0, 4.55, 4.95], [s * 1.5, 4.4, 5.6], 0.07, 0.07, PAL.timber);
      nets.push(new THREE.Matrix4().multiplyMatrices(b.frame, T(0, 4.35, 5.5)));
    });
    for (let i = 0; i < 7; i++) k.barrel(1.2 + (i % 3) * 0.36 - (i > 3 ? 1 : 0), y + 0.04, -1.1 + Math.floor(i / 3) * 0.4, 0.46, i % 2 ? '#5c7f86' : '#80593a');
  });
  // Nets: open mesh that combs water from passing cloud.
  for (const M of nets) {
    const q = new Batch(), w = 3.0, h = 4.2, P = (u, v) => [(u - 0.5) * w * (1 - v * 0.35), -v * h, Math.sin(u * Math.PI) * Math.sin(v * 2.4) * 0.9];
    for (let i = 0; i <= 10; i++) q.add('fabric', tube(Array.from({ length: 9 }, (_, j) => P(i / 10, j / 8)), 0.018, 4, { caps: false }), T(), '#d9d2b8'); for (let j = 0; j <= 12; j++) q.add('fabric', tube(Array.from({ length: 11 }, (_, i) => P(i / 10, j / 12)), 0.018, 4, { caps: false }), T(), '#d9d2b8'); for (let i = 0; i <= 5; i++) q.ball('copper', 0.07, ...P(i / 5, 1), PAL.copper, 7); q.rod('wood', P(0, 0), P(1, 0), 0.04, PAL.timber, 6);
    const net = q.build(mats, { name: 'net' }), g = new THREE.Group(); g.applyMatrix4(M); g.add(net); root.add(g); hung.push(g); const ph = rng.range(0, 9); ctx.onUpdate((dt, s) => { net.rotation.x = Math.sin(s.time * 0.9 + ph) * 0.05 * s.windSpeed + 0.1; net.rotation.z = Math.sin(s.time * 0.6 + ph * 2) * 0.04 * s.windSpeed; net.position.y = -0.9 * (0.5 + 0.5 * Math.sin(s.time * 0.16 + ph)); });
  }
  const decks = b.build(mats, { name: 'wharf' }); root.add(decks);
  b = new Batch(); k = new Kit(ctx, b, rng);
  const wp = new THREE.Vector3(0, gy, 2).applyMatrix4(F);
  ctx.select({ id: 'wharf', title: 'Cloud-Fishers’ Wharf', kicker: 'South rim', objects: [decks, ...hung], text: 'Fine mesh combs fog into barrels, a trade older than the river. The catch is sold by altitude: high cloud for tea, low cloud for laundry.', facts: (s) => [['Nets out', '3'], ['Catch today', s.weather.mist > 0.3 ? 'Heavy' : s.weather.overcast > 0.4 ? 'Fair' : 'Thin']], proxy: [{ c: [wp.x, gy - 2, wp.z], s: [11, 12, 10] }], view: { target: [wp.x, gy - 1, wp.z], yaw: 0.35, pitch: 0.08, dist: 24 } });

  // Workshop in the cliff. Reached by nobody who admits to it.
  const W = SITES.workshopCave, cr = 49.5, C = T(Math.cos(W.angle) * cr, W.y - 2.2, Math.sin(W.angle) * cr, 0, UP - W.angle);
  b.within(C, () => {
    for (let i = 0; i < 22; i++) b.box('wood', 6.6, 0.1, 0.3, 0, 0, -3.6 + i * 0.32, i % 3 ? '#7c5b3e' : '#8f6c4b'); for (const x of [-2.8, 2.8]) { b.beam('wood', [x, -0.1, 3.0], [x * 0.8, -2.6, -0.5], 0.18, 0.18, PAL.timberDark); b.beam('wood', [x, 0, -3.2], [x, 3.4, -3.0], 0.2, 0.2, PAL.timberDark); } b.beam('wood', [-3, 3.2, -3], [3, 3.2, -3], 0.2, 0.24, PAL.timberDark);
    k.railing([[-3.2, 0.05, 3.2], [-0.9, 0.05, 3.2]], { h: 0.6 }); k.railing([[0.9, 0.05, 3.2], [3.2, 0.05, 3.2]], { h: 0.6 });
    b.box('wood', 2.6, 0.12, 0.8, -1.4, 0.95, -2.5, PAL.timber); for (const x of [-2.5, -0.3]) for (const z of [-2.8, -2.2]) b.box('wood', 0.1, 0.9, 0.1, x, 0.48, z, PAL.timberDark);
    for (let i = 0; i < 3; i++) addGear(b, i % 2 ? 'copper' : 'brass', { N: 18 + i * 6, m: 0.035, width: 0.06, bore: 0.05, spokes: 4, color: i % 2 ? PAL.copper : PAL.brass, m4: T(-2.3 + i * 0.95, 1.06, -2.5, UP, 0, 0) });
    for (let r = 0; r < 3; r++) { b.box('wood', 2.2, 0.06, 0.35, 1.9, 1.0 + r * 0.7, -3.1, PAL.timber); for (let i = 0; i < 7; i++) rng.chance(0.6) ? b.cyl(rng.pick(['copper', 'brass', 'glass']), 0.09, 0.09, rng.range(0.18, 0.4), 1.0 + i * 0.3, 1.2 + r * 0.7, -3.1, rng.pick([PAL.copper, PAL.brass, '#9fd0c0']), 9) : b.box('paint', 0.1, 0.34, 0.24, 1.0 + i * 0.3, 1.2 + r * 0.7, -3.1, rng.pick(PAL.cloth)); }
    b.add('lamp', sphere(0.15, 10, 7), T(-1.2, 2.6, -1.6), '#ffb45a', [0, 0]); b.rod('iron', [-1.2, 2.7, -1.6], [-1.2, 3.8, -1.8], 0.015, PAL.iron, 4); b.add('glow', sphere(0.12, 10, 7), T(-1.2, 2.6, -1.6), '#ffb45a');
    b.box('paint', 1.5, 1.1, 0.04, -1.5, 2.2, -3.25, '#2d4560'); for (let i = 0; i < 4; i++) b.add('plain', torus(0.12 + i * 0.1, 0.008, 24, 4), T(-1.5, 2.2, -3.2, UP), '#cfe0ec');
    k.crate(2.5, 0.05, 1.5, 0.6, 0.3); k.barrel(-2.8, 0.05, 1.8, 0.6); b.rod('iron', [0, 0.05, 1.0], [0, 1.1, 1.0], 0.08, PAL.iron, 8);
  });
  // The thing they are building: a bird large enough to ride.
  const bird = new THREE.Group(), bb = new Batch(); bird.applyMatrix4(C); bb.add('copper', lathe([[0, -1.3], [0.12, -1.1], [0.34, -0.4], [0.4, 0.2], [0.3, 0.75], [0.14, 1.05], [0.17, 1.25], [0.1, 1.45], [0, 1.6]], 16, { crease: 0.9 }), T(0, 1.4, 1.0, UP), PAL.copper); bb.add('brass', extrude([[0, 0], [0.5, -0.5], [0.2, -0.85], [0, -0.7], [-0.2, -0.85], [-0.5, -0.5]], 0.03), T(0, 1.42, -0.1, UP), PAL.brass); for (let i = 0; i < 5; i++) bb.add('brass', torus([0.2, 0.34, 0.4, 0.36, 0.24][i], 0.02, 20, 5), T(0, 1.4, 0.35 + i * 0.35, UP), PAL.brass); bird.add(bb.build(mats, { name: 'bird' }));
  const wings = [-1, 1].map((s) => { const q = new Batch(); for (let i = 0; i < 9; i++) { const t = i / 8, x = 0.3 + t * 1.9, L = lerp(1.1, 0.45, t); q.add(i < 6 ? 'brass' : 'iron', extrude([[-0.1, 0], [0.1, 0], [0.07, -L], [-0.07, -L]], 0.015), T(s * x, 0, 0.1, UP, 0, 0), i < 6 ? PAL.brass : PAL.iron); } q.rod('iron', [0, 0, 0], [s * 2.2, 0.05, 0.1], 0.035, PAL.iron, 6); const w = q.build(mats, { name: 'wing' }), h = new THREE.Group(); h.position.set(s * 0.3, 1.5, 1.25); h.add(w); bird.add(h); return { h, s }; }); root.add(bird);
  const cave = new THREE.PointLight('#ff9d4d', 55, 16, 1.7); cave.position.copy(new THREE.Vector3(-0.6, 2.4, -0.4).applyMatrix4(C)); root.add(cave);
  ctx.onUpdate((dt, s) => { const f = Math.max(0, Math.sin(s.time * 0.35)) ** 3; for (const w of wings) w.h.rotation.z = w.s * (0.12 + 0.4 * f * Math.sin(s.time * 3.2)); cave.intensity = 40 + 16 * s.night + 2 * Math.sin(s.time * 7.3) * Math.sin(s.time * 3.1); });
  const cp = new THREE.Vector3(0, 1.8, 0).applyMatrix4(C);
  ctx.select({ id: 'workshop', secret: true, title: 'The Unlisted Workshop', kicker: 'You were not meant to find this', objects: [bird], text: 'A room in the cliff that appears on no survey. Someone is building a swallow big enough to carry one person down through the clouds, to see whether there is still a ground. Every so often it tries its wings.', facts: () => [['Wing feathers', '12 of 18'], ['Builder', 'Declines to say']], proxy: [{ c: [cp.x, cp.y, cp.z], s: [6, 5, 6] }], view: { target: [cp.x, cp.y - 0.2, cp.z], yaw: W.angle - UP < 0 ? UP - W.angle : 0.4, pitch: 0.04, dist: 13 } });

  // The founders' anchor: a chain that used to reach the ground.
  const ca = 2.42, [cr0, cy] = [layout.rock(ca, 0.42)[0] - 3, layout.rock(ca, 0.46)[1] + 2.5], chain = new THREE.Group(); chain.position.set(Math.cos(ca) * cr0, cy, Math.sin(ca) * cr0);
  const link = new Batch(), oval = Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * TAU; return [Math.cos(a) * 0.62, Math.sin(a) * 0.62 + Math.sign(Math.sin(a)) * 0.55, 0]; }); link.add('bronze', tube(oval, 0.21, 9, { closed: true }), T(), '#8a6a45'); link.box('bronze', 0.16, 1.1, 0.2, 0, 0, 0, '#8a6a45'); const lp = link.build(mats, { name: 'link' });
  const nodes = []; let parent = chain; for (let i = 0; i < 17; i++) { const n = new THREE.Group(); n.position.y = i ? -1.95 : 0; const l = i ? lp.clone() : lp; l.position.y = -1.0; l.rotation.y = i % 2 ? UP : 0; n.add(l); if (i === 16) { l.visible = false; const q = new Batch(); q.add('bronze', tube(oval.slice(2, 17), 0.21, 9), T(0, -1, 0, 0, 0, 0.4), '#8a6a45'); n.add(q.build(mats, { name: 'broken-link' })); } parent.add(n); nodes.push(n); parent = n; }
  const plate = new Batch(); plate.add('iron', lathe([[0, 2.6], [1.9, 2.6], [1.9, 0.9], [1.3, 0.5], [0.8, 0.0], [0, 0]], 20), T(), PAL.iron); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; plate.rivet('brass', Math.cos(a) * 1.7, 0.9, Math.sin(a) * 1.7, 0.14, PAL.brass); } chain.add(plate.build(mats, { name: 'anchor-plate' })); root.add(chain);
  ctx.onUpdate((dt, s) => { nodes.forEach((n, i) => { n.rotation.x = Math.sin(s.time * 0.42 - i * 0.16) * 0.006 * (1 + s.windSpeed * 1.5); n.rotation.z = Math.sin(s.time * 0.31 - i * 0.13 + 1) * 0.005 * (1 + s.windSpeed * 1.5); }); });
  ctx.select({ id: 'chain', title: 'The Founders’ Anchor', kicker: 'Snapped, year zero', objects: [chain], text: 'Aurelane was once moored to a hill. The last link was cut from above, not below. The city celebrates the day, and never discusses the tool marks.', facts: () => [['Links remaining', '17'], ['Once reached', 'the ground']], parent: chain, proxy: [{ c: [0, -16, 0], s: [4, 36, 4] }], view: { target: [chain.position.x, cy - 14, chain.position.z], yaw: -0.5, pitch: 0.02, dist: 38 } });

  // Lift from the street to the engine gallery.
  const L = SITES.lift, ly = layout.groundAt(L.x, L.z) + 0.1, by = ctx.galleryY;
  b.within(T(L.x, ly, L.z, 0, 0.35), () => {
    b.box('stone', 3.2, 1.2, 3.2, 0, -0.5, 0, PAL.stone, { b: 0.05 }); for (const s of [-1, 1]) for (const z of [-1, 1]) { b.add('iron', lathe([[0.14, 0.1], [0.09, 0.3], [0.07, 2.5], [0.16, 2.7]], 10), T(s * 1.1, 0, z * 1.1), PAL.iron); }
    for (const a of [0, UP, Math.PI, -UP]) b.within(T(0, 0, 0, 0, a), () => { b.box('iron', 2.4, 0.18, 0.12, 0, 2.6, 1.1, PAL.iron); if (a) k.railing([[-1.05, 0.1, 1.1], [1.05, 0.1, 1.1]], { h: 0.8, gap: 0.16 }); b.box('paint', 1.7, 0.36, 0.06, 0, 2.95, 1.16, PAL.navy); for (let i = 0; i < 6; i++) b.box('brass', 0.12, 0.16, 0.03, -0.6 + i * 0.24, 2.95, 1.2, PAL.brass); });
    k.turret(1.6, 2.75, 1.7, { sides: 8, ogee: 1 }); b.add('brass', torus(0.5, 0.06, 26, 6), T(0, 2.5, 0, 0, 0, UP), PAL.brass); k.wallLantern(T(1.1, 1.9, 1.15));
  });
  for (const x of [-0.85, 0.85]) for (const z of [-0.85, 0.85]) b.beam('iron', [L.x + x, by, L.z + z], [L.x + x, -7, L.z + z], 0.12, 0.12, PAL.iron); for (let y = by; y < -8.5; y += 1.5) for (const z of [-0.85, 0.85]) { b.rod('iron', [L.x - 0.85, y, L.z + z], [L.x + 0.85, y + 1.5, L.z + z], 0.03, PAL.iron, 4); b.rod('iron', [L.x + 0.85, y, L.z + z], [L.x - 0.85, y + 1.5, L.z + z], 0.03, PAL.iron, 4); }
  const cq = new Batch(), ck = new Kit(ctx, cq, rng); cq.box('wood', 1.4, 0.1, 1.4, 0, 0.05, 0, '#7c5b3e'); cq.box('verdigris', 1.5, 0.1, 1.5, 0, 2.0, 0, PAL.verdigris); for (const x of [-0.66, 0.66]) for (const z of [-0.66, 0.66]) cq.box('brass', 0.07, 1.9, 0.07, x, 1.02, z, PAL.brass); ck.railing([[-0.66, 0.1, -0.66], [0.66, 0.1, -0.66], [0.66, 0.1, 0.66], [-0.66, 0.1, 0.66]], { h: 0.7, gap: 0.16, closed: true }); cq.add('lamp', sphere(0.1, 9, 6), T(0, 1.85, 0), '#ffc070', [0, 0]); cq.rod('iron', [0, 2, 0], [0, 4, 0], 0.03, PAL.iron, 5); const cab = cq.build(mats, { name: 'engine-lift' }); cab.position.set(L.x, ly, L.z); root.add(cab);
  let t = 0; ctx.onUpdate((dt) => { t = (t + dt / 46) % 1; const e = (x) => x * x * x * (x * (x * 6 - 15) + 10); const q = t < 0.12 ? 0 : t < 0.5 ? e((t - 0.12) / 0.38) : t < 0.62 ? 1 : 1 - e((t - 0.62) / 0.38); cab.position.y = lerp(ly, by + 0.05, q); });
  root.add(b.build(mats, { name: 'edgeworks' }));
}

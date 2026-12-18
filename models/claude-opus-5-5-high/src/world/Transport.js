import * as THREE from 'three';
import { Batch } from '../geometry/Batch.js';
import { Kit, PAL } from './Kit.js';
import { T, box, cyl, extrude, lathe, tube, torus, sphere, ribbon, archPts, MeshBuilder, circlePts } from '../geometry/primitives.js';
import { bladeGeometry } from '../geometry/gears.js';
import { SITES } from './Layout.js';
import { Path, TAU, lerp, smoothstep, clamp, damp, mod, angleDelta } from '../core/math.js';

const UP = Math.PI / 2;
const heading = (t) => Math.atan2(t[0], t[2]);

/* ============================== Railway ================================================= */
export function buildRailway(ctx) {
  const { layout, root, mats } = ctx, P = layout.rail, b = new Batch(), k = new Kit(ctx, b, ctx.rng.fork('rail'));
  const n = Math.round(P.length / 4.6), seg = P.length / n, W = 2.1;
  const buried = (s) => { const p = P.at(s); return layout.groundAt(p[0], p[2]) > p[1] + 0.4; };
  const stations = [];
  for (let i = 0; i < n; i++) {
    const s = i * seg, p = P.at(s), g = layout.groundAt(p[0], p[2]);
    stations.push({ s, p, g, buried: buried(s), ok: layout.streetDistance(p[0], p[2]) > 1.7 && layout.riverDistance(p[0], p[2]) > 0.5 && layout.lakeQ(p[0], p[2]) > 1.06 });
  }
  const start = stations.findIndex((q) => q.ok && !q.buried);
  const order = Array.from({ length: n + 1 }, (_, i) => stations[(start + i) % n]);
  const SPR = -2.55;
  // Piers
  for (const q of stations) if (q.ok && !q.buried) {
    const t = P.tangent(q.s), h = q.p[1] + SPR - q.g + 0.7;
    if (h > 0.2) b.within(T(q.p[0], q.g - 0.7, q.p[2], 0, heading(t)), () => {
      b.box('stone', W, h, 0.72, 0, h / 2, 0, PAL.stone);
      b.box('stone', W + 0.3, 1.1, 1.05, 0, 0.55, 0, PAL.stoneDark, { b: 0.06 });
      b.box('stone', W + 0.22, 0.18, 0.95, 0, h - 0.06, 0, PAL.trim, { b: 0.04 });
    });
    // Pilaster over each pier hides the joint between straight arch segments on the curve.
    b.within(T(q.p[0], q.p[1], q.p[2], 0, heading(t)), () => { for (const s of [-1, 1]) b.box('stone', 0.16, 3.0, 0.62, s * (W / 2 + 0.06), -1.35, 0, PAL.stone, { b: 0.03 }); });
  }
  // Spans
  let a = 0;
  while (a < n) {
    let c = a + 1;
    while (c <= n && !(order[c].ok && !order[c].buried)) c++;
    if (c > n) break;
    const A = order[a], B = order[c], mid = P.at(A.s + ((c - a) * seg) / 2), under = layout.groundAt(mid[0], mid[2]) > mid[1] + 0.2;
    const dx = B.p[0] - A.p[0], dz = B.p[2] - A.p[2], L = Math.hypot(dx, dz), ry = Math.atan2(-dz, dx), y0 = A.p[1], rise = B.p[1] - A.p[1];
    if (c - a === 1) b.within(T(A.p[0], y0, A.p[2], 0, ry, Math.atan2(rise, L)), () => {
      const r = L / 2 - 0.36, pts = [[0, -0.12], [0, SPR], [0.36, SPR]];
      for (let i = 1; i < 12; i++) { const t = Math.PI - (i / 12) * Math.PI; pts.push([L / 2 + Math.cos(t) * r, SPR + Math.sin(t) * r * 0.93]); }
      pts.push([L - 0.36, SPR], [L, SPR], [L, -0.12]);
      b.add('stone', extrude(pts.reverse(), W), T(), PAL.stone);
      // Voussoirs: true wedges around the arch, with a projecting keystone.
      const ringAt = (t, q) => [L / 2 + Math.cos(t) * (r + q), SPR + Math.sin(t) * (r * 0.93 + q)];
      for (const s of [-1, 1]) for (let i = 0; i < 13; i++) { const u = (i / 13) * Math.PI + 0.012, v = ((i + 1) / 13) * Math.PI - 0.012, key = i === 6, o = key ? 0.42 : 0.3; b.add('plaster', extrude([ringAt(u, -0.02), ringAt(u, o), ringAt(v, o), ringAt(v, -0.02)], key ? 0.16 : 0.09), T(0, 0, s * (W / 2 + 0.02)), key ? PAL.trim : i % 2 ? '#b3a48b' : '#a39379'); }
    });
    else if (!under && L < 24) truss(b, A.p, B.p, L, ry, Math.atan2(rise, L), W);
    a = c;
  }
  // Deck, parapets, sleepers and rails follow the true curve.
  const N = Math.round(P.length / 0.75), pts = Array.from({ length: N }, (_, i) => P.at((i / N) * P.length));
  b.add('stone', ribbon(pts, W + 0.34, 0.24, { closed: true }), T(), PAL.stone);
  const off = (o, y) => pts.map((_, i) => { const s = (i / N) * P.length, t = P.tangent(s), l = Math.hypot(t[0], t[2]); return [pts[i][0] + (t[2] / l) * o, pts[i][1] + y, pts[i][2] - (t[0] / l) * o]; });
  for (const o of [-1.12, 1.12]) b.add('stone', ribbon(off(o, 0.3), 0.16, 0.32, { closed: true }), T(), PAL.trim);
  b.add('bark', ribbon(pts.map((p) => [p[0], p[1] + 0.06, p[2]]), 1.5, 0.08, { closed: true }), T(), '#7a7068');
  for (const o of [-0.34, 0.34]) b.add('iron', ribbon(off(o, 0.2), 0.07, 0.09, { closed: true }), T(), '#9aa0a8');
  const sl = Math.round(P.length / 0.42), sg = box(1.15, 0.07, 0.17).clone();
  sg.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(sg.attributes.position.count * 3).fill(1), 3));
  const sleepers = new THREE.InstancedMesh(sg, mats.wood, sl), M = new THREE.Matrix4(), col = new THREE.Color();
  for (let i = 0; i < sl; i++) { const s = (i / sl) * P.length, p = P.at(s); M.copy(T(p[0], p[1] + 0.09, p[2], 0, heading(P.tangent(s)))); sleepers.setMatrixAt(i, M); sleepers.setColorAt(i, col.set('#5c4532').multiplyScalar(0.8 + ((i * 0.618) % 1) * 0.4)); }
  sleepers.receiveShadow = true; sleepers.name = 'sleepers';
  root.add(sleepers);
  // Tunnel portals where the line enters the crag.
  for (let i = 0; i < 400; i++) {
    const s0 = (i / 400) * P.length, s1 = ((i + 1) / 400) * P.length, top = (s) => { const p = P.at(s); return layout.groundAt(p[0], p[2]) - p[1] - 2.0; };
    if (top(s0) * top(s1) > 0) continue;
    const p = P.at(s0), t = P.tangent(s0), dir = top(s1) > 0 ? -1 : 1;
    b.within(T(p[0], p[1], p[2], 0, heading(t) + (dir > 0 ? 0 : Math.PI)), () => {
      const hole = archPts(2.5, 2.9, 12).map((q) => [q[0], q[1] - 0.3]);
      b.add('stone', extrude([[-2.4, -3.2], [2.4, -3.2], [2.4, 3.3], [-2.4, 3.3]], 1.6, [hole.slice().reverse()]), T(0, 0, -0.1), PAL.stone);
      b.add('stone', extrude(archPts(3.1, 3.25, 12).map((q) => [q[0], q[1] - 0.3]), 0.25, [hole.slice().reverse()]), T(0, 0, 0.75), PAL.trim);
      b.box('stone', 5.1, 0.28, 1.9, 0, 3.4, -0.1, PAL.trim, { b: 0.05 });
      for (const s of [-1, 1]) { b.box('stone', 0.6, 7.0, 1.9, s * 2.45, 0.2, -0.1, PAL.stone, { b: 0.05 }); b.add('verdigris', lathe([[0.34, 0], [0.3, 0.2], [0.1, 0.6], [0, 0.65]], 8), T(s * 2.45, 3.7, -0.1), PAL.verdigris); }
      b.add('brass', cyl(0.3, 0.3, 0.1, 20, 0.02), T(0, 2.98, 0.9, UP), PAL.brass);
      b.add('rock', lathe([[1.3, 0], [1.3, 9]], 14, { inward: true }), T(0, 1.0, -9.6, UP), '#4a4540');
      b.box('rock', 3, 0.1, 9, 0, -0.06, -5, '#3a3632');
    });
  }
  // Stations
  const stops = [{ near: [43.5, -21], side: -1, name: 'Foundry Halt' }, { near: [-25, 41.6], side: -1, name: 'Old Quarter' }, { near: [27, 41.5], side: -1, name: 'Lakeside' }].map((q) => ({ ...q, s: P.nearest(...q.near).s }));
  for (const st of stops) {
    const half = 4.4, p0 = P.at(st.s), t0 = P.tangent(st.s), g = layout.groundAt(p0[0], p0[2]);
    // Find the inner side of the loop.
    const inward = (t0[2] * -p0[0] + -t0[0] * -p0[2]) > 0 ? 1 : -1;
    b.within(T(p0[0], p0[1], p0[2], 0, heading(t0)), () => {
      const x = 2.15 * inward, w = 1.7;
      b.box('wood', w, 0.16, half * 2, x, 0.16, 0, '#8a6848'); b.box('stone', 0.14, 0.2, half * 2, x - inward * (w / 2), 0.17, 0, PAL.trim);
      for (let i = 0; i < 5; i++) { const z = lerp(-half + 0.3, half - 0.3, i / 4), gy = g - p0[1] - 1.2; b.add('iron', cyl(0.1, 0.13, Math.abs(gy), 9), T(x + inward * 0.55, gy / 2, z), PAL.iron); b.beam('iron', [x + inward * 0.5, -0.1, z], [x - inward * 0.7, -1.1, z], 0.1, 0.12, PAL.iron); }
      for (let i = 0; i < 4; i++) { const z = lerp(-half + 0.8, half - 0.8, i / 3); b.add('iron', lathe([[0.09, 0.24], [0.06, 0.5], [0.045, 2.2], [0.1, 2.3]], 10), T(x + inward * 0.35, 0, z), PAL.green); for (const s of [-1, 1]) b.add('iron', tube([[0, 1.8, 0], [s * 0.2, 2.15, 0], [s * 0.6, 2.28, 0]], 0.025, 5), T(x + inward * 0.35, 0, z), PAL.green); }
      const m = new MeshBuilder(), y = 2.32; m.quad([x - inward * 0.95, y + 0.02, -half + 0.2], [x - inward * 0.95, y + 0.02, half - 0.2], [x + inward * 0.35, y + 0.42, half - 0.2], [x + inward * 0.35, y + 0.42, -half + 0.2], [0, 1, 0]).quad([x + inward * 1.1, y + 0.1, -half + 0.2], [x + inward * 1.1, y + 0.1, half - 0.2], [x + inward * 0.35, y + 0.42, half - 0.2], [x + inward * 0.35, y + 0.42, -half + 0.2], [0, 1, 0]);
      m.quad([x - inward * 0.95, y - 0.02, -half + 0.2], [x - inward * 0.95, y - 0.02, half - 0.2], [x + inward * 1.1, y + 0.05, half - 0.2], [x + inward * 1.1, y + 0.05, -half + 0.2], [0, -1, 0]);
      b.add('verdigris', m.build(), T(), PAL.verdigris);
      for (let i = 0; i < 30; i++) b.box('paint', 0.02, 0.16, 0.16, x - inward * 0.96, y - 0.06 - (i % 2) * 0.04, lerp(-half + 0.3, half - 0.3, i / 29), PAL.cream);
      k.railing([[x + inward * 0.82, 0.24, -half], [x + inward * 0.82, 0.24, -0.6]], { h: 0.6 }); k.railing([[x + inward * 0.82, 0.24, 0.6], [x + inward * 0.82, 0.24, half]], { h: 0.6 });
      k.bench(x + inward * 0.45, 0.24, -2.1, -inward * UP); k.bench(x + inward * 0.45, 0.24, 2.1, -inward * UP);
      for (const z of [-2.8, 0, 2.8]) { b.add('lamp', sphere(0.09, 9, 6), T(x - inward * 0.1, 2.06, z), '#ffb866', [0.1, 0]); k.lampAt(x, 1.9, z, 0.8, 4); }
      b.box('paint', 0.05, 0.3, 1.7, x + inward * 0.75, 1.5, 0, PAL.navy); for (let i = 0; i < 9; i++) b.box('brass', 0.07, 0.13, 0.06, x + inward * 0.75, 1.5, -0.6 + i * 0.15, PAL.brass);
      const ex = x + inward * 0.85, gp = new THREE.Vector3(ex + inward * 5.2, 0, 0).applyMatrix4(b.frame);
      k.stairs([ex, 0.24, 0], [ex + inward * 5.2, layout.groundAt(gp.x, gp.z) - p0[1] + 0.05, 0], 1.1, { solid: false, key: 'wood', color: '#7d5f44' });
    });
  }
  root.add(b.build(mats, { name: 'viaduct' }));
  train(ctx, P, stops);
}

function truss(b, A, B, L, ry, rz, W) {
  b.within(T(A[0], A[1], A[2], 0, ry, rz), () => {
    const n = Math.max(4, Math.round(L / 1.5)), H = Math.min(2.4, L * 0.22), c = '#8c3427';
    for (const z of [-W / 2 - 0.22, W / 2 + 0.22]) {
      const top = (i) => [(i / n) * L, 0.1 + Math.sin((i / n) * Math.PI) * H, z], bot = (i) => [(i / n) * L, -0.35, z];
      for (let i = 0; i < n; i++) {
        b.beam('paint', top(i), top(i + 1), 0.17, 0.2, c); b.beam('paint', bot(i), bot(i + 1), 0.2, 0.3, c);
        if (i > 0) b.beam('paint', bot(i), top(i), 0.09, 0.12, c);
        b.rod('iron', bot(i), top(i + 1), 0.035, PAL.iron, 5); b.rod('iron', top(i), bot(i + 1), 0.035, PAL.iron, 5);
        for (const e of [-0.08, 0.08]) b.rivet('brass', top(i)[0] + e, top(i)[1], z + Math.sign(z) * 0.11, 0.035, PAL.brass);
      }
    }
    for (let i = 0; i <= n; i++) b.beam('paint', [(i / n) * L, -0.4, -W / 2 - 0.2], [(i / n) * L, -0.4, W / 2 + 0.2], 0.14, 0.26, c);
  });
}

function locomotive(ctx, mats, k0) {
  const g = new THREE.Group(), b = new Batch(), k = new Kit(ctx, b, k0.rng), green = '#24564f';
  k.lampAt = () => {};
  b.box('iron', 0.82, 0.1, 2.75, 0, 0.5, 0, '#8c3427'); b.box('paint', 0.95, 0.07, 2.9, 0, 0.6, 0, green);
  b.add('paint', cyl(0.36, 0.36, 1.65, 22, 0.03), T(0, 1.02, 0.35, UP), green);
  for (const z of [-0.4, 0.05, 0.5, 0.95]) b.add('brass', torus(0.365, 0.022, 26, 6), T(0, 1.02, z, UP), PAL.brass);
  b.add('iron', cyl(0.37, 0.37, 0.22, 22, 0.03), T(0, 1.02, 1.24, UP), '#2c3036'); b.add('brass', cyl(0.09, 0.09, 0.08, 12), T(0, 1.02, 1.38, UP), PAL.brass);
  b.add('iron', lathe([[0.1, 0], [0.09, 0.3], [0.11, 0.42], [0.19, 0.56], [0.2, 0.62], [0.13, 0.62], [0.1, 0.5]], 16), T(0, 1.34, 1.05), '#2c3036'); b.add('copper', torus(0.195, 0.022, 18, 6), T(0, 1.93, 1.05), PAL.copper);
  b.add('brass', sphere(0.17, 16, 9, 0, 1.75), T(0, 1.38, 0.5), PAL.brass); b.add('copper', sphere(0.14, 14, 8, 0, 1.75), T(0, 1.36, 0.0), PAL.copper);
  b.box('paint', 0.96, 0.92, 0.75, 0, 1.08, -0.92, green, { b: 0.03 }); b.box('verdigris', 1.12, 0.07, 1.05, 0, 1.62, -0.95, '#3a4046', { b: 0.02 });
  for (const s of [-1, 1]) { b.add('window', box(0.02, 0.34, 0.4), T(s * 0.485, 1.28, -0.92), '#fff', [0.02, 0]); b.box('brass', 0.03, 0.42, 0.05, s * 0.49, 1.28, -0.7, PAL.brass); b.box('brass', 0.03, 0.42, 0.05, s * 0.49, 1.28, -1.14, PAL.brass); b.add('copper', cyl(0.13, 0.13, 0.42, 14, 0.02), T(s * 0.46, 0.46, 0.98, UP), PAL.copper); b.rod('brass', [s * 0.42, 1.16, -0.5], [s * 0.42, 1.16, 1.2], 0.018, PAL.brass, 5); b.add('lamp', cyl(0.08, 0.08, 0.08, 12), T(s * 0.3, 0.74, 1.5, UP), '#ffd9a0', [0.02, 0]); b.add('brass', torus(0.085, 0.018, 14, 5), T(s * 0.3, 0.74, 1.53, UP), PAL.brass); }
  const cow = new MeshBuilder(); for (const s of [-1, 1]) cow.quad([0, 0.5, 1.75], [s * 0.45, 0.5, 1.45], [s * 0.45, 0.22, 1.5], [0, 0.22, 1.95], [s, 0.2, 1]); b.add('paint', cow.build(), T(), '#8c3427');
  g.add(b.build(mats, { name: 'locomotive' }));
  const wheels = [], R = 0.27, wb = new Batch();
  wb.add('iron', lathe([[R - 0.06, -0.035], [R, -0.035], [R + 0.03, -0.045], [R + 0.03, -0.03], [R, 0.035], [R - 0.06, 0.035], [R - 0.06, -0.035]], 26), T(0, 0, 0, 0, 0, UP), '#8c3427');
  for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; wb.rod('paint', [0, 0, 0], [0, Math.cos(a) * 0.24, Math.sin(a) * 0.24], 0.017, '#8c3427', 5); }
  wb.add('brass', cyl(0.05, 0.05, 0.12, 10), T(0, 0, 0, 0, 0, UP), PAL.brass); wb.add('iron', cyl(0.025, 0.025, 0.18, 8), T(0, 0.13, 0, 0, 0, UP), PAL.iron);
  const proto = wb.build(mats, { name: 'wheel' });
  for (const s of [-1, 1]) for (const z of [-0.55, 0.05, 0.65]) { const w = proto.clone(); w.position.set(s * 0.37, 0.47, z); g.add(w); wheels.push({ w, phase: s > 0 ? 0 : UP }); }
  const rods = [-1, 1].map((s) => { const q = new Batch(); q.box('iron', 0.03, 0.06, 1.36, 0, 0, 0.05, '#a3a9b1'); for (const z of [-0.55, 0.05, 0.65]) q.add('brass', cyl(0.05, 0.05, 0.05, 10), T(0, 0, z, 0, 0, UP), PAL.brass); const r = q.build(mats, { name: 'siderod' }); r.position.x = s * 0.47; g.add(r); return { r, phase: s > 0 ? 0 : UP }; });
  return { g, roll(s) { const a = s / R; for (const { w, phase } of wheels) w.rotation.x = a + phase; for (const { r, phase } of rods) { r.position.y = 0.47 + Math.cos(a + phase) * 0.13; r.position.z = Math.sin(a + phase) * 0.13; } } };
}

function carriage(ctx, mats, kind, rng) {
  const g = new THREE.Group(), b = new Batch(), c = kind === 'tender' ? '#24564f' : kind === 'goods' ? '#7a4a34' : '#7c2f3a';
  b.box('iron', 0.8, 0.1, 2.3, 0, 0.46, 0, PAL.iron);
  if (kind === 'tender') { b.box('paint', 0.9, 0.55, 1.9, 0, 0.82, 0, c, { b: 0.03 }); for (let i = 0; i < 40; i++) b.ball('iron', rng.range(0.07, 0.12), rng.range(-0.34, 0.34), 1.1 + rng.next() * 0.08, rng.range(-0.8, 0.8), '#1c1d20', 5); }
  else if (kind === 'goods') { b.box('wood', 0.95, 0.4, 2.3, 0, 0.75, 0, c); for (let i = 0; i < 3; i++) b.add('copper', cyl(0.24, 0.24, 0.75, 14, 0.03), T(0, 1.15, -0.75 + i * 0.75, 0, 0, UP), i % 2 ? PAL.copper : PAL.teal); }
  else {
    b.box('paint', 0.96, 0.5, 2.4, 0, 0.8, 0, c, { b: 0.02 }); b.box('paint', 0.94, 0.2, 2.38, 0, 1.5, 0, PAL.cream);
    for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) { const z = -0.93 + i * 0.465; b.add('window', box(0.02, 0.34, 0.36), T(s * 0.455, 1.23, z), '#fff', [0.02 + i * 0.01, 0]); } for (let i = 0; i < 6; i++) b.box('paint', 0.06, 0.4, 0.09, s * 0.45, 1.23, -1.16 + i * 0.465, PAL.cream); b.box('brass', 0.02, 0.03, 2.4, s * 0.485, 1.02, 0, PAL.brass); }
    for (const z of [-1.18, 1.18]) b.box('paint', 0.92, 0.42, 0.04, 0, 1.23, z, c);
    b.add('verdigris', extrude([[-0.54, 0], [0.54, 0], [0.44, 0.13], [0.2, 0.2], [-0.2, 0.2], [-0.44, 0.13]], 2.56), T(0, 1.58, 0), '#4b5058');
    for (const z of [-0.7, 0.7]) b.add('brass', cyl(0.07, 0.05, 0.1, 10), T(0, 1.82, z), PAL.brass);
  }
  for (const s of [-1, 1]) for (const z of [-0.75, 0.75]) b.add('iron', cyl(0.2, 0.2, 0.06, 18, 0.01), T(s * 0.37, 0.4, z, 0, 0, UP), '#3a3d43');
  for (const z of [-1.28, 1.28]) b.rod('iron', [0, 0.46, z - 0.15], [0, 0.46, z + 0.15], 0.03, PAL.iron, 5);
  g.add(b.build(mats, { name: 'carriage' }));
  return g;
}

/** Train driver: a small state machine with trapezoidal speed profile between stations. */
function train(ctx, P, stops) {
  const { root, mats } = ctx, rng = ctx.rng.fork('train'), loco = locomotive(ctx, mats, { rng });
  const cars = [{ g: loco.g, off: 0 }, { g: carriage(ctx, mats, 'tender', rng), off: -3.0 }, { g: carriage(ctx, mats, 'coach', rng), off: -5.75 }, { g: carriage(ctx, mats, 'coach', rng), off: -8.5 }, { g: carriage(ctx, mats, 'goods', rng), off: -11.2 }];
  const group = new THREE.Group(); group.name = 'train';
  cars.forEach((c) => group.add(c.g)); root.add(group);
  const st = { s: 20, v: 0, state: 'run', wait: 0, odo: 0, chuff: 0 }, sorted = stops.map((q) => mod(q.s + 4.2, P.length)).sort((x, y) => x - y);
  const CRUISE = 5.2, ACC = 0.9;
  ctx.train = { st, group, next: '' };
  ctx.onUpdate((dt, s) => {
    const ahead = Math.min(...sorted.map((q) => { const d = mod(q - st.s, P.length); return d < 0.02 ? P.length : d; }));
    ctx.train.next = stops[sorted.length ? stops.map((q) => mod(mod(q.s + 4.2, P.length) - st.s, P.length)).reduce((m, d, i, a) => (d < a[m] ? i : m), 0) : 0].name;
    if (st.state === 'stop') { st.v = 0; if ((st.wait -= dt) <= 0) { st.state = 'run'; st.s += 0.03; ctx.emit('whistle', group.position); } }
    else {
      const brake = Math.sqrt(2 * ACC * 0.8 * Math.max(0, ahead)), vt = Math.min(CRUISE, brake);
      st.v = vt < st.v ? Math.max(vt, st.v - ACC * 2 * dt) : Math.min(vt, st.v + ACC * dt);
      const step = Math.min(ahead, Math.max(0.03, st.v) * dt);
      st.s += step; st.odo += step;
      if (ahead - step < 0.04) { st.state = 'stop'; st.wait = 7; }
    }
    for (const c of cars) {
      const f = P.at(st.s + c.off + 0.75), r = P.at(st.s + c.off - 0.75);
      c.g.position.set((f[0] + r[0]) / 2, (f[1] + r[1]) / 2 + 0.02, (f[2] + r[2]) / 2);
      c.g.rotation.set(-Math.atan2(f[1] - r[1], Math.hypot(f[0] - r[0], f[2] - r[2])), Math.atan2(f[0] - r[0], f[2] - r[2]), 0, 'YXZ');
    }
    loco.roll(st.odo);
    st.chuff += dt * (0.8 + st.v * 1.6);
    if (st.chuff > 1 && ctx.trail) {
      st.chuff = 0;
      const p = new THREE.Vector3(0, 2.05, 1.05).applyMatrix4(loco.g.matrixWorld);
      ctx.trail.emit(s.time, p.x, p.y, p.z, 0, 1.1, 0, 4.2, 0.16, 1.15, [0.95, 0.94, 0.93], 0.42);
    }
  });
  ctx.select({
    id: 'train', title: 'The Orbital Express', kicker: 'One loop, three stops', objects: [group], dynamic: loco.g, text: 'Saddle engine No. 3 and her carriages circle the island on sixty-odd stone arches, run through the crag, and cross the lake outfall on a bowstring truss. Nobody has ever needed a second timetable.',
    facts: () => [['Next stop', ctx.train.next], ['Speed', `${(st.v * 3.6).toFixed(0)} km/h`], ['State', st.state === 'stop' ? 'At platform' : 'Under way'], ['Line', `${P.length.toFixed(0)} m`]],
    proxy: [{ c: [0, 1, 0], s: [1.6, 2.6, 3.6] }], parent: loco.g, view: { follow: loco.g, yaw: 0.9, pitch: 0.28, dist: 14 },
  });
}

/* ============================== Airships ================================================= */
function airship(ctx, { length: L, r, hull, trim, pods, name }) {
  const g = new THREE.Group(), b = new Batch(), k = new Kit(ctx, b, ctx.rng.fork(name)), rng = k.rng;
  k.lampAt = () => {}; g.name = name;
  const R = (t) => r * Math.pow(Math.sin(Math.PI * Math.pow(clamp(t, 0.0001, 0.9999), 0.82)), 0.56), N = 34, S = 16, m = { p: [], n: [], uv: [], idx: [] };
  for (let i = 0; i <= N; i++) for (let j = 0; j <= S * 3; j++) {
    const t = i / N, a = (j / (S * 3)) * TAU, lobe = 1 + 0.035 * Math.abs(Math.sin((a * S) / 2)), rr = R(t) * lobe, d = (R(t + 0.005) - R(t - 0.005)) / (0.01 * L), l = Math.hypot(1, d);
    m.p.push(Math.cos(a) * rr, Math.sin(a) * rr, (0.5 - t) * L); m.n.push(Math.cos(a) / l, Math.sin(a) / l, d / l); m.uv.push(a * r, t * L);
    if (i < N && j < S * 3) { const q = i * (S * 3 + 1) + j, w = S * 3 + 1; m.idx.push(q, q + w, q + 1, q + 1, q + w, q + w + 1); }
  }
  const env = new THREE.BufferGeometry(); env.setAttribute('position', new THREE.Float32BufferAttribute(m.p, 3)); env.setAttribute('normal', new THREE.Float32BufferAttribute(m.n, 3)); env.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2)); env.setIndex(m.idx); env.userData.metricUV = true;
  const c1 = new THREE.Color(hull), c2 = new THREE.Color(trim), cols = []; for (let i = 0; i <= N; i++) for (let j = 0; j <= S * 3; j++) { const st = Math.floor((j / 3 + 0.01) % S) % 4 === 0 || (i > 12 && i < 15); cols.push(...(st ? c2 : c1).toArray()); }
  env.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  b.add('fabric', env);
  for (const t of [0.12, 0.3, 0.5, 0.7, 0.87]) b.add('brass', torus(R(t) * 1.035, r * 0.014, 48, 6), T(0, 0, (0.5 - t) * L, UP), PAL.brass);
  b.add('brass', lathe([[0, 0.6 * r * 0.3], [r * 0.1, r * 0.1], [r * 0.24, -r * 0.16]], 20), T(0, 0, L / 2 + r * 0.02, UP), PAL.brass);
  // Tail surfaces with ribs.
  for (let i = 0; i < 4; i++) b.within(T(0, 0, -L * 0.36, 0, 0, (i * Math.PI) / 2), () => {
    const o = [[R(0.84) * 0.8, 1.6], [r * 1.25, 0.2], [r * 1.4, -L * 0.12], [r * 0.95, -L * 0.14], [R(0.97) * 0.6, -L * 0.125]].map(([x, y]) => [x, y]);
    b.add('fabric', extrude(o, 0.07), T(0, 0, 0, UP), trim); for (let q = 0; q < 4; q++) b.rod('brass', [r * 0.5, 0.05, lerp(1.0, -L * 0.12, q / 3)], [r * lerp(0.95, 1.3, q / 3), 0.05, lerp(0.2, -L * 0.12, q / 3)], 0.03, PAL.brass, 5);
    b.add('brass', tube([...o, o[0]].map(([x, y]) => [x, 0, y]), 0.04, 5), T(), PAL.brass);
  });
  // Gondola.
  const gl = L * 0.34, gw = r * 0.42, gy = -r - r * 0.42;
  const sec = (t) => gw * Math.pow(Math.max(0.02, 1 - Math.pow(Math.abs(t * 2 - 1), 3.2)), 0.6), hb = new MeshBuilder();
  for (let i = 0; i < 16; i++) { const a = i / 16, c = (i + 1) / 16, za = (a - 0.5) * gl, zc = (c - 0.5) * gl, wa = sec(a), wc = sec(c); for (const s of [-1, 1]) { hb.quad([s * wa, 0, za], [s * wc, 0, zc], [s * wc * 0.62, -gw * 0.85, zc * 0.95], [s * wa * 0.62, -gw * 0.85, za * 0.95], [s, -0.3, 0]); } hb.quad([-wa * 0.62, -gw * 0.85, za * 0.95], [wa * 0.62, -gw * 0.85, za * 0.95], [wc * 0.62, -gw * 0.85, zc * 0.95], [-wc * 0.62, -gw * 0.85, zc * 0.95], [0, -1, 0]); hb.quad([-wa, 0, za], [wa, 0, za], [wc, 0, zc], [-wc, 0, zc], [0, 1, 0]); }
  b.within(T(0, gy, L * 0.04), () => {
    b.add('wood', hb.build(), T(), '#8a5a38');
    const n = Math.round(gl / 0.75);
    for (const s of [-1, 1]) for (let i = 1; i < n; i++) { const t = i / n, z = (t - 0.5) * gl, w = sec(t) * 0.94; b.add('window', box(0.03, gw * 0.62, (gl / n) * 0.72), T(s * w, gw * 0.44, z), '#fff', [0.02 + rng.next() * 0.2, 0]); b.box('wood', 0.08, gw * 0.86, 0.1, s * w, gw * 0.42, z + gl / n / 2, '#6b4530'); }
    b.box('wood', gw * 1.7, gw * 0.12, gl * 0.82, 0, gw * 0.06, 0, '#6b4530'); b.box('wood', gw * 1.9, gw * 0.1, gl * 0.88, 0, gw * 0.86, 0, '#6b4530', { b: 0.03 }); b.box('paint', gw * 1.3, gw * 0.16, gl * 0.6, 0, gw * 0.98, 0, trim, { b: 0.04 });
    for (const s of [-1, 1]) { b.add('brass', tube(Array.from({ length: 12 }, (_, i) => { const t = 0.04 + (i / 11) * 0.92; return [s * sec(t) * 1.03, 0.02, (t - 0.5) * gl]; }), 0.045, 6), T(), PAL.brass); b.add('lamp', sphere(0.1, 9, 6), T(s * gw * 0.95, gw * 0.1, gl * 0.36), s > 0 ? '#ff6a4a' : '#6affa8', [0.02, 0]); }
    b.add('lamp', sphere(0.15, 10, 7), T(0, -gw * 0.5, gl * 0.5), '#ffe0a8', [0.02, 0]);
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = lerp(-gl * 0.42, gl * 0.42, i / 4); b.rod('iron', [s * gw * 0.8, gw * 0.9, z], [s * r * 0.62, r * 0.66 + gw * 0.2, z * 1.5], 0.022, PAL.iron, 4); }
  });
  const props = [], blade = bladeGeometry({ r0: 0.14, r1: r * 0.42, chord0: r * 0.07, chord1: r * 0.1, pitch0: 0.9, pitch1: 0.45, thick: 0.02, sweep: 0.03, n: 6 });
  for (const [x, y, z] of pods) for (const s of [-1, 1]) {
    b.within(T(s * x, y, z), () => {
      b.add('copper', lathe([[0, -r * 0.4], [r * 0.1, -r * 0.34], [r * 0.14, -r * 0.1], [r * 0.14, r * 0.12], [r * 0.08, r * 0.28], [0, r * 0.3]], 18, { crease: 0.8 }), T(0, 0, 0, UP), PAL.copper);
      b.add('brass', torus(r * 0.142, 0.025, 20, 5), T(0, 0, 0, UP), PAL.brass);
      b.beam('iron', [0, 0, 0], [-s * x * 0.5, -y - r * 0.82 + r * 0.1, 0], 0.08, 0.2, PAL.iron); b.beam('iron', [0, 0, -r * 0.14], [-s * (x - gw * 0.9), gy - y + gw * 0.6, 0], 0.06, 0.12, PAL.iron);
    });
    const q = new Batch(); for (let i = 0; i < 3; i++) q.add('wood', blade, T(0, 0, 0, UP).multiply(T(0, 0, 0, 0, (i / 3) * TAU)), '#7a5236'); q.add('brass', sphere(r * 0.06, 12, 8), T(), PAL.brass);
    const p = q.build(ctx.mats, { name: 'prop' }); p.position.set(s * x, y, z - r * 0.42); g.add(p); props.push({ p, s });
  }
  g.add(b.build(ctx.mats, { name }));
  return { g, props, R };
}

export function buildAirships(ctx) {
  const { root } = ctx, rng = ctx.rng.fork('ships'), E = SITES.eastDock;
  const fleet = [
    { id: 'halcyon', title: 'The Halcyon', kicker: 'Passenger liner', L: 19, r: 3.3, hull: '#efe0c2', trim: '#a8402f', pods: [[2.9, -3.4, 1.5], [2.9, -3.4, -4.5]], v: 4.2, dock: 0, pts: [[78.5, 13.1, -7], [78.5, 14.2, -30], [60, 21, -70], [5, 29, -100], [-70, 33, -86], [-128, 31, -30], [-118, 27, 38], [-62, 21, 84], [2, 13, 92], [58, 10.5, 66], [78, 12, 24]], text: 'She calls at the harbour mast each circuit, stays just long enough for tea, and leaves exactly late. The gondola still carries ballast plates stamped with the name of a port on the ground.' },
    { id: 'barnacle', title: 'The Barnacle', kicker: 'Cargo hauler', L: 12, r: 2.5, hull: '#3f6d6c', trim: '#d7a650', pods: [[2.2, -2.5, 0.4]], v: 3.1, pts: [[-70, 45, -40], [-20, 50, -74], [50, 46, -62], [86, 42, -10], [70, 38, 52], [14, 40, 78], [-52, 43, 60], [-84, 45, 8]].reverse(), text: 'Brings cloudstone in from the drifting reefs. Slow, dented, and the only ship that has never missed a winter.' },
    { id: 'wren', title: 'The Wren', kicker: 'Mail courier', L: 6.2, r: 1.25, hull: '#c8623f', trim: '#f0e2c4', pods: [[1.15, -1.1, -0.2]], v: 6.4, pts: [[26, 41, 12], [12, 47, 30], [-20, 45, 24], [-34, 38, -6], [-20, 42, -36], [14, 48, -34], [34, 42, -16]], text: 'Circles the tower until the bell rings, then lands wherever the postmistress happens to be standing.' },
  ];
  ctx.ships = [];
  for (const f of fleet) {
    const a = airship(ctx, { length: f.L, r: f.r, hull: f.hull, trim: f.trim, pods: f.pods, name: f.id }), path = new Path(f.pts, { closed: true, step: 1 });
    root.add(a.g);
    const st = { s: rng.range(0.2, 0.8) * path.length, v: f.v, wait: 0, docked: false, roll: 0, yaw: 0, spin: 0, seed: rng.range(0, 50) };
    if (f.id === 'halcyon') { st.s = 0.02; st.docked = true; st.wait = 34; st.v = 0; }
    st.yaw = heading(path.tangent(st.s));
    ctx.ships.push({ ...f, ...a, path, st });
    ctx.onUpdate((dt, s) => {
      if (f.dock !== undefined) {
        const ahead = mod(-st.s, path.length);
        if (st.docked) { if ((st.wait -= dt) <= 0) { st.docked = false; st.s += 0.3; } st.v = 0; }
        else { const lim = Math.sqrt(2 * 0.22 * ahead) + 0.02; st.v = lim < st.v ? Math.max(lim, st.v - 1.2 * dt) : Math.min(f.v, st.v + 0.32 * dt); if (ahead < 0.12) { st.docked = true; st.wait = 40; st.s = path.length; } }
      } else st.v = damp(st.v, f.v * (1 - 0.35 * s.weather.rain), 0.5, dt);
      st.s += st.v * dt;
      const p = path.at(st.s), t = path.tangent(st.s, [0, 0, 0], 4), yaw = heading(t), turn = angleDelta(heading(path.tangent(st.s - 5)), heading(path.tangent(st.s + 5)));
      const bob = st.docked ? 0.25 : 1;
      a.g.position.set(p[0] + Math.sin(s.time * 0.21 + st.seed) * 0.5 * bob, p[1] + Math.sin(s.time * 0.34 + st.seed * 2) * 0.45 * bob, p[2]);
      st.yaw += angleDelta(st.yaw, yaw) * (1 - Math.exp(-1.2 * dt));
      st.roll = damp(st.roll, clamp(-turn * st.v * 0.16, -0.2, 0.2) + Math.sin(s.time * 0.4 + st.seed) * 0.012 * s.windSpeed, 0.8, dt);
      a.g.rotation.set(-Math.asin(clamp(t[1], -0.5, 0.5)) * 0.6 + Math.sin(s.time * 0.27 + st.seed) * 0.012, st.yaw, st.roll, 'YXZ');
      st.spin += dt * (2 + st.v * 3.4);
      for (const q of a.props) q.p.rotation.z = st.spin * q.s;
    });
    ctx.select({ id: f.id, title: f.title, kicker: f.kicker, objects: [a.g], text: f.text, parent: a.g, proxy: [{ c: [0, -f.r * 0.3, 0], s: [f.r * 2.2, f.r * 3, f.L] }], facts: () => [['Airspeed', `${(st.v * 3.6).toFixed(0)} km/h`], ['Altitude', `${(a.g.position.y + 2400 + ctx.sim.altitude.x * 10).toFixed(0)} m`], ['State', st.docked ? 'Moored' : 'Under way']], view: { follow: a.g, yaw: 0.8, pitch: 0.06, dist: f.L * 1.9 } });
  }
}

/* ============================== Docks and cable car ========================================== */
export function buildDocks(ctx) {
  const { root, mats } = ctx, E = SITES.eastDock, W = SITES.westDock;
  let b = new Batch(), k = new Kit(ctx, b, ctx.rng.fork('docks'));
  const rng = k.rng;
  const pier = (x0, z0, ry, L, w, y) => b.within(T(x0, y, z0, 0, ry), () => {
    for (let i = 0; i < L / 0.28; i++) b.box('wood', w, 0.08, 0.25, 0, 0, i * 0.28 + 0.14, i % 5 ? '#8f6c4b' : '#7c5b3e');
    for (const s of [-1, 1]) { b.beam('iron', [s * w * 0.42, -0.2, 0], [s * w * 0.42, -0.2, L], 0.16, 0.32, PAL.iron); k.railing([[s * w * 0.49, 0.04, 0.4], [s * w * 0.49, 0.04, L * 0.5], [s * w * 0.49, 0.04, L - 0.2]], { h: 0.62, gap: 0.32 }); }
    for (let i = 1; i <= 4; i++) { const z = (i / 4) * (L - 1); for (const s of [-1, 1]) { b.beam('paint', [s * w * 0.42, -0.3, z], [s * w * 0.3, -4.6 - (4 - i) * 0.4, Math.min(2, z * 0.25) - 1.5], 0.22, 0.26, '#33524f'); } b.beam('paint', [-w * 0.42, -0.35, z], [w * 0.42, -0.35, z], 0.16, 0.2, '#33524f'); b.rod('iron', [-w * 0.4, -0.5, z], [w * 0.33, -3.2, Math.min(2, z * 0.25) - 1 + (z - 1) * 0.35], 0.045, PAL.iron, 5); }
    for (let z = 1.2; z < L; z += 3.4) { k.streetLamp(-w * 0.44, 0.04, z, 0, 1.7); }
  });
  pier(E.x - 2, E.z, UP, 17, 3.2, E.y);
  // Mooring mast with a spiral stair and rotating beacon.
  const mx = E.x + 10.5, mz = E.z - 3.6;
  b.within(T(mx, E.y, mz), () => {
    b.beam('paint', [0, -0.3, 0], [0, -0.3, 2.4], 2.2, 0.3, '#33524f'); b.cyl('wood', 1.7, 1.7, 0.14, 0, 0, 0, '#8f6c4b', 24); b.beam('paint', [0, -0.3, 0], [-5, -6.5, 1.6], 0.4, 0.4, '#33524f');
    for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.785, p = (y, r) => [Math.cos(a) * r, y, Math.sin(a) * r], n = ((i + 1) / 4) * TAU + 0.785, q = (y, r) => [Math.cos(n) * r, y, Math.sin(n) * r]; b.beam('paint', p(0, 1.25), p(11, 0.5), 0.13, 0.13, '#8c3427'); for (let j = 0; j < 6; j++) { const y0 = j * 1.83, y1 = y0 + 1.83, r0 = lerp(1.25, 0.5, y0 / 11), r1 = lerp(1.25, 0.5, y1 / 11); b.rod('iron', p(y0, r0), q(y1, r1), 0.035, PAL.iron, 5); b.rod('iron', q(y0, r0), p(y1, r1), 0.035, PAL.iron, 5); b.rod('iron', p(y1, r1), q(y1, r1), 0.04, PAL.iron, 5); } }
    for (let i = 0; i < 64; i++) { const a = i * 0.34, y = 0.12 + i * 0.168; b.box('iron', 0.62, 0.04, 0.22, Math.cos(a) * 1.65, y, Math.sin(a) * 1.65, '#5c6168', { ry: -a }); if (i % 2 === 0) b.rod('iron', [Math.cos(a) * 1.92, y, Math.sin(a) * 1.92], [Math.cos(a) * 1.92, y + 0.6, Math.sin(a) * 1.92], 0.014, PAL.iron, 4); }
    b.add('brass', tube(Array.from({ length: 64 }, (_, i) => [Math.cos(i * 0.34) * 1.92, 0.72 + i * 0.168, Math.sin(i * 0.34) * 1.92]), 0.026, 5), T(), PAL.brass);
    b.cyl('wood', 1.9, 1.9, 0.12, 0, 11, 0, '#8f6c4b', 24); k.railing(circlePts(1.8, 12).map(([x, z]) => [x, 11.06, z]), { h: 0.6, gap: 0.3, closed: true });
    b.cyl('paint', 0.55, 0.55, 1.4, 0, 11.75, 0, PAL.cream, 16); k.turret(0.62, 12.45, 1.0, { sides: 10, ogee: 1 });
  });
  // The pier and mast are one selectable object; the rest of the docks batch separately.
  const harbour = b.build(mats, { name: 'harbour' }); root.add(harbour);
  b = new Batch(); k = new Kit(ctx, b, rng);
  // Harbour office.
  b.within(T(E.x - 3.5, E.y - 0.35, E.z + 4.2, 0, -0.4), () => {
    b.box('plaster', 2.6, 1.6, 2.0, 0, 0.8, 0, PAL.walls[4]); b.box('stone', 2.8, 0.9, 2.2, 0, -0.2, 0, PAL.stone); for (const s of [0, UP, Math.PI, -UP]) b.within(T(0, 0.55, 0, 0, s), () => k.window(T(s % Math.PI ? 0.4 : 0.6, 0, s % Math.PI ? 1.305 : 1.005), 0.6, 0.65, { frame: PAL.trim, data: [0.05, 0] })); k.door(T(-0.5, 0.26, 1.0), 0.46, 0.95, { color: PAL.navy });
    k.hip(2.6, 2.0, 1.62, 0.8, PAL.teal); k.flag(0, 2.4, 0, { color: PAL.cloth[0], w: 1.2, h: 0.65, pole: 1.8 });
  });
  for (let i = 0; i < 9; i++) rng.chance(0.6) ? k.crate(E.x - 4 + rng.range(0, 14), E.y + (E.x - 4 > 0 ? 0.04 : 0), E.z - 1.2 + rng.range(-0.1, 0.1), rng.range(0.32, 0.5), rng.next()) : k.barrel(E.x + rng.range(-1, 13), E.y + 0.04, E.z - 1.15);
  ctx.beaconAt = [mx, E.y + 13.6, mz];

  /* Cable car from the west dock to the observatory isle. */
  const S = SITES.satellite, A = [W.x - 5.5, W.y + 5.2, W.z + 0.2], B = [S.x + 7.6, S.y + 4.6, S.z + 2.4];
  pier(W.x + 1.5, W.z, -UP, 7.4, 3.0, W.y);
  const pylon = (p, ry) => b.within(T(p[0], 0, p[2], 0, ry), () => {
    for (const s of [-1, 1]) { b.beam('paint', [s * 1.25, p[1] - 5.2, 0.7], [s * 0.95, p[1] + 0.3, 0], 0.18, 0.18, '#33524f'); b.beam('paint', [s * 1.25, p[1] - 5.2, -0.7], [s * 0.95, p[1] + 0.3, 0], 0.18, 0.18, '#33524f'); b.rod('iron', [s * 1.2, p[1] - 3, 0.4], [-s * 1.05, p[1] - 1, 0.1], 0.04, PAL.iron, 5); }
    b.beam('paint', [-1.5, p[1] + 0.3, 0], [1.5, p[1] + 0.3, 0], 0.26, 0.3, '#33524f'); k.turret(0.4, p[1] + 0.45, 0.8, { sides: 8 });
  });
  const ry = Math.atan2(B[0] - A[0], B[2] - A[2]);
  pylon(A, ry); pylon(B, ry);
  const side = [Math.cos(ry), 0, -Math.sin(ry)], cable = (o, t) => [lerp(A[0], B[0], t) + side[0] * o, lerp(A[1], B[1], t) - 4 * 1.6 * t * (1 - t) * 0.8, lerp(A[2], B[2], t) + side[2] * o];
  for (const o of [-1, 1]) b.add('iron', tube(Array.from({ length: 25 }, (_, i) => cable(o, i / 24)), 0.035, 5), T(), '#2f3238');
  root.add(b.build(mats, { name: 'docks' }));
  const cabs = [], wheels = [];
  for (const p of [A, B]) for (const o of [-1, 1]) { const q = new Batch(); q.add('brass', lathe([[0.1, -0.05], [0.5, -0.05], [0.56, -0.08], [0.5, 0], [0.56, 0.08], [0.5, 0.05], [0.1, 0.05], [0.1, -0.05]], 26), T(0, 0, 0, 0, 0, UP), PAL.brass); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; q.rod('iron', [0.07, Math.cos(a) * 0.15, Math.sin(a) * 0.15], [0.07, Math.cos(a) * 0.48, Math.sin(a) * 0.48], 0.03, PAL.iron, 5); } const h = new THREE.Group(), w = q.build(mats, { name: 'sheave' }); h.position.set(p[0] + side[0] * o, p[1] - 0.48, p[2] + side[2] * o); h.rotation.y = ry; h.add(w); root.add(h); wheels.push({ w, o }); }
  for (const o of [-1, 1]) {
    const q = new Batch(), kk = new Kit(ctx, q, rng); kk.lampAt = () => {};
    q.add('paint', lathe([[0, -1.6], [0.5, -1.55], [0.72, -1.2], [0.72, -0.95]], 18, { crease: 0.9 }), T(0, -0.75, 0), o > 0 ? '#a8402f' : PAL.teal); q.add('window', lathe([[0.69, -0.95], [0.69, -0.3]], 18), T(0, -0.75, 0), '#fff', [0.05, 0]); for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; q.rod('brass', [Math.cos(a) * 0.71, -1.7, Math.sin(a) * 0.71], [Math.cos(a) * 0.71, -1.05, Math.sin(a) * 0.71], 0.03, PAL.brass, 5); }
    q.add('verdigris', lathe([[0.86, -0.34], [0.8, -0.24], [0.4, 0.04], [0.08, 0.16], [0, 0.16]], 18, { crease: 0.9 }), T(0, -0.75, 0), PAL.verdigris); q.rod('iron', [0, -0.6, 0], [0, 0, 0], 0.04, PAL.iron, 6); q.box('iron', 0.1, 0.12, 0.6, 0, 0.04, 0, PAL.iron);
    const c = q.build(mats, { name: 'cablecar' }); c.rotation.y = ry; root.add(c); cabs.push({ c, o });
  }
  let t = 0.1, last = 0, travelled = 0;
  ctx.onUpdate((dt, s) => {
    t = (t + dt / 64) % 2;
    const f = t < 1 ? t : 2 - t, e = smoothstep(0.06, 0.94, f);
    travelled += (e - last) * 36; last = e;
    for (const { c, o } of cabs) { const q = cable(o, o > 0 ? e : 1 - e); c.position.set(q[0], q[1], q[2]); c.rotation.z = Math.sin(s.time * 1.3 + o) * 0.02 * (1 + s.windSpeed); }
    for (const w of wheels) w.w.rotation.x = (travelled / 0.5) * w.o;
  });
  // Rotating harbour beacon.
  const beacon = new THREE.Group(), bq = new Batch(); bq.add('glow', sphere(0.17, 10, 7), T(), '#ffd08a'); bq.add('brass', lathe([[0.3, -0.2], [0.34, 0], [0.3, 0.2]], 12, { start: 0.4, length: 4.2 }), T(), PAL.brass); beacon.add(bq.build(mats, { name: 'beacon' })); beacon.position.set(...ctx.beaconAt); beacon.position.y += 0.55; root.add(beacon);
  ctx.onUpdate((dt, s) => { beacon.rotation.y = s.time * 0.9; });
  ctx.select({ id: 'dock', title: 'Harbour Mast', kicker: 'East pier', objects: [harbour, beacon], text: 'The pier is built a hand’s width short on purpose. Passengers step across the gap, and the city counts that step as the start of every journey.', facts: () => [['Next arrival', ctx.ships[0].st.docked ? 'The Halcyon, moored' : 'The Halcyon, inbound']], proxy: [{ c: [mx, E.y + 6, mz], s: [4, 14, 4] }, { c: [E.x + 6.5, E.y + 0.2, E.z], s: [17, 1.4, 3.4] }], view: { target: [E.x + 8, E.y + 4, E.z], yaw: 0.6, pitch: 0.14, dist: 34 } });
}

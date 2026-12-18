import * as THREE from 'three';
import { extrude, circlePts, cyl, lathe, MeshBuilder, T, box } from './primitives.js';
import { involuteOutline } from './gearProfile.js';

const sector = (r0, r1, a0, a1, n = 8) => [...circlePts(r1, n, 0, 0, a0, a1), ...circlePts(r0, n, 0, 0, a0, a1).reverse()];

/**
 * Adds a complete spur gear (teeth, rim, spokes, hub, keyway, bolts) to a batch.
 * The gear axis is local +Z and tooth 0 points along local +X.
 */
export function addGear(batch, key, { N, m, width, bore = 0.35, spokes = 6, color = 0xffffff, hubKey = 'iron', hubColor = 0x5a5f66, rimKey = key, m4 = new THREE.Matrix4() }) {
  const { pts, rf, rp } = involuteOutline(N, m);
  const add = (k, g, mm, c) => batch.add(k, g, m4.clone().multiply(mm), c);
  const rimIn = rf - Math.max(0.22, m * 1.6), hub = Math.max(bore * 1.9, rp * 0.16);
  const holes = [circlePts(bore, 14).reverse()];
  const pierced = rimIn - hub > 0.45;
  if (pierced) {
    const half = Math.min(0.32, 0.5 / spokes + 0.06);
    for (let k = 0; k < spokes; k++) {
      const a = (k / spokes) * Math.PI * 2, b = ((k + 1) / spokes) * Math.PI * 2;
      const gapO = (half * rp * 0.28) / rimIn + 0.05, gapI = (half * rp * 0.36) / (hub * 1.12);
      const n = 8, o = circlePts(rimIn, n, 0, 0, a + gapO, b - gapO), i = circlePts(hub * 1.12, n, 0, 0, a + Math.min(gapI, 0.42), b - Math.min(gapI, 0.42));
      holes.push([...o, ...i.reverse()].reverse());
    }
  }
  add(key, extrude(pts, width, holes), new THREE.Matrix4(), color);
  // Raised hub on both faces, rim bead, spoke ribs and hub bolts.
  const up = T(0, 0, 0, Math.PI / 2);
  add(hubKey, cyl(hub, hub, width * 1.7, 20, 0.05), up, hubColor);
  add(hubKey, cyl(bore * 1.35, bore * 1.35, width * 2.3, 14, 0.04), up, hubColor);
  if (pierced) {
    const bead = (r, w) => lathe([[r - w, width / 2], [r - w, width / 2 + 0.07], [r, width / 2 + 0.07], [r, width / 2]], Math.min(72, N * 2));
    for (const s of [0, Math.PI]) add(rimKey, bead(rimIn + m * 0.5, Math.max(0.14, m * 0.7)), T(0, 0, 0, Math.PI / 2 + s), color);
    for (let k = 0; k < spokes; k++) {
      const a = (k / spokes) * Math.PI * 2, L = rimIn - hub * 0.9, c = hub * 0.9 + L / 2;
      add(rimKey, box(+L.toFixed(3), 0.11, width * 1.22, 0.02), T(Math.cos(a) * c, Math.sin(a) * c, 0, 0, 0, a), color);
    }
  }
  const nb = pierced ? spokes : 4;
  for (let k = 0; k < nb; k++) {
    const a = ((k + 0.5) / nb) * Math.PI * 2, r = hub * 0.76;
    for (const s of [-1, 1]) add('brass', cyl(0.055, 0.055, 0.1, 6), T(Math.cos(a) * r, Math.sin(a) * r, s * (width * 0.85 + 0.03), Math.PI / 2), 0xd9b36a);
  }
}

/**
 * Straight bevel gear. Teeth are a trapezoidal rack profile wrapped on the pitch cone and
 * scaled towards the cone apex, which lies at z = dir * r / tan(delta) on the gear axis.
 */
export function bevelGeometry({ N, m, mateN, face = 1.1, dir = 1, bore = 0.35 }) {
  const r = (N * m) / 2, delta = Math.atan2(N, mateN), apex = r / Math.tan(delta);
  const L = r / Math.sin(delta), k = 1 - face / L; // scale at the small end
  const cd = Math.cos(delta), sd = Math.sin(delta);
  const prof = []; // [angle, addendum]
  const half = (a) => (Math.PI * m * 0.25 * 0.93 - a * Math.tan((20 * Math.PI) / 180)) / (r + a * cd);
  for (let i = 0; i < N; i++) {
    const c = (i / N) * Math.PI * 2;
    for (const [s, a] of [[-1, -1.2 * m], [-1, 0], [-1, m], [1, m], [1, 0], [1, -1.2 * m]]) prof.push([c + s * half(a), a]);
  }
  const P = (q, s) => { const [t, a] = prof[q % prof.length], rr = (r + a * cd) * s; return [rr * Math.cos(t), rr * Math.sin(t), dir * (apex + (a * sd - apex) * s)]; };
  const B = new MeshBuilder(), n = prof.length;
  const ring = (q, s, shrink, dz) => { const t = prof[q % n][0], rr = (r - 1.2 * m * cd) * s * shrink; return [rr * Math.cos(t), rr * Math.sin(t), dir * (apex + (-1.2 * m * sd - apex) * s) + dir * dz]; };
  const back = (q) => ring(q, 1, 0.94, -m * 2.2), web = (q) => ring(q, k, 0.97, -m * 0.6);
  for (let q = 0; q < n; q++) {
    const a = P(q, 1), b = P(q + 1, 1), c = P(q + 1, k), d = P(q, k), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    // Outline runs counter-clockwise, so the outward side is fixed by orientation, not by position.
    const radial = dir > 0 ? 1 : -1;
    nn = nn.map((x) => x * radial);
    B.quad(a, b, c, d, nn);
    B.quad(a, b, back(q + 1), back(q), [mx, my, -dir * 0.5]);
    B.quad(d, c, web(q + 1), web(q), [0, 0, dir]);
    const ci = [0, 0, web(q)[2] - dir * m * 1.1], co = [bore * Math.cos(prof[q][0]), bore * Math.sin(prof[q][0]), ci[2]], cp = [bore * Math.cos(prof[(q + 1) % n][0]), bore * Math.sin(prof[(q + 1) % n][0]), ci[2]];
    B.quad(web(q), web(q + 1), cp, co, [0, 0, dir]);
    const bz = back(q)[2], e = [bore * Math.cos(prof[q][0]), bore * Math.sin(prof[q][0]), bz], f = [bore * Math.cos(prof[(q + 1) % n][0]), bore * Math.sin(prof[(q + 1) % n][0]), bz];
    B.quad(back(q), back(q + 1), f, e, [0, 0, -dir]);
  }
  return { geo: B.build(), r, apex };
}

/** Twisted propeller / turbine blades around local +Y. */
export function bladeGeometry({ r0, r1, chord0, chord1, pitch0, pitch1, thick = 0.07, sweep = 0.2, n = 10 }) {
  const B = new MeshBuilder();
  const ring = (t) => {
    const r = r0 + (r1 - r0) * t, c = chord0 + (chord1 - chord0) * t * t + Math.sin(t * Math.PI) * chord0 * 0.22, a = pitch0 + (pitch1 - pitch0) * t;
    const prof = [[-0.5, 0], [-0.25, 0.55], [0.1, 0.5], [0.5, 0], [0.1, -0.3], [-0.25, -0.35]];
    const th = thick * (1 - 0.65 * t) * 2, tip = t > 0.95 ? 0.6 : 1;
    return prof.map(([u, v]) => {
      const x = u * c * tip + sweep * t * t, y = v * th;
      return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), r];
    });
  };
  let prev = ring(0);
  for (let i = 1; i <= n; i++) {
    const cur = ring(i / n), cx = prev.reduce((s, p) => s + p[0], 0) / 6, cy = prev.reduce((s, p) => s + p[1], 0) / 6;
    for (let k = 0; k < 6; k++) { const j = (k + 1) % 6; B.quad(prev[k], prev[j], cur[j], cur[k], [(prev[k][0] + prev[j][0]) / 2 - cx, (prev[k][1] + prev[j][1]) / 2 - cy, 0]); }
    prev = cur;
  }
  for (let k = 1; k < 5; k++) B.tri(prev[0], prev[k], prev[k + 1], [0, 0, 1]);
  return B.build();
}
export { sector };

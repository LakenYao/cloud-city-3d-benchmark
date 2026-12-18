import * as THREE from 'three';
import { Batch } from '../geometry/Batch.js';
import { Kit, PAL } from './Kit.js';
import { T, box, cyl, extrude, archPts, lathe, tube, torus, MeshBuilder, circlePts, ribbon, sphere } from '../geometry/primitives.js';
import { Layout, SITES } from './Layout.js';
import { TAU, lerp, smoothstep } from '../core/math.js';

const TRADES = ['baker', 'clock', 'fish', 'tailor', 'tea', 'book', 'smith', 'map'];

/** A dwelling or shop. Every dimension and ornament is drawn from the seeded stream. */
function house(k, s) {
  const { b, rng } = k, { w, d, floors, district } = s;
  const wall = new THREE.Color(rng.pick(PAL.walls)), roof = s.roofColor, timbered = s.timbered, trim = rng.chance(0.7) ? PAL.trim : PAL.timber;
  const shutter = rng.chance(0.5) ? rng.pick([PAL.teal, PAL.green, PAL.red, PAL.navy, '#8a6a3a']) : null;
  const base = s.drop + 0.25;
  b.box('stone', w + 0.16, base + 0.3, d + 0.16, 0, 0.3 - (base + 0.3) / 2 + 0.0, 0, PAL.stone, { b: 0.03 });
  let y = 0.3;
  const shop = s.shop;
  for (let f = 0; f < floors; f++) {
    const fh = f === 0 ? 1.45 : 1.25, jet = timbered ? f * 0.12 : 0, W = w + jet * 2, D = d + jet * 2;
    const key = f === 0 && s.groundKey ? s.groundKey : 'plaster', col = key === 'plaster' ? wall : key === 'brick' ? PAL.brick : PAL.stone;
    b.box(key, W, fh, D, 0, y + fh / 2, 0, col);
    if (f > 0) b.box(timbered ? 'wood' : 'stone', W + 0.08, 0.1, D + 0.08, 0, y, 0, timbered ? PAL.timber : PAL.stone);
    if (timbered && f > 0) {
      for (const [len, off, ry] of [[W, D / 2, 0], [W, D / 2, Math.PI], [D, W / 2, Math.PI / 2], [D, W / 2, -Math.PI / 2]]) b.within(T(0, y, 0, 0, ry), () => {
        const n = Math.max(2, Math.round(len / 0.95));
        for (let i = 0; i <= n; i++) b.box('wood', 0.085, fh, 0.05, lerp(-len / 2 + 0.04, len / 2 - 0.04, i / n), fh / 2, off + 0.005, PAL.timber);
        b.box('wood', len, 0.08, 0.05, 0, fh * 0.38, off + 0.005, PAL.timber);
        b.beam('wood', [-len / 2 + 0.06, 0.05, off + 0.004], [-len / 2 + len / n - 0.04, fh * 0.36, off + 0.004], 0.07, 0.045, PAL.timber);
        b.beam('wood', [len / 2 - 0.06, 0.05, off + 0.004], [len / 2 - len / n + 0.04, fh * 0.36, off + 0.004], 0.07, 0.045, PAL.timber);
      });
      for (let i = 0; i <= 4; i++) for (const z of [-1, 1]) b.box('wood', 0.07, 0.1, 0.16, lerp(-W / 2 + 0.1, W / 2 - 0.1, i / 4), y - 0.08, z * (D / 2 - 0.02), PAL.timberDark);
    } else for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let q = 0; q < 5; q++) b.box('stone', q % 2 ? 0.16 : 0.24, 0.2, q % 2 ? 0.24 : 0.16, sx * (W / 2 - 0.06), y + 0.12 + (q * fh) / 5, sz * (D / 2 - 0.06), PAL.stone);

    // Front, back and sides.
    const bays = Math.max(1, Math.floor(W / 1.05)), wH = f === 0 ? 0.66 : 0.6;
    for (let side = 0; side < 4; side++) {
      const len = side % 2 ? D : W, off = side % 2 ? W / 2 : D / 2, n = side % 2 ? Math.max(1, Math.floor(D / 1.3)) : bays;
      b.within(T(0, y, 0, 0, (side * Math.PI) / 2), () => {
        if (side === 0 && f === 0) {
          const dx = shop ? -w / 2 + 0.5 : rng.pick([-1, 0, 1]) * (w / 2 - 0.55) * (w > 2.4 ? 1 : 0.4);
          k.door(T(dx, 0, off), 0.48, 0.98, { color: rng.pick([PAL.green, PAL.navy, PAL.red, PAL.teal, '#6b4a30']), arched: rng.chance(0.65), steps: 2 });
          if (shop) {
            const ww = w - 1.25;
            k.window(T(0.42, 0.28, off), ww, 0.78, { cols: Math.max(3, Math.round(ww / 0.35)), rows: 2, frame: s.accent, sill: false, data: [rng.range(0.02, 0.4), 0] });
            b.box('paint', ww + 0.3, 0.3, 0.08, 0.42, 0.06, off + 0.04, s.accent, { b: 0.02 });
            b.box('paint', w * 0.96, 0.2, 0.1, 0, 1.2, off + 0.06, s.accent, { b: 0.02 });
            for (let i = 0; i < 7; i++) b.box('brass', 0.07, rng.range(0.05, 0.1), 0.02, 0.1 + i * 0.12 - w * 0.12, 1.2, off + 0.115, PAL.brass);
            k.awning(T(0.42, 1.12, off + 0.05), ww + 0.25, 0.65, s.cloth);
            k.sign(T(w / 2 - 0.06, 1.45, off), s.trade);
          } else for (let i = 0; i < n; i++) { const x = lerp(-len / 2, len / 2, (i + 0.5) / n); if (Math.abs(x - dx) > 0.75) k.window(T(x, 0.42, off), 0.46, wH, { frame: trim, shutters: shutter, box: rng.chance(0.35), arched: s.arched }); }
          return;
        }
        for (let i = 0; i < n; i++) {
          if (side !== 0 && rng.chance(0.28)) continue;
          const x = lerp(-len / 2, len / 2, (i + 0.5) / n);
          k.window(T(x, f === 0 ? 0.42 : 0.4, off), 0.44, wH, { frame: trim, shutters: side === 0 || rng.chance(0.4) ? shutter : null, box: side === 0 && f > 0 && rng.chance(0.4), arched: s.arched && f === floors - 1 });
        }
        if (side === 0 && f === 1 && s.balcony) {
          const bw = Math.min(W * 0.7, 1.9);
          b.box('wood', bw, 0.07, 0.6, 0, 0.12, off + 0.3, PAL.timber);
          for (const e of [-1, 1]) b.beam('wood', [e * bw * 0.4, -0.34, off], [e * bw * 0.4, 0.08, off + 0.52], 0.07, 0.07, PAL.timberDark);
          k.railing([[-bw / 2, 0.15, off], [-bw / 2, 0.15, off + 0.58], [bw / 2, 0.15, off + 0.58], [bw / 2, 0.15, off]], { h: 0.4, gap: 0.14 });
        }
      });
    }
    y += fh;
  }
  const jet = timbered ? (floors - 1) * 0.12 : 0, W = w + jet * 2, D = d + jet * 2;
  b.box('stone', W + 0.14, 0.09, D + 0.14, 0, y, 0, trim === PAL.timber ? PAL.stone : PAL.trim);
  let top;
  if (s.roof === 'hip') top = k.hip(W, D, y + 0.05, s.pitch * 0.85, roof);
  else if (s.roof === 'mansard') {
    const hh = 1.15, m = new MeshBuilder(), i = 0.42, a = [W / 2 + 0.16, D / 2 + 0.16], c = [W / 2 - i, D / 2 - i], y0 = y + 0.05, y1 = y0 + hh;
    for (let q = 0; q < 4; q++) {
      const [p, r] = [[[-a[0], a[1]], [a[0], a[1]], [c[0], c[1]], [-c[0], c[1]]], [[a[0], a[1]], [a[0], -a[1]], [c[0], -c[1]], [c[0], c[1]]]][q % 2].map((v) => (q > 1 ? [-v[0], -v[1]] : v)).reduce((s0, v, j) => { s0[j < 2 ? 0 : 1].push(v); return s0; }, [[], []]);
      const P = [[p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [r[0][0], y1, r[0][1]], [r[1][0], y1, r[1][1]]];
      m.quad(P[0], P[1], P[2], P[3], [P[0][0] + P[1][0], 1, P[0][2] + P[1][2]]);
      k.tiles(P[0], P[1], P[3], P[2], roof);
    }
    b.add('tile', m.build(), T(), new THREE.Color(roof).multiplyScalar(0.6));
    b.box('verdigris', 2 * c[0] + 0.12, 0.1, 2 * c[1] + 0.12, 0, y1 + 0.03, 0, PAL.verdigris);
    top = k.hip(2 * c[0], 2 * c[1], y1 + 0.06, 0.45, PAL.slate, { over: 0.02 });
    for (const x of W > 2.6 ? [-W / 4, W / 4] : [0]) for (const sz of [0, Math.PI]) b.within(T(0, 0, 0, 0, sz), () => dormer(k, x, y0 + 0.15, D / 2 - 0.02, roof, wall));
  } else {
    top = k.gable(W, D, y + 0.05, s.pitch, roof, { wall, wallKey: timbered ? 'plaster' : s.groundKey === 'brick' ? 'brick' : 'plaster' });
    for (const e of [-1, 1]) {
      const h = (D / 2) * s.pitch;
      if (h > 1) k.window(T(e * W / 2, y + h * 0.28, 0, 0, (e * Math.PI) / 2), 0.36, Math.min(0.5, h * 0.35), { frame: trim, arched: true, sill: false });
      if (timbered) for (const z of [-0.22, 0.22]) b.beam('wood', [e * (W / 2 + 0.01), y + 0.08, z * D], [e * (W / 2 + 0.01), y + h * 0.5, z * D], 0.07, 0.05, PAL.timber);
    }
    if (s.dormer) dormer(k, rng.range(-W / 5, W / 5), y + 0.12, D / 2 - 0.35, roof, wall);
  }
  const n = rng.chance(0.4) ? 2 : 1;
  for (let i = 0; i < n; i++) k.chimney((i ? -1 : 1) * W * rng.range(0.25, 0.38), y + 0.3, -D * 0.2, top - y + rng.range(0.1, 0.4), { smoke: rng.chance(0.6) });
  if (rng.chance(0.2)) { const x = -W * 0.1; b.rod('iron', [x, top, 0], [x, top + 1.1, 0], 0.016, PAL.iron, 5); for (let i = 0; i < 3; i++) b.rod('brass', [x - 0.25 + i * 0.05, top + 0.65 + i * 0.16, 0], [x + 0.25 - i * 0.05, top + 0.65 + i * 0.16, 0], 0.01, PAL.brass, 4); }
  if (s.turret) b.within(T(w / 2, 0, d / 2), () => {
    const r = 0.62, h = y + 0.5;
    b.cyl('plaster', r, r, h, 0, h / 2, 0, wall, 14); b.cyl('stone', r + 0.07, r + 0.07, 0.12, 0, h, 0, PAL.stone, 14); b.cyl('stone', r + 0.06, r + 0.06, 0.5 + base, 0, 0.25 - base / 2, 0, PAL.stone, 14);
    for (let i = 0; i < 4; i++) k.window(T(Math.sin(i * 0.9 - 0.9) * (r - 0.01), 1.0 + (i % 2) * 1.2, Math.cos(i * 0.9 - 0.9) * (r - 0.01), 0, i * 0.9 - 0.9), 0.26, 0.55, { arched: true, frame: trim, cols: 1 });
    k.turret(r, h + 0.06, 1.9, { color: roof === PAL.slate ? PAL.slate : PAL.verdigris, ogee: rng.chance(0.5) ? 1 : 0 });
  });
  // Lived-in clutter beside the walls.
  if (rng.chance(0.55)) k.barrel(w / 2 + 0.28, 0.02, d * 0.2, 0.42);
  if (rng.chance(0.45)) k.crate(-w / 2 - 0.32, 0, d * rng.range(-0.3, 0.2), rng.range(0.26, 0.4), rng.next());
  if (rng.chance(0.35)) k.bench(rng.range(-0.2, 0.5), 0.02, d / 2 + 0.36, 0);
  if (district === 'old' && rng.chance(0.4)) k.pipeRun([[w / 2 + 0.06, 0.1, -d * 0.35], [w / 2 + 0.06, y, -d * 0.35]], 0.03);
}

function dormer(k, x, y, z, roof, wall) {
  k.b.within(T(x, y, z), () => {
    k.b.box('plaster', 0.62, 0.7, 0.8, 0, 0.35, -0.22, wall);
    k.window(T(0, 0.16, 0.18), 0.34, 0.42, { sill: false, arched: false });
    k.b.within(T(0, 0.7, -0.22, 0, Math.PI / 2), () => k.gable(0.8, 0.62, 0, 0.9, roof, { over: 0.1, tile: true, wall }));
  });
}

/** Industrial sheds: saw-tooth glazing, riveted stacks, gantries. */
function workshop(k, s) {
  const { b, rng } = k, { w, d } = s, h = 2.3;
  b.box('stone', w + 0.2, s.drop + 0.6, d + 0.2, 0, 0.3 - (s.drop + 0.6) / 2, 0, PAL.stoneDark, { b: 0.03 });
  b.box('brick', w, h, d, 0, 0.3 + h / 2, 0, s.i % 2 ? '#8e4f3b' : '#9a6248');
  for (let i = 0; i <= Math.round(w / 1.3); i++) for (const e of [-1, 1]) b.box('brick', 0.22, h + 0.1, 0.14, lerp(-w / 2 + 0.1, w / 2 - 0.1, i / Math.round(w / 1.3)), 0.3 + h / 2, e * (d / 2 + 0.05), PAL.brick);
  b.box('stone', w + 0.2, 0.12, d + 0.2, 0, 0.3 + h, 0, PAL.stone);
  const n = Math.max(2, Math.round(w / 1.5)), sw = w / n;
  for (let i = 0; i < n; i++) {
    const x0 = -w / 2 + i * sw, y0 = h + 0.36, m = new MeshBuilder(), A = [x0, y0, d / 2], B = [x0, y0 + 0.95, d / 2], C = [x0 + sw, y0, d / 2], z = (p) => [p[0], p[1], -d / 2];
    m.tri(A, C, B, [0, 0, 1]).tri(z(A), z(C), z(B), [0, 0, -1]).quad(B, C, z(C), z(B), [1, 1, 0]);
    b.add('brick', m.build(), T(), '#8e4f3b');
    k.tiles([x0 + sw + 0.02, y0 + 0.02, d / 2 + 0.06], [x0 + sw + 0.02, y0 + 0.02, -d / 2 - 0.06], [x0, y0 + 0.97, d / 2 + 0.06], [x0, y0 + 0.97, -d / 2 - 0.06], PAL.slate, { size: 0.3 });
    b.add('window', box(0.02, 0.8, d * 0.94), T(x0 - 0.01, y0 + 0.47, 0), '#fff', [rng.range(0.02, 0.35), 0]);
    for (let q = 0; q <= 5; q++) b.box('iron', 0.05, 0.92, 0.05, x0 - 0.02, y0 + 0.47, lerp(-d / 2 + 0.05, d / 2 - 0.05, q / 5), PAL.iron);
    b.box('iron', 0.05, 0.05, d, x0 - 0.02, y0 + 0.93, 0, PAL.iron);
  }
  // Big sliding door, arched windows, warm interior glow.
  b.box('wood', 1.3, 1.6, 0.08, 0, 0.3 + 0.8, d / 2 + 0.06, PAL.green); b.data = [0, 0];
  for (const e of [-1, 1]) b.beam('wood', [e * 0.6, 0.35, d / 2 + 0.12], [-e * 0.6, 1.85, d / 2 + 0.12], 0.09, 0.04, '#2f5240');
  b.rod('iron', [-1.1, 1.98, d / 2 + 0.12], [1.5, 1.98, d / 2 + 0.12], 0.025, PAL.iron, 5);
  for (const ry of [0, Math.PI]) for (const x of [-w / 2 + 0.75, w / 2 - 0.75]) k.window(T(ry ? -x : x, 0.95, (ry ? -1 : 1) * (d / 2 + 0.005), 0, ry), 0.7, 1.15, { arched: true, cols: 3, rows: 3, frame: PAL.iron, key: 'iron', data: [rng.range(0.02, 0.3), 0] });
  const cx = w / 2 - 0.5, cz = -d / 2 - 0.45, H = rng.range(5, 6.6);
  b.add('brick', lathe([[0.52, -s.drop - 0.2], [0.5, 0.5], [0.42, 0.7], [0.29, H], [0.36, H + 0.08], [0.36, H + 0.24], [0.22, H + 0.26], [0.2, H - 0.6]], 14), T(cx, 0, cz), '#9b5a44');
  for (let i = 1; i < 5; i++) b.add('iron', torus(lerp(0.42, 0.3, i / 5), 0.025, 18, 5), T(cx, 0.7 + (i * (H - 1)) / 5, cz), PAL.iron);
  const p = k.world(cx, H + 0.3, cz); k.ctx.smoke.push({ x: p.x, y: p.y, z: p.z, n: 18, vy: 1.1, life: 8, s0: 0.2, s1: 1.7, alpha: 0.38, color: [0.62, 0.6, 0.62], wind: 0.8 });
  k.pipeRun([[-w / 2 - 0.12, 0.5, d * 0.3], [-w / 2 - 0.12, 2.9, d * 0.3], [-w / 2 - 0.12, 2.9, -d * 0.35], [-w / 2 - 0.12, 0.4, -d * 0.35]], 0.06);
  if (s.tank) k.waterTank(-w / 2 - 1.0, -0.1, -d * 0.1, 0.62, 1.0, 1.5);
  for (let i = 0; i < 4; i++) rng.chance(0.5) ? k.barrel(w / 2 + 0.35 + (i % 2) * 0.35, 0, -0.5 + i * 0.4) : k.crate(w / 2 + 0.4, 0, -0.5 + i * 0.5, 0.38, rng.next());
  k.wallLantern(T(0.95, 1.6, d / 2));
}

export function buildTown(ctx) {
  const { layout, root, mats } = ctx;
  const rng = ctx.rng.fork('town');
  const districts = new Map();
  const batchFor = (x, z) => { const key = `${x < -10 ? 'w' : x > 18 ? 'e' : 'c'}${z < 0 ? 'n' : 's'}`; if (!districts.has(key)) districts.set(key, new Batch()); return districts.get(key); };
  const occ = ctx.occupied;
  const clear = (x, z, r) => {
    if (!layout.inside(x, z, r + 1.2) || layout.riverDistance(x, z) < r + 0.35 || layout.lakeQ(x, z) < 1.12 + r * 0.06 || layout.railDistance(x, z) < r + 1.5) return false;
    if (Math.hypot(x, z) < 12.2 + r || Math.hypot(x - 57, z + 7) < 4.5 + r || Math.hypot(x + 56, z - 7) < 4 + r) return false;
    for (const b of layout.bridges) if (Math.hypot(x - (b.ax + b.bx) / 2, z - (b.az + b.bz) / 2) < r + 2.4) return false;
    for (const o of occ) if (Math.hypot(x - o.x, z - o.z) < o.r + r) return false;
    return true;
  };
  ctx.clearSite = clear;
  for (const q of [SITES.blossom, SITES.millA, SITES.millB, SITES.millC, SITES.cistern]) occ.push({ x: q.x, z: q.z, r: q.r + 0.4 });
  occ.push({ x: SITES.lift.x, z: SITES.lift.z, r: 2.4 });

  let count = 0;
  ctx.houses = [];
  for (const st of layout.streets) {
    const industrial = st.name === 'Works Lane' || st.name === 'Foundry Cut', old = /Old|Kiln|Gantry|Mill/.test(st.name);
    for (const side of [-1, 1]) {
      let s = 1.2 + rng.range(0, 1);
      while (s < st.path.length - 1) {
        const w = industrial ? rng.range(3.6, 4.8) : rng.range(2.1, 3.3), d = industrial ? rng.range(2.7, 3.2) : rng.range(2.0, 2.6);
        const p = st.path.at(s + w / 2), t = st.path.tangent(s + w / 2), l = Math.hypot(t[0], t[2]), nx = (-t[2] / l) * side, nz = (t[0] / l) * side;
        const off = st.w + d / 2 + rng.range(0.5, 0.9), x = p[0] + nx * off, z = p[2] + nz * off, r = Math.hypot(w, d) / 2 * 0.84;
        const c = Math.atan2(-nx, -nz), hs = [];
        let ok = clear(x, z, r);
        if (ok) for (const a of [-1, 1]) for (const e of [-1, 1]) { const lx = (a * w) / 2, lz = (e * d) / 2, gx = x + Math.cos(c) * lx + Math.sin(c) * lz, gz = z - Math.sin(c) * lx + Math.cos(c) * lz; hs.push(layout.groundAt(gx, gz)); if (layout.streetDistance(gx, gz) < st.w * 0.85) ok = false; }
        const lo = Math.min(...hs), hi = Math.max(...hs);
        if (!ok || hi - lo > 2.2 || (!industrial && rng.chance(0.06))) { s += 0.7; continue; }
        const y = lerp(lo, hi, 0.72), b = batchFor(x, z), k = new Kit(ctx, b, rng.fork('h' + count));
        b.within(T(x, y, z, 0, c), () => {
          const R = k.rng;
          const spec = { w, d, drop: y - lo + 0.5, i: count, district: industrial ? 'works' : old ? 'old' : 'town' };
          if (industrial) workshop(k, { ...spec, tank: R.chance(0.45) });
          else house(k, {
            ...spec, floors: R.next() < (Math.hypot(x, z) < 34 ? 0.62 : 0.35) ? 3 : R.chance(0.85) ? 2 : 1, timbered: R.chance(old ? 0.75 : 0.35), shop: R.chance(/Lantern|Harbour|Gantry/.test(st.name) ? 0.6 : 0.2), accent: R.pick([PAL.green, PAL.navy, PAL.red, PAL.teal, '#7a4a6a']), cloth: R.pick(PAL.cloth), trade: R.pick(TRADES),
            roof: R.pick(old ? ['gable', 'gable', 'gable', 'hip'] : ['gable', 'gable', 'hip', 'mansard']), pitch: R.range(1.0, 1.45), roofColor: R.chance(0.66) ? R.pick(PAL.roofs) : R.chance(0.42) ? PAL.teal : PAL.slate,
            groundKey: R.pick(['stone', 'brick', null, 'stone']), arched: R.chance(0.35), balcony: R.chance(0.35), dormer: R.chance(0.45), turret: R.chance(0.14),
          });
        });
        occ.push({ x, z, r: r + 0.15 });
        ctx.houses.push({ x: p[0], z: p[2], y: p[1] });
        count++;
        s += w + rng.range(0.25, 0.9);
      }
    }
  }
  ctx.houseCount = count;

  // Street furniture.
  for (const st of layout.streets) {
    const b = batchFor(...[st.path.at(st.path.length / 2)].map((p) => [p[0], p[2]])[0]), k = new Kit(ctx, b, rng.fork('f' + st.name));
    let side = 1;
    for (let s = 1.5; s < st.path.length - 0.5; s += 4.6) {
      const p = st.path.at(s), t = st.path.tangent(s), l = Math.hypot(t[0], t[2]), x = p[0] + (-t[2] / l) * side * (st.w + 0.12), z = p[2] + (t[0] / l) * side * (st.w + 0.12);
      if (layout.riverDistance(x, z) > 0.5 && layout.railDistance(x, z) > 1.6 && !occ.some((o) => Math.hypot(o.x - x, o.z - z) < o.r * 0.8)) k.streetLamp(x, layout.groundAt(x, z), z, Math.atan2((t[0] / l) * side, (t[2] / l) * side) * 1 + (side > 0 ? 0 : 0));
      side *= -1;
    }
  }

  const cb = new Batch(), ck = new Kit(ctx, cb, rng.fork('civic'));
  bridges(ctx, cb, ck);
  square(ctx, cb, ck);
  market(ctx, cb, ck);
  boats(ctx, cb, ck);
  fences(ctx, cb, ck);
  root.add(cb.build(mats, { name: 'civic' }));
  for (const [key, b] of districts) root.add(b.build(mats, { name: 'town-' + key }));
}

function bridges(ctx, b, k) {
  for (const br of ctx.layout.bridges) {
    const L = Math.hypot(br.bx - br.ax, br.bz - br.az), ry = Math.atan2(-(br.bz - br.az), br.bx - br.ax);
    b.within(T(br.ax, 0, br.az, 0, ry), () => {
      const n = 18, top = [], under = [];
      for (let i = 0; i <= n; i++) { const t = i / n; top.push([t * L, Layout.bridgeHeight(br, t)]); }
      const span = L - 2.4, y0 = Math.min(br.ay, br.by) - 1.2;
      for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI; under.push([L / 2 + Math.cos(a) * span / 2, y0 + Math.sin(a) * (Layout.bridgeHeight(br, 0.5) - y0 - 0.34)]); }
      b.add('stone', extrude([[0, y0 - 0.6], ...under.slice().reverse(), [L, y0 - 0.6], ...top.slice().reverse()], br.w * 2), T(), PAL.stone);
      for (const s of [-1, 1]) {
        for (let i = 0; i <= 14; i++) { const a = ((i + 0.0) / 14) * Math.PI, r = span / 2 + 0.1, ry2 = Layout.bridgeHeight(br, 0.5) - y0 - 0.26; b.box('stone', 0.2, 0.24, 0.1, L / 2 + Math.cos(a) * r, y0 + Math.sin(a) * ry2, s * (br.w + 0.02), PAL.stoneDark, { rz: a - Math.PI / 2 }); }
        k.balustrade([0, 0.25, 0.5, 0.75, 1].map((t) => [t * L, Layout.bridgeHeight(br, t), s * (br.w - 0.1)]), { h: 0.5 });
        for (const t of [0, 1]) { k.streetLamp(t * L, Layout.bridgeHeight(br, t) + 0.3, s * (br.w - 0.1), s > 0 ? Math.PI / 2 : -Math.PI / 2, 1.5); }
      }
    });
  }
}

/** Meridian Square: fountain-orrery, benches, planters and steps around the clock tower. */
function square(ctx, b, k) {
  const y = SITES.tower.y, { layout } = ctx;
  for (let i = 0; i < 12; i++) {
    const a = ((i + 0.5) / 12) * TAU, r = 10.2, x = Math.cos(a) * r, z = Math.sin(a) * r;
    k.streetLamp(x, y, z, -a + Math.PI, 2.2);
    if (i % 3 !== 1) k.bench(Math.cos(a + 0.16) * 9.9, y, Math.sin(a + 0.16) * 9.9, -(a + 0.16) - Math.PI / 2);
    b.within(T(Math.cos(a - 0.14) * 10.1, y, Math.sin(a - 0.14) * 10.1), () => {
      b.add('stone', lathe([[0.22, 0], [0.3, 0.08], [0.22, 0.14], [0.36, 0.42], [0.4, 0.46], [0.3, 0.46], [0, 0.38]], 12), T(), PAL.stone);
      for (let q = 0; q < 9; q++) b.ball('leaf', k.rng.range(0.1, 0.17), k.rng.gauss() * 0.18, 0.52 + k.rng.next() * 0.14, k.rng.gauss() * 0.18, k.rng.pick(['#6f8f35', '#e0a0a8', '#f1d9a0', '#86a24c']), 6);
    });
  }
  // Low wall with gaps where the streets enter.
  const gates = [[1.46], [2.94], [-0.15], [-1.43]].flat();
  const ring = [];
  let cur = [];
  for (let i = 0; i <= 96; i++) { const a = (i / 96) * TAU; const gap = gates.some((g) => Math.abs(Math.atan2(Math.sin(a - g), Math.cos(a - g))) < 0.2); if (gap) { if (cur.length > 1) ring.push(cur); cur = []; } else if (i % 3 === 0 || !cur.length) cur.push([Math.cos(a) * 11.3, y - 0.02, Math.sin(a) * 11.3]); }
  if (cur.length > 1) ring.push(cur);
  ring.forEach((p) => k.balustrade(p, { h: 0.55 }));
  // Astronomical fountain on the south side.
  b.within(T(-5.2, y, 7.2), () => {
    b.add('stone', lathe([[1.5, 0], [1.55, 0.1], [1.5, 0.42], [1.6, 0.48], [1.36, 0.48], [1.32, 0.12], [0, 0.12]], 28), T(), PAL.stone);
    b.add('stone', lathe([[0.3, 0.1], [0.34, 0.2], [0.16, 0.35], [0.13, 0.9], [0.24, 1.0], [0.72, 1.18], [0.76, 1.24], [0.6, 1.2], [0, 1.08]], 20), T(), PAL.stone);
    b.add('brass', sphere(0.2, 14, 9), T(0, 1.55, 0), PAL.brass);
    for (const [rx, rz, r] of [[0.4, 0.2, 0.46], [1.2, 0.5, 0.52], [0.2, 1.3, 0.58]]) b.add('brass', torus(r, 0.02, 32, 6), T(0, 1.55, 0, rx, 0, rz), PAL.brass);
    b.rod('brass', [0, 1.1, 0], [0, 2.25, 0], 0.02, PAL.brass, 6);
  });
  const p = k.world(-5.2, y + 1.2, 7.2);
  ctx.mist.push({ x: p.x, y: p.y, z: p.z, n: 8, vy: 0.5, life: 1.6, s0: 0.1, s1: 0.55, alpha: 0.18, sx: 0.4, color: [1, 1, 1], wind: 0.15 });
  ctx.fountain = { x: -5.2, y, z: 7.2 };
}

/** Market stalls on the river plaza. */
function market(ctx, b, k) {
  const { layout } = ctx, rng = k.rng, cx = 8.6, cz = 25.4;
  for (let i = 0; i < 7; i++) {
    const a = 0.15 + i * 0.5, x = cx - 3.4 + Math.cos(a) * 4.4, z = cz + 2 + Math.sin(a) * 2.9;
    if (layout.streetDistance(x, z) < 1.4 || ctx.occupied.some((o) => Math.hypot(o.x - x, o.z - z) < o.r + 0.8) || layout.riverDistance(x, z) < 1) continue;
    ctx.occupied.push({ x, z, r: 0.9 });
    b.within(T(x, layout.groundAt(x, z), z, 0, Math.atan2(5 - x, 27.2 - z)), () => {
      b.box('wood', 1.5, 0.08, 0.7, 0, 0.55, 0, PAL.timber); b.box('wood', 1.4, 0.5, 0.05, 0, 0.28, 0.28, '#7d5a3a');
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.rod('wood', [sx * 0.72, 0, sz * 0.4], [sx * 0.72, sz > 0 ? 1.25 : 1.6, sz * 0.4], 0.03, PAL.timber, 5);
      const n = 8, c = rng.pick(PAL.cloth);
      for (let q = 0; q < n; q++) { const m = new MeshBuilder(), x0 = -0.85 + (q * 1.7) / n, x1 = x0 + 1.7 / n; m.quad([x0, 1.62, -0.48], [x1, 1.62, -0.48], [x1, 1.26, 0.62], [x0, 1.26, 0.62], [0, 1, 0.3]).quad([x0, 1.26, 0.62], [x1, 1.26, 0.62], [x1, 1.12, 0.64], [x0, 1.12, 0.64], [0, 0, 1]); b.add('fabric', m.build(), T(), q % 2 ? PAL.cream : c); }
      for (let q = 0; q < 16; q++) b.ball('paint', rng.range(0.035, 0.06), rng.range(-0.65, 0.65), 0.63, rng.range(-0.25, 0.25), rng.pick(['#d9603a', '#e0a53c', '#7a9a48', '#b5473a', '#c97ba0', '#f0e0b0']), 5);
      k.crate(-0.95, 0, 0.1, 0.3, 0.3);
      b.add('lamp', sphere(0.06, 8, 6), T(0, 1.35, 0.1), '#ffb45a', [0.1, 0]);
      k.lampAt(0, 1.2, 0.3, 0.6, 3);
    });
  }
}

function boats(ctx, b, k) {
  const L = SITES.lake, hull = (s, color) => {
    const m = new MeshBuilder(), N = 10, sec = (t) => { const u = t * 2 - 1, w = 0.3 * Math.pow(1 - Math.abs(u) ** 2.4, 0.6), y0 = 0.1 * u * u; return [[-w, 0.2 + y0 * 1.6], [-w * 0.7, 0.02 + y0], [0, -0.05 + y0 * 1.3], [w * 0.7, 0.02 + y0], [w, 0.2 + y0 * 1.6]].map(([x, y]) => [x, y, u * 0.95]); };
    for (let i = 0; i < N; i++) { const a = sec(i / N + 1e-3 * (i === 0)), c = sec((i + 1) / N - 1e-3 * (i === N - 1)); for (let q = 0; q < 4; q++) { const o = [a[q][0] + a[q + 1][0], -0.3, 0]; m.quad(a[q], a[q + 1], c[q + 1], c[q], o); m.quad(...[a[q], a[q + 1], c[q + 1], c[q]].map((p) => [p[0] * 0.88, p[1] + 0.015, p[2] * 0.96]), [-o[0], 0.3, 0]); } }
    b.add('wood', m.build(), T(0, 0, 0, 0, 0, 0, s), color);
    for (const z of [-0.4, 0.05, 0.45]) b.box('wood', 0.5 * s, 0.03, 0.14, 0, 0.14 * s, z * s, PAL.timber);
  };
  // Jetty with moored rowing boats.
  const jx = 27, jz = 24.1;
  b.within(T(jx, L.y + 0.28, jz, 0, Math.PI), () => {
    for (let i = 0; i < 16; i++) b.box('wood', 1.0, 0.05, 0.2, 0, 0, i * 0.23, i % 3 ? '#8d6b4a' : '#7a5a3c');
    for (const z of [0.2, 1.8, 3.4]) for (const s of [-1, 1]) b.cyl('wood', 0.06, 0.06, 2.6, s * 0.5, -0.85, z, PAL.timberDark, 7);
    k.streetLamp(0.4, 0.02, 3.4, Math.PI, 1.4);
  });
  for (const [x, z, a, c] of [[25.9, 21.6, 0.3, '#a5553f'], [28.3, 22.3, 2.9, '#3d6f74'], [33.5, 14.5, 1.1, '#c9a05a']]) b.within(T(x, L.y - 0.02, z, 0, a), () => hull(1.15, c));
}

/** Picket fences and kitchen gardens behind the houses. */
function fences(ctx, b, k) {
  const { layout, rng: R } = ctx, rng = R.fork('gardens');
  let made = 0;
  for (let i = 0; i < 900 && made < 16; i++) {
    const a = rng.range(0, TAU), r = rng.range(16, 55), x = Math.cos(a) * r, z = Math.sin(a) * r, w = rng.range(2.2, 3.2), d = rng.range(1.8, 2.6);
    if (layout.normalAt(x, z)[1] < 0.965 || layout.groundAt(x, z) > 11 || !ctx.clearSite(x, z, Math.hypot(w, d) / 2 * 0.95) || layout.streetDistance(x, z) < 2.6) continue;
    made++;
    ctx.occupied.push({ x, z, r: Math.hypot(w, d) / 2 });
    const ry = rng.range(0, TAU), M = T(x, 0, z, 0, ry), gy = (lx, lz) => { const p = new THREE.Vector3(lx, 0, lz).applyMatrix4(M); return layout.groundAt(p.x, p.z); };
    b.within(M, () => {
      for (const [x0, z0, x1, z1] of [[-w / 2, -d / 2, w / 2, -d / 2], [w / 2, -d / 2, w / 2, d / 2], [-w / 2, d / 2, -w / 2, -d / 2], [w / 2, d / 2, 0.4, d / 2], [-0.4, d / 2, -w / 2, d / 2]]) {
        const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 0.17);
        for (let q = 0; q <= n; q++) { const px = lerp(x0, x1, q / n), pz = lerp(z0, z1, q / n); b.box('wood', 0.06, 0.42, 0.025, px, gy(px, pz) + 0.2, pz, '#d8ccb4', { ry: Math.abs(x1 - x0) > 0.1 ? 0 : Math.PI / 2 }); }
        for (const h of [0.12, 0.3]) b.beam('wood', [x0, gy(x0, z0) + h, z0], [x1, gy(x1, z1) + h, z1], 0.03, 0.04, '#cbbd9f');
      }
      for (let row = 0; row < 4; row++) {
        const lz = lerp(-d / 2 + 0.35, d / 2 - 0.45, row / 3);
        b.box('bark', w - 0.5, 0.1, 0.24, 0, gy(0, lz) + 0.03, lz, '#5a4130');
        const c = rng.pick(['#6d9a3f', '#8fae4c', '#4f7f45', '#b5553f', '#c98f3a']);
        for (let q = 0; q < 9; q++) { const lx = lerp(-w / 2 + 0.4, w / 2 - 0.4, q / 8); b.ball('leaf', rng.range(0.07, 0.12), lx, gy(lx, lz) + 0.13, lz, c, 5); }
      }
    });
  }
}
export { house, archPts, ribbon, cyl, circlePts, tube, smoothstep };

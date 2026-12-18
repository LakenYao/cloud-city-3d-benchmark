import * as THREE from 'three';
import { box, cyl, extrude, archPts, lathe, sphere, T, tube, MeshBuilder, torus, circlePts } from '../geometry/primitives.js';
import { TAU, lerp } from '../core/math.js';

/** Colours of the Aurelane building code. */
export const PAL = {
  walls: ['#eee0c8', '#e6cfac', '#dcbf9c', '#e3c2ae', '#cbd3ca', '#d8b685', '#e9d9bd', '#c9b79f'],
  roofs: ['#a9543b', '#96472f', '#b56c4a', '#80463a', '#a8623f', '#8a6a4c', '#a3864f'],
  teal: '#3d7f7a', slate: '#565d74', timber: '#5b3d27', timberDark: '#3d2a1c', stone: '#baab95', stoneDark: '#8f8370', brick: '#a5583f',
  trim: '#efe6d4', brass: '#d7a650', copper: '#d98a5c', bronze: '#9a6f3e', iron: '#4a4e55', verdigris: '#5fa393', red: '#a63d2f', green: '#3f6b54', navy: '#2d4560', cream: '#f0e4cb',
  cloth: ['#b5473a', '#d9a441', '#3c7a78', '#e8dcc0', '#7a4a6a', '#44648c'],
};

/**
 * Kit wraps a Batch with architectural parts. Parts register side effects on the world
 * context: roof tiles (instanced), lamps (light field), chimneys (smoke) and flags.
 */
export class Kit {
  constructor(ctx, batch, rng) {
    this.ctx = ctx;
    this.b = batch;
    this.rng = rng;
  }
  world(x, y, z) { return new THREE.Vector3(x, y, z).applyMatrix4(this.b.frame); }

  lampAt(x, y, z, i = 1, r = 5.5) { const p = this.world(x, y, z); this.ctx.lamps.push({ x: p.x, y: p.y, z: p.z, i, r }); }

  /** Window on the plane z = 0 facing +z, sill at y = 0. */
  window(m, w, h, { arched = false, frame = PAL.trim, shutters = null, box: flowers = false, sill = true, cols = 2, rows = 2, key = 'paint', data = null } = {}) {
    const { b, rng } = this, d = data ?? [rng.range(0.02, 1), 0];
    b.within(m, () => {
      const t = Math.min(0.07, w * 0.12), D = 0.1;
      if (arched) {
        b.add(key, extrude(archPts(w + t * 2, h + t, 8), D, [archPts(w, h, 8).reverse()]), T(0, 0, 0.03), frame);
        b.add('window', extrude(archPts(w, h, 8), 0.02), T(0, 0, 0.0), '#ffffff', d);
      } else {
        for (const s of [-1, 1]) b.box(key, t, h + t * 2, D, (s * (w + t)) / 2, h / 2, 0.03, frame);
        b.box(key, w, t, D, 0, h + t / 2, 0.03, frame);
        b.box(key, w, t, D, 0, -t / 2, 0.03, frame);
        b.add('window', box(w, h, 0.02), T(0, h / 2, 0), '#ffffff', d);
      }
      const bar = t * 0.42;
      for (let i = 1; i < cols; i++) b.box(key, bar, h * (arched ? 0.97 : 1), 0.05, -w / 2 + (w * i) / cols, h / 2, 0.02, frame);
      for (let i = 1; i < rows; i++) b.box(key, w, bar, 0.05, 0, (h * i) / rows, 0.02, frame);
      if (sill) b.box('stone', w + t * 4, 0.06, 0.2, 0, -t - 0.02, 0.08, PAL.stone);
      if (shutters) for (const s of [-1, 1]) {
        b.within(T(s * (w / 2 + t), 0, 0.05, 0, s * 0.25, 0), () => {
          b.box('paint', w * 0.48, h + t, 0.035, s * w * 0.25, h / 2, 0, shutters);
          for (const y of [0.22, 0.5, 0.78]) b.box('paint', w * 0.36, 0.03, 0.05, s * w * 0.25, h * y, 0.01, shutters);
        });
      }
      if (flowers) {
        b.box('wood', w + 0.1, 0.1, 0.14, 0, -t - 0.02, 0.2, PAL.timber);
        for (let i = 0; i < 6; i++) b.ball('leaf', rng.range(0.045, 0.075), lerp(-w / 2, w / 2, (i + 0.5) / 6), -0.03 + rng.range(0, 0.04), 0.22, rng.pick(['#d9605a', '#f0c0c8', '#7a9a48', '#86a24c', '#e8b04a']), 5);
      }
    });
  }

  door(m, w = 0.5, h = 1.0, { color = PAL.green, arched = true, steps = 1, lantern = true } = {}) {
    const { b } = this;
    b.within(m, () => {
      const o = arched ? archPts(w, h, 8) : [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]];
      const f = arched ? archPts(w + 0.22, h + 0.11, 8) : [[-w / 2 - 0.1, 0], [w / 2 + 0.1, 0], [w / 2 + 0.1, h + 0.12], [-w / 2 - 0.1, h + 0.12]];
      b.add('stone', extrude(f, 0.16, [[...o].reverse()]), T(0, 0, 0.04), PAL.stone);
      b.add('wood', extrude(o, 0.06), T(0, 0, 0.01), color, [0, 1]);
      for (const y of [0.22, 0.68]) b.box('iron', w * 0.8, 0.035, 0.03, 0, h * y, 0.05, PAL.iron);
      b.ball('brass', 0.028, w * 0.3, h * 0.45, 0.08, PAL.brass, 6);
      for (let i = 0; i < steps; i++) b.box('stone', w + 0.35 + i * 0.16, 0.12, 0.26 + i * 0.2, 0, -0.06 - i * 0.12, 0.14 + i * 0.1, PAL.stone, { b: 0.02 });
      if (lantern) this.wallLantern(T(w / 2 + 0.26, h * 0.86, 0));
    });
  }

  wallLantern(m) {
    const { b, rng } = this;
    b.within(m, () => {
      b.rod('iron', [0, 0.1, 0], [0, 0.1, 0.2], 0.014, PAL.iron, 5);
      b.add('lamp', cyl(0.045, 0.06, 0.13, 6), T(0, 0, 0.2), '#ffb45a', [rng.next(), 0]);
      b.cyl('iron', 0.085, 0.01, 0.06, 0, 0.1, 0.2, PAL.iron, 6);
      b.cyl('iron', 0.03, 0.05, 0.03, 0, -0.08, 0.2, PAL.iron, 6);
      this.lampAt(0, 0, 0.45, 0.45, 2.6);
    });
  }

  /** Cast-iron street lamp with a glazed lantern. */
  streetLamp(x, y, z, ry = 0, h = 1.9) {
    const { b, rng } = this, seed = rng.next();
    b.within(T(x, y, z, 0, ry), () => {
      b.add('iron', lathe([[0, 0], [0.13, 0], [0.13, 0.08], [0.085, 0.14], [0.07, 0.36], [0.035, 0.42], [0.028, h * 0.8], [0.05, h * 0.83], [0.028, h * 0.86], [0.02, h * 0.95]], 8), T(), PAL.iron);
      b.add('iron', tube([[0, h * 0.9, 0], [0.05, h + 0.08, 0], [0.2, h + 0.14, 0], [0.3, h + 0.04, 0]], 0.018, 5), T(), PAL.iron);
      b.add('lamp', cyl(0.06, 0.095, 0.2, 6), T(0.3, h - 0.14, 0), '#ffb866', [seed, 0]);
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; b.rod('brass', [0.3 + Math.cos(a) * 0.064, h - 0.24, Math.sin(a) * 0.064], [0.3 + Math.cos(a) * 0.1, h - 0.04, Math.sin(a) * 0.1], 0.008, PAL.brass, 4); }
      b.cyl('iron', 0.13, 0.02, 0.09, 0.3, h + 0.0, 0, PAL.iron, 6);
      b.ball('brass', 0.022, 0.3, h + 0.07, 0, PAL.brass, 5);
      this.lampAt(0.3, h - 0.1, 0, 1, 6);
    });
  }

  railing(points, { h = 0.5, key = 'iron', color = PAL.iron, gap = 0.22, closed = false, post = 0.03, rail = 'brass' } = {}) {
    const { b } = this, P = closed ? [...points, points[0]] : points;
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i], c = P[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]), n = Math.max(1, Math.round(L / gap));
      b.rod(rail, [a[0], a[1] + h, a[2]], [c[0], c[1] + h, c[2]], post * 0.8, rail === 'brass' ? PAL.brass : color, 5);
      b.rod(key, [a[0], a[1] + h * 0.16, a[2]], [c[0], c[1] + h * 0.16, c[2]], post * 0.5, color, 4);
      for (let k = 0; k < n; k++) {
        const t = k / n, x = lerp(a[0], c[0], t), y = lerp(a[1], c[1], t), z = lerp(a[2], c[2], t), main = k === 0;
        b.rod(key, [x, y, z], [x, y + h * (main ? 1.1 : 1), z], main ? post : post * 0.42, color, main ? 6 : 4);
        if (main) b.ball('brass', post * 1.5, x, y + h * 1.14, z, PAL.brass, 6);
      }
    }
  }
  balustrade(points, { h = 0.6, gap = 0.28, closed = false, color = PAL.stone } = {}) {
    const { b } = this, P = closed ? [...points, points[0]] : points;
    const bal = lathe([[0.05, 0], [0.05, 0.05], [0.03, 0.08], [0.062, h * 0.35], [0.03, h * 0.62], [0.05, h * 0.75], [0.05, h * 0.8]], 7);
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i], c = P[i + 1], L = Math.hypot(c[0] - a[0], c[2] - a[2]), n = Math.max(1, Math.round(L / gap));
      b.beam('stone', [a[0], a[1] + h * 0.88, a[2]], [c[0], c[1] + h * 0.88, c[2]], 0.17, 0.17, color);
      b.box('stone', 0.24, h * 1.12, 0.24, a[0], a[1] + h * 0.56, a[2], color, { b: 0.03 });
      for (let k = 1; k < n; k++) b.add('stone', bal, T(lerp(a[0], c[0], k / n), lerp(a[1], c[1], k / n), lerp(a[2], c[2], k / n)), color);
    }
  }

  /** Flight of individual steps on stringers between two points. */
  stairs(a, c, w, { key = 'stone', color = PAL.stone, rail = true, solid = true } = {}) {
    const { b } = this, dy = c[1] - a[1], L = Math.hypot(c[0] - a[0], c[2] - a[2]), n = Math.max(2, Math.ceil(Math.abs(dy) / 0.17)), ry = Math.atan2(c[0] - a[0], c[2] - a[2]);
    b.within(T(a[0], a[1], a[2], 0, ry), () => {
      for (let i = 0; i < n; i++) { const y = ((i + 1) / n) * dy, z = ((i + 0.5) / n) * L, hh = solid ? Math.max(0.14, y + 0.25) : 0.07; b.box(key, w, hh, L / n + 0.03, 0, y - hh / 2, z, color); }
      if (!solid) for (const s of [-1, 1]) b.beam('iron', [(s * w) / 2, -0.05, 0], [(s * w) / 2, dy - 0.05, L], 0.05, 0.16, PAL.iron);
      if (rail) for (const s of [-1, 1]) this.railing([[(s * w) / 2, 0.1, 0], [(s * w) / 2, dy, L]], { h: 0.5, gap: 0.34 });
    });
  }

  bench(x, y, z, ry) {
    const { b } = this;
    b.within(T(x, y, z, 0, ry), () => {
      for (let i = 0; i < 3; i++) { b.box('wood', 0.95, 0.03, 0.09, 0, 0.27, -0.1 + i * 0.11, PAL.timber); b.box('wood', 0.95, 0.07, 0.025, 0, 0.36 + i * 0.1, -0.17 - i * 0.03, PAL.timber); }
      for (const s of [-1, 1]) b.add('iron', tube([[s * 0.4, 0, 0.15], [s * 0.4, 0.25, 0.12], [s * 0.4, 0.26, -0.15], [s * 0.4, 0.6, -0.26]], 0.02, 5), T(), PAL.iron);
    });
  }
  crate(x, y, z, s, ry = 0) {
    const { b } = this;
    b.within(T(x, y + s / 2, z, 0, ry), () => {
      b.box('wood', s * 0.94, s * 0.94, s * 0.94, 0, 0, 0, '#8a6442');
      for (const a of [-1, 1]) for (const c of [-1, 1]) { b.box('wood', s * 0.1, s, s * 0.1, (a * s * 0.95) / 2, 0, (c * s * 0.95) / 2, '#6b4a30'); b.box('wood', s, s * 0.1, s * 0.1, 0, (a * s * 0.95) / 2, (c * s * 0.95) / 2, '#6b4a30'); b.box('wood', s * 0.1, s * 0.1, s, (a * s * 0.95) / 2, (c * s * 0.95) / 2, 0, '#6b4a30'); }
    });
  }
  barrel(x, y, z, h = 0.42, color = '#80593a') {
    const { b } = this, r = h * 0.36;
    b.add('wood', lathe([[0, 0], [r * 0.82, 0], [r, h * 0.35], [r, h * 0.65], [r * 0.82, h], [0, h]], 12, { crease: 0.5 }), T(x, y, z), color);
    for (const t of [0.16, 0.84]) b.add('iron', torus(r * 0.93, 0.014, 14, 5), T(x, y + h * t, z), PAL.iron);
  }

  /** Lays staggered ceramic tiles over a roof plane given eave (a→c) and ridge (e→f) edges. */
  tiles(a, c, e, f, color, { size = 0.25 } = {}) {
    const A = this.world(...a), B = this.world(...c), E = this.world(...e), F = this.world(...f), { rng, ctx } = this;
    const up = E.clone().add(F).sub(A).sub(B).multiplyScalar(0.5), slope = up.length(), rows = Math.max(1, Math.round(slope / (size * 1.02)));
    const ux = B.clone().sub(A).normalize(), n = ux.clone().cross(up).normalize();
    if (n.y < 0) n.negate();
    const uy = up.clone().addScaledVector(ux, -up.dot(ux)).normalize(), zAxis = ux.clone().cross(uy).normalize();
    const sg = Math.sign(zAxis.dot(n)) || 1, bx = ux.clone().multiplyScalar(sg);
    const tilt = new THREE.Quaternion().setFromAxisAngle(bx, -0.1);
    const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(bx, uy, zAxis.multiplyScalar(sg))).premultiply(tilt);
    const base = new THREE.Color(color), L = new THREE.Vector3(), R = new THREE.Vector3();
    for (let r = 0; r < rows; r++) {
      const t = (r + 0.42) / rows;
      L.lerpVectors(A, E, t); R.lerpVectors(B, F, t);
      const w = L.distanceTo(R), m = Math.floor(w / size);
      if (m < 1) continue;
      const off = r % 2 ? size * 0.25 : -size * 0.25;
      for (let k = 0; k < m; k++) {
        const s = (w - m * size) / 2 + (k + 0.5) * size + off * Math.min(1, m / 3);
        if (s < 0.06 || s > w - 0.06) continue;
        const p = L.clone().addScaledVector(ux, s).addScaledVector(n, 0.045 + rng.next() * 0.012);
        ctx.tiles.push({ p, q, s: size, c: base.clone().multiplyScalar(rng.range(0.74, 1.2)) });
      }
    }
  }

  /** Gable roof with slabs, tiles, ridge caps, barge boards and rafter tails. Ridge along x. */
  gable(w, d, y, pitch, color, { over = 0.22, tile = true, wall = PAL.walls[0], wallKey = 'plaster', half = false } = {}) {
    const { b } = this, hd = d / 2 + over, hw = w / 2 + over * 0.9, rise = (d / 2) * pitch, drop = over * pitch, yE = y - drop, yR = y + rise;
    b.add(wallKey, extrude([[-d / 2, 0], [d / 2, 0], [0, rise]], w), T(0, y, 0, 0, Math.PI / 2), wall);
    for (const s of [-1, 1]) {
      const m = new MeshBuilder(), th = 0.07, o = [0, 1, s * pitch];
      const p = (x, t, k) => [x, lerp(yE, yR, t) + k * th, s * lerp(hd, 0, t)];
      m.quad(p(-hw, 0, 1), p(hw, 0, 1), p(hw, 1, 1), p(-hw, 1, 1), o).quad(p(-hw, 0, 0), p(hw, 0, 0), p(hw, 1, 0), p(-hw, 1, 0), [0, -1, 0]);
      m.quad(p(-hw, 0, 0), p(hw, 0, 0), p(hw, 0, 1), p(-hw, 0, 1), [0, 0, s]);
      for (const e of [-1, 1]) m.quad(p(e * hw, 0, 0), p(e * hw, 1, 0), p(e * hw, 1, 1), p(e * hw, 0, 1), [e, 0, 0]);
      b.add('tile', m.build(), T(), new THREE.Color(color).multiplyScalar(0.6));
      if (tile) this.tiles([-hw, yE + th, s * hd], [hw, yE + th, s * hd], [-hw, yR + th, 0], [hw, yR + th, 0], color);
      for (const e of [-1, 1]) b.beam('wood', [e * (hw + 0.01), yE + 0.0, s * hd], [e * (hw + 0.01), yR + 0.02, 0], 0.05, 0.13, half ? PAL.timberDark : PAL.timber);
      for (let x = -w / 2; x <= w / 2 + 0.01; x += 0.5) b.beam('wood', [x, yE + 0.0, s * (hd + 0.02)], [x, y - 0.02, (s * d) / 2], 0.05, 0.07, PAL.timberDark);
      b.rod('copper', [-hw, yE + 0.02, s * (hd + 0.05)], [hw, yE + 0.02, s * (hd + 0.05)], 0.035, PAL.copper, 6);
    }
    const n = Math.round((2 * hw) / 0.3);
    for (let i = 0; i < n; i++) b.add('tile', cyl(0.085, 0.07, 0.33, 7), T(-hw + (i + 0.5) * ((2 * hw) / n), yR + 0.09, 0, 0, 0, Math.PI / 2), new THREE.Color(color).multiplyScalar(0.9));
    return yR;
  }
  hip(w, d, y, pitch, color, { over = 0.22 } = {}) {
    const { b } = this, hw = w / 2 + over, hd = d / 2 + over, rise = hd * pitch, rl = Math.max(0, hw - hd), yE = y - over * pitch * 0.4, yR = yE + rise;
    const c = [[-hw, yE, hd], [hw, yE, hd], [hw, yE, -hd], [-hw, yE, -hd]], r0 = [-rl, yR, 0], r1 = [rl, yR, 0], m = new MeshBuilder();
    m.quad(c[0], c[1], r1, r0, [0, 1, 1]).quad(c[2], c[3], r0, r1, [0, 1, -1]).tri(c[1], c[2], r1, [1, 1, 0]).tri(c[3], c[0], r0, [-1, 1, 0]).quad(c[0], c[1], c[2], c[3], [0, -1, 0]);
    b.add('tile', m.build(), T(), new THREE.Color(color).multiplyScalar(0.6));
    this.tiles(c[0], c[1], r0, r1, color); this.tiles(c[2], c[3], r1, r0, color); this.tiles(c[1], c[2], r1, r1, color); this.tiles(c[3], c[0], r0, r0, color);
    for (const [p, q] of [[c[0], r0], [c[3], r0], [c[1], r1], [c[2], r1]]) b.rod('tile', [p[0], p[1] + 0.05, p[2]], [q[0], q[1] + 0.06, q[2]], 0.07, new THREE.Color(color).multiplyScalar(0.85), 6);
    if (rl > 0) b.rod('tile', [-rl, yR + 0.06, 0], [rl, yR + 0.06, 0], 0.085, color, 6);
    b.add('copper', tube([...c, c[0]].map((p) => [p[0] * 1.01, p[1], p[2] * 1.01]), 0.035, 5), T(), PAL.copper);
    return yR;
  }
  /** Conical or ogee turret roof in standing-seam copper. */
  turret(r, y, h, { color = PAL.verdigris, key = 'verdigris', sides = 12, ogee = 0, finial = true } = {}) {
    const { b } = this, p = [[0, 0], [r * 1.14, -0.04], [r * 1.18, 0.05]];
    for (let i = 1; i <= 10; i++) { const t = i / 10; p.push([Math.max(0.015, r * 1.14 * (Math.pow(1 - t, 1 + ogee * 0.7) + ogee * 0.16 * Math.sin(t * Math.PI) * (1 - t))), 0.05 + h * t]); }
    b.add(key, lathe(p, sides, { crease: 0.5 }), T(0, y, 0), color);
    for (let k = 0; k < sides; k++) { const a = (k / sides) * TAU; b.add(key, tube(p.slice(2, 11).map(([q, yy]) => [Math.cos(a) * (q + 0.012), yy, Math.sin(a) * (q + 0.012)]), 0.016, 4, { caps: false }), T(0, y, 0), color); }
    if (finial) { b.rod('brass', [0, y + h, 0], [0, y + h + 0.5, 0], 0.02, PAL.brass, 5); b.ball('brass', 0.07, 0, y + h + 0.14, 0, PAL.brass, 8); b.ball('brass', 0.035, 0, y + h + 0.5, 0, PAL.brass, 6); }
    return y + h;
  }

  chimney(x, y0, z, h, { smoke = true, w = 0.34 } = {}) {
    const { b, rng } = this;
    b.box('brick', w, h, w * 0.8, x, y0 + h / 2, z, PAL.brick);
    b.box('stone', w + 0.1, 0.08, w * 0.8 + 0.1, x, y0 + h, z, PAL.stone, { b: 0.015 });
    const n = rng.int(1, 2);
    for (let i = 0; i < n; i++) b.add('tile', lathe([[0.07, 0], [0.055, 0.16], [0.07, 0.24], [0.05, 0.24], [0.04, 0.05]], 8), T(x + (i - (n - 1) / 2) * 0.16, y0 + h + 0.03, z), '#b5653f');
    if (smoke) { const p = this.world(x, y0 + h + 0.3, z); this.ctx.smoke.push({ x: p.x, y: p.y, z: p.z, n: 13, vy: rng.range(0.55, 0.85), life: rng.range(6, 9), s0: 0.1, s1: rng.range(0.9, 1.5), alpha: 0.42, color: [0.82, 0.8, 0.8], wind: 0.7 }); }
  }

  awning(m, w, d, color) {
    const { b } = this;
    b.within(m, () => {
      const n = Math.max(4, Math.round(w / 0.22));
      for (let i = 0; i < n; i++) {
        const x0 = -w / 2 + (w * i) / n, x1 = x0 + w / n, g = new MeshBuilder(), c = i % 2 ? PAL.cream : color;
        g.quad([x0, 0, 0], [x1, 0, 0], [x1, -0.28, d], [x0, -0.28, d], [0, 1, 0.5]);
        g.quad([x0, -0.28, d], [x1, -0.28, d], [x1, -0.4, d + 0.01], [x0, -0.4, d + 0.01], [0, 0, 1]);
        b.add('fabric', g.build(), T(), c);
      }
      for (const s of [-1, 1]) b.rod('iron', [(s * w) / 2, -0.28, d], [(s * w) / 2, -0.42, 0], 0.014, PAL.iron, 4);
      b.rod('brass', [-w / 2, -0.28, d], [w / 2, -0.28, d], 0.018, PAL.brass, 5);
    });
  }

  /** Hanging trade sign; each trade has its own cut-out emblem. */
  sign(m, trade) {
    const { b } = this;
    b.within(m, () => {
      b.add('iron', tube([[0, 0.14, 0], [0, 0.16, 0.3], [0, 0.1, 0.62], [0, 0.16, 0.68]], 0.016, 5), T(), PAL.iron);
      b.add('iron', tube([[0, -0.16, 0], [0, -0.05, 0.14], [0, 0.13, 0.34]], 0.012, 5), T(), PAL.iron);
      const c = { baker: '#c98a3c', clock: PAL.navy, fish: PAL.teal, tailor: '#7a4a6a', tea: PAL.green, book: PAL.red, smith: '#3a3a40', map: '#4a6a7a' }[trade] ?? PAL.navy;
      b.add('paint', extrude(circlePts(0.2, 16), 0.04), T(0, -0.15, 0.45, 0, Math.PI / 2), c);
      b.add('brass', torus(0.2, 0.018, 20, 5), T(0, -0.15, 0.45, 0, 0, Math.PI / 2), PAL.brass);
      const emblem = {
        baker: () => b.add('brass', torus(0.08, 0.03, 12, 6), T(0.03, -0.15, 0.45, 0, 0, Math.PI / 2), PAL.brass),
        clock: () => { b.box('brass', 0.07, 0.12, 0.018, 0, -0.1, 0.45, PAL.brass); b.box('brass', 0.07, 0.018, 0.09, 0, -0.15, 0.48, PAL.brass); },
        fish: () => b.add('brass', extrude([[-0.12, 0], [-0.04, 0.06], [0.06, 0.03], [0.13, 0.07], [0.13, -0.07], [0.06, -0.03], [-0.04, -0.06]], 0.07), T(0, -0.15, 0.45, 0, Math.PI / 2), PAL.brass),
        tea: () => b.add('brass', lathe([[0.02, -0.06], [0.07, -0.03], [0.09, 0.05], [0.08, 0.05], [0, -0.02]], 10), T(0, -0.15, 0.45), PAL.brass),
      }[trade] ?? (() => b.add('brass', extrude(circlePts(0.09, 5), 0.07), T(0, -0.15, 0.45, 0, Math.PI / 2), PAL.brass));
      emblem();
    });
  }
  flag(x, y, z, { w = 1.0, h = 0.55, color = PAL.cloth[0], pole = 1.6 } = {}) {
    const { b } = this;
    b.rod('wood', [x, y, z], [x, y + pole, z], 0.028, PAL.timber, 6);
    b.ball('brass', 0.05, x, y + pole + 0.03, z, PAL.brass, 8);
    const p = this.world(x, y + pole - 0.08, z);
    this.ctx.flags.push({ p, w, h, color });
  }
  waterTank(x, y, z, r = 0.6, h = 0.9, legs = 1.0) {
    const { b } = this;
    for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.785, c = Math.cos(a) * r * 0.85, s = Math.sin(a) * r * 0.85; b.rod('iron', [x + c * 1.15, y, z + s * 1.15], [x + c, y + legs, z + s], 0.035, PAL.iron, 5); const e = ((i + 1) / 4) * TAU + 0.785; b.rod('iron', [x + c * 1.1, y + legs * 0.2, z + s * 1.1], [x + Math.cos(e) * r * 0.87, y + legs * 0.9, z + Math.sin(e) * r * 0.87], 0.014, PAL.iron, 4); }
    b.cyl('wood', r, r * 0.95, h, x, y + legs + h / 2, z, '#8c6544', 18);
    for (const t of [0.15, 0.5, 0.85]) b.add('iron', torus(r * 0.99, 0.018, 22, 5), T(x, y + legs + h * t, z), PAL.iron);
    b.cyl('verdigris', r * 1.12, 0.03, r * 0.6, x, y + legs + h + r * 0.3, z, PAL.verdigris, 18);
    b.rod('copper', [x + r * 0.5, y + legs, z], [x + r * 0.5, y, z], 0.035, PAL.copper, 6);
  }
  pipeRun(pts, r = 0.05, key = 'copper', color = PAL.copper) {
    const { b } = this;
    b.add(key, tube(pts, r, 7), T(), color);
    for (const p of pts) b.ball(key, r * 1.35, ...p, color, 7);
  }
}

/** Curved half-round tile: a thin arched shell with visible thickness. */
export function tileGeometry() {
  const m = new MeshBuilder(), n = 4, L = 0.66, W = 0.52, H = 0.17;
  const p = (i, y, k) => { const a = (i / n) * Math.PI; return [-Math.cos(a) * W * (y < 0 ? 1 : 0.9), y * L, Math.sin(a) * H + k]; };
  for (let i = 0; i < n; i++) {
    m.quad(p(i, -1, 0.07), p(i + 1, -1, 0.07), p(i + 1, 1, 0), p(i, 1, 0), [0, 0, 1]);
    m.quad(p(i, -1, -0.03), p(i + 1, -1, -0.03), p(i + 1, -1, 0.07), p(i, -1, 0.07), [0, -1, 0]);
  }
  return m.build();
}
export { sphere };

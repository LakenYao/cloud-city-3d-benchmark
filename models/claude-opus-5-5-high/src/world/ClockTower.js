import * as THREE from 'three';
import { Batch } from '../geometry/Batch.js';
import { Kit, PAL } from './Kit.js';
import { T, box, cyl, extrude, archPts, lathe, tube, torus, circlePts, sphere, MeshBuilder } from '../geometry/primitives.js';
import { addGear } from '../geometry/gears.js';
import { surface } from '../materials/Materials.js';
import { SITES } from './Layout.js';
import { TAU, lerp, Spring } from '../core/math.js';

const Y0 = SITES.tower.y;
const S4 = [0, 1, 2, 3].map((i) => (i * Math.PI) / 2);
const ROMAN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
export const LEVELS = { hall: 0.5, terrace: 6, gallery: 15, chamber: 15.25, clock: 20.8, dial: 24.6, belfry: 28.6, roof: 32.8, tip: 43.2 };
const DIAL_R = 2.85;
// Motion work: 12:1 between minute and hour hands through a compound train (15:45, 12:48).
export const MOTION = { m: 0.06, minute: 15, inter: 45, interPinion: 12, hour: 48 };

function wallWithOpenings(b, key, w, h, d, holes, m, color) {
  b.add(key, extrude([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], d, holes.map((q) => q.slice().reverse())), m, color);
}
const shift = (pts, x, y) => pts.map((p) => [p[0] + x, p[1] + y]);

function numeral(b, txt, r, a) {
  const hgt = 0.46, w = { I: 0.09, V: 0.26, X: 0.26 }, total = [...txt].reduce((s, c) => s + w[c], 0);
  b.within(T(Math.sin(a) * r, Math.cos(a) * r, 0, 0, 0, -a), () => {
    let x = -total / 2;
    for (const c of txt) {
      const cx = x + w[c] / 2;
      if (c === 'I') b.box('iron', 0.045, hgt, 0.03, cx, 0, 0.02, '#23252b');
      else if (c === 'V') { b.beam('iron', [cx - 0.1, hgt / 2, 0.02], [cx, -hgt / 2, 0.02], 0.05, 0.03, '#23252b'); b.beam('iron', [cx + 0.1, hgt / 2, 0.02], [cx, -hgt / 2, 0.02], 0.03, 0.03, '#23252b'); }
      else { b.beam('iron', [cx - 0.1, hgt / 2, 0.02], [cx + 0.1, -hgt / 2, 0.02], 0.05, 0.03, '#23252b'); b.beam('iron', [cx + 0.1, hgt / 2, 0.02], [cx - 0.1, -hgt / 2, 0.02], 0.03, 0.03, '#23252b'); }
      x += w[c];
    }
  });
}

export function buildClockTower(ctx) {
  const { root, mats, U } = ctx;
  const tower = new THREE.Group();
  tower.name = 'clock-tower';
  tower.position.y = Y0;
  root.add(tower);
  const b = new Batch(), k = new Kit(ctx, b, ctx.rng.fork('tower'));
  k.world = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(b.frame).add(new THREE.Vector3(0, Y0, 0));
  const mDial = surface(U, 'plain', { roughness: 0.35 }, { fragment: 'col *= .9 + .14 * nB(vOPos * .4); emit += vec3(1., .74, .40) * uNight * (1.25 - .06 * dot(vMUv, vMUv));', defines: { NO_WEATHER: 1 }, noShadow: true });
  const M = { ...mats, dial: mDial };

  /* ---- Plinth and great hall ------------------------------------------------------ */
  b.add('stone', lathe([[0, -1.5], [7.6, -1.5], [7.6, 0.2], [7.2, 0.2], [7.2, 0.4], [6.8, 0.4], [6.8, 0.55], [0, 0.55]], 8, { start: Math.PI / 8 }), T(), PAL.stone);
  const hw = 4.5, hh = 5.4;
  for (const a of S4) b.within(T(0, 0.5, 0, 0, a), () => {
    const arch = archPts(1.7, 3.9, 10, 0.25), side = archPts(1.25, 3.0, 10, 0.25);
    wallWithOpenings(b, 'stone', hw * 2, hh, 0.55, [shift(arch, 0, 0.02), shift(side, -2.7, 0.5), shift(side, 2.7, 0.5)], T(0, 0, hw - 0.27), PAL.stone);
    b.add('stone', extrude(archPts(2.1, 4.1, 10, 0.25), 0.2, [archPts(1.7, 3.9, 10, 0.25).reverse()]), T(0, 0, hw + 0.08), PAL.trim);
    for (const x of [-2.7, 2.7]) {
      b.add('stone', extrude(archPts(1.5, 3.12, 10, 0.25), 0.14, [side.slice().reverse()]), T(x, 0.5, hw + 0.06), PAL.trim);
      k.window(T(x, 0.55, hw - 0.3), 1.22, 2.9, { arched: true, cols: 3, rows: 5, frame: PAL.iron, key: 'iron', sill: false, data: [0.04 + (x > 0 ? 0.03 : 0), 0] });
    }
    b.box('stone', hw * 2 + 0.3, 0.28, 0.5, 0, 4.75, hw - 0.1, PAL.trim, { b: 0.05 });
    for (let i = 0; i < 18; i++) b.box('stone', 0.16, 0.2, 0.2, lerp(-hw, hw, (i + 0.5) / 18), 4.5, hw + 0.06, PAL.stone);
    // Broad stair down to the square.
    for (let i = 0; i < 4; i++) b.box('stone', 2.4 + i * 0.3, 0.15, 0.36, 0, -0.04 - i * 0.14, 6.8 - 0.5 + 0.28 + i * 0.34, PAL.stone, { b: 0.02 });
    for (const s of [-1, 1]) k.wallLantern(T(s * 1.25, 2.6, hw + 0.05));
  });
  b.box('stone', hw * 2 - 0.4, 0.2, hw * 2 - 0.4, 0, 0.5, 0, '#a08f78');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.within(T(sx * hw, 0.4, sz * hw), () => {
    b.add('stone', lathe([[1.05, 0], [1.05, 0.5], [0.92, 0.65], [0.86, 5.2], [1.0, 5.35], [1.0, 5.6], [0.82, 5.7], [0.82, 7.4], [0.98, 7.55], [0.98, 7.75], [0, 7.75]], 8, { start: Math.PI / 8 }), T(), PAL.stone);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; k.window(T(Math.sin(a) * 0.77, 6.1, Math.cos(a) * 0.77, 0, a), 0.24, 0.85, { arched: true, cols: 1, rows: 2, sill: false, frame: PAL.trim }); }
    k.turret(0.86, 7.75, 2.3, { sides: 8, ogee: 1 });
  });

  /* ---- Terrace and shaft ---------------------------------------------------------- */
  b.box('stone', hw * 2 + 0.7, 0.34, hw * 2 + 0.7, 0, LEVELS.terrace - 0.05, 0, PAL.stone, { b: 0.06 });
  for (const a of S4) b.within(T(0, LEVELS.terrace + 0.12, 0, 0, a), () => k.balustrade([[-3.5, 0, 4.6], [-1.2, 0, 4.6], [1.2, 0, 4.6], [3.5, 0, 4.6]], { h: 0.6 }));
  const sw = 3.15, sh = LEVELS.gallery - LEVELS.terrace;
  for (const a of S4) b.within(T(0, LEVELS.terrace, 0, 0, a), () => {
    const win = archPts(0.95, 2.1, 8, 0.2), holes = a === 0 || a === Math.PI ? [shift(win, 0, 5.6)] : [shift(win, 0, 5.6), shift(win, 0, 1.2)];
    wallWithOpenings(b, 'stone', sw * 2, sh, 0.4, holes, T(0, 0, sw - 0.2), '#c8b9a2');
    for (const h of holes) { const y = h[0][1]; k.window(T(0, y + 0.04, sw - 0.22), 0.92, 2.0, { arched: true, cols: 2, rows: 5, frame: PAL.trim, data: [0.1 + y * 0.06, 0] }); b.add('stone', extrude(archPts(1.25, 2.28, 8, 0.2), 0.14, [win.slice().reverse()]), T(0, y, sw + 0.03), PAL.trim); }
    for (const x of [-sw + 0.22, sw - 0.22, -1.15, 1.15]) b.box('stone', 0.42, sh, 0.3, x, sh / 2, sw + 0.02, PAL.stone, { b: 0.04 });
    for (const y of [0.2, 4.6, 8.3]) b.box('stone', sw * 2 + 0.5, 0.24, 0.36, 0, y, sw + 0.02, PAL.trim, { b: 0.04 });
    for (let i = 0; i < 5; i++) b.add('brass', cyl(0.16, 0.16, 0.06, 12), T(lerp(-2.0, 2.0, i / 4) * (i % 2 ? 1.16 : 1), 8.65, sw + 0.2, Math.PI / 2), PAL.brass);
  });
  // Cantilevered stair climbing three sides of the shaft.
  const c = sw + 0.72;
  const fl = (p, q) => {
    const n = 18, w = 0.72, dx = q[0] - p[0], dz = q[2] - p[2], alongX = Math.abs(dx) > Math.abs(dz);
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; b.box('stone', alongX ? Math.abs(dx) / n + 0.04 : w, 0.09, alongX ? w : Math.abs(dz) / n + 0.04, lerp(p[0], q[0], t), lerp(p[1], q[1], (i + 1) / n), lerp(p[2], q[2], t), PAL.stone); }
    const o = w / 2 - 0.04, sx = alongX ? 0 : Math.sign(p[0]) * o, sz = alongX ? Math.sign(p[2]) * o : 0;
    k.railing([[p[0] + sx, p[1] + 0.1, p[2] + sz], [q[0] + sx, q[1] + 0.05, q[2] + sz]], { h: 0.6, gap: 0.3 });
    for (let i = 0; i < 4; i++) { const t = (i + 0.5) / 4, x = lerp(p[0], q[0], t), y = lerp(p[1], q[1], t), z = lerp(p[2], q[2], t); b.beam('iron', [x + sx * 0.8, y - 0.03, z + sz * 0.8], [x - Math.sign(sx) * 0.4, y - 0.75, z - Math.sign(sz) * 0.4], 0.06, 0.08, PAL.iron); }
  };
  const landing = (x, y, z) => { b.box('stone', 1.0, 0.14, 1.0, x, y - 0.05, z, PAL.stone, { b: 0.03 }); b.beam('iron', [x, y - 0.1, z], [x * 0.82, y - 1.1, z * 0.82], 0.1, 0.1, PAL.iron); };
  fl([c - 0.55, 6.2, c], [-c + 0.5, 9.1, c]); landing(-c, 9.15, c);
  fl([-c, 9.15, c - 0.5], [-c, 12.05, -c + 0.5]); landing(-c, 12.1, -c);
  fl([-c + 0.5, 12.1, -c], [c - 0.6, 15.1, -c]);

  /* ---- Gallery and movement chamber ----------------------------------------------- */
  const gw = 4.25;
  b.box('stone', gw * 2, 0.3, gw * 2, 0, LEVELS.gallery, 0, PAL.stone, { b: 0.06 });
  for (const a of S4) b.within(T(0, LEVELS.gallery, 0, 0, a), () => {
    for (let i = 0; i < 7; i++) { const x = lerp(-3.6, 3.6, i / 6); b.add('stone', extrude([[0, 0], [1.05, 0], [1.05, -0.22], [0.55, -0.42], [0.3, -0.95], [0, -1.1]], 0.26), T(x, -0.12, sw - 0.02, 0, -Math.PI / 2), PAL.trim); }
    k.railing([[-gw + 0.12, 0.15, gw - 0.12], [-1.4, 0.15, gw - 0.12], [1.4, 0.15, gw - 0.12], [gw - 0.12, 0.15, gw - 0.12]], { h: 0.72, gap: 0.17, post: 0.045 });
    // Open iron frame: the clock movement is on show to the whole town.
    const h = LEVELS.clock - LEVELS.chamber;
    for (const x of [-3.0, 3.0]) b.add('iron', lathe([[0.3, 0], [0.3, 0.18], [0.2, 0.3], [0.17, 0.5], [0.15, h - 0.7], [0.2, h - 0.5], [0.34, h - 0.2], [0.34, h]], 12), T(x, 0.15, 3.0), PAL.iron);
    for (const x of [-1.5, 0, 1.5]) b.rod('iron', [x, 0.15, 3.05], [x, h + 0.1, 3.05], 0.035, PAL.iron, 6);
    for (const s of [-1, 1]) b.add('iron', tube(Array.from({ length: 13 }, (_, i) => { const t = (i / 12) * Math.PI / 2; return [s * (2.85 - Math.sin(t) * 1.3), h - 1.35 + (1 - Math.cos(t)) * 1.3 + 0.1, 3.02]; }), 0.05, 6), T(), PAL.iron);
    b.box('iron', 6.0, 0.16, 0.14, 0, h * 0.16, 3.05, PAL.iron); b.box('iron', 6.2, 0.2, 0.2, 0, h + 0.02, 3.02, PAL.iron);
    for (let i = 0; i < 12; i++) b.rivet('brass', lerp(-2.8, 2.8, i / 11), h + 0.02, 3.14, 0.045, PAL.brass);
  });
  b.box('wood', 5.7, 0.1, 5.7, 0, LEVELS.chamber + 0.06, 0, '#6b4a30');
  b.add('lamp', sphere(0.16, 10, 7), T(0, LEVELS.clock - 0.55, 0.9), '#ffb45a', [0.02, 0]);
  b.rod('brass', [0, LEVELS.clock - 0.4, 0.9], [0, LEVELS.clock, 0.9], 0.02, PAL.brass, 5);
  k.lampAt(0, 18, 0, 1.2, 8);

  /* ---- Clock chamber with four dials ---------------------------------------------- */
  const cw = 3.75, ch = LEVELS.belfry - LEVELS.clock, dy = LEVELS.dial - LEVELS.clock;
  for (const a of S4) b.within(T(0, LEVELS.clock, 0, 0, a), () => {
    wallWithOpenings(b, 'stone', cw * 2, ch, 0.5, [circlePts(DIAL_R, 40, 0, dy)], T(0, 0, cw - 0.25), '#cdbfa8');
    for (const x of [-cw + 0.25, cw - 0.25]) { b.box('stone', 0.62, ch, 0.62, x, ch / 2, cw - 0.2, PAL.stone, { b: 0.07 }); b.add('verdigris', lathe([[0.2, 0], [0.16, 0.3], [0.05, 0.6], [0, 0.65]], 8), T(x, ch, cw + 0.02), PAL.verdigris); }
    b.box('stone', cw * 2 + 0.3, 0.3, 0.5, 0, 0.12, cw - 0.05, PAL.trim, { b: 0.05 });
    b.box('stone', cw * 2 + 0.7, 0.26, 0.7, 0, ch - 0.08, cw - 0.02, PAL.trim, { b: 0.06 });
    for (let i = 0; i < 16; i++) b.box('stone', 0.2, 0.22, 0.22, lerp(-cw + 0.1, cw - 0.1, (i + 0.5) / 16), ch - 0.34, cw + 0.12, PAL.stone);
    b.within(T(0, dy, cw - 0.08), () => {
      b.add('dial', extrude(circlePts(DIAL_R, 56), 0.05), T(0, 0, -0.06), '#f2e6cc');
      const up = Math.PI / 2;
      b.add('brass', lathe([[DIAL_R + 0.28, 0], [DIAL_R + 0.28, 0.08], [DIAL_R + 0.2, 0.22], [DIAL_R + 0.02, 0.24], [DIAL_R - 0.08, 0.14], [DIAL_R - 0.08, 0.0]], 72), T(0, 0, 0, up), PAL.brass);
      b.add('brass', torus(DIAL_R * 0.66, 0.025, 64, 6), T(0, 0, 0.0, up), PAL.brass);
      b.add('brass', torus(DIAL_R * 0.94, 0.018, 64, 6), T(0, 0, 0.0, up), PAL.brass);
      b.add('brass', torus(DIAL_R * 0.3, 0.02, 40, 6), T(0, 0, 0.0, up), PAL.brass);
      for (let i = 0; i < 60; i++) { const q = (i / 60) * TAU, r = DIAL_R * 0.9; b.box('iron', i % 5 ? 0.02 : 0.06, 0.13, 0.02, Math.sin(q) * r, Math.cos(q) * r, 0.0, '#23252b', { rz: -q }); }
      ROMAN.forEach((t, i) => numeral(b, t, DIAL_R * 0.78, (i / 12) * TAU));
      for (let i = 0; i < 12; i++) { const q = ((i + 0.5) / 12) * TAU; b.rod('brass', [Math.sin(q) * DIAL_R * 0.3, Math.cos(q) * DIAL_R * 0.3, 0], [Math.sin(q) * DIAL_R * 0.66, Math.cos(q) * DIAL_R * 0.66, 0], 0.012, PAL.brass, 4); }
      for (let i = 0; i < 24; i++) { const q = (i / 24) * TAU; b.rivet('copper', Math.sin(q) * (DIAL_R + 0.13), Math.cos(q) * (DIAL_R + 0.13), 0.24, 0.05, PAL.copper); }
    });
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) b.add('verdigris', extrude([[0, 0], [1.1, 0], [0.55, 0.3], [0.3, 0.55], [0, 1.1]], 0.08), T(sx * 3.15, dy + sy * 3.2, cw + 0.03, 0, 0, sx > 0 ? (sy > 0 ? Math.PI : Math.PI / 2) : sy > 0 ? -Math.PI / 2 : 0), PAL.verdigris);
  });
  k.lampAt(0, LEVELS.dial, 0, 0.5, 9);

  /* ---- Belfry --------------------------------------------------------------------- */
  b.box('stone', cw * 2 + 0.2, 0.3, cw * 2 + 0.2, 0, LEVELS.belfry, 0, PAL.stone, { b: 0.06 });
  const bw = 2.75, bh = LEVELS.roof - LEVELS.belfry;
  for (const a of S4) b.within(T(0, LEVELS.belfry + 0.1, 0, 0, a), () => {
    const ar = archPts(1.5, 3.2, 10, 0.3);
    wallWithOpenings(b, 'stone', bw * 2, bh, 0.45, [shift(ar, -1.12, 0.3), shift(ar, 1.12, 0.3)], T(0, 0, bw - 0.22), PAL.stone);
    for (const x of [-1.12, 1.12]) b.add('stone', extrude(archPts(1.8, 3.36, 10, 0.3), 0.12, [ar.slice().reverse()]), T(x, 0.3, bw + 0.05), PAL.trim);
    k.railing([[-1.8, 0.35, bw], [-0.4, 0.35, bw]], { h: 0.5, gap: 0.16 }); k.railing([[0.4, 0.35, bw], [1.8, 0.35, bw]], { h: 0.5, gap: 0.16 });
    b.box('stone', bw * 2 + 0.8, 0.24, 0.6, 0, bh - 0.12, bw, PAL.trim, { b: 0.05 });
  });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.within(T(sx * 3.25, LEVELS.belfry + 0.1, sz * 3.25), () => {
    b.add('stone', lathe([[0.5, 0], [0.5, 0.2], [0.36, 0.35], [0.33, 1.7], [0.46, 1.85], [0.46, 2.0], [0, 2.0]], 8), T(), PAL.stone);
    k.turret(0.4, 2.0, 2.4, { sides: 8 });
    b.beam('stone', [-sx * 0.2, 1.2, -sz * 0.2], [-sx * 0.95, 2.6, -sz * 0.95], 0.2, 0.26, PAL.stone);
  });
  b.add('lamp', sphere(0.13, 10, 7), T(0, LEVELS.roof - 0.5, 0), '#ffb45a', [0.1, 0]);

  /* ---- Spire ---------------------------------------------------------------------- */
  const prof = [[0, 0], [3.5, 0], [3.55, 0.12], [3.3, 0.3], [2.65, 1.2], [2.15, 2.5], [1.8, 4.0], [1.35, 6.0], [0.82, 8.2], [0.3, 10.0], [0.2, 10.3]];
  const sq = Math.SQRT2;
  b.add('verdigris', lathe(prof.map(([r, y]) => [r * sq, y]), 4, { start: Math.PI / 4, crease: 0.5 }), T(0, LEVELS.roof, 0), PAL.verdigris);
  for (const a of S4) b.within(T(0, LEVELS.roof, 0, 0, a), () => {
    for (let i = -3; i <= 3; i++) b.add('verdigris', tube(prof.slice(2, 10).map(([r, y]) => [(i / 3) * r, y, r + 0.02]), 0.028, 4), T(), '#74b5a5');
    b.add('brass', tube(prof.slice(2, 11).map(([r, y]) => [r + 0.02, y, r + 0.02]), 0.075, 6), T(), PAL.brass);
    for (const [y, r, s] of [[1.35, 2.42, 1], [4.3, 1.62, 0.66]]) b.within(T(0, y, r, 0, 0, 0, s), () => {
      b.box('verdigris', 0.95, 1.1, 1.2, 0, 0.5, -0.35, PAL.verdigris);
      k.window(T(0, 0.1, 0.26), 0.52, 0.85, { arched: true, frame: PAL.brass, key: 'brass', sill: false, data: [0.08, 0] });
      const m = new MeshBuilder();
      m.tri([-0.62, 1.02, 0.36], [0.62, 1.02, 0.36], [0, 1.85, 0.36], [0, 0, 1]); for (const q of [-1, 1]) m.quad([q * 0.62, 1.02, 0.36], [0, 1.85, 0.36], [0, 1.85, -1.1], [q * 0.62, 1.02, -1.1], [q, 1, 0]);
      b.add('verdigris', m.build(), T(), '#6fae9f');
      b.ball('brass', 0.07, 0, 1.92, 0.36, PAL.brass, 7);
    });
  });
  b.add('brass', lathe([[0.3, 0], [0.42, 0.1], [0.3, 0.25], [0.12, 0.4], [0.08, 1.0]], 14), T(0, LEVELS.roof + 10.1, 0), PAL.brass);

  /* ---- Glass lift on the east face -------------------------------------------------- */
  const ex = sw + 1.05;
  for (const sx of [-0.62, 0.62]) for (const sz of [-0.62, 0.62]) b.box('iron', 0.09, sh + 0.9, 0.09, ex + sx, LEVELS.terrace + (sh + 0.9) / 2, sz, PAL.iron);
  for (let i = 0; i < 8; i++) { const y0 = LEVELS.terrace + 0.2 + i * 1.15, y1 = y0 + 1.15; for (const sz of [-0.62, 0.62]) { b.rod('iron', [ex - 0.62, y0, sz], [ex + 0.62, y1, sz], 0.022, PAL.iron, 4); b.rod('iron', [ex + 0.62, y0, sz], [ex - 0.62, y1, sz], 0.022, PAL.iron, 4); } b.rod('brass', [ex + 0.62, y0, -0.62], [ex + 0.62, y0, 0.62], 0.03, PAL.brass, 5); }
  b.within(T(ex, LEVELS.gallery + 1.2, 0), () => k.turret(0.85, 0, 1.3, { sides: 8, ogee: 1 }));
  tower.add(b.build(M, { name: 'tower' }));

  /* ======================== moving parts ============================================ */
  const dyn = (fn, name) => { const q = new Batch(); fn(q, new Kit(ctx, q, k.rng)); const g = q.build(M, { name }); return g; };
  const hands = [];
  for (const a of S4) {
    const face = new THREE.Group();
    face.rotation.y = a;
    const hub = new THREE.Group();
    hub.position.set(0, LEVELS.dial, cw + 0.05);
    const hand = (len, w, key, color, z) => dyn((q) => {
      q.add(key, extrude([[-w * 0.5, -len * 0.2], [w * 0.5, -len * 0.2], [w * 0.28, len * 0.12], [w * 0.5, len * 0.5], [w * 0.95, len * 0.66], [w * 0.22, len * 0.78], [0, len], [-w * 0.22, len * 0.78], [-w * 0.95, len * 0.66], [-w * 0.5, len * 0.5], [-w * 0.28, len * 0.12]], 0.04, [circlePts(w * 0.34, 10, 0, len * 0.64).reverse()]), T(0, 0, z), color);
      q.add(key, cyl(w * 0.9, w * 0.9, 0.06, 18), T(0, 0, z, Math.PI / 2), color);
      q.add(key, cyl(w * 0.75, w * 0.75, 0.05, 14), T(0, -len * 0.2, z, Math.PI / 2), color);
    }, 'hand');
    const hour = hand(DIAL_R * 0.6, 0.24, 'iron', '#2a2d36', 0.06), minute = hand(DIAL_R * 0.9, 0.17, 'iron', '#2a2d36', 0.13);
    hub.add(hour, minute, dyn((q) => q.add('brass', cyl(0.12, 0.08, 0.1, 14), T(0, 0, 0.2, Math.PI / 2), PAL.brass), 'boss'));
    face.add(hub);
    tower.add(face);
    hands.push({ hour, minute });
  }

  // Motion work in the open chamber, front and back.
  const works = [];
  const Wm = MOTION, dist = ((Wm.minute + Wm.inter) * Wm.m) / 2;
  for (const a of [0, Math.PI]) {
    const g = new THREE.Group();
    g.rotation.y = a;
    const cy = 18.1, mk = (N, width, spokes, color, key, z) => dyn((q) => addGear(q, key, { N, m: Wm.m, width, bore: 0.08, spokes, color, m4: T(0, 0, z) }), 'motion');
    const minute = mk(Wm.minute, 0.16, 0, PAL.brass, 'brass', 2.35), hour = mk(Wm.hour, 0.12, 6, PAL.bronze, 'bronze', 2.05), inter = new THREE.Group();
    inter.add(mk(Wm.inter, 0.12, 6, PAL.copper, 'copper', 2.35), mk(Wm.interPinion, 0.18, 0, PAL.brass, 'brass', 2.05));
    for (const m of [minute, hour]) m.position.set(-dist / 2, cy, 0);
    inter.position.set(dist / 2, cy, 0);
    const posts = dyn((q) => { for (const x of [-dist / 2, dist / 2]) { q.add('iron', cyl(0.05, 0.05, 1.5, 10), T(x, cy, 1.8, Math.PI / 2), PAL.iron); q.box('iron', 0.14, 2.6, 0.12, x, cy - 1.4, 1.45, PAL.iron); } q.box('iron', 4.4, 0.16, 0.2, 0, cy, 1.45, PAL.iron); }, 'arbors');
    g.add(minute, hour, inter, posts);
    tower.add(g);
    works.push({ minute, hour, inter, dir: a === 0 ? 1 : 1 });
  }
  // Pendulum with a real period for its length, and a 30-tooth escape wheel it releases.
  const pendulum = new THREE.Group();
  pendulum.position.set(0, 20.2, 0);
  const L = 3.4;
  pendulum.add(dyn((q) => { q.rod('wood', [0, 0, 0], [0, -L, 0], 0.045, '#6b4a30', 7); q.add('brass', lathe([[0, -0.1], [0.36, -0.06], [0.46, 0], [0.36, 0.06], [0, 0.1]], 28), T(0, -L, 0, Math.PI / 2), PAL.brass); q.add('brass', extrude([[-0.5, -0.36], [-0.42, -0.42], [0, 0.08], [0.42, -0.42], [0.5, -0.36], [0.06, 0.2], [-0.06, 0.2]], 0.08), T(0, 0, 0.18), PAL.brass); }, 'pendulum'));
  const escape = dyn((q) => { const pts = []; for (let i = 0; i < 30; i++) { const t = (i / 30) * TAU; pts.push([Math.cos(t) * 0.42, Math.sin(t) * 0.42], [Math.cos(t + 0.16) * 0.55, Math.sin(t + 0.16) * 0.55]); } q.add('brass', extrude(pts, 0.05, [0, 1, 2, 3].map((i) => circlePts(0.12, 10, Math.cos((i * TAU) / 4) * 0.24, Math.sin((i * TAU) / 4) * 0.24).reverse())), T(), PAL.brass); }, 'escape');
  escape.position.set(0, 19.25, 0.18);
  tower.add(pendulum, escape);

  // Main shaft from the engine, visible through the open arches of the hall.
  const shaft = dyn((q) => {
    q.add('iron', cyl(0.32, 0.32, 25, 16), T(0, 3.2, 0), PAL.iron);
    for (const y of [1.4, 3.4, 8, 12]) { q.add('brass', cyl(0.46, 0.46, 0.3, 16, 0.04), T(0, y, 0), PAL.brass); for (let i = 0; i < 6; i++) { const t = (i / 6) * TAU; q.rivet('iron', Math.cos(t) * 0.47, y, Math.sin(t) * 0.47, 0.05, PAL.iron); } }
  }, 'mainshaft');
  tower.add(shaft);

  const bell = new THREE.Group();
  bell.position.set(0, LEVELS.roof - 0.55, 0);
  bell.add(dyn((q) => {
    q.add('bronze', lathe([[0, -0.25], [0.35, -0.28], [0.48, -0.5], [0.56, -1.2], [0.72, -1.65], [0.98, -1.95], [0.94, -2.0], [0.66, -1.7], [0.48, -1.2], [0, -0.45]], 28, { crease: 0.9 }), T(), PAL.bronze);
    q.add('iron', torus(0.16, 0.05, 14, 6), T(0, -0.16, 0, Math.PI / 2), PAL.iron); q.add('wood', box(4.4, 0.26, 0.3, 0.03), T(0, 0.02, 0), PAL.timber);
    q.rod('iron', [0, -0.5, 0], [0, -1.85, 0], 0.04, PAL.iron, 6); q.ball('iron', 0.16, 0, -1.9, 0, PAL.iron, 10);
  }, 'bell'));
  tower.add(bell);

  const armillary = new THREE.Group();
  armillary.position.set(0, LEVELS.roof + 12, 0);
  const rings = [];
  for (const [r, rx, rz] of [[1.15, 0, 0], [1.05, 0.41, 0], [0.94, Math.PI / 2, 0.3]]) {
    const pivot = new THREE.Group();
    pivot.rotation.set(rx, 0, rz);
    const ring = dyn((q) => { q.add('brass', lathe([[r - 0.02, -0.07], [r + 0.03, -0.07], [r + 0.03, 0.07], [r - 0.02, 0.07], [r - 0.02, -0.07]], 56), T(), PAL.brass); q.ball('copper', 0.09, r, 0, 0, PAL.copper, 9); }, 'armillary');
    pivot.add(ring); armillary.add(pivot); rings.push(ring);
  }
  armillary.add(dyn((q) => { q.add('glow', sphere(0.2, 14, 9), T(), '#ffb35c'); q.rod('brass', [0, -1.7, 0], [0, 1.5, 0], 0.035, PAL.brass, 7); }, 'sun'));
  // Swallow weathervane, emblem of the city.
  const vane = dyn((q) => q.add('brass', extrude([[0.75, 0], [0.45, 0.12], [0.1, 0.1], [-0.1, 0.55], [-0.28, 0.6], [-0.12, 0.08], [-0.4, 0.05], [-0.85, 0.2], [-0.62, 0.0], [-0.85, -0.16], [-0.35, -0.06], [0.2, -0.1], [0.5, -0.06]], 0.05), T(0, 1.75, 0), PAL.brass), 'vane');
  armillary.add(vane);
  tower.add(armillary);

  const cab = dyn((q) => {
    q.box('brass', 1.02, 0.08, 1.02, 0, 0.04, 0, PAL.brass); q.box('brass', 1.02, 0.08, 1.02, 0, 1.45, 0, PAL.brass); q.add('verdigris', lathe([[0.7, 0], [0.5, 0.18], [0.1, 0.3], [0, 0.3]], 4, { start: Math.PI / 4 }), T(0, 1.48, 0), PAL.verdigris);
    for (const x of [-0.48, 0.48]) for (const z of [-0.48, 0.48]) q.box('brass', 0.05, 1.4, 0.05, x, 0.75, z, PAL.brass);
    for (const [x, z, w, d] of [[0.48, 0, 0.015, 0.92], [0, 0.48, 0.92, 0.015], [0, -0.48, 0.92, 0.015]]) q.add('glass', box(w, 1.3, d), T(x, 0.75, z), '#cfe6e0');
    q.add('lamp', sphere(0.07, 8, 6), T(0, 1.3, 0), '#ffc070', [0.02, 0]); q.rod('iron', [0, 1.7, 0], [0, 2.2, 0], 0.025, PAL.iron, 5);
  }, 'tower-lift');
  cab.position.set(ex, LEVELS.terrace + 0.2, 0);
  tower.add(cab);

  /* ---- simulation --------------------------------------------------------------- */
  const swing = new Spring(0, 0.42, 0.06), vaneS = new Spring(0, 0.5, 0.25);
  let strikes = 0, nextStrike = 0, lastHour = null, liftT = 0;
  const period = TAU * Math.sqrt(L / 9.81);
  ctx.onUpdate((dt, s) => {
    const h = s.hour, minuteA = -(h % 1) * TAU, hourA = -((h % 12) / 12) * TAU;
    for (const f of hands) { f.minute.rotation.z = minuteA; f.hour.rotation.z = hourA; }
    const total = -h * TAU; // minute arbor angle, continuous over the day
    for (const w of works) {
      const i = Math.PI + Math.PI / Wm.inter - (total * Wm.minute) / Wm.inter;
      w.minute.rotation.z = total; w.inter.rotation.z = i;
      // Hour wheel, driven by the pinion fixed to the intermediate arbor.
      w.hour.rotation.z = Math.PI / Wm.hour - ((i - Math.PI) * Wm.interPinion) / Wm.hour;
    }
    const p = (s.time % period) / period;
    pendulum.rotation.z = 0.13 * Math.cos(p * TAU);
    const beat = Math.floor(s.time / (period / 2)), f = (s.time / (period / 2)) % 1;
    escape.rotation.z = -((beat + Math.min(1, f * 9)) * TAU) / 60;
    shaft.rotation.y = s.engine.angle('main');
    rings[0].rotation.y = s.time * 0.11; rings[1].rotation.y = -s.time * 0.17; rings[2].rotation.y = (h / 24) * TAU;
    vaneS.target += Math.atan2(Math.sin(-s.windAngle - vaneS.target), Math.cos(-s.windAngle - vaneS.target));
    vane.rotation.y = vaneS.step(dt);
    // The bell strikes the hours; swing is a lightly damped oscillator that each blow excites.
    const H = Math.floor(h);
    if (lastHour !== null && H !== lastHour && s.cycling) { strikes = H % 12 || 12; nextStrike = 0; if (s.daySpeed > 0.12) strikes = Math.min(strikes, 3); }
    lastHour = H;
    if (strikes > 0 && (nextStrike -= dt) <= 0) { strikes--; nextStrike = 1.5; swing.v += 0.9; ctx.emit('bell'); }
    swing.target = 0;
    bell.rotation.x = swing.step(dt);
    // Lift: rest at each end, ease between floors.
    liftT = (liftT + dt / 26) % 1;
    const e = (x) => x * x * (3 - 2 * x), tr = liftT < 0.14 ? 0 : liftT < 0.5 ? e((liftT - 0.14) / 0.36) : liftT < 0.64 ? 1 : 1 - e((liftT - 0.64) / 0.36);
    cab.position.y = lerp(LEVELS.terrace + 0.2, LEVELS.gallery + 0.15, tr);
  });

  ctx.towerGroup = tower;
  ctx.select({
    id: 'tower', title: 'The Meridian Tower', kicker: 'Clock, bell and pilot light', objects: [tower],
    text: 'Raised in the first year aloft, so that a city with no horizon could agree on noon. The shaft in the hall comes straight up from the engine; the hands take one turn for every twelve through the 15:45 and 12:48 wheels in the open chamber below the dials.',
    facts: (s) => [['Local time', s.clock], ['Pendulum beat', `${(period / 2).toFixed(2)} s`], ['Motion work', '12 : 1'], ['Height', `${(LEVELS.roof + 13.8).toFixed(0)} m`]],
    proxy: [{ c: [0, Y0 + 12, 0], s: [9.4, 24, 9.4] }, { c: [0, Y0 + 33, 0], s: [7, 20, 7] }], view: { target: [0, Y0 + 22, 0], yaw: 0.45, pitch: 0.08, dist: 46 },
  });
}

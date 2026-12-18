import {
  T,
  PI,
  D,
  S,
  C,
  V,
  R,
  pick,
  group,
  joint,
  local,
  box,
  bevel,
  orb,
  tor,
  cyl,
  tube,
  put,
  beam,
  shape,
  surface,
  tier,
  rail,
  ring,
  tasks,
  site,
  trees,
  river,
  core,
  smokestacks,
} from './atelier.js';
import { tree, lamp, flag, festoon } from './town.js';
function stone(p, x, y, z, r) {
  let g = group(p, x, y, z);
  g.scale.setScalar(r);
  let rows = [],
    N = 72;
  let d = Array.from({ length: N }, (_, i) => R(-0.25, 0.25) + 0.21 * C(i * 0.61));
  for (let [j, [h, w]] of [
    [0, 9.68],
    [-0.32, 9.73],
    [-0.49, 9.52],
    [-1.05, 9.46],
    [-1.27, 9.14],
    [-2, 8.68],
    [-2.3, 8.17],
    [-3.12, 6.07],
    [-3.39, 4.14],
  ].entries()) {
    let row = [];
    ring(N, (a, s, c, i) => {
      let q = w + d[i] + (j ? R(-0.127, 0.127) : 0);
      row.push([q * s, h + (j ? R(-0.11, 0.11) : 0), q * c]);
    });
    row.push(row[0]);
    rows.push(row);
    if (j)
      surface(
        g,
        ['grass', 'grass', 'stone', 0x936253, 0x674238, 0x794e43, 0x433939, 0x3e3940, 'iron'][j],
        [row, rows[j - 1]],
        undefined,
        false,
      );
  }
  cyl(g, 'grass', 0, -0.025, 0, 9.753, 0.156, 9.753, 80);
  for (let i = 0; i < 83; i++) {
    let a = R(0, D),
      rr = R(7.98, 9.02);
    cyl(
      g,
      pick([0x775145, 0x503f3a, 0x453339, 0x99664b]),
      S(a) * rr,
      -1.78,
      C(a) * rr,
      R(0.27, 0.67),
      R(1.2, 2.56),
      R(0.54, 1.1),
      6,
      R(-0.2, 0.2),
      R(),
      R(-0.13, 0.13),
    );
  }
  ring(66, (a, s, c, i) => {
    if (c > 0 && s < -0.25 && s > -0.57) return;
    let h = R(0.22, 1);
    orb(g, pick(['grass', 'leaf', 'lime', 0x728f34]), 9.445 * s, 0.055, 9.445 * c, 0.57, h * 0.53, 0.58, 1, trees);
    for (let j = 0; j < 3; j++)
      orb(
        g,
        pick(['leaf', 'pine', 'grass']),
        9.704 * s,
        -0.15 - j * h * 0.35,
        9.704 * c,
        0.32 - j * 0.077,
        0.39,
        0.313 - j * 0.065,
        0,
        trees,
      );
  });
}
const arc = (r, a, y) => [S(a) * r, y, C(a) * r];
function aqueduct(p) {
  const points = [];
  for (let i = 0; i <= 42; i++) {
    let z = 2.13 + i * 0.182,
      x = -2.53 + S((z - 3) * 0.88) * 0.65 - 0.136 * (z - 3);
    points.push([x, z]);
  }
  for (let [r, y, k] of [
    [1.075, 0.11, 'sand'],
    [0.857, 0.164, 'water'],
  ])
    surface(
      p,
      k,
      points.map(([x, z], i) => [
        [x - r * (1 + 0.12 * S(i * 0.3)), y, z],
        [x + r * (1 + 0.12 * S(i * 0.3)), y, z],
      ]),
      undefined,
      true,
    );
  cyl(p, 'cream', -2.31, 0.09, 4.67, 1.55, 0.096, 1.55, 42);
  cyl(p, 'water', -2.31, 0.137, 4.67, 1.42, 0.073, 1.42, 42);
  for (let j = 0; j < 60; j++) {
    let [x, z] = pick(points);
    orb(
      p,
      pick(['cream', 'stone', 'sand', 'leaf']),
      x + (R() < 0.5 ? -1 : 1) * R(0.87, 1.02),
      0.145,
      z,
      R(0.067, 0.182),
      0.12,
      0.135,
      0,
    );
  }
  const x = points.at(-1)[0];
  let waterfall = river.clone();
  waterfall.side = T.DoubleSide;
  waterfall.transparent = true;
  waterfall.opacity = 0.85;
  waterfall.depthWrite = false;
  let flows = [];
  for (let i = 0; i < 16; i++) {
    let a = x - 0.91 + i * 0.119,
      L = R(9.7, 14.7);
    let rows = Array.from({ length: 21 }, (_, u) => {
      let t = u / 20;
      return [
        [a + 0.18 * t, 0.19 - L * t * t, 9.22 + t * 2.27],
        [a + 0.139 + 0.18 * t, 0.19 - L * t * t, 9.22 + t * 2.27],
      ];
    });
    surface(p, pick([0x62dbdf, 0x30bad4, 0xb6ffff, 0x45cfdf]), rows, waterfall);
    for (let j = 0; j < 3; j++) flows.push([a, R(), L]);
  }
  let drops = new T.InstancedMesh(
    new T.SphereGeometry(1, 5, 4),
    new T.MeshBasicMaterial({ color: 0xd0ffff, transparent: true, opacity: 0.77 }),
    flows.length,
  );
  drops.live = true;
  drops.frustumCulled = false;
  p.add(drops);
  let dummy = new T.Object3D();
  tasks.push((o) => {
    flows.forEach(([a, b, l], i) => {
      let t = (b + o.t * 0.62) % 1;
      dummy.position.set(a + 0.16 * t, 0.214 - l * t * t, 9.24 + t * 2.27);
      dummy.rotation.x = -0.14;
      dummy.scale.set(0.025, 0.042 + 0.87 * t, 0.025);
      dummy.updateMatrix();
      drops.setMatrixAt(i, dummy.matrix);
    });
    drops.instanceMatrix.needsUpdate = true;
  });
  let b = local(p, -3.13, 0.25, 6.48, 0.14);
  for (let j = -8; j <= 8; j++)
    box(b, 'oak', j * 0.207, 0.41 - 0.005 * j * j, 0, 0.204, 0.129, 1.044, 0, 0, -0.048 * j);
  for (let u of [-1, 1]) {
    let pts = [];
    for (let j = -4; j <= 4; j++) {
      let h = 0.82 - 0.02 * j * j;
      pts.push([j * 0.412, h, u * 0.49]);
      cyl(b, 'wood', j * 0.412, h - 0.215, u * 0.49, 0.033, 0.48, 0.033, 7);
    }
    tube(b, 'gold', pts, 0.037);
  }
  site('落云水道', '清水从蓄水池经过拱桥，在列车下方流入云海。', [x, -0.32, 9.65], 1.43, [2.8, 1.58, 7.39]);
}
function railway(p) {
  let r = 10.28;
  for (let [a, k, y, t] of [
    [r, 'dark', 0.924, 0.175],
    [r - 0.248, 'brass', 1.161, 0.052],
    [r + 0.248, 'brass', 1.161, 0.052],
    [r, 'wood', 1.05, 0.113],
  ])
    tor(p, k, 0, y, 0, a, t, PI / 2, 0, 0, 144);
  ring(224, (a, s, c) => box(p, 'oak', s * r, 1.059, c * r, 0.15, 0.092, 0.81, 0, a));
  ring(36, (a, s, c, i) => {
    if (i === 34) return;
    beam(p, 'iron', arc(8.36, a, -1.74), arc(r, a, 0.95), 0.133);
    beam(p, 'brass', arc(9.04, a, -0.52), arc(r, a + 0.109, 0.94), 0.073);
    beam(p, 'wood', arc(9.36, a, 0.03), arc(r + 0.38, a, 0.98), 0.098);
    cyl(p, 'gold', s * r, 0.813, c * r, 0.18, 0.11, 0.18, 10);
  });
  let coaches = [];
  for (let j = 0; j < 5; j++) {
    let g = joint(p);
    coaches.push(g);
    box(g, 'dark', 0, 0.245, 0, 1.39, 0.18, 0.661);
    for (let s of [-1, 1])
      for (let c of [-1, 1]) {
        cyl(g, 'black', s * 0.42, 0.142, 0.276 * c, 0.166, 0.135, 0.166, 12, PI / 2);
        cyl(g, 'gold', s * 0.42, 0.142, 0.36 * c, 0.09, 0.028, 0.09, 10, PI / 2);
      }
    if (j === 0) {
      cyl(g, 'sea', 0.151, 0.533, 0, 0.238, 0.826, 0.238, 18, 0, 0, PI / 2);
      cyl(g, 'gold', 0.566, 0.533, 0, 0.212, 0.12, 0.212, 16, 0, 0, PI / 2);
      cyl(g, 'lit', 0.64, 0.533, 0, 0.102, 0.045, 0.102, 12, 0, 0, PI / 2);
      cyl(g, 'iron', 0.35, 0.88, 0, 0.095, 0.33, 0.14, 9);
      box(g, 'red', -0.403, 0.61, 0, 0.49, 0.633, 0.609);
      box(g, 'dark', -0.403, 0.966, 0, 0.63, 0.11, 0.83);
      box(g, 'lit', -0.426, 0.74, 0, 0.26, 0.223, 0.642);
    } else {
      bevel(g, j % 2 ? 'red' : 'sea', 0, 0.56, 0, 1.306, 0.61, 0.69, 0.069);
      box(g, 'cream', 0, 0.518, 0, 1.308, 0.066, 0.713);
      for (let u = -2; u < 3; u++) box(g, 'lit', u * 0.242, 0.693, 0, 0.179, 0.228, 0.71);
      bevel(g, 'dark', 0, 0.931, 0, 1.421, 0.172, 0.794, 0.068);
    }
  }
  tasks.push((o) =>
    coaches.forEach((g, j) => {
      let a = 0.257 + o.t * 0.132 - j * 0.146;
      g.position.set(r * S(a), 1.211, r * C(a));
      g.rotation.y = a;
    }),
  );
  smokestacks.push(() => coaches[0].localToWorld(V(0.35, 1.01, 0)));
  // Street circuit
  for (let r of [8.07, 4.61]) {
    cyl(p, 'sand', 0, 0.041, 0, r + 0.286, 0.041, r + 0.286, 96);
    cyl(p, 'grass', 0, 0.05, 0, r - 0.272, 0.042, r - 0.272, 96);
  }
  for (let j = 0; j < 12; j++) {
    let g = joint(p),
      a = R(0.13, 3.46),
      v = R(0.019, 0.042);
    cyl(g, pick(['red', 'sea', 'honey', 'slate']), 0, 0.176, 0, 0.104, 0.21, 0.063, 8);
    orb(g, 'cream', 0, 0.342, 0, 0.074);
    cyl(g, 'wood', 0, 0.415, 0, 0.096, 0.055, 0.052, 8);
    let legs = [-1, 1].map((k) => {
      let m = joint(g, k * 0.04, 0.123, 0);
      box(m, 'iron', 0, -0.059, 0, 0.043, 0.13, 0.044);
      return m;
    });
    tasks.push((o) => {
      let t = 1.96 + 1.754 * S(o.t * v + a);
      g.position.set(S(t) * 8.07, 0.116 + 0.015 * S(8 * o.t + j), C(t) * 8.07);
      g.rotation.y = t + PI / 2;
      legs[0].rotation.x = 0.46 * S(8 * o.t + j);
      legs[1].rotation.x = -legs[0].rotation.x;
    });
  }
}
function dock(p, sign) {
  let x = 14.44 * sign,
    z = sign > 0 ? -2.73 : 1.17;
  stone(p, x, 0, z, 0.224);
  cyl(p, 'dark', x, -1.07, z, 1.03, 0.61, 1.43);
  tor(p, 'gold', x, -1.2, z, 1.16, 0.097);
  cyl(p, 'brass', x, -1.76, z, 0.24, 0.97, 0.91, 12);
  orb(p, 'aqua', x, -2.18, z, 0.235);
  let rotor = joint(p, x, -1.55, z);
  ring(5, (a, s, c) => box(rotor, 'sea', s * 1.18, 0, c * 1.18, 0.38, 0.11, 1.44, 0.2, a));
  tasks.push((o) => (rotor.rotation.y = o.eng * 3 * sign));
  let a = sign * 8.68;
  for (let j = 0; j < 30; j++) {
    let t = j / 29;
    box(
      p,
      'oak',
      a + (x - a) * t,
      1.22 + 1.82 * S(PI * t),
      z,
      0.247,
      0.125,
      1.018,
      0,
      0,
      0.766 * sign * C(PI * t),
    );
  }
  for (let u of [-1, 1]) {
    let pts = [];
    for (let j = 0; j <= 10; j++) {
      let t = j * 0.1,
        X = a + (x - a) * t,
        h = 1.22 + 1.82 * S(PI * t);
      cyl(p, 'wood', X, h + 0.22, z + 0.45 * u, 0.051, 0.61, 0.049, 8);
      pts.push([X, h + 0.51, z + 0.45 * u]);
    }
    tube(p, 'brass', pts, 0.034);
    beam(p, 'iron', [a, -0.54, z + 0.41 * u], [sign * 10.39, 2.63, z + 0.41 * u], 0.087);
    beam(p, 'iron', [x, -0.45, z + 0.41 * u], [sign * 11.93, 2.89, z + 0.41 * u], 0.087);
  }
  for (let t of [a, x]) {
    cyl(p, 'stone', t, 0.61, z, 0.74, 1.22);
    cyl(p, 'sand', t, 1.22, z, 0.84, 0.168);
  }
  for (let i = 0; i < 7; i++) box(p, 'oak', x, 1.26 - 0.17 * i, z + 0.694 + 0.19 * i, 0.925, 0.18, 0.24);
  tree(p, x + sign * 1.22, 0, z + 0.68, 1.57, 2);
  lamp(p, x, 0.11, z + 1.89);
  if (sign === 1) {
    // Signal beacon
    cyl(p, 'ivory', x, 1.83, z - 0.643, 0.551, 3.62, 0.367, 14);
    for (let i = 0; i < 3; i++)
      cyl(p, 'red', x, 1.37 + i * 0.83, z - 0.643, 0.53 - i * 0.041, 0.41, 0.51 - i * 0.041, 14);
    cyl(p, 'dark', x, 3.73, z - 0.643, 0.773, 0.18);
    rail(p, x, 3.76, z - 0.643, 0.718, 16, 0.325);
    cyl(p, 'lit', x, 4.14, z - 0.643, 0.348, 0.709);
    cyl(p, 'sea', x, 4.77, z - 0.643, 0.667, 0.626, 0.039);
    flag(p, x, 5.06, z - 0.643, 0.655);
    let q = joint(p, x, 4.18, z - 0.643);
    box(q, 'gold', 0, 0, 0.36, 0.494, 0.426, 0.163);
    orb(q, 'aqua', 0, 0, 0.513, 0.161);
    tasks.push((o) => (q.rotation.y = o.t));
    site(
      '云海灯塔',
      '旋转的信号镜为浮岛测定方向。北极星是这里不动的航标。',
      [x, 2.45, z - 0.45],
      1.53,
      [2, 1.7, 8],
    );
  } else {
    let k = group(p, x, 0.03, z - 0.67);
    cyl(k, 'wood', 0, 1.87, 0, 0.153, 3.7, 0.12, 12);
    cyl(k, 'sea', 0, 3.44, 0, 0.847, 0.67, 0.17, 10);
    box(k, 'brass', 0.207, 2.72, 0, 2.497, 0.146, 0.2);
    beam(k, 'dark', [-0.13, 1.56, 0], [1.31, 2.76, 0], 0.076);
    flag(k, 0, 3.73, 0, 0.76);
    let lift = joint(k, 1.26, 0, 0);
    box(lift, 'oak', 0, 0, 0, 0.633, 0.536, 0.63);
    for (let x of [-0.211, 0.211]) box(lift, 'brass', x, 0, 0, 0.061, 0.579, 0.69);
    let cable = joint(k, 1.26, 2.72, 0);
    cyl(cable, 'iron', 0, -0.5, 0, 0.022, 1, 0.022, 8);
    tasks.push((o) => {
      lift.position.y = 1.19 + 0.831 * S(o.eng * 0.74);
      cable.scale.y = 2.72 - lift.position.y;
    });
    site(
      '西风邮局',
      '飞艇投下的信件从吊篮转运到站台，再由小火车送往全城。',
      [x, 1.9, z],
      1.67,
      [-2.8, 1.56, 8.44],
    );
  }
}
export function island(p) {
  stone(p, 0, 0, 0, 1);
  railway(p);
  aqueduct(p);
  dock(p, 1);
  dock(p, -1);
  for (let i = 0; i < 320; i++) {
    let a = R(0, D),
      r = R(4.71, 9.38),
      x = S(a) * r,
      z = C(a) * r;
    if (z > 1 && x < 0.3 && x > -5) continue;
    let h = R(0.075, 0.243);
    cyl(p, pick(['leaf', 'lime', 'grass']), x, h * 0.5 + 0.068, z, 0.072, h, 0, 4);
    if (i % 2 === 0) orb(p, pick(['ivory', 'rose', 'honey']), x, h + 0.072, z, 0.057, 0.069, 0.056, 0);
  }
}

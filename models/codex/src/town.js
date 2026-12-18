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
  sites,
  site,
  textile,
  trees,
  smokestacks,
} from './atelier.js';
export function flag(p, x, y, z, s = 1) {
  let f = joint(p, x, y, z);
  f.scale.setScalar(s);
  cyl(f, 'brass', 0, 0.73, 0, 0.029, 1.5);
  orb(f, 'gold', 0, 1.52, 0, 0.072);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 10; i++) {
      let a = i / 10,
        b = a + 0.1,
        u = 1.43 - j * 0.22,
        v = u - 0.217;
      shape(
        f,
        j ? 'coral' : 'red',
        [
          [a, u],
          [b, u],
          [b - (i === 9 && j === 0 ? 0.18 : 0), v],
          [a, v],
        ],
        0,
        0.023,
        0,
        textile,
      );
    }
}
export function lamp(p, x, y, z, h = 1) {
  cyl(p, 'iron', x, y + h * 0.5, z, 0.043, h, 0.03, 8);
  cyl(p, 'brass', x, y + 0.08, z, 0.085, 0.16, 0.06, 8);
  cyl(p, 'lit', x, y + h + 0.05, z, 0.072, 0.22, 0.097, 6);
  cyl(p, 'iron', x, y + h + 0.21, z, 0.14, 0.12, 0.02, 6);
}
export function tree(p, x, y, z, h = 1.2, kind = 0) {
  cyl(p, 'wood', x, y + h * 0.28, z, h * 0.048, h * 0.56, h * 0.024, 7);
  let k = pick([0x477839, 0x659434, 0x8ca831, 0x27604a, 0x97b93e, 0xc4b431]);
  if (kind === 1) {
    for (let i = 0; i < 3; i++)
      cyl(
        p,
        i === 2 ? 'leaf' : 'pine',
        x,
        y + h * (0.45 + 0.2 * i),
        z,
        h * (0.245 - i * 0.04),
        h * 0.53,
        0,
        8,
        0,
        R(),
        0,
        trees,
      );
  } else if (kind === 2) orb(p, 'pine', x, y + h * 0.58, z, h * 0.135, h * 0.54, h * 0.135, 1, trees);
  else {
    orb(p, k, x, y + h * 0.72, z, h * 0.34, h * 0.37, h * 0.33, 1, trees);
    for (let j of [-1, 1])
      orb(p, k, x + j * h * 0.21, y + h * R(0.5, 0.78), z + 0.08, h * 0.2, h * 0.23, h * 0.21, 0, trees);
  }
}
function arched(p, k, x, y, z, w, h) {
  const b = h - w / 2;
  box(p, k, x, y + b * 0.5, z, w, b, 0.048);
  cyl(p, k, x, y + b, z, w / 2, 0.05, w / 2, 16, PI / 2);
}
function pane(p, x, y, z, w, h, on, trim = 'wood') {
  arched(p, trim, x, y, z, w, h);
  arched(p, on ? 'lit' : 'glass', x, y + 0.03, z + 0.024, w * 0.76, h - 0.073);
  box(p, 'dark', x, y + h * 0.45, z + 0.054, 0.029, h * 0.84, 0.032);
  box(p, 'dark', x, y + h * 0.56, z + 0.055, w * 0.8, 0.032, 0.036);
  box(p, 'cream', x, y, z + 0.045, w + 0.105, 0.07, 0.155);
}
export function festoon(p, a, b, dip = 0.5, n = 12) {
  let pts = [],
    f = (t) => [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t - 4 * dip * t * (1 - t),
      a[2] + (b[2] - a[2]) * t,
    ];
  for (let i = 0; i <= n; i++) pts.push(f(i / n));
  tube(p, 'wood', pts, 0.012, n * 2);
  for (let j = 1; j < n; j++) {
    let [x, y, z] = pts[j];
    cyl(p, ['red', 'honey', 'sea', 'ivory'][j % 4], x, y - 0.106, z, 0.012, 0.225, 0.112, 3, 0, 0.6);
    if (j % 3 === 0) orb(p, 'lit', x, y + 0.01, z, 0.052);
  }
}
function house(p, x, y, z, scale, ang, id) {
  let g = local(p, x, y, z, ang);
  g.scale.setScalar(scale);
  const w = R(1.27, 1.7),
    d = R(1.15, 1.54),
    h = pick([1.35, 1.63, 1.96]),
    r = R(0.65, 1.07);
  const wall = pick(['cream', 'ivory', 0xffbf75, 0xf4ad66, 0xffeac6, 0xf1b783]),
    roof = pick(['red', 'red', 'coral', 'sea', 'slate', 'copper']);
  box(g, wall, 0, h / 2, 0, w, h, d);
  box(g, 'stone', 0, 0.13, 0, w + 0.08, 0.26, d + 0.08);
  shape(
    g,
    wall,
    [
      [-w / 2, h],
      [w / 2, h],
      [0, h + r],
    ],
    -d / 2,
    d,
  );
  for (let j of [-1, 1]) {
    let a = Math.atan2(r, w / 2),
      l = Math.hypot(w / 2, r) + 0.18;
    box(g, roof, (j * w) / 4, h + r * 0.5, 0, l, 0.128, d + 0.34, 0, 0, -j * a);
    for (let u = 0; u < 5; u++) {
      let t = (u + 0.6) / 5;
      box(g, roof, j * (w * 0.5 + 0.085) * t, h + r * (1 - t) + 0.092, 0, 0.074, 0.055, d + 0.34, 0, 0, -j * a);
    }
    box(g, 'wood', j * (w / 2 - 0.04), h / 2, d / 2, 0.095, h, 0.085);
    box(g, 'wood', j * (w / 2 - 0.04), h / 2, -d / 2, 0.095, h, 0.085);
    for (let u of [-1, 1])
      beam(
        g,
        'cream',
        [j * (w / 2 + 0.13), h - 0.086, u * (d / 2 + 0.181)],
        [0, h + r + 0.072, u * (d / 2 + 0.181)],
        0.048,
      );
    let side = local(g, (j * w) / 2, 0, 0, (j * PI) / 2);
    for (let u of [-0.28, 0.28]) pane(side, u, 0.37, 0, 0.31, 0.59, R() > 0.34);
    if (h > 1.5) pane(side, 0, 1.08, 0, 0.32, 0.46, true);
  }
  cyl(g, roof, 0, h + r + 0.054, 0, 0.085, d + 0.45, 0.085, 10, PI / 2);
  for (let a of [0, PI]) {
    let e = local(g, 0, 0, 0, a),
      f = d / 2;
    box(e, 'wood', 0, h - 0.055, f, w, 0.094, 0.09);
    arched(e, 'wood', -0.26, 0.07, f + 0.015, 0.42, 0.78);
    orb(e, 'gold', -0.15, 0.41, f + 0.057, 0.035);
    pane(e, 0.31, 0.34, f + 0.018, 0.352, 0.505, true);
    if (h > 1.54) for (let u of [-0.31, 0.31]) pane(e, u, 1.03, f + 0.02, 0.32, 0.46, R() > 0.28);
    cyl(e, 'brass', 0, h + 0.225, f + 0.037, 0.162, 0.072, 0.162, 16, PI / 2);
    cyl(e, 'lit', 0, h + 0.225, f + 0.08, 0.107, 0.02, 0.107, 16, PI / 2);
  }
  if (id % 3 !== 1) {
    for (let i = -3; i <= 3; i++)
      box(g, i % 2 ? 'ivory' : id % 2 ? 'red' : 'sea', i * 0.181, 0.96, d / 2 + 0.202, 0.182, 0.064, 0.53, 0.34);
    beam(g, 'wood', [-0.63, 0.78, d / 2 + 0.38], [0.63, 0.78, d / 2 + 0.38], 0.026);
    box(g, 'oak', 0.45, 0.225, d / 2 + 0.23, 0.47, 0.39, 0.28);
    for (let i = 0; i < 5; i++) orb(g, i % 2 ? 'red' : 'lime', 0.28 + i * 0.073, 0.44, d / 2 + 0.22, 0.063);
  }
  const cy = h + r + 0.12;
  box(g, 'wood', -0.31, cy - 0.36, -0.33, 0.24, 0.85, 0.24);
  box(g, 'stone', -0.31, cy + 0.075, -0.33, 0.31, 0.14, 0.31);
  if (id % 3 === 0) {
    g.updateWorldMatrix(true, false);
    smokestacks.push(g.localToWorld(V(-0.31, cy + 0.18, -0.33)));
  }
  if (id % 4 === 0) {
    beam(g, 'iron', [w * 0.5, 0.88, 0.35], [w * 0.5 + 0.48, 0.88, 0.35], 0.027);
    box(g, 'sea', w * 0.5 + 0.29, 0.66, 0.35, 0.32, 0.28, 0.068);
    orb(g, 'gold', w * 0.5 + 0.29, 0.68, 0.39, 0.074);
  }
}
function spire(p, y, r, h, n = 12) {
  let profile = [
    [0, 1],
    [0.07, 0.94],
    [0.13, 0.72],
    [0.48, 0.38],
    [0.85, 0.18],
    [1, 0.025],
  ];
  for (let i = 1; i < profile.length; i++) {
    let [a, u] = profile[i - 1],
      [b, v] = profile[i];
    cyl(
      p,
      i === 1 ? 'gold' : i === 2 ? 'patina' : 'sea',
      0,
      y + ((a + b) * h) / 2,
      0,
      r * u,
      h * (b - a),
      r * v,
      n,
    );
  }
  ring(n, (a, s, c) => {
    for (let i = 1; i < profile.length; i++) {
      let [b, v] = profile[i],
        [d, u] = profile[i - 1];
      beam(p, 'brass', [s * r * u, y + d * h, c * r * u], [s * r * v, y + b * h, c * r * v], 0.019 * r);
    }
  });
  orb(p, 'gold', 0, y + h, 0, 0.108 * r);
}
function clock(p) {
  const g = local(p, 0, 1.55, -1.3, 0.27);
  tier(g, 0, 0, 0, 2.04, 0.43, 'cream', 12);
  cyl(g, 'wood', 0, 1.56, 0, 1.5, 2.45, 1.22, 8, 0, PI / 8);
  cyl(g, 'cream', 0, 2.15, 0, 1.4, 2.83, 1.19, 8, 0, PI / 8);
  for (let y of [0.44, 0.65, 2.14, 3.38, 3.61, 5.96, 6.17]) {
    cyl(g, 'dark', 0, y, 0, y < 3 ? 1.52 : 1.56, 0.157, 1.5, 8, 0, PI / 8);
    cyl(g, 'gold', 0, y + 0.095, 0, 1.53, 0.065, 1.53, 8, 0, PI / 8);
  }
  ring(8, (a, s, c, i) => {
    let e = local(g, 0, 0, 0, a);
    pane(e, 0, 0.78, 1.25, 0.54, 1.13, true, 'brass');
    pane(e, 0, 2.31, 1.17, 0.395, 0.92, i % 2 === 0);
    cyl(e, 'wood', 0.53, 2.02, 1.155, 0.077, 2.95, 0.073, 8);
    cyl(e, 'gold', 0.53, 1, 1.155, 0.1, 0.16);
  });
  rail(g, 0, 3.69, 0, 1.55, 32, 0.32);
  cyl(g, 'sea', 0, 4.78, 0, 1.346, 2.23, 1.346, 8, 0, PI / 8);
  ring(4, (a, s, c, i) => {
    let f = local(g, 0, 4.83, 0, a);
    for (let j of [-1, 1]) {
      box(f, 'gold', j * 0.89, 0, 0.88, 0.14, 2.16, 0.14);
      cyl(f, 'brass', j * 0.87, 1.14, 0.88, 0.195, 0.66, 0.022, 8);
    }
    for (let [r, d, z, k] of [
      [1.036, 0.34, 1.17, 'wood'],
      [0.998, 0.135, 1.366, 'gold'],
      [0.925, 0.11, 1.445, 'dark'],
      [0.834, 0.05, 1.511, 'lit'],
    ])
      cyl(f, k, 0, 0, z, r, d, r, 48, PI / 2);
    tor(f, 'brass', 0, 0, 1.545, 0.611, 0.012, 0);
    ring(60, (a, s, c, j) =>
      box(f, 'black', s * 0.748, c * 0.748, 1.553, j % 5 ? 0.018 : 0.057, j % 5 ? 0.064 : 0.155, 0.031, 0, 0, -a),
    );
    ring(12, (a, s, c) => orb(f, 'brass', s * 0.542, c * 0.542, 1.561, 0.038));
    let h = joint(f, 0, 0, 1.59),
      m = joint(f, 0, 0, 1.626);
    box(h, 'dark', 0, 0.163, 0, 0.085, 0.552, 0.046);
    box(m, 'black', 0, 0.269, 0, 0.048, 0.79, 0.04);
    orb(f, 'copper', 0, 0, 1.68, 0.093);
    tasks.push((o) => {
      h.rotation.z = (-o.hour * PI) / 6;
      m.rotation.z = -o.hour * D;
    });
  });
  cyl(g, 'sea', 0, 6.61, 0, 1.705, 0.86, 0.901, 8, 0, PI / 8);
  cyl(g, 'gold', 0, 6.24, 0, 1.75, 0.115, 1.74, 8, 0, PI / 8);
  ring(8, (a, s, c) => beam(g, 'brass', [s * 1.69, 6.26, c * 1.69], [s * 0.83, 7.13, c * 0.83], 0.037));
  cyl(g, 'dark', 0, 7.13, 0, 1.02, 0.22);
  rail(g, 0, 7.15, 0, 1.03, 20, 0.29);
  ring(8, (a, s, c) => cyl(g, 'gold', s * 0.68, 7.69, c * 0.68, 0.052, 1.16, 0.044, 8));
  cyl(g, 'brass', 0, 7.55, 0, 0.415, 0.57, 0.22);
  orb(g, 'lit', 0, 7.22, 0, 0.105);
  spire(g, 8.12, 1.06, 2.29, 8);
  flag(g, 0, 10.36, 0, 0.87);
  let orbit = joint(g, 0, 7.72, 0);
  tor(orbit, 'gold', 0, 0, 0, 1.29, 0.032, 1.23);
  orb(orbit, 'aqua', 0, 0.43, 1.21, 0.138);
  orb(orbit, 'gold', 0, -0.43, -1.21, 0.09);
  tasks.push((o) => (orbit.rotation.y = o.t * 0.31));
  // Spiral steps around the upper plaza
  for (let j = 0; j < 31; j++) {
    let a = j * 0.142 + 1;
    box(g, 'oak', S(a) * 1.71, 0.47 + j * 0.106, C(a) * 1.71, 0.277, 0.11, 0.62, 0, a);
    if (j % 3 === 0) cyl(g, 'brass', S(a) * 1.97, 0.71 + j * 0.106, C(a) * 1.97, 0.026, 0.48);
  }
  site(
    '星轨钟楼',
    '钟面与城市时间同步。绕过钟亭的两颗星标记着邮船的航期。',
    [0, 6.3, -1.3],
    1.86,
    [3.6, 1.28, 9.4],
  );
}
function mill(p, x, y, z) {
  const g = local(p, x, y, z, 0.07);
  cyl(g, 'ivory', 0, 1.52, 0, 1.12, 3.04, 0.705, 14);
  for (let [a, r] of [
    [0.21, 1.14],
    [1.57, 1.02],
    [2.92, 0.85],
  ])
    cyl(g, 'wood', 0, a, 0, r, 0.19, r, 14);
  ring(8, (a, s, c) => {
    let h = local(g, 0, 0, 0, a);
    pane(h, 0, 0.51, 1.007, 0.335, 0.74, true);
    box(h, 'oak', 0.368, 1.61, 0.809, 0.072, 2.56, 0.115, -0.132);
  });
  cyl(g, 'dark', 0, 1.55, 0, 1.39, 0.16);
  rail(g, 0, 1.63, 0, 1.38, 24, 0.396);
  cyl(g, 'red', 0, 3.55, 0, 1.145, 1.18, 0.041, 16);
  orb(g, 'gold', 0, 4.19, 0, 0.146);
  cyl(g, 'dark', 0, 2.96, 0.88, 0.145, 1.44, 0.145, 16, PI / 2);
  let blades = joint(g, 0, 2.96, 1.63);
  ring(4, (a, s, c) => {
    let b = group(blades);
    b.rotation.z = a;
    box(b, 'wood', 0, 1.405, 0, 0.1, 2.85, 0.117);
    box(b, 'ivory', 0.26, 1.817, 0, 0.426, 1.907, 0.052);
    for (let j = 0; j < 7; j++) box(b, 'oak', 0.214, 0.88 + j * 0.32, 0.04, 0.542, 0.039, 0.04);
    box(b, 'brass', 0.474, 1.815, 0, 0.047, 1.94, 0.061);
    box(b, 'red', 0.24, 2.58, 0.041, 0.41, 0.16, 0.038);
  });
  orb(g, 'gold', 0, 2.96, 1.71, 0.24);
  tasks.push((o) => (blades.rotation.z = o.air * 0.62));
  site(
    '东岸风车',
    '风帆把西风送进磨坊。调节风力，观察帆叶与屋顶风标的变化。',
    [x, y + 2.9, z + 0.7],
    2.35,
    [1.34, 1.03, 9.8],
  );
}
function dome(p, x, y, z) {
  const g = group(p, x, y, z);
  cyl(g, 'honey', 0, 1, 0, 1.316, 2, 1.315, 16);
  ring(12, (a, s, c) => {
    let q = local(g, s * 1.29, 0, c * 1.29, a);
    pane(q, 0, 0.42, 0, 0.46, 1.25, true, 'sea');
  });
  tor(g, 'gold', 0, 2, 0, 1.425, 0.082);
  orb(g, 'sea', 0, 1.998, 0, 1.419, 1.36, 1.419, 3);
  for (let a = 0; a < PI; a += PI / 8) tor(g, 'brass', 0, 1.979, 0, 1.422, 0.032, 0, a);
  cyl(g, 'iron', 0, 3.4, 0, 0.38, 0.29);
  spire(g, 3.52, 0.52, 0.94);
  let scope = joint(g, 0, 2.65, 0);
  cyl(scope, 'brass', 0, 0.63, 1.22, 0.18, 2.12, 0.27, 16, 1.08);
  cyl(scope, 'glass', 0, 1.142, 2.153, 0.212, 0.054, 0.212, 16, 1.08);
  tasks.push((o) => (scope.rotation.y = 0.5 + S(o.t * 0.19) * 1.04));
  site(
    '晷影天文台',
    '望远镜沿黄道缓慢扫过，铜肋穹顶下收藏着这座城最早的航图。',
    [x, y + 2.23, z],
    1.72,
    [3, 1.45, 6.6],
  );
}
export function buildTown(p) {
  tier(p, 0, -1.3, 0, 4.03, 1.55, 'grass');
  tier(p, 0, -1.3, 1.53, 3.24, 0.081, 'sand');
  for (let i = 0; i < 12; i++) box(p, 'sand', 0.36, 1.55 - i * 0.127, 2.67 + i * 0.191, 1.79, 0.185, 0.32);
  for (let j of [-1, 1]) beam(p, 'brass', [0.36 + j * 0.837, 2.03, 2.67], [0.36 + j * 0.837, 0.52, 4.82], 0.047);
  clock(p);
  mill(p, 7.44, 0.12, 0.67);
  dome(p, -6.43, 0.08, -1.32);
  let houses = [
    [-6.7, 3.55, 1.02, 0.8],
    [-5.02, 5.72, 1, 0.48],
    [-5.12, 2.19, 0.96, 0.5],
    [-7.44, -3.95, 1.11, -1.6],
    [-4.96, -5.47, 1.37, -0.53],
    [-2.43, -6.93, 0.99, -1.4],
    [0.36, -6.76, 1.42, 2.8],
    [2.95, -6.37, 1.1, 2.61],
    [5.35, -5, 1.19, 2.1],
    [6, -2.72, 0.96, 1.46],
    [4.81, 0.31, 0.86, 0.5],
    [5.63, 3.72, 1.08, 0.63],
    [3.28, 3.96, 1.05, -0.32],
    [4.19, 6.22, 0.83, -0.12],
    [1.93, 6.69, 1.01, 0.04],
    [-0.69, 7.67, 0.73, 0.22],
  ];
  houses.forEach(([x, z, s, a], i) => house(p, x, 0.09, z, s, a, i));
  for (let [i, x, z, a] of [
    [1, -2.37, -0.95, 0.26],
    [2, 2.26, -1.3, 1.47],
    [3, 1.77, -3.12, 2.52],
    [4, -1.19, -3.7, 3],
    [5, -1.92, 0.477, -0.32],
    [6, 1.97, 0.38, 0.72],
  ])
    house(p, x, 1.586, z, 0.68, a, i);
  site(
    '黄铜集市',
    '循着街灯可以找到钟表铺和面包房。黄昏时，第一班夜车会沿高架桥驶过。',
    [3.3, 1.31, 4.3],
    1.56,
    [1.1, 1.18, 5.8],
  );
  festoon(p, [-5.04, 2.17, 5.937], [-0.64, 1.75, 7.94], 0.68);
  festoon(p, [2, 2.17, 6.97], [5.57, 2.32, 4.3], 0.52);
  festoon(p, [-1.94, 3.2, 1.21], [2.13, 3.2, 1.21], 0.72);
  for (let i = 0; i < 88; i++) {
    let a = R(0, D),
      r = R(5, 9.31),
      x = S(a) * r,
      z = C(a) * r;
    if (
      (z > 0 && x < 1 && x > -4.6) ||
      houses.some(([u, v]) => Math.hypot(x - u, z - v) < 1.19) ||
      Math.hypot(x - 7.44, z - 0.67) < 1.58 ||
      Math.hypot(x + 6.43, z + 1.32) < 1.5
    )
      continue;
    tree(p, x, 0.08, z, R(0.94, 2.48), pick([1, 1, 0, 2]));
  }
  ring(28, (a, s, c, i) => {
    if (c > 0 && s < 0 && s > -0.56) return;
    lamp(p, 8.6 * s, 0.08, 8.6 * c, 0.74);
    if (i % 3 === 0) {
      let b = local(p, s * 8.34, 0.1, c * 8.34, a);
      box(b, 'oak', 0, 0.21, 0, 0.72, 0.081, 0.27);
      box(b, 'oak', 0, 0.37, -0.13, 0.72, 0.18, 0.05);
      for (let j of [-1, 1]) box(b, 'iron', j * 0.27, 0.11, 0, 0.06, 0.22, 0.25);
    }
  });
  for (let j = 0; j < 16; j++) {
    let x = R(1, 1.15),
      z = R(5.05, 5.78);
    if (j < 4) lamp(p, x + j * 0.807, 0, z, 0.79);
  }
  // Rooftop reservoir with a pressure needle
  let tank = group(p, 4.12, 0.12, -2.56);
  ring(4, (a, s, c) => beam(tank, 'iron', [s * 0.66, 0, c * 0.66], [s * 0.43, 2.72, c * 0.43], 0.068));
  cyl(tank, 'oak', 0, 2.47, 0, 0.71, 1.16, 0.71, 16);
  for (let y of [1.96, 2.51, 2.99]) tor(tank, 'iron', 0, y, 0, 0.703, 0.052);
  cyl(tank, 'sea', 0, 3.31, 0, 0.89, 0.54, 0.063, 14);
  flag(tank, 0, 3.58, 0, 0.56);
}

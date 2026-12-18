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
  rail,
  ring,
  tasks,
  site,
} from './atelier.js';
// One module for the entire train. The flank samples are rotations of a 20 degree involute.
export const mod = 0.0635;
export const pitch = (n) => (n * mod) / 2;
const left = -(pitch(18) + pitch(30)),
  right = pitch(34) + pitch(30);
export function wheel(p, x, y, z, N, k = 'gold') {
  let r = pitch(N),
    root = r - mod * 1.16,
    tip = r + mod * 0.9,
    base = r * C(PI / 9),
    g = joint(p, x, y, z);
  const inv = (R) => {
    let a = Math.acos(Math.min(1, base / R));
    return Math.tan(a) - a;
  };
  let path = [];
  for (let t = 0; t < N; t++)
    for (let side of [-1, 1]) {
      let rad = [root, Math.max(base, root), r, tip];
      if (side === 1) rad.reverse();
      for (let rho of rad) {
        let a = (t * D) / N + side * ((0.47 * PI) / N + inv(r) - inv(rho));
        path.push([rho * C(a), rho * S(a)]);
      }
    }
  let s = new T.Shape(path.map((a) => new T.Vector2(...a)));
  s.closePath();
  let hole = new T.Path();
  hole.absarc(0, 0, root * 0.766, 0, D, true);
  s.holes.push(hole);
  put(
    g,
    new T.ExtrudeGeometry(s, {
      depth: 0.214,
      bevelEnabled: true,
      bevelSize: 0.0011,
      bevelThickness: 0.01,
      bevelSegments: 1,
      curveSegments: 22,
    }),
    k,
    0,
    0,
    -0.107,
  );
  tor(g, 'brass', 0, 0, 0.105, root * 0.88, 0.014, 0);
  ring(N > 22 ? 8 : 5, (a, u, v) => {
    box(g, k, u * root * 0.477, v * root * 0.477, 0, 0.099, 0.724 * root, 0.155, 0, 0, -a);
    cyl(g, 'dark', u * root * 0.88, v * root * 0.88, 0.121, 0.026, 0.034, 0.026, 7, PI / 2);
  });
  cyl(g, k, 0, 0, 0, 0.292, 0.378, 0.292, 20, PI / 2);
  cyl(g, 'dark', 0, 0, 0.135, 0.151, 0.289, 0.151, 8, PI / 2);
  return g;
}
export function engine(p) {
  const g = group(p, 0, -4.12, 0);
  cyl(g, 'iron', 0, 0.15, 0, 3.58, 1.94, 5.33, 48);
  cyl(g, 'dark', 0, -1.31, 0, 2.53, 1.35, 3.62, 48);
  for (let [r, y, k, w] of [
    [5.37, 1, 'brass', 0.181],
    [4.98, 0.72, 'gold', 0.1],
    [4.88, 0.51, 'aqua', 0.061],
    [3.81, -0.714, 'copper', 0.26],
    [3.62, -0.99, 'gold', 0.089],
    [2.64, -1.89, 'brass', 0.231],
    [2.49, -2.07, 'aqua', 0.09],
  ])
    tor(g, k, 0, y, 0, r, w);
  ring(28, (a, s, c, i) => {
    let q = local(g, 0, 0, 0, a);
    beam(q, 'brass', [0, 0.934, 5.11], [0, -1.91, 2.57], 0.109);
    box(q, 'iron', 0, 0.38, 4.78, 0.31, 0.831, 0.297, 0.68);
    orb(q, 'gold', 0, 0.55, 5.018, 0.087);
    if (i % 2 === 0)
      tube(
        q,
        'copper',
        [
          [0, 1.9, 6.91],
          [0, 0.666, 6.52],
          [0, -0.26, 5.31],
          [0, -1.36, 3.11],
        ],
        0.133,
        18,
      );
  });
  // Suspended power chambers, their drivers, and variable-pitch lift fans
  ring(6, (a, s, c, i) => {
    let q = local(g, 0, 0, 0, a + PI / 6);
    for (let x of [-0.59, 0.59]) {
      beam(q, 'iron', [x, 2.4, 8.41], [x, -0.37, 7.25], 0.136);
      beam(q, 'brass', [x, 1.96, 5.106], [x, -0.45, 7.41], 0.137);
    }
    tube(
      q,
      'copper',
      [
        [0, 0.72, 4.98],
        [0, -0.42, 5.93],
        [0, -0.69, 7.26],
      ],
      0.207,
    );
    cyl(q, 'sea', 0, -0.021, 7.5, 0.914, 2.233, 1.24, 20);
    cyl(q, 'dark', 0, -1.375, 7.5, 0.55, 0.621, 0.925, 20);
    for (let [r, y, k] of [
      [1.19, 0.59, 'brass'],
      [1.1, 0.215, 'gold'],
      [1.059, -0.323, 'copper'],
      [0.937, -0.969, 'gold'],
      [0.725, -1.412, 'aqua'],
      [1.69, -1.864, 'brass'],
    ])
      tor(q, k, 0, y, 7.5, r, k === 'aqua' ? 0.049 : 0.077);
    ring(12, (b, u, v) => {
      box(q, 'brass', u * 1.063, -0.04, 7.5 + v * 1.063, 0.114, 1.29, 0.09, 0.15, b);
      if (v > -0.3) orb(q, 'lit', u * 1.14, 0.055, 7.5 + v * 1.14, 0.071);
    });
    ring(4, (b, u, v) =>
      beam(q, 'iron', [u * 0.69, -1.32, 7.5 + v * 0.69], [u * 1.69, -1.86, 7.5 + v * 1.69], 0.054),
    );
    let fan = joint(q, 0, -2.02, 7.5);
    ring(7, (b, u, v) => box(fan, 'patina', u * 0.899, 0, v * 0.899, 0.316, 0.08, 1.36, 0.024, b, 0.42));
    orb(q, 'brass', 0, -1.94, 7.5, 0.402);
    tasks.push((o) => (fan.rotation.y = (i % 2 ? 1 : -1) * o.eng * 4.17));
  });
  const turbine = joint(g, 0, -2.43, 0);
  ring(16, (a, s, c) => box(turbine, 'sea', s * 1.39, 0, c * 1.39, 0.393, 0.135, 1.9, 0, a, 0.48));
  tor(turbine, 'gold', 0, 0, 0, 2.38, 0.096);
  cyl(g, 'copper', 0, -2.49, 0, 0.45, 0.74, 0.91);
  orb(g, 'aqua', 0, -2.82, 0, 0.361);
  tasks.push((o) => (turbine.rotation.y = -1.95 * o.eng));
  let frames = [];
  for (let side of [0, PI]) {
    let b = local(g, 0, 0, 0, side);
    let layers = [0, 1, 2, 3].map((i) => {
      let h = joint(b, 0, 0, 6.65);
      h.name = 'layer' + i;
      frames.push([h, i]);
      return h;
    });
    const [frame, train, link, cap] = layers;
    for (let s of [-1, 1]) {
      beam(frame, 'iron', [s * 2.646, 1.487, -0.6], [s * 2.38, -1.155, 0], 0.164);
      beam(frame, 'brass', [s * 2.4, -1.144, -0.07], [s * 0.61, -2.916, -0.127], 0.114);
      tube(
        frame,
        'copper',
        [
          [s * 1.75, 1.36, -0.46],
          [s * 1.88, -0.528, -0.233],
          [s * 0.87, -1.925, -0.272],
          [s * 0.55, -2.474, -0.097],
        ],
        0.116,
      );
    }
    box(frame, 'iron', 0, -0.1, -0.203, 5.464, 0.367, 0.308);
    box(frame, 'brass', 0, -2.93, -0.04, 1.64, 0.221, 0.366);
    let a = wheel(train, 0, -0.105, 0.226, 30),
      w = wheel(train, left, -0.105, 0.226, 18, 'copper'),
      e = wheel(train, right, -0.105, 0.226, 34, 'brass');
    // 30 + 18 = 48 and 30 + 34 = 64 teeth, pitch centers 1.524 and 2.032
    for (let x of [0, left, right, left - 1.288])
      cyl(frame, 'dark', x, -0.105, -0.35, 0.148, 1.63, 0.148, 14, PI / 2);
    cyl(link, 'brass', 0, -0.105, 0.552, 0.115, 0.321, 0.115, 16, PI / 2);
    let crank = joint(link, 0, -0.105, 0.678);
    box(crank, 'brass', 0, -0.241, 0, 0.177, 0.633, 0.16);
    cyl(crank, 'gold', 0, -0.526, 0.091, 0.132, 0.186, 0.132, 12, PI / 2);
    let rod = joint(link, 0, 0, 0.825);
    box(rod, 'cream', 0, -0.773, 0, 0.13, 1.546, 0.093);
    let piston = joint(link, 0, 0, 0.791);
    cyl(piston, 'gold', 0, -0.167, 0, 0.263, 0.506);
    cyl(piston, 'iron', 0, -0.161, 0, 0.274, 0.154);
    for (let x of [-0.44, 0.44]) cyl(cap, 'gold', x, -2.02, 0.75, 0.058, 1.99);
    cyl(cap, 'sea', 0, -2.97, 0.764, 0.452, 0.692, 0.454);
    tor(cap, 'gold', 0, -2.678, 0.764, 0.464, 0.065);
    tor(cap, 'aqua', 0, -3.15, 0.764, 0.452, 0.038);
    box(cap, 'brass', 0, -3.073, 0.304, 0.31, 0.146, 1.04);
    a.name = 'driver';
    w.name = 'pinion';
    e.name = 'follower';
    piston.name = 'piston';
    rod.name = 'rod';
    crank.name = 'crank';
    // Two equal-radius pulleys with a moving stripe on the returning belt
    let belt = joint(link, left - 0.644, -0.105, 0.49);
    for (let x of [-0.644, 0.644]) {
      cyl(belt, 'brass', x, 0, 0, 0.258, 0.137, 0.258, 20, PI / 2);
      cyl(belt, 'dark', x, 0, 0.09, 0.129, 0.079, 0.129, 8, PI / 2);
    }
    for (let y of [-0.266, 0.266]) box(belt, 'black', 0, y, 0, 1.3, 0.051, 0.15);
    let tags = [];
    for (let i = 0; i < 14; i++) {
      let q = joint(belt);
      box(q, 'gold', 0, 0, 0.065, 0.057, 0.044, 0.082);
      tags.push(q);
    }
    tasks.push((o) => {
      let f = o.eng;
      a.rotation.z = f;
      w.rotation.z = PI / 18 - (f * 30) / 18;
      e.rotation.z = PI / 34 - (f * 30) / 34;
      crank.rotation.z = f;
      let x = S(f) * 0.526,
        y = -C(f) * 0.526 - 0.105;
      rod.position.set(x, y, 0.825);
      rod.rotation.z = -Math.asin(x / 1.546);
      piston.position.y = y - Math.sqrt(1.546 ** 2 - x * x);
      let l = 1.288,
        r = 0.266,
        u = PI * r,
        L = 2 * (l + u);
      tags.forEach((q, i) => {
        let d = ((i * L) / 14 + ((f * 30) / 18) * r) % L;
        if (d < l) q.position.set(d - l / 2, r, 0.05);
        else if (d < l + u) {
          let b = (d - l) / r;
          q.position.set(l / 2 + r * S(b), r * C(b), 0.05);
        } else if (d < 2 * l + u) q.position.set(1.5 * l + u - d, -r, 0.05);
        else {
          let b = (d - 2 * l - u) / r;
          q.position.set(-l / 2 - r * S(b), -r * C(b), 0.05);
        }
      });
    });
  }
  tasks.push((o) =>
    frames.forEach(([h, i]) => {
      h.position.z = 6.65 + o.explode * i * 1.17;
      h.position.y = -o.explode * i * 0.26;
    }),
  );
  site(
    '潮汐引擎',
    '30 齿主动轮带动 18 齿和 34 齿轮。曲轴驱动下方活塞，分解后可观察四层结构。',
    [0, -4.86, 6.95],
    2.68,
    [0.42, -1.25, 10.94],
    'engine',
  );
  site(
    '升力涡轮',
    '六组侧向螺旋桨与中央涡轮分担升力。动力旋钮可同步控制转速。',
    [0, -6.54, 0],
    2.31,
    [3.1, -9.1, 4.8],
    'fan',
  );
}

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
  orb,
  tor,
  cyl,
  beam,
  tube,
  shape,
  ring,
  tasks,
  site,
  trees,
} from './atelier.js';
import { tree, lamp, festoon } from './town.js';
// Inlaid tile streets, retaining wall niches, and a small clockmaker's garden.
export function details(p) {
  for (let [r, n, w] of [
    [7.96, 122, 0.73],
    [4.55, 85, 0.627],
  ]) {
    ring(n, (a, s, c, i) => {
      let x = s * r,
        z = c * r;
      if (z > 0 && x < -1.09 && x > -5.1) return;
      box(p, pick([0xe4b77d, 0xebc995, 0xffdc9d, 0xf4ca88]), x, 0.076, z, (D * r) / n - 0.011, 0.039, w, 0, a);
    });
  }
  for (let j = -8; j <= 7; j++) {
    let x = j * 0.41 + 0.28;
    box(p, 'sand', x, 0.071, 5.44 + 0.126 * C(j), 0.445, 0.048, 0.822, 0, S(j) * 0.132);
  }
  ring(39, (a, s, c, i) => {
    if (c > 0.9 && s > -0.25) return;
    let g = local(p, s * 3.974, 0, -1.3 + c * 3.974, a);
    box(g, 'sand', 0, 0.725, 0, 0.146, 1.43, 0.17);
    box(g, 'stone', 0, 1.277, 0, 0.26, 0.143, 0.196);
    box(g, 'stone', 0, 0.19, 0, 0.275, 0.29, 0.268);
    if (i % 2 === 0) {
      cyl(g, 'brass', 0.314, 0.933, 0.033, 0.118, 0.148, 0.118, 12, PI / 2);
      cyl(g, 'lit', 0.314, 0.933, 0.116, 0.078, 0.021, 0.078, 12, PI / 2);
    }
  });
  for (let u of [-1, 1])
    for (let j = 0; j <= 6; j++)
      cyl(p, 'brass', 0.36 + u * 0.837, 1.8 - 0.25 * j, 2.67 + j * 0.358, 0.037, 0.51, 0.037, 7);
  for (let [x, z, h] of [
    [-0.71, 3.13, 1.37],
    [1.58, 2.97, 1.61],
    [2.33, 2.72, 1.23],
    [-4.6, 4.02, 1.33],
    [0.35, 7.51, 0.96],
    [5.78, 1.85, 1.72],
    [-6.91, 1.59, 1.51],
    [-4.58, -3.37, 1.62],
    [-3.31, -5.44, 1.32],
    [2.07, -5.57, 2.31],
    [7.64, -1.36, 1.51],
    [-5.19, 7.67, 1.57],
    [-6.91, 5.72, 1.54],
  ]) {
    tree(p, x, 0.075, z, h, 2);
    for (let i = -2; i < 3; i++) {
      orb(p, 'leaf', x + 0.19 * i, 0.192, z + 0.14, 0.18, 0.186, 0.168, 0);
      orb(p, i % 2 ? 'rose' : 'ivory', x + 0.19 * i, 0.358, z + 0.189, 0.063, 0.078, 0.056, 0);
    }
  }
  for (let j = 0; j < 8; j++) {
    let x = -3.22 + R(-0.56, 0.63),
      z = 4.28 + R(-0.49, 0.68);
    cyl(p, 'leaf', x, 0.211, z, 0.12, 0.015, 0.113, 9);
    if (j % 3 === 0) orb(p, 'rose', x, 0.268, z, 0.066, 0.081, 0.066, 1);
  }
  for (let i of [-1, 1]) {
    let x = 0.362 + 0.866 * i;
    lamp(p, x, 0.128, 5.024, 1.07);
    for (let j = 0; j < 6; j++)
      box(p, 'oak', x + 0.062 * i, 0.241 + 0.048 * j, 5.526 + (j % 2) * 0.066, 0.56, 0.039, 0.42);
    for (let j = -2; j <= 2; j++) {
      orb(p, 'leaf', x + 0.11 * j, 0.476, 5.59, 0.117);
      orb(p, 'rose', x + 0.11 * j, 0.578, 5.62, 0.054);
    }
  }
  let kiosk = local(p, -2.12, 0.117, -6.02, 0.3);
  cyl(kiosk, 'brass', 0, 0.81, 0, 0.054, 1.63);
  ring(10, (a, s, c, i) =>
    box(kiosk, i % 2 ? 'rose' : 'cream', s * 0.406, 1.44, c * 0.406, 0.283, 0.088, 0.855, 0.337, a),
  );
  cyl(kiosk, 'oak', 0, 0.362, 0, 0.43, 0.105);
  // The clock garden's sundial, including a gnomon aligned north-south.
  let dial = local(p, 2.346, 0.12, 1.619);
  cyl(dial, 'sand', 0, 0.36, 0, 0.304, 0.731, 0.16, 12);
  cyl(dial, 'brass', 0, 0.75, 0, 0.376, 0.09, 0.367, 32);
  shape(
    dial,
    'dark',
    [
      [-0.19, 0.795],
      [0.12, 1.104],
      [0.12, 0.795],
    ],
    -0.028,
    0.056,
  );
  beam(dial, 'gold', [-0.19, 0.793, 0], [0.137, 1.101, 0], 0.035);
  ring(12, (a, s, c) => box(dial, 'dark', s * 0.29, 0.803, c * 0.29, 0.024, 0.018, 0.09, 0, a));
  // Survey balloons, each held by a brass tether
  for (let i = 0; i < 3; i++) {
    let x = -8.27 + i * 0.42,
      z = 2.2 + i * 0.17,
      y = 3.36 + i * 0.49;
    let balloon = joint(p, x, 0, z);
    beam(balloon, 'wood', [0, 0, 0], [0, y, 0], 0.015);
    orb(balloon, ['red', 'gold', 'sea'][i], 0, y, 0, 0.287, 0.38, 0.287, 2);
    tor(balloon, 'cream', 0, y, 0, 0.286, 0.021);
    cyl(balloon, 'wood', 0, y - 0.52, 0, 0.095, 0.125, 0.13, 8);
    tasks.push((o) => (balloon.rotation.z = -0.077 * o.wind + 0.037 * S(o.air * 0.92 + i)));
  }
  // Night festival lanterns rise in waves and drift off at dawn.
  let lights = new T.InstancedMesh(
    new T.CylinderGeometry(0.069, 0.053, 0.139, 7),
    new T.MeshBasicMaterial({ color: new T.Color(3.5, 1.26, 0.25) }),
    54,
  );
  lights.live = true;
  lights.frustumCulled = false;
  p.add(lights);
  let tmp = new T.Object3D();
  tasks.push((o) => {
    lights.visible = o.night > 0.05;
    if (lights.visible) {
      for (let i = 0; i < 54; i++) {
        let f = (i * 0.37 + o.t * (0.023 + 0.002 * (i % 4))) % 1;
        let a = i * 2.399 + o.air * 0.023;
        tmp.position.set((11.6 + 2.5 * f) * S(a), f * 14.51 - 0.81, (11.6 + 2.5 * f) * C(a));
        tmp.scale.setScalar(Math.max(0, o.night * S(f * PI) * 1.28));
        tmp.updateMatrix();
        lights.setMatrixAt(i, tmp.matrix);
      }
      lights.instanceMatrix.needsUpdate = true;
    }
  });
  // A glider carrying a wax-sealed letter between the two skyports.
  let glider = joint(p);
  let path = new T.CatmullRomCurve3(
    [
      [-14.39, 2.8, 1.2],
      [-9, 6, 9],
      [0, 5, 12],
      [8.3, 6.4, 8],
      [14.48, 3.24, -2.7],
      [7.2, 7, -11],
      [-1, 8, -13],
      [-12, 7, -7],
    ].map((v) => V(...v)),
    true,
  );
  for (let d of [-1, 1]) {
    const wing = group(glider);
    wing.rotation.z = d * 0.26;
    wing.rotation.x = PI / 2;
    shape(
      wing,
      'ivory',
      [
        [0, 0.81],
        [d * 0.66, -0.68],
        [0, -0.373],
      ],
      0,
      0.044,
    );
    box(wing, 'red', d * 0.297, -0.49, 0.029, 0.244, 0.098, 0.03);
  }
  orb(glider, 'red', 0, 0.13, -0.22, 0.116, 0.04, 0.11);
  tasks.push((o) => {
    let u = (o.t / 38 + 0.16) % 1;
    glider.position.copy(path.getPointAt(u));
    glider.quaternion.setFromUnitVectors(V(0, 0, 1), path.getTangentAt(u));
    glider.rotateZ(0.35 * S(o.t * 0.69));
  });
  return glider;
}

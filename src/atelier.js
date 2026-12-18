import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { T };
export const PI = Math.PI,
  D = PI * 2,
  S = Math.sin,
  C = Math.cos,
  V = (...a) => new T.Vector3(...a),
  clamp = T.MathUtils.clamp,
  mix = T.MathUtils.lerp;
let seed = +(new URLSearchParams(globalThis.location?.search || '').get('seed') || 751);
export const R = (lo = 0, hi = 1) =>
    lo + (hi - lo) * ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296),
  pick = (a) => a[Math.floor(R(0, a.length))];
export const palette = {
  cream: 0xffe0a3,
  ivory: 0xfff1cb,
  honey: 0xe7a255,
  red: 0xc34125,
  coral: 0xf07439,
  wood: 0x7d3926,
  oak: 0xbd7440,
  dark: 0x192d39,
  iron: 0x294455,
  black: 0x0f202c,
  gold: 0xffbb50,
  brass: 0xca792f,
  copper: 0xc45229,
  sea: 0x0b656b,
  patina: 0x299a95,
  slate: 0x24556a,
  glass: 0x72dbda,
  aqua: 0x47eaff,
  lit: 0xffdf83,
  grass: 0x83ae46,
  leaf: 0x417644,
  pine: 0x184e46,
  lime: 0xadca4e,
  stone: 0xb58966,
  sand: 0xf5cb8a,
  cloud: 0xfffbef,
  water: 0x16babe,
  rose: 0xe6483b,
};
export const col = (k) => new T.Color(palette[k] ?? k);
export const shared = {
  t: { value: 0 },
  wind: { value: 0.9 },
  wet: { value: 0 },
  snow: { value: 0 },
  night: { value: 0 },
};
export const jewel = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.285, metalness: 0.62 });
export const solid = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
export const panes = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.16, metalness: 0.38 });
export const amber = new T.MeshStandardMaterial({ vertexColors: true, emissive: 0xff982c });
export const core = new T.MeshStandardMaterial({ vertexColors: true, emissive: 0x00ced9, emissiveIntensity: 1.3 });
export const trees = solid.clone(),
  textile = solid.clone(),
  river = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.2, metalness: 0.22 });
for (const [i, m] of [solid, jewel, trees, textile, river].entries()) {
  m.customProgramCacheKey = () => 'city' + i;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, shared);
    let head = 'varying vec3 vp; uniform float t,wind,wet,snow,night;\n';
    sh.vertexShader =
      head +
      sh.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
 vp=position;
 ${i === 2 ? 'transformed.x+=.05*sin(position.x*1.4+t*1.75+position.y*.74)*wind;' : ''}
 ${i === 3 ? 'transformed.z+=sin(t*4.7+position.x*6.)*position.x*.14*wind; transformed.y+=sin(position.x*4.+t*4.)*.048*position.x*wind;' : ''}
 ${i === 4 ? 'transformed.y+=.018*sin(t*2.+position.x*5.+position.z*4.);' : ''}`,
      );
    sh.fragmentShader =
      head +
      sh.fragmentShader
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
 float grain=fract(sin(dot(floor(vp*89.),vec3(13.12,7.47,5.31)))*417.2);
 diffuseColor.rgb*=1.+(grain-.5)*${i === 1 ? '.055' : '.087'};
 ${i === 4 ? 'diffuseColor.rgb+=.10*pow(max(0.,sin(vp.x*12.+sin(vp.z*8.-t*4.)*2.+vp.z*4.)),8.);' : ''}
 `,
        )
        .replace(
          '#include <roughnessmap_fragment>',
          '#include <roughnessmap_fragment>\n roughnessFactor*=1.-.48*wet;',
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
 ${i === 0 || i === 2 ? 'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.89,.96,1.),snow*smoothstep(.37,.88,(vec4(normal,0.)*viewMatrix).y+grain*.12));' : ''}`,
        );
  };
}
export const metal = (k) =>
  ['gold', 'brass', 'copper', 'iron', 'dark', 'sea', 'patina'].includes(k)
    ? jewel
    : k === 'lit'
      ? amber
      : k === 'glass'
        ? panes
        : k === 'aqua'
          ? core
          : k === 'water'
            ? river
            : solid;
export function group(parent, x = 0, y = 0, z = 0) {
  let g = new T.Group();
  if (parent) parent.add(g);
  g.position.set(x, y, z);
  return g;
}
const cache = new Map();
const geo = (k, fn) => {
  if (!cache.has(k)) cache.set(k, fn());
  return cache.get(k);
};
const temp = new T.Object3D(),
  nm = new T.Matrix3(),
  pv = V(),
  nv = V();
// Build static batches in local coordinates. Animated joints retain independent transforms.
export function put(p, g, k, x, y, z, w = 1, h = 1, d = 1, rx = 0, ry = 0, rz = 0, mat = metal(k)) {
  let batches = (p.batches ??= new Map());
  if (!batches.has(mat)) batches.set(mat, { v: [], n: [], c: [], i: [] });
  let { v, n, c, i } = batches.get(mat),
    o = v.length / 3,
    clr = col(k);
  temp.position.set(x, y, z);
  temp.scale.set(w, h, d);
  if (rx?.isQuaternion) temp.quaternion.copy(rx);
  else temp.rotation.set(rx, ry, rz, 'YXZ');
  temp.updateMatrix();
  nm.getNormalMatrix(temp.matrix);
  let { position, normal } = g.attributes;
  for (let a = 0; a < position.count; a++) {
    pv.fromBufferAttribute(position, a).applyMatrix4(temp.matrix);
    nv.fromBufferAttribute(normal, a).applyMatrix3(nm).normalize();
    v.push(pv.x, pv.y, pv.z);
    n.push(nv.x, nv.y, nv.z);
    let f = 1 + Math.min(0, nv.y) * 0.16;
    c.push(clr.r * f, clr.g * f, clr.b * f);
  }
  if (g.index) {
    for (let idx of g.index.array) i.push(o + idx);
  } else for (let a = 0; a < position.count; a++) i.push(o + a);
}
export function flush(root) {
  const pending = [];
  root.traverse((o) => {
    if (o.batches) pending.push(o);
  });
  for (const p of pending) {
    for (let [m, { v, n, c, i }] of p.batches) {
      let g = new T.BufferGeometry();
      for (let [k, a] of [
        ['position', v],
        ['normal', n],
        ['color', c],
      ])
        g.setAttribute(k, new T.Float32BufferAttribute(a, 3));
      g.setIndex(i);
      let obj = new T.Mesh(g, m);
      obj.castShadow = m !== amber && m !== core && m !== river;
      obj.receiveShadow = true;
      p.add(obj);
    }
    delete p.batches;
  }
}
export function box(p, k, x, y, z, w, h, d, rx = 0, ry = 0, rz = 0, m) {
  put(
    p,
    geo('b', () => new T.BoxGeometry()),
    k,
    x,
    y,
    z,
    w,
    h,
    d,
    rx,
    ry,
    rz,
    m,
  );
}
export function bevel(p, k, x, y, z, w, h, d, r = 0.05, ry = 0) {
  put(
    p,
    geo('r' + [w, h, d, r], () => new RoundedBoxGeometry(w, h, d, 1, r)),
    k,
    x,
    y,
    z,
    1,
    1,
    1,
    0,
    ry,
  );
}
export function cyl(p, k, x, y, z, r, h, rt = r, n = 32, rx = 0, ry = 0, rz = 0, m) {
  let a = Math.max(r, rt) || 1,
    b = rt / a,
    u = r / a;
  put(
    p,
    geo('c' + [b, u, n], () => new T.CylinderGeometry(b, u, 1, n)),
    k,
    x,
    y,
    z,
    a,
    h,
    a,
    rx,
    ry,
    rz,
    m,
  );
}
export function orb(p, k, x, y, z, w, h = w, d = w, n = 1, m) {
  put(
    p,
    geo('o' + n, () => (n < 3 ? new T.IcosahedronGeometry(1, n) : new T.SphereGeometry(1, 24, 14))),
    k,
    x,
    y,
    z,
    w,
    h,
    d,
    0,
    0,
    0,
    m,
  );
}
export function tor(p, k, x, y, z, r, t, rx = PI / 2, ry = 0, rz = 0, n = 48) {
  put(
    p,
    geo('t' + [r, t, n], () => new T.TorusGeometry(r, t, 7, n)),
    k,
    x,
    y,
    z,
    1,
    1,
    1,
    rx,
    ry,
    rz,
  );
}
const up = V(0, 1, 0);
export function beam(p, k, a, b, r, flat = 0, m) {
  let A = V(...a),
    B = V(...b),
    mid = A.clone().lerp(B, 0.5),
    q = new T.Quaternion().setFromUnitVectors(up, B.clone().sub(A).normalize());
  if (flat) box(p, k, ...mid.toArray(), r, A.distanceTo(B), flat, q, 0, 0, m);
  else cyl(p, k, ...mid.toArray(), r, A.distanceTo(B), r, 8, q, 0, 0, m);
}
export function tube(p, k, pts, r, n = 32) {
  let curve = new T.CatmullRomCurve3(pts.map((a) => V(...a)));
  put(p, new T.TubeGeometry(curve, n, r, 7), k, 0, 0, 0);
}
export function shape(p, k, arr, z, d, b = 0, m) {
  let s = new T.Shape(arr.map(([x, y]) => new T.Vector2(x, y)));
  put(
    p,
    new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelSegments: 1 }),
    k,
    0,
    0,
    z,
    1,
    1,
    1,
    0,
    0,
    0,
    m,
  );
}
export function surface(p, k, rows, m, flip = false) {
  let w = rows[0].length,
    v = [],
    i = [];
  rows.forEach((row, y) =>
    row.forEach((pt, x) => {
      v.push(...pt);
      let a = y * w + x;
      if (x && y)
        i.push(
          ...(flip ? [a - w - 1, a, a - w, a - w - 1, a - 1, a] : [a - w - 1, a - w, a, a - w - 1, a, a - 1]),
        );
    }),
  );
  let g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(v, 3));
  g.setIndex(i);
  g.computeVertexNormals();
  put(p, g, k, 0, 0, 0, 1, 1, 1, 0, 0, 0, m);
}
export function ring(n, fn) {
  for (let i = 0; i < n; i++) {
    let a = (i * D) / n;
    fn(a, S(a), C(a), i);
  }
}
export function tier(p, x, z, y, r, h, k = 'sand', n = 48) {
  cyl(p, 'stone', x, y + h * 0.5, z, r, h, r * 0.96, n);
  cyl(p, 'dark', x, y + h - 0.18, z, r + 0.06, 0.14, r + 0.06, n);
  cyl(p, k, x, y + h - 0.055, z, r + 0.12, 0.12, r + 0.12, n);
}
export function rail(p, x, y, z, r, n, h = 0.42) {
  tor(p, 'brass', x, y + h, z, r, 0.032, PI / 2, 0, 0, n);
  tor(p, 'iron', x, y + h * 0.46, z, r, 0.017, PI / 2, 0, 0, n);
  ring(n, (a, s, c) => cyl(p, 'iron', x + r * s, y + h / 2, z + r * c, 0.027, h, 0.027, 6));
}
export function local(p, x, y, z, angle = 0) {
  let g = group(p, x, y, z);
  g.rotation.y = angle;
  return g;
}
// Consolidate stationary subassemblies while retaining dynamic joints.
export function consolidate(root) {
  root.updateMatrixWorld(true);
  let parts = new Map(),
    inv = root.matrixWorld.clone().invert();
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry.attributes.color) return;
    for (let a = o; a !== root; a = a.parent) if (a.live) return;
    let b = parts.get(o.material) || [];
    b.push(o);
    parts.set(o.material, b);
  });
  for (let [mat, objects] of parts) {
    if (objects.length < 2) continue;
    let v = [],
      n = [],
      c = [],
      i = [];
    for (let obj of objects) {
      let g = obj.geometry,
        idx = v.length / 3;
      g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, obj.matrixWorld));
      for (let [k, ar] of [
        ['position', v],
        ['normal', n],
        ['color', c],
      ])
        for (let val of g.attributes[k].array) ar.push(val);
      for (let id of g.index.array) i.push(idx + id);
      obj.removeFromParent();
      g.dispose();
    }
    let g = new T.BufferGeometry();
    for (let [k, ar] of [
      ['position', v],
      ['normal', n],
      ['color', c],
    ])
      g.setAttribute(k, new T.Float32BufferAttribute(ar, 3));
    g.setIndex(i);
    let ob = new T.Mesh(g, mat);
    ob.castShadow = objects[0].castShadow;
    ob.receiveShadow = true;
    root.add(ob);
  }
}
export function joint(p, ...a) {
  let g = group(p, ...a);
  g.live = true;
  return g;
}
export const tasks = [],
  sites = [],
  smokestacks = [];
export function site(name, desc, point, r, offset, kind = 'city') {
  sites.push({ name, desc, point: V(...point), r, offset: V(...offset), kind });
}

import * as THREE from 'three';

/**
 * Procedural mesh primitives. Everything is authored from vertices: chamfered solids,
 * lathes with hard/soft edges, swept tubes, extrusions with holes and cloth grids.
 * Curved primitives carry metric UVs (1 uv unit = 1 world unit).
 */
const cache = new Map();
const cached = (key, make) => {
  let g = cache.get(key);
  if (!g) cache.set(key, (g = make()));
  return g;
};

/** Accumulates flat-shaded faces; `out` hints where "outside" is so winding is never wrong. */
export class MeshBuilder {
  constructor() { this.p = []; this.n = []; }
  tri(a, b, c, out = null) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz);
    if (l < 1e-12) return this;
    nx /= l; ny /= l; nz /= l;
    if (out && nx * out[0] + ny * out[1] + nz * out[2] < 0) { [b, c] = [c, b]; nx = -nx; ny = -ny; nz = -nz; }
    this.p.push(...a, ...b, ...c);
    for (let i = 0; i < 3; i++) this.n.push(nx, ny, nz);
    return this;
  }
  quad(a, b, c, d, out = null) { return this.tri(a, b, c, out).tri(a, c, d, out); }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    return g;
  }
}

/** Box with chamfered edges (b > 0) centred on the origin. */
export function box(w, h, d, b = 0) {
  return cached(`b${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${b}`, () => {
    const H = [w / 2, h / 2, d / 2];
    const m = new MeshBuilder();
    b = Math.min(b, H[0] * 0.8, H[1] * 0.8, H[2] * 0.8);
    const v = (s, axis) => [0, 1, 2].map((i) => s[i] * (H[i] - (i === axis ? 0 : b)));
    for (let ax = 0; ax < 3; ax++) {
      const u = (ax + 1) % 3, w2 = (ax + 2) % 3;
      for (const sg of [-1, 1]) {
        const c = (a, e) => { const s = [0, 0, 0]; s[ax] = sg; s[u] = a; s[w2] = e; return v(s, ax); };
        const out = [0, 0, 0]; out[ax] = sg;
        m.quad(c(-1, -1), c(1, -1), c(1, 1), c(-1, 1), out);
      }
    }
    if (b > 0) {
      for (let ax = 0; ax < 3; ax++) {
        const u = (ax + 1) % 3, w2 = (ax + 2) % 3;
        for (const a of [-1, 1]) for (const e of [-1, 1]) {
          const s = (t) => { const q = [0, 0, 0]; q[ax] = t; q[u] = a; q[w2] = e; return q; };
          m.quad(v(s(-1), u), v(s(1), u), v(s(1), w2), v(s(-1), w2), s(0));
        }
      }
      for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const s = [x, y, z]; m.tri(v(s, 0), v(s, 1), v(s, 2), s); }
    }
    return m.build();
  });
}

/** Surface of revolution about +Y. `profile` is [[r, y], ...]; corners sharper than `crease` stay hard. */
export function lathe(profile, seg = 16, { start = 0, length = Math.PI * 2, crease = 0.6, inward = false } = {}) {
  const pos = [], nor = [], uv = [], idx = [];
  const n = profile.length - 1, normals = [];
  for (let i = 0; i < n; i++) {
    const dr = profile[i + 1][0] - profile[i][0], dy = profile[i + 1][1] - profile[i][1], l = Math.hypot(dr, dy) || 1;
    normals.push([dy / l, -dr / l]);
  }
  const blend = (a, b) => {
    if (!b || a[0] * b[0] + a[1] * b[1] < Math.cos(crease)) return a;
    const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1;
    return [x / l, y / l];
  };
  let run = 0;
  const maxR = Math.max(...profile.map((p) => p[0]));
  for (let i = 0; i < n; i++) {
    const [a, b] = [profile[i], profile[i + 1]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (l < 1e-6) continue;
    const na = blend(normals[i], normals[i - 1]), nb = blend(normals[i], normals[i + 1]);
    const base = pos.length / 3;
    for (let k = 0; k <= seg; k++) {
      const t = start + (k / seg) * length, c = Math.cos(t), s = Math.sin(t);
      const sg = inward ? -1 : 1;
      pos.push(a[0] * c, a[1], a[0] * s, b[0] * c, b[1], b[0] * s);
      nor.push(sg * na[0] * c, sg * na[1], sg * na[0] * s, sg * nb[0] * c, sg * nb[1], sg * nb[0] * s);
      uv.push(t * maxR, run, t * maxR, run + l);
      if (k < seg) {
        const q = base + k * 2;
        if (inward) idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3);
        else idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2);
      }
    }
    run += l;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.userData.metricUV = true;
  return g;
}

/** Capped cylinder / cone frustum along Y, centred, with small edge chamfers. */
export function cyl(rBottom, rTop, h, seg = 12, ch = 0) {
  return cached(`c${rBottom.toFixed(3)},${rTop.toFixed(3)},${h.toFixed(3)},${seg},${ch}`, () => {
    const p = [[0, -h / 2]];
    if (ch) p.push([rBottom - ch, -h / 2], [rBottom, -h / 2 + ch], [rTop, h / 2 - ch], [Math.max(0, rTop - ch), h / 2]);
    else p.push([rBottom, -h / 2], [rTop, h / 2]);
    if (rTop > 0) p.push([0, h / 2]);
    return lathe(p, seg);
  });
}

export function sphere(r, seg = 16, rings = 10, from = 0, to = Math.PI) {
  return cached(`s${r.toFixed(3)},${seg},${rings},${from.toFixed(2)},${to.toFixed(2)}`, () => {
    const p = [];
    for (let i = 0; i <= rings; i++) { const a = to + ((from - to) * i) / rings; p.push([Math.max(0, Math.sin(a) * r), Math.cos(a) * r]); }
    return lathe(p, seg, { crease: 1.2 });
  });
}

export function torus(R, r, seg = 32, tube = 8) {
  return cached(`t${R.toFixed(3)},${r.toFixed(3)},${seg},${tube}`, () => {
    const p = [];
    for (let i = 0; i <= tube; i++) { const a = (i / tube) * Math.PI * 2; p.push([R + Math.cos(a) * r, Math.sin(a) * r]); }
    return lathe(p, seg, { crease: 1.4 });
  });
}

/** Swept tube through points, using parallel-transported frames so it never twists. */
export function tube(points, r, seg = 8, { closed = false, caps = true, radius = null } = {}) {
  const P = points.map((p) => (p.isVector3 ? p : new THREE.Vector3(...p)));
  const n = P.length, pos = [], nor = [], uv = [], idx = [];
  const T = P.map((_, i) => {
    const a = P[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = P[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    return b.clone().sub(a).normalize();
  });
  let N = new THREE.Vector3(0, 1, 0);
  if (Math.abs(T[0].y) > 0.9) N.set(1, 0, 0);
  N.addScaledVector(T[0], -N.dot(T[0])).normalize();
  const rows = closed ? n + 1 : n;
  let run = 0;
  const B = new THREE.Vector3();
  for (let j = 0; j < rows; j++) {
    const i = j % n;
    if (j > 0) { N.addScaledVector(T[i], -N.dot(T[i])).normalize(); run += P[i].distanceTo(P[(j - 1) % n]); }
    B.crossVectors(T[i], N);
    const rr = radius ? radius(j / (rows - 1)) * r : r;
    for (let k = 0; k <= seg; k++) {
      const a = (k / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const x = N.x * c + B.x * s, y = N.y * c + B.y * s, z = N.z * c + B.z * s;
      pos.push(P[i].x + x * rr, P[i].y + y * rr, P[i].z + z * rr);
      nor.push(x, y, z);
      uv.push(a * r, run);
      if (j < rows - 1 && k < seg) { const q = j * (seg + 1) + k; idx.push(q, q + 1, q + seg + 1, q + 1, q + seg + 2, q + seg + 1); }
    }
  }
  if (caps && !closed) {
    for (const [j, sg] of [[0, -1], [n - 1, 1]]) {
      const c = pos.length / 3, t = T[j];
      pos.push(P[j].x, P[j].y, P[j].z); nor.push(t.x * sg, t.y * sg, t.z * sg); uv.push(0, 0);
      for (let k = 0; k <= seg; k++) { const q = (j * (seg + 1) + k) * 3; pos.push(pos[q], pos[q + 1], pos[q + 2]); nor.push(t.x * sg, t.y * sg, t.z * sg); uv.push(0, 0); }
      for (let k = 0; k < seg; k++) sg > 0 ? idx.push(c, c + 1 + k, c + 2 + k) : idx.push(c, c + 2 + k, c + 1 + k);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.userData.metricUV = true;
  return g;
}

/** Catmull-Rom tube through a few control points. */
export function pipe(points, r, seg = 8, samples = 8, tension = 0.5) {
  const c = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', tension);
  return tube(c.getPoints(samples * (points.length - 1)), r, seg);
}

/** Straight bar between two points: round (seg > 4) or square. */
export function strut(a, b, r, seg = 6) { return tube([a, b], r, seg); }

/** Polygon (with holes) extruded along Z, centred on z = 0. */
export function extrude(outline, depth, holes = [], bevel = 0) {
  const shape = new THREE.Shape(outline.map((p) => new THREE.Vector2(p[0], p[1])));
  for (const h of holes) shape.holes.push(new THREE.Path(h.map((p) => new THREE.Vector2(p[0], p[1]))));
  const g = new THREE.ExtrudeGeometry(shape, { depth: depth - 2 * bevel, bevelEnabled: bevel > 0, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 1, curveSegments: 1 });
  g.translate(0, 0, -depth / 2 + bevel);
  g.deleteAttribute('uv');
  return g;
}

export const circlePts = (r, n, cx = 0, cy = 0, from = 0, to = Math.PI * 2) => {
  const full = Math.abs(to - from - Math.PI * 2) < 1e-6;
  return Array.from({ length: full ? n : n + 1 }, (_, i) => { const a = from + ((to - from) * i) / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
};

/** Outline of an arched opening whose sill is at y = 0. */
export function archPts(w, h, n = 8, pointed = 0) {
  const r = w / 2, s = h - r * (1 + pointed);
  const p = [[-r, 0], [r, 0]];
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI; p.push([Math.cos(a) * r, s + Math.sin(a) * r * (1 + pointed * Math.pow(Math.sin(a), 3))]); }
  return p;
}

/** Closed ribbon of rectangular section swept along 2D points: curbs, rails, belts. */
export function ribbon(points, width, thick, { closed = false } = {}) {
  const n = points.length, m = new MeshBuilder();
  const off = points.map((p, i) => {
    const a = points[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = points[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1;
    return [-dz / l, dx / l];
  });
  const P = (i, s, y) => [points[i][0] + (off[i][0] * s * width) / 2, points[i][1] + y, points[i][2] + (off[i][1] * s * width) / 2];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const j = (i + 1) % n, o = off[i];
    m.quad(P(i, -1, 0), P(j, -1, 0), P(j, 1, 0), P(i, 1, 0), [0, 1, 0]);
    m.quad(P(i, -1, -thick), P(j, -1, -thick), P(j, 1, -thick), P(i, 1, -thick), [0, -1, 0]);
    m.quad(P(i, 1, 0), P(j, 1, 0), P(j, 1, -thick), P(i, 1, -thick), [o[0], 0, o[1]]);
    m.quad(P(i, -1, 0), P(j, -1, 0), P(j, -1, -thick), P(i, -1, -thick), [-o[0], 0, -o[1]]);
  }
  return m.build();
}

/** Coil spring along Y from 0 to h. */
export function coil(R, r, h, turns, seg = 6) {
  const pts = [], n = Math.round(turns * 14);
  for (let i = 0; i <= n; i++) { const a = (i / n) * turns * Math.PI * 2; pts.push([Math.cos(a) * R, (i / n) * h, Math.sin(a) * R]); }
  return tube(pts, r, seg);
}

const _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
/** Compose a matrix from translation, Euler rotation and scale. */
export function T(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  return new THREE.Matrix4().compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(sx, sy, sz));
}
/** Matrix that puts local +Y along a→b with the origin at the midpoint. */
export function along(a, b) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
  return new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()), new THREE.Vector3(1, 1, 1));
}
export const dist3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

// Small, dependency-free maths helpers shared by every system.

export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, x) => clamp((x - a) / (b - a));
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const smootherstep = (t) => {
  t = clamp(t);
  return Math.min(1, t * t * t * (t * (t * 6 - 15) + 10)); // rounding can otherwise land just above 1
};
export const mod = (a, n) => ((a % n) + n) % n;

/** Frame-rate independent exponential approach. `lambda` is 1 / time-constant. */
export const damp = (a, b, lambda, dt) => b + (a - b) * Math.exp(-lambda * dt);

/** Shortest signed angular difference b - a. */
export const angleDelta = (a, b) => mod(b - a + Math.PI, TAU) - Math.PI;

/**
 * Exact integration of a damped spring x'' = -w²(x - target) - 2·z·w·x'
 * for one step, so the result never depends on the frame rate.
 */
export class Spring {
  constructor(x = 0, frequency = 1, damping = 0.5) {
    this.x = x;
    this.v = 0;
    this.target = x;
    this.w = frequency * TAU;
    this.z = damping;
  }
  step(dt) {
    const { w, z } = this;
    const d = this.x - this.target;
    if (z < 0.999) {
      const wd = w * Math.sqrt(1 - z * z);
      const e = Math.exp(-z * w * dt);
      const c = Math.cos(wd * dt);
      const s = Math.sin(wd * dt);
      const b = (this.v + z * w * d) / wd;
      this.x = this.target + e * (d * c + b * s);
      this.v = e * (this.v * c - ((z * w * this.v + w * w * d) / wd) * s);
    } else {
      const e = Math.exp(-w * dt);
      const b = this.v + w * d;
      this.x = this.target + (d + b * dt) * e;
      this.v = (this.v - w * b * dt) * e;
    }
    return this.x;
  }
}

/** Deterministic random stream (mulberry32) that can be forked by name. */
export class Rng {
  constructor(seed = 1) {
    this.seed = seed >>> 0;
    this.s = this.seed;
  }
  next() {
    let t = (this.s += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(a, b) {
    return a + (b - a) * this.next();
  }
  int(a, b) {
    return Math.floor(this.range(a, b + 1));
  }
  pick(list) {
    return list[Math.floor(this.next() * list.length)];
  }
  chance(p) {
    return this.next() < p;
  }
  gauss() {
    return (this.next() + this.next() + this.next() + this.next() - 2) * 0.866;
  }
  fork(name) {
    let h = 2166136261 ^ this.seed;
    for (let i = 0; i < name.length; i++) h = Math.imul(h ^ name.charCodeAt(i), 16777619);
    return new Rng(h >>> 0);
  }
}

/** Seeded gradient noise in two and three dimensions, range about [-1, 1]. */
export class Noise {
  constructor(seed = 1) {
    const rng = new Rng(seed);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rng.next() * (i + 1));
      const t = p[i];
      p[i] = p[j];
      p[j] = t;
    }
    this.p = new Uint8Array(512);
    for (let i = 0; i < 512; i++) this.p[i] = p[i & 255];
  }
  static grad(h, x, y, z) {
    h &= 15;
    const u = h < 8 ? x : y;
    const v = h < 4 ? y : h === 12 || h === 14 ? x : z;
    return (h & 1 ? -u : u) + (h & 2 ? -v : v);
  }
  n3(x, y, z) {
    const p = this.p;
    const g = Noise.grad;
    const fx = Math.floor(x), fy = Math.floor(y), fz = Math.floor(z);
    const X = fx & 255, Y = fy & 255, Z = fz & 255;
    x -= fx; y -= fy; z -= fz;
    const u = x * x * x * (x * (x * 6 - 15) + 10);
    const v = y * y * y * (y * (y * 6 - 15) + 10);
    const w = z * z * z * (z * (z * 6 - 15) + 10);
    const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z;
    const B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    return lerp(
      lerp(lerp(g(p[AA], x, y, z), g(p[BA], x - 1, y, z), u), lerp(g(p[AB], x, y - 1, z), g(p[BB], x - 1, y - 1, z), u), v),
      lerp(lerp(g(p[AA + 1], x, y, z - 1), g(p[BA + 1], x - 1, y, z - 1), u), lerp(g(p[AB + 1], x, y - 1, z - 1), g(p[BB + 1], x - 1, y - 1, z - 1), u), v),
      w
    );
  }
  n2(x, y) {
    return this.n3(x, y, 17.317);
  }
  fbm2(x, y, oct = 4, gain = 0.5) {
    let a = 1, s = 0, n = 0;
    for (let i = 0; i < oct; i++) {
      s += a * this.n2(x, y);
      n += a;
      a *= gain;
      x = x * 2.03 + 11.7;
      y = y * 2.03 - 7.3;
    }
    return s / n;
  }
  fbm3(x, y, z, oct = 4, gain = 0.5) {
    let a = 1, s = 0, n = 0;
    for (let i = 0; i < oct; i++) {
      s += a * this.n3(x, y, z);
      n += a;
      a *= gain;
      x = x * 2.03 + 11.7;
      y = y * 2.03 - 7.3;
      z = z * 2.03 + 3.1;
    }
    return s / n;
  }
  ridged2(x, y, oct = 4) {
    let a = 0.5, s = 0;
    for (let i = 0; i < oct; i++) {
      const r = 1 - Math.abs(this.n2(x, y)) * 1.6;
      s += a * r * r;
      a *= 0.5;
      x = x * 2.1 + 5.2;
      y = y * 2.1 + 1.3;
    }
    return s;
  }
}

/** Arc-length parameterised centripetal Catmull-Rom path over plain [x,y,z] arrays. */
export class Path {
  constructor(points, { closed = false, step = 0.25 } = {}) {
    this.closed = closed;
    const n = points.length;
    const get = (i) => (closed ? points[mod(i, n)] : points[clamp(i, 0, n - 1)]);
    const segs = closed ? n : n - 1;
    const raw = [];
    for (let i = 0; i < segs; i++) {
      const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
      const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]);
      const m = Math.max(4, Math.ceil(len / step));
      for (let k = 0; k < m; k++) {
        const t = k / m, t2 = t * t, t3 = t2 * t;
        const q = [0, 0, 0];
        for (let a = 0; a < 3; a++)
          q[a] = 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t3);
        raw.push(q);
      }
    }
    raw.push([...get(closed ? 0 : n - 1)]);
    let total = 0;
    const cum = [0];
    for (let i = 1; i < raw.length; i++) {
      total += Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1], raw[i][2] - raw[i - 1][2]);
      cum.push(total);
    }
    this.length = total;
    const count = Math.max(2, Math.ceil(total / step)) + 1;
    this.pts = [];
    let j = 0;
    for (let i = 0; i < count; i++) {
      const d = (i / (count - 1)) * total;
      while (j < cum.length - 2 && cum[j + 1] < d) j++;
      const t = (d - cum[j]) / Math.max(1e-9, cum[j + 1] - cum[j]);
      this.pts.push([0, 1, 2].map((a) => lerp(raw[j][a], raw[j + 1][a], t)));
    }
    this.step = total / (count - 1);
  }
  /** Position at distance s (world units along the path). */
  at(s, out = [0, 0, 0]) {
    const n = this.pts.length - 1;
    s = this.closed ? mod(s, this.length) : clamp(s, 0, this.length);
    const f = Math.min(s / this.step, n - 1e-6);
    const i = Math.floor(f), t = f - i;
    const a = this.pts[i], b = this.pts[i + 1];
    out[0] = a[0] + (b[0] - a[0]) * t;
    out[1] = a[1] + (b[1] - a[1]) * t;
    out[2] = a[2] + (b[2] - a[2]) * t;
    return out;
  }
  tangent(s, out = [0, 0, 0], h = 0.4) {
    const a = this.at(s - h), b = this.at(s + h);
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const l = Math.hypot(dx, dy, dz) || 1;
    out[0] = dx / l; out[1] = dy / l; out[2] = dz / l;
    return out;
  }
  /** Nearest sample in the horizontal plane: { d, s, p }. */
  nearest(x, z) {
    let best = 1e9, bi = 0;
    for (let i = 0; i < this.pts.length; i++) {
      const p = this.pts[i];
      const d = (p[0] - x) ** 2 + (p[2] - z) ** 2;
      if (d < best) { best = d; bi = i; }
    }
    return { d: Math.sqrt(best), s: bi * this.step, p: this.pts[bi] };
  }
}

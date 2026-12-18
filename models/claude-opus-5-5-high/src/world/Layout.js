import { Noise, Rng, Path, clamp, lerp, smoothstep, TAU } from '../core/math.js';

/**
 * Layout is the single source of truth for where things are: the island outline,
 * terrain heights, rivers, streets, the railway, and the fixed sites of landmarks.
 * It is pure data and has no Three.js dependency, so it can be tested in Node.
 */
export const GRID = 601;
export const EXTENT = 75; // the grid covers [-EXTENT, EXTENT]²

export const SITES = {
  tower: { x: 0, z: 0, r: 11, y: 8.5 },
  mountain: { x: -30, z: -34 },
  lake: { x: 30, z: 17, rx: 11, rz: 8.2, y: 3 },
  blossom: { x: 21, z: -34, r: 6.4, y: 5.6 },
  eastDock: { x: 61, z: -7, y: 8 },
  westDock: { x: -59, z: 7, y: 8 },
  wharf: { angle: 1.72 },
  lift: { x: 24.9, z: -9 },
  millA: { x: -53.5, z: 17, r: 3, y: 6.2 },
  millB: { x: -46.5, z: 33, r: 3, y: 5.8 },
  millC: { x: 10, z: -55, r: 3, y: 6.5 },
  satellite: { x: -92, y: 21, z: -6 },
  cistern: { x: 13, z: -20, r: 3.4, y: 8.2 },
  workshopCave: { angle: 1.18, y: -11.5 },
};

export class Layout {
  constructor(seed = 1887) {
    this.seed = seed;
    this.rng = new Rng(seed).fork('layout');
    this.noise = new Noise(seed);

    this.river = new Path(
      [[-18, 14.2, -28], [-16.5, 11.6, -23], [-18.5, 8.6, -15], [-19, 7.2, -5], [-15.5, 6.2, 6], [-7, 5.2, 15.5], [4, 4.4, 20.5], [14, 3.5, 21], [22, 3.0, 18.5]],
      { step: 0.4 }
    );
    this.outflow = new Path([[38, 3.0, 20], [45, 2.8, 24.5], [51, 2.6, 28.5], [60, 2.4, 33]], { step: 0.4 });
    this.westfall = new Path([[-40, 13.5, -29], [-46, 10.2, -31.5], [-53, 8.6, -34], [-62, 8.0, -38]], { step: 0.4 });
    this.rivers = [
      { path: this.river, w: 1.35, depth: 0.95 },
      { path: this.outflow, w: 1.9, depth: 0.9 },
      { path: this.westfall, w: 1.0, depth: 0.7 },
    ];

    // Viaduct loop. The north-western part runs through the mountain in a tunnel.
    this.rail = new Path(
      [[47.5, 10, 0], [46.5, 9.8, 15], [43, 9.6, 27], [25, 9.6, 42.5], [0, 9.8, 47.5], [-24, 10, 42], [-41.5, 10.3, 25], [-47.5, 10.6, 0], [-43, 10.8, -22], [-33, 10.9, -36], [-20, 10.8, -44], [0, 10.6, -47.5], [24, 10.4, -42.5], [41.5, 10.2, -25]],
      { closed: true, step: 0.4 }
    );

    const street = (pts, w, name) => ({ name, w, pts });
    this.streetDefs = [
      street([[2, 11], [4, 16], [4.4, 20.5], [5, 27], [2, 35], [-3, 41], [-6, 49], [-8.5, 57.5]], 1.5, 'Lantern Street'),
      street([[-10, 2], [-15.4, 2.4], [-24, 6], [-33, 10], [-42, 8.5], [-56, 7]], 1.4, 'Gantry Way'),
      street([[5, 27], [-6, 28.5], [-16, 26], [-25, 19.5], [-33, 10]], 1.15, 'Old Quarter'),
      street([[5, 27], [14, 31], [25, 33], [35, 33], [42.5, 36], [44, 41]], 1.2, 'Lakeside'),
      street([[10, -1.5], [20, -3], [30, -2], [42, -6], [58, -7]], 1.5, 'Harbour Road'),
      street([[1.5, -11], [5, -20], [10, -29], [11, -40], [10.5, -51]], 1.15, 'Orchard Walk'),
      street([[20, -3], [25, -13], [31, -22], [28, -30], [21, -34], [10, -29]], 1.15, 'Works Lane'),
      street([[-16, 26], [-21, 34], [-12, 38], [-3, 41]], 1.0, 'Kiln Row'),
      street([[30, -2], [36, 4], [43, 8], [53, 10]], 1.05, 'Tern Street'),
      street([[-24, 6], [-28, -3], [-30, -12]], 0.95, 'Quarry Steps'),
      street([[-33, 10], [-42, 18], [-50, 19]], 0.9, 'Mill Lane'),
      street([[31, -22], [42, -27], [50, -24]], 1.0, 'Foundry Cut'),
    ];

    this.pads = [
      { ...SITES.tower, m: 5 },
      { ...SITES.blossom, m: 3 },
      { x: 57, z: -7, r: 4.5, y: 7.6, m: 5 },
      { x: -56, z: 7, r: 4, y: 7.6, m: 5 },
      { ...SITES.millA, m: 4 },
      { ...SITES.millB, m: 4 },
      { ...SITES.millC, m: 4 },
      { ...SITES.cistern, m: 3 },
    ];
    this.#bakeGrid();
    this.bridges = this.#findBridges();
  }

  /** Radius of the island outline at angle a. */
  rim(a) {
    const n = this.noise, c = Math.cos(a), s = Math.sin(a);
    return 62.5 + 4.5 * n.fbm2(c * 1.4 + 4, s * 1.4, 3) + 2.2 * n.n2(c * 5, s * 5 + 9) + 0.9 * n.n2(c * 14, s * 14);
  }

  #rawHeight(x, z) {
    const n = this.noise;
    const r = Math.hypot(x, z), R = this.rim(Math.atan2(z, x)), t = r / R;
    let h = 4.4 + n.fbm2(x * 0.03, z * 0.03, 4) * 4.2 + n.n2(x * 0.14, z * 0.14) * 0.35;
    h += 3.6 * smoothstep(34, 6, r);
    // The crag.
    const mx = x - SITES.mountain.x, mz = z - SITES.mountain.z;
    const wob = n.n2(x * 0.07, z * 0.07) * 5;
    const md = Math.hypot(mx * 0.95, mz * 1.05) + wob;
    const m = smoothstep(25, 2, md);
    const ridge = n.ridged2(x * 0.055 + 3, z * 0.055, 5);
    h += Math.pow(m, 1.25) * (13 + 19 * ridge);
    // Terraces in the crag read as bedding planes.
    if (m > 0.05) {
      const q = 2.1, f = h / q, i = Math.floor(f), fr = f - i;
      h = lerp(h, (i + smoothstep(0.35, 0.9, fr)) * q, 0.6 * smoothstep(0.05, 0.3, m));
    }
    // Eroded lip.
    h -= smoothstep(0.9, 1.0, t) * (1.6 + 1.5 * n.n2(x * 0.2, z * 0.2));
    return h;
  }

  #stamp(path, reach, dist, value) {
    const N = GRID, cell = (2 * EXTENT) / (N - 1), k = Math.ceil(reach / cell);
    for (const p of path.pts) {
      const ci = Math.round((p[0] + EXTENT) / cell), cj = Math.round((p[2] + EXTENT) / cell);
      for (let j = Math.max(0, cj - k); j <= Math.min(N - 1, cj + k); j++)
        for (let i = Math.max(0, ci - k); i <= Math.min(N - 1, ci + k); i++) {
          const dx = i * cell - EXTENT - p[0], dz = j * cell - EXTENT - p[2];
          const d = Math.sqrt(dx * dx + dz * dz), id = j * N + i;
          if (d < dist[id]) { dist[id] = d; value[id] = p[1]; }
        }
    }
  }

  #bakeGrid() {
    const N = GRID, cell = (2 * EXTENT) / (N - 1);
    const H = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = this.#rawHeight(i * cell - EXTENT, j * cell - EXTENT);

    const applyPads = () => {
      for (const p of this.pads) {
        const R = p.r + p.m, i0 = Math.max(0, Math.floor((p.x - R + EXTENT) / cell)), i1 = Math.min(N - 1, Math.ceil((p.x + R + EXTENT) / cell));
        const j0 = Math.max(0, Math.floor((p.z - R + EXTENT) / cell)), j1 = Math.min(N - 1, Math.ceil((p.z + R + EXTENT) / cell));
        for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
          const d = Math.hypot(i * cell - EXTENT - p.x, j * cell - EXTENT - p.z);
          H[j * N + i] = lerp(p.y, H[j * N + i], smoothstep(p.r, R, d));
        }
      }
    };
    applyPads();

    // Water distance fields.
    this.riverField = this.rivers.map((rv) => {
      const d = new Float32Array(N * N).fill(99), y = new Float32Array(N * N);
      this.#stamp(rv.path, 9, d, y);
      return { d, y, w: rv.w, depth: rv.depth };
    });
    const lakeQ = new Float32Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) lakeQ[j * N + i] = this.lakeQ(i * cell - EXTENT, j * cell - EXTENT);
    const carve = () => {
      const L = SITES.lake;
      for (let k = 0; k < H.length; k++) {
        const q = lakeQ[k];
        if (q > 2) continue;
        let h = lerp(L.y + 0.35, H[k], smoothstep(1.04, 1.75, q));
        if (q < 1.06) h = lerp(L.y - 2.1, h, smoothstep(0.45, 1.06, q));
        H[k] = h;
      }
      // Rivers after the lake, so that the shore never dams a river mouth.
      for (const f of this.riverField)
        for (let k = 0; k < H.length; k++) {
          const d = f.d[k];
          if (d > 8.5) continue;
          const bank = f.y[k] + 0.32;
          let h = lerp(bank, H[k], smoothstep(f.w + 0.2, f.w + 5.5, d));
          if (d < f.w + 0.5) h = lerp(f.y[k] - f.depth, h, smoothstep(f.w * 0.35, f.w + 0.5, d));
          H[k] = lakeQ[k] < 1.05 ? Math.min(h, H[k]) : h;
        }
    };
    carve();

    // Streets follow a smoothed version of the ground they cross.
    this.H = H;
    this.streets = this.streetDefs.map((s) => {
      const flat = new Path(s.pts.map((p) => [p[0], 0, p[1]]), { step: 0.4 });
      let ys = flat.pts.map((p) => this.groundAt(p[0], p[2]));
      for (let it = 0; it < 14; it++) ys = ys.map((y, i) => (ys[Math.max(0, i - 3)] + ys[Math.max(0, i - 1)] + y + ys[Math.min(ys.length - 1, i + 1)] + ys[Math.min(ys.length - 1, i + 3)]) / 5);
      flat.pts.forEach((p, i) => (p[1] = ys[i]));
      return { ...s, path: flat };
    });
    this.streetD = new Float32Array(N * N).fill(99);
    const sy = new Float32Array(N * N);
    for (const s of this.streets) this.#stamp(s.path, 4.5, this.streetD, sy);
    for (let k = 0; k < H.length; k++) if (this.streetD[k] < 4.4) H[k] = lerp(sy[k], H[k], smoothstep(1.5, 4.4, this.streetD[k]));
    applyPads();
    carve();

    this.railD = new Float32Array(N * N).fill(99);
    const tmp = new Float32Array(N * N);
    this.#stamp(this.rail, 6, this.railD, tmp);
  }

  /** Normalised squared-ish distance to the lake: 1 at the shoreline. */
  lakeQ(x, z) {
    const L = SITES.lake, dx = (x - L.x) / L.rx, dz = (z - L.z) / L.rz;
    const a = Math.atan2(dz, dx);
    return Math.hypot(dx, dz) / (1 + 0.1 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5));
  }

  #sample(F, x, z) {
    const N = GRID, f = (N - 1) / (2 * EXTENT);
    const u = clamp((x + EXTENT) * f, 0, N - 1.001), v = clamp((z + EXTENT) * f, 0, N - 1.001);
    const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * N + i;
    return (F[k] * (1 - a) + F[k + 1] * a) * (1 - b) + (F[k + N] * (1 - a) + F[k + N + 1] * a) * b;
  }
  groundAt(x, z) { return this.#sample(this.H, x, z); }
  riverDistance(x, z) {
    let d = 99;
    for (const f of this.riverField) d = Math.min(d, this.#sample(f.d, x, z) - f.w);
    return d;
  }
  streetDistance(x, z) { return this.#sample(this.streetD, x, z); }
  railDistance(x, z) { return this.#sample(this.railD, x, z); }
  normalAt(x, z, e = 0.35) {
    const dx = this.groundAt(x + e, z) - this.groundAt(x - e, z), dz = this.groundAt(x, z + e) - this.groundAt(x, z - e);
    const l = Math.hypot(dx, 2 * e, dz);
    return [-dx / l, (2 * e) / l, -dz / l];
  }
  inside(x, z, margin = 0) { return Math.hypot(x, z) < this.rim(Math.atan2(z, x)) - margin; }

  /** Places where streets cross the river become stone footbridges. */
  #findBridges() {
    const out = [];
    for (const s of this.streets) {
      let run = null;
      const flush = () => {
        if (run && run.n > 2) {
          const c = (run.a + run.b) / 2, half = (run.b - run.a) / 2 + 1.5;
          const a = s.path.at(c - half), b = s.path.at(c + half);
          out.push({ ax: a[0], az: a[2], bx: b[0], bz: b[2], ay: this.groundAt(a[0], a[2]) + 0.06, by: this.groundAt(b[0], b[2]) + 0.06, w: s.w + 0.25, rise: 0.75 });
        }
        run = null;
      };
      s.path.pts.forEach((p, i) => {
        if (this.riverDistance(p[0], p[2]) < 0.5) {
          run ??= { a: i * s.path.step, b: 0, n: 0 };
          run.b = i * s.path.step;
          run.n++;
        } else flush();
      });
      flush();
    }
    return out;
  }
  static bridgeHeight(b, t) { return lerp(b.ay, b.by, t) + b.rise * Math.sin(Math.PI * clamp(t)); }

  /** Height a pedestrian stands on: terrain, or the deck of a bridge. */
  walkHeight(x, z) {
    for (const b of this.bridges) {
      const dx = b.bx - b.ax, dz = b.bz - b.az, l2 = dx * dx + dz * dz;
      const t = ((x - b.ax) * dx + (z - b.az) * dz) / l2;
      if (t < 0 || t > 1) continue;
      const off = Math.abs((x - b.ax) * dz - (z - b.az) * dx) / Math.sqrt(l2);
      if (off < b.w) return Math.max(this.groundAt(x, z), Layout.bridgeHeight(b, t));
    }
    return this.groundAt(x, z);
  }

  /**
   * Rock underside, as a closed surface parameterised by angle and s in [0, 1],
   * running from the island lip, down the cliffs, up the engine cavity wall to the
   * centre of the cavity ceiling. Returns [radius, y].
   */
  rock(a, s) {
    const R = this.rim(a), n = this.noise, c = Math.cos(a), sn = Math.sin(a);
    const lipY = this.groundAt(c * R, sn * R);
    const big = n.fbm2(c * 2.1 + 20, sn * 2.1, 3);
    const deep = this.skirt(a);
    const P = [
      [R, lipY], [R * 0.992, lipY - 1.1], [R * 0.965, -3.2], [R * 0.9, -6.8], [R * 0.8, lerp(-11, deep, 0.2) + big * 2], [R * 0.7, lerp(-11.5, deep, 0.6)],
      [R * 0.615, deep], [R * 0.56, deep + 1.6], [32.6, lerp(deep, -11, 0.36)], [30.8, lerp(deep, -11, 0.68)], [30, -11.6], [27.5, -10], [15, -9.1], [0, -8.9],
    ];
    const f = clamp(s) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), t = f - i;
    const q = (k) => P[clamp(k, 0, P.length - 1)];
    const cr = (j) => {
      const p0 = q(i - 1)[j], p1 = q(i)[j], p2 = q(i + 1)[j], p3 = q(i + 2)[j];
      return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
    };
    let r = Math.max(0, cr(0)), y = cr(1);
    const outer = smoothstep(0.02, 0.1, s) * smoothstep(1, 0.8, s);
    const x = c * r, z = sn * r;
    const rough = n.fbm3(x * 0.09, y * 0.12, z * 0.09, 4);
    const ledge = (v) => { const k = v / 1.9, e = k - Math.floor(k); return smoothstep(0, 0.22, e) - smoothstep(0.5, 1, e); };
    const bed = ledge(y + n.n2(x * 0.05, z * 0.05) * 2.5);
    const cavity = smoothstep(0.6, 0.72, s);
    const amp = lerp(1, 0.32, cavity);
    r += outer * amp * (rough * 5.2 + bed * 0.95 + n.n3(x * 0.4, y * 0.5, z * 0.4) * 0.7);
    y += outer * amp * n.n3(x * 0.16 + 7, y * 0.1, z * 0.16) * 2.4;
    // Hollow for the secret workshop.
    const w = SITES.workshopCave, da = Math.atan2(Math.sin(a - w.angle), Math.cos(a - w.angle)) * R;
    if (s < 0.5) {
      const g = smoothstep(1.25, 0.72, Math.hypot(da / 4.2, (y - w.y) / 3.2));
      r = lerp(r, Math.min(r, 43.5), g);
    }
    if (s > 0.66) r = Math.min(r, s > 0.93 ? r : 34);
    return [r, y];
  }

  /**
   * Lowest point of the rock at a given angle. Four natural arches open the skirt so the
   * engine can be seen from outside; the pillars between them hang much deeper.
   */
  skirt(a) {
    const n = this.noise, c = Math.cos(a), s = Math.sin(a);
    const full = -25 + n.fbm2(c * 2.1 + 20, s * 2.1, 3) * 10 - 16 * Math.pow(Math.max(0, n.n2(c * 5.5, s * 5.5 + 40)), 1.2);
    let open = 0;
    for (const [at, w] of [[0.62, 0.46], [1.82, 0.42], [3.55, 0.5], [5.2, 0.46]]) { const d = Math.abs(Math.atan2(Math.sin(a - at), Math.cos(a - at))); open = Math.max(open, smoothstep(w, w * 0.42, d)); }
    return lerp(full, -13.6 + n.n2(c * 7, s * 7) * 1.4, open);
  }

  /** True while a camera position is inside solid rock. */
  isSolid(x, y, z, pad = 1.2) {
    const r = Math.hypot(x, z), a = Math.atan2(z, x), R = this.rim(a);
    if (r > R + pad) return false;
    if (y > this.groundAt(x, z) + pad) return false;
    if (r < 29) return y > -9 - pad;
    return y > this.rockBottom(a, r) - pad;
  }
  rockBottom(a, r) {
    const R = this.rim(a);
    const f = r / R;
    const mid = this.skirt(a) + 2;
    if (f > 0.62) return lerp(mid, 1, Math.pow((f - 0.62) / 0.38, 1.15));
    return mid;
  }
}

export const polar = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
export { TAU };

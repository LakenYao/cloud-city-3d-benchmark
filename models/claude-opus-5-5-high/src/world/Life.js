import * as THREE from 'three';
import { Batch } from '../geometry/Batch.js';
import { PAL, tileGeometry } from './Kit.js';
import { T, box, cyl, lathe, sphere, MeshBuilder, tube, torus, extrude } from '../geometry/primitives.js';
import { surface } from '../materials/Materials.js';
import { LAYER_NOREFLECT } from '../render/Pipeline.js';
import { SITES } from './Layout.js';
import { TAU, lerp, smoothstep, clamp, damp, angleDelta } from '../core/math.js';

const white = (g) => { if (!g.attributes.color) g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); return g; };
const merged = (ctx, fn, name) => { const q = new Batch(); fn(q); const g = q.build({ ...ctx.mats }, { name }); return g.children[0].geometry; };

/* ---------------- Roof tiles ------------------------------------------------------------------ */
export function buildTiles(ctx) {
  const list = ctx.tiles, g = white(tileGeometry()), mesh = new THREE.InstancedMesh(g, ctx.mats.tile, list.length), M = new THREE.Matrix4(), s = new THREE.Vector3();
  list.forEach((t, i) => { M.compose(t.p, t.q, s.set(t.s, t.s, t.s)); mesh.setMatrixAt(i, M); mesh.setColorAt(i, t.c); });
  mesh.castShadow = false; mesh.receiveShadow = true; mesh.name = 'roof-tiles'; mesh.frustumCulled = false;
  ctx.root.add(mesh); ctx.tileCount = list.length; ctx.tiles = [];
}

/* ---------------- Flags: cloth whose heading and droop follow the wind -------------------------- */
export function buildFlags(ctx) {
  // Pennants around the square as well as house flags.
  const y = SITES.tower.y; for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.785; ctx.flags.push({ p: new THREE.Vector3(Math.cos(a) * 6.36, y + 11.9, Math.sin(a) * 6.36), w: 1.5, h: 0.7, color: PAL.cloth[i % 2 ? 1 : 0] }); }
  const nx = 14, ny = 5, P = [], uv = [], idx = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { P.push(i / nx, -j / ny, 0); uv.push(i / nx, j / ny); if (i < nx && j < ny) { const q = j * (nx + 1) + i; idx.push(q, q + nx + 1, q + 1, q + 1, q + nx + 1, q + nx + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => (i % 3 === 2 ? 1 : 0)), 3)); g.setIndex(idx); white(g);
  const size = new Float32Array(ctx.flags.length * 3); ctx.flags.forEach((f, i) => size.set([f.w, f.h, i * 1.7], i * 3)); g.setAttribute('aSize', new THREE.InstancedBufferAttribute(size, 3));
  const body = `{ float s = length(uWind.xz) + .001; vec2 d = uWind.xz / s; float lift = smoothstep(.1, 1.1, s), x = position.x * aSize.x, ph = aSize.z;
    float wv = sin(x * 5.2 - uTime * (4. + s * 3.2) + ph) * .5 + sin(x * 2.9 - uTime * (2.6 + s * 2.) + ph * 2. + position.y * 1.4) * .5;
    float amp = (.05 + .09 * lift) * smoothstep(0., .35, position.x) * aSize.x; vec3 side = vec3(-d.y, 0., d.x);
    float run = x * mix(.28, .97, lift), drop = x * mix(.92, .12, lift);
    transformed = vec3(d.x, 0., d.y) * run + side * wv * amp; transformed.y = position.y * aSize.y - drop + wv * amp * .25;
    float sl = cos(x * 5.2 - uTime * (4. + s * 3.2) + ph) * amp * 3.; vNormal = normalize(normalMatrix * (side - vec3(d.x, 0., d.y) * sl)); }`;
  const mat = surface(ctx.U, 'fabric', { side: THREE.DoubleSide }, { vertexHead: 'uniform vec3 uWind; attribute vec3 aSize;', vertexBody: body, fragment: 'float bd_ = step(.12, vOPos.x) * step(vOPos.x, .24); col = mix(col, vec3(.80, .70, .48), bd_); vec2 e_ = (vec2(vOPos.x, -vOPos.y) - vec2(.6, .5)) * vec2(1.7, 1.); float r_ = length(e_); col = mix(col, vec3(.85, .66, .30), smoothstep(.03, .0, abs(r_ - .27)) + smoothstep(.10, .07, r_));' });
  mat.onBeforeCompile = ((old) => (s, r) => { old(s, r); s.uniforms.uWind = ctx.U.uWind; })(mat.onBeforeCompile);
  const mesh = new THREE.InstancedMesh(g, mat, ctx.flags.length), M = new THREE.Matrix4(), c = new THREE.Color(); ctx.flags.forEach((f, i) => { mesh.setMatrixAt(i, M.makeTranslation(f.p)); mesh.setColorAt(i, c.set(f.color)); });
  mesh.frustumCulled = false; mesh.castShadow = false; mesh.name = 'flags'; ctx.root.add(mesh);
}

/* ---------------- Inhabitants ------------------------------------------------------------------- */
export class People {
  constructor(ctx, N = 150) {
    this.ctx = ctx; this.N = N; const rng = (this.rng = ctx.rng.fork('people')), { layout } = ctx;
    const coats = ['#a8402f', '#2d4560', '#3f6b54', '#7a4a6a', '#c98f3a', '#5b6b7a', '#8a5a38', '#d8c8a8', '#3c7a78'];
    // Body parts carry a swing weight in adata.x: legs and arms are animated on the GPU.
    const g = merged(ctx, (q) => {
      const part = (w, fn) => { q.data = [w, 0]; fn(); };
      part(0, () => { q.add('plain', lathe([[0.085, 0.3], [0.1, 0.36], [0.085, 0.62], [0.1, 0.7], [0.04, 0.745], [0, 0.745]], 9, { crease: 0.9 }), T(), '#ffffff'); q.add('plain', lathe([[0.125, 0.22], [0.085, 0.5]], 9), T(), '#ffffff'); });
      part(0, () => { q.ball('plain', 0.066, 0, 0.81, 0, '#e8b898', 9); q.add('plain', lathe([[0.105, 0.845], [0.07, 0.86], [0.064, 0.935], [0, 0.95]], 9), T(), '#3a3230'); });
      for (const s of [-1, 1]) { part(s, () => { q.box('plain', 0.055, 0.28, 0.06, s * 0.042, 0.14, 0, '#4a4038'); q.box('plain', 0.06, 0.045, 0.1, s * 0.042, 0.022, 0.018, '#2a2420'); }); part(-s * 0.8, () => { q.box('plain', 0.042, 0.3, 0.05, s * 0.125, 0.54, 0, '#f0f0f0'); q.ball('plain', 0.026, s * 0.125, 0.375, 0, '#e8b898', 5); }); }
    }, 'person');
    this.walk = new THREE.InstancedBufferAttribute(new Float32Array(N * 2), 2); this.walk.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aWalk', this.walk);
    const head = 'attribute vec2 aWalk;', body = '{ float piv = position.y > .34 ? .68 : .29; float sw = adata.x * sin(aWalk.x) * .62 * aWalk.y; float c = cos(sw), s = sin(sw); vec2 q = vec2(position.y - piv, position.z); if (adata.x != 0.) { transformed.y = piv + q.x * c - q.y * s; transformed.z = q.x * s + q.y * c; } transformed.y += abs(cos(aWalk.x)) * .022 * aWalk.y; }';
    this.mesh = new THREE.InstancedMesh(g, surface(ctx.U, 'plain', { roughness: 0.85 }, { vertexHead: head, vertexBody: body }), N); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.mesh.name = 'people';
    const ug = merged(ctx, (q) => { const p = [[0.34, 0]]; for (let i = 1; i <= 6; i++) { const a = (i / 6) * (Math.PI / 2); p.push([Math.cos(a) * 0.34, Math.sin(a) * 0.14]); } q.add('plain', lathe(p, 8), T(0, 1.06, 0), '#fff'); q.rod('plain', [0.1, 0.5, 0.04], [0, 1.2, 0], 0.01, '#4a3a2a', 4); }, 'umbrella');
    this.umb = new THREE.InstancedMesh(ug, surface(ctx.U, 'plain', { roughness: 0.6, side: THREE.DoubleSide }), N); this.umb.frustumCulled = false; this.umb.castShadow = true; this.umb.name = 'umbrellas';
    const lg = merged(ctx, (q) => { q.data = [0.05, 0]; q.ball('plain', 0.05, 0.16, 0.36, 0.1, '#ffb25a', 7); }, 'lantern');
    this.lan = new THREE.InstancedMesh(lg, ctx.mats.lamp, N); this.lan.frustumCulled = false; this.lan.name = 'hand-lanterns';
    const c = new THREE.Color(); this.p = [];
    const streets = layout.streets.filter((s) => s.path.length > 8);
    for (let i = 0; i < N; i++) {
      this.mesh.setColorAt(i, c.set(rng.pick(coats)).lerp(new THREE.Color('#ffffff'), 0.12)); this.umb.setColorAt(i, c.set(rng.pick(PAL.cloth)));
      const a = { scale: rng.range(0.82, 1.08) * (rng.chance(0.14) ? 0.68 : 1), v: rng.range(0.55, 1.05), ph: rng.range(0, 9), state: 'walk', t: rng.range(1, 12), side: rng.range(-0.6, 0.6), dir: rng.chance(0.5) ? 1 : -1, yaw: 0, sp: 0, home: rng.next(), inside: 0, x: 0, y: 0, z: 0 };
      if (i < N * 0.74) { const st = rng.pick(streets); a.path = st.path; a.w = st.w; a.s = rng.range(0, st.path.length); }
      else if (i < N * 0.9) { a.ring = rng.range(6.2, 9.4); a.s = rng.range(0, TAU); a.v *= 0.7; }
      else { a.gallery = true; a.s = rng.range(0, TAU); a.v *= 0.6; a.home = 0; }
      this.p.push(a);
    }
    ctx.root.add(this.mesh, this.umb, this.lan);
    this.M = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.Y = new THREE.Vector3(0, 1, 0); this.v = new THREE.Vector3(); this.s = new THREE.Vector3(); this.limit = N;
    ctx.onPreset((p) => { this.limit = Math.round(N * (0.5 + 0.5 * p.detail)); this.mesh.count = this.umb.count = this.lan.count = this.limit; });
  }
  /** Each person is a small state machine: walk, pause to look around, go indoors, come out. */
  update(dt, s) {
    const { layout } = this.ctx, rain = s.weather.rain, want = clamp(s.night * 0.72 + rain * 0.45 + s.weather.snow * 0.2);
    for (let i = 0; i < this.limit; i++) {
      const a = this.p[i]; a.t -= dt;
      const hide = !a.gallery && a.home < want; a.inside = damp(a.inside, hide ? 1 : 0, 1.4, dt);
      if (a.t < 0) { if (a.state === 'walk' && this.rng.chance(0.6)) { a.state = 'idle'; a.t = this.rng.range(1.5, 7); a.look = a.yaw + this.rng.range(-1.6, 1.6); } else { a.state = 'walk'; a.t = this.rng.range(5, 22); if (this.rng.chance(0.3)) a.dir *= -1; } }
      a.sp = damp(a.sp, a.state === 'walk' && a.inside < 0.5 ? a.v * (1 + rain * 0.35) : 0, 4, dt);
      let yaw;
      if (a.path) {
        a.s += a.dir * a.sp * dt; if (a.s > a.path.length - 0.6) { a.s = a.path.length - 0.6; a.dir = -1; } if (a.s < 0.6) { a.s = 0.6; a.dir = 1; }
        const p = a.path.at(a.s), t = a.path.tangent(a.s), l = Math.hypot(t[0], t[2]), o = a.side * (a.w - 0.25) + a.dir * 0.18; a.x = p[0] + (-t[2] / l) * o; a.z = p[2] + (t[0] / l) * o; a.y = layout.walkHeight(a.x, a.z); yaw = Math.atan2(t[0] * a.dir, t[2] * a.dir);
      } else { const R = a.gallery ? this.ctx.galleryRadius + a.side * 0.5 : a.ring; a.s += (a.dir * a.sp * dt) / R; a.x = Math.cos(a.s) * R; a.z = Math.sin(a.s) * R; a.y = a.gallery ? this.ctx.galleryY + 0.03 : SITES.tower.y; yaw = Math.atan2(-Math.sin(a.s) * a.dir, Math.cos(a.s) * a.dir); }
      if (a.state === 'idle') yaw = a.look; a.yaw += angleDelta(a.yaw, yaw) * (1 - Math.exp(-6 * dt)); a.ph += a.sp * dt * 6.4;
      const k = a.scale * (1 - a.inside); this.M.compose(this.v.set(a.x, a.y, a.z), this.q.setFromAxisAngle(this.Y, a.yaw), this.s.setScalar(Math.max(1e-4, k))); this.mesh.setMatrixAt(i, this.M); this.walk.setXY(i, a.ph, clamp(a.sp * 1.4));
      const u = a.gallery ? 0 : smoothstep(0.12 + a.home * 0.25, 0.4 + a.home * 0.25, rain); this.M.compose(this.v, this.q, this.s.set(Math.max(1e-4, k * u), Math.max(1e-4, k * (0.6 + 0.4 * u)), Math.max(1e-4, k * u))); this.umb.setMatrixAt(i, this.M);
      this.M.compose(this.v, this.q, this.s.setScalar(Math.max(1e-4, k * (a.home > 0.8 || a.gallery ? smoothstep(0.3, 0.6, s.night + (a.gallery ? 1 : 0)) : 0)))); this.lan.setMatrixAt(i, this.M);
    }
    this.mesh.instanceMatrix.needsUpdate = this.umb.instanceMatrix.needsUpdate = this.lan.instanceMatrix.needsUpdate = this.walk.needsUpdate = true; this.umb.visible = rain > 0.1;
  }
}

/* ---------------- Birds: boids that avoid airships and roost on the tower at night ----------------- */
export class Birds {
  constructor(ctx, N = 54) {
    this.ctx = ctx; this.N = N; const rng = (this.rng = ctx.rng.fork('birds'));
    const m = new MeshBuilder(); m.tri([0, 0, 0.34], [-0.07, 0, -0.1], [0.07, 0, -0.1], [0, 1, 0]).tri([0, 0, 0.34], [-0.07, 0, -0.1], [0, -0.07, 0], [-1, -1, 0]).tri([0, 0, 0.34], [0.07, 0, -0.1], [0, -0.07, 0], [1, -1, 0]).tri([0, 0, -0.08], [-0.1, 0, -0.34], [0, 0, -0.2], [0, 1, 0]).tri([0, 0, -0.08], [0.1, 0, -0.34], [0, 0, -0.2], [0, 1, 0]);
    for (const s of [-1, 1]) { m.quad([s * 0.05, 0, 0.14], [s * 0.36, 0, 0.16], [s * 0.32, 0, -0.02], [s * 0.05, 0, -0.06], [0, 1, 0]); m.tri([s * 0.36, 0, 0.16], [s * 0.78, 0, -0.14], [s * 0.32, 0, -0.02], [0, 1, 0]); }
    const g = white(m.build()); this.flap = new THREE.InstancedBufferAttribute(new Float32Array(N * 2), 2); g.setAttribute('aFlap', this.flap);
    this.mesh = new THREE.InstancedMesh(g, surface(ctx.U, 'plain', { side: THREE.DoubleSide, roughness: 0.9 }, { vertexHead: 'attribute vec2 aFlap;', vertexBody: '{ float w = abs(position.x); float a = sin(aFlap.x - w * 1.6) * aFlap.y; transformed.y += a * w * .9; transformed.x *= 1. - .35 * a * a - (1. - smoothstep(0., .12, aFlap.y)) * .82; }', defines: { NO_WEATHER: 1 } }), N);
    this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.name = 'birds'; ctx.root.add(this.mesh);
    this.p = Array.from({ length: N }, (_, i) => ({ f: i % 3, x: rng.range(-30, 30), y: rng.range(24, 40), z: rng.range(-30, 30), vx: rng.gauss() * 4, vy: 0, vz: rng.gauss() * 4, ph: rng.range(0, 9), perch: i, rest: 0 }));
    this.col = new THREE.Color(); this.p.forEach((b, i) => this.mesh.setColorAt(i, this.col.set(['#f1ece0', '#2c3444', '#f1ece0'][b.f])));
    this.M = new THREE.Matrix4(); this.a = new THREE.Vector3(); this.b = new THREE.Vector3(); this.o = new THREE.Object3D();
  }
  update(dt, s) {
    dt = Math.min(dt, 0.05); const roost = s.night > 0.55 || s.weather.rain > 0.45, t = s.time, ships = this.ctx.ships;
    for (const [i, b] of this.p.entries()) {
      const ca = t * (0.11 + b.f * 0.03) + b.f * 2.1, R = 34 + b.f * 14, tx = Math.cos(ca) * R, tz = Math.sin(ca) * R, ty = 30 + b.f * 7 + Math.sin(t * 0.2 + b.f) * 6; let ax = 0, ay = 0, az = 0;
      if (roost) {
        const pa = (b.perch / this.N) * TAU, k = b.perch % 2, px = Math.cos(pa) * (k ? 5.3 : 3.1), pz = Math.sin(pa) * (k ? 5.3 : 3.1), q = Math.max(Math.abs(Math.cos(pa)), Math.abs(Math.sin(pa))), PX = (px / (k ? 5.3 : 3.1) / q) * (k ? 4.14 : 4.1), PZ = (pz / (k ? 5.3 : 3.1) / q) * (k ? 4.14 : 4.1), PY = SITES.tower.y + (k ? 15.95 : 28.86);
        const dx = PX - b.x, dy = PY - b.y, dz = PZ - b.z, d = Math.hypot(dx, dy, dz);
        if (d < 0.5 || b.rest > 0.5) { b.rest = damp(b.rest, 1, 5, dt); b.x = damp(b.x, PX, 8, dt); b.y = damp(b.y, PY, 8, dt); b.z = damp(b.z, PZ, 8, dt); b.vx *= 0.8; b.vy *= 0.8; b.vz *= 0.8; }
        else { const sp = Math.min(8, 1.5 + d * 0.9); ax = ((dx / d) * sp - b.vx) * 2; ay = ((dy / d) * sp - b.vy) * 2; az = ((dz / d) * sp - b.vz) * 2; }
      } else {
        b.rest = damp(b.rest, 0, 4, dt); let cx = 0, cy = 0, cz = 0, vx = 0, vy = 0, vz = 0, n = 0;
        for (let j = 0; j < this.N; j++) { const o = this.p[j]; if (o === b || o.f !== b.f) continue; const dx = o.x - b.x, dy = o.y - b.y, dz = o.z - b.z, d2 = dx * dx + dy * dy + dz * dz; if (d2 > 260) continue; cx += dx; cy += dy; cz += dz; vx += o.vx; vy += o.vy; vz += o.vz; n++; if (d2 < 4.5) { const k = 5 / (d2 + 0.2); ax -= dx * k; ay -= dy * k; az -= dz * k; } }
        if (n) { ax += (cx / n) * 0.35 + (vx / n - b.vx) * 0.7; ay += (cy / n) * 0.35 + (vy / n - b.vy) * 0.7; az += (cz / n) * 0.35 + (vz / n - b.vz) * 0.7; }
        ax += (tx - b.x) * 0.16; ay += (ty - b.y) * 0.22; az += (tz - b.z) * 0.16;
        for (const q of ships) { const p = q.g.position, dx = b.x - p.x, dy = b.y - p.y, dz = b.z - p.z, d = Math.hypot(dx, dy, dz); if (d < q.L * 0.9) { const k = (q.L * 0.9 - d) * 2.2; ax += (dx / d) * k; ay += (dy / d) * k; az += (dz / d) * k; } }
        const r = Math.hypot(b.x, b.z); if (r < 8 && b.y < 68) { ax += (b.x / (r + 0.1)) * 14; az += (b.z / (r + 0.1)) * 14; }
      }
      b.vx += ax * dt; b.vy += ay * dt; b.vz += az * dt; const sp = Math.hypot(b.vx, b.vy, b.vz), lim = 8.5; if (sp > lim) { b.vx *= lim / sp; b.vy *= lim / sp; b.vz *= lim / sp; }
      b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.ph += dt * (9 + 5 * clamp(b.vy * 0.3 + 0.4));
      const glide = 0.35 + 0.65 * smoothstep(-0.6, 0.8, b.vy + Math.sin(t * 0.7 + i) * 1.2); this.flap.setXY(i, b.ph, glide * (1 - b.rest));
      this.o.position.set(b.x, b.y, b.z); if (sp > 0.4 && b.rest < 0.5) this.o.lookAt(b.x + b.vx, b.y + b.vy, b.z + b.vz); else this.o.rotation.set(0, i * 2.4, 0); this.o.scale.setScalar(1.05 - b.rest * 0.3); this.o.updateMatrix(); this.mesh.setMatrixAt(i, this.o.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.flap.needsUpdate = true;
  }
}

/* ---------------- The Old Passenger: a brass-plated whale that breaches the cloud sea ---------------- */
export function buildWhale(ctx) {
  const { scene, U } = ctx, g = new THREE.Group(), L = 44, N = 46, S = 26; g.name = 'whale';
  const rad = (t) => 5.4 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.62)), 0.9) * (1 - 0.35 * t) + 0.25, pos = [], col = [], idx = [], dark = new THREE.Color('#35505c'), pale = new THREE.Color('#c9c4b2');
  for (let i = 0; i <= N; i++) for (let j = 0; j <= S; j++) { const t = i / N, a = (j / S) * TAU, r = rad(t), sy = Math.sin(a) > 0 ? 0.78 : 0.95; pos.push(Math.cos(a) * r, Math.sin(a) * r * sy, (0.42 - t) * L); const b = smoothstep(0.1, -0.5, Math.sin(a)) * (1 - t * 0.5), groove = Math.sin(a) < -0.2 && t < 0.5 ? 0.78 + 0.22 * Math.abs(Math.sin(a * 26)) : 1, c = dark.clone().lerp(pale, b).multiplyScalar(groove); col.push(c.r, c.g, c.b); if (i < N && j < S) { const q = i * (S + 1) + j; idx.push(q, q + S + 1, q + 1, q + 1, q + S + 1, q + S + 2); } }
  const body = new THREE.BufferGeometry(); body.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); body.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); body.setIndex(idx); body.computeVertexNormals();
  const bend = '{ float k = smoothstep(6., -26., position.z); transformed.y += sin(uTime * .85 + position.z * .085) * (0.5 + 4.6 * k * k); }';
  const skin = surface(U, 'bark', { roughness: 0.7 }, { vertexBody: bend, defines: { NO_WEATHER: 1, NO_LAMPS: 1 }, fragment: 'rough = .62; float b_ = smoothstep(.62, .72, nB(vOPos * .12)); col = mix(col, vec3(.55, .52, .44), b_ * .5);' });
  const brass = surface(U, 'brass', { metalness: 1 }, { vertexBody: bend, defines: { NO_WEATHER: 1, NO_LAMPS: 1 } }), glow = surface(U, 'glow', {}, { vertexBody: bend, defines: { NO_WEATHER: 1, NO_LAMPS: 1 }, noShadow: true });
  g.add(new THREE.Mesh(body, skin));
  const q = new Batch(); for (const t of [0.2, 0.34, 0.5, 0.66]) { const r = rad(t); q.add('brass', tube(Array.from({ length: 22 }, (_, i) => { const a = lerp(-0.35, Math.PI + 0.35, i / 21); return [Math.cos(a) * r * 1.02, Math.sin(a) * r * 0.79 + (Math.sin(a) < 0 ? -0.1 : 0.05), (0.42 - t) * L]; }), 0.2, 7), T(), PAL.brass); for (let i = 0; i < 7; i++) { const a = lerp(0.1, Math.PI - 0.1, i / 6); q.ball('brass', 0.28, Math.cos(a) * r * 1.03, Math.sin(a) * r * 0.82, (0.42 - t) * L, PAL.brass, 8); } }
  for (const s of [-1, 1]) { q.ball('glow', 0.34, s * rad(0.13) * 0.97, 0.1, (0.42 - 0.13) * L, '#ffc070', 10); q.add('brass', torus(0.46, 0.1, 18, 6), T(s * rad(0.13) * 0.96, 0.1, (0.42 - 0.13) * L, 0, 0, Math.PI / 2), PAL.brass); for (let i = 0; i < 7; i++) { const t = 0.26 + i * 0.06; q.ball('glow', 0.12, s * rad(t) * 0.98, -0.5, (0.42 - t) * L, '#7fe0d0', 6); } }
  q.add('brass', lathe([[0.9, 0], [0.7, 0.5], [0.5, 0.6], [0.5, 0.2]], 14), T(0, rad(0.22) * 0.76, (0.42 - 0.22) * L), PAL.brass);
  q.add('skin', extrude([[-0.4, 0], [1.2, 0.3], [4.6, -2.2], [7.4, -4.2], [6.9, -2.6], [3.4, 0.6], [0.4, 1.3], [-0.4, 1.2], [-7.4, -4.2], [-6.9, -2.6], [-3.4, 0.6]].slice(0, 7), 0.5), T(0.1, 0.2, -0.555 * L, -Math.PI / 2, 0, 0), '#35505c'); q.add('skin', extrude([[0.4, 0], [0.4, 1.3], [-0.4, 1.3], [-3.4, 0.6], [-6.9, -2.6], [-7.4, -4.2], [-4.6, -2.2], [-1.2, 0.3]].reverse(), 0.5), T(-0.1, 0.2, -0.555 * L, -Math.PI / 2, 0, 0), '#35505c'); q.add('skin', extrude([[-1.6, 0], [1.4, 0], [-1.2, 2.0], [-2.0, 2.2]], 0.35), T(0, rad(0.66) * 0.72, (0.42 - 0.66) * L, 0, -Math.PI / 2), '#35505c');
  g.add(q.build({ brass, glow, skin }, { name: 'whale-plates', receive: false }));
  const fins = [-1, 1].map((s) => { const f = new Batch(); f.add('skin', extrude([[0, 1.1], [2.8, 0.7], [7.6, -2.4], [8.6, -4.0], [7.2, -3.4], [3.0, -1.2], [0, -1.2]].map(([x, y]) => [s * x, y])[s > 0 ? 'slice' : 'reverse'](), 0.5), T(0, 0, 0, -Math.PI / 2), '#3c5a66'); const h = new THREE.Group(); h.position.set(s * 4.4, -1.8, 0.16 * L); h.add(f.build({ skin: surface(U, 'bark', {}, { defines: { NO_WEATHER: 1, NO_LAMPS: 1 } }) }, { name: 'fin' })); g.add(h); return { h, s }; });
  g.traverse((m) => { m.frustumCulled = false; if (m.isMesh) m.castShadow = false; }); scene.add(g);
  const st = { t: 18, on: false, a: 0.6, dir: 1, blow: 0 }, DUR = 46; ctx.whale = { group: g, st, call() { if (!st.on) st.t = 0; } };
  const P = (u, out) => { const R = 150, a = st.a + st.dir * lerp(-0.42, 0.42, u); return out.set(Math.cos(a) * R, -86 + 64 * Math.pow(Math.sin(Math.PI * u), 0.9) - ctx.sim.altitude.x * 0.8, Math.sin(a) * R); }, p = new THREE.Vector3(), n = new THREE.Vector3();
  ctx.onUpdate((dt, s) => {
    st.t -= dt; if (!st.on && st.t <= 0) { st.on = true; st.t = DUR; st.dir = ctx.rngLive.chance(0.5) ? 1 : -1; st.a = ctx.whaleAngle ?? ctx.rngLive.range(0, TAU); ctx.whaleAngle = null; } else if (st.on && st.t <= 0) { st.on = false; st.t = ctx.rngLive.range(50, 95); }
    g.visible = st.on; if (!st.on) return; const u = 1 - st.t / DUR; P(u, p); P(Math.min(1, u + 0.01), n); g.position.copy(p); g.up.set(0, 1, 0); g.lookAt(n); for (const f of fins) f.h.rotation.z = f.s * (Math.sin(s.time * 0.85) * 0.28 - 0.12);
    st.blow -= dt; if (u > 0.36 && u < 0.6 && st.blow <= 0) { st.blow = 0.12; const q0 = new THREE.Vector3(0, 5.2, 0.2 * L).applyMatrix4(g.matrixWorld); ctx.trail.emit(s.time, q0.x, q0.y, q0.z, ctx.rngLive.gauss(), 7.5, ctx.rngLive.gauss(), 3.2, 0.5, 3.6, [1, 1, 1], 0.4); }
    if (u > 0.4 && !st.sung) { st.sung = true; ctx.emit('whale', g.position); } if (u < 0.1) st.sung = false;
  });
  ctx.select({ id: 'whale', title: 'The Old Passenger', kicker: 'Seen most often near dusk', objects: [g], text: 'It wears riveted bands that no living smith remembers fitting, and eleven lamps that somebody keeps lit. It has followed the city for as long as there has been a city.', facts: () => [['Sightings', 'logged, never explained'], ['Length', `${L} m`]], parent: g, proxy: [{ c: [0, 0, -4], s: [12, 12, L] }], view: { follow: g, yaw: 1.2, pitch: 0.16, dist: 62 } });
}

/* ---------------- Evening lanterns and fireflies: warm drifting lights -------------------------------- */
export function buildLanterns(ctx) {
  const rng = ctx.rng.fork('lanterns'), make = (geo, N, seedFn, body, size) => { const g = geo, a = new Float32Array(N * 4); for (let i = 0; i < N; i++) a.set(seedFn(i), i * 4); g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(a, 4)); const u = { uRite: { value: 0 } }; const m = surface(ctx.U, 'plain', {}, { vertexHead: 'attribute vec4 aSeed; uniform float uRite, uNight; uniform vec3 uWind;', vertexBody: body, uniforms: u, fragment: size, defines: { NO_WEATHER: 1, NO_LAMPS: 1 }, noShadow: true }); const old = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { old(s, r); s.uniforms.uWind = ctx.U.uWind; }; const mesh = new THREE.InstancedMesh(g, m, N), I = new THREE.Matrix4(); for (let i = 0; i < N; i++) mesh.setMatrixAt(i, I); mesh.frustumCulled = false; return { mesh, u }; };
  const lg = merged(ctx, (q) => { q.add('plain', lathe([[0.12, 0], [0.2, 0.12], [0.22, 0.34], [0.13, 0.46], [0, 0.48]], 10, { crease: 0.9 }), T(), '#ffffff'); }, 'paper-lantern');
  // uRite runs 0..1 through the evening; each lantern leaves in turn.
  const L = make(lg, 130, () => { const a = rng.range(0, TAU), r = 4.8 + rng.next() * 4; return [Math.cos(a) * r, Math.sin(a) * r, rng.next() * 0.62, rng.next()]; }, `{ float t = clamp((uRite - aSeed.z) / .38, 0., 1.), h = t * (2. - t * .4); vec3 base = vec3(aSeed.x, ${(SITES.tower.y + 1).toFixed(1)}, aSeed.y); base += vec3(uWind.x, 0., uWind.z) * 15. * t * t + vec3(sin(uTime * .5 + aSeed.w * 40.), 0., cos(uTime * .43 + aSeed.w * 31.)) * (.4 + 3. * t); base.xz *= 1. + t * 1.6; base.y += h * 34.; transformed = transformed * smoothstep(0., .04, t) * smoothstep(1., .82, t) * 1.5 + base; }`, 'emit += vec3(1., .48, .14) * (2.6 - 4. * clamp(vOPos.y, 0., .45)); col = vec3(.2);');
  L.mesh.name = 'lantern-rite'; ctx.root.add(L.mesh);
  const fg = white(sphere(0.035, 6, 4).clone()); fg.deleteAttribute('uv'); const { layout } = ctx, spots = []; for (let i = 0; i < 4000 && spots.length < 220; i++) { const a = rng.range(0, TAU), r = Math.sqrt(rng.next()) * 56, x = Math.cos(a) * r, z = Math.sin(a) * r; if (layout.lakeQ(x, z) < 1.5 || layout.noise.fbm2(x * 0.06 + 50, z * 0.06, 3) > 0.12) if (layout.groundAt(x, z) < 11 && layout.riverDistance(x, z) > 0) spots.push([x, z, layout.groundAt(x, z), rng.next()]); }
  const F = make(fg, spots.length, (i) => spots[i], '{ float s = aSeed.w; vec3 b = vec3(aSeed.x, aSeed.z + .5 + .5 * sin(uTime * .5 + s * 30.), aSeed.y) + vec3(sin(uTime * .37 + s * 50.), 0., cos(uTime * .31 + s * 70.)) * 1.1; float bl = smoothstep(.1, .7, sin(uTime * (1.1 + s) + s * 90.)); transformed = transformed * bl * smoothstep(.45, .8, uNight) * (1. - uRite) + b; }', 'emit += vec3(.75, 1., .28) * 4.;'); F.mesh.name = 'fireflies'; F.mesh.layers.set(LAYER_NOREFLECT); ctx.root.add(F.mesh);
  ctx.onUpdate((dt, s) => { const h = s.hour, r = clamp((h - 18.9) / 2.6) * (1 - smoothstep(0.3, 0.6, s.weather.rain)); L.u.uRite.value = r > 0.999 ? 0 : r; L.mesh.visible = r > 0 && r < 0.999; F.u.uRite.value = Math.max(s.weather.rain, s.weather.snow); F.mesh.visible = s.night > 0.4; });
}

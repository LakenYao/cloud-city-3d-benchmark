import * as THREE from 'three';
import { Rng } from '../core/math.js';

/**
 * A single tileable 3D noise volume drives clouds, surface detail, water and mist.
 *   R  Perlin-Worley (billowy cloud base)   G  Worley fbm (cloud erosion)
 *   B  smooth value fbm (surface variation) A  gradient noise (domain warps)
 */
export function createNoiseVolume(seed, size = 64) {
  const rng = new Rng(seed).fork('noise-volume');
  const n3 = size * size * size;
  const lattice = (P) => { const a = new Float32Array(P * P * P * 3); for (let i = 0; i < a.length; i++) a[i] = rng.next(); return a; };

  const worley = (P) => {
    const pts = lattice(P), out = new Float32Array(n3), s = P / size;
    for (let z = 0, o = 0; z < size; z++) for (let y = 0; y < size; y++) for (let x = 0; x < size; x++, o++) {
      const fx = x * s, fy = y * s, fz = z * s, ix = fx | 0, iy = fy | 0, iz = fz | 0;
      let best = 9;
      for (let c = -1; c <= 1; c++) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const q = ((((iz + c + P) % P) * P + ((iy + b + P) % P)) * P + ((ix + a + P) % P)) * 3;
        const dx = ix + a + pts[q] - fx, dy = iy + b + pts[q + 1] - fy, dz = iz + c + pts[q + 2] - fz;
        const d = dx * dx + dy * dy + dz * dz;
        if (d < best) best = d;
      }
      out[o] = 1 - Math.min(1, Math.sqrt(best));
    }
    return out;
  };
  const perlin = (P) => {
    const g = lattice(P), out = new Float32Array(n3), s = P / size;
    for (let i = 0; i < g.length; i++) g[i] = g[i] * 2 - 1;
    const f = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    const dot = (x, y, z, dx, dy, dz) => { const q = (((z % P) * P + (y % P)) * P + (x % P)) * 3; return g[q] * dx + g[q + 1] * dy + g[q + 2] * dz; };
    const L = (a, b, t) => a + (b - a) * t;
    for (let z = 0, o = 0; z < size; z++) for (let y = 0; y < size; y++) for (let x = 0; x < size; x++, o++) {
      const fx = x * s, fy = y * s, fz = z * s, ix = fx | 0, iy = fy | 0, iz = fz | 0, a = fx - ix, b = fy - iy, c = fz - iz, u = f(a), v = f(b), w = f(c);
      out[o] = L(
        L(L(dot(ix, iy, iz, a, b, c), dot(ix + 1, iy, iz, a - 1, b, c), u), L(dot(ix, iy + 1, iz, a, b - 1, c), dot(ix + 1, iy + 1, iz, a - 1, b - 1, c), u), v),
        L(L(dot(ix, iy, iz + 1, a, b, c - 1), dot(ix + 1, iy, iz + 1, a - 1, b, c - 1), u), L(dot(ix, iy + 1, iz + 1, a, b - 1, c - 1), dot(ix + 1, iy + 1, iz + 1, a - 1, b - 1, c - 1), u), v), w);
    }
    return out;
  };
  const w4 = worley(4), w8 = worley(8), w16 = worley(16), p4 = perlin(4), p8 = perlin(8), p16 = perlin(16), p32 = perlin(32);
  const data = new Uint8Array(n3 * 4);
  const B = (x) => Math.max(0, Math.min(255, x * 255));
  for (let i = 0; i < n3; i++) {
    const wf = w4[i] * 0.6 + w8[i] * 0.28 + w16[i] * 0.12;
    const pf = p4[i] * 0.55 + p8[i] * 0.3 + p16[i] * 0.15;
    data[i * 4] = B(wf * 0.78 + pf * 0.75 + 0.12);
    data[i * 4 + 1] = B(w8[i] * 0.6 + w16[i] * 0.4);
    data[i * 4 + 2] = B(0.5 + 0.72 * (p4[i] * 0.45 + p8[i] * 0.3 + p16[i] * 0.2 + p32[i] * 0.16));
    data[i * 4 + 3] = B(0.5 + p8[i] * 0.8);
  }
  const t = new THREE.Data3DTexture(data, size, size, size);
  t.format = THREE.RGBAFormat;
  t.type = THREE.UnsignedByteType;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  return t;
}

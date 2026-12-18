import * as THREE from 'three';
import { surface } from '../materials/Materials.js';
import { SITES } from './Layout.js';
import { TAU, lerp, smoothstep } from '../core/math.js';

const SEG = 576;

/** Paints streets (R), paving (G), damp banks (B) and meadow (A-inverse) into a world-space mask. */
function paintMask(layout) {
  const S = 1536, k = S / 150;
  const px = (v) => (v + 75) * k;
  const layer = (draw) => {
    const c = document.createElement('canvas');
    c.width = c.height = S;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = g.fillStyle = '#fff';
    draw(g);
    return g.getImageData(0, 0, S, S).data;
  };
  const stroke = (g, pts, w) => { g.lineWidth = w * k; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(px(p[0]), px(p[2])) : g.moveTo(px(p[0]), px(p[2])))); g.stroke(); };
  const disc = (g, x, z, r) => { g.beginPath(); g.arc(px(x), px(z), r * k, 0, TAU); g.fill(); };
  const path = layer((g) => { g.filter = 'blur(2px)'; for (const s of layout.streets) stroke(g, s.path.pts, s.w * 2); });
  const pave = layer((g) => {
    g.filter = 'blur(1px)';
    const t = SITES.tower; disc(g, t.x, t.z, t.r + 0.4);
    for (const [x, z, r] of [[5, 27.2, 3.4], [57, -7, 4.2], [-56, 7, 3.8], [-33, 10, 2.6], [20, -3, 2.4], [SITES.blossom.x, SITES.blossom.z, 5.6], [10, -29, 2.2]]) disc(g, x, z, r);
  });
  const damp = layer((g) => {
    g.filter = 'blur(9px)';
    for (const r of layout.rivers) stroke(g, r.path.pts, r.w * 2 + 1.5);
    g.beginPath(); g.ellipse(px(SITES.lake.x), px(SITES.lake.z), (SITES.lake.rx + 1.2) * k, (SITES.lake.rz + 1.2) * k, 0, 0, TAU); g.fill();
  });
  const out = new Uint8Array(S * S * 4);
  for (let i = 0; i < S * S; i++) { out[i * 4] = path[i * 4 + 3]; out[i * 4 + 1] = pave[i * 4 + 3]; out[i * 4 + 2] = damp[i * 4 + 3]; out[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(out, S, S);
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return { texture: t, sample: (x, z, ch) => { const u = Math.round(px(x)), v = Math.round(px(z)); return u < 0 || v < 0 || u >= S || v >= S ? 0 : out[(v * S + u) * 4 + ch] / 255; } };
}

const GROUND = /* glsl */ `
  vec3 p = vOPos;
  vec4 mk = texture2D(uMask, p.xz / 150. + .5);
  float n1 = nB(p * .045), n2 = nB(p * .12 + .3), n3 = nB(p * .85);
  float alt = p.y + (n1 - .5) * 9.;
  float veg = smoothstep(.70, .86, wn.y + (n2 - .5) * .3) * (1. - smoothstep(12.5, 18., alt));
  vec3 g = mix(vec3(.070, .125, .034), vec3(.165, .205, .062), smoothstep(.3, .7, n1));
  g = mix(g, vec3(.31, .275, .10), smoothstep(.50, .70, n2) * .55);
  g *= .62 + .72 * n3;
  col = mix(col, g, veg); rough = mix(rough, .95, veg); h = mix(h, (n3 - .5) * .05 * (1. - smoothstep(.02, .09, max(length(dFdx(p)), length(dFdy(p))))), veg);
  vec3 sand = vec3(.42, .35, .24) * (.7 + .5 * n3);
  col = mix(col, sand, smoothstep(.25, .8, mk.b) * smoothstep(.6, .85, wn.y) * .85);
  /* Setts in the streets, concentric paving on the squares. */
  float pathA = smoothstep(.38, .62, mk.r + (n3 - .5) * .22);
  vec3 cb = masonry(p.xz + (n2 - .5) * .5, vec2(.23, .16), .028);
  vec3 cobble = vec3(.40, .36, .31) * (.62 + .55 * cb.y) * mix(.42, 1., cb.x) * (.8 + .4 * n2);
  float centre = smoothstep(.9, .3, mk.r) ;
  cobble = mix(cobble, g * .9 + .02, centre * .25 * (1. - cb.x));
  col = mix(col, cobble, pathA); rough = mix(rough, .82, pathA); h = mix(h, cb.x * .022 * cb.z, pathA);
  float paveA = smoothstep(.45, .55, mk.g);
  vec2 pc = p.xz; float rr = length(pc);
  vec2 puv = rr < 13. ? vec2(atan(pc.y, pc.x) * max(2., floor(rr / .55) * .55), rr) : pc;
  vec3 pv = masonry(puv, vec2(rr < 13. ? .72 : .52, rr < 13. ? .55 : .34), .03);
  vec3 slab = mix(vec3(.50, .45, .38), vec3(.40, .33, .28), step(.5, fract(floor(rr / 1.1) * .5)) * step(rr, 13.)) * (.75 + .4 * pv.y) * mix(.5, 1., pv.x) * (.82 + .36 * n2);
  col = mix(col, slab, paveA); rough = mix(rough, .72, paveA); h = mix(h, pv.x * .016 * pv.z, paveA);
  float puddle = uWet * max(pathA, paveA) * smoothstep(.50, .60, nB(p * .07 + .6)) * step(.95, wn.y);
  rough = mix(rough, .04, puddle); col *= 1. - .45 * puddle; h *= 1. - puddle;
`;

export function buildTerrain(ctx) {
  const { layout, U, root } = ctx;
  const mask = paintMask(layout);
  ctx.mask = mask;
  const rings = 190, nv = (SEG + 1) * rings + 1;
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Float32Array(nv * 3).fill(1);
  const put = (i, x, z) => {
    const n = layout.normalAt(x, z);
    pos.set([x, layout.groundAt(x, z), z], i * 3);
    nor.set(n, i * 3);
  };
  put(0, 0, 0);
  const idx = [];
  for (let r = 0; r < rings; r++) {
    const t = Math.pow((r + 1) / rings, 0.86);
    for (let k = 0; k <= SEG; k++) {
      const a = (k / SEG) * TAU, R = layout.rim(a) * t;
      put(1 + r * (SEG + 1) + k, Math.cos(a) * R, Math.sin(a) * R);
      if (k === SEG) continue;
      const q = 1 + r * (SEG + 1) + k;
      if (r === 0) idx.push(0, q + 1, q);
      else { const b = q - (SEG + 1); idx.push(b, b + 1, q, b + 1, q + 1, q); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(idx);
  const mat = surface(U, 'rock', {}, { uniforms: { uMask: { value: mask.texture } }, fragmentHead: 'uniform sampler2D uMask;', fragment: GROUND });
  const mesh = new THREE.Mesh(g, mat);
  mesh.name = 'terrain';
  mesh.castShadow = mesh.receiveShadow = true;
  root.add(mesh);
  ctx.terrain = mesh;
  ctx.own(mask.texture);
}

/** The whole underside: cliffs, hanging rock, the engine cavity and its ceiling. */
export function buildRock(ctx) {
  const { layout, root, mats } = ctx;
  const rows = 168, W = SEG + 1;
  const pos = new Float32Array(W * (rows + 1) * 3), idx = [];
  for (let j = 0; j <= rows; j++) for (let k = 0; k <= SEG; k++) {
    const a = ((k % SEG) / SEG) * TAU, s = j / rows;
    let [r, y] = layout.rock(a, s);
    if (j === 0) { r = layout.rim(a); y = layout.groundAt(Math.cos(a) * r, Math.sin(a) * r); }
    pos.set([Math.cos(a) * r, y, Math.sin(a) * r], (j * W + k) * 3);
    if (j < rows && k < SEG) { const q = j * W + k; idx.push(q, q + 1, q + W, q + 1, q + W + 1, q + W); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const n = g.attributes.normal;
  for (let j = 0; j <= rows; j++) {
    const a = j * W, b = a + SEG, v = new THREE.Vector3(n.getX(a) + n.getX(b), n.getY(a) + n.getY(b), n.getZ(a) + n.getZ(b)).normalize();
    n.setXYZ(a, v.x, v.y, v.z); n.setXYZ(b, v.x, v.y, v.z);
  }
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(W * (rows + 1) * 3).fill(1), 3));
  const mesh = new THREE.Mesh(g, mats.rock);
  mesh.name = 'rock';
  mesh.castShadow = mesh.receiveShadow = true;
  root.add(mesh);
  ctx.rock = mesh;
}

/** A free-standing floating rock for satellite islands. */
export function floatingRock(ctx, { radius, depth, seed, top }) {
  const n = ctx.layout.noise, W = 97, rows = 46, pos = [], idx = [];
  const rim = (a) => radius * (1 + 0.16 * n.fbm2(Math.cos(a) * 1.3 + seed, Math.sin(a) * 1.3, 3) + 0.05 * n.n2(Math.cos(a) * 6 + seed, Math.sin(a) * 6));
  for (let j = 0; j <= rows; j++) for (let k = 0; k < W; k++) {
    const a = ((k % (W - 1)) / (W - 1)) * TAU, s = j / rows, R = rim(a), c = Math.cos(a), q = Math.sin(a);
    let r, y;
    if (s < 0.42) { const t = s / 0.42; r = R * t; y = top(c * r, q * r) * (1 - smoothstep(0.82, 1, t) * 0.4); }
    else {
      const t = Math.min(1, (s - 0.42) / 0.58);
      r = R * Math.pow(1 - t, 0.62) * (1 + 0.06 * Math.sin(t * 9 + a * 2));
      y = lerp(top(c * R, q * R) * 0.6, -depth, Math.pow(t, 0.85));
      const w = smoothstep(0, 0.12, t) * smoothstep(1, 0.9, t);
      r += w * n.fbm3(c * r * 0.16 + seed, y * 0.2, q * r * 0.16, 4) * radius * 0.3;
      y += w * n.n3(c * r * 0.3, seed, q * r * 0.3) * depth * 0.1;
    }
    pos.push(c * r, y, q * r);
    if (j < rows && k < W - 1) { const i = j * W + k; idx.push(i, i + 1, i + W, i + 1, i + W + 1, i + W); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const N = g.attributes.normal;
  for (let j = 0; j <= rows; j++) { const a = j * W, b = a + W - 1; const v = new THREE.Vector3(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(pos.length).fill(1), 3));
  return { geometry: g, rim };
}

/** Bakes all street lamps into a light field sampled by every material. */
export function bakeLampMap(ctx) {
  const S = 512, data = new Float32Array(S * S * 4), k = S / 150;
  for (const l of ctx.lamps) {
    const R = (l.r ?? 5.5) * 1.5, u = (l.x + 75) * k, v = (l.z + 75) * k, n = Math.ceil(R * k);
    for (let j = Math.max(0, Math.floor(v - n)); j < Math.min(S, v + n); j++) for (let i = Math.max(0, Math.floor(u - n)); i < Math.min(S, u + n); i++) {
      const d = Math.hypot(i + 0.5 - u, j + 0.5 - v) / k;
      const e = (l.i ?? 1) * Math.pow(Math.max(0, 1 - d / R), 2) / (0.35 + d * d * 0.16);
      const q = (j * S + i) * 4;
      data[q] += e;
      data[q + 1] += e * (l.y / 64);
    }
  }
  const half = new Uint16Array(S * S * 4);
  for (let i = 0; i < S * S; i++) {
    const w = data[i * 4];
    half[i * 4] = THREE.DataUtils.toHalfFloat(Math.min(3, w));
    half[i * 4 + 1] = THREE.DataUtils.toHalfFloat(w > 1e-5 ? data[i * 4 + 1] / w : 0);
  }
  // Extend heights outward so bilinear sampling never mixes in zero.
  const t = new THREE.DataTexture(half, S, S, THREE.RGBAFormat, THREE.HalfFloatType);
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  ctx.U.uLampMap.value = t;
  ctx.own(t);
}

// Static geometry batcher: collects many transformed pieces and merges them per material,
// keeping draw calls low while preserving rich procedural detail.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

export function trs(pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  _p.set(pos[0], pos[1], pos[2]);
  _e.set(rot[0], rot[1], rot[2], 'YXZ');
  _q.setFromEuler(_e);
  if (typeof scale === 'number') _s.setScalar(scale); else _s.set(scale[0], scale[1], scale[2]);
  return new THREE.Matrix4().compose(_p, _q, _s);
}

function cleanGeometry(geo) {
  let g = geo.index ? geo.toNonIndexed() : geo.clone();
  // Keep only the core attributes so every geometry in a bucket is compatible.
  for (const name of Object.keys(g.attributes)) {
    if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
  }
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) {
    const n = g.attributes.position.count;
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  }
  g.morphAttributes = {};
  return g;
}

export class StaticBuilder {
  constructor(mats, { castShadow = true, receiveShadow = true } = {}) {
    this.mats = mats;
    this.buckets = new Map();
    this.castShadow = castShadow;
    this.receiveShadow = receiveShadow;
    this.count = 0;
  }

  // Add a geometry with a transform. If no matrix is given, geometry is assumed in local coords.
  add(geometry, matKey, matrix = null, materialOverride = null) {
    const g = cleanGeometry(geometry);
    if (matrix) g.applyMatrix4(matrix);
    const key = matKey;
    if (typeof key !== 'string') console.warn('[Builder] non-string material key', key, new Error().stack.split('\n').slice(2,6).join(' | '));
    if (!this.buckets.has(key)) this.buckets.set(key, { list: [], materialOverride });
    this.buckets.get(key).list.push(g);
    this.count++;
    return this;
  }

  addAt(geometry, matKey, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
    return this.add(geometry, matKey, trs(pos, rot, scale));
  }

  // Add a simple box centered at (x,y,z) with optional Y rotation (and optional X/Z tilt).
  box(matKey, w, h, d, x, y, z, ry = 0, extra = null) {
    const g = new THREE.BoxGeometry(w, h, d);
    const rot = [extra?.rx ?? 0, ry, extra?.rz ?? 0];
    const sc = extra?.scale ?? [1, 1, 1];
    return this.add(g, matKey, trs([x, y, z], rot, sc));
  }

  // Box using a parent matrix (for building in local coordinates).
  boxM(parent, matKey, w, h, d, x, y, z, ry = 0) {
    const local = trs([x, y, z], [0, ry, 0]);
    return this.add(new THREE.BoxGeometry(w, h, d), matKey, new THREE.Matrix4().multiplyMatrices(parent, local));
  }

  addM(parent, geometry, matKey, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
    const local = trs(pos, rot, scale);
    return this.add(geometry, matKey, new THREE.Matrix4().multiplyMatrices(parent, local));
  }

  cylinder(matKey, rTop, rBottom, h, seg, x, y, z, rot = [0, 0, 0], scale = [1, 1, 1]) {
    return this.add(new THREE.CylinderGeometry(rTop, rBottom, h, seg), matKey, trs([x, y, z], rot, scale));
  }

  sphere(matKey, r, ws, hs, x, y, z, scale = [1, 1, 1]) {
    return this.add(new THREE.SphereGeometry(r, ws, hs), matKey, trs([x, y, z], [0, 0, 0], scale));
  }

  // A cylindrical strut (or square beam) between two world/local points, expressed as a child of parent.
  beam(parent, matKey, a, b, w = 0.2, d = w, round = false) {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
    const len = va.distanceTo(vb);
    if (len < 1e-5) return this;
    const mid = va.clone().add(vb).multiplyScalar(0.5);
    const dir = vb.clone().sub(va).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(UP, dir);
    const local = new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1));
    const geo = round ? new THREE.CylinderGeometry(w * 0.5, w * 0.5, len, 8) : new THREE.BoxGeometry(w, len, d);
    const world = new THREE.Matrix4().multiplyMatrices(parent || new THREE.Matrix4(), local);
    return this.add(geo, matKey, world);
  }

  // Append a merged geometry directly (already transformed, same attributes).
  addMerged(geometry, matKey, matrix = null) {
    const g = cleanGeometry(geometry);
    if (matrix) g.applyMatrix4(matrix);
    if (!this.buckets.has(matKey)) this.buckets.set(matKey, { list: [], materialOverride: null });
    this.buckets.get(matKey).list.push(g);
    return this;
  }

  build(name = 'static') {
    const group = new THREE.Group();
    group.name = name;
    for (const [key, { list, materialOverride }] of this.buckets) {
      if (!list.length) continue;
      const merged = mergeGeometries(list, false);
      for (const g of list) g.dispose();
      if (!merged) { console.warn('[Builder] merge failed for', key); continue; }
      merged.computeBoundingSphere();
      merged.computeBoundingBox();
      const mat = materialOverride || this.mats[key];
      if (!mat) { console.warn('[Builder] missing material', key, new Error().stack.split('\n').slice(2,5).join(' | ')); continue; }
      const mesh = new THREE.Mesh(merged, mat);
      mesh.name = `${name}:${key}`;
      mesh.castShadow = this.castShadow;
      mesh.receiveShadow = this.receiveShadow;
      mesh.matrixAutoUpdate = false;
      mesh.updateMatrix();
      group.add(mesh);
    }
    this.buckets.clear();
    return group;
  }
}

// --- Reusable geometry factories ----------------------------------------------------
export function makeExtrudedPolygon(points, depth, bevel = 0) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => (i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y)));
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 8,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

// Gable-roof shaped prism: triangle cross-section extruded along z. Centered on origin base at y=0.
export function makeGablePrism(width, height, depth) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0); shape.lineTo(width / 2, 0); shape.lineTo(0, height); shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 1 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

// A gently swelling roof panel mesh (rectangular slope with sag/curve across its width and length).
// origin at upper eave center, extends +x across width, -y down slope, z along ridge.
export function makeRoofSlope(width, slopeLen, curve = 0.25, thick = 0.16, segW = 8, segL = 6) {
  // Build a curved slab: we model the top surface as y = -v*slopeLen, with an outward
  // bow across width (whimsical bell-cast roofs). Use parametric grid then thicken.
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= segL; j++) {
    const v = j / segL;
    for (let i = 0; i <= segW; i++) {
      const u = i / segW;
      const x = (u - 0.5) * width;
      // convex curvature: edges drop down, center rises slightly relative to straight slope
      const bow = Math.sin(u * Math.PI) * curve * (0.3 + 0.7 * Math.sin(v * Math.PI * 0.85 + 0.1));
      const y = -v * slopeLen - (1 - Math.sin(u * Math.PI)) * curve * 0.55 - Math.pow(v, 2.2) * curve * 0.5 + bow * 0.55;
      const z = (v - 0.5) * 0; // kept for clarity
      pos.push(x, y, (i - 0) * 0);
      uv.push(u * width * 0.32, v * slopeLen * 0.32);
    }
  }
  // The above generates zero depth; regenerate with depth axis properly.
  pos.length = 0; uv.length = 0;
  const depthZ = slopeLen; // roof slope extends in z as well? No — keep API 2D and extrude thickness via second layer.
  // --- Actual slab: width along x, vertical drop y, small thickness d along z? We instead return a curved
  // surface with width x, slope y, and depth z = 0.001, duplicated front/back with rim; caller orients it.
  // Simpler & robust: use a parametric curved "sheet" that occupies x (width) and z (slopeLen), with y bow.
  // Callers rotate it into place (slope direction = local +Z). This makes thickness straightforward.
  for (let j = 0; j <= segL; j++) {
    const v = j / segL;
    for (let i = 0; i <= segW; i++) {
      const u = i / segW;
      const x = (u - 0.5) * width;
      const z = v * slopeLen;
      const bow = Math.sin(u * Math.PI) * curve * (0.4 + 0.6 * Math.sin(v * Math.PI));
      const y = bow - (1 - Math.sin(u * Math.PI)) * curve * 0.55;
      pos.push(x, y, z);
      uv.push(u * width * 0.34, v * slopeLen * 0.34);
    }
  }
  for (let j = 0; j < segL; j++) for (let i = 0; i < segW; i++) {
    const a = j * (segW + 1) + i, b = a + 1, c = a + segW + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const top = new THREE.BufferGeometry();
  top.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  top.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  top.setIndex(idx); top.computeVertexNormals();
  return top;
}

// A pointed (ogee-ish) arch window outline extruded, for glowing window panes.
export function makeArchShape(w, h, pointed = 0.55) {
  const s = new THREE.Shape();
  const hw = w / 2;
  s.moveTo(-hw, 0); s.lineTo(-hw, h * (1 - pointed));
  s.quadraticCurveTo(-hw, h * 0.93, 0, h);
  s.quadraticCurveTo(hw, h * 0.93, hw, h * (1 - pointed));
  s.lineTo(hw, 0); s.closePath();
  return s;
}

export function makeArchGeometry(w, h, depth = 0.08, pointed = 0.55) {
  const geo = new THREE.ExtrudeGeometry(makeArchShape(w, h, pointed), { depth, bevelEnabled: false, curveSegments: 5 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

// Semicircular arched opening frame: extrude an arch ring shape.
export function makeArchFrameGeometry(w, h, thickness = 0.12, depth = 0.14) {
  const outer = makeArchShape(w + thickness * 2, h + thickness, 0.6);
  const inner = makeArchShape(w, h, 0.6);
  outer.holes.push(inner);
  const geo = new THREE.ExtrudeGeometry(outer, { depth, bevelEnabled: false, curveSegments: 6 });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

// Pointed spire / onion roof profile (LatheGeometry, radial segments = 8 for an octagonal look or 16 smooth).
export function makeOnionRoof(radius, height, radialSegments = 12, style = 'ogee') {
  const pts = [];
  const N = 18;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    let r;
    if (style === 'ogee') {
      // bell-cast: flares at bottom, pinches inward, swells gently, then tapers to a point
      r = radius * Math.pow(1 - t, 0.72) * (1 + 0.38 * Math.sin(t * Math.PI) * (1 - t) * 1.8) + radius * 0.18 * Math.sin(t * Math.PI * 2) * (1 - t);
      r = Math.max(0.005, r);
    } else if (style === 'onion') {
      r = radius * Math.cos(t * Math.PI * 0.5) ** 0.75 + radius * 0.5 * Math.sin(t * Math.PI) ** 2 * (1 - t) ** 2;
      r = Math.max(0.005, r);
    } else {
      r = radius * (1 - t) ** 1.25 + 0.005;
    }
    pts.push(new THREE.Vector2(r, t * height));
  }
  const geo = new THREE.LatheGeometry(pts, radialSegments);
  geo.computeVertexNormals();
  return geo;
}

// Torus ring positioned around Y axis at given y (already default torus lies in XY, rotate X by PI/2)
export function makeRing(radius, tube, radialSeg = 28, tubularSeg = 6) {
  return new THREE.TorusGeometry(radius, tube, tubularSeg, radialSeg);
}

// Lathe a bell silhouette (for the tower bell).
export function makeBellGeometry(radius = 1, height = 1.6) {
  const pts = [];
  const N = 16;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    let r;
    if (t < 0.78) r = radius * (0.3 + 0.7 * Math.pow(t / 0.78, 2.0));
    else r = radius * (1.0 + 0.16 * Math.sin(((t - 0.78) / 0.22) * Math.PI));
    pts.push(new THREE.Vector2(Math.max(0.01, r), height * (1 - t)));
  }
  return new THREE.LatheGeometry(pts, 20);
}

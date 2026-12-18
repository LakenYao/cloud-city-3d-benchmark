import * as THREE from 'three';
import { box, cyl, along, dist3, sphere } from './primitives.js';

/**
 * Batch collects many small parts and merges them into one mesh per material.
 * A `frame` matrix lets a builder work in local coordinates; metric UVs are projected in
 * that local space so masonry courses and planks stay aligned with rotated buildings.
 */
const _c = new THREE.Color(), _v = new THREE.Vector3(), _n = new THREE.Vector3(), _l = new THREE.Vector3();
const I = new THREE.Matrix4();

export class Batch {
  constructor() {
    this.items = new Map();
    this.frame = new THREE.Matrix4();
    this.data = [0, 0];
  }
  /** Run `fn` with the frame multiplied by m, restoring it afterwards. */
  within(m, fn) {
    const old = this.frame;
    this.frame = old.clone().multiply(m);
    fn(this);
    this.frame = old;
    return this;
  }
  add(key, geo, m = I, color = 0xffffff, data = this.data) {
    let list = this.items.get(key);
    if (!list) this.items.set(key, (list = []));
    list.push({ geo, m, frame: this.frame, c: color, data });
    return this;
  }
  box(key, w, h, d, x, y, z, color, { b = 0, ry = 0, rx = 0, rz = 0 } = {}) {
    const e = new THREE.Euler(rx, ry, rz, 'YXZ');
    return this.add(key, box(w, h, d, b), new THREE.Matrix4().makeRotationFromEuler(e).setPosition(x, y, z), color);
  }
  cyl(key, rb, rt, h, x, y, z, color, seg = 12, ch = 0) { return this.add(key, cyl(rb, rt, h, seg, ch), new THREE.Matrix4().setPosition(x, y, z), color); }
  ball(key, r, x, y, z, color, seg = 10) { return this.add(key, sphere(r, seg, Math.ceil(seg * 0.6)), new THREE.Matrix4().setPosition(x, y, z), color); }
  /** Round bar from a to b. */
  rod(key, a, b, r, color, seg = 6) { return this.add(key, cyl(r, r, +dist3(a, b).toFixed(3), seg), along(a, b), color); }
  /** Square beam from a to b. */
  beam(key, a, b, w, d, color) { return this.add(key, box(w, +dist3(a, b).toFixed(3), d), along(a, b), color); }
  rivet(key, x, y, z, r, color) { return this.add(key, sphere(r, 6, 3), new THREE.Matrix4().setPosition(x, y, z), color); }

  /** Merge into a Group with one mesh per material key. */
  build(materials, { cast = true, receive = true, name = 'batch', filter = null } = {}) {
    const group = new THREE.Group();
    group.name = name;
    const M = new THREE.Matrix4(), N3 = new THREE.Matrix3(), L3 = new THREE.Matrix3();
    for (const [key, list] of this.items) {
      if (filter && !filter(key)) continue;
      const mat = materials[key];
      if (!mat) throw new Error(`Unknown material "${key}"`);
      let nv = 0, ni = 0;
      for (const { geo } of list) { const c = geo.attributes.position.count; nv += c; ni += geo.index ? geo.index.count : c; }
      const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), col = new Float32Array(nv * 3), muv = new Float32Array(nv * 2), dat = new Float32Array(nv * 2);
      const idx = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
      let o = 0, io = 0;
      for (const { geo, m, frame, c, data } of list) {
        M.multiplyMatrices(frame, m);
        N3.getNormalMatrix(M);
        L3.getNormalMatrix(m);
        const flip = M.determinant() < 0;
        const P = geo.attributes.position, G = geo.attributes.normal, C = geo.attributes.color, U = geo.userData.metricUV ? geo.attributes.uv : null;
        if (c.isColor) _c.copy(c); else _c.set(c);
        let grain = 0;
        if (mat.userData.grain && !U) {
          // Run wood grain along the longest side of each part.
          if (!geo.boundingBox) geo.computeBoundingBox();
          geo.boundingBox.getSize(_v);
          grain = _v.x >= _v.y && _v.x >= _v.z ? 1 : _v.y >= _v.z ? 2 : 3;
        }
        for (let i = 0; i < P.count; i++) {
          const q = (o + i) * 3, u = (o + i) * 2;
          _v.fromBufferAttribute(P, i);
          _n.fromBufferAttribute(G, i);
          if (U) { muv[u] = U.getX(i); muv[u + 1] = U.getY(i); }
          else if (grain) {
            const ax = Math.abs(_n.x), ay = Math.abs(_n.y);
            const rest = grain === 1 ? (ay > 0.6 ? _v.z : _v.y) : grain === 2 ? (ax > 0.6 ? _v.z : _v.x) : ay > 0.6 ? _v.x : _v.y;
            muv[u] = rest + list.length * 0.001 + o * 0.0137;
            muv[u + 1] = (grain === 1 ? _v.x : grain === 2 ? _v.y : _v.z) + o * 0.37;
          } else {
            _l.copy(_v).applyMatrix4(m);
            const ln = _n.clone().applyMatrix3(L3), ax = Math.abs(ln.x), ay = Math.abs(ln.y), az = Math.abs(ln.z);
            if (ay > ax && ay > az) { muv[u] = _l.x; muv[u + 1] = _l.z; }
            else if (ax > az) { muv[u] = _l.z; muv[u + 1] = _l.y; }
            else { muv[u] = _l.x; muv[u + 1] = _l.y; }
          }
          _v.applyMatrix4(M);
          _n.applyMatrix3(N3).normalize();
          pos[q] = _v.x; pos[q + 1] = _v.y; pos[q + 2] = _v.z;
          nor[q] = _n.x; nor[q + 1] = _n.y; nor[q + 2] = _n.z;
          col[q] = _c.r; col[q + 1] = _c.g; col[q + 2] = _c.b;
          if (C) { col[q] *= C.getX(i); col[q + 1] *= C.getY(i); col[q + 2] *= C.getZ(i); }
          dat[u] = data[0]; dat[u + 1] = data[1];
        }
        const cnt = geo.index ? geo.index.count : P.count;
        for (let i = 0; i < cnt; i += 3) {
          const a = geo.index ? geo.index.getX(i) : i, b = geo.index ? geo.index.getX(i + 1) : i + 1, d = geo.index ? geo.index.getX(i + 2) : i + 2;
          idx[io++] = o + a;
          idx[io++] = o + (flip ? d : b);
          idx[io++] = o + (flip ? b : d);
        }
        o += P.count;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.setAttribute('muv', new THREE.BufferAttribute(muv, 2));
      g.setAttribute('adata', new THREE.BufferAttribute(dat, 2));
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      const mesh = new THREE.Mesh(g, mat);
      mesh.name = `${name}:${key}`;
      mesh.castShadow = cast && !mat.userData.noShadow;
      mesh.receiveShadow = receive;
      group.add(mesh);
    }
    this.items.clear();
    return group;
  }
}

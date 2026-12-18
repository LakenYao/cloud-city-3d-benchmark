import * as THREE from 'three';
import { clamp, damp, lerp, smootherstep, angleDelta } from '../core/math.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const VIEWS = {
  orbit: { target: [0, 5, 0], yaw: 0.66, pitch: 0.16, dist: 172 },
  aerial: { target: [0, 4, 0], yaw: 0.4, pitch: 1.02, dist: 135 },
  underside: { target: [0, -20, 0], yaw: 0.75, pitch: -0.5, dist: 88 },
  engine: { target: [3, -24, 0], yaw: 0.62, pitch: -0.16, dist: 40 },
};

/**
 * One rig for every mode. Orbit state is spherical (target, yaw, pitch, distance) with
 * critically damped goals; transitions fly along an arc with quaternion slerp and always
 * end exactly on the pose the rig will continue from, so there is no jump at hand-over.
 */
export class CameraRig {
  constructor(camera, dom, ctx) {
    Object.assign(this, { camera, dom, ctx });
    this.mode = 'orbit';
    this.cur = { target: V(...VIEWS.orbit.target), yaw: 0.66, pitch: 0.16, dist: 172 };
    this.goal = { target: this.cur.target.clone(), yaw: 0.66, pitch: 0.16, dist: 172 };
    this.walk = { pos: V(5, 0, 30), yaw: Math.PI, pitch: 0.02, vel: V(), bob: 0 };
    this.follow = null; this.flight = null; this.keys = new Set(); this.pointers = new Map();
    this.fov = 34; this.idle = 0; this.onUser = () => {};
    this.history = [];
    this.#bind();
  }
  #bind() {
    const el = this.dom;
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, b: e.button, sh: e.shiftKey }); this.moved = 0; });
    el.addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y, list = [...this.pointers.values()];
      let pinch = 0;
      if (list.length === 2) { const o = list[0] === p ? list[1] : list[0]; pinch = Math.hypot(e.clientX - o.x, e.clientY - o.y) - Math.hypot(p.x - o.x, p.y - o.y); }
      p.x = e.clientX; p.y = e.clientY; this.moved += Math.abs(dx) + Math.abs(dy);
      if (this.moved < 4) return;
      this.#user();
      if (list.length === 2) { this.zoom(-pinch * 0.006); this.pan(dx / 2, dy / 2); }
      else if (p.b === 2 || p.b === 1 || p.sh) this.pan(dx, dy);
      else this.rotate(dx, dy);
    });
    const up = (e) => this.pointers.delete(e.pointerId);
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', (e) => { e.preventDefault(); this.#user(); this.zoom(clamp(e.deltaY, -120, 120) * 0.0011); }, { passive: false });
    addEventListener('blur', () => this.keys.clear());
  }
  #user() { this.idle = 0; if (this.mode === 'tour') this.onUser(); else if (this.flight) this.flight = null; }

  rotate(dx, dy) {
    if (this.mode === 'ground') { this.walk.yaw -= dx * 0.0032; this.walk.pitch = clamp(this.walk.pitch - dy * 0.0028, -1.2, 1.3); return; }
    this.goal.yaw -= dx * 0.0052; this.goal.pitch = clamp(this.goal.pitch + dy * 0.0046, -1.45, 1.48);
  }
  zoom(k) { if (this.mode === 'ground') { this.fov = clamp(this.fov * Math.exp(k), 20, 62); return; } this.goal.dist = clamp(this.goal.dist * Math.exp(k), this.follow ? 4 : 5, 420); }
  pan(dx, dy) {
    if (this.mode === 'ground') return this.rotate(dx, dy);
    this.follow = null;
    const k = (this.cur.dist * Math.tan((this.camera.fov * Math.PI) / 360) * 2) / innerHeight, e = this.camera.matrixWorld.elements;
    this.goal.target.addScaledVector(V(e[0], e[1], e[2]), -dx * k).addScaledVector(V(e[4], e[5], e[6]), dy * k);
    const r = Math.hypot(this.goal.target.x, this.goal.target.z);
    if (r > 130) { this.goal.target.x *= 130 / r; this.goal.target.z *= 130 / r; }
    this.goal.target.y = clamp(this.goal.target.y, -62, 80);
  }

  /** Remember the present view so that "Return" can restore it. */
  push() { this.history.push({ mode: this.mode === 'tour' ? 'orbit' : this.mode, follow: this.follow, goal: { target: this.goal.target.clone(), yaw: this.goal.yaw, pitch: this.goal.pitch, dist: this.goal.dist }, walk: { pos: this.walk.pos.clone(), yaw: this.walk.yaw, pitch: this.walk.pitch } }); if (this.history.length > 12) this.history.shift(); }
  back() {
    const h = this.history.pop();
    if (!h) return false;
    if (h.mode === 'ground') { this.mode = 'ground'; this.walk.pos.copy(h.walk.pos); this.walk.yaw = h.walk.yaw; this.walk.pitch = h.walk.pitch; this.#fly(2.2); }
    else { this.mode = h.mode; this.flyTo({ ...h.goal, target: h.goal.target.toArray(), followRef: h.follow }, 2.4); }
    return true;
  }
  setMode(mode, time = 3) {
    this.follow = null;
    this.mode = mode;
    if (mode === 'ground') {
      const L = this.ctx.layout, t = this.goal.target; let p = [5, 27.5];
      if (Math.hypot(t.x, t.z) > 4 && L.inside(t.x, t.z, 3) && t.y > -5) { let b = 1e9; for (const s of L.streets) { const n = s.path.nearest(t.x, t.z); if (n.d < b) { b = n.d; p = [n.p[0], n.p[2]]; } } }
      this.walk.pos.set(p[0], 0, p[1]); this.walk.yaw = Math.atan2(p[0], p[1]); this.walk.pitch = 0.16; this.fov = 52;
      this.#fly(time);
    } else { this.fov = 34; if (VIEWS[mode]) this.flyTo(VIEWS[mode], time); }
  }
  flyTo(v, time = 2.8) {
    this.follow = v.followRef ?? (v.follow ? { obj: v.follow, yaw: 0 } : null);
    this.goal.target.set(...(v.target ?? [0, 0, 0])); this.goal.pitch = v.pitch; this.goal.dist = v.dist * (this.camera.aspect < 1.2 ? 1.2 / Math.max(0.45, this.camera.aspect) : 1);
    const yaw = this.follow && v.follow ? v.yaw + this.#heading(v.follow) : v.yaw;
    this.goal.yaw = this.cur.yaw + angleDelta(this.cur.yaw, yaw);
    if (this.follow) v.follow?.getWorldPosition(this.goal.target);
    this.cur.target.copy(this.goal.target); this.cur.yaw = this.goal.yaw; this.cur.pitch = this.goal.pitch; this.cur.dist = this.goal.dist;
    this.#fly(time);
  }
  #heading(o) { const d = V(0, 0, 1).transformDirection(o.matrixWorld); return Math.atan2(d.x, d.z); }
  #fly(time) { this.flight = { t: 0, time, p: this.camera.position.clone(), q: this.camera.quaternion.clone(), fov: this.camera.fov }; }

  #orbitPose(outP, outQ) {
    const c = this.cur, cp = Math.cos(c.pitch);
    outP.set(c.target.x + Math.sin(c.yaw) * cp * c.dist, c.target.y + Math.sin(c.pitch) * c.dist, c.target.z + Math.cos(c.yaw) * cp * c.dist);
    this.#keepOut(outP);
    const m = new THREE.Matrix4().lookAt(outP, c.target, V(0, 1, 0));
    outQ.setFromRotationMatrix(m);
  }
  /** Slides the camera out of rock, terrain and the clock tower instead of clipping through. */
  #keepOut(p) {
    const L = this.ctx.layout, r = Math.hypot(p.x, p.z);
    if (r < 72) {
      const g = L.inside(p.x, p.z) ? L.groundAt(p.x, p.z) : -99;
      if (L.isSolid(p.x, p.y, p.z, 1.1)) { const a = Math.atan2(p.z, p.x), bottom = r < 29 ? -10.5 : L.rockBottom(a, r) - 1.5; p.y = p.y > (g + bottom) / 2 ? g + 1.15 : bottom; }
      else if (p.y > -3 && p.y < g + 1.1) p.y = g + 1.1;
    }
    if (p.y > 0 && p.y < 63) { const w = p.y < 15.5 ? 6.6 : p.y < 24 ? 5.2 : p.y < 42 ? 5.6 : 4.6; if (r < w && r > 1e-3) { p.x *= w / r; p.z *= w / r; } }
  }
  #groundPose(dt, outP, outQ) {
    const w = this.walk, k = this.keys, L = this.ctx.layout, f = (k.has('w') || k.has('arrowup') ? 1 : 0) - (k.has('s') || k.has('arrowdown') ? 1 : 0), r = (k.has('d') || k.has('arrowright') ? 1 : 0) - (k.has('a') || k.has('arrowleft') ? 1 : 0), sp = (k.has('shift') ? 5.4 : 2.7) / Math.max(1, Math.hypot(f, r));
    const s = Math.sin(w.yaw), c = Math.cos(w.yaw);
    w.vel.x = damp(w.vel.x, (-s * f + c * r) * sp, 9, dt); w.vel.z = damp(w.vel.z, (-c * f - s * r) * sp, 9, dt);
    const ok = (x, z) => { if (!L.inside(x, z, 1.1)) return false; const h = L.walkHeight(x, z), g = L.groundAt(x, z); if (h <= g + 0.02 && (L.riverDistance(x, z) < 0.05 || L.lakeQ(x, z) < 1.0)) return false; if (h - L.walkHeight(w.pos.x, w.pos.z) > 0.55) return false; if (Math.abs(x) < 4.95 && Math.abs(z) < 4.95) return false; for (const o of this.ctx.occupied) if ((o.x - x) ** 2 + (o.z - z) ** 2 < (o.r * 0.82) ** 2) return (o.x - w.pos.x) ** 2 + (o.z - w.pos.z) ** 2 < (o.r * 0.82) ** 2; return true; };
    const nx = w.pos.x + w.vel.x * dt, nz = w.pos.z + w.vel.z * dt;
    if (ok(nx, w.pos.z)) w.pos.x = nx; else w.vel.x = 0;
    if (ok(w.pos.x, nz)) w.pos.z = nz; else w.vel.z = 0;
    const v = Math.hypot(w.vel.x, w.vel.z); w.bob += v * dt * 3.4;
    const h = L.walkHeight(w.pos.x, w.pos.z) + 0.95; w.pos.y = Math.abs(w.pos.y - h) > 3 ? h : damp(w.pos.y, h, 10, dt);
    outP.copy(w.pos); outP.y += Math.sin(w.bob * 2) * 0.018 * Math.min(1, v) + this.ctx.root.position.y;
    outQ.setFromEuler(new THREE.Euler(w.pitch, w.yaw, 0, 'YXZ'));
  }

  update(dt) {
    const c = this.cur, g = this.goal, P = V(), Q = new THREE.Quaternion(), k = this.keys; this.idle += dt;
    if (this.mode === 'tour') return;
    if (this.mode === 'ground') this.#groundPose(dt, P, Q);
    else {
      const kx = (k.has('d') || k.has('arrowright') ? 1 : 0) - (k.has('a') || k.has('arrowleft') ? 1 : 0), ky = (k.has('w') || k.has('arrowup') ? 1 : 0) - (k.has('s') || k.has('arrowdown') ? 1 : 0);
      if (kx || ky) { this.idle = 0; g.yaw += kx * dt * 0.9; g.pitch = clamp(g.pitch + ky * dt * 0.7, -1.45, 1.48); }
      // After a long quiet spell the view drifts, so an unattended screen keeps moving.
      else if (this.idle > 14 && !this.flight) g.yaw += dt * 0.022 * clamp((this.idle - 14) / 6);
      if (this.follow) { this.follow.obj.getWorldPosition(g.target); c.target.copy(g.target); }
      for (const a of ['x', 'y', 'z']) c.target[a] = damp(c.target[a], g.target[a], 7, dt);
      c.yaw = damp(c.yaw, g.yaw, 7, dt); c.pitch = damp(c.pitch, g.pitch, 7, dt); c.dist = damp(c.dist, g.dist, 6, dt);
      this.#orbitPose(P, Q);
    }
    let fov = this.mode === 'ground' ? this.fov : 34;
    const f = this.flight;
    if (f) {
      f.t = Math.min(1, f.t + dt / f.time); const e = smootherstep(f.t);
      // Arc control point pushed clear of the island when the straight line would cross it.
      const mid = f.p.clone().add(P).multiplyScalar(0.5), r = Math.hypot(mid.x, mid.z), span = f.p.distanceTo(P), cross = f.p.y > 0 !== P.y > 0, need = cross ? 96 : Math.min(60, span * 0.22) + r;
      if (cross && r < need) { const a = r > 8 ? Math.atan2(mid.z, mid.x) : Math.atan2(P.z + f.p.z + 0.01, P.x + f.p.x); mid.x = Math.cos(a) * need * 1.25; mid.z = Math.sin(a) * need * 1.25; } else if (!cross) mid.y += Math.min(14, span * 0.1) * (P.y > 0 ? 1 : -0.5);
      const u = 1 - e; P.set(u * u * f.p.x + 2 * u * e * mid.x + e * e * P.x, u * u * f.p.y + 2 * u * e * mid.y + e * e * P.y, u * u * f.p.z + 2 * u * e * mid.z + e * e * P.z);
      if (cross) { const want = new THREE.Matrix4().lookAt(P, V(0, lerp(f.p.y > 0 ? 5 : -18, this.goal.target.y, e), 0), V(0, 1, 0)), m = new THREE.Quaternion().setFromRotationMatrix(want), w = Math.max(0, Math.sin(e * Math.PI)) ** 0.8; Q.slerpQuaternions(f.q, Q, e).slerp(m, w); } else Q.slerpQuaternions(f.q, Q, e);
      fov = lerp(f.fov, fov, e);
      if (f.t >= 1) this.flight = null;
    }
    this.apply(P, Q, fov);
    this.focus = this.mode === 'ground' ? 14 : c.dist;
  }
  apply(P, Q, fov) {
    const cam = this.camera; cam.position.copy(P); cam.quaternion.copy(Q);
    const want = cam.aspect < 1 && this.mode !== 'ground' ? Math.min(60, fov / Math.max(0.55, cam.aspect * 0.9)) : fov;
    if (Math.abs(cam.fov - want) > 1e-3) { cam.fov = want; cam.updateProjectionMatrix(); }
    cam.updateMatrixWorld();
  }
}

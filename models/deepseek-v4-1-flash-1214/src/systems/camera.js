// Cinematic camera rig:
//  - inertial orbit / zoom / pan with mouse, wheel and touch (one-finger orbit, pinch zoom + pan)
//  - tweened transitions to preset viewpoints and object-focused camera moves
//  - a multi-shot automatic tour with spline trajectories, quaternion interpolation and day-cycle scrubbing
//  - instant, graceful interruption of tour / transitions whenever the user touches the controls
import * as THREE from 'three';
import { clamp, lerp, damp, smootherstep, wrapAngle, TAU } from '../core/utils.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

export const PRESETS = {
  hero: { label: 'Hero', target: [-2.8, 6.2, 2.2], radius: 114, theta: 0.68, phi: 1.30, fov: 40 },
  tower: { label: 'Horologium', target: [0, 17.5, 0], radius: 51, theta: 0.98, phi: 1.33, fov: 40 },
  plaza: { label: 'Plaza', target: [0, 9.5, 0], radius: 16.5, theta: 3.85, phi: 1.37, fov: 56 },
  lake: { label: 'Lake & Falls', target: [9.5, 2.5, 19.5], radius: 30, theta: 1.06, phi: 1.13, fov: 48 },
  harbor: { label: 'Sky Harbor', target: [-6.5, 8.8, -42], radius: 33, theta: 4.78, phi: 1.199, fov: 46 },
  underside: { label: 'The Great Engine', target: [0, -31.2, 0], radius: 46, theta: 0.78, phi: 1.78, fov: 50 },
  aerial: { label: 'Aerial', target: [0, 8, 0], radius: 132, theta: 0.95, phi: 0.78, fov: 42 },
};

// Cinematic tour. Each shot has keyframed camera/target splines, fov, and a time-of-day span.
export const TOUR_SHOTS = [
  {
    id: 'ascend', title: 'Above the Clouds', subtitle: 'Dawn breaks over the cloud sea',
    dur: 9.5, time: [null, 6.25], fov: [48, 42],
    pos: [[86, -35, 82], [70, -20, 68], [56, -5, 58], [46, 8, 50]],
    target: [[8, -14, 8], [2, -4, 4], [0, 7, 0], [0, 15, 0]],
  },
  {
    id: 'tower', title: 'The Aurelia Horologium', subtitle: 'First light on the great clock tower',
    dur: 9.5, time: [6.4, 8.1], fov: [42, 40],
    pos: [[50, 18, 41], [38, 25, 45], [18, 30, 50], [-10, 30, 48], [-31, 26, 37]],
    target: [[0, 21, 0], [0, 22.5, 0], [0, 23.2, 0], [0, 23.4, 0], [0, 23.2, 0]],
  },
  {
    id: 'plaza', title: 'Morning in the Plaza', subtitle: 'The city wakes beneath its clock',
    dur: 10.0, time: [8.4, 11.0], fov: [60, 56],
    pos: [[-12.2, 8.2, 6.4], [-9.8, 8.8, -9.8], [4.5, 9.1, -12.4], [10.4, 8.8, -8.8], [12.8, 8.4, 3.8]],
    target: [[-2.8, 7.6, 2.4], [-3.6, 8.4, 3.0], [-4.2, 8.8, 3.0], [-3.6, 8.4, 3.0], [-2.6, 7.8, 2.4]],
  },
  {
    id: 'airship', title: 'The Skyliner', subtitle: 'Following the morning airship across the sky lanes',
    dur: 10.5, time: [11.6, 14.7], fov: [46, 50], followAirship: 0,
    pos: [[0, 0, 0], [0, 0, 0]], target: [[0, 0, 0]], // unused for follow shots
  },
  {
    id: 'engine', title: 'The Great Engine', subtitle: 'Inside the mechanical heart of Aurelia',
    dur: 11.5, time: [15.3, 17.0], fov: [46, 52],
    pos: [[38, -9, 29], [32, -23, 30], [23, -34, 27], [4, -39, 35], [-20, -37, 30]],
    target: [[0, -18, 0], [0, -26, 0], [0, -31, 0], [0, -31.5, 0], [0, -29, 0]],
  },
  {
    id: 'waterfall', title: 'Where the River Meets the Sky', subtitle: 'Sunset at the great falls',
    dur: 9.5, time: [17.3, 18.7], fov: [46, 48],
    pos: [[30, 16, 44], [44, 13, 50], [50, 10, 42], [52, 7, 50], [38, 6.5, 55]],
    target: [[35, 4, 35.5], [36, -1, 36.5], [36.5, -4.5, 37.5], [37, -7, 38.5], [36.5, -5, 37.2]],
  },
  {
    id: 'bluehour', title: 'Blue Hour', subtitle: 'Lanterns kindle across the island',
    dur: 9.0, time: [18.9, 19.8], fov: [46, 44],
    pos: [[36, 13, 35], [28, 17, 42], [14, 19, 46], [-2, 21, 46]],
    target: [[0, 16, 0], [0, 18, 0], [0, 19, 0], [0, 17.5, 0]],
  },
  {
    id: 'night', title: 'A City Alight', subtitle: 'Aurelia glows above the endless clouds',
    dur: 11.0, time: [20.0, 21.4], fov: [42, 40],
    pos: [[4, 22, 50], [-12, 28, 64], [-28, 34, 84], [-46, 42, 108]],
    target: [[0, 17, 0], [0, 16, 0], [0, 15, 0], [0, 14, 0]],
  },
];

function easeKeys(arr, u) {
  if (!arr || arr.length === 0) return 0;
  if (arr.length === 1) return arr[0];
  const f = clamp(u, 0, 1) * (arr.length - 1);
  const i = Math.min(arr.length - 2, Math.floor(f));
  const t = f - i;
  return lerp(arr[i], arr[i + 1], t * t * (3 - 2 * t));
}

export class CameraRig {
  constructor(camera, dom, opts = {}) {
    this.camera = camera;
    this.dom = dom;
    this.opts = opts;
    this.hooks = opts.hooks || {};
    const init = PRESETS.hero;
    // actual smoothed state
    this.target = V3(...init.target);
    this.radius = init.radius; this.theta = init.theta; this.phi = init.phi; this.fov = camera.fov ?? init.fov;
    // desired state (free mode)
    this.desired = { target: this.target.clone(), radius: init.radius, theta: init.theta, phi: init.phi, fov: init.fov };
    this.mode = 'free'; // 'free' | 'tween' | 'tour'
    this.tween = null;
    this.prevView = null;
    this.followFn = null;
    this.followOffset = new THREE.Vector3();
    this.focusId = null;
    this.tour = { active: false, index: 0, t: 0, blend: 0, prevPos: V3(0, 0, 0), prevTarget: V3(0, 0, 0), prevQuat: new THREE.Quaternion(), prevFov: 42, active_: false };
    this.tourState = { active: false, index: 0, title: '', subtitle: '', progress: 0, duration: 1, count: TOUR_SHOTS.length };
    this.interacting = false;
    this.enabled = true;
    this.userTouched = false;
    this._pointers = new Map();
    this._pinch = null;
    this._tmp = { pos: V3(0, 0, 0), tgt: V3(0, 0, 0), off: V3(0, 0, 0) };
    this._lookCam = new THREE.Object3D();
    this._q1 = new THREE.Quaternion(); this._q2 = new THREE.Quaternion();
    this._bind();
    this._applyCamera();
  }

  // ------------------------------------------------------------------ events
  _bind() {
    const dom = this.dom;
    dom.style.touchAction = 'none';
    this._onDown = (e) => {
      if (!this.enabled) return;
      dom.setPointerCapture?.(e.pointerId);
      this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button, shift: e.shiftKey });
      this.userTouched = true;
      this._interruptForUser();
      this.opts.onUserInteract?.();
      if (this._pointers.size === 2) {
        const [a, b] = [...this._pointers.values()];
        this._pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 };
      }
    };
    this._onMove = (e) => {
      const p = this._pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (this._pointers.size === 2 && this._pinch) {
        const [a, b] = [...this._pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
        this.desired.radius = clamp(this.desired.radius * (this._pinch.dist / dist), 5, 240);
        this._panBy(cx - this._pinch.cx, cy - this._pinch.cy);
        this._pinch.dist = dist; this._pinch.cx = cx; this._pinch.cy = cy;
        return;
      }
      const pan = p.button === 2 || p.button === 1 || p.shift;
      if (pan) this._panBy(dx, dy);
      else {
        this.desired.theta -= dx * 0.0052;
        this.desired.phi = clamp(this.desired.phi - dy * 0.0042, 0.10, 3.03);
      }
    };
    this._onUp = (e) => {
      this._pointers.delete(e.pointerId);
      try { dom.releasePointerCapture?.(e.pointerId); } catch { /* ignore */ }
      if (this._pointers.size < 2) this._pinch = null;
    };
    this._onWheel = (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.userTouched = true;
      this._interruptForUser();
      this.opts.onUserInteract?.();
      const k = e.deltaMode === 1 ? 0.05 : 0.0011;
      this.desired.radius = clamp(this.desired.radius * Math.exp(e.deltaY * k), 5, 240);
    };
    this._onCtx = (e) => e.preventDefault();
    dom.addEventListener('pointerdown', this._onDown);
    dom.addEventListener('pointermove', this._onMove);
    dom.addEventListener('pointerup', this._onUp);
    dom.addEventListener('pointercancel', this._onUp);
    dom.addEventListener('wheel', this._onWheel, { passive: false });
    dom.addEventListener('contextmenu', this._onCtx);
  }

  dispose() {
    const dom = this.dom;
    dom.removeEventListener('pointerdown', this._onDown);
    dom.removeEventListener('pointermove', this._onMove);
    dom.removeEventListener('pointerup', this._onUp);
    dom.removeEventListener('pointercancel', this._onUp);
    dom.removeEventListener('wheel', this._onWheel);
    dom.removeEventListener('contextmenu', this._onCtx);
  }

  _panBy(dx, dy) {
    if (Math.abs(dx) + Math.abs(dy) < 1e-4) return;
    const h = this.dom.clientHeight || 900;
    const scale = (2 * Math.tan((this.fov * Math.PI) / 360) * this.radius) / h;
    const c = this.camera;
    // world-space right and up from the actual camera orientation
    const right = V3(1, 0, 0).applyQuaternion(c.quaternion);
    const up = V3(0, 1, 0).applyQuaternion(c.quaternion);
    const move = right.multiplyScalar(-dx * scale).add(up.multiplyScalar(dy * scale));
    if (this.followFn) this.followOffset.add(move);
    else this.desired.target.add(move);
    this._clampTarget(this.desired.target);
    if (this.followFn) this._clampTarget(this.followOffset);
  }
  _clampTarget(t) {
    t.y = clamp(t.y, -58, 62);
    const r = Math.hypot(t.x, t.z);
    if (r > 95) { t.x *= 95 / r; t.z *= 95 / r; }
  }

  // ------------------------------------------------------------------ transitions
  _interruptForUser() {
    if (this.mode === 'tour') {
      this.completeTour(false);
    } else if (this.mode === 'tween') {
      this.cancelTweenForUser();
    }
  }
  cancelTweenForUser() {
    this.syncFromActual();
    this.followFn = null; this.focusId = null;
    this.tween = null; this.mode = 'free';
    this.prevView = null;
  }
  syncFromActual() {
    this.desired.target.copy(this.target);
    this.desired.radius = this.radius; this.desired.theta = this.theta; this.desired.phi = this.phi; this.desired.fov = this.fov;
    this.followOffset.set(0, 0, 0);
  }
  getFocusPos(focus) {
    if (!focus) return this.target.clone();
    if (focus.follow) return focus.follow().clone();
    if (focus.position) return Array.isArray(focus.position) ? V3(focus.position[0], focus.position[1], focus.position[2]) : focus.position.clone();
    return this.target.clone();
  }

  startTween(to, duration = 2.0, keepFollow = false) {
    if (this.mode === 'tour') this.completeTour(false);
    this.tween = {
      t: 0, dur: Math.max(0.2, duration),
      fromTarget: this.target.clone(), toTarget: to.target.clone(),
      fromRadius: this.radius, toRadius: clamp(to.radius, 5, 240),
      fromTheta: this.theta, toTheta: this.theta + wrapAngle(to.theta - this.theta),
      fromPhi: this.phi, toPhi: clamp(to.phi, 0.10, 3.03),
      fromFov: this.fov, toFov: to.fov ?? 45,
      keepFollow,
    };
    this.mode = 'tween';
    this.syncFromActual(); // keep desired in sync in case of cancellation
    this.desired.theta = this.tween.toTheta; // avoid wrap jumps if interrupted
  }

  setPreset(name, duration = 2.2) {
    const p = PRESETS[name] || PRESETS.hero;
    this.followFn = null; this.focusId = null; this.prevView = null;
    this.startTween({ target: V3(...p.target), radius: p.radius, theta: p.theta, phi: p.phi, fov: p.fov }, duration);
    this.opts.onFocusChange?.(null);
    return p.label;
  }

  focusOn(focus, meta = {}) {
    if (!focus) return;
    // remember the current view so "Back" can return to it
    this.prevView = {
      target: this.target.clone(), radius: this.radius, theta: this.theta, phi: this.phi, fov: this.fov,
    };
    const tgt = this.getFocusPos(focus);
    this.focusId = meta.id || null;
    const dist = focus.distance ?? 28;
    const thetaTo = focus.azimuth ?? (this.theta + 0.45);
    const phiTo = focus.height !== undefined ? Math.acos(clamp(focus.height / dist, -0.95, 0.95)) : this.phi;
    this.followFn = focus.follow || null;
    this.followOffset.set(0, 0, 0);
    this.startTween({ target: tgt, radius: dist, theta: thetaTo, phi: phiTo, fov: focus.fov ?? 45 }, 2.0, true);
    this.syncFromActual();
    this.desired.theta = this.tween.toTheta;
  }

  back() {
    if (!this.prevView) return false;
    const p = this.prevView; this.prevView = null;
    this.followFn = null; this.focusId = null;
    this.startTween({ target: p.target, radius: p.radius, theta: p.theta, phi: p.phi, fov: p.fov }, 1.8, false);
    this.opts.onFocusChange?.(null);
    return true;
  }

  reset() {
    if (this.mode === 'tour') this.completeTour(false);
    this.followFn = null; this.focusId = null; this.prevView = null; this.tween = null; this.mode = 'free';
    const p = PRESETS.hero;
    this.desired = { target: V3(...p.target), radius: p.radius, theta: p.theta, phi: p.phi, fov: p.fov };
    // shortest path for theta
    this.desired.theta = this.theta + wrapAngle(p.theta - this.theta);
    this.startTween({ target: V3(...p.target), radius: p.radius, theta: p.theta, phi: p.phi, fov: p.fov }, 1.8, false);
    this.opts.onFocusChange?.(null);
    this.opts.onReset?.();
  }

  // ------------------------------------------------------------------ tour
  startTour() {
    if (this.tour.active) return;
    this.prevView = null; this.followFn = null; this.focusId = null; this.tween = null;
    this.opts.onFocusChange?.(null);
    this.tour.active = true;
    this.tour.index = -1;
    this.tour.startTime = this.hooks.getTime ? this.hooks.getTime() : 17.4;
    this.tour.prevPos.copy(this.camera.position);
    this.tour.prevQuat.copy(this.camera.quaternion);
    this.tour.prevFov = this.fov;
    this.tour.prevTarget.copy(this.target);
    this.tourState.active = true;
    this.mode = 'tour';
    this._nextShot();
  }
  _nextShot() {
    this.tour.index++;
    if (this.tour.index >= TOUR_SHOTS.length) { this.completeTour(true); return; }
    const s = TOUR_SHOTS[this.tour.index];
    s._posCurve = s._posCurve || new THREE.CatmullRomCurve3(s.pos.map(p => V3(...p)), false, 'centripetal');
    s._tgtCurve = s._tgtCurve || new THREE.CatmullRomCurve3(s.target.map(p => V3(...p)), false, 'centripetal');
    this.tour.t = 0; this.tour.blend = 0;
    this.tour.prevPos.copy(this.camera.position);
    this.tour.prevQuat.copy(this.camera.quaternion);
    this.tour.prevTarget.copy(this.target);
    this.tour.prevFov = this.fov;
    this.tour.shot = s;
    this.tourState.index = this.tour.index;
    this.tourState.title = s.title; this.tourState.subtitle = s.subtitle;
    this.tourState.duration = s.dur; this.tourState.progress = 0;
    this.hooks.onTourShot?.(this.tour.index, s);
    this.opts.onTourStateChange?.();
  }
  completeTour(completed) {
    if (!this.tour.active) { this.mode = 'free'; return; }
    this.tour.active = false;
    this.tourState.active = false;
    this.mode = 'free';
    this.tween = null;
    // derive free-camera spherical coordinates from the actual camera pose
    const tgt = this.lastTourTarget || this.target;
    this.target.copy(tgt);
    const off = this._tmp.off.copy(this.camera.position).sub(tgt);
    const r = Math.max(3, off.length());
    this.radius = r;
    this.theta = Math.atan2(off.x, off.z);
    this.phi = Math.acos(clamp(off.y / r, -1, 1));
    this.fov = this.camera.fov;
    this.syncFromActual();
    this.opts.onTourEnd?.(completed);
    this.opts.onTourStateChange?.();
  }
  stopTour() { this.completeTour(false); }
  toggleTour() { if (this.tour.active) this.stopTour(); else this.startTour(); }

  _updateTour(dt) {
    const tour = this.tour, s = tour.shot;
    tour.t += dt;
    if (tour.t >= s.dur) { this._nextShot(); return; }
    const p = clamp(tour.t / s.dur, 0, 1);
    const u = p * p * (3 - 2 * p);
    tourStateProgress(this, s, p);
    const tmpPos = this._tmp.pos, tmpTgt = this._tmp.tgt;
    if (s.followAirship !== undefined && this.hooks.getAirship) {
      const air = this.hooks.getAirship(s.followAirship);
      const fwd = V3(0, 0, 1).applyQuaternion(air.quaternion);
      const right = V3(1, 0, 0).applyQuaternion(air.quaternion);
      const up = V3(0, 1, 0).applyQuaternion(air.quaternion);
      const ox = easeKeys([20, 15, 10], u), oy = easeKeys([7.5, 6.5, 5.0], u), oz = easeKeys([23, 19, 13], u);
      tmpPos.copy(air.position).addScaledVector(right, ox).addScaledVector(up, oy).addScaledVector(fwd, oz);
      tmpTgt.copy(air.position).addScaledVector(up, 0.6).addScaledVector(fwd, lerp(-1.2, 0.8, u));
    } else {
      s._posCurve.getPoint(u, tmpPos);
      s._tgtCurve.getPoint(u, tmpTgt);
    }
    const fovNow = easeKeys(s.fov, u);
    // time-of-day scrubbing
    if (s.time) {
      let t0 = s.time[0], t1 = s.time[1];
      if (t0 === null) t0 = tour.startTime ?? 5.4;
      this.hooks.setTime?.(lerp(t0, t1, u));
    }
    // blend in from previous shot pose over the first 1.7 seconds
    const BLEND = 1.7;
    if (tour.blend < 1) {
      tour.blend = Math.min(1, tour.blend + dt / BLEND);
      const b = smootherstep(0, 1, tour.blend);
      tmpPos.lerpVectors(tour.prevPos, tmpPos, b);
      tmpTgt.lerpVectors(tour.prevTarget, tmpTgt, b);
      this.camera.fov = lerp(tour.prevFov, fovNow, b);
      this.camera.position.copy(tmpPos);
      this._lookCam.position.copy(tmpPos); this._lookCam.up.set(0, 1, 0); this._lookCam.lookAt(tmpTgt);
      this.camera.quaternion.copy(tour.prevQuat).slerp(this._lookCam.quaternion, b);
      this.camera.updateProjectionMatrix();
    } else {
      this.camera.position.copy(tmpPos);
      this.camera.fov = fovNow;
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(tmpTgt);
      this.camera.updateProjectionMatrix();
    }
    // keep the rig state loosely in sync for when the user interrupts
    this.target.copy(tmpTgt);
    this.lastTourTarget = this.target;
    const off = this._tmp.off.copy(tmpPos).sub(tmpTgt);
    const r = Math.max(3, off.length());
    this.radius = r; this.theta = Math.atan2(off.x, off.z); this.phi = Math.acos(clamp(off.y / r, -1, 1));
    this.fov = this.camera.fov;
  }

  // ------------------------------------------------------------------ update loop
  update(dt, time) {
    dt = Math.min(dt, 0.05);
    if (this.mode === 'tour') { this._updateTour(dt); return; }
    if (this.mode === 'tween') {
      const tw = this.tween;
      tw.t = Math.min(1, tw.t + dt / tw.dur);
      const s = smootherstep(0, 1, tw.t);
      let followTgt = null;
      if (tw.keepFollow && this.followFn) {
        followTgt = this.followFn();
        tw.toTarget.copy(followTgt);
      }
      this.target.lerpVectors(tw.fromTarget, tw.toTarget, s);
      this.radius = lerp(tw.fromRadius, tw.toRadius, s);
      this.theta = lerp(tw.fromTheta, tw.toTheta, s);
      this.phi = lerp(tw.fromPhi, tw.toPhi, s);
      this.fov = lerp(tw.fromFov, tw.toFov, s);
      this.desired.target.copy(this.target); this.desired.radius = this.radius;
      this.desired.theta = this.theta; this.desired.phi = this.phi; this.desired.fov = this.fov;
      if (tw.t >= 1) {
        this.tween = null; this.mode = 'free';
        this.theta = wrapAngle(this.theta);
        this.desired.theta = this.theta;
        if (tw.keepFollow && this.followFn) {
          this.followOffset.copy(this.target).sub(this.followFn());
        }
        this._applyCamera();
        this.opts.onTweenEnd?.(this.focusId);
      } else {
        this._applyCamera();
      }
      return;
    }
    // free / focus-follow mode
    if (this.followFn) {
      const base = this.followFn();
      this.desired.target.copy(base).add(this.followOffset);
      this._clampTarget(this.desired.target);
    }
    const lam = 9.0;
    this.target.x = damp(this.target.x, this.desired.target.x, lam, dt);
    this.target.y = damp(this.target.y, this.desired.target.y, lam, dt);
    this.target.z = damp(this.target.z, this.desired.target.z, lam, dt);
    this.radius = damp(this.radius, this.desired.radius, 8.0, dt);
    this.theta = damp(this.theta, this.desired.theta, 9.0, dt);
    this.phi = damp(this.phi, this.desired.phi, 9.0, dt);
    this.fov = damp(this.fov, this.desired.fov, 6.0, dt);
    // keep theta bounded to avoid float drift (does not affect damped target by keeping desired in sync)
    if (Math.abs(this.theta) > TAU * 4) {
      const k = Math.round(this.theta / TAU) * TAU;
      this.theta -= k; this.desired.theta -= k;
    }
    this._applyCamera();
  }

  _applyCamera() {
    const c = this.camera;
    const sp = Math.sin(this.phi), cp = Math.cos(this.phi);
    c.position.set(
      this.target.x + this.radius * sp * Math.sin(this.theta),
      this.target.y + this.radius * cp,
      this.target.z + this.radius * sp * Math.cos(this.theta),
    );
    c.up.set(0, 1, 0);
    c.lookAt(this.target);
    if (Math.abs(c.fov - this.fov) > 0.01) { c.fov = this.fov; c.updateProjectionMatrix(); }
  }

  // Programmatic framing helper (used by screenshot tooling / tests)
  setViewImmediate(name) {
    const p = PRESETS[name] || PRESETS.hero;
    this.followFn = null; this.prevView = null; this.focusId = null;
    this.mode = 'free'; this.tween = null; this.tour.active = false; this.tourState.active = false;
    this.target.set(...p.target);
    this.radius = p.radius; this.theta = p.theta; this.phi = p.phi; this.fov = p.fov;
    this.syncFromActual();
    this._applyCamera();
  }
  setSphericalImmediate({ target, radius, theta, phi, fov }) {
    this.followFn = null; this.prevView = null; this.focusId = null;
    this.mode = 'free'; this.tween = null; this.tour.active = false; this.tourState.active = false;
    if (target) this.target.set(target[0], target[1], target[2]);
    if (radius !== undefined) this.radius = radius;
    if (theta !== undefined) this.theta = theta;
    if (phi !== undefined) this.phi = phi;
    if (fov !== undefined) this.fov = fov;
    this.syncFromActual();
    this._applyCamera();
  }
}

function tourStateProgress(rig, s, p) {
  rig.tourState.progress = p;
  rig.tourState.index = rig.tour.index;
  rig.tourState.title = s.title; rig.tourState.subtitle = s.subtitle;
  rig.tourState.duration = s.dur;
}

import * as THREE from 'three';
import { clamp, lerp, smoothstep } from '../core/math.js';

const curve = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal');
/** Ease with long shoulders: gentle start and stop, steady middle. */
const glide = (t) => { const a = 0.22; t = clamp(t); if (t < a) return (t * t) / (2 * a * (1 - a)); if (t > 1 - a) return 1 - ((1 - t) * (1 - t)) / (2 * a * (1 - a)); return (t - a / 2) / (1 - a); };

/** Eight composed shots. Each owns its path, focus, lens, hour and narration. */
export class Tour {
  constructor(rig, ctx, app) {
    Object.assign(this, { rig, ctx, app });
    this.active = false; this.t = 0; this.i = 0; this.fade = 0; this.onCaption = () => {}; this.onEnd = () => {};
    const L = ctx.layout, st = L.streets[0].path, walk = [];
    for (let s = st.length - 1; s > 1; s -= 4) { const p = st.at(s), r = L.railDistance(p[0], p[2]); walk.push([p[0], Math.max(L.walkHeight(p[0], p[2]) + 3.3, lerp(14.2, 0, smoothstep(4, 9.5, r))), p[2]]); }
    const look = walk.map((_, i) => { const p = walk[Math.min(walk.length - 1, i + 2)]; return [p[0], p[1] - 0.3 + i * 0.35, p[2]]; }); look[look.length - 1] = [0, 23, 0]; look[look.length - 2] = [0.5, 17, 3];
    this.shots = [
      { title: 'Above the weather', text: 'A city that left the ground, and never wrote home.', dur: 15, hour: [5.9, 6.7], pos: [[150, -69, 178], [138, -50, 160], [118, -8, 138], [92, 32, 116]], look: [[0, -30, 0], [0, -14, 0], [0, 4, 0], [0, 12, 0]], fov: [38, 32] },
      { title: 'The Meridian', text: 'With no horizon to agree on, they built a noon of their own.', dur: 14, hour: [6.7, 7.6], pos: [[44, 22, 20], [42, 30, 32], [26, 37, 45], [4, 40, 50]], look: [[0, 24, 0], [0, 31, 0], [0, 34, 0], [0, 33, 0]], fov: [36, 30] },
      { title: 'Lantern Street', text: 'Over the line, past the bakers, across the river, up to the bell.', dur: 21, hour: [9.4, 10.2], pos: walk, look, fov: [50, 46] },
      { title: 'Aboard the Halcyon', text: 'She leaves exactly late.', dur: 15, hour: [15.4, 16.2], ship: 'halcyon', fov: [36, 32] },
      { title: 'The Undersong', text: 'Six pistons, two shafts, one slow wheel. Everything above hangs from this.', dur: 18, hour: [16.6, 17.1], pos: [[96, 6, 66], [82, -32, 58], [48, -56, 38], [25, -43, 24], [20.5, -28.5, 15.5]], look: [[0, 0, 0], [0, -14, 0], [0, -24, 0], [6, -25, 0], [9, -23.5, 0]], fov: [38, 42], engine: true },
      { title: 'Taken apart', text: 'Thirteen assemblies, each of them necessary.', dur: 20, hour: [17.1, 17.5], pos: [[46, -50, 40], [52, -52, 30], [56, -50, 14], [54, -46, -4]], look: [[0, -28, 0], [0, -34, 0], [0, -35, 0], [0, -28, 0]], fov: [46, 44], explode: true, engine: true },
      { title: 'The Old Passenger', text: 'It has followed the city for as long as there has been a city.', dur: 17, hour: [18.1, 18.7], pos: [[34, 26, 66], [40, 22, 72], [48, 17, 78]], look: 'whale', fov: [32, 28], whale: true },
      { title: 'Lamps', text: 'One lantern for everyone who stayed below.', dur: 20, hour: [19.6, 20.9], pos: [[18, 17, 30], [34, 24, 52], [62, 34, 86], [88, 44, 118]], look: [[0, 18, 0], [0, 19, 0], [0, 14, 0], [0, 10, 0]], fov: [42, 33] },
    ].map((s) => ({ ...s, posC: s.pos && curve(s.pos), lookC: Array.isArray(s.look) ? curve(s.look) : null }));
  }
  start() { this.saved = { hour: this.app.world.hour, explode: this.ctx.engine.state.target, mode: this.rig.mode === 'tour' ? 'orbit' : this.rig.mode }; this.rig.push(); this.rig.mode = 'tour'; this.rig.flight = null; this.active = true; this.i = 0; this.t = 0; this.fade = 1; this.#enter(); }
  stop(finished = false) {
    if (!this.active) return;
    this.active = false; this.fade = 0; this.ctx.engine.state.target = this.saved.explode; this.onCaption(null);
    // Manual control resumes from wherever the tour camera is.
    const cam = this.rig.camera, f = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), p = cam.position, d = clamp(this.rig.focus ?? 60, 8, 140), t = p.clone().addScaledVector(f, d), g = this.rig.goal, c = this.rig.cur;
    for (const q of [g, c]) { q.target.copy(t); q.dist = d; q.pitch = Math.asin(clamp(-f.y, -0.99, 0.99)); q.yaw = Math.atan2(-f.x, -f.z); }
    this.rig.mode = 'orbit'; this.rig.history.pop(); this.rig.idle = 0;
    if (finished) this.rig.setMode('orbit', 5);
    this.onEnd(finished);
  }
  next(d = 1) { if (!this.active) return; this.i = (this.i + d + this.shots.length) % this.shots.length; this.t = 0; this.fade = 1; this.#enter(); }
  #enter() {
    const s = this.shots[this.i]; this.ctx.engine.state.target = 0;
    if (!s.explode) this.ctx.engine.state.explode = Math.min(this.ctx.engine.state.explode, 0.0);
    if (s.whale) { this.ctx.whaleAngle = 0.95; const w = this.ctx.whale.st; w.on = true; w.t = 46 * 0.72; w.a = 0.95; w.dir = -1; w.sung = false; }
    this.onCaption({ ...s, n: this.i + 1, of: this.shots.length });
  }
  update(dt) {
    if (!this.active) return;
    const s = this.shots[this.i]; this.t += dt / s.dur;
    if (this.t >= 1) { if (this.i === this.shots.length - 1) return this.stop(true); this.next(); return this.update(0); }
    const t = this.t, e = glide(t), P = new THREE.Vector3(), A = new THREE.Vector3(), fadeT = 0.75 / s.dur; this.fade = 1 - smoothstep(0, fadeT, t) * smoothstep(1, 1 - fadeT, t);
    this.app.world.hour = lerp(s.hour[0], s.hour[1], e);
    if (s.ship) {
      const q = this.ctx.ships.find((x) => x.id === s.ship), st = q.st; if (t < dt * 2 && st.docked) { st.docked = false; st.s = 60; st.v = q.v; }
      const yaw = q.g.rotation.y + lerp(2.5, 1.05, e), d = lerp(30, 24, Math.sin(e * Math.PI) * 0.5 + 0.5); A.copy(q.g.position); A.y -= 1.2; P.set(A.x + Math.sin(yaw) * d, A.y + lerp(7, 2.5, e), A.z + Math.cos(yaw) * d);
    } else { s.posC.getPointAt(e, P); if (s.look === 'whale') { this.ctx.whale.group.getWorldPosition(A); A.y += 4; this.lw = t < 0.02 || !this.lw ? A.clone() : this.lw.lerp(A, 1 - Math.exp(-2 * dt)); A.copy(this.lw); } else s.lookC.getPoint(e, A); }
    if (s.explode) this.ctx.engine.state.target = t > 0.06 && t < 0.62 ? 1 : 0;
    this.rig.focus = P.distanceTo(A);
    this.rig.apply(P, new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(P, A, new THREE.Vector3(0, 1, 0))), lerp(s.fov[0], s.fov[1], e));
  }
}

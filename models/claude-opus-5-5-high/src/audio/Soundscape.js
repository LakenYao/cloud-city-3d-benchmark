import { clamp, damp, smoothstep } from '../core/math.js';

/**
 * Everything heard is synthesised with the Web Audio API. Nothing is created until the first
 * user gesture. Positional sources use PannerNodes that follow their emitters.
 */
export class Soundscape {
  constructor(ctx) { this.ctx = ctx; this.volume = 0.6; this.muted = false; this.ac = null; this.birdT = 2; this.tick = 0; }
  start() {
    if (this.ac) { this.ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ac = (this.ac = new AC()); this.master = ac.createGain(); this.master.gain.value = 0;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; this.master.connect(comp).connect(ac.destination);
    // Two seconds of pink-ish noise shared by every airy sound.
    const n = ac.sampleRate * 3, buf = (this.noise = ac.createBuffer(1, n, ac.sampleRate)), d = buf.getChannelData(0); let a = 0, b = 0, c = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; a = 0.997 * a + w * 0.03; b = 0.96 * b + w * 0.08; c = 0.6 * c + w * 0.2; d[i] = (a + b + c) * 0.9; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[n - 4000 + i] * (1 - k); }
    // Small procedural reverb for the bell and birds.
    const ir = ac.createBuffer(2, ac.sampleRate * 2.8, ac.sampleRate); for (let ch = 0; ch < 2; ch++) { const q = ir.getChannelData(ch); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / q.length, 3.2); } this.rev = ac.createConvolver(); this.rev.buffer = ir; const rg = ac.createGain(); rg.gain.value = 0.35; this.rev.connect(rg).connect(this.master);
    this.wind = this.#air('bandpass', 380, 0.5); this.gust = this.#air('bandpass', 900, 1.4); this.rain = this.#air('highpass', 2600, 0.3); this.rainLow = this.#air('bandpass', 700, 0.4);
    const L = this.ctx.layout, f = L.outflow.at(L.outflow.length - 3);
    this.fall = this.#air('bandpass', 620, 0.35, this.#pan(f[0], f[1] - 5, f[2], 16)); this.brook = this.#air('bandpass', 1500, 0.8, this.#pan(4, 4.4, 20.5, 7)); this.fall2 = this.#air('bandpass', 560, 0.35, this.#pan(-58, 4, -36, 14));
    this.engPan = this.#pan(0, -24, 0, 22); this.hum = [38, 57.2, 76.4, 114.5].map((hz, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = hz; g.gain.value = 0; o.connect(g).connect(this.engPan); o.start(); return { o, g, hz, k: [0.5, 0.3, 0.16, 0.08][i] }; }); this.steam = this.#air('bandpass', 1900, 0.9, this.engPan);
    this.shipPans = this.ctx.ships.map((s, i) => { const p = this.#pan(0, 0, 0, 13), o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter(); o.type = 'sawtooth'; o2.type = 'sawtooth'; o.frequency.value = 46 + i * 17; o2.frequency.value = (46 + i * 17) * 1.012; l.type = 'lowpass'; l.frequency.value = 260; g.gain.value = 0; o.connect(l); o2.connect(l); l.connect(g).connect(p); o.start(); o2.start(); return { p, g, o, o2, hz: 46 + i * 17 }; });
    this.bellPan = this.#pan(0, 40, 0, 40); this.#pulse();
  }
  #pan(x, y, z, ref) { const p = this.ac.createPanner(); p.panningModel = 'equalpower'; p.distanceModel = 'inverse'; p.refDistance = ref; p.rolloffFactor = 1.3; p.positionX.value = x; p.positionY.value = y; p.positionZ.value = z; p.connect(this.master); return p; }
  #air(type, hz, q, out = this.master) { const s = this.ac.createBufferSource(), f = this.ac.createBiquadFilter(), g = this.ac.createGain(); s.buffer = this.noise; s.loop = true; s.playbackRate.value = 0.9 + Math.random() * 0.2; f.type = type; f.frequency.value = hz; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(out); s.start(0, Math.random() * 2); return { f, g }; }
  #pulse() { this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume * this.volume, this.ac.currentTime, 0.25); }
  setVolume(v) { this.volume = v; if (this.ac) this.#pulse(); }
  setMuted(m) { this.muted = m; if (this.ac) this.#pulse(); }
  #env(node, peak, a, d) { const t = this.ac.currentTime; node.gain.setValueAtTime(0, t); node.gain.linearRampToValueAtTime(peak, t + a); node.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  /** One-shot events raised by the simulation. */
  event(name, pos) {
    const ac = this.ac; if (!ac || this.muted) return; const t = ac.currentTime;
    if (name === 'bell') for (const [r, g, d] of [[0.5, 0.2, 7], [1, 0.3, 5], [1.19, 0.16, 3.6], [1.56, 0.1, 2.6], [2, 0.16, 2.2], [2.66, 0.07, 1.4], [3.76, 0.04, 0.8]]) { const o = ac.createOscillator(), e = ac.createGain(); o.frequency.value = 196 * r; this.#env(e, g * 0.5, 0.004, d); o.connect(e); e.connect(this.bellPan); e.connect(this.rev); o.start(t); o.stop(t + d + 0.2); }
    if (name === 'whistle') { const p = this.#pan(pos.x, pos.y, pos.z, 11); for (const hz of [587, 740, 880]) { const o = ac.createOscillator(), e = ac.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(hz * 0.97, t); o.frequency.linearRampToValueAtTime(hz, t + 0.12); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(0.05, t + 0.06); e.gain.setValueAtTime(0.05, t + 0.5); e.gain.linearRampToValueAtTime(0, t + 0.85); o.connect(e).connect(p); e.connect(this.rev); o.start(t); o.stop(t + 1); } }
    if (name === 'whale') { const p = this.#pan(pos.x, pos.y, pos.z, 60), o = ac.createOscillator(), e = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(92, t); o.frequency.exponentialRampToValueAtTime(168, t + 1.8); o.frequency.exponentialRampToValueAtTime(70, t + 4.6); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(0.35, t + 1); e.gain.linearRampToValueAtTime(0, t + 5); o.connect(e); e.connect(p); e.connect(this.rev); o.start(t); o.stop(t + 5.2); }
    if (name === 'select') { const o = ac.createOscillator(), e = ac.createGain(); o.frequency.value = 880; this.#env(e, 0.045, 0.004, 0.35); o.connect(e).connect(this.master); e.connect(this.rev); o.start(t); o.stop(t + 0.5); }
  }
  #bird(x, y, z) { const ac = this.ac, t = ac.currentTime, p = this.#pan(x, y, z, 12), n = 2 + Math.floor(Math.random() * 4), f0 = 2300 + Math.random() * 1500; for (let i = 0; i < n; i++) { const o = ac.createOscillator(), e = ac.createGain(), s = t + i * 0.13; o.frequency.setValueAtTime(f0 * (1 + Math.random() * 0.2), s); o.frequency.exponentialRampToValueAtTime(f0 * (0.72 + Math.random() * 0.4), s + 0.09); e.gain.setValueAtTime(0, s); e.gain.linearRampToValueAtTime(0.06, s + 0.015); e.gain.linearRampToValueAtTime(0, s + 0.1); o.connect(e).connect(p); e.connect(this.rev); o.start(s); o.stop(s + 0.14); } }
  update(dt, s, camera) {
    const ac = this.ac; if (!ac || ac.state !== 'running') return;
    const L = ac.listener, p = camera.position, e = camera.matrixWorld.elements, t = ac.currentTime, set = (g, v) => g.setTargetAtTime(v, t, 0.15);
    if (L.positionX) { set(L.positionX, p.x); set(L.positionY, p.y); set(L.positionZ, p.z); set(L.forwardX, -e[8]); set(L.forwardY, -e[9]); set(L.forwardZ, -e[10]); set(L.upX, e[4]); set(L.upY, e[5]); set(L.upZ, e[6]); } else { L.setPosition(p.x, p.y, p.z); L.setOrientation(-e[8], -e[9], -e[10], e[4], e[5], e[6]); }
    const w = s.windSpeed, height = smoothstep(0, 60, Math.abs(p.y)), under = smoothstep(0, -20, p.y);
    set(this.wind.g.gain, 0.05 + 0.10 * w * (0.5 + height * 0.5)); set(this.wind.f.frequency, 260 + 190 * w + 70 * Math.sin(s.time * 0.31)); set(this.gust.g.gain, 0.02 * w * w * (0.6 + 0.4 * Math.sin(s.time * 0.53) * Math.sin(s.time * 0.21)));
    set(this.rain.g.gain, 0.16 * s.weather.rain * (1 - under * 0.6)); set(this.rainLow.g.gain, 0.10 * s.weather.rain);
    const flow = 0.65 + s.weather.reservoir * 0.7; set(this.fall.g.gain, 0.5 * flow); set(this.fall2.g.gain, 0.35 * flow); set(this.brook.g.gain, 0.3 * flow);
    const sp = s.engine.speed; for (const h of this.hum) { set(h.o.frequency, h.hz * (0.6 + 0.4 * sp)); set(h.g.gain, h.k * 0.55 * clamp(sp)); }
    // Steam chuffs six times per crank revolution, in phase with the visible pistons.
    const ph = (s.engine.angle('crankE') * 6) / (Math.PI * 2), k = Math.floor(ph); if (k !== this.tick && sp > 0.03) { this.tick = k; this.steam.g.gain.cancelScheduledValues(t); this.steam.g.gain.setValueAtTime(0.12 * Math.min(1, sp), t); this.steam.g.gain.exponentialRampToValueAtTime(0.003, t + 0.2); }
    this.ctx.ships.forEach((q, i) => { const a = this.shipPans[i], g = q.g.position; set(a.p.positionX, g.x); set(a.p.positionY, g.y); set(a.p.positionZ, g.z); set(a.g.gain, 0.10 + 0.14 * clamp(q.st.v / q.v)); const r = 0.8 + 0.25 * clamp(q.st.v / q.v); set(a.o.frequency, a.hz * r); set(a.o2.frequency, a.hz * r * 1.012); });
    this.birdT -= dt; if (this.birdT < 0) { this.birdT = 1.5 + Math.random() * 6; if (s.night < 0.4 && s.weather.rain < 0.3 && s.weather.snow < 0.4) { const a = Math.random() * 6.28, r = 15 + Math.random() * 35; this.#bird(Math.cos(a) * r, 12, Math.sin(a) * r); } }
  }
  dispose() { this.ac?.close(); this.ac = null; }
}

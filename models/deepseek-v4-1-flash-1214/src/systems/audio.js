// Procedural Web Audio soundscape. Every sound is synthesized at runtime (no audio files):
//   wind (filtered noise + gusts), rain (band-limited noise), water / waterfall (band noise + distance),
//   engine hum + machinery whirr (oscillators + noise, tied to engine speed), airship drone (spatialised),
//   clock tower bells (inharmonic additive synthesis through a generated convolution reverb),
//   birdsong (short FM chirps scheduled in daytime, paused by rain).
// AudioContext is only created inside start(), which must be called from a user gesture.
import { clamp, lerp, lerp as _l } from '../core/utils.js';

function makeNoiseBuffer(ctx, seconds = 4, pink = false) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (!pink) { d[i] = w; continue; }
    b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759;
    b2 = 0.96900 * b2 + w * 0.1538520; b3 = 0.86650 * b3 + w * 0.3104856;
    b4 = 0.55000 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.0168980;
    d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
    b6 = w * 0.115926;
  }
  // fade loop edges to avoid clicks
  const f = Math.min(512, len >> 3);
  for (let i = 0; i < f; i++) { const g = i / f; d[i] *= g; d[len - 1 - i] *= g; }
  return buf;
}

function makeImpulse(ctx, seconds = 2.8, decay = 2.4) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (1 - Math.exp(-i / 300));
    }
  }
  return buf;
}

export function createAudio() {
  let ctx = null, started = false, disposed = false;
  let master, comp, windGain, windFilter, windGustGain, rainGain, waterGain, waterPan, engineGain, engineFilter, engineWhirrGain;
  let airshipGain, airshipPan, airshipOsc, airshipLfo, bellBus, convolver, birdGain, birdPan;
  let volume = 0.7, muted = false;
  let noisePink, noiseWhite;
  let prevQuarter = null;
  let chimeCooldown = 0;
  let birdTimer = 2.2;
  const nodes = []; // cleanup list of dynamic voices (auto-removed)
  const right = { x: 1, z: 0 };
  let _gust = 0.6, _gustTarget = 0.6, _gustTimer = 0;

  function createGraph() {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC({ latencyHint: 'interactive' });
    noisePink = makeNoiseBuffer(ctx, 4.2, true);
    noiseWhite = makeNoiseBuffer(ctx, 3.0, false);

    master = ctx.createGain(); master.gain.value = 0;
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 22; comp.ratio.value = 3.2; comp.attack.value = 0.02; comp.release.value = 0.35;
    master.connect(comp); comp.connect(ctx.destination);

    // reverb for bells
    convolver = ctx.createConvolver(); convolver.buffer = makeImpulse(ctx, 3.2, 2.6);
    bellBus = ctx.createGain(); bellBus.gain.value = 1.0;
    const bellDry = ctx.createGain(); bellDry.gain.value = 0.55;
    const bellWet = ctx.createGain(); bellWet.gain.value = 0.75;
    bellBus.connect(bellDry); bellDry.connect(master);
    bellBus.connect(convolver); convolver.connect(bellWet); bellWet.connect(master);

    // --- wind: pink noise -> bandpass -> gust gain
    {
      const src = ctx.createBufferSource(); src.buffer = noisePink; src.loop = true;
      windFilter = ctx.createBiquadFilter(); windFilter.type = 'bandpass'; windFilter.frequency.value = 420; windFilter.Q.value = 0.55;
      windGustGain = ctx.createGain(); windGustGain.gain.value = 0.7;
      windGain = ctx.createGain(); windGain.gain.value = 0;
      src.connect(windFilter); windFilter.connect(windGustGain); windGustGain.connect(windGain); windGain.connect(master);
      src.start();
      // low rumble layer
      const src2 = ctx.createBufferSource(); src2.buffer = noisePink; src2.loop = true; src2.playbackRate.value = 0.6;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 140; lp.Q.value = 0.3;
      const g2 = ctx.createGain(); g2.gain.value = 1.4;
      src2.connect(lp); lp.connect(g2); g2.connect(windGain); src2.start();
    }
    // --- rain: white noise -> highpass -> lowpass
    {
      const src = ctx.createBufferSource(); src.buffer = noiseWhite; src.loop = true;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 900;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6200; lp.Q.value = 0.35;
      rainGain = ctx.createGain(); rainGain.gain.value = 0;
      src.connect(hp); hp.connect(lp); lp.connect(rainGain); rainGain.connect(master); src.start();
    }
    // --- water / waterfall: bandpass noise with slow movement
    {
      const src = ctx.createBufferSource(); src.buffer = noisePink; src.loop = true; src.playbackRate.value = 1.35;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 760; bp.Q.value = 0.5;
      const shaper = ctx.createWaveShaper();
      const curve = new Float32Array(257);
      for (let i = 0; i < 257; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(x * 1.6) * 0.8; }
      shaper.curve = curve;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.17; const lfoG = ctx.createGain(); lfoG.gain.value = 190;
      lfo.connect(lfoG); lfoG.connect(bp.frequency); lfo.start();
      waterGain = ctx.createGain(); waterGain.gain.value = 0;
      waterPan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      src.connect(bp); bp.connect(shaper);
      if (waterPan) { shaper.connect(waterGain); waterGain.connect(waterPan); waterPan.connect(master); }
      else { shaper.connect(waterGain); waterGain.connect(master); }
      src.start();
    }
    // --- engine: detuned saw/sine hum + whirring band noise
    {
      const g = ctx.createGain(); g.gain.value = 0.55;
      engineFilter = ctx.createBiquadFilter(); engineFilter.type = 'lowpass'; engineFilter.frequency.value = 190; engineFilter.Q.value = 0.8;
      engineGain = ctx.createGain(); engineGain.gain.value = 0;
      const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 36.5;
      const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = 73.2;
      const o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = 110.1;
      const g2 = ctx.createGain(); g2.gain.value = 0.25; const g3 = ctx.createGain(); g3.gain.value = 0.14;
      o1.connect(g); o2.connect(g2); g2.connect(g); o3.connect(g3); g3.connect(g);
      const am = ctx.createOscillator(); am.frequency.value = 0.31; const amG = ctx.createGain(); amG.gain.value = 0.16;
      const amDepth = ctx.createGain(); amDepth.gain.value = 0.84;
      am.connect(amG); amG.connect(amDepth.gain);
      g.connect(amDepth); amDepth.connect(engineFilter); engineFilter.connect(engineGain); engineGain.connect(master);
      o1.start(); o2.start(); o3.start(); am.start();
      // whirr
      const src = ctx.createBufferSource(); src.buffer = noiseWhite; src.loop = true; src.playbackRate.value = 0.8;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 520; bp.Q.value = 1.6;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 2.3; const lg = ctx.createGain(); lg.gain.value = 180;
      lfo.connect(lg); lg.connect(bp.frequency); lfo.start();
      engineWhirrGain = ctx.createGain(); engineWhirrGain.gain.value = 0;
      src.connect(bp); bp.connect(engineWhirrGain); engineWhirrGain.connect(engineGain); src.start();
    }
    // --- airship engine (spatial)
    {
      airshipOsc = ctx.createOscillator(); airshipOsc.type = 'sawtooth'; airshipOsc.frequency.value = 58;
      const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = 87.5;
      const g2 = ctx.createGain(); g2.gain.value = 0.5;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 240; lp.Q.value = 1.1;
      airshipLfo = ctx.createOscillator(); airshipLfo.type = 'square'; airshipLfo.frequency.value = 9.5;
      const chop = ctx.createGain(); chop.gain.value = 0.62;
      const lfoG = ctx.createGain(); lfoG.gain.value = 0.25; airshipLfo.connect(lfoG); lfoG.connect(chop.gain); airshipLfo.start();
      airshipGain = ctx.createGain(); airshipGain.gain.value = 0;
      airshipPan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      airshipOsc.connect(lp); o2.connect(g2); g2.connect(lp); lp.connect(chop); chop.connect(airshipGain);
      if (airshipPan) { airshipGain.connect(airshipPan); airshipPan.connect(master); } else airshipGain.connect(master);
      airshipOsc.start(); o2.start();
    }
    // --- birds bus
    birdGain = ctx.createGain(); birdGain.gain.value = 0.5;
    birdPan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (birdPan) { birdGain.connect(birdPan); birdPan.connect(master); } else birdGain.connect(master);
  }

  function start() {
    if (started || disposed) return;
    try {
      createGraph();
      started = true;
      ctx.resume?.();
      applyVolume();
    } catch (err) {
      console.warn('[Audio] Web Audio unavailable:', err);
    }
  }

  function applyVolume() {
    if (!ctx) return;
    const target = muted ? 0 : Math.pow(clamp(volume, 0, 1), 1.5);
    master.gain.setTargetAtTime(target, ctx.currentTime, 0.08);
  }
  function setVolume(v) { volume = clamp(v, 0, 1); applyVolume(); }
  function setMuted(m) { muted = !!m; applyVolume(); }
  function toggleMute() { setMuted(!muted); return muted; }

  // ---- bell synthesis: inharmonic partials with per-partial decay
  function strike(when, baseFreq = 196, strength = 1, pan = 0) {
    if (!ctx) return;
    const partials = [
      [0.5, 0.34, 6.5], [1.0, 0.52, 5.0], [1.189, 0.30, 4.0], [1.5, 0.22, 3.2], [2.0, 0.30, 2.8],
      [2.51, 0.14, 2.1], [3.0, 0.12, 1.7], [4.07, 0.08, 1.2], [5.4, 0.05, 0.9],
    ];
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const out = ctx.createGain(); out.gain.value = 0.34 * strength;
    if (panner) { panner.pan.value = pan; out.connect(panner); panner.connect(bellBus); } else out.connect(bellBus);
    for (const [ratio, amp, dec] of partials) {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = baseFreq * ratio * (1 + (Math.random() - 0.5) * 0.0015);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(amp, when + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dec);
      o.connect(g); g.connect(out);
      o.start(when); o.stop(when + dec + 0.1);
    }
    // strike transient
    const n = ctx.createBufferSource(); n.buffer = noiseWhite;
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = baseFreq * 7; nf.Q.value = 2;
    const ng = ctx.createGain(); ng.gain.setValueAtTime(0.12 * strength, when); ng.gain.exponentialRampToValueAtTime(0.0001, when + 0.09);
    n.connect(nf); nf.connect(ng); ng.connect(out);
    n.start(when); n.stop(when + 0.15);
  }
  function chime(strikes = 3, base = 196) {
    if (!ctx || !started) return;
    const now = ctx.currentTime + 0.05;
    for (let i = 0; i < strikes; i++) strike(now + i * 1.35, base, 1 - i * 0.06, (i % 2 ? 0.16 : -0.16));
  }

  // ---- bird chirps: 2-4 quick FM sine sweeps
  function chirp(pan = 0) {
    if (!ctx || !started) return;
    const now = ctx.currentTime + 0.02;
    const notes = 2 + Math.floor(Math.random() * 3);
    const base = 2400 + Math.random() * 1800;
    for (let i = 0; i < notes; i++) {
      const t = now + i * (0.085 + Math.random() * 0.05);
      const o = ctx.createOscillator(); o.type = 'sine';
      const f0 = base * (0.9 + Math.random() * 0.3), f1 = f0 * (1.15 + Math.random() * 0.35);
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + 0.05);
      o.frequency.exponentialRampToValueAtTime(f0 * 0.92, t + 0.095);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.075, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      o.connect(g);
      if (p) { p.pan.value = clamp(pan + (Math.random() - 0.5) * 0.4, -1, 1); g.connect(p); p.connect(birdGain); } else g.connect(birdGain);
      o.start(t); o.stop(t + 0.14);
    }
  }

  function setPan(node, pan) {
    if (!node || !ctx) return;
    node.pan.setTargetAtTime(clamp(pan, -1, 1), ctx.currentTime, 0.12);
  }
  function setGain(node, v, tc = 0.18) {
    if (!node || !ctx) return;
    node.gain.setTargetAtTime(Math.max(0.0001, v), ctx.currentTime, tc);
  }

  // st: { env, camera, engineSpeed, animSpeed, airships, running }
  function update(dt, time, st) {
    if (!started || !ctx || !st) return;
    const env = st.env, cam = st.camera;
    if (ctx.state === 'suspended' && !document.hidden) ctx.resume?.();
    // camera right vector in XZ from camera world matrix (column 0)
    const e = cam.matrixWorld.elements;
    right.x = e[0]; right.z = e[2];
    const rl = Math.hypot(right.x, right.z) || 1; right.x /= rl; right.z /= rl;

    // gust modulation
    _gustTimer -= dt;
    if (_gustTimer <= 0) { _gustTimer = 0.9 + Math.random() * 2.4; _gustTarget = 0.45 + Math.random() * 0.75; }
    _gust = lerp(_gust, _gustTarget, 1 - Math.exp(-dt * 0.8));

    const wind = env.wind;
    setGain(windGain, (0.012 + wind * 0.075) * (1 + env.rain * 0.25), 0.25);
    if (windFilter) windFilter.frequency.setTargetAtTime(300 + wind * 260, ctx.currentTime, 0.4);
    if (windGustGain) windGustGain.gain.setTargetAtTime(0.55 + _gust * 0.55, ctx.currentTime, 0.6);
    setGain(rainGain, 0.30 * env.rain, 0.5);
    // wet ground hiss plus muffled storm noise
    if (env.rain > 0.02) {
      // keep it simple: rainGain handles it
    }

    // engine hum: louder under the island and with engine speed
    const dxE = cam.position.x, dyE = cam.position.y + 31, dzE = cam.position.z;
    const dE = Math.hypot(dxE, dyE, dzE);
    const nearEngine = 1 / (1 + Math.pow(dE / 38, 2) * 0.9);
    const engSp = st.engineSpeed ?? 1;
    setGain(engineGain, (0.055 + 0.11 * engSp) * (0.30 + 0.70 * nearEngine), 0.3);
    if (engineFilter) engineFilter.frequency.setTargetAtTime(150 + 150 * engSp, ctx.currentTime, 0.3);
    setGain(engineWhirrGain, 0.10 * engSp * (0.3 + 0.7 * nearEngine), 0.3);
    if (airshipOsc) airshipOsc.frequency.setTargetAtTime(48 + 16 * (st.animSpeed ?? 1), ctx.currentTime, 0.3);
    if (airshipLfo) airshipLfo.frequency.setTargetAtTime(7 + 5 * (st.animSpeed ?? 1), ctx.currentTime, 0.3);

    // water: distance to waterfall plus a constant lakeside presence when camera is on the +X+Z quadrant
    const wf = st.waterfallPos || { x: 36.4, y: -8, z: 37.0 };
    const dwx = cm2(cam.position.x - wf.x), dwz = cam.position.z - wf.z, dwy = cam.position.y - wf.y;
    const dW = Math.hypot(dwx, dwy, dwz);
    const waterNear = 1 / (1 + Math.pow(dW / 17, 2));
    const lakeD = Math.hypot(cam.position.x - 11, cam.position.z - 18);
    const lakeNear = 1 / (1 + Math.pow(lakeD / 26, 2));
    setGain(waterGain, 0.022 + 0.30 * waterNear + 0.055 * lakeNear, 0.35);
    const dotW = (dwx * right.x + dwz * right.z) / Math.max(dW, 1e-3);
    setPan(waterPan, dotW * 0.75);
    waterPan && (waterPan.pan.setTargetAtTime(clamp(dotW * 0.75, -1, 1), ctx.currentTime, 0.15));

    // airships: nearest craft to camera
    const ships = st.airships;
    if (ships && ships.length) {
      let best = null, bd = Infinity;
      for (const s of ships) {
        const p = s.root ? s.root.position : s.position;
        if (!p) continue;
        const d = cam.position.distanceTo(p);
        if (d < bd) { bd = d; best = p; }
      }
      if (best) {
        const g = 1 / (1 + Math.pow(bd / 30, 2));
        setGain(airshipGain, 0.16 * g * clamp(st.animSpeed ?? 1, 0.2, 2), 0.3);
        const vx = best.x - cam.position.x, vz = best.z - cam.position.z;
        const dl = Math.hypot(vx, vz) || 1;
        setPan(airshipPan, ((vx * right.x + vz * right.z) / dl) * 0.7);
      }
    }

    // birds: schedule during daylight when it is not raining/snowing hard
    const birding = env.daylight > 0.25 && env.rain < 0.25 && env.snow < 0.45;
    if (birding) {
      birdTimer -= dt * clamp(st.animSpeed ?? 1, 0.2, 2.5);
      if (birdTimer <= 0) {
        birdTimer = 1.6 + Math.random() * 4.2;
        chirp(Math.random() * 1.3 - 0.65);
      }
      setGain(birdGain, 0.42 * clamp(env.daylight * 1.2, 0, 1) * (1 - env.rain * 2.2), 0.4);
    } else {
      setGain(birdGain, 0.0, 0.5);
    }

    // quarter-hour bells follow the world clock
    chimeCooldown -= dt;
    const q = Math.floor(env.time * 4);
    if (prevQuarter === null) prevQuarter = q;
    else if (q !== prevQuarter) {
      const jumped = Math.abs(q - prevQuarter);
      prevQuarter = q;
      // ignore giant jumps caused by dragging the time slider / tour scrubbing
      if (jumped === 1 && dt < 0.25 && chimeCooldown <= 0) {
        chimeCooldown = 2.0;
        const hour = Math.floor(env.time) % 24;
        if (q % 4 === 0) {
          const strikes = hour === 0 ? 4 : hour === 12 ? 4 : 1 + (hour % 3);
          chime(Math.min(4, strikes));
        } else chime(1);
      }
    }
  }
  function cm2(v) { return v; }

  function dispose() {
    disposed = true;
    try { ctx?.close(); } catch { /* ignore */ }
    ctx = null; started = false;
  }

  return {
    start, setVolume, setMuted, toggleMute, update, chime, dispose,
    get volume() { return volume; }, get muted() { return muted; }, get started() { return started; },
    get context() { return ctx; },
  };
}

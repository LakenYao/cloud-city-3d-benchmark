import * as THREE from 'three';
import { WATERFALL_LIP } from '../world/terrain.js';

/**
 * Spatial Procedural Web Audio Soundscape:
 * Strictly initialized on first user interaction (respecting browser autoplay policy).
 * Layers synthesized purely via Web Audio API nodes:
 * - High-altitude wind bed (filtered pink noise)
 * - Underside mechanical engine hum & rhythmic piston pulse (louder beneath island, pitch tracks engineSpeed)
 * - Cascading waterfall rushing water (spatialized to SE waterfall cliff)
 * - Weather-reactive rain patter
 * - Harmonic Aeolian wind-harp shimmer
 * - Resonant FM Bronze Clock Tower Bell striking on the hour
 * - Daytime distant songbird chirps
 */
export function createSpatialAudioSystem() {
  let ctx = null;
  let masterGain = null;
  let windGain = null;
  let windFilter = null;
  let engineGain = null;
  let engineOsc = null;
  let engineSubOsc = null;
  let engineLfo = null;
  let waterGain = null;
  let rainGain = null;
  let harpGain = null;

  let initialized = false;
  let muted = true;
  let volume = 0.65;
  let birdTimer = 2.5;

  const ENGINE_POS = new THREE.Vector3(0, -9.5, 0);
  const WATER_POS = new THREE.Vector3(WATERFALL_LIP.x, -4, WATERFALL_LIP.z);
  const HARP_POS = new THREE.Vector3(13.8, 2.5, 19.6);

  function createNoiseBuffer(audioCtx, pink = true) {
    const len = audioCtx.sampleRate * 3;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      if (pink) {
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
      } else {
        data[i] = white * 0.25;
      }
    }
    return buf;
  }

  function init() {
    if (initialized) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = muted ? 0 : volume;
    masterGain.connect(ctx.destination);

    const pinkBuf = createNoiseBuffer(ctx, true);
    const whiteBuf = createNoiseBuffer(ctx, false);

    // 1. High-Altitude Wind Bed
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = pinkBuf;
    windSrc.loop = true;
    windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 340;
    windFilter.Q.value = 1.6;
    windGain = ctx.createGain();
    windGain.gain.value = 0.25;
    windSrc.connect(windFilter).connect(windGain).connect(masterGain);
    windSrc.start();

    // 2. Underside Mechanical Engine Hum & Rhythmic Piston Pulse
    engineOsc = ctx.createOscillator();
    engineOsc.type = 'sawtooth';
    engineOsc.frequency.value = 54;
    engineSubOsc = ctx.createOscillator();
    engineSubOsc.type = 'triangle';
    engineSubOsc.frequency.value = 27;

    const engFilter = ctx.createBiquadFilter();
    engFilter.type = 'lowpass';
    engFilter.frequency.value = 165;

    const engPulseGain = ctx.createGain();
    engPulseGain.gain.value = 0.65;
    engineLfo = ctx.createOscillator();
    engineLfo.frequency.value = 2.4;
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.value = 0.28;
    engineLfo.connect(lfoDepth).connect(engPulseGain.gain);

    engineGain = ctx.createGain();
    engineGain.gain.value = 0.12;
    engineOsc.connect(engFilter);
    engineSubOsc.connect(engFilter);
    engFilter.connect(engPulseGain).connect(engineGain).connect(masterGain);
    engineOsc.start();
    engineSubOsc.start();
    engineLfo.start();

    // 3. Cascading Waterfall Rush (Spatialized to SE Waterfall)
    const waterSrc = ctx.createBufferSource();
    waterSrc.buffer = pinkBuf;
    waterSrc.loop = true;
    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = 'bandpass';
    waterFilter.frequency.value = 720;
    waterFilter.Q.value = 0.7;
    waterGain = ctx.createGain();
    waterGain.gain.value = 0.08;
    waterSrc.connect(waterFilter).connect(waterGain).connect(masterGain);
    waterSrc.start();

    // 4. Rain Patter Layer
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = whiteBuf;
    rainSrc.loop = true;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'highpass';
    rainFilter.frequency.value = 1400;
    rainGain = ctx.createGain();
    rainGain.gain.value = 0.0;
    rainSrc.connect(rainFilter).connect(rainGain).connect(masterGain);
    rainSrc.start();

    // 5. Ethereal Harmonic Aeolian Wind-Harp Chord (subtle pentatonic drone)
    harpGain = ctx.createGain();
    harpGain.gain.value = 0.0;
    harpGain.connect(masterGain);
    [293.66, 440.0, 587.33].forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = 0.025;
      osc.connect(g).connect(harpGain);
      osc.start();
    });

    initialized = true;
  }

  function unlockAndUnmute() {
    if (!initialized) init();
    if (ctx && ctx.state === 'suspended') ctx.resume();
    muted = false;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.12);
    }
  }

  function toggleMute() {
    if (!initialized) {
      unlockAndUnmute();
      return false;
    }
    muted = !muted;
    if (ctx && ctx.state === 'suspended' && !muted) ctx.resume();
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.12);
    }
    return muted;
  }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, v));
    if (!initialized && volume > 0 && !muted) init();
    if (masterGain && ctx && !muted) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.08);
    }
  }

  /**
   * Synthesizes a rich harmonic bronze Clock Tower Bell chime!
   */
  function playBellChime() {
    if (!initialized || muted || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const partials = [
      { freq: 220, amp: 0.24, decay: 4.5 },
      { freq: 440, amp: 0.18, decay: 3.8 },
      { freq: 523.25, amp: 0.11, decay: 3.0 }, // Minor third hum tone of real bronze bells
      { freq: 659.25, amp: 0.09, decay: 2.6 },
      { freq: 880, amp: 0.06, decay: 1.9 },
    ];
    for (const p of partials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(p.amp, now + 0.015);
      env.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(env).connect(masterGain);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    }
  }

  function playBirdChirp() {
    if (!initialized || muted || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const base = 2400 + Math.random() * 1100;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.35, now + 0.07);
    osc.frequency.exponentialRampToValueAtTime(base * 0.92, now + 0.15);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.028, now + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(env).connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  function update(dt, cameraPos, state, weatherMetrics, nightFactor) {
    if (!initialized || !ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;

    // Wind volume & filter resonance respond to windStrength and altitude
    const w = state.windStrength;
    const altBoost = Math.max(0.6, Math.min(1.5, (cameraPos.y + 30) / 45));
    windGain.gain.setTargetAtTime((0.10 + w * 0.22) * altBoost, now, 0.15);
    windFilter.frequency.setTargetAtTime(240 + w * 320, now, 0.15);

    // Underside Mechanical Engine Spatial Attenuation (richer as camera nears/descends beneath island!)
    const distEng = cameraPos.distanceTo(ENGINE_POS);
    const underBoost = cameraPos.y < 1 ? 1.7 : 0.75;
    const engAtten = Math.min(1.0, (22 / Math.max(8, distEng)) * underBoost);
    const engActive = Math.min(1.0, state.engineSpeed * 0.85);
    engineGain.gain.setTargetAtTime(0.28 * engAtten * engActive, now, 0.12);
    engineOsc.frequency.setTargetAtTime(38 + state.engineSpeed * 24, now, 0.12);
    engineSubOsc.frequency.setTargetAtTime(19 + state.engineSpeed * 12, now, 0.12);
    engineLfo.frequency.setTargetAtTime(0.8 + state.engineSpeed * 2.2, now, 0.12);

    // Waterfall Spatial Attenuation
    const distWater = cameraPos.distanceTo(WATER_POS);
    const waterAtten = Math.min(1.0, 26 / Math.max(8, distWater * distWater * 0.04 + 6));
    waterGain.gain.setTargetAtTime(0.26 * waterAtten, now, 0.15);

    // Rain Patter crossfade
    rainGain.gain.setTargetAtTime(weatherMetrics.rainIntensity * 0.26, now, 0.2);

    // Aeolian Wind-Harp shimmer near SE overlook / breezy skies
    const distHarp = cameraPos.distanceTo(HARP_POS);
    const harpProx = Math.min(1.0, 18 / Math.max(6, distHarp));
    harpGain.gain.setTargetAtTime(harpProx * Math.min(1.0, w * 0.65) * 0.45, now, 0.2);

    // Occasional Daytime Songbirds in Clear/Overcast Weather
    if (!muted && nightFactor < 0.45 && weatherMetrics.rainIntensity < 0.3) {
      birdTimer -= dt;
      if (birdTimer <= 0) {
        playBirdChirp();
        birdTimer = 3.2 + Math.random() * 5.5;
      }
    }
  }

  function dispose() {
    if (ctx) {
      ctx.close();
      ctx = null;
    }
  }

  return {
    toggleMute,
    unlockAndUnmute,
    setVolume,
    isMuted: () => muted,
    playBellChime,
    update,
    dispose,
  };
}

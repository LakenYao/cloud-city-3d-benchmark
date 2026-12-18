// Procedural Web Audio API spatial ambient soundscape (zero external audio files)

export function createSoundscape() {
  let ctx = null;
  let masterGain = null;
  const engineOrigin = { x: 0, y: -11, z: 0 };
  const waterOrigin = { x: -5, y: 0, z: 22 };
  let windGain = null;
  let engineGain = null;
  let engineOsc = null;
  let waterGain = null;
  let rainGain = null;
  let enabled = false;
  let volume = 0.45;

  function makeNoiseBuffer(seconds = 3) {
    const len = ctx.sampleRate * seconds;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      // Soft pink/brownish noise blend
      data[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = data[i];
      data[i] *= 2.8;
    }
    return buf;
  }

  function ensureInit() {
    if (ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = enabled ? volume : 0;
    masterGain.connect(ctx.destination);

    const noiseBuf = makeNoiseBuffer(4);

    // 1. High-altitude wind bed
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuf;
    windSrc.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 380;
    windFilter.Q.value = 0.8;
    windGain = ctx.createGain();
    windGain.gain.value = 0.14;
    windSrc.connect(windFilter).connect(windGain).connect(masterGain);
    windSrc.start();

    // 2. Underside Aetherial Engine resonant hum
    engineOsc = ctx.createOscillator();
    engineOsc.type = 'sawtooth';
    engineOsc.frequency.value = 48;
    const engFilter = ctx.createBiquadFilter();
    engFilter.type = 'lowpass';
    engFilter.frequency.value = 115;
    engineGain = ctx.createGain();
    engineGain.gain.value = 0.08;
    engineOsc.connect(engFilter).connect(engineGain).connect(masterGain);
    engineOsc.start();

    // 3. Flowing waterfall ambient rush
    const waterSrc = ctx.createBufferSource();
    waterSrc.buffer = noiseBuf;
    waterSrc.loop = true;
    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = 'highpass';
    waterFilter.frequency.value = 520;
    waterGain = ctx.createGain();
    waterGain.gain.value = 0.05;
    waterSrc.connect(waterFilter).connect(waterGain).connect(masterGain);
    waterSrc.start();

    // 4. Rain patter layer
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = noiseBuf;
    rainSrc.loop = true;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'highpass';
    rainFilter.frequency.value = 1400;
    rainGain = ctx.createGain();
    rainGain.gain.value = 0.0;
    rainSrc.connect(rainFilter).connect(rainGain).connect(masterGain);
    rainSrc.start();
  }

  function setEnabled(on) {
    enabled = on;
    if (on) {
      ensureInit();
      if (ctx && ctx.state === 'suspended') ctx.resume();
    }
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(enabled ? volume : 0, ctx.currentTime, 0.12);
    }
  }

  function setVolume(v) {
    volume = v;
    if (masterGain && ctx && enabled) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.08);
    }
  }

  function playBellChime() {
    ensureInit();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    // Harmonic bronze bell partials
    [220, 440, 523.25, 659.25, 880].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      const amp = 0.16 / (idx + 1);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(amp, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 4.2 - idx * 0.45);
      osc.connect(g).connect(masterGain || ctx.destination);
      osc.start(now);
      osc.stop(now + 4.4);
    });
  }

  function update(cameraPos, state) {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;

    // Spatial distance attenuation relative to underside engine & waterfall
    const dxE = cameraPos.x - engineOrigin.x;
    const dyE = cameraPos.y - engineOrigin.y;
    const dzE = cameraPos.z - engineOrigin.z;
    const distEngine = Math.hypot(dxE, dyE, dzE);
    const engProx = Math.max(0.08, Math.min(1, 34 / Math.max(10, distEngine)));
    engineGain.gain.setTargetAtTime(engProx * 0.18 * (0.3 + state.engineSpeed * 0.6), now, 0.2);
    engineOsc.frequency.setTargetAtTime(38 + state.engineSpeed * 22, now, 0.2);

    const distWater = Math.hypot(cameraPos.x - waterOrigin.x, cameraPos.y - waterOrigin.y, cameraPos.z - waterOrigin.z);
    const waterProx = Math.max(0.05, Math.min(1, 24 / Math.max(8, distWater)));
    waterGain.gain.setTargetAtTime(waterProx * 0.11, now, 0.2);

    windGain.gain.setTargetAtTime(0.06 + state.windStrength * 0.14, now, 0.25);
    rainGain.gain.setTargetAtTime(state.weatherWeights.rain * 0.24, now, 0.25);
  }

  function dispose() {
    if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
    }
  }

  return { setEnabled, setVolume, playBellChime, update, dispose };
}

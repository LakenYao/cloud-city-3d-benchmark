import { V, R, clamp } from './atelier.js';
export function sound() {
  let ctx,
    master,
    nodes = {},
    prev = -1,
    birdTime = 0;
  function init() {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    let buf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    let d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = 2 * Math.random() - 1;
    function layer(id, wave, f, pos) {
      let signal,
        filter = ctx.createBiquadFilter(),
        gain = ctx.createGain(),
        pan = ctx.createStereoPanner();
      if (wave === 'noise') {
        signal = ctx.createBufferSource();
        signal.buffer = buf;
        signal.loop = true;
        filter.type = 'bandpass';
        filter.frequency.value = f;
        filter.Q.value = 0.74;
      } else {
        signal = ctx.createOscillator();
        signal.type = wave;
        signal.frequency.value = f;
        filter.frequency.value = 347;
      }
      signal.connect(filter).connect(gain).connect(pan).connect(master);
      gain.gain.value = 0;
      signal.start();
      nodes[id] = { gain, filter, pan, signal, pos };
    }
    layer('wind', 'noise', 358);
    layer('water', 'noise', 2950, V(-4, 0, 10));
    layer('rain', 'noise', 7300);
    layer('motor', 'triangle', 54, V(0, -4, 6));
    layer('rotor', 'sine', 81, V(0, -5, 2));
    layer('ship', 'triangle', 93, V());
  }
  function ping(f, vol, len, delay = 0, end = f) {
    let sig = ctx.createOscillator(),
      a = ctx.createGain(),
      t = ctx.currentTime + delay;
    sig.frequency.setValueAtTime(f, t);
    sig.frequency.exponentialRampToValueAtTime(end, t + len);
    a.gain.setValueAtTime(0.00001, t);
    a.gain.linearRampToValueAtTime(vol, t + 0.012);
    a.gain.exponentialRampToValueAtTime(0.00001, t + len);
    sig.connect(a).connect(master);
    sig.start(t);
    sig.stop(t + len + 0.02);
  }
  function bell() {
    if (!ctx) return;
    [392, 523.25, 784, 1178, 1562].forEach((f, j) => ping(f, 0.087 / (j + 1), 3.45 - j * 0.44, j * 0.037));
  }
  function set(vol) {
    if (!ctx && vol) init();
    if (!ctx) return;
    ctx.resume();
    master.gain.setTargetAtTime(vol, ctx.currentTime, 0.067);
  }
  function update(o, c, ship) {
    if (!ctx || !o.volume) return;
    let right = V(1, 0, 0).applyQuaternion(c.quaternion);
    nodes.ship.pos.copy(ship.position);
    let v = {
      wind: 0.126 * o.wind * (1 + 0.13 * Math.sin(o.t)),
      rain: 0.227 * o.rain,
      water: 0.233,
      motor: 0.085 * o.motor,
      rotor: 0.047 * o.motor,
      ship: 0.053,
    };
    for (let [id, l] of Object.entries(nodes)) {
      let amp = v[id];
      if (l.pos) {
        let ray = l.pos.clone().sub(c.position);
        amp *= 12 / (10 + ray.length());
        l.pan.pan.setTargetAtTime(ray.normalize().dot(right), ctx.currentTime, 0.17);
      }
      l.gain.gain.setTargetAtTime(amp, ctx.currentTime, 0.21);
    }
    nodes.motor.signal.frequency.setTargetAtTime(
      41 + o.motor * 21 + Math.sin(o.eng * 6) * 1.56,
      ctx.currentTime,
      0.08,
    );
    if (prev !== Math.floor(o.hour)) {
      if (prev >= 0) bell();
      prev = Math.floor(o.hour);
    }
    if (ctx.currentTime > birdTime && !o.rain && o.night < 0.35) {
      birdTime = ctx.currentTime + 4 + Math.random() * 7;
      ping(1590, 0.018, 0.235, 0, 3100);
      ping(2160, 0.012, 0.157, 0.211, 1670);
    }
  }
  return { set, bell, update, close: () => ctx?.close() };
}

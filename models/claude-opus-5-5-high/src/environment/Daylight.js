import * as THREE from 'three';
import { clamp, lerp, smoothstep, mod } from '../core/math.js';

const C = (h) => new THREE.Color(h);
/** Hand-tuned sky palette. Colours are interpolated in linear light. */
const K = [
  // hour, zenith, mid, horizon, glow, sun colour, sun power, cloud lit, cloud ambient, cloud deep, exposure, env
  [0.0, '#060c1e', '#0c1730', '#1c2b49', '#33456e', '#9db9ff', 0.0, '#6f86b8', '#1a2746', '#0c1428', 1.75, 0.9],
  [4.6, '#081026', '#12203f', '#2b3555', '#4a4a70', '#9db9ff', 0.0, '#6c7fae', '#1d2a4a', '#0e172d', 1.7, 0.9],
  [5.5, '#17295a', '#465a8c', '#cf8f86', '#ff9a73', '#ff8a5a', 0.25, '#e8a99c', '#5a6390', '#2b3358', 1.4, 1.0],
  [6.5, '#2f5591', '#8aa0c6', '#ffc596', '#ff9f58', '#ff9a56', 2.5, '#ffc59a', '#8d92b8', '#545e8a', 1.12, 1.0],
  [8.2, '#2a66ae', '#7db0dd', '#ecdfca', '#ffdca6', '#ffdcb0', 4.0, '#fff0dc', '#a9bfdc', '#6f8bb4', 1.0, 1.0],
  [12.0, '#1f5fb0', '#66a6df', '#cbe1ee', '#fff3da', '#fff3e2', 4.7, '#ffffff', '#b4cbe4', '#7a99c2', 0.94, 1.0],
  [15.4, '#2765ad', '#76acd8', '#e4dfcd', '#ffe6b8', '#ffe6c2', 4.3, '#fff6e4', '#b0c2da', '#7690b8', 0.97, 1.0],
  [17.2, '#35639f', '#94aec4', '#ffd7a3', '#ffb862', '#ffb873', 3.9, '#ffdcae', '#a2a6c2', '#656f98', 1.05, 1.0],
  [18.3, '#37508c', '#a5869f', '#ff9d66', '#ff7a40', '#ff8143', 2.3, '#ffab7a', '#8a7fa3', '#4d4f7c', 1.18, 1.0],
  [19.1, '#1c3468', '#56659a', '#d58f8f', '#e57f6c', '#ff7a4a', 0.15, '#c08f9f', '#4f5a8a', '#2a3360', 1.4, 1.0],
  [20.1, '#0c1b40', '#1d3364', '#475a8c', '#6d6f9c', '#9db9ff', 0.0, '#7c90c0', '#24345c', '#111c3a', 1.65, 0.95],
  [22.0, '#060d20', '#0d1933', '#1f2f50', '#36486f', '#9db9ff', 0.0, '#6f86b8', '#1b2848', '#0c152a', 1.75, 0.9],
].map((r) => ({ h: r[0], zenith: C(r[1]), mid: C(r[2]), horizon: C(r[3]), glow: C(r[4]), sun: C(r[5]), power: r[6], lit: C(r[7]), amb: C(r[8]), deep: C(r[9]), exposure: r[10], env: r[11] }));
K.push({ ...K[0], h: 24 });

export const STAGES = [
  [0, 'Midnight'], [1.2, 'Moonlit night'], [4.6, 'Early dawn'], [6, 'Golden sunrise'], [7.6, 'Bright morning'], [11, 'Midday'], [14, 'Late afternoon'],
  [16.4, 'Golden hour'], [17.9, 'Sunset'], [18.9, 'Blue hour'], [20.2, 'Moonlit night'], [23.4, 'Midnight'],
];
export const stageName = (h) => { let n = STAGES[0][1]; for (const [t, s] of STAGES) if (h >= t) n = s; return n; };

// The sun rises behind the island (as seen from the hero camera) and sets to its front left.
const EAST = new THREE.Vector3(0.8, 0, -0.6);
const UP = new THREE.Vector3(0.28, 0.87, 0.42).normalize();

/** Evaluates sun, moon, sky palette and lighting for any hour. Pure function of (hour, weather). */
export class Daylight {
  constructor() {
    this.sun = new THREE.Vector3();
    this.moon = new THREE.Vector3();
    this.light = new THREE.Vector3();
    this.c = {};
    for (const k of ['zenith', 'mid', 'horizon', 'glow', 'sun', 'lit', 'amb', 'deep']) this.c[k] = new THREE.Color();
    this.lightColor = new THREE.Color();
  }
  static sunAt(h, out) {
    const a = ((h - 6.0) / 12.6) * Math.PI; // sunrise 06:00, sunset 18:36
    const night = h < 6 || h > 18.6;
    const b = night ? Math.PI + ((mod(h - 18.6, 24)) / 11.4) * Math.PI : a;
    return out.copy(EAST).multiplyScalar(Math.cos(b)).addScaledVector(UP, Math.sin(b)).normalize();
  }
  evaluate(hour, weather, ambience = 1) {
    const h = mod(hour, 24);
    let i = 0;
    while (i < K.length - 2 && K[i + 1].h <= h) i++;
    const A = K[i], B = K[i + 1], t = smoothstep(0, 1, (h - A.h) / (B.h - A.h));
    const c = this.c;
    for (const k in c) c[k].copy(A[k]).lerp(B[k], t);
    let power = lerp(A.power, B.power, t);
    this.exposure = lerp(A.exposure, B.exposure, t);
    this.env = lerp(A.env, B.env, t) * ambience;

    Daylight.sunAt(h, this.sun);
    this.moon.copy(this.sun).negate().add(new THREE.Vector3(-0.25, 0.16, -0.3)).normalize();
    const up = this.sun.y;
    this.night = smoothstep(0.13, -0.1, up);
    this.stars = smoothstep(-0.06, -0.28, up);

    // Weather: overcast greys the palette, flattens the sun and lifts shadow detail.
    const o = weather.overcast, grey = new THREE.Color();
    const toGrey = (col, amt, tint, gain = 1) => { const l = col.r * 0.2126 + col.g * 0.7152 + col.b * 0.0722; grey.setRGB(l * tint[0] * gain, l * tint[1] * gain, l * tint[2] * gain); col.lerp(grey, amt); };
    const cool = [0.92, 1.0, 1.1], snow = weather.snow;
    toGrey(c.zenith, 0.86 * o, cool, lerp(1.7, 2.3, snow)); toGrey(c.mid, 0.86 * o, cool, lerp(0.95, 1.2, snow)); toGrey(c.horizon, 0.8 * o, cool, lerp(0.72, 1.0, snow));
    toGrey(c.glow, 0.85 * o, cool, 0.5); toGrey(c.lit, 0.75 * o, cool, 0.62); toGrey(c.amb, 0.6 * o, cool, 0.9); toGrey(c.deep, 0.5 * o, cool, 0.85);
    power *= 1 - 0.88 * o;

    const sunFade = smoothstep(-0.02, 0.07, up);
    const moonUp = smoothstep(0.02, 0.2, this.moon.y) * smoothstep(0.02, -0.1, up);
    if (power * sunFade > 0.001 || up > 0) {
      this.light.copy(this.sun);
      this.light.y = Math.max(this.light.y, 0.045);
      this.light.normalize();
      this.lightColor.copy(c.sun);
      this.lightPower = power * sunFade;
    } else {
      this.light.copy(this.moon);
      this.lightColor.set('#8fb0ff');
      this.lightPower = 0.62 * moonUp * (1 - 0.8 * o);
    }
    this.lightPower *= lerp(0.6, 1, clamp(ambience)) * (ambience > 1 ? ambience : 1);
    this.fog = 1 + weather.mist * 5.5;
    return this;
  }
}

const WEATHER = {
  clear: { overcast: 0, rain: 0, snow: 0, mist: 0.0, coverage: 0.42, wind: 1 },
  overcast: { overcast: 0.82, rain: 0, snow: 0, mist: 0.16, coverage: 0.86, wind: 1.15 },
  rain: { overcast: 1, rain: 1, snow: 0, mist: 0.62, coverage: 1, wind: 1.5 },
  snow: { overcast: 0.8, rain: 0, snow: 1, mist: 0.42, coverage: 0.9, wind: 0.75 },
};

/** Weather blends every property separately, so fronts arrive in a believable order. */
export class Weather {
  constructor() {
    this.kind = 'clear';
    Object.assign(this, WEATHER.clear);
    this.wet = 0; // water on surfaces, outlives the rain
    this.cover = 0; // settled snow
    this.reservoir = 0.7; // cistern level 0..1, filled by rain and drained by the city
  }
  set(kind) { if (WEATHER[kind]) this.kind = kind; }
  jump(kind) {
    this.set(kind);
    Object.assign(this, WEATHER[kind]);
    this.wet = this.rain;
    this.cover = this.snow;
  }
  step(dt) {
    const g = WEATHER[this.kind];
    const go = (k, tau) => { this[k] += (g[k] - this[k]) * (1 - Math.exp(-dt / tau)); };
    go('coverage', 3.2); go('overcast', 4.0); go('wind', 4.5); go('mist', 6);
    // Rain and snow only start once the clouds have closed in.
    const ready = smoothstep(0.45, 0.78, this.overcast);
    this.rain += (g.rain * ready - this.rain) * (1 - Math.exp(-dt / 3.5));
    this.snow += (g.snow * ready - this.snow) * (1 - Math.exp(-dt / 3.5));
    this.wet += (Math.min(1, this.rain * 1.4) - this.wet) * (1 - Math.exp(-dt / (this.rain > 0.2 ? 5 : 16)));
    this.cover += (Math.min(1, this.snow * 1.3) - this.cover) * (1 - Math.exp(-dt / (this.snow > 0.2 ? 11 : 9)));
    const inflow = this.rain * 0.012 + this.cover * (1 - this.snow) * 0.01, demand = 0.0022 * (0.4 + this.reservoir);
    this.reservoir = clamp(this.reservoir + (inflow - demand + (0.45 - this.reservoir) * 0.0006) * dt, 0.06, 1);
    return this;
  }
}

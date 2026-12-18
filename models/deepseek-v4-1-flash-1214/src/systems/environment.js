// Single source of truth for time-of-day, weather and atmosphere state.
// Everything is derived from a continuous hour value and smoothly blended weather.
import * as THREE from 'three';
import { clamp, lerp, smoothstep, damp, TAU } from '../core/utils.js';

const DEG2RAD = Math.PI / 180;

const TIME_KEYS = [
  { t: 0.0, zenith: '#050a1c', horizon: '#111c3c', below: '#060a18', sun: '#b7ccff', sunI: 0.0, ambSky: '#21345f', ambGround: '#0b1120', fog: '#0b1326', exposure: 1.02, waterDeep: '#04131c', waterShallow: '#0e2c3a' },
  { t: 4.4, zenith: '#0a1230', horizon: '#272c56', below: '#0c1128', sun: '#ff9c6b', sunI: 0.1, ambSky: '#2c3866', ambGround: '#12141f', fog: '#1c2340', exposure: 1.02, waterDeep: '#061724', waterShallow: '#10303f' },
  { t: 5.8, zenith: '#1c3872', horizon: '#e8825f', below: '#2a2b50', sun: '#ff9e68', sunI: 0.6, ambSky: '#5c6ea6', ambGround: '#38323d', fog: '#8d707e', exposure: 1.02, waterDeep: '#08243a', waterShallow: '#24526c' },
  { t: 6.8, zenith: '#33619f', horizon: '#ffb072', below: '#65618c', sun: '#ffb26a', sunI: 2.1, ambSky: '#8b9fce', ambGround: '#5c514d', fog: '#d5a384', exposure: 1.0, waterDeep: '#0a3148', waterShallow: '#2c6478' },
  { t: 8.4, zenith: '#2e72bb', horizon: '#f0c896', below: '#8fa6c2', sun: '#ffddb0', sunI: 2.75, ambSky: '#a2c2ea', ambGround: '#7c7761', fog: '#cfc4b8', exposure: 0.95, waterDeep: '#0a3a4e', waterShallow: '#2f7188' },
  { t: 12.5, zenith: '#1c5db7', horizon: '#a2cdf0', below: '#89b3d6', sun: '#fff3dd', sunI: 3.15, ambSky: '#a8ccf4', ambGround: '#8f9078', fog: '#b4d4ea', exposure: 0.9, waterDeep: '#083a54', waterShallow: '#3183a0' },
  { t: 16.2, zenith: '#2464b2', horizon: '#e6cfae', below: '#88a4c8', sun: '#ffe7c2', sunI: 2.95, ambSky: '#9fc2ec', ambGround: '#8b8b72', fog: '#c8d2da', exposure: 0.92, waterDeep: '#0a3a52', waterShallow: '#2f7890' },
  { t: 18.2, zenith: '#1d3c7c', horizon: '#ffa85c', below: '#4c5a92', sun: '#ffb45f', sunI: 2.85, ambSky: '#8a9bd0', ambGround: '#7f6a58', fog: '#d79f78', exposure: 0.93, waterDeep: '#0a3248', waterShallow: '#306c82' },
  { t: 19.2, zenith: '#1e2c66', horizon: '#ff7d52', below: '#3d3566', sun: '#ff8a52', sunI: 1.9, ambSky: '#7276ad', ambGround: '#554759', fog: '#b87e7c', exposure: 1.03, waterDeep: '#092a42', waterShallow: '#36587a' },
  { t: 19.9, zenith: '#101a48', horizon: '#5c5494', below: '#201f40', sun: '#ff8068', sunI: 0.5, ambSky: '#3f4b85', ambGround: '#232236', fog: '#444676', exposure: 1.06, waterDeep: '#071d32', waterShallow: '#224266' },
  { t: 20.8, zenith: '#060d24', horizon: '#19264e', below: '#0a0f22', sun: '#c0b9ff', sunI: 0.0, ambSky: '#253564', ambGround: '#101424', fog: '#131a34', exposure: 1.05, waterDeep: '#051421', waterShallow: '#0e2c40' },
  { t: 24.0, zenith: '#050a1c', horizon: '#111c3c', below: '#060a18', sun: '#b7ccff', sunI: 0.0, ambSky: '#21345f', ambGround: '#0b1120', fog: '#0b1326', exposure: 1.02, waterDeep: '#04131c', waterShallow: '#0e2c3a' },
];
const _cache = new Map();
function kc(hex) { let c = _cache.get(hex); if (!c) { c = new THREE.Color(hex); _cache.set(hex, c); } return c; }
const KEYS = TIME_KEYS.map((k) => ({
  ...k,
  zenith: kc(k.zenith), horizon: kc(k.horizon), below: kc(k.below), sun: kc(k.sun),
  ambSky: kc(k.ambSky), ambGround: kc(k.ambGround), fog: kc(k.fog),
  waterDeep: kc(k.waterDeep), waterShallow: kc(k.waterShallow),
}));

const WEATHER = {
  clear: { cloud: 0.2, rain: 0, snow: 0, fog: 0.00035, sunMul: 1.0, ambMul: 1.0, windMul: 0.75, skyTint: '#ffffff', fogTint: '#ffffff' },
  overcast: { cloud: 0.84, rain: 0, snow: 0, fog: 0.0022, sunMul: 0.34, ambMul: 1.04, windMul: 1.15, skyTint: '#9aa7b8', fogTint: '#b7c2cf', tintAmt: 0.62 },
  rain: { cloud: 1.0, rain: 1.0, snow: 0, fog: 0.0044, sunMul: 0.17, ambMul: 0.82, windMul: 1.4, skyTint: '#5f6f82', fogTint: '#8c9aa8', tintAmt: 0.8 },
  snow: { cloud: 0.9, rain: 0, snow: 1.0, fog: 0.0048, sunMul: 0.42, ambMul: 1.28, windMul: 0.95, skyTint: '#b3c2d4', fogTint: '#e6ecf2', tintAmt: 0.72 },
};

const GREY_SKY = new THREE.Color('#8c98a7');
const GREY_FOG = new THREE.Color('#c3ccd4');
const SNOW_SKY = new THREE.Color('#aebac8');

function sampleTime(t) {
  t = ((t % 24) + 24) % 24;
  let a = KEYS[0], b = KEYS[KEYS.length - 1];
  for (let i = 0; i < KEYS.length - 1; i++) {
    if (t >= KEYS[i].t && t <= KEYS[i + 1].t) { a = KEYS[i]; b = KEYS[i + 1]; break; }
  }
  const s = smoothstep(a.t, b.t, t);
  return { a, b, s };
}

export function createEnvironment() {
  const env = {
    time: 17.4, // hours
    weather: 'clear',
    windLevel: 0.55, // user slider 0..1
    season: 0,
    // astro
    sunDir: new THREE.Vector3(), moonDir: new THREE.Vector3(),
    lightDir: new THREE.Vector3(0.5, 0.5, 0.4), lightColor: new THREE.Color(1, 0.9, 0.75), lightIntensity: 2.6,
    moonColor: new THREE.Color('#9fb9ff'),
    ambientSky: new THREE.Color('#aab6d6'), ambientGround: new THREE.Color('#7d6a55'), ambientIntensity: 0.95,
    fogColor: new THREE.Color('#e8c4a0'), fogDensity: 0.0011,
    skyZenith: new THREE.Color('#3b63a1'), skyHorizon: new THREE.Color('#ffc282'), skyBelow: new THREE.Color('#a98a7c'),
    sunColor: new THREE.Color('#ffb969'), sunsetColor: new THREE.Color('#ff8a50'),
    sunVisual: new THREE.Color('#fff0d0'),
    waterDeep: new THREE.Color('#0c3448'), waterShallow: new THREE.Color('#346e82'),
    exposure: 0.99,
    night: 0, daylight: 1, golden: 0.2, stars: 0,
    // weather (smoothed)
    cloudCover: 0.2, rain: 0, snow: 0, fogAmount: 0.00035, wetness: 0, snowCover: 0,
    wind: 0.45, cloudSpeed: 1.0, storm: 0,
    // targets
    wTargets: WEATHER.clear,
    wCur: { cloud: 0.2, rain: 0, snow: 0, fog: 0.00035, sunMul: 1, ambMul: 1, windMul: 0.75 },
    sunsetAmount: 0,
    frameEvents: { hourChanged: false },
  };

  env.setWeather = (name) => {
    if (WEATHER[name]) env.wTargets = WEATHER[name];
  };

  // base fog density from clear sky + weather haze
  const baseFog = 0.00055;

  env.update = (dt, timeOverride = null) => {
    if (timeOverride !== null) env.time = timeOverride;
    const t = env.time;
    const { a, b, s } = sampleTime(t);

    // Smoothed weather parameters
    const tg = env.wTargets, wc = env.wCur;
    wc.cloud = damp(wc.cloud, tg.cloud, 0.55, dt);
    wc.rain = damp(wc.rain, tg.rain, 0.7, dt);
    wc.snow = damp(wc.snow, tg.snow, 0.5, dt);
    wc.fog = damp(wc.fog, tg.fog, 0.5, dt);
    wc.sunMul = damp(wc.sunMul, tg.sunMul, 0.55, dt);
    wc.ambMul = damp(wc.ambMul, tg.ambMul, 0.55, dt);
    wc.windMul = damp(wc.windMul, tg.windMul, 0.6, dt);

    env.cloudCover = wc.cloud;
    env.rain = clamp(wc.rain, 0, 1);
    env.snow = clamp(wc.snow, 0, 1);
    env.fogAmount = wc.fog;
    env.wetness = damp(env.wetness, clamp(env.rain * 1.0 + env.cloudCover * 0.18, 0, 1), 0.55, dt);
    const snowTarget = env.snow > 0.15 ? clamp(env.snow, 0, 1) : 0;
    env.snowCover = damp(env.snowCover, snowTarget, snowTarget > env.snowCover ? 0.22 : 0.12, dt);
    env.storm = clamp((wc.cloud - 0.5) / 0.5, 0, 1) * clamp(1.15 - a.sunI * 0.25, 0.55, 1);

    // Solar geometry
    const dayAngle = ((t - 6) / 12) * Math.PI; // 0 at 6h, PI at 18h
    const az = Math.PI * (t - 6) / 12; // east (+X) -> south (+Z) -> west (-X)
    const elev = Math.sin(dayAngle) * 62 * DEG2RAD;
    env.sunDir.set(Math.cos(elev) * Math.cos(az), Math.sin(elev), Math.cos(elev) * Math.sin(az)).normalize();
    const dayM = Math.sin(dayAngle);
    // moon opposite the sun, visible through the night
    const elevM = (-dayM * 54) * DEG2RAD;
    env.moonDir.set(Math.cos(elevM) * Math.cos(az + Math.PI), Math.sin(elevM), Math.cos(elevM) * Math.sin(az + Math.PI)).normalize();

    const sunY = env.sunDir.y;
    env.daylight = smoothstep(-0.12, 0.1, sunY);
    env.night = 1 - smoothstep(-0.14, 0.06, sunY);
    env.stars = smoothstep(-0.02, -0.2, sunY) * (1 - env.cloudCover * 0.85);
    env.golden = Math.exp(-Math.pow(sunY / 0.24, 2)) * smoothstep(-0.1, 0.05, sunY);
    // dusk factor for lights coming on
    env.lamp = 1 - smoothstep(-0.06, 0.14, sunY);
    env.windowGlow = 1 - smoothstep(0.0, 0.24, sunY);

    // Interpolated sky palette
    env.skyZenith.lerpColors(a.zenith, b.zenith, s);
    env.skyHorizon.lerpColors(a.horizon, b.horizon, s);
    env.skyBelow.lerpColors(a.below, b.below, s);
    env.sunColor.lerpColors(a.sun, b.sun, s);
    env.ambientSky.lerpColors(a.ambSky, b.ambSky, s);
    env.ambientGround.lerpColors(a.ambGround, b.ambGround, s);
    env.fogColor.lerpColors(a.fog, b.fog, s);
    env.waterDeep.lerpColors(a.waterDeep, b.waterDeep, s);
    env.waterShallow.lerpColors(a.waterShallow, b.waterShallow, s);
    const sunI = lerp(a.sunI, b.sunI, s);
    const exposureBase = lerp(a.exposure, b.exposure, s);

    // Weather tint on the sky / fog
    const tintAmt = (tg.tintAmt ?? 0) * clamp(env.cloudCover, 0, 1);
    const tintSky = new THREE.Color(tg.skyTint || '#ffffff');
    // darken grey at night, lighten snow
    const nightMul = lerp(1.0, 0.16, env.night);
    const skyTint = tintSky.clone().multiplyScalar(nightMul * (0.75 + 0.25 * env.daylight));
    env.skyZenith.lerp(skyTint, tintAmt * 0.8);
    env.skyHorizon.lerp(skyTint.clone().lerp(new THREE.Color('#e8eef5'), 0.25 * env.snow).multiplyScalar(lerp(1.0, 0.22, env.night)), tintAmt * 0.85);
    const fogTint = new THREE.Color(tg.fogTint || '#ffffff').multiplyScalar(lerp(1.0, 0.22, env.night));
    env.fogColor.lerp(fogTint, tintAmt * 0.8);
    env.sunsetColor.copy(env.skyHorizon).lerp(new THREE.Color('#ff8a4a'), 0.55 * env.golden);

    // Lighting: sun by day, moon by night, with smooth hand-over near horizon
    const sunUp = smoothstep(-0.03, 0.1, sunY);
    const sunIntensity = sunI * env.daylight * wc.sunMul;
    const moonIntensity = 0.62 * env.night * (1 - env.cloudCover * 0.78) * lerp(0.7, 1.0, smoothstep(0.1, 0.5, env.moonDir.y));
    if (sunUp > 0.02 || moonIntensity < 0.02) {
      env.lightDir.copy(env.sunDir);
      env.lightColor.copy(env.sunColor);
      env.lightIntensity = sunIntensity + moonIntensity * 0.3;
      if (sunUp <= 0.02) { env.lightDir.copy(env.moonDir); env.lightColor.copy(env.moonColor); env.lightIntensity = moonIntensity; }
    } else if (moonIntensity > sunIntensity) {
      env.lightDir.copy(env.moonDir);
      env.lightColor.copy(env.moonColor);
      env.lightIntensity = moonIntensity;
    } else {
      env.lightDir.copy(env.sunDir);
      env.lightColor.copy(env.sunColor);
      env.lightIntensity = sunIntensity;
    }
    // ambient
    env.ambientIntensity = (0.34 + 0.62 * env.daylight) * wc.ambMul * (1 + env.snow * 0.22) * (1 - env.cloudCover * 0.1);
    env.ambientSky.multiplyScalar(lerp(0.72, 1.0, env.daylight));
    env.sunVisual.copy(env.sunColor).lerp(new THREE.Color('#fff6e6'), 0.6 - env.golden * 0.35);

    // Fog density
    env.fogDensity = baseFog + env.fogAmount + env.night * 0.0004 + env.snow * 0.0012;
    // baseFog computed below — hoisted var workaround
    env.golden = clamp(env.golden, 0, 1);
    env.sunsetAmount = clamp(env.golden * 0.95 + smoothstep(0.25, 0.0, sunY) * env.daylight * 0.3, 0, 1);

    // Exposure follows time, compensating weather dimming slightly
    env.exposure = exposureBase * (1 + env.storm * 0.05 + env.snow * 0.06 - env.night * 0.02);

    // Wind: base slider scaled by weather, with slow gusting
    const gust = 0.9 + 0.1 * Math.sin(env.time * 7.3) + 0.05 * Math.sin(env.time * 17.1);
    env.wind = clamp((0.18 + env.windLevel * 0.95) * wc.windMul * gust, 0.05, 2.2);
    env.cloudSpeed = 0.55 + env.wind * 1.15;
    return env;
  };
  env.update(0);
  return env;
}

// Convenience: weather descriptor list for UI
export const WEATHER_LIST = [
  { id: 'clear', label: 'Clear Skies', icon: '☀' },
  { id: 'overcast', label: 'Overcast', icon: '☁' },
  { id: 'rain', label: 'Rain & Mist', icon: '☂' },
  { id: 'snow', label: 'Snowfall', icon: '❄' },
];

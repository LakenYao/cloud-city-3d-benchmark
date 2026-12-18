import * as THREE from 'three';
import { smoothstep, clamp } from '../core/rng.js';

const skyVertex = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const skyFragment = /* glsl */ `
  uniform vec3 uTopColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uBottomColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uNightFactor;
  uniform float uOvercast;
  uniform float uTime;
  varying vec3 vWorldDir;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float h = dir.y;

    vec3 col;
    if (h >= 0.0) {
      float t1 = smoothstep(0.0, 0.28, h);
      float t2 = smoothstep(0.22, 0.85, h);
      col = mix(uHorizonColor, uMidColor, t1);
      col = mix(col, uTopColor, t2);
    } else {
      float b = smoothstep(0.0, -0.45, h);
      col = mix(uHorizonColor, uBottomColor, b);
    }

    // Mie solar glow & crisp sun disc
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    float sunGlow = pow(sunDot, 10.0) * 0.38 * (1.0 - uOvercast * 0.75);
    float sunHalo = pow(sunDot, 120.0) * 0.65 * (1.0 - uOvercast * 0.85);
    float sunDisc = smoothstep(0.9985, 0.9994, sunDot) * (1.0 - uNightFactor * 0.95) * (1.0 - uOvercast * 0.9);
    col += uSunColor * (sunGlow + sunHalo + sunDisc * 1.45);

    // Subtle night moon glow opposite the sun
    vec3 moonDir = -normalize(uSunDir);
    float moonDot = max(dot(dir, moonDir), 0.0);
    float moonDisc = smoothstep(0.9988, 0.9995, moonDot) * uNightFactor * (1.0 - uOvercast * 0.85);
    float moonHalo = pow(moonDot, 22.0) * 0.22 * uNightFactor;
    col += vec3(0.76, 0.86, 1.0) * (moonDisc * 1.3 + moonHalo);

    // Crisp twinkling pinpoint stars above horizon at night
    if (uNightFactor > 0.05 && h > 0.02) {
      vec3 sp = dir * 135.0;
      vec3 cell = floor(sp);
      vec3 f = fract(sp) - 0.5;
      float st = hash(cell);
      if (st > 0.992) {
        vec3 offset = vec3(hash(cell + 1.3), hash(cell + 2.7), hash(cell + 4.1)) - 0.5;
        float d = length(f - offset * 0.45);
        float star = smoothstep(0.16, 0.01, d);
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.4 + st * 900.0);
        col += vec3(0.95, 0.97, 1.0) * star * twinkle * uNightFactor * smoothstep(0.02, 0.25, h) * (1.0 - uOvercast * 0.9);
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createSkySystem() {
  const uniforms = {
    uTopColor: { value: new THREE.Color('#2d5fa3') },
    uMidColor: { value: new THREE.Color('#6ca4d9') },
    uHorizonColor: { value: new THREE.Color('#f6d2a4') },
    uBottomColor: { value: new THREE.Color('#c8c4cf') },
    uSunDir: { value: new THREE.Vector3(0.7, 0.3, 0.5).normalize() },
    uSunColor: { value: new THREE.Color('#ffd08a') },
    uNightFactor: { value: 0.0 },
    uOvercast: { value: 0.0 },
    uTime: { value: 0.0 }
  };

  const geo = new THREE.SphereGeometry(340, 40, 24);
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: skyVertex,
    fragmentShader: skyFragment,
    side: THREE.BackSide,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'SkyDome';

  // Color keyframe palette spanning the full 24-hour cycle
  const keyframes = [
    { h: 0.0,  top: '#081124', mid: '#122240', hor: '#1d3254', bot: '#0c1629', sun: '#9cb8e8' },
    { h: 4.5,  top: '#0e1b38', mid: '#263a62', hor: '#4a5178', bot: '#1e2742', sun: '#b8a8d9' },
    { h: 6.0,  top: '#24477d', mid: '#6e7da8', hor: '#f5a578', bot: '#8c7e91', sun: '#ffbc7d' },
    { h: 7.5,  top: '#2e6cb5', mid: '#6ea7dc', hor: '#f9d4a6', bot: '#b8cadb', sun: '#ffe3b2' },
    { h: 12.0, top: '#2466b8', mid: '#60a6e6', hor: '#d9ecfa', bot: '#bcd4e8', sun: '#fff6e0' },
    { h: 15.8, top: '#2c68b2', mid: '#71a8dc', hor: '#f3d8b8', bot: '#c5cdd9', sun: '#ffe6bd' },
    { h: 17.2, top: '#284d8a', mid: '#8088b5', hor: '#f7b279', bot: '#a8969e', sun: '#ffbe70' },
    { h: 18.6, top: '#1d2d5c', mid: '#6b4c70', hor: '#f0875b', bot: '#5c4b61', sun: '#ff965a' },
    { h: 20.0, top: '#0e1938', mid: '#1e2f59', hor: '#3c4c7a', bot: '#1a253d', sun: '#9cb5e6' },
    { h: 24.0, top: '#081124', mid: '#122240', hor: '#1d3254', bot: '#0c1629', sun: '#9cb8e8' }
  ];

  const cTop = new THREE.Color();
  const cMid = new THREE.Color();
  const cHor = new THREE.Color();
  const cBot = new THREE.Color();
  const cSun = new THREE.Color();
  const overcastCol = new THREE.Color('#7f8a96');
  const overcastNight = new THREE.Color('#1f2630');

  function update(elapsed, timeOfDay, weatherWeights) {
    const h = ((timeOfDay % 24) + 24) % 24;
    let a = keyframes[0];
    let b = keyframes[keyframes.length - 1];
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (h >= keyframes[i].h && h <= keyframes[i + 1].h) {
        a = keyframes[i];
        b = keyframes[i + 1];
        break;
      }
    }
    const span = Math.max(0.001, b.h - a.h);
    const t = clamp((h - a.h) / span, 0, 1);

    cTop.set(a.top).lerp(new THREE.Color(b.top), t);
    cMid.set(a.mid).lerp(new THREE.Color(b.mid), t);
    cHor.set(a.hor).lerp(new THREE.Color(b.hor), t);
    cBot.set(a.bot).lerp(new THREE.Color(b.bot), t);
    cSun.set(a.sun).lerp(new THREE.Color(b.sun), t);

    // Sun orbital arc (rises east at 6:00, zenith at 12:00, sets west at 18:00)
    const sunAngle = ((h - 6.0) / 12.0) * Math.PI;
    const elev = Math.sin(sunAngle);
    const sunX = Math.cos(sunAngle) * 0.92;
    const sunY = elev * 0.85;
    const sunZ = 0.42;
    uniforms.uSunDir.value.set(sunX, sunY, sunZ).normalize();

    const nightFactor = clamp(1 - smoothstep(-0.18, 0.22, elev), 0, 1);
    const overcastAmt = clamp(weatherWeights.overcast * 0.85 + weatherWeights.rain * 0.95 + weatherWeights.snow * 0.72, 0, 1);

    const oc = overcastCol.clone().lerp(overcastNight, nightFactor * 0.82);
    cTop.lerp(oc, overcastAmt * 0.78);
    cMid.lerp(oc, overcastAmt * 0.72);
    cHor.lerp(oc, overcastAmt * 0.65);

    uniforms.uTopColor.value.copy(cTop);
    uniforms.uMidColor.value.copy(cMid);
    uniforms.uHorizonColor.value.copy(cHor);
    uniforms.uBottomColor.value.copy(cBot);
    uniforms.uSunColor.value.copy(cSun);
    uniforms.uNightFactor.value = nightFactor;
    uniforms.uOvercast.value = overcastAmt;
    uniforms.uTime.value = elapsed;

    return {
      sunDir: uniforms.uSunDir.value.clone(),
      sunColor: cSun.clone(),
      horizonColor: cHor.clone(),
      topColor: cTop.clone(),
      nightFactor,
      overcastAmt
    };
  }

  return { mesh, update };
}

import * as THREE from 'three';
import { clamp, lerp, smoothstep } from '../utils/rng.js';

const SKY_VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uZenithColor;
  uniform vec3 uMidColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uNadirColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uMoonDir;
  uniform float uStarIntensity;
  uniform float uTime;
  uniform float uCloudCover;

  varying vec3 vWorldDir;

  float hash31(vec3 p) {
    p = fract(p * vec3(443.897, 441.423, 437.195));
    p += dot(p, p.yzx + 19.19);
    return fract((p.x + p.y) * p.z);
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = dir.y;

    // Multi-band atmospheric Rayleigh gradient
    vec3 col;
    if (y >= 0.0) {
      float t1 = smoothstep(0.0, 0.24, y);
      float t2 = smoothstep(0.18, 0.85, y);
      col = mix(uHorizonColor, uMidColor, t1);
      col = mix(col, uZenithColor, t2);
    } else {
      col = mix(uHorizonColor, uNadirColor, smoothstep(0.0, -0.45, y));
    }

    // Mie solar forward scattering halo + crisp solar disc (attenuated by heavy cloud cover)
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    float visSun = 1.0 - uCloudCover * 0.72;
    float mieWide = pow(sunDot, 5.0) * 0.42 * visSun;
    float mieTight = pow(sunDot, 48.0) * 0.65 * visSun;
    float sunDisc = smoothstep(0.9982, 0.9994, sunDot) * 2.2 * visSun;
    float sunVis = smoothstep(-0.08, 0.08, uSunDir.y);
    col += uSunColor * (mieWide + mieTight + sunDisc) * sunVis;

    // Moon disc & cool silver nocturnal halo
    float moonDot = max(dot(dir, normalize(uMoonDir)), 0.0);
    float moonVis = smoothstep(-0.05, 0.12, uMoonDir.y) * (1.0 - uCloudCover * 0.6);
    float moonHalo = pow(moonDot, 16.0) * 0.25 * moonVis;
    float moonDisc = smoothstep(0.9986, 0.9994, moonDot) * 1.45 * moonVis;
    col += vec3(0.76, 0.86, 1.0) * (moonHalo + moonDisc);

    // Procedural twinkling starfield visible in upper sky at dusk/night
    if (uStarIntensity > 0.01 && y > 0.04) {
      vec3 starGrid = floor(dir * 260.0);
      float h = hash31(starGrid);
      if (h > 0.9945) {
        float twinkle = 0.65 + 0.35 * sin(uTime * (2.0 + fract(h * 73.1) * 4.5) + h * 100.0);
        float horizonFade = smoothstep(0.04, 0.28, y);
        float bright = smoothstep(0.9945, 0.9998, h) * twinkle * uStarIntensity * horizonFade * (1.0 - uCloudCover * 0.85);
        col += mix(vec3(0.85, 0.92, 1.0), vec3(1.0, 0.92, 0.78), fract(h * 31.7)) * bright * 1.65;
      }
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

// 10 Art-Directed Keyframes across the full 24-hour cycle
const TIME_KEYFRAMES = [
  { h: 0.0,  name: 'Midnight',       zenith: '#070c1c', mid: '#0d1933', horizon: '#182844', nadir: '#09101f', sun: '#7ea2d6', cloud: '#2a3c58', hemiSky: '#243a63', hemiGnd: '#161b29', dirInt: 0.55, ambInt: 0.45 },
  { h: 4.5,  name: 'Early Dawn',     zenith: '#141d3d', mid: '#3a345c', horizon: '#a8655e', nadir: '#221c30', sun: '#ff9668', cloud: '#8c6870', hemiSky: '#5d5378', hemiGnd: '#2b222c', dirInt: 0.72, ambInt: 0.55 },
  { h: 6.0,  name: 'Golden Sunrise', zenith: '#1c4c8c', mid: '#6e7db3', horizon: '#ffaa64', nadir: '#594a59', sun: '#ffbd70', cloud: '#f7c89c', hemiSky: '#cf9e8f', hemiGnd: '#4f423c', dirInt: 2.85, ambInt: 0.62 },
  { h: 8.5,  name: 'Bright Morning', zenith: '#1858a8', mid: '#4b92d6', horizon: '#e6e8f2', nadir: '#7d9ec2', sun: '#fff1d4', cloud: '#fdf7ed', hemiSky: '#a8d3f5', hemiGnd: '#61705e', dirInt: 3.15, ambInt: 0.72 },
  { h: 12.5, name: 'Midday',         zenith: '#1450a0', mid: '#428cd1', horizon: '#cde6fa', nadir: '#7ea6c9', sun: '#ffffff', cloud: '#ffffff', hemiSky: '#b8dcfa', hemiGnd: '#697864', dirInt: 3.35, ambInt: 0.78 },
  { h: 15.8, name: 'Late Afternoon', zenith: '#1e58a3', mid: '#5a90c4', horizon: '#f0d4b2', nadir: '#7f8c9c', sun: '#ffe3b3', cloud: '#fff0d9', hemiSky: '#bdd3e8', hemiGnd: '#6b6856', dirInt: 3.00, ambInt: 0.70 },
  { h: 17.6, name: 'Golden Hour',    zenith: '#2a4d82', mid: '#9c787a', horizon: '#ff9f54', nadir: '#59464d', sun: '#ffad5c', cloud: '#f7ba88', hemiSky: '#e0a57e', hemiGnd: '#5e4b3c', dirInt: 2.35, ambInt: 0.78 },
  { h: 19.0, name: 'Sunset',         zenith: '#1d2b57', mid: '#7d445d', horizon: '#f06e48', nadir: '#332230', sun: '#ff7042', cloud: '#cf7366', hemiSky: '#8c5a6c', hemiGnd: '#36272e', dirInt: 1.35, ambInt: 0.62 },
  { h: 20.3, name: 'Blue Hour',      zenith: '#0d1938', mid: '#1f3666', horizon: '#455b8a', nadir: '#131d33', sun: '#8cb3e8', cloud: '#49618a', hemiSky: '#3b588c', hemiGnd: '#1e2538', dirInt: 0.75, ambInt: 0.55 },
  { h: 22.0, name: 'Moonlit Night',  zenith: '#081024', mid: '#122242', horizon: '#223659', nadir: '#0c1424', sun: '#94b8eb', cloud: '#344969', hemiSky: '#2e4775', hemiGnd: '#192030', dirInt: 0.68, ambInt: 0.48 },
  { h: 24.0, name: 'Midnight',       zenith: '#070c1c', mid: '#0d1933', horizon: '#182844', nadir: '#09101f', sun: '#7ea2d6', cloud: '#2a3c58', hemiSky: '#243a63', hemiGnd: '#161b29', dirInt: 0.55, ambInt: 0.45 },
];

/**
 * Manages the custom GLSL Atmospheric Scattering Sky Dome, Dynamic Sun/Moon Shadow Lighting,
 * Hemisphere Bounce, Fog, and Volumetric Golden-Hour Light Shafts.
 */
export function createSkyAndLighting(scene) {
  const group = new THREE.Group();
  group.name = 'SkyAndLighting';

  const skyUniforms = {
    uZenithColor: { value: new THREE.Color('#2f72b8') },
    uMidColor: { value: new THREE.Color('#6aa4db') },
    uHorizonColor: { value: new THREE.Color('#d9e9f5') },
    uNadirColor: { value: new THREE.Color('#89a7c2') },
    uSunDir: { value: new THREE.Vector3(0.5, 0.5, 0.5) },
    uSunColor: { value: new THREE.Color('#fff1d4') },
    uMoonDir: { value: new THREE.Vector3(-0.5, -0.5, -0.5) },
    uStarIntensity: { value: 0.0 },
    uTime: { value: 0.0 },
    uCloudCover: { value: 0.0 },
  };

  const skyMat = new THREE.ShaderMaterial({
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
  });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(340, 32, 24), skyMat);
  group.add(skyDome);

  // Primary Directional Sun/Moon Shadow Light
  const sunLight = new THREE.DirectionalLight('#fff2d4', 2.6);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 15;
  sunLight.shadow.camera.far = 180;
  const d = 52;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.00045;
  sunLight.shadow.normalBias = 0.04;
  group.add(sunLight);

  // Hemisphere Sky + Cloud-Bounce Fill Light (prevents crushed underside shadows!)
  const hemiLight = new THREE.HemisphereLight('#b8dcf7', '#72806e', 0.95);
  group.add(hemiLight);

  // Subtle Upward Cloud-Bounce Directional Fill so the underside cliffs & brass engine remain readable!
  const cloudBounceLight = new THREE.DirectionalLight('#b9d4eb', 0.55);
  cloudBounceLight.position.set(-15, -45, 20);
  group.add(cloudBounceLight);

  // Atmospheric Light Shafts (Volumetric-style soft additive sunbeam cones near Clock Tower)
  const shaftMat = new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalV = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vNormalV;
      varying vec3 vViewDir;
      void main() {
        float edge = pow(abs(dot(vNormalV, vViewDir)), 1.6);
        float vFade = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.12, vUv.y);
        gl_FragColor = vec4(uColor, edge * vFade * uOpacity);
      }
    `,
    uniforms: {
      uColor: { value: new THREE.Color('#ffdca3') },
      uOpacity: { value: 0.14 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });

  const shaftGroup = new THREE.Group();
  const shaftGeo = new THREE.CylinderGeometry(1.4, 7.5, 42, 16, 1, true);
  for (let i = 0; i < 3; i++) {
    const beam = new THREE.Mesh(shaftGeo, shaftMat);
    beam.position.set((i - 1) * 11, 14, (i - 1) * -6);
    shaftGroup.add(beam);
  }
  group.add(shaftGroup);

  // Exponential atmospheric perspective fog
  scene.fog = new THREE.FogExp2('#c8def0', 0.0024);

  const envState = {
    phaseName: 'Bright Morning',
    nightFactor: 0,
    skyHorizon: new THREE.Color(),
    sunColor: new THREE.Color(),
    cloudColor: new THREE.Color(),
    sunDirection: new THREE.Vector3(0.5, 0.5, 0.5),
    windStrength: 0.9,
  };

  const cA = new THREE.Color();
  const cB = new THREE.Color();
  const overcastGray = new THREE.Color('#8e9aa8');
  const stormGray = new THREE.Color('#5a6778');

  function lerpHex(hexA, hexB, t, out) {
    cA.set(hexA);
    cB.set(hexB);
    return out.copy(cA).lerp(cB, t);
  }

  function update(timeSec, state, weatherMetrics, enableShafts = true) {
    skyUniforms.uTime.value = timeSec;
    const hour = ((state.timeOfDay % 24) + 24) % 24;

    // Locate surrounding keyframes
    let k0 = TIME_KEYFRAMES[0];
    let k1 = TIME_KEYFRAMES[1];
    for (let i = 0; i < TIME_KEYFRAMES.length - 1; i++) {
      if (hour >= TIME_KEYFRAMES[i].h && hour <= TIME_KEYFRAMES[i + 1].h) {
        k0 = TIME_KEYFRAMES[i];
        k1 = TIME_KEYFRAMES[i + 1];
        break;
      }
    }
    const span = Math.max(0.001, k1.h - k0.h);
    const t = smoothstep(0, 1, (hour - k0.h) / span);
    envState.phaseName = t < 0.5 ? k0.name : k1.name;

    // Compute Sun & Moon Orbital Directions (sunrise at 06:00 in East +X, zenith at 12:00, sunset at 18:00 in West -X)
    const sunAngle = ((hour - 6.0) / 24.0) * Math.PI * 2;
    const sunDir = new THREE.Vector3(
      Math.cos(sunAngle),
      Math.sin(sunAngle) * 0.88,
      Math.cos(sunAngle) * 0.42 + 0.32
    ).normalize();
    const moonDir = sunDir.clone().negate();
    moonDir.z = -moonDir.z * 0.5 + 0.35;
    moonDir.normalize();

    skyUniforms.uSunDir.value.copy(sunDir);
    skyUniforms.uMoonDir.value.copy(moonDir);
    envState.sunDirection.copy(sunDir);

    // Night factor (0 = full daylight, 1 = deep night)
    const nightFactor = 1.0 - smoothstep(-0.12, 0.16, sunDir.y);
    envState.nightFactor = nightFactor;
    skyUniforms.uStarIntensity.value = smoothstep(0.45, 0.92, nightFactor);

    // Weather cloud cover attenuation
    const cover = weatherMetrics.cloudCover;
    const storm = weatherMetrics.storminess;
    skyUniforms.uCloudCover.value = cover;

    lerpHex(k0.zenith, k1.zenith, t, skyUniforms.uZenithColor.value);
    lerpHex(k0.mid, k1.mid, t, skyUniforms.uMidColor.value);
    lerpHex(k0.horizon, k1.horizon, t, skyUniforms.uHorizonColor.value);
    lerpHex(k0.nadir, k1.nadir, t, skyUniforms.uNadirColor.value);
    lerpHex(k0.sun, k1.sun, t, envState.sunColor);
    lerpHex(k0.cloud, k1.cloud, t, envState.cloudColor);

    // Blend sky & clouds subtly toward overcast/storm palette
    const weatherTint = overcastGray.clone().lerp(stormGray, storm).multiplyScalar(1.0 - nightFactor * 0.65);
    skyUniforms.uZenithColor.value.lerp(weatherTint, cover * 0.72);
    skyUniforms.uMidColor.value.lerp(weatherTint, cover * 0.78);
    skyUniforms.uHorizonColor.value.lerp(weatherTint, cover * 0.7);
    envState.cloudColor.lerp(weatherTint, cover * 0.68);
    envState.skyHorizon.copy(skyUniforms.uHorizonColor.value);
    envState.windStrength = state.windStrength;

    // Position primary shadow light along Sun during day, Moon at night!
    const useMoon = sunDir.y < 0.02;
    const activeDir = useMoon ? moonDir : sunDir;
    sunLight.position.copy(activeDir).multiplyScalar(82);
    if (sunLight.position.y < 14) sunLight.position.y = 14; // Keep shadows crisp & artifact-free near horizon

    const baseDirInt = lerp(k0.dirInt, k1.dirInt, t);
    const baseAmbInt = lerp(k0.ambInt, k1.ambInt, t);
    sunLight.color.copy(envState.sunColor);
    sunLight.intensity = baseDirInt * (1.0 - cover * 0.58);

    lerpHex(k0.hemiSky, k1.hemiSky, t, hemiLight.color);
    lerpHex(k0.hemiGnd, k1.hemiGnd, t, hemiLight.groundColor);
    hemiLight.intensity = baseAmbInt * (1.0 - cover * 0.18);

    cloudBounceLight.color.copy(envState.cloudColor);
    cloudBounceLight.intensity = 0.45 + (1 - nightFactor) * 0.35;

    // Atmospheric fog density & tint (crisp clear-sky readability, misty in rain/snow)
    scene.fog.color.copy(skyUniforms.uHorizonColor.value);
    scene.fog.density = 0.00145 + weatherMetrics.fogBoost;

    // Golden-hour / clear-sky light shafts aligned to sun direction
    const goldenFactor = clamp(1.0 - Math.abs(sunDir.y - 0.28) * 2.5, 0, 1) * (1 - cover * 0.85) * (1 - nightFactor);
    shaftGroup.visible = enableShafts && goldenFactor > 0.04;
    if (shaftGroup.visible) {
      shaftMat.uniforms.uColor.value.copy(envState.sunColor);
      shaftMat.uniforms.uOpacity.value = goldenFactor * 0.14;
      shaftGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), sunDir);
    }

    return envState;
  }

  function setShadowQuality(mapSize) {
    if (sunLight.shadow.mapSize.x !== mapSize) {
      sunLight.shadow.mapSize.set(mapSize, mapSize);
      if (sunLight.shadow.map) {
        sunLight.shadow.map.dispose();
        sunLight.shadow.map = null;
      }
    }
  }

  return { group, sunLight, envState, update, setShadowQuality };
}

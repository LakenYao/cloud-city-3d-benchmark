// Sky dome, sun/moon lighting, stars, fog and a procedurally generated PMREM environment map.
import * as THREE from 'three';
import { clamp, smoothstep } from '../core/utils.js';

const SkyShader = {
  vertexShader: /* glsl */`
    varying vec3 vDir;
    void main() {
      vDir = normalize(position);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform vec3 uZenith, uHorizon, uBelow, uSunDir, uMoonDir, uSunColor, uSunVisual, uSunsetColor;
    uniform float uNight, uStars, uSunsetAmount, uDaylight, uOvercast, uTime;
    varying vec3 vDir;
    float h31(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123); }
    void main() {
      vec3 dir = normalize(vDir);
      float h = dir.y;
      float up = clamp(h, 0.0, 1.0);
      vec3 col = mix(uHorizon, uZenith, pow(up, 0.37));
      // directional dusk horizon: warm gold toward the sun, cool violet-blue on the far side
      vec2 dh = normalize(dir.xz + vec2(1e-5));
      vec2 sh = normalize(uSunDir.xz + vec2(1e-5));
      float az = dot(dh, sh);
      float anti = smoothstep(0.45, -0.55, az) * smoothstep(0.02, 0.35, uSunsetAmount) * exp(-up * 4.2);
      vec3 coolHorizon = mix(uZenith, uBelow, 0.42) * 0.82;
      col = mix(col, coolHorizon, anti * 0.74);
      // soft horizon haze (stronger toward the sun side)
      col = mix(col, mix(uHorizon, uSunsetColor, 0.22), exp(-up * 8.5) * (0.20 + 0.16 * smoothstep(-0.4, 0.8, az)));
      // warm scatter around the sun
      float sd = clamp(dot(dir, uSunDir), -1.0, 1.0);
      float sdPos = max(sd, 0.0);
      float band = exp(-max(h, 0.0) * 2.6);
      col += uSunsetColor * pow(sdPos, 6.0) * 0.46 * uSunsetAmount * band;
      col += uSunColor * pow(sdPos, 48.0) * 0.32 * uDaylight * (1.0 - uOvercast * 0.75);
      // sun disc (stylised: a touch larger than reality)
      float disc = smoothstep(0.99952, 0.99984, sd);
      vec3 sunDiscCol = uSunVisual * (5.5 + 3.0 * uDaylight);
      col = mix(col, sunDiscCol, disc * smoothstep(-0.035, 0.015, uSunDir.y) * (1.0 - uOvercast * 0.92));
      // moon
      float md = clamp(dot(dir, uMoonDir), 0.0, 1.0);
      float mdisc = smoothstep(0.99925, 0.99962, md);
      float crater = 0.80 + 0.20 * sin(dir.x * 520.0 + dir.y * 380.0) * sin(dir.y * 610.0 - dir.z * 210.0);
      vec3 moonCol = vec3(0.80, 0.88, 1.0) * 2.7 * crater;
      float moonVis = smoothstep(-0.02, 0.06, uMoonDir.y) * smoothstep(0.25, 0.9, uNight) * (1.0 - uOvercast * 0.9);
      col = mix(col, moonCol, mdisc * moonVis);
      col += vec3(0.42, 0.55, 0.9) * pow(md, 36.0) * 0.38 * moonVis;
      // stars
      if (uStars > 0.01) {
        vec3 sdir = dir * 210.0;
        vec3 cell = floor(sdir);
        vec3 f = fract(sdir) - 0.5;
        float rnd = h31(cell);
        if (rnd > 0.9955) {
          float tw = 0.62 + 0.38 * sin(uTime * (0.8 + rnd * 34.0) + rnd * 90.0);
          float size = mix(0.34, 0.16, smoothstep(0.9955, 0.9998, rnd));
          float star = smoothstep(size, size * 0.15, length(f)) * tw;
          col += vec3(0.80, 0.88, 1.0) * star * uStars * (1.0 - uOvercast * 0.92) * 2.2;
        }
      }
      // below horizon fades into the deep atmosphere
      if (h < 0.0) col = mix(uHorizon, uBelow, smoothstep(0.0, -0.42, h));
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
};

function makeSkyUniforms(env) {
  return {
    uZenith: { value: env.skyZenith },
    uHorizon: { value: env.skyHorizon },
    uBelow: { value: env.skyBelow },
    uSunDir: { value: env.sunDir },
    uMoonDir: { value: env.moonDir },
    uSunColor: { value: env.sunColor },
    uSunVisual: { value: env.sunVisual },
    uSunsetColor: { value: env.sunsetColor },
    uNight: { value: env.night },
    uStars: { value: env.stars },
    uSunsetAmount: { value: env.sunsetAmount },
    uDaylight: { value: env.daylight },
    uOvercast: { value: env.cloudCover },
    uTime: { value: 0 },
  };
}

export function createSky(scene, renderer, env, opts = {}) {
  const group = new THREE.Group();
  group.name = 'sky';

  const uniforms = makeSkyUniforms(env);
  const domeMat = new THREE.ShaderMaterial({
    uniforms, ...SkyShader, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
  });
  const domeGeo = new THREE.SphereGeometry(900, 48, 24);
  const dome = new THREE.Mesh(domeGeo, domeMat);
  dome.name = 'sky:dome';
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  group.add(dome);

  // ---------------------------------------------------------------- lights
  const sunLight = new THREE.DirectionalLight(0xffe0b0, 2.8);
  sunLight.name = 'sunLight';
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(opts.shadowSize ?? 2048, opts.shadowSize ?? 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 260;
  sunLight.shadow.camera.left = -72;
  sunLight.shadow.camera.right = 72;
  sunLight.shadow.camera.top = 78;
  sunLight.shadow.camera.bottom = -70;
  sunLight.shadow.bias = -0.0006;
  sunLight.shadow.normalBias = 0.06;
  sunLight.shadow.radius = 2.2;
  sunLight.target.position.set(0, -4, 0);
  scene.add(sunLight, sunLight.target);

  const hemi = new THREE.HemisphereLight(0xa9c2e3, 0x7c7761, 0.9);
  hemi.name = 'hemiLight';
  scene.add(hemi);

  const rim = new THREE.DirectionalLight(0x8fb4ff, 0.35);
  rim.name = 'rimLight';
  scene.add(rim, rim.target);
  rim.target.position.set(0, -6, 0);

  // ---------------------------------------------------------------- environment map
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader?.();
  const envScene = new THREE.Scene();
  const envUniforms = makeSkyUniforms(env);
  const envMat = new THREE.ShaderMaterial({
    uniforms: envUniforms, ...SkyShader, side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false,
  });
  const envDome = new THREE.Mesh(new THREE.SphereGeometry(40, 32, 16), envMat);
  envScene.add(envDome);
  // soft glow card below horizon so downward reflections pick up cloud-sea light
  let envRT = null;
  let envTimer = 0;
  let lastEnv = { sun: new THREE.Vector3(), night: -1, cloud: -1, time: -99 };

  function refreshEnvMap() {
    const old = envRT;
    envRT = pmrem.fromScene(envScene, 0.035, 0.1, 100);
    scene.environment = envRT.texture;
    if (old) old.dispose();
  }

  function copyEnvUniforms() {
    envUniforms.uZenith.value = env.skyZenith;
    envUniforms.uHorizon.value = env.skyHorizon;
    envUniforms.uBelow.value = env.skyBelow;
    envUniforms.uSunDir.value = env.sunDir;
    envUniforms.uMoonDir.value = env.moonDir;
    envUniforms.uSunColor.value = env.sunColor;
    envUniforms.uSunVisual.value = env.sunVisual;
    envUniforms.uSunsetColor.value = env.sunsetColor;
    envUniforms.uNight.value = env.night;
    envUniforms.uStars.value = 0;
    envUniforms.uSunsetAmount.value = env.sunsetAmount;
    envUniforms.uDaylight.value = env.daylight;
    envUniforms.uOvercast.value = env.cloudCover;
  }

  refreshEnvMap();
  refreshEnvMap(); // second pass ensures mips are populated in software GL

  scene.fog = new THREE.FogExp2(env.fogColor.getHex(), env.fogDensity);

  const sunTargetPos = new THREE.Vector3();

  function update(dt, camera) {
    uniforms.uTime.value += dt;
    dome.position.copy(camera.position);

    // lights
    sunLight.color.copy(env.lightColor);
    sunLight.intensity = env.lightIntensity;
    sunTargetPos.copy(env.lightDir).multiplyScalar(120).add(sunLight.target.position);
    sunLight.position.copy(sunTargetPos);
    // shadow camera stays roughly centred on the island
    sunLight.target.updateMatrixWorld();

    hemi.color.copy(env.ambientSky);
    hemi.groundColor.copy(env.ambientGround);
    hemi.intensity = env.ambientIntensity;

    rim.color.copy(env.skyHorizon).lerp(new THREE.Color(0x7fa8ff), 0.45);
    rim.intensity = (0.22 + 0.25 * env.night) * (1 - env.cloudCover * 0.35);
    rim.position.set(-env.lightDir.x * 60 + 20, 45, -env.lightDir.z * 60 - 10);
    rim.target.position.set(0, 0, 0);
    rim.target.updateMatrixWorld();

    // fog
    scene.fog.color.copy(env.fogColor);
    scene.fog.density = env.fogDensity;

    // env map (throttled)
    envTimer += dt;
    const moved = lastEnv.sun.dot(env.sunDir) < 0.9995;
    const changed = moved || Math.abs(lastEnv.night - env.night) > 0.035 || Math.abs(lastEnv.cloud - env.cloudCover) > 0.06;
    if ((changed && envTimer > 0.18) || envTimer > 2.2) {
      copyEnvUniforms();
      envUniforms.uTime.value = uniforms.uTime.value;
      refreshEnvMap();
      lastEnv.sun.copy(env.sunDir);
      lastEnv.night = env.night;
      lastEnv.cloud = env.cloudCover;
      envTimer = 0;
    }
  }

  function setShadowSize(size) {
    sunLight.shadow.mapSize.set(size, size);
    if (sunLight.shadow.map) { sunLight.shadow.map.dispose(); sunLight.shadow.map = null; }
  }

  function setShadowBounds(b) {
    const c = sunLight.shadow.camera;
    c.left = -b; c.right = b; c.top = b + 4; c.bottom = -b + 2;
    c.updateProjectionMatrix();
  }

  return {
    group, dome, sunLight, hemi, rim, uniforms, update, refreshEnvMap,
    setShadowSize, setShadowBounds, envScene,
    dispose() { pmrem.dispose(); if (envRT) envRT.dispose(); sunLight.shadow.map?.dispose(); },
  };
}

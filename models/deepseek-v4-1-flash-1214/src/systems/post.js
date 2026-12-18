// Post-processing pipeline.
// RenderPass (HDR half-float, linear) -> UnrealBloom -> AtmospherePass (subtle depth-based AO,
// depth of field and sun shafts) -> GradePass (vignette, split-tone, grain) -> OutputPass (ACES + sRGB).
// Quality presets toggle DOF / shafts / AO sampling, bloom resolution, and can bypass post entirely.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { clamp, damp } from '../core/utils.js';

const FULLSCREEN_VERT = /* glsl */`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

// Combined atmosphere shader: depth of field + screen-space contact occlusion + sun shafts.
const AtmosphereShader = {
  name: 'AureliaAtmosphere',
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uResolution: { value: new THREE.Vector2(1, 1) },
    uNear: { value: 0.5 },
    uFar: { value: 2000 },
    uFocus: { value: 100 },
    uDofStrength: { value: 0 },
    uMaxBlur: { value: 4.0 },
    uAO: { value: 0 },
    uSunUV: { value: new THREE.Vector2(-10, -10) },
    uShaftColor: { value: new THREE.Color(1, 0.75, 0.45) },
    uShaftIntensity: { value: 0 },
    uShaftVisible: { value: 0 },
    uTime: { value: 0 },
  },
  vertexShader: FULLSCREEN_VERT,
  fragmentShader: /* glsl */`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uResolution;
    uniform float uNear, uFar, uFocus, uDofStrength, uMaxBlur, uAO;
    uniform vec2 uSunUV;
    uniform vec3 uShaftColor;
    uniform float uShaftIntensity, uShaftVisible, uTime;
    varying vec2 vUv;
    #include <packing>

    float linDepth(vec2 uv) {
      float d = texture2D(tDepth, uv).x;
      return -perspectiveDepthToViewZ(d, uNear, uFar);
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 color = base.rgb;
      vec2 px = 1.0 / uResolution;
      float centerD = linDepth(vUv);
      bool isSky = centerD > uFar * 0.82;

      // ---- Depth of field (subtle): circle of confusion from linear depth.
      if (uDofStrength > 0.001) {
        float coc = clamp(abs(centerD - uFocus) / max(uFocus, 1.0), 0.0, 1.0);
        coc = smoothstep(0.12, 0.95, coc) * smoothstep(0.8, 3.5, centerD);
        float radius = coc * uMaxBlur;
        if (radius > 0.35) {
          vec3 acc = base.rgb;
          float wsum = 1.0;
          const int TAPS = 14;
          for (int i = 0; i < TAPS; i++) {
            float fi = float(i);
            float ang = fi * 2.39996323 + 0.35;
            float rr = sqrt((fi + 0.5) / float(TAPS)) * radius;
            vec2 o = vec2(cos(ang), sin(ang)) * rr * px;
            vec2 suv = vUv + o;
            float sd = linDepth(suv);
            // depth-aware weight: don't let sharp foreground/background bleed too much
            float sw = 1.0 / (1.0 + abs(sd - centerD) * 0.35);
            acc += texture2D(tDiffuse, suv).rgb * sw;
            wsum += sw;
          }
          color = acc / wsum;
        }
      }

      // ---- Subtle screen-space contact occlusion from depth discontinuities.
      if (uAO > 0.001 && !isSky) {
        float occ = 0.0;
        const int AO_TAPS = 10;
        for (int i = 0; i < AO_TAPS; i++) {
          float fi = float(i);
          float ang = fi * 2.39996323 + 1.1;
          float rr = (2.0 + floor(fi / 5.0) * 3.5) * (uResolution.y / 900.0);
          vec2 suv = vUv + vec2(cos(ang), sin(ang)) * rr * px;
          float sd = linDepth(suv);
          float diff = (centerD - sd) / max(centerD, 1.0);
          occ += smoothstep(0.02, 0.25, diff) * (1.0 - smoothstep(0.4, 2.0, diff));
        }
        occ /= float(AO_TAPS);
        float fade = 1.0 - smoothstep(uFar * 0.45, uFar * 0.8, centerD);
        color *= 1.0 - occ * uAO * fade;
      }

      // ---- Volumetric-looking sun shafts (screen-space radial march from the sun).
      if (uShaftVisible > 0.5 && uShaftIntensity > 0.001) {
        vec2 delta = (uSunUV - vUv);
        const int STEPS = 20;
        vec2 stepv = delta / float(STEPS) * 0.82;
        vec2 suv = vUv;
        float acc = 0.0;
        float jitter = fract(sin(dot(vUv * uResolution, vec2(12.9898, 78.233))) * 43758.5453);
        suv += stepv * jitter;
        float w = 1.0;
        float wsum = 0.0;
        for (int i = 0; i < STEPS; i++) {
          suv += stepv;
          float sd = texture2D(tDepth, suv).x;
          float sky = step(0.9996, sd);
          vec3 sc = texture2D(tDiffuse, suv).rgb;
          float lum = dot(sc, vec3(0.299, 0.587, 0.114));
          acc += sky * (0.12 + min(lum, 3.0) * 0.34) * w;
          wsum += w;
          w *= 0.94;
        }
        acc /= wsum;
        float edgeFade = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x) * smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
        float skyHere = step(0.9996, texture2D(tDepth, vUv).x + 0.0) ;
        color += uShaftColor * acc * uShaftIntensity * (0.22 + 0.78 * skyHere) * edgeFade * 0.75;
      }

      gl_FragColor = vec4(color, base.a);
    }`,
};

const GradeShader = {
  name: 'AureliaGrade',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.34 },
    uGrain: { value: 0.018 },
    uSaturation: { value: 1.14 },
    uContrast: { value: 1.11 },
    uNight: { value: 0 },
    uWarmth: { value: 0.0 },
  },
  vertexShader: FULLSCREEN_VERT,
  fragmentShader: /* glsl */`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime, uVignette, uGrain, uSaturation, uContrast, uNight, uWarmth;
    varying vec2 vUv;
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      // gentle split-toning: cool shadows, warm highlights
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadowTint = mix(vec3(0.96, 1.0, 1.05), vec3(0.90, 0.97, 1.12), uNight);
      vec3 highTint = vec3(1.045, 1.0, 0.945);
      c *= mix(shadowTint, highTint, smoothstep(0.05, 0.75, l));
      c += vec3(0.010, 0.006, 0.0) * uWarmth * smoothstep(0.2, 1.2, l);
      // saturation / contrast in linear HDR
      l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(l), c, uSaturation);
      c = max(c, 0.0);
      c = pow(c * 0.94 + 0.0001, vec3(uContrast)) * 1.02;
      // vignette (kept away from the centre)
      vec2 q = vUv - 0.5;
      float vig = 1.0 - uVignette * smoothstep(0.28, 0.82, dot(q, q) * 1.65);
      c *= vig;
      // fine film grain, animated
      float g = hash(vUv * vec2(1920.0, 1080.0) + fract(uTime) * 71.3) - 0.5;
      c += g * uGrain * (0.35 + l);
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};

export function createPost(renderer, scene, camera) {
  const size = renderer.getSize(new THREE.Vector2());
  const dpr = renderer.getPixelRatio();
  const w = Math.max(2, Math.floor(size.x * dpr));
  const h = Math.max(2, Math.floor(size.y * dpr));

  // Half-float composer targets (linear HDR). The atmosphere pass reads scene depth from rt2.
  const rt = new THREE.WebGLRenderTarget(w, h, {
    type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: true,
  });
  rt.texture.name = 'AureliaPostHDR';
  const depthTex = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
  depthTex.minFilter = THREE.NearestFilter; depthTex.magFilter = THREE.NearestFilter;
  rt.depthTexture = depthTex;

  const composer = new EffectComposer(renderer, rt);
  composer.setPixelRatio(dpr);
  composer.setSize(size.x, size.y);
  // EffectComposer clones the RT (including a cloned depth texture for rt2). Force both composer targets
  // to share our single depth texture so the atmosphere pass can sample it.
  const rt2 = composer.renderTarget2;
  if (rt2.depthTexture && rt2.depthTexture !== depthTex) rt2.depthTexture.dispose?.();
  rt2.depthTexture = depthTex;
  // If renderTarget1 inherited the original depth attachment, detach it (it must not also be bound while sampled).
  if (composer.renderTarget1.depthTexture === depthTex) {
    composer.renderTarget1.depthTexture = null;
    composer.renderTarget1.depthBuffer = true;
  }

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.3, 0.62, 0.86);
  bloom.threshold = 1.02; bloom.strength = 0.1; bloom.radius = 0.58;
  composer.addPass(bloom);

  const atmosphere = new ShaderPass(AtmosphereShader);
  atmosphere.uniforms.tDepth.value = depthTex;
  atmosphere.material.depthTest = false; atmosphere.material.depthWrite = false;
  composer.addPass(atmosphere);

  const grade = new ShaderPass(GradeShader);
  grade.material.depthTest = false; grade.material.depthWrite = false;
  composer.addPass(grade);

  const output = new OutputPass();
  // OutputPass is always last and renders straight to the screen. Keeping its needsSwap false ensures the
  // composer's read buffer stays fixed on renderTarget2 across frames, which is the buffer carrying scene depth.
  output.needsSwap = false;
  composer.addPass(output);

  const state = {
    quality: 1, // 0 performance, 1 balanced, 2 cinematic
    bypass: false,
    dof: 0, dofTarget: 0, shaft: 0, ao: 0,
    focus: 100,
    sunScreen: new THREE.Vector2(-10, -10),
    sunVisible: 0,
  };
  const _v = new THREE.Vector3();
  const _size = new THREE.Vector2();

  function setQuality(q) {
    state.quality = q;
    // performance preset: skip the composer when renderer is software; handled by caller via setBypass
    if (q === 0) {
      state.dofTarget = 0;
      state.shaft = 0;
      state.ao = 0;
      bloom.strength = 0.05;
      state.bypass = false;
    } else if (q === 1) {
      state.dofTarget = 0.0;
      state.shaft = 0.55;
      state.ao = 0.35;
      bloom.strength = 0.10;
      state.bypass = false;
    } else {
      state.dofTarget = 1.0;
      state.shaft = 1.0;
      state.ao = 0.55;
      bloom.strength = 0.14;
      state.bypass = false;
    }
  }

  function setSize(cssW, cssH) {
    const pr = renderer.getPixelRatio();
    renderer.getSize(_size);
    composer.setPixelRatio(pr);
    composer.setSize(cssW, cssH);
    const bw = Math.max(2, Math.floor(cssW * pr)), bh = Math.max(2, Math.floor(cssH * pr));
    atmosphere.uniforms.uResolution.value.set(bw, bh);
  }

  // Called every frame with the environment so bloom & shafts respond to the time of day.
  function update(dt, time, env, rig, camera) {
    state.focus = damp(state.focus, rig ? camera.position.distanceTo(rig.target) : 60, 4, dt);
    state.dof = damp(state.dof, state.dofTarget, 3, dt);
    atmosphere.uniforms.uTime.value = time;
    atmosphere.uniforms.uFocus.value = state.focus;
    atmosphere.uniforms.uDofStrength.value = state.dof;
    atmosphere.uniforms.uMaxBlur.value = 3.6 + 1.5 * (state.quality > 1 ? 1 : 0);
    atmosphere.uniforms.uNear.value = camera.near;
    atmosphere.uniforms.uFar.value = camera.far;
    atmosphere.uniforms.uAO.value = state.ao;
    atmosphere.uniforms.uResolution.value.set(renderer.domElement.width, renderer.domElement.height);

    // sun shafts: project the sun position to screen space
    const sun = env.sunDir;
    const elev = sun.y;
    let visible = elev > 0.015 ? clamp((elev - 0.015) * 6.0, 0, 1) * (1 - env.cloudCover * 0.92) : 0;
    if (visible > 0.001) {
      _v.copy(sun).multiplyScalar(600).add(camera.position).project(camera);
      const sx = _v.x * 0.5 + 0.5, sy = _v.y * 0.5 + 0.5;
      atmosphere.uniforms.uSunUV.value.set(sx, sy);
      // shafts only when the sun is in or just outside the frame (and in front of the camera)
      const off = Math.max(Math.abs(sx - 0.5), Math.abs(sy - 0.5));
      const onScreen = clamp((1.2 - off) / 0.75, 0, 1);
      visible *= _v.z < 1 ? onScreen : 0;
    } else {
      atmosphere.uniforms.uSunUV.value.set(-10, -10);
    }
    state.sunVisible = visible;
    atmosphere.uniforms.uShaftVisible.value = visible > 0.02 && state.shaft > 0.001 ? 1 : 0;
    atmosphere.uniforms.uShaftIntensity.value = state.shaft * visible * 0.55;
    const sc = env.sunVisual || env.sunColor;
    atmosphere.uniforms.uShaftColor.value.setRGB(sc.r, sc.g * 0.86, sc.b * 0.62);

    // bloom reacts to night/weather gently
    const baseBloom = state.quality === 0 ? 0.05 : state.quality === 1 ? 0.10 : 0.14;
    bloom.strength = damp(bloom.strength, baseBloom * (1 + env.night * 0.65) * (1 - env.cloudCover * 0.18), 2.5, dt);
    bloom.threshold = 1.02 - env.night * 0.10;
    grade.uniforms.uTime.value = time;
    grade.uniforms.uNight.value = env.night;
    grade.uniforms.uWarmth.value = env.golden;
    grade.uniforms.uVignette.value = 0.32 + env.night * 0.08;
  }

  function render(dt) {
    if (state.bypass) {
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
    } else {
      composer.render(dt);
    }
  }

  function dispose() {
    composer.dispose?.();
    rt.dispose(); depthTex.dispose();
    bloom.dispose?.();
  }

  setQuality(1);
  setSize(size.x, size.y);

  return {
    composer, renderPass, bloom, atmosphere, grade, output, state,
    setQuality, setSize, update, render, dispose, depthTexture: depthTex,
    setBypass(v) { state.bypass = v; },
  };
}

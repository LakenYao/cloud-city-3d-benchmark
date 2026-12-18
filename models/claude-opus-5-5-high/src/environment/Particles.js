import * as THREE from 'three';
import { SKY_GLSL, SKY_UNIFORMS } from './sky.glsl.js';
import { pickUniforms } from './Sky.js';
import { LAYER_FX } from '../render/Pipeline.js';

/** Soft-particle depth test against the resolved scene depth. */
export const FX_HEAD = /* glsl */ `
uniform sampler2D tDepth; uniform vec2 uNF, uFxRes;
float fxDepth(float z, float soft){
  float d = texture2D(tDepth, gl_FragCoord.xy / uFxRes).r;
  float s = uNF.x * uNF.y / (uNF.y - (uNF.y - uNF.x) * d);
  return smoothstep(0., soft, s - z);
}`;

const quad = () => {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
};

/**
 * Puffs: one draw call for all smoke, steam and mist. Particle state is a pure function
 * of time and a per-instance seed, so it is frame-rate independent and never drifts.
 */
export class Puffs {
  constructor(ctx, emitters, trail = 0) {
    const A = { aPos: [], aVel: [], aShape: [], aTint: [], aBirth: [] };
    const rng = ctx.rng.fork('puffs' + trail);
    for (const e of emitters) for (let i = 0; i < e.n; i++) {
      A.aPos.push(e.x + rng.gauss() * (e.sx ?? 0.05), e.y + rng.gauss() * (e.sy ?? 0), e.z + rng.gauss() * (e.sz ?? e.sx ?? 0.05));
      A.aVel.push((e.vx ?? 0) + rng.gauss() * 0.12, e.vy ?? 1, (e.vz ?? 0) + rng.gauss() * 0.12, e.wind ?? 1);
      A.aShape.push(e.life * rng.range(0.8, 1.25), e.s0, e.s1, (i + rng.next()) / e.n);
      A.aTint.push(...(e.color ?? [1, 1, 1]), e.alpha ?? 0.4);
      A.aBirth.push(-1);
    }
    for (let i = 0; i < trail; i++) { A.aPos.push(0, -999, 0); A.aVel.push(0, 1, 0, 1); A.aShape.push(1, 0.1, 1, rng.next()); A.aTint.push(1, 1, 1, 0); A.aBirth.push(0); }
    const g = quad();
    this.count = A.aBirth.length;
    for (const [k, n] of [['aPos', 3], ['aVel', 4], ['aShape', 4], ['aTint', 4], ['aBirth', 1]]) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(A[k]), n));
    g.instanceCount = this.count;
    const { U } = ctx;
    const m = new THREE.ShaderMaterial({
      uniforms: { ...pickUniforms(U, SKY_UNIFORMS), ...ctx.fxUniforms, uWind: U.uWind },
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `
        attribute vec3 aPos; attribute vec4 aVel, aShape, aTint; attribute float aBirth;
        uniform float uTime; uniform vec3 uWind; varying vec2 vP; varying vec4 vC; varying float vZ, vA, vSeed, vSize; varying vec3 vW;
        void main(){
          float life = aShape.x, a = aBirth < 0. ? fract(uTime / life + aShape.w) : (uTime - aBirth) / life;
          if (a < 0. || a > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
          float t = a * life, s = mix(aShape.y, aShape.z, pow(a, .62));
          vec3 p = aPos + aVel.xyz * (1. - exp(-t * .55)) / .55 + uWind * aVel.w * t * t / (t + 1.6) * 1.15;
          p += vec3(sin(t * 1.1 + aShape.w * 40.), 0., cos(t * .9 + aShape.w * 63.)) * a * .5 * aShape.z * .4;
          vec4 w = modelMatrix * vec4(p, 1.), v = viewMatrix * w; vW = w.xyz;
          float r = aShape.w * 43. + t * .16, c = cos(r), q = sin(r);
          v.xy += mat2(c, q, -q, c) * position.xy * s;
          vZ = -v.z; vP = position.xy; vC = aTint; vA = smoothstep(0., .12, a) * pow(1. - a, 1.4); vSeed = aShape.w; vSize = s; gl_Position = projectionMatrix * v;
        }`,
      fragmentShader: `
        varying vec2 vP; varying vec4 vC; varying float vZ, vA, vSeed, vSize; varying vec3 vW; ${FX_HEAD} ${SKY_GLSL}
        void main(){
          float r = dot(vP, vP); if (r > 1.) discard;
          float n = texture(uNoise, vec3(vP * .17 + vSeed * 7., vSeed * 3. + uTime * .02)).r;
          float n2 = texture(uNoise, vec3(vP * .46 + vSeed * 3., vSeed * 5. - uTime * .03)).g;
          float a = pow(1. - r, 1.2) * smoothstep(.95, .15, (1. - n) * 1.25 + (1. - n2) * .55 - .28 + r * .35) * vC.a * vA * fxDepth(vZ, min(1.2, vSize)) * smoothstep(.6, 3., vZ);
          if (a < .003) discard;
          vec3 N = normalize(vec3(vP, sqrt(1. - r) + .4));
          vec3 L = (uMid * .42 + uCloudAmb * .5) + uLightColor * (.11 + .13 * clamp(dot(mat3(viewMatrix) * uLightDir, N), 0., 1.));
          L += vec3(1., .55, .25) * uNight * .10 * exp(-max(0., vW.y - 8.) * .12) * step(-5., vW.y) + vec3(1., .5, .2) * step(vW.y, -5.) * .18 * uEngineGlow;
          gl_FragColor = vec4(vC.rgb * L * a, a);
        }`,
    });
    this.mesh = new THREE.Mesh(g, m);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(LAYER_FX);
    this.mesh.renderOrder = 5;
    this.mesh.name = 'puffs';
    this.next = 0;
    this.full = this.count;
  }
  /** Emit one particle from a moving source (object-pooled ring buffer). */
  emit(time, x, y, z, vx, vy, vz, life, s0, s1, color, alpha) {
    const i = this.next, a = this.mesh.geometry.attributes;
    this.next = (i + 1) % this.count;
    a.aPos.setXYZ(i, x, y, z); a.aVel.setXYZW(i, vx, vy, vz, 1);
    a.aShape.setXYZW(i, life, s0, s1, (i * 0.618) % 1); a.aTint.setXYZW(i, ...color, alpha); a.aBirth.setX(i, time);
    for (const k in a) if (a[k].isInstancedBufferAttribute) { a[k].addUpdateRange?.(i * a[k].itemSize, a[k].itemSize); a[k].needsUpdate = true; }
  }
}

/** Rain streaks, snowflakes and sunlit dust wrapped in a box that follows the camera. */
export class Precipitation {
  constructor(ctx) {
    const N = 9000, g = quad(), s = new Float32Array(N * 4), rng = ctx.rng.fork('rain');
    for (let i = 0; i < s.length; i++) s[i] = rng.next();
    g.setAttribute('aSeed', new THREE.InstancedBufferAttribute(s, 4));
    g.instanceCount = N;
    this.N = N;
    this.uniforms = { ...pickUniforms(ctx.U, SKY_UNIFORMS), ...ctx.fxUniforms, uWind: ctx.U.uWind, uRain: { value: 0 }, uSnowf: { value: 0 }, uDust: { value: 0 }, uFall: { value: new THREE.Vector3() }, uCam: { value: new THREE.Vector3() } };
    const m = new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, // rain quads hang downwards, which reverses their winding
      vertexShader: `
        attribute vec4 aSeed; uniform float uTime, uRain, uSnowf, uDust; uniform vec3 uFall, uCam, uWind; varying vec2 vP; varying float vZ, vA, vK;
        void main(){
          float k = aSeed.w; // which population this instance belongs to
          float amt = uRain + uSnowf; bool rain = uRain >= uSnowf;
          float dust = step(k, .07) * uDust * (1. - clamp(amt * 2., 0., 1.));
          float on = max(step(k, amt), dust);
          if (on < .02) { gl_Position = vec4(2., 2., 2., 1.); return; }
          vec3 B = rain && dust < .5 ? vec3(46., 40., 46.) : vec3(54., 34., 54.);
          if (dust > .0) B = vec3(34., 22., 34.);
          vec3 p = aSeed.xyz * B;
          if (dust > 0.) p += uWind * uTime * .5 + vec3(sin(uTime * .3 + aSeed.x * 40.), sin(uTime * .23 + aSeed.y * 50.), cos(uTime * .27 + aSeed.z * 30.)) * .8;
          else { p += uFall * (.85 + .3 * fract(k * 37.)); if (!rain) p += vec3(sin(uTime * 1.1 + aSeed.x * 50.), 0., cos(uTime * .9 + aSeed.z * 50.)) * .55; }
          p = mod(p - uCam, B) - B * .5 + uCam;
          vec4 v = viewMatrix * vec4(p, 1.); vZ = -v.z;
          if (dust > 0.) { v.xy += position.xy * .016; vK = 2.; vA = dust * smoothstep(17., 8., vZ) * smoothstep(2.5, 5., vZ) * .5; }
          else if (rain) { vec3 dir = normalize(mat3(viewMatrix) * (vec3(0., -30., 0.) + uWind * 9.)); vec2 s = normalize(vec2(-dir.y, dir.x) + 1e-4); v.xyz += dir * position.y * .62 + vec3(s, 0.) * position.x * max(.010, vZ * .0012); vK = 0.; vA = .62; }
          else { v.xy += position.xy * mix(.035, .075, fract(k * 91.)); vK = 1.; vA = .9; }
          vA *= smoothstep(1., 5., vZ) * smoothstep(26., 16., vZ); vP = position.xy; gl_Position = projectionMatrix * v;
        }`,
      fragmentShader: `varying vec2 vP; varying float vZ, vA, vK; ${FX_HEAD} ${SKY_GLSL}
        void main(){ float a = vK < .5 ? (1. - abs(vP.x)) * (1. - abs(vP.y)) : smoothstep(1., .1, length(vP)); a *= vA * fxDepth(vZ, .1); if (a < .004) discard;
          vec3 c = vK > 1.5 ? uLightColor * .5 + uMid * .3 : uMid * .7 + uCloudLit * .45 + uHorizon * .3; gl_FragColor = vec4(c, a); }`,
    });
    this.mesh = new THREE.Mesh(g, m);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(LAYER_FX);
    this.mesh.renderOrder = 20;
    ctx.scene.add(this.mesh);
    ctx.onPreset((p) => (g.instanceCount = Math.round(N * p.detail)));
  }
  update(dt, weather, wind, camera, sunny) {
    const u = this.uniforms;
    u.uRain.value = weather.rain; u.uSnowf.value = weather.snow; u.uDust.value = sunny;
    u.uCam.value.copy(camera.position);
    const rain = weather.rain >= weather.snow;
    u.uFall.value.x += wind.x * (rain ? 7 : 2.4) * dt; u.uFall.value.z += wind.z * (rain ? 7 : 2.4) * dt; u.uFall.value.y -= (rain ? 27 : 2.1) * dt;
    this.mesh.visible = weather.rain + weather.snow + sunny > 0.01;
  }
}

import * as THREE from 'three';
import { SKY_GLSL, SKY_UNIFORMS } from '../environment/sky.glsl.js';
import { pickUniforms } from '../environment/Sky.js';
import { LAYER_FX, LAYER_NOREFLECT } from '../render/Pipeline.js';
import { SITES } from './Layout.js';
import { FX_HEAD } from '../environment/Particles.js';
import { TAU } from '../core/math.js';

/** Rivers, the lake (with planar reflection), and ballistic waterfalls. */
export class Water {
  constructor(ctx) {
    this.ctx = ctx;
    const { U, layout, root } = ctx;
    this.uniforms = {
      ...pickUniforms(U, SKY_UNIFORMS), uRain: { value: 0 }, uFreeze: { value: 0 }, uFlow: { value: 1 },
      tReflect: { value: null }, uReflect: { value: 0 }, uReflMat: { value: new THREE.Matrix4() }, uWind: U.uWind,
    };
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: true, side: THREE.DoubleSide,
      vertexShader: `
        attribute vec2 flow; attribute vec3 info; // flow: metres across/along, info: depth, edge, foam
        varying vec3 vW; varying vec2 vF; varying vec3 vI; varying vec4 vR; uniform mat4 uReflMat;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vF = flow; vI = info; vR = uReflMat * w; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `
        varying vec3 vW; varying vec2 vF; varying vec3 vI; varying vec4 vR;
        uniform float uRain, uFreeze, uFlow, uReflect; uniform sampler2D tReflect; uniform vec3 uWind; ${SKY_GLSL}
        float n(vec3 p){ return texture(uNoise, p).b; }
        float wave(vec2 p){
          #ifdef LAKE
            return n(vec3(p * .075 + uWind.xz * uTime * .010, uTime * .021)) * .9 + n(vec3(p * .21 - uWind.zx * uTime * .016, uTime * .05)) * .42;
          #else
            return n(vec3(p.x * .16, p.y * .07 - uTime * .085 * uFlow, uTime * .02)) + n(vec3(p.x * .42, p.y * .21 - uTime * .20 * uFlow, .5)) * .5;
          #endif
        }
        vec2 ripples(vec2 p){
          vec2 g = vec2(0.);
          for (int i = 0; i < 2; i++) { vec2 q = p * (1.3 + float(i) * .7) + float(i) * 3.7, id = floor(q), f = fract(q) - .5; float r = fract(sin(dot(id, vec2(12.98, 78.2))) * 43758.5); float t = fract(uTime * .9 + r); float d = length(f), w = sin((d - t * .5) * 42.) * smoothstep(.09, 0., abs(d - t * .5)) * (1. - t); g += f / max(d, .02) * w; }
          return g;
        }
        void main(){
          vec2 p = vF; float e = .12; float h0 = wave(p);
          #ifdef LAKE
            float amp = .55 + .5 * length(uWind);
          #else
            float amp = 1.15;
          #endif
          vec2 g = vec2(wave(p + vec2(e, 0.)) - h0, wave(p + vec2(0., e)) - h0) / e * .20 * amp + ripples(vW.xz) * uRain * .16;
          vec3 V = normalize(cameraPosition - vW); float dist = length(cameraPosition - vW);
          g *= 1. / (1. + dist * .012);
          vec3 N = normalize(vec3(-g.x, 1., -g.y));
          float nv = max(dot(N, V), .02), F = .025 + .975 * pow(1. - nv, 5.);
          vec3 R = reflect(-V, N); R.y = abs(R.y);
          vec3 refl = skyGradient(R);
          if (uReflect > 0.) { vec2 ruv = vR.xy / vR.w + N.xz * vec2(.35, .6) * .18; vec4 q = texture2D(tReflect, clamp(ruv, .002, .998)); refl = mix(refl, q.rgb, uReflect); }
          vec3 light = uMid * .55 + uCloudAmb * .25 + uLightColor * max(uLightDir.y, 0.) * .20;
          vec3 shallow = vec3(.12, .30, .27), deep = vec3(.014, .070, .085);
          float dep = clamp(vI.x, 0., 1.);
          vec3 body = mix(shallow, deep, pow(dep, .7)) * light;
          float foamN = n(vec3(p.x * .55, p.y * .16 - uTime * .22 * uFlow, .2)) * .6 + n(vec3(p.x * 1.3, p.y * .5 - uTime * .55 * uFlow, .7)) * .5;
          float foam = smoothstep(.66 - vI.z * .24 - vI.y * .10, .94 - vI.z * .20, foamN) * clamp(vI.z * 1.4 + vI.y * .35, 0., 1.);
          vec3 c = mix(body, refl, F);
          float sp = pow(max(dot(R, uLightDir), 0.), 380.) * 3.6 + pow(max(dot(R, uLightDir), 0.), 60.) * .10;
          c += uLightColor * sp * (1. - uOvercast);
          c = mix(c, (light * .9 + uLightColor * .10) * (.50 + .55 * foamN), foam);
          /* Warm street light scattered back from the lake at night. */
          c += vec3(1., .55, .22) * uNight * .018 * (1. - dep * .4);
          float ice = uFreeze * smoothstep(.95 - uFreeze * .75, 1.05 - uFreeze * .5, 1. - dep + n(vec3(vW.xz * .09, .4)) * .4 - .12);
          c = mix(c, (light * 1.05 + refl * .12) * vec3(.80, .88, .95), ice * .85);
          gl_FragColor = vec4(c, clamp(mix(.50, .96, pow(dep, .45)) + F + foam + ice, 0., 1.));
        }`,
    });
    this.lakeMaterial = this.material.clone();
    this.lakeMaterial.uniforms = this.uniforms;
    this.lakeMaterial.defines = { LAKE: 1 };
    this.#rivers(root, layout);
    this.#lake(root, layout);
    this.#falls(ctx);
    this.reflCam = new THREE.PerspectiveCamera();
    this.rt = null;
    ctx.onPreset((p) => this.#preset(p));
  }

  #rivers(root, layout) {
    const group = new THREE.Group();
    group.name = 'rivers';
    for (const rv of layout.rivers) {
      const P = rv.path, K = 8, pos = [], flow = [], info = [], idx = [], n = Math.floor(P.length / 0.4);
      let rows = 0;
      for (let i = 0; i <= n; i++) {
        const s = (i / n) * P.length, p = P.at(s), t = P.tangent(s, [0, 0, 0], 0.5), l = Math.hypot(t[0], t[2]) || 1;
        if (!layout.inside(p[0], p[2], -0.8)) break;
        const steep = Math.min(1, Math.max(0, -t[1] - 0.06) * 3.2);
        for (let k = 0; k <= K; k++) {
          const u = (k / K) * 2 - 1, w = (rv.w + 0.75) * u, x = p[0] - (t[2] / l) * w, z = p[2] + (t[0] / l) * w;
          const y = p[1] - Math.abs(u) * 0.02, d = Math.max(0, y - layout.groundAt(x, z));
          pos.push(x, y, z); flow.push(w, s); info.push(Math.min(1, d / 0.95), Math.abs(u), steep);
          if (i < n && k < K) { const q = rows * (K + 1) + k; idx.push(q, q + K + 1, q + 1, q + 1, q + K + 1, q + K + 2); }
        }
        rows++;
      }
      const max = rows * (K + 1);
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('flow', new THREE.Float32BufferAttribute(flow, 2));
      g.setAttribute('info', new THREE.Float32BufferAttribute(info, 3));
      g.setIndex(idx.filter((_, i, a) => { const t = i - (i % 3); return a[t] < max && a[t + 1] < max && a[t + 2] < max; }));
      const m = new THREE.Mesh(g, this.material);
      m.renderOrder = 1100;
      group.add(m);
    }
    root.add(group);
  }

  #lake(root, layout) {
    const L = SITES.lake, pos = [], flow = [], info = [], idx = [], A = 72, B = 14;
    for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) {
      const a = (i / A) * TAU, t = j / B;
      // Walk outward until just past the shoreline.
      const c = Math.cos(a), s = Math.sin(a);
      const q = layout.lakeQ(L.x + c * L.rx, L.z + s * L.rz), k = (1.06 / q) * t;
      const x = L.x + c * L.rx * k, z = L.z + s * L.rz * k, y = L.y;
      const d = Math.max(0, y - layout.groundAt(x, z));
      pos.push(x, y, z); flow.push(x, z); info.push(Math.min(1, d / 1.7), 0, 0);
      if (j < B && i < A) { const b = j * (A + 1) + i; idx.push(b, b + 1, b + A + 1, b + 1, b + A + 2, b + A + 1); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('flow', new THREE.Float32BufferAttribute(flow, 2));
    g.setAttribute('info', new THREE.Float32BufferAttribute(info, 3));
    g.setIndex(idx);
    this.lake = new THREE.Mesh(g, this.lakeMaterial);
    this.lake.name = 'lake';
    this.lake.renderOrder = 1101;
    root.add(this.lake);
  }

  /** Sheets follow the parabola of free fall, so streaks stretch as the water accelerates. */
  #falls(ctx) {
    const { root, layout, U } = ctx;
    const pos = [], uv = [], seed = [], idx = [];
    this.fallBases = [];
    const add = (p, dir, w, v0, yEnd, layers) => {
      const g = 16, T = Math.sqrt((2 * (p[1] - yEnd)) / g), N = 46, K = 7, side = [-dir[1], dir[0]];
      for (let l = 0; l < layers; l++) {
        const base = pos.length / 3, sp = v0 * (1 - l * 0.16);
        for (let i = 0; i <= N; i++) {
          const t = (i / N) * T;
          for (let k = 0; k <= K; k++) {
            const u = (k / K) * 2 - 1, spread = w * (1 + t * 0.10 + l * 0.06);
            const bow = (1 - u * u) * 0.35, f = sp * t + bow - l * 0.18;
            pos.push(p[0] + dir[0] * f + side[0] * u * spread, p[1] - 0.5 * g * t * t - l * 0.05, p[2] + dir[1] * f + side[1] * u * spread);
            uv.push(u * spread, t); seed.push(l + p[0], i / N, 1 - Math.abs(u));
            if (i < N && k < K) { const q = base + i * (K + 1) + k; idx.push(q, q + 1, q + K + 1, q + 1, q + K + 2, q + K + 1); }
          }
        }
      }
      this.fallBases.push({ x: p[0] + dir[0] * v0 * T, y: yEnd, z: p[2] + dir[1] * v0 * T, w, top: p });
    };
    const edge = (path, w, v0, yEnd, n) => {
      let s = path.length;
      for (let q = path.length; q > 0; q -= 0.2) { const p = path.at(q); if (layout.inside(p[0], p[2], -0.5)) { s = q; break; } }
      const p = path.at(s), t = path.tangent(s), l = Math.hypot(t[0], t[2]);
      add([p[0], p[1] + 0.03, p[2]], [t[0] / l, t[2] / l], w, v0, yEnd, n);
    };
    edge(layout.outflow, 2.5, 2.6, -74, 3);
    edge(layout.westfall, 1.6, 2.2, -74, 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 3));
    g.setIndex(idx);
    const m = new THREE.ShaderMaterial({
      uniforms: { ...this.uniforms, ...ctx.fxUniforms }, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide,
      vertexShader: `attribute vec3 seed; varying vec2 vUv; varying vec3 vS; varying vec3 vW; varying float vZ; uniform vec3 uWind;
        void main(){ vUv = uv; vS = seed; vec4 w = modelMatrix * vec4(position, 1.); w.xyz += uWind * seed.y * seed.y * 5.; vW = w.xyz; vec4 v = viewMatrix * w; vZ = -v.z; gl_Position = projectionMatrix * v; }`,
      fragmentShader: `varying vec2 vUv; varying vec3 vS; varying vec3 vW; varying float vZ; uniform float uFlow; ${FX_HEAD} ${SKY_GLSL}
        void main(){
          float t = vUv.y, k = t - uTime * 1.;
          float wx = vUv.x + (texture(uNoise, vec3(vUv.x * .12, k * .3, vS.x * .7)).b - .5) * 1.6;
          float a = texture(uNoise, vec3(wx * .21 + vS.x, k * .42, vS.x)).b, b = texture(uNoise, vec3(wx * .63, k * 1.25, vS.x + .3)).b, c = texture(uNoise, vec3(wx * 1.7, k * 2.4, vS.x + .6)).g;
          float brk = vS.y;
          float dens = smoothstep(mix(.30, .62, brk) - (uFlow - 1.) * .12, mix(.52, .95, brk), a * .65 + b * .42);
          dens *= smoothstep(0., .28, vS.z) * (.62 + .6 * c) * smoothstep(1., .55, brk);
          vec3 L = uMid * .55 + uCloudAmb * .35 + uLightColor * .17;
          vec3 col = mix(vec3(.34, .52, .56), vec3(.97), smoothstep(.0, .30, brk + c * .26 - .10)) * L * (.55 + .75 * b + .25 * c);
          float al = clamp(dens, 0., .88) * fxDepth(vZ, .6);
          if (al < .004) discard;
          gl_FragColor = vec4(col, al);
        }`,
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.name = 'waterfalls';
    mesh.layers.set(LAYER_FX);
    mesh.frustumCulled = false;
    root.add(mesh);
  }

  #preset(p) {
    this.reflectScale = p.reflect;
    this.rt?.dispose();
    this.rt = p.reflect ? new THREE.WebGLRenderTarget(Math.round(1280 * p.reflect), Math.round(720 * p.reflect), { type: THREE.HalfFloatType, samples: 0 }) : null;
    this.uniforms.tReflect.value = this.rt?.texture ?? null;
    if (!this.rt) this.uniforms.uReflect.value = 0;
  }

  update(dt, weather) {
    this.uniforms.uRain.value = weather.rain;
    this.uniforms.uFreeze.value = weather.cover;
    // Rivers run faster when the cistern is full.
    this.uniforms.uFlow.value = 0.65 + weather.reservoir * 0.7;
  }

  /** Mirrors the camera across the lake and renders the scene from below the surface. */
  renderReflection(renderer, scene, camera) {
    if (!this.rt) return;
    const y = this.lake.getWorldPosition(new THREE.Vector3()).y + SITES.lake.y;
    const c = camera.position, d = Math.hypot(c.x - SITES.lake.x, c.z - SITES.lake.z);
    const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const seen = c.y > y + 0.2 && d < 125 && fr.intersectsObject(this.lake);
    const target = seen ? 1 - THREE.MathUtils.smoothstep(d, 90, 125) : 0;
    this.uniforms.uReflect.value = target;
    if (!seen) { this.mirrorAge = 9; return; }
    // A second look at the whole city is the dearest pass, so from mid distance it runs every other frame.
    this.mirrorAge = (this.mirrorAge ?? 9) + 1;
    if (d > 45 && this.mirrorAge < 2) return;
    this.mirrorAge = 0;
    const r = this.reflCam;
    const q = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
    q.y *= -1; up.y *= -1;
    r.position.set(c.x, 2 * y - c.y, c.z);
    r.up.copy(up);
    r.lookAt(r.position.clone().add(q));
    r.near = camera.near; r.far = 900;
    r.projectionMatrix.copy(camera.projectionMatrix);
    r.updateMatrixWorld();
    // Oblique near plane: clip everything below the water.
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, y - 0.05, 0)).applyMatrix4(r.matrixWorldInverse);
    const cp = new THREE.Vector4(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant), P = r.projectionMatrix, e = P.elements;
    const k = new THREE.Vector4((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    cp.multiplyScalar(2 / cp.dot(k));
    e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w;
    r.projectionMatrixInverse.copy(P).invert();
    this.uniforms.uReflMat.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(P).multiply(r.matrixWorldInverse);
    r.layers.set(0);
    const old = this.uniforms.tReflect.value;
    this.uniforms.tReflect.value = null;
    this.lake.visible = false;
    renderer.autoClear = true;
    renderer.setRenderTarget(this.rt);
    renderer.render(scene, r);
    this.lake.visible = true;
    this.uniforms.tReflect.value = old;
  }
  dispose() { this.rt?.dispose(); }
}
export { LAYER_NOREFLECT };

// Endless ocean of clouds: a procedural fbm cloud sea plus instanced, camera-facing cumulus puffs
// arranged in several depth layers and drifting with the wind.
import * as THREE from 'three';
import { SEED, WORLD } from './geography.js';
import { RNG, TAU, clamp, lerp, smoothstep, fbm2D, valueNoise2D } from '../core/utils.js';

function makeCloudTexture(seed = 1) {
  const W = 320, H = 200;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const rng = new RNG(seed);
  const baseY = H * 0.88;
  // solid cumulus body: many overlapping saturated lobes arching up from a flat base
  const N = 46;
  for (let i = 0; i < N; i++) {
    const u = rng.range(-1, 1) * (rng.chance(0.5) ? 0.92 : 0.7);
    const cx = W * 0.5 + u * W * 0.33;
    const arch = Math.sqrt(Math.max(0, 1 - u * u));
    const r = rng.range(22, 46) * (0.55 + 0.5 * arch);
    const pill = i < 10 ? rng.range(8, 30) : 0;
    const cy = Math.min(baseY - r * 0.3, baseY - r * 0.62 - arch * rng.range(16, 58) - pill);
    const ry = r * rng.range(0.72, 0.96);
    const g = ctx.createRadialGradient(cx, cy, r * 0.12, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,0.96)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.88)');
    g.addColorStop(0.82, 'rgba(255,255,255,0.42)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.translate(cx, cy); ctx.scale(1, ry / r); ctx.translate(-cx, -cy);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // small crown puffs on top for a crisp, recognisable silhouette
  for (let i = 0; i < 14; i++) {
    const u = rng.range(-0.65, 0.65);
    const arch = Math.sqrt(Math.max(0, 1 - u * u));
    const cx = W * 0.5 + u * W * 0.33;
    const cy = baseY - arch * H * rng.range(0.46, 0.62) + rng.range(-4, 10);
    const r = rng.range(12, 26);
    const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.6, 'rgba(255,255,255,0.7)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill();
  }
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const u = x / W, v = y / H;
      let a = d[i + 3] / 255;
      // gentle billow erosion at the edges only; cores stay dense
      const n = fbm2D(x * 0.024 + seed * 3.1, y * 0.024 + seed * 1.7, SEED + seed * 7, 3);
      const n2 = valueNoise2D(x * 0.085 + 3, y * 0.085 + 5, seed + 9);
      const fit = smoothstep(0.24, 0.58, n * 0.8 + n2 * 0.26 + 0.12 + a * 0.32);
      a *= 0.62 + 0.48 * fit;
      // clean silhouette: fade at the sides, flat shaded base and wispy top rim
      const side = smoothstep(0.02, 0.14, u) * smoothstep(0.98, 0.86, u);
      const bottom = smoothstep(1.0, 0.88, v);
      const top = smoothstep(0.0, 0.07, v);
      a *= side * bottom * (0.35 + 0.65 * top);
      a = clamp(a * 1.35, 0, 1);
      // baked vertical shading: warm sunlit crown, cool dense belly
      const lump = (n2 - 0.5) * 0.55 + (n - 0.5) * 0.5;
      const lum = clamp(0.34 + 0.66 * Math.pow(1 - v, 1.0) + lump * 0.34 - (1 - a) * 0.1, 0.06, 1.0);
      d[i] = Math.round(lum * 255);
      d[i + 1] = Math.round(lum * 255);
      d[i + 2] = Math.round(lum * 255);
      d[i + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

const SeaShader = {
  vertexShader: /* glsl */`
    varying vec3 vWorld;
    varying vec2 vUv;
    #include <fog_pars_vertex>
    void main() {
      vUv = uv;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorld = wp.xyz;
      vec4 mvPosition = viewMatrix * wp;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }
  `,
  fragmentShader: /* glsl */`
    uniform float uTime, uCoverage, uStorm, uNight, uGolden, uSnow;
    uniform vec3 uLit, uShadow, uWarm, uFog, uLightDir;
    varying vec3 vWorld;
    varying vec2 vUv;
    #include <fog_pars_fragment>
    float hash21(vec2 p){ p = fract(p * vec2(127.34, 311.21)); p += dot(p, p + 34.32); return fract(p.x * p.y); }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
    }
    float fbm(vec2 p){
      float a = 0.5, s = 0.0;
      for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
      return s;
    }
    float heightAt(vec2 p) {
      float drift = uTime * 0.018;
      vec2 q = p * 0.0128 + vec2(drift, drift * 0.35);
      float warp = fbm(q * 1.4 + vec2(3.1, -1.7) + drift * 0.6);
      float h = fbm(q * 2.1 + warp * 1.6);
      h += 0.30 * fbm(q * 4.2 - warp * 0.9 + vec2(8.0, 2.0));
      h += 0.055 * fbm(q * 8.5 + vec2(-4.0, 7.0));
      return h;
    }
    void main() {
      vec2 p = vWorld.xz;
      float h = heightAt(p);
      // finite difference normal for billowy lighting
      float e = 2.2;
      float hx = heightAt(p + vec2(e, 0.0));
      float hz = heightAt(p + vec2(0.0, e));
      // pseudo-normal; the sun (or moon) direction drives the cloud relief shading
      vec3 n = normalize(vec3((h - hx) * 4.4, 0.28, (h - hz) * 4.4));
      vec3 ld = normalize(vec3(uLightDir.x * 0.95, max(uLightDir.y, 0.32), uLightDir.z * 0.95));
      float diff = clamp(dot(n, ld), 0.0, 1.0);
      float top = smoothstep(0.36, 0.82, h);
      float valley = smoothstep(0.55, 0.20, h);
      float lit = clamp(0.05 + diff * 1.0 + top * 0.26 - valley * 0.20, 0.0, 1.0);
      vec3 col = mix(uShadow, uLit, lit);
      // warm kiss on sun-facing crests during golden hours
      col += uWarm * smoothstep(0.55, 0.92, h) * (0.25 + 0.55 * diff) * uGolden * 0.55;
      // overcast flattens contrast a little (still visibly billowed)
      vec3 flatCol = mix(uShadow, uLit, 0.46 + 0.22 * (h - 0.5));
      col = mix(col, flatCol, uStorm * 0.42);
      col = mix(col, vec3(0.80, 0.85, 0.92) * mix(1.0, 0.42, uNight), uSnow * 0.32 * smoothstep(0.3, 0.8, h));
      // distant cloud sea melts into the horizon haze
      float dist = length(vWorld.xz - cameraPosition.xz);
      col = mix(col, uFog, smoothstep(420.0, 1600.0, dist) * 0.82);
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }
  `,
};

export function createClouds(scene, env) {
  const group = new THREE.Group();
  group.name = 'clouds';
  const rng = new RNG(SEED + 777);

  // ------------------------------------------------------------ cloud sea plane
  const seaUniforms = {
    uTime: { value: 0 },
    uCoverage: { value: 0.2 }, uStorm: { value: 0 }, uNight: { value: 0 }, uGolden: { value: 0.2 }, uSnow: { value: 0 },
    uLit: { value: new THREE.Color(1, 0.94, 0.86) },
    uShadow: { value: new THREE.Color(0.55, 0.66, 0.80) },
    uWarm: { value: new THREE.Color(1.0, 0.55, 0.28) },
    uFog: { value: new THREE.Color(0.9, 0.92, 0.96) },
    uLightDir: { value: new THREE.Vector3(0.4, 0.6, 0.5) },
    fogColor: { value: new THREE.Color(0.8, 0.86, 0.92) },
    fogDensity: { value: 0.001 },
  };
  const seaMat = new THREE.ShaderMaterial({
    uniforms: seaUniforms, ...SeaShader, fog: true, depthWrite: true, side: THREE.FrontSide,
  });
  const seaGeo = new THREE.PlaneGeometry(4200, 4200, 1, 1);
  const sea = new THREE.Mesh(seaGeo, seaMat);
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(0, -47.5, 0);
  sea.name = 'clouds:sea';
  sea.renderOrder = 1;
  sea.frustumCulled = false;
  group.add(sea);

  // ------------------------------------------------------------ instanced puffs
  const texA = makeCloudTexture(11);
  const texB = makeCloudTexture(29);
  const layers = [
    // name, count, radius range, y range, size range, alpha range, threshold range, drift factor, tex
    { name: 'sea', n: 86, rMin: 62, rMax: 260, yMin: -47.0, yMax: -43.2, sMin: 26, sMax: 58, aMin: 0.72, aMax: 1.0, thMin: -0.45, thMax: -0.18, drift: 1.0, tex: texA },
    { name: 'mid', n: 44, rMin: 68, rMax: 170, yMin: -24, yMax: 20, sMin: 18, sMax: 44, aMin: 0.42, aMax: 0.72, thMin: 0.10, thMax: 0.72, drift: 1.25, tex: texB },
    { name: 'high', n: 30, rMin: 80, rMax: 230, yMin: 34, yMax: 72, sMin: 26, sMax: 62, aMin: 0.20, aMax: 0.40, thMin: 0.0, thMax: 0.5, drift: 0.75, tex: texA },
    { name: 'horizon', n: 34, rMin: 250, rMax: 430, yMin: -26, yMax: 34, sMin: 62, sMax: 150, aMin: 0.72, aMax: 0.96, thMin: -0.5, thMax: -0.25, drift: 0.55, tex: texB },
  ];
  const total = layers.reduce((s, l) => s + l.n, 0);
  const baseGeo = new THREE.PlaneGeometry(1, 1, 1, 1);
  const aColor = new Float32Array(total * 4);
  const aThresh = new Float32Array(total);
  const aSeed = new Float32Array(total);
  const data = [];
  let idx = 0;
  for (const L of layers) {
    for (let k = 0; k < L.n; k++) {
      const ang = rng.range(0, TAU);
      // bias radius toward inner edge so screen has a pleasing distribution
      const r = lerp(L.rMin, L.rMax, Math.pow(rng.range(0, 1), 1.25));
      const x = Math.cos(ang) * r, z = Math.sin(ang) * r;
      const y = rng.range(L.yMin, L.yMax);
      const s = rng.range(L.sMin, L.sMax);
      const sy = s * rng.range(0.34, 0.48);
      const drift = L.drift * rng.range(0.7, 1.3);
      const th = rng.range(L.thMin, L.thMax);
      const baseA = rng.range(L.aMin, L.aMax);
      // slight per-puff tint: warm at golden hour, cool otherwise (handled in shader globally)
      const tint = rng.range(0.9, 1.06);
      aColor[idx * 4 + 0] = tint; aColor[idx * 4 + 1] = tint; aColor[idx * 4 + 2] = tint; aColor[idx * 4 + 3] = baseA;
      aThresh[idx] = th; aSeed[idx] = rng.range(0, 1);
      data.push({ x, y, z, r, a0: ang, sx: s * rng.range(1.2, 1.7), sy, drift, phase: rng.range(0, TAU), layer: L.name, bob: rng.range(0.15, 0.5) });
      idx++;
    }
  }
  baseGeo.setAttribute('aColor', new THREE.InstancedBufferAttribute(aColor, 4));
  baseGeo.setAttribute('aThreshold', new THREE.InstancedBufferAttribute(aThresh, 1));
  baseGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(aSeed, 1));

  const puffMaterial = new THREE.ShaderMaterial({
    fog: true, transparent: true, depthWrite: false, depthTest: true,
    uniforms: {
      uMapA: { value: texA }, uMapB: { value: texB },
      uTime: { value: 0 }, uCoverage: { value: 0.2 },
      uShadow: { value: new THREE.Color(0.52, 0.63, 0.78) },
      uLit: { value: new THREE.Color(1.0, 0.96, 0.90) },
      uWarm: { value: new THREE.Color(1.0, 0.58, 0.32) },
      uGolden: { value: 0.2 }, uNight: { value: 0 }, uStorm: { value: 0 },
      fogColor: { value: new THREE.Color(0.8, 0.86, 0.92) }, fogDensity: { value: 0.001 },
    },
    vertexShader: /* glsl */`
      attribute vec4 aColor;
      attribute float aThreshold;
      attribute float aSeed;
      uniform float uTime, uCoverage;
      varying vec2 vUv;
      varying vec4 vColor;
      varying float vFade;
      varying float vSeed;
      #include <fog_pars_vertex>
      void main() {
        vec4 center = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float sx = length(instanceMatrix[0].xyz);
        float sy = length(instanceMatrix[1].xyz);
        vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float breathe = 1.0 + 0.02 * sin(uTime * (0.22 + aSeed * 0.25) + aSeed * 40.0);
        vec3 wp = center.xyz + right * position.x * sx * breathe + up * position.y * sy * breathe;
        vUv = uv;
        vColor = aColor;
        vSeed = aSeed;
        // threshold gates extra puffs as cloud cover rises
        vFade = smoothstep(aThreshold - 0.14, aThreshold + 0.10, uCoverage + 0.16);
        vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
    fragmentShader: /* glsl */`
      uniform sampler2D uMapA, uMapB;
      uniform vec3 uShadow, uLit, uWarm;
      uniform float uGolden, uNight, uStorm, uCoverage;
      varying vec2 vUv;
      varying vec4 vColor;
      varying float vFade;
      varying float vSeed;
      #include <fog_pars_fragment>
      void main() {
        vec4 ta = texture2D(uMapA, vUv);
        vec4 tb = texture2D(uMapB, vUv);
        vec4 t = mix(ta, tb, step(0.5, vSeed));
        float a = t.a * vFade * vColor.a;
        if (a < 0.004) discard;
        vec3 col = mix(uShadow, uLit, t.r) * vColor.rgb;
        // golden-hour glow on sunlit tops
        col += uWarm * smoothstep(0.55, 0.95, t.r) * vUv.y * uGolden * 0.35;
        // weather: storm dims and cools, snow brightens
        col = mix(col, col * vec3(0.72, 0.78, 0.86), uStorm * 0.5);
        col *= mix(1.0, 0.42, uNight);
        gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `,
  });

  const meshes = [];
  let cursor = 0;
  for (const L of layers) {
    const geo = baseGeo.clone();
    // slice attributes for this layer
    const n = L.n;
    const c = new Float32Array(n * 4), th = new Float32Array(n), sd = new Float32Array(n);
    const srcStart = layers.slice(0, layers.indexOf(L)).reduce((s, x) => s + x.n, 0);
    c.set(aColor.subarray(srcStart * 4, (srcStart + n) * 4));
    th.set(aThresh.subarray(srcStart, srcStart + n));
    sd.set(aSeed.subarray(srcStart, srcStart + n));
    geo.setAttribute('aColor', new THREE.InstancedBufferAttribute(c, 4));
    geo.setAttribute('aThreshold', new THREE.InstancedBufferAttribute(th, 1));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(sd, 1));
    const mat = puffMaterial.clone();
    mat.uniforms = THREE.UniformsUtils.clone(puffMaterial.uniforms);
    // share uniform objects so updates are global
    for (const key of Object.keys(puffMaterial.uniforms)) mat.uniforms[key] = puffMaterial.uniforms[key];
    // per-layer texture
    mat.uniforms.uMapB = { value: L.tex };
    const mesh = new THREE.InstancedMesh(geo, mat, n);
    mesh.name = `clouds:${L.name}`;
    mesh.frustumCulled = false;
    mesh.renderOrder = 6;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.userData.items = data.slice(srcStart, srcStart + n);
    mesh.userData.layer = L;
    meshes.push(mesh);
    group.add(mesh);
    cursor += n;
  }
  // patch: replace shared uMapB per mesh after clone (keep other shared uniforms)
  meshes.forEach((mesh) => {
    const L = mesh.userData.layer;
    const m = mesh.material;
    m.uniforms.uMapA = puffMaterial.uniforms.uMapA;
    m.uniforms.uMapB = { value: L.tex };
  });

  const dummy = new THREE.Object3D();
  const wind = new THREE.Vector2(1.0, 0.28).normalize();
  let simTime = 0;

  function update(dt, camera) {
    simTime += dt;
    const t = simTime;
    // sea plane follows camera horizontally so it always reaches the horizon
    sea.position.x = camera.position.x;
    sea.position.z = camera.position.z;

    const speed = env.wind * 2.4;
    for (const mesh of meshes) {
      const items = mesh.userData.items;
      const L = mesh.userData.layer;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        // slow orbital drift around the island keeps the central bore clear of cloud puffs
        const ang = it.a0 + (speed * it.drift * 0.5 / Math.max(it.r, 28)) * (t + it.phase * 30);
        const x = Math.cos(ang) * it.r;
        const z = Math.sin(ang) * it.r;
        const y = it.y + Math.sin(t * 0.14 + it.phase) * it.bob;
        dummy.position.set(x, y, z);
        dummy.scale.set(it.sx, it.sy, 1);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  }

  function applyEnv(env) {
    seaUniforms.uTime.value = simTime;
    seaUniforms.uCoverage.value = env.cloudCover;
    seaUniforms.uStorm.value = env.storm;
    seaUniforms.uNight.value = env.night;
    seaUniforms.uGolden.value = env.golden;
    seaUniforms.uSnow.value = env.snowCover;
    // lit / shadow cloud colours derived from sky + light
    // Cloud lighting: sunlit tops take the warm light colour, shadowed flanks fall to deep sky blue
    const dayMul = lerp(1.0, 0.42, env.night);
    seaUniforms.uLit.value.copy(env.lightColor).lerp(env.sunColor, 0.25).multiplyScalar(lerp(0.98, 0.55, env.night));
    seaUniforms.uLit.value.lerp(new THREE.Color('#eef2f7').multiplyScalar(dayMul), clamp(env.cloudCover * 0.55, 0, 0.6));
    seaUniforms.uShadow.value.copy(env.ambientSky).lerp(env.skyZenith, 0.5).lerp(env.skyHorizon, 0.10).multiplyScalar(lerp(0.52, 0.5, env.night));
    seaUniforms.uShadow.value.lerp(new THREE.Color('#59667e').multiplyScalar(lerp(0.95, 0.32, env.night)), clamp(env.cloudCover * 0.6, 0, 0.55));
    seaUniforms.uWarm.value.copy(env.sunsetColor);
    seaUniforms.uFog.value.copy(env.fogColor).lerp(env.skyHorizon, 0.42);
    seaUniforms.fogColor.value.copy(env.fogColor);
    seaUniforms.fogDensity.value = env.fogDensity;
    seaUniforms.uLightDir.value.copy(env.lightDir);

    const pu = puffMaterial.uniforms;
    pu.uTime.value = simTime;
    pu.uCoverage.value = env.cloudCover;
    pu.uGolden.value = env.golden;
    pu.uNight.value = env.night;
    pu.uStorm.value = env.storm;
    pu.uShadow.value.copy(seaUniforms.uShadow.value);
    pu.uLit.value.copy(seaUniforms.uLit.value);
    pu.uWarm.value.copy(env.sunsetColor);
    pu.fogColor.value.copy(seaUniforms.uFog.value);
    pu.fogDensity.value = env.fogDensity * 0.85;
  }

  return {
    group, meshes, sea, update, applyEnv, puffMaterial, seaMaterial: seaMat,
    dispose() { texA.dispose(); texB.dispose(); seaGeo.dispose(); seaMat.dispose(); },
  };
}

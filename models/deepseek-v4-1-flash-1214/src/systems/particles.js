// Particle systems: chimney & engine smoke, waterfall mist, drifting dust/fireflies at dusk,
// wind-driven rain streaks and gently swirling snow. All are single-draw-call GPU point/line
// systems driven by CPU simulation (smoke/mist/dust) or entirely in vertex shaders (precipitation).
import * as THREE from 'three';
import { TAU, clamp, lerp, mod, fract, smoothstep, RNG } from '../core/utils.js';
import { WORLD } from '../world/geography.js';

function makeSoftDotTexture(size = 64, hard = 0.0) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25 + hard * 0.3, 'rgba(255,255,255,0.85)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.25)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
}

export function createParticles(scene, worldRoot, mats, opts = {}) {
  const smokeSources = opts.smokeSources || [];
  const dynamicSmoke = opts.dynamicSmoke || null;
  const fovRef = { value: 42 };
  const quality = { particleMul: 1.0 };
  const rng = new RNG(0x5eed);

  // =================================================================================
  // A. SMOKE + MIST  (CPU simulated, soft point sprites in worldRoot space)
  // =================================================================================
  const SMOKE_N = 1900;
  const smokeGeo = new THREE.BufferGeometry();
  const sPos = new Float32Array(SMOKE_N * 3);
  const sSize = new Float32Array(SMOKE_N);
  const sAlpha = new Float32Array(SMOKE_N);
  const sWarm = new Float32Array(SMOKE_N);
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3).setUsage(THREE.DynamicDrawUsage));
  smokeGeo.setAttribute('aSize', new THREE.BufferAttribute(sSize, 1).setUsage(THREE.DynamicDrawUsage));
  smokeGeo.setAttribute('aAlpha', new THREE.BufferAttribute(sAlpha, 1).setUsage(THREE.DynamicDrawUsage));
  smokeGeo.setAttribute('aWarm', new THREE.BufferAttribute(sWarm, 1).setUsage(THREE.DynamicDrawUsage));
  smokeGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 5, 0), 150);

  const smokeUniforms = {
    uMap: { value: mats.raw.smoke },
    uLit: { value: new THREE.Color(0.82, 0.8, 0.76) },
    uShadow: { value: new THREE.Color(0.36, 0.38, 0.43) },
    uScale: { value: 1000 },
    uOpacity: { value: 1.0 },
  };
  const smokeMat = new THREE.ShaderMaterial({
    uniforms: smokeUniforms,
    transparent: true, depthWrite: false, depthTest: true,
    vertexShader: /* glsl */`
      attribute float aSize; attribute float aAlpha; attribute float aWarm;
      uniform float uScale;
      varying float vAlpha; varying float vWarm;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = max(1.0, -mv.z);
        gl_PointSize = clamp(aSize * uScale / d, 1.0, 420.0);
        vAlpha = aAlpha; vWarm = aWarm;
      }`,
    fragmentShader: /* glsl */`
      uniform sampler2D uMap; uniform vec3 uLit; uniform vec3 uShadow; uniform float uOpacity;
      varying float vAlpha; varying float vWarm;
      void main() {
        float a = texture2D(uMap, gl_PointCoord).a;
        a *= vAlpha * uOpacity;
        if (a < 0.004) discard;
        vec3 col = mix(uShadow, uLit, clamp(vWarm, 0.0, 1.0));
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const smokePoints = new THREE.Points(smokeGeo, smokeMat);
  smokePoints.name = 'smokeMist'; smokePoints.frustumCulled = false; smokePoints.renderOrder = 4;
  worldRoot.add(smokePoints);

  const smoke = [];
  for (let i = 0; i < SMOKE_N; i++) smoke.push({ active: false, kind: 'smoke', x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, age: 0, life: 1, s0: 0.3, s1: 1.2, seed: 0, base: 0, warm: 0.5, fade: 1, boost: 1 });
  const emitAcc = new Map();

  // waterfall mist source
  const outDir = new THREE.Vector2(Math.cos(WORLD_WF_ANGLE()), Math.sin(WORLD_WF_ANGLE()));
  function WORLD_WF_ANGLE() { return 0.794; }
  const WF = { x: 36.37, z: 37.01 };
  const mist = { x: WF.x + outDir.x * 6.4, y: WORLD.waterfallBottomY + 0.8, z: WF.z + outDir.y * 6.4, acc: 0 };

  function spawn(kind, x, y, z, w, rate, intensity, windX, windZ) {
    for (let i = 0; i < SMOKE_N; i++) {
      const p = smoke[i];
      if (p.active) continue;
      p.active = true; p.kind = kind;
      if (kind === 'mist') {
        const a = rng.range(0, TAU), rr = rng.range(0, 2.6);
        p.x = x + Math.cos(a) * rr + rng.range(-0.6, 0.6);
        p.y = y + rng.range(-1.6, 0.9);
        p.z = z + Math.sin(a) * rr + rng.range(-0.6, 0.6);
        p.vx = outDir.x * rng.range(0.2, 1.1) + rng.range(-0.3, 0.3) + windX * 0.25;
        p.vy = rng.range(0.45, 1.5);
        p.vz = outDir.y * rng.range(0.2, 1.1) + rng.range(-0.3, 0.3) + windZ * 0.25;
        p.life = rng.range(2.6, 5.2); p.age = 0;
        p.s0 = rng.range(2.0, 3.6); p.s1 = rng.range(5.5, 9.5);
        p.warm = 0.55; p.fade = 0.34; p.seed = rng.range(0, TAU); p.base = 0.24 * intensity;
        p.boost = 1.4;
        return true;
      }
      // smoke
      p.x = x + rng.range(-0.18, 0.18) * w;
      p.y = y + rng.range(0, 0.15) * w;
      p.z = z + rng.range(-0.18, 0.18) * w;
      const sp = rng.range(0.7, 1.15);
      p.vx = rng.range(-0.18, 0.18) + windX * 0.35 * sp;
      p.vy = rng.range(1.05, 1.75) * (0.8 + w * 0.16) * sp;
      p.vz = rng.range(-0.18, 0.18) + windZ * 0.35 * sp;
      p.life = rng.range(3.4, 6.2) * (0.8 + w * 0.18);
      p.age = 0;
      p.s0 = w * rng.range(0.62, 0.95);
      p.s1 = w * rng.range(2.3, 3.8);
      p.warm = rng.range(0.42, 0.78);
      p.fade = 0.5;
      p.seed = rng.range(0, TAU);
      p.base = 0.3 + 0.2 * intensity;
      p.boost = 0.8 + 0.5 * intensity;
      return true;
    }
    return false;
  }

  function updateSmoke(dt, time, env, windVec, animSpeed) {
    const aDt = dt * Math.max(0.001, animSpeed);
    // --- emission
    const emitters = smokeSources;
    for (let e = 0; e < emitters.length; e++) {
      const em = emitters[e];
      const rate = (em.rate ?? 1.0) * (0.72 + 0.5 * windVec.length()) * quality.particleMul;
      const acc = (emitAcc.get(em) || 0) + rate * aDt;
      const n = Math.floor(acc);
      emitAcc.set(em, acc - n);
      const ix = em.x, iy = em.y, iz = em.z, iw = em.w ?? 1;
      for (let k = 0; k < n; k++) spawn('smoke', ix, iy, iz, iw, rate, 1, windVec.x, windVec.z);
    }
    // dynamic train puffs
    if (dynamicSmoke) {
      const dyn = dynamicSmoke();
      for (let e = 0; e < dyn.length; e++) {
        const em = dyn[e];
        const acc = (emitAcc.get(em) || 0) + (em.rate ?? 2.6) * (em.intensity ?? 1) * aDt * 1.4;
        const n = Math.floor(acc);
        emitAcc.set(em, acc - n);
        for (let k = 0; k < n; k++) spawn('smoke', em.x, em.y, em.z, em.w ?? 0.55, 1, 0.8, windVec.x, windVec.z);
      }
    }
    // waterfall mist
    mist.acc += 46 * aDt * quality.particleMul * (0.7 + 0.4 * env.wind);
    const mn = Math.min(6, Math.floor(mist.acc));
    mist.acc -= mn;
    for (let k = 0; k < mn; k++) spawn('mist', mist.x, mist.y, mist.z, 1, 1, 1 + env.wind * 0.3, windVec.x, windVec.z);

    // --- simulate
    let count = 0;
    for (let i = 0; i < SMOKE_N; i++) {
      const p = smoke[i];
      if (!p.active) { sAlpha[i] = 0; sSize[i] = 0; continue; }
      p.age += aDt;
      if (p.age >= p.life) { p.active = false; sAlpha[i] = 0; sSize[i] = 0; continue; }
      const k = p.age / p.life;
      if (p.kind === 'mist') {
        const drag = Math.exp(-0.45 * aDt);
        p.vx = p.vx * drag + windVec.x * 0.22 * aDt;
        p.vz = p.vz * drag + windVec.z * 0.22 * aDt;
        p.vy = p.vy * Math.exp(-0.5 * aDt) + 0.12 * aDt;
      } else {
        // smoke rises, slows, spreads with wind & turbulence
        const drag = Math.exp(-0.78 * aDt);
        const tx = windVec.x * (0.9 + 0.5 * k) + Math.sin(p.seed + time * 0.55 + p.age * 0.9) * 0.22;
        const tz = windVec.z * (0.9 + 0.5 * k) + Math.cos(p.seed * 1.3 + time * 0.48 + p.age * 0.8) * 0.22;
        p.vx += (tx - p.vx) * (1 - drag);
        p.vz += (tz - p.vz) * (1 - drag);
        p.vy = p.vy * Math.exp(-0.42 * aDt) + 0.1 * aDt;
      }
      p.x += p.vx * aDt; p.y += p.vy * aDt; p.z += p.vz * aDt;
      const s = lerp(p.s0, p.s1, Math.pow(k, 0.62));
      const appear = smoothstep(0, 0.08, k);
      const vanish = 1 - smoothstep(0.45, 1.0, k);
      const alpha = appear * vanish * p.base * p.boost;
      const j = count++;
      sPos[j * 3] = p.x; sPos[j * 3 + 1] = p.y; sPos[j * 3 + 2] = p.z;
      sSize[j] = s; sAlpha[j] = alpha;
      // smoke gets lit near the base, cooler at the top
      sWarm[j] = clamp(p.warm * (1 - k * 0.5) + (p.kind === 'mist' ? 0.3 : 0), 0, 1);
    }
    // compact: hide the tail attributes (we wrote active particles contiguously)
    for (let j = count; j < SMOKE_N; j++) { sAlpha[j] = 0; sSize[j] = 0; }
    smokeGeo.attributes.position.needsUpdate = true;
    smokeGeo.attributes.aSize.needsUpdate = true;
    smokeGeo.attributes.aAlpha.needsUpdate = true;
    smokeGeo.attributes.aWarm.needsUpdate = true;
    // colours follow environment lighting
    const lit = smokeUniforms.uLit.value, sh = smokeUniforms.uShadow.value;
    const amb = clamp(env.ambientIntensity * 0.55, 0.1, 1.2);
    if (env) {
      const sun = clamp((env.lightColor.r + env.lightColor.g + env.lightColor.b) / 3, 0, 1.2);
      lit.setRGB(
        clamp(0.36 * amb * env.skyZenith.r * 2 + 0.7 * env.sunColor.r * (0.25 + 0.55 * env.daylight) + 0.45 * env.lightColor.r * 0.8, 0.2, 1.4),
        clamp(0.36 * amb * env.skyZenith.g * 2 + 0.7 * env.sunColor.g * (0.25 + 0.55 * env.daylight) + 0.45 * env.lightColor.g * 0.8, 0.2, 1.4),
        clamp(0.4 * amb * env.skyZenith.b * 2 + 0.7 * env.sunColor.b * (0.25 + 0.55 * env.daylight) + 0.5 * env.lightColor.b * 0.8, 0.2, 1.4),
      );
      const cold = 0.24 + 0.42 * amb;
      sh.setRGB(cold * (0.72 + 0.3 * env.skyZenith.r * 2), cold * (0.76 + 0.3 * env.skyZenith.g * 2), cold * (0.84 + 0.35 * env.skyZenith.b * 2));
      lit.lerp(sh, clamp(env.snow * 0.35 + env.rain * 0.3, 0, 0.6));
      void sun;
    }
  }

  // =================================================================================
  // B. DUST MOTES / FIREFLIES (GPU drift, CPU light update)
  // =================================================================================
  const DUST_N = 320;
  const dustGeo = new THREE.BufferGeometry();
  {
    const p = new Float32Array(DUST_N * 3), a = new Float32Array(DUST_N), ph = new Float32Array(DUST_N), sz = new Float32Array(DUST_N);
    for (let i = 0; i < DUST_N; i++) {
      const ang = rng.range(0, TAU), r = Math.sqrt(rng.range(0.02, 1)) * 64;
      p[i * 3] = Math.cos(ang) * r; p[i * 3 + 1] = rng.range(0.5, 34); p[i * 3 + 2] = Math.sin(ang) * r;
      a[i] = rng.range(0, TAU); ph[i] = rng.range(0.3, 1.0); sz[i] = rng.range(0.22, 0.65);
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    dustGeo.setAttribute('aPhase', new THREE.BufferAttribute(a, 1));
    dustGeo.setAttribute('aSpeed', new THREE.BufferAttribute(ph, 1));
    dustGeo.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
  }
  const dustUniforms = {
    uTime: { value: 0 }, uColor: { value: new THREE.Color(1.0, 0.76, 0.42) }, uOpacity: { value: 0.0 },
    uScale: { value: 1000 }, uMap: { value: makeSoftDotTexture(48) }, uWind: { value: new THREE.Vector2(0.5, 0.2) },
  };
  const dustMat = new THREE.ShaderMaterial({
    uniforms: dustUniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */`
      attribute float aPhase; attribute float aSpeed; attribute float aSize;
      uniform float uTime; uniform float uScale; uniform vec2 uWind;
      varying float vTw;
      void main() {
        vec3 p = position;
        float t = uTime;
        p.x += sin(t * 0.22 * aSpeed + aPhase) * 3.2 + uWind.x * sin(t * 0.11 + aPhase) * 4.5;
        p.z += cos(t * 0.19 * aSpeed + aPhase * 1.7) * 3.2 + uWind.y * cos(t * 0.13 + aPhase) * 4.5;
        p.y += sin(t * 0.33 * aSpeed + aPhase * 2.3) * 1.4;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float d = max(1.0, -mv.z);
        gl_PointSize = clamp(aSize * uScale / d * 2.2, 1.0, 26.0);
        vTw = 0.45 + 0.55 * sin(t * (0.8 + aSpeed) + aPhase * 3.0);
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; uniform float uOpacity; uniform sampler2D uMap;
      varying float vTw;
      void main() {
        float m = texture2D(uMap, gl_PointCoord).a;
        float a = m * uOpacity * (0.25 + 0.75 * vTw * vTw);
        if (a < 0.003) discard;
        gl_FragColor = vec4(uColor * a * 1.6, a);
      }`,
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  dustPoints.name = 'dustMotes'; dustPoints.frustumCulled = false; dustPoints.renderOrder = 5;
  worldRoot.add(dustPoints);

  // =================================================================================
  // C. RAIN (line streaks wrapped around the camera in the vertex shader)
  // =================================================================================
  const RAIN_N = 2600;
  const rainGeo = new THREE.BufferGeometry();
  {
    const pos = new Float32Array(RAIN_N * 2 * 3), aEnd = new Float32Array(RAIN_N * 2);
    for (let i = 0; i < RAIN_N; i++) {
      const x = rng.range(-55, 55), y = rng.range(0, 72), z = rng.range(-55, 55);
      for (let k = 0; k < 2; k++) {
        pos[(i * 2 + k) * 3] = x; pos[(i * 2 + k) * 3 + 1] = y; pos[(i * 2 + k) * 3 + 2] = z;
        aEnd[i * 2 + k] = k;
      }
    }
    rainGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    rainGeo.setAttribute('aEnd', new THREE.BufferAttribute(aEnd, 1));
    rainGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  }
  const rainUniforms = {
    uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uWind: { value: new THREE.Vector2() },
    uOpacity: { value: 0 }, uColor: { value: new THREE.Color(0.72, 0.8, 0.9) }, uHeight: { value: 72 }, uRange: { value: 55 },
  };
  const rainMat = new THREE.ShaderMaterial({
    uniforms: rainUniforms, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`
      attribute float aEnd;
      uniform float uTime; uniform vec3 uCam; uniform vec2 uWind; uniform float uHeight; uniform float uRange;
      varying float vFade;
      void main() {
        float speed = 52.0 + 16.0 * fract(position.x * 0.317 + position.z * 0.271);
        float yRel = mod(position.y - uTime * speed, uHeight);
        vec2 rel = mod(position.xz - uCam.xz + uRange, 2.0 * uRange) - uRange;
        vec3 wp = vec3(uCam.x + rel.x + uWind.x * (uHeight - yRel) * 0.018, uCam.y - 24.0 + yRel, uCam.z + rel.y + uWind.y * (uHeight - yRel) * 0.018);
        wp += vec3(uWind.x * 0.026, 1.0, uWind.y * 0.026) * aEnd * (0.75 + 0.25 * fract(position.x * 1.7));
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        vFade = 1.0 - smoothstep(34.0, 55.0, length(rel));
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; uniform float uOpacity; varying float vFade;
      void main() {
        gl_FragColor = vec4(uColor, uOpacity * vFade * 0.62);
      }`,
  });
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  rain.name = 'rain'; rain.frustumCulled = false; rain.renderOrder = 6; rain.visible = false;
  scene.add(rain);

  // =================================================================================
  // D. SNOW (GPU point flakes wrapped around the camera)
  // =================================================================================
  const SNOW_N = 2400;
  const snowGeo = new THREE.BufferGeometry();
  {
    const p = new Float32Array(SNOW_N * 3), ph = new Float32Array(SNOW_N), sz = new Float32Array(SNOW_N), sp = new Float32Array(SNOW_N);
    for (let i = 0; i < SNOW_N; i++) {
      p[i * 3] = rng.range(-50, 50); p[i * 3 + 1] = rng.range(0, 64); p[i * 3 + 2] = rng.range(-50, 50);
      ph[i] = rng.range(0, TAU); sz[i] = rng.range(0.14, 0.34); sp[i] = rng.range(0.7, 1.35);
    }
    snowGeo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    snowGeo.setAttribute('aPhase', new THREE.BufferAttribute(ph, 1));
    snowGeo.setAttribute('aSize', new THREE.BufferAttribute(sz, 1));
    snowGeo.setAttribute('aSpeed', new THREE.BufferAttribute(sp, 1));
    snowGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
  }
  const snowUniforms = {
    uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uWind: { value: new THREE.Vector2() },
    uOpacity: { value: 0 }, uScale: { value: 1000 }, uColor: { value: new THREE.Color(0.92, 0.95, 1.0) },
    uRange: { value: 50 }, uHeight: { value: 64 },
  };
  const snowMat = new THREE.ShaderMaterial({
    uniforms: snowUniforms, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`
      attribute float aPhase; attribute float aSize; attribute float aSpeed;
      uniform float uTime; uniform vec3 uCam; uniform float uScale; uniform vec2 uWind; uniform float uRange; uniform float uHeight;
      varying float vFade;
      void main() {
        float fall = 2.0 + 1.8 * aSpeed;
        float yRel = mod(position.y - uTime * fall * aSpeed, uHeight);
        vec2 rel = mod(position.xz - uCam.xz + uRange, 2.0 * uRange) - uRange;
        float swayX = sin(uTime * 0.7 * aSpeed + aPhase) * 1.6 + uWind.x * (uHeight - yRel) * 0.05;
        float swayZ = cos(uTime * 0.6 * aSpeed + aPhase * 1.4) * 1.6 + uWind.y * (uHeight - yRel) * 0.05;
        vec3 wp = vec3(uCam.x + rel.x + swayX, uCam.y - 24.0 + yRel, uCam.z + rel.y + swayZ);
        vec4 mv = viewMatrix * vec4(wp, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z) * 2.0, 1.0, 28.0);
        vFade = 1.0 - smoothstep(32.0, 50.0, length(rel));
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; uniform float uOpacity; varying float vFade;
      void main() {
        vec2 d = gl_PointCoord - 0.5;
        float r = length(d);
        float a = smoothstep(0.5, 0.12, r) * uOpacity * vFade;
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a * 0.85);
      }`,
  });
  const snow = new THREE.Points(snowGeo, snowMat);
  snow.name = 'snow'; snow.frustumCulled = false; snow.renderOrder = 6; snow.visible = false;
  scene.add(snow);

  // =================================================================================
  // UPDATE
  // =================================================================================
  let qScale = 1;
  function update(dt, time, params = {}) {
    const { env, camera, windVec = new THREE.Vector2(0.5, 0.2), animSpeed = 1 } = params;
    if (!env || !camera) return;
    // projection scale for world-sized point sprites
    const h = (params.height || window.innerHeight || 900);
    const tanHalf = Math.tan((camera.fov * Math.PI / 180) / 2);
    const pointScale = (h * 0.5) / Math.max(0.05, tanHalf);
    smokeUniforms.uScale.value = pointScale * 0.62;
    dustUniforms.uScale.value = pointScale;
    snowUniforms.uScale.value = pointScale;
    dustUniforms.uWind.value.set(windVec.x, windVec.y);

    updateSmoke(dt, time, env, windVec, animSpeed);

    // dust/fireflies visible mostly at dusk/night and in still clear air
    dustUniforms.uTime.value = time * (0.3 + 0.7 * animSpeed);
    const firefly = clamp(env.night * 1.1 + env.golden * 0.45, 0, 1) * (1 - env.rain * 0.85) * (1 - env.snow * 0.35);
    dustUniforms.uOpacity.value = (0.28 + 0.72 * env.night) * firefly * 0.95;
    dustUniforms.uColor.value.setRGB(1.0 - 0.15 * env.night, 0.72 - 0.12 * env.night, 0.38 + 0.1 * env.night);
    dustPoints.visible = dustUniforms.uOpacity.value > 0.01;

    // rain
    rain.visible = env.rain > 0.015;
    if (rain.visible) {
      rainUniforms.uTime.value = time * 1.0;
      rainUniforms.uCam.value.copy(camera.position);
      rainUniforms.uWind.value.set(windVec.x * 9.0, windVec.y * 9.0);
      rainUniforms.uOpacity.value = clamp(env.rain * 0.95, 0, 1);
      rainUniforms.uColor.value.setRGB(0.68 + env.night * 0.05, 0.77 + env.night * 0.04, 0.9);
    }
    // snow
    snow.visible = env.snow > 0.015;
    if (snow.visible) {
      snowUniforms.uTime.value = time;
      snowUniforms.uCam.value.copy(camera.position);
      snowUniforms.uWind.value.set(windVec.x * 2.2, windVec.y * 2.2);
      snowUniforms.uOpacity.value = clamp(env.snow * 0.95, 0, 1);
      snowUniforms.uColor.value.setRGB(0.9 - env.night * 0.12, 0.94 - env.night * 0.08, 1.0);
    }
  }

  function setQuality(level) {
    // level 0 performance, 1 balanced, 2 cinematic
    quality.particleMul = level === 0 ? 0.55 : (level === 1 ? 0.85 : 1.0);
    qScale = level;
    void qScale;
  }

  function dispose() {
    worldRoot.remove(smokePoints, dustPoints);
    scene.remove(rain, snow);
    smokeGeo.dispose(); dustGeo.dispose(); rainGeo.dispose(); snowGeo.dispose();
    smokeMat.dispose(); dustMat.dispose(); rainMat.dispose(); snowMat.dispose();
  }

  return { smokePoints, dustPoints, rain, snow, update, setQuality, dispose, smoke, uniforms: { smokeUniforms, dustUniforms, rainUniforms, snowUniforms, fovRef } };
}

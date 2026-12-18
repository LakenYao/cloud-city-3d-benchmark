// Lake, river, reflective animated water surface (planar reflection) and the great waterfall.
import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  WORLD, LAKE, RIVER_PTS, WATERFALL, lakeCoords, lakePoint, inLake, islandRadius,
} from './geography.js';
import { TAU, clamp, lerp, smoothstep } from '../core/utils.js';

const WaterShader = {
  name: 'AureliaWater',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uTime: { value: 0 },
    uSunDir: { value: new THREE.Vector3(0.4, 0.6, 0.3) },
    uSunColor: { value: new THREE.Color(1, 0.9, 0.7) },
    uDeep: { value: new THREE.Color(0x0c3440) },
    uShallow: { value: new THREE.Color(0x2d7078) },
    uSkyTint: { value: new THREE.Color(0x8fb7d6) },
    uWind: { value: 0.6 },
    uRain: { value: 0 },
    uNight: { value: 0 },
    uFogColor: { value: new THREE.Color(0xbcd2e2) },
    uFogDensity: { value: 0.0015 },
  },
  vertexShader: /* glsl */`
    uniform mat4 textureMatrix;
    attribute vec2 aFlow;
    attribute float aEdge;
    varying vec4 vUvRef;
    varying vec3 vWorld;
    varying vec2 vFlow;
    varying float vEdge;
    varying vec2 vUv;
    #include <fog_pars_vertex>
    void main() {
      vUv = uv;
      vFlow = aFlow;
      vEdge = aEdge;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorld = wp.xyz;
      vUvRef = textureMatrix * vec4(position, 1.0);
      vec4 mvPosition = viewMatrix * wp;
      gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    uniform vec3 uDeep;
    uniform vec3 uShallow;
    uniform vec3 uSkyTint;
    uniform float uWind;
    uniform float uRain;
    uniform float uNight;
    varying vec4 vUvRef;
    varying vec3 vWorld;
    varying vec2 vFlow;
    varying float vEdge;
    varying vec2 vUv;
    #include <fog_pars_fragment>

    float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vnoise(vec2 p){
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i), b = hash21(i + vec2(1.0, 0.0)), c = hash21(i + vec2(0.0, 1.0)), d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }
    float waveH(vec2 p, float t) {
      float h = 0.0;
      h += 0.50 * sin(p.x * 0.62 + t * 1.05 + sin(p.y * 0.37 + t * 0.35) * 1.3);
      h += 0.26 * sin(p.y * 0.95 - t * 1.35 + sin(p.x * 0.51 - t * 0.3) * 1.2);
      h += 0.14 * sin((p.x + p.y) * 1.9 + t * 2.2);
      h += 0.08 * sin((p.x - p.y) * 3.1 - t * 2.9);
      h += 0.05 * sin(p.x * 5.3 + p.y * 2.7 + t * 4.1);
      return h;
    }
    void main() {
      vec2 p = vWorld.xz;
      float t = uTime;
      float amp = 0.22 + uWind * 0.30 + uRain * 0.25;
      float e = 0.14;
      float h0 = waveH(p, t);
      float hx = waveH(p + vec2(e, 0.0), t);
      float hz = waveH(p + vec2(0.0, e), t);
      vec3 n = normalize(vec3((h0 - hx) * amp / e, 1.0, (h0 - hz) * amp / e));

      // rain rings
      if (uRain > 0.01) {
        vec2 rc = floor(p * 0.85);
        vec2 rf = fract(p * 0.85) - 0.5;
        float ph = fract(uTime * 1.25 + hash21(rc) * 3.0);
        float ring = sin((length(rf) - ph * 0.55) * 34.0) * smoothstep(0.0, 0.18, ph) * smoothstep(1.0, 0.45, ph) * smoothstep(0.5, 0.1, length(rf));
        n.xz += normalize(rf + 1e-4) * ring * 0.26 * uRain;
        n = normalize(n);
      }

      vec3 V = normalize(cameraPosition - vWorld);
      float NdotV = clamp(dot(V, n), 0.0, 1.0);
      float fres = 0.035 + 0.93 * pow(1.0 - NdotV, 4.4);

      // reflection lookup with ripple distortion
      vec2 ruv = vUvRef.xy / vUvRef.w;
      ruv += n.xz * 0.055;
      vec3 refl = texture2D(tDiffuse, clamp(ruv, 0.002, 0.998)).rgb;

      // body colour: depth-ish gradient by edge attribute and view angle
      float depthMix = clamp(1.0 - vEdge, 0.0, 1.0);
      vec3 body = mix(uShallow, uDeep, smoothstep(0.18, 0.9, depthMix) * (0.65 + 0.35 * NdotV));
      body += uSkyTint * 0.10 * NdotV;

      // sun glints
      vec3 H = normalize(uSunDir + V);
      float spec = pow(max(dot(n, H), 0.0), 380.0) * 5.0 + pow(max(dot(n, H), 0.0), 34.0) * 0.28;
      spec *= smoothstep(-0.02, 0.12, uSunDir.y);

      // shoreline & flow foam
      float fn = vnoise(p * 2.6 + vec2(t * 0.35, -t * 0.22));
      float fn2 = vnoise(p * 5.4 - vec2(t * 0.5, t * 0.3));
      float edgeFoam = smoothstep(0.74, 0.98, vEdge + (fn - 0.5) * 0.26 + 0.05 * sin(t * 1.4 + p.x * 3.0));
      edgeFoam *= 0.55 + 0.45 * smoothstep(0.35, 0.8, fn2);
      // moving streaks along the river
      float isRiver = step(-0.5, -abs(vFlow.x + 1.0) + 0.5); // unused placeholder
      float streak = 0.0;
      if (vFlow.x >= 0.0) {
        float line = sin(vUv.y * 9.0 + sin(vFlow.x * 34.0) * 1.5 + t * 0.9) * 0.5 + 0.5;
        float flow = sin(vFlow.x * 90.0 - t * 5.0 + vUv.y * 5.0) * 0.5 + 0.5;
        streak = smoothstep(0.72, 0.97, flow * 0.65 + line * 0.35) * smoothstep(0.15, 0.85, vEdge) * (0.5 + 0.5 * fn);
      }
      float foam = clamp(edgeFoam * 0.85 + streak * 0.55, 0.0, 1.0) * (1.0 - uRain * 0.3);
      vec3 foamCol = mix(vec3(0.78, 0.88, 0.92), uSkyTint, 0.35) * (1.0 - uNight * 0.55);

      vec3 col = mix(body, refl, fres);
      col += uSunColor * spec * (1.0 - uNight * 0.6);
      col = mix(col, foamCol, foam * 0.75);
      // rain haze darkens/normalises
      col = mix(col, vec3(0.30, 0.40, 0.45), uRain * 0.12);

      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }
  `,
};

function lakeGeometry() {
  const RINGS = 14, SEG = 72;
  const pos = [], uv = [], flow = [], edge = [], idx = [];
  for (let j = 0; j <= RINGS; j++) {
    const rr = j / RINGS;
    for (let i = 0; i <= SEG; i++) {
      const a = (i / SEG) * TAU;
      // slightly irregular shoreline (deterministic)
      const wob = 1 + 0.035 * Math.sin(a * 3 + 1.0) + 0.025 * Math.sin(a * 5 + 0.4);
      const u = Math.cos(a) * LAKE.rx * rr * wob;
      const v = Math.sin(a) * LAKE.rz * rr * wob;
      const [wx, wz] = lakePoint(u, v);
      pos.push(wx, -wz, 0);
      uv.push(i / SEG, rr);
      flow.push(-1, rr);
      edge.push(rr);
    }
  }
  for (let j = 0; j < RINGS; j++) for (let i = 0; i < SEG; i++) {
    const a = j * (SEG + 1) + i, b = a + 1, c = a + SEG + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aFlow', new THREE.Float32BufferAttribute(flow, 2));
  g.setAttribute('aEdge', new THREE.Float32BufferAttribute(edge, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Find where the river centreline leaves the lake ellipse, then build a ribbon to the lip.
function riverCentre() {
  const pts = [];
  // march from RIVER_PTS[0] along the polyline until outside lake, push beyond by 0.1
  for (let i = 0; i < RIVER_PTS.length - 1; i++) {
    const [ax, az] = RIVER_PTS[i], [bx, bz] = RIVER_PTS[i + 1];
    const segLen = Math.hypot(bx - ax, bz - az);
    const steps = Math.ceil(segLen / 0.15);
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = lerp(ax, bx, t), z = lerp(az, bz, t);
      const { q } = lakeCoords(x, z);
      if (q >= 1.06) pts.push([x, z]);
    }
  }
  // thin duplicates, guarantee at least 4 pts
  const out = [];
  for (const p of pts) {
    const last = out[out.length - 1];
    if (!last || Math.hypot(p[0] - last[0], p[1] - last[1]) > 1.0) out.push(p);
  }
  const end = RIVER_PTS[RIVER_PTS.length - 1];
  if (Math.hypot(out[out.length - 1][0] - end[0], out[out.length - 1][1] - end[1]) > 1.2) out.push(end);
  // prepend a point slightly inside the lake for a seamless join
  const first = out[0];
  const dirx = out[1][0] - first[0], dirz = out[1][1] - first[1];
  const dl = Math.hypot(dirx, dirz);
  out.unshift([first[0] - dirx / dl * 1.6, first[1] - dirz / dl * 1.6]);
  return out;
}

function riverGeometry() {
  const centre = riverCentre();
  const curve = new THREE.CatmullRomCurve3(centre.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.35);
  const SEG = 64;
  const pos = [], uv = [], flow = [], edge = [], idx = [];
  let acc = 0, prev = null;
  const total = curve.getLength();
  for (let j = 0; j <= SEG; j++) {
    const t = j / SEG;
    const c = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const nx = -tan.z, nz = tan.x;
    // width: ~4.6 near lake, pinches slightly on the way and flares at lip
    const halfW = lerp(2.65, 2.15, smoothstep(0.0, 0.55, t)) + smoothstep(0.85, 1.0, t) * 0.45;
    for (let side = 0; side <= 4; side++) {
      const s = side / 4 * 2 - 1;
      const wx = c.x + nx * halfW * s, wz = c.z + nz * halfW * s;
      pos.push(wx, -wz, 0);
      uv.push(s * 0.5 + 0.5, t * total * 0.16);
      flow.push(t, s);
      edge.push(Math.abs(s));
    }
  }
  const row = 5;
  for (let j = 0; j < SEG; j++) for (let i = 0; i < 4; i++) {
    const a = j * row + i, b = a + 1, c = a + row, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('aFlow', new THREE.Float32BufferAttribute(flow, 2));
  g.setAttribute('aEdge', new THREE.Float32BufferAttribute(edge, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// ---------------------------------------------------------------------------- waterfall
function buildWaterfall() {
  const group = new THREE.Group();
  group.name = 'waterfall';
  const SEGV = 40, SEGU = 8;
  const pos = [], uv = [], idx = [];
  const outAngle = WATERFALL.angle;
  const ox = Math.cos(outAngle), oz = Math.sin(outAngle);
  const topY = LAKE.y - 0.02, bottomY = WORLD.waterfallBottomY;
  const H = topY - bottomY;
  // lip starts a bit inside the rim (river centreline near the edge)
  const startX = WATERFALL.x, startZ = WATERFALL.z;
  const pathAt = (t) => {
    // t: 0 top .. 1 bottom; accelerate downward, arc outward
    const y = topY - H * Math.pow(t, 1.35);
    const out = 0.0 + 7.4 * Math.pow(t, 0.72);
    return { x: startX + ox * out, z: startZ + oz * out, y, out };
  };
  // tangent for width direction perpendicular to radial
  const tx = -oz, tz = ox;
  let lengthAt = [0];
  let prev = pathAt(0);
  for (let j = 0; j <= SEGV; j++) {
    const t = j / SEGV;
    const p = pathAt(t);
    if (j > 0) lengthAt.push(lengthAt[j - 1] + Math.hypot(p.x - prev.x, p.y - prev.y, p.z - prev.z));
    prev = p;
  }
  const total = lengthAt[SEGV];
  for (let j = 0; j <= SEGV; j++) {
    const t = j / SEGV;
    const p = pathAt(t);
    const halfW = lerp(2.55, 1.6, Math.pow(t, 0.5)) + 0.6 * Math.sin(t * Math.PI);
    for (let i = 0; i <= SEGU; i++) {
      const s = i / SEGU * 2 - 1;
      const bulge = (1 - s * s) * 0.55;
      pos.push(p.x + tx * halfW * s + ox * bulge, p.y, p.z + tz * halfW * s + oz * bulge);
      uv.push(s * 0.5 + 0.5, lengthAt[j] / total);
    }
  }
  for (let j = 0; j < SEGV; j++) for (let i = 0; i < SEGU; i++) {
    const a = j * (SEGU + 1) + i, b = a + 1, c = a + SEGU + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();

  const uniforms = {
    uTime: { value: 0 },
    uSunColor: { value: new THREE.Color(1, 0.9, 0.75) },
    uAmbient: { value: new THREE.Color(0.6, 0.75, 0.85) },
    uNight: { value: 0 },
    uRain: { value: 0 },
    uFogColor: { value: new THREE.Color(0xbcd2e2) },
    uFogDensity: { value: 0.0015 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: true,
    vertexShader: /* glsl */`
      varying vec2 vUv;
      varying vec3 vWorld;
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
      uniform float uTime;
      uniform vec3 uSunColor;
      uniform vec3 uAmbient;
      uniform float uNight;
      uniform float uRain;
      varying vec2 vUv;
      varying vec3 vWorld;
      #include <fog_pars_fragment>
      float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vnoise(vec2 p){
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        float u = vUv.x, v = vUv.y;
        float flow = v * 6.5 - uTime * 1.55;
        float n1 = vnoise(vec2(u * 5.0, flow * 2.6));
        float n2 = vnoise(vec2(u * 11.0 + 3.0, flow * 6.0 - uTime * 0.9));
        float n3 = vnoise(vec2(u * 22.0 - 5.0, flow * 11.0 + uTime * 1.6));
        float streak = pow(clamp(n1 * 0.55 + n2 * 0.35 + n3 * 0.25, 0.0, 1.0), 1.6);
        // ends fade so the ribbon melts into mist
        float topFade = smoothstep(0.0, 0.035, v);
        float bottomFade = smoothstep(1.0, 0.86, v);
        float edgeFade = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u);
        float alpha = (0.42 + streak * 0.65) * topFade * bottomFade * edgeFade;
        // vertical velocity stretch: whiter with speed
        vec3 waterCol = mix(vec3(0.34, 0.58, 0.66), vec3(0.80, 0.93, 0.97), streak);
        waterCol = waterCol * (uAmbient * 0.9 + vec3(0.25)) + uSunColor * streak * 0.30 * (1.0 - uNight * 0.7);
        waterCol = mix(waterCol, vec3(0.72, 0.86, 0.95), uRain * 0.15);
        gl_FragColor = vec4(waterCol, clamp(alpha, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 4;
  mesh.frustumCulled = false;
  group.add(mesh);

  // secondary, thinner veil slightly behind for depth
  const mat2 = mat.clone();
  mat2.uniforms = THREE.UniformsUtils.clone(uniforms);
  mat2.uniforms.uTime = uniforms.uTime; // share time
  const mesh2 = new THREE.Mesh(geo, mat2);
  mesh2.scale.set(0.72, 0.96, 0.86);
  mesh2.position.set(ox * 0.9, 0.05, oz * 0.9);
  mesh2.renderOrder = 3;
  mesh2.frustumCulled = false;
  group.add(mesh2);

  for (const m of [mat, mat2]) { m.uniforms.fogColor = m.uniforms.uFogColor; m.uniforms.fogDensity = m.uniforms.uFogDensity; }
  return { group, material: mat, material2: mat2, uniforms, uniforms2: mat2.uniforms, mesh, mesh2 };
}

export function buildWater(M, opts = {}) {
  const group = new THREE.Group();
  group.name = 'water';
  const lakeG = lakeGeometry();
  const riverG = riverGeometry();
  const merged = mergeGeometries([lakeG, riverG], false);
  lakeG.dispose(); riverG.dispose();

  const rtSize = opts.reflectionSize ?? 512;
  const reflector = new Reflector(merged, {
    clipBias: 0.003,
    textureWidth: rtSize,
    textureHeight: rtSize,
    shader: WaterShader,
    multisample: 0,
  });
  reflector.name = 'water:surface';
  reflector.material.fog = true;
  reflector.material.side = THREE.DoubleSide;
  reflector.material.needsUpdate = true;
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.y = LAKE.y;
  reflector.matrixAutoUpdate = false;
  reflector.updateMatrix();
  reflector.renderOrder = 2;
  reflector.castShadow = false;
  reflector.receiveShadow = false;
  // Provide fog uniforms (values kept in sync by update)
  reflector.material.uniforms.fogColor = { value: new THREE.Color(0xbcd2e2) };
  reflector.material.uniforms.fogDensity = { value: 0.0015 };
  const u = reflector.material.uniforms;
  u.uFogColor = u.fogColor; // alias shared object
  u.uFogDensity = { value: 0.0015 };
  group.add(reflector);

  // Reflection budget: the mirrored scene is the single most expensive pass, so it is
  // refreshed every N frames depending on the graphics preset (N=1 for Cinematic).
  let reflectionStride = 1, reflectionTick = 0;
  const reflectRender = reflector.onBeforeRender;
  reflector.onBeforeRender = function (renderer, scene, camera) {
    reflectionTick++;
    if (reflectionStride > 1 && (reflectionTick % reflectionStride) !== 0) return;
    reflectRender.call(this, renderer, scene, camera);
  };

  const fall = buildWaterfall();
  group.add(fall.group);

  return {
    group, reflector, uniforms: u, waterfall: fall,
    setReflectionSize(size) {
      reflector.getRenderTarget().setSize(size, size);
    },
    setReflectionStride(n) { reflectionStride = Math.max(1, n | 0); },
    update(time, env) {
      u.uTime.value = time;
      u.uSunDir.value.copy(env.lightDir);
      u.uSunColor.value.copy(env.lightColor);
      u.uDeep.value.copy(env.waterDeep);
      u.uShallow.value.copy(env.waterShallow);
      u.uSkyTint.value.copy(env.skyHorizon);
      u.uWind.value = env.wind;
      u.uRain.value = env.rain;
      u.uNight.value = env.night;
      if (env.fogColor) { u.fogColor.value.copy(env.fogColor); u.fogDensity.value = env.fogDensity; u.uFogDensity.value = env.fogDensity; }
      fall.uniforms.uTime.value = time;
      fall.uniforms.uSunColor.value.copy(env.lightColor);
      fall.uniforms.uAmbient.value.copy(env.ambientSky);
      fall.uniforms.uNight.value = env.night;
      fall.uniforms.uRain.value = env.rain;
      fall.uniforms.uFogColor.value.copy(env.fogColor || new THREE.Color(0xbcd2e2));
      fall.uniforms.uFogDensity.value = env.fogDensity ?? 0.0015;
      const u2 = fall.uniforms2;
      u2.uSunColor.value.copy(env.lightColor);
      u2.uAmbient.value.copy(env.ambientSky);
      u2.uNight.value = env.night;
      u2.uRain.value = env.rain;
      u2.uFogColor.value.copy(env.fogColor || new THREE.Color(0xbcd2e2));
      u2.uFogDensity.value = env.fogDensity ?? 0.0015;
    },
  };
}

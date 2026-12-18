import * as THREE from 'three';
import { POND_CENTER, POND_RADIUS_X, POND_RADIUS_Z, WATERFALL_LIP } from './terrain.js';
import { SeededRNG } from '../utils/rng.js';

const WATER_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uFlowSpeed;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;

  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 1.4 + uTime * 2.2) * 0.035 + cos(pos.z * 1.6 - uTime * 1.9) * 0.03;
    pos.y += wave;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const WATER_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uFlowSpeed;
  uniform vec3 uShallowColor;
  uniform vec3 uDeepColor;
  uniform vec3 uSkyColor;
  uniform vec3 uSunColor;
  uniform vec3 uSunDir;
  uniform float uFoamEdge;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 flowUv = vUv * vec2(10.0, 3.0) - vec2(uTime * uFlowSpeed, 0.0);
    float n1 = noise(flowUv * 1.6 + vec2(0.0, uTime * 0.4));
    float n2 = noise(flowUv * 3.4 - vec2(uTime * 0.6, uTime * 0.35));
    float ripple = (n1 * 0.6 + n2 * 0.4);

    // Perturbed normal for crisp sun & sky glints
    vec3 N = normalize(vNormal + vec3((n1 - 0.5) * 0.24, 0.0, (n2 - 0.5) * 0.24));
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunDir);
    vec3 H = normalize(L + V);

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
    float spec = pow(max(dot(N, H), 0.0), 96.0);

    vec3 baseCol = mix(uDeepColor, uShallowColor, clamp(ripple * 0.85, 0.0, 1.0));
    vec3 col = mix(baseCol, uSkyColor, clamp(fresnel * 0.72 + 0.12, 0.0, 0.88));
    col += uSunColor * spec * 1.35;

    // Shore / flow foam highlights
    float edgeDist = abs(vUv.y - 0.5) * 2.0;
    float edgeFoam = smoothstep(0.72, 0.98, edgeDist + (ripple - 0.5) * 0.25) * uFoamEdge;
    float streakFoam = smoothstep(0.72, 0.92, n2 * n1 * 1.65) * 0.45;
    col = mix(col, vec3(0.95, 0.98, 1.0), clamp(edgeFoam + streakFoam, 0.0, 0.85));

    gl_FragColor = vec4(col, 0.90);
  }
`;

const WATERFALL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uWaterColor;
  uniform vec3 uSkyColor;
  uniform vec3 uSunColor;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  void main() {
    // Fast downward falling streaks
    vec2 uv1 = vec2(vUv.x * 7.0, vUv.y * 4.0 - uTime * 2.4);
    vec2 uv2 = vec2(vUv.x * 14.0, vUv.y * 7.5 - uTime * 3.6);
    float s1 = noise(uv1);
    float s2 = noise(uv2);
    float foam = smoothstep(0.32, 0.82, s1 * 0.65 + s2 * 0.55);

    // Crest foam at top + mist dissipation at bottom
    float topFoam = smoothstep(0.18, 0.0, vUv.y);
    float bottomFade = smoothstep(1.0, 0.72, vUv.y);
    float sideFade = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);

    vec3 col = mix(uWaterColor, uSkyColor, 0.25);
    col = mix(col, vec3(0.96, 0.99, 1.0) * (0.72 + uSunColor * 0.35), clamp(foam * 0.82 + topFoam * 0.75, 0.0, 1.0));
    float alpha = bottomFade * sideFade * (0.62 + foam * 0.35);

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Builds the Mirror Reflecting Pond, Winding River Ribbon, Cascading Waterfall,
 * Stone Canal Curbs, and Rising Waterfall Mist Particles.
 */
export function createWaterSystem(terrain, textures, materials, seed = 2026) {
  const rng = new SeededRNG(seed + 999);
  const group = new THREE.Group();
  group.name = 'HydrologySystem';

  const waterUniforms = {
    uTime: { value: 0 },
    uFlowSpeed: { value: 0.42 },
    uShallowColor: { value: new THREE.Color('#3b98a6') },
    uDeepColor: { value: new THREE.Color('#1d566b') },
    uSkyColor: { value: new THREE.Color('#9ecce6') },
    uSunColor: { value: new THREE.Color('#fff2d4') },
    uSunDir: { value: new THREE.Vector3(0.6, 0.6, 0.5) },
    uFoamEdge: { value: 0.7 },
  };

  const pondMat = new THREE.ShaderMaterial({
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
    uniforms: { ...waterUniforms, uFlowSpeed: { value: 0.12 }, uFoamEdge: { value: 0.35 } },
    transparent: true,
    depthWrite: false,
  });

  const riverMat = new THREE.ShaderMaterial({
    vertexShader: WATER_VERT,
    fragmentShader: WATER_FRAG,
    uniforms: waterUniforms,
    transparent: true,
    depthWrite: false,
  });

  // 1) Mirror Reflecting Pond
  const pondGeom = new THREE.CircleGeometry(1, 40);
  pondGeom.rotateX(-Math.PI * 0.5);
  pondGeom.scale(POND_RADIUS_X * 0.94, 1, POND_RADIUS_Z * 0.94);
  const pondMesh = new THREE.Mesh(pondGeom, pondMat);
  pondMesh.position.set(POND_CENTER.x, 1.18, POND_CENTER.y);
  group.add(pondMesh);

  // Decorative stone fountain & lily pads in the Reflecting Pond
  const fountainBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.25, 0.8, 12), materials.stone);
  fountainBase.position.set(POND_CENTER.x, 1.3, POND_CENTER.y);
  fountainBase.castShadow = true;
  group.add(fountainBase);

  const fountainBowl = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 0.45, 0.4, 14), materials.bronze);
  fountainBowl.position.set(POND_CENTER.x, 2.05, POND_CENTER.y);
  fountainBowl.castShadow = true;
  group.add(fountainBowl);

  const fountainSpire = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.25, 10), materials.brass);
  fountainSpire.position.set(POND_CENTER.x, 2.65, POND_CENTER.y);
  group.add(fountainSpire);

  // Lily pads & blossoms
  const lilyGeo = new THREE.CircleGeometry(0.38, 10, 0.25, Math.PI * 1.85);
  lilyGeo.rotateX(-Math.PI * 0.5);
  for (let i = 0; i < 16; i++) {
    const a = rng.range(0, Math.PI * 2);
    const rad = rng.range(1.6, 4.4);
    const pad = new THREE.Mesh(lilyGeo, materials.foliageLush);
    pad.position.set(POND_CENTER.x + Math.cos(a) * rad, 1.23, POND_CENTER.y + Math.sin(a) * rad * 0.8);
    pad.rotation.y = rng.range(0, Math.PI * 2);
    const s = rng.range(0.65, 1.3);
    pad.scale.set(s, 1, s);
    group.add(pad);
  }

  // 2) Winding River Surface Ribbon following terrain.riverCurve
  const riverSegs = 72;
  const rPositions = [];
  const rNormals = [];
  const rUVs = [];
  const rIndices = [];

  for (let i = 0; i <= riverSegs; i++) {
    const t = i / riverSegs;
    const p = terrain.riverCurve.getPoint(t);
    const tangent = terrain.riverCurve.getTangent(t).normalize();
    const right = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const halfW = 1.65 + t * 0.65;

    const pL = p.clone().addScaledVector(right, -halfW);
    const pR = p.clone().addScaledVector(right, halfW);

    rPositions.push(pL.x, p.y - 0.06, pL.z);
    rNormals.push(0, 1, 0);
    rUVs.push(t, 0);

    rPositions.push(pR.x, p.y - 0.06, pR.z);
    rNormals.push(0, 1, 0);
    rUVs.push(t, 1);

    if (i < riverSegs) {
      const a = i * 2;
      rIndices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const riverGeom = new THREE.BufferGeometry();
  riverGeom.setAttribute('position', new THREE.Float32BufferAttribute(rPositions, 3));
  riverGeom.setAttribute('normal', new THREE.Float32BufferAttribute(rNormals, 3));
  riverGeom.setAttribute('uv', new THREE.Float32BufferAttribute(rUVs, 2));
  riverGeom.setIndex(rIndices);

  const riverMesh = new THREE.Mesh(riverGeom, riverMat);
  group.add(riverMesh);

  // 3) Cascading Waterfall off SE Cliff Edge (parabolic ballistic trajectory!)
  const wfUniforms = {
    uTime: { value: 0 },
    uWaterColor: { value: new THREE.Color('#47a9ba') },
    uSkyColor: { value: new THREE.Color('#b6ddf0') },
    uSunColor: { value: new THREE.Color('#fff2d4') },
  };
  const wfMat = new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: WATERFALL_FRAG,
    uniforms: wfUniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // Compute outward direction at waterfall lip
  const lipDir = terrain.riverCurve.getTangent(1.0);
  lipDir.y = 0;
  lipDir.normalize();
  const lipRight = new THREE.Vector3(-lipDir.z, 0, lipDir.x).normalize();

  function buildWaterfallSheet(widthScale, offsetForward, dropHeight) {
    const segY = 28;
    const pos = [];
    const uvs = [];
    const idx = [];
    for (let i = 0; i <= segY; i++) {
      const v = i / segY;
      // Parabolic ballistic fall: x = v0 * t, y = -0.5 * g * t^2
      const fwd = offsetForward + v * 5.8 - v * v * 1.4;
      const y = WATERFALL_LIP.y - 0.08 - v * v * dropHeight;
      const halfW = (2.15 + v * 1.1) * widthScale;

      const center = WATERFALL_LIP.clone().addScaledVector(lipDir, fwd);
      center.y = y;

      const pL = center.clone().addScaledVector(lipRight, -halfW);
      const pR = center.clone().addScaledVector(lipRight, halfW);
      pos.push(pL.x, pL.y, pL.z, pR.x, pR.y, pR.z);
      uvs.push(0, v, 1, v);
      if (i < segY) {
        const a = i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    return new THREE.Mesh(g, wfMat);
  }

  // Primary & secondary waterfall veils for volumetric depth
  const wfMain = buildWaterfallSheet(1.0, 0.0, 28.0);
  const wfVeil = buildWaterfallSheet(0.76, 0.55, 25.0);
  group.add(wfMain, wfVeil);

  // 4) Billowing Waterfall Mist Particles (Instanced / Points with soft puff texture)
  const mistCount = 54;
  const mistPos = new Float32Array(mistCount * 3);
  const mistMeta = [];
  for (let i = 0; i < mistCount; i++) {
    const life = rng.range(0, 1);
    const m = {
      life,
      speed: rng.range(0.18, 0.36),
      spreadX: rng.range(-2.6, 2.6),
      spreadZ: rng.range(-1.8, 2.4),
      yStart: rng.range(-18, -3),
    };
    mistMeta.push(m);
    mistPos[i * 3] = WATERFALL_LIP.x + lipDir.x * 3.5;
    mistPos[i * 3 + 1] = m.yStart;
    mistPos[i * 3 + 2] = WATERFALL_LIP.z + lipDir.z * 3.5;
  }
  const mistGeom = new THREE.BufferGeometry();
  mistGeom.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
  const mistMat = new THREE.PointsMaterial({
    map: textures.softPuffMap,
    color: new THREE.Color('#eef7ff'),
    size: 5.2,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const mistPoints = new THREE.Points(mistGeom, mistMat);
  group.add(mistPoints);

  function update(dt, timeSec, envState) {
    waterUniforms.uTime.value = timeSec;
    pondMat.uniforms.uTime.value = timeSec;
    wfUniforms.uTime.value = timeSec;

    if (envState) {
      waterUniforms.uSkyColor.value.copy(envState.skyHorizon);
      waterUniforms.uSunColor.value.copy(envState.sunColor);
      waterUniforms.uSunDir.value.copy(envState.sunDirection);
      pondMat.uniforms.uSkyColor.value.copy(envState.skyHorizon);
      pondMat.uniforms.uSunColor.value.copy(envState.sunColor);
      pondMat.uniforms.uSunDir.value.copy(envState.sunDirection);
      wfUniforms.uSkyColor.value.copy(envState.skyHorizon);
      wfUniforms.uSunColor.value.copy(envState.sunColor);
      mistMat.color.copy(envState.cloudColor);
    }

    // Animate drifting waterfall mist clouds
    const arr = mistGeom.attributes.position.array;
    const wind = envState ? envState.windStrength : 0.9;
    for (let i = 0; i < mistCount; i++) {
      const m = mistMeta[i];
      m.life += dt * m.speed;
      if (m.life >= 1) m.life -= 1;
      const t = m.life;
      const drift = t * (2.5 + wind * 2.5);
      arr[i * 3] = WATERFALL_LIP.x + lipDir.x * (3.6 + drift * 0.7) + lipRight.x * (m.spreadX * (0.6 + t * 1.1));
      arr[i * 3 + 1] = m.yStart - t * 6.5 + Math.sin(timeSec + i) * 0.4;
      arr[i * 3 + 2] = WATERFALL_LIP.z + lipDir.z * (3.6 + drift * 0.7) + lipRight.z * (m.spreadX * (0.6 + t * 1.1)) + m.spreadZ * t;
    }
    mistGeom.attributes.position.needsUpdate = true;
  }

  return { group, wfMain, update };
}

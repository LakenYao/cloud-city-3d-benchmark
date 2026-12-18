import * as THREE from 'three';
import { WATER_LEVEL, POND_CENTER, POND_RADIUS_X, POND_RADIUS_Z } from '../geometry/terrainHeight.js';

const waterVertexShader = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 0.9 + uTime * 1.4) * 0.035 + cos(pos.z * 1.15 - uTime * 1.1) * 0.03;
    pos.y += wave;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const waterFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uSkyColor;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uNightFactor;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;

  void main() {
    vec2 p = vWorldPos.xz;
    float n1 = sin(p.x * 1.7 + uTime * 1.6) * cos(p.y * 1.4 - uTime * 1.2);
    float n2 = sin((p.x + p.y) * 2.8 - uTime * 2.2) * 0.5;
    float ripple = (n1 + n2) * 0.14;

    vec3 N = normalize(vNormal + vec3(ripple, 0.0, ripple * 0.8));
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

    float radial = length((vUv - 0.5) * 2.0);
    vec3 baseCol = mix(uDeepColor, uShallowColor, smoothstep(0.35, 0.95, radial));

    vec3 reflCol = uSkyColor * (1.0 - uNightFactor * 0.65);
    vec3 col = mix(baseCol, reflCol, 0.28 + fresnel * 0.52);

    // Crisp sun/moon sparkle
    vec3 H = normalize(uSunDir + V);
    float spec = pow(max(dot(N, H), 0.0), 68.0);
    col += uSunColor * spec * (0.95 - uNightFactor * 0.55);

    // Subtle shoreline foam shimmer
    float foam = smoothstep(0.84, 0.98, radial) * (0.4 + 0.3 * sin(uTime * 2.0 + p.x * 3.0));
    col = mix(col, vec3(0.92, 0.96, 0.98), foam * 0.35);

    gl_FragColor = vec4(col, 0.86);
  }
`;

const waterfallVertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const waterfallFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uWaterCol;
  uniform vec3 uFoamCol;
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    float flow1 = sin((vUv.y * 12.0 + uTime * 3.2) + sin(vUv.x * 16.0) * 0.4);
    float flow2 = sin((vUv.y * 23.0 + uTime * 5.0) + vUv.x * 9.0);
    float streak = smoothstep(-0.2, 0.85, flow1 * 0.6 + flow2 * 0.4);
    float edgeFade = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
    float bottomFade = smoothstep(0.0, 0.32, vUv.y);
    float topFoam = smoothstep(0.88, 1.0, vUv.y);

    vec3 col = mix(uWaterCol, uFoamCol, streak * 0.58 + topFoam * 0.65);
    float alpha = (0.55 + streak * 0.32) * edgeFade * bottomFade;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
  }
`;

export function buildWaterSystem({ materials }) {
  const group = new THREE.Group();
  group.name = 'WaterSystem';

  const waterUniforms = {
    uTime: { value: 0 },
    uDeepColor: { value: new THREE.Color('#216c84') },
    uShallowColor: { value: new THREE.Color('#57b2c2') },
    uSkyColor: { value: new THREE.Color('#a6d2ee') },
    uSunDir: { value: new THREE.Vector3(0.6, 0.5, 0.5).normalize() },
    uSunColor: { value: new THREE.Color('#ffe0a8') },
    uNightFactor: { value: 0 }
  };

  const pondMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    vertexShader: waterVertexShader,
    fragmentShader: waterFragmentShader,
    transparent: true,
    depthWrite: false
  });

  // 1. Reflecting Pond surface
  const pondGeo = new THREE.CircleGeometry(1, 36);
  pondGeo.rotateX(-Math.PI / 2);
  pondGeo.scale(POND_RADIUS_X * 1.04, 1, POND_RADIUS_Z * 1.04);
  const pond = new THREE.Mesh(pondGeo, pondMat);
  pond.position.set(POND_CENTER.x, WATER_LEVEL, POND_CENTER.z);
  group.add(pond);

  // 2. Main River Ribbon (upper north spring -> pond -> south cliff)
  const makeStreamRibbon = (points, width, yOffset = 0.02) => {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y + yOffset, z)));
    const segs = 40;
    const pos = [];
    const uvs = [];
    const idx = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const p = curve.getPointAt(t);
      const tan = curve.getTangentAt(t);
      const side = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
      const hw = width * 0.5 * (0.85 + Math.sin(t * Math.PI) * 0.25);
      const a = p.clone().addScaledVector(side, -hw);
      const b = p.clone().addScaledVector(side, hw);
      pos.push(a.x, a.y, a.z, b.x, b.y, b.z);
      uvs.push(0, t * 4, 1, t * 4);
      if (i < segs) {
        const k = i * 2;
        idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return new THREE.Mesh(geo, pondMat);
  };

  group.add(makeStreamRibbon([
    [-19, 3.6, -15.5],
    [-14.5, 2.7, -9.5],
    [-12.2, WATER_LEVEL + 0.12, -3.5],
    [-11.0, WATER_LEVEL, 2.5],
    [-10.5, WATER_LEVEL, 8.5]
  ], 2.5));

  group.add(makeStreamRibbon([
    [-10.5, WATER_LEVEL, 8.5],
    [-9.2, WATER_LEVEL, 14.5],
    [-6.0, WATER_LEVEL - 0.08, 20.5],
    [-4.2, WATER_LEVEL - 0.28, 26.8]
  ], 2.8));

  // Secondary eastern stream
  group.add(makeStreamRibbon([
    [6.5, 3.2, -13.5],
    [12.5, 2.55, -11.0],
    [18.5, 2.1, -6.5],
    [25.5, 1.85, -2.2],
    [30.5, 1.55, 1.2]
  ], 1.7));

  // 3. Cascading Waterfalls plunging into the cloud sea
  const fallUniforms = {
    uTime: { value: 0 },
    uWaterCol: { value: new THREE.Color('#6ec6dc') },
    uFoamCol: { value: new THREE.Color('#f0f8fb') }
  };
  const fallMat = new THREE.ShaderMaterial({
    uniforms: fallUniforms,
    vertexShader: waterfallVertexShader,
    fragmentShader: waterfallFragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  const makeWaterfall = (x, yTop, z, width, dropHeight, rotY) => {
    const geo = new THREE.PlaneGeometry(width, dropHeight, 10, 20);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const t = THREE.MathUtils.clamp((dropHeight * 0.5 - y) / dropHeight, 0, 1); // 0 top -> 1 bottom
      // Parabolic ballistic water arc outwards!
      pos.setZ(i, Math.pow(t, 0.72) * 3.8 + Math.sin(t * 9.0) * 0.14);
      // Slight fan spread
      pos.setX(i, pos.getX(i) * (1 + t * 0.45));
    }
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, fallMat);
    mesh.position.set(x, yTop - dropHeight * 0.5, z);
    mesh.rotation.y = rotY;
    return mesh;
  };

  // Main South Waterfall
  group.add(makeWaterfall(-4.1, WATER_LEVEL - 0.15, 26.8, 3.2, 32, -0.15));
  // East Cliff Waterfall
  group.add(makeWaterfall(30.4, 1.6, 1.2, 2.0, 29, Math.PI * 0.44));

  // Foam collar puffs at waterfall lip
  const foamGeo = new THREE.DodecahedronGeometry(0.65, 1);
  const foamMat = new THREE.MeshStandardMaterial({ color: '#eff8fa', roughness: 0.9, transparent: true, opacity: 0.8 });
  [
    [-4.8, WATER_LEVEL - 0.15, 26.6],
    [-3.6, WATER_LEVEL - 0.2, 26.8],
    [30.2, 1.6, 0.9],
    [30.5, 1.55, 1.7]
  ].forEach(([fx, fy, fz]) => {
    const f = new THREE.Mesh(foamGeo, foamMat);
    f.position.set(fx, fy, fz);
    f.scale.set(1.2, 0.55, 1.1);
    group.add(f);
  });

  // 4. ORIGINAL FEATURE: Overshot Archimedes Water Wheel along south river chute
  const wheelGroup = new THREE.Group();
  wheelGroup.name = 'WaterWheel';
  wheelGroup.position.set(-7.6, WATER_LEVEL + 0.55, 18.2);
  wheelGroup.rotation.y = 0.45;

  const wheelRotor = new THREE.Group();
  const rimGeo = new THREE.TorusGeometry(1.7, 0.14, 8, 28);
  const rimL = new THREE.Mesh(rimGeo, materials.darkWood);
  rimL.position.z = -0.5;
  const rimR = new THREE.Mesh(rimGeo, materials.darkWood);
  rimR.position.z = 0.5;
  wheelRotor.add(rimL, rimR);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 1.65, 12), materials.brass);
  hub.rotation.x = Math.PI / 2;
  wheelRotor.add(hub);

  const paddleGeo = new THREE.BoxGeometry(0.62, 0.1, 1.1);
  const spokeGeo = new THREE.BoxGeometry(0.14, 3.3, 0.12);
  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Mesh(spokeGeo, materials.wood);
    sp.rotation.z = (i / 4) * Math.PI;
    wheelRotor.add(sp);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const p = new THREE.Mesh(paddleGeo, materials.wood);
    p.position.set(Math.cos(a) * 1.72, Math.sin(a) * 1.72, 0);
    p.rotation.z = a;
    wheelRotor.add(p);
  }
  wheelGroup.add(wheelRotor);

  // Timber A-frame supports for wheel
  const supportMat = materials.darkWood;
  [-0.95, 0.95].forEach((sz) => {
    const legA = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.4, 0.22), supportMat);
    legA.position.set(-0.5, -0.7, sz);
    legA.rotation.z = -0.28;
    const legB = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.4, 0.22), supportMat);
    legB.position.set(0.5, -0.7, sz);
    legB.rotation.z = 0.28;
    wheelGroup.add(legA, legB);
  });

  group.add(wheelGroup);

  function update(elapsed, dt, { animSpeed, sunDir, sunColor, skyColor, nightFactor }) {
    waterUniforms.uTime.value = elapsed;
    waterUniforms.uSunDir.value.copy(sunDir).normalize();
    waterUniforms.uSunColor.value.copy(sunColor);
    waterUniforms.uSkyColor.value.copy(skyColor);
    waterUniforms.uNightFactor.value = nightFactor;
    fallUniforms.uTime.value = elapsed;

    wheelRotor.rotation.z -= dt * 1.35 * animSpeed;
  }

  return { group, update, wheelGroup };
}

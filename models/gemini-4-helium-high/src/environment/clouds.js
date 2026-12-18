import * as THREE from 'three';
import { createRNG } from '../core/rng.js';

const cloudSeaVertex = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying float vHeight;
  varying vec3 vWorldPos;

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
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    vec2 q = pos.xz * 0.015 + vec2(uTime * 0.018, uTime * 0.008);
    float n = fbm(q) * 1.15 + fbm(q * 2.1 - uTime * 0.012) * 0.45;
    pos.y += n * 10.5 - 4.5;
    vHeight = n;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const cloudSeaFragment = /* glsl */ `
  uniform vec3 uLitColor;
  uniform vec3 uShadowColor;
  uniform vec3 uHorizonColor;
  uniform float uOpacity;
  varying float vHeight;
  varying vec3 vWorldPos;

  void main() {
    float dist = length(vWorldPos.xz);
    float shade = smoothstep(0.28, 1.18, vHeight);
    vec3 col = mix(uShadowColor, uLitColor, shade);

    // Subtle aerial perspective fade into sky horizon
    float fogT = smoothstep(105.0, 290.0, dist);
    col = mix(col, uHorizonColor, fogT);

    float alpha = uOpacity * (1.0 - smoothstep(260.0, 320.0, dist));
    gl_FragColor = vec4(col, alpha);
  }
`;

export function createCloudOcean({ materials }) {
  const group = new THREE.Group();
  group.name = 'CloudOcean';
  const rng = createRNG(4096);

  // 1. Continuous Animated Volumetric-Looking Cloud Sea Blanket
  const seaUniforms = {
    uTime: { value: 0 },
    uLitColor: { value: new THREE.Color('#fff1dc') },
    uShadowColor: { value: new THREE.Color('#9fb2c9') },
    uHorizonColor: { value: new THREE.Color('#f4cfa1') },
    uOpacity: { value: 0.94 }
  };

  const seaGeo = new THREE.PlaneGeometry(660, 660, 92, 92);
  seaGeo.rotateX(-Math.PI / 2);
  const seaMat = new THREE.ShaderMaterial({
    uniforms: seaUniforms,
    vertexShader: cloudSeaVertex,
    fragmentShader: cloudSeaFragment,
    transparent: true,
    depthWrite: true
  });
  const seaMesh = new THREE.Mesh(seaGeo, seaMat);
  seaMesh.position.y = -32;
  group.add(seaMesh);

  // Secondary lower mist layer for lush depth parallax
  const lowMat = seaMat.clone();
  lowMat.uniforms = {
    uTime: seaUniforms.uTime,
    uLitColor: seaUniforms.uLitColor,
    uShadowColor: seaUniforms.uShadowColor,
    uHorizonColor: seaUniforms.uHorizonColor,
    uOpacity: { value: 0.85 }
  };
  const lowSea = new THREE.Mesh(seaGeo, lowMat);
  lowSea.position.y = -46;
  lowSea.rotation.y = 0.8;
  group.add(lowSea);

  // 2. Sculpted Drifting Cloud Puffs circling around & below Aurelia
  const cloudPuffs = [];
  const puffMat = new THREE.MeshStandardMaterial({
    color: '#fff9ef',
    roughness: 0.96,
    metalness: 0.0,
    transparent: true,
    opacity: 0.84
  });
  const puffGeo = new THREE.IcosahedronGeometry(1, 2);

  // Keep cloud puffs gracefully framing the horizon & BELOW the island rim — never blocking camera or city!
  for (let i = 0; i < 34; i++) {
    const cluster = new THREE.Group();
    const angle = (i / 34) * Math.PI * 2 + rng.signed() * 0.25;
    const dist = rng.range(92, 195);
    const baseY = rng.range(-27, -7);
    cluster.position.set(Math.cos(angle) * dist, baseY, Math.sin(angle) * dist);

    const lobes = 3 + rng.int(0, 3);
    for (let l = 0; l < lobes; l++) {
      const m = new THREE.Mesh(puffGeo, puffMat);
      const sx = rng.range(5.2, 11.5);
      const sy = rng.range(2.2, 4.4);
      const sz = rng.range(4.8, 9.6);
      m.scale.set(sx, sy, sz);
      m.position.set(rng.signed() * 7.5, rng.signed() * 1.4, rng.signed() * 5.2);
      cluster.add(m);
    }
    group.add(cluster);
    cloudPuffs.push({
      cluster,
      angle,
      dist,
      baseY,
      speed: rng.range(0.005, 0.015),
      bobPhase: rng.range(0, Math.PI * 2)
    });
  }

  // 3. Distant Floating Atmospheric Rock Spires (sculpted multi-rock silhouettes with mini pines!)
  const spireGeo = new THREE.DodecahedronGeometry(1, 1);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.42;
    const d = rng.range(115, 178);
    const sp = new THREE.Group();
    sp.position.set(Math.cos(a) * d, rng.range(-10, 12), Math.sin(a) * d);
    const w = rng.range(5.5, 9.5);
    const h = rng.range(12, 22);
    // Main craggy mass
    const rock = new THREE.Mesh(spireGeo, materials.naturalRock);
    rock.scale.set(w * 0.85, h * 0.48, w * 0.78);
    rock.position.y = -h * 0.1;
    sp.add(rock);
    // Lower tapered rock shard
    const shard = new THREE.Mesh(spireGeo, materials.naturalRockDark);
    shard.scale.set(w * 0.42, h * 0.52, w * 0.38);
    shard.position.y = -h * 0.52;
    shard.rotation.y = rng.range(0, Math.PI);
    sp.add(shard);
    // Rounded mossy turf plateau cap
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.76, w * 0.84, 1.5, 9), materials.foliageMid);
    cap.position.y = h * 0.24;
    sp.add(cap);
    // Tiny silhouette trees crowning distant islets
    for (let t = 0; t < 3; t++) {
      const tr = new THREE.Mesh(new THREE.ConeGeometry(rng.range(0.9, 1.4), rng.range(3.2, 5.2), 6), materials.foliageLight);
      const ta = rng.range(0, Math.PI * 2);
      tr.position.set(Math.cos(ta) * w * 0.32, h * 0.24 + 2.1, Math.sin(ta) * w * 0.32);
      sp.add(tr);
    }
    group.add(sp);
  }

  function update(elapsed, dt, { windStrength, skyInfo }) {
    seaUniforms.uTime.value = elapsed * (0.6 + windStrength * 0.65);

    const lit = new THREE.Color('#fff5e4').lerp(skyInfo.sunColor, 0.45).lerp(new THREE.Color('#667799'), skyInfo.nightFactor * 0.78);
    const shd = new THREE.Color('#889cb8').lerp(skyInfo.topColor, 0.35).lerp(new THREE.Color('#1d2738'), skyInfo.nightFactor * 0.82);

    const oc = skyInfo.overcastAmt;
    lit.lerp(new THREE.Color('#77828e').lerp(new THREE.Color('#222a36'), skyInfo.nightFactor), oc * 0.65);
    shd.lerp(new THREE.Color('#4a5460').lerp(new THREE.Color('#141920'), skyInfo.nightFactor), oc * 0.65);

    seaUniforms.uLitColor.value.copy(lit);
    seaUniforms.uShadowColor.value.copy(shd);
    seaUniforms.uHorizonColor.value.copy(skyInfo.horizonColor);
    puffMat.color.copy(lit);

    cloudPuffs.forEach((p) => {
      p.angle += dt * p.speed * (0.35 + windStrength * 0.9);
      p.cluster.position.x = Math.cos(p.angle) * p.dist;
      p.cluster.position.z = Math.sin(p.angle) * p.dist;
      p.cluster.position.y = p.baseY + Math.sin(elapsed * 0.35 + p.bobPhase) * 0.9;
    });
  }

  return { group, update };
}

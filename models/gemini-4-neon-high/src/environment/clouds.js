import * as THREE from 'three';
import { SeededRNG } from '../utils/rng.js';

/**
 * Multi-layered volumetric-looking Cloud Ocean & Drifting Sky Wisps:
 * - Endless sunlit sea of sculpted billowy cloud banks stretching below the floating island
 * - Mid-altitude drifting cloud puffs passing gracefully near the cliff rim
 * - High wispy cirrus streaks overhead
 * Uses GPU instancing with custom-tinted matte-soft shading & warm sunlit top-highlight variation!
 */
export function createCloudOcean(materials, seed = 2026) {
  const rng = new SeededRNG(seed + 808);
  const group = new THREE.Group();
  group.name = 'CloudOcean';

  // Sculpted organic cloud puff geometry (optimized 80-tri smooth sphere for fast 60 FPS instancing!)
  const puffGeo = new THREE.IcosahedronGeometry(1.0, 1);
  const pos = puffGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const lump = 1.0 + 0.14 * Math.sin(x * 3.1 + z * 2.4) * Math.cos(y * 2.8);
    // Flatten underside softly like cumulus cloud decks!
    const fy = y < 0 ? y * 0.52 : y * 0.78;
    pos.setXYZ(i, x * lump, fy * lump, z * lump);
  }
  puffGeo.computeVertexNormals();

  const lowerCloudMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffffff'),
    emissive: new THREE.Color('#2a3548'),
    emissiveIntensity: 0.18,
    roughness: 0.96,
    metalness: 0.0,
    transparent: true,
    opacity: 0.94,
  });

  const wispCloudMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#ffffff'),
    emissive: new THREE.Color('#303b4f'),
    emissiveIntensity: 0.22,
    roughness: 0.95,
    metalness: 0.0,
    transparent: true,
    opacity: 0.76,
  });

  // 1) Vast Lower Cloud Ocean (380 instanced billowy cloud puffs forming clustered cumulus banks below Y = -40)
  const oceanCount = 380;
  const oceanInst = new THREE.InstancedMesh(puffGeo, lowerCloudMat, oceanCount);
  const oceanData = [];

  // Create 80 cumulus clusters of 4-5 overlapping puffs each
  let idx = 0;
  for (let c = 0; c < 82 && idx < oceanCount; c++) {
    const ang = rng.range(0, Math.PI * 2);
    const rad = Math.sqrt(rng.next()) * 215 + 14;
    const cx = Math.cos(ang) * rad;
    const cz = Math.sin(ang) * rad;
    // Keep a generous basin right beneath the underside engine & exploded assembly so nothing clips!
    const clearingDrop = rad < 44 ? -16 : 0;
    const cy = rng.range(-64, -40) + clearingDrop;
    const speed = rng.range(0.65, 1.45);
    const puffsInCluster = rng.int(4, 5);

    for (let k = 0; k < puffsInCluster && idx < oceanCount; k++) {
      const ox = rng.range(-10, 10);
      const oy = rng.range(-2.2, 3.2);
      const oz = rng.range(-10, 10);
      const sx = rng.range(8.5, 19.5);
      const sy = rng.range(4.2, 8.8);
      const sz = rng.range(8.5, 18.5);
      oceanData.push({
        x: cx + ox,
        y: cy + oy,
        z: cz + oz,
        sx,
        sy,
        sz,
        ry: rng.range(0, Math.PI * 2),
        speed,
        phase: rng.range(0, Math.PI * 2),
      });
      idx++;
    }
  }
  oceanInst.count = idx;
  group.add(oceanInst);

  // 2) Mid-Altitude Drifting Wisps & High Cirrus Layers (strictly outside r > 72 so zero camera/engine clipping!)
  const wispCount = 86;
  const wispInst = new THREE.InstancedMesh(puffGeo, wispCloudMat, wispCount);
  const wispData = [];
  for (let i = 0; i < wispCount; i++) {
    const isHigh = i >= 48;
    const ang = rng.range(0, Math.PI * 2);
    const rad = isHigh ? rng.range(65, 205) : rng.range(78, 160);
    wispData.push({
      x: Math.cos(ang) * rad,
      y: isHigh ? rng.range(52, 82) : rng.range(-16, 20),
      z: Math.sin(ang) * rad,
      sx: isHigh ? rng.range(18, 36) : rng.range(6.5, 13.0),
      sy: isHigh ? rng.range(1.6, 3.0) : rng.range(2.4, 4.6),
      sz: isHigh ? rng.range(8, 16) : rng.range(5.5, 11.5),
      ry: rng.range(0, Math.PI * 2),
      speed: isHigh ? rng.range(1.5, 2.8) : rng.range(1.1, 2.1),
      phase: rng.range(0, Math.PI * 2),
    });
  }
  group.add(wispInst);

  const dummy = new THREE.Object3D();
  const wrapHalf = 225;

  function update(dt, timeSec, envState, weatherMetrics) {
    const wind = 0.55 + (envState ? envState.windStrength : 0.9) * 1.85;
    const coverScale = 1.0 + (weatherMetrics ? weatherMetrics.cloudCover * 0.28 : 0);

    if (envState) {
      lowerCloudMat.color.copy(envState.cloudColor);
      lowerCloudMat.emissive.copy(envState.skyHorizon).multiplyScalar(0.45);
      wispCloudMat.color.copy(envState.cloudColor);
      wispCloudMat.emissive.copy(envState.skyHorizon).multiplyScalar(0.5);
    }

    // Drift & wrap lower cloud sea
    for (let i = 0; i < oceanData.length; i++) {
      const c = oceanData[i];
      c.x += dt * c.speed * wind;
      if (c.x > wrapHalf) c.x -= wrapHalf * 2;
      dummy.position.set(c.x, c.y + Math.sin(timeSec * 0.22 + c.phase) * 0.65, c.z);
      dummy.rotation.set(0, c.ry, 0);
      dummy.scale.set(c.sx * coverScale, c.sy * coverScale, c.sz * coverScale);
      dummy.updateMatrix();
      oceanInst.setMatrixAt(i, dummy.matrix);
    }
    oceanInst.instanceMatrix.needsUpdate = true;

    // Drift & wrap mid-altitude wisps and high cirrus (gently steer around island center r < 66)
    for (let i = 0; i < wispData.length; i++) {
      const c = wispData[i];
      c.x += dt * c.speed * wind * 1.15;
      if (c.x > wrapHalf) c.x -= wrapHalf * 2;
      let wy = c.y + Math.cos(timeSec * 0.3 + c.phase) * 0.5;
      // If a mid-altitude wisp passes near the island corridor, smoothly sink it beneath the cloud clearing
      const distSq = c.x * c.x + c.z * c.z;
      if (c.y < 36 && distSq < 4600) {
        wy = -46;
      }
      dummy.position.set(c.x, wy, c.z);
      dummy.rotation.set(0, c.ry, 0);
      dummy.scale.set(c.sx * coverScale, c.sy, c.sz * coverScale);
      dummy.updateMatrix();
      wispInst.setMatrixAt(i, dummy.matrix);
    }
    wispInst.instanceMatrix.needsUpdate = true;
  }

  return { group, update };
}

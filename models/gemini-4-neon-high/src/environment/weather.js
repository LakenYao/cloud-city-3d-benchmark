import * as THREE from 'three';
import { SeededRNG, damp } from '../utils/rng.js';
import { POND_CENTER } from '../world/terrain.js';

/**
 * Coordinates the 4-state Smooth Weather Simulation (Clear, Overcast, Rain & Mist, Snowfall)
 * AND the Living Ecological Systems:
 * - Daytime soaring flock of articulated Sky-Birds
 * - Nocturnal Bioluminescent Sky-Moths rising from the Mirror Reflecting Pond
 * - Floating sunlit golden dust motes
 */
export function createWeatherAndWildlife(textures, seed = 2026) {
  const rng = new SeededRNG(seed + 612);
  const group = new THREE.Group();
  group.name = 'WeatherAndWildlife';

  const metrics = {
    cloudCover: 0,
    storminess: 0,
    wetness: 0,
    snowCover: 0,
    rainIntensity: 0,
    snowIntensity: 0,
    fogBoost: 0,
  };

  // =========================================================================
  // 1. RAIN STREAKS (Instanced elongated thin raindrops angled by wind!)
  // =========================================================================
  const maxRain = 1600;
  const rainGeo = new THREE.BoxGeometry(0.035, 1.35, 0.035);
  const rainMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#c5ddf0'),
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });
  const rainInst = new THREE.InstancedMesh(rainGeo, rainMat, maxRain);
  const rainData = [];
  for (let i = 0; i < maxRain; i++) {
    rainData.push({
      x: rng.range(-55, 55),
      y: rng.range(-18, 52),
      z: rng.range(-55, 55),
      speed: rng.range(34, 48),
    });
  }
  group.add(rainInst);

  // =========================================================================
  // 2. SWIRLING SNOWFLAKES (Points with soft puff texture)
  // =========================================================================
  const maxSnow = 1400;
  const snowPos = new Float32Array(maxSnow * 3);
  const snowMeta = [];
  for (let i = 0; i < maxSnow; i++) {
    const sx = rng.range(-55, 55);
    const sy = rng.range(-18, 52);
    const sz = rng.range(-55, 55);
    snowPos[i * 3] = sx;
    snowPos[i * 3 + 1] = sy;
    snowPos[i * 3 + 2] = sz;
    snowMeta.push({ speed: rng.range(3.2, 6.2), phase: rng.range(0, Math.PI * 2), drift: rng.range(0.5, 1.4) });
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowMat = new THREE.PointsMaterial({
    map: textures.softPuffMap,
    color: new THREE.Color('#f4f9ff'),
    size: 0.72,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  group.add(snowPoints);

  // =========================================================================
  // 3. FLOATING SUNLIT DUST MOTES & NOCTURNAL BIOLUMINESCENT SKY-MOTHS
  // =========================================================================
  const moteCount = 130;
  const motePos = new Float32Array(moteCount * 3);
  const moteMeta = [];
  for (let i = 0; i < moteCount; i++) {
    const isPondMoth = i < 55;
    const baseAngle = rng.range(0, Math.PI * 2);
    const rad = isPondMoth ? rng.range(0.5, 7.5) : rng.range(4, 28);
    const cx = isPondMoth ? POND_CENTER.x : 0;
    const cz = isPondMoth ? POND_CENTER.y : -2;
    const x = cx + Math.cos(baseAngle) * rad;
    const y = rng.range(2.2, 18.0);
    const z = cz + Math.sin(baseAngle) * rad;
    motePos[i * 3] = x;
    motePos[i * 3 + 1] = y;
    motePos[i * 3 + 2] = z;
    moteMeta.push({
      cx,
      cz,
      rad,
      angle: baseAngle,
      baseY: y,
      speed: rng.range(0.18, 0.55) * (rng.chance(0.5) ? 1 : -1),
      phase: rng.range(0, Math.PI * 2),
      isPondMoth,
    });
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    map: textures.softPuffMap,
    color: new THREE.Color('#ffe89e'),
    size: 0.65,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const motePoints = new THREE.Points(moteGeo, moteMat);
  group.add(motePoints);

  // =========================================================================
  // 4. SOARING FLOCK OF ARTICULATED SKY-BIRDS (Flapping wings!)
  // =========================================================================
  const birdCount = 18;
  const birds = [];
  const birdBodyMat = new THREE.MeshStandardMaterial({ color: '#eef0f2', roughness: 0.7 });
  const birdWingMat = new THREE.MeshStandardMaterial({ color: '#475769', roughness: 0.75, side: THREE.DoubleSide });
  const wingGeo = new THREE.BoxGeometry(0.62, 0.03, 0.24);
  wingGeo.translate(0.31, 0, 0);

  for (let i = 0; i < birdCount; i++) {
    const bird = new THREE.Group();
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.45, 5), birdBodyMat);
    body.rotation.x = Math.PI * 0.5;
    const wingL = new THREE.Mesh(wingGeo, birdWingMat);
    const wingR = new THREE.Mesh(wingGeo, birdWingMat);
    wingR.scale.x = -1;
    bird.add(body, wingL, wingR);
    group.add(bird);

    const flockIdx = i % 3;
    birds.push({
      mesh: bird,
      wingL,
      wingR,
      flockIdx,
      orbitR: 15 + flockIdx * 9 + rng.range(-2.5, 2.5),
      altY: 16 + flockIdx * 6.5 + rng.range(-2, 3),
      angle: (i / birdCount) * Math.PI * 2 + flockIdx * 1.1,
      speed: 0.28 + rng.range(-0.04, 0.06),
      flapFreq: rng.range(6.5, 9.5),
      phase: rng.range(0, Math.PI * 2),
    });
  }

  const dummy = new THREE.Object3D();
  let activeParticleCap = 1.0;

  function setQualityScale(scale) {
    activeParticleCap = scale;
  }

  function update(dt, timeSec, state, nightFactor) {
    // Smoothly interpolate weather parameters (zero abrupt pops!)
    const w = state.weather;
    const targetCover = w === 'clear' ? 0.0 : w === 'overcast' ? 0.68 : w === 'rain' ? 0.92 : 0.78;
    const targetStorm = w === 'rain' ? 0.85 : w === 'overcast' ? 0.25 : w === 'snow' ? 0.32 : 0.0;
    const targetRain = w === 'rain' ? 1.0 : 0.0;
    const targetSnow = w === 'snow' ? 1.0 : 0.0;
    const targetFog = w === 'clear' ? 0.0 : w === 'overcast' ? 0.0014 : w === 'rain' ? 0.0034 : 0.0028;

    metrics.cloudCover = damp(metrics.cloudCover, targetCover, 1.6, dt);
    metrics.storminess = damp(metrics.storminess, targetStorm, 1.6, dt);
    metrics.rainIntensity = damp(metrics.rainIntensity, targetRain, 2.2, dt);
    metrics.snowIntensity = damp(metrics.snowIntensity, targetSnow, 1.8, dt);
    metrics.wetness = damp(metrics.wetness, targetRain, targetRain > 0.1 ? 1.2 : 0.45, dt);
    metrics.snowCover = damp(metrics.snowCover, targetSnow, targetSnow > 0.1 ? 0.65 : 0.5, dt);
    metrics.fogBoost = damp(metrics.fogBoost, targetFog, 1.6, dt);

    // 1) Update Rain Streaks
    const showRain = metrics.rainIntensity > 0.02;
    rainInst.visible = showRain;
    if (showRain) {
      const count = Math.floor(maxRain * activeParticleCap);
      rainInst.count = count;
      rainMat.opacity = metrics.rainIntensity * 0.44;
      const windTilt = 0.08 + state.windStrength * 0.18;
      const windX = state.windStrength * 12.0;
      for (let i = 0; i < count; i++) {
        const r = rainData[i];
        r.y -= r.speed * dt;
        r.x += windX * dt;
        if (r.y < -18) {
          r.y += 70;
          r.x = rng.range(-55, 55);
          r.z = rng.range(-55, 55);
        }
        dummy.position.set(r.x, r.y, r.z);
        dummy.rotation.set(0, 0, windTilt);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        rainInst.setMatrixAt(i, dummy.matrix);
      }
      rainInst.instanceMatrix.needsUpdate = true;
    }

    // 2) Update Swirling Snowflakes
    const showSnow = metrics.snowIntensity > 0.02;
    snowPoints.visible = showSnow;
    if (showSnow) {
      snowMat.opacity = metrics.snowIntensity * 0.85;
      const sArr = snowGeo.attributes.position.array;
      const windX = state.windStrength * 3.8;
      for (let i = 0; i < maxSnow; i++) {
        const m = snowMeta[i];
        let x = sArr[i * 3] + (windX + Math.sin(timeSec * 1.4 + m.phase) * m.drift) * dt;
        let y = sArr[i * 3 + 1] - m.speed * dt;
        let z = sArr[i * 3 + 2] + Math.cos(timeSec * 1.2 + m.phase) * m.drift * dt;
        if (y < -18) y += 70;
        if (x > 55) x -= 110;
        sArr[i * 3] = x;
        sArr[i * 3 + 1] = y;
        sArr[i * 3 + 2] = z;
      }
      snowGeo.attributes.position.needsUpdate = true;
    }

    // 3) Update Floating Dust Motes (Day) -> Bioluminescent Sky-Moths (Night!)
    const mArr = moteGeo.attributes.position.array;
    for (let i = 0; i < moteCount; i++) {
      const m = moteMeta[i];
      m.angle += dt * m.speed * (0.6 + nightFactor * 0.8);
      mArr[i * 3] = m.cx + Math.cos(m.angle) * m.rad;
      mArr[i * 3 + 1] = m.baseY + Math.sin(timeSec * 1.3 + m.phase) * (m.isPondMoth ? 1.8 : 0.9);
      mArr[i * 3 + 2] = m.cz + Math.sin(m.angle) * m.rad;
    }
    moteGeo.attributes.position.needsUpdate = true;
    moteMat.color.set('#ffe5a3').lerp(new THREE.Color('#7cf5ff'), nightFactor * 0.55);
    moteMat.size = 0.42 + nightFactor * 0.52;
    moteMat.opacity = (0.35 + nightFactor * 0.55) * (1 - metrics.rainIntensity * 0.65);

    // 4) Update Soaring Bird Flock (active primarily during day & twilight, tucking away in heavy storms/midnight)
    const birdVis = nightFactor < 0.72 && metrics.rainIntensity < 0.6;
    for (const b of birds) {
      b.mesh.visible = birdVis;
      if (!birdVis) continue;
      b.angle += dt * b.speed;
      const wobbleR = b.orbitR + Math.sin(timeSec * 0.45 + b.phase) * 3.8;
      const x = Math.cos(b.angle) * wobbleR + (b.flockIdx === 2 ? 12 : 0);
      const z = Math.sin(b.angle) * wobbleR + (b.flockIdx === 2 ? 8 : -2);
      const y = b.altY + Math.sin(timeSec * 0.9 + b.phase) * 2.2;
      const nx = Math.cos(b.angle + 0.05) * wobbleR + (b.flockIdx === 2 ? 12 : 0);
      const nz = Math.sin(b.angle + 0.05) * wobbleR + (b.flockIdx === 2 ? 8 : -2);
      b.mesh.position.set(x, y, z);
      b.mesh.lookAt(nx, y, nz);

      const flap = Math.sin(timeSec * b.flapFreq + b.phase) * 0.62;
      b.wingL.rotation.z = flap;
      b.wingR.rotation.z = -flap;
    }

    return metrics;
  }

  return { group, metrics, setQualityScale, update };
}

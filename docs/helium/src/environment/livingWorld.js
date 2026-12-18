import * as THREE from 'three';
import { createRNG } from '../core/rng.js';
import { getTerrainY } from '../geometry/terrainHeight.js';

export function buildLivingWorld({ materials, chimneyTips }) {
  const group = new THREE.Group();
  group.name = 'LivingWorld';
  const rng = createRNG(5150);

  // 1. ANIMATED CHIMNEY SMOKE PUFFS
  const smokePuffs = [];
  const smokeGeo = new THREE.SpriteMaterial({
    map: materials.smokeTex,
    transparent: true,
    opacity: 0.45,
    depthWrite: false
  });
  chimneyTips.forEach((tip) => {
    for (let k = 0; k < 5; k++) {
      const mat = smokeGeo.clone();
      const sp = new THREE.Sprite(mat);
      group.add(sp);
      smokePuffs.push({
        sp,
        mat,
        origin: tip.clone(),
        age: rng.range(0, 1),
        lifeSpeed: rng.range(0.18, 0.28),
        swirl: rng.range(0, Math.PI * 2)
      });
    }
  });

  // 2. WATERFALL MIST PLUMES (at bottom & mid of south/east falls)
  const mistPuffs = [];
  const mistOrigins = [
    new THREE.Vector3(-4.2, -19.5, 29.8),
    new THREE.Vector3(-4.2, -25.0, 31.2),
    new THREE.Vector3(33.2, -18.0, 1.4)
  ];
  mistOrigins.forEach((origin) => {
    for (let k = 0; k < 4; k++) {
      const mat = new THREE.SpriteMaterial({
        map: materials.cloudPuffTex,
        transparent: true,
        opacity: 0.35,
        depthWrite: false
      });
      const sp = new THREE.Sprite(mat);
      group.add(sp);
      mistPuffs.push({ sp, mat, origin, phase: rng.range(0, Math.PI * 2), scale: rng.range(4.5, 8.5) });
    }
  });

  // 3. FLOATING GOLDEN DUST MOTES & AETHER SPARKS
  const dustCount = 180;
  const dustPos = new Float32Array(dustCount * 3);
  const dustBase = [];
  for (let i = 0; i < dustCount; i++) {
    const x = rng.range(-36, 36);
    const y = rng.range(-16, 28);
    const z = rng.range(-36, 36);
    dustBase.push({ x, y, z, phase: rng.range(0, Math.PI * 2) });
    dustPos[i * 3] = x;
    dustPos[i * 3 + 1] = y;
    dustPos[i * 3 + 2] = z;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    map: materials.glowAmberTex,
    color: '#ffe8b8',
    size: 0.65,
    transparent: true,
    opacity: 0.58,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  group.add(dustPoints);

  // 4. SMALL FLOCKS OF SOARING BIRDS wheeling around the clock tower
  const birds = [];
  const birdMat = new THREE.MeshStandardMaterial({ color: '#f4efe2', roughness: 0.7, side: THREE.DoubleSide });
  const wingGeo = new THREE.BoxGeometry(0.45, 0.04, 0.16);
  for (let i = 0; i < 14; i++) {
    const bird = new THREE.Group();
    const wL = new THREE.Mesh(wingGeo, birdMat);
    wL.position.x = -0.22;
    const wR = new THREE.Mesh(wingGeo, birdMat);
    wR.position.x = 0.22;
    bird.add(wL, wR);
    group.add(bird);
    birds.push({
      bird,
      wL,
      wR,
      flock: i < 7 ? 0 : 1,
      radius: rng.range(14, 24),
      y: rng.range(20, 32),
      angle: rng.range(0, Math.PI * 2),
      speed: rng.range(0.32, 0.48),
      flapOffset: rng.range(0, Math.PI * 2)
    });
  }

  // 5. TINY STROLLING INHABITANTS walking around the Central Plaza & Market
  const villagers = [];
  const coatCols = ['#8c3832', '#2d6270', '#c9933b', '#5d7a47', '#6c4d7a'];
  for (let i = 0; i < 10; i++) {
    const v = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.16, 0.52, 7),
      new THREE.MeshStandardMaterial({ color: coatCols[i % coatCols.length], roughness: 0.85 })
    );
    body.position.y = 0.28;
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 8),
      new THREE.MeshStandardMaterial({ color: '#f0cdb0', roughness: 0.75 })
    );
    head.position.y = 0.64;
    const hat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.14, 0.16, 7),
      materials.darkIron
    );
    hat.position.y = 0.76;
    v.add(body, head, hat);
    group.add(v);

    const onMarket = i >= 6;
    villagers.push({
      v,
      cx: onMarket ? 9.6 : 0,
      cz: onMarket ? 11.2 : -1.0,
      radius: onMarket ? rng.range(2.2, 3.6) : rng.range(5.4, 7.3),
      angle: rng.range(0, Math.PI * 2),
      speed: rng.range(0.12, 0.24) * (i % 2 === 0 ? 1 : -1),
      bobPhase: rng.range(0, Math.PI * 2)
    });
  }

  // 6. WAVING PENNANT FLAGS on Plaza & Harbor Mast
  const flags = [];
  const flagCoords = [[25.5, 4.8], [-5.2, -7.8], [13.2, 8.6]];
  const flagMats = [materials.fabricBurgundy, materials.fabricTeal, materials.awningGold];
  flagCoords.forEach(([fx, fz], idx) => {
    const fy = getTerrainY(fx, fz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.8, 6), materials.brass);
    pole.position.set(fx, fy + 1.9, fz);
    group.add(pole);

    const fGeo = new THREE.PlaneGeometry(1.6, 0.65, 8, 1);
    fGeo.translate(0.8, 0, 0);
    const flag = new THREE.Mesh(fGeo, flagMats[idx % flagMats.length]);
    flag.position.set(fx, fy + 3.45, fz);
    group.add(flag);
    flags.push({ flag, basePos: fGeo.attributes.position.array.slice(), phase: idx * 2.1 });
  });

  function update(elapsed, dt, { animSpeed, windStrength, windAngle, nightFactor }) {
    const wDirX = Math.cos(windAngle) * (0.6 + windStrength * 1.6);
    const wDirZ = Math.sin(windAngle) * (0.6 + windStrength * 1.6);

    // Chimney smoke
    smokePuffs.forEach((p) => {
      p.age = (p.age + dt * p.lifeSpeed * animSpeed) % 1;
      const t = p.age;
      p.sp.position.set(
        p.origin.x + wDirX * t * 3.8 + Math.sin(elapsed * 1.5 + p.swirl + t * 5) * 0.35 * t,
        p.origin.y + t * 4.8,
        p.origin.z + wDirZ * t * 3.8
      );
      const s = 0.45 + t * 1.95;
      p.sp.scale.set(s, s, 1);
      p.mat.opacity = Math.sin(t * Math.PI) * 0.34;
    });

    // Waterfall mist
    mistPuffs.forEach((m) => {
      const s = m.scale + Math.sin(elapsed * 0.9 + m.phase) * 1.4;
      m.sp.position.set(
        m.origin.x + Math.sin(elapsed * 0.5 + m.phase) * 1.5,
        m.origin.y + Math.cos(elapsed * 0.7 + m.phase) * 1.2,
        m.origin.z
      );
      m.sp.scale.set(s, s * 0.75, 1);
    });

    // Dust motes
    const dArr = dustGeo.attributes.position.array;
    for (let i = 0; i < dustCount; i++) {
      const b = dustBase[i];
      dArr[i * 3] = b.x + Math.sin(elapsed * 0.4 + b.phase) * 0.8;
      dArr[i * 3 + 1] = b.y + Math.cos(elapsed * 0.32 + b.phase) * 0.65;
      dArr[i * 3 + 2] = b.z + Math.sin(elapsed * 0.35 + b.phase * 1.3) * 0.8;
    }
    dustGeo.attributes.position.needsUpdate = true;
    dustMat.opacity = 0.35 + nightFactor * 0.35;

    // Birds
    birds.forEach((b) => {
      b.angle += dt * b.speed * animSpeed;
      const cx = b.flock === 0 ? 0 : 28;
      const cz = b.flock === 0 ? -1 : -16;
      const nx = cx + Math.cos(b.angle) * b.radius;
      const nz = cz + Math.sin(b.angle) * b.radius;
      const ny = b.y + Math.sin(elapsed * 0.8 + b.flapOffset) * 1.4;
      const tx = cx + Math.cos(b.angle + 0.1) * b.radius;
      const tz = cz + Math.sin(b.angle + 0.1) * b.radius;
      b.bird.position.set(nx, ny, nz);
      b.bird.lookAt(tx, ny, tz);
      const flap = Math.sin(elapsed * 8.5 + b.flapOffset) * 0.55;
      b.wL.rotation.z = flap;
      b.wR.rotation.z = -flap;
    });

    // Villagers
    villagers.forEach((p) => {
      p.angle += dt * p.speed * animSpeed;
      const x = p.cx + Math.cos(p.angle) * p.radius;
      const z = p.cz + Math.sin(p.angle) * p.radius;
      const y = getTerrainY(x, z);
      p.v.position.set(x, y + Math.abs(Math.sin(elapsed * 5.2 + p.bobPhase)) * 0.06, z);
      p.v.rotation.y = -p.angle + (p.speed > 0 ? 0 : Math.PI);
    });

    // Waving flags
    flags.forEach((f) => {
      f.flag.rotation.y = -windAngle;
      const arr = f.flag.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = f.basePos[i];
        arr[i + 2] = Math.sin(bx * 3.4 - elapsed * (4.0 + windStrength * 6.0) + f.phase) * (0.04 + windStrength * 0.12) * (bx / 1.6);
      }
      f.flag.geometry.attributes.position.needsUpdate = true;
    });
  }

  return { group, update };
}

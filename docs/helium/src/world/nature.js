import * as THREE from 'three';
import { createRNG } from '../core/rng.js';
import { getTerrainY, getIslandRadiusAt, getRiverDistance, getPondNormalizedDist } from '../geometry/terrainHeight.js';

export function buildNature({ materials }) {
  const group = new THREE.Group();
  group.name = 'NaturalEnvironment';
  const rng = createRNG(8842);

  const swayingTrees = [];

  // Hand-curated groves around gardens, pond shore, upper ridge & cliff overlooks
  const treeCoords = [
    [-21, -8], [-23, -3], [-20, 2], [-24, 7], [-19, 17],
    [-16, -2], [-6, -18], [-1, -20], [3, -18], [8, -19],
    [-19, -11], [-22, -14], [-9, -19], [16, -18], [21, -12],
    [24, -7], [24, 9], [18, 17], [9, 20], [-1, 21],
    [-13, 21], [-21, 15], [4, 10], [-4.5, 13.5], [14, -4.5],
    [-17, -18], [-11, -17], [1.5, -15], [22, -3.5]
  ];

  treeCoords.forEach(([tx, tz], idx) => {
    const r = Math.hypot(tx, tz);
    const th = Math.atan2(tz, tx);
    if (r > getIslandRadiusAt(th) * 0.91) return;
    if (getRiverDistance(tx, tz) < 2.2) return;
    if (getPondNormalizedDist(tx, tz) < 1.12) return;

    const ty = getTerrainY(tx, tz);
    const tree = new THREE.Group();
    tree.position.set(tx, ty - 0.12, tz);
    const sc = rng.range(0.75, 1.35);
    tree.scale.setScalar(sc);

    const isPine = idx % 3 === 0;
    const crownMat = idx % 7 === 0 ? materials.foliageAutumn : (idx % 2 === 0 ? materials.foliageLight : materials.foliageMid);

    if (isPine) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 2.2, 7), materials.bark);
      trunk.position.y = 1.0;
      trunk.castShadow = true;
      tree.add(trunk);
      const layers = 3;
      for (let l = 0; l < layers; l++) {
        const cone = new THREE.Mesh(
          new THREE.ConeGeometry(1.55 - l * 0.36, 2.1 - l * 0.2, 7),
          crownMat
        );
        cone.position.y = 2.4 + l * 1.25;
        cone.rotation.y = rng.range(0, Math.PI);
        cone.castShadow = true;
        cone.receiveShadow = true;
        tree.add(cone);
      }
    } else {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.3, 2.4, 7), materials.bark);
      trunk.position.y = 1.1;
      trunk.rotation.z = rng.signed() * 0.1;
      trunk.castShadow = true;
      tree.add(trunk);
      const puffCount = 3 + rng.int(0, 2);
      for (let p = 0; p < puffCount; p++) {
        const rad = rng.range(0.95, 1.45);
        const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(rad, 1), crownMat);
        puff.position.set(
          p === 0 ? 0 : rng.signed() * 0.9,
          2.8 + (p === 0 ? 0.5 : rng.range(0, 0.8)),
          p === 0 ? 0 : rng.signed() * 0.9
        );
        puff.scale.set(1.05, rng.range(0.8, 1.05), 1.05);
        puff.castShadow = true;
        puff.receiveShadow = true;
        tree.add(puff);
      }
    }

    group.add(tree);
    swayingTrees.push({ tree, phase: rng.range(0, Math.PI * 2), amp: rng.range(0.018, 0.042) });
  });

  // 2. Geological Boulders & Mossy Rocks near river & cliff rim
  const rockGeo = new THREE.DodecahedronGeometry(0.85, 0);
  const rockInst = new THREE.InstancedMesh(rockGeo, materials.stone, 42);
  rockInst.castShadow = true;
  rockInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  let rPlaced = 0;
  for (let i = 0; i < 120 && rPlaced < 42; i++) {
    const a = rng.range(0, Math.PI * 2);
    const rim = getIslandRadiusAt(a);
    const r = rng.range(8.5, rim * 0.94);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const y = getTerrainY(x, z);
    if (getPondNormalizedDist(x, z) < 0.7) continue;
    dummy.position.set(x, y + 0.12, z);
    dummy.rotation.set(rng.range(0, 3), rng.range(0, 3), rng.range(0, 3));
    dummy.scale.set(rng.range(0.5, 1.5), rng.range(0.35, 0.85), rng.range(0.5, 1.4));
    dummy.updateMatrix();
    rockInst.setMatrixAt(rPlaced++, dummy.matrix);
  }
  rockInst.count = rPlaced;
  rockInst.instanceMatrix.needsUpdate = true;
  group.add(rockInst);

  // 3. Instanced Grass Tufts & Alpine Wildflowers
  const grassCount = 260;
  const grassGeo = new THREE.ConeGeometry(0.14, 0.55, 4);
  grassGeo.translate(0, 0.25, 0);
  const grassInst = new THREE.InstancedMesh(grassGeo, materials.foliageLight, grassCount);
  let gPlaced = 0;
  for (let i = 0; i < 650 && gPlaced < grassCount; i++) {
    const a = rng.range(0, Math.PI * 2);
    const rim = getIslandRadiusAt(a);
    const r = rng.range(8.4, rim * 0.88);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (getRiverDistance(x, z) < 2.2 || getPondNormalizedDist(x, z) < 1.05) continue;
    const y = getTerrainY(x, z);
    dummy.position.set(x, y, z);
    dummy.rotation.set(rng.signed() * 0.18, rng.range(0, Math.PI), rng.signed() * 0.18);
    dummy.scale.setScalar(rng.range(0.7, 1.4));
    dummy.updateMatrix();
    grassInst.setMatrixAt(gPlaced++, dummy.matrix);
  }
  grassInst.count = gPlaced;
  grassInst.instanceMatrix.needsUpdate = true;
  group.add(grassInst);

  const flowerCount = 90;
  const flowerGeo = new THREE.IcosahedronGeometry(0.15, 0);
  const flowerColors = [new THREE.Color('#f7d26a'), new THREE.Color('#f298a5'), new THREE.Color('#a4d4ff'), new THREE.Color('#fff4de')];
  const flowerMat = new THREE.MeshStandardMaterial({ roughness: 0.7 });
  const flowerInst = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
  let fPlaced = 0;
  for (let i = 0; i < 300 && fPlaced < flowerCount; i++) {
    const a = rng.range(0, Math.PI * 2);
    const rim = getIslandRadiusAt(a);
    const r = rng.range(8.8, rim * 0.85);
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (getRiverDistance(x, z) < 2.3 || getPondNormalizedDist(x, z) < 1.08) continue;
    const y = getTerrainY(x, z);
    dummy.position.set(x, y + 0.24, z);
    dummy.rotation.set(0, rng.range(0, Math.PI), 0);
    dummy.scale.setScalar(rng.range(0.7, 1.35));
    dummy.updateMatrix();
    flowerInst.setMatrixAt(fPlaced, dummy.matrix);
    flowerInst.setColorAt(fPlaced, rng.pick(flowerColors));
    fPlaced++;
  }
  flowerInst.count = fPlaced;
  flowerInst.instanceMatrix.needsUpdate = true;
  if (flowerInst.instanceColor) flowerInst.instanceColor.needsUpdate = true;
  group.add(flowerInst);

  function update(elapsed, _dt, { windStrength, windAngle }) {
    const dirX = Math.cos(windAngle);
    const dirZ = Math.sin(windAngle);
    swayingTrees.forEach(({ tree, phase, amp }) => {
      const sway = Math.sin(elapsed * (1.2 + windStrength * 1.1) + phase) * amp * (0.4 + windStrength);
      tree.rotation.x = sway * dirZ;
      tree.rotation.z = -sway * dirX;
    });
  }

  return { group, update };
}

import * as THREE from 'three';
import { SeededRNG } from '../utils/rng.js';
import { batchStaticMeshesByMaterial } from '../utils/geometry.js';
import { SATELLITE_POS } from './terrain.js';

/**
 * Builds the organic natural environment:
 * - Individually varied procedural branching trees (Oaks, Pines, Cypresses)
 * - Instanced swaying meadow grass tufts & wildflower blossoms
 * - Mossy garden boulders, river rocks & hanging underside cliff vines/roots
 */
export function createNatureSystem(terrain, materials, occupiedZones, seed = 2026) {
  const rng = new SeededRNG(seed + 515);
  const group = new THREE.Group();
  group.name = 'NaturalEnvironment';

  const swayTrees = [];

  function isOccupied(x, z, clearance = 2.6) {
    if (!terrain.isInsideIsland(x, z, 2.2)) return true;
    if (terrain.isInWater(x, z, 0.8)) return true;
    // Keep central plaza clear
    if (Math.hypot(x, z + 2) < 9.5) return true;
    for (const zc of occupiedZones) {
      if (Math.hypot(x - zc.x, z - zc.z) < zc.r + clearance) return true;
    }
    return false;
  }

  // ---- 1. Individually Varied Procedural Trees ----
  const sharedLobeGeo = new THREE.DodecahedronGeometry(1.0, 1);
  const sharedConeGeo = new THREE.ConeGeometry(1.0, 2.1, 7);

  function buildProceduralTree(x, y, z, species) {
    const tree = new THREE.Group();
    tree.position.set(x, y - 0.12, z);

    const scale = rng.range(0.78, 1.32);
    const foliageMat = species === 'autumn'
      ? materials.foliageAutumn
      : rng.chance(0.55) ? materials.foliageLush : materials.foliageDeep;

    if (species === 'pine') {
      // Wind-sculpted cliff pine: curved trunk + 3–4 tiered irregular bough clusters
      const trunkH = rng.range(3.2, 4.8) * scale;
      const leanX = rng.range(-0.35, 0.35);
      const leanZ = rng.range(-0.35, 0.35);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(leanX * 0.4, trunkH * 0.5, leanZ * 0.4),
        new THREE.Vector3(leanX, trunkH, leanZ),
      ]);
      const trunkGeo = new THREE.TubeGeometry(curve, 6, 0.22 * scale, 6, false);
      const trunk = new THREE.Mesh(trunkGeo, materials.bark);
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      tree.add(trunk);

      const tiers = rng.int(3, 4);
      for (let t = 0; t < tiers; t++) {
        const frac = t / tiers;
        const pt = curve.getPoint(0.45 + frac * 0.55);
        const cone = new THREE.Mesh(sharedConeGeo, materials.foliageDeep);
        cone.position.copy(pt).add(new THREE.Vector3(0, 0.45 * scale, 0));
        const r = (1.55 - frac * 0.85) * scale;
        cone.scale.set(r, (1.15 - frac * 0.25) * scale, r);
        cone.rotation.y = rng.range(0, Math.PI * 2);
        cone.castShadow = true;
        cone.receiveShadow = true;
        tree.add(cone);
      }
    } else if (species === 'cypress') {
      // Tall Mediterranean-fantasy tapered cypress
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * scale, 0.22 * scale, 1.4 * scale, 6), materials.bark);
      trunk.position.y = 0.7 * scale;
      trunk.castShadow = true;
      tree.add(trunk);

      for (let i = 0; i < 4; i++) {
        const seg = new THREE.Mesh(sharedLobeGeo, materials.foliageDeep);
        seg.position.set(rng.range(-0.1, 0.1), (1.6 + i * 0.95) * scale, rng.range(-0.1, 0.1));
        const r = (0.85 - i * 0.15) * scale;
        seg.scale.set(r, 1.05 * scale, r);
        seg.castShadow = true;
        tree.add(seg);
      }
    } else {
      // Branching Canopy Oak / Maple with organic multi-lobe crown
      const trunkH = rng.range(2.0, 3.0) * scale;
      const trunkGeo = new THREE.CylinderGeometry(0.16 * scale, 0.34 * scale, trunkH, 7);
      const trunk = new THREE.Mesh(trunkGeo, materials.bark);
      trunk.position.y = trunkH * 0.5;
      trunk.rotation.z = rng.range(-0.08, 0.08);
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      tree.add(trunk);

      const branchCount = rng.int(2, 4);
      for (let b = 0; b < branchCount; b++) {
        const bAng = (b / branchCount) * Math.PI * 2 + rng.range(-0.4, 0.4);
        const bLen = rng.range(1.0, 1.7) * scale;
        const bMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.15 * scale, bLen, 5), materials.bark);
        bMesh.position.set(Math.cos(bAng) * bLen * 0.35, trunkH * 0.85 + bLen * 0.28, Math.sin(bAng) * bLen * 0.35);
        bMesh.rotation.z = -Math.cos(bAng) * 0.65;
        bMesh.rotation.x = Math.sin(bAng) * 0.65;
        bMesh.castShadow = true;
        tree.add(bMesh);

        // Foliage cluster at branch tip
        const crown = new THREE.Mesh(sharedLobeGeo, foliageMat);
        crown.position.set(Math.cos(bAng) * bLen * 0.72, trunkH + bLen * 0.52, Math.sin(bAng) * bLen * 0.72);
        const cr = rng.range(0.95, 1.45) * scale;
        crown.scale.set(cr, cr * rng.range(0.7, 0.95), cr);
        crown.rotation.set(rng.range(0, 2), rng.range(0, 2), rng.range(0, 2));
        crown.castShadow = true;
        crown.receiveShadow = true;
        tree.add(crown);
      }

      // Top crown cap
      const topCrown = new THREE.Mesh(sharedLobeGeo, foliageMat);
      topCrown.position.set(0, trunkH + 1.15 * scale, 0);
      const tcr = rng.range(1.15, 1.65) * scale;
      topCrown.scale.set(tcr, tcr * 0.82, tcr);
      topCrown.castShadow = true;
      topCrown.receiveShadow = true;
      tree.add(topCrown);
    }

    // Batch all branches & foliage clusters of this individual tree into 2 GPU draw calls while preserving per-tree sway!
    batchStaticMeshesByMaterial(tree);
    group.add(tree);
    swayTrees.push({
      mesh: tree,
      phase: rng.range(0, Math.PI * 2),
      freq: rng.range(0.8, 1.5),
      amp: rng.range(0.014, 0.032),
    });
  }

  // Place 42 organically scattered trees around the island perimeter, pond shore, and parks
  const placedTrees = [];
  let attempts = 0;
  while (placedTrees.length < 42 && attempts < 700) {
    attempts++;
    const ang = rng.range(0, Math.PI * 2);
    const maxR = terrain.getIslandRadius(ang);
    const r = rng.range(10.5, maxR - 2.6);
    const x = Math.cos(ang) * r;
    const z = Math.sin(ang) * r;
    if (isOccupied(x, z, 2.2)) continue;
    let tooClose = false;
    for (const pt of placedTrees) {
      if (Math.hypot(x - pt.x, z - pt.z) < 3.1) {
        tooClose = true;
        break;
      }
    }
    if (tooClose) continue;
    const y = terrain.getTerrainHeight(x, z);
    const nearEdge = r > maxR - 7.0;
    const species = nearEdge
      ? (rng.chance(0.65) ? 'pine' : 'oak')
      : rng.chance(0.18) ? 'autumn' : rng.chance(0.25) ? 'cypress' : 'oak';
    buildProceduralTree(x, y, z, species);
    placedTrees.push({ x, z });
  }

  // Add 3 graceful cliff pines on the Satellite Observatory Island
  const satTreeOffsets = [
    [-4.5, 0.9, -2.5],
    [4.4, 0.85, 2.6],
    [-3.2, 0.9, 3.8],
  ];
  for (const [ox, oy, oz] of satTreeOffsets) {
    buildProceduralTree(SATELLITE_POS.x + ox, SATELLITE_POS.y + oy, SATELLITE_POS.z + oz, 'pine');
  }

  // ---- 2. Instanced Swaying Grass Tufts & Wildflowers ----
  const grassCount = 520;
  const bladeGeo = new THREE.ConeGeometry(0.14, 0.65, 3);
  bladeGeo.translate(0, 0.32, 0);
  const grassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#66964e'),
    roughness: 0.85,
    flatShading: true,
  });
  const grassInst = new THREE.InstancedMesh(bladeGeo, grassMat, grassCount);
  grassInst.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const grassData = [];
  let gi = 0;
  let gTry = 0;
  while (gi < grassCount && gTry < 2600) {
    gTry++;
    const ang = rng.range(0, Math.PI * 2);
    const maxR = terrain.getIslandRadius(ang);
    const r = rng.range(9.2, maxR - 2.0);
    const x = Math.cos(ang) * r;
    const z = Math.sin(ang) * r;
    if (isOccupied(x, z, 1.0)) continue;
    const y = terrain.getTerrainHeight(x, z);
    const sx = rng.range(0.7, 1.45);
    const sy = rng.range(0.65, 1.45);
    const ry = rng.range(0, Math.PI * 2);
    dummy.position.set(x, y - 0.04, z);
    dummy.rotation.set(0, ry, 0);
    dummy.scale.set(sx, sy, sx);
    dummy.updateMatrix();
    grassInst.setMatrixAt(gi, dummy.matrix);
    grassData.push({ x, y: y - 0.04, z, sx, sy, ry, phase: rng.range(0, Math.PI * 2) });
    gi++;
  }
  grassInst.count = gi;
  grassInst.instanceMatrix.needsUpdate = true;
  group.add(grassInst);

  // Wildflower clusters (instanced blossoms with cheerful golden/crimson/lavender colors)
  const flowerCount = 220;
  const flowerGeo = new THREE.DodecahedronGeometry(0.15, 0);
  const flowerMat = new THREE.MeshStandardMaterial({ roughness: 0.72, flatShading: true });
  const flowerInst = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
  const flowerPalette = [
    new THREE.Color('#f4cf58'),
    new THREE.Color('#e8786e'),
    new THREE.Color('#a88ce6'),
    new THREE.Color('#f7f0d4'),
  ];
  let fi = 0;
  for (let i = 0; i < grassData.length && fi < flowerCount; i += 2) {
    if (!rng.chance(0.85)) continue;
    const g = grassData[i];
    dummy.position.set(g.x + rng.range(-0.35, 0.35), g.y + 0.32 * g.sy, g.z + rng.range(-0.35, 0.35));
    const fs = rng.range(0.7, 1.4);
    dummy.scale.set(fs, fs * 0.7, fs);
    dummy.rotation.set(0, rng.range(0, 6), 0);
    dummy.updateMatrix();
    flowerInst.setMatrixAt(fi, dummy.matrix);
    flowerInst.setColorAt(fi, rng.pick(flowerPalette));
    fi++;
  }
  flowerInst.count = fi;
  flowerInst.instanceMatrix.needsUpdate = true;
  if (flowerInst.instanceColor) flowerInst.instanceColor.needsUpdate = true;
  group.add(flowerInst);

  // ---- 3. River & Garden Boulders + Underside Hanging Roots/Vines ----
  const boulderGeo = new THREE.DodecahedronGeometry(0.85, 1);
  const boulderMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#847d72'),
    roughness: 0.9,
    flatShading: true,
  });
  const boulderCount = 46;
  const boulderInst = new THREE.InstancedMesh(boulderGeo, boulderMat, boulderCount);
  boulderInst.castShadow = true;
  boulderInst.receiveShadow = true;
  for (let i = 0; i < boulderCount; i++) {
    // Cluster boulders naturally near the river, pond, and cliff rim
    let x, z;
    if (i < 24) {
      const t = rng.range(0.02, 0.98);
      const p = terrain.riverCurve.getPoint(t);
      const side = rng.chance(0.5) ? 1 : -1;
      x = p.x + side * rng.range(1.7, 3.0);
      z = p.z + rng.range(-1.8, 1.8);
    } else {
      const ang = rng.range(0, Math.PI * 2);
      const maxR = terrain.getIslandRadius(ang);
      const rad = rng.range(maxR - 5.5, maxR - 1.6);
      x = Math.cos(ang) * rad;
      z = Math.sin(ang) * rad;
    }
    const y = terrain.getTerrainHeight(x, z);
    dummy.position.set(x, y - 0.15, z);
    dummy.rotation.set(rng.range(0, 3), rng.range(0, 3), rng.range(0, 3));
    dummy.scale.set(rng.range(0.45, 1.35), rng.range(0.35, 0.9), rng.range(0.45, 1.25));
    dummy.updateMatrix();
    boulderInst.setMatrixAt(i, dummy.matrix);
  }
  boulderInst.instanceMatrix.needsUpdate = true;
  group.add(boulderInst);

  // Hanging underside roots & vines dangling from cliff overhangs
  const vineGroup = new THREE.Group();
  const vineMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#4d5e3a'), roughness: 0.9 });
  for (let i = 0; i < 28; i++) {
    const ang = rng.range(0, Math.PI * 2);
    const maxR = terrain.getIslandRadius(ang);
    const rad = maxR * rng.range(0.76, 0.95);
    const x = Math.cos(ang) * rad;
    const z = Math.sin(ang) * rad;
    const len = rng.range(3.5, 9.5);
    const pts = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(rng.range(-0.5, 0.5), -len * 0.45, rng.range(-0.5, 0.5)),
      new THREE.Vector3(rng.range(-0.8, 0.8), -len, rng.range(-0.8, 0.8)),
    ];
    const vGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 6, 0.08, 4, false);
    const vine = new THREE.Mesh(vGeo, vineMat);
    vine.position.set(x, rng.range(-6.0, -2.5), z);
    vineGroup.add(vine);
  }
  group.add(vineGroup);

  function update(timeSec, windStrength = 0.9, snowCover = 0) {
    // Organic wind sway across trees
    const wAmp = 0.4 + windStrength * 1.4;
    for (const t of swayTrees) {
      t.mesh.rotation.z = Math.sin(timeSec * t.freq + t.phase) * t.amp * wAmp;
      t.mesh.rotation.x = Math.cos(timeSec * t.freq * 0.78 + t.phase) * t.amp * 0.65 * wAmp;
    }

    // Subtle snow frosting on grass
    grassMat.color.set('#66964e').lerp(new THREE.Color('#dbe6f0'), snowCover * 0.65);

    // Gentle vine breeze sway
    vineGroup.rotation.z = Math.sin(timeSec * 0.9) * 0.012 * wAmp;
  }

  return { group, update };
}

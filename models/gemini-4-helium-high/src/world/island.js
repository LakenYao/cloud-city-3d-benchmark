import * as THREE from 'three';
import { fbm2D, smoothstep, createRNG } from '../core/rng.js';
import {
  getIslandRadiusAt,
  sampleTerrainHeight,
  getTerrainY,
  getRiverDistance,
  getPondNormalizedDist,
  WATER_LEVEL
} from '../geometry/terrainHeight.js';
import { createArchGeometry } from '../geometry/primitives.js';

export function buildIsland({ materials, selectables }) {
  const group = new THREE.Group();
  group.name = 'FloatingIsland';
  const rng = createRNG(7701);

  // 1. TOP TERRAIN — Polar ring grid matched exactly to organic island rim
  const rings = 30;
  const segs = 88;
  const topPos = [];
  const topCol = [];
  const topIdx = [];

  const grassA = new THREE.Color('#5f8a42');
  const grassB = new THREE.Color('#7ca152');
  const meadow = new THREE.Color('#95a858');
  const pathCol = new THREE.Color('#b6a58b');
  const stoneEdge = new THREE.Color('#8e8577');
  const bedCol = new THREE.Color('#4c5c55');
  const tmpCol = new THREE.Color();

  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    for (let j = 0; j <= segs; j++) {
      const theta = (j / segs) * Math.PI * 2;
      const rimR = getIslandRadiusAt(theta);
      const r = t * rimR;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const { y } = sampleTerrainHeight(x, z);
      topPos.push(x, y, z);

      // Rich vertex color blending
      const n = fbm2D(x * 0.14 + 2, z * 0.14 - 5, 3, 444);
      tmpCol.copy(grassA).lerp(grassB, n);
      if (y > 4.2) tmpCol.lerp(meadow, smoothstep(4.2, 6.2, y) * 0.55);

      // Central plaza & market terrace warm gravel/stone blend
      const plazaD = Math.hypot(x, z + 1.0);
      const mktD = Math.hypot(x - 9.5, z - 11.0);
      const plazaW = 1 - smoothstep(6.2, 9.2, plazaD);
      const mktW = 1 - smoothstep(3.8, 6.6, mktD);
      tmpCol.lerp(pathCol, Math.max(plazaW * 0.85, mktW * 0.72));

      // Wet bed inside river / pond
      const riverD = getRiverDistance(x, z);
      const pondD = getPondNormalizedDist(x, z);
      const wet = Math.max(1 - smoothstep(1.2, 2.7, riverD), 1 - smoothstep(0.75, 1.08, pondD));
      tmpCol.lerp(bedCol, wet * 0.82);

      // Rocky lip along rim
      tmpCol.lerp(stoneEdge, smoothstep(0.84, 1.0, t) * 0.88);

      topCol.push(tmpCol.r, tmpCol.g, tmpCol.b);
    }
  }

  const stride = segs + 1;
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      topIdx.push(a, b, c, b, d, c);
    }
  }

  const topGeo = new THREE.BufferGeometry();
  topGeo.setAttribute('position', new THREE.Float32BufferAttribute(topPos, 3));
  topGeo.setAttribute('color', new THREE.Float32BufferAttribute(topCol, 3));
  topGeo.setIndex(topIdx);
  topGeo.computeVertexNormals();

  const topMesh = new THREE.Mesh(topGeo, materials.terrainVertex);
  topMesh.receiveShadow = true;
  topMesh.castShadow = true;
  group.add(topMesh);

  // 2. STRATIFIED FLOATING ISLAND CLIFF UNDERSIDE
  // Leaves an open arched vault underneath (inner rim r ≈ 10.5) so the mechanical engine sits inside a rocky cathedral!
  const cliffLayers = 12;
  const cliffSegs = 76;
  const cPos = [];
  const cCol = [];
  const cIdx = [];

  const stratumLight = new THREE.Color('#9e917f');
  const stratumMid = new THREE.Color('#776c60');
  const stratumDark = new THREE.Color('#4f4a45');
  const mossLip = new THREE.Color('#5a7545');

  for (let l = 0; l <= cliffLayers; l++) {
    const v = l / cliffLayers; // 0 = rim top, 1 = bottom inner engine collar
    for (let j = 0; j <= cliffSegs; j++) {
      const theta = (j / cliffSegs) * Math.PI * 2;
      const rimR = getIslandRadiusAt(theta);
      const topX = Math.cos(theta) * rimR;
      const topZ = Math.sin(theta) * rimR;
      const topY = sampleTerrainHeight(topX, topZ).y;

      // Stepped geological strata profile curving inward seamlessly from top rim
      const noise = fbm2D(Math.cos(theta) * 2.2 + v * 1.9, Math.sin(theta) * 2.2 - v * 1.5, 3, 818);
      const seamBlend = smoothstep(0.0, 0.16, v);
      const shelf = Math.sin(v * Math.PI * 5.0) * 0.72 * seamBlend;
      const radiusFactor = 1.0 - Math.pow(v, 1.28) * 0.64;
      const localR = rimR * radiusFactor + (noise - 0.5) * 3.1 * seamBlend + shelf * (1 - v * 0.45);
      const depth = -v * 10.6 - (noise - 0.5) * 1.35 * seamBlend;
      const y = topY * (1 - v) + depth * v - (v > 0.72 ? (v - 0.72) * 3.5 : 0);

      // Don't dip inside central engine mounting ring
      const clampedR = Math.max(localR, v > 0.65 ? 10.2 : 12.0);
      cPos.push(Math.cos(theta) * clampedR, y, Math.sin(theta) * clampedR);

      // Strata color banding
      const band = (Math.sin(v * 20 + noise * 2.2) + 1) * 0.5;
      tmpCol.copy(stratumDark).lerp(stratumMid, band * 0.7).lerp(stratumLight, smoothstep(0.45, 0.9, band) * 0.65);
      if (v < 0.14) tmpCol.lerp(mossLip, (1 - v / 0.14) * 0.65);
      cCol.push(tmpCol.r, tmpCol.g, tmpCol.b);
    }
  }

  const cStride = cliffSegs + 1;
  for (let l = 0; l < cliffLayers; l++) {
    for (let j = 0; j < cliffSegs; j++) {
      const a = l * cStride + j;
      const b = a + 1;
      const c = a + cStride;
      const d = c + 1;
      // Outward-facing winding for floating island cliff underside
      cIdx.push(a, b, c, b, d, c);
    }
  }
  const cliffGeo = new THREE.BufferGeometry();
  cliffGeo.setAttribute('position', new THREE.Float32BufferAttribute(cPos, 3));
  cliffGeo.setAttribute('color', new THREE.Float32BufferAttribute(cCol, 3));
  cliffGeo.setIndex(cIdx);
  cliffGeo.computeVertexNormals();

  const cliffMesh = new THREE.Mesh(cliffGeo, materials.cliffVertex);
  cliffMesh.castShadow = true;
  cliffMesh.receiveShadow = true;
  group.add(cliffMesh);

  // 3. DRAMATIC HANGING STALACTITE ROCK SPIRES & OUTCROPS around underside rim
  const spireGeo = new THREE.ConeGeometry(1.4, 6.2, 6);
  spireGeo.rotateX(Math.PI);
  for (let i = 0; i < 26; i++) {
    const theta = (i / 26) * Math.PI * 2 + rng.signed() * 0.1;
    const rimR = getIslandRadiusAt(theta) * rng.range(0.68, 0.92);
    const sx = Math.cos(theta) * rimR;
    const sz = Math.sin(theta) * rimR;
    const scaleY = rng.range(0.55, 1.55);
    const scaleXZ = rng.range(0.65, 1.65);
    const spire = new THREE.Mesh(spireGeo, i % 2 === 0 ? materials.naturalRock : materials.naturalRockDark);
    spire.position.set(sx, rng.range(-5.2, -2.5), sz);
    spire.scale.set(scaleXZ, scaleY, scaleXZ);
    spire.rotation.set(rng.signed() * 0.12, rng.range(0, Math.PI), rng.signed() * 0.12);
    spire.castShadow = true;
    spire.receiveShadow = true;
    group.add(spire);
  }

  // 4. CENTRAL COBBLESTONE PLAZA with Brass Compass Rose Medallion
  const plazaY = getTerrainY(0, -1) + 0.04;
  const plazaDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(8.1, 8.6, 0.4, 40),
    materials.cobble
  );
  plazaDisc.position.set(0, plazaY - 0.16, -1.0);
  plazaDisc.receiveShadow = true;
  group.add(plazaDisc);

  const plazaRim = new THREE.Mesh(
    new THREE.TorusGeometry(8.15, 0.24, 10, 48),
    materials.stone
  );
  plazaRim.rotation.x = Math.PI / 2;
  plazaRim.position.set(0, plazaY + 0.05, -1.0);
  plazaRim.receiveShadow = true;
  group.add(plazaRim);

  // Brass compass rose inlay ring around tower base
  const brassRing = new THREE.Mesh(
    new THREE.RingGeometry(5.1, 5.55, 48),
    materials.brass
  );
  brassRing.rotation.x = -Math.PI / 2;
  brassRing.position.set(0, plazaY + 0.07, -1.0);
  group.add(brassRing);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const pointer = new THREE.Mesh(
      new THREE.BoxGeometry(i % 2 === 0 ? 1.8 : 1.0, 0.04, 0.28),
      materials.brassBright
    );
    pointer.position.set(Math.cos(a) * 6.3, plazaY + 0.07, -1.0 + Math.sin(a) * 6.3);
    pointer.rotation.y = -a;
    group.add(pointer);
  }

  // 5. WINDING COBBLESTONE PATHWAYS connecting plaza -> market -> harbor -> conservatory -> bridge
  const pathCurves = [
    [[0, -1], [4.5, 4.0], [9.5, 11.0], [15.5, 15.0]],       // Plaza to Market & South Harbor
    [[0, -1], [-5.2, 2.5], [-6.8, 6.2], [-14.0, 11.5]],     // Plaza across bridge to West Garden
    [[0, -1], [-4.5, -6.5], [-9.2, -13.0], [-14.5, -14.0]], // Plaza to Upper Conservatory
    [[0, -1], [7.8, -2.2], [15.5, -0.5], [23.0, 4.5]],      // Plaza to East Airship Dock
    [[0, -1], [3.8, -8.5], [8.5, -14.5], [15.0, -13.5]]     // Plaza to North Windmill Ridge
  ];
  const stoneGeo = new THREE.CylinderGeometry(0.95, 1.08, 0.22, 9);
  pathCurves.forEach((pts) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)));
    const count = 20;
    for (let i = 0; i <= count; i++) {
      const p = curve.getPointAt(i / count);
      if (getPondNormalizedDist(p.x, p.z) < 1.05) continue;
      if (getRiverDistance(p.x, p.z) < 1.75) continue;
      const py = getTerrainY(p.x, p.z);
      const slab = new THREE.Mesh(stoneGeo, i % 3 === 0 ? materials.stone : materials.cobble);
      slab.position.set(p.x, py + 0.02, p.z);
      slab.scale.set(rng.range(0.75, 1.25), 1, rng.range(0.72, 1.15));
      slab.rotation.y = rng.range(0, Math.PI);
      slab.receiveShadow = true;
      group.add(slab);
    }
  });

  // 6. STONE BALUSTRADES & RETAINING POSTS along Plaza rim & scenic overlooks
  const postGeo = new THREE.BoxGeometry(0.32, 0.95, 0.32);
  const railSegs = 28;
  for (let i = 0; i < railSegs; i++) {
    const a = (i / railSegs) * Math.PI * 2;
    // Leave generous walking openings where paths radiate out
    const deg = ((a * 180) / Math.PI + 360) % 360;
    if (
      (deg > 35 && deg < 72) ||
      (deg > 118 && deg < 152) ||
      (deg > 205 && deg < 245) ||
      (deg > 282 && deg < 355)
    ) continue;
    const px = Math.cos(a) * 8.15;
    const pz = -1.0 + Math.sin(a) * 8.15;
    const post = new THREE.Mesh(postGeo, materials.stone);
    post.position.set(px, plazaY + 0.45, pz);
    post.castShadow = true;
    group.add(post);
  }

  // 7. ORIGINAL FEATURE: SECRET ENGINEER'S CLIFF WORKSHOP (recessed under South-East rim)
  const workshop = new THREE.Group();
  workshop.name = 'CliffWorkshop';
  workshop.position.set(14.5, -2.5, 18.8);
  workshop.rotation.y = Math.atan2(14.5, 18.8);

  const deck = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.45, 4.2), materials.wood);
  deck.castShadow = true;
  deck.receiveShadow = true;
  workshop.add(deck);

  // Diagonal cliff support struts under workshop deck
  [-2.6, 2.6].forEach((sx) => {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.6, 0.35), materials.darkIron);
    strut.position.set(sx, -1.9, -1.0);
    strut.rotation.x = 0.55;
    workshop.add(strut);
  });

  // Stone arch portal into the cliff
  const arch = new THREE.Mesh(createArchGeometry(5.6, 4.4, 1.85, 1.4), materials.stone);
  arch.position.set(0, 0.15, -1.2);
  arch.castShadow = true;
  workshop.add(arch);

  // Warm recessed workshop interior & glowing hearth
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.6), materials.darkWood);
  backdrop.position.set(0, 1.8, -1.75);
  workshop.add(backdrop);

  const furnaceGlow = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 0.4), materials.lanternGlow);
  furnaceGlow.position.set(-1.1, 0.95, -1.45);
  workshop.add(furnaceGlow);

  const bench = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.72, 0.72), materials.wood);
  bench.position.set(1.1, 0.58, -0.5);
  workshop.add(bench);

  // Mini brass awning over balcony
  const wAwning = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.14, 2.8), materials.copper);
  wAwning.position.set(0, 4.2, 0.3);
  wAwning.rotation.x = 0.18;
  workshop.add(wAwning);

  // Hanging lantern
  const wLantern = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), materials.lanternGlow);
  wLantern.position.set(0, 3.4, 1.2);
  workshop.add(wLantern);

  // Front railing
  const railBar = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.1, 0.12), materials.darkIron);
  railBar.position.set(0, 1.05, 1.95);
  workshop.add(railBar);
  for (let x = -3.0; x <= 3.0; x += 1.2) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.95, 0.1), materials.darkIron);
    p.position.set(x, 0.6, 1.95);
    workshop.add(p);
  }

  group.add(workshop);

  selectables.register({
    id: 'cliff-workshop',
    object: workshop,
    title: "Engineer's Cliff Workshop",
    category: 'Secret Alcove',
    description:
      'Carved into the south-eastern limestone shelf beneath the plaza, this forge maintains spare brass pinions, pressure seals, and wind-vane calibrators for the Aetherial Engine.',
    specs: {
      Elevation: '-2.5 m',
      Access: 'Cliffside Railing',
      Primary: 'Furnace & Lathe Bench'
    },
    focusOffset: new THREE.Vector3(7, 2.5, 9),
    focusTargetOffset: new THREE.Vector3(0, 1.5, 0)
  });

  return { group, waterLevel: WATER_LEVEL };
}

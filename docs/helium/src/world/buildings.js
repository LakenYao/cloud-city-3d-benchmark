import * as THREE from 'three';
import { createRNG } from '../core/rng.js';
import { getTerrainY, getRiverDistance, getPondNormalizedDist } from '../geometry/terrainHeight.js';
import { createCurvedRoofCone, createOnionDomeGeometry } from '../geometry/primitives.js';

export function buildBuildingsAndDistricts({ materials, selectables }) {
  const group = new THREE.Group();
  group.name = 'CityDistricts';
  const rng = createRNG(31415);

  const wallMats = [materials.stuccoCream, materials.stuccoOchre, materials.stuccoBlush, materials.stuccoSage];
  const roofMats = [materials.roofTerracotta, materials.roofSlate, materials.roofSage];
  const awningMats = [materials.awningRed, materials.awningTeal, materials.awningGold];

  const chimneyTips = [];
  const windmills = [];
  const weatherAwnings = [];
  const lanterns = [];

  // Helper: Build a detailed, uniquely proportioned Victorian-fantasy townhouse/shop
  function createHouse({ x, z, rotY, w, d, h, floors, roofType, hasAwning, hasChimney, hasWaterTank, wallMat, roofMat }) {
    const house = new THREE.Group();
    const y = getTerrainY(x, z);
    house.position.set(x, y - 0.18, z);
    house.rotation.y = rotY;

    // Stone foundation plinth so slopes never show air gaps
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, 1.35, d + 0.35), materials.stone);
    plinth.position.y = 0.05;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    house.add(plinth);

    // Main body
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    body.position.y = 0.65 + h * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    house.add(body);

    // Half-timbered corner beams & horizontal stringcourse
    const beamMat = materials.darkWood;
    const cornerGeo = new THREE.BoxGeometry(0.18, h + 0.08, 0.18);
    [[-w/2, -d/2], [w/2, -d/2], [-w/2, d/2], [w/2, d/2]].forEach(([cx, cz]) => {
      const c = new THREE.Mesh(cornerGeo, beamMat);
      c.position.set(cx, 0.65 + h * 0.5, cz);
      house.add(c);
    });

    if (floors >= 2) {
      const belt = new THREE.Mesh(new THREE.BoxGeometry(w + 0.24, 0.2, d + 0.24), beamMat);
      belt.position.y = 0.65 + h * 0.52;
      house.add(belt);
      // Slight upper-story jetty overhang for whimsical silhouette
      const upper = new THREE.Mesh(new THREE.BoxGeometry(w + 0.28, h * 0.48, d + 0.28), wallMat);
      upper.position.y = 0.65 + h * 0.76;
      upper.castShadow = true;
      upper.receiveShadow = true;
      house.add(upper);
    }

    // Framed glowing windows along front/back & sides
    const winGeo = new THREE.BoxGeometry(0.68, 0.92, 0.1);
    const frameGeo = new THREE.BoxGeometry(0.84, 1.08, 0.06);
    const sillGeo = new THREE.BoxGeometry(0.94, 0.1, 0.24);
    for (let f = 0; f < floors; f++) {
      const wy = 0.65 + (f + 0.52) * (h / floors);
      const count = w > 4.0 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        const wx = count === 1 ? 0 : (i === 0 ? -w * 0.24 : w * 0.24);
        [d / 2 + 0.04, -(d / 2 + 0.04)].forEach((wz, side) => {
          const wg = new THREE.Mesh(winGeo, materials.windowGlow);
          wg.position.set(wx, wy, wz + (floors >= 2 && f === 1 ? (side === 0 ? 0.14 : -0.14) : 0));
          house.add(wg);
          const fr = new THREE.Mesh(frameGeo, beamMat);
          fr.position.set(wx, wy, wz + (side === 0 ? -0.02 : 0.02));
          house.add(fr);
          const sill = new THREE.Mesh(sillGeo, materials.stone);
          sill.position.set(wx, wy - 0.52, wz + (side === 0 ? 0.08 : -0.08));
          house.add(sill);
        });
      }
      // Side windows
      [w / 2 + 0.04, -(w / 2 + 0.04)].forEach((wx) => {
        const sw = new THREE.Mesh(winGeo, materials.windowGlow);
        sw.position.set(wx, wy, 0);
        sw.rotation.y = Math.PI / 2;
        house.add(sw);
      });
    }

    // Wooden front door with brass lantern
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.55, 0.14), materials.wood);
    door.position.set(0, 1.4, d / 2 + 0.05);
    house.add(door);

    const doorLamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), materials.lanternGlow);
    doorLamp.position.set(0.75, 2.05, d / 2 + 0.26);
    house.add(doorLamp);
    lanterns.push(doorLamp);

    // Optional striped market awning (weather-responsive!)
    if (hasAwning) {
      const aMat = rng.pick(awningMats);
      const awningPivot = new THREE.Group();
      awningPivot.position.set(0, 2.45, d / 2 + 0.1);
      const awMesh = new THREE.Mesh(new THREE.BoxGeometry(w * 0.86, 0.07, 1.35), aMat);
      awMesh.position.set(0, -0.18, 0.62);
      awMesh.castShadow = true;
      awningPivot.add(awMesh);
      awningPivot.rotation.x = 0.24;
      house.add(awningPivot);
      weatherAwnings.push({ pivot: awningPivot, baseRot: 0.24 });
    }

    // Roof shapes (pitched gable, curved hipped cone, or mansard dome)
    const roofBaseY = 0.65 + h;
    if (roofType === 'gable') {
      const rw = w + 0.9;
      const rd = d + 0.9;
      const rh = 2.0 + rng.range(0, 1.1);
      const shape = new THREE.Shape();
      shape.moveTo(-rw / 2, 0);
      shape.lineTo(rw / 2, 0);
      shape.lineTo(0, rh);
      shape.closePath();
      const rGeo = new THREE.ExtrudeGeometry(shape, { depth: rd, bevelEnabled: false });
      rGeo.translate(0, 0, -rd / 2);
      const roof = new THREE.Mesh(rGeo, roofMat);
      roof.position.y = roofBaseY - 0.05;
      roof.castShadow = true;
      roof.receiveShadow = true;
      house.add(roof);

      // Brass ridge cresting
      const crest = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, rd + 0.1, 6), materials.brass);
      crest.rotation.x = Math.PI / 2;
      crest.position.y = roofBaseY + rh;
      house.add(crest);
    } else if (roofType === 'hip') {
      const cone = new THREE.Mesh(createCurvedRoofCone(Math.max(w, d) * 0.82, 2.7 + rng.range(0, 0.9), 4), roofMat);
      cone.position.y = roofBaseY + 1.25;
      cone.rotation.y = Math.PI / 4;
      cone.scale.set(w / Math.max(w, d) + 0.12, 1, d / Math.max(w, d) + 0.12);
      cone.castShadow = true;
      house.add(cone);
      const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 1.1, 6), materials.brass);
      fin.position.y = roofBaseY + 2.95;
      house.add(fin);
    } else {
      const cone = new THREE.Mesh(createCurvedRoofCone(Math.max(w, d) * 0.72, 3.4, 8), roofMat);
      cone.position.y = roofBaseY + 1.65;
      cone.castShadow = true;
      house.add(cone);
    }

    // Brick/stone chimney emitting animated smoke
    if (hasChimney) {
      const chH = 3.2 + rng.range(0, 1.2);
      const cx = w * 0.28;
      const cz = -d * 0.22;
      const ch = new THREE.Mesh(new THREE.BoxGeometry(0.65, chH, 0.65), materials.darkStone);
      ch.position.set(cx, roofBaseY + chH * 0.35, cz);
      ch.castShadow = true;
      house.add(ch);
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.5, 8), materials.copper);
      pot.position.set(cx, roofBaseY + chH * 0.85 + 0.2, cz);
      house.add(pot);

      const tipLocal = new THREE.Vector3(cx, roofBaseY + chH * 0.85 + 0.55, cz);
      house.updateMatrixWorld(true);
      chimneyTips.push(tipLocal.applyMatrix4(house.matrix));
    }

    // Rooftop utility water tank on stilts
    if (hasWaterTank) {
      const tank = new THREE.Group();
      tank.position.set(-w * 0.32, roofBaseY + 1.1, -d * 0.28);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.58, 1.1, 10), materials.wood);
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.04, 6, 16), materials.darkIron);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.y = 0.25;
      const lid = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.4, 10), materials.copper);
      lid.position.y = 0.72;
      tank.add(barrel, hoop, lid);
      house.add(tank);
    }

    group.add(house);
    return house;
  }

  // Curated Residential & Commercial neighborhood placements (zero overlap with river, pond, plaza, or viaduct)
  const houseSpecs = [
    // South-East Market District
    { x: 11.2, z: 7.4, rotY: -0.5, w: 4.1, d: 3.4, h: 4.4, floors: 2, roofType: 'gable', hasAwning: true, hasChimney: true },
    { x: 15.8, z: 9.8, rotY: -1.1, w: 3.6, d: 3.2, h: 3.8, floors: 2, roofType: 'hip', hasAwning: true, hasWaterTank: true },
    { x: 13.6, z: 14.5, rotY: -2.2, w: 4.4, d: 3.6, h: 4.6, floors: 2, roofType: 'gable', hasAwning: true, hasChimney: true },
    { x: 6.8, z: 13.8, rotY: 2.6, w: 3.4, d: 3.1, h: 3.9, floors: 2, roofType: 'hip', hasAwning: true },
    { x: 2.8, z: 17.5, rotY: 3.0, w: 3.8, d: 3.2, h: 3.5, floors: 1, roofType: 'gable', hasChimney: true },

    // North-East Guild & Artisan Quarter
    { x: 10.6, z: -6.8, rotY: -0.9, w: 4.6, d: 3.6, h: 5.0, floors: 2, roofType: 'gable', hasChimney: true, hasWaterTank: true },
    { x: 15.6, z: -9.8, rotY: -1.6, w: 3.8, d: 3.3, h: 4.2, floors: 2, roofType: 'hip', hasAwning: true },
    { x: 5.4, z: -10.8, rotY: 0.4, w: 3.5, d: 3.1, h: 4.5, floors: 2, roofType: 'spire', hasChimney: true },

    // West Lakeside Cottages
    { x: -17.2, z: 6.8, rotY: 1.15, w: 3.9, d: 3.2, h: 3.6, floors: 1, roofType: 'gable', hasChimney: true },
    { x: -19.2, z: 12.2, rotY: 0.75, w: 3.6, d: 3.2, h: 4.2, floors: 2, roofType: 'hip', hasAwning: true },
    { x: -14.8, z: 16.5, rotY: 0.25, w: 4.0, d: 3.1, h: 3.5, floors: 1, roofType: 'gable', hasChimney: true },

    // East Harbor Houses
    { x: 20.6, z: 2.6, rotY: -1.8, w: 3.5, d: 3.2, h: 4.3, floors: 2, roofType: 'hip', hasAwning: true, hasWaterTank: true },
    { x: 19.8, z: 7.4, rotY: -1.3, w: 3.8, d: 3.0, h: 3.7, floors: 1, roofType: 'gable', hasChimney: true },

    // Upper North-West Cottage
    { x: -6.2, z: -14.2, rotY: 0.2, w: 3.7, d: 3.2, h: 3.9, floors: 2, roofType: 'gable', hasChimney: true }
  ];

  houseSpecs.forEach((spec, idx) => {
    createHouse({
      ...spec,
      wallMat: wallMats[idx % wallMats.length],
      roofMat: roofMats[idx % roofMats.length]
    });
  });

  // 2. MARKET PLAZA STALLS & FOUNTAIN (South-East Terrace around (9.5, 11.0))
  const mktX = 9.6;
  const mktZ = 11.2;
  const mktY = getTerrainY(mktX, mktZ);
  const fountain = new THREE.Group();
  fountain.position.set(mktX, mktY, mktZ);
  const fBasin = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.75, 0.55, 16), materials.stone);
  fBasin.position.y = 0.28;
  const fWater = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 0.42, 16), new THREE.MeshStandardMaterial({ color: '#4cb2c9', roughness: 0.12, metalness: 0.1 }));
  fWater.position.y = 0.38;
  const fSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 1.25, 10), materials.brass);
  fSpout.position.y = 0.9;
  const fBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.2, 0.28, 12), materials.brass);
  fBowl.position.y = 1.45;
  fountain.add(fBasin, fWater, fSpout, fBowl);
  group.add(fountain);

  // Market stalls with wooden poles & weather-responsive cloth canopies
  [[-3.2, -0.5, 0.4], [2.4, 1.8, -1.2], [-0.4, 3.2, 2.8]].forEach(([dx, dz, ry], idx) => {
    const sx = mktX + dx;
    const sz = mktZ + dz;
    const sy = getTerrainY(sx, sz);
    const stall = new THREE.Group();
    stall.position.set(sx, sy, sz);
    stall.rotation.y = ry;
    const table = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.78, 0.95), materials.wood);
    table.position.y = 0.4;
    table.castShadow = true;
    stall.add(table);
    [[-0.95, -0.38], [0.95, -0.38], [-0.95, 0.38], [0.95, 0.38]].forEach(([px, pz]) => {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.05, 6), materials.darkWood);
      pole.position.set(px, 1.05, pz);
      stall.add(pole);
    });
    const canopyPivot = new THREE.Group();
    canopyPivot.position.set(0, 2.08, 0);
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.06, 1.28), awningMats[idx % awningMats.length]);
    cloth.castShadow = true;
    canopyPivot.add(cloth);
    stall.add(canopyPivot);
    weatherAwnings.push({ pivot: canopyPivot, baseRot: 0.14 });
    group.add(stall);
  });

  // 3. ORIGINAL FEATURE: VICTORIAN GLASS CONSERVATORY & BIOLUMINESCENT TERRARIUM
  const consX = -14.2;
  const consZ = -13.6;
  const consY = getTerrainY(consX, consZ);
  const conservatory = new THREE.Group();
  conservatory.name = 'GlassConservatory';
  conservatory.position.set(consX, consY - 0.15, consZ);
  conservatory.rotation.y = 0.45;

  const cBase = new THREE.Mesh(new THREE.CylinderGeometry(4.1, 4.35, 1.25, 12), materials.stone);
  cBase.position.y = 0.6;
  cBase.receiveShadow = true;
  cBase.castShadow = true;
  conservatory.add(cBase);

  const cWall = new THREE.Mesh(new THREE.CylinderGeometry(3.85, 3.85, 3.2, 16), materials.glass);
  cWall.position.y = 2.8;
  conservatory.add(cWall);

  const cDome = new THREE.Mesh(new THREE.SphereGeometry(3.85, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), materials.glass);
  cDome.position.y = 4.4;
  conservatory.add(cDome);

  // Brass structural ribs around conservatory dome
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(3.9, 0.07, 6, 20, Math.PI), materials.brass);
    rib.position.y = 4.4;
    rib.rotation.y = a;
    conservatory.add(rib);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.25, 6), materials.brass);
    col.position.set(Math.cos(a) * 3.88, 2.8, Math.sin(a) * 3.88);
    conservatory.add(col);
  }
  const cFinial = new THREE.Mesh(createOnionDomeGeometry(0.75, 1.6, 12), materials.agedBronze);
  cFinial.position.y = 8.15;
  conservatory.add(cFinial);

  // Bioluminescent indoor ferns & blossoms
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r = rng.range(0.6, 2.8);
    const plant = new THREE.Mesh(new THREE.DodecahedronGeometry(rng.range(0.45, 0.85), 1), i % 2 === 0 ? materials.biolumPlant : materials.foliageLight);
    plant.position.set(Math.cos(a) * r, 1.7 + rng.range(0, 1.1), Math.sin(a) * r);
    conservatory.add(plant);
  }
  const centerTree = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 3.6, 7), materials.bark);
  centerTree.position.y = 2.8;
  const centerCrown = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 1), materials.biolumPlant);
  centerCrown.position.y = 4.8;
  conservatory.add(centerTree, centerCrown);

  group.add(conservatory);

  selectables.register({
    id: 'conservatory',
    object: conservatory,
    title: 'Aetherial Glass Conservatory',
    category: 'Botanical Landmark',
    description:
      'A vaulted brass-and-glass dome nurturing rare cloud-alpine flora and bioluminescent sky-ferns that shimmer brightly after Blue Hour.',
    specs: {
      Diameter: '8.2 m',
      Flora: 'Sky-Ferns & Nectar Pods',
      Frame: 'Riveted Brass Ribbing'
    },
    focusOffset: new THREE.Vector3(10, 7, 11),
    focusTargetOffset: new THREE.Vector3(0, 3.5, 0)
  });

  // 4. TWO ROTATING WINDMILLS on the North-East Upper Ridge
  function createWindmill(x, z, rotY, scale = 1.0) {
    const wm = new THREE.Group();
    const y = getTerrainY(x, z);
    wm.position.set(x, y - 0.15, z);
    wm.rotation.y = rotY;
    wm.scale.setScalar(scale);

    const body = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 2.05, 6.8, 10), materials.stuccoCream);
    body.position.y = 3.4;
    body.castShadow = true;
    body.receiveShadow = true;
    wm.add(body);

    const cap = new THREE.Mesh(createCurvedRoofCone(1.65, 2.3, 10), materials.roofSlate);
    cap.position.y = 7.7;
    cap.castShadow = true;
    wm.add(cap);

    const wDoor = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.45, 0.18), materials.wood);
    wDoor.position.set(0, 0.85, 1.9);
    wm.add(wDoor);

    const rotor = new THREE.Group();
    rotor.position.set(0, 6.2, 1.65);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.75, 10), materials.brass);
    hub.rotation.x = Math.PI / 2;
    rotor.add(hub);

    for (let i = 0; i < 4; i++) {
      const bladePivot = new THREE.Group();
      bladePivot.rotation.z = (i * Math.PI) / 2;
      const spar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.4, 0.1), materials.darkWood);
      spar.position.y = 2.25;
      bladePivot.add(spar);

      const sail = new THREE.Mesh(new THREE.BoxGeometry(0.95, 3.3, 0.04), materials.fabricCream);
      sail.position.set(0.52, 2.6, 0.04);
      sail.rotation.y = 0.22;
      sail.castShadow = true;
      bladePivot.add(sail);
      rotor.add(bladePivot);
    }
    wm.add(rotor);
    group.add(wm);
    windmills.push({ rotor, speedFactor: rng.range(0.85, 1.18) });
  }

  createWindmill(12.2, -15.4, 0.55, 1.05);
  createWindmill(18.6, -13.2, 0.9, 0.82);

  // 5. STREET FURNITURE: Brass Lamp Posts, Wooden Benches, Fences & Antennas
  const lampPositions = [
    [6.2, 4.5], [3.5, 6.8], [-5.2, 2.2], [-3.2, -5.8], [6.8, -2.5],
    [12.5, 4.5], [16.5, 11.2], [-15.8, 10.2], [11.2, 15.2], [-8.8, -11.4]
  ];
  lampPositions.forEach(([lx, lz]) => {
    if (getRiverDistance(lx, lz) < 1.8 || getPondNormalizedDist(lx, lz) < 1.0) return;
    const ly = getTerrainY(lx, lz);
    const lamp = new THREE.Group();
    lamp.position.set(lx, ly, lz);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.6, 8), materials.darkIron);
    base.position.y = 0.3;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.5, 8), materials.darkIron);
    pole.position.y = 1.65;
    const globe = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 1), materials.lanternGlow);
    globe.position.y = 3.0;
    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.24, 6), materials.brass);
    hat.position.y = 3.24;
    lamp.add(base, pole, globe, hat);
    group.add(lamp);
    lanterns.push(globe);
  });

  // Plaza wooden benches
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + 0.42;
    const bx = Math.cos(a) * 6.9;
    const bz = -1.0 + Math.sin(a) * 6.9;
    const by = getTerrainY(bx, bz);
    const bench = new THREE.Group();
    bench.position.set(bx, by + 0.08, bz);
    bench.rotation.y = -a + Math.PI / 2;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.52), materials.wood);
    seat.position.y = 0.45;
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.48, 0.08), materials.wood);
    back.position.set(0, 0.72, -0.22);
    bench.add(seat, back);
    [-0.65, 0.65].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.48), materials.darkIron);
      leg.position.set(lx, 0.24, 0);
      bench.add(leg);
    });
    group.add(bench);
  }

  function update(elapsed, dt, { windStrength, animSpeed, weatherWeights }) {
    windmills.forEach((wm) => {
      wm.rotor.rotation.z -= dt * (0.45 + windStrength * 1.45) * wm.speedFactor * animSpeed;
    });

    // Barometric awnings gently furl/angle deeper during rain/overcast
    const storm = Math.min(1, weatherWeights.rain * 1.0 + weatherWeights.overcast * 0.5 + weatherWeights.snow * 0.7);
    weatherAwnings.forEach((a, i) => {
      const flutter = Math.sin(elapsed * (2.5 + windStrength * 2.5) + i * 1.7) * 0.03 * windStrength;
      a.pivot.rotation.x = a.baseRot + storm * 0.52 + flutter;
    });
  }

  return { group, chimneyTips, update };
}

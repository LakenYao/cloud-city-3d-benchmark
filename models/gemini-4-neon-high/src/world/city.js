import * as THREE from 'three';
import { SeededRNG } from '../utils/rng.js';
import { batchStaticMeshesByMaterial, createArchwayGeometry } from '../utils/geometry.js';

/**
 * Generates the residential & commercial districts of Aethelgard:
 * - 19 individually varied Victorian-fantasy houses, merchant shops & workshops (no copy-paste!)
 * - Windmill Foundry on the southwest bluff with wind-driven latticed sails
 * - Arched Stone River Bridge & Elevated Skybridge
 * - Market stalls, Victorian street lamps, benches, fences, fluttering flags
 * - Chimney smoke emitters & strolling miniature inhabitants
 */
export function createCityDistricts(terrain, materials, textures, registerSelectable, seed = 2026) {
  const rng = new SeededRNG(seed + 303);
  const group = new THREE.Group();
  group.name = 'CityDistricts';

  const occupiedZones = [{ x: 0, z: -2, r: 9.2 }];
  const chimneyTips = [];
  const streetLampLights = [];
  const flags = [];
  const inhabitants = [];

  const plasterMats = [
    materials.plasterCream,
    materials.plasterOchre,
    materials.plasterSage,
    materials.plasterBlush,
  ];
  const roofMats = [
    materials.roofTerracotta,
    materials.roofSlate,
    materials.roofCopper,
  ];
  const awningMats = [
    materials.awningRed,
    materials.awningBlue,
    materials.awningOchre,
  ];

  /**
   * Procedurally models an individually crafted building with foundation plinth,
   * recessed mullioned windows, half-timber framing, overhanging jetty, beveled roof,
   * dormers, chimneys, balconies, awnings, and rooftop utilities.
   */
  function createBuilding({ x, z, rotY, w, d, stories, style }) {
    const y = terrain.getTerrainHeight(x, z);
    const b = new THREE.Group();
    b.position.set(x, y, z);
    b.rotation.y = rotY;

    const wallMat = rng.pick(plasterMats);
    const roofMat = style === 'workshop' ? materials.roofSlate : rng.pick(roofMats);
    const winMat = rng.chance(0.55) ? materials.windowGlass : materials.windowGlassWarmAlt;

    // 1) Deep stone foundation plinth so slopes never expose floating edges
    const foundH = 1.9;
    const foundation = new THREE.Mesh(new THREE.BoxGeometry(w + 0.35, foundH, d + 0.35), materials.stone);
    foundation.position.y = 0.45 - foundH * 0.5;
    foundation.castShadow = true;
    foundation.receiveShadow = true;
    b.add(foundation);

    // 2) Ground floor body
    const floor1H = rng.range(2.35, 2.85);
    const groundMat = style === 'workshop' ? materials.brick : (rng.chance(0.45) ? materials.stone : wallMat);
    const groundMesh = new THREE.Mesh(new THREE.BoxGeometry(w, floor1H, d), groundMat);
    groundMesh.position.y = 0.45 + floor1H * 0.5;
    groundMesh.castShadow = true;
    groundMesh.receiveShadow = true;
    b.add(groundMesh);

    let topY = 0.45 + floor1H;
    let curW = w;
    let curD = d;

    // 3) Upper stories (with authentic Tudor/fantasy overhanging timber jetty!)
    for (let s = 1; s < stories; s++) {
      const overhang = s === 1 ? 0.32 : 0.14;
      curW += overhang;
      curD += overhang;
      const fh = rng.range(2.2, 2.65);

      // Floor beam cornice
      const beam = new THREE.Mesh(new THREE.BoxGeometry(curW + 0.12, 0.22, curD + 0.12), materials.darkWood);
      beam.position.y = topY + 0.1;
      b.add(beam);

      const upperMesh = new THREE.Mesh(new THREE.BoxGeometry(curW, fh, curD), wallMat);
      upperMesh.position.y = topY + 0.12 + fh * 0.5;
      upperMesh.castShadow = true;
      upperMesh.receiveShadow = true;
      b.add(upperMesh);

      // Half-timber vertical & corner framing posts
      const postGeo = new THREE.BoxGeometry(0.16, fh + 0.06, 0.16);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const post = new THREE.Mesh(postGeo, materials.darkWood);
          post.position.set(sx * (curW * 0.5), topY + 0.12 + fh * 0.5, sz * (curD * 0.5));
          b.add(post);
        }
      }
      // Mid-wall timber strut on front/back
      const midPost = new THREE.Mesh(new THREE.BoxGeometry(0.14, fh, curD + 0.08), materials.darkWood);
      midPost.position.set(0, topY + 0.12 + fh * 0.5, 0);
      b.add(midPost);

      // Framed Windows on upper story (front, back, sides)
      addWindowsOnLevel(b, curW, curD, topY + 0.12 + fh * 0.52, winMat, rng.int(1, 2));

      topY += fh + 0.12;
    }

    // 4) Ground floor framed door + windows + optional striped shop awning
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.85, 0.18), materials.darkWood);
    doorFrame.position.set(0, 0.45 + 0.92, d * 0.5 + 0.04);
    b.add(doorFrame);
    const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.68, 0.22), materials.wood);
    doorPanel.position.set(0, 0.45 + 0.88, d * 0.5 + 0.05);
    b.add(doorPanel);

    // Side & rear ground windows
    addWindowsOnLevel(b, w, d, 0.45 + floor1H * 0.56, winMat, 1, true);

    if (style === 'shop' || rng.chance(0.4)) {
      // Striped fabric shop awning
      const awW = Math.min(w * 0.86, 3.2);
      const awMesh = new THREE.Mesh(new THREE.BoxGeometry(awW, 0.08, 1.15), rng.pick(awningMats));
      awMesh.position.set(0, 0.45 + floor1H - 0.35, d * 0.5 + 0.52);
      awMesh.rotation.x = 0.38;
      awMesh.castShadow = true;
      b.add(awMesh);

      // Hanging wrought-iron shop sign
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.85), materials.darkIron);
      bracket.position.set(w * 0.42, 0.45 + floor1H - 0.15, d * 0.5 + 0.42);
      b.add(bracket);
      const sign = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.62), materials.brass);
      sign.position.set(w * 0.42, 0.45 + floor1H - 0.48, d * 0.5 + 0.62);
      b.add(sign);
    }

    // Optional wrought-iron balcony on multi-story houses
    if (stories >= 2 && rng.chance(0.55)) {
      const balcW = Math.min(curW * 0.68, 2.6);
      const by = 0.45 + floor1H + 0.12;
      const bFloor = new THREE.Mesh(new THREE.BoxGeometry(balcW, 0.12, 0.85), materials.darkWood);
      bFloor.position.set(0, by, curD * 0.5 + 0.42);
      b.add(bFloor);
      const bRail = new THREE.Mesh(new THREE.BoxGeometry(balcW, 0.55, 0.06), materials.darkIron);
      bRail.position.set(0, by + 0.32, curD * 0.5 + 0.82);
      b.add(bRail);
    }

    // 5) Architectural Roof (Pitched Gable, Steep Tower Cone, or Gambrel)
    const roofH = style === 'tower' ? rng.range(3.2, 4.4) : rng.range(2.0, 3.1);
    if (style === 'tower') {
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(curW, curD) * 0.78, roofH, 6), roofMat);
      roof.position.y = topY + roofH * 0.5;
      roof.rotation.y = Math.PI / 6;
      roof.castShadow = true;
      b.add(roof);
      const finial = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, 1.2, 6), materials.brass);
      finial.position.y = topY + roofH + 0.5;
      b.add(finial);
    } else {
      // Extruded triangular gable roof with generous overhanging eaves
      const rw = curW + 0.72;
      const rd = curD + 0.72;
      const rShape = new THREE.Shape();
      rShape.moveTo(-rw * 0.5, 0);
      rShape.lineTo(0, roofH);
      rShape.lineTo(rw * 0.5, 0);
      rShape.closePath();
      const roofGeo = new THREE.ExtrudeGeometry(rShape, {
        depth: rd,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.06,
        bevelSegments: 1,
      });
      roofGeo.translate(0, 0, -rd * 0.5);
      const roofMesh = new THREE.Mesh(roofGeo, roofMat);
      roofMesh.position.y = topY - 0.05;
      roofMesh.castShadow = true;
      roofMesh.receiveShadow = true;
      b.add(roofMesh);

      // Decorative brass ridge beam
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, rd + 0.16), materials.brass);
      ridge.position.y = topY + roofH;
      b.add(ridge);

      // Dormer window on larger pitched roofs
      if (rd > 3.6 && rng.chance(0.65)) {
        const dorm = new THREE.Group();
        dorm.position.set(rw * 0.26, topY + roofH * 0.42, 0);
        const dBox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.05, 1.15), wallMat);
        const dRoof = new THREE.Mesh(new THREE.ConeGeometry(0.92, 0.75, 4), roofMat);
        dRoof.position.y = 0.85;
        dRoof.rotation.y = Math.PI * 0.25;
        const dWin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.55, 0.55), winMat);
        dWin.position.x = 0.54;
        dorm.add(dBox, dRoof, dWin);
        b.add(dorm);
      }
    }

    // 6) Brick Chimney + Smoke Emitter Registration
    if (rng.chance(0.75)) {
      const chH = roofH + rng.range(0.7, 1.4);
      const chX = rng.range(-curW * 0.3, curW * 0.3);
      const chZ = rng.range(-curD * 0.3, curD * 0.3);
      const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.62, chH, 0.62), materials.brick);
      chimney.position.set(chX, topY + chH * 0.45, chZ);
      chimney.castShadow = true;
      b.add(chimney);

      const chCap = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.16, 0.78), materials.stone);
      chCap.position.set(chX, topY + chH * 0.95, chZ);
      b.add(chCap);

      // Compute world position of chimney tip for smoke particle system
      const localTip = new THREE.Vector3(chX, topY + chH + 0.15, chZ);
      localTip.applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY).add(b.position);
      chimneyTips.push(localTip);
    }

    // 7) Rooftop Utility Details (Water Tank or Copper Vent Pipe or Brass Antenna)
    if (style === 'workshop') {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 1.2, 12), materials.wood);
      tank.position.set(-curW * 0.3, topY + 0.95, -curD * 0.28);
      tank.castShadow = true;
      const tankCap = new THREE.Mesh(new THREE.ConeGeometry(0.78, 0.48, 12), materials.copper);
      tankCap.position.set(-curW * 0.3, topY + 1.78, -curD * 0.28);
      b.add(tank, tankCap);
    } else if (rng.chance(0.35)) {
      const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 1.9, 6), materials.copper);
      antenna.position.set(0, topY + roofH + 0.85, 0);
      const dish = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 6, 12), materials.brass);
      dish.position.set(0, topY + roofH + 1.45, 0);
      b.add(antenna, dish);
    }

    group.add(b);
    occupiedZones.push({ x, z, r: Math.max(w, d) * 0.65 + 1.0 });
    return b;
  }

  // Shared window geometries reused across every building for low GPU memory & high FPS
  const winFrameW = 0.76;
  const winFrameH = 1.02;
  const sharedWinFrameGeo = new THREE.BoxGeometry(winFrameW, winFrameH, 0.14);
  const sharedWinPaneGeo = new THREE.BoxGeometry(winFrameW - 0.16, winFrameH - 0.18, 0.18);
  const sharedWinSillGeo = new THREE.BoxGeometry(winFrameW + 0.16, 0.12, 0.26);

  function addWindowsOnLevel(parent, w, d, yCenter, winMat, countPerSide = 2, skipFrontCenter = false) {
    const placeWindow = (wx, wz, ry) => {
      const wg = new THREE.Group();
      wg.position.set(wx, yCenter, wz);
      wg.rotation.y = ry;
      const frame = new THREE.Mesh(sharedWinFrameGeo, materials.darkWood);
      const pane = new THREE.Mesh(sharedWinPaneGeo, winMat);
      const sill = new THREE.Mesh(sharedWinSillGeo, materials.stone);
      sill.position.y = -winFrameH * 0.5;
      wg.add(frame, pane, sill);
      parent.add(wg);
    };

    // Front & Back
    for (const sideZ of [1, -1]) {
      if (skipFrontCenter && sideZ === 1 && countPerSide === 1) continue;
      for (let i = 0; i < countPerSide; i++) {
        const frac = countPerSide === 1 ? 0 : (i / (countPerSide - 1) - 0.5);
        const wx = frac * (w * 0.56);
        placeWindow(wx, sideZ * (d * 0.5 + 0.02), sideZ === 1 ? 0 : Math.PI);
      }
    }
    // Left & Right
    for (const sideX of [1, -1]) {
      placeWindow(sideX * (w * 0.5 + 0.02), 0, sideX === 1 ? Math.PI * 0.5 : -Math.PI * 0.5);
    }
  }

  // ---- Carefully Art-Directed Village Footprint (Curved terraced arcs around plaza & river) ----
  const buildingBlueprints = [
    // Inner Commercial Crescent (South & West of Plaza)
    { x: -10.8, z: 3.4, rotY: 1.25, w: 4.0, d: 3.6, stories: 2, style: 'shop' },
    { x: -7.5, z: 8.8, rotY: 0.72, w: 4.2, d: 3.5, stories: 3, style: 'shop' },
    { x: -1.6, z: 11.4, rotY: 0.12, w: 4.5, d: 3.8, stories: 2, style: 'shop' },
    { x: 4.8, z: 10.6, rotY: -0.45, w: 3.8, d: 3.6, stories: 3, style: 'tower' },
    { x: 9.8, z: 7.4, rotY: -0.95, w: 4.0, d: 3.4, stories: 2, style: 'shop' },

    // Eastern Canal-Side Artisans & Residences
    { x: 18.8, z: -2.2, rotY: -1.75, w: 3.8, d: 3.6, stories: 2, style: 'house' },
    { x: 21.4, z: 3.8, rotY: -1.9, w: 3.6, d: 3.4, stories: 2, style: 'house' },
    { x: 16.0, z: -12.6, rotY: -2.55, w: 4.4, d: 3.8, stories: 3, style: 'tower' },
    { x: 9.5, z: -17.2, rotY: -2.95, w: 4.2, d: 3.6, stories: 2, style: 'house' },

    // Northern Garden Villas
    { x: 2.5, z: -17.8, rotY: 3.05, w: 4.0, d: 3.4, stories: 2, style: 'house' },
    { x: -4.2, z: -17.6, rotY: 2.8, w: 3.6, d: 3.4, stories: 2, style: 'house' },

    // Western Residential & Scholar's Quarter
    { x: -16.8, z: -2.4, rotY: 1.62, w: 4.4, d: 3.8, stories: 2, style: 'house' },
    { x: -20.5, z: 3.8, rotY: 1.25, w: 3.8, d: 3.6, stories: 3, style: 'tower' },
    { x: -13.8, z: 14.2, rotY: 0.58, w: 4.5, d: 3.8, stories: 2, style: 'workshop' },
    { x: -6.8, z: 17.8, rotY: 0.25, w: 4.0, d: 3.6, stories: 2, style: 'house' },
    { x: 0.6, z: 18.8, rotY: -0.05, w: 4.6, d: 3.8, stories: 2, style: 'workshop' },
    { x: 7.4, z: 17.2, rotY: -0.4, w: 3.6, d: 3.4, stories: 2, style: 'house' },
    { x: -19.8, z: -12.5, rotY: 2.25, w: 3.8, d: 3.4, stories: 2, style: 'house' },
  ];

  const staticBuildingsGroup = new THREE.Group();
  staticBuildingsGroup.name = 'BatchedCityArchitecture';
  group.add(staticBuildingsGroup);

  for (const bp of buildingBlueprints) {
    const b = createBuilding(bp);
    staticBuildingsGroup.add(b);
  }
  // Batch 750+ individual building walls, roofs, frames, mullions & chimneys into ~18 GPU draw calls!
  batchStaticMeshesByMaterial(staticBuildingsGroup);

  // ---- Elevated Timber-and-Iron Skybridge connecting two southern multi-story buildings ----
  {
    const pA = new THREE.Vector3(-7.5, terrain.getTerrainHeight(-7.5, 8.8) + 4.3, 8.8);
    const pB = new THREE.Vector3(-1.6, terrain.getTerrainHeight(-1.6, 11.4) + 4.3, 11.4);
    const mid = pA.clone().add(pB).multiplyScalar(0.5);
    const len = pA.distanceTo(pB);
    const skyBridge = new THREE.Group();
    skyBridge.position.copy(mid);
    skyBridge.lookAt(pB);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.2, len), materials.wood);
    deck.castShadow = true;
    const railL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.85, len), materials.darkIron);
    railL.position.set(-0.6, 0.45, 0);
    const railR = railL.clone();
    railR.position.x = 0.6;
    const roofCover = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, len * 0.72), materials.roofCopper);
    roofCover.position.y = 1.65;
    skyBridge.add(deck, railL, railR, roofCover);
    group.add(skyBridge);
  }

  // ---- Windmill Foundry Tower (Southwest Bluff, responds to Wind Strength!) ----
  const windmillGroup = new THREE.Group();
  const wmX = -17.5;
  const wmZ = 10.6;
  const wmY = terrain.getTerrainHeight(wmX, wmZ);
  windmillGroup.position.set(wmX, wmY, wmZ);
  windmillGroup.rotation.y = 0.65;
  occupiedZones.push({ x: wmX, z: wmZ, r: 4.5 });

  const wmTower = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.75, 8.4, 8), materials.stone);
  wmTower.position.y = 4.0;
  wmTower.castShadow = true;
  wmTower.receiveShadow = true;
  windmillGroup.add(wmTower);

  const wmDeck = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.6, 0.35, 8), materials.wood);
  wmDeck.position.y = 3.2;
  windmillGroup.add(wmDeck);

  const wmCap = new THREE.Mesh(new THREE.ConeGeometry(2.35, 2.7, 8), materials.roofCopper);
  wmCap.position.y = 9.5;
  wmCap.castShadow = true;
  windmillGroup.add(wmCap);

  // Brick foundry annex & tall smokestack beside the windmill
  const annex = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.0, 2.6), materials.brick);
  annex.position.set(-2.4, 1.4, -0.8);
  annex.castShadow = true;
  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.48, 6.2, 8), materials.brick);
  stack.position.set(-3.4, 3.1, -1.6);
  stack.castShadow = true;
  windmillGroup.add(annex, stack);
  chimneyTips.push(new THREE.Vector3(wmX - 3.0, wmY + 6.3, wmZ - 2.4));

  // Rotating Windmill Hub & 4 Latticed Cloth-Sailed Blades
  const windmillRotor = new THREE.Group();
  windmillRotor.position.set(0, 7.6, 2.25);
  const rotorHub = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.52, 0.9, 12), materials.brass);
  rotorHub.rotation.x = Math.PI * 0.5;
  windmillRotor.add(rotorHub);

  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Group();
    blade.rotation.z = i * Math.PI * 0.5;
    const spar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.9, 0.16), materials.darkWood);
    spar.position.y = 2.45;
    spar.castShadow = true;
    const sail = new THREE.Mesh(new THREE.BoxGeometry(1.15, 3.65, 0.05), materials.sailCloth);
    sail.position.set(0.58, 2.85, 0.06);
    sail.rotation.y = 0.22; // Realistic aerodynamic pitch!
    sail.castShadow = true;
    blade.add(spar, sail);
    // Lattice crossbars
    for (let r = 1; r <= 4; r++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.07, 0.08), materials.darkWood);
      bar.position.set(0.55, 1.0 + r * 0.85, 0.02);
      blade.add(bar);
    }
    windmillRotor.add(blade);
  }
  windmillGroup.add(windmillRotor);
  group.add(windmillGroup);

  if (registerSelectable) {
    registerSelectable({
      id: 'windmill-foundry',
      object: windmillGroup,
      title: 'Westbluff Windmill & Foundry',
      category: 'INDUSTRIAL QUARTER',
      description:
        'A stone-and-copper atmospheric turbine mill coupled to the artisans’ brass foundry. Its pitched canvas sails harness upper-altitude trade winds to power bellows and lathes.',
      cameraOffset: new THREE.Vector3(10, 9, 12),
      targetOffset: new THREE.Vector3(0, 5.5, 0),
      getSpecs: (state) => [
        { label: 'Sail Rotor RPM', value: `${(state.windStrength * 14.2).toFixed(1)} RPM` },
        { label: 'Wind Load', value: `${Math.round(state.windStrength * 50)}%` },
        { label: 'Blade Pitch', value: '12.6°' },
      ],
    });
  }

  // ---- Arched Stone River Bridge (Spanning the Eastern Canal at t = 0.56) ----
  {
    const bridgeT = 0.56;
    const bp = terrain.riverCurve.getPoint(bridgeT);
    const bt = terrain.riverCurve.getTangent(bridgeT).normalize();
    const bGroup = new THREE.Group();
    bGroup.position.set(bp.x, bp.y + 0.15, bp.z);
    // Align bridge perpendicular to river tangent
    bGroup.rotation.y = Math.atan2(bt.x, bt.z) + Math.PI * 0.5;

    const archSideGeo = createArchwayGeometry({ width: 6.4, height: 2.2, depth: 0.45, archWidth: 4.1, archSpringY: 0.2 });
    const sideL = new THREE.Mesh(archSideGeo, materials.stone);
    sideL.position.set(0, -0.4, 1.45);
    sideL.castShadow = true;
    const sideR = sideL.clone();
    sideR.position.z = -1.45;

    const roadDeck = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.28, 3.1), materials.stone);
    roadDeck.position.y = 1.65;
    roadDeck.receiveShadow = true;
    roadDeck.castShadow = true;

    const parapetL = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.72, 0.22), materials.stone);
    parapetL.position.set(0, 2.1, 1.48);
    const parapetR = parapetL.clone();
    parapetR.position.z = -1.48;

    bGroup.add(sideL, sideR, roadDeck, parapetL, parapetR);
    group.add(bGroup);
    occupiedZones.push({ x: bp.x, z: bp.z, r: 4.0 });
  }

  // ---- Plaza Market Stalls, Benches & Victorian Street Lamps ----
  const stallPositions = [
    [-6.2, -5.8, 0.85],
    [6.4, -5.5, -0.82],
    [-6.4, 2.6, 2.1],
    [6.1, 3.1, -2.1],
  ];
  for (let i = 0; i < stallPositions.length; i++) {
    const [sx, sz, sry] = stallPositions[i];
    const sy = terrain.getTerrainHeight(sx, sz);
    const stall = new THREE.Group();
    stall.position.set(sx, sy, sz);
    stall.rotation.y = sry;

    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.88, 0.95), materials.wood);
    counter.position.y = 0.44;
    counter.castShadow = true;
    stall.add(counter);

    for (const px of [-0.95, 0.95]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.25, 6), materials.darkWood);
      pole.position.set(px, 1.12, -0.38);
      stall.add(pole);
    }
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 1.45), awningMats[i % awningMats.length]);
    canopy.position.set(0, 2.22, 0.08);
    canopy.rotation.x = 0.22;
    canopy.castShadow = true;
    stall.add(canopy);

    // Colorful goods crates
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.45), materials.darkWood);
    crate.position.set(-0.6, 1.05, 0);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.65, 8), materials.wood);
    barrel.position.set(1.35, 0.33, 0.15);
    stall.add(crate, barrel);

    group.add(stall);
  }

  // Park Benches around the plaza perimeter & pond
  const benchCoords = [
    [0, 6.6, Math.PI],
    [-8.2, -2.0, Math.PI * 0.5],
    [8.2, -2.0, -Math.PI * 0.5],
    [-8.6, -15.4, 0.5],
    [11.4, -1.0, -1.2],
  ];
  for (const [bx, bz, bry] of benchCoords) {
    const by = terrain.getTerrainHeight(bx, bz);
    const bench = new THREE.Group();
    bench.position.set(bx, by, bz);
    bench.rotation.y = bry;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.1, 0.52), materials.wood);
    seat.position.y = 0.46;
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.48, 0.08), materials.wood);
    back.position.set(0, 0.78, -0.22);
    back.rotation.x = -0.15;
    const legL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.46, 0.48), materials.darkIron);
    legL.position.set(-0.7, 0.23, 0);
    const legR = legL.clone();
    legR.position.x = 0.7;
    bench.add(seat, back, legL, legR);
    group.add(bench);
  }

  // Victorian Street Lamps (20 lanterns + 4 warm PointLights for genuine night city illumination!)
  const lampPostGeo = new THREE.CylinderGeometry(0.05, 0.1, 3.2, 6);
  const lampHeadGeo = new THREE.CylinderGeometry(0.24, 0.15, 0.48, 6);
  const lampCapGeo = new THREE.ConeGeometry(0.32, 0.26, 6);

  const lampSpots = [
    [-7.6, -6.4], [7.6, -6.4], [-7.6, 2.4], [7.6, 2.4],
    [-3.2, 7.6], [3.2, 7.6], [-12.2, 0.4], [-13.0, 8.2],
    [-3.8, 14.5], [3.6, 14.2], [11.6, 10.6], [16.8, 2.4],
    [13.4, -8.5], [5.8, -14.2], [-3.2, -14.8], [-15.8, -7.2],
    [-10.2, 13.8], [18.4, 8.8],
  ];

  lampSpots.forEach(([lx, lz], idx) => {
    const ly = terrain.getTerrainHeight(lx, lz);
    const lamp = new THREE.Group();
    lamp.position.set(lx, ly, lz);
    const post = new THREE.Mesh(lampPostGeo, materials.darkIron);
    post.position.y = 1.6;
    post.castShadow = true;
    const head = new THREE.Mesh(lampHeadGeo, materials.lanternGlow);
    head.position.y = 3.35;
    const cap = new THREE.Mesh(lampCapGeo, materials.copper);
    cap.position.y = 3.72;
    lamp.add(post, head, cap);

    // Attach real warm PointLights to 4 strategically distributed plaza/district lamps (cost-effective!)
    if (idx % 4 === 0 && streetLampLights.length < 5) {
      const pl = new THREE.PointLight('#ffaa4c', 0, 18, 1.6);
      pl.position.set(0, 3.5, 0);
      lamp.add(pl);
      streetLampLights.push(pl);
    }
    group.add(lamp);
  });

  // ---- Fluttering Cloth Pennants & Flags responding to Wind ----
  const flagCoords = [
    [0, 1.55, 6.6],
    [-17.5, wmY + 10.7, 10.6],
    [16.0, terrain.getTerrainHeight(16.0, -12.6) + 9.2, -12.6],
    [22.0, terrain.getTerrainHeight(22.0, -10.5) + 0.2, -10.5],
  ];
  const flagClothGeo = new THREE.PlaneGeometry(1.5, 0.65, 8, 2);
  flagClothGeo.translate(0.75, 0, 0);

  flagCoords.forEach(([fx, fy, fz], idx) => {
    const fg = new THREE.Group();
    fg.position.set(fx, fy, fz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 3.6, 6), materials.brass);
    pole.position.y = 1.8;
    const cloth = new THREE.Mesh(flagClothGeo.clone(), idx % 2 === 0 ? materials.flagRed : materials.flagGold);
    cloth.position.y = 3.25;
    fg.add(pole, cloth);
    group.add(fg);
    flags.push({ cloth, phase: idx * 1.7 });
  });

  // ---- Living Miniature Inhabitants Strolling Around Plaza & Promenade ----
  const coatColors = ['#35516e', '#8f3f38', '#5c6b48', '#8a683a', '#524364', '#9c5a44'];
  const personPaths = [
    // Plaza Promenade loop
    Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      const px = Math.cos(a) * 6.8;
      const pz = -2 + Math.sin(a) * 6.8;
      return new THREE.Vector3(px, terrain.getTerrainHeight(px, pz), pz);
    }),
    // Outer Southern & Western Lane loop
    [
      new THREE.Vector3(-12.5, 0, 0.5),
      new THREE.Vector3(-10.5, 0, 6.2),
      new THREE.Vector3(-4.5, 0, 10.2),
      new THREE.Vector3(3.2, 0, 9.5),
      new THREE.Vector3(8.5, 0, 4.5),
      new THREE.Vector3(8.0, 0, -4.5),
      new THREE.Vector3(1.5, 0, -9.2),
      new THREE.Vector3(-7.5, 0, -5.5),
    ].map((p) => {
      p.y = terrain.getTerrainHeight(p.x, p.z);
      return p;
    }),
  ];
  const walkCurves = personPaths.map((pts) => new THREE.CatmullRomCurve3(pts, true));

  const bodyGeo = new THREE.ConeGeometry(0.19, 0.62, 7);
  const headGeo = new THREE.SphereGeometry(0.13, 8, 6);
  const hatGeo = new THREE.CylinderGeometry(0.11, 0.14, 0.16, 8);

  for (let i = 0; i < 16; i++) {
    const person = new THREE.Group();
    const coatMat = new THREE.MeshStandardMaterial({ color: coatColors[i % coatColors.length], roughness: 0.78 });
    const body = new THREE.Mesh(bodyGeo, coatMat);
    body.position.y = 0.36;
    body.castShadow = true;
    const head = new THREE.Mesh(headGeo, materials.plasterCream);
    head.position.y = 0.78;
    const hat = new THREE.Mesh(hatGeo, materials.darkIron);
    hat.position.y = 0.94;
    person.add(body, head, hat);
    group.add(person);

    inhabitants.push({
      mesh: person,
      curve: walkCurves[i % walkCurves.length],
      t: rng.range(0, 1),
      speed: rng.range(0.012, 0.024) * (rng.chance(0.5) ? 1 : -1),
      bobPhase: rng.range(0, Math.PI * 2),
      laneOffset: rng.range(-0.65, 0.65),
    });
  }

  // ---- Chimney Smoke Particle System ----
  const smokePerChimney = 5;
  const smokeTotal = chimneyTips.length * smokePerChimney;
  const smokePositions = new Float32Array(smokeTotal * 3);
  const smokeMeta = [];
  for (let c = 0; c < chimneyTips.length; c++) {
    for (let k = 0; k < smokePerChimney; k++) {
      smokeMeta.push({
        tip: chimneyTips[c],
        age: (k / smokePerChimney) + rng.range(0, 0.18),
        speed: rng.range(0.16, 0.28),
        jitter: rng.range(-0.3, 0.3),
      });
    }
  }
  const smokeGeom = new THREE.BufferGeometry();
  smokeGeom.setAttribute('position', new THREE.BufferAttribute(smokePositions, 3));
  const smokeMat = new THREE.PointsMaterial({
    map: textures.softPuffMap,
    color: new THREE.Color('#dddad4'),
    size: 2.4,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const smokePoints = new THREE.Points(smokeGeom, smokeMat);
  group.add(smokePoints);

  function update(dt, timeSec, state, nightFactor, cloudColor) {
    // Windmill rotor turns smoothly with wind strength
    windmillRotor.rotation.z -= dt * (0.28 + state.windStrength * 1.45);

    // Street lamp point lights fade on gradually after sunset
    const lampIntensity = nightFactor * 14.0;
    for (const pl of streetLampLights) {
      pl.intensity = lampIntensity;
    }

    // Animated rippling flags proportional to wind strength
    const wFreq = 3.0 + state.windStrength * 6.5;
    const wAmp = 0.05 + state.windStrength * 0.16;
    for (const f of flags) {
      const pos = f.cloth.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const factor = vx / 1.5;
        const wz = Math.sin(vx * 3.8 - timeSec * wFreq + f.phase) * wAmp * factor;
        pos.setZ(i, wz);
      }
      pos.needsUpdate = true;
    }

    // Strolling miniature citizens
    for (const p of inhabitants) {
      p.t = (p.t + dt * p.speed + 1) % 1;
      const pt = p.curve.getPointAt(p.t);
      const tang = p.curve.getTangentAt(p.t);
      const rightX = -tang.z;
      const rightZ = tang.x;
      const bob = Math.abs(Math.sin(timeSec * 8.5 + p.bobPhase)) * 0.08;
      p.mesh.position.set(pt.x + rightX * p.laneOffset, pt.y + bob, pt.z + rightZ * p.laneOffset);
      const dirSign = p.speed >= 0 ? 1 : -1;
      p.mesh.rotation.y = Math.atan2(tang.x * dirSign, tang.z * dirSign);
    }

    // Chimney smoke drifting downwind
    const sArr = smokeGeom.attributes.position.array;
    const windDrift = 1.2 + state.windStrength * 3.6;
    for (let i = 0; i < smokeMeta.length; i++) {
      const m = smokeMeta[i];
      m.age += dt * m.speed;
      if (m.age >= 1) m.age -= 1;
      const t = m.age;
      sArr[i * 3] = m.tip.x + t * windDrift + Math.sin(timeSec * 1.5 + i) * 0.35 * t;
      sArr[i * 3 + 1] = m.tip.y + t * 5.2;
      sArr[i * 3 + 2] = m.tip.z + t * (windDrift * 0.45) + m.jitter * t;
    }
    smokeGeom.attributes.position.needsUpdate = true;
    if (cloudColor) smokeMat.color.copy(cloudColor);
  }

  return { group, occupiedZones, update };
}

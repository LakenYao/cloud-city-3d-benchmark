import * as THREE from 'three';
import { SATELLITE_POS } from './terrain.js';
import { createGearGeometry } from '../utils/geometry.js';

/**
 * Builds the 5+ Original Creative Landmarks that give Aethelgard its cultural depth:
 * 1. Floating Satellite Observatory, Rotating Slit Dome, Articulated Brass Telescope & Heliocentric Orrery
 *    linked to the main island by a catenary Suspension Footbridge & glowing power tether cables.
 * 2. Weather-Responsive Helio-Lotus Aether Pavilion (8 hinged brass petals open in clear sun, fold shut in rain/snow!)
 * 3. Harmonic Aeolian Wind-Harp Arch overlooking the Waterfall
 * 4. Secret Underside Clockmaker's Hanging Workshop suspended by forged iron chains beneath the western cliff
 * 5. Cantilevered Airship Mooring Dock & Signal Beacon on the eastern precipice
 */
export function createOriginalLandmarks(terrain, materials, occupiedZones, registerSelectable) {
  const group = new THREE.Group();
  group.name = 'OriginalLandmarks';

  // =========================================================================
  // ORIGINAL #1: Satellite Astronomical Observatory + Geared Brass Orrery
  // =========================================================================
  const obsGroup = new THREE.Group();
  obsGroup.position.set(SATELLITE_POS.x, SATELLITE_POS.y + 0.9, SATELLITE_POS.z);

  // Stone rotunda base
  const rotunda = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.85, 3.6, 16), materials.stone);
  rotunda.position.y = 1.8;
  rotunda.castShadow = true;
  rotunda.receiveShadow = true;
  obsGroup.add(rotunda);

  const brassCornice = new THREE.Mesh(new THREE.TorusGeometry(3.62, 0.16, 10, 32), materials.brass);
  brassCornice.rotation.x = Math.PI * 0.5;
  brassCornice.position.y = 3.62;
  obsGroup.add(brassCornice);

  // Rotating Copper Slit Dome + Articulated Brass Telescope
  const domePivot = new THREE.Group();
  domePivot.position.y = 3.65;
  const domeShell = new THREE.Mesh(
    new THREE.SphereGeometry(3.45, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5),
    materials.roofCopper
  );
  domeShell.castShadow = true;
  domePivot.add(domeShell);

  // Dome observation slit ribs
  for (const sx of [-0.55, 0.55]) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(3.48, 0.12, 8, 24, Math.PI * 0.5), materials.brass);
    rib.position.x = sx;
    rib.rotation.y = Math.PI * 0.5;
    domePivot.add(rib);
  }

  // Brass Telescope barrel extending out of the dome slit
  const scopePivot = new THREE.Group();
  scopePivot.position.set(0, 1.4, 0.8);
  const scopeMain = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.46, 4.4, 14), materials.brass);
  scopeMain.rotation.x = Math.PI * 0.5;
  scopeMain.position.z = 2.0;
  scopeMain.castShadow = true;
  const scopeLens = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.25, 14), materials.glassClear);
  scopeLens.rotation.x = Math.PI * 0.5;
  scopeLens.position.z = 4.22;
  const scopeCollar = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.08, 8, 16), materials.copper);
  scopeCollar.position.z = 2.8;
  scopePivot.add(scopeMain, scopeLens, scopeCollar);
  domePivot.add(scopePivot);
  obsGroup.add(domePivot);

  // Open-Air Geared Heliocentric Brass Orrery on the front terrace of the Satellite Island
  const orreryGroup = new THREE.Group();
  orreryGroup.position.set(-3.2, 0.25, 3.6);
  const orrBase = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.05, 0.55, 16), materials.stone);
  orrBase.position.y = 0.28;
  orreryGroup.add(orrBase);

  const orrGear = new THREE.Mesh(
    createGearGeometry({ teeth: 20, module: 0.12, thickness: 0.16, holeRadius: 0.22, spokes: 5 }),
    materials.brass
  );
  orrGear.rotation.x = Math.PI * 0.5;
  orrGear.position.y = 0.72;
  orreryGroup.add(orrGear);

  const orrSun = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), materials.lanternGlow);
  orrSun.position.y = 1.65;
  orreryGroup.add(orrSun);

  const orrPlanets = [];
  const planetDefs = [
    { dist: 0.92, r: 0.14, y: 1.55, speed: 1.6, mat: materials.copper },
    { dist: 1.38, r: 0.21, y: 1.72, speed: 0.95, mat: materials.paintedSteel },
    { dist: 1.88, r: 0.26, y: 1.5, speed: 0.55, mat: materials.brass, ringed: true },
  ];
  planetDefs.forEach((pd, idx) => {
    const armPivot = new THREE.Group();
    const ringTrack = new THREE.Mesh(new THREE.TorusGeometry(pd.dist, 0.025, 6, 28), materials.bronze);
    ringTrack.rotation.x = Math.PI * 0.5;
    ringTrack.position.y = 0.9 + idx * 0.18;
    orreryGroup.add(ringTrack);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, pd.dist, 6), materials.brass);
    rod.rotation.z = Math.PI * 0.5;
    rod.position.set(pd.dist * 0.5, 0.9 + idx * 0.18, 0);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, pd.y - (0.9 + idx * 0.18), 6), materials.brass);
    stem.position.set(pd.dist, (pd.y + 0.9 + idx * 0.18) * 0.5, 0);
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(pd.r, 12, 10), pd.mat);
    sphere.position.set(pd.dist, pd.y, 0);
    armPivot.add(rod, stem, sphere);
    if (pd.ringed) {
      const satRing = new THREE.Mesh(new THREE.TorusGeometry(pd.r * 1.6, 0.035, 6, 18), materials.copper);
      satRing.rotation.x = 1.1;
      satRing.position.copy(sphere.position);
      armPivot.add(satRing);
    }
    orreryGroup.add(armPivot);
    orrPlanets.push({ armPivot, speed: pd.speed });
  });
  obsGroup.add(orreryGroup);
  group.add(obsGroup);

  // Catenary Suspension Footbridge + Glowing Copper Power Tether linking Main Island -> Satellite Island
  const bridgeStart = new THREE.Vector3(21.2, terrain.getTerrainHeight(21.2, -14.8) + 0.35, -14.8);
  const bridgeEnd = new THREE.Vector3(SATELLITE_POS.x - 5.2, SATELLITE_POS.y + 1.0, SATELLITE_POS.z + 3.4);
  const bridgeMid = bridgeStart.clone().lerp(bridgeEnd, 0.5);
  bridgeMid.y -= 1.65; // Graceful catenary sag!
  const suspCurve = new THREE.QuadraticBezierCurve3(bridgeStart, bridgeMid, bridgeEnd);

  const plankCount = 26;
  const plankGeo = new THREE.BoxGeometry(1.85, 0.12, 0.55);
  for (let i = 0; i <= plankCount; i++) {
    const t = i / plankCount;
    const p = suspCurve.getPoint(t);
    const tang = suspCurve.getTangent(t);
    const plank = new THREE.Mesh(plankGeo, materials.wood);
    plank.position.copy(p);
    plank.lookAt(p.clone().add(tang));
    plank.castShadow = true;
    group.add(plank);
  }
  // Dual upper suspension cables + glowing underside power conduit tether
  for (const side of [-0.95, 0.95]) {
    const dir = bridgeEnd.clone().sub(bridgeStart).normalize();
    const right = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
    const c0 = bridgeStart.clone().addScaledVector(right, side).add(new THREE.Vector3(0, 1.5, 0));
    const c1 = bridgeMid.clone().addScaledVector(right, side).add(new THREE.Vector3(0, 0.65, 0));
    const c2 = bridgeEnd.clone().addScaledVector(right, side).add(new THREE.Vector3(0, 1.5, 0));
    const cableGeo = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(c0, c1, c2), 20, 0.055, 6, false);
    group.add(new THREE.Mesh(cableGeo, materials.darkIron));
  }
  // Anchor Pylons at both ends
  for (const anchor of [bridgeStart, bridgeEnd]) {
    for (const ox of [-0.95, 0.95]) {
      const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 2.4, 8), materials.darkIron);
      pylon.position.set(anchor.x + ox * 0.7, anchor.y + 1.1, anchor.z + ox * 0.7);
      group.add(pylon);
    }
  }
  // Glowing copper power cable hanging gracefully below the bridge
  const tetherMid = bridgeMid.clone().add(new THREE.Vector3(0, -3.5, 0));
  const tetherGeo = new THREE.TubeGeometry(
    new THREE.QuadraticBezierCurve3(
      bridgeStart.clone().add(new THREE.Vector3(0, -1.6, 0)),
      tetherMid,
      new THREE.Vector3(SATELLITE_POS.x - 2.4, SATELLITE_POS.y - 7.0, SATELLITE_POS.z + 1.6)
    ),
    24,
    0.11,
    6,
    false
  );
  group.add(new THREE.Mesh(tetherGeo, materials.copper));

  if (registerSelectable) {
    registerSelectable({
      id: 'satellite-observatory',
      object: obsGroup,
      title: 'Satellite Observatory & Brass Orrery',
      category: 'ORIGINAL LANDMARK',
      description:
        'A tethered companion crag housing Aethelgard’s rotating slit-dome brass telescope and open-air heliocentric orrery. Connected to the main city via a swaying catenary suspension bridge.',
      cameraOffset: new THREE.Vector3(-12, 10, 14),
      targetOffset: new THREE.Vector3(0, 3.2, 0),
      getSpecs: (state) => [
        { label: 'Dome Azimuth', value: `${Math.round(((state.timeOfDay * 15) % 360))}°` },
        { label: 'Orrery Bodies', value: '3 Geared Orbits' },
        { label: 'Suspension Span', value: '19.4 m' },
      ],
    });
  }

  // =========================================================================
  // ORIGINAL #2: Weather-Responsive Helio-Lotus Aether Pavilion (Northern Bluff)
  // =========================================================================
  const lotusX = -2.2;
  const lotusZ = -23.0;
  const lotusY = terrain.getTerrainHeight(lotusX, lotusZ);
  const lotusGroup = new THREE.Group();
  lotusGroup.position.set(lotusX, lotusY, lotusZ);
  occupiedZones.push({ x: lotusX, z: lotusZ, r: 4.2 });

  const lotusBase = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 0.85, 8), materials.stone);
  lotusBase.position.y = 0.42;
  lotusBase.castShadow = true;
  lotusBase.receiveShadow = true;
  lotusGroup.add(lotusBase);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.1, 6), materials.brass);
    col.position.set(Math.cos(a) * 2.55, 2.35, Math.sin(a) * 2.55);
    lotusGroup.add(col);
  }

  // Luminous central solar-aether crystal pedestal
  const lotusCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.75, 1), materials.aetherCore);
  lotusCore.position.y = 2.5;
  lotusGroup.add(lotusCore);

  // 8 Articulated Hinged Brass & Glass Petals that open in clear sun and fold shut in rain/snow!
  const lotusPetals = [];
  const petalShape = new THREE.Shape();
  petalShape.moveTo(0, 0);
  petalShape.quadraticCurveTo(0.88, 1.3, 0, 3.25);
  petalShape.quadraticCurveTo(-0.88, 1.3, 0, 0);
  const petalGeo = new THREE.ExtrudeGeometry(petalShape, {
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 1,
  });

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const hinge = new THREE.Group();
    hinge.position.set(Math.cos(a) * 2.45, 3.85, Math.sin(a) * 2.45);
    hinge.rotation.y = -a + Math.PI * 0.5;
    const petalMesh = new THREE.Mesh(petalGeo, i % 2 === 0 ? materials.copper : materials.brass);
    petalMesh.castShadow = true;
    const glassInlay = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.65, 0.12), materials.glassClear);
    glassInlay.position.set(0, 1.45, 0.04);
    hinge.add(petalMesh, glassInlay);
    lotusGroup.add(hinge);
    lotusPetals.push(hinge);
  }
  group.add(lotusGroup);

  if (registerSelectable) {
    registerSelectable({
      id: 'helio-lotus',
      object: lotusGroup,
      title: 'Helio-Lotus Weather Pavilion',
      category: 'WEATHER-RESPONSIVE ARCHITECTURE',
      description:
        'An adaptive brass-and-crystal atmospheric collector on the northern cliff. Its eight articulated petals unfurl wide to harvest clear sunlight and automatically fold inward to shield the aether core during rain or snowfall.',
      cameraOffset: new THREE.Vector3(8, 7, 10),
      targetOffset: new THREE.Vector3(0, 2.8, 0),
      getSpecs: (state) => {
        const closed = state.weather === 'rain' || state.weather === 'snow';
        return [
          { label: 'Canopy State', value: closed ? 'Sealed Shield' : state.weather === 'overcast' ? 'Half-Open' : 'Full Solar Bloom' },
          { label: 'Articulated Petals', value: '8 Hinged Copper Leaves' },
          { label: 'Core Charge', value: `${Math.round((closed ? 62 : 96))}%` },
        ];
      },
    });
  }

  // =========================================================================
  // ORIGINAL #3: Harmonic Aeolian Wind-Harp Arch (Waterfall Overlook)
  // =========================================================================
  const harpX = 13.8;
  const harpZ = 19.6;
  const harpY = terrain.getTerrainHeight(harpX, harpZ);
  const harpGroup = new THREE.Group();
  harpGroup.position.set(harpX, harpY, harpZ);
  harpGroup.rotation.y = -0.65;
  occupiedZones.push({ x: harpX, z: harpZ, r: 2.8 });

  const harpBase = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.55, 1.3), materials.stone);
  harpBase.position.y = 0.25;
  harpGroup.add(harpBase);

  const harpArch = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.14, 10, 28, Math.PI), materials.brass);
  harpArch.position.y = 0.5;
  harpArch.castShadow = true;
  harpGroup.add(harpArch);

  const harpStrings = [];
  for (let i = 0; i < 9; i++) {
    const frac = (i / 8) * 2 - 1; // -1 .. 1
    const sx = frac * 1.65;
    const h = Math.sqrt(Math.max(0.2, 4.0 - sx * sx));
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, h, 5), materials.aetherPulse);
    str.position.set(sx, 0.5 + h * 0.5, 0);
    harpGroup.add(str);
    harpStrings.push({ mesh: str, phase: i * 0.7 });
  }
  group.add(harpGroup);

  // =========================================================================
  // ORIGINAL #4: Secret Underside Clockmaker's Hanging Workshop
  // =========================================================================
  const workshopGroup = new THREE.Group();
  workshopGroup.position.set(-15.8, -6.8, 11.4);

  // 4 Forged-iron suspension chains anchoring pod up to the rocky underside overhang
  for (const [cx, cz] of [[1.6, 1.6], [-1.6, 1.6], [1.6, -1.6], [-1.6, -1.6]]) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 5.4, 6), materials.darkIron);
    chain.position.set(cx, 3.6, cz);
    workshopGroup.add(chain);
  }

  // Hexagonal brass-and-wood hanging artisan pod
  const podFloor = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.3, 0.42, 6), materials.darkWood);
  podFloor.castShadow = true;
  const podWalls = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 2.3, 6), materials.windowGlass);
  podWalls.position.y = 1.35;
  const podRoof = new THREE.Mesh(new THREE.ConeGeometry(2.65, 1.55, 6), materials.roofCopper);
  podRoof.position.y = 3.25;
  workshopGroup.add(podFloor, podWalls, podRoof);

  // Corner brass mullions & catwalk railing
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const mullion = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.4, 6), materials.brass);
    mullion.position.set(Math.cos(a) * 2.12, 1.35, Math.sin(a) * 2.12);
    workshopGroup.add(mullion);
  }
  const catwalkRail = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.055, 6, 6), materials.darkIron);
  catwalkRail.rotation.x = Math.PI * 0.5;
  catwalkRail.position.y = 0.85;
  workshopGroup.add(catwalkRail);

  // Warm drafting lamp & spinning miniature calibration gear inside the hanging workshop!
  const benchLight = new THREE.PointLight('#ffae4a', 6, 12, 1.5);
  benchLight.position.set(0, 1.6, 0);
  const testGear = new THREE.Mesh(
    createGearGeometry({ teeth: 14, module: 0.09, thickness: 0.14, holeRadius: 0.14, spokes: 5 }),
    materials.brass
  );
  testGear.position.set(0, 1.15, 0);
  workshopGroup.add(benchLight, testGear);
  group.add(workshopGroup);

  if (registerSelectable) {
    registerSelectable({
      id: 'hanging-workshop',
      object: workshopGroup,
      title: 'Clockmaker’s Hanging Workshop',
      category: 'HIDDEN DISCOVERY',
      description:
        'A secret hexagonal brass-and-glass studio suspended on iron chains beneath the western overhang. Here, Aethelgard’s chief horologist calibrates replacement gears right beside the roaring underside engine.',
      cameraOffset: new THREE.Vector3(-8, -1.5, 9),
      targetOffset: new THREE.Vector3(0, 1.2, 0),
      getSpecs: (state) => [
        { label: 'Suspension Depth', value: '-6.8 m below Plaza' },
        { label: 'Test Rig Speed', value: `${(state.engineSpeed * 32).toFixed(0)} RPM` },
        { label: 'Anchor Chains', value: '4 Forged Iron Tensioners' },
      ],
    });
  }

  // =========================================================================
  // ORIGINAL #5: Cantilevered Airship Mooring Dock (Eastern Cliff)
  // =========================================================================
  const dockGroup = new THREE.Group();
  const dockX = 25.0;
  const dockZ = -9.0;
  const dockY = terrain.getTerrainHeight(22.0, -9.0) + 1.4;
  dockGroup.position.set(dockX, dockY, dockZ);
  dockGroup.rotation.y = -0.25;
  occupiedZones.push({ x: 22.5, z: -9.0, r: 3.2 });

  const dockDeck = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.35, 3.8), materials.wood);
  dockDeck.castShadow = true;
  dockDeck.receiveShadow = true;
  dockGroup.add(dockDeck);

  // Diagonal iron cantilever support struts anchoring into the cliff face
  for (const sz of [-1.55, 1.55]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.25, 0.25), materials.darkIron);
    beam.position.set(0, -0.28, sz);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.24, 6.4, 0.24), materials.darkIron);
    strut.position.set(-1.5, -2.5, sz);
    strut.rotation.z = -0.82;
    const rail = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.08, 0.08), materials.brass);
    rail.position.set(0, 1.05, sz * 1.15);
    dockGroup.add(beam, strut, rail);
  }

  // Mooring Mast & Rotating Signal Beacon at Dock Tip
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 5.2, 10), materials.paintedSteel);
  mast.position.set(4.1, 2.7, 0);
  mast.castShadow = true;
  const mastRing = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 8, 16), materials.brass);
  mastRing.position.set(4.1, 4.8, 0);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), materials.lanternGlow);
  beacon.position.set(4.1, 5.55, 0);
  dockGroup.add(mast, mastRing, beacon);
  group.add(dockGroup);

  const dockWorldTip = new THREE.Vector3(dockX + 5.8, dockY + 4.8, dockZ + 1.2);

  if (registerSelectable) {
    registerSelectable({
      id: 'airship-dock',
      object: dockGroup,
      title: 'Eastbound Airship Mooring Dock',
      category: 'TRANSPORTATION HUB',
      description:
        'A riveted iron cantilever pier extending beyond the eastern precipice, equipped with an illuminated brass mooring mast where sky-vessels dock to load mail and clockwork supplies.',
      cameraOffset: new THREE.Vector3(12, 8, 14),
      targetOffset: new THREE.Vector3(2, 2.5, 0),
      getSpecs: () => [
        { label: 'Cantilever Span', value: '9.6 m' },
        { label: 'Mooring Elevation', value: '+3.8 m Plaza Datum' },
        { label: 'Signal Beacon', value: 'Active Amber' },
      ],
    });
  }

  let currentLotusOpen = 1.0;

  function update(dt, timeSec, state, nightFactor) {
    // 1. Satellite Observatory gently tracks floating island bob + solar azimuth
    obsGroup.position.y = SATELLITE_POS.y + 0.9 + Math.sin(timeSec * 0.65) * 0.32;
    domePivot.rotation.y = (state.timeOfDay / 24) * Math.PI * 2 + 0.4;
    scopePivot.rotation.x = -0.35 - Math.sin((state.timeOfDay / 24) * Math.PI) * 0.45;

    // Geared Brass Orrery planets orbiting smoothly
    orrGear.rotation.z = timeSec * 0.45 * Math.max(0.2, state.engineSpeed);
    for (const op of orrPlanets) {
      op.armPivot.rotation.y = timeSec * op.speed * Math.max(0.25, state.engineSpeed);
    }

    // 2. Weather-Responsive Helio-Lotus Petals smoothly open in clear skies, fold shut in rain/snow
    const targetOpen =
      state.weather === 'clear' ? 1.0 :
      state.weather === 'overcast' ? 0.52 : 0.08;
    currentLotusOpen += (targetOpen - currentLotusOpen) * Math.min(1, dt * 1.8);
    // Open angle = -0.78 rad (flared outward); Closed angle = +0.58 rad (sealed dome!)
    const petalTilt = 0.58 - currentLotusOpen * 1.36;
    for (let i = 0; i < lotusPetals.length; i++) {
      lotusPetals[i].rotation.x = petalTilt + Math.sin(timeSec * 1.2 + i) * 0.025;
    }
    lotusCore.rotation.y = timeSec * 0.9;
    lotusCore.position.y = 2.45 + Math.sin(timeSec * 2.1) * 0.14;

    // 3. Aeolian Wind-Harp string vibration scaled by windStrength
    for (const s of harpStrings) {
      s.mesh.position.z = Math.sin(timeSec * (14 + state.windStrength * 18) + s.phase) * 0.035 * state.windStrength;
    }

    // 4. Secret Hanging Workshop gently sways in breeze + spins calibration gear
    workshopGroup.rotation.z = Math.sin(timeSec * 0.85) * 0.018 * (0.5 + state.windStrength);
    testGear.rotation.z += dt * 2.2 * state.engineSpeed;
    benchLight.intensity = 4.5 + nightFactor * 7.5;
  }

  return { group, dockWorldTip, update };
}

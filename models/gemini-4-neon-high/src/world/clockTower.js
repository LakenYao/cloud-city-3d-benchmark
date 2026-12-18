import * as THREE from 'three';
import {
  createArchwayGeometry,
  createGearGeometry,
  createRivetRingGeometry,
  createVictorianDomeGeometry,
} from '../utils/geometry.js';

/**
 * Builds the iconic centerpiece: The Grand Horologium Clock Tower at (0, 1.55, -2).
 * Features:
 * - Stepped octagonal plinth, colonnade archways & external staircase
 * - Open Escapement Gallery with swinging brass pendulum & visible meshing gears
 * - 4-sided beveled Roman-numeral clock faces with accurately synchronized hour/minute hands
 * - Open belfry lantern with swinging bronze bell
 * - Lathe-sculpted ogee copper dome, rotating armillary ring & anemometer
 */
export function createClockTower(materials, registerSelectable) {
  const group = new THREE.Group();
  group.position.set(0, 1.55, -2);
  group.name = 'GrandHorologium';

  // ---- LEVEL 1: Stepped Plinth, Arched Base & Balconies (Y = 0 .. 7.5) ----
  const plinth1 = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.8, 0.9, 8), materials.stone);
  plinth1.position.y = 0.45;
  plinth1.castShadow = true;
  plinth1.receiveShadow = true;
  group.add(plinth1);

  const plinth2 = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 5.0, 0.7, 8), materials.stone);
  plinth2.position.y = 1.25;
  plinth2.castShadow = true;
  plinth2.receiveShadow = true;
  group.add(plinth2);

  // Four grand arched stone portals forming the square lower tower base
  const archGeo = createArchwayGeometry({ width: 6.2, height: 5.8, depth: 0.95, archWidth: 2.9, archSpringY: 3.1 });
  const baseHalf = 2.95;
  const wallRotations = [
    [0, 0, baseHalf, 0],
    [0, 0, -baseHalf, Math.PI],
    [baseHalf, 0, 0, Math.PI * 0.5],
    [-baseHalf, 0, 0, -Math.PI * 0.5],
  ];
  for (const [wx, wy, wz, ry] of wallRotations) {
    const wall = new THREE.Mesh(archGeo, materials.stone);
    wall.position.set(wx, 1.55 + wy, wz);
    wall.rotation.y = ry;
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
  }

  // Heavy forged-iron corner buttress pilasters with brass caps
  const cornerOffsets = [
    [3.15, 3.15],
    [-3.15, 3.15],
    [3.15, -3.15],
    [-3.15, -3.15],
  ];
  for (const [cx, cz] of cornerOffsets) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.05, 6.2, 1.05), materials.stone);
    pier.position.set(cx, 4.6, cz);
    pier.castShadow = true;
    pier.receiveShadow = true;
    group.add(pier);

    const ironRib = new THREE.Mesh(new THREE.BoxGeometry(0.32, 6.4, 0.32), materials.darkIron);
    ironRib.position.set(cx * 1.14, 4.6, cz * 1.14);
    ironRib.castShadow = true;
    group.add(ironRib);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.95, 6), materials.copper);
    cap.position.set(cx * 1.08, 8.2, cz * 1.08);
    group.add(cap);
  }

  // External curved stone staircase climbing up to the first gallery balcony on the south-west face
  for (let s = 0; s < 14; s++) {
    const t = s / 13;
    const ang = Math.PI * 0.65 + t * Math.PI * 0.62;
    const r = 4.45;
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.24, 0.72), materials.stone);
    step.position.set(Math.cos(ang) * r, 1.4 + t * 6.0, Math.sin(ang) * r);
    step.rotation.y = -ang;
    step.castShadow = true;
    step.receiveShadow = true;
    group.add(step);

    // Wrought-iron stair balustrade post
    if (s % 2 === 0) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.95, 6), materials.darkIron);
      post.position.set(Math.cos(ang) * (r + 0.55), 1.9 + t * 6.0, Math.sin(ang) * (r + 0.55));
      group.add(post);
    }
  }

  // First Wrap-Around Observation Balcony Deck (Y = 7.45)
  const balcDeck1 = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.45, 8.4), materials.stone);
  balcDeck1.position.y = 7.5;
  balcDeck1.castShadow = true;
  balcDeck1.receiveShadow = true;
  group.add(balcDeck1);

  const balcTrim1 = new THREE.Mesh(new THREE.BoxGeometry(8.65, 0.16, 8.65), materials.brass);
  balcTrim1.position.y = 7.75;
  group.add(balcTrim1);

  // Ornate Balustrade Railings around Balcony 1
  function addSquareRailing(yBase, halfSpan, postCount = 6) {
    const h = 0.85;
    const railMat = materials.darkIron;
    const topMat = materials.brass;
    for (let side = 0; side < 4; side++) {
      const railGroup = new THREE.Group();
      railGroup.rotation.y = side * Math.PI * 0.5;
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(halfSpan * 2, 0.08, 0.1), topMat);
      topRail.position.set(0, yBase + h, halfSpan);
      railGroup.add(topRail);

      for (let i = 0; i <= postCount; i++) {
        const x = -halfSpan + (i / postCount) * halfSpan * 2;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, h, 6), railMat);
        post.position.set(x, yBase + h * 0.5, halfSpan);
        railGroup.add(post);
      }
      group.add(railGroup);
    }
  }
  addSquareRailing(7.75, 4.05, 8);

  // ---- CENTRAL VERTICAL DRIVE SHAFT & AETHER CONDUIT (Connects directly to Underside Engine!) ----
  const centralShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 26.0, 12), materials.brass);
  centralShaft.position.y = 9.0;
  group.add(centralShaft);

  const aetherTube = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 13.5, 14), materials.glassClear);
  aetherTube.position.y = 7.2;
  group.add(aetherTube);

  const aetherCoreRod = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 13.5, 10), materials.aetherCore);
  aetherCoreRod.position.y = 7.2;
  group.add(aetherCoreRod);

  // ---- LEVEL 2: Exposed Mechanical Escapement & Pendulum Gallery (Y = 7.7 .. 15.6) ----
  const escCorners = [
    [2.55, 2.55],
    [-2.55, 2.55],
    [2.55, -2.55],
    [-2.55, -2.55],
  ];
  for (const [cx, cz] of escCorners) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.92, 8.0, 0.92), materials.stone);
    col.position.set(cx, 11.7, cz);
    col.castShadow = true;
    col.receiveShadow = true;
    group.add(col);

    const brassBand = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.28, 1.04), materials.brass);
    brassBand.position.set(cx, 11.7, cz);
    group.add(brassBand);
  }

  // Decorative Iron Arch Framing around Escapement Gallery
  const escArchGeo = createArchwayGeometry({ width: 5.2, height: 7.8, depth: 0.45, archWidth: 3.4, archSpringY: 4.8 });
  for (let i = 0; i < 4; i++) {
    const frame = new THREE.Mesh(escArchGeo, materials.paintedSteel);
    const ang = i * Math.PI * 0.5;
    frame.position.set(Math.sin(ang) * 2.55, 7.75, Math.cos(ang) * 2.55);
    frame.rotation.y = ang;
    frame.castShadow = true;
    group.add(frame);
  }

  // Swinging Gilded Brass Pendulum (visible inside the open gallery!)
  const pendulumPivot = new THREE.Group();
  pendulumPivot.position.set(0, 14.8, 1.35);
  const pendRod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 5.2, 8), materials.brass);
  pendRod.position.y = -2.6;
  const pendBob = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.24, 24), materials.brass);
  pendBob.rotation.x = Math.PI * 0.5;
  pendBob.position.y = -5.2;
  const pendRim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.07, 8, 24), materials.copper);
  pendRim.position.y = -5.2;
  pendulumPivot.add(pendRod, pendBob, pendRim);
  group.add(pendulumPivot);

  // Exposed Meshing Escapement Gears inside Level 2 (exact tooth ratios: Z1=18, Z2=12, module=0.14)
  const mEsc = 0.14;
  const rEsc1 = (mEsc * 18) / 2; // 1.26
  const rEsc2 = (mEsc * 12) / 2; // 0.84
  const escGear1 = new THREE.Mesh(
    createGearGeometry({ teeth: 18, module: mEsc, thickness: 0.24, holeRadius: 0.22, spokes: 6 }),
    materials.brass
  );
  escGear1.position.set(-0.65, 11.4, 1.65);
  escGear1.castShadow = true;

  const escGear2 = new THREE.Mesh(
    createGearGeometry({ teeth: 12, module: mEsc, thickness: 0.24, holeRadius: 0.18, spokes: 4 }),
    materials.copper
  );
  escGear2.position.set(-0.65 + rEsc1 + rEsc2, 11.4, 1.65);
  escGear2.castShadow = true;
  group.add(escGear1, escGear2);

  // Mirror set on back face so it looks complete from 360 degrees
  const escGearBack1 = escGear1.clone();
  escGearBack1.position.z = -1.65;
  const escGearBack2 = escGear2.clone();
  escGearBack2.position.z = -1.65;
  group.add(escGearBack1, escGearBack2);

  // ---- LEVEL 3: Four-Sided Clock Belfry Chamber (Y = 15.6 .. 22.8) ----
  const cornice2 = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.55, 7.2), materials.stone);
  cornice2.position.y = 15.8;
  cornice2.castShadow = true;
  group.add(cornice2);

  const clockBody = new THREE.Mesh(new THREE.BoxGeometry(6.0, 6.8, 6.0), materials.stone);
  clockBody.position.y = 19.3;
  clockBody.castShadow = true;
  clockBody.receiveShadow = true;
  group.add(clockBody);

  // Corner brass flutes & decorative pilasters on Clock Chamber
  for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const flute = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 7.0, 10), materials.bronze);
    flute.position.set(sx * 3.05, 19.3, sz * 3.05);
    flute.castShadow = true;
    group.add(flute);

    const spirePin = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.6, 8), materials.copper);
    spirePin.position.set(sx * 3.05, 23.8, sz * 3.05);
    group.add(spirePin);
  }

  // Four Ornate Clock Faces with Functional Synchronized Hands
  const clockHandSets = [];
  const dialR = 2.45;
  const bezelGeo = new THREE.TorusGeometry(dialR + 0.14, 0.22, 12, 36);
  const rivetRingGeo = createRivetRingGeometry(dialR + 0.16, 24, 0.055);
  const dialGeo = new THREE.CircleGeometry(dialR, 36);
  const hourHandGeo = new THREE.BoxGeometry(0.18, 1.38, 0.08);
  hourHandGeo.translate(0, 0.55, 0);
  const minHandGeo = new THREE.BoxGeometry(0.12, 1.98, 0.08);
  minHandGeo.translate(0, 0.82, 0);

  for (let side = 0; side < 4; side++) {
    const faceGroup = new THREE.Group();
    const ang = side * Math.PI * 0.5;
    faceGroup.position.set(Math.sin(ang) * 3.06, 19.3, Math.cos(ang) * 3.06);
    faceGroup.rotation.y = ang;

    const dial = new THREE.Mesh(dialGeo, materials.clockDial);
    const bezel = new THREE.Mesh(bezelGeo, materials.brass);
    const rivets = new THREE.Mesh(rivetRingGeo, materials.copper);
    rivets.position.z = 0.14;

    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), materials.brass);
    boss.position.z = 0.18;

    const hourPivot = new THREE.Group();
    hourPivot.position.z = 0.1;
    const hourMesh = new THREE.Mesh(hourHandGeo, materials.darkIron);
    hourPivot.add(hourMesh);

    const minPivot = new THREE.Group();
    minPivot.position.z = 0.16;
    const minMesh = new THREE.Mesh(minHandGeo, materials.brass);
    minPivot.add(minMesh);

    // Subtle external gear halo framing the clock dial
    const faceGlowHalo = new THREE.Mesh(new THREE.TorusGeometry(dialR + 0.35, 0.05, 6, 36), materials.copper);

    faceGroup.add(dial, bezel, rivets, boss, hourPivot, minPivot, faceGlowHalo);
    group.add(faceGroup);
    clockHandSets.push({ hourPivot, minPivot });
  }

  // Upper Observation Balcony above Clock Faces (Y = 22.8)
  const balcDeck2 = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.42, 7.2), materials.stone);
  balcDeck2.position.y = 22.85;
  balcDeck2.castShadow = true;
  group.add(balcDeck2);
  addSquareRailing(23.06, 3.45, 6);

  // ---- LEVEL 4: Open Belfry Lantern, Swinging Bronze Bell & Ogee Copper Dome (Y = 23.0 .. 33.8) ----
  const belfryY = 23.05;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 4.1, 8), materials.bronze);
    col.position.set(Math.cos(a) * 2.25, belfryY + 2.05, Math.sin(a) * 2.25);
    col.castShadow = true;
    group.add(col);
  }

  const belfryRing = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.55, 0.48, 16), materials.stone);
  belfryRing.position.y = belfryY + 4.25;
  group.add(belfryRing);

  // Cast Bronze Grand Bell (Lathe profile, swings when striking the hour!)
  const bellPts = [
    new THREE.Vector2(0.05, 1.35),
    new THREE.Vector2(0.42, 1.2),
    new THREE.Vector2(0.55, 0.72),
    new THREE.Vector2(0.75, 0.25),
    new THREE.Vector2(0.95, 0.0),
    new THREE.Vector2(0.84, 0.0),
    new THREE.Vector2(0.45, 0.68),
  ];
  const bellGeo = new THREE.LatheGeometry(bellPts, 20);
  const bellPivot = new THREE.Group();
  bellPivot.position.set(0, belfryY + 3.65, 0);
  const bellMesh = new THREE.Mesh(bellGeo, materials.bronze);
  bellMesh.position.y = -1.35;
  bellMesh.castShadow = true;
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), materials.brass);
  clapper.position.y = -1.42;
  bellPivot.add(bellMesh, clapper);
  group.add(bellPivot);

  // Warm Beacon Lantern glow inside Belfry
  const belfryLantern = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 10), materials.lanternGlow);
  belfryLantern.position.y = belfryY + 1.05;
  group.add(belfryLantern);

  // Sculpted Ogee Copper Spire Dome
  const domeGeo = createVictorianDomeGeometry(2.75, 5.2, 24);
  const domeMesh = new THREE.Mesh(domeGeo, materials.roofCopper);
  domeMesh.position.y = belfryY + 4.45;
  domeMesh.castShadow = true;
  group.add(domeMesh);

  // Decorative Copper Rib Finials on Dome
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.06, 6, 16, Math.PI * 0.45), materials.brass);
    rib.position.y = belfryY + 4.6;
    rib.rotation.y = a;
    group.add(rib);
  }

  // Spire Lightning Rod, Armillary Celestial Ring & Spinning Brass Anemometer
  const spireRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.14, 3.6, 8), materials.brass);
  spireRod.position.y = belfryY + 11.1;
  group.add(spireRod);

  const armillaryGroup = new THREE.Group();
  armillaryGroup.position.y = belfryY + 11.4;
  const armRing1 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.055, 8, 24), materials.brass);
  const armRing2 = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.045, 8, 24), materials.copper);
  armRing2.rotation.x = Math.PI * 0.5;
  armRing2.rotation.y = 0.6;
  const armSun = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), materials.lanternGlow);
  armillaryGroup.add(armRing1, armRing2, armSun);
  group.add(armillaryGroup);

  const anemometer = new THREE.Group();
  anemometer.position.set(0, belfryY + 12.85, 0);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 6), materials.brass);
    arm.rotation.z = Math.PI * 0.5;
    arm.rotation.y = a;
    arm.position.set(Math.cos(a) * 0.36, 0, Math.sin(a) * 0.36);
    const cup = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6, 0, Math.PI), materials.copper);
    cup.position.set(Math.cos(a) * 0.74, 0, Math.sin(a) * 0.74);
    cup.rotation.y = a + Math.PI * 0.5;
    anemometer.add(arm, cup);
  }
  group.add(anemometer);

  // Register as clickable landmark
  if (registerSelectable) {
    registerSelectable({
      id: 'clock-tower',
      object: group,
      title: 'The Grand Horologium',
      category: 'CENTRAL LANDMARK',
      description:
        'A 34-meter stone, brass, and copper mechanical clock tower directly coupled to the underside Chrono-Aether Engine. Its four Roman-numeral faces track solar time while its bronze bell chimes each passing hour.',
      cameraOffset: new THREE.Vector3(16, 19, 18),
      targetOffset: new THREE.Vector3(0, 15.5, 0),
      getSpecs: (state) => {
        const hrs = Math.floor(state.timeOfDay) % 24;
        const mins = Math.floor((state.timeOfDay % 1) * 60);
        return [
          { label: 'Local Time', value: `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}` },
          { label: 'Escapement Ratio', value: '18 : 12 (1.50×)' },
          { label: 'Tower Height', value: '34.2 m' },
          { label: 'Pendulum Freq', value: `${(0.75 * Math.max(0.1, state.engineSpeed)).toFixed(2)} Hz` },
        ];
      },
    });
  }

  let bellSwingEnergy = 0;
  let lastChimeHour = -1;
  let shaftAngle = 0;

  function triggerBellChime() {
    bellSwingEnergy = 1.0;
  }

  function update(dt, timeSec, state, onHourChime) {
    const engSpeed = state.engineSpeed;

    // Synchronize vertical transmission shaft & meshing escapement gears (exact 18:12 opposite rotation!)
    shaftAngle += dt * 1.45 * engSpeed;
    centralShaft.rotation.y = shaftAngle;
    escGear1.rotation.z = shaftAngle * 0.65;
    escGear2.rotation.z = -shaftAngle * 0.65 * (18 / 12) + Math.PI / 12;
    escGearBack1.rotation.z = escGear1.rotation.z;
    escGearBack2.rotation.z = escGear2.rotation.z;

    // Swinging brass pendulum
    pendulumPivot.rotation.z = Math.sin(timeSec * 2.4 * Math.max(0.25, Math.sqrt(engSpeed))) * 0.24 * (engSpeed > 0.02 ? 1 : 0.08);

    // Accurate 24-hour clock hands
    const hours12 = state.timeOfDay % 12;
    const mins = (state.timeOfDay % 1) * 60;
    const hourAng = -(hours12 / 12) * Math.PI * 2;
    const minAng = -(mins / 60) * Math.PI * 2;
    for (const hs of clockHandSets) {
      hs.hourPivot.rotation.z = hourAng;
      hs.minPivot.rotation.z = minAng;
    }

    // Detect hourly bell strike
    const currentWholeHour = Math.floor(state.timeOfDay) % 24;
    if (lastChimeHour !== -1 && currentWholeHour !== lastChimeHour) {
      bellSwingEnergy = 1.0;
      if (onHourChime) onHourChime(currentWholeHour);
    }
    lastChimeHour = currentWholeHour;

    // Damped sinusoidal bell swing
    if (bellSwingEnergy > 0.005) {
      bellSwingEnergy = Math.max(0, bellSwingEnergy - dt * 0.22);
      bellPivot.rotation.z = Math.sin(timeSec * 5.4) * 0.42 * bellSwingEnergy;
    } else {
      bellPivot.rotation.z *= 0.92;
    }

    // Armillary ring & anemometer
    armillaryGroup.rotation.y = timeSec * 0.35;
    armRing2.rotation.z = timeSec * 0.52;
    anemometer.rotation.y += dt * (1.2 + state.windStrength * 4.8);
  }

  return { group, triggerBellChime, update };
}

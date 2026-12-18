import * as THREE from 'three';
import { createAirshipHullGeometry } from '../utils/geometry.js';

/**
 * Builds Aethelgard's interconnected transportation network:
 * 1. Three Victorian Dirigible Airships (2 scenic cruising routes + 1 docking at the East Mooring Pier)
 * 2. Elevated Viaduct Miniature Railway with arched trestle piers, sleepers, rails & articulated Steam Tram
 * 3. Western Cliff Counterweight Mechanical Sky-Lift with rotating pulley sheave & inverse counterweight
 */
export function createTransportSystem(terrain, materials, dockWorldTip, registerSelectable) {
  const group = new THREE.Group();
  group.name = 'TransportationNetwork';

  // =========================================================================
  // 1. THREE DETAILED VICTORIAN AIRSHIPS
  // =========================================================================
  const hullGeo = createAirshipHullGeometry(8.6, 2.05, 22);

  function buildAirship(scale = 1.0, accentMat = materials.paintedSteelRed) {
    const ship = new THREE.Group();
    ship.scale.setScalar(scale);

    // Ribbed Fabric Dirigible Envelope
    const hull = new THREE.Mesh(hullGeo, materials.airshipHull);
    hull.castShadow = true;
    hull.receiveShadow = true;
    ship.add(hull);

    // Nose brass cap & mooring cone
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.95, 12), materials.brass);
    nose.rotation.x = Math.PI * 0.5;
    nose.position.z = 4.65;
    ship.add(nose);

    // 4 Stabilizer Tail Fins + Articulated Brass Rudder
    const finGeo = new THREE.BoxGeometry(0.1, 1.5, 2.1);
    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(finGeo, i % 2 === 0 ? accentMat : materials.sailCloth);
      const a = (i / 4) * Math.PI * 2;
      fin.position.set(Math.sin(a) * 1.25, Math.cos(a) * 1.25, -3.2);
      fin.rotation.z = -a;
      ship.add(fin);
    }

    // Slung Mahogany & Brass Gondola Cabin beneath the hull
    const gondola = new THREE.Group();
    gondola.position.set(0, -2.55, 0.25);
    const cabinBody = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.05, 3.6), materials.darkWood);
    cabinBody.castShadow = true;
    const cabinTrim = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.16, 3.7), materials.brass);
    cabinTrim.position.y = 0.45;
    const cabinWindows = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.44, 2.65), materials.windowGlass);
    cabinWindows.position.y = 0.08;
    const keel = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.24, 3.4), materials.copper);
    keel.position.y = -0.6;
    gondola.add(cabinBody, cabinTrim, cabinWindows, keel);

    // Navigation Lanterns (Port/Starboard/Bow)
    const bowLight = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), materials.lanternGlow);
    bowLight.position.set(0, 0.15, 1.9);
    gondola.add(bowLight);

    // Precision point-to-point suspension rigging cables from gondola top corners up to hull belly
    const upY = new THREE.Vector3(0, 1, 0);
    const rigPairs = [
      [new THREE.Vector3(0.58, 0.48, 1.35), new THREE.Vector3(0.85, 1.42, 1.35)],
      [new THREE.Vector3(-0.58, 0.48, 1.35), new THREE.Vector3(-0.85, 1.42, 1.35)],
      [new THREE.Vector3(0.58, 0.48, -1.35), new THREE.Vector3(0.85, 1.42, -1.35)],
      [new THREE.Vector3(-0.58, 0.48, -1.35), new THREE.Vector3(-0.85, 1.42, -1.35)],
      [new THREE.Vector3(0.58, 0.48, 0.0), new THREE.Vector3(1.05, 1.25, 0.0)],
      [new THREE.Vector3(-0.58, 0.48, 0.0), new THREE.Vector3(-1.05, 1.25, 0.0)],
    ];
    for (const [p0, p1] of rigPairs) {
      const diff = p1.clone().sub(p0);
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, diff.length(), 4), materials.darkIron);
      wire.position.copy(p0).addScaledVector(diff, 0.5);
      wire.quaternion.setFromUnitVectors(upY, diff.normalize());
      gondola.add(wire);
    }

    // Twin Outrigger Brass Engine Nacelles & Spinning Propellers
    const props = [];
    for (const sx of [-1.25, 1.25]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.16), materials.darkIron);
      arm.position.set(sx * 0.65, 0.1, -0.75);
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.9, 10), materials.copper);
      pod.rotation.x = Math.PI * 0.5;
      pod.position.set(sx, 0.1, -0.8);
      const propPivot = new THREE.Group();
      propPivot.position.set(sx, 0.1, -1.32);
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.14, 0.04), materials.brass);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.04), materials.brass);
      propPivot.add(b1, b2);
      gondola.add(arm, pod, propPivot);
      props.push(propPivot);
    }

    ship.add(gondola);
    return { mesh: ship, props };
  }

  // Flight Path #1: Hero panoramic loop sweeping gracefully past the foreground, waterfall & clock tower
  const airship1Curve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(36, 17, 26),
      new THREE.Vector3(14, 21, 38),
      new THREE.Vector3(-24, 19, 34),
      new THREE.Vector3(-42, 16, 4),
      new THREE.Vector3(-34, 22, -30),
      new THREE.Vector3(6, 26, -38),
      new THREE.Vector3(44, 24, -12),
    ],
    true
  );
  const airship1 = buildAirship(1.05, materials.paintedSteelRed);
  group.add(airship1.mesh);

  // Flight Path #2: High scenic loop passing over the Satellite Observatory & northern cliffs
  const airship2Curve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-36, 28, -20),
      new THREE.Vector3(-4, 33, -34),
      new THREE.Vector3(46, 27, -34),
      new THREE.Vector3(52, 22, 6),
      new THREE.Vector3(18, 25, 44),
      new THREE.Vector3(-30, 30, 22),
    ],
    true
  );
  const airship2 = buildAirship(0.84, materials.paintedSteel);
  group.add(airship2.mesh);

  // Flight Path #3: Mail Packet with Docking Loop touching dockWorldTip!
  const dockApproach = dockWorldTip.clone().add(new THREE.Vector3(6.5, 0.4, 2.5));
  const airship3Curve = new THREE.CatmullRomCurve3(
    [
      dockApproach.clone(),
      dockApproach.clone().add(new THREE.Vector3(14, 3.5, 16)),
      new THREE.Vector3(24, 15, 34),
      new THREE.Vector3(-12, 17, 36),
      new THREE.Vector3(-32, 14, 14),
      new THREE.Vector3(-24, 12, -26),
      new THREE.Vector3(18, 13, -36),
      dockApproach.clone().add(new THREE.Vector3(12, 1.8, -14)),
    ],
    true
  );
  const airship3 = buildAirship(0.76, materials.flagGold);
  group.add(airship3.mesh);

  if (registerSelectable) {
    registerSelectable({
      id: 'hero-airship',
      object: airship1.mesh,
      title: 'HMS Cloudstrider (Flagship Dirigible)',
      category: 'AERIAL TRANSPORT',
      description:
        'Aethelgard’s flagship mahogany-and-canvas dirigible patrolling the outer cloud currents with twin counter-rotating brass propellers and illuminated passenger saloon.',
      cameraOffset: new THREE.Vector3(9, 4, 11),
      targetOffset: new THREE.Vector3(0, -0.5, 0),
      isDynamic: true,
      getSpecs: (state) => [
        { label: 'Cruising Speed', value: `${(14.5 * state.animSpeed).toFixed(1)} kt` },
        { label: 'Envelope Lift', value: 'Heated Cloud-Aether' },
        { label: 'Propulsion', value: 'Twin 1.2m Brass Props' },
      ],
    });
  }

  // =========================================================================
  // 2. ELEVATED VIADUCT MINIATURE RAILWAY & ARTICULATED STEAM TRAM
  // =========================================================================
  const trackCtrlPts = [];
  const trackNodeCount = 16;
  for (let i = 0; i < trackNodeCount; i++) {
    const a = (i / trackNodeCount) * Math.PI * 2;
    const maxR = terrain.getIslandRadius(a);
    // Sit neatly along an outer scenic ring ~4.4m inside the cliff edge at a smooth level grade!
    const r = maxR - 4.4;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    // Smooth near-level elevated viaduct (4.15m datum) so steam tram stays flush on both steel rails
    const h = 4.15 + Math.sin(a * 2.0) * 0.18;
    trackCtrlPts.push(new THREE.Vector3(x, h, z));
  }
  const trackCurve = new THREE.CatmullRomCurve3(trackCtrlPts, true);
  const trackLen = trackCurve.getLength();

  // Build Dual Steel Rails along the Catmull-Rom curve
  const railSampleCount = 140;
  const railLeftPts = [];
  const railRightPts = [];
  const upVec = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i < railSampleCount; i++) {
    const t = i / railSampleCount;
    const p = trackCurve.getPointAt(t);
    const tang = trackCurve.getTangentAt(t).normalize();
    const right = new THREE.Vector3().crossVectors(tang, upVec).normalize();
    railLeftPts.push(p.clone().addScaledVector(right, -0.46));
    railRightPts.push(p.clone().addScaledVector(right, 0.46));
  }
  const railLGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railLeftPts, true), 160, 0.065, 5, true);
  const railRGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railRightPts, true), 160, 0.065, 5, true);
  const girderGeo = new THREE.TubeGeometry(trackCurve, 140, 0.16, 6, true);
  girderGeo.translate(0, -0.22, 0);

  group.add(
    new THREE.Mesh(railLGeo, materials.brass),
    new THREE.Mesh(railRGeo, materials.brass),
    new THREE.Mesh(girderGeo, materials.darkIron)
  );

  // Instanced Wooden Sleepers + Trestle Viaduct Support Piers anchored cleanly into terrain!
  const sleeperCount = 150;
  const sleeperGeo = new THREE.BoxGeometry(1.32, 0.1, 0.24);
  const sleeperInst = new THREE.InstancedMesh(sleeperGeo, materials.darkWood, sleeperCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < sleeperCount; i++) {
    const t = i / sleeperCount;
    const p = trackCurve.getPointAt(t);
    const tang = trackCurve.getTangentAt(t);
    dummy.position.set(p.x, p.y - 0.08, p.z);
    dummy.lookAt(p.x + tang.x, p.y - 0.08 + tang.y, p.z + tang.z);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    sleeperInst.setMatrixAt(i, dummy.matrix);
  }
  sleeperInst.instanceMatrix.needsUpdate = true;
  group.add(sleeperInst);

  // Structural Viaduct Piers every ~7.5 meters
  const pierCount = 22;
  const pierGeo = new THREE.BoxGeometry(0.42, 1.0, 0.42);
  for (let i = 0; i < pierCount; i++) {
    const t = i / pierCount;
    const p = trackCurve.getPointAt(t);
    const groundY = terrain.getTerrainHeight(p.x, p.z) - 0.5;
    const h = Math.max(1.2, p.y - 0.25 - groundY);
    const pier = new THREE.Mesh(pierGeo, materials.stone);
    pier.scale.y = h;
    pier.position.set(p.x, groundY + h * 0.5, p.z);
    pier.castShadow = true;
    group.add(pier);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.22, 0.72), materials.darkIron);
    const tang = trackCurve.getTangentAt(t);
    cap.position.set(p.x, p.y - 0.3, p.z);
    cap.lookAt(p.x + tang.x, p.y - 0.3 + tang.y, p.z + tang.z);
    group.add(cap);
  }

  // Build Detailed Steam Tram Locomotive + 2 Passenger Carriages
  const trainCars = [];
  const trainWheels = [];

  function buildTrainCar(isLoco) {
    const car = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.22, 2.5), materials.darkIron);
    chassis.position.y = 0.34;
    car.add(chassis);

    if (isLoco) {
      // Brass & Painted Steel Steam Boiler + Smokestack + Cab
      const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.55, 14), materials.paintedSteelRed);
      boiler.rotation.x = Math.PI * 0.5;
      boiler.position.set(0, 0.88, 0.32);
      boiler.castShadow = true;
      const brassBand = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.05, 6, 16), materials.brass);
      brassBand.position.set(0, 0.88, 0.55);
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.78, 10), materials.darkIron);
      stack.position.set(0, 1.5, 0.78);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.25, 0.92), materials.paintedSteel);
      cab.position.set(0, 1.05, -0.78);
      cab.castShadow = true;
      const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.12, 1.1), materials.copper);
      cabRoof.position.set(0, 1.7, -0.78);
      const headLamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), materials.lanternGlow);
      headLamp.position.set(0, 1.05, 1.16);
      car.add(boiler, brassBand, stack, cab, cabRoof, headLamp);
    } else {
      // Victorian Mahogany Passenger Carriage with Illuminated Windows
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.05, 2.25), materials.wood);
      body.position.set(0, 0.96, 0);
      body.castShadow = true;
      const winStrip = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.42, 1.85), materials.windowGlass);
      winStrip.position.set(0, 1.06, 0);
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 2.42, 12, 1, false, 0, Math.PI), materials.roofCopper);
      roof.rotation.z = Math.PI * 0.5;
      roof.rotation.y = Math.PI * 0.5;
      roof.position.set(0, 1.44, 0);
      roof.scale.set(0.35, 1, 1);
      car.add(body, winStrip, roof);
    }

    // 4 Rotating Brass-Rimmed Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.1, 12);
    wheelGeo.rotateZ(Math.PI * 0.5);
    for (const wz of [-0.75, 0.75]) {
      for (const wx of [-0.52, 0.52]) {
        const w = new THREE.Mesh(wheelGeo, materials.brass);
        w.position.set(wx, 0.26, wz);
        car.add(w);
        trainWheels.push(w);
      }
    }

    group.add(car);
    return car;
  }

  trainCars.push(buildTrainCar(true));
  trainCars.push(buildTrainCar(false));
  trainCars.push(buildTrainCar(false));

  // =========================================================================
  // 3. WESTERN CLIFF MECHANICAL SKY-LIFT & COUNTERWEIGHT ELEVATOR
  // =========================================================================
  const liftGroup = new THREE.Group();
  const liftX = -22.8;
  const liftZ = 9.4;
  const liftTopY = terrain.getTerrainHeight(liftX, liftZ) + 0.4;
  const liftBotY = -9.6;
  const liftH = liftTopY - liftBotY + 3.2;
  liftGroup.position.set(liftX, liftBotY, liftZ);
  liftGroup.rotation.y = -0.35;

  // Riveted Iron Lattice Gantry Shaft (4 vertical guide rails + cross-bracing)
  for (const [gx, gz] of [[1.05, 1.05], [-1.05, 1.05], [1.05, -1.05], [-1.05, -1.05]]) {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, liftH, 6), materials.darkIron);
    rail.position.set(gx, liftH * 0.5, gz);
    liftGroup.add(rail);
  }
  for (let y = 0; y < liftH; y += 2.2) {
    const ring = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.12, 2.2), materials.darkIron);
    ring.position.y = y;
    liftGroup.add(ring);
  }

  // Lower Engine Maintenance Deck & Upper Cliff Boarding Platform
  const lowerDeck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.28, 3.6), materials.wood);
  lowerDeck.position.set(1.2, 0, 0);
  const upperDeck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.28, 3.6), materials.wood);
  upperDeck.position.set(1.2, liftTopY - liftBotY, 0);
  liftGroup.add(lowerDeck, upperDeck);

  // Overhead Brass Pulley Sheave Wheel (rotates accurately with cable linear travel!)
  const sheaveR = 0.85;
  const sheaveWheel = new THREE.Mesh(new THREE.TorusGeometry(sheaveR, 0.1, 8, 22), materials.brass);
  sheaveWheel.position.set(0, liftH - 0.55, 0);
  const sheaveSpoke = new THREE.Mesh(new THREE.BoxGeometry(sheaveR * 1.9, 0.12, 0.12), materials.copper);
  sheaveWheel.add(sheaveSpoke);
  liftGroup.add(sheaveWheel);

  // Glazed Brass Passenger Elevator Cab
  const liftCab = new THREE.Group();
  const cabFloor = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.18, 1.75), materials.darkWood);
  const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(1.62, 2.15, 1.62), materials.windowGlass);
  cabGlass.position.y = 1.15;
  const cabRoof = new THREE.Mesh(new THREE.ConeGeometry(1.38, 0.65, 4), materials.copper);
  cabRoof.rotation.y = Math.PI * 0.25;
  cabRoof.position.y = 2.55;
  const cabLight = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), materials.lanternGlow);
  cabLight.position.y = 2.05;
  liftCab.add(cabFloor, cabGlass, cabRoof, cabLight);
  liftGroup.add(liftCab);

  // Inverse Counterweight Block riding along the back guide rails!
  const counterWeight = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.55, 1.15), materials.darkIron);
  counterWeight.position.set(-1.12, 4.0, 0);
  const cwBrass = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.22, 1.2), materials.brass);
  counterWeight.add(cwBrass);
  liftGroup.add(counterWeight);

  // Tensioned steel cables connecting cab & counterweight to overhead sheave
  const cabCable = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 5), materials.darkIron);
  const cwCable = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 5), materials.darkIron);
  liftGroup.add(cabCable, cwCable);

  group.add(liftGroup);

  if (registerSelectable) {
    registerSelectable({
      id: 'cliff-lift',
      object: liftGroup,
      title: 'Western Cliff Counterweight Sky-Lift',
      category: 'MECHANICAL TRANSPORT',
      description:
        'A vertical riveted-iron cable lift shuttling engineers between the upper residential terrace and the underside engine maintenance deck, balanced by a strictly inverse cast-iron counterweight.',
      cameraOffset: new THREE.Vector3(-12, 6, 12),
      targetOffset: new THREE.Vector3(0, 6, 0),
      getSpecs: () => [
        { label: 'Vertical Travel', value: `${(liftTopY - liftBotY).toFixed(1)} m` },
        { label: 'Sheave Radius', value: `${sheaveR.toFixed(2)} m` },
        { label: 'Balance Mode', value: '1:1 Counterweight' },
      ],
    });
  }

  // ---- Animation State ----
  let air1T = 0.24; // Starts framing the scenic sky off to the side rather than occluding the clock tower!
  let air2T = 0.52;
  let air3Phase = 0; // State machine: 0..0.18 docked, 0.18..1.0 flying loop
  let trainT = 0.1;
  let liftPhase = 0;

  const tmpPos = new THREE.Vector3();
  const tmpNext = new THREE.Vector3();

  function placeAlongCurve(obj, curve, t, bankAmt = 0.18) {
    const p = curve.getPointAt(t % 1);
    const tang = curve.getTangentAt(t % 1).normalize();
    const tangNext = curve.getTangentAt((t + 0.015) % 1).normalize();
    const turn = tang.clone().cross(tangNext).y;
    obj.position.copy(p);
    obj.lookAt(p.clone().add(tang));
    obj.rotateZ(Math.max(-0.32, Math.min(0.32, turn * bankAmt * 18)));
  }

  function update(dt, timeSec, state) {
    // 1) Airship #1 (Hero) & Airship #2
    air1T = (air1T + dt * 0.014) % 1;
    air2T = (air2T + dt * 0.011) % 1;
    placeAlongCurve(airship1.mesh, airship1Curve, air1T, 0.22);
    airship1.mesh.position.y += Math.sin(timeSec * 1.1) * 0.42;

    placeAlongCurve(airship2.mesh, airship2Curve, air2T, 0.2);
    airship2.mesh.position.y += Math.cos(timeSec * 0.9) * 0.35;

    // Airship #3 Docking State Machine (smoothly docks at Mooring Pier, idles, departs!)
    air3Phase = (air3Phase + dt * 0.015) % 1;
    const dockHold = 0.22;
    let ship3SpeedFactor = 1.0;
    if (air3Phase < dockHold) {
      // Gently docked & bobbing beside mooring mast
      placeAlongCurve(airship3.mesh, airship3Curve, 0.0, 0.0);
      airship3.mesh.position.y += Math.sin(timeSec * 1.6) * 0.18;
      ship3SpeedFactor = 0.18;
    } else {
      const u = (air3Phase - dockHold) / (1.0 - dockHold);
      // Smooth ease-in-out departure & approach deceleration!
      const easedT = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      placeAlongCurve(airship3.mesh, airship3Curve, easedT, 0.18);
      ship3SpeedFactor = 0.3 + Math.sin(u * Math.PI) * 0.9;
    }

    // Spin airship propellers
    for (const s of [airship1, airship2]) {
      s.props[0].rotation.z += dt * 16.0;
      s.props[1].rotation.z -= dt * 16.0;
    }
    airship3.props[0].rotation.z += dt * 15.0 * ship3SpeedFactor;
    airship3.props[1].rotation.z -= dt * 15.0 * ship3SpeedFactor;

    // 2) Miniature Elevated Steam Tram along arc-length spline
    const tramSpeedMeters = 4.6 * Math.max(0.15, state.engineSpeed * 0.4 + 0.6);
    trainT = (trainT + (tramSpeedMeters * dt) / trackLen) % 1;
    const carGapT = 2.85 / trackLen;
    trainCars.forEach((car, idx) => {
      const ct = (trainT - idx * carGapT + 1) % 1;
      trackCurve.getPointAt(ct, tmpPos);
      trackCurve.getPointAt((ct + 0.006) % 1, tmpNext);
      car.position.set(tmpPos.x, tmpPos.y + 0.04, tmpPos.z);
      // Keep carriage level horizontally along track yaw so wheels ride flush on both steel rails
      car.lookAt(tmpNext.x, tmpPos.y + 0.04, tmpNext.z);
    });
    const wheelDelta = (tramSpeedMeters * dt) / 0.26;
    for (const w of trainWheels) w.rotation.x += wheelDelta;

    // 3) Western Cliff Sky-Lift & Inverse Counterweight
    const liftSpeed = 0.24 * Math.max(0.1, state.engineSpeed);
    liftPhase += dt * liftSpeed;
    // Smooth dwell at top & bottom stations via clamped sine curve
    const raw = Math.sin(liftPhase);
    const norm = Math.max(-1, Math.min(1, raw * 1.25)) * 0.5 + 0.5;
    const travel = liftTopY - liftBotY - 0.1;
    const cabY = norm * travel;
    const cwY = (1 - norm) * travel + 0.6;

    liftCab.position.y = cabY;
    counterWeight.position.y = cwY;

    // Rotate overhead pulley sheave strictly proportionally to cab height: theta = cabY / sheaveR!
    sheaveWheel.rotation.z = -cabY / sheaveR;

    // Dynamically size cables cleanly from cab/counterweight up to sheave
    const sheaveY = liftH - 0.55;
    const cabCableLen = Math.max(0.2, sheaveY - (cabY + 2.75));
    cabCable.scale.y = cabCableLen;
    cabCable.position.set(0, cabY + 2.75 + cabCableLen * 0.5, 0);

    const cwCableLen = Math.max(0.2, sheaveY - (cwY + 0.75));
    cwCable.scale.y = cwCableLen;
    cwCable.position.set(-1.12, cwY + 0.75 + cwCableLen * 0.5, 0);
  }

  return {
    group,
    heroAirship: airship1.mesh,
    update,
  };
}

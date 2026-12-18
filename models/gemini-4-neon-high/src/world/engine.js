import * as THREE from 'three';
import {
  createGearGeometry,
  createPulleyBeltGeometry,
  createRivetRingGeometry,
  createSpringGeometry,
} from '../utils/geometry.js';

/**
 * Builds the monumental underside Chrono-Aether Mechanical Engine beneath the floating island.
 * Organized into 6 explodable assembly layers with zero-drift interpolation, exact gear-ratio
 * meshing kinematics, analytical crank-slider pistons, tangent-locked belt & pulley drives,
 * coaxial counter-rotating lift turbines, and flowing energy conduits.
 */
export function createUndersideEngine(materials, registerSelectable) {
  const root = new THREE.Group();
  root.name = 'ChronoAetherEngine';

  const explodableAssemblies = [];
  function registerExplodable(obj, offsetVec) {
    explodableAssemblies.push({
      object: obj,
      basePos: obj.position.clone(),
      explodeOffset: offsetVec.clone(),
    });
  }

  // Warm + cyan underside engine accent lighting so machinery gleams richly from underneath
  const coreGlowLight = new THREE.PointLight('#4de2ff', 28, 28, 1.4);
  coreGlowLight.position.set(0, -6.5, 0);
  root.add(coreGlowLight);

  const furnaceLight = new THREE.PointLight('#ffaa44', 18, 24, 1.5);
  furnaceLight.position.set(0, -11.5, 0);
  root.add(furnaceLight);

  // =========================================================================
  // LAYER 0: Structural Dark-Iron Cradle, Support Ribs & Helical Suspension Struts
  // =========================================================================
  const layerCradle = new THREE.Group();
  layerCradle.name = 'EngineStructuralCradle';
  root.add(layerCradle);

  // Upper & lower riveted main bearing rings
  const upperRing = new THREE.Mesh(new THREE.TorusGeometry(11.4, 0.42, 10, 40), materials.darkIron);
  upperRing.rotation.x = Math.PI * 0.5;
  upperRing.position.y = -3.4;
  upperRing.castShadow = true;

  const lowerRing = new THREE.Mesh(new THREE.TorusGeometry(9.6, 0.36, 10, 36), materials.darkIron);
  lowerRing.rotation.x = Math.PI * 0.5;
  lowerRing.position.y = -11.8;
  lowerRing.castShadow = true;

  const rivetRingUpper = new THREE.Mesh(createRivetRingGeometry(11.4, 32, 0.08), materials.brass);
  rivetRingUpper.rotation.x = Math.PI * 0.5;
  rivetRingUpper.position.y = -3.02;

  layerCradle.add(upperRing, lowerRing, rivetRingUpper);

  // 8 Curved Forged-Iron Rib Girders + Helical Coil Suspension Struts anchoring engine to rock vault
  const springGeo = createSpringGeometry({ radius: 0.32, height: 2.3, turns: 6, wireRadius: 0.065 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const ribPts = [
      new THREE.Vector3(Math.cos(a) * 14.5, -2.0, Math.sin(a) * 14.5),
      new THREE.Vector3(Math.cos(a) * 12.2, -7.2, Math.sin(a) * 12.2),
      new THREE.Vector3(Math.cos(a) * 9.5, -12.0, Math.sin(a) * 9.5),
      new THREE.Vector3(Math.cos(a) * 4.8, -14.8, Math.sin(a) * 4.8),
    ];
    const ribGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 18, 0.24, 6, false);
    const rib = new THREE.Mesh(ribGeo, materials.darkIron);
    rib.castShadow = true;
    layerCradle.add(rib);

    // Helical coil suspension shock absorber every second rib
    if (i % 2 === 0) {
      const shock = new THREE.Group();
      shock.position.set(Math.cos(a) * 12.0, -5.6, Math.sin(a) * 12.0);
      shock.rotation.y = -a;
      shock.rotation.z = 0.22;
      const spring = new THREE.Mesh(springGeo, materials.brass);
      const damperRod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.7, 8), materials.paintedSteel);
      damperRod.position.y = 1.15;
      const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.24, 10), materials.darkIron);
      capTop.position.y = 2.35;
      const capBot = capTop.clone();
      capBot.position.y = -0.05;
      shock.add(spring, damperRod, capTop, capBot);
      layerCradle.add(shock);
    }
  }
  registerExplodable(layerCradle, new THREE.Vector3(0, 0.6, 0));

  // =========================================================================
  // LAYER 1: Central Aether Pressure Chamber, Glass Containment & Energy Conduits
  // =========================================================================
  const layerCore = new THREE.Group();
  layerCore.name = 'AetherPressureChamber';
  layerCore.position.set(0, -5.4, 0);
  root.add(layerCore);

  // Vertical central drive shaft passing seamlessly up into the Clock Tower
  const mainDriveShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 13.5, 16), materials.brass);
  mainDriveShaft.position.y = -1.6;
  layerCore.add(mainDriveShaft);

  // Pressurized Copper & Brass Containment Vessel with Glass Window Bands
  const vesselTopCap = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.65, 1.15, 24), materials.copper);
  vesselTopCap.position.y = 2.0;
  const vesselBotCap = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 1.9, 1.15, 24), materials.copper);
  vesselBotCap.position.y = -2.0;

  const vesselGlass = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.38, 2.9, 24), materials.glassClear);
  const vesselCoreGlow = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 2.75, 20), materials.aetherCore);

  // Brass Rib Cage & Rivet Collars around Pressure Chamber
  const collarTop = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.16, 10, 28), materials.brass);
  collarTop.rotation.x = Math.PI * 0.5;
  collarTop.position.y = 1.45;
  const collarBot = collarTop.clone();
  collarBot.position.y = -1.45;
  const chamberRivets = new THREE.Mesh(createRivetRingGeometry(2.62, 20, 0.065), materials.brass);
  chamberRivets.rotation.x = Math.PI * 0.5;
  chamberRivets.position.y = 1.45;

  layerCore.add(vesselTopCap, vesselBotCap, vesselGlass, vesselCoreGlow, collarTop, collarBot, chamberRivets);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const cageBar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.3, 8), materials.brass);
    cageBar.position.set(Math.cos(a) * 2.52, 0, Math.sin(a) * 2.52);
    layerCore.add(cageBar);
  }

  // 4 Curved Copper Energy Conduits with Animated Flowing Energy Pulses!
  const conduitCurves = [];
  const energyPulses = [];
  const pulseGeo = new THREE.SphereGeometry(0.24, 10, 8);

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const cPts = [
      new THREE.Vector3(Math.cos(a) * 2.4, 0.4, Math.sin(a) * 2.4),
      new THREE.Vector3(Math.cos(a) * 5.8, -0.4, Math.sin(a) * 5.8),
      new THREE.Vector3(Math.cos(a) * 8.6, -4.4, Math.sin(a) * 8.6),
      new THREE.Vector3(Math.cos(a) * 4.5, -8.8, Math.sin(a) * 4.5),
    ];
    const curve = new THREE.CatmullRomCurve3(cPts);
    conduitCurves.push(curve);

    // Outer glass pipe sheath + copper end flanges
    const pipe = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.16, 8, false), materials.glassClear);
    const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.06, 6, false), materials.copper);
    layerCore.add(pipe, wire);

    // 3 luminous energy pulses traveling along each conduit
    for (let p = 0; p < 3; p++) {
      const orb = new THREE.Mesh(pulseGeo, materials.aetherPulse);
      layerCore.add(orb);
      energyPulses.push({ mesh: orb, curve, t: p / 3 + i * 0.08 });
    }
  }
  registerExplodable(layerCore, new THREE.Vector3(0, -1.8, 0));

  // =========================================================================
  // LAYER 2: Mathematically Accurate Meshing Spur Gear Train (Y = -8.6)
  // =========================================================================
  // Every gear shares module m = 0.28 so pitch radius r = m * Z / 2.
  // Center distance between meshing external gears i & j is EXACTLY r_i + r_j.
  // Angular velocity: omega_j = -omega_i * (Z_i / Z_j).
  const layerGears = new THREE.Group();
  layerGears.name = 'PrimaryGearTrain';
  layerGears.position.set(0, -8.6, 0);
  root.add(layerGears);

  const M = 0.28;
  const pitchR = (z) => (M * z) / 2;

  const Z0 = 24; // Central Sun Gear (r = 3.36)
  const Z1 = 16; // East Gear (r = 2.24)
  const Z2 = 12; // East Pinion (r = 1.68)
  const Z3 = 18; // West Gear (r = 2.52)
  const Z4 = 12; // West Pinion (r = 1.68)
  const Z5 = 16; // North Gear (r = 2.24)
  const Z6 = 16; // South Gear (r = 2.24)

  const gearSpecs = [
    { id: 'G0', teeth: Z0, x: 0, z: 0, ratio: 1, phase: 0, mat: materials.brass, spokes: 6, thick: 0.56 },
    { id: 'G1', teeth: Z1, x: pitchR(Z0) + pitchR(Z1), z: 0, ratio: -Z0 / Z1, phase: Math.PI / Z1, mat: materials.copper, spokes: 5, thick: 0.48 },
    { id: 'G2', teeth: Z2, x: pitchR(Z0) + 2 * pitchR(Z1) + pitchR(Z2), z: 0, ratio: Z0 / Z2, phase: 0, mat: materials.bronze, spokes: 4, thick: 0.44 },
    { id: 'G3', teeth: Z3, x: -(pitchR(Z0) + pitchR(Z3)), z: 0, ratio: -Z0 / Z3, phase: Math.PI / Z3, mat: materials.copper, spokes: 5, thick: 0.48 },
    { id: 'G4', teeth: Z4, x: -(pitchR(Z0) + 2 * pitchR(Z3) + pitchR(Z4)), z: 0, ratio: Z0 / Z4, phase: 0, mat: materials.bronze, spokes: 4, thick: 0.44 },
    { id: 'G5', teeth: Z5, x: 0, z: -(pitchR(Z0) + pitchR(Z5)), ratio: -Z0 / Z5, phase: Math.PI / Z5, mat: materials.brass, spokes: 5, thick: 0.48 },
    { id: 'G6', teeth: Z6, x: 0, z: pitchR(Z0) + pitchR(Z6), ratio: -Z0 / Z6, phase: Math.PI / Z6, mat: materials.brass, spokes: 5, thick: 0.48 },
  ];

  const gears = [];
  const gearBridgePlate = new THREE.Mesh(new THREE.BoxGeometry(20.6, 0.34, 1.35), materials.darkIron);
  gearBridgePlate.position.y = -0.62;
  const gearBridgeCross = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.34, 13.8), materials.darkIron);
  gearBridgeCross.position.y = -0.62;
  layerGears.add(gearBridgePlate, gearBridgeCross);

  for (const gs of gearSpecs) {
    const gGroup = new THREE.Group();
    gGroup.position.set(gs.x, 0, gs.z);

    // Spur gear lies in XZ plane (rotate XY geometry by -PI/2 around X)
    const gGeo = createGearGeometry({
      teeth: gs.teeth,
      module: M,
      thickness: gs.thick,
      holeRadius: 0.36,
      spokes: gs.spokes,
    });
    gGeo.rotateX(-Math.PI * 0.5);
    const gMesh = new THREE.Mesh(gGeo, gs.mat);
    gMesh.castShadow = true;
    gMesh.receiveShadow = true;

    // Machined hub collar & vertical drive axle pin
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, gs.thick + 0.32, 14), materials.darkIron);
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 3.2, 12), materials.paintedSteel);
    axle.position.y = 0.6;
    const bearingCap = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.58, 0.3, 12), materials.brass);
    bearingCap.position.y = -0.65;

    gGroup.add(gMesh, hub, axle);
    layerGears.add(gGroup);

    // Static bearing housing bolted to bridge girder
    bearingCap.position.set(gs.x, -0.68, gs.z);
    layerGears.add(bearingCap);

    gears.push({ mesh: gGroup, ratio: gs.ratio, phase: gs.phase, id: gs.id });
  }
  registerExplodable(layerGears, new THREE.Vector3(0, -4.8, 0));

  // =========================================================================
  // LAYER 3: Quad Analytical Crank-Slider Reciprocating Piston Banks (Y = -6.7)
  // =========================================================================
  // Mounted directly coaxially above G1 (East), G3 (West), G5 (North), G6 (South)!
  // Exact crank-slider kinematics:
  //   crankpin = (r * cos(alpha), r * sin(alpha))
  //   pistonX  = r * cos(alpha) + sqrt(L^2 - (r * sin(alpha))^2)
  //   rodAngle = -asin((r * sin(alpha)) / L)
  const layerPistons = new THREE.Group();
  layerPistons.name = 'CrankSliderPistons';
  layerPistons.position.set(0, -6.7, 0);
  root.add(layerPistons);

  const CRANK_R = 0.72;
  const ROD_L = 2.65;

  const pistonBankDefs = [
    { name: 'East', x: pitchR(Z0) + pitchR(Z1), z: 0, dirAngle: 0, ratio: -Z0 / Z1, phaseOffset: 0 },
    { name: 'West', x: -(pitchR(Z0) + pitchR(Z3)), z: 0, dirAngle: Math.PI, ratio: -Z0 / Z3, phaseOffset: Math.PI * 0.5 },
    { name: 'North', x: 0, z: -(pitchR(Z0) + pitchR(Z5)), dirAngle: Math.PI * 0.5, ratio: -Z0 / Z5, phaseOffset: Math.PI },
    { name: 'South', x: 0, z: pitchR(Z0) + pitchR(Z6), dirAngle: -Math.PI * 0.5, ratio: -Z0 / Z6, phaseOffset: Math.PI * 1.5 },
  ];

  const pistonAssemblies = [];

  for (const pb of pistonBankDefs) {
    const bank = new THREE.Group();
    bank.position.set(pb.x, 0, pb.z);
    // Rotate bank so local +X points radially outward along the cylinder bore!
    bank.rotation.y = pb.dirAngle;

    // 1) Rotating Crank Disc & Eccentric Crankpin
    const crankPivot = new THREE.Group();
    const crankDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.28, 18), materials.darkIron);
    const crankWeight = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.34, 0.62), materials.brass);
    crankWeight.position.x = -0.35;
    const crankPin = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.56, 10), materials.copper);
    crankPin.position.set(CRANK_R, 0.25, 0);
    crankPivot.add(crankDisc, crankWeight, crankPin);
    bank.add(crankPivot);

    // 2) Connecting Rod (origin at crankpin, extends along local +X by ROD_L to wrist pin)
    const rodGroup = new THREE.Group();
    rodGroup.position.y = 0.28;
    const rodBar = new THREE.Mesh(new THREE.BoxGeometry(ROD_L, 0.16, 0.2), materials.brass);
    rodBar.position.x = ROD_L * 0.5;
    rodBar.castShadow = true;
    const rodBigEnd = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.24, 12), materials.copper);
    const rodSmallEnd = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.24, 12), materials.copper);
    rodSmallEnd.position.x = ROD_L;
    rodGroup.add(rodBar, rodBigEnd, rodSmallEnd);
    bank.add(rodGroup);

    // 3) Reciprocating Piston Head & Crosshead Guide (moves strictly along local +X!)
    const pistonGroup = new THREE.Group();
    pistonGroup.position.y = 0.28;
    const pistonBody = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 1.15, 16), materials.paintedSteel);
    pistonBody.rotation.z = Math.PI * 0.5;
    pistonBody.position.x = 0.55;
    // Twin brass compression rings
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.63, 0.045, 6, 18), materials.brass);
    ring1.rotation.y = Math.PI * 0.5;
    ring1.position.x = 0.82;
    const ring2 = ring1.clone();
    ring2.position.x = 0.52;
    const wristPin = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.45, 8), materials.darkIron);
    pistonGroup.add(pistonBody, ring1, ring2, wristPin);
    bank.add(pistonGroup);

    // 4) Cutaway Glass-and-Copper Cylinder Sleeve Housing (fixed on bank at x = 2.6..4.8)
    const cylCenter = ROD_L + 0.65;
    const cylGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 2.35, 18, 1, true), materials.glassClear);
    cylGlass.rotation.z = Math.PI * 0.5;
    cylGlass.position.set(cylCenter, 0.28, 0);

    const cylFrontFlange = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.13, 8, 18), materials.copper);
    cylFrontFlange.rotation.y = Math.PI * 0.5;
    cylFrontFlange.position.set(cylCenter - 1.15, 0.28, 0);

    const cylHeadCap = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.45, 18), materials.copper);
    cylHeadCap.rotation.z = Math.PI * 0.5;
    cylHeadCap.position.set(cylCenter + 1.25, 0.28, 0);

    // Tie-rods framing the cutaway glass cylinder
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const tie = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.55, 6), materials.darkIron);
      tie.rotation.z = Math.PI * 0.5;
      tie.position.set(cylCenter, 0.28 + Math.sin(a) * 0.86, Math.cos(a) * 0.86);
      bank.add(tie);
    }

    // Twin slide guide rails stabilizing the crosshead
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.09, 0.12), materials.darkIron);
    railTop.position.set(ROD_L - 0.35, 0.28, 0.68);
    const railBot = railTop.clone();
    railBot.position.z = -0.68;

    bank.add(cylGlass, cylFrontFlange, cylHeadCap, railTop, railBot);
    layerPistons.add(bank);

    // Explode each piston bank radially outward as well as downward!
    const radialOut = new THREE.Vector3(Math.cos(pb.dirAngle) * 2.4, 0, -Math.sin(pb.dirAngle) * 2.4);
    registerExplodable(bank, radialOut);

    pistonAssemblies.push({
      crankPivot,
      rodGroup,
      pistonGroup,
      ratio: pb.ratio,
      phaseOffset: pb.phaseOffset,
    });
  }
  registerExplodable(layerPistons, new THREE.Vector3(0, -8.0, 0));

  // =========================================================================
  // LAYER 4: Heavy Spoked Flywheel & Tangent-Locked Pulley Belt Drive (Y = -11.4)
  // =========================================================================
  const layerFlywheel = new THREE.Group();
  layerFlywheel.name = 'FlywheelBeltTransmission';
  layerFlywheel.position.set(0, -11.4, 0);
  root.add(layerFlywheel);

  const R_FLY = 2.05;
  const R_PULLEY = 1.05;
  const BELT_SPAN = 5.4;

  // Build twin symmetric vertical flywheel-and-belt assemblies flanking the engine on +Z and -Z!
  const beltDrives = [];
  for (const sideZ of [4.2, -4.2]) {
    const driveGroup = new THREE.Group();
    driveGroup.position.set(0, 0, sideZ);

    // Frame support stanchions
    const frameBeam = new THREE.Mesh(new THREE.BoxGeometry(BELT_SPAN + 2.4, 0.32, 0.55), materials.darkIron);
    frameBeam.position.set(0, 1.85, 0);
    const leg1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.2, 0.45), materials.darkIron);
    leg1.position.set(-BELT_SPAN * 0.5, 0.85, 0);
    const leg2 = leg1.clone();
    leg2.position.x = BELT_SPAN * 0.5;
    driveGroup.add(frameBeam, leg1, leg2);

    // Heavy Spoked Cast-Iron & Brass-Rimmed Main Flywheel at x = -BELT_SPAN / 2
    const flyPivot = new THREE.Group();
    flyPivot.position.set(-BELT_SPAN * 0.5, 0, 0);
    const flyRim = new THREE.Mesh(new THREE.TorusGeometry(R_FLY - 0.16, 0.26, 12, 32), materials.darkIron);
    const flyBrassBand = new THREE.Mesh(new THREE.TorusGeometry(R_FLY + 0.04, 0.08, 8, 32), materials.brass);
    const flyHub = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.72, 14), materials.brass);
    flyHub.rotation.x = Math.PI * 0.5;
    flyPivot.add(flyRim, flyBrassBand, flyHub);
    for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(R_FLY * 1.85, 0.18, 0.22), materials.bronze);
      spoke.rotation.z = a;
      flyPivot.add(spoke);
    }
    driveGroup.add(flyPivot);

    // Driven Secondary Pulley at x = +BELT_SPAN / 2
    const pulPivot = new THREE.Group();
    pulPivot.position.set(BELT_SPAN * 0.5, 0, 0);
    const pulDrum = new THREE.Mesh(new THREE.CylinderGeometry(R_PULLEY, R_PULLEY, 0.55, 24), materials.copper);
    pulDrum.rotation.x = Math.PI * 0.5;
    const pulFlange1 = new THREE.Mesh(new THREE.TorusGeometry(R_PULLEY + 0.06, 0.06, 6, 24), materials.brass);
    pulFlange1.position.z = 0.26;
    const pulFlange2 = pulFlange1.clone();
    pulFlange2.position.z = -0.26;
    const pulSpoke = new THREE.Mesh(new THREE.BoxGeometry(R_PULLEY * 1.8, 0.15, 0.62), materials.darkIron);
    pulPivot.add(pulDrum, pulFlange1, pulFlange2, pulSpoke);
    driveGroup.add(pulPivot);

    // Exact tangent-locked closed-loop Drive Belt (cloned material so UV scroll is independent!)
    const beltMat = materials.driveBelt.clone();
    beltMat.map = materials.driveBelt.map.clone();
    beltMat.map.needsUpdate = true;
    const { geometry: beltGeo, perimeter } = createPulleyBeltGeometry(
      -BELT_SPAN * 0.5, 0, R_FLY + 0.08,
      BELT_SPAN * 0.5, 0, R_PULLEY + 0.04,
      0.42,
      0.065
    );
    const beltMesh = new THREE.Mesh(beltGeo, beltMat);
    beltMesh.castShadow = true;
    driveGroup.add(beltMesh);

    layerFlywheel.add(driveGroup);
    beltDrives.push({
      flyPivot,
      pulPivot,
      beltMat,
      perimeter,
      dir: sideZ > 0 ? 1 : -1,
    });
  }
  registerExplodable(layerFlywheel, new THREE.Vector3(0, -11.2, 0));

  // =========================================================================
  // LAYER 5: Coaxial Counter-Rotating Lift Turbine & 3 Radial Stabilizer Propellers
  // =========================================================================
  const layerTurbine = new THREE.Group();
  layerTurbine.name = 'CoaxialLiftTurbine';
  layerTurbine.position.set(0, -14.8, 0);
  root.add(layerTurbine);

  // Heavy Riveted Brass & Painted Steel Shroud Nozzle
  const shroudPts = [
    new THREE.Vector2(4.9, 1.5),
    new THREE.Vector2(5.45, 0.8),
    new THREE.Vector2(5.2, -0.8),
    new THREE.Vector2(4.4, -1.8),
    new THREE.Vector2(4.05, -1.75),
    new THREE.Vector2(4.75, -0.6),
    new THREE.Vector2(4.75, 1.2),
  ];
  const shroudGeo = new THREE.LatheGeometry(shroudPts, 32);
  const shroudMesh = new THREE.Mesh(shroudGeo, materials.paintedSteel);
  shroudMesh.castShadow = true;
  shroudMesh.receiveShadow = true;
  layerTurbine.add(shroudMesh);

  const shroudRimTop = new THREE.Mesh(new THREE.TorusGeometry(5.1, 0.22, 10, 36), materials.brass);
  shroudRimTop.rotation.x = Math.PI * 0.5;
  shroudRimTop.position.y = 1.35;
  const shroudRimBot = new THREE.Mesh(new THREE.TorusGeometry(4.28, 0.22, 10, 36), materials.copper);
  shroudRimBot.rotation.x = Math.PI * 0.5;
  shroudRimBot.position.y = -1.72;
  layerTurbine.add(shroudRimTop, shroudRimBot);

  // Downward Glowing Aether Exhaust Nozzle Core
  const exhaustCone = new THREE.Mesh(new THREE.ConeGeometry(1.55, 2.8, 16), materials.aetherCore);
  exhaustCone.rotation.x = Math.PI;
  exhaustCone.position.y = -1.5;
  layerTurbine.add(exhaustCone);

  function buildImpeller(bladeCount, radius, pitchSign, mat) {
    const imp = new THREE.Group();
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.1, 0.62, 16), materials.brass);
    imp.add(hub);
    const bladeGeo = new THREE.BoxGeometry(radius, 0.1, 0.72);
    bladeGeo.translate(radius * 0.5 + 0.65, 0, 0);
    for (let i = 0; i < bladeCount; i++) {
      const holder = new THREE.Group();
      holder.rotation.y = (i / bladeCount) * Math.PI * 2;
      const b = new THREE.Mesh(bladeGeo, mat);
      b.rotation.x = 0.42 * pitchSign; // Pitched aerodynamic turbine blades!
      b.castShadow = true;
      holder.add(b);
      imp.add(holder);
    }
    return imp;
  }

  const impellerUpper = buildImpeller(8, 3.65, 1, materials.brass);
  impellerUpper.position.y = 0.45;
  const impellerLower = buildImpeller(8, 3.45, -1, materials.copper);
  impellerLower.position.y = -0.65;
  layerTurbine.add(impellerUpper, impellerLower);

  // 3 Cantilevered Stabilizer Outrigger Propellers cleanly below the underside rock vault!
  const stabilizerProps = [];
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.45;
    const armGroup = new THREE.Group();
    armGroup.rotation.y = a;

    // Outrigger truss boom angled gently downward so gimballed prop sits completely clear of rock strata
    const boom = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.3, 0.3), materials.darkIron);
    boom.position.set(8.2, 0.6, 0);
    boom.rotation.z = 0.08;
    const brace = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.18, 0.18), materials.bronze);
    brace.position.set(7.8, -0.5, 0);
    brace.rotation.z = 0.28;

    // Gimballed Brass Propeller Pod
    const pod = new THREE.Group();
    pod.position.set(11.8, 0.9, 0);
    const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 1.3, 12), materials.copper);
    const guardRing = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.11, 8, 24), materials.brass);
    guardRing.rotation.x = Math.PI * 0.5;
    guardRing.position.y = -0.7;

    const rotor = buildImpeller(4, 1.5, 1, materials.brass);
    rotor.position.y = -0.7;
    pod.add(nacelle, guardRing, rotor);
    armGroup.add(boom, brace, pod);
    layerTurbine.add(armGroup);
    stabilizerProps.push({ pod, rotor, phase: i * 2.1 });
  }
  registerExplodable(layerTurbine, new THREE.Vector3(0, -14.8, 0));

  // ---- Register Selectable Mechanical Assemblies for Interactive Inspection ----
  if (registerSelectable) {
    registerSelectable({
      id: 'engine-core',
      object: layerCore,
      title: 'Aether Pressure Core & Conduits',
      category: 'UNDERSIDE ENGINE — LAYER 1',
      description:
        'A pressurized copper-and-glass containment chamber refining buoyant cloud-aether. Illuminated conduits route energy pulses radially to the four piston banks, downward to the lift turbine, and upward into the Clock Tower.',
      cameraOffset: new THREE.Vector3(9, -3, 11),
      targetOffset: new THREE.Vector3(0, -0.5, 0),
      getSpecs: (state) => [
        { label: 'Core Pressure', value: `${(4.2 + state.engineSpeed * 3.8).toFixed(1)} Bar` },
        { label: 'Conduit Velocity', value: `${(state.engineSpeed * 6.4).toFixed(1)} m/s` },
        { label: 'Active Conduits', value: '4 Radial + 1 Central Tower' },
      ],
    });

    registerSelectable({
      id: 'engine-gears',
      object: layerGears,
      title: 'Primary Involute Spur Gear Train',
      category: 'UNDERSIDE ENGINE — LAYER 2',
      description:
        'Seven precision-meshed brass, copper, and bronze spur gears sharing module 0.28. Every external gear pair counter-rotates with exact inverse tooth-count angular velocity ratios.',
      cameraOffset: new THREE.Vector3(11, -5.5, 13),
      targetOffset: new THREE.Vector3(0, 0, 0),
      getSpecs: (state) => {
        const sunRpm = state.engineSpeed * 14.3;
        return [
          { label: 'Sun Gear (24T)', value: `${sunRpm.toFixed(1)} RPM` },
          { label: 'East / N / S (16T)', value: `-${(sunRpm * 24 / 16).toFixed(1)} RPM` },
          { label: 'West Gear (18T)', value: `-${(sunRpm * 24 / 18).toFixed(1)} RPM` },
          { label: 'Outer Pinions (12T)', value: `+${(sunRpm * 24 / 12).toFixed(1)} RPM` },
        ];
      },
    });

    registerSelectable({
      id: 'engine-pistons',
      object: layerPistons,
      title: 'Quad Crank-Slider Piston Banks',
      category: 'UNDERSIDE ENGINE — LAYER 3',
      description:
        'Four radially opposed brass-and-glass reciprocating cylinders driven directly by eccentric crankshafts. Each connecting rod and crosshead follows exact analytical crank-slider kinematics.',
      cameraOffset: new THREE.Vector3(12, -2.5, 12),
      targetOffset: new THREE.Vector3(2.5, 0, 0),
      getSpecs: (state) => [
        { label: 'Crank Throw (r)', value: '0.72 m' },
        { label: 'Con-Rod Length (L)', value: '2.65 m (L/r = 3.68)' },
        { label: 'Cycle Cadence', value: `${(state.engineSpeed * 21.5).toFixed(1)} strokes/min` },
      ],
    });

    registerSelectable({
      id: 'engine-turbine',
      object: layerTurbine,
      title: 'Coaxial Lift Turbine & Stabilizers',
      category: 'UNDERSIDE ENGINE — LAYER 5',
      description:
        'A shrouded coaxial pair of counter-rotating 8-blade brass and copper impellers cancelling rotational torque while generating continuous buoyant lift, trimmed by three perimeter gimbal propellers.',
      cameraOffset: new THREE.Vector3(11, -5, 12),
      targetOffset: new THREE.Vector3(0, 0, 0),
      getSpecs: (state) => [
        { label: 'Upper Impeller', value: `+${(state.engineSpeed * 42).toFixed(0)} RPM` },
        { label: 'Lower Impeller', value: `-${(state.engineSpeed * 49).toFixed(0)} RPM` },
        { label: 'Outrigger Props', value: '3 Gimbal Stabilizers' },
      ],
    });
  }

  // ---- Simulation State (Frame-Rate Independent Integration) ----
  let sunAngle = 0;
  let flyAngle = 0;
  let currentExplode = 0;

  function update(dt, timeSec, state) {
    const speed = state.engineSpeed;

    // 1) Smooth Zero-Drift Exploded Assembly Interpolation
    const targetExplode = state.explodeAmount;
    currentExplode += (targetExplode - currentExplode) * Math.min(1, dt * 6.0);
    // Smooth ease-in-out curve for luxury mechanical feel
    const e = currentExplode * currentExplode * (3 - 2 * currentExplode);
    for (const item of explodableAssemblies) {
      item.object.position.copy(item.basePos).addScaledVector(item.explodeOffset, e);
    }

    // 2) Integrate Sun Drive Shaft Angle
    const omegaSun = 1.5 * speed; // rad/s at 1.0x speed
    sunAngle += omegaSun * dt;
    mainDriveShaft.rotation.y = sunAngle;

    // 3) Update All 7 Meshing Spur Gears (Exact Tooth Ratios & Opposite External Directions!)
    for (const g of gears) {
      g.mesh.rotation.y = sunAngle * g.ratio + g.phase;
    }

    // 4) Update Quad Crank-Slider Piston Banks with Exact Analytical Kinematics!
    for (const pa of pistonAssemblies) {
      const alpha = sunAngle * pa.ratio + pa.phaseOffset;
      // Rotate crank disc around Y so pin (CRANK_R, 0) moves to (CRANK_R * cos(alpha), -CRANK_R * sin(alpha)) in XZ
      pa.crankPivot.rotation.y = alpha;

      // Exact planar coordinates in the bank's XZ plane (local +X is cylinder axis, local Z is transverse)
      const pinX = CRANK_R * Math.cos(alpha);
      const pinZ = -CRANK_R * Math.sin(alpha);

      // Analytical piston wrist-pin position along +X: x = r*cos + sqrt(L^2 - (r*sin)^2)
      const pistonX = pinX + Math.sqrt(Math.max(0.01, ROD_L * ROD_L - pinZ * pinZ));
      pa.pistonGroup.position.x = pistonX;

      // Analytical connecting rod origin at crankpin & exact angle toward (pistonX, 0)
      pa.rodGroup.position.x = pinX;
      pa.rodGroup.position.z = pinZ;
      // Angle around Y so local +X points from (pinX, pinZ) to (pistonX, 0)
      pa.rodGroup.rotation.y = Math.atan2(pinZ, pistonX - pinX);
    }

    // 5) Update Flywheels, Secondary Pulleys & Tangent-Locked Scrolling Drive Belts!
    const omegaFly = 2.1 * speed;
    flyAngle += omegaFly * dt;
    const pulleyRatio = R_FLY / R_PULLEY; // Same direction, inversely proportional to radius!
    const linearVel = omegaFly * (R_FLY + 0.08);
    for (const bd of beltDrives) {
      bd.flyPivot.rotation.z = flyAngle * bd.dir;
      bd.pulPivot.rotation.z = flyAngle * pulleyRatio * bd.dir;
      // Scroll belt texture UV strictly synchronized to linear belt speed / perimeter * repeat(8)
      const uvDelta = (linearVel * dt / bd.perimeter) * 8.0 * bd.dir;
      bd.beltMat.map.offset.x = (bd.beltMat.map.offset.x - uvDelta) % 1;
    }

    // 6) Coaxial Counter-Rotating Lift Impellers & Gimballed Outrigger Stabilizer Propellers
    impellerUpper.rotation.y += dt * 4.4 * speed;
    impellerLower.rotation.y -= dt * 5.1 * speed;
    exhaustCone.scale.setScalar(0.92 + Math.sin(timeSec * 6.0) * 0.08 * Math.min(1.5, speed + 0.2));

    for (const sp of stabilizerProps) {
      sp.rotor.rotation.y += dt * (6.5 * speed + 0.6);
      // Subtle aerodynamic stabilizing gimbal trim reacting to wind
      sp.pod.rotation.z = Math.sin(timeSec * 1.1 + sp.phase) * 0.14 * (0.4 + state.windStrength * 0.5);
    }

    // 7) Flowing Energy Pulses along the Copper/Glass Conduits
    const pulseSpeed = 0.22 + speed * 0.45;
    for (const ep of energyPulses) {
      ep.t = (ep.t + dt * pulseSpeed) % 1;
      ep.curve.getPointAt(ep.t, ep.mesh.position);
      const s = 0.7 + Math.sin(ep.t * Math.PI) * 0.55;
      ep.mesh.scale.setScalar(s);
    }

    // Modulate underside lighting slightly with engine throttle
    coreGlowLight.intensity = 18 + speed * 14 + Math.sin(timeSec * 3.5) * 3;
    furnaceLight.intensity = 12 + speed * 10;
  }

  return {
    group: root,
    getExplodeProgress: () => currentExplode,
    update,
  };
}

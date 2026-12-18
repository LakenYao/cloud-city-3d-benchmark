import * as THREE from 'three';
import {
  createGearGeometry,
  createRingGearGeometry,
  createPulleyGeometry,
  createBeltLoopGeometry,
  createSpringGeometry,
  createPropBladeGeometry,
  createRivetRing,
  createPipeAlongPoints
} from '../geometry/primitives.js';

/**
 * Computes exact meshing tooth phase in XZ plane when rotating around Y (right-hand rule).
 * Note: Three.js rotation.y = +phi rotates local +X toward -Z, so polar angle theta = -phi.
 */
function meshPhase(teethA, phaseA, teethB, lineAngleXZ) {
  // Angle in XZ plane from A center to B center: theta_line = atan2(dz, dx)
  // Align a tooth of A with a valley of B at theta_line
  const thetaA = -phaseA;
  const relA = thetaA - lineAngleXZ;
  // Tooth spacing of A is 2*PI/teethA; B must have a valley at lineAngleXZ + PI
  const teethPassedA = relA / ((Math.PI * 2) / teethA);
  const valleyAngleB = lineAngleXZ + Math.PI + (teethPassedA + 0.5) * ((Math.PI * 2) / teethB);
  return -valleyAngleB;
}

export function buildMechanicalEngine({ materials, selectables }) {
  const root = new THREE.Group();
  root.name = 'AetherialPerpetualEngine';

  // Exploded-view layer registry (ZERO cumulative drift: always baseY + explode * deltaY)
  const layers = [];
  const registerLayer = (name, explodeDeltaY, explodeRadial = 0) => {
    const g = new THREE.Group();
    g.name = name;
    root.add(g);
    layers.push({ group: g, baseY: 0, deltaY: explodeDeltaY, explodeRadial });
    return g;
  };

  const layerFrame = registerLayer('Layer0_FrameAndCore', 0.0);
  const layerGears = registerLayer('Layer1_GearTrain', -5.8);
  const layerPistons = registerLayer('Layer2_CrankSliderPistons', -11.8);
  const layerTurbine = registerLayer('Layer3_LiftTurbineAndSuspension', -17.8);

  // Shared vertical master drive shaft (scales slightly during explode to stay visually linked)
  const masterShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.68, 17.5, 16),
    materials.polishedSteel
  );
  masterShaft.position.y = -8.6;
  root.add(masterShaft);

  // =========================================================================
  // LAYER 0 — STRUCTURAL CHASSIS, PRESSURE CHAMBER & ENERGY CONDUITS
  // =========================================================================
  const chassisRing = new THREE.Mesh(
    new THREE.TorusGeometry(11.6, 0.68, 10, 8),
    materials.darkIron
  );
  chassisRing.rotation.x = Math.PI / 2;
  chassisRing.position.y = -3.8;
  chassisRing.castShadow = true;
  layerFrame.add(chassisRing);
  layerFrame.add(createRivetRing(11.6, 24, -3.12, 0.16, materials.brass));

  // Secondary inner bearing ring
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(6.2, 0.42, 10, 24),
    materials.brass
  );
  innerRing.rotation.x = Math.PI / 2;
  innerRing.position.y = -4.8;
  layerFrame.add(innerRing);

  // 8 Curved Iron Buttress Struts anchoring chassis into rock ceiling
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const pts = [
      new THREE.Vector3(Math.cos(a) * 14.2, -1.8, Math.sin(a) * 14.2),
      new THREE.Vector3(Math.cos(a) * 11.4, -3.9, Math.sin(a) * 11.4),
      new THREE.Vector3(Math.cos(a) * 6.0, -5.0, Math.sin(a) * 6.0)
    ];
    layerFrame.add(createPipeAlongPoints(pts, 0.28, materials.darkIron, materials.brass, 16));
  }

  // Central Glowing Aether Pressure Chamber (between y = -4.8 and y = -10.5)
  const boilerTop = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.65, 1.1, 16), materials.copper);
  boilerTop.position.y = -4.85;
  layerFrame.add(boilerTop);
  layerFrame.add(createRivetRing(3.55, 16, -5.25, 0.1, materials.brassBright));

  const boilerGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(2.65, 2.65, 3.2, 20),
    materials.aetherGlass
  );
  boilerGlass.position.y = -8.9;
  layerFrame.add(boilerGlass);

  const aetherCoreHelix = new THREE.Group();
  aetherCoreHelix.position.y = -8.9;
  const innerPlasma = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.1, 2.9, 14),
    materials.aetherCore
  );
  aetherCoreHelix.add(innerPlasma);
  const coilGeo = createSpringGeometry(1.85, 2.7, 3, 0.16);
  const coilMesh = new THREE.Mesh(coilGeo, materials.brassBright);
  aetherCoreHelix.add(coilMesh);
  layerFrame.add(aetherCoreHelix);

  // Outer brass cage bars around pressure chamber
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.4, 8), materials.brass);
    bar.position.set(Math.cos(a) * 2.82, -8.9, Math.sin(a) * 2.82);
    layerFrame.add(bar);
  }

  // 4 Sweeping Copper Energy Conduits delivering pressure into the island underside
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const pts = [
      new THREE.Vector3(Math.cos(a) * 3.1, -5.0, Math.sin(a) * 3.1),
      new THREE.Vector3(Math.cos(a) * 7.8, -5.1, Math.sin(a) * 7.8),
      new THREE.Vector3(Math.cos(a) * 12.6, -4.1, Math.sin(a) * 12.6),
      new THREE.Vector3(Math.cos(a) * 15.8, -1.6, Math.sin(a) * 15.8)
    ];
    layerFrame.add(createPipeAlongPoints(pts, 0.34, materials.copper, materials.brass, 22));
  }

  // =========================================================================
  // LAYER 1 — MATHEMATICALLY EXACT SPUR GEAR TRANSMISSION TRAIN + BELT DRIVE
  // =========================================================================
  const MOD = 0.42;
  const gearY = -6.75;
  const gears = [];

  function addGear({ id, teeth, x, z, material, spokeCount = 5, parent = null, ratio, phase, y = gearY, thick = 0.68 }) {
    const { geometry, pitchRadius } = createGearGeometry({
      teeth,
      module: MOD,
      thickness: thick,
      boreRadius: 0.48,
      spokeCount
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    (parent || layerGears).add(mesh);

    // Hub boss collar & stub shaft
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, thick + 0.42, 12), materials.darkIron);
    hub.position.set(x, y, z);
    (parent || layerGears).add(hub);

    const gEntry = { id, mesh, teeth, x, z, pitchRadius, ratio, phase };
    gears.push(gEntry);
    return gEntry;
  }

  // Master Central Sun Drive Gear G0 (24 teeth, Rp = 5.04)
  const g0 = addGear({
    id: 'G0',
    teeth: 24,
    x: 0,
    z: 0,
    material: materials.brass,
    spokeCount: 6,
    ratio: 1.0,
    phase: 0.0,
    thick: 0.78
  });

  // Helper to mesh a new gear B onto existing gear A at exact center distance (RpA + RpB)
  function addMeshedGear(id, parentGear, teethB, angleXZ, material, spokeCount = 5, thick = 0.64) {
    const rpB = (MOD * teethB) / 2;
    const dist = parentGear.pitchRadius + rpB;
    const bx = parentGear.x + Math.cos(angleXZ) * dist;
    const bz = parentGear.z + Math.sin(angleXZ) * dist;
    const ratioB = -parentGear.ratio * (parentGear.teeth / teethB);
    const phaseB = meshPhase(parentGear.teeth, parentGear.phase, teethB, angleXZ);

    // Vertical bearing shaft ascending to chassis ring
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 3.6, 10), materials.polishedSteel);
    shaft.position.set(bx, gearY + 1.6, bz);
    layerGears.add(shaft);

    return addGear({ id, teeth: teethB, x: bx, z: bz, material, spokeCount, ratio: ratioB, phase: phaseB, thick });
  }

  const g1 = addMeshedGear('G1', g0, 16, 0.0, materials.copper, 5);
  const g2 = addMeshedGear('G2', g1, 12, 1.18, materials.brassBright, 4);
  const g3 = addMeshedGear('G3', g0, 20, 2.32, materials.agedBronze, 6);
  const g4 = addMeshedGear('G4', g0, 14, 3.92, materials.copper, 4);
  const g5 = addMeshedGear('G5', g0, 18, 5.25, materials.brassBright, 5);

  // Outer Decorative Stationary Ring Gear Shroud framing the gearset
  const ringData = createRingGearGeometry({ teeth: 42, module: 0.36, thickness: 0.55, wallThickness: 0.9 });
  const ringGear = new THREE.Mesh(ringData.geometry, materials.darkIron);
  ringGear.position.y = gearY - 1.15;
  layerGears.add(ringGear);

  // Belt Pulley Drive attached coaxial to G5 -> Outboard Auxiliary Generator Pulley
  const pulleyR = 1.95;
  const pAY = gearY - 1.05;
  const pA = new THREE.Vector3(g5.x, pAY, g5.z);
  const outAngle = 5.25 + 0.55;
  const pB = new THREE.Vector3(g5.x + Math.cos(outAngle) * 6.4, pAY, g5.z + Math.sin(outAngle) * 6.4);

  const pulleyGeo = createPulleyGeometry(pulleyR, 0.72);
  const pulleyA = new THREE.Mesh(pulleyGeo, materials.brass);
  pulleyA.position.copy(pA);
  layerGears.add(pulleyA);

  const pulleyB = new THREE.Mesh(pulleyGeo, materials.brass);
  pulleyB.position.copy(pB);
  layerGears.add(pulleyB);

  const auxShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 4.2, 10), materials.darkIron);
  auxShaft.position.set(pB.x, pB.y + 1.8, pB.z);
  layerGears.add(auxShaft);

  const beltGeo = createBeltLoopGeometry(pA, pulleyR - 0.14, pB, pulleyR - 0.14, 0.42, 0.1);
  const beltMesh = new THREE.Mesh(beltGeo, materials.belt);
  layerGears.add(beltMesh);

  // Heavy Spoked Cast-Iron & Brass Flywheel mounted on G4 drop shaft
  const flywheelPivot = new THREE.Group();
  flywheelPivot.position.set(g4.x, -9.2, g4.z);
  const fwRim = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.38, 12, 32), materials.darkIron);
  fwRim.rotation.x = Math.PI / 2;
  const fwTrim = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.12, 8, 32), materials.brassBright);
  fwTrim.rotation.x = Math.PI / 2;
  fwTrim.position.y = -0.35;
  flywheelPivot.add(fwRim, fwTrim);
  for (let s = 0; s < 6; s++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 5.1), materials.brass);
    spoke.rotation.y = (s / 6) * Math.PI;
    flywheelPivot.add(spoke);
  }
  const fwShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 3.1, 10), materials.polishedSteel);
  fwShaft.position.y = 1.25;
  flywheelPivot.add(fwShaft);
  layerGears.add(flywheelPivot);

  // =========================================================================
  // LAYER 2 — 4 ANALYTICAL CRANK-SLIDER RECIPROCATING PISTON BANKS
  // =========================================================================
  const crankY = -11.45;
  const CRANK_R = 1.22;
  const ROD_L = 3.65;

  const crankRing = new THREE.Group();
  crankRing.position.y = crankY;
  const crankPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.58, 16), materials.darkIron);
  const crankPin = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.1, 12), materials.brassBright);
  crankPin.position.set(CRANK_R, 0, 0);
  crankRing.add(crankPlate, crankPin);
  layerPistons.add(crankRing);

  const pistonBanks = [];
  const rodGeo = new THREE.BoxGeometry(ROD_L, 0.28, 0.36);
  for (let i = 0; i < 4; i++) {
    const bankAngle = (i * Math.PI) / 2;
    const bank = new THREE.Group();
    bank.position.y = crankY;
    bank.rotation.y = bankAngle;

    // Stationary cylinder sleeve (radial along +X)
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 3.8, 16), materials.copper);
    cyl.rotation.z = Math.PI / 2;
    cyl.position.x = 5.45;
    cyl.castShadow = true;
    bank.add(cyl);

    // Brass cylinder cooling ribs
    [4.2, 4.9, 5.6, 6.3, 7.0].forEach((rx) => {
      const fin = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.09, 6, 18), materials.brass);
      fin.rotation.y = Math.PI / 2;
      fin.position.x = rx;
      bank.add(fin);
    });

    // End cap valve dome
    const cap = new THREE.Mesh(new THREE.SphereGeometry(1.05, 14, 10), materials.darkIron);
    cap.position.x = 7.35;
    bank.add(cap);

    // Reciprocating piston head inside sleeve
    const pistonHead = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 1.25, 14), materials.polishedSteel);
    pistonHead.rotation.z = Math.PI / 2;
    pistonHead.position.x = 4.6;
    bank.add(pistonHead);

    // Articulated Connecting Rod
    const rod = new THREE.Mesh(rodGeo, materials.brassBright);
    bank.add(rod);

    // Wrist pin boss
    const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.65, 10), materials.darkIron);
    pistonHead.add(wrist);

    layerPistons.add(bank);
    pistonBanks.push({ bankAngle, pistonHead, rod });
  }

  // Structural brace collar supporting piston cylinders
  const pistonBrace = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.34, 10, 28), materials.darkIron);
  pistonBrace.rotation.x = Math.PI / 2;
  pistonBrace.position.y = crankY - 1.25;
  layerPistons.add(pistonBrace);

  // =========================================================================
  // LAYER 3 — SHROUDED VENTURI LIFT TURBINE, COUNTER-ROTATING PROPS & SPRINGS
  // =========================================================================
  const turbY = -16.8;
  const shroudPts = [
    new THREE.Vector2(5.2, 1.8),
    new THREE.Vector2(4.45, 0.7),
    new THREE.Vector2(4.35, -0.7),
    new THREE.Vector2(5.4, -1.8),
    new THREE.Vector2(5.95, -1.8),
    new THREE.Vector2(4.95, -0.7),
    new THREE.Vector2(5.05, 0.7),
    new THREE.Vector2(5.7, 1.8)
  ];
  const shroud = new THREE.Mesh(new THREE.LatheGeometry(shroudPts, 32), materials.agedBronze);
  shroud.position.y = turbY;
  shroud.castShadow = true;
  shroud.receiveShadow = true;
  layerTurbine.add(shroud);

  layerTurbine.add(createRivetRing(5.4, 24, turbY + 1.5, 0.12, materials.brassBright));
  layerTurbine.add(createRivetRing(5.6, 24, turbY - 1.5, 0.12, materials.brassBright));

  // Glowing lower thruster ring
  const thrusterGlow = new THREE.Mesh(
    new THREE.TorusGeometry(4.2, 0.24, 10, 32),
    materials.aetherCore
  );
  thrusterGlow.rotation.x = Math.PI / 2;
  thrusterGlow.position.y = turbY - 1.25;
  layerTurbine.add(thrusterGlow);

  // Dual counter-rotating helical turbine fans inside Venturi shroud
  const bladeGeo = createPropBladeGeometry(3.8, 1.1, 0.58);
  const turbineUpper = new THREE.Group();
  turbineUpper.position.y = turbY + 0.55;
  const turbineLower = new THREE.Group();
  turbineLower.position.y = turbY - 0.55;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const bU = new THREE.Mesh(bladeGeo, materials.brassBright);
    bU.rotation.y = a;
    turbineUpper.add(bU);
    const bL = new THREE.Mesh(bladeGeo, materials.copper);
    bL.rotation.y = a;
    bL.scale.z = -1; // Opposite pitch for counter-rotation thrust!
    turbineLower.add(bL);
  }
  layerTurbine.add(turbineUpper, turbineLower);

  // 4 Outboard Vectored Lift Propellers on Hydraulic Coil-Spring Suspension Arms
  const outProps = [];
  const outBladeGeo = createPropBladeGeometry(2.6, 0.65, 0.45);
  const springGeo = createSpringGeometry(0.42, 2.2, 6, 0.08);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const arm = new THREE.Group();
    arm.position.y = turbY + 0.6;
    arm.rotation.y = a;

    // Outrigger steel boom
    const boom = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.45, 0.65), materials.darkIron);
    boom.position.set(8.2, 0.4, 0);
    arm.add(boom);

    // Coil-spring shock suspension
    const spring = new THREE.Mesh(springGeo, materials.brass);
    spring.position.set(6.4, 1.6, 0);
    arm.add(spring);

    // Vectored propeller ring shroud & rotor
    const pPod = new THREE.Group();
    pPod.position.set(11.8, 0.0, 0);
    const pRing = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.22, 8, 24), materials.copper);
    pRing.rotation.x = Math.PI / 2;
    pPod.add(pRing);

    const pRotor = new THREE.Group();
    const pHub = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.9, 10), materials.brass);
    pRotor.add(pHub);
    for (let b = 0; b < 4; b++) {
      const bl = new THREE.Mesh(outBladeGeo, materials.brassBright);
      bl.rotation.y = (b / 4) * Math.PI * 2;
      pRotor.add(bl);
    }
    pPod.add(pRotor);
    arm.add(pPod);

    layerTurbine.add(arm);
    outProps.push({ pRotor, dir: i % 2 === 0 ? 1 : -1 });
  }

  // Register clickable engine assemblies for interactive inspection
  selectables.register({
    id: 'engine-core',
    object: layerFrame,
    title: 'Aetherial Pressure Core',
    category: 'Mechanical Heart',
    description:
      'Pressurized turquoise aether circulates through helical brass coils, feeding steam-light pressure up four copper conduits into the city above.',
    specs: {
      Output: 'Continuous Lift Drive',
      Conduits: '4 Radial Copper Mains',
      Frame: 'Octagonal Forged Iron'
    },
    focusOffset: new THREE.Vector3(16, -3, 18),
    focusTargetOffset: new THREE.Vector3(0, -7.5, 0),
    isMechanical: true
  });

  selectables.register({
    id: 'engine-gears',
    object: layerGears,
    title: 'Involute Spur Gear Train',
    category: 'Transmission Assembly',
    description:
      'A 6-gear meshing transmission (module 0.42) driving the spoked flywheel and leather belt generator. Neighboring gears counter-rotate at exact tooth-count ratios.',
    specs: {
      'Drive / Ratios': '24T : 16T : 12T : 20T : 14T : 18T',
      Module: '0.42 m',
      Belt: 'Dual Grooved Pulleys'
    },
    focusOffset: new THREE.Vector3(17, -4, 17),
    focusTargetOffset: new THREE.Vector3(0, -6.8, 0),
    isMechanical: true
  });

  selectables.register({
    id: 'engine-pistons',
    object: layerPistons,
    title: 'Radial Crank-Slider Pistons',
    category: 'Kinematics Assembly',
    description:
      'Four radial reciprocating cylinders driven by exact analytical crank-slider kinematics from the shared central eccentric journal.',
    specs: {
      'Crank Radius r': '1.22 m',
      'Rod Length L': '3.65 m (L/r = 2.99)',
      Cylinders: '4 Copper Finned Banks'
    },
    focusOffset: new THREE.Vector3(15, -4, 16),
    focusTargetOffset: new THREE.Vector3(0, -11.5, 0),
    isMechanical: true
  });

  selectables.register({
    id: 'engine-turbine',
    object: layerTurbine,
    title: 'Venturi Lift Turbine Array',
    category: 'Propulsion Assembly',
    description:
      'Dual counter-rotating 8-blade helical fans nestled in an aged-bronze Venturi shroud, flanked by four coil-spring suspended lift rotors.',
    specs: {
      Turbine: 'Counter-Rotating 8+8',
      Outriggers: '4 Coil-Spring Rotors',
      Shroud: 'Verdigris Bronze'
    },
    focusOffset: new THREE.Vector3(19, -5, 19),
    focusTargetOffset: new THREE.Vector3(0, -16.8, 0),
    isMechanical: true
  });

  function update(elapsed, _dt, { engineAngle, explodeAmount, chimePulse }) {
    // 1. Exploded-view layer separation (strictly functional from baseY: zero drift!)
    for (let i = 0; i < layers.length; i++) {
      const l = layers[i];
      l.group.position.y = l.baseY + l.deltaY * explodeAmount;
    }
    masterShaft.scale.y = 1 + explodeAmount * 1.15;
    masterShaft.position.y = -8.6 - explodeAmount * 9.0;

    // 2. Exact meshing gear rotation from shared master angle
    for (let i = 0; i < gears.length; i++) {
      const g = gears[i];
      g.mesh.rotation.y = engineAngle * g.ratio + g.phase;
    }

    // Pulleys & UV belt scroll synchronized to G5 surface speed
    const g5Angle = engineAngle * g5.ratio;
    pulleyA.rotation.y = g5Angle;
    pulleyB.rotation.y = g5Angle;
    if (materials.belt.map) {
      // Belt texture wraps along X proportional to pulley circumference * angle
      materials.belt.map.offset.x = -(g5Angle * pulleyR) / (Math.PI * 2 * pulleyR);
    }

    // Flywheel rotates coaxially with G4
    flywheelPivot.rotation.y = engineAngle * g4.ratio;

    // 3. Exact analytical crank-slider kinematics for all 4 radial cylinders
    crankRing.rotation.y = -engineAngle;
    pistonBanks.forEach(({ bankAngle, pistonHead, rod }) => {
      // Shared crank pin angle expressed in cylinder local XZ frame
      const theta = engineAngle - bankAngle;
      const pX = CRANK_R * Math.cos(theta);
      const pZ = CRANK_R * Math.sin(theta);
      const underRoot = Math.max(0.01, ROD_L * ROD_L - pZ * pZ);
      const s = pX + Math.sqrt(underRoot);

      pistonHead.position.set(s, 0, 0);
      rod.position.set((pX + s) * 0.5, 0, pZ * 0.5);
      // Connecting rod angle around Y connecting (pX, pZ) -> (s, 0)
      rod.rotation.y = -Math.atan2(-pZ, s - pX);
    });

    // 4. Inner Aether Helix & Counter-Rotating Turbines
    aetherCoreHelix.rotation.y = engineAngle * 0.9;
    const pulseScale = 1 + Math.sin(elapsed * 4.2) * 0.05 + chimePulse * 0.14;
    innerPlasma.scale.set(pulseScale, 1, pulseScale);

    turbineUpper.rotation.y = engineAngle * 2.1;
    turbineLower.rotation.y = -engineAngle * 2.45;
    outProps.forEach(({ pRotor, dir }) => {
      pRotor.rotation.y = engineAngle * 3.1 * dir;
    });
  }

  return { group: root, update, layers };
}

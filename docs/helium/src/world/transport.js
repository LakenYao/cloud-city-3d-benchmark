import * as THREE from 'three';
import { getTerrainY, WATER_LEVEL } from '../geometry/terrainHeight.js';
import { createArchGeometry } from '../geometry/primitives.js';

export function buildTransport({ materials, selectables }) {
  const group = new THREE.Group();
  group.name = 'TransportationNetwork';

  // =========================================================================
  // 1. ARCHED STONE BRIDGE across the South-West river chute
  // =========================================================================
  const bridge = new THREE.Group();
  bridge.name = 'PondStoneBridge';
  bridge.position.set(-10.0, WATER_LEVEL + 0.15, 3.2);
  bridge.rotation.y = 0.28;
  const bArch = new THREE.Mesh(createArchGeometry(6.8, 2.6, 2.1, 2.6), materials.stone);
  bArch.position.y = -0.35;
  bArch.rotation.y = Math.PI / 2;
  bArch.castShadow = true;
  bArch.receiveShadow = true;
  bridge.add(bArch);

  // Parapet walls & brass bridge lamps
  [-1.2, 1.2].forEach((sz) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.52, 0.26), materials.stone);
    wall.position.set(0, 2.45, sz);
    bridge.add(wall);
    [-2.4, 2.4].forEach((bx) => {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), materials.lanternGlow);
      lamp.position.set(bx, 3.05, sz);
      bridge.add(lamp);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.5, 6), materials.darkIron);
      post.position.set(bx, 2.75, sz);
      bridge.add(post);
    });
  });
  group.add(bridge);

  // =========================================================================
  // 2. EAST AIRSHIP DOCKING PIER & MOORING MAST
  // =========================================================================
  const dock = new THREE.Group();
  dock.name = 'EastAirshipDock';
  const dBaseY = getTerrainY(24.0, 4.8);
  dock.position.set(24.8, dBaseY + 0.4, 4.8);
  dock.rotation.y = -0.22;

  const pierDeck = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.55, 4.4), materials.wood);
  pierDeck.position.set(4.6, 0, 0);
  pierDeck.castShadow = true;
  pierDeck.receiveShadow = true;
  dock.add(pierDeck);

  // Cantilevered steel truss struts anchoring pier back into cliff
  [-1.8, 1.8].forEach((sz) => {
    const brace = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.35, 0.35), materials.darkIron);
    brace.position.set(3.4, -2.1, sz);
    brace.rotation.z = 0.44;
    dock.add(brace);
  });

  // Mooring mast tower with beacon
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.65, 9.2, 8), materials.brass);
  mast.position.set(9.4, 4.8, 0);
  mast.castShadow = true;
  dock.add(mast);
  const mastBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 12), materials.lanternGlow);
  mastBeacon.position.set(9.4, 9.7, 0);
  dock.add(mastBeacon);

  // Pier side lanterns
  for (let x = 1.2; x <= 9.2; x += 2.6) {
    [-1.95, 1.95].forEach((sz) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.5, 6), materials.darkIron);
      p.position.set(x, 0.9, sz);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), materials.lanternGlow);
      b.position.set(x, 1.75, sz);
      dock.add(p, b);
    });
  }
  group.add(dock);

  // =========================================================================
  // 3. THREE SCULPTED FLYING AIRSHIPS on smooth 3D Catmull-Rom flight loops
  // =========================================================================
  function createAirship(scale = 1.0, fabricMat, trimMat) {
    const ship = new THREE.Group();
    ship.scale.setScalar(scale);

    // Sculpted balloon envelope (LatheGeometry along +Y, then rotated to align with +Z forward)
    const pts = [];
    const segs = 20;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const z = (t - 0.5) * 9.6;
      const r = Math.sin(Math.pow(t, 0.78) * Math.PI) * 2.15;
      pts.push(new THREE.Vector2(Math.max(0.04, r), z));
    }
    const hullGeo = new THREE.LatheGeometry(pts, 20);
    hullGeo.rotateX(Math.PI / 2);
    const hull = new THREE.Mesh(hullGeo, fabricMat);
    hull.position.y = 2.6;
    hull.castShadow = true;
    ship.add(hull);

    // Decorative brass meridian straps around envelope
    [-2.4, 0, 2.2].forEach((bz) => {
      const rad = bz === 0 ? 2.16 : 1.72;
      const strap = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.08, 8, 22), trimMat);
      strap.position.set(0, 2.6, bz);
      ship.add(strap);
    });

    // Nose cone finial
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.9, 8), trimMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 2.6, 5.15);
    ship.add(nose);

    // Tail cruciform rudder fins
    const finGeo = new THREE.BoxGeometry(2.8, 0.1, 1.8);
    const finH = new THREE.Mesh(finGeo, trimMat);
    finH.position.set(0, 2.6, -3.9);
    const finV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.7, 1.8), trimMat);
    finV.position.set(0, 2.6, -3.9);
    ship.add(finH, finV);

    // Wooden gondola cabin slung beneath envelope
    const gondola = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.05, 3.8), materials.wood);
    gondola.position.set(0, -0.35, 0.1);
    gondola.castShadow = true;
    ship.add(gondola);

    // Glowing portholes along cabin
    [-0.95, 0, 0.95].forEach((pz) => {
      [-0.78, 0.78].forEach((px) => {
        const win = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), materials.windowGlow);
        win.position.set(px, -0.22, pz);
        ship.add(win);
      });
    });

    // Rigging cables joining cabin -> envelope
    [[-0.7, -1.4], [0.7, -1.4], [-0.7, 1.5], [0.7, 1.5]].forEach(([rx, rz]) => {
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.4, 5), materials.darkIron);
      cable.position.set(rx, 0.9, rz);
      ship.add(cable);
    });

    // Rear spinning brass pusher propeller
    const prop = new THREE.Group();
    prop.position.set(0, -0.25, -2.05);
    for (let b = 0; b < 4; b++) {
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.65, 0.06), materials.brassBright);
      bl.rotation.z = (b / 4) * Math.PI * 2;
      prop.add(bl);
    }
    ship.add(prop);

    // Forward headlamp glow
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), materials.lanternGlow);
    lamp.position.set(0, -0.3, 2.08);
    ship.add(lamp);

    return { ship, prop };
  }

  const airshipConfigs = [
    {
      name: 'Royal Mail Brig "Helios"',
      scale: 1.08,
      fabric: materials.fabricCream,
      trim: materials.copper,
      speed: 0.036,
      offset: 0.08,
      path: [
        [44, 15, 18], [32, 19, -14], [4, 24, -40], [-36, 17, -26],
        [-44, 12, 8], [-22, 14, 38], [22, 11, 34]
      ]
    },
    {
      name: 'Aether Courier "Zephyrine"',
      scale: 0.78,
      fabric: materials.fabricBurgundy,
      trim: materials.brass,
      speed: 0.052,
      offset: 0.44,
      path: [
        [-30, 26, -12], [6, 30, -26], [34, 25, -4], [24, 22, 26], [-18, 28, 28]
      ]
    },
    {
      name: 'Sky Surveyor "Vesper"',
      scale: 0.86,
      fabric: materials.fabricTeal,
      trim: materials.brassBright,
      speed: 0.042,
      offset: 0.76,
      path: [
        [24, -2, 34], [46, 5, 6], [42, 12, -26], [10, 4, -42],
        [-28, -4, -30], [-36, 0, 12], [-8, -5, 42]
      ]
    }
  ];

  const airships = airshipConfigs.map((cfg) => {
    const curve = new THREE.CatmullRomCurve3(cfg.path.map(([x, y, z]) => new THREE.Vector3(x, y, z)), true);
    const { ship, prop } = createAirship(cfg.scale, cfg.fabric, cfg.trim);
    group.add(ship);
    return { cfg, curve, ship, prop };
  });

  selectables.register({
    id: 'airship-helios',
    object: airships[0].ship,
    title: 'Airship "Helios"',
    category: 'Aerial Transport',
    description:
      'Flagship passenger dirigible navigating the trade ring above Aurelia. Powered by a rear brass ducted rotor and heated buoyancy gas.',
    specs: {
      Length: '10.4 m',
      Hull: 'Reinforced Cream Canvas',
      Propulsion: '4-Blade Brass Pusher'
    },
    focusOffset: new THREE.Vector3(10, 5, 11),
    focusTargetOffset: new THREE.Vector3(0, 1.5, 0)
  });

  // =========================================================================
  // 4. ELEVATED MINIATURE RAILWAY VIADUCT & STEAM CLOCKWORK TRAIN
  // =========================================================================
  const railPts = [
    [-22.5, 4.4, -2.0],
    [-19.5, 4.4, -10.0],
    [-9.5, 4.8, -19.2],
    [4.0, 4.8, -20.5],
    [16.0, 4.2, -16.8],
    [23.5, 3.8, -8.5],
    [23.2, 3.6, 10.5],
    [13.5, 3.5, 20.8],
    [-2.5, 3.6, 22.8],
    [-17.2, 3.9, 18.4],
    [-23.2, 4.2, 9.2]
  ];
  const railCurve = new THREE.CatmullRomCurve3(
    railPts.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    true,
    'catmullrom',
    0.5
  );

  // Dual steel rails & wooden sleepers
  const railSegs = 120;
  const railLeftPts = [];
  const railRightPts = [];
  const sleeperGeo = new THREE.BoxGeometry(1.15, 0.1, 0.22);
  const sleeperInst = new THREE.InstancedMesh(sleeperGeo, materials.darkWood, railSegs);
  const dummy = new THREE.Object3D();

  for (let i = 0; i < railSegs; i++) {
    const t = i / railSegs;
    const p = railCurve.getPointAt(t);
    const tan = railCurve.getTangentAt(t);
    const side = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
    railLeftPts.push(p.clone().addScaledVector(side, -0.38));
    railRightPts.push(p.clone().addScaledVector(side, 0.38));

    dummy.position.set(p.x, p.y - 0.06, p.z);
    dummy.rotation.set(0, Math.atan2(tan.x, tan.z), 0);
    dummy.updateMatrix();
    sleeperInst.setMatrixAt(i, dummy.matrix);
  }
  sleeperInst.instanceMatrix.needsUpdate = true;
  group.add(sleeperInst);

  const railL = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railLeftPts, true), 140, 0.055, 5, true),
    materials.polishedSteel
  );
  const railR = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railRightPts, true), 140, 0.055, 5, true),
    materials.polishedSteel
  );
  group.add(railL, railR);

  // Viaduct brass/stone support piers reaching cleanly into the terrain
  const pierCount = 24;
  for (let i = 0; i < pierCount; i++) {
    const p = railCurve.getPointAt(i / pierCount);
    const groundY = getTerrainY(p.x, p.z);
    const h = Math.max(1.2, p.y - groundY + 1.8);
    const pier = new THREE.Mesh(new THREE.BoxGeometry(0.65, h, 0.65), materials.stone);
    pier.position.set(p.x, p.y - h * 0.5 - 0.1, p.z);
    pier.castShadow = true;
    pier.receiveShadow = true;
    group.add(pier);
  }

  // Clockwork Steam Locomotive + Passenger Coach
  const loco = new THREE.Group();
  const lBoiler = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.8, 12), materials.darkIron);
  lBoiler.rotation.x = Math.PI / 2;
  lBoiler.position.set(0, 0.68, 0.2);
  const lCab = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.15, 1.0), materials.paintedSteelRed);
  lCab.position.set(0, 0.85, -0.78);
  const lStack = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.65, 8), materials.brass);
  lStack.position.set(0, 1.25, 0.8);
  const lLamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), materials.lanternGlow);
  lLamp.position.set(0, 0.72, 1.15);
  loco.add(lBoiler, lCab, lStack, lLamp);
  group.add(loco);

  const coach = new THREE.Group();
  const cBody = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.02, 2.2), materials.paintedSteel);
  cBody.position.y = 0.76;
  const cRoof = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.16, 2.35), materials.brass);
  cRoof.position.y = 1.32;
  const cWin = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.42, 1.75), materials.windowGlow);
  cWin.position.y = 0.86;
  coach.add(cBody, cRoof, cWin);
  group.add(coach);

  selectables.register({
    id: 'viaduct-train',
    object: loco,
    title: 'Cloud-Line Express',
    category: 'Miniature Railway',
    description:
      'A narrow-gauge clockwork locomotive encircling Aurelia’s terraced rim over 24 masonry viaduct piers.',
    specs: {
      Route: 'Perimeter Elevated Loop',
      Power: 'Pressurized Brass Boiler',
      Piers: '24 Ashlar Columns'
    },
    focusOffset: new THREE.Vector3(6, 4, 7),
    focusTargetOffset: new THREE.Vector3(0, 0.8, 0)
  });

  // =========================================================================
  // 5. VERTICAL RACK-AND-PINION CLIFF ELEVATOR (links rim to engine deck)
  // =========================================================================
  const elevX = -11.8;
  const elevZ = 21.8;
  const elevTopY = getTerrainY(elevX, elevZ);
  const elevBotY = -12.8;
  const elevFrame = new THREE.Group();
  elevFrame.position.set(elevX, 0, elevZ);

  const railHeight = elevTopY - elevBotY + 2.5;
  [-0.95, 0.95].forEach((rx) => {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, railHeight, 0.24), materials.darkIron);
    col.position.set(rx, elevBotY + railHeight * 0.5, 0);
    elevFrame.add(col);
  });
  const elevCab = new THREE.Group();
  const ecBox = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.85, 1.45), materials.brass);
  const ecGlass = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.72, 1.15), materials.windowGlow);
  ecGlass.position.y = 0.18;
  elevCab.add(ecBox, ecGlass);
  elevFrame.add(elevCab);
  group.add(elevFrame);

  function wrap01(v) {
    const r = v % 1;
    return Number.isFinite(r) ? (r < 0 ? r + 1 : r) : 0;
  }

  function update(elapsed, dt, { animSpeed }) {
    // 1. Airships smooth spline flight with natural gentle banking
    airships.forEach(({ cfg, curve, ship, prop }) => {
      const t = wrap01(elapsed * cfg.speed * animSpeed + cfg.offset);
      const p = curve.getPointAt(t);
      const nextP = curve.getPointAt(wrap01(t + 0.008));
      ship.position.copy(p);
      ship.position.y += Math.sin(elapsed * 0.9 + cfg.offset * 10) * 0.4;
      ship.lookAt(nextP);
      prop.rotation.z += dt * 11.0 * animSpeed;
    });

    // 2. Miniature railway locomotive & linked coach
    const trainT = wrap01(elapsed * 0.045 * animSpeed);
    const locoP = railCurve.getPointAt(trainT);
    const locoNext = railCurve.getPointAt(wrap01(trainT + 0.005));
    loco.position.copy(locoP);
    loco.lookAt(locoNext);

    const coachT = wrap01(trainT - 0.022);
    const coachP = railCurve.getPointAt(coachT);
    const coachNext = railCurve.getPointAt(wrap01(coachT + 0.005));
    coach.position.copy(coachP);
    coach.lookAt(coachNext);

    // 3. Cliffside rack-and-pinion elevator
    const eRaw = (Math.sin(elapsed * 0.25 * animSpeed) + 1) * 0.5;
    const eSmooth = eRaw * eRaw * (3 - 2 * eRaw);
    elevCab.position.y = elevBotY + 1.2 + eSmooth * (elevTopY - elevBotY - 1.5);
  }

  return { group, airships, update };
}

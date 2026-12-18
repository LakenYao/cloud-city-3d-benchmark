import * as THREE from 'three';
import { getTerrainY } from '../geometry/terrainHeight.js';
import {
  createGearGeometry,
  createOnionDomeGeometry,
  createRivetRing,
  createArchGeometry
} from '../geometry/primitives.js';

export function buildClockTower({ materials, selectables }) {
  const tower = new THREE.Group();
  tower.name = 'GrandChronosClockTower';
  const baseY = getTerrainY(0, -1.0);
  tower.position.set(0, baseY, -1.0);

  // 1. Stepped Octagonal Foundation & Arched Base Plinth
  const plinth1 = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 5.15, 2.0, 8), materials.darkStone);
  plinth1.position.y = 1.0;
  plinth1.rotation.y = Math.PI / 8;
  plinth1.castShadow = true;
  plinth1.receiveShadow = true;
  tower.add(plinth1);

  const plinthCap = new THREE.Mesh(new THREE.CylinderGeometry(4.7, 4.7, 0.42, 8), materials.stone);
  plinthCap.position.y = 2.15;
  plinthCap.rotation.y = Math.PI / 8;
  plinthCap.receiveShadow = true;
  tower.add(plinthCap);

  // Four grand arched portals at N/S/E/W
  const archGeo = createArchGeometry(3.4, 4.8, 1.05, 0.95);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const arch = new THREE.Mesh(archGeo, materials.stone);
    arch.position.set(Math.sin(a) * 3.1, 2.1, Math.cos(a) * 3.1);
    arch.rotation.y = a;
    arch.castShadow = true;
    tower.add(arch);

    // Warm inner sanctuary doorway light
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.0), materials.windowGlow);
    glow.position.set(Math.sin(a) * 2.58, 3.6, Math.cos(a) * 2.58);
    glow.rotation.y = a;
    tower.add(glow);
  }

  // 2. Main Lower Shaft with Corner Buttresses & Brass Bands
  const lowerShaft = new THREE.Mesh(new THREE.CylinderGeometry(3.15, 3.55, 8.2, 8), materials.stuccoCream);
  lowerShaft.position.y = 6.3;
  lowerShaft.rotation.y = Math.PI / 8;
  lowerShaft.castShadow = true;
  lowerShaft.receiveShadow = true;
  tower.add(lowerShaft);

  // Diagonal corner buttresses wrapping the shaft
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const butt = new THREE.Mesh(new THREE.BoxGeometry(0.95, 11.2, 1.35), materials.stone);
    butt.position.set(Math.cos(a) * 3.2, 7.2, Math.sin(a) * 3.2);
    butt.rotation.y = -a + Math.PI / 2;
    butt.castShadow = true;
    tower.add(butt);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.4, 4), materials.copper);
    cap.position.set(Math.cos(a) * 3.2, 13.4, Math.sin(a) * 3.2);
    cap.rotation.y = -a + Math.PI / 4;
    tower.add(cap);
  }

  // Brass decorative bands & rivet rings
  [4.8, 8.0, 10.4, 15.2].forEach((y, idx) => {
    const r = idx === 3 ? 3.5 : 3.4 - idx * 0.08;
    const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.14, 10, 32), materials.brass);
    band.rotation.x = Math.PI / 2;
    band.position.y = y;
    tower.add(band);
  });

  // Tall lancet glowing windows on lower shaft
  const lancetGeo = new THREE.BoxGeometry(0.85, 2.8, 0.18);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const win = new THREE.Mesh(lancetGeo, materials.windowGlow);
    win.position.set(Math.sin(a) * 3.12, 8.2, Math.cos(a) * 3.12);
    win.rotation.y = a;
    tower.add(win);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.12, 3.05, 0.12), materials.darkIron);
    frame.position.set(Math.sin(a) * 3.06, 8.2, Math.cos(a) * 3.06);
    frame.rotation.y = a;
    tower.add(frame);
  }

  // 3. Exposed Mechanical Escapement Gear Gallery (Mid-Tower)
  const galleryY = 12.2;
  const galleryFloor = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.45, 0.55, 8), materials.stone);
  galleryFloor.position.y = 10.5;
  galleryFloor.rotation.y = Math.PI / 8;
  tower.add(galleryFloor);

  const galleryCore = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 3.2, 16), materials.darkIron);
  galleryCore.position.y = galleryY;
  tower.add(galleryCore);

  // Corner iron columns around exposed gears
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.5, 8), materials.brass);
    col.position.set(Math.cos(a) * 3.3, galleryY, Math.sin(a) * 3.3);
    col.castShadow = true;
    tower.add(col);
  }

  // Meshing vertical exposed escapement gears mounted on south & north faces
  const gearBigData = createGearGeometry({ teeth: 18, module: 0.15, thickness: 0.22, boreRadius: 0.25, spokeCount: 6 });
  const gearSmallData = createGearGeometry({ teeth: 12, module: 0.15, thickness: 0.24, boreRadius: 0.18, spokeCount: 4 });
  const exposedGears = [];
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const mount = new THREE.Group();
    mount.position.set(Math.sin(a) * 2.55, galleryY, Math.cos(a) * 2.55);
    mount.rotation.y = a;

    const g1 = new THREE.Mesh(gearBigData.geometry, materials.brassBright);
    g1.rotation.x = Math.PI / 2;
    g1.position.set(-0.62, 0.15, 0.22);
    mount.add(g1);

    const g2 = new THREE.Mesh(gearSmallData.geometry, materials.copper);
    g2.rotation.x = Math.PI / 2;
    const dist = gearBigData.pitchRadius + gearSmallData.pitchRadius;
    g2.position.set(-0.62 + dist * 0.94, 0.15 + dist * 0.34, 0.22);
    g2.rotation.z = Math.PI / 12;
    mount.add(g2);

    tower.add(mount);
    exposedGears.push({ g1, g2, ratio: 18 / 12 });
  }

  // 4. Cantilevered Observation Balcony & Lantern Bollards
  const balconyY = 14.35;
  const balcony = new THREE.Mesh(new THREE.CylinderGeometry(4.55, 3.85, 0.65, 16), materials.stone);
  balcony.position.y = balconyY;
  balcony.castShadow = true;
  balcony.receiveShadow = true;
  tower.add(balcony);

  const balconyRail = new THREE.Mesh(new THREE.TorusGeometry(4.42, 0.09, 8, 32), materials.darkIron);
  balconyRail.rotation.x = Math.PI / 2;
  balconyRail.position.y = balconyY + 0.95;
  tower.add(balconyRail);

  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.85, 6), materials.brass);
    bal.position.set(Math.cos(a) * 4.42, balconyY + 0.55, Math.sin(a) * 4.42);
    tower.add(bal);
    if (i % 4 === 0) {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), materials.lanternGlow);
      orb.position.set(Math.cos(a) * 4.42, balconyY + 1.25, Math.sin(a) * 4.42);
      tower.add(orb);
    }
  }

  // 5. Clock Chamber with 4 Illuminated Roman-Numeral Faces & Functional Hands
  const clockY = 18.2;
  const clockBox = new THREE.Mesh(new THREE.BoxGeometry(5.6, 6.2, 5.6), materials.stuccoCream);
  clockBox.position.y = clockY;
  clockBox.castShadow = true;
  clockBox.receiveShadow = true;
  tower.add(clockBox);

  // Corner brass pilasters on clock housing
  [[-2.8, -2.8], [2.8, -2.8], [-2.8, 2.8], [2.8, 2.8]].forEach(([px, pz]) => {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 6.5, 10), materials.copper);
    pil.position.set(px, clockY, pz);
    pil.castShadow = true;
    tower.add(pil);
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.36, 1.35, 8), materials.brassBright);
    fin.position.set(px, clockY + 3.9, pz);
    tower.add(fin);
  });

  // Roof cornice above clock box
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.65, 6.5), materials.stone);
  cornice.position.y = clockY + 3.35;
  cornice.castShadow = true;
  tower.add(cornice);

  // Clock faces + articulated hour/minute hands
  const dialGeo = new THREE.CircleGeometry(2.15, 36);
  const bezelGeo = new THREE.TorusGeometry(2.24, 0.22, 12, 36);
  const hourHandGeo = new THREE.BoxGeometry(0.18, 1.18, 0.08);
  hourHandGeo.translate(0, 0.45, 0);
  const minHandGeo = new THREE.BoxGeometry(0.11, 1.72, 0.08);
  minHandGeo.translate(0, 0.72, 0);

  const hourHands = [];
  const minHands = [];
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const fGroup = new THREE.Group();
    fGroup.position.set(Math.sin(a) * 2.86, clockY + 0.1, Math.cos(a) * 2.86);
    fGroup.rotation.y = a;

    const dial = new THREE.Mesh(dialGeo, materials.clockFace);
    fGroup.add(dial);

    const bezel = new THREE.Mesh(bezelGeo, materials.brass);
    bezel.position.z = 0.02;
    fGroup.add(bezel);

    const rivetRing = createRivetRing(2.24, 12, 0, 0.08, materials.brassBright);
    rivetRing.rotation.x = Math.PI / 2;
    rivetRing.position.z = 0.22;
    fGroup.add(rivetRing);

    const hHand = new THREE.Mesh(hourHandGeo, materials.darkIron);
    hHand.position.z = 0.12;
    fGroup.add(hHand);

    const mHand = new THREE.Mesh(minHandGeo, materials.darkIron);
    mHand.position.z = 0.19;
    fGroup.add(mHand);

    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), materials.brassBright);
    cap.position.z = 0.22;
    fGroup.add(cap);

    hourHands.push(hHand);
    minHands.push(mHand);
    tower.add(fGroup);
  }

  // 6. Open Arched Belfry with Swinging Bronze Chronos Bell
  const belfryY = 23.6;
  const belfryBase = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.95, 0.55, 8), materials.stone);
  belfryBase.position.y = belfryY - 1.9;
  tower.add(belfryBase);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.6, 10), materials.stone);
    col.position.set(Math.cos(a) * 2.25, belfryY, Math.sin(a) * 2.25);
    col.castShadow = true;
    tower.add(col);
  }

  const bellPivot = new THREE.Group();
  bellPivot.position.set(0, belfryY + 1.3, 0);
  const bellPts = [
    new THREE.Vector2(0.05, 0),
    new THREE.Vector2(0.32, -0.15),
    new THREE.Vector2(0.55, -0.8),
    new THREE.Vector2(0.95, -1.65),
    new THREE.Vector2(1.12, -1.85),
    new THREE.Vector2(0.98, -1.85)
  ];
  const bellMesh = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 24), materials.brass);
  bellMesh.castShadow = true;
  bellPivot.add(bellMesh);
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), materials.darkIron);
  clapper.position.y = -1.92;
  bellPivot.add(clapper);
  tower.add(bellPivot);

  // 7. Verdigris Aged-Bronze Onion Dome & Cupola Spire
  const domeGeo = createOnionDomeGeometry(2.75, 4.9, 24);
  const dome = new THREE.Mesh(domeGeo, materials.agedBronze);
  dome.position.y = 25.4;
  dome.castShadow = true;
  tower.add(dome);

  // Brass ribs curving over dome silhouette
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.06, 6, 18, Math.PI * 0.65), materials.brass);
    rib.position.y = 26.2;
    rib.rotation.y = a;
    rib.rotation.z = 0.28;
    tower.add(rib);
  }

  // Lantern spire & rotating golden Armillary Finial
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.34, 4.2, 10), materials.brass);
  spire.position.y = 31.6;
  tower.add(spire);

  const armillary = new THREE.Group();
  armillary.position.y = 33.4;
  const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.06, 8, 28), materials.brassBright);
  const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.055, 8, 24), materials.copper);
  r2.rotation.y = Math.PI / 2;
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 12), materials.aetherCore);
  armillary.add(r1, r2, beacon);
  tower.add(armillary);

  // Weather vane arrow
  const vane = new THREE.Group();
  vane.position.y = 34.45;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.1, 6), materials.brassBright);
  shaft.rotation.z = Math.PI / 2;
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.48, 6), materials.brassBright);
  head.rotation.z = -Math.PI / 2;
  head.position.x = 1.15;
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.04), materials.copper);
  tail.position.x = -0.95;
  vane.add(shaft, head, tail);
  tower.add(vane);

  // 8. ORIGINAL FEATURE: 4 Aether Resonance Chime Spires encircling the plaza
  const chimeSpires = [];
  const spireAngles = [0.65, 2.38, 3.85, 5.45];
  spireAngles.forEach((a) => {
    const sx = Math.cos(a) * 8.4;
    const sz = -1.0 + Math.sin(a) * 8.4;
    const sy = getTerrainY(sx, sz);
    const sp = new THREE.Group();
    sp.position.set(sx, sy, sz);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.45, 0.9, 8), materials.stone);
    ped.position.y = 0.45;
    const prongL = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.8, 8), materials.brass);
    prongL.position.set(-0.22, 2.1, 0);
    prongL.rotation.z = 0.05;
    const prongR = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.8, 8), materials.brass);
    prongR.position.set(0.22, 2.1, 0);
    prongR.rotation.z = -0.05;
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), materials.aetherCore);
    crystal.position.y = 2.65;
    sp.add(ped, prongL, prongR, crystal);
    tower.parent?.add(sp);
    chimeSpires.push({ sp, crystal, baseY: 2.65 });
  });

  // Register spires inside tower-adjacent container so they travel with island bobbing
  const spiresGroup = new THREE.Group();
  chimeSpires.forEach((c) => {
    c.sp.position.x -= tower.position.x;
    c.sp.position.y -= tower.position.y;
    c.sp.position.z -= tower.position.z;
    spiresGroup.add(c.sp);
  });
  tower.add(spiresGroup);

  selectables.register({
    id: 'clock-tower',
    object: tower,
    title: 'Grand Chronos Clock Tower',
    category: 'Central Landmark',
    description:
      'Anchored directly to the primary vertical drive shaft of the underside engine, the Chronos Tower synchronizes every timepiece, turbine valve, and resonance chime across Aurelia.',
    specs: {
      Height: '34.5 m',
      Clockwork: '4-Face Escapement',
      Dome: 'Aged Verdigris Bronze',
      Chimes: '4 Resonance Spires'
    },
    focusOffset: new THREE.Vector3(18, 12, 22),
    focusTargetOffset: new THREE.Vector3(0, 15.5, 0)
  });

  function update(elapsed, dt, { timeOfDay, engineAngle, windAngle, animSpeed, chimePulse }) {
    // Functional clock hands linked directly to 24-hour world clock
    const hrs = ((timeOfDay % 12) + 12) % 12;
    const mins = (timeOfDay - Math.floor(timeOfDay)) * 60;
    const hAngle = -(hrs / 12) * Math.PI * 2;
    const mAngle = -(mins / 60) * Math.PI * 2;
    for (let i = 0; i < 4; i++) {
      hourHands[i].rotation.z = hAngle;
      minHands[i].rotation.z = mAngle;
    }

    // Exposed escapement gears driven directly by engine shaft angle
    exposedGears.forEach(({ g1, g2, ratio }) => {
      g1.rotation.z = engineAngle * 0.55;
      g2.rotation.z = -engineAngle * 0.55 * ratio + Math.PI / 12;
    });

    // Bell swing responds to chimePulse
    bellPivot.rotation.z = Math.sin(elapsed * 6.5) * chimePulse * 0.42;

    // Armillary finial & weather vane
    armillary.rotation.y += dt * 0.42 * animSpeed;
    armillary.children[1].rotation.x += dt * 0.65 * animSpeed;
    vane.rotation.y = THREE.MathUtils.lerp(vane.rotation.y, -windAngle + Math.sin(elapsed * 0.9) * 0.08, Math.min(1, dt * 3));

    // Aether resonance crystals bob gently
    chimeSpires.forEach((c, idx) => {
      c.crystal.position.y = c.baseY + Math.sin(elapsed * 2.2 + idx * 1.4) * 0.14;
      c.crystal.rotation.y += dt * (1.2 + chimePulse * 3.0);
    });
  }

  return { group: tower, update };
}

import * as THREE from 'three';
import { getTerrainY } from '../geometry/terrainHeight.js';

/**
 * ORIGINAL FEATURE: Companion Floating Satellite Island ("Celestial Orrery Islet")
 * Linked to the main island by catenary cables & a moving brass-and-glass gondola cable car.
 */
export function buildSatelliteIsland({ materials, selectables }) {
  const group = new THREE.Group();
  group.name = 'SatelliteOrrerySystem';

  const isletPos = new THREE.Vector3(44.5, 8.5, -24.5);
  const islet = new THREE.Group();
  islet.name = 'CelestialOrreryIslet';
  islet.position.copy(isletPos);

  // Sculpted mini floating rock cone
  const topGeo = new THREE.CylinderGeometry(8.2, 7.6, 1.8, 12);
  const topMesh = new THREE.Mesh(topGeo, materials.foliageMid);
  topMesh.position.y = 0.0;
  topMesh.castShadow = true;
  topMesh.receiveShadow = true;
  islet.add(topMesh);

  const rockPts = [
    new THREE.Vector2(0.08, -9.8),
    new THREE.Vector2(2.4, -7.2),
    new THREE.Vector2(4.6, -4.4),
    new THREE.Vector2(6.9, -2.0),
    new THREE.Vector2(8.0, -0.3)
  ];
  const rockGeo = new THREE.LatheGeometry(rockPts, 10);
  const rPos = rockGeo.attributes.position;
  for (let i = 0; i < rPos.count; i++) {
    const x = rPos.getX(i);
    const y = rPos.getY(i);
    const z = rPos.getZ(i);
    const jag = 1 + Math.sin(Math.atan2(z, x) * 5 + y * 0.7) * 0.14;
    rPos.setX(i, x * jag);
    rPos.setZ(i, z * jag);
  }
  rockGeo.computeVertexNormals();
  const rockMesh = new THREE.Mesh(rockGeo, materials.naturalRock);
  rockMesh.castShadow = true;
  rockMesh.receiveShadow = true;
  islet.add(rockMesh);

  // Small underside stabilizer crystal + brass ring keeping islet aloft
  const stabilRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.22, 8, 24), materials.brass);
  stabilRing.rotation.x = Math.PI / 2;
  stabilRing.position.y = -8.2;
  islet.add(stabilRing);
  const stabilCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), materials.aetherCore);
  stabilCrystal.position.y = -8.4;
  stabilCrystal.scale.y = 1.65;
  islet.add(stabilCrystal);

  // Observatory Rotunda & Open Brass Dome
  const obsBase = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.6, 2.2, 12), materials.stone);
  obsBase.position.y = 1.8;
  obsBase.castShadow = true;
  obsBase.receiveShadow = true;
  islet.add(obsBase);

  const obsWall = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 2.6, 12), materials.stuccoCream);
  obsWall.position.y = 4.2;
  obsWall.castShadow = true;
  islet.add(obsWall);

  // Rotating glass dome slit + telescope
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(3.9, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    materials.agedBronze
  );
  dome.position.y = 5.4;
  dome.castShadow = true;
  islet.add(dome);

  const telescope = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 4.8, 10), materials.brassBright);
  telescope.position.set(1.5, 7.6, 0.8);
  telescope.rotation.z = -0.68;
  telescope.rotation.y = 0.45;
  islet.add(telescope);

  // Nested Rotating Keplerian Armillary Orrery rising beside the observatory
  const orrery = new THREE.Group();
  orrery.position.set(-1.5, 8.6, 0);
  const oRing1 = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.09, 8, 36), materials.brassBright);
  const oRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.08, 8, 32), materials.copper);
  const oRing3 = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.07, 8, 28), materials.brass);
  const sunOrb = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), materials.lanternGlow);
  const p1 = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 10), materials.aetherCore);
  p1.position.x = 1.45;
  oRing3.add(p1);
  const p2 = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), materials.copper);
  p2.position.x = 2.35;
  oRing2.add(p2);
  orrery.add(oRing1, oRing2, oRing3, sunOrb);
  islet.add(orrery);

  // Mini cypress trees on satellite islet
  [[-4.8, 2.5], [4.6, -2.8], [-3.2, -4.6]].forEach(([tx, tz]) => {
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.2, 1.4, 6), materials.bark);
    tr.position.set(tx, 1.4, tz);
    const cr = new THREE.Mesh(new THREE.ConeGeometry(0.85, 3.2, 7), materials.foliageMid);
    cr.position.set(tx, 3.1, tz);
    cr.castShadow = true;
    islet.add(tr, cr);
  });

  group.add(islet);

  // Suspended Cable-Car Tramway linking Main Island NE Station -> Orrery Islet
  const startX = 21.8;
  const startZ = -11.4;
  const startY = getTerrainY(startX, startZ) + 4.2;
  const startPt = new THREE.Vector3(startX, startY, startZ);
  const endPt = new THREE.Vector3(isletPos.x - 5.2, isletPos.y + 3.2, isletPos.z + 3.2);

  // Main island pylon tower
  const pylon = new THREE.Group();
  pylon.position.set(startX, getTerrainY(startX, startZ) - 0.1, startZ);
  const pFrame = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.85, 4.6, 6), materials.darkIron);
  pFrame.position.y = 2.2;
  const pCap = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.4, 1.4), materials.brass);
  pCap.position.y = 4.4;
  pylon.add(pFrame, pCap);
  group.add(pylon);

  // Islet arrival pylon
  const iPylon = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.65, 3.6, 6), materials.darkIron);
  iPylon.position.set(endPt.x, endPt.y - 1.6, endPt.z);
  group.add(iPylon);

  // Catenary cable curves
  const midPt = startPt.clone().lerp(endPt, 0.5);
  midPt.y -= 2.4;
  const cableCurve = new THREE.CatmullRomCurve3([startPt, midPt, endPt]);
  const cableMesh = new THREE.Mesh(
    new THREE.TubeGeometry(cableCurve, 36, 0.08, 6, false),
    materials.darkIron
  );
  group.add(cableMesh);

  // Swaying Brass-and-Glass Gondola Car
  const gondola = new THREE.Group();
  const hanger = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 6), materials.brass);
  hanger.position.y = -0.7;
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.35, 1.2), materials.paintedSteelRed);
  cab.position.y = -1.95;
  cab.castShadow = true;
  const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.65, 1.26), materials.windowGlow);
  cabGlass.position.y = -1.85;
  const cabRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.32, 8), materials.brass);
  cabRoof.position.y = -1.2;
  gondola.add(hanger, cab, cabGlass, cabRoof);
  group.add(gondola);

  selectables.register({
    id: 'orrery-islet',
    object: islet,
    title: 'Celestial Orrery Islet',
    category: 'Satellite Island',
    description:
      'A tethered satellite spire housing Aurelia’s astronomical observatory and a rotating Keplerian armillary instrument. Connected by the brass catenary sky-gondola.',
    specs: {
      Elevation: '+8.5 m above plaza',
      Mechanism: 'Nested Armillary Rings',
      Link: 'Catenary Sky Gondola'
    },
    focusOffset: new THREE.Vector3(14, 9, 15),
    focusTargetOffset: new THREE.Vector3(0, 4.5, 0)
  });

  function update(elapsed, dt, { animSpeed, windStrength }) {
    islet.position.y = isletPos.y + Math.sin(elapsed * 0.48 + 1.1) * 0.65;
    stabilCrystal.rotation.y += dt * 0.9 * animSpeed;

    // Keplerian-ratio rotation for the nested armillary rings
    orrery.rotation.y += dt * 0.16 * animSpeed;
    oRing2.rotation.x += dt * 0.38 * animSpeed;
    oRing2.rotation.y += dt * 0.25 * animSpeed;
    oRing3.rotation.z += dt * 0.92 * animSpeed;

    // Gondola travels smoothly back and forth along catenary cable
    const tRaw = (Math.sin(elapsed * 0.18 * animSpeed) + 1) * 0.5;
    const t = tRaw * tRaw * (3 - 2 * tRaw);
    const gPos = cableCurve.getPointAt(t);
    gondola.position.copy(gPos);
    gondola.rotation.z = Math.sin(elapsed * 1.9) * (0.04 + windStrength * 0.05);
    gondola.rotation.y = Math.atan2(endPt.x - startPt.x, endPt.z - startPt.z);
  }

  return { group, update };
}

// Hero landmarks beyond the clock tower: Cloudline Station, the Observatory & Orrery,
// Sky Harbor airship dock, windmills and the Aether Beacon lighthouse.
import * as THREE from 'three';
import {
  WORLD, terrainHeight, lakeCoords,
} from './geography.js';
import { TAU, clamp, lerp, RNG } from '../core/utils.js';
import {
  StaticBuilder, trs, makeOnionRoof, makeRoofSlope, makeGablePrism, makeArchGeometry, makeArchFrameGeometry,
} from '../core/builder.js';
import { buildHouse } from './houses.js';
import { addLampPost, addDecoLamp, addBench, addBarrel, addCrate, addPlanter } from './props.js';
import { trackBaseY, TRACK_R } from './rail.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ============================================================================ STATION
export const STATION = { angle: 5.62, half: 0.145, rIn: 32.58, rOut: 34.18, hallAngle: 5.325, hallR: 33.25 };

export function buildStation(M, pathSamples) {
  const b = new StaticBuilder(M);
  const root = new THREE.Group(); root.name = 'station';
  const A = STATION.angle, half = STATION.half;
  const rIn = STATION.rIn, rOut = STATION.rOut, rMid = (rIn + rOut) / 2;
  const dA = (half * 2) / 16;
  const Py = trackBaseY(A) + 0.52;
  const segLen = rMid * dA;
  const smoke = [];

  // --- platform arc
  for (let i = 0; i < 16; i++) {
    const a = A + ((i + 0.5) / 16 - 0.5) * 2 * half;
    const Pseg = trs([Math.cos(a) * rMid, 0, Math.sin(a) * rMid], [0, -a, 0]);
    const gIn = terrainHeight(Math.cos(a) * (rIn - 1.2), Math.sin(a) * (rIn - 1.2));
    const gOut = terrainHeight(Math.cos(a) * rOut, Math.sin(a) * rOut);
    const gmin = Math.min(gIn, gOut) - 0.8;
    const hWall = Py - 0.24 - gmin;
    // embankment wall
    b.addM(Pseg, new THREE.BoxGeometry(1.58, hWall, segLen + 0.05), i % 2 ? 'brick' : 'stoneWarm', [0, gmin + hWall / 2, 0]);
    b.addM(Pseg, new THREE.BoxGeometry(1.72, 0.22, segLen + 0.05), 'cobble', [0, Py - 0.11, 0]);
    b.addM(Pseg, new THREE.BoxGeometry(0.16, 0.06, segLen + 0.02), 'roofOchreFlat', [0.68, Py + 0.03, 0]);
    b.addM(Pseg, new THREE.BoxGeometry(0.2, 0.14, segLen + 0.05), 'stone', [-0.78, Py + 0.06, 0]);
    if (i % 2 === 0) {
      b.addM(Pseg, new THREE.BoxGeometry(0.2, hWall - 0.15, 0.42), 'stone', [-0.86, gmin + (hWall - 0.15) / 2, 0]);
      b.addM(Pseg, new THREE.SphereGeometry(0.2, 8, 6), 'stone', [-0.86, Py - 0.1, 0], [0, 0, 0], [0.8, 1, 1.1]);
    }
  }
  // --- stairs from the outer ring road up to the platform (radial, both ends of platform)
  for (const off of [-0.118, 0.118]) {
    const a = A + off;
    const steps = 10;
    const r0 = 32.0, r1 = 32.62;
    const gy = terrainHeight(Math.cos(a) * r0, Math.sin(a) * r0);
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const rr = lerp(r0, r1, t);
      const topY = lerp(gy - 0.05, Py, (i + 1) / steps);
      const len = (r1 - r0) / steps + 0.03;
      b.addAt(new THREE.BoxGeometry(1.5, 0.2, len), 'stoneWarm', [Math.cos(a) * rr, topY - 0.1, Math.sin(a) * rr], [0, -a + Math.PI / 2, 0]);
    }
    for (const s of [-0.8, 0.8]) {
      const tx = -Math.sin(a) * s, tz = Math.cos(a) * s;
      b.beam(null, 'iron', [Math.cos(a) * r0 + tx, gy + 0.8, Math.sin(a) * r0 + tz], [Math.cos(a) * (r1 + 0.1) + tx, Py + 0.85, Math.sin(a) * (r1 + 0.1) + tz], 0.07, 0.07, true);
    }
  }

  // --- canopy
  const colAngles = [-0.128, -0.064, 0, 0.064, 0.128];
  const cIn = rIn + 0.16, cOut = rOut - 0.18;
  for (const ca of colAngles) {
    for (const rr of [cIn, cOut]) {
      const x = Math.cos(A + ca) * rr, z = Math.sin(A + ca) * rr;
      b.addAt(new THREE.CylinderGeometry(0.065, 0.09, 2.72, 8), 'iron', [x, Py + 1.36, z]);
      b.addAt(new THREE.CylinderGeometry(0.13, 0.16, 0.16, 8), 'brass', [x, Py + 0.09, z]);
      b.addAt(new THREE.TorusGeometry(0.08, 0.03, 6, 10), 'brass', [x, Py + 2.5, z], [Math.PI / 2, 0, 0]);
      b.addAt(new THREE.CylinderGeometry(0.12, 0.07, 0.26, 8), 'brass', [x, Py + 2.78, z]);
    }
  }
  // arched brackets between columns + roof
  for (let i = 0; i < 16; i++) {
    const a = A + ((i + 0.5) / 16 - 0.5) * 2 * half;
    const Pseg = trs([Math.cos(a) * rMid, 0, Math.sin(a) * rMid], [0, -a, 0]);
    const roofY = Py + 2.98;
    // ridge along local Z; inner and outer slopes
    b.addM(Pseg, new THREE.BoxGeometry(1.12, 0.08, segLen + 0.04), 'roofTealFlat', [-0.48, roofY - 0.06, 0], [0, 0, 0.48]);
    b.addM(Pseg, new THREE.BoxGeometry(1.12, 0.08, segLen + 0.04), 'roofTealFlat', [0.48, roofY - 0.06, 0], [0, 0, -0.48]);
    b.addM(Pseg, new THREE.BoxGeometry(0.2, 0.14, segLen + 0.06), 'brass', [0, roofY + 0.2, 0]);
    // skylight strips
    b.addM(Pseg, new THREE.BoxGeometry(0.42, 0.045, segLen * 0.66), 'glass', [-0.5, roofY + 0.06, 0], [0, 0, 0.48]);
    b.addM(Pseg, new THREE.BoxGeometry(0.42, 0.045, segLen * 0.66), 'glass', [0.5, roofY + 0.06, 0], [0, 0, -0.48]);
    // fascia / valance
    b.addM(Pseg, new THREE.BoxGeometry(0.07, 0.26, segLen + 0.02), 'awningTeal', [-1.05, roofY - 0.36, 0]);
    b.addM(Pseg, new THREE.BoxGeometry(0.07, 0.26, segLen + 0.02), 'awningTeal', [1.05, roofY - 0.36, 0]);
    // rafters
    b.addM(Pseg, new THREE.BoxGeometry(2.1, 0.07, 0.08), 'iron', [0, roofY - 0.16, segLen * 0.48]);
    // hanging lamp
    if (i % 4 === 2) {
      b.addM(Pseg, new THREE.CylinderGeometry(0.02, 0.02, 0.36, 5), 'brass', [0, roofY - 0.32, 0]);
      b.addM(Pseg, new THREE.SphereGeometry(0.16, 10, 8), 'lampGlass', [0, roofY - 0.52, 0], [0, 0, 0], [1, 1.15, 1]);
      b.addM(Pseg, new THREE.ConeGeometry(0.15, 0.12, 8), 'brass', [0, roofY - 0.35, 0]);
    }
  }
  // arched braces along both column rows
  for (const rr of [cIn, cOut]) {
    for (let i = 0; i < colAngles.length - 1; i++) {
      const a0 = A + colAngles[i], a1 = A + colAngles[i + 1];
      const p0 = V(Math.cos(a0) * rr, Py + 2.55, Math.sin(a0) * rr);
      const p1 = V(Math.cos(a1) * rr, Py + 2.55, Math.sin(a1) * rr);
      const pm = p0.clone().add(p1).multiplyScalar(0.5); pm.y += 0.42;
      b.beam(null, 'iron', p0.toArray(), pm.toArray(), 0.065, 0.065, true);
      b.beam(null, 'iron', pm.toArray(), p1.toArray(), 0.065, 0.065, true);
    }
  }
  // CLOUDLINE sign hanging below the inner eave, facing the road
  {
    const rr = rIn - 0.22;
    b.addAt(new THREE.BoxGeometry(2.9, 0.62, 0.1), 'woodDark', [Math.cos(A) * rr, Py + 2.56, Math.sin(A) * rr], [0, -Math.PI / 2 - A, 0]);
    b.addAt(new THREE.BoxGeometry(2.72, 0.5, 0.05), 'sign5', [Math.cos(A) * rr, Py + 2.56, Math.sin(A) * rr], [0, -Math.PI / 2 - A, 0]);
    for (const s of [-1, 1]) {
      const ax = Math.cos(A) * rr - Math.sin(A) * s, az = Math.sin(A) * rr + Math.cos(A) * s;
      b.beam(null, 'brass', [ax, Py + 2.9, az], [ax, Py + 3.3, az], 0.04, 0.04, true);
    }
  }
  // platform lanterns & benches & luggage
  for (const ca of [-0.095, -0.03, 0.03, 0.095]) {
    const rr = rIn + 0.12;
    addDecoLamp(b, Math.cos(A + ca) * rr, Py, Math.sin(A + ca) * rr, { h: 2.3, scale: 0.8 });
  }
  for (const ca of [-0.06, 0.0, 0.06]) {
    const rr = rOut - 0.25;
    const bx = Math.cos(A + ca) * rr, bz = Math.sin(A + ca) * rr;
    // bench facing the track (+radial)
    const Pb = trs([bx, Py, bz], [0, Math.atan2(Math.cos(A + ca), Math.sin(A + ca)), 0]);
    b.addM(Pb, new THREE.BoxGeometry(1.45, 0.07, 0.42), 'woodLight', [0, 0.45, 0]);
    b.addM(Pb, new THREE.BoxGeometry(1.45, 0.42, 0.06), 'woodLight', [0, 0.72, -0.22]);
    for (const s of [-0.6, 0.6]) {
      b.addM(Pb, new THREE.BoxGeometry(0.08, 0.45, 0.4), 'iron', [s, 0.22, 0]);
      b.addM(Pb, new THREE.BoxGeometry(0.06, 0.42, 0.06), 'iron', [s, 0.7, 0.16]);
    }
  }
  // luggage & crates on platform
  for (const [ca, rr, s] of [[-0.085, 33.7, 0.52], [-0.07, 33.55, 0.42], [0.08, 33.0, 0.55]]) {
    const x = Math.cos(A + ca) * rr, z = Math.sin(A + ca) * rr;
    const Pp = trs([x, Py, z], [0, A * 1.7 + ca * 9, 0]);
    b.addM(Pp, new THREE.BoxGeometry(s, s, s), 'woodLight', [0, s / 2, 0]);
    b.addM(Pp, new THREE.BoxGeometry(s + 0.04, 0.06, 0.06), 'brass', [0, s * 0.8, s / 2 + 0.01]);
    b.addM(Pp, new THREE.BoxGeometry(0.14, 0.1, 0.04), 'leather', [0, s * 0.45, s / 2 + 0.05]);
  }
  // milk churns
  for (let i = 0; i < 3; i++) {
    const ca = 0.066, rr = 33.45 + i * 0.28;
    b.addAt(new THREE.CylinderGeometry(0.19, 0.21, 0.62, 10), 'steel', [Math.cos(A + ca) * rr, Py + 0.31, Math.sin(A + ca) * rr]);
    b.addAt(new THREE.CylinderGeometry(0.13, 0.19, 0.18, 10), 'steelDark', [Math.cos(A + ca) * rr, Py + 0.7, Math.sin(A + ca) * rr]);
    b.addAt(new THREE.TorusGeometry(0.2, 0.03, 6, 10), 'brass', [Math.cos(A + ca) * rr, Py + 0.5, Math.sin(A + ca) * rr], [Math.PI / 2, 0, 0]);
  }

  // --- station hall (built via house generator for cohesive detail), facing the platform
  const xH = Math.cos(STATION.hallAngle) * STATION.hallR, zH = Math.sin(STATION.hallAngle) * STATION.hallR;
  const baseH = terrainHeight(xH, zH);
  const ryH = -STATION.hallAngle;
  const rngH = new RNG(5501);
  const hall = buildHouse(b, M, rngH, xH, zH, ryH, {
    style: 'gable', kind: 'gableFront', w: 4.3, d: 3.1, floors: 2, groundH: 2.45, floorH: 1.5,
    plaster: 'plasterCream', groundMat: 'brick', roof: 'roofTealFlat', pitch: 0.6, jetty: true, halfTimber: true,
    signIdx: 5, porch: true, arched: true, shutters: false, chimneys: 1, balcony: false, pitchOverride: 0.6,
  });
  smoke.push(...hall.smoke);
  // station clock on the front gable + pediment
  {
    const P = trs([xH, baseH, zH], [0, ryH, 0]);
    const cy = hall.top0 + hall.H + 0.66;
    b.addM(P, new THREE.CircleGeometry(0.62, 28), 'dial', [0, cy, 1.7]);
    b.addM(P, new THREE.TorusGeometry(0.64, 0.075, 8, 28), 'brass', [0, cy, 1.72]);
    b.addM(P, new THREE.CylinderGeometry(0.04, 0.04, 0.1, 8), 'gold', [0, cy, 1.76], [Math.PI / 2, 0, 0]);
    for (const [len, ang] of [[0.32, -5.32], [0.48, -0.95]]) {
      let a = ang;
      const Ph = P.clone().multiply(trs([0, cy, 1.78], [0, 0, a]));
      b.addM(Ph, new THREE.BoxGeometry(0.055, len, 0.035), 'clockHand', [0, len / 2 - 0.05, 0]);
    }
    // little brass ornament above clock
    b.addM(P, new THREE.SphereGeometry(0.12, 10, 8), 'gold', [0, hall.roofTop + hall.ridgeY - hall.roofTop + 0.9, 1.75]);
  }

  root.add(b.build('station'));
  root.userData.selectable = {
    id: 'station', title: 'Cloudline Station', subtitle: 'Cog railway · Sky Harbor line',
    description: 'Every quarter hour the little cog train climbs the island rim from Cloudline Station, carrying post, clock parts and passengers between the plaza and the outer districts. The canopy of wrought iron and glass was cast by Aether & Co. in 1887.',
    focus: { position: [Math.cos(A) * rMid, Py + 2.2, Math.sin(A) * rMid], distance: 26, height: 4.5, azimuth: A + 1.9 },
  };
  return { group: root, Py, smoke, hall, platformCenter: [Math.cos(A) * rMid, Py, Math.sin(A) * rMid] };
}

// ============================================================================ OBSERVATORY
export const OBSERVATORY = { x: -22.7, z: -14.3 };
export function buildObservatory(M) {
  const b = new StaticBuilder(M);
  const root = new THREE.Group(); root.name = 'observatory';
  const bx = OBSERVATORY.x, bz = OBSERVATORY.z;
  const baseY = terrainHeight(bx, bz);
  const ry = Math.atan2(-bx, -bz); // face the plaza
  root.position.set(bx, baseY, bz); root.rotation.y = ry;
  const rng = new RNG(7707);
  // terrace
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(4.4, 4.7, 1.5, 28), 'stoneWarm', [0, -0.35, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(4.55, 4.55, 0.22, 28), 'stone', [0, 0.5, 0]);
  const floorY = 0.62;
  // low parapet wall ring with an opening at the front (+Z) for the path
  const segs = 30;
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * TAU;
    // opening toward +Z (angle ~ PI/2 in xz where x=cos a, z=sin a)
    if (Math.abs(a - Math.PI / 2) < 0.3) continue;
    const rr = 4.28;
    b.addAt(new THREE.BoxGeometry(0.8, 0.62, 0.36), 'stoneWarm', [Math.cos(a) * rr, floorY + 0.31, Math.sin(a) * rr], [0, -a + Math.PI / 2, 0]);
    if (i % 3 === 0) b.addAt(new THREE.SphereGeometry(0.2, 8, 6), 'stone', [Math.cos(a) * rr, floorY + 0.78, Math.sin(a) * rr], [0, 0, 0], [1, 0.9, 1]);
  }
  // steps up to the terrace at the front
  for (let i = 0; i < 5; i++) {
    b.addAt(new THREE.BoxGeometry(2.2, 0.2, 0.5), 'stone', [0, floorY - 0.1 - i * 0.19, 4.7 + i * 0.42]);
  }
  // main round tower
  const towerR = 2.45, towerH = 6.7, towerY = floorY;
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(towerR, towerR + 0.22, towerH, 24), 'stoneWarm', [0, towerY + towerH / 2, 0]);
  for (let k = 0; k < 4; k++) {
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(towerR + 0.04, 0.075, 6, 28), 'stone', [0, towerY + 0.3 + k * 1.95, 0], [Math.PI / 2, 0, 0]);
  }
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(towerR + 0.14, towerR + 0.1, 0.3, 24), 'stone', [0, towerY + towerH - 0.15, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(towerR + 0.3, towerR + 0.3, 0.26, 24), 'brass', [0, towerY + towerH + 0.2, 0]);
  // tower door + windows
  const front = trs([0, towerY, towerR + 0.02], [0, 0, 0]);
  b.addM(front, makeArchGeometry(1.2, 2.1, 0.14, 0.5), 'woodDark', [0, 0, 0]);
  b.addM(front, makeArchFrameGeometry(1.2, 2.1, 0.16, 0.2), 'stone', [0, 0, 0.05]);
  b.addM(front, new THREE.BoxGeometry(2.0, 0.16, 0.55), 'stone', [0, 0.05, 0.28]);
  b.addM(front, new THREE.BoxGeometry(2.3, 0.2, 0.7), 'stoneWarm', [0, -0.1, 0.4]);
  // door lanterns
  for (const s of [-1, 1]) {
    b.addM(front, new THREE.BoxGeometry(0.17, 0.26, 0.17), 'lampGlass', [s * 0.95, 2.05, 0.16]);
    b.addM(front, new THREE.ConeGeometry(0.16, 0.14, 4), 'brass', [s * 0.95, 2.25, 0.16], [0, Math.PI / 4, 0]);
  }
  // winding slit windows on the tower
  for (let i = 0; i < 5; i++) {
    const a = [0.9, -0.7, 2.5, -2.4, 3.6][i];
    const yb = towerY + 1.3 + i * 0.95;
    const W = trs([Math.sin(a) * towerR, yb, Math.cos(a) * towerR], [0, a, 0]);
    b.addM(W, makeArchGeometry(0.42, 0.95, 0.1, 0.55), 'windowWarm', [0, 0, 0]);
    b.addM(W, makeArchFrameGeometry(0.42, 0.95, 0.09, 0.13), 'stone', [0, 0, 0.04]);
  }
  // annex (library / instrument room) to the left
  {
    const Pa = trs([-2.7, floorY, -0.4], [0, 0.25, 0]);
    b.addM(Pa, new THREE.BoxGeometry(2.6, 2.9, 2.9), 'plasterCream', [0, 1.45, 0]);
    b.addM(Pa, new THREE.BoxGeometry(2.8, 0.9, 3.1), 'stoneWarm', [0, 0.45, 0]);
    b.addM(Pa, makeRoofSlope(3.5, 2.1, 0.12, 0.12, 6, 4), 'roofTealFlat', [0, 3.55, 0], [0.66, 0, 0]);
    b.addM(Pa, makeRoofSlope(3.5, 2.1, 0.12, 0.12, 6, 4), 'roofTealFlat', [0, 3.55, 0], [0.66, Math.PI, 0]);
    for (const s of [-1, 1]) b.addM(Pa, makeGablePrism(3.0, 1.35, 0.22), 'plasterCream', [s * 1.3, 2.9, 0], [0, Math.PI / 2, 0]);
    b.addM(Pa, new THREE.BoxGeometry(3.6, 0.14, 0.24), 'roofTealFlat', [0, 3.6, 0]);
    // window facing front
    const Wf = Pa.clone().multiply(trs([0.2, 1.5, 1.46], [0, 0, 0]));
    b.addM(Wf, new THREE.CircleGeometry(0.5, 20), 'windowWarm', [0, 0, 0]);
    b.addM(Wf, new THREE.TorusGeometry(0.52, 0.09, 6, 20), 'woodDark', [0, 0, 0.03]);
    b.addM(Wf, new THREE.BoxGeometry(0.05, 0.9, 0.04), 'woodDark', [0, 0, 0.05]);
    b.addM(Wf, new THREE.BoxGeometry(0.9, 0.05, 0.04), 'woodDark', [0, 0, 0.05]);
    // dome-ish observatory lantern on annex roof
    b.addM(Pa, new THREE.CylinderGeometry(0.3, 0.5, 0.5, 8), 'brass', [0.4, 4.05, 0]);
    b.addM(Pa, new THREE.SphereGeometry(0.42, 12, 8, 0, TAU, 0, Math.PI / 2), 'copperAged', [0.4, 4.3, 0]);
    b.addM(Pa, new THREE.SphereGeometry(0.08, 8, 6), 'gold', [0.4, 4.82, 0]);
  }
  // instrument pedestals / sundial in the garden
  {
    const Pd = trs([2.6, floorY, 2.1]);
    b.addM(Pd, new THREE.CylinderGeometry(0.45, 0.65, 1.05, 10), 'stoneWarm', [0, 0.52, 0]);
    b.addM(Pd, new THREE.CylinderGeometry(0.72, 0.72, 0.14, 16), 'brass', [0, 1.1, 0]);
    // little gnomon
    b.addM(Pd, new THREE.ConeGeometry(0.12, 0.5, 4), 'brass', [0, 1.42, 0], [0, 0.7, 0.33]);
  }
  // sign on the tower front
  b.addM(front, new THREE.BoxGeometry(1.8, 0.42, 0.08), 'woodDark', [0, 3.05, 0.14]);
  b.addM(front, new THREE.BoxGeometry(1.66, 0.32, 0.05), 'sign7', [0, 3.05, 0.19]);

  // --- dynamic dome group
  const domeGroup = new THREE.Group();
  domeGroup.position.set(0, towerY + towerH + 0.33, 0);
  const db = new StaticBuilder(M);
  db.add(new THREE.CylinderGeometry(towerR + 0.15, towerR + 0.15, 0.55, 24, 1, true), 'stoneWarm', trs([0, 0.28, 0]));
  db.add(new THREE.SphereGeometry(towerR + 0.2, 28, 16, 0, TAU, 0, Math.PI / 2), 'copperAged', trs([0, 0.5, 0]));
  // copper ribs
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.3;
    if (Math.abs(a - Math.PI / 2) < 0.3) continue;
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const el = (k / 10) * Math.PI / 2;
      pts.push([Math.cos(a) * (towerR + 0.22) * Math.cos(el), 0.5 + (towerR + 0.22) * Math.sin(el), Math.sin(a) * (towerR + 0.22) * Math.cos(el)]);
    }
    for (let k = 0; k < 10; k++) db.beam(null, 'copper', pts[k], pts[k + 1], 0.07, 0.07, true);
  }
  db.add(new THREE.TorusGeometry(towerR + 0.22, 0.08, 6, 28), 'brass', trs([0, 0.52, 0], [Math.PI / 2, 0, 0]));
  // slit opening facing +Z
  db.add(new THREE.BoxGeometry(1.05, 2.75, 0.5), 'iron', trs([0, 1.5, towerR - 0.05], [0.22, 0, 0]));
  db.add(new THREE.BoxGeometry(1.25, 0.14, 0.62), 'brass', trs([0, 2.92, towerR - 0.32], [0.22, 0, 0]));
  db.add(new THREE.BoxGeometry(0.14, 2.85, 0.6), 'brass', trs([-0.56, 1.5, towerR - 0.05], [0.22, 0, 0]));
  db.add(new THREE.BoxGeometry(0.14, 2.85, 0.6), 'brass', trs([0.56, 1.5, towerR - 0.05], [0.22, 0, 0]));
  db.add(new THREE.SphereGeometry(0.2, 10, 8), 'gold', trs([0, towerR + 0.78, 0]));
  db.add(new THREE.CylinderGeometry(0.04, 0.05, 0.7, 6), 'brass', trs([0, towerR + 1.2, 0]));
  domeGroup.add(db.build('observatoryDome'));
  // telescope pivot inside the dome
  const telescopePivot = new THREE.Group();
  telescopePivot.position.set(0, 1.9, 0.4);
  const tb = new StaticBuilder(M);
  tb.add(new THREE.CylinderGeometry(0.2, 0.3, 0.5, 10), 'brass', trs([0, 0, 0], [Math.PI / 2, 0, 0]));
  const scope = new THREE.CylinderGeometry(0.27, 0.36, 3.6, 14);
  scope.rotateX(Math.PI / 2);
  tb.add(scope, 'brass', trs([0, 0, 1.5]));
  tb.add(new THREE.CylinderGeometry(0.4, 0.4, 0.5, 14), 'copperAged', trs([0, 0, 0.15], [Math.PI / 2, 0, 0]));
  tb.add(new THREE.CylinderGeometry(0.3, 0.3, 0.14, 14), 'copperAged', trs([0, 0, 3.28], [Math.PI / 2, 0, 0]));
  tb.add(new THREE.CylinderGeometry(0.11, 0.13, 0.7, 10), 'brass', trs([0, -0.34, 2.6], [Math.PI / 2, 0, 0]));
  telescopePivot.add(tb.build('telescope'));
  domeGroup.add(telescopePivot);
  root.add(domeGroup);

  // --- dynamic orrery group
  const orrery = new THREE.Group();
  orrery.position.set(2.35, floorY + 1.2, 1.9);
  const ob = new StaticBuilder(M);
  ob.add(new THREE.CylinderGeometry(0.14, 0.26, 0.75, 10), 'brass', trs([0, -0.42, 0]));
  ob.add(new THREE.CylinderGeometry(0.62, 0.72, 0.12, 16), 'brassDark', trs([0, -0.82, 0]));
  ob.add(new THREE.TorusGeometry(0.7, 0.05, 6, 24), 'copperAged', trs([0, 0.1, 0], [Math.PI / 2.6, 0, 0.2]));
  ob.add(new THREE.TorusGeometry(0.82, 0.04, 6, 24), 'brass', trs([0, -0.1, 0], [Math.PI / 2, 0, 0.6]));
  orrery.add(ob.build('orreryBase'));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), M.lampGlass);
  orrery.add(sun);
  const planets = [];
  const pDefs = [
    { r: 0.62, s: 0.085, mat: 'copper', speed: 1.9, phase: 0.3, tilt: 0.0 },
    { r: 0.86, s: 0.12, mat: 'paintedTeal', speed: 1.1, phase: 2.1, tilt: 0.12 },
    { r: 1.1, s: 0.1, mat: 'roofOchreFlat', speed: 0.72, phase: 4.0, tilt: -0.1 },
    { r: 1.34, s: 0.165, mat: 'brass', speed: 0.42, phase: 5.3, tilt: 0.06, moon: true },
  ];
  for (const pd of pDefs) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(pd.r, 0.012, 5, 48), M.brass);
    ring.rotation.x = Math.PI / 2 + pd.tilt;
    orrery.add(ring);
    const pivot = new THREE.Group();
    pivot.rotation.y = pd.phase;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, pd.r, 5), M.brass);
    arm.rotation.z = Math.PI / 2; arm.position.x = pd.r / 2;
    pivot.add(arm);
    const planet = new THREE.Mesh(new THREE.SphereGeometry(pd.s, 14, 10), M[pd.mat]);
    planet.position.set(pd.r, 0, 0);
    pivot.add(planet);
    if (pd.moon) {
      const mp = new THREE.Group();
      const moon = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), M.plasterWhite);
      moon.position.set(0.3, 0, 0);
      mp.add(moon);
      planet.add(mp);
      pivot.userData.moonPivot = mp;
    }
    orrery.add(pivot);
    planets.push({ pivot, speed: pd.speed });
  }
  // armillary equator ring that follows the hour
  const hourRing = new THREE.Group();
  const hr = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.03, 6, 48), M.copper);
  hourRing.add(hr);
  const marker = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), M.lampGlass);
  marker.position.set(1.5, 0, 0);
  hourRing.add(marker);
  hourRing.rotation.x = Math.PI / 2.3;
  orrery.add(hourRing);
  root.add(orrery);

  root.userData.selectable = {
    id: 'observatory', title: 'The Hall of Hours', subtitle: 'Astronomer’s observatory & orrery',
    description: 'Perched on the western knoll, the observatory keeps Aurelia’s calendar. Its copper dome follows the sun and moon, while the brass orrery tracks the Wanderers on their long orbits. The little kinetic model is driven by the same gearing that turns the tower clocks.',
    focus: { position: [bx, baseY + 6.2, bz], distance: 24, height: 6, azimuth: ry + Math.PI + 0.5 },
  };
  return {
    group: root, orrery, planets, hourRing, sun, domeGroup, telescopePivot, baseY, ry,
    update(time, hours, sunDirWorld) {
      // orrery
      for (const p of planets) {
        p.pivot.rotation.y += 0; // updated by caller-set absolute time below
      }
      const tm = time;
      planets.forEach((p, i) => {
        p.pivot.rotation.y = pDefs[i].phase + tm * pDefs[i].speed * 0.22;
        if (p.pivot.userData.moonPivot) p.pivot.userData.moonPivot.rotation.y = tm * 2.3;
      });
      hourRing.rotation.z = (hours / 24) * TAU;
      hourRing.rotation.y = tm * 0.02;
      // dome follows the sun by day, the moon by night
      if (sunDirWorld) {
        // world dir -> building local (rotate by -ry)
        const c = Math.cos(-ry), s = Math.sin(-ry);
        const lx = sunDirWorld.x * c + sunDirWorld.z * s;
        const lz = -sunDirWorld.x * s + sunDirWorld.z * c;
        let yaw = Math.atan2(lx, lz);
        let elev = Math.atan2(sunDirWorld.y, Math.hypot(lx, lz));
        domeGroup.rotation.y = lerp(domeGroup.rotation.y, yaw, 0.03);
        telescopePivot.rotation.x = lerp(telescopePivot.rotation.x, -clamp(elev, -0.15, 1.1) * 0.9, 0.03);
      }
    },
  };
}

// ============================================================================ AIRSHIP DOCK
export const DOCK = { angle: 4.55, r: 44.2 };
export function buildDock(M) {
  const b = new StaticBuilder(M);
  const root = new THREE.Group(); root.name = 'dock';
  const dx = Math.cos(DOCK.angle) * DOCK.r, dz = Math.sin(DOCK.angle) * DOCK.r;
  const baseY = terrainHeight(dx, dz);
  const ry = Math.atan2(-dx, -dz); // face island centre
  root.position.set(dx, baseY, dz); root.rotation.y = ry;
  const deckY = 4.2, R = 5.2;
  // legs with cross braces
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2;
    const lx = Math.cos(a) * (R - 0.7), lz = Math.sin(a) * (R - 0.7);
    // world position of foot to sample terrain
    const wx = dx + Math.cos(ry) * lx + Math.sin(ry) * lz;
    const wz = dz - Math.sin(ry) * lx + Math.cos(ry) * lz;
    const gy = terrainHeight(wx, wz) - baseY - 0.6;
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.2, 0.3, deckY - gy, 8), 'iron', [lx, (deckY + gy) / 2 - 0.15, lz]);
    b.addM(new THREE.Matrix4(), new THREE.BoxGeometry(0.9, 0.35, 0.9), 'stoneDark', [lx, gy + 0.3, lz]);
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(0.24, 0.05, 6, 10), 'brass', [lx, deckY - 1.2, lz], [Math.PI / 2, 0, 0]);
  }
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * TAU + 0.2, a1 = ((i + 1) / 8) * TAU + 0.2;
    const rr = R - 0.7, ym = deckY * 0.45 - 0.6;
    const p0 = [Math.cos(a0) * rr, deckY - 0.3, Math.sin(a0) * rr];
    const p1 = [Math.cos(a1) * rr, ym, Math.sin(a1) * rr];
    const p2 = [Math.cos(a1) * rr, deckY - 0.3, Math.sin(a1) * rr];
    b.beam(null, 'iron', p0, p1, 0.07, 0.07, true);
    b.beam(null, 'iron', p2, [Math.cos(a0) * rr, ym, Math.sin(a0) * rr], 0.07, 0.07, true);
    b.beam(null, 'iron', [Math.cos(a0) * rr, ym, Math.sin(a0) * rr], [Math.cos(a1) * rr, ym, Math.sin(a1) * rr], 0.08, 0.08, true);
  }
  // deck
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(R, R * 0.96, 0.36, 32), 'woodLight', [0, deckY - 0.18, 0]);
  b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(R, 0.13, 8, 40), 'brass', [0, deckY, 0], [Math.PI / 2, 0, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(R * 0.42, R * 0.42, 0.03, 28), 'woodDark', [0, deckY + 0.02, 0]);
  // compass star inlay
  for (let i = 0; i < 8; i++) {
    const a = i * TAU / 8;
    b.addAt(new THREE.ConeGeometry(0.2, 1.7, 4), i % 2 ? 'brass' : 'copperAged', [Math.cos(a) * 1.25, deckY + 0.045, Math.sin(a) * 1.25], [Math.PI / 2, -a + Math.PI / 2, 0], [1, 1, 0.1]);
  }
  // brass ring inlay
  b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(1.7, 0.05, 6, 36), 'brass', [0, deckY + 0.04, 0], [Math.PI / 2, 0, 0]);
  // plank seams
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    b.addAt(new THREE.BoxGeometry(0.045, 0.03, R * 1.5), 'woodDark', [Math.cos(a) * R * 0.55, deckY + 0.025, Math.sin(a) * R * 0.55], [0, -a + Math.PI / 2, 0]);
  }
  // railing around rim (leave opening at +Z for stairs and at right-front for mooring gangway)
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * TAU;
    // opening around +Z (a = PI/2) and around +X (a = 0) for gangway
    const openStairs = Math.abs(a - Math.PI / 2) < 0.42;
    const openGang = Math.abs(a - 0.15) < 0.26;
    if (openStairs || openGang) continue;
    const rr = R - 0.12;
    b.addAt(new THREE.CylinderGeometry(0.055, 0.065, 1.05, 6), 'iron', [Math.cos(a) * rr, deckY + 0.52, Math.sin(a) * rr]);
    if (i % 2 === 0) b.addAt(new THREE.SphereGeometry(0.075, 6, 5), 'brass', [Math.cos(a) * rr, deckY + 1.08, Math.sin(a) * rr]);
    // rails between
    const a2 = ((i + 1) / 40) * TAU;
    if (Math.abs(a2 - Math.PI / 2) < 0.42 || Math.abs(a2 - 0.15) < 0.26) continue;
    const p0 = [Math.cos(a) * rr, deckY + 1.0, Math.sin(a) * rr], p1 = [Math.cos(a2) * rr, deckY + 1.0, Math.sin(a2) * rr];
    b.beam(null, 'brass', p0, p1, 0.07, 0.07, true);
    b.beam(null, 'iron', [p0[0], deckY + 0.55, p0[2]], [p1[0], deckY + 0.55, p1[2]], 0.045, 0.045, true);
  }
  // stairs at front (+Z) down to the path
  {
    const steps = 16, sw = 2.1;
    const z0 = R - 0.05, z1 = R + 4.4;
    const gAt = (lx, lz) => { const wx = dx + Math.cos(ry) * lx + Math.sin(ry) * lz; const wz = dz - Math.sin(ry) * lx + Math.cos(ry) * lz; return terrainHeight(wx, wz) - baseY; };
    const g = Math.min(gAt(0, z1), gAt(0, z0 + 1.2));
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const zz = lerp(z0, z1, t);
      const y = lerp(deckY, g, (i + 1) / steps);
      b.addM(new THREE.Matrix4(), new THREE.BoxGeometry(sw, 0.22, (z1 - z0) / steps + 0.04), i % 3 === 0 ? 'brass' : 'woodLight', [0, y - 0.11, zz]);
    }
    for (const s of [-sw / 2 - 0.05, sw / 2 + 0.05]) {
      b.beam(null, 'woodDark', [s, deckY + 0.9, z0], [s, g + 0.9, z1], 0.1, 0.1, false);
      for (let k = 0; k <= 4; k++) {
        const t = k / 4, zz = lerp(z0, z1, t), y = lerp(deckY, g, t);
        b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.07, 0.08, 1.05, 6), 'iron', [s, y + 0.5, zz]);
        b.addM(new THREE.Matrix4(), new THREE.SphereGeometry(0.1, 8, 6), 'lampGlass', [s, y + 1.08, zz]);
        b.addM(new THREE.Matrix4(), new THREE.ConeGeometry(0.14, 0.12, 6), 'brass', [s, y + 1.2, zz]);
      }
    }
  }
  // mooring mast (tall lattice tower) at local (-0.6, -, -2.0)
  const mastX = -0.4, mastZ = -2.1, mastH = 14.5, mastR = 0.85;
  {
    for (const [ox, oz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      b.beam(null, 'iron', [mastX + ox * mastR, deckY, mastZ + oz * mastR], [mastX + ox * 0.32, deckY + mastH, mastZ + oz * 0.32], 0.16, 0.16, true);
    }
    for (let k = 0; k < 7; k++) {
      const y0 = deckY + (k / 7) * mastH, y1 = deckY + ((k + 1) / 7) * mastH;
      const r0 = lerp(mastR, 0.32, k / 7), r1 = lerp(mastR, 0.32, (k + 1) / 7);
      for (const [a, c] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) {
        b.beam(null, 'iron', [mastX + a[0] * r0, y0, mastZ + a[1] * r0], [mastX + c[0] * r1, y1, mastZ + c[1] * r1], 0.055, 0.055, true);
        // X brace
        b.beam(null, 'iron', [mastX + a[0] * r0, y0, mastZ + a[1] * r0], [mastX + c[0] * r0, y1, mastZ + c[1] * r0], 0.045, 0.045, true);
        b.beam(null, 'paintedRed', [mastX + c[0] * r0, y0, mastZ + c[1] * r0], [mastX + a[0] * r0, y1, mastZ + a[1] * r0], 0.045, 0.045, true);
      }
      b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(r1 + 0.05, 0.055, 6, 8), 'brass', [mastX, y1, mastZ], [Math.PI / 2, 0, 0]);
    }
    // top platform + cap + beacon
    const topY = deckY + mastH;
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(1.25, 1.05, 0.22, 12), 'brass', [mastX, topY + 0.1, mastZ]);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU;
      b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.04, 0.04, 0.75, 5), 'brass', [mastX + Math.cos(a) * 1.15, topY + 0.55, mastZ + Math.sin(a) * 1.15]);
    }
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(1.15, 0.045, 6, 20), 'brass', [mastX, topY + 0.95, mastZ], [Math.PI / 2, 0, 0]);
    b.addM(new THREE.Matrix4(), new THREE.SphereGeometry(0.28, 12, 10), 'lampGlass', [mastX, topY + 0.55, mastZ]);
    b.addM(new THREE.Matrix4(), new THREE.ConeGeometry(0.55, 0.9, 10), 'copperAged', [mastX, topY + 1.35, mastZ]);
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.03, 0.045, 1.0, 6), 'brass', [mastX, topY + 2.2, mastZ]);
    b.addM(new THREE.Matrix4(), new THREE.SphereGeometry(0.12, 8, 6), 'gold', [mastX, topY + 2.75, mastZ]);
    // mooring arm / ring reaching toward the airship side (+X)
    b.beam(null, 'brass', [mastX + 0.25, topY - 2.6, mastZ + 0.3], [mastX + 2.6, topY - 3.6, mastZ + 2.3], 0.12, 0.12, true);
    b.beam(null, 'iron', [mastX + 0.2, topY - 4.5, mastZ + 0.2], [mastX + 2.6, topY - 3.66, mastZ + 2.3], 0.07, 0.07, true);
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(0.3, 0.08, 8, 16), 'brass', [mastX + 2.65, topY - 3.65, mastZ + 2.35], [0.3, 0.7, 0]);
    // guy wires to deck anchors
    for (const [gx, gz] of [[3.8, 2.2], [-3.8, 2.2], [3.6, -3.2], [-3.6, -3.4]]) {
      b.beam(null, 'steelDark', [mastX, topY - 1.2, mastZ], [gx, deckY + 0.25, gz], 0.035, 0.035, true);
      b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.14, 0.18, 0.3, 8), 'iron', [gx, deckY + 0.15, gz]);
    }
  }
  // crane at local (3.1, -, -1.2)
  {
    const cx = 3.15, cz = -1.25;
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.22, 0.32, 4.2, 10), 'iron', [cx, deckY + 2.1, cz]);
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.5, 0.6, 0.5, 10), 'brass', [cx, deckY + 0.25, cz]);
    b.beam(null, 'brass', [cx, deckY + 4.0, cz], [cx + 2.9, deckY + 5.4, cz + 0.6], 0.18, 0.18, false);
    b.beam(null, 'paintedRed', [cx, deckY + 4.05, cz], [cx - 1.15, deckY + 3.35, cz - 0.25], 0.16, 0.16, false);
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.42, 0.42, 0.7, 10), 'stoneDark', [cx - 1.25, deckY + 3.2, cz - 0.27], [0, 0, Math.PI / 2]);
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.17, 0.17, 0.3, 10), 'brass', [cx, deckY + 4.25, cz], [0, 0, Math.PI / 2]);
    // cable + hook + crate
    const hx = cx + 2.65, hz = cz + 0.55;
    b.beam(null, 'steelDark', [hx, deckY + 5.32, hz], [hx, deckY + 1.75, hz], 0.035, 0.035, true);
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(0.13, 0.04, 6, 12), 'iron', [hx, deckY + 1.65, hz], [0, 0.6, 0]);
    b.addM(new THREE.Matrix4(), new THREE.BoxGeometry(0.95, 0.8, 0.95), 'woodLight', [hx, deckY + 1.0, hz], [0, 0.3, 0]);
    for (const s of [-1, 1]) {
      b.addM(new THREE.Matrix4(), new THREE.BoxGeometry(1.0, 0.08, 0.08), 'woodDark', [hx, deckY + 1.0 + s * 0.33, hz + 0.42], [0, 0.3, 0]);
      b.addM(new THREE.Matrix4(), new THREE.BoxGeometry(1.0, 0.08, 0.08), 'woodDark', [hx, deckY + 1.0 + s * 0.33, hz - 0.42], [0, 0.3, 0]);
    }
    b.beam(null, 'brass', [cx, deckY + 4.2, cz], [hx, deckY + 5.32, hz], 0.045, 0.045, true);
  }
  // ticket kiosk at local (-3.1, deck, 2.5)
  {
    const Pk = trs([-3.0, deckY, 2.45], [0, 0.55, 0]);
    b.addM(Pk, new THREE.BoxGeometry(2.2, 2.5, 1.7), 'wood', [0, 1.25, 0]);
    b.addM(Pk, new THREE.BoxGeometry(2.32, 0.5, 1.82), 'woodDark', [0, 0.25, 0]);
    b.addM(Pk, new THREE.BoxGeometry(2.4, 0.16, 1.9), 'woodDark', [0, 2.55, 0]);
    b.addM(Pk, makeRoofSlope(2.7, 1.35, 0.1, 0.12, 6, 4), 'roofTealFlat', [0, 3.15, 0], [0.62, 0, 0]);
    b.addM(Pk, makeRoofSlope(2.7, 1.35, 0.1, 0.12, 6, 4), 'roofTealFlat', [0, 3.15, 0], [0.62, Math.PI, 0]);
    for (const s of [-1, 1]) b.addM(Pk, makeGablePrism(1.9, 0.9, 0.2), 'plasterCream', [s * 1.1, 2.63, 0], [0, Math.PI / 2, 0]);
    // serving window on the +Z face
    b.addM(Pk, new THREE.BoxGeometry(1.25, 0.85, 0.08), 'windowWarm', [-0.25, 1.65, 0.87]);
    b.addM(Pk, new THREE.BoxGeometry(1.45, 0.12, 0.22), 'woodDark', [-0.25, 1.15, 0.9]);
    b.addM(Pk, new THREE.BoxGeometry(1.45, 0.12, 0.2), 'woodDark', [-0.25, 2.15, 0.9]);
    b.addM(Pk, new THREE.BoxGeometry(0.08, 0.9, 0.12), 'woodDark', [-0.25, 1.65, 0.9]);
    b.addM(Pk, new THREE.BoxGeometry(0.8, 1.9, 0.1), 'woodRed', [0.65, 1.2, 0.86]);
    b.addM(Pk, new THREE.BoxGeometry(1.9, 0.45, 0.08), 'woodDark', [0, 2.55, 0.88]);
    b.addM(Pk, new THREE.BoxGeometry(1.76, 0.34, 0.05), 'sign10', [0, 2.55, 0.94]);
    // counter pots & lantern
    b.addM(Pk, new THREE.SphereGeometry(0.15, 10, 8), 'lampGlass', [0.95, 2.1, 1.05]);
    b.addM(Pk, new THREE.ConeGeometry(0.18, 0.16, 6), 'brass', [0.95, 2.3, 1.05]);
  }
  // fuel tanks
  for (const [fx, fz, fr, fh] of [[2.2, 2.8, 0.55, 1.5], [3.4, 2.2, 0.45, 1.2]]) {
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(fr, fr, fh, 14), 'copperAged', [fx, deckY + 0.35 + fh / 2, fz]);
    b.addM(new THREE.Matrix4(), new THREE.SphereGeometry(fr, 14, 8, 0, TAU, 0, Math.PI / 2), 'copperAged', [fx, deckY + 0.35 + fh, fz]);
    for (const yy of [0.2, 0.55, 0.9]) b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(fr + 0.02, 0.045, 6, 14), 'brass', [fx, deckY + 0.35 + fh * yy, fz], [Math.PI / 2, 0, 0]);
    b.beam(null, 'copper', [fx, deckY + 0.35 + fh + fr * 0.8, fz], [fx - 0.5, deckY + 0.35 + fh + fr + 0.3, fz - 0.4], 0.08, 0.08, true);
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(0.11, 0.035, 6, 12), 'brass', [fx - 0.5, deckY + 0.35 + fh + fr + 0.3, fz - 0.4], [0, 0.7, 0]);
  }
  // deck props: crates, barrels, coiled rope, lanterns
  for (const [px, pz, s] of [[-1.4, 3.4, 0.65], [-0.6, 3.8, 0.5], [1.2, 3.6, 0.6], [-3.9, 0.3, 0.55]]) {
    addCrateAtLocal(b, px, deckY, pz, s, 0.4, 'woodLight');
  }
  for (const [px, pz] of [[-2.0, 3.9], [-1.6, 4.2], [4.1, -0.2], [-4.3, 1.2]]) addBarrelLocal(b, px, deckY, pz, 0.75);
  for (const [px, pz] of [[-4.2, 3.5], [4.4, 1.0]]) {
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(0.3, 0.11, 8, 16), 'wood', [px, deckY + 0.13, pz], [Math.PI / 2, 0, 0]);
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(0.28, 0.09, 8, 16), 'woodLight', [px, deckY + 0.3, pz], [Math.PI / 2, 0, 0.2]);
  }
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * TAU + 0.5;
    if (Math.abs(a - Math.PI / 2) < 0.5) continue;
    addLampPostAtLocal(b, Math.cos(a) * (R - 0.55), deckY, Math.sin(a) * (R - 0.55), { h: 2.6, scale: 0.8, glass: 'lampGlass' });
  }

  root.add(b.build('dock'));
  root.userData.selectable = {
    id: 'dock', title: 'Sky Harbor', subtitle: 'High-altitude airship landing',
    description: 'Suspended on iron stilts above the western meadows, Sky Harbor is where cargo airships moor to the great lattice mast. The brass crane swings supplies onto the deck, where they are lowered by lift to the town below. Aether tankers refuel from the copper reservoirs.',
    focus: { position: [dx, baseY + 9.0, dz], distance: 34, height: 11, azimuth: ry + Math.PI + 0.55 },
  };
  return { group: root, baseY, deckY, ry, deckCenter: [dx, baseY + deckY, dz], mastTopLocal: [mastX, deckY + mastH, mastZ] };
}

function addCrateAtLocal(b, px, y, pz, s, ry, mat) {
  const Pp = trs([px, y, pz], [0, ry, 0]);
  b.addM(Pp, new THREE.BoxGeometry(s, s, s), mat, [0, s / 2, 0]);
  for (const sy of [s * 0.2, s * 0.8]) b.addM(Pp, new THREE.BoxGeometry(s + 0.04, 0.06, 0.06), 'woodDark', [0, sy, s / 2 + 0.01]);
  b.addM(Pp, new THREE.BoxGeometry(0.07, s * 1.25, 0.05), 'woodDark', [0, s / 2, s / 2 + 0.02], [0, 0, Math.PI / 4]);
}
function addBarrelLocal(b, px, y, pz, s) {
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.3 * s, 0.3 * s, 0.75 * s, 10), 'wood', [px, y + 0.375 * s, pz]);
  for (const yy of [0.15, 0.6]) b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(0.31 * s, 0.03 * s, 6, 12), 'iron', [px, y + yy * s, pz], [Math.PI / 2, 0, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.26 * s, 0.26 * s, 0.04, 10), 'woodDark', [px, y + 0.76 * s, pz]);
}
function addLampPostAtLocal(b, px, y, pz, opts) {
  const base = b; // addLampPost writes world coords; for local decks we replicate a compact bollard lamp
  const P = trs([px, y, pz]);
  base.addM(P, new THREE.CylinderGeometry(0.15, 0.22, 0.28, 8), 'iron', [0, 0.14, 0]);
  base.addM(P, new THREE.CylinderGeometry(0.045, 0.07, 2.1, 8), 'iron', [0, 1.3, 0]);
  base.addM(P, new THREE.SphereGeometry(0.17, 10, 8), 'lampGlass', [0, 2.5, 0], [0, 0, 0], [1, 1.25, 1]);
  base.addM(P, new THREE.ConeGeometry(0.16, 0.16, 8), 'brass', [0, 2.78, 0]);
  base.addM(P, new THREE.TorusGeometry(0.09, 0.03, 6, 10), 'brass', [0, 2.02, 0], [Math.PI / 2, 0, 0]);
}

// ============================================================================ WINDMILL
export function buildWindmill(M, x, z, ry, index = 0, scale = 1) {
  const root = new THREE.Group(); root.name = 'windmill' + index;
  const baseY = terrainHeight(x, z);
  root.position.set(x, baseY, z); root.rotation.y = ry; root.scale.setScalar(scale);
  const rng = new RNG(9100 + index * 37);
  const b = new StaticBuilder(M);
  const H = 6.4;
  // octagonal tower
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(2.25, 2.45, 0.9, 8), 'stoneWarm', [0, 0.1, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(2.05, 2.25, 2.2, 8), 'stoneWarm', [0, 1.65, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(1.72, 2.05, 2.1, 8), 'plasterCream', [0, 3.8, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(1.45, 1.72, 2.0, 8), 'wood', [0, 5.85, 0]);
  // timber bands + brass rings
  for (const [yy, rr] of [[2.72, 2.08], [4.85, 1.74], [6.85, 1.47]]) {
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(rr, 0.08, 6, 8), 'woodDark', [0, yy, 0], [Math.PI / 2, 0, 0]);
  }
  // gallery
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(2.65, 2.3, 0.16, 12), 'woodDark', [0, 4.95, 0]);
  b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(2.62, 0.07, 6, 24), 'brass', [0, 5.02, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * TAU;
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.035, 0.04, 0.9, 5), 'iron', [Math.cos(a) * 2.58, 5.45, Math.sin(a) * 2.58]);
    const a2 = ((i + 1) / 20) * TAU;
    b.beam(null, 'iron', [Math.cos(a) * 2.58, 5.88, Math.sin(a) * 2.58], [Math.cos(a2) * 2.58, 5.88, Math.sin(a2) * 2.58], 0.045, 0.045, true);
  }
  // corbel brackets under gallery
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    b.beam(null, 'woodDark', [Math.cos(a) * 1.95, 4.2, Math.sin(a) * 1.95], [Math.cos(a) * 2.55, 4.9, Math.sin(a) * 2.55], 0.1, 0.12, false);
  }
  // door facing front (local +Z approximated by the flat between octagon vertices: rotate content by PI/8)
  {
    const rr = 2.24;
    const Wd = trs([0, 0.55, rr], [0, 0, 0]);
    b.addM(Wd, makeArchGeometry(1.15, 2.0, 0.14, 0.45), 'woodRed', [0, 0, 0]);
    b.addM(Wd, makeArchFrameGeometry(1.15, 2.0, 0.15, 0.22), 'stone', [0, 0, 0.04]);
    b.addM(Wd, new THREE.BoxGeometry(1.9, 0.16, 0.5), 'stone', [0, 0.04, 0.22]);
    b.addM(Wd, new THREE.BoxGeometry(0.14, 2.05, 0.06), 'brass', [0, 1.02, 0.12]);
    b.addM(Wd, new THREE.SphereGeometry(0.06, 8, 6), 'brass', [0.3, 1.0, 0.14]);
    b.addM(Wd, new THREE.BoxGeometry(0.2, 0.28, 0.2), 'lampGlass', [0.85, 2.2, 0.05]);
    b.addM(Wd, new THREE.ConeGeometry(0.18, 0.16, 4), 'brass', [0.85, 2.42, 0.05], [0, Math.PI / 4, 0]);
  }
  // windows on the tower
  for (const [a, yy] of [[0.9, 2.9], [-0.8, 4.2], [2.4, 3.6], [-2.2, 5.6], [0.5, 6.2]]) {
    const rr = 1.95 - (yy - 2.7) * 0.12 + 0.2;
    const W = trs([Math.sin(a) * rr, yy, Math.cos(a) * rr], [0, a, 0]);
    b.addM(W, makeArchGeometry(0.5, 0.9, 0.1, 0.55), rng.chance(0.6) ? 'windowWarm' : 'windowCool', [0, 0, 0]);
    b.addM(W, makeArchFrameGeometry(0.5, 0.9, 0.09, 0.14), 'woodDark', [0, 0, 0.04]);
  }
  // cap (ogee roof)
  const capY = 6.86;
  const cap = makeOnionRoof(2.05, 2.45, 8, 'ogee');
  b.addM(new THREE.Matrix4(), cap, 'roofTealFlat', [0, capY, 0]);
  b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(2.07, 0.09, 6, 8), 'brass', [0, capY + 0.02, 0], [Math.PI / 2, 0, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.04, 0.07, 1.1, 6), 'brass', [0, capY + 2.8, 0]);
  b.addM(new THREE.Matrix4(), new THREE.SphereGeometry(0.15, 10, 8), 'gold', [0, capY + 3.1, 0]);
  // tail pole
  b.beam(null, 'woodDark', [0, 8.0, -1.5], [0, 0.7, -3.2], 0.13, 0.13, false);
  root.add(b.build('windmillTower'));

  // --- sails (dynamic)
  const hubY = 7.85, hubZ = 2.35;
  const sails = new THREE.Group();
  sails.position.set(0, hubY, hubZ);
  const sb = new StaticBuilder(M);
  // hub + shaft
  sb.add(new THREE.CylinderGeometry(0.36, 0.42, 0.6, 14), 'brass', trs([0, 0, 0.0], [Math.PI / 2, 0, 0]));
  sb.add(new THREE.SphereGeometry(0.3, 12, 8), 'brassDark', trs([0, 0, 0.36]));
  sb.add(new THREE.TorusGeometry(0.38, 0.06, 6, 16), 'copper', trs([0, 0, 0.26]));
  sb.add(new THREE.CylinderGeometry(0.15, 0.15, 1.4, 8), 'iron', trs([0, 0, -0.75], [Math.PI / 2, 0, 0]));
  for (let k = 0; k < 4; k++) {
    const arm = trs([0, 0, 0], [0, 0, k * Math.PI / 2 + index * 0.5]);
    // main spar
    sb.addM(arm, new THREE.BoxGeometry(0.15, 5.1, 0.13), 'woodDark', [0, 2.55, 0.16]);
    sb.addM(arm, new THREE.BoxGeometry(0.11, 0.5, 0.11), 'woodDark', [0, 0.2, 0.16]);
    // sail frame & cloth (offset sideways for a pinwheel feel)
    const sx = 0.72;
    sb.addM(arm, new THREE.BoxGeometry(0.07, 4.15, 0.08), 'wood', [sx - 0.42, 2.75, 0.22]);
    sb.addM(arm, new THREE.BoxGeometry(0.07, 4.15, 0.08), 'wood', [sx + 0.5, 2.75, 0.22]);
    for (let j = 0; j < 7; j++) {
      sb.addM(arm, new THREE.BoxGeometry(1.0, 0.055, 0.06), 'wood', [sx + 0.04, 0.78 + j * 0.65, 0.23]);
    }
    sb.addM(arm, new THREE.BoxGeometry(0.86, 3.95, 0.035), 'fabricCream', [sx + 0.04, 2.75, 0.26]);
    // reefing ribbons
    for (let j = 0; j < 4; j++) sb.addM(arm, new THREE.BoxGeometry(0.9, 0.05, 0.05), index === 1 ? 'awningRed' : 'awningTeal', [sx + 0.04, 1.2 + j * 1.05, 0.29]);
    // tip finial
    sb.addM(arm, new THREE.SphereGeometry(0.09, 8, 6), 'brass', [0, 5.15, 0.16]);
  }
  sails.add(sb.build('windmillSails'));
  root.add(sails);

  root.userData.selectable = {
    id: 'windmill' + index, title: index === 1 ? 'The Old Mill' : 'Aether Windmill ' + String.fromCharCode(65 + index),
    subtitle: 'Wind-driven grist & saw mill',
    description: 'Aurelia’s windmills turn the island’s steady west wind into torque for grinding grain, sawing timber and pumping aether. Their sails are reefed by the miller whenever the weather turns; the great brake wheel inside meshes with a lantern pinion on the millstone shaft.',
    focus: { position: [x, baseY + 6.5, z], distance: 24, height: 5, azimuth: ry + 0.9 },
  };
  return { group: root, sails, x, z, baseY, hubY, speed: 0.55 + index * 0.07, phase: index * 1.7, smoke: [] };
}

// ============================================================================ AETHER BEACON
export const BEACON = { angle: 0.18, r: 45.0 };
export function buildBeacon(M) {
  const b = new StaticBuilder(M);
  const root = new THREE.Group(); root.name = 'beacon';
  const bx = Math.cos(BEACON.angle) * BEACON.r, bz = Math.sin(BEACON.angle) * BEACON.r;
  const baseY = terrainHeight(bx, bz);
  const ry = Math.atan2(-bx, -bz);
  root.position.set(bx, baseY, bz); root.rotation.y = ry;
  // base plinth & steps
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(3.2, 3.5, 1.1, 20), 'stoneWarm', [0, 0.05, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(2.75, 2.95, 1.0, 20), 'stone', [0, 1.0, 0]);
  for (let i = 0; i < 4; i++) b.addAt(new THREE.BoxGeometry(2.0, 0.2, 0.55), 'stoneWarm', [0, 0.62 - i * 0.2, 3.35 + i * 0.45]);
  // tapered tower
  const H = 13.6, r0 = 2.35, r1 = 1.5, y0 = 1.5;
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(r1, r0, H, 20), 'stoneWarm', [0, y0 + H / 2, 0]);
  // spiral brass band & stone rings
  for (let k = 0; k < 5; k++) {
    const yy = y0 + 1.3 + k * 2.65;
    const rr = lerp(r0, r1, (yy - y0) / H) + 0.05;
    b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(rr, 0.12, 8, 24), k % 2 ? 'stone' : 'brass', [0, yy, 0], [Math.PI / 2, 0, 0]);
  }
  // door (facing +Z) + steps
  {
    const Wd = trs([0, 2.0, r0 - 0.1], [0, 0, 0]);
    b.addM(Wd, makeArchGeometry(1.3, 2.2, 0.2, 0.5), 'paintedTeal', [0, 0, 0]);
    b.addM(Wd, makeArchFrameGeometry(1.3, 2.2, 0.2, 0.28), 'brass', [0, 0, 0.05]);
    b.addM(Wd, new THREE.SphereGeometry(0.08, 8, 6), 'gold', [0.4, 1.0, 0.18]);
    b.addM(Wd, new THREE.BoxGeometry(0.17, 0.28, 0.17), 'lampGlass', [-1.1, 2.3, 0.25]);
    b.addM(Wd, new THREE.BoxGeometry(0.17, 0.28, 0.17), 'lampGlass', [1.1, 2.3, 0.25]);
  }
  // windows spiralling up the tower (some lit)
  for (let i = 0; i < 7; i++) {
    const yy = 4.4 + i * 1.35;
    const a = 0.5 + i * 1.15;
    const rr = lerp(r0, r1, (yy - y0) / H) - 0.06;
    const W = trs([Math.sin(a) * rr, yy, Math.cos(a) * rr], [0, a, 0]);
    b.addM(W, makeArchGeometry(0.55, 0.95, 0.12, 0.55), i % 3 === 1 ? 'windowCool' : 'windowWarm', [0, 0, 0]);
    b.addM(W, makeArchFrameGeometry(0.55, 0.95, 0.1, 0.16), 'brass', [0, 0, 0.03]);
  }
  // gallery at the top of the tower
  const galY = y0 + H;
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(2.7, 2.3, 0.3, 24), 'stone', [0, galY + 0.1, 0]);
  b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(2.68, 0.09, 6, 36), 'brass', [0, galY + 0.27, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU;
    b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.04, 0.05, 0.95, 5), 'iron', [Math.cos(a) * 2.55, galY + 0.72, Math.sin(a) * 2.55]);
    const a2 = ((i + 1) / 24) * TAU;
    b.beam(null, 'iron', [Math.cos(a) * 2.55, galY + 1.2, Math.sin(a) * 2.55], [Math.cos(a2) * 2.55, galY + 1.2, Math.sin(a2) * 2.55], 0.055, 0.055, true);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    b.beam(null, 'stone', [Math.cos(a) * 1.7, galY - 1.4, Math.sin(a) * 1.7], [Math.cos(a) * 2.4, galY - 0.05, Math.sin(a) * 2.4], 0.16, 0.2, false);
  }
  // lantern room: 8 iron posts, glass cylinder, brass Astragals, copper cap
  const lrY = galY + 0.25, lrH = 2.5, lrR = 1.5;
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(lrR, lrR + 0.15, 0.45, 24), 'brass', [0, lrY + 0.22, 0]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU + 0.2;
    b.addM(new THREE.Matrix4(), new THREE.BoxGeometry(0.12, lrH, 0.12), 'iron', [Math.cos(a) * lrR, lrY + 0.4 + lrH / 2, Math.sin(a) * lrR]);
  }
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(lrR + 0.1, lrR + 0.1, 0.22, 24), 'brass', [0, lrY + 0.42 + lrH, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(lrR - 0.05, lrR - 0.05, 0.14, 24), 'brass', [0, lrY + 0.42 + lrH * 0.5, 0]);
  // cap: ribbed copper bell + lantern finial
  const capY = lrY + 0.55 + lrH;
  const capGeo = makeOnionRoof(1.95, 2.4, 16, 'ogee');
  b.addM(new THREE.Matrix4(), capGeo, 'copperAged', [0, capY, 0]);
  b.addM(new THREE.Matrix4(), new THREE.TorusGeometry(1.96, 0.1, 6, 28), 'brass', [0, capY + 0.02, 0], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * TAU;
    b.beam(null, 'copper', [Math.cos(a) * 1.92, capY + 0.15, Math.sin(a) * 1.92], [Math.cos(a) * 0.08, capY + 2.32, Math.sin(a) * 0.08], 0.055, 0.055, true);
  }
  b.addM(new THREE.Matrix4(), new THREE.SphereGeometry(0.3, 14, 10), 'gold', [0, capY + 2.55, 0]);
  b.addM(new THREE.Matrix4(), new THREE.CylinderGeometry(0.035, 0.055, 1.6, 6), 'brass', [0, capY + 3.35, 0]);
  b.addM(new THREE.Matrix4(), new THREE.SphereGeometry(0.13, 8, 6), 'gold', [0, capY + 4.1, 0]);
  // sign board over door
  b.addAt(new THREE.BoxGeometry(2.0, 0.46, 0.1), 'woodDark', [0, 4.0, 2.35]);
  b.addAt(new THREE.BoxGeometry(1.84, 0.34, 0.05), 'sign11', [0, 4.0, 2.41]);
  // attendant's cottage attached at back-left
  {
    const Pc = trs([-3.4, 0, -0.8], [0, 0.45, 0]);
    b.addM(Pc, new THREE.BoxGeometry(2.5, 2.6, 2.1), 'plasterCream', [0, 1.3, 0]);
    b.addM(Pc, new THREE.BoxGeometry(2.7, 1.0, 2.3), 'stoneWarm', [0, 0.45, 0]);
    b.addM(Pc, makeRoofSlope(2.95, 1.85, 0.12, 0.12, 6, 4), 'roofTealFlat', [0, 2.62, 0], [0.72, 0, 0]);
    b.addM(Pc, makeRoofSlope(2.95, 1.85, 0.12, 0.12, 6, 4), 'roofTealFlat', [0, 2.62, 0], [0.72, Math.PI, 0]);
    for (const s of [-1, 1]) b.addM(Pc, makeGablePrism(2.1, 1.12, 0.2), 'plasterCream', [s * 1.15, 2.62, 0], [0, Math.PI / 2, 0]);
    b.addM(Pc, new THREE.BoxGeometry(3.0, 0.12, 0.2), 'roofTealFlat', [0, 2.72, 0]);
    b.addM(Pc, new THREE.BoxGeometry(0.9, 1.3, 0.08), 'windowWarm', [0.5, 1.7, 1.07]);
    b.addM(Pc, new THREE.BoxGeometry(1.06, 0.12, 0.2), 'woodDark', [0.5, 1.0, 1.1]);
    b.addM(Pc, new THREE.BoxGeometry(0.8, 1.8, 0.1), 'woodRed', [-0.65, 1.4, 1.07]);
    b.addM(Pc, new THREE.BoxGeometry(0.52, 1.5, 0.52), 'brick', [0.5, 3.3, -0.4]);
    b.addM(Pc, new THREE.BoxGeometry(0.66, 0.12, 0.66), 'stone', [0.5, 4.08, -0.4]);
  }
  // wall lanterns & props
  addLampPostAtLocal(b, 2.2, 0.45, 3.1, {});
  addBarrelLocal(b, -2.0, 0.55, 2.8, 0.9);
  addCrateAtLocal(b, 1.4, 0.5, 3.2, 0.6, 0.3, 'woodLight');

  root.add(b.build('beacon'));
  // dynamic rotating beams: lens group
  const lensY = lrY + 0.42 + lrH * 0.5;
  const beamPivot = new THREE.Group();
  beamPivot.position.set(0, lensY, 0.0);
  const gl = new THREE.CylinderGeometry(lrR - 0.16, lrR - 0.16, 1.15, 20, 1, true);
  const glassMesh = new THREE.Mesh(gl, M.glass);
  glassMesh.renderOrder = 2;
  beamPivot.add(glassMesh);
  const lb = new StaticBuilder(M);
  lb.add(new THREE.CylinderGeometry(lrR - 0.2, lrR - 0.2, lrH - 0.2, 16, 1, true), 'glass', trs([0, 0, 0]));
  lb.add(new THREE.CylinderGeometry(0.55, 0.65, 0.7, 16), 'brass', trs([0, -0.45, 0]));
  // Fresnel lens rings (emissive)
  for (let k = 0; k < 4; k++) {
    lb.add(new THREE.TorusGeometry(0.5 + (k % 2) * 0.12, 0.08, 8, 20), 'lampGlass', trs([0, -0.05 + k * 0.24, 0], [Math.PI / 2, 0, 0]));
  }
  lb.add(new THREE.CylinderGeometry(0.26, 0.3, 0.95, 14), 'lampGlass', trs([0, 0.3, 0]));
  lb.add(new THREE.ConeGeometry(0.5, 0.34, 14), 'brass', trs([0, 0.95, 0]));
  lb.add(new THREE.CylinderGeometry(0.06, 0.08, 0.45, 8), 'brass', trs([0, 1.2, 0]));
  lb.add(new THREE.SphereGeometry(0.12, 10, 8), 'lampGlass', trs([0, 1.5, 0]));
  beamPivot.add(lb.build('beaconLens'));

  // beam shader material
  const beamUniforms = { uColor: { value: new THREE.Color(1.0, 0.82, 0.5) }, uOpacity: { value: 0.0 } };
  const beamMat = new THREE.ShaderMaterial({
    uniforms: beamUniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 uColor; uniform float uOpacity; varying vec2 vUv;
      void main(){ float along = vUv.y; float fade = pow(along, 2.4) * smoothstep(0.0, 0.06, along); float edge = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x); float a = fade * edge * uOpacity; gl_FragColor = vec4(uColor * a, a); }`,
  });
  // cone beams pointing +X, with apex near the lens; default cone is centered with apex up; rotate Z -PI/2 to point +X
  // narrow end at +Y (uv.y = 1), wide end at -Y (uv.y = 0); shift so the narrow end sits at the lens origin
  const beamGeo = new THREE.CylinderGeometry(0.2, 3.6, 42, 24, 8, true);
  beamGeo.translate(0, -21, 0);
  const beam1 = new THREE.Mesh(beamGeo, beamMat);
  beam1.rotation.z = Math.PI / 2; // -Y -> +X
  beam1.renderOrder = 3;
  const beam2 = new THREE.Mesh(beamGeo, beamMat);
  beam2.rotation.z = -Math.PI / 2;
  beam2.renderOrder = 3;
  beamPivot.add(beam1, beam2);
  root.add(beamPivot);
  // Point light for the beacon
  const lampLight = new THREE.PointLight(0xffcf88, 0, 55, 1.8);
  lampLight.position.set(0, lensY, 0);
  root.add(lampLight);

  root.userData.selectable = {
    id: 'beacon', title: 'The Aether Beacon', subtitle: 'Lighthouse of the upper sky',
    description: 'The easternmost tower of Aurelia. Its Fresnel lens is turned by a belt from the under-island engine and sweeps twin amber beams through the cloud sea at night, guiding airships home. The keeper’s cottage and the little Aether engine at its base are the first lights seen by travellers.',
    focus: { position: [bx, baseY + 12.5, bz], distance: 38, height: 14, azimuth: ry + Math.PI + 0.6 },
  };
  return {
    group: root, beamPivot, beamUniforms, lampLight, baseY, ry, lensLocalY: lensY,
    lensWorld: new THREE.Vector3(bx, baseY + lensY, bz), bx, bz,
    update(time, env) {
      const night = env.lamp;
      beamUniforms.uOpacity.value = (0.05 + 0.32 * night) * (1 - env.cloudCover * 0.35);
      lampLight.intensity = (0.4 + 14 * night) * (1 - env.cloudCover * 0.2);
    },
  };
}

// helper usable by town.js for local-frame props
export { addLampPostAtLocal };

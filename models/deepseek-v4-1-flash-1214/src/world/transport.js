// Transportation & living-world actors:
//  - Cloudline Express: steam locomotive + three carriages with station dwell state machine
//  - Airship fleet (passenger liner, cargo freighter, harbour skiff) on closed 3D splines
//  - The Ascenseur: plaza observation lift with glass carriage and counterweight
//  - Wind-driven cloth flags and tower banners (vertex-shader waving)
//  - Flocks of birds and inhabitants strolling the plaza, ring road and lake promenade
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { StaticBuilder, trs, makeGablePrism, makeOnionRoof, makeRoofSlope } from '../core/builder.js';
import {
  TAU, clamp, lerp, mod, fract, damp, smoothstep, smootherstep, wrapAngle, RNG, hash2,
} from '../core/utils.js';
import {
  WORLD, LAKE, lakePoint, terrainHeight, lakeCoords, islandRadius,
} from './geography.js';
import { trackPoint, trackBaseY, RAIL_TOP_OFF, TRACK_R } from './rail.js';
import { STATION } from './landmarks.js';

const UP = new THREE.Vector3(0, 1, 0);
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// =====================================================================================
// 1. TRAIN
// =====================================================================================

function buildTrainPath(gap) {
  const pts = [];
  const a0 = gap.a0, a1 = gap.a1;
  const span = TAU - (a1 - a0);
  const n = Math.ceil(span / 0.006);
  for (let i = 0; i <= n; i++) {
    const th = a1 + span * (i / n);
    const p = trackPoint(th);
    pts.push([p.x, p.y, p.z]);
  }
  const A = trackPoint(a0), B = trackPoint(a1);
  const chordN = Math.max(8, Math.ceil(A.distanceTo(B) / 0.3));
  for (let i = 1; i < chordN; i++) {
    const t = i / chordN;
    pts.push([lerp(A.x, B.x, t), lerp(A.y, B.y, t), lerp(A.z, B.z, t)]);
  }
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1], pts[i][2] - pts[i - 1][2]));
  const total = cum[cum.length - 1];
  function sample(s, out) {
    s = mod(s, total);
    let lo = 0, hi = cum.length - 1;
    while (lo + 1 < hi) { const mid = (lo + hi) >> 1; if (cum[mid] <= s) lo = mid; else hi = mid; }
    const seg = cum[hi] - cum[lo] || 1e-6, t = (s - cum[lo]) / seg;
    const a = pts[lo], b = pts[hi];
    out.x = lerp(a[0], b[0], t); out.y = lerp(a[1], b[1], t); out.z = lerp(a[2], b[2], t);
    const l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1e-6;
    out.tx = (b[0] - a[0]) / l; out.tz = (b[2] - a[2]) / l; out.ty = (b[1] - a[1]) / seg;
    return out;
  }
  // location of the station along the path
  let stationS = 0, best = 1e9;
  for (let i = 0; i < pts.length; i++) {
    const ang = Math.atan2(pts[i][2], pts[i][0]);
    const d = Math.abs(wrapAngle(ang - STATION.angle));
    // skip points that lie on the straight bridge chord
    if (Math.sign(Math.sin(ang - a0)) !== Math.sign(Math.sin(ang - a1)) && Math.abs(wrapAngle(ang - (a0 + a1) / 2)) < (a1 - a0) / 2) continue;
    if (d < best) { best = d; stationS = cum[i]; }
  }
  let startS = 0; best = 1e9;
  for (let i = 0; i < pts.length; i++) {
    const ang = Math.atan2(pts[i][2], pts[i][0]);
    const d = Math.abs(wrapAngle(ang - 0.42));
    if (d < best) { best = d; startS = cum[i]; }
  }
  return { pts, cum, total, sample, stationS, startS };
}

function addWheelSet(M, group, x, radius, gauge, wheels, zOff = 0) {
  for (const side of [-1, 1]) {
    const wg = new THREE.Group();
    wg.position.set(x, radius, side * gauge / 2);
    const sb = new StaticBuilder(M);
    const tire = new THREE.CylinderGeometry(radius, radius, 0.13, 20).rotateX(Math.PI / 2);
    sb.addAt(tire, 'iron', [0, 0, 0]);
    sb.addAt(new THREE.TorusGeometry(radius - 0.01, 0.055, 6, 20), 'steel', [0, 0, 0]);
    const inner = new THREE.CylinderGeometry(radius * 0.78, radius * 0.78, 0.15, 18).rotateX(Math.PI / 2);
    sb.addAt(inner, side < 0 ? 'paintedRed' : 'paintedTeal', [0, 0, 0.01]);
    // spokes
    for (let k = 0; k < 6; k++) {
      const a = k * TAU / 6;
      sb.addAt(new THREE.BoxGeometry(radius * 1.35, 0.075, 0.11), 'iron', [0, 0, 0.06], [0, 0, a]);
    }
    sb.addAt(new THREE.CylinderGeometry(radius * 0.24, radius * 0.24, 0.24, 12).rotateX(Math.PI / 2), 'brassPolished', [0, 0, 0]);
    // crank pin
    sb.addAt(new THREE.CylinderGeometry(0.085, 0.085, 0.3, 8).rotateX(Math.PI / 2), 'brass', [radius * 0.42, 0, 0.16]);
    wg.add(sb.build('wheel'));
    group.add(wg);
    wheels.push({ group: wg, side, x, radius });
  }
}

function buildLocomotive(M) {
  const g = new THREE.Group(); g.name = 'locomotive';
  const sb = new StaticBuilder(M);
  const gauge = 0.74;
  // underframe
  sb.addAt(new THREE.BoxGeometry(3.9, 0.26, 1.18), 'iron', [0, 0.62, 0]);
  sb.addAt(new THREE.BoxGeometry(3.7, 0.12, 1.3), 'woodDark', [0, 0.77, 0]);
  // running boards & skirts
  for (const s of [-1, 1]) {
    sb.addAt(new THREE.BoxGeometry(3.4, 0.1, 0.3), 'brassDark', [0.1, 0.98, s * 0.62]);
    sb.addAt(new THREE.BoxGeometry(1.55, 0.5, 0.06), 'paintedTeal', [0.75, 0.72, s * 0.62]);
    sb.addAt(new THREE.BoxGeometry(1.55, 0.06, 0.065), 'gold', [0.75, 0.82, s * 0.65]);
    // cylinders & slide bars at front
    sb.addAt(new THREE.CylinderGeometry(0.25, 0.27, 0.75, 14).rotateX(Math.PI / 2), 'iron', [0.0, 0.62, s * 0.56]);
    sb.addAt(new THREE.CylinderGeometry(0.285, 0.285, 0.1, 14).rotateX(Math.PI / 2), 'brass', [0.28, 0.62, s * 0.56]);
    sb.addAt(new THREE.CylinderGeometry(0.285, 0.285, 0.1, 14).rotateX(Math.PI / 2), 'brass', [-0.28, 0.62, s * 0.56]);
    sb.addAt(new THREE.CylinderGeometry(0.34, 0.34, 0.09, 16).rotateX(Math.PI / 2), 'brassPolished', [0.39, 0.62, s * 0.56]);
  }
  // buffer beam + buffers + cowcatcher
  sb.addAt(new THREE.BoxGeometry(0.18, 0.42, 1.35), 'paintedRed', [2.08, 0.72, 0]);
  for (const s of [-1, 1]) {
    sb.addAt(new THREE.CylinderGeometry(0.085, 0.085, 0.34, 10).rotateX(Math.PI / 2), 'steel', [2.24, 0.72, s * 0.42]);
    sb.addAt(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 12).rotateX(Math.PI / 2), 'brassPolished', [2.42, 0.72, s * 0.42]);
  }
  // cowcatcher: inclined iron slats
  for (let k = 0; k < 7; k++) {
    const z = -0.48 + k * 0.16;
    sb.addAt(new THREE.BoxGeometry(0.9, 0.07, 0.07), 'iron', [2.38 + (k === 0 || k === 6 ? -0.14 : 0), 0.28, z], [0, 0, -0.42]);
  }
  sb.addAt(new THREE.BoxGeometry(0.1, 0.1, 1.08), 'iron', [2.0, 0.22, 0]);
  sb.addAt(new THREE.BoxGeometry(0.1, 0.1, 0.8), 'iron', [2.5, 0.2, 0]);
  // boiler (horizontal along X)
  const boiler = new THREE.CylinderGeometry(0.56, 0.56, 2.25, 24).rotateZ(Math.PI / 2);
  sb.addAt(boiler, 'paintedTeal', [0.72, 1.52, 0]);
  // boiler bands
  for (const x of [-0.05, 0.5, 1.05, 1.55]) {
    sb.addAt(new THREE.TorusGeometry(0.575, 0.04, 6, 26).rotateY(Math.PI / 2), 'brassPolished', [x, 1.52, 0]);
  }
  // smokebox (front) + door + strap hinge
  sb.addAt(new THREE.CylinderGeometry(0.6, 0.6, 0.55, 24).rotateZ(Math.PI / 2), 'iron', [1.58, 1.52, 0]);
  sb.addAt(new THREE.TorusGeometry(0.6, 0.055, 6, 26).rotateY(Math.PI / 2), 'brass', [1.86, 1.52, 0]);
  sb.addAt(new THREE.CylinderGeometry(0.47, 0.5, 0.12, 20).rotateZ(Math.PI / 2), 'ironLight', [1.91, 1.52, 0]);
  sb.addAt(new THREE.BoxGeometry(0.06, 0.08, 0.94), 'brassPolished', [1.98, 1.52, 0]);
  sb.addAt(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 10).rotateZ(Math.PI / 2), 'brassPolished', [2.0, 1.52, 0]);
  // chimney (flared)
  sb.addAt(new THREE.CylinderGeometry(0.17, 0.2, 0.62, 14), 'iron', [1.42, 2.36, 0]);
  sb.addAt(new THREE.CylinderGeometry(0.3, 0.19, 0.3, 14), 'brassDark', [1.42, 2.8, 0]);
  sb.addAt(new THREE.TorusGeometry(0.3, 0.06, 6, 18), 'brassPolished', [1.42, 2.95, 0]);
  sb.addAt(new THREE.TorusGeometry(0.2, 0.04, 6, 18), 'brass', [1.42, 2.08, 0]);
  // steam dome & sand dome & whistle
  sb.addAt(new THREE.CylinderGeometry(0.22, 0.27, 0.42, 14), 'brassPolished', [0.55, 2.24, 0]);
  sb.addAt(new THREE.SphereGeometry(0.22, 12, 8, 0, TAU, 0, Math.PI / 2), 'brassPolished', [0.55, 2.45, 0]);
  sb.addAt(new THREE.CylinderGeometry(0.16, 0.2, 0.26, 12), 'paintedRed', [0.05, 2.16, 0]);
  sb.addAt(new THREE.CylinderGeometry(0.045, 0.055, 0.34, 8), 'brassPolished', [0.24, 2.45, 0]);
  sb.addAt(new THREE.ConeGeometry(0.075, 0.14, 8), 'brassPolished', [0.24, 2.68, 0]);
  // bell on arch
  sb.addAt(new THREE.BoxGeometry(0.06, 0.34, 0.06), 'brass', [0.95, 2.2, 0]);
  sb.addAt(new THREE.SphereGeometry(0.12, 10, 8, 0, TAU, 0, Math.PI * 0.62), 'gold', [0.95, 2.4, 0]);
  // headlamp
  sb.addAt(new THREE.BoxGeometry(0.3, 0.34, 0.34), 'brass', [1.9, 2.17, 0]);
  sb.addAt(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 14).rotateZ(Math.PI / 2), 'lampGlass', [2.07, 2.17, 0]);
  sb.addAt(new THREE.ConeGeometry(0.25, 0.16, 4), 'brassDark', [1.9, 2.42, 0], [0, Math.PI / 4, 0]);
  // handrails along boiler
  for (const s of [-1, 1]) {
    sb.addAt(new THREE.CylinderGeometry(0.025, 0.025, 2.0, 6).rotateZ(Math.PI / 2), 'brassPolished', [0.68, 1.98, s * 0.62]);
    for (const x of [-0.2, 0.7, 1.5]) sb.addAt(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 6).rotateX(Math.PI / 2), 'brass', [x, 1.98, s * 0.55]);
  }
  // cab
  const cabX = -1.18;
  sb.addAt(new THREE.BoxGeometry(1.2, 1.3, 1.32), 'paintedTeal', [cabX, 1.42, 0]);
  sb.addAt(new THREE.BoxGeometry(1.22, 0.42, 1.34), 'paintedCream', [cabX, 2.05, 0]);
  sb.addAt(new THREE.BoxGeometry(1.04, 0.5, 1.36), 'woodDark', [cabX, 1.16, 0]);
  sb.addAt(new THREE.BoxGeometry(1.05, 0.05, 0.02), 'gold', [cabX, 1.6, 0.67]);
  sb.addAt(new THREE.BoxGeometry(1.05, 0.05, 0.02), 'gold', [cabX, 1.6, -0.67]);
  for (const s of [-1, 1]) {
    // side windows (arched look via stacked panes) + brass frames
    sb.addAt(new THREE.BoxGeometry(0.56, 0.42, 0.04), 'windowWarm', [cabX + 0.18, 1.98, s * 0.665]);
    sb.addAt(new THREE.BoxGeometry(0.62, 0.05, 0.06), 'brassPolished', [cabX + 0.18, 2.21, s * 0.67]);
    sb.addAt(new THREE.BoxGeometry(0.62, 0.05, 0.06), 'brassPolished', [cabX + 0.18, 1.75, s * 0.67]);
    sb.addAt(new THREE.BoxGeometry(0.05, 0.48, 0.06), 'brassPolished', [cabX - 0.13, 1.98, s * 0.67]);
    sb.addAt(new THREE.BoxGeometry(0.05, 0.48, 0.06), 'brassPolished', [cabX + 0.49, 1.98, s * 0.67]);
    sb.addAt(new THREE.BoxGeometry(0.04, 0.48, 0.06), 'brassPolished', [cabX + 0.18, 1.98, s * 0.67]);
    // front spectacle windows
    sb.addAt(new THREE.CylinderGeometry(0.16, 0.16, 0.05, 14).rotateX(Math.PI / 2), 'windowGold', [cabX + 0.56, 1.98, s * 0.36]);
    sb.addAt(new THREE.TorusGeometry(0.17, 0.035, 6, 16), 'brassPolished', [cabX + 0.6, 1.98, s * 0.36]);
    // cab steps
    sb.addAt(new THREE.BoxGeometry(0.34, 0.05, 0.2), 'iron', [cabX - 0.1, 0.62, s * 0.72]);
    sb.addAt(new THREE.BoxGeometry(0.34, 0.05, 0.2), 'iron', [cabX - 0.1, 0.84, s * 0.72]);
  }
  // cab roof (arched) and rain strips
  const roofGeo = new THREE.CylinderGeometry(0.82, 0.82, 1.42, 18, 1, true, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(Math.PI / 2);
  // roofGeo: half-cylinder along X, open side down
  sb.addAt(roofGeo, 'roofTealFlat', [cabX, 2.14, 0], [0, 0, 0], [1, 0.42, 1]);
  sb.addAt(new THREE.BoxGeometry(1.47, 0.06, 1.5), 'gold', [cabX, 2.38, 0]);
  // coal bunker at rear + coal heap
  sb.addAt(new THREE.BoxGeometry(0.6, 0.86, 1.26), 'paintedTeal', [-1.98, 1.36, 0]);
  sb.addAt(new THREE.BoxGeometry(0.64, 0.06, 1.3), 'brass', [-1.98, 1.8, 0]);
  sb.addAt(new THREE.BoxGeometry(0.62, 0.06, 0.05), 'gold', [-1.98, 1.52, 0.64]);
  const coalRng = new RNG(717);
  for (let k = 0; k < 9; k++) {
    sb.addAt(new THREE.DodecahedronGeometry(coalRng.range(0.11, 0.2)), 'rubber', [-2.0 + coalRng.range(-0.2, 0.2), 1.86 + coalRng.range(0, 0.14), coalRng.range(-0.42, 0.42)], [coalRng.range(0, 3), coalRng.range(0, 3), 0]);
  }
  // rear coupling hook and buffers
  sb.addAt(new THREE.BoxGeometry(0.14, 0.34, 1.2), 'paintedRed', [-2.24, 0.72, 0]);
  sb.addAt(new THREE.TorusGeometry(0.11, 0.035, 6, 12), 'iron', [-2.42, 0.62, 0]);
  // gold lining and name plate
  sb.addAt(new THREE.BoxGeometry(1.0, 0.045, 0.02), 'gold', [0.7, 1.23, 0.565]);
  sb.addAt(new THREE.BoxGeometry(0.72, 0.2, 0.04), 'brassPolished', [0.7, 1.5, 0.565]);
  g.add(sb.build('locoBody'));
  // wheels
  const wheels = [], rods = [];
  addWheelSet(M, g, 0.92, 0.34, gauge, wheels);
  addWheelSet(M, g, -0.12, 0.4, gauge, wheels);
  addWheelSet(M, g, -1.12, 0.4, gauge, wheels);
  addWheelSet(M, g, 1.78, 0.24, gauge, wheels);
  // animated coupling rods (one each side), positioned in the wheel plane
  for (const side of [-1, 1]) {
    const rg = new THREE.Group();
    const rb = new StaticBuilder(M);
    rb.addAt(new THREE.BoxGeometry(1.7, 0.07, 0.05), 'steel', [0, 0, 0]);
    rb.addAt(new THREE.CylinderGeometry(0.08, 0.08, 0.085, 10).rotateX(Math.PI / 2), 'brassPolished', [-0.85, 0, 0]);
    rb.addAt(new THREE.CylinderGeometry(0.08, 0.08, 0.085, 10).rotateX(Math.PI / 2), 'brassPolished', [0.85, 0, 0]);
    rg.add(rb.build('couplingRod'));
    g.add(rg);
    rods.push({ group: rg, side });
  }
  g.userData.wheels = wheels; g.userData.rods = rods;
  return g;
}

function buildCarriage(M, kind = 'coach', index = 0) {
  const g = new THREE.Group();
  const sb = new StaticBuilder(M);
  const L = 3.5, W = 1.36, gauge = 0.74;
  const bodyMat = 'paintedTeal', upperMat = 'paintedCream';
  // underframe
  sb.addAt(new THREE.BoxGeometry(L - 0.05, 0.2, 1.14), 'iron', [0, 0.62, 0]);
  sb.addAt(new THREE.BoxGeometry(L - 0.25, 0.1, 1.26), 'woodDark', [0, 0.75, 0]);
  for (const s of [-1, 1]) {
    sb.addAt(new THREE.BoxGeometry(L - 0.5, 0.08, 0.22), 'brassDark', [0, 0.9, s * 0.6]);
    // bogie side frames
    for (const bx of [-0.95, 0.95]) {
      sb.addAt(new THREE.BoxGeometry(0.95, 0.22, 0.1), 'iron', [bx, 0.4, s * 0.5]);
      sb.addAt(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 8).rotateX(Math.PI / 2), 'brass', [bx - 0.36, 0.4, s * 0.56]);
      sb.addAt(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 8).rotateX(Math.PI / 2), 'brass', [bx + 0.36, 0.4, s * 0.56]);
    }
  }
  // body lower / upper
  sb.addAt(new THREE.BoxGeometry(L - 0.2, 0.84, W), bodyMat, [0, 1.36, 0]);
  sb.addAt(new THREE.BoxGeometry(L - 0.2, 0.56, W), upperMat, [0, 2.03, 0]);
  sb.addAt(new THREE.BoxGeometry(L - 0.22, 0.07, W + 0.02), 'gold', [0, 1.79, 0]);
  sb.addAt(new THREE.BoxGeometry(L - 0.16, 0.08, W + 0.06), 'brass', [0, 2.31, 0]);
  // corner posts & window frames
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      sb.addAt(new THREE.BoxGeometry(0.09, 1.38, 0.09), 'woodDark', [sx * (L / 2 - 0.14), 1.65, sz * (W / 2 - 0.02)]);
      sb.addAt(new THREE.SphereGeometry(0.055, 6, 5), 'brassPolished', [sx * (L / 2 - 0.14), 2.36, sz * (W / 2 + 0.02)]);
    }
    // end doors & windows
    sb.addAt(new THREE.BoxGeometry(0.05, 0.95, 0.42), 'woodDark', [sx * (L / 2 - 0.085), 1.62, 0]);
    sb.addAt(new THREE.BoxGeometry(0.06, 0.34, 0.26), 'windowWarm', [sx * (L / 2 - 0.08), 1.97, 0]);
    sb.addAt(new THREE.BoxGeometry(0.075, 0.47, 0.05), 'brassPolished', [sx * (L / 2 - 0.07), 1.62, 0.22]);
    // tail lamps / marker lamps
    sb.addAt(new THREE.BoxGeometry(0.1, 0.2, 0.16), 'brassDark', [sx * (L / 2 - 0.05), 1.08, 0.48]);
    sb.addAt(new THREE.SphereGeometry(0.07, 8, 6), index === 2 && sx < 0 ? 'lampGlassRed' : 'lampGlass', [sx * (L / 2 - 0.05), 1.08, 0.56]);
    // couplers
    sb.addAt(new THREE.TorusGeometry(0.095, 0.032, 6, 12), 'iron', [sx * (L / 2 + 0.05), 0.62, 0]);
  }
  for (const s of [-1, 1]) {
    // six windows per side in two bays with a door in the middle
    const xs = [-1.33, -0.89, 0.0, 0.44, 0.88, 1.3];
    for (let k = 0; k < xs.length; k++) {
      const x = xs[k];
      if (k === 2) {
        // door
        sb.addAt(new THREE.BoxGeometry(0.38, 1.32, 0.04), 'woodDark', [x, 1.67, s * (W / 2 + 0.005)]);
        sb.addAt(new THREE.BoxGeometry(0.26, 0.42, 0.05), 'windowWarm', [x, 1.98, s * (W / 2 + 0.02)]);
        sb.addAt(new THREE.BoxGeometry(0.42, 0.05, 0.06), 'brass', [x, 2.22, s * (W / 2 + 0.02)]);
        sb.addAt(new THREE.CylinderGeometry(0.03, 0.03, 0.09, 6).rotateX(Math.PI / 2), 'brassPolished', [x - 0.13, 1.55, s * (W / 2 + 0.03)]);
        continue;
      }
      sb.addAt(new THREE.BoxGeometry(0.36, 0.46, 0.04), 'windowWarm', [x, 2.02, s * (W / 2 + 0.002)]);
      sb.addAt(new THREE.BoxGeometry(0.42, 0.055, 0.07), 'brassPolished', [x, 2.275, s * (W / 2 + 0.01)]);
      sb.addAt(new THREE.BoxGeometry(0.42, 0.055, 0.07), 'brassPolished', [x, 1.765, s * (W / 2 + 0.01)]);
      sb.addAt(new THREE.BoxGeometry(0.045, 0.52, 0.07), 'brassPolished', [x - 0.2, 2.02, s * (W / 2 + 0.01)]);
      sb.addAt(new THREE.BoxGeometry(0.045, 0.52, 0.07), 'brassPolished', [x + 0.2, 2.02, s * (W / 2 + 0.01)]);
      sb.addAt(new THREE.BoxGeometry(0.032, 0.46, 0.075), 'brassPolished', [x, 2.02, s * (W / 2 + 0.01)]);
      // little sill flower box for charm
      if (k % 2 === 1) sb.addAt(new THREE.BoxGeometry(0.32, 0.1, 0.12), 'awningRed', [x, 1.7, s * (W / 2 + 0.08)]);
    }
    // teal waist panel with gold lining
    sb.addAt(new THREE.BoxGeometry(L - 0.34, 0.06, 0.03), 'gold', [0, 1.48, s * (W / 2 + 0.012)]);
    sb.addAt(new THREE.BoxGeometry(L - 0.34, 0.04, 0.03), 'brassPolished', [0, 1.24, s * (W / 2 + 0.012)]);
  }
  // roof: curved copper/teal barrel along X
  {
    const roof = new THREE.CylinderGeometry(0.78, 0.78, L + 0.1, 20, 1, true, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(Math.PI / 2);
    sb.addAt(roof, 'roofTealFlat', [0, 2.36, 0], [0, 0, 0], [1, 0.42, 1]);
    // roof is open at the bottom; add end fills with half-disc gables
    for (const sx of [-1, 1]) {
      const half = new THREE.CircleGeometry(0.78, 16, 0, Math.PI).rotateY(Math.PI / 2);
      // after rotation, circle spans XY half; scale y to roof rise and place at the ends
      sb.addAt(half, 'paintedCream', [sx * (L / 2 + 0.02), 2.36, 0], [0, 0, 0], [1, 0.37, 1]);
    }
    // clerestory lantern strip
    sb.addAt(new THREE.BoxGeometry(L - 0.9, 0.11, 0.34), 'brassDark', [0, 2.69, 0]);
    sb.addAt(new THREE.BoxGeometry(L - 1.1, 0.09, 0.12), 'lampGlass', [0, 2.75, 0]);
    // luggage rail & vents
    for (const x of [-1.1, 0, 1.1]) {
      sb.addAt(new THREE.CylinderGeometry(0.11, 0.14, 0.16, 10), 'brass', [x, 2.72, 0.28]);
    }
  }
  g.add(sb.build('carriageBody'));
  const wheels = [];
  addWheelSet(M, g, -0.95, 0.3, gauge, wheels);
  addWheelSet(M, g, 0.95, 0.3, gauge, wheels);
  g.userData.wheels = wheels;
  g.userData.rods = [];
  return g;
}

// =====================================================================================
// 2. AIRSHIPS
// =====================================================================================

function buildAirship(M, cfg) {
  const { L = 16, R = 3.6, scheme = 'royal', nacelles = 2, gondola = true, propR = 0.95 } = cfg;
  const root = new THREE.Group(); root.name = 'airship_' + scheme;
  const model = new THREE.Group(); model.rotation.y = -Math.PI / 2; // nose (+X) -> wrapper +Z
  root.add(model);
  const hullMat = scheme === 'crimson' ? 'fabricRed' : (scheme === 'teal' ? 'awningTeal' : 'fabricCream');
  const accentMat = scheme === 'crimson' ? 'fabricCream' : (scheme === 'teal' ? 'fabricCream' : 'awningTeal');
  const trimMat = scheme === 'teal' ? 'roofSlateFlat' : 'roofRedFlat';
  const sb = new StaticBuilder(M);
  const rotors = [];

  // --- envelope: LatheGeometry about Y, then rotated to X
  {
    const pts = [];
    const n = 28;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      // slightly pointed nose, fuller tail with boat-tail
      const shape = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.88)), 0.58);
      const r = Math.max(0.02, R * shape * (0.94 + 0.06 * Math.sin(t * Math.PI)));
      pts.push(new THREE.Vector2(r, -L / 2 + L * t));
    }
    const env = new THREE.LatheGeometry(pts, 32);
    env.rotateZ(-Math.PI / 2); // +Y -> +X
    sb.addAt(env, hullMat, [0, 0, 0]);
    // accent stripe band (slightly larger lathe section around mid body)
    const band = [];
    const t0 = 0.38, t1 = 0.62;
    for (let i = 0; i <= 10; i++) {
      const t = lerp(t0, t1, i / 10);
      const shape = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.88)), 0.58);
      band.push(new THREE.Vector2(Math.max(0.02, R * shape * 1.012 + 0.015), -L / 2 + L * t));
    }
    const stripe = new THREE.LatheGeometry(band, 32); stripe.rotateZ(-Math.PI / 2);
    sb.addAt(stripe, accentMat, [0, 0, 0]);
    // thin gold/brass hoop bands and longitudinal ribs
    for (const t of [0.16, 0.27, 0.38, 0.62, 0.73, 0.84]) {
      const shape = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.88)), 0.58);
      const rr = R * shape * 1.014;
      const band2 = new THREE.TorusGeometry(rr, 0.075, 8, 36).rotateY(Math.PI / 2);
      sb.addAt(band2, t === 0.38 || t === 0.62 ? 'brassPolished' : 'brassDark', [-L / 2 + L * t, 0, 0]);
    }
    for (let k = 0; k < 8; k++) {
      const a = k * TAU / 8 + 0.2;
      const curvePts = [];
      for (let i = 0; i <= 16; i++) {
        const t = 0.08 + 0.84 * i / 16;
        const shape = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.88)), 0.58);
        const rr = R * shape * 1.008;
        curvePts.push(new THREE.Vector3(-L / 2 + L * t, Math.cos(a) * rr, Math.sin(a) * rr));
      }
      const curve = new THREE.CatmullRomCurve3(curvePts);
      sb.addAt(new THREE.TubeGeometry(curve, 24, 0.035, 5, false), 'brassDark', [0, 0, 0]);
    }
    // nose cone & tail cap
    sb.addAt(new THREE.ConeGeometry(R * 0.11, 0.65, 16).rotateZ(-Math.PI / 2), 'brassPolished', [L / 2 + 0.32, 0, 0]);
    sb.addAt(new THREE.TorusGeometry(R * 0.1, 0.06, 6, 18).rotateY(Math.PI / 2), 'brass', [L / 2 - 0.01, 0, 0]);
    sb.addAt(new THREE.ConeGeometry(R * 0.24, 0.8, 14).rotateZ(Math.PI / 2), 'brassDark', [-L / 2 - 0.38, 0, 0]);
  }
  // --- tail fins (top / bottom / left / right) with swept profile
  {
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0); finShape.lineTo(1.1, 0.05); finShape.lineTo(2.25, 1.55); finShape.lineTo(1.25, 1.62); finShape.closePath();
    const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.12, bevelEnabled: false, steps: 1 });
    finGeo.translate(0, 0, -0.06);
    // fin shape XY plane, extrude Z; we need it at the tail, x along -X
    const fx = -L / 2 - 0.1, fr = R * 0.26;
    for (let k = 0; k < 4; k++) {
      const a = k * TAU / 4;
      // Build a fin in several transformed pieces for clean orientation
      const base = new THREE.Matrix4().makeTranslation(fx, 0, 0);
      const rot = new THREE.Matrix4().makeRotationX(a); // rotate around X axis: fin extends in Y
      const fin = finGeo.clone();
      // shape x -> -x (extends backward), y -> radial
      fin.applyMatrix4(new THREE.Matrix4().makeScale(-1, 1, 1));
      // now fin lies with base at x=0, extends -X, radial +Y, thickness along Z
      sb.addM(base.multiply(rot), fin, k % 2 ? trimMat : accentMat, [0, fr, 0]);
      // leading-edge trim tube
      const m2 = base.clone().multiply(rot);
      sb.beam(m2, 'brassPolished', [0, fr + 0.05, 0], [-1.2, fr + 1.62, 0], 0.08, 0.08, true);
      sb.beam(m2, 'brass', [-1.2, fr + 1.62, 0], [-2.3, fr + 1.58, 0], 0.08, 0.08, true);
      // rudder flap on the sides
      if (k % 2 === 1) sb.addM(base, new THREE.BoxGeometry(1.15, 1.15, 0.09), trimMat, [-3.05, fr + 0.6, 0], [0, 0, 0.1]);
    }
    // tail bumper
    sb.addAt(new THREE.SphereGeometry(.22, 10, 8), 'brass', [-L / 2 - 0.86, 0, 0]);
  }
  // --- gondola
  const gy = -R - 0.95;
  const gL = L * 0.36, gW = cfg.gondolaW ?? R * 0.52, gH = 1.4;
  if (gondola) {
    // suspension cables from envelope to cabin
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      sb.beam(null, 'iron', [sx * gL * 0.34, gy + gH + 0.1, sz * gW * 0.42], [sx * (gL * 0.5 + 0.6), -R * 0.5, sz * R * 0.58], 0.075, 0.075, true);
    }
    // cabin body: wooden lower hull, cream upper
    sb.addAt(new THREE.BoxGeometry(gL, gH * 0.56, gW), 'woodDark', [0, gy + gH * 0.3, 0]);
    sb.addAt(new THREE.BoxGeometry(gL, gH * 0.46, gW), 'paintedCream', [0, gy + gH * 0.76, 0]);
    sb.addAt(new THREE.BoxGeometry(gL + 0.16, 0.1, gW + 0.14), 'woodRed', [0, gy + gH * 1.02, 0]);
    sb.addAt(new THREE.BoxGeometry(gL + 0.1, 0.1, gW + 0.1), 'brassPolished', [0, gy + gH * 0.52, 0]);
    // brass keel skid
    sb.addAt(new THREE.BoxGeometry(gL * 0.86, 0.16, 0.32), 'brass', [0, gy - 0.1, 0]);
    for (const sx of [-1, 1]) {
      sb.addAt(new THREE.CylinderGeometry(0.07, 0.07, gW * 0.9, 8).rotateX(Math.PI / 2), 'brass', [sx * gL * 0.32, gy - 0.22, 0]);
      // prow & stern brass ram / bumper
      sb.addAt(new THREE.ConeGeometry(0.38, 0.6, 8).rotateZ(-Math.PI / 2), 'brassPolished', [sx * (gL / 2 + 0.3), gy + gH * 0.36, 0]);
    }
    // windows along both sides
    const nW = 5;
    for (const sz of [-1, 1]) {
      for (let k = 0; k < nW; k++) {
        const x = lerp(-gL * 0.36, gL * 0.36, k / (nW - 1));
        sb.addAt(new THREE.BoxGeometry(gL * 0.13, 0.46, 0.045), 'windowWarm', [x, gy + gH * 0.78, sz * (gW / 2 + 0.005)]);
        sb.addAt(new THREE.BoxGeometry(gL * 0.15, 0.055, 0.075), 'brassPolished', [x, gy + gH * 0.78 + 0.27, sz * (gW / 2 + 0.01)]);
        sb.addAt(new THREE.BoxGeometry(gL * 0.15, 0.055, 0.075), 'brassPolished', [x, gy + gH * 0.78 - 0.27, sz * (gW / 2 + 0.01)]);
      }
      // rail posts on roof
      for (let k = 0; k < 6; k++) {
        const x = lerp(-gL * 0.42, gL * 0.42, k / 5);
        sb.addAt(new THREE.CylinderGeometry(0.035, 0.035, 0.36, 6), 'brass', [x, gy + gH * 1.22, sz * (gW / 2 - 0.06)]);
      }
      sb.addAt(new THREE.CylinderGeometry(0.035, 0.035, gL * 0.86, 6).rotateZ(Math.PI / 2), 'brassPolished', [0, gy + gH * 1.4, sz * (gW / 2 - 0.06)]);
      // rear lantern
      sb.addAt(new THREE.SphereGeometry(0.15, 10, 8), 'lampGlass', [-gL / 2 - 0.28, gy + gH * 0.9, sz * (gW * 0.32)]);
      sb.addAt(new THREE.TorusGeometry(0.15, 0.035, 6, 12), 'brass', [-gL / 2 - 0.28, gy + gH * 0.9, sz * (gW * 0.32)]);
    }
    // front window & door
    sb.addAt(new THREE.BoxGeometry(0.05, 0.46, gW * 0.66), 'windowWarm', [gL / 2 + 0.005, gy + gH * 0.78, 0]);
    sb.addAt(new THREE.BoxGeometry(0.07, 0.07, gW * 0.74), 'brassPolished', [gL / 2 + 0.01, gy + gH * 0.78 + 0.27, 0]);
    sb.addAt(new THREE.BoxGeometry(0.07, 0.07, gW * 0.74), 'brassPolished', [gL / 2 + 0.01, gy + gH * 0.78 - 0.27, 0]);
    sb.addAt(new THREE.BoxGeometry(0.06, 0.9, 0.38), 'woodRed', [gL / 2 - 0.04, gy + gH * 0.46, gW * 0.28]);
    // sign plate on both sides
    for (const sz of [-1, 1]) {
      sb.addAt(new THREE.BoxGeometry(gL * 0.36, 0.2, 0.04), 'brassPolished', [0, gy + gH * 0.48, sz * (gW / 2 + 0.03)]);
    }
  }
  // --- engine nacelles & propellers
  const nacellePos = [];
  if (nacelles >= 1) {
    const xs = nacelles === 1 ? [0.05] : [0.22, -0.22];
    for (let i = 0; i < xs.length; i++) {
      for (const sz of [-1, 1]) {
        const nx = xs[i] * L, ny = gy + gH + 0.45 + i * 0.1, nz = sz * (gW / 2 + 0.8);
        nacellePos.push([nx, ny, nz]);
        // nacelle body
        sb.addAt(new THREE.CylinderGeometry(0.34, 0.3, 1.15, 16).rotateZ(Math.PI / 2), 'brass', [nx, ny, nz]);
        sb.addAt(new THREE.ConeGeometry(0.34, 0.45, 16).rotateZ(-Math.PI / 2), 'brassPolished', [nx + 0.8, ny, nz]);
        sb.addAt(new THREE.TorusGeometry(0.35, 0.055, 6, 18).rotateY(Math.PI / 2), 'copper', [nx + 0.56, ny, nz]);
        sb.addAt(new THREE.TorusGeometry(0.35, 0.055, 6, 18).rotateY(Math.PI / 2), 'brassPolished', [nx - 0.5, ny, nz]);
        // mounting struts from envelope/hull
        sb.beam(null, 'iron', [nx - 0.1, ny + 0.2, nz - sz * 0.2], [nx - 0.1, -R * 0.26, sz * R * 0.76], 0.09, 0.09, true);
        sb.beam(null, 'iron', [nx + 0.32, ny + 0.1, nz - sz * 0.15], [nx + 0.32, -R * 0.1, sz * R * 0.86], 0.075, 0.075, true);
        // glow ring at the rear
        const glow = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.05, 8, 20).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffb04a, toneMapped: false }));
        glow.position.set(nx - 0.6, ny, nz);
        glow.name = 'airshipGlow';
        model.add(glow);
      }
    }
  }
  model.add(sb.build('airshipBody'));

  // --- propellers (dynamic groups rotating about X, at the rear of each nacelle)
  for (const [nx, ny, nz] of nacellePos) {
    const rg = new THREE.Group();
    rg.position.set(nx - 0.66, ny, nz);
    const pb2 = new StaticBuilder(M);
    pb2.addAt(new THREE.CylinderGeometry(0.11, 0.16, 0.2, 10).rotateZ(Math.PI / 2), 'brassPolished', [0, 0, 0]);
    for (let k = 0; k < 3; k++) {
      const a = k * TAU / 3;
      // blade box long along Y before rotation, twisted around Y, then rotated about X by a
      const blade = new THREE.BoxGeometry(propR, 0.27, 0.075, 1, 1, 1);
      blade.translate(propR / 2 + 0.1, 0, 0);
      // now blade extends +X; rotate about X to place radial blades in YZ plane: first rotate about Y? We want radial in YZ plane: rotate about Z by 90deg maps +X to +Y, then rotate about X by a.
      blade.rotateZ(Math.PI / 2); // extends +Y
      blade.rotateY(0.35); // pitch twist about its radial (Y) axis -> after this still roughly +Y
      blade.rotateX(a); // position around the propeller disc
      pb2.add(blade, 'woodDark', null);
    }
    pb2.addAt(new THREE.TorusGeometry(propR * 0.94, 0.035, 6, 22).rotateY(Math.PI / 2), 'brass', [0, 0, 0]);
    rg.add(pb2.build('propeller'));
    model.add(rg);
    rotors.push(rg);
  }

  // small glowing running lights on envelope sides and under gondola
  {
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xffd07a, toneMapped: false });
    for (const [x, y, z, col] of [[L * 0.22, -R * 0.74, 0, 0xffc46b], [-L * 0.22, -R * 0.78, 0, 0xffc46b], [gL * 0.42, gy + gH + 0.7, 0, 0xffdf9a]]) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), lampMat.clone());
      m.material.color.setHex(col);
      m.position.set(x, y, z);
      model.add(m);
      void lampMat;
    }
  }
  root.userData.selectableRef = 'airship';
  root.userData.model = model;
  root.userData.rotors = rotors;
  root.userData.dims = { L, R, propR };
  return root;
}

// =====================================================================================
// 3. PLAZA LIFT TOWER ("L'Ascenseur")
// =====================================================================================

function buildLift(M) {
  const angle = 1.34, radius = 10.46;
  const x = Math.cos(angle) * radius, z = Math.sin(angle) * radius;
  const baseY = WORLD.groundY + 0.06;
  const root = new THREE.Group(); root.name = 'plazaLift';
  root.position.set(x, baseY, z);
  root.rotation.y = Math.atan2(-x, -z);
  root.userData.selectableRef = 'lift';
  const H = 14.6, half = 0.82;
  const sb = new StaticBuilder(M);
  // stepped stone base
  sb.addAt(new THREE.BoxGeometry(2.6, 0.36, 2.6), 'stone', [0, 0.18, 0]);
  sb.addAt(new THREE.BoxGeometry(2.15, 0.34, 2.15), 'stoneDark', [0, 0.52, 0]);
  sb.addAt(new THREE.BoxGeometry(1.9, 0.14, 1.9), 'cobble', [0, 0.75, 0]);
  for (let k = 0; k < 3; k++) sb.addAt(new THREE.BoxGeometry(1.3 - k * 0.12, 0.12, 0.32), 'stoneWarm', [0, 0.14 + k * 0.13, 1.45 - k * 0.24]);
  // four corner iron posts with brass collars
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    sb.addAt(new THREE.BoxGeometry(0.16, H, 0.16), 'iron', [sx * half, 0.75 + H / 2, sz * half]);
    sb.addAt(new THREE.CylinderGeometry(0.16, 0.2, 0.26, 8), 'stoneDark', [sx * half, 0.9, sz * half]);
    for (let k = 0; k < 7; k++) {
      const y = 1.8 + k * 2.0;
      sb.addAt(new THREE.BoxGeometry(0.22, 0.14, 0.22), 'brass', [sx * half, y, sz * half]);
      sb.addAt(new THREE.SphereGeometry(0.05, 5, 4), 'brassPolished', [sx * half + sx * 0.1, y, sz * half + sz * 0.1]);
    }
  }
  // horizontal iron bands and X bracing on back and sides
  for (let k = 0; k < 7; k++) {
    const y = 1.9 + k * 2.0;
    if (k < 6) {
      sb.beam(null, 'ironLight', [-half, y, -half], [half, y + 2.0, -half], 0.07, 0.07);
      sb.beam(null, 'ironLight', [half, y, -half], [-half, y + 2.0, -half], 0.07, 0.07);
      sb.beam(null, 'ironLight', [-half, y, half], [-half, y + 2.0, -half], 0.07, 0.07);
      sb.beam(null, 'ironLight', [-half, y + 2.0, half], [-half, y, -half], 0.07, 0.07);
      sb.beam(null, 'ironLight', [half, y, half], [half, y + 2.0, -half], 0.07, 0.07);
      sb.beam(null, 'ironLight', [half, y + 2.0, half], [half, y, -half], 0.07, 0.07);
    }
    sb.addAt(new THREE.BoxGeometry(2 * half, 0.09, 0.06), 'iron', [0, y, -half]);
    sb.addAt(new THREE.BoxGeometry(0.06, 0.09, 2 * half), 'iron', [-half, y, 0]);
    sb.addAt(new THREE.BoxGeometry(0.06, 0.09, 2 * half), 'iron', [half, y, 0]);
  }
  // glass shaft panels (merged into glass bucket)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    sb.addAt(new THREE.BoxGeometry(sx < 0 || sz < 0 ? 1.52 : 0.02, H - 1.6, 0.03), 'glass', [0, 0.8 + (H - 1.6) / 2, sz * (half - 0.02)]);
    sb.addAt(new THREE.BoxGeometry(0.03, H - 1.6, 1.52), 'glass', [sx * (half - 0.02), 0.8 + (H - 1.6) / 2, 0]);
    break;
  }
  // front frame around the glass & entrance
  sb.addAt(new THREE.BoxGeometry(1.25, 0.24, 0.2), 'brass', [0, 2.6, half]);
  sb.addAt(new THREE.BoxGeometry(1.25, 0.24, 0.2), 'brass', [0, 2.0, half]);
  // top machine room: platform, housing, gears
  const topY = 0.75 + H;
  sb.addAt(new THREE.BoxGeometry(2.35, 0.34, 2.35), 'brassDark', [0, topY + 0.1, 0]);
  sb.addAt(new THREE.TorusGeometry(1.45, 0.1, 8, 32).rotateX(Math.PI / 2), 'brassPolished', [0, topY + 0.3, 0]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    sb.addAt(new THREE.BoxGeometry(0.14, 2.2, 0.14), 'iron', [sx * 1.0, topY + 1.4, sz * 1.0]);
    sb.addAt(new THREE.SphereGeometry(0.14, 8, 6), 'gold', [sx * 1.0, topY + 2.6, sz * 1.0]);
  }
  // back panel with an arched window
  sb.addAt(new THREE.BoxGeometry(2.0, 1.9, 0.1), 'paintedTeal', [0, topY + 1.3, -1.0]);
  sb.addAt(new THREE.BoxGeometry(0.95, 0.95, 0.06), 'windowWarm', [0, topY + 1.45, -1.06]);
  sb.addAt(new THREE.TorusGeometry(0.58, 0.07, 8, 20), 'brassPolished', [0, topY + 1.45, -1.08]);
  sb.addAt(new THREE.BoxGeometry(2.06, 0.08, 0.16), 'gold', [0, topY + 0.44, -1.0]);
  sb.addAt(new THREE.BoxGeometry(2.06, 0.08, 0.16), 'gold', [0, topY + 2.26, -1.0]);
  // lanterns on top corners
  for (const [sx, sz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    sb.addAt(new THREE.SphereGeometry(0.12, 8, 6), 'lampGlass', [sx * 1.04, topY + 2.75, sz * 1.04]);
  }
  // roof: octagonal ogee roof
  const cap = makeOnionRoof(1.55, 2.3, 8, 'ogee');
  sb.addAt(cap, 'roofTealFlat', [0, topY + 2.62, 0], [0, Math.PI / 8, 0]);
  sb.addAt(new THREE.TorusGeometry(1.45, 0.09, 8, 28).rotateX(Math.PI / 2), 'brass', [0, topY + 2.66, 0]);
  sb.addAt(new THREE.CylinderGeometry(0.06, 0.06, 1.3, 8), 'brassPolished', [0, topY + 5.35, 0]);
  sb.addAt(new THREE.SphereGeometry(0.2, 10, 8), 'gold', [0, topY + 5.55, 0]);
  sb.addAt(new THREE.SphereGeometry(0.11, 8, 6), 'gold', [0, topY + 6.05, 0]);
  // "ASCENSEUR" board
  sb.addAt(new THREE.BoxGeometry(1.5, 0.34, 0.08), 'woodDark', [0, 2.32, half + 0.13]);
  sb.addAt(new THREE.BoxGeometry(1.34, 0.24, 0.03), 'brassPolished', [0, 2.32, half + 0.18]);
  // cables from top pulley to carriage side (static thin rods)
  for (const sz of [-1, 1]) sb.beam(null, 'steel', [0.0, topY - 0.1, sz * 0.2], [0.0, 2.9, sz * 0.2], 0.035, 0.035, true);
  root.add(sb.build('liftTower'));

  // top drive pulley (dynamic)
  const pb = new StaticBuilder(M);
  pb.addAt(new THREE.TorusGeometry(0.55, 0.12, 8, 26), 'brass', [0, 0, 0]);
  pb.addAt(new THREE.TorusGeometry(0.4, 0.06, 6, 22), 'brassDark', [0, 0, 0.04]);
  for (let k = 0; k < 5; k++) {
    const a = k * TAU / 5;
    pb.addAt(new THREE.BoxGeometry(0.46, 0.1, 0.12), 'brassDark', [Math.cos(a) * 0.25, Math.sin(a) * 0.25, 0], [0, 0, a]);
  }
  pb.addAt(new THREE.CylinderGeometry(0.15, 0.15, 0.3, 12).rotateX(Math.PI / 2), 'steel', [0, 0, 0]);
  const pulley = pb.build('liftPulley');
  pulley.position.set(0, topY + 0.92, 0.0);
  root.add(pulley);

  // glass carriage (dynamic group sliding vertically along the shaft)
  const cg = new THREE.Group();
  const cb = new StaticBuilder(M);
  const cw = 1.34, cd = 1.34, ch = 2.1;
  // brass floor & ceiling frames, corner posts, glass panels
  cb.addAt(new THREE.BoxGeometry(cw, 0.14, cd), 'woodDark', [0, 0.07, 0]);
  cb.addAt(new THREE.BoxGeometry(cw, 0.12, cd), 'brass', [0, ch - 0.06, 0]);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    cb.addAt(new THREE.BoxGeometry(0.09, ch, 0.09), 'brassPolished', [sx * (cw / 2 - 0.04), ch / 2, sz * (cd / 2 - 0.04)]);
  }
  for (const s of [-1, 1]) {
    cb.addAt(new THREE.BoxGeometry(cw - 0.16, ch - 0.34, 0.03), 'glass', [0, ch / 2, s * (cd / 2 - 0.02)]);
    cb.addAt(new THREE.BoxGeometry(0.03, ch - 0.34, cd - 0.16), 'glass', [s * (cw / 2 - 0.02), ch / 2, 0]);
    // waist rail
    cb.addAt(new THREE.BoxGeometry(cw, 0.06, 0.07), 'brassPolished', [0, 0.92, s * (cd / 2 - 0.01)]);
    cb.addAt(new THREE.BoxGeometry(0.07, 0.06, cd), 'brassPolished', [s * (cw / 2 - 0.01), 0.92, 0]);
  }
  // interior bench
  cb.addAt(new THREE.BoxGeometry(cw - 0.3, 0.1, 0.34), 'woodRed', [0, 0.6, -cd / 2 + 0.24]);
  cb.addAt(new THREE.BoxGeometry(cw - 0.3, 0.42, 0.08), 'woodRed', [0, 0.86, -cd / 2 + 0.1]);
  // roof lamp & hanger
  cb.addAt(new THREE.SphereGeometry(0.15, 10, 8), 'lampGlass', [0, ch + 0.12, 0]);
  cb.addAt(new THREE.TorusGeometry(0.16, 0.04, 6, 12), 'brass', [0, ch + 0.12, 0]);
  cb.addAt(new THREE.BoxGeometry(0.5, 0.1, 0.5), 'brassDark', [0, ch + 0.02, 0]);
  cb.addAt(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 6), 'steel', [0, ch + 0.3, 0]);
  cg.add(cb.build('liftCarriage'));
  root.add(cg);

  // counterweight (behind the shaft)
  const wg = new THREE.Group();
  const wb = new StaticBuilder(M);
  wb.addAt(new THREE.BoxGeometry(0.55, 0.85, 0.28), 'iron', [0, 0, 0]);
  wb.addAt(new THREE.BoxGeometry(0.62, 0.08, 0.34), 'brass', [0, 0.4, 0]);
  wb.addAt(new THREE.SphereGeometry(0.12, 8, 6), 'lampGlassRed', [0, -0.42, 0]);
  wg.add(wb.build('liftCounterweight'));
  wg.position.set(0, 2.4, -half - 0.28);
  root.add(wg);

  // subtle interior & top lights
  const lamp = new THREE.PointLight(0xffcf90, 0, 12, 2.0);
  lamp.position.set(0, topY + 1.4, 0.9);
  root.add(lamp);
  root.userData.lamp = lamp;

  const yBottom = 1.42, yTop = 11.5;
  return {
    group: root, carriage: cg, counterweight: wg, pulley, lamp, x, z, angle, baseY,
    update(dt, time, animSpeed) {
      const cyc = 24.0;
      let tc = mod(time * animSpeed, cyc);
      let e;
      // timeline: dwell bottom 0..3.5, rise 3.5..10.5, dwell top 10.5..15, descend 15..22, dwell 22..24
      if (tc < 3.5) e = 0;
      else if (tc < 10.5) e = smootherstep(0, 1, (tc - 3.5) / 7.0);
      else if (tc < 15.0) e = 1;
      else if (tc < 22.0) e = 1 - smootherstep(0, 1, (tc - 15.0) / 7.0);
      else e = 0;
      const y = lerp(yBottom, yTop, e);
      cg.position.set(0, y, 0);
      wg.position.y = lerp(11.9, 2.6, e);
      pulley.rotation.z = -(y - yBottom) / 0.62;
      // gentle carriage sway (no drift)
      cg.rotation.z = Math.sin(time * 2.1) * 0.008 * (0.3 + Math.sin(e * Math.PI));
      root.userData.carriageY = y;
      void dt;
    },
  };
}

// =====================================================================================
// 4. FLAGS & BANNERS
// =====================================================================================

function makeFlagMaterial(map, pin, size, uniforms) {
  const mat = new THREE.MeshStandardMaterial({ map, side: THREE.DoubleSide, roughness: 0.86, metalness: 0.0, color: 0xffffff });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uWind = uniforms.uWind;
    shader.vertexShader = 'uniform float uTime;\nuniform float uWind;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float freePart = ${pin === 'left' ? `clamp(position.x / ${size.toFixed(3)}, 0.0, 1.0)` : `clamp(-position.y / ${size.toFixed(3)}, 0.0, 1.0)`};
      float wAmp = pow(freePart, 1.25) * (0.12 + 0.34 * uWind);
      float wPh = modelMatrix[3].x * 0.37 + modelMatrix[3].z * 0.29;
      float w1 = sin(position.${pin === 'left' ? 'x' : 'y'} * 2.6 - uTime * 5.2 + wPh) * wAmp;
      float w2 = sin(position.x * 5.1 - uTime * 8.3 + position.y * 2.2 + wPh * 1.7) * wAmp * 0.35;
      transformed.z += w1 + w2;
      transformed.x += sin(uTime * 1.3 + wPh) * wAmp * 0.35;
      transformed.y += -freePart * freePart * (0.16 + 0.14 * uWind) + cos(uTime * 3.1 + position.x * 3.0 + wPh) * wAmp * 0.18;
    `);
  };
  mat.customProgramCacheKey = () => 'aurelia-flag-' + pin + size;
  return mat;
}

function buildFlags(M, flagSpots, textures, uniforms) {
  const group = new THREE.Group(); group.name = 'flags';
  const materials = [];
  const flagW = 2.05, flagH = 1.28;
  const flags = [];
  flagSpots.forEach((spot, i) => {
    const key = i % 2 === 0 ? (i === 0 ? 'royal' : 'teal') : 'crimson';
    const tex = textures[key];
    const geo = new THREE.PlaneGeometry(flagW, flagH, 16, 9);
    geo.translate(flagW / 2 + 0.1, -flagH / 2 - 0.12, 0);
    const mat = makeFlagMaterial(tex, 'left', flagW, uniforms);
    materials.push(mat);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(spot.x, spot.y + 0.0, spot.z);
    mesh.rotation.y = spot.ry;
    mesh.castShadow = true;
    group.add(mesh);
    flags.push(mesh);
  });
  // four long banners hanging from the clock tower gallery
  const bannerDefs = [
    { x: -1.55, y: 12.15, z: 4.78, ry: 0, key: 'royal' },
    { x: 1.55, y: 12.15, z: 4.78, ry: 0, key: 'crimson' },
    { x: 4.86, y: 12.15, z: -1.45, ry: Math.PI / 2, key: 'teal' },
    { x: 4.86, y: 12.15, z: 1.45, ry: Math.PI / 2, key: 'royal' },
  ];
  for (const b of bannerDefs) {
    const bw = 0.86, bh = 2.7;
    const geo = new THREE.PlaneGeometry(bw, bh, 9, 16);
    geo.translate(0, -bh / 2 - 0.06, 0);
    const mat = makeFlagMaterial(textures[b.key], 'top', bh, uniforms);
    materials.push(mat);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(b.x, WORLD.groundY + b.y, b.z);
    mesh.rotation.y = b.ry;
    mesh.castShadow = true;
    group.add(mesh);
    // little crossbar
  }
  // pennant on the station canopy & dock mast
  return { group, flags, materials };
}

// =====================================================================================
// 5. BIRDS
// =====================================================================================

function makeBirdGeometry() {
  // body + two wing membranes; local forward = +Z, wings span X
  const verts = [];
  const pushTri = (a, b, c) => { verts.push(...a, ...b, ...c); };
  const v = (x, y, z) => [x, y, z];
  // body diamond
  const nose = v(0, 0, 0.42), tail = v(0, -0.02, -0.36), top = v(0, 0.1, 0.02), bot = v(0, -0.08, 0.02), l = v(0.07, 0, 0.02), r = v(-0.07, 0, 0.02);
  pushTri(nose, l, top); pushTri(nose, top, r); pushTri(nose, bot, l); pushTri(nose, r, bot);
  pushTri(tail, top, l); pushTri(tail, r, top); pushTri(tail, l, bot); pushTri(tail, bot, r);
  // wings (left = +X, right = -X); inner and outer panels
  pushTri(v(0.04, 0.03, 0.16), v(0.42, 0.05, 0.1), v(0.05, 0.02, -0.1));
  pushTri(v(0.42, 0.05, 0.1), v(0.82, 0.0, -0.12), v(0.05, 0.02, -0.1));
  pushTri(v(-0.04, 0.03, 0.16), v(-0.05, 0.02, -0.1), v(-0.42, 0.05, 0.1));
  pushTri(v(-0.42, 0.05, 0.1), v(-0.05, 0.02, -0.1), v(-0.82, 0.0, -0.12));
  // tail fan
  pushTri(v(0, 0.0, -0.34), v(0.14, 0.0, -0.6), v(-0.14, 0.0, -0.6));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.computeVertexNormals();
  hash2(0, 0);
  return geo;
}

function createBirds(scene) {
  const geo = makeBirdGeometry();
  const flocks = [
    { r: 34, y: 26, speed: 0.085, phase: 0.3, dir: 1, count: 8, color: 0x2c3440 },
    { r: 48, y: 33, speed: -0.06, phase: 2.1, dir: -1, count: 7, color: 0x3a3f47 },
    { r: 26, y: 21.5, speed: 0.105, phase: 4.4, dir: 1, count: 6, color: 0x232a34 },
  ];
  const total = flocks.reduce((a, f) => a + f.count, 0);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0.0, side: THREE.DoubleSide });
  const flapU = { value: 0 };
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = flapU;
    shader.vertexShader = 'uniform float uTime;\nattribute float aFlapPhase;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float wingAmt = smoothstep(0.12, 0.82, abs(position.x));
      transformed.y += wingAmt * 1.15 * sin(uTime * 11.0 + aFlapPhase);
    `);
  };
  mat.customProgramCacheKey = () => 'aurelia-birds';
  const mesh = new THREE.InstancedMesh(geo, mat, total);
  const phases = new Float32Array(total);
  const colors = new Float32Array(total * 3);
  const c = new THREE.Color();
  let idx = 0;
  const birds = [];
  const rng = new RNG(0xb12d5);
  for (const f of flocks) {
    for (let k = 0; k < f.count; k++) {
      phases[idx] = rng.range(0, TAU);
      c.setHex(f.color).multiplyScalar(rng.range(0.85, 1.15));
      colors[idx * 3] = c.r; colors[idx * 3 + 1] = c.g; colors[idx * 3 + 2] = c.b;
      birds.push({
        flock: f, phase: rng.range(0, TAU),
        back: Math.floor(k / 2) * 1.15 + rng.range(0, 0.3), side: (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.95 + rng.range(-0.1, 0.1),
        bob: rng.range(0, TAU), bobAmp: rng.range(0.15, 0.45), scale: rng.range(1.0, 1.35),
      });
      idx++;
    }
  }
  geo.setAttribute('aFlapPhase', new THREE.InstancedBufferAttribute(phases, 1));
  mesh.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);
  mesh.frustumCulled = false; mesh.name = 'birdFlocks'; mesh.castShadow = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const dummy = new THREE.Object3D();
  function update(time) {
    flapU.value = time;
    for (let i = 0; i < birds.length; i++) {
      const b = birds[i], f = b.flock;
      const a = f.phase + time * f.speed;
      const cx = Math.cos(a) * f.r, cz = Math.sin(a) * f.r;
      const cy = f.y + Math.sin(time * 0.23 + f.phase) * 2.2 + Math.sin(a * 3 + f.phase) * 2.5;
      // heading tangent for increasing angle: (-sin a, cos a) * dir
      const tx = -Math.sin(a) * f.dir, tz = Math.cos(a) * f.dir;
      // right vector (perpendicular horizontal)
      const rx = tz, rz = -tx;
      // v-formation behind leader
      const wob = Math.sin(time * 0.9 + b.bob) * 0.35;
      const px = cx - tx * b.back + rx * (b.side + wob);
      const pz = cz - tz * b.back + rz * (b.side + wob);
      const py = cy + Math.sin(time * 1.6 + b.bob) * b.bobAmp + b.back * (0.12 * (f.dir > 0 ? -1 : 1));
      dummy.position.set(px, py, pz);
      dummy.rotation.set(Math.sin(time * 1.3 + b.bob) * 0.12, Math.atan2(tx, tz) + wob * 0.2, Math.sin(time * 1.1 + b.bob) * 0.18);
      dummy.scale.setScalar(b.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  scene.add(mesh);
  return { mesh, update };
}

// =====================================================================================
// 6. INHABITANTS
// =====================================================================================

function createInhabitants(scene) {
  const rng = new RNG(0x1ab17a);
  // small stylised figure: coat/body, shoulders, head, hat, legs
  const parts = [
    [new THREE.CylinderGeometry(0.16, 0.28, 0.92, 8), [0, 0.62, 0]],
    [new THREE.SphereGeometry(0.085, 6, 5), [0.16, 0.62, 0], [0, 0, -0.2]],
    [new THREE.SphereGeometry(0.085, 6, 5), [-0.16, 0.62, 0], [0, 0, 0.2]],
    [new THREE.SphereGeometry(0.15, 9, 7), [0, 1.22, 0]],
    [new THREE.CylinderGeometry(0.13, 0.17, 0.12, 9), [0, 1.4, 0]],
    [new THREE.CylinderGeometry(0.02, 0.02, 0.62, 5), [0.24, 1.02, 0.05], [0, 0, -0.18]],
  ];
  const geos = parts.map(([g, p, r]) => {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...(r || [0, 0, 0]))), new THREE.Vector3(1, 1, 1));
    g.applyMatrix4(m);
    return g;
  });
  const body = mergeGeometries(geos, false);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.86, metalness: 0.0 });
  const walkers = [];
  // plaza ring
  for (let i = 0; i < 7; i++) walkers.push({ kind: 'circle', r: 9.15 + rng.range(-0.25, 0.3), y: WORLD.groundY + 0.07, a0: rng.range(0, TAU), speed: rng.range(0.75, 1.15), dir: rng.sign(), phase: rng.range(0, TAU), cx: 0, cz: 0 });
  // inner ring road
  for (let i = 0; i < 8; i++) walkers.push({ kind: 'circle', r: 13.1 + rng.range(-0.3, 0.3), y: null, a0: rng.range(0, TAU), speed: rng.range(0.9, 1.35), dir: rng.sign(), phase: rng.range(0, TAU), cx: 0, cz: 0 });
  // lake promenade (ellipse)
  for (let i = 0; i < 6; i++) walkers.push({ kind: 'lake', a0: rng.range(0, TAU), speed: rng.range(0.55, 0.85), dir: rng.sign(), phase: rng.range(0, TAU) });
  // idlers near market stalls
  for (let i = 0; i < 8; i++) {
    const a = [0.16, 1.72, 3.3, 4.86][i % 4] + rng.range(-0.28, 0.28);
    const r = 10.35 + rng.range(0, 0.35);
    walkers.push({ kind: 'idle', x: Math.cos(a) * r, z: Math.sin(a) * r, ry: -a - Math.PI / 2 + rng.range(-0.8, 0.8), phase: rng.range(0, TAU) });
  }
  const total = walkers.length;
  const mesh = new THREE.InstancedMesh(body, mat, total);
  mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(total * 3), 3);
  const palette = ['#7c3b3b', '#3f5a73', '#6a6448', '#4a6b57', '#7b5a86', '#a7653f', '#40404c', '#8f7a5a', '#5c7a8c', '#9c4f4f'].map(h => new THREE.Color(h));
  for (let i = 0; i < total; i++) mesh.setColorAt(i, palette[i % palette.length]);
  mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.name = 'inhabitants';
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const dummy = new THREE.Object3D();
  function update(time, animSpeed) {
    for (let i = 0; i < total; i++) {
      const w = walkers[i];
      if (w.kind === 'idle') {
        dummy.position.set(w.x, terrainHeight(w.x, w.z) + 0.02, w.z);
        dummy.rotation.set(0, w.ry + Math.sin(time * 0.5 + w.phase) * 0.25, 0);
        dummy.scale.set(0.95, 1.0, 0.95);
      } else if (w.kind === 'circle') {
        const a = w.dir > 0 ? 1 : -1;
        const ang = w.a0 + time * animSpeed * w.speed / w.r * a;
        const x = w.cx + Math.cos(ang) * w.r, z = w.cz + Math.sin(ang) * w.r;
        const y = w.y !== null ? w.y : terrainHeight(x, z) + 0.04;
        const bob = Math.abs(Math.sin(time * animSpeed * 5.4 * w.speed + w.phase)) * 0.06;
        dummy.position.set(x, y + bob, z);
        dummy.rotation.set(0, Math.atan2(-Math.sin(ang) * a, Math.cos(ang) * a), 0);
        dummy.scale.set(0.95, 1.0, 0.95);
        void a;
      } else {
        const a = w.dir > 0 ? 1 : -1;
        const rx = LAKE.rx * 1.16, rz = LAKE.rz * 1.16;
        const ang = w.a0 + time * animSpeed * w.speed / 4.4 * a;
        const [x, z] = lakePoint(Math.cos(ang) * rx, Math.sin(ang) * rz);
        const y = terrainHeight(x, z) + 0.04;
        const tx = -Math.sin(ang) * rx * a, tz = Math.cos(ang) * rz * a;
        const bob = Math.abs(Math.sin(time * animSpeed * 5.0 * w.speed + w.phase)) * 0.06;
        dummy.position.set(x, y + bob, z);
        dummy.rotation.set(0, Math.atan2(tx, tz), 0);
        dummy.scale.set(0.95, 1.0, 0.95);
      }
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  scene.add(mesh);
  return { mesh, update, count: total };
}

// =====================================================================================
// MAIN TRANSPORT BUILDER
// =====================================================================================

export function buildTransport(M, opts = {}) {
  const { gap, smoke = [], flagSpots = [], flagTextures = {}, towerRoot = null } = opts;
  const group = new THREE.Group(); group.name = 'transport';
  const selectables = [];
  const rng = new RNG(0x7a1f);

  // ---------------- train
  const path = buildTrainPath(gap);
  const loco = buildLocomotive(M);
  const cars = [buildCarriage(M, 'coach', 0), buildCarriage(M, 'coach', 1), buildCarriage(M, 'coach', 2)];
  loco.userData.selectableRef = 'train';
  for (const c of cars) { c.userData.selectableRef = 'train'; group.add(c); }
  group.add(loco);
  const carOffsets = [0, -4.42, -8.5, -12.58];
  const trainState = {
    s: path.startS, mode: 'run', dwell: 0, passed: false, travel: 0, speedFactor: 0, smokeTimer: 0,
  };
  const sample = {};
  function setCarTransform(node, s, slopeFactor = 0) {
    path.sample(s, sample);
    node.position.set(sample.x, sample.y + RAIL_TOP_OFF, sample.z);
    // model forward is +X: rotate about Y so +X -> tangent (tx, tz)
    const yaw = Math.atan2(-sample.tz, sample.tx);
    const pitch = Math.atan2(sample.ty, Math.max(0.2, Math.hypot(sample.tx, sample.tz)));
    node.rotation.set(0, yaw, slopeFactor * pitch, 'YXZ');
    return sample;
  }
  const trainSelectable = {
    id: 'train', title: 'Cloudline Express', subtitle: 'Rack railway · Aurelia Central Loop',
    description: 'A narrow-gauge steam locomotive circles the island on a rack-and-pinion loop, pausing at Cloudline Station beneath its iron-and-glass canopy. Its coal bunker and water tanks were built by the Aether & Co. Brassworks; the boiler pressure is kept steady by an aether-fed regulator.',
    focus: { follow: () => new THREE.Vector3(loco.position.x, loco.position.y + 1.6, loco.position.z), distance: 24, height: 6.5, azimuth: 0.6 },
  };
  selectables.push(trainSelectable);

  // ---------------- airships
  const airships = [];
  {
    const defs = [
      {
        id: 'skyliner', name: 'Aurelia Skyliner', cfg: { L: 17, R: 3.85, scheme: 'royal', nacelles: 2, propR: 1.0 },
        // large smooth circuit around the island
        path: [
          [72, 27, 2], [64, 31, 24], [46, 35, 42], [24, 33, 58], [0, 29, 68], [-26, 32, 64], [-48, 36, 44], [-64, 33, 22],
          [-72, 28, -4], [-66, 25, -28], [-46, 29, -50], [-22, 34, -64], [4, 36, -68], [30, 31, -60], [52, 27, -42], [68, 25, -20],
        ],
        speed: 4.1, offset: 0.08, scale: 1.0, dir: 1,
      },
      {
        id: 'freighter', name: 'The Wayfarer', cfg: { L: 12.5, R: 2.95, scheme: 'crimson', nacelles: 2, propR: 0.8 },
        path: [
          [88, 17, -8], [78, 20, 26], [56, 18, 54], [26, 21, 74], [-8, 19, 82], [-40, 22, 70], [-66, 19, 44], [-84, 16, 10],
          [-86, 20, -22], [-68, 18, -52], [-40, 16, -74], [-8, 20, -86], [28, 18, -78], [58, 16, -56], [80, 19, -28],
        ],
        speed: 3.4, offset: 0.52, scale: 1.0, dir: 1,
      },
      {
        id: 'skiff', name: 'Wisp', cfg: { L: 8.6, R: 2.0, scheme: 'teal', nacelles: 2, propR: 0.58, gondolaW: 1.28 },
        path: [
          [50, 17, 4], [46, 20, 22], [36, 18, 33], [22, 22, 40], [6, 24, 44], [-10, 21, 40], [-22, 18, 31], [-32, 20, 18],
          [-38, 23, 0], [-34, 21, -20], [-22, 19, -34], [-5, 22, -42], [12, 24, -44], [28, 21, -36], [42, 18, -22], [50, 16, -8],
        ],
        speed: 3.2, offset: 0.3, scale: 1.0, dir: -1,
      },
    ];
    for (const def of defs) {
      const curve = new THREE.CatmullRomCurve3(def.path.map(p => new THREE.Vector3(p[0], p[1], p[2])), true, 'catmullrom', 0.5);
      curve.arcLengthDivisions = 320;
      const length = curve.getLength();
      const root = buildAirship(M, def.cfg);
      root.scale.setScalar(def.scale);
      root.userData.selectableRef = 'airship';
      group.add(root);
      airships.push({
        def, root, curve, length, u: (def.offset + 0.2) % 1,
        q: new THREE.Quaternion(), speed: def.speed,
        phase: rng.range(0, TAU), bank: 0,
        rotors: root.userData.rotors,
      });
    }
    selectables.push({
      id: 'airship', title: 'The Skyliner Fleet', subtitle: 'Sky Harbor · passenger & freight service',
      description: 'Aurelia’s sky lanes are flown by three aether-lifted airships: the flagship Aurelia Skyliner, the crimson freighter Wayfarer, and the nimble harbour skiff Wisp. Their envelopes are lacquered sailcloth over brass ribs; twin propellers are driven by aether engines and glow rings mark their exhaust.',
      focus: { follow: () => airships[0].root.position.clone(), distance: 46, height: 12, azimuth: 0.7 },
    });
  }

  // ---------------- lift
  const lift = buildLift(M);
  group.add(lift.group);
  selectables.push({
    id: 'lift', title: "L'Ascenseur", subtitle: 'Plaza glass lift · 14.6 m',
    description: 'An iron-and-glass observation lift rises from the plaza cobbles to a teal ogee pavilion above the rooftops. A brass winding drum and counterweight keep the carriage in balance; the ride pauses at both landings before gliding back down.',
    focus: { position: [lift.x, lift.baseY + 9.0, lift.z], distance: 30, height: 8, azimuth: Math.atan2(lift.z, lift.x) + 1.4 },
  });

  // ---------------- flags
  const flagU = { uTime: { value: 0 }, uWind: { value: 0.6 } };
  const flags = buildFlags(M, flagSpots, flagTextures, flagU);
  group.add(flags.group);
  // pendant banners on station canopy & dock mast: simple slim flags using the same material style
  {
    const makePennant = (tex, w, h, x, y, z, ry) => {
      const geo = new THREE.PlaneGeometry(w, h, 8, 6); geo.translate(w / 2, -h / 2, 0);
      const mat = makeFlagMaterial(tex, 'left', w, flagU);
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; group.add(m);
    };
    if (flagTextures.royal) makePennant(flagTextures.royal, 1.5, 0.9, 0.0, WORLD.groundY + 23.3, 0.0, 0.4);
  }

  // ---------------- birds & inhabitants
  const birds = createBirds(group);
  const inhabitants = createInhabitants(group);

  // ---------------- runtime update
  const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), lookM = new THREE.Matrix4(), qTarget = new THREE.Quaternion(), qRoll = new THREE.Quaternion();
  const smokePoints = [];
  let bokeh = 0;

  function updateTrain(dt, time, animSpeed) {
    const L = path.total;
    // fwd = distance remaining along the direction of travel until the station (0 at station, decreases as we approach)
    const fwd = mod(path.stationS - trainState.s + L, L);
    // after leaving the station fwd jumps to ~L and decreases; when it re-enters the approach zone, reset the pass flag
    if (trainState.passed && fwd > 0.5 && fwd < 15) trainState.passed = false;
    if (trainState.mode === 'dwell') {
      trainState.dwell -= dt * animSpeed;
      trainState.speedFactor = 0;
      if (trainState.dwell <= 0) { trainState.mode = 'run'; }
    } else {
      const cruise = 3.35;
      let factor = 1;
      if (!trainState.passed && fwd < 18) factor = clamp(fwd / 14 + 0.25, 0.25, 1);
      const step = cruise * factor * animSpeed * dt;
      if (!trainState.passed && animSpeed > 0.01 && step > 0 && step >= fwd - 0.01) {
        // brake into the station, snap exactly onto the platform mark, begin dwelling
        trainState.travel += Math.max(0, fwd);
        trainState.s = path.stationS;
        trainState.mode = 'dwell'; trainState.dwell = 4.6; trainState.passed = true;
        trainState.speedFactor = 0;
      } else {
        trainState.s = mod(trainState.s + step, L);
        trainState.travel += step;
        trainState.speedFactor = factor * (animSpeed > 0.01 ? 1 : 0);
      }
    }
    // update all cars
    loco.position.set(0, 0, 0);
    setCarTransform(loco, trainState.s, 1);
    for (let i = 0; i < cars.length; i++) setCarTransform(cars[i], trainState.s - carOffsets[i + 1], 1);

    // wheels
    for (const node of [loco, ...cars]) {
      for (const w of node.userData.wheels) w.group.rotation.z = -trainState.travel / w.radius;
      for (const r of node.userData.rods) {
        const a = -trainState.travel / 0.4;
        r.group.position.set(0.4 + Math.cos(a) * 0.17, 0.4 + Math.sin(a) * 0.17, r.side * (0.74 / 2 + 0.16));
      }
    }
    // smoke point at the chimney (train-local (1.42, 3.08, 0), group space)
    tmpV.set(1.42, 3.08, 0).applyQuaternion(loco.quaternion).add(loco.position);
    smokePoints[0].x = tmpV.x; smokePoints[0].y = tmpV.y; smokePoints[0].z = tmpV.z;
    smokePoints[0].intensity = trainState.mode === 'dwell' ? 0.28 : (0.55 + 0.55 * trainState.speedFactor);
    return trainState.speedFactor;
  }

  function updateAirships(dt, time, animSpeed) {
    for (const a of airships) {
      a.u = mod(a.u + a.def.dir * a.speed * animSpeed * dt / a.length, 1);
      const p = a.curve.getPointAt(a.u);
      const p2 = a.curve.getPointAt(mod(a.u + a.def.dir * 0.012, 1));
      const p0 = a.curve.getPointAt(mod(a.u - a.def.dir * 0.012, 1));
      // smooth vertical bob
      const bob = Math.sin(time * 0.42 + a.phase) * 0.42;
      a.root.position.set(p.x, p.y + bob, p.z);
      // orientation: wrapper forward = +Z, -Z is "up" for lookAt with object; use Matrix4.lookAt(eye, target, up) -> -Z? Object3D convention: lookAt orients +Z toward target.
      // Build our own basis: zAxis = tangent, yAxis = up adjusted, xAxis = cross.
      tmpV.copy(p2).sub(p0);
      const horiz = Math.hypot(tmpV.x, tmpV.z) || 1;
      // bank from horizontal turn curvature
      const crossY = (p2.x - p.x) * (p.z - p0.z) - (p2.z - p.z) * (p.x - p0.x); // sign of turn
      const bankTarget = clamp(-crossY * 46, -0.36, 0.36);
      a.bank = damp(a.bank, bankTarget, 1.4, dt);
      // forward tangent (normalised) includes climb/dive
      tmpV.normalize();
      tmpV2.copy(tmpV).cross(UP).normalize(); // right = forward x up? forward x up gives +X for forward +Z? Z x Y = -X. use up x forward = right
      tmpV2.copy(UP).cross(tmpV).normalize(); // right (+X) when forward = +Z
      if (tmpV2.lengthSq() < 1e-6) tmpV2.set(1, 0, 0);
      const upV = new THREE.Vector3().copy(tmpV).cross(tmpV2).normalize(); // up
      // note: with forward +Z, right +X, up +Y: forward x right = Z x X = +Y ✓
      // need right = up x forward? up x forward = Y x Z = +X ✓
      lookM.makeBasis(tmpV2, upV, tmpV);
      qTarget.setFromRotationMatrix(lookM);
      // roll for banking about local Z (forward)
      qRoll.setFromAxisAngle(new THREE.Vector3(0, 0, 1), a.bank);
      qTarget.multiply(qRoll);
      a.q.slerp(qTarget, 1 - Math.exp(-2.6 * dt));
      // keep slerp from taking the long way: ensure q target hemisphere matches
      a.root.quaternion.copy(a.q);
      // propellers spin
      for (let k = 0; k < a.rotors.length; k++) {
        a.rotors[k].rotation.x += dt * animSpeed * (k % 2 ? 18 : -14) * a.def.dir;
      }
      void horiz;
    }
  }

  function getSmokePoints() {
    // coordinates in the same local space as `group` (the particle system is parented to the same root)
    const local = new THREE.Vector3(1.42, 3.08, 0).applyQuaternion(loco.quaternion).add(loco.position);
    smokePoints[0].x = local.x; smokePoints[0].y = local.y; smokePoints[0].z = local.z;
    return smokePoints;
  }

  function update(dt, time, params = {}) {
    const animSpeed = params.animSpeed ?? 1;
    const wind = params.wind ?? 0.6;
    flagU.uTime.value = time;
    flagU.uWind.value = clamp(wind, 0.05, 2.2);
    updateTrain(dt, time, animSpeed);
    updateAirships(dt, time, animSpeed);
    lift.update(dt, time, animSpeed);
    birds.update(time * (0.35 + 0.65 * animSpeed));
    inhabitants.update(time, animSpeed);
  }

  smokePoints.push({ x: 0, y: 0, z: 0, w: 0.52, rate: 2.6, phase: 0, intensity: 0.6 });
  getSmokePoints();

  return {
    group, train: { loco, cars, state: trainState, path }, airships, lift, flags: flags.group,
    birds, inhabitants, selectables, update, getSmokePoints, trainState,
    // expose for debugging/tests
    _debug: { buildAirship, buildTrainPath },
  };
}

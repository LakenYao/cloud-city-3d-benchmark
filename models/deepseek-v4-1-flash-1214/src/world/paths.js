// Streets, plaza paving, bridges and paths. Also exposes path samples used by the town planner
// to keep buildings clear of roads.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  WORLD, LAKE, lakePoint, lakeCoords, riverDistance, terrainHeight, islandRadius, RIVER_PTS,
} from './geography.js';
import { TAU, clamp, lerp, smoothstep } from '../core/utils.js';
import { StaticBuilder, trs } from '../core/builder.js';

export const OUTER_R = 31.3;
export const INNER_R = 13.1;
export const PLAZA_R = 11.15;
export const SPOKES = [-0.48, 2.02, 2.95, 3.70, 4.12, 5.35];

// Generate a terrain-following ribbon mesh from centreline points [x,z].
function ribbonGeometry(points, width, { yOff = 0.07, uvScale = 0.5, closed = false, taper = null } = {}) {
  const pos = [], uv = [], idx = [];
  const n = points.length;
  let dist = 0;
  for (let i = 0; i < n; i++) {
    const p = points[i];
    const pPrev = points[(i - 1 + n) % n], pNext = points[(i + 1) % n];
    const ax = i === 0 && !closed ? p[0] : pPrev[0], az = i === 0 && !closed ? p[1] : pPrev[1];
    const bx = i === n - 1 && !closed ? p[0] : pNext[0], bz = i === n - 1 && !closed ? p[1] : pNext[1];
    let tx = bx - ax, tz = bz - az;
    const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
    const nx = -tz, nz = tx;
    if (i > 0) dist += Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]);
    const w = typeof p[2] === 'number' ? p[2] : width;
    const hw = w * 0.5;
    const lx = p[0] + nx * hw, lz = p[1] + nz * hw;
    const rx = p[0] - nx * hw, rz = p[1] - nz * hw;
    pos.push(lx, terrainHeight(lx, lz) + yOff, lz, rx, terrainHeight(rx, rz) + yOff, rz);
    uv.push(0, dist * uvScale, w * uvScale, dist * uvScale);
  }
  for (let i = 0; i < n - 1; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // ensure normals point up
  const nrm = g.attributes.normal;
  if (nrm.getY(0) < 0) {
    for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; }
    g.setIndex(idx); g.computeVertexNormals();
  }
  return g;
}

function sampleAlong(points, hw, list, spacing = 0.5, closed = false) {
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, az] = points[i], [bx, bz] = points[i + 1];
    const len = Math.hypot(bx - ax, bz - az);
    const k = Math.max(1, Math.ceil(len / spacing));
    for (let s = 0; s <= k; s++) {
      const t = s / k;
      list.push({ x: lerp(ax, bx, t), z: lerp(az, bz, t), hw });
    }
  }
}

export function buildPaths(M) {
  const group = new THREE.Group();
  group.name = 'paths';
  const samples = []; // {x,z,hw} road centreline samples
  const b = new StaticBuilder(M);

  // ---------------------------------------------------------------- plaza disc
  {
    const SEG = 96, RINGS = 10;
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= RINGS; j++) {
      const rr = (j / RINGS) * PLAZA_R;
      for (let i = 0; i <= SEG; i++) {
        const a = (i / SEG) * TAU;
        const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
        pos.push(x, WORLD.groundY + 0.055, z);
        uv.push(x * 0.42, z * 0.42);
      }
    }
    for (let j = 0; j < RINGS; j++) for (let i = 0; i < SEG; i++) {
      const a = j * (SEG + 1) + i, b2 = a + 1, c = a + SEG + 1, d = c + 1;
      idx.push(a, c, b2, b2, c, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    if (g.attributes.normal.getY(0) < 0) {
      for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; }
      g.setIndex(idx); g.computeVertexNormals();
    }
    const mesh = new THREE.Mesh(g, M.cobble);
    mesh.name = 'plaza';
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  // plaza decorative rings, meridian inlays & compass rose (StaticBuilder)
  const PY = WORLD.groundY + 0.065;
  for (const [r, tube, mat] of [[8.9, 0.09, 'brass'], [9.15, 0.06, 'brass'], [10.6, 0.16, 'stoneDark'], [10.9, 0.2, 'stoneDark'], [10.35, 0.07, 'cobbleDark']]) {
    b.addAt(new THREE.TorusGeometry(r, tube, 6, 96), mat, [0, PY + (tube > 0.15 ? 0.02 : 0.0), 0], [Math.PI / 2, 0, 0]);
  }
  // eight-point compass rose around the tower
  for (let i = 0; i < 16; i++) {
    const a = i * TAU / 16;
    const long = i % 2 === 0;
    const r0 = 8.95, r1 = long ? 10.2 : 9.7;
    const geo = new THREE.ConeGeometry(long ? 0.15 : 0.1, r1 - r0, 4);
    const mid = (r0 + r1) / 2;
    b.add(geo, long ? 'brass' : 'stoneWarm', trs([Math.cos(a) * mid, PY + 0.01, Math.sin(a) * mid], [Math.PI / 2, -a + Math.PI / 2, 0], [1, 1, 0.12]));
  }
  // cardinal meridian lines
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2;
    for (const s of [-1, 1]) {
      if (i === 0 && s === -1) continue;
      const geo = new THREE.BoxGeometry(0.14, 0.025, 3.4);
      b.addAt(geo, 'brass', [Math.cos(a) * 7.65 * s, PY + 0.01, Math.sin(a) * 7.65 * s], [0, -a + Math.PI / 2, 0]);
    }
  }

  // ---------------------------------------------------------------- ring roads
  const innerPts = [];
  for (let i = 0; i <= 240; i++) { const a = i / 240 * TAU; innerPts.push([Math.cos(a) * INNER_R, Math.sin(a) * INNER_R]); }
  const outerPts = [];
  for (let i = 0; i <= 300; i++) { const a = i / 300 * TAU; outerPts.push([Math.cos(a) * OUTER_R, Math.sin(a) * OUTER_R]); }

  // find the river gap on the outer ring
  let gapStart = -1, gapEnd = -1, gapMinA = 0, gapMinD = 1e9;
  for (let i = 0; i < outerPts.length; i++) {
    const [x, z] = outerPts[i];
    const rd = riverDistance(x, z).d;
    if (rd < gapMinD) { gapMinD = rd; gapMinA = i; }
  }
  // walk out from gapMinA while rd < 3.2
  let iS = gapMinA, iE = gapMinA;
  while (riverDistance(...outerPts[(iS - 1 + outerPts.length - 1) % (outerPts.length - 1)]).d < 3.25) iS = (iS - 1 + outerPts.length - 1) % (outerPts.length - 1);
  while (riverDistance(...outerPts[(iE + 1) % (outerPts.length - 1)]).d < 3.25) iE = (iE + 1) % (outerPts.length - 1);
  if (iS > iE) iE += outerPts.length - 1; // wrapped
  // outer ring: two ribbons excluding the gap
  const outerBefore = [], outerAfter = [];
  for (let i = iE + 1; i <= outerPts.length - 1; i++) outerBefore.push(outerPts[i]);
  for (let i = 0; i <= iS; i++) outerBefore.push(outerPts[i]);
  // easier: build as one polyline that starts just after the gap and wraps to just before it
  const ringA = [];
  for (let i = 0; i < outerPts.length; i++) {
    const idx = (iE + i) % (outerPts.length - 1);
    ringA.push(outerPts[idx]);
    // stop when reaching iS (inclusive) after a full wrap
    if (i > 0 && idx === ((iS % (outerPts.length - 1)) + (outerPts.length - 1)) % (outerPts.length - 1)) break;
  }
  // robust gap detection in index space
  const NOP = outerPts.length - 1;
  {
    // indices where riverDistance > threshold are "land"; outer ring is cyclic
    const land = [];
    for (let i = 0; i < NOP; i++) land.push(riverDistance(outerPts[i][0], outerPts[i][1]).d >= 3.25);
    // find first land index after the gap
    let firstLand = 0;
    for (let i = 0; i < NOP; i++) { if (!land[i] && land[(i + 1) % NOP]) { firstLand = (i + 1) % NOP; break; } }
    ringA.length = 0;
    for (let k = 0; k < NOP; k++) {
      const idx = (firstLand + k) % NOP;
      if (!land[idx]) break;
      ringA.push(outerPts[idx]);
    }
  }
  const gapA = outerPts[iS], gapB = outerPts[iE % NOP];
  const outerRibbonGeo = ribbonGeometry(ringA, 2.25, { uvScale: 0.5 });
  const innerRibbonGeo = ribbonGeometry(innerPts, 1.85, { uvScale: 0.5 });
  const roadMeshes = [];
  for (const [geo, name] of [[innerRibbonGeo, 'roadInner'], [outerRibbonGeo, 'roadOuter']]) {
    const mesh = new THREE.Mesh(geo, M.cobble);
    mesh.name = name; mesh.receiveShadow = true; mesh.castShadow = false;
    group.add(mesh); roadMeshes.push(mesh);
  }
  sampleAlong(innerPts, 1.05, samples);
  sampleAlong(ringA, 1.2, samples);

  // ---------------------------------------------------------------- radial spokes & outer stubs
  const spokeGeos = [];
  for (const a of SPOKES) {
    const pts = [];
    const r0 = 14.05, r1 = 30.1;
    const n = 34;
    for (let i = 0; i <= n; i++) {
      const rr = lerp(r0, r1, i / n);
      pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    spokeGeos.push(ribbonGeometry(pts, 1.7, { uvScale: 0.5, yOff: 0.08 }));
    sampleAlong(pts, 0.95, samples);
  }
  // outer rim stubs to landmarks
  const stubs = [
    [2.35, 32.2, 42.0], [3.35, 32.2, 40.2], [5.05, 32.2, 40.8], [4.55, 32.2, 42.3], [0.18, 32.2, 42.6],
  ];
  for (const [a, r0, r1] of stubs) {
    const pts = [];
    const n = 26;
    for (let i = 0; i <= n; i++) {
      const rr = lerp(r0, r1, i / n);
      const wob = 0.06 * Math.sin(i * 0.45 + a * 3);
      pts.push([Math.cos(a + wob) * rr, Math.sin(a + wob) * rr]);
    }
    spokeGeos.push(ribbonGeometry(pts, 1.55, { uvScale: 0.5, yOff: 0.08 }));
    sampleAlong(pts, 0.88, samples);
  }
  // lake promenade arc (avoiding river mouth)
  const promPts = [];
  const promScale = 1.16;
  const a0 = 0.62, a1 = TAU - 0.62;
  const NP = 110;
  for (let i = 0; i <= NP; i++) {
    const phi = lerp(a0, a1, i / NP);
    const [x, z] = lakePoint(Math.cos(phi) * LAKE.rx * promScale, Math.sin(phi) * LAKE.rz * promScale);
    promPts.push([x, z]);
  }
  spokeGeos.push(ribbonGeometry(promPts, 1.45, { uvScale: 0.5, yOff: 0.09 }));
  sampleAlong(promPts, 0.84, samples);
  // connectors: promenade ends to outer/inner roads
  {
    // north end of arc to outer ring
    const end = promPts[promPts.length - 1];
    const ae = Math.atan2(end[1], end[0]);
    const conn = [];
    for (let i = 0; i <= 10; i++) { const rr = lerp(Math.hypot(end[0], end[1]), 30.15, i / 10); conn.push([Math.cos(ae) * rr, Math.sin(ae) * rr]); }
    spokeGeos.push(ribbonGeometry(conn, 1.5, { uvScale: 0.5, yOff: 0.085 }));
    sampleAlong(conn, 0.86, samples);
    // south end from inner ring to promenade
    const start = promPts[0];
    const as = Math.atan2(start[1], start[0]);
    const conn2 = [];
    for (let i = 0; i <= 14; i++) { const rr = lerp(14.05, Math.hypot(start[0], start[1]), i / 14); conn2.push([Math.cos(as) * rr, Math.sin(as) * rr]); }
    spokeGeos.push(ribbonGeometry(conn2, 1.5, { uvScale: 0.5, yOff: 0.085 }));
    sampleAlong(conn2, 0.86, samples);
  }
  // merge all ribbons into one mesh
  const allSpokes = mergeGeometries(spokeGeos, false);
  spokeGeos.forEach((g) => g.dispose());
  const spokeMesh = new THREE.Mesh(allSpokes, M.cobble);
  spokeMesh.name = 'spokes'; spokeMesh.receiveShadow = true;
  group.add(spokeMesh);

  // ---------------------------------------------------------------- outer ring stone bridge over the river
  const pA = [gapA[0], gapA[1]], pB = [gapB[0], gapB[1]];
  // extend the ends slightly onto land
  {
    const dx = pB[0] - pA[0], dz = pB[1] - pA[1];
    const l = Math.hypot(dx, dz) || 1;
    const ex = dx / l * 0.9, ez = dz / l * 0.9;
    pA[0] -= ex; pA[1] -= ez; pB[0] += ex; pB[1] += ez;
  }
  const bridgeLen = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]);
  {
    const ry = Math.atan2(pB[0] - pA[0], pB[1] - pA[1]);
    const yA = terrainHeight(pA[0], pA[1]) + 0.1, yB = terrainHeight(pB[0], pB[1]) + 0.1;
    const baseY = Math.max(yA, yB) + 0.55;
    const arch = 0.38;
    const P = trs([pA[0], baseY, pA[1]], [0, ry, 0]);
    const L = bridgeLen;
    // deck segments
    const NSEG = 12;
    for (let i = 0; i < NSEG; i++) {
      const s = (i + 0.5) / NSEG;
      const y = -arch * 0.0 + Math.sin(Math.PI * s) * arch;
      const slope = Math.cos(Math.PI * s) * arch * Math.PI / (L / NSEG);
      b.addM(P, new THREE.BoxGeometry(3.1, 0.34, L / NSEG + 0.08), 'cobble', [0, y, s * L], [-Math.atan(slope), 0, 0]);
      for (const side of [-1, 1]) {
        b.addM(P, new THREE.BoxGeometry(0.3, 0.78, L / NSEG + 0.04), 'stoneWarm', [side * 1.52, y + 0.55, s * L], [-Math.atan(slope), 0, 0]);
        b.addM(P, new THREE.BoxGeometry(0.42, 0.12, L / NSEG + 0.06), 'stone', [side * 1.52, y + 0.98, s * L], [-Math.atan(slope), 0, 0]);
      }
    }
    // arch side walls (extruded profile with two arches)
    const wallShape = new THREE.Shape();
    const yBottom = -2.9, ySpring = -0.42, topY = 0.12;
    wallShape.moveTo(0, yBottom); wallShape.lineTo(L, yBottom); wallShape.lineTo(L, topY); wallShape.lineTo(0, topY); wallShape.closePath();
    const r = L * 0.165;
    for (const cx of [L * 0.28, L * 0.72]) {
      const h = new THREE.Path();
      h.moveTo(cx - r, yBottom);
      h.lineTo(cx - r, ySpring);
      h.absarc(cx, ySpring, r, Math.PI, 0, true);
      h.lineTo(cx + r, yBottom);
      h.closePath();
      wallShape.holes.push(h);
    }
    const wallGeo = new THREE.ExtrudeGeometry(wallShape, { depth: 0.36, bevelEnabled: false, curveSegments: 10 });
    // side walls: geometry x -> bridge z, y -> up, z(thickness) -> -bridge x
    for (const side of [-1, 1]) {
      const posBridgeZ = 0;
      const px = 0, pz = -side * 1.42;
      b.addM(P, wallGeo, 'stone', [px, 0, pz], [0, -Math.PI / 2, 0]);
    }
    // center pier under the middle
    b.addM(P, new THREE.BoxGeometry(2.7, 2.9, 0.55), 'stoneDark', [0, yBottom + 1.35 + 0.35, L * 0.5]);
    // cornice strips at both ends
    for (const s of [0.0, 1.0]) {
      const sx = Math.sin(Math.PI * s) * arch;
      for (const side of [-1, 1]) {
        b.addM(P, new THREE.CylinderGeometry(0.11, 0.13, 1.5, 8), 'stone', [side * 1.68, 0.5, s * L]);
        b.addM(P, new THREE.SphereGeometry(0.2, 10, 8), 'stoneDark', [side * 1.68, 1.35, s * L]);
        b.addM(P, new THREE.SphereGeometry(0.16, 10, 8), 'lampGlass', [side * 1.68, 1.68, s * L], [0, 0, 0], [1, 1.3, 1]);
        b.addM(P, new THREE.ConeGeometry(0.22, 0.2, 8), 'brass', [side * 1.68, 1.95, s * L]);
      }
    }
    // register bridge samples for exclusion
    for (let i = 0; i <= 12; i++) { const t = i / 12; samples.push({ x: lerp(pA[0], pB[0], t), z: lerp(pA[1], pB[1], t), hw: 1.4 }); }
  }

  // ---------------------------------------------------------------- lake footbridge (arched timber)
  const FOOT = { v: 2.7 };
  FOOT.A = lakePoint(-LAKE.rx * 1.19, FOOT.v);
  FOOT.B = lakePoint(LAKE.rx * 1.19, FOOT.v);
  FOOT.yA = terrainHeight(FOOT.A[0], FOOT.A[1]) + 0.1;
  FOOT.yB = terrainHeight(FOOT.B[0], FOOT.B[1]) + 0.1;
  {
    const dx = FOOT.B[0] - FOOT.A[0], dz = FOOT.B[1] - FOOT.A[1];
    const L = Math.hypot(dx, dz);
    const ry = Math.atan2(dx, dz);
    const baseY = Math.max(FOOT.yA, FOOT.yB) + 0.42;
    const P = trs([FOOT.A[0], baseY, FOOT.A[1]], [0, ry, 0]);
    const arch = 0.7;
    const NSEG = 14;
    for (let i = 0; i < NSEG; i++) {
      const s = (i + 0.5) / NSEG;
      const y = Math.sin(Math.PI * s) * arch;
      const slope = Math.cos(Math.PI * s) * arch * Math.PI / (L / NSEG);
      b.addM(P, new THREE.BoxGeometry(2.1, 0.14, L / NSEG + 0.06), 'woodLight', [0, y, s * L], [-Math.atan(slope), 0, 0]);
      // plank lines: thin dark strips
      for (const side of [-1, 1]) {
        b.addM(P, new THREE.BoxGeometry(0.09, 0.6, L / NSEG + 0.06), 'iron', [side * 1.0, y + 0.35, s * L], [-Math.atan(slope), 0, 0]);
        b.addM(P, new THREE.BoxGeometry(0.12, 0.08, L / NSEG + 0.08), 'brass', [side * 1.0, y + 0.92, s * L], [-Math.atan(slope), 0, 0]);
      }
    }
    for (let i = 0; i <= NSEG; i++) {
      const s = i / NSEG;
      const y = Math.sin(Math.PI * s) * arch;
      for (const side of [-1, 1]) {
        b.addM(P, new THREE.CylinderGeometry(0.055, 0.065, 1.02, 6), 'iron', [side * 1.02, y + 0.48, s * L]);
        if (i < NSEG) {
          const s2 = (i + 1) / NSEG, y2 = Math.sin(Math.PI * s2) * arch;
          b.beam(P, 'iron', [side * 1.02, y + 0.5, s * L], [side * 1.02, y2 + 0.5, s2 * L], 0.045, 0.045, false);
        }
        if (i % 3 === 0) {
          b.addM(P, new THREE.SphereGeometry(0.11, 8, 6), 'brass', [side * 1.02, y + 1.06, s * L]);
        }
      }
    }
    // stone abutments
    for (const s of [0, 1]) {
      const y = Math.sin(Math.PI * s) * arch;
      b.addM(P, new THREE.BoxGeometry(2.8, 1.9, 0.85), 'stoneWarm', [0, y - 0.85, s * L + (s === 0 ? -0.35 : 0.35)]);
      b.addM(P, new THREE.BoxGeometry(3.0, 0.2, 1.0), 'stone', [0, y - 0.02, s * L + (s === 0 ? -0.35 : 0.35)]);
    }
    // lantern posts at both ends
    for (const s of [0, 1]) {
      const zz = s === 0 ? -0.5 : L + 0.5;
      for (const side of [-1, 1]) {
        b.addM(P, new THREE.CylinderGeometry(0.07, 0.09, 2.2, 8), 'iron', [side * 1.25, 1.1, zz]);
        b.addM(P, new THREE.SphereGeometry(0.17, 10, 8), 'lampGlass', [side * 1.25, 2.32, zz], [0, 0, 0], [1, 1.3, 1]);
        b.addM(P, new THREE.ConeGeometry(0.22, 0.2, 8), 'brass', [side * 1.25, 2.58, zz]);
      }
    }
    // register samples
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      samples.push({ x: lerp(FOOT.A[0], FOOT.B[0], t), z: lerp(FOOT.A[1], FOOT.B[1], t), hw: 1.0 });
    }
    FOOT.mid = [(FOOT.A[0] + FOOT.B[0]) / 2, baseY + arch, (FOOT.A[1] + FOOT.B[1]) / 2];
  }

  // street lanterns along rings and plaza handled in town props; build static paths group children
  const bridgeGroup = b.build('pathsDetail');
  group.add(bridgeGroup);

  return {
    group, samples, meshes: roadMeshes, bridgeY: gapA ? 0 : 0,
    lakeFootbridge: FOOT, outerBridge: { pA, pB },
    riverGapAngles: [gapA ? Math.atan2(gapA[1], gapA[0]) : 0, gapB ? Math.atan2(gapB[1], gapB[0]) : 0],
  };
}

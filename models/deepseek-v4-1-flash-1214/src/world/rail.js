// Elevated cog railway circling the island. Exposes analytic track functions so the train
// (transport.js) follows exactly the same geometry that is rendered here.
import * as THREE from 'three';
import { WORLD, terrainHeight, riverDistance } from './geography.js';
import { TAU, lerp, smoothstep } from '../core/utils.js';
import { StaticBuilder, trs } from '../core/builder.js';

export const TRACK_R = WORLD.trackRadius; // 35.6
export const RAIL_GAUGE = 0.74;            // half gauge
export const RAIL_TOP_OFF = 0.34;          // above ballast top

// Smoothed elevation of the ballast bed
export function trackBaseY(theta) {
  return 3.78 + 0.26 * Math.sin(2 * theta + 0.55) + 0.12 * Math.sin(3 * theta + 1.3);
}
export function trackPoint(theta, out = new THREE.Vector3(), lift = 0) {
  return out.set(Math.cos(theta) * TRACK_R, trackBaseY(theta) + lift, Math.sin(theta) * TRACK_R);
}
// unit tangent in the direction of increasing theta
export function trackTangent(theta, out = new THREE.Vector3()) {
  const e = 0.002;
  const y1 = trackBaseY(theta - e), y2 = trackBaseY(theta + e);
  return out.set(-Math.sin(theta), (y2 - y1) / (2 * e), Math.cos(theta)).normalize();
}

function findRiverGap() {
  const N = 720;
  const river = [];
  for (let i = 0; i < N; i++) {
    const th = (i / N) * TAU;
    const x = Math.cos(th) * TRACK_R, z = Math.sin(th) * TRACK_R;
    river.push(riverDistance(x, z).d < 3.4);
  }
  // find longest contiguous run (cyclic)
  let bestStart = 0, bestLen = 0;
  let start = -1;
  for (let k = 0; k < N * 2; k++) {
    const i = k % N;
    if (river[i]) { if (start < 0) start = k; }
    else if (start >= 0) {
      const len = k - start;
      if (len > bestLen) { bestLen = len; bestStart = start; }
      start = -1;
    }
  }
  const a0 = ((bestStart - 2) / N) * TAU;
  const a1 = ((bestStart + bestLen + 1) / N) * TAU;
  return { a0, a1 };
}

export function buildRail(M) {
  const group = new THREE.Group();
  group.name = 'railway';
  const gap = findRiverGap();
  const b = new StaticBuilder(M);
  const N = 260;
  const dTh = TAU / N;

  // ------------------------------------------------------------ ballast bed (skip bridge span)
  let skipMin = gap.a0 + 0.012, skipMax = gap.a1 - 0.012;
  for (let i = 0; i < N; i++) {
    const th = (i + 0.5) * dTh;
    const inGap = th > skipMin && th < skipMax;
    if (inGap) continue;
    const x = Math.cos(th) * TRACK_R, z = Math.sin(th) * TRACK_R;
    const segLen = TRACK_R * dTh + 0.06;
    b.add(new THREE.BoxGeometry(2.55, 0.32, segLen), 'cobbleDark', trs([x, trackBaseY(th) - 0.16, z], [0, -th, 0]));
    // thin side timbers
    for (const s of [-1.18, 1.18]) {
      b.add(new THREE.BoxGeometry(0.1, 0.2, segLen), 'woodDark', trs([x + Math.cos(th) * s, trackBaseY(th) - 0.1, z + Math.sin(th) * s], [0, -th, 0]));
    }
  }

  // ------------------------------------------------------------ rails + rack rail
  const railSegs = 210;
  const dR = TAU / railSegs;
  for (let i = 0; i < railSegs; i++) {
    const th = (i + 0.5) * dR;
    if (th > skipMin && th < skipMax) continue;
    const ty = trackBaseY(th);
    const x = Math.cos(th) * TRACK_R, z = Math.sin(th) * TRACK_R;
    const segLen = TRACK_R * dR + 0.05;
    const slope = (trackBaseY(th + dR * 0.5) - trackBaseY(th - dR * 0.5)) / (TRACK_R * dR);
    const tilt = -Math.atan(slope);
    for (const s of [-RAIL_GAUGE, RAIL_GAUGE]) {
      b.add(new THREE.BoxGeometry(0.11, 0.15, segLen), 'steel', trs([x + Math.cos(th) * s, ty + 0.26, z + Math.sin(th) * s], [tilt, -th, 0]));
    }
    // central rack rail
    b.add(new THREE.BoxGeometry(0.2, 0.14, segLen), 'iron', trs([x, ty + 0.2, z], [tilt, -th, 0]));
  }
  // rack teeth (instanced)
  {
    const count = 300;
    const geo = new THREE.BoxGeometry(0.26, 0.12, 0.12);
    const teeth = new THREE.InstancedMesh(geo, M.iron, count);
    const m = new THREE.Matrix4();
    let n = 0;
    for (let i = 0; i < count; i++) {
      const th = (i / count) * TAU;
      if (th > gap.a0 && th < gap.a1) continue;
      m.copy(trs([Math.cos(th) * TRACK_R, trackBaseY(th) + 0.31, Math.sin(th) * TRACK_R], [0, -th, 0]));
      teeth.setMatrixAt(n++, m);
    }
    teeth.count = n;
    teeth.castShadow = false; teeth.receiveShadow = true;
    teeth.name = 'rackTeeth';
    group.add(teeth);
  }

  // ------------------------------------------------------------ trestle piers
  const pierCount = 68;
  for (let i = 0; i < pierCount; i++) {
    const th = (i / pierCount) * TAU + 0.03;
    if (th > gap.a0 - 0.02 && th < gap.a1 + 0.02) continue;
    const x = Math.cos(th) * TRACK_R, z = Math.sin(th) * TRACK_R;
    const ty = trackBaseY(th) - 0.3;
    // two radial legs
    for (const s of [-0.88, 0.88]) {
      const lx = x + Math.cos(th) * s, lz = z + Math.sin(th) * s;
      const gy = terrainHeight(lx, lz);
      const top = ty - 0.05, bot = gy - 0.45;
      b.beam(null, 'iron', [lx, top, lz], [lx, bot, lz], 0.17, 0.17, true);
      b.addAt(new THREE.BoxGeometry(0.52, 0.32, 0.52), 'stoneDark', [lx, gy - 0.06, lz], [0, -th, 0]);
      // collar
      b.addAt(new THREE.CylinderGeometry(0.14, 0.14, 0.16, 8), 'brass', [lx, top - 0.12, lz]);
    }
    // cross beam + diagonal braces
    b.beam(null, 'iron', [x + Math.cos(th) * -0.88, ty - 0.02, z + Math.sin(th) * -0.88], [x + Math.cos(th) * 0.88, ty - 0.02, z + Math.sin(th) * 0.88], 0.16, 0.22, false);
    const gyAvg = (terrainHeight(x + Math.cos(th) * 0.88, z + Math.sin(th) * 0.88) + terrainHeight(x - Math.cos(th) * 0.88, z - Math.sin(th) * 0.88)) * 0.5 - 0.2;
    const midY = lerp(ty, gyAvg, 0.5);
    if (midY > gyAvg + 0.15) {
      b.beam(null, 'iron', [x + Math.cos(th) * -0.88, ty - 0.15, z + Math.sin(th) * -0.88], [x + Math.cos(th) * 0.88, midY, z + Math.sin(th) * 0.88], 0.07, 0.07, true);
      b.beam(null, 'iron', [x + Math.cos(th) * 0.88, ty - 0.15, z + Math.sin(th) * 0.88], [x + Math.cos(th) * -0.88, midY, z + Math.sin(th) * -0.88], 0.07, 0.07, true);
    }
  }

  // ------------------------------------------------------------ steel truss bridge over the river
  const A = trackPoint(gap.a0, new THREE.Vector3(), 0);
  const B = trackPoint(gap.a1, new THREE.Vector3(), 0);
  {
    const dx = B.x - A.x, dz = B.z - A.z;
    const L = Math.hypot(dx, dz);
    const ry = Math.atan2(dx, dz);
    const P = trs([A.x, A.y, A.z], [0, ry, 0]);
    const deck = (s, y) => y;
    // straight rails on the bridge
    for (let i = 0; i < 10; i++) {
      const s0 = (i + 0.5) / 10;
      const y0 = Math.sin(Math.PI * s0) * 0.22;
      const slope = Math.cos(Math.PI * s0) * 0.22 * Math.PI / (L / 10);
      for (const side of [-1, 1]) {
        b.addM(P, new THREE.BoxGeometry(0.11, 0.15, L / 10 + 0.04), 'steel', [side * RAIL_GAUGE, 0.26 + y0, s0 * L], [-Math.atan(slope), 0, 0]);
        // guard beams
        b.addM(P, new THREE.BoxGeometry(0.16, 0.5, L / 10 + 0.05), 'paintedRed', [side * 1.35, 0.05 + y0, s0 * L], [-Math.atan(slope), 0, 0]);
      }
      b.addM(P, new THREE.BoxGeometry(2.5, 0.3, L / 10 + 0.05), 'cobbleDark', [0, -0.2 + y0, s0 * L], [-Math.atan(slope), 0, 0]);
    }
    // side trusses
    const NSEG = 8;
    const H = 2.35;
    for (const side of [-1, 1]) {
      const zx = side * 1.42;
      // bottom & top chords
      for (let i = 0; i < NSEG; i++) {
        const s0 = i / NSEG, s1 = (i + 1) / NSEG;
        const yb0 = 0.2 + Math.sin(Math.PI * s0) * 0.22, yb1 = 0.2 + Math.sin(Math.PI * s1) * 0.22;
        b.beam(P, 'paintedRed', [zx, yb0, s0 * L], [zx, yb1, s1 * L], 0.2, 0.24, false);
        b.beam(P, 'paintedRed', [zx, yb0 + H, s0 * L], [zx, yb1 + H, s1 * L], 0.2, 0.2, false);
        // vertical + diagonal (Warren truss)
        b.beam(P, 'paintedRed', [zx, yb0, s0 * L], [zx, yb0 + H, s0 * L], 0.11, 0.11, false);
        b.beam(P, 'paintedRed', [zx, yb0 + (i % 2 === 0 ? 0 : H), s0 * L], [zx, yb1 + (i % 2 === 0 ? H : 0), s1 * L], 0.09, 0.09, false);
        // gusset plates
        b.addM(P, new THREE.CylinderGeometry(0.19, 0.19, 0.06, 8), 'brass', [zx, yb0, s0 * L], [0, 0, Math.PI / 2]);
      }
      b.beam(P, 'paintedRed', [zx, 0.2 + H + Math.sin(Math.PI) * 0.22, 0], [zx, 0.2 + H, L], 0.2, 0.2, false);
      b.beam(P, 'paintedRed', [zx, 0.2 + H, 0], [zx, 0.2 + H, L], 0.2, 0.2, false);
    }
    // top lateral bracing
    for (let i = 0; i <= NSEG; i++) {
      const s0 = i / NSEG;
      const y = 0.2 + H + Math.sin(Math.PI * s0) * 0.22;
      b.beam(P, 'iron', [-1.42, y, s0 * L], [1.42, y, s0 * L], 0.09, 0.12, false);
      if (i < NSEG) {
        const s1 = (i + 1) / NSEG, y1 = 0.2 + H + Math.sin(Math.PI * s1) * 0.22;
        b.beam(P, 'iron', [-1.42, y, s0 * L], [1.42, y1, s1 * L], 0.05, 0.05, false);
      }
    }
    // stone abutments
    for (const s of [0, 1]) {
      b.addM(P, new THREE.BoxGeometry(3.6, 3.2, 1.1), 'stone', [0, -1.75, s * L + (s === 0 ? -0.35 : 0.35)]);
      b.addM(P, new THREE.BoxGeometry(3.9, 0.32, 1.3), 'stoneWarm', [0, -0.1, s * L + (s === 0 ? -0.35 : 0.35)]);
    }
    // little red signal lamps at the portals
    for (const s of [0, 1]) {
      for (const side of [-1, 1]) {
        b.addM(P, new THREE.SphereGeometry(0.15, 8, 6), 'lampGlass', [side * 1.42, 2.85, s * L + (s === 0 ? -0.2 : 0.2)]);
        b.addM(P, new THREE.CylinderGeometry(0.04, 0.04, 0.35, 6), 'brass', [side * 1.42, 2.6, s * L + (s === 0 ? -0.2 : 0.2)]);
      }
    }
  }

  // ------------------------------------------------------------ telegraph poles + semaphore signals
  for (let i = 0; i < 18; i++) {
    const th = (i / 18) * TAU + 0.17;
    if (th > gap.a0 - 0.05 && th < gap.a1 + 0.05) continue;
    const rr = TRACK_R + 2.25;
    const x = Math.cos(th) * rr, z = Math.sin(th) * rr;
    const gy = terrainHeight(x, z) - 0.1;
    b.addAt(new THREE.CylinderGeometry(0.075, 0.11, 3.5, 7), 'woodDark', [x, gy + 1.75, z]);
    b.addAt(new THREE.BoxGeometry(1.05, 0.09, 0.09), 'woodDark', [x, gy + 3.1, z], [0, -th, 0]);
    for (const s of [-0.4, -0.15, 0.15, 0.4]) {
      b.addAt(new THREE.SphereGeometry(0.055, 6, 5), 'lampGlassCool', [x + Math.cos(th) * s, gy + 3.21, z + Math.sin(th) * s]);
    }
  }
  // signals (non-animated posts with brass semaphore arm)
  for (const th of [0.42, 2.45, 4.2]) {
    const rr = TRACK_R + 1.75;
    const x = Math.cos(th) * rr, z = Math.sin(th) * rr;
    const gy = terrainHeight(x, z) - 0.05;
    b.addAt(new THREE.CylinderGeometry(0.06, 0.08, 2.6, 7), 'iron', [x, gy + 1.3, z]);
    b.addAt(new THREE.BoxGeometry(0.85, 0.2, 0.06), 'paintedRed', [x, gy + 2.35, z], [0, -th + 0.4, 0.35]);
    b.addAt(new THREE.SphereGeometry(0.09, 8, 6), 'lampGlass', [x, gy + 2.62, z]);
    b.addAt(new THREE.ConeGeometry(0.14, 0.14, 8), 'brass', [x, gy + 2.75, z]);
  }

  group.add(b.build('railStatic'));
  return { group, gap, TRACK_R };
}

// Pure deterministic geography of Aurelia. Shared by terrain, town, vegetation and mechanics
// so every system agrees on where the island edge, water and ground surface are.
import * as THREE from 'three';
import { clamp, lerp, smoothstep, fbm2D, distToPolyline, TAU } from '../core/utils.js';

export const SEED = (() => {
  const p = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
  const s = parseInt(p.get('seed') ?? '1847', 10);
  return Number.isFinite(s) ? s : 1847;
})();

export const WORLD = {
  seed: SEED,
  meanRadius: 51,
  groundY: 2.8,
  plazaRadius: 11.2,
  trackRadius: 35.6,
  cloudSeaY: -27.5,
  waterfallBottomY: -24,
};

// Irregular coast silhouette ---------------------------------------------------------
export function islandRadius(theta) {
  return (
    51.0 +
    3.6 * Math.sin(3 * theta + 0.7) +
    2.1 * Math.sin(5 * theta + 2.1) +
    1.25 * Math.sin(9 * theta + 0.3) +
    0.9 * Math.sin(2 * theta - 1.2) +
    1.2 * (fbm2D(Math.cos(theta) * 1.4 + 3.1, Math.sin(theta) * 1.4 + 7.7, SEED + 11, 2) - 0.5)
  );
}

// Lake and radial river -------------------------------------------------------------
export const LAKE = (() => {
  const angle = 1.02, r = 21.2;
  return {
    cx: Math.cos(angle) * r, cz: Math.sin(angle) * r, angle, r,
    rx: 6.3, rz: 4.05, rot: 0.9, y: 1.7,
  };
})();

export function lakeCoords(x, z) {
  const dx = x - LAKE.cx, dz = z - LAKE.cz;
  const c = Math.cos(LAKE.rot), s = Math.sin(LAKE.rot);
  const u = dx * c + dz * s;
  const v = -dx * s + dz * c;
  return { u, v, q: (u / LAKE.rx) ** 2 + (v / LAKE.rz) ** 2 };
}

// Convert lake-ellipse local coords (u along rot, v tangent) into world XZ.
export function lakePoint(u, v) {
  const c = Math.cos(LAKE.rot), s = Math.sin(LAKE.rot);
  return [LAKE.cx + u * c - v * s, LAKE.cz + u * s + v * c];
}

export const RIVER_ANGLE = 0.78;
export const RIVER_PTS = (() => {
  const [x0, z0] = lakePoint(LAKE.rx - 0.3, 0.2);
  const endR = islandRadius(RIVER_ANGLE) + 2.2;
  return [
    [x0, z0],
    [x0 + 5.0, z0 + 2.5],
    [x0 + 10.6, z0 + 4.8],
    [x0 + 16.2, z0 + 6.9],
    [x0 + 21.2, z0 + 9.0],
    [Math.cos(RIVER_ANGLE + 0.05) * endR, Math.sin(RIVER_ANGLE + 0.05) * endR],
  ];
})();

// Waterfall lip: where the river leaves the island silhouette.
export const WATERFALL = (() => {
  let best = { d: Infinity, x: 36, z: 35 };
  for (let i = 0; i < 160; i++) {
    const t = i / 160;
    const f = t * (RIVER_PTS.length - 1);
    const i0 = Math.floor(f), i1 = Math.min(RIVER_PTS.length - 1, i0 + 1), u = f - i0;
    const x = lerp(RIVER_PTS[i0][0], RIVER_PTS[i1][0], u);
    const z = lerp(RIVER_PTS[i0][1], RIVER_PTS[i1][1], u);
    const r = Math.hypot(x, z), a = Math.atan2(z, x);
    const d = Math.abs(r - (islandRadius(a) - 0.25));
    if (d < best.d) best = { d, x, z, t };
  }
  return { x: best.x, z: best.z, y: LAKE.y, t: best.t, angle: Math.atan2(best.z, best.x) };
})();

export function riverDistance(x, z) {
  return distToPolyline(x, z, RIVER_PTS);
}

export function inLake(x, z, margin = 0) {
  const { q } = lakeCoords(x, z);
  return q < (1 + margin) ** 2;
}

export function inWater(x, z, margin = 0.2) {
  const { u, v } = lakeCoords(x, z);
  if ((u / (LAKE.rx + margin)) ** 2 + (v / (LAKE.rz + margin)) ** 2 < 1) return true;
  if (riverDistance(x, z).d < 1.9 + margin) return true;
  return false;
}

// Terrain height function -----------------------------------------------------------
const OBSERVATORY_HILL = { x: -21.5, z: -13.5, r: 8.5, h: 1.55 };

export function terrainHeight(x, z) {
  const r = Math.hypot(x, z);
  const theta = Math.atan2(z, x);
  const rn = r / islandRadius(theta);

  // Gentle rolling meadow outside the civic plateau.
  const roll =
    2.8 +
    0.58 * Math.sin(x * 0.155 + 0.5) * Math.cos(z * 0.14 - 0.3) +
    0.75 * (fbm2D(x * 0.105 + 10, z * 0.105 + 5, SEED + 5, 3) - 0.5);
  let h = lerp(roll, 2.8, smoothstep(22, 12, r));

  // Observatory knoll.
  const dox = x - OBSERVATORY_HILL.x, doz = z - OBSERVATORY_HILL.z;
  const hill = Math.exp(-(dox * dox + doz * doz) / (2 * OBSERVATORY_HILL.r ** 2));
  h += OBSERVATORY_HILL.h * hill * (1 - smoothstep(12, 20, r) * 0.35);

  // Raised rim accents on the far side for silhouette variety.
  h += 0.7 * smoothstep(0.55, 0.88, rn) * (fbm2D(x * 0.09 + 30, z * 0.09 + 9, SEED + 8, 2) - 0.35);

  // Lake basin.
  const { q } = lakeCoords(x, z);
  if (q < 2.2) {
    const basin = 0.35 + 0.95 * smoothstep(0.35, 1.0, q);
    h = lerp(Math.min(h, basin + 0.15), h, smoothstep(0.98, 1.75, q));
  }

  // River channel.
  const rd = distToPolyline(x, z, RIVER_PTS).d;
  if (rd < 4.2) {
    const channel = 0.6 + Math.max(0, h - 0.6) * smoothstep(1.05, 4.2, rd);
    h = Math.min(h, channel);
  }

  // Subtle sinking at the cliff lip.
  h -= smoothstep(0.94, 1.0, rn) * 1.35;
  // Shore flattening near water level to prevent jagged wet edges.
  if (q < 1.5 || rd < 3.0) {
    const wetEdge = Math.min(smoothstep(1.5, 1.05, q), smoothstep(3.0, 1.6, rd));
    h = lerp(h, Math.min(h, LAKE.y - 0.18), wetEdge * 0.4);
  }
  return h;
}

export function terrainNormal(x, z, e = 0.35) {
  const hL = terrainHeight(x - e, z), hR = terrainHeight(x + e, z);
  const hD = terrainHeight(x, z - e), hU = terrainHeight(x, z + e);
  return new THREE.Vector3(hL - hR, 2 * e, hD - hU).normalize();
}

// Underside rock profile: a thick floating hull with a hollowed centre that cradles the engine.
// rn: 0 centre .. 1 edge. Returns depth below the top edge.
export function hullDepth(rn, theta = 0) {
  const t = clamp(rn, 0, 1);
  // Piecewise smooth profile: shallow centre bay, thick belly ring, tapering to rim.
  const keys = [
    [0.0, 12.5], [0.16, 15.0], [0.3, 20.5], [0.46, 26.0],
    [0.62, 27.0], [0.76, 23.5], [0.88, 15.5], [0.95, 8.0], [1.0, 0.0],
  ];
  let d = 0;
  for (let i = 0; i < keys.length - 1; i++) {
    if (t >= keys[i][0] && t <= keys[i + 1][0]) {
      const u = (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]);
      const s = u * u * (3 - 2 * u);
      d = lerp(keys[i][1], keys[i + 1][1], s);
      break;
    }
  }
  // Organic variation of the rock underside (vanishes at both rim and centre for clean joins).
  const damp = Math.sin(Math.PI * t);
  d *= 1 + (0.16 * Math.sin(theta * 3 + 0.4) + 0.1 * Math.sin(theta * 7 + 1.1)) * damp;
  d += 2.5 * Math.sin(theta * 5 + 0.3) * damp * (1 - t * 0.5);
  return d;
}

// Height of the rocky underside at world x,z (for hanging rocks, supports). Returns null outside island.
export function hullSurfaceY(x, z) {
  const r = Math.hypot(x, z), theta = Math.atan2(z, x);
  const R = islandRadius(theta);
  const rn = r / R;
  if (rn > 1) return null;
  const edgeY = terrainHeight(Math.cos(theta) * R, Math.sin(theta) * R);
  return edgeY - hullDepth(rn, theta);
}

export function lakeOutline(scale = 1, segments = 64) {
  const pts = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * TAU;
    pts.push(lakePoint(Math.cos(a) * LAKE.rx * scale, Math.sin(a) * LAKE.rz * scale));
  }
  return pts;
}

// Spiral / curved path helper in polar coordinates.
export function polarPath(r0, a0, r1, a1, wobble = 0.08, n = 12) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const r = lerp(r0, r1, u) + Math.sin(u * Math.PI * 2.5) * wobble * 4;
    const a = lerp(a0, a1, u) + Math.sin(u * Math.PI) * wobble;
    pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
  }
  return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5);
}

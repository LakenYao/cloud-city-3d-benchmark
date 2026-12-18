import { fbm2D, smoothstep, clamp } from '../core/rng.js';

// Single source of truth for the floating island contour, terraces, river, and pond

export const WATER_LEVEL = 1.65;
export const POND_CENTER = { x: -10.5, z: 8.5 };
export const POND_RADIUS_X = 6.2;
export const POND_RADIUS_Z = 4.6;

/**
 * Organic radial extent of the island at polar angle theta.
 */
export function getIslandRadiusAt(theta) {
  const baseRx = 31.5;
  const baseRz = 27.5;
  const ellipseR = 1 / Math.sqrt(
    (Math.cos(theta) ** 2) / (baseRx ** 2) +
    (Math.sin(theta) ** 2) / (baseRz ** 2)
  );
  const lobe =
    Math.sin(theta * 3 + 0.5) * 2.1 +
    Math.cos(theta * 5 - 0.8) * 1.15 +
    Math.sin(theta * 7 + 1.2) * 0.55;
  return ellipseR + lobe;
}

/**
 * River centerline distance helper (from upper NE spring -> central pond -> south waterfall cliff).
 */
export function getRiverDistance(x, z) {
  const pts = [
    [-19, -15.5],
    [-14.5, -9.5],
    [-12.2, -3.5],
    [-11.0, 2.5],
    [-10.5, 8.5],
    [-9.2, 14.5],
    [-6.0, 20.5],
    [-4.2, 27.5]
  ];
  let best = 999;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[i + 1];
    const vx = bx - ax;
    const vz = bz - az;
    const wx = x - ax;
    const wz = z - az;
    const lenSq = vx * vx + vz * vz;
    const t = clamp((wx * vx + wz * vz) / lenSq, 0, 1);
    const px = ax + vx * t;
    const pz = az + vz * t;
    const d = Math.hypot(x - px, z - pz);
    if (d < best) best = d;
  }
  return best;
}

/**
 * Secondary eastern cascade stream feeding the east waterfall.
 */
export function getEastStreamDistance(x, z) {
  const pts = [
    [6.5, -13.5],
    [12.5, -11.0],
    [18.5, -6.5],
    [25.5, -2.2],
    [32.0, 1.5]
  ];
  let best = 999;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[i + 1];
    const vx = bx - ax;
    const vz = bz - az;
    const t = clamp(((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz), 0, 1);
    const d = Math.hypot(x - (ax + vx * t), z - (az + vz * t));
    if (d < best) best = d;
  }
  return best;
}

/**
 * Distance to the reflecting pond ellipse (1 = rim, <1 inside).
 */
export function getPondNormalizedDist(x, z) {
  return Math.hypot((x - POND_CENTER.x) / POND_RADIUS_X, (z - POND_CENTER.z) / POND_RADIUS_Z);
}

/**
 * Returns the exact terrain surface height y at (x, z).
 * Also returns distance ratio relative to island rim (r / R_rim).
 */
export function sampleTerrainHeight(x, z) {
  const r = Math.hypot(x, z);
  const theta = Math.atan2(z, x);
  const rimR = getIslandRadiusAt(theta);
  const rNorm = r / rimR;

  // Base organic hill rolling
  const n = fbm2D(x * 0.055 + 4.1, z * 0.055 - 2.3, 4, 901);
  let h = 1.9 + (n - 0.45) * 2.1;

  // Upper North-West & North Garden Ridge (elevated plateau for Observatory, Windmills, Conservatory)
  const ridgeMask = smoothstep(-2.0, -14.5, z) * (1 - smoothstep(14, 29, Math.abs(x + 2)));
  h += ridgeMask * 3.1;

  // Slight eastern harbor terrace step
  const eastTerrace = smoothstep(5.5, 14.5, x) * (1 - smoothstep(18, 28, Math.abs(z - 2)));
  h = h * (1 - eastTerrace * 0.35) + 1.55 * (eastTerrace * 0.35);

  // Flat Central Clock Plaza (radius 9.2 around (0, -1))
  const plazaDist = Math.hypot(x - 0.0, z + 1.0);
  const plazaBlend = 1 - smoothstep(7.2, 11.4, plazaDist);
  h = h * (1 - plazaBlend) + 2.65 * plazaBlend;

  // Flat South Market Terrace (around (9, 11.5))
  const mktDist = Math.hypot(x - 9.5, z - 11.0);
  const mktBlend = 1 - smoothstep(4.5, 8.2, mktDist);
  h = h * (1 - mktBlend) + 1.95 * mktBlend;

  // Carve upper-to-south main river
  const riverD = getRiverDistance(x, z);
  const riverCut = 1 - smoothstep(1.35, 3.35, riverD);
  if (riverCut > 0) {
    const targetBed = z < -5 ? WATER_LEVEL + 0.85 : WATER_LEVEL - 0.95;
    h = Math.min(h, h * (1 - riverCut) + targetBed * riverCut);
  }

  // Carve reflecting pond basin
  const pondD = getPondNormalizedDist(x, z);
  const pondCut = 1 - smoothstep(0.68, 1.18, pondD);
  if (pondCut > 0) {
    h = h * (1 - pondCut) + (WATER_LEVEL - 1.25) * pondCut;
  }

  // Carve subtle east stream
  const eastD = getEastStreamDistance(x, z);
  const eastCut = 1 - smoothstep(0.95, 2.25, eastD);
  if (eastCut > 0) {
    h = h * (1 - eastCut) + (WATER_LEVEL + 0.15) * eastCut;
  }

  // Gentle taper at very rim into cliff edge
  const edgeRoll = smoothstep(0.86, 1.02, rNorm);
  h -= edgeRoll * 0.95;

  return { y: h, rNorm, rimR, theta };
}

export function getTerrainY(x, z) {
  return sampleTerrainHeight(x, z).y;
}

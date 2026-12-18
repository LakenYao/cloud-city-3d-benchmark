// Procedural town of Aurelia: speaker-placed hero buildings, winding rows of variant
// houses, plaza market stalls, street lanterns and gardens.
import * as THREE from 'three';
import {
  WORLD, SEED, islandRadius, terrainHeight, inLake, inWater, lakeCoords, LAKE,
  RIVER_PTS, WATERFALL,
} from './geography.js';
import { TAU, clamp, lerp, RNG, distToPolyline } from '../core/utils.js';
import {
  StaticBuilder, trs, makeOnionRoof, makeRoofSlope, makeGablePrism, makeArchGeometry, makeArchFrameGeometry,
} from '../core/builder.js';
import { buildHouse } from './houses.js';
import { addLampPost, addDecoLamp, addBench, addPlanter, addMarketStall, addFlowerBox } from './props.js';
import { SPOKES, OUTER_R, INNER_R, PLAZA_R } from './paths.js';
import { STATION, OBSERVATORY, DOCK, BEACON } from './landmarks.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Windmill sites are shared with main.js so the rotating sails can be animated centrally.
export const WINDMILL_SITES = [
  { angle: 2.35, r: 42.6 }, { angle: 3.35, r: 41.0 }, { angle: 5.05, r: 41.6 }, { angle: 0.47, r: 43.0 },
];

const PLASTER_KEYS = ['plasterCream', 'plasterWhite', 'plasterRose', 'plasterSage', 'plasterBlue', 'plasterOchre', 'plasterLilac'];
const ROOF_KEYS = ['roofRedFlat', 'roofTerracottaFlat', 'roofTealFlat', 'roofSlateFlat', 'roofPlumFlat', 'roofOchreFlat'];

export function buildTown(M, opts = {}) {
  const samples = opts.samples || [];
  const root = new THREE.Group(); root.name = 'town';
  const b = new StaticBuilder(M);
  const rng = new RNG((SEED ^ 0x51f15e) >>> 0);
  const smoke = [], selectables = [], houses = [], placed = [], reserved = [], flagSpots = [];

  const addReserved = (x, z, r) => reserved.push({ x, z, r });
  // clock tower + plaza
  addReserved(0, 0, 8.6);
  // landmarks (already built or reserved by main)
  const aSt = STATION.angle;
  addReserved(Math.cos(aSt) * 33.38, Math.sin(aSt) * 33.38, 6.0);
  addReserved(Math.cos(STATION.hallAngle) * STATION.hallR, Math.sin(STATION.hallAngle) * STATION.hallR, 4.2);
  addReserved(OBSERVATORY.x, OBSERVATORY.z, 6.2);
  addReserved(Math.cos(DOCK.angle) * DOCK.r, Math.sin(DOCK.angle) * DOCK.r, 7.4);
  for (const w of WINDMILL_SITES) addReserved(Math.cos(w.angle) * w.r, Math.sin(w.angle) * w.r, 4.1);
  addReserved(Math.cos(BEACON.angle) * BEACON.r, Math.sin(BEACON.angle) * BEACON.r, 4.9);

  // ---------------------------------------------------------------- placement helpers
  const tmpV = { x: 0, z: 0 };
  function localToWorld(x, z, ry, lx, lz) {
    const c = Math.cos(ry), s = Math.sin(ry);
    return [x + c * lx + s * lz, z - s * lx + c * lz];
  }
  function groundInfo(x, z, ry, hw, hd) {
    const pts = [[0, 0]];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) pts.push([sx * hw, sz * hd]);
    pts.push([hw * 1.05, 0], [-hw * 1.05, 0], [0, hd * 1.05], [0, -hd * 1.05]);
    let min = Infinity, max = -Infinity, water = false;
    const hs = [];
    for (const [lx, lz] of pts) {
      const [wx, wz] = localToWorld(x, z, ry, lx, lz);
      const h = terrainHeight(wx, wz);
      hs.push(h);
      min = Math.min(min, h); max = Math.max(max, h);
      if (inWater(wx, wz, 0.9)) water = true;
    }
    return { min, max, water, hs };
  }
  // Separating-axis overlap test for two oriented rectangles (local X = width, Z = depth).
  function obbOverlap(ax, az, ary, ahw, ahd, bx, bz, bry, bhw, bhd, gap = 0.35) {
    const ca = Math.cos(ary), sa = Math.sin(ary), cb = Math.cos(bry), sb = Math.sin(bry);
    const a1x = ca, a1z = -sa, a2x = sa, a2z = ca;
    const b1x = cb, b1z = -sb, b2x = sb, b2z = cb;
    const dx = bx - ax, dz = bz - az;
    const axes = [[a1x, a1z], [a2x, a2z], [b1x, b1z], [b2x, b2z]];
    for (const [ux, uz] of axes) {
      const ra = ahw * Math.abs(ux * a1x + uz * a1z) + ahd * Math.abs(ux * a2x + uz * a2z);
      const rb = bhw * Math.abs(ux * b1x + uz * b1z) + bhd * Math.abs(ux * b2x + uz * b2z);
      if (Math.abs(dx * ux + dz * uz) > ra + rb + gap) return false;
    }
    return true;
  }

  function canPlace(x, z, ry, w, d) {
    const rr = Math.hypot(x, z);
    const ang = Math.atan2(z, x);
    const bound = Math.hypot(w / 2 + 0.4, d / 2 + 0.4) + 0.15;
    if (rr + bound * 0.92 > islandRadius(ang) * 0.96) return false;
    if (rr - bound < PLAZA_R + 0.9) return false;
    // track corridor
    if (Math.abs(rr - 35.6) < bound + 1.9) return false;
    // river corridor
    if (distToPolyline(x, z, RIVER_PTS).d < bound + 2.4 + 0.6) return false;
    // terrain at centre & probes
    const c = terrainHeight(x, z);
    if (c < 2.05 || inWater(x, z, 1.0 + bound * 0.25)) return false;
    let min = c, max = c;
    for (const [dx, dz] of [[bound * 0.7, 0], [-bound * 0.7, 0], [0, bound * 0.7], [0, -bound * 0.7], [bound * 0.5, bound * 0.5], [-bound * 0.5, -bound * 0.5], [bound * 0.5, -bound * 0.5], [-bound * 0.5, bound * 0.5]]) {
      const wx = x + dx, wz = z + dz;
      if (inWater(wx, wz, 0.9)) return false;
      const h = terrainHeight(wx, wz);
      min = Math.min(min, h); max = Math.max(max, h);
      if (Math.hypot(wx, wz) > islandRadius(Math.atan2(wz, wx)) * 0.955) return false;
    }
    if (max - min > 2.2) return false;
    // roads: oriented rectangle vs each sampled road point
    const cr = Math.cos(ry), sr = Math.sin(ry);
    const hx = w / 2 + 0.35, hz = d / 2 + 0.35;
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      const dx = s.x - x, dz = s.z - z;
      const lx = cr * dx - sr * dz, lz = sr * dx + cr * dz;
      const ex = Math.max(0, Math.abs(lx) - hx), ez = Math.max(0, Math.abs(lz) - hz);
      const rr2 = s.hw + 0.5;
      if (ex * ex + ez * ez < rr2 * rr2) return false;
    }
    // landmarks
    for (let i = 0; i < reserved.length; i++) {
      const r = reserved[i];
      if ((x - r.x) ** 2 + (z - r.z) ** 2 < (r.r + bound) ** 2) return false;
    }
    for (let i = 0; i < placed.length; i++) {
      const p = placed[i];
      const reach = p.r + bound + 0.3;
      if ((x - p.x) ** 2 + (z - p.z) ** 2 > reach * reach) continue;
      if (p.hw && obbOverlap(x, z, ry, w / 2 + 0.25, d / 2 + 0.25, p.x, p.z, p.ry, p.hw, p.hd, 0.38)) return false;
    }
    return true;
  }

  function addHouse(x, z, ry, o, meta = {}) {
    const w = o.w ?? 4.6, d = o.d ?? 4.2;
    const hw = w / 2 + 0.45, hd = d / 2 + 0.45;
    const gi = groundInfo(x, z, ry, hw, hd);
    const baseY = gi.max - 0.03;
    const res = buildHouse(b, M, rng, x, z, ry, { ...o, baseY });
    // stone foundation reaching into the slope so the house never floats
    const depth = Math.max(1.3, gi.max - gi.min + 2.0);
    const P = trs([x, baseY, z], [0, ry, 0]);
    b.addM(P, new THREE.BoxGeometry(res.bw + 0.5, depth, res.bd + 0.5), 'stoneDark', [0, -depth / 2 - 0.02, 0]);
    b.addM(P, new THREE.BoxGeometry(res.bw + 0.72, 0.16, res.bd + 0.72), 'stoneWarm', [0, -0.08, 0]);
    houses.push(res);
    placed.push({ x, z, ry, r: Math.hypot(res.bw, res.bd) / 2, hw: res.bw / 2 + 0.2, hd: res.bd / 2 + 0.2 });
    smoke.push(...res.smoke);
    const info = { x, z, ry, ...res };
    if (meta.id) {
      info.selectable = {
        id: meta.id, title: meta.title, subtitle: meta.subtitle, description: meta.description,
        focus: { position: [x, baseY + (meta.focusHeight ?? 5), z], distance: meta.distance ?? 26, height: 7, azimuth: meta.azimuth },
      };
      info.userData = info.selectable;
      selectables.push(info.selectable);
    }
    return info;
  }

  // ---------------------------------------------------------------- sign helper
  function addSignBoard(b, P, x, y, z, w, h, signIdx, rotY = 0, withBrackets = false) {
    const Ps = P.clone().multiply(trs([x, y, z], [0, rotY, 0]));
    b.addM(Ps, new THREE.BoxGeometry(w + 0.2, h + 0.16, 0.1), 'woodDark', [0, 0, 0]);
    b.addM(Ps, new THREE.BoxGeometry(w + 0.34, 0.07, 0.16), 'brass', [0, h / 2 + 0.1, 0]);
    b.addM(Ps, new THREE.BoxGeometry(w + 0.34, 0.07, 0.16), 'brass', [0, -h / 2 - 0.1, 0]);
    b.addM(Ps, new THREE.PlaneGeometry(w, h), 'sign' + signIdx, [0, 0, 0.056]);
    if (withBrackets) {
      for (const sx of [-w / 2 + 0.2, w / 2 - 0.2]) b.addM(Ps, new THREE.CylinderGeometry(0.035, 0.035, 0.75, 6), 'iron', [sx, h / 2 + 0.5, 0]);
    }
  }

  // window helper: local frame (x,y,z), facing +Z
  function addWindowAt(P, lx, by, lz, w, h, pane, frame, { arched = false, mullion = 'woodDark', rotY = 0, sill = true } = {}) {
    const W = P.clone().multiply(trs([lx, by, lz], [0, rotY, 0]));
    if (arched) {
      b.addM(W, makeArchGeometry(w, h, 0.12, 0.55), pane, [0, 0, 0]);
      b.addM(W, makeArchFrameGeometry(w, h, 0.14, 0.17), frame, [0, 0, 0.025]);
    } else {
      b.addM(W, new THREE.BoxGeometry(w, h, 0.12), pane, [0, h / 2, 0]);
      b.addM(W, new THREE.BoxGeometry(w + 0.26, 0.16, 0.2), frame, [0, h + 0.06, 0.02]);
      b.addM(W, new THREE.BoxGeometry(0.17, h + 0.1, 0.2), frame, [-w / 2 - 0.06, h / 2, 0.02]);
      b.addM(W, new THREE.BoxGeometry(0.17, h + 0.1, 0.2), frame, [w / 2 + 0.06, h / 2, 0.02]);
      if (sill) b.addM(W, new THREE.BoxGeometry(w + 0.34, 0.13, 0.3), 'stone', [0, -0.04, 0.06]);
    }
    // glazing bars
    b.addM(W, new THREE.BoxGeometry(0.055, h * 0.9, 0.07), mullion, [0, h * 0.46, 0.075]);
    b.addM(W, new THREE.BoxGeometry(w * 0.92, 0.055, 0.07), mullion, [0, h * 0.5, 0.075]);
    for (const s of [-1, 1]) b.addM(W, new THREE.BoxGeometry(w * 0.3, h * 0.4, 0.06), mullion, [s * w * 0.255, h * 0.5, 0.075]);
    return W;
  }

  // ================================================================ HEROES
  // --- 1. The Meridian (inn) — spoke 2.02, side +, r 25.2
  {
    const beta = 2.02, r = 25.2, d = 5.0, lateral = 0.85 + 0.75 + d / 2;
    const cx = Math.cos(beta) * r, cz = Math.sin(beta) * r;
    const x = cx - Math.sin(beta) * lateral, z = cz + Math.cos(beta) * lateral;
    const ry = Math.PI - beta;
    addHouse(x, z, ry, {
      style: 'tudor', w: 6.6, d: 4.9, floors: 3, groundH: 2.65, floorH: 1.8, halfTimber: true, jetty: true,
      kind: 'gableFront', plaster: 'plasterCream', groundMat: 'stoneWarm', roof: 'roofRedFlat', pitch: 0.82,
      signIdx: 0, awning: 'awningRed', shop: true, porch: true, arched: true, shuttered: true, shutters: true,
      balcony: true, turret: true, turretSide: 1, turretRadius: 0.95, dormers: true, chimneys: 2, curve: 0.2,
    }, {
      id: 'meridian', title: 'The Meridian Inn', subtitle: 'Alehouse & posting house · est. 1851',
      description: 'Three storeys of jettied timber and warm lamplight, The Meridian has lodged travellers since the first airships found Aurelia. Its corner turret carries a gilded meridian line, and the cellars are cut straight into the island rock. Try the cloudberry cordial and the clockwork roast.',
      focusHeight: 6.2, distance: 30, azimuth: ry + 0.55,
    });
    // hanging sign bracket over the street
    const res = houses[houses.length - 1];
    const P = trs([x, res.baseY, z], [0, ry, 0]);
    b.addM(P, new THREE.BoxGeometry(0.09, 0.09, 1.2), 'iron', [res.w / 2 - 0.25, 3.55, res.d / 2 + 0.65]);
    b.addM(P, new THREE.BoxGeometry(0.06, 0.72, 0.06), 'iron', [res.w / 2 - 0.25, 3.25, res.d / 2 + 1.15]);
    addSignBoard(b, P, res.w / 2 - 0.25, 2.55, res.d / 2 + 1.15, 1.35, 0.72, 12 % 12, Math.PI / 2);
    // benches along the front
    const [bx, bz] = localToWorld(x, z, ry, -res.w / 2 - 0.6, res.d / 2 + 0.8);
    addBench(b, bx, terrainHeight(bx, bz), bz, ry + 0.2);
  }

  // --- 2. The Wayfarer (outfitters & inn) — spoke 2.02, side -, r 25.0
  {
    const beta = 2.02, r = 25.0, d = 4.4, lateral = 0.85 + 0.75 + d / 2;
    const x = Math.cos(beta) * r + Math.sin(beta) * lateral, z = Math.sin(beta) * r - Math.cos(beta) * lateral;
    const ry = -beta;
    addHouse(x, z, ry, {
      style: 'tudor', w: 5.6, d: 4.3, floors: 2, groundH: 2.85, floorH: 1.95, halfTimber: true, jetty: true,
      kind: 'gableFront', plaster: 'plasterOchre', groundMat: 'brick', roof: 'roofSlateFlat', pitch: 0.78,
      signIdx: 2, awning: 'awningTeal', shop: true, porch: true, arched: true, balcony: true, turret: false,
      dormers: true, chimneys: 1, curve: 0.16,
    }, {
      id: 'wayfarer', title: 'The Wayfarer', subtitle: 'Outfitters for the cloud roads',
      description: 'Waxed canvas coats, brass telescopes, rope, compasses and cloud-proof boots: The Wayfarer has equipped every expedition that ever left Aurelia. The landlord keeps a weather-eye on the harbour and a kettle always on the hob.',
      focusHeight: 5.4, distance: 27, azimuth: ry + 0.5,
    });
  }

  // --- 3. Aether & Co. Brassworks (factory, custom) — spoke 2.95, side +, r 25.0
  {
    const beta = 2.95, r = 25.0, d = 5.4, lateral = 0.85 + 0.8 + d / 2;
    const cx = Math.cos(beta) * r, cz = Math.sin(beta) * r;
    const x = cx - Math.sin(beta) * lateral, z = cz + Math.cos(beta) * lateral;
    const ry = Math.PI - beta;
    const w = 8.2;
    const gi = groundInfo(x, z, ry, w / 2 + 0.6, d / 2 + 0.6);
    const baseY = gi.max - 0.03;
    const P = trs([x, baseY, z], [0, ry, 0]);
    const top0 = 0.45, gH = 3.0, uH = 2.7, wallTop = top0 + gH + uH; // 6.15
    // foundation & plinth
    b.addM(P, new THREE.BoxGeometry(w + 1.1, 2.4, d + 1.1), 'stoneDark', [0, -1.2, 0]);
    b.addM(P, new THREE.BoxGeometry(w + 0.8, 0.9, d + 0.8), 'stoneWarm', [0, 0.0, 0]);
    b.addM(P, new THREE.BoxGeometry(w + 0.35, 0.2, d + 0.35), 'stone', [0, top0 + 0.08, 0]);
    // brick walls
    b.addM(P, new THREE.BoxGeometry(w, gH, d), 'brick', [0, top0 + gH / 2, 0]);
    b.addM(P, new THREE.BoxGeometry(w - 0.06, uH, d - 0.06), 'brick', [0, top0 + gH + uH / 2, 0]);
    // stone corner pilasters + bands
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b.addM(P, new THREE.BoxGeometry(0.6, gH + uH, 0.6), 'stoneWarm', [sx * (w / 2 - 0.22), top0 + (gH + uH) / 2, sz * (d / 2 - 0.22)]);
      b.addM(P, new THREE.BoxGeometry(0.74, 0.22, 0.74), 'stone', [sx * (w / 2 - 0.22), top0 + gH + uH - 0.1, sz * (d / 2 - 0.22)]);
    }
    b.addM(P, new THREE.BoxGeometry(w + 0.18, 0.22, d + 0.18), 'stone', [0, top0 + gH, 0]);
    b.addM(P, new THREE.BoxGeometry(w + 0.24, 0.12, d + 0.24), 'brass', [0, top0 + gH - 0.18, 0]);
    b.addM(P, new THREE.BoxGeometry(w + 0.5, 0.32, d + 0.5), 'stone', [0, wallTop, 0]);
    b.addM(P, new THREE.BoxGeometry(w + 0.7, 0.16, d + 0.7), 'brass', [0, wallTop - 0.14, 0]);
    const fz = d / 2 + 0.055, sz = -d / 2 - 0.055, sxw = w / 2 + 0.055;
    // front ground: 4 arches + sliding door bay
    for (const ax of [-3.05, -1.65, -0.25]) addWindowAt(P, ax, top0 + 0.5, fz, 1.0, 1.95, 'windowWarm', 'stoneWarm', { arched: true });
    // big door with iron frame + arch fanlight
    addWindowAt(P, 2.55, top0, fz + 0.02, 1.75, 2.55, 'woodDark', 'stone', { arched: true, mullion: 'iron' });
    b.addM(P, new THREE.BoxGeometry(0.1, 2.2, 0.08), 'brass', [2.55, top0 + 1.1, fz + 0.12]);
    for (const yy of [top0 + 0.5, top0 + 1.5]) b.addM(P, new THREE.BoxGeometry(1.7, 0.1, 0.08), 'iron', [2.55, yy, fz + 0.12]);
    // upper windows front
    for (const ax of [-3.25, -1.62, 0, 1.62, 3.25]) addWindowAt(P, ax, top0 + gH + 0.62, fz, 0.82, 1.35, 'windowWarm', 'stoneWarm');
    // sides
    for (const side of [-1, 1]) {
      const lz = side * sxw, rotY = side * Math.PI / 2;
      for (const zz of [-1.9, -0.55, 0.8]) addWindowAt(P, lz, top0 + 0.5, zz, 0.95, 1.9, 'windowWarm', 'stoneWarm', { arched: true, rotY });
      for (const zz of [-1.8, -0.6, 0.6, 1.8]) addWindowAt(P, lz, top0 + gH + 0.62, zz, 0.78, 1.35, 'windowCool', 'stoneWarm', { rotY });
    }
    // back
    for (const ax of [-2.5, -0.9, 0.9, 2.5]) addWindowAt(P, ax, top0 + 0.55, sz, 0.9, 1.7, 'windowWarm', 'stoneWarm', { arched: true, rotY: Math.PI });
    for (const ax of [-2.8, -1.0, 1.0, 2.8]) addWindowAt(P, ax, top0 + gH + 0.62, sz, 0.8, 1.3, 'windowCool', 'stoneWarm', { rotY: Math.PI });

    // big brass/wood sign
    {
      const Ps = P.clone().multiply(trs([0, top0 + gH + 0.32, fz + 0.12], [0, 0, 0]));
      b.addM(Ps, new THREE.BoxGeometry(4.7, 0.84, 0.13), 'woodDark', [0, 0, 0]);
      b.addM(Ps, new THREE.BoxGeometry(4.86, 0.08, 0.19), 'brass', [0, 0.46, 0]);
      b.addM(Ps, new THREE.BoxGeometry(4.86, 0.08, 0.19), 'brass', [0, -0.46, 0]);
      b.addM(Ps, new THREE.PlaneGeometry(4.5, 0.66), 'sign1', [0, 0, 0.072]);
    }
    // exposed pipes & valves on the front
    for (const [px, mat] of [[-3.92, 'brass'], [3.94, 'copper']]) {
      b.addM(P, new THREE.CylinderGeometry(0.11, 0.11, wallTop - 0.1, 8), mat, [px, 0.45 + (wallTop - 0.45) / 2, fz + 0.2]);
      for (const yy of [1.1, 3.4, 5.5]) b.addM(P, new THREE.TorusGeometry(0.15, 0.055, 6, 10), 'brass', [px, yy, fz + 0.2], [Math.PI / 2, 0, 0]);
    }
    b.addM(P, new THREE.CylinderGeometry(0.1, 0.1, w + 0.9, 8), 'copperAged', [0, 2.95, fz + 0.18], [0, 0, Math.PI / 2]);
    for (const vx of [-2.9, 0.9]) {
      b.addM(P, new THREE.TorusGeometry(0.2, 0.045, 6, 14), 'paintedRed', [vx, 3.2, fz + 0.3]);
      b.addM(P, new THREE.BoxGeometry(0.36, 0.045, 0.045), 'paintedRed', [vx, 3.2, fz + 0.3]);
      b.addM(P, new THREE.BoxGeometry(0.045, 0.36, 0.045), 'paintedRed', [vx, 3.2, fz + 0.3]);
    }
    // decorative wall flywheel + shaft beside the door
    {
      const fy = 3.55, fx = 3.75, fzz = fz + 0.34;
      b.addM(P, new THREE.TorusGeometry(0.68, 0.1, 8, 26), 'brass', [fx, fy, fzz]);
      b.addM(P, new THREE.TorusGeometry(0.3, 0.06, 6, 16), 'brassDark', [fx, fy, fzz]);
      b.addM(P, new THREE.CylinderGeometry(0.16, 0.16, 0.36, 12), 'iron', [fx, fy, fzz], [Math.PI / 2, 0, 0]);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI;
        b.addM(P, new THREE.BoxGeometry(0.09, 1.28, 0.07), 'brassDark', [fx, fy, fzz], [0, 0, a]);
      }
      b.addM(P, new THREE.CylinderGeometry(0.07, 0.07, 0.9, 8), 'steel', [fx, fy, fzz - 0.16], [Math.PI / 2, 0, 0]);
    }
    // heavy gable roof, ridge along Z
    const rise = 2.35, pitch = Math.atan2(rise, w / 2 + 0.42), slopeLen = Math.hypot(w / 2 + 0.42, rise);
    b.addM(P, makeRoofSlope(d + 0.9, slopeLen, 0.16, 0.16, 6, 6), 'roofSlateFlat', [0, wallTop + 0.2, 0], [pitch, Math.PI / 2, 0]);
    b.addM(P, makeRoofSlope(d + 0.9, slopeLen, 0.16, 0.16, 6, 6), 'roofSlateFlat', [0, wallTop + 0.2, 0], [pitch, -Math.PI / 2, 0]);
    // gable parapets & trim
    for (const gz of [d / 2 + 0.02, -d / 2 - 0.02]) {
      b.addM(P, makeGablePrism(w + 0.3, rise + 0.12, 0.36), 'brick', [0, wallTop + 0.6 + (rise + 0.12) / 2 - 0.45, gz]);
      b.addM(P, new THREE.CylinderGeometry(0.16, 0.16, 0.28, 8), 'stone', [0, wallTop + 0.6 + rise + 0.45, gz], [Math.PI / 2, 0, 0]);
      // round oculus
      b.addM(P, new THREE.CircleGeometry(0.55, 20), 'windowGold', [0, wallTop + 0.95, gz + Math.sign(gz) * 0.2]);
      b.addM(P, new THREE.TorusGeometry(0.57, 0.1, 6, 20), 'stoneWarm', [0, wallTop + 0.95, gz + Math.sign(gz) * 0.22]);
      b.addM(P, new THREE.BoxGeometry(0.07, 1.0, 0.06), 'iron', [0, wallTop + 0.95, gz + Math.sign(gz) * 0.24]);
    }
    // glazed ridge monitor (north-light lantern)
    const ridgeY = wallTop + 0.2 + rise - 0.12; // ~8.6
    {
      const mlen = 4.4, mh = 1.15, mw = 0.95, my = ridgeY + 0.5;
      for (const sx of [-1, 1]) {
        b.addM(P, new THREE.BoxGeometry(0.08, mh, mlen), 'glass', [sx * mw / 2, my, 0]);
        for (const mz of [-mlen / 2 + 0.1, 0, mlen / 2 - 0.1]) b.addM(P, new THREE.BoxGeometry(0.12, mh + 0.08, 0.12), 'iron', [sx * mw / 2, my, mz]);
        b.addM(P, new THREE.BoxGeometry(0.1, 0.1, mlen + 0.3), 'iron', [sx * mw / 2 - 0.02, my - mh / 2 - 0.24, 0]);
      }
      for (let i = 0; i < 5; i++) b.addM(P, new THREE.BoxGeometry(mw + 0.16, 0.06, 0.06), 'iron', [0, my, -mlen / 2 + 0.1 + i * (mlen - 0.2) / 4]);
      b.addM(P, makeRoofSlope(mlen + 0.3, 0.82, 0.05, 0.08, 2, 3), 'roofSlateFlat', [0, my + mh / 2 + 0.08, 0], [0.62, Math.PI / 2, 0]);
      b.addM(P, makeRoofSlope(mlen + 0.3, 0.82, 0.05, 0.08, 2, 3), 'roofSlateFlat', [0, my + mh / 2 + 0.08, 0], [0.62, -Math.PI / 2, 0]);
      b.addM(P, new THREE.BoxGeometry(0.12, 0.12, mlen + 0.34), 'brass', [0, my + mh / 2 + 0.62, 0]);
    }
    // tall brick chimney stack
    const chX = 3.15, chZ = -1.85, chTop = wallTop + 8.3; // ~14.4 local
    b.addM(P, new THREE.BoxGeometry(1.35, chTop + 1.2, 1.35), 'brick', [chX, (chTop - 1.2) / 2 + 0.1, chZ]);
    b.addM(P, new THREE.BoxGeometry(1.5, 0.35, 1.5), 'stone', [chX, chTop - 1.7, chZ]);
    b.addM(P, new THREE.BoxGeometry(1.56, 0.4, 1.56), 'stoneWarm', [chX, chTop - 0.2, chZ]);
    b.addM(P, new THREE.BoxGeometry(1.1, 0.5, 1.1), 'brick', [chX, chTop + 0.2, chZ]);
    b.addM(P, new THREE.BoxGeometry(1.3, 0.18, 1.3), 'stone', [chX, chTop + 0.48, chZ]);
    for (const yy of [chTop - 5.0, chTop - 3.0]) b.addM(P, new THREE.BoxGeometry(1.42, 0.14, 1.42), 'brass', [chX, yy, chZ]);
    // loading platform & goods at the front door
    b.addM(P, new THREE.BoxGeometry(2.4, 0.28, 1.0), 'woodLight', [2.55, top0 + 0.02, d / 2 + 0.65]);
    addCrateLocal(b, P, 1.7, 0.45, d / 2 + 0.7, 0.62, 0.2);
    addCrateLocal(b, P, 3.35, 0.45, d / 2 + 0.75, 0.5, -0.3);
    addBarrelLocal(b, P, 3.85, 0.45, d / 2 + 0.55, 0.85);
    // registered smoke emitter in world coordinates
    const [wx, wz] = localToWorld(x, z, ry, chX, chZ);
    smoke.push({ x: wx, y: baseY + chTop + 0.55, z: wz, w: 1.15, rate: 1.5, phase: 0.3 });
    const sel = {
      id: 'factory', title: 'Aether & Co. Brassworks', subtitle: 'Manufactory of clockwork & aetheric engines',
      description: 'The island’s largest works: lathes, gear-cutters and steam hammers under one slate roof. Aether & Co. cast the clock-tower drive gears, forged the dock crane and build the pressure hulls of the merchant airships. The great brick stack vents the engine house below, and the copper mains carry aether from the under-island turbines to the whole town.',
      focus: { position: [x, baseY + 6.0, z], distance: 34, height: 10, azimuth: ry + 0.55 },
    };
    selectables.push(sel);
    placed.push({ x, z, ry, r: Math.hypot(w, d) * 0.5 + 0.6, hw: w / 2 + 0.7, hd: d / 2 + 0.7 });
  }

  // --- 4. Brassworks (co-operative workshop) — spoke 2.95, side -, r 21.4
  {
    const beta = 2.95, r = 21.4, d = 4.7, lateral = 0.85 + 0.75 + d / 2;
    const x = Math.cos(beta) * r + Math.sin(beta) * lateral, z = Math.sin(beta) * r - Math.cos(beta) * lateral;
    const ry = -beta;
    addHouse(x, z, ry, {
      style: 'shop', w: 5.7, d: 4.6, floors: 2, groundH: 3.15, floorH: 2.5, kind: 'gableSide',
      plaster: 'brick', groundMat: 'brick', roof: 'roofSlateFlat', pitch: 0.62, jetty: false, halfTimber: false,
      signIdx: 4, awning: 'awningOchre', shop: true, chimneys: 1, tallChimney: 6.0, tallChimneyX: 1.9, tallChimneyZ: -1.0,
      balcony: false, dormers: true,
    }, {
      id: 'workshop', title: 'The Brassworks Cooperative', subtitle: 'Guild workshop of instrument-makers',
      description: 'A dozen independent artisans share this workshop: clockmakers, lens-grinders, barometer and automaton makers. Its shopfront glows late into the night, and the tall copper-hooded stack is the sign that a new order of precision parts is on the bench.',
      focusHeight: 5.2, distance: 27, azimuth: ry + 0.5,
    });
  }

  // --- 5. The Tidy Kettle (tea house) — spoke 4.12, side +, r 23.0
  {
    const beta = 4.12, r = 23.0, d = 4.2, lateral = 0.85 + 0.8 + d / 2;
    const x = Math.cos(beta) * r - Math.sin(beta) * lateral, z = Math.sin(beta) * r + Math.cos(beta) * lateral;
    const ry = Math.PI - beta;
    addHouse(x, z, ry, {
      style: 'shop', w: 5.2, d: 4.1, floors: 2, groundH: 3.1, floorH: 2.35, kind: 'gableFront',
      plaster: 'plasterCream', groundMat: 'stoneWarm', roof: 'roofTealFlat', pitch: 0.8, jetty: true, halfTimber: true,
      signIdx: 8, awning: 'awningOchre', shop: true, chimneys: 2, dormers: true, balcony: true, curve: 0.2,
    }, {
      id: 'kettle', title: 'The Tidy Kettle', subtitle: 'Tea room & pâtisserie',
      description: 'Copper kettles sing all day behind the mullioned windows of this crooked little tea house. Cloudberry tarts, honey cake and a dozen blends from the Botanica conservatory are served beneath the striped awning. Townsfolk say the clock in the back room never loses a second.',
      focusHeight: 5.0, distance: 26, azimuth: ry + 0.5,
    });
  }

  // --- 6. Morrow Books — spoke -0.48, side +, r 25.2
  {
    const beta = -0.48, r = 25.2, d = 4.2, lateral = 0.85 + 0.75 + d / 2;
    const cx = Math.cos(beta) * r, cz = Math.sin(beta) * r;
    const x = cx - Math.sin(beta) * lateral, z = cz + Math.cos(beta) * lateral;
    const ry = Math.PI - beta;
    addHouse(x, z, ry, {
      style: 'shop', w: 4.4, d: 4.1, floors: 3, groundH: 3.15, floorH: 2.35, kind: 'gableFront',
      plaster: 'plasterSage', groundMat: 'woodDark', roof: 'roofPlumFlat', pitch: 0.85, jetty: true, halfTimber: true,
      signIdx: 3, awning: 'awningPlum', shop: true, chimneys: 1, dormers: true, balcony: true, turret: true, turretSide: -1, turretRadius: 0.8,
      shutters: true,
    }, {
      id: 'books', title: 'Morrow Books', subtitle: 'Booksellers, map-makers & stationers',
      description: 'A tall, narrow shop that smells of paper, ink and pipe smoke. Morrow’s prints the island’s charts and tide-tables of the cloud sea, binds the observatory’s annals, and keeps in its back room a locked cabinet of books that “fell from the sky”.',
      focusHeight: 5.6, distance: 26, azimuth: ry + 0.5,
    });
  }

  // --- 7. Botanica Conservatory (custom glasshouse) — spoke 5.35, side -, r 23.4
  {
    const beta = 5.35, r = 23.4, d = 4.8, lateral = 0.85 + 0.85 + d / 2;
    const cx = Math.cos(beta) * r, cz = Math.sin(beta) * r;
    const x = cx + Math.sin(beta) * lateral, z = cz - Math.cos(beta) * lateral;
    const ry = -beta;
    const w = 5.6, H = 2.6, top0 = 0.45, spring = top0 + 1.0 + 1.6; // glass spring line 3.05
    const gi = groundInfo(x, z, ry, w / 2 + 0.6, d / 2 + 0.7);
    const baseY = gi.max - 0.03;
    const P = trs([x, baseY, z], [0, ry, 0]);
    // terrace + foundation
    b.addM(P, new THREE.BoxGeometry(w + 1.3, 2.4, d + 1.4), 'stoneDark', [0, -1.2, 0]);
    b.addM(P, new THREE.BoxGeometry(w + 1.0, 0.55, d + 1.1), 'stoneWarm', [0, 0.08, 0]);
    b.addM(P, new THREE.BoxGeometry(w + 0.5, 0.3, d + 0.6), 'stone', [0, 0.45, 0]);
    // low stone walls
    for (const sx of [-1, 1]) b.addM(P, new THREE.BoxGeometry(0.42, 1.0, d + 0.2), 'stoneWarm', [sx * (w / 2 - 0.05), top0 + 0.5, 0]);
    for (const sz of [-1, 1]) b.addM(P, new THREE.BoxGeometry(w + 0.2, 1.0, 0.42), 'stoneWarm', [0, top0 + 0.5, sz * (d / 2 - 0.05)]);
    b.addM(P, new THREE.BoxGeometry(w + 0.36, 0.14, d + 0.36), 'brass', [0, top0 + 1.02, 0]);
    // side glazing
    for (const sx of [-1, 1]) {
      b.addM(P, new THREE.BoxGeometry(0.08, 1.62, d), 'glass', [sx * (w / 2), top0 + 1.0 + 0.81, 0]);
      for (const zz of [-d / 2 + 0.12, -d / 4 + 0.03, 0, d / 4 - 0.03, d / 2 - 0.12]) b.addM(P, new THREE.BoxGeometry(0.13, 1.72, 0.1), 'iron', [sx * (w / 2), top0 + 1.0 + 0.81, zz]);
      b.addM(P, new THREE.BoxGeometry(0.1, 0.1, d + 0.1), 'iron', [sx * (w / 2), spring, 0]);
    }
    // glass barrel vault (axis along Z, arch opening upward)
    const vaultR = w / 2;
    const vaultGeo = new THREE.CylinderGeometry(vaultR, vaultR, d, 22, 1, true, Math.PI / 2, Math.PI);
    vaultGeo.rotateX(Math.PI / 2);
    b.addM(P, vaultGeo, 'glass', [0, spring, 0]);
    // vault end fans + frames
    for (const sz of [-1, 1]) {
      const fan = new THREE.CircleGeometry(vaultR, 22, 0, Math.PI);
      b.addM(P, fan, 'glass', [0, spring, sz * (d / 2 - 0.02)], [0, sz > 0 ? 0 : Math.PI, 0]);
      b.addM(P, new THREE.TorusGeometry(vaultR + 0.04, 0.09, 6, 24, Math.PI), 'iron', [0, spring, sz * (d / 2 + 0.02)]);
      b.addM(P, new THREE.BoxGeometry(w + 0.3, 0.16, 0.2), 'brass', [0, spring, sz * (d / 2 + 0.02)]);
    }
    // vault ribs
    for (const zz of [-d / 2 + 0.35, -d / 4 - 0.1, 0, d / 4 + 0.1, d / 2 - 0.35]) {
      b.addM(P, new THREE.TorusGeometry(vaultR + 0.06, 0.075, 6, 26, Math.PI), 'iron', [0, spring, zz]);
    }
    b.addM(P, new THREE.TorusGeometry(vaultR + 0.1, 0.05, 6, 26, Math.PI), 'brass', [0, spring, d / 2 - 0.1]);
    // ridge bar
    b.addM(P, new THREE.CylinderGeometry(0.07, 0.07, d + 0.25, 8), 'brass', [0, spring + vaultR + 0.08, 0], [Math.PI / 2, 0, 0]);
    // central cupola
    const cupY = spring + vaultR;
    b.addM(P, new THREE.CylinderGeometry(0.95, 1.1, 0.55, 12), 'stoneWarm', [0, cupY - 0.1, 0]);
    b.addM(P, new THREE.CylinderGeometry(0.8, 0.8, 0.8, 12, 1, true), 'glass', [0, cupY + 0.55, 0]);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      b.addM(P, new THREE.BoxGeometry(0.09, 0.9, 0.09), 'iron', [Math.cos(a) * 0.82, cupY + 0.55, Math.sin(a) * 0.82]);
    }
    b.addM(P, new THREE.TorusGeometry(0.86, 0.065, 6, 16), 'brass', [0, cupY + 0.95, 0], [Math.PI / 2, 0, 0]);
    b.addM(P, new THREE.TorusGeometry(0.86, 0.065, 6, 16), 'brass', [0, cupY + 0.15, 0], [Math.PI / 2, 0, 0]);
    b.addM(P, makeOnionRoof(1.08, 1.65, 12, 'ogee'), 'copperAged', [0, cupY + 1.0, 0]);
    b.addM(P, new THREE.SphereGeometry(0.12, 8, 6), 'gold', [0, cupY + 2.85, 0]);
    b.addM(P, new THREE.CylinderGeometry(0.03, 0.045, 0.7, 6), 'brass', [0, cupY + 3.25, 0]);
    // front door (facing +Z) with arched brass frame & glazing
    {
      const Pf = P.clone().multiply(trs([0, 0, d / 2 + 0.03], [0, 0, 0]));
      b.addM(Pf, makeArchGeometry(1.7, 2.5, 0.12, 0.5), 'windowWarm', [0, top0, 0]);
      b.addM(Pf, makeArchFrameGeometry(1.7, 2.5, 0.18, 0.26), 'brass', [0, top0, 0]);
      b.addM(Pf, new THREE.BoxGeometry(0.075, 2.25, 0.06), 'iron', [0, top0 + 1.16, 0.08]);
      for (const yy of [top0 + 0.6, top0 + 1.25, top0 + 1.85]) b.addM(Pf, new THREE.BoxGeometry(1.5, 0.065, 0.06), 'iron', [0, yy, 0.08]);
      // pediment + sign
      b.addM(Pf, new THREE.BoxGeometry(4.5, 0.78, 0.16), 'woodDark', [0, top0 + 2.92, 0.1]);
      b.addM(Pf, new THREE.BoxGeometry(4.66, 0.08, 0.22), 'brass', [0, top0 + 3.34, 0.1]);
      b.addM(Pf, new THREE.BoxGeometry(4.66, 0.08, 0.22), 'brass', [0, top0 + 2.5, 0.1]);
      b.addM(Pf, new THREE.PlaneGeometry(4.3, 0.62), 'sign6', [0, top0 + 2.92, 0.19]);
      // steps
      for (let i = 0; i < 3; i++) b.addM(P, new THREE.BoxGeometry(2.8, 0.18, 0.55), 'stone', [0, 0.32 - i * 0.17, d / 2 + 0.55 + i * 0.4]);
    }
    // interior planting
    const palmSpots = [[-1.5, -1.2, 2.5], [1.45, -0.6, 2.9], [0.2, -1.75, 2.2], [-1.3, 1.2, 2.0], [1.3, 1.35, 2.4]];
    for (const [px, pz, ph] of palmSpots) {
      b.addM(P, new THREE.CylinderGeometry(0.09, 0.14, ph, 7), 'wood', [px, top0 + ph / 2, pz]);
      b.addM(P, new THREE.SphereGeometry(0.24, 8, 6), 'paintedGreen', [px, top0 + ph + 0.05, pz]);
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * TAU + px;
        const droop = 0.5 + (k % 2) * 0.2;
        b.addM(P, new THREE.ConeGeometry(0.16, 1.35, 4), k % 2 ? 'paintedGreen' : 'plasterSage', [px + Math.cos(a) * 0.5, top0 + ph - 0.1 - droop * 0.25, pz + Math.sin(a) * 0.5], [0, -a, -1.05 - droop * 0.3]);
      }
    }
    for (let i = 0; i < 9; i++) {
      const px = -2.1 + (i * 0.63) % 4.2, pz = -1.9 + ((i * 1.37) % 3.5);
      b.addM(P, new THREE.SphereGeometry(0.22 + (i % 3) * 0.05, 8, 6), i % 3 === 0 ? 'paintedGreen' : (i % 3 === 1 ? 'plasterSage' : 'awningOchre'), [px, top0 + 0.35, pz]);
      const Bloom = i % 4 === 0 ? 'awningRed' : (i % 4 === 1 ? 'plasterLilac' : (i % 4 === 2 ? 'awningOchre' : 'plasterRose'));
      b.addM(P, new THREE.SphereGeometry(0.085, 6, 5), Bloom, [px + 0.16, top0 + 0.52, pz + 0.1]);
      b.addM(P, new THREE.SphereGeometry(0.07, 6, 5), Bloom, [px - 0.14, top0 + 0.48, pz - 0.12]);
    }
    for (let i = 0; i < 8; i++) b.addM(P, new THREE.BoxGeometry(0.9, 0.05, 1.15), i % 2 ? 'stone' : 'stoneWarm', [-1.75 + (i % 4) * 1.15, top0 + 0.03, -1.4 + Math.floor(i / 4) * 2.6]);
    // copper heating pipes around the base
    for (const sx of [-1, 1]) {
      b.addM(P, new THREE.CylinderGeometry(0.07, 0.07, d, 8), 'copper', [sx * (w / 2 + 0.28), top0 + 0.14, 0], [Math.PI / 2, 0, 0]);
      b.addM(P, new THREE.CylinderGeometry(0.07, 0.07, 1.0, 8), 'copper', [sx * (w / 2 + 0.28), top0 - 0.35, d / 2 - 0.2]);
    }
    // flower planters flanking the entrance + lanterns
    for (const s of [-1, 1]) {
      b.addM(P, new THREE.BoxGeometry(0.7, 0.5, 1.5), 'woodDark', [s * (w / 2 + 0.35), top0 + 0.15, d / 2 - 0.4]);
      b.addM(P, new THREE.ConeGeometry(0.3, 0.8, 6), 'paintedGreen', [s * (w / 2 + 0.35), top0 + 0.8, d / 2 - 0.75]);
      b.addM(P, new THREE.ConeGeometry(0.32, 0.9, 6), 'awningOchre', [s * (w / 2 + 0.35), top0 + 0.85, d / 2 - 0.2]);
      b.addM(P, new THREE.SphereGeometry(0.24, 8, 6), 'lampGlass', [s * (w / 2 + 0.42), top0 + 2.1, d / 2 + 0.1]);
      b.addM(P, new THREE.ConeGeometry(0.26, 0.2, 6), 'brass', [s * (w / 2 + 0.42), top0 + 2.38, d / 2 + 0.1]);
      b.addM(P, new THREE.CylinderGeometry(0.04, 0.05, 2.1, 6), 'iron', [s * (w / 2 + 0.42), top0 + 1.05, d / 2 + 0.1]);
    }
    selectables.push({
      id: 'botanica', title: 'The Botanica Conservatory', subtitle: 'Glasshouse & botanical garden',
      description: 'A cathedral of iron, brass and glass, warmed through the winter by copper pipes from the under-island engine. Here the island’s gardeners coax cloud-orchids, lantern palms and tea shrubs into bloom, and every spring the conservatory opens its doors for the Festival of Seeds.',
      focus: { position: [x, baseY + 3.8, z], distance: 26, height: 6, azimuth: ry + 0.55 },
    });
    placed.push({ x, z, ry, r: 4.6, hw: 3.45, hd: 3.15 });
  }

  // --- 8. Windward Chandlery — near the Sky Harbor road (stub 4.55), r 39.3
  {
    const beta = 4.55, r = 39.2, d = 4.0, lateral = 0.85 + 0.7 + d / 2;
    const cx = Math.cos(beta) * r, cz = Math.sin(beta) * r;
    const x = cx - Math.sin(beta) * lateral, z = cz + Math.cos(beta) * lateral;
    const ry = Math.PI - beta;
    addHouse(x, z, ry, {
      style: 'shop', w: 4.6, d: 4.0, floors: 2, groundH: 3.15, floorH: 2.45, kind: 'gableFront',
      plaster: 'plasterBlue', groundMat: 'stoneWarm', roof: 'roofTealFlat', pitch: 0.8, jetty: true, halfTimber: true,
      signIdx: 9, awning: 'awningTeal', shop: true, chimneys: 1, dormers: true, balcony: true, turret: false,
      shutters: true, curve: 0.18,
    }, {
      id: 'windward', title: 'Windward Chandlery', subtitle: 'Ship chandlers & airship outfitters',
      description: 'Tucked beside the harbour road, Windward sells everything an airship needs: varnished envelope silk, brass valves, pressure gauges, storm lanterns and tins of aether. The proprietor will also mend a torn envelope or tune a lift engine for the price of a story.',
      focusHeight: 5.3, distance: 26, azimuth: ry + 0.5,
    });
  }

  // ================================================================ GENERIC TOWN ROWS
  function pickStyle(kind) {
    if (kind === 'inner') return rng.pick(['tudor', 'townhouse', 'cottage', 'shop', 'townhouse', 'cottage']);
    if (kind === 'outer') return rng.pick(['cottage', 'cottage', 'tudor', 'shop', 'townhouse']);
    if (kind === 'spoke') return rng.pick(['tudor', 'townhouse', 'shop', 'cottage', 'townhouse', 'shop']);
    if (kind === 'country') return rng.pick(['cottage', 'cottage', 'tudor']);
    return rng.pick(['cottage', 'cottage', 'tudor', 'gable']);
  }
  function randomHouseOpts(kind) {
    const style = pickStyle(kind);
    const o = { style };
    if (style === 'shop') {
      o.shop = true;
      o.signIdx = rng.int(0, 9);
      o.awning = rng.pick(['awningRed', 'awningTeal', 'awningOchre', 'awningPlum']);
      o.w = rng.range(4.2, 5.3); o.d = rng.range(3.9, 4.6);
    } else if (kind === 'country') {
      o.w = rng.range(4.0, 5.0); o.d = rng.range(3.8, 4.6);
    }
    if (rng.chance(kind === 'country' ? 0.35 : 0.28)) o.balcony = true;
    if (rng.chance(kind === 'country' ? 0.2 : 0.14)) o.turret = true;
    if (rng.chance(0.3)) o.shutters = true;
    if (rng.chance(0.4)) o.signIdx = rng.int(0, 9);
    o.turretSide = rng.sign();
    if (kind === 'inner') { o.floors = rng.chance(0.45) ? 3 : 2; o.roof = rng.pick(ROOF_KEYS); }
    if (kind === 'outer') { o.roof = rng.pick(ROOF_KEYS); }
    return o;
  }
  function trySpot(x, z, ry, kind, o, boundOverride) {
    const w = o.w ?? 4.6, d = o.d ?? 4.2;
    if (!canPlace(x, z, ry, w, d)) return null;
    return addHouse(x, z, ry, o);
  }

  // (A) spoke-following rows (including both sides of each spoke)
  for (const beta of SPOKES) {
    for (const side of [-1, 1]) {
      for (const rBase of [16.7, 19.7, 23.2, 26.3, 29.0]) {
        if (rng.chance(0.1)) continue;
        const o = randomHouseOpts('spoke');
        const d = o.d ?? 4.2;
        const lateral = 2.1 + d / 2 + rng.range(0, 0.12);
        const r = rBase + rng.range(-0.25, 0.25);
        const cx = Math.cos(beta) * r, cz = Math.sin(beta) * r;
        const x = cx + side * (-Math.sin(beta)) * lateral, z = cz + side * Math.cos(beta) * lateral;
        const ry = (side > 0 ? Math.PI - beta : -beta) + rng.range(-0.045, 0.045);
        trySpot(x, z, ry, 'spoke', o);
      }
    }
  }

  // (B) inner ring row facing the plaza
  for (let a = 0.07; a < TAU; a += 0.165) {
    if (rng.chance(0.1)) continue;
    for (const dr of [0, 0.55, -0.4]) {
      const r = 17.55 + rng.range(-0.15, 0.15) + dr;
      const x = Math.cos(a + rng.range(-0.03, 0.03)) * r, z = Math.sin(a + rng.range(-0.03, 0.03)) * r;
      const o = randomHouseOpts('inner');
      const ry = -a - Math.PI / 2;
      if (trySpot(x, z, ry, 'inner', o)) break;
    }
  }
  // (C) outer ring row, backs to the track, facing the town
  for (let a = 0.02; a < TAU; a += 0.18) {
    if (rng.chance(0.1)) continue;
    for (const dr of [0, 0.5, -0.35]) {
      const r = 26.85 + rng.range(-0.15, 0.15) + dr;
      const x = Math.cos(a + rng.range(-0.03, 0.03)) * r, z = Math.sin(a + rng.range(-0.03, 0.03)) * r;
      const o = randomHouseOpts('outer');
      const ry = Math.PI / 2 - a;
      if (trySpot(x, z, ry, 'outer', o)) break;
    }
  }
  // (C2) middle lane houses filling gaps between the two ring rows (facing outward)
  for (let a = 0.04; a < TAU; a += 0.21) {
    if (rng.chance(0.25)) continue;
    for (const dr of [0, 0.4, -0.35]) {
      const r = 22.95 + rng.range(-0.2, 0.2) + dr;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const o = randomHouseOpts('inner');
      if (o.style === 'shop' && rng.chance(0.5)) o.style = 'cottage';
      const ry = Math.PI / 2 - a + rng.range(-0.03, 0.03);
      if (trySpot(x, z, ry, 'inner', o)) break;
    }
  }
  // (D) lakeside & garden villas (random, facing the water where possible)
  let villas = 0;
  for (let i = 0; i < 260 && villas < 10; i++) {
    const a = rng.range(0, TAU), r = rng.range(19.6, 29.6);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const o = randomHouseOpts('country');
    // face the lake if reasonably near, otherwise face the centre
    const lx = LAKE.cx - x, lz = LAKE.cz - z;
    const ry = Math.hypot(lx, lz) < 17 ? Math.atan2(lx, lz) + rng.range(-0.3, 0.3) : -a - Math.PI / 2 + rng.range(-0.3, 0.3);
    if (trySpot(x, z, ry, 'country', o)) villas++;
  }
  // (E) trackside cottages outside the rail loop
  const skipSites = [];
  for (let a = 0.1; a < TAU; a += 0.31) {
    if (rng.chance(0.16)) continue;
    for (const rBase of [41.75, 42.9]) {
      const r = rBase + rng.range(-0.4, 0.4);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const o = randomHouseOpts('country');
      const ry = -a - Math.PI / 2; // faces the rails / island
      if (trySpot(x, z, ry, 'country', o)) break;
    }
  }

  // ================================================================ PLAZA DRESSING
  const yP = WORLD.groundY;
  // market stalls (front +Z faces the plaza centre)
  const stallDefs = [
    { a: 0.16, awning: 'awningOchre', sign: 8 }, { a: 1.72, awning: 'awningRed', sign: 0 },
    { a: 3.30, awning: 'awningTeal', sign: 6 }, { a: 4.86, awning: 'awningPlum', sign: 3 },
  ];
  for (const sd of stallDefs) {
    const rr = 9.8;
    const x = Math.cos(sd.a) * rr, z = Math.sin(sd.a) * rr;
    addMarketStall(b, M, x, yP + 0.06, z, -sd.a - Math.PI / 2, sd.awning, sd.sign, rng);
    // goods crates beside the stall
    const tx = -Math.sin(sd.a), tz = Math.cos(sd.a);
    addCrateSimple(b, x + tx * 1.6, yP + 0.06, z + tz * 1.6, 0.5, -sd.a, 'woodLight');
    if (rng.chance(0.7)) addCrateSimple(b, x - tx * 1.55, yP + 0.06, z - tz * 1.55, 0.42, -sd.a + 0.3, 'wood');
  }
  // benches facing the tower / plaza
  for (const a of [0.92, 2.48, 4.1, 5.64]) {
    const rr = 10.15, x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    // bench front +Z faces centre
    addBenchLocal(b, x, yP + 0.06, z, -a - Math.PI / 2);
  }
  // decorative globe lamps at the four plaza diagonals
  for (const a of [0.785, 2.356, 3.927, 5.498]) {
    const rr = 10.72, x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    addDecoLamp(b, x, yP + 0.06, z, { h: 4.2, scale: 1.1 });
  }
  // planters & flower boxes
  for (const a of [1.25, 2.88, 4.48, 5.92]) {
    const rr = 10.5, x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    addPlanter(b, x, yP + 0.06, z, 1.5, 0.62, 0.55, true, -a + Math.PI / 2);
  }
  // flag poles (cloth banners are added & animated by the transport system)
  for (const a of [0.62, 2.42, 3.98, 5.60]) {
    const rr = 10.55, x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    b.addAt(new THREE.CylinderGeometry(0.11, 0.18, 0.45, 8), 'stoneDark', [x, yP + 0.29, z]);
    b.addAt(new THREE.CylinderGeometry(0.035, 0.06, 6.0, 8), 'brass', [x, yP + 3.45, z]);
    b.addAt(new THREE.SphereGeometry(0.1, 8, 6), 'gold', [x, yP + 6.5, z]);
    b.addAt(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 6), 'woodDark', [x, yP + 5.95, z], [Math.PI / 2, 0, a + Math.PI / 2]);
    flagSpots.push({ x, y: yP + 5.9, z, ry: a + 0.9, scale: 1.25 });
  }

  // ================================================================ STREET LANTERNS
  const lampNearSamples = (x, z, minD) => {
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      const dx = x - s.x, dz = z - s.z;
      if (dx * dx + dz * dz < minD * minD) return true;
    }
    return false;
  };
  // inner ring lanterns just outside the road (r ~ 14.35)
  for (let a = 0.16; a < TAU; a += 0.36) {
    const rr = 14.35;
    const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    if (lampNearSamples(x, z, 1.05)) continue;
    if (terrainHeight(x, z) < 2.0 || inWater(x, z, 1.0)) continue;
    addLampPost(b, x, terrainHeight(x, z), z, { h: 3.3, ry: a, glass: 'lampGlass' });
  }
  // outer ring lanterns just inside the road (r ~ 29.95)
  for (let a = 0.05; a < TAU; a += 0.29) {
    const rr = 29.95;
    const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    if (lampNearSamples(x, z, 1.2)) continue;
    if (terrainHeight(x, z) < 2.05 || inWater(x, z, 1.0)) continue;
    // avoid placing inside a house footprint
    let blocked = false;
    for (const p of placed) if ((x - p.x) ** 2 + (z - p.z) ** 2 < 1.2 * 1.2) { blocked = true; break; }
    if (blocked) continue;
    addLampPost(b, x, terrainHeight(x, z), z, { h: 3.4, ry: a + Math.PI, glass: 'lampGlassCool' });
  }
  // harbour-road lanterns (stub at 4.55)
  for (const [rr, side] of [[33.6, -1], [36.9, 1], [40.3, -1], [42.6, 1]]) {
    const beta = 4.55, lat = 1.55 * side;
    const x = Math.cos(beta) * rr - Math.sin(beta) * lat, z = Math.sin(beta) * rr + Math.cos(beta) * lat;
    if (lampNearSamples(x, z, 1.1)) continue;
    if (Math.abs(Math.hypot(x, z) - 35.6) < 1.9) continue;
    if (inWater(x, z, 1.2)) continue;
    let blocked = false;
    for (const p of placed) if ((x - p.x) ** 2 + (z - p.z) ** 2 < (p.r * 0.85) ** 2) { blocked = true; break; }
    if (blocked) continue;
    addLampPost(b, x, terrainHeight(x, z), z, { h: 3.3, double: true, glass: 'lampGlass' });
  }
  // park / promenade lamps near the lake shore (on land, outside the water)
  for (let k = 0; k < 7; k++) {
    const u = -0.82 + k * 0.27;
    const [lx, lz] = lakePointSafe(u, 1.42);
    if (lampNearSamples(lx, lz, 1.1) || inWater(lx, lz, 0.8) || terrainHeight(lx, lz) < 2.0) continue;
    addLampPost(b, lx, terrainHeight(lx, lz), lz, { h: 3.0, glass: 'lampGlassCool' });
  }

  root.add(b.build('town'));
  root.userData.town = { houses, placed, selectables, smoke, flagSpots };
  return { group: root, houses, placed, selectables, smoke, flagSpots, builder: b };
}

// lake-shore point helper using geography's exported lakePoint imported lazily to avoid cycles
import { lakePoint } from './geography.js';
function lakePointSafe(u, k) { return lakePoint(u, k); }

// ---------------------------------------------------------------- local prop helpers
function addCrateLocal(b, P, lx, y, lz, s, ry) {
  const Pp = P.clone().multiply(trs([lx, y + s / 2, lz], [0, ry, 0]));
  b.addM(Pp, new THREE.BoxGeometry(s, s, s), 'woodLight', [0, 0, 0]);
  b.addM(Pp, new THREE.BoxGeometry(s + 0.05, 0.07, 0.07), 'woodDark', [0, s * 0.3, s / 2 + 0.01]);
  b.addM(Pp, new THREE.BoxGeometry(s + 0.05, 0.07, 0.07), 'woodDark', [0, -s * 0.3, s / 2 + 0.01]);
  b.addM(Pp, new THREE.BoxGeometry(0.07, s * 1.15, 0.06), 'woodDark', [0, 0, s / 2 + 0.03], [0, 0, Math.PI / 4]);
}
function addBarrelLocal(b, P, lx, y, lz, s) {
  b.addM(P, new THREE.CylinderGeometry(0.28 * s, 0.28 * s, 0.72 * s, 10), 'wood', [lx, y + 0.36 * s, lz]);
  for (const yy of [0.14, 0.58]) b.addM(P, new THREE.TorusGeometry(0.29 * s, 0.028 * s, 6, 12), 'iron', [lx, y + yy * s, lz], [Math.PI / 2, 0, 0]);
  b.addM(P, new THREE.CylinderGeometry(0.24 * s, 0.24 * s, 0.04, 10), 'woodDark', [lx, y + 0.73 * s, lz]);
}
function addCrateSimple(b, x, y, z, s, ry, mat) {
  const P = trs([x, y + s / 2, z], [0, ry, 0]);
  b.addM(P, new THREE.BoxGeometry(s, s, s), mat, [0, 0, 0]);
  b.addM(P, new THREE.BoxGeometry(s + 0.05, 0.065, 0.065), 'woodDark', [0, s * 0.28, s / 2 + 0.01]);
  b.addM(P, new THREE.BoxGeometry(s + 0.05, 0.065, 0.065), 'woodDark', [0, -s * 0.28, s / 2 + 0.01]);
}
function addBenchLocal(b, x, y, z, ry) {
  const P = trs([x, y, z], [0, ry, 0]);
  // seat facing +Z (back at -Z)
  b.addM(P, new THREE.BoxGeometry(1.7, 0.08, 0.5), 'woodLight', [0, 0.46, 0]);
  for (const sx of [-0.72, 0, 0.72]) b.addM(P, new THREE.BoxGeometry(0.2, 0.05, 0.46), 'woodDark', [sx, 0.515, 0]);
  b.addM(P, new THREE.BoxGeometry(1.7, 0.08, 0.08), 'woodLight', [0, 0.78, -0.26]);
  b.addM(P, new THREE.BoxGeometry(1.7, 0.08, 0.08), 'woodLight', [0, 0.98, -0.3]);
  for (const sx of [-0.72, 0.72]) {
    b.addM(P, new THREE.BoxGeometry(0.08, 0.46, 0.46), 'iron', [sx, 0.23, 0]);
    b.addM(P, new THREE.BoxGeometry(0.07, 0.62, 0.07), 'iron', [sx, 0.76, -0.27], [-0.14, 0, 0]);
    b.addM(P, new THREE.BoxGeometry(0.07, 0.44, 0.07), 'iron', [sx, 0.67, 0.23]);
    b.addM(P, new THREE.SphereGeometry(0.065, 6, 5), 'brass', [sx, 1.05, -0.31]);
  }
}

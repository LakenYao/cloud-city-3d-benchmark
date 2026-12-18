// Procedural architecture: a flexible townhouse generator with timber framing, shopfronts,
// dormers, turrets, chimneys, balconies, shutters and flower boxes. Everything is emitted into
// a StaticBuilder in the building's local frame (origin at ground centre, front facade = +Z).
import * as THREE from 'three';
import { trs, makeRoofSlope, makeGablePrism, makeArchGeometry, makeArchFrameGeometry } from '../core/builder.js';
import { addFlowerBox, addBarrel, addCrate } from './props.js';
import { terrainHeight } from './geography.js';

const PLASTERS = ['plasterCream', 'plasterCream', 'plasterWhite', 'plasterWhite', 'plasterRose', 'plasterSage', 'plasterBlue', 'plasterOchre', 'plasterLilac'];
const ROOFS = ['roofRedFlat', 'roofTerracottaFlat', 'roofTerracottaFlat', 'roofTealFlat', 'roofSlateFlat', 'roofPlumFlat', 'roofOchreFlat'];
const AWNINGS = ['awningRed', 'awningTeal', 'awningOchre', 'awningPlum'];
const PANES = ['windowWarm', 'windowWarm', 'windowWarm', 'windowGold', 'windowCool', 'windowCool'];
const DOORS = ['woodRed', 'woodDark', 'paintedTeal', 'paintedGreen', 'wood'];

const _wp = new THREE.Vector3();

function winPane(rng) { return rng.pick(PANES); }

// Window in a wall-local frame W (origin at bottom-centre of opening, +Z = outward normal)
function addWindow(b, W, ww, wh, { arched = false, frameMat = 'stoneWarm', paneMat = 'windowWarm', shutters = null, flowers = false, bars = true, sill = true } = {}) {
  if (arched) {
    b.addM(W, makeArchGeometry(ww, wh, 0.08, 0.55), paneMat, [0, 0, 0.02]);
    b.addM(W, makeArchFrameGeometry(ww, wh, 0.11, 0.14), frameMat, [0, 0, 0.05]);
    if (bars) {
      b.addM(W, new THREE.BoxGeometry(0.04, wh * 0.82, 0.04), 'woodDark', [0, wh * 0.38, 0.09]);
      b.addM(W, new THREE.BoxGeometry(ww * 0.9, 0.04, 0.04), 'woodDark', [0, wh * 0.42, 0.09]);
    }
  } else {
    b.addM(W, new THREE.BoxGeometry(ww, wh, 0.08), paneMat, [0, wh / 2, 0.02]);
    b.addM(W, new THREE.BoxGeometry(ww + 0.26, 0.13, 0.16), frameMat, [0, wh + 0.06, 0.05]);
    b.addM(W, new THREE.BoxGeometry(ww + 0.26, 0.11, 0.18), frameMat, [0, -0.04, 0.06]);
    b.addM(W, new THREE.BoxGeometry(0.13, wh, 0.16), frameMat, [-ww / 2 - 0.06, wh / 2, 0.05]);
    b.addM(W, new THREE.BoxGeometry(0.13, wh, 0.16), frameMat, [ww / 2 + 0.06, wh / 2, 0.05]);
    if (bars) {
      b.addM(W, new THREE.BoxGeometry(0.04, wh * 0.94, 0.035), 'woodDark', [0, wh / 2, 0.075]);
      b.addM(W, new THREE.BoxGeometry(ww * 0.94, 0.045, 0.035), 'woodDark', [0, wh * 0.52, 0.075]);
    }
  }
  if (sill) b.addM(W, new THREE.BoxGeometry(ww + 0.42, 0.1, 0.3), 'stone', [0, arched ? -0.06 : -0.13, 0.13]);
  const shMat = shutters === true ? 'awningPlum' : shutters;
  if (shMat) {
    for (const s of [-1, 1]) {
      const sx = s * (ww / 2 + 0.3);
      b.addM(W, new THREE.BoxGeometry(ww * 0.46, wh * 0.98, 0.055), shMat, [sx, wh / 2, 0.08]);
      for (let k = 0; k < 3; k++) b.addM(W, new THREE.BoxGeometry(ww * 0.38, 0.035, 0.02), 'woodDark', [sx, wh * (0.25 + k * 0.25), 0.115]);
    }
  }
  if (flowers) addFlowerBox(b, W, 0, arched ? -0.16 : -0.22, 0.18, ww + 0.12);
}

function addDoor(b, W, rng, { mat = 'woodRed', dw = 1.02, dh = 1.98, arch = false, porch = false, roofMat = 'roofTealFlat', lantern = true } = {}) {
  // stone surround
  b.addM(W, new THREE.BoxGeometry(dw + 0.32, dh + 0.14, 0.2), 'stoneWarm', [0, dh / 2 + 0.02, -0.01]);
  b.addM(W, new THREE.BoxGeometry(dw + 0.52, 0.2, 0.26), 'stone', [0, dh + 0.12, 0.02]);
  b.addM(W, new THREE.BoxGeometry(dw + 0.1, dh + 0.06, 0.16), 'stoneWarm', [0, dh / 2, 0.015]);
  b.addM(W, new THREE.BoxGeometry(dw + 0.06, dh - 0.04, 0.16), mat, [0, dh / 2, 0.06]);
  for (const sx of [-1, 1]) for (const sy of [0.32, 0.72]) {
    b.addM(W, new THREE.BoxGeometry(dw * 0.3, dh * 0.28, 0.035), 'woodDark', [sx * dw * 0.21, dh * sy, 0.15]);
  }
  b.addM(W, new THREE.SphereGeometry(0.055, 8, 6), 'brass', [dw * 0.33, dh * 0.46, 0.17]);
  if (arch) {
    b.addM(W, makeArchGeometry(dw * 0.9, 0.5, 0.1), 'windowGold', [0, dh + 0.16, 0.06]);
    b.addM(W, makeArchFrameGeometry(dw * 0.9, 0.5, 0.1, 0.16), 'stone', [0, dh + 0.16, 0.06]);
  }
  b.addM(W, new THREE.BoxGeometry(dw + 0.6, 0.12, 0.55), 'stone', [0, -0.02, 0.28]);
  b.addM(W, new THREE.BoxGeometry(dw + 0.4, 0.12, 0.36), 'stoneWarm', [0, 0.08, 0.18]);
  if (porch) {
    for (const s of [-1, 1]) {
      b.addM(W, new THREE.BoxGeometry(0.11, 2.25, 0.11), 'woodDark', [s * (dw / 2 + 0.28), 1.12, 0.72]);
      b.addM(W, new THREE.BoxGeometry(0.09, 0.09, 0.85), 'woodDark', [s * (dw / 2 + 0.28), 2.16, 0.36]);
    }
    b.addM(W, new THREE.BoxGeometry(dw + 0.75, 0.1, 0.68), 'woodDark', [0, 2.31, 0.3]);
    b.addM(W, makeRoofSlope(dw + 1.0, 0.95, 0.03, 0.1, 4, 3), roofMat, [0, 2.72, 0.52], [0.62, 0, 0]);
    // gable infill over door
    b.addM(W, new THREE.BoxGeometry(dw + 0.55, 0.32, 0.1), 'plasterCream', [0, 2.48, 0.02]);
  }
  if (lantern) {
    const lx = dw / 2 + 0.42, ly = 2.08, lz = 0.2;
    b.addM(W, new THREE.BoxGeometry(0.05, 0.05, 0.28), 'iron', [lx, ly + 0.2, lz - 0.04]);
    b.addM(W, new THREE.CylinderGeometry(0.025, 0.025, 0.16, 6), 'iron', [lx, ly + 0.1, lz + 0.08]);
    b.addM(W, new THREE.BoxGeometry(0.19, 0.26, 0.19), 'lampGlass', [lx, ly - 0.06, lz + 0.08]);
    b.addM(W, new THREE.ConeGeometry(0.17, 0.12, 4), 'iron', [lx, ly + 0.12, lz + 0.08], [0, Math.PI / 4, 0]);
  }
}

function addBalcony(b, P, x, y, z, width, depth = 0.95) {
  b.addM(P, new THREE.BoxGeometry(width, 0.1, depth), 'woodDark', [x, y, z + depth / 2]);
  b.addM(P, new THREE.BoxGeometry(width + 0.1, 0.06, 0.08), 'wood', [x, y - 0.08, z + depth]);
  for (const s of [-1, 1]) {
    b.beam(P, 'woodDark', [x + s * (width / 2 - 0.2), y - 0.05, z + 0.02], [x + s * (width / 2 - 0.2), y - 1.0, z + 0.02], 0.13, 0.13, false);
    b.beam(P, 'woodDark', [x + s * (width / 2 - 0.2), y - 0.5, z + 0.02], [x + s * (width / 2 - 0.2), y - 0.08, z + depth * 0.7], 0.08, 0.08, false);
  }
  // iron railing
  for (const s of [-1, 1]) {
    b.addM(P, new THREE.BoxGeometry(0.05, 0.85, 0.05), 'iron', [x + s * width / 2, y + 0.43, z + depth]);
    b.addM(P, new THREE.BoxGeometry(0.05, 0.85, 0.05), 'iron', [x + s * width / 2, y + 0.43, z + 0.06]);
    b.addM(P, new THREE.BoxGeometry(0.05, 0.08, depth), 'brass', [x + s * width / 2, y + 0.87, z + depth / 2]);
    b.addM(P, new THREE.BoxGeometry(0.04, 0.06, depth), 'iron', [x + s * width / 2, y + 0.4, z + depth / 2]);
  }
  b.addM(P, new THREE.BoxGeometry(width, 0.08, 0.06), 'brass', [x, y + 0.87, z + depth]);
  b.addM(P, new THREE.BoxGeometry(width, 0.06, 0.05), 'iron', [x, y + 0.4, z + depth]);
  const n = Math.max(3, Math.round(width / 0.3));
  for (let i = 0; i <= n; i++) {
    const bx = x - width / 2 + (i / n) * width;
    b.addM(P, new THREE.BoxGeometry(0.035, 0.8, 0.035), 'iron', [bx, y + 0.44, z + depth]);
    b.addM(P, new THREE.SphereGeometry(0.05, 6, 5), 'brass', [bx, y + 0.93, z + depth]);
  }
}

function addChimney(b, P, x, z, yBottom, yTop, rng, smoke) {
  const h = yTop - yBottom;
  const mat = rng.chance(0.55) ? 'brick' : 'stoneWarm';
  b.addM(P, new THREE.BoxGeometry(0.62, h, 0.62), mat, [x, yBottom + h / 2, z]);
  b.addM(P, new THREE.BoxGeometry(0.78, 0.14, 0.78), 'stone', [x, yTop + 0.02, z]);
  b.addM(P, new THREE.BoxGeometry(0.7, 0.1, 0.7), 'stoneWarm', [x, yTop - 0.25, z]);
  const np = rng.chance(0.6) ? 2 : 1;
  for (let i = 0; i < np; i++) {
    const ox = np === 2 ? (i === 0 ? -0.17 : 0.17) : 0;
    b.addM(P, new THREE.CylinderGeometry(0.1, 0.14, 0.46, 8), 'roofOchreFlat', [x + ox, yTop + 0.28, z]);
    b.addM(P, new THREE.TorusGeometry(0.13, 0.035, 6, 10), 'brick', [x + ox, yTop + 0.49, z], [Math.PI / 2, 0, 0]);
  }
  // chimney cap in copper
  b.addM(P, new THREE.BoxGeometry(0.82, 0.06, 0.82), 'copperAged', [x, yTop + 0.11, z]);
  if (smoke) {
    _wp.set(x, yTop + 0.62, z).applyMatrix4(P);
    smoke.push({ x: _wp.x, y: _wp.y, z: _wp.z, w: 0.9 + rng.range(0, 0.6), rate: rng.range(0.45, 0.8), phase: rng.range(0, 10) });
  }
}

// A roof: gable front (ridge along Z, gable faces the street), gable side (ridge along X) or mansard.
function addRoof(b, P, rng, o) {
  const { bw, bd, roofTop, mat, kind, pitch, ov, curve, riseOut, ridgeOut, gableWallMat } = o;
  let rise = 0, ridgeY = roofTop;
  if (kind === 'gableFront') {
    rise = (bw / 2 + ov) * Math.tan(pitch);
    ridgeY = roofTop + rise;
    const W = bd + ov * 2 + 0.16;
    const slopeLen = Math.hypot(bw / 2 + ov, rise);
    b.addM(P, makeRoofSlope(W, slopeLen, curve, 0.16, 8, 6), mat, [0, roofTop, 0], [pitch, Math.PI / 2, 0]);
    b.addM(P, makeRoofSlope(W, slopeLen, curve, 0.16, 8, 6), mat, [0, roofTop, 0], [pitch, -Math.PI / 2, 0]);
    // gable walls (front/back)
    for (const s of [-1, 1]) {
      b.addM(P, makeGablePrism(bw, rise, 0.24), gableWallMat, [0, roofTop, s * (bd / 2 - 0.1)]);
      // bargeboards
      for (const sx of [-1, 1]) {
        b.beam(P, 'woodDark', [sx * (bw / 2 + ov), roofTop - rise * (1 - 0.03), s * (bd / 2 + ov + 0.02)], [0, roofTop + 0.06, s * (bd / 2 + ov + 0.02)], 0.12, 0.17, false);
      }
    }
    // ridge cap + finials
    b.addM(P, new THREE.BoxGeometry(0.22, 0.15, W), mat, [0, roofTop + 0.04, 0]);
    for (const s of [-1, 1]) {
      b.addM(P, new THREE.CylinderGeometry(0.03, 0.05, 0.75, 6), 'brass', [0, roofTop + 0.42, s * (W / 2 - 0.05)]);
      b.addM(P, new THREE.SphereGeometry(0.1, 8, 6), 'gold', [0, roofTop + 0.8, s * (W / 2 - 0.05)]);
    }
    // eave fascia
    for (const sx of [-1, 1]) b.addM(P, new THREE.BoxGeometry(0.13, 0.2, W), 'woodDark', [sx * (bw / 2 + ov), roofTop - rise + 0.02, 0]);
  } else if (kind === 'gableSide') {
    rise = (bd / 2 + ov) * Math.tan(pitch);
    ridgeY = roofTop + rise;
    const W = bw + ov * 2 + 0.16;
    const slopeLen = Math.hypot(bd / 2 + ov, rise);
    b.addM(P, makeRoofSlope(W, slopeLen, curve, 0.16, 8, 6), mat, [0, roofTop, 0], [pitch, 0, 0]);
    b.addM(P, makeRoofSlope(W, slopeLen, curve, 0.16, 8, 6), mat, [0, roofTop, 0], [pitch, Math.PI, 0]);
    for (const s of [-1, 1]) {
      b.addM(P, makeGablePrism(bd, rise, 0.24), gableWallMat, [s * (bw / 2 - 0.1), roofTop, 0], [0, Math.PI / 2, 0]);
      for (const sz of [-1, 1]) {
        b.beam(P, 'woodDark', [s * (bw / 2 + ov + 0.02), roofTop - rise * 0.97, sz * (bd / 2 + ov)], [s * (bw / 2 + ov + 0.02), roofTop + 0.06, 0], 0.17, 0.12, false);
      }
    }
    b.addM(P, new THREE.BoxGeometry(W, 0.15, 0.22), mat, [0, roofTop + 0.04, 0]);
    for (const s of [-1, 1]) {
      b.addM(P, new THREE.CylinderGeometry(0.03, 0.05, 0.75, 6), 'brass', [s * (W / 2 - 0.05), roofTop + 0.42, 0]);
      b.addM(P, new THREE.SphereGeometry(0.1, 8, 6), 'gold', [s * (W / 2 - 0.05), roofTop + 0.8, 0]);
      b.addM(P, new THREE.BoxGeometry(0.13, 0.2, W), 'woodDark', [0, roofTop - rise + 0.02, s * (bd / 2 + ov)]);
    }
  } else { // mansard frustum
    const h = Math.min(1.95, bw * 0.4) + 0.35;
    rise = h; ridgeY = roofTop + h;
    const halfW = bw / 2 + ov, halfD = bd / 2 + ov;
    const rBot = halfW * Math.SQRT2;
    const topScale = 0.62;
    const geo = new THREE.CylinderGeometry(rBot * topScale, rBot, h, 4, 1);
    geo.rotateY(Math.PI / 4);
    b.addM(P, geo, mat, [0, roofTop + h / 2, 0], [0, 0, 0], [1, 1, halfD / halfW]);
    // flat top
    b.addM(P, new THREE.BoxGeometry(halfW * 2 * topScale - 0.1, 0.12, halfD * 2 * topScale - 0.1), mat, [0, roofTop + h + 0.02, 0]);
    // iron cresting + central finial
    const cw = halfW * 2 * topScale - 0.4, cd = halfD * 2 * topScale - 0.4;
    for (let i = 0; i < 7; i++) {
      const fx = -cw / 2 + (i / 6) * cw;
      for (const s of [-1, 1]) {
        b.addM(P, new THREE.CylinderGeometry(0.025, 0.035, 0.5, 5), 'iron', [fx, roofTop + h + 0.3, s * cd / 2]);
        b.addM(P, new THREE.SphereGeometry(0.06, 6, 5), 'brass', [fx, roofTop + h + 0.57, s * cd / 2]);
      }
    }
    b.addM(P, new THREE.CylinderGeometry(0.05, 0.08, 1.0, 6), 'brass', [0, roofTop + h + 0.5, 0]);
    b.addM(P, new THREE.SphereGeometry(0.18, 10, 8), 'gold', [0, roofTop + h + 1.04, 0]);
    // eave fascia
    for (const s of [-1, 1]) {
      b.addM(P, new THREE.BoxGeometry(bw + ov * 2 + 0.1, 0.2, 0.14), 'woodDark', [0, roofTop - 0.04, s * halfD]);
      b.addM(P, new THREE.BoxGeometry(0.14, 0.2, bd + ov * 2 + 0.1), 'woodDark', [s * halfW, roofTop - 0.04, 0]);
    }
  }
  if (ridgeOut) ridgeOut.value = ridgeY;
  if (riseOut) riseOut.value = rise;
  return rise;
}

function addDormer(b, P, roofTop, pitch, bd, bw, x, mat, wallMat, rng) {
  const z0 = bd * 0.25;
  const slopeY = roofTop - z0 * Math.tan(pitch);
  const W = trs([x, slopeY + 0.35, z0], [0, 0, 0]);
  b.addM(P, new THREE.BoxGeometry(0.95, 1.0, 1.15), wallMat, [x, slopeY + 0.55, z0]);
  b.addM(P, makeGablePrism(1.12, 0.42, 1.3), mat, [x, slopeY + 1.05, z0]);
  b.addM(P, new THREE.BoxGeometry(0.56, 0.6, 0.08), winPane(rng), [x, slopeY + 0.62, z0 + 0.58]);
  b.addM(P, new THREE.BoxGeometry(0.72, 0.1, 0.12), 'stoneWarm', [x, slopeY + 0.28, z0 + 0.58]);
  b.addM(P, new THREE.BoxGeometry(0.08, 0.66, 0.1), 'stoneWarm', [x - 0.35, slopeY + 0.62, z0 + 0.57]);
  b.addM(P, new THREE.BoxGeometry(0.08, 0.66, 0.1), 'stoneWarm', [x + 0.35, slopeY + 0.62, z0 + 0.57]);
  b.addM(P, new THREE.BoxGeometry(0.045, 0.6, 0.03), 'woodDark', [x, slopeY + 0.62, z0 + 0.63]);
  b.addM(P, new THREE.BoxGeometry(0.56, 0.045, 0.03), 'woodDark', [x, slopeY + 0.62, z0 + 0.63]);
}

/**
 * Build one house. Returns metadata (footprint, smoke emitters, etc.).
 */
export function buildHouse(b, M, rng, x, z, ry, opts = {}) {
  const baseY = opts.baseY ?? terrainHeight(x, z);
  const P = trs([x, baseY, z], [0, ry, 0]);
  const style = opts.style ?? 'gable';
  // default dimensions by style
  let w, d, floors, groundH, floorH, jetty = false, halfTimber = false, porch = false, kind = 'gableSide';
  const r = (a, b2) => rng.range(a, b2);
  if (style === 'tudor') { w = r(3.8, 5.0); d = r(3.6, 4.5); floors = rng.chance(0.45) ? 3 : 2; groundH = r(2.6, 2.9); floorH = r(2.35, 2.6); jetty = true; halfTimber = true; kind = 'gableFront'; }
  else if (style === 'townhouse') { w = r(3.0, 3.8); d = r(3.6, 4.4); floors = 3; groundH = r(2.7, 3.0); floorH = r(2.45, 2.7); kind = rng.chance(0.25) ? 'mansard' : 'gableFront'; halfTimber = rng.chance(0.15); }
  else if (style === 'cottage') { w = r(4.0, 5.0); d = r(3.4, 4.2); floors = rng.chance(0.55) ? 2 : 1; groundH = r(2.55, 2.85); floorH = r(2.3, 2.5); kind = rng.chance(0.5) ? 'gableSide' : 'gableFront'; porch = floors === 1 || rng.chance(0.5); }
  else if (style === 'shop') { w = r(4.2, 5.3); d = r(3.8, 4.6); floors = rng.chance(0.6) ? 3 : 2; groundH = 3.15; floorH = r(2.4, 2.65); kind = rng.chance(0.3) ? 'gableFront' : 'gableSide'; jetty = rng.chance(0.4); }
  else { w = r(3.6, 4.9); d = r(3.6, 4.7); floors = rng.chance(0.4) ? 3 : 2; groundH = r(2.6, 2.9); floorH = r(2.35, 2.6); kind = rng.chance(0.35) ? 'gableFront' : 'gableSide'; halfTimber = rng.chance(0.2); jetty = halfTimber; }
  // overrides
  w = opts.w ?? w; d = opts.d ?? d; floors = opts.floors ?? floors; groundH = opts.groundH ?? groundH; floorH = opts.floorH ?? floorH;
  jetty = opts.jetty ?? jetty; halfTimber = opts.halfTimber ?? halfTimber; kind = opts.kind ?? kind; porch = opts.porch ?? porch;
  const isShop = opts.shop ?? style === 'shop';
  const plaster = opts.plaster ?? rng.pick(PLASTERS);
  const roofMat = opts.roof ?? rng.pick(ROOFS);
  const gableWallMat = opts.gableWall ?? (halfTimber ? 'plasterWhite' : plaster);
  const groundMat = opts.groundMat ?? (style === 'tudor' ? 'brick' : (style === 'factory' ? 'brick' : (rng.chance(0.3) ? 'stoneWarm' : plaster)));
  const pitch = opts.pitch ?? (kind === 'gableFront' ? r(0.68, 0.9) : r(0.6, 0.8));
  const ov = 0.36;
  const top0 = 0.45, H = groundH + floorH * (floors - 1), roofTop = top0 + H;
  const jx = jetty ? 0.28 : 0;
  const bw = w + jx, bd = d + jx; // upper body width/depth
  const ufz = bd / 2, gfz = d / 2;

  // ---------------------------------------------------------------- plinth
  b.addM(P, new THREE.BoxGeometry(w + 0.5, 1.75, d + 0.5), 'stone', [0, -0.4, 0]);
  b.addM(P, new THREE.BoxGeometry(w + 0.64, 0.16, d + 0.64), 'stoneDark', [0, 0.36, 0]);
  // ground-floor body
  b.addM(P, new THREE.BoxGeometry(w, groundH, d), groundMat, [0, top0 + groundH / 2, 0]);
  // upper body
  if (floors > 1 || jetty) b.addM(P, new THREE.BoxGeometry(bw, H - groundH, bd), plaster, [0, top0 + groundH + (H - groundH) / 2, 0]);
  // corner pilasters / stone quoins
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.addM(P, new THREE.BoxGeometry(0.2, H, 0.2), 'stoneWarm', [sx * (bw / 2 - 0.03), top0 + H / 2, sz * (bd / 2 - 0.03)]);
  }
  // jetty beam
  if (jetty) {
    for (const s of [-1, 1]) {
      b.addM(P, new THREE.BoxGeometry(bw + 0.16, 0.24, 0.22), 'woodDark', [0, top0 + groundH - 0.02, s * (bd / 2 - 0.03)]);
      b.addM(P, new THREE.BoxGeometry(0.22, 0.24, bd + 0.16), 'woodDark', [s * (bw / 2 - 0.03), top0 + groundH - 0.02, 0]);
    }
    // corbel brackets under jetty front
    for (let i = 0; i < 4; i++) {
      const cx = -w / 2 + 0.4 + (i / 3) * (w - 0.8);
      b.addM(P, new THREE.BoxGeometry(0.14, 0.3, 0.3), 'woodDark', [cx, top0 + groundH - 0.3, gfz + 0.08]);
    }
  }
  // string course between ground and upper floor
  if (floors > 1 && !jetty) {
    for (const s of [-1, 1]) {
      b.addM(P, new THREE.BoxGeometry(bw + 0.12, 0.16, 0.12), 'stoneWarm', [0, top0 + groundH, s * (bd / 2 + 0.02)]);
      b.addM(P, new THREE.BoxGeometry(0.12, 0.16, bd + 0.12), 'stoneWarm', [s * (bw / 2 + 0.02), top0 + groundH, 0]);
    }
  }
  // plinth corner trim + a decorative band at the top
  b.addM(P, new THREE.BoxGeometry(w + 0.22, 0.14, d + 0.22), 'stoneWarm', [0, top0 + 0.1, 0]);

  // ---------------------------------------------------------------- half-timbering
  if (halfTimber) {
    const y0 = top0 + groundH, y1 = roofTop;
    const beams = [];
    // horizontal rails front & back
    for (const s of [-1, 1]) {
      beams.push([[ -bw / 2 + 0.08, y1 - 0.12, s * ufz], [bw / 2 - 0.08, y1 - 0.12, s * ufz], 0.2, 0.13]);
      beams.push([[ -bw / 2 + 0.08, y0 + 0.16, s * ufz], [bw / 2 - 0.08, y0 + 0.16, s * ufz], 0.2, 0.13]);
    }
    // vertical posts front/back
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const cx = -bw / 2 + 0.12 + (i / 4) * (bw - 0.24);
        beams.push([[cx, y0 + 0.16, s * ufz], [cx, y1 - 0.12, s * ufz], 0.13, 0.11]);
      }
    }
    // side posts
    for (const s of [-1, 1]) {
      for (const sz of [-1, 1]) beams.push([[s * bw / 2, y0 + 0.16, sz * (bd / 2 - 0.12)], [s * bw / 2, y1 - 0.12, sz * (bd / 2 - 0.12)], 0.11, 0.13]);
      beams.push([[s * bw / 2, y0 + 0.16, 0], [s * bw / 2, y1 - 0.12, 0], 0.11, 0.13]);
    }
    for (const [a, c, ww, dd] of beams) {
      if (ww < dd) b.beam(P, 'woodDark', a, c, ww, dd, false);
      else b.beam(P, 'woodDark', a, c, ww, dd, false);
    }
    // diagonal braces on the gable ends / side bays
    for (const s of [-1, 1]) {
      b.beam(P, 'woodDark', [-bw / 2 + 0.15, y0 + 0.22, s * (ufz + 0.04)], [-bw * 0.22, y1 - 0.16, s * (ufz + 0.04)], 0.12, 0.09, false);
      b.beam(P, 'woodDark', [bw / 2 - 0.15, y0 + 0.22, s * (ufz + 0.04)], [bw * 0.22, y1 - 0.16, s * (ufz + 0.04)], 0.12, 0.09, false);
    }
  }

  // ---------------------------------------------------------------- front facade: ground floor
  const signIdx = opts.signIdx ?? rng.int(0, 9);
  const paneFront = winPane(rng);
  let doorX;
  if (isShop) {
    doorX = w * 0.31;
    const sw = Math.min(w * 0.52, 2.7), sh = 1.5;
    const wx = -w * 0.1;
    // stall riser and shop window
    b.addM(P, new THREE.BoxGeometry(sw + 0.2, 0.82, 0.2), 'woodDark', [wx, top0 + 0.42, gfz + 0.03]);
    b.addM(P, new THREE.BoxGeometry(sw, sh, 0.08), 'windowWarm', [wx, top0 + 0.85 + sh / 2, gfz + 0.03]);
    b.addM(P, new THREE.BoxGeometry(sw + 0.28, 0.15, 0.2), 'woodDark', [wx, top0 + 0.85 + sh + 0.07, gfz + 0.06]);
    b.addM(P, new THREE.BoxGeometry(sw + 0.28, 0.16, 0.22), 'woodDark', [wx, top0 + 0.83, gfz + 0.07]);
    for (const s of [-1, 1]) b.addM(P, new THREE.BoxGeometry(0.16, sh + 0.16, 0.2), 'woodDark', [wx + s * (sw / 2 + 0.07), top0 + 0.85 + sh / 2, gfz + 0.06]);
    // mullions
    for (const s of [-0.5, 0.5]) b.addM(P, new THREE.BoxGeometry(0.05, sh, 0.07), 'woodDark', [wx + s * sw * 0.5, top0 + 0.85 + sh / 2, gfz + 0.085]);
    b.addM(P, new THREE.BoxGeometry(sw, 0.05, 0.07), 'woodDark', [wx, top0 + 0.85 + sh * 0.55, gfz + 0.085]);
    // brass sill strip
    b.addM(P, new THREE.BoxGeometry(sw + 0.2, 0.05, 0.26), 'brass', [wx, top0 + 0.78, gfz + 0.08]);
    // display goods inside the window (tiny silhouettes behind glass, in front of pane)
    for (let i = 0; i < 4; i++) {
      const gx = wx - sw * 0.36 + i * sw * 0.24;
      const gm = ['brass', 'copper', 'roofOchreFlat', 'woodLight'][i];
      b.addM(P, new THREE.CylinderGeometry(0.09, 0.12, 0.3 + (i % 2) * 0.12, 8), gm, [gx, top0 + 1.08 + (i % 2) * 0.06, gfz + 0.12]);
    }
    // awning
    const aw = sw + 0.35;
    const awMat = opts.awning ?? rng.pick(AWNINGS);
    b.addM(P, new THREE.BoxGeometry(aw, 0.07, 1.3), awMat, [wx, top0 + 2.64, gfz + 0.62], [0.5, 0, 0]);
    b.addM(P, new THREE.BoxGeometry(aw, 0.26, 0.05), awMat, [wx, top0 + 2.0, gfz + 1.18]);
    for (const s of [-1, 1]) {
      b.addM(P, new THREE.CylinderGeometry(0.035, 0.035, 1.1, 6), 'iron', [wx + s * (aw / 2 - 0.1), top0 + 2.5, gfz + 0.55], [1.0, 0, 0]);
      b.addM(P, new THREE.SphereGeometry(0.05, 6, 5), 'brass', [wx + s * (aw / 2 - 0.1), top0 + 2.14, gfz + 1.2]);
    }
    // sign board
    b.addM(P, new THREE.BoxGeometry(Math.min(w * 0.82, 3.5), 0.56, 0.1), 'woodDark', [0, top0 + 2.98, gfz + 0.09]);
    b.addM(P, new THREE.BoxGeometry(Math.min(w * 0.78, 3.3), 0.44, 0.05), 'sign' + signIdx, [0, top0 + 2.98, gfz + 0.15]);
    // door for shop
    {
      const W = trs([doorX, top0, gfz], [0, 0, 0]);
      // compose into P frame
      const Pd = new THREE.Matrix4().multiplyMatrices(P, W);
      addDoor(b, Pd, rng, { mat: rng.pick(DOORS), dw: 0.95, dh: 2.05, arch: false, porch: false, roofMat, lantern: true });
    }
  } else {
    // door + 1-2 windows
    const wide = w >= 4.2;
    doorX = wide ? (opts.doorX ?? 0) : (rng.chance(0.5) ? w * 0.25 : -w * 0.25);
    const doorArch = style === 'tudor' || style === 'cottage';
    {
      const Pd = new THREE.Matrix4().multiplyMatrices(P, trs([doorX, top0, gfz], [0, 0, 0]));
      addDoor(b, Pd, rng, { mat: rng.pick(DOORS), dw: 1.02, dh: 1.98, arch: doorArch, porch, roofMat, lantern: true });
    }
    const addGroundWin = (wx, arched) => {
      const W = new THREE.Matrix4().multiplyMatrices(P, trs([wx, top0 + 0.98, gfz], [0, 0, 0]));
      addWindow(b, W, 0.82, 1.3, { arched, frameMat: 'stoneWarm', paneMat: paneFront, shutters: opts.shutters ?? (rng.chance(0.4) ? 'awningPlum' : null), flowers: rng.chance(0.35), sill: true });
    };
    if (wide) { addGroundWin(-w * 0.3, false); addGroundWin(w * 0.3, false); }
    else addGroundWin(doorX > 0 ? -w * 0.26 : w * 0.26, false);
    if (opts.signIdx != null) {
      b.addM(P, new THREE.BoxGeometry(1.7, 0.44, 0.08), 'woodDark', [0, top0 + groundH - 0.22, gfz + 0.1]);
      b.addM(P, new THREE.BoxGeometry(1.56, 0.34, 0.05), 'sign' + opts.signIdx, [0, top0 + groundH - 0.22, gfz + 0.145]);
    }
  }

  // ---------------------------------------------------------------- front facade: upper floors
  const shutterMat = rng.chance(0.45) ? 'woodDark' : rng.chance(0.5) ? 'awningPlum' : 'awningTeal';
  for (let f = 1; f < floors; f++) {
    const floorBase = top0 + groundH + (f - 1) * floorH;
    const yb = floorBase + floorH * 0.24;
    const wh = floorH * 0.58;
    const nCols = bw > 4.3 ? 3 : 2;
    const ww = bw > 4.3 ? 0.74 : 0.86;
    for (let c = 0; c < nCols; c++) {
      const cx = nCols === 3 ? (c - 1) * bw * 0.29 : (c === 0 ? -bw * 0.23 : bw * 0.23);
      const arched = opts.arched ? (f === floors - 1) : (f === floors - 1 && rng.chance(0.3));
      const W = new THREE.Matrix4().multiplyMatrices(P, trs([cx, yb, ufz], [0, 0, 0]));
      addWindow(b, W, ww, wh, {
        arched, frameMat: f === floors - 1 ? 'plasterWhite' : 'woodDark', paneMat: winPane(rng),
        shutters: rng.chance(0.45) ? shutterMat : null, flowers: rng.chance(0.4), sill: true,
      });
    }
    // thin floor band on upper floors
    if (f > 1) {
      b.addM(P, new THREE.BoxGeometry(bw + 0.08, 0.1, 0.1), 'woodDark', [0, floorBase, ufz + 0.02]);
    }
  }
  // gable window
  if (kind === 'gableFront') {
    b.addM(P, new THREE.CircleGeometry(0.34, 20), winPane(rng), [0, roofTop + 0.6, bd / 2 + 0.06]);
    b.addM(P, new THREE.TorusGeometry(0.36, 0.07, 6, 20), 'woodDark', [0, roofTop + 0.6, bd / 2 + 0.07]);
    for (const s of [-1, 1]) b.addM(P, new THREE.BoxGeometry(0.05, 0.62, 0.05), 'woodDark', [0, roofTop + 0.6, bd / 2 + 0.09]);
    if (halfTimber) {
      b.beam(P, 'woodDark', [0, roofTop + 0.1, bd / 2 + 0.04], [0, roofTop + 1.9, bd / 2 + 0.04], 0.14, 0.1, false);
    }
  } else if (kind === 'mansard') {
    // oval eye dormers on the mansard front slope
    for (const s of [-1, 1]) {
      const cx = s * bw * 0.24;
      b.addM(P, new THREE.BoxGeometry(0.98, 1.0, 0.95), 'plasterCream', [cx, roofTop + 0.85, bd / 2 + 0.08]);
      b.addM(P, new THREE.CircleGeometry(0.32, 18), winPane(rng), [cx, roofTop + 0.93, bd / 2 + 0.58], [0, 0, 0], [1, 1.15, 1]);
      b.addM(P, new THREE.TorusGeometry(0.34, 0.065, 6, 18), 'brass', [cx, roofTop + 0.93, bd / 2 + 0.59], [0, 0, 0], [1, 1.15, 1]);
      b.addM(P, new THREE.ConeGeometry(0.7, 0.42, 4), roofMat, [cx, roofTop + 1.5, bd / 2 + 0.12], [0, Math.PI / 4, 0], [1, 1, 0.8]);
    }
  }

  // ---------------------------------------------------------------- side walls windows (both sides + rear)
  for (const side of [-1, 1]) {
    for (let f = 1; f < floors; f++) {
      const floorBase = top0 + groundH + (f - 1) * floorH;
      for (const sz of [-0.22, 0.22]) {
        const W = new THREE.Matrix4().multiplyMatrices(P, trs([side * bw / 2, floorBase + floorH * 0.26, sz * bd], [0, side * Math.PI / 2, 0]));
        addWindow(b, W, 0.68, floorH * 0.54, { arched: false, frameMat: 'woodDark', paneMat: winPane(rng), sill: true, bars: true });
      }
    }
    // ground floor side window (one)
    {
      const W = new THREE.Matrix4().multiplyMatrices(P, trs([side * w / 2, top0 + 1.0, (rng.chance(0.5) ? 0.16 : -0.16) * d], [0, side * Math.PI / 2, 0]));
      addWindow(b, W, 0.72, 1.15, { arched: false, frameMat: 'stoneWarm', paneMat: winPane(rng), sill: true });
    }
  }
  // rear windows
  for (let f = 0; f < floors; f++) {
    const isUpper = f > 0;
    const floorBase = isUpper ? top0 + groundH + (f - 1) * floorH : top0;
    const bz = isUpper ? bd / 2 : d / 2, bxx = isUpper ? bw : w;
    const cols = f === 0 ? [-0.26, 0.26] : [-0.24, 0.24];
    for (const cx of cols) {
      const W = new THREE.Matrix4().multiplyMatrices(P, trs([cx * bxx, floorBase + (isUpper ? floorH * 0.26 : 1.0), -bz], [0, Math.PI, 0]));
      addWindow(b, W, 0.72, isUpper ? floorH * 0.54 : 1.15, { arched: false, frameMat: 'woodDark', paneMat: winPane(rng), sill: true, bars: false });
    }
  }

  // ---------------------------------------------------------------- balcony
  if ((opts.balcony ?? (floors >= 2 && rng.chance(0.25))) && floors >= 2) {
    addBalcony(b, P, 0, top0 + groundH + 0.05, ufz, Math.min(bw * 0.62, 2.7), 0.95);
  }

  // ---------------------------------------------------------------- corner turret
  let turretTop = 0;
  if (opts.turret) {
    const side = opts.turretSide ?? 1;
    const tr = opts.turretRadius ?? 1.02;
    const tx = side * (bw / 2 - 0.18), tz = bd / 2 - 0.4;
    const th = roofTop + 1.5 - top0;
    // corbelled stone base + cylinder
    b.addM(P, new THREE.CylinderGeometry(tr, tr * 0.82, 0.9, 12), 'stoneWarm', [tx, top0 + 0.5, tz]);
    b.addM(P, new THREE.CylinderGeometry(tr * 1.03, tr * 1.03, 2.35, 12), 'stoneWarm', [tx, top0 + 1.85, tz]);
    b.addM(P, new THREE.CylinderGeometry(tr, tr, th - 2.3, 12), plaster, [tx, top0 + 2.3 + (th - 2.3) / 2, tz]);
    for (const yy of [top0 + 3.05, top0 + 3.25, roofTop - 0.25]) b.addM(P, new THREE.TorusGeometry(tr + 0.02, 0.06, 6, 16), 'stone', [tx, yy, tz], [Math.PI / 2, 0, 0]);
    // turret windows: one per floor facing +Z and side
    for (let f = 0; f < floors; f++) {
      const yb = top0 + 1.55 + f * floorH + (f === 0 ? 1.25 : 0.2);
      const Wt = new THREE.Matrix4().multiplyMatrices(P, trs([tx, yb, tz + tr], [0, 0, 0]));
      addWindow(b, Wt, 0.52, 1.05, { arched: true, frameMat: 'stoneWarm', paneMat: winPane(rng), sill: true });
    }
    // conical roof
    const coneH = 2.35;
    b.addM(P, new THREE.ConeGeometry(tr + 0.28, coneH, 12), roofMat, [tx, roofTop + 1.5 + coneH / 2, tz]);
    b.addM(P, new THREE.TorusGeometry(tr + 0.26, 0.07, 6, 16), 'brass', [tx, roofTop + 1.56, tz], [Math.PI / 2, 0, 0]);
    b.addM(P, new THREE.CylinderGeometry(0.035, 0.05, 0.9, 6), 'brass', [tx, roofTop + 1.5 + coneH + 0.35, tz]);
    b.addM(P, new THREE.SphereGeometry(0.11, 8, 6), 'gold', [tx, roofTop + 1.5 + coneH + 0.78, tz]);
    turretTop = roofTop + 1.5 + coneH + 0.8;
  }

  // ---------------------------------------------------------------- roof
  let rise = 0;
  if (kind === 'gableFront' || kind === 'gableSide') {
    rise = (kind === 'gableFront' ? bw / 2 + ov : bd / 2 + ov) * Math.tan(pitch);
  }
  const ridgeOut = { value: 0 }, riseOut = { value: 0 };
  addRoof(b, P, rng, { bw, bd, roofTop, mat: roofMat, kind, pitch, ov, curve: opts.curve ?? rng.range(0.08, 0.26), riseOut, ridgeOut, gableWallMat });
  const ridgeY = ridgeOut.value, roofRise = riseOut.value;

  // dormers
  if (!opts.flatRoof && kind === 'gableSide' && (opts.dormers ?? true) && rng.chance(0.72)) {
    const n = bw > 4.4 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const dx = n === 2 ? (i === 0 ? -bw * 0.22 : bw * 0.22) : 0;
      addDormer(b, P, roofTop, pitch, bd, bw, dx, roofMat, plaster, rng);
    }
  }

  // ---------------------------------------------------------------- chimneys
  const smoke = [];
  const nCh = opts.chimneys ?? (style === 'factory' ? 2 : (rng.chance(0.85) ? 1 : 2));
  for (let i = 0; i < nCh; i++) {
    let cx, cz, bottom;
    if (kind === 'gableFront') { cx = (i === 0 ? 1 : -1) * bw * (0.2 + rng.range(0, 0.08)); cz = rng.range(-bd * 0.26, bd * 0.26); bottom = roofTop - (bw / 2 - Math.abs(cx)) * Math.tan(pitch) - 0.25; }
    else if (kind === 'gableSide') { cx = (i === 0 ? -1 : 1) * bw * rng.range(0.18, 0.3); cz = (rng.chance(0.5) ? 1 : -1) * bd * rng.range(0.12, 0.24); bottom = roofTop - (bd / 2 - Math.abs(cz)) * Math.tan(pitch) - 0.25; }
    else { cx = (i === 0 ? 1 : -1) * bw * 0.27; cz = (i === 0 ? 1 : -1) * bd * 0.25; bottom = roofTop - 0.3; }
    const topY = ridgeY + rng.range(0.65, 1.35) + (opts.chimneyExtra ?? 0);
    addChimney(b, P, cx, cz, bottom, topY, rng, smoke);
  }
  // extra tall industrial chimney
  if (opts.tallChimney) {
    const cx = opts.tallChimneyX ?? -bw * 0.28, cz = opts.tallChimneyZ ?? -bd * 0.1;
    const h = opts.tallChimney;
    const yb = roofTop - 0.4, yt = roofTop + h;
    b.addM(P, new THREE.CylinderGeometry(0.42, 0.68, h + 0.4, 10), 'brick', [cx, yb + (h + 0.4) / 2, cz]);
    for (let k = 1; k <= 3; k++) {
      const yy = yb + (h + 0.4) * (k / 4);
      b.addM(P, new THREE.TorusGeometry(0.5 + (1 - k / 4) * 0.17, 0.07, 6, 12), 'iron', [cx, yy, cz], [Math.PI / 2, 0, 0]);
    }
    b.addM(P, new THREE.CylinderGeometry(0.56, 0.48, 0.5, 10), 'stoneDark', [cx, yt + 0.05, cz]);
    b.addM(P, new THREE.TorusGeometry(0.52, 0.1, 6, 12), 'copperAged', [cx, yt + 0.31, cz], [Math.PI / 2, 0, 0]);
    _wp.set(cx, yt + 0.6, cz).applyMatrix4(P);
    smoke.push({ x: _wp.x, y: _wp.y, z: _wp.z, w: 1.5 + rng.range(0, 0.7), rate: 0.85, phase: rng.range(0, 10) });
  }

  // ---------------------------------------------------------------- little extras at street level
  {
    const ex = rng.chance(0.5) ? -1 : 1;
    const pxBar = isShop ? ex * (w / 2 - 0.05) : ex * (w / 2 - 0.45);
    // place props in local frame via parent-matrix support: emit using small parent transform
    const Pp = P.clone().multiply(trs([pxBar, 0, gfz + (isShop ? 0.55 : 0.32)], [0, rng.range(-0.4, 0.4), 0]));
    if (rng.chance(0.6)) addBarrelTo(b, Pp, 0.55 + rng.range(0, 0.2));
    if (rng.chance(0.45)) addCrateTo(b, Pp, 0.5 + rng.range(0, 0.2));
    if (rng.chance(0.3)) addPlanterLocal(M, b, Pp, 0.9);
  }

  // wall lanterns at the corners for night ambience (static)
  for (const s of [-1, 1]) {
    const lx = s * (bw / 2 + 0.15), ly = top0 + groundH + floorH * 0.55, lz = gfz + 0.16;
    b.addM(P, new THREE.BoxGeometry(0.05, 0.05, 0.26), 'iron', [lx, ly + 0.2, lz]);
    b.addM(P, new THREE.BoxGeometry(0.17, 0.22, 0.17), 'lampGlass', [lx, ly + 0.02, lz + 0.1]);
  }

  return {
    x, z, ry, w, d, bw, bd, baseY, top0, H, roofTop, ridgeY, ridgeTop: Math.max(ridgeY, turretTop), kind, style, smoke,
    radius: Math.hypot(bw, bd) * 0.5 + 0.75, isShop, signIdx,
  };
}

// --- parent-matrix wrappers for small props (props.js builders work in world coords) --------------
// We replicate tiny local-frame versions here to avoid re-localising world helpers.
function addBarrelTo(b, Pp, s) {
  b.addM(Pp, new THREE.CylinderGeometry(0.3, 0.3, 0.72, 10), 'wood', [0, 0.36, 0], [0, 0, 0], [s, s / 1, s]);
  for (const yy of [0.12, 0.6]) b.addM(Pp, new THREE.CylinderGeometry(0.335, 0.335, 0.06, 12), 'iron', [0, yy * s, 0], [0, 0, 0], [s, 1, s]);
  b.addM(Pp, new THREE.CylinderGeometry(0.26, 0.26, 0.03, 10), 'woodDark', [0, 0.73 * s, 0], [0, 0, 0], [s, 1, s]);
}
function addCrateTo(b, Pp, s) {
  b.addM(Pp, new THREE.BoxGeometry(s, s, s), 'woodLight', [0, s / 2, 0]);
  b.addM(Pp, new THREE.BoxGeometry(s + 0.04, 0.06, 0.06), 'woodDark', [0, s - 0.05, s / 2 + 0.01]);
  b.addM(Pp, new THREE.BoxGeometry(0.06, s * 1.2, 0.05), 'woodDark', [0, s / 2, s / 2 + 0.02], [0, 0, Math.PI / 4]);
}
function addPlanterLocal(M, b, Pp, s) {
  b.addM(Pp, new THREE.BoxGeometry(0.75 * s, 0.42, 0.5), 'stoneWarm', [0, 0.21, 0]);
  for (let i = 0; i < 3; i++) {
    b.addM(Pp, new THREE.IcosahedronGeometry(0.2, 1), 'paintedGreen', [-0.22 + i * 0.22, 0.52, (i % 2 ? 0.06 : -0.06)]);
    b.addM(Pp, new THREE.SphereGeometry(0.065, 6, 5), ['paintedRed', 'plasterLilac', 'awningOchre'][i], [-0.22 + i * 0.22 + 0.04, 0.7, 0.08]);
  }
}

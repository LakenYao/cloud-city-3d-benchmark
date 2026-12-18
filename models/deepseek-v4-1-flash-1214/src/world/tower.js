// AURELIA HOROLOGIUM — the central mechanical clock tower.
// Local coordinates: y=0 is plaza ground; the whole group is lifted to WORLD.groundY.
import * as THREE from 'three';
import {
  WORLD, LAKE,
} from './geography.js';
import {
  TAU, clamp, lerp, smoothstep,
} from '../core/utils.js';
import {
  StaticBuilder, trs, makeArchGeometry, makeArchFrameGeometry, makeOnionRoof, makeBellGeometry,
  makeRing, makeRoofSlope, makeGablePrism,
} from '../core/builder.js';

const CLOCK_Y = 15.6;      // local height of clock centres
const DIAL_R = 2.3;
const PANEL_Z = 3.2;       // tower shaft half-width
const DIAL_Z = 3.56;

function gearProfileShape(teeth, rPitch, rRoot, rTip, bore = 0.1) {
  // Not used here for static gears; dynamic gears are built in mechanics.js.
  return null;
}

function handGeometry(len, tail, wRoot, wTip) {
  const s = new THREE.Shape();
  const shoulder = len * 0.7;
  s.moveTo(-wRoot * 0.5, -tail);
  s.lineTo(wRoot * 0.5, -tail);
  s.lineTo(wRoot * 0.56, shoulder);
  s.lineTo(wTip * 0.5, shoulder + (len - shoulder) * 0.55);
  s.lineTo(0, len);
  s.lineTo(-wTip * 0.5, shoulder + (len - shoulder) * 0.55);
  s.lineTo(-wRoot * 0.56, shoulder);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.075, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1, curveSegments: 2 });
  g.translate(0, 0, -0.0375);
  return g;
}

export function buildClockTower(M, opts = {}) {
  const b = new StaticBuilder(M);
  const root = new THREE.Group();
  root.name = 'clockTower';
  root.position.y = WORLD.groundY;

  // ---------- helpers
  const faceMatrix = (k) => trs([0, 0, 0], [0, k * Math.PI / 2, 0]);
  const addFace = (k, geometry, matKey, pos, rot = [0, 0, 0], scale = [1, 1, 1]) => {
    b.addM(faceMatrix(k), geometry, matKey, pos, rot, scale);
  };
  const boxF = (k, matKey, w, h, d, x, y, z) => {
    addFace(k, new THREE.BoxGeometry(w, h, d), matKey, [x, y, z]);
  };
  const cylF = (k, matKey, rTop, rBot, h, seg, x, y, z, rot = [0, 0, 0]) => {
    addFace(k, new THREE.CylinderGeometry(rTop, rBot, h, seg), matKey, [x, y, z], rot);
  };

  // ================================================================ foundation & plaza steps
  b.box('cobbleDark', 13.6, 0.18, 13.6, 0, 0.09, 0);
  b.box('stoneDark', 11.9, 0.34, 11.9, 0, 0.34, 0);
  b.box('stoneWarm', 10.7, 0.32, 10.7, 0, 0.67, 0);
  b.box('stone', 9.7, 0.34, 9.7, 0, 1.0, 0);
  // decorative brass inlays around the top plinth
  for (const s of [-1, 1]) {
    b.box('brass', 9.74, 0.07, 0.12, 0, 1.0, s * 4.78);
    b.box('brass', 0.12, 0.07, 9.74, s * 4.78, 1.0, 0);
  }
  const BASE = 1.18; // top of platform

  // ================================================================ lower hall block
  const lowW = 7.6, lowH = 7.3, lowY0 = BASE;
  b.box('stoneWarm', lowW, lowH, lowW, 0, lowY0 + lowH / 2, 0);
  // base water-table course
  b.box('stoneDark', lowW + 0.35, 0.55, lowW + 0.35, 0, lowY0 + 0.275, 0);
  // corner pilasters with quoins
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const px = sx * (lowW / 2 - 0.1), pz = sz * (lowW / 2 - 0.1);
    b.box('stone', 1.05, lowH, 1.05, px, lowY0 + lowH / 2, pz);
    b.box('stone', 1.28, 0.42, 1.28, px, lowY0 + 0.35, pz);
    b.box('stone', 1.22, 0.34, 1.22, px, lowY0 + lowH - 0.2, pz);
    b.box('brass', 1.1, 0.08, 1.1, px, lowY0 + 3.1, pz);
    b.box('brass', 1.1, 0.08, 1.1, px, lowY0 + 5.6, pz);
  }
  // string courses and cornices
  b.box('stone', lowW + 0.45, 0.28, lowW + 0.45, 0, lowY0 + lowH - 0.35, 0);
  b.box('stoneDark', lowW + 0.85, 0.42, lowW + 0.85, 0, lowY0 + lowH + 0.21, 0);
  b.box('brass', lowW + 0.9, 0.1, lowW + 0.9, 0, lowY0 + lowH + 0.47, 0);
  // decorative frieze band under cornice
  for (let k = 0; k < 4; k++) {
    boxF(k, 'woodDark', 5.6, 0.42, 0.12, 0, lowY0 + lowH - 0.85, lowW / 2 + 0.06);
    for (let i = -3; i <= 3; i++) {
      addFace(k, new THREE.BoxGeometry(0.28, 0.3, 0.1), 'brass', [i * 0.8, lowY0 + lowH - 0.85, lowW / 2 + 0.13]);
    }
  }
  // faint vertical pilasters on lower faces between door and windows
  for (let k = 0; k < 4; k++) {
    for (const s of [-1, 1]) {
      boxF(k, 'stone', 0.44, lowH - 0.9, 0.3, s * 2.95, lowY0 + lowH / 2 - 0.05, lowW / 2 + 0.1);
      boxF(k, 'stone', 0.62, 0.26, 0.42, s * 2.95, lowY0 + 0.55, lowW / 2 + 0.12);
    }
  }
  const LOW_FACE = lowW / 2;

  // ================================================================ entrances (four faces)
  for (let k = 0; k < 4; k++) {
    // grand stairs descending from the platform
    for (let i = 0; i < 4; i++) {
      const topY = BASE - i * 0.29;
      const h = 0.29;
      boxF(k, i % 2 ? 'stone' : 'stoneWarm', 3.9 - i * 0.12, h + 0.02, 0.55, 0, topY - h / 2, LOW_FACE + 0.5 + i * 0.55);
    }
    // cheek walls flanking stairs
    for (const s of [-1, 1]) {
      boxF(k, 'stoneDark', 0.42, 1.35, 2.6, s * 2.08, 0.67, LOW_FACE + 1.18);
      boxF(k, 'stone', 0.56, 0.22, 2.75, s * 2.08, 1.44, LOW_FACE + 1.18);
      addFace(k, new THREE.SphereGeometry(0.24, 10, 8), 'brass', [s * 2.08, 1.72, LOW_FACE + 2.42]);
      // small lamp post at the stair foot
      addFace(k, new THREE.CylinderGeometry(0.07, 0.09, 2.5, 8), 'iron', [s * 2.08, 2.3, LOW_FACE + 2.42]);
      addFace(k, new THREE.BoxGeometry(0.42, 0.06, 0.42), 'iron', [s * 2.08, 3.52, LOW_FACE + 2.42]);
      addFace(k, new THREE.SphereGeometry(0.19, 10, 8), 'lampGlass', [s * 2.08, 3.72, LOW_FACE + 2.42], [0, 0, 0], [1, 1.25, 1]);
      addFace(k, new THREE.ConeGeometry(0.24, 0.22, 8), 'brass', [s * 2.08, 3.98, LOW_FACE + 2.42]);
    }
    // door arch and doors
    const doorW = 2.15, doorH = 3.35;
    addFace(k, makeArchGeometry(doorW, doorH, 0.22, 0.62), 'woodDark', [0, BASE, LOW_FACE + 0.02]);
    // door planks / brass straps and studs
    for (const s of [-1, 1]) {
      boxF(k, 'brass', 0.1, 2.25, 0.06, s * 0.5, BASE + 1.12, LOW_FACE + 0.16);
      boxF(k, 'brass', 0.86, 0.1, 0.06, s * 0.5, BASE + 0.55, LOW_FACE + 0.16);
      boxF(k, 'brass', 0.86, 0.1, 0.06, s * 0.5, BASE + 1.85, LOW_FACE + 0.16);
      addFace(k, new THREE.SphereGeometry(0.075, 8, 6), 'gold', [s * 0.2, BASE + 1.3, LOW_FACE + 0.22]);
      addFace(k, new THREE.CylinderGeometry(0.035, 0.035, 0.34, 8), 'gold', [s * 0.14, BASE + 1.28, LOW_FACE + 0.22]);
    }
    // door lintel fanlight: glowing arch panes
    addFace(k, makeArchGeometry(doorW - 0.5, 0.62, 0.05, 0.6), 'windowWarm', [0, BASE + 2.74, LOW_FACE + 0.08]);
    for (let i = -2; i <= 2; i++) {
      boxF(k, 'woodDark', 0.055, 0.62, 0.06, i * 0.33, BASE + 3.0, LOW_FACE + 0.13);
    }
    // stone arch frame
    addFace(k, makeArchFrameGeometry(doorW, doorH, 0.3, 0.42), 'stone', [0, BASE, LOW_FACE + 0.06]);
    // keystone
    boxF(k, 'stoneDark', 0.42, 0.55, 0.5, 0, BASE + doorH + 0.2, LOW_FACE + 0.27);
    addFace(k, new THREE.SphereGeometry(0.17, 10, 8), 'gold', [0, BASE + doorH + 0.22, LOW_FACE + 0.55]);
    // flanking columns & lamps
    for (const s of [-1, 1]) {
      addFace(k, new THREE.CylinderGeometry(0.18, 0.24, 3.5, 10), 'stone', [s * (doorW / 2 + 0.62), BASE + 1.75, LOW_FACE + 0.32]);
      boxF(k, 'stone', 0.62, 0.26, 0.62, s * (doorW / 2 + 0.62), BASE + 0.14, LOW_FACE + 0.32);
      boxF(k, 'stone', 0.62, 0.24, 0.62, s * (doorW / 2 + 0.62), BASE + 3.55, LOW_FACE + 0.32);
      // wall lantern bracket
      boxF(k, 'brass', 0.1, 0.1, 0.55, s * (doorW / 2 + 0.95), BASE + 2.75, LOW_FACE + 0.26);
      boxF(k, 'iron', 0.28, 0.06, 0.28, s * (doorW / 2 + 0.95), BASE + 2.62, LOW_FACE + 0.52);
      addFace(k, new THREE.SphereGeometry(0.17, 10, 8), 'lampGlass', [s * (doorW / 2 + 0.95), BASE + 2.42, LOW_FACE + 0.52], [0, 0, 0], [1, 1.2, 1]);
      addFace(k, new THREE.ConeGeometry(0.22, 0.2, 8), 'brass', [s * (doorW / 2 + 0.95), BASE + 2.2, LOW_FACE + 0.52], [Math.PI, 0, 0]);
    }
    // pediment over the portal
    addFace(k, makeGablePrism(4.6, 1.05, 0.7), 'stone', [0, BASE + doorH + 0.72, LOW_FACE + 0.18], [0, 0, 0]);
    boxF(k, 'stoneDark', 5.1, 0.22, 1.0, 0, BASE + doorH + 0.68, LOW_FACE + 0.25);
    // circular medallion in the pediment
    addFace(k, new THREE.CylinderGeometry(0.36, 0.36, 0.12, 20), 'brass', [0, BASE + doorH + 1.22, LOW_FACE + 0.56], [Math.PI / 2, 0, 0]);
    addFace(k, new THREE.CylinderGeometry(0.24, 0.24, 0.15, 20), 'gold', [0, BASE + doorH + 1.22, LOW_FACE + 0.58], [Math.PI / 2, 0, 0]);
    // lower arched windows
    for (const s of [-1, 1]) {
      const wx = s * 1.85, wy = BASE + 5.05;
      addFace(k, makeArchGeometry(0.86, 1.72, 0.06, 0.62), 'windowWarm', [wx, wy, LOW_FACE + 0.05]);
      addFace(k, makeArchFrameGeometry(0.86, 1.72, 0.16, 0.2), 'stone', [wx, wy, LOW_FACE + 0.08]);
      boxF(k, 'woodDark', 0.07, 1.55, 0.07, wx, wy + 0.82, LOW_FACE + 0.14);
      boxF(k, 'woodDark', 0.86, 0.07, 0.07, wx, wy + 0.88, LOW_FACE + 0.14);
      boxF(k, 'stoneDark', 1.35, 0.18, 0.36, wx, wy - 0.12, LOW_FACE + 0.16);
      // flower box
      boxF(k, 'woodRed', 1.15, 0.26, 0.3, wx, wy - 0.34, LOW_FACE + 0.3);
      for (let i = -2; i <= 2; i++) {
        addFace(k, new THREE.SphereGeometry(0.13, 6, 5), i % 2 ? 'awningPlum' : 'awningRed', [wx + i * 0.22, wy - 0.16, LOW_FACE + 0.34]);
        addFace(k, new THREE.SphereGeometry(0.11, 6, 5), 'paintedGreen', [wx + i * 0.22 + 0.05, wy - 0.22, LOW_FACE + 0.26]);
      }
    }
  }

  // ================================================================ clock shaft
  const shaftW = 6.4, shaftY0 = BASE + lowH + 0.5, shaftY1 = 21.7;
  const shaftH = shaftY1 - shaftY0;
  b.box('plasterCream', shaftW, shaftH, shaftW, 0, shaftY0 + shaftH / 2, 0);
  const SH = shaftW / 2;
  // corner stone quoins with brass bands
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const px = sx * (SH - 0.02), pz = sz * (SH - 0.02);
    b.box('stone', 0.82, shaftH, 0.82, px, shaftY0 + shaftH / 2, pz);
    for (let yy = shaftY0 + 0.7; yy < shaftY1 - 0.4; yy += 1.55) {
      b.box('stoneDark', 0.94, 0.34, 0.94, px, yy, pz);
      b.box('brass', 0.86, 0.07, 0.86, px, yy + 0.24, pz);
    }
    b.box('stone', 1.06, 0.42, 1.06, px, shaftY0 + 0.35, pz);
    b.box('stone', 1.02, 0.42, 1.02, px, shaftY1 - 0.25, pz);
  }
  // shaft base + top bands
  b.box('stone', shaftW + 0.5, 0.36, shaftW + 0.5, 0, shaftY0 + 0.2, 0);
  b.box('brass', shaftW + 0.56, 0.09, shaftW + 0.56, 0, shaftY0 + 0.44, 0);
  b.box('stone', shaftW + 0.55, 0.4, shaftW + 0.55, 0, 12.62, 0);
  b.box('brass', shaftW + 0.62, 0.1, shaftW + 0.62, 0, 12.9, 0);
  b.box('stone', shaftW + 0.5, 0.32, shaftW + 0.5, 0, 18.8, 0);
  b.box('brass', shaftW + 0.56, 0.09, shaftW + 0.56, 0, 19.0, 0);
  // large cornice crowning the clock stage
  b.box('stoneDark', shaftW + 1.15, 0.42, shaftW + 1.15, 0, 21.25, 0);
  b.box('stone', shaftW + 1.55, 0.4, shaftW + 1.55, 0, 21.66, 0);
  b.box('brass', shaftW + 1.6, 0.1, shaftW + 1.6, 0, 21.9, 0);
  for (let i = -3; i <= 3; i++) {
    b.box('stone', 0.34, 0.3, 0.5, i * 1.05, 21.25, shaftW / 2 + 0.6);
    b.box('stone', 0.34, 0.3, 0.5, i * 1.05, 21.25, -shaftW / 2 - 0.6);
    b.box('stone', 0.5, 0.3, 0.34, shaftW / 2 + 0.6, 21.25, i * 1.05);
    b.box('stone', 0.5, 0.3, 0.34, -shaftW / 2 - 0.6, 21.25, i * 1.05);
  }

  // clock faces: stone panels, dials, bezels, corner rosettes
  for (let k = 0; k < 4; k++) {
    // projecting frame panel
    boxF(k, 'stoneWarm', 5.75, 5.75, 0.34, 0, CLOCK_Y, SH + 0.17);
    boxF(k, 'stoneDark', 6.05, 0.3, 0.46, 0, CLOCK_Y + 2.92, SH + 0.2);
    boxF(k, 'stoneDark', 6.05, 0.3, 0.46, 0, CLOCK_Y - 2.92, SH + 0.2);
    boxF(k, 'stoneDark', 0.3, 5.75, 0.46, -2.88, CLOCK_Y, SH + 0.2);
    boxF(k, 'stoneDark', 0.3, 5.75, 0.46, 2.88, CLOCK_Y, SH + 0.2);
    // dial face (textured enamel)
    addFace(k, new THREE.CircleGeometry(DIAL_R + 0.12, 64), 'stoneDark', [0, CLOCK_Y, SH + 0.345]);
    addFace(k, new THREE.CircleGeometry(DIAL_R, 64), 'dial', [0, CLOCK_Y, DIAL_Z + 0.02]);
    // brass bezel ring + outer decorative ring
    addFace(k, makeRing(DIAL_R + 0.1, 0.12, 64, 8), 'brass', [0, CLOCK_Y, DIAL_Z + 0.04]);
    addFace(k, makeRing(DIAL_R + 0.36, 0.055, 64, 6), 'brassPolished', [0, CLOCK_Y, DIAL_Z + 0.0]);
    // spandrel rosettes and corner brackets
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      addFace(k, new THREE.CylinderGeometry(0.24, 0.24, 0.12, 16), 'brass', [sx * 2.42, CLOCK_Y + sy * 2.42, SH + 0.42], [Math.PI / 2, 0, 0]);
      addFace(k, new THREE.CylinderGeometry(0.11, 0.11, 0.16, 12), 'gold', [sx * 2.42, CLOCK_Y + sy * 2.42, SH + 0.46], [Math.PI / 2, 0, 0]);
      // filigree corner plates
      addFace(k, new THREE.TorusGeometry(0.54, 0.035, 6, 22, Math.PI * 0.5), 'brass', [sx * 2.48, CLOCK_Y + sy * 2.48, SH + 0.44], [0, 0, sx * sy > 0 ? -Math.PI * 0.5 : Math.PI]);
    }
    // little columns/scrolls either side of dial
    for (const s of [-1, 1]) {
      addFace(k, new THREE.CylinderGeometry(0.1, 0.1, 3.6, 10), 'brass', [s * (DIAL_R + 0.82), CLOCK_Y, SH + 0.42]);
      addFace(k, new THREE.SphereGeometry(0.15, 10, 8), 'brassPolished', [s * (DIAL_R + 0.82), CLOCK_Y + 1.85, SH + 0.42]);
      addFace(k, new THREE.SphereGeometry(0.15, 10, 8), 'brassPolished', [s * (DIAL_R + 0.82), CLOCK_Y - 1.85, SH + 0.42]);
    }
    // narrow shaft windows above and below the clock panel
    for (const yy of [shaftY0 + 1.15, 20.2]) {
      addFace(k, makeArchGeometry(0.5, 1.25, 0.06, 0.64), 'windowWarm', [0, yy, SH + 0.04]);
      addFace(k, makeArchFrameGeometry(0.5, 1.25, 0.13, 0.16), 'stoneDark', [0, yy, SH + 0.06]);
      boxF(k, 'woodDark', 0.05, 1.1, 0.05, 0, yy + 0.55, SH + 0.11);
    }
  }

  // ================================================================ gallery balcony (y ~ 12.35)
  const GAL_Y = 12.35, GAL_HALF = 4.75;
  b.box('stone', GAL_HALF * 2, 0.32, GAL_HALF * 2, 0, GAL_Y, 0);
  b.box('wood', GAL_HALF * 2 + 0.12, 0.12, GAL_HALF * 2 + 0.12, 0, GAL_Y + 0.2, 0);
  b.box('stoneDark', GAL_HALF * 2 - 0.5, 0.28, GAL_HALF * 2 - 0.5, 0, GAL_Y - 0.26, 0);
  // corbel brackets under the gallery (every face)
  for (let k = 0; k < 4; k++) {
    for (let i = -3; i <= 3; i++) {
      const x = i * 1.28;
      const bx0 = x, bz0 = SH + 0.02, by0 = GAL_Y - 2.0;
      const bx1 = x, bz1 = GAL_HALF - 0.3, by1 = GAL_Y - 0.3;
      b.beam(faceMatrix(k), 'stoneDark', [bx0, by0, bz0], [bx1, by1, bz1], 0.28, 0.32);
      b.beam(faceMatrix(k), 'stone', [bx0, by0 + 0.65, bz0], [bx1, by1 - 0.34, bz1], 0.2, 0.24);
      b.addM(faceMatrix(k), new THREE.CylinderGeometry(0.2, 0.2, 0.34, 10), 'brass', [bx0, by0, bz0], [0, 0, Math.PI / 2]);
    }
  }
  // railing: iron posts + brass handrail around all 4 sides
  const RY = GAL_Y + 0.26;
  const railSegs = 16;
  for (let side = 0; side < 4; side++) {
    const P = faceMatrix(side);
    for (let i = 0; i <= railSegs; i++) {
      const x = lerp(-GAL_HALF + 0.12, GAL_HALF - 0.12, i / railSegs);
      const z = GAL_HALF - 0.12;
      b.addM(P, new THREE.CylinderGeometry(0.045, 0.045, 0.92, 6), 'iron', [x, RY + 0.46, z]);
      if (i < railSegs) {
        const x2 = lerp(-GAL_HALF + 0.12, GAL_HALF - 0.12, (i + 1) / railSegs);
        b.addM(P, new THREE.CylinderGeometry(0.022, 0.022, x2 - x, 5), 'iron', [(x + x2) / 2, RY + 0.46, z], [0, 0, Math.PI / 2]);
      }
    }
    b.addM(P, new THREE.BoxGeometry(GAL_HALF * 2 - 0.1, 0.1, 0.16), 'brass', [0, RY + 0.95, GAL_HALF - 0.12]);
    b.addM(P, new THREE.BoxGeometry(GAL_HALF * 2 - 0.1, 0.06, 0.1), 'iron', [0, RY + 0.5, GAL_HALF - 0.12]);
    for (const s of [-1, 1]) {
      b.addM(P, new THREE.CylinderGeometry(0.11, 0.13, 1.25, 8), 'stone', [s * (GAL_HALF - 0.12), RY + 0.62, GAL_HALF - 0.12]);
      b.addM(P, new THREE.SphereGeometry(0.19, 10, 8), 'brass', [s * (GAL_HALF - 0.12), RY + 1.35, GAL_HALF - 0.12]);
      b.addM(P, new THREE.ConeGeometry(0.16, 0.34, 8), 'brass', [s * (GAL_HALF - 0.12), RY + 1.6, GAL_HALF - 0.12]);
      // lantern hanging at corners
      b.addM(P, new THREE.SphereGeometry(0.2, 10, 8), 'lampGlass', [s * (GAL_HALF + 0.1), 11.35, GAL_HALF - 0.12], [0, 0, 0], [1, 1.3, 1]);
      b.addM(P, new THREE.ConeGeometry(0.26, 0.24, 8), 'brass', [s * (GAL_HALF + 0.1), 11.64, GAL_HALF - 0.12]);
      b.addM(P, new THREE.ConeGeometry(0.2, 0.18, 8), 'brass', [s * (GAL_HALF + 0.1), 11.08, GAL_HALF - 0.12], [Math.PI, 0, 0]);
      b.addM(P, new THREE.BoxGeometry(0.06, 0.06, 0.75), 'brass', [s * (GAL_HALF + 0.1), 11.86, GAL_HALF - 0.5]);
      b.addM(P, new THREE.BoxGeometry(0.06, 0.62, 0.06), 'iron', [s * (GAL_HALF + 0.1), 11.86, GAL_HALF - 0.14]);
      b.addM(P, new THREE.BoxGeometry(0.05, 0.05, 0.5), 'brass', [s * (GAL_HALF + 0.1), 11.7, GAL_HALF + 0.02]);
    }
  }

  // ================================================================ four corner turrets
  const turretPositions = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  for (const [sx, sz] of turretPositions) {
    const tx = sx * 3.15, tz = sz * 3.15;
    const R = 1.08;
    // corbelled base
    b.cylinder('stoneDark', R + 0.32, R - 0.05, 1.25, 10, tx, 9.25, tz);
    b.cylinder('stone', R + 0.4, R + 0.32, 0.3, 10, tx, 9.95, tz);
    // shaft
    b.cylinder('stoneWarm', R, R, 13.6, 12, tx, 9.9 + 6.8, tz);
    // bands
    for (const yy of [11.25, 14.2, 17.5, 20.6, 22.9]) {
      b.cylinder('stone', R + 0.1, R + 0.1, 0.28, 12, tx, yy, tz);
      b.cylinder('brass', R + 0.14, R + 0.14, 0.07, 12, tx, yy + 0.19, tz);
    }
    // cap
    b.cylinder('stone', R + 0.32, R + 0.16, 0.42, 12, tx, 23.6, tz);
    b.cylinder('brass', R + 0.36, R + 0.36, 0.1, 12, tx, 23.45, tz);
    // conical roof (octagonal facets)
    const cone = new THREE.ConeGeometry(R + 0.42, 4.5, 8, 1, false);
    b.addAt(cone, 'roofTealFlat', [tx, 23.82 + 2.25, tz], [0, Math.PI / 8, 0]);
    b.cylinder('gold', 0.11, 0.11, 0.5, 8, tx, 28.55, tz);
    b.sphere('gold', 0.2, 10, 8, tx, 28.85, tz);
    b.cylinder('brass', 0.035, 0.035, 1.3, 6, tx, 29.65, tz);
    b.sphere('gold', 0.1, 8, 6, tx, 30.35, tz);
    // tiny dormer windows on two outward faces of each turret
    const outAng = Math.atan2(tx, tz);
    for (const off of [-0.75, 0.75]) {
      const a = outAng + off;
      const rr = R - 0.02;
      for (const yy of [10.95, 14.9, 19.2, 21.6]) {
        const g = new THREE.Group();
        const wg = makeArchGeometry(0.36, 0.86, 0.05, 0.66);
        b.addM(trs([tx + Math.sin(a) * rr, yy, tz + Math.cos(a) * rr], [0, a, 0]), wg, 'windowWarm', [0, 0, 0]);
        b.addM(trs([tx + Math.sin(a) * rr, yy, tz + Math.cos(a) * rr], [0, a, 0]), makeArchFrameGeometry(0.36, 0.86, 0.1, 0.14), 'stoneDark', [0, 0, 0]);
      }
    }
  }

  // ================================================================ belfry
  const BEL_Y0 = 22.0, BEL_Y1 = 26.5;
  // octagonal stylobate
  b.cylinder('stoneDark', 3.25, 3.45, 0.42, 8, 0, BEL_Y0 - 0.05, 0, [0, Math.PI / 8, 0]);
  b.cylinder('stone', 3.0, 3.1, 0.26, 8, 0, BEL_Y0 + 0.25, 0, [0, Math.PI / 8, 0]);
  // 8 columns
  const colR = 2.72;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const cx = Math.sin(a) * colR, cz = Math.cos(a) * colR;
    b.cylinder('stone', 0.26, 0.3, 2.4, 10, cx, BEL_Y0 + 0.38 + 1.2, cz);
    b.cylinder('brass', 0.32, 0.32, 0.14, 10, cx, BEL_Y0 + 0.42, cz);
    b.cylinder('brass', 0.34, 0.34, 0.16, 10, cx, BEL_Y0 + 2.85, cz);
    b.box('brass', 0.72, 0.2, 0.72, cx, BEL_Y0 + 3.0, cz);
    b.cylinder('stone', 0.16, 0.2, 1.45, 10, cx, BEL_Y0 + 3.82, cz);
    b.box('stone', 0.6, 0.22, 0.6, cx, BEL_Y0 + 3.1, cz);
    b.box('stone', 0.7, 0.24, 0.7, cx, BEL_Y0 + 4.58, cz);
  }
  // ring beams top & bottom (octagonal)
  b.cylinder('stoneWarm', 3.12, 3.12, 0.4, 8, 0, BEL_Y1 - 0.1, 0, [0, Math.PI / 8, 0]);
  b.cylinder('brass', 3.2, 3.2, 0.11, 8, 0, BEL_Y1 + 0.16, 0, [0, Math.PI / 8, 0]);
  b.cylinder('stoneDark', 2.95, 2.95, 0.3, 8, 0, BEL_Y0 + 0.55, 0, [0, Math.PI / 8, 0]);
  // decorative brass arches on 8 sides
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * Math.PI / 4;
    const rr = 2.52;
    const P = trs([Math.sin(a) * rr, BEL_Y0 + 0.8, Math.cos(a) * rr], [0, a, 0]);
    b.addM(P, makeArchFrameGeometry(1.6, 2.25, 0.13, 0.16), 'brass', [0, 0, 0]);
    // little arch spandrel ornaments
    b.addM(P, new THREE.CylinderGeometry(0.1, 0.1, 0.08, 10), 'brassPolished', [0, 2.42, 0.05], [Math.PI / 2, 0, 0]);
  }
  // low balustrade between columns
  for (let i = 0; i < 8; i++) {
    const a0 = i * Math.PI / 4, a1 = (i + 1) * Math.PI / 4;
    const x0 = Math.sin(a0) * 2.86, z0 = Math.cos(a0) * 2.86;
    const x1 = Math.sin(a1) * 2.86, z1 = Math.cos(a1) * 2.86;
    b.beam(null, 'stone', [x0, BEL_Y0 + 1.32, z0], [x1, BEL_Y0 + 1.32, z1], 0.16, 0.2);
    b.beam(null, 'stone', [x0, BEL_Y0 + 0.76, z0], [x1, BEL_Y0 + 0.76, z1], 0.12, 0.14);
  }
  // bell yoke and interior bell (static, warmly lit)
  b.box('woodDark', 0.4, 0.36, 5.5, 0, BEL_Y1 - 0.15, 0);
  b.box('iron', 0.7, 0.5, 0.7, 0, BEL_Y1 - 0.55, 0);
  const bellGeo = makeBellGeometry(1.25, 2.05);
  b.addAt(bellGeo, 'bell', [0, 24.15, 0]);
  b.addAt(makeRing(1.38, 0.07, 24, 8), 'brass', [0, 24.05, 0], [Math.PI / 2, 0, 0]);
  b.sphere('iron', 0.2, 10, 8, 0, 24.55, 0);
  b.cylinder('iron', 0.05, 0.05, 0.8, 6, 0.22, 24.0, 0.12);
  b.sphere('iron', 0.16, 8, 6, 0.3, 23.6, 0.16);
  // interior warm light orb (glowing "aether lamp") under bell to illuminate belfry
  b.sphere('windowGold', 0.3, 12, 10, 0, 24.2, 0);

  // ================================================================ great roof & finial
  const ROOF_Y = 26.75, ROOF_R = 3.75, ROOF_H = 7.6;
  b.cylinder('brass', 3.95, 4.05, 0.3, 8, 0, ROOF_Y + 0.02, 0, [0, Math.PI / 8, 0]);
  b.addAt(makeOnionRoof(ROOF_R, ROOF_H, 8, 'ogee'), 'roofTealFlat', [0, ROOF_Y + 0.2, 0], [0, Math.PI / 8, 0]);
  // brass ribs hugging the dome at a few heights
  const roofProfile = (t) => {
    let r = ROOF_R * Math.pow(1 - t, 0.72) * (1 + 0.38 * Math.sin(t * Math.PI) * (1 - t) * 1.8) + ROOF_R * 0.18 * Math.sin(t * Math.PI * 2) * (1 - t);
    return Math.max(0.02, r);
  };
  for (const t of [0.16, 0.36, 0.58, 0.78]) {
    const r = roofProfile(t) + 0.04;
    b.addAt(makeRing(r, 0.07 + 0.03 * (1 - t), 8, 6), 'brass', [0, ROOF_Y + 0.2 + t * ROOF_H, 0], [Math.PI / 2, 0, Math.PI / 8]);
  }
  // dormer eyes on the roof (four cardinal)
  for (let k = 0; k < 4; k++) {
    const P = faceMatrix(k);
    b.addM(P, new THREE.BoxGeometry(0.95, 0.95, 0.8), 'plasterCream', [0, ROOF_Y + 1.15, 3.28]);
    b.addM(P, new THREE.ConeGeometry(0.82, 0.8, 4), 'roofTealFlat', [0, ROOF_Y + 2.02, 3.36], [0, Math.PI / 4, 0]);
    b.addM(P, new THREE.CylinderGeometry(0.3, 0.3, 0.08, 20), 'brass', [0, ROOF_Y + 1.18, 3.7], [Math.PI / 2, 0, 0]);
    b.addM(P, new THREE.CircleGeometry(0.25, 20), 'windowGold', [0, ROOF_Y + 1.18, 3.75]);
  }
  // finial: stacked orbs + needle + golden star/arrow weather vane
  const TOP = ROOF_Y + 0.2 + ROOF_H;
  b.cylinder('brass', 0.42, 0.52, 0.42, 12, 0, TOP + 0.15, 0);
  b.sphere('brassPolished', 0.5, 16, 12, 0, TOP + 0.72, 0);
  b.sphere('gold', 0.3, 14, 10, 0, TOP + 1.35, 0);
  b.cylinder('brass', 0.1, 0.16, 1.0, 10, 0, TOP + 1.95, 0);
  b.sphere('gold', 0.16, 12, 8, 0, TOP + 2.5, 0);
  b.cylinder('brass', 0.035, 0.055, 2.4, 6, 0, TOP + 3.7, 0);
  // decorative sunburst: 8 golden rays around a central orb
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const len = i % 2 ? 0.72 : 1.02;
    b.beam(null, 'gold', [Math.cos(a) * 0.24, TOP + 2.5, Math.sin(a) * 0.24], [Math.cos(a) * (0.3 + len), TOP + 2.5, Math.sin(a) * (0.3 + len)], 0.075, 0.075, true);
  }
  // weather vane arrow, pivot above the sunburst
  b.cylinder('brass', 0.06, 0.06, 0.5, 8, 0, TOP + 4.25, 0);
  b.box('brassPolished', 1.7, 0.07, 0.07, 0, TOP + 4.6, 0);
  b.addAt(new THREE.ConeGeometry(0.18, 0.5, 6), 'gold', [0.95, TOP + 4.6, 0], [0, 0, -Math.PI / 2]);
  b.box('brassPolished', 0.06, 0.62, 0.06, -0.76, TOP + 4.6, 0);
  b.beam(null, 'brassPolished', [-0.6, TOP + 4.4, 0], [-0.95, TOP + 4.6, 0], 0.06, 0.06, true);
  b.beam(null, 'brassPolished', [-0.6, TOP + 4.8, 0], [-0.95, TOP + 4.6, 0], 0.06, 0.06, true);
  // four pennant flags around the finial mast (dynamic flags separate) - static collars
  b.cylinder('gold', 0.09, 0.09, 0.16, 8, 0, TOP + 2.72, 0);

  // ================================================================ exterior drive shaft & pipes
  // vertical brass drive shaft on the +X/+Z-facing corner for a sense of exposed mechanics
  b.cylinder('brassPolished', 0.12, 0.12, 12.0, 10, 3.95, 9.2 + 6.0, 2.15);
  for (let yy = 9.8; yy < 21.2; yy += 1.7) {
    b.cylinder('brass', 0.26, 0.26, 0.22, 12, 3.95, yy, 2.15);
    b.box('iron', 0.7, 0.14, 0.2, 3.78, yy + 0.45, 2.15);
  }
  // copper pipes descending along +X face corners
  for (const zz of [-2.55, 2.65]) {
    b.cylinder('copper', 0.09, 0.09, 11.6, 8, SH + 0.22, 8.9 + 5.8, zz);
    b.cylinder('copperAged', 0.14, 0.14, 0.24, 8, SH + 0.22, 9.5, zz);
    b.cylinder('copperAged', 0.14, 0.14, 0.24, 8, SH + 0.22, 14.3, zz);
  }
  // external pipe elbow into the movement alcove
  b.cylinder('copper', 0.08, 0.08, 1.2, 8, SH + 0.22, 11.0, 1.5);

  // movement alcove on +X face (below gallery, y 8.9..12.1)
  const alcY = 10.35;
  const PX = trs([0, 0, 0], [0, Math.PI / 2, 0]); // +Z local -> +X world
  b.addM(PX, new THREE.BoxGeometry(3.5, 2.45, 0.26), 'stoneDark', [0, alcY, SH + 0.1]);
  b.addM(PX, new THREE.BoxGeometry(2.95, 2.0, 0.08), 'woodDark', [0, alcY, SH + 0.2]);
  // interior backplate brass panel
  b.addM(PX, new THREE.BoxGeometry(2.75, 1.82, 0.06), 'bronze', [0, alcY, SH + 0.27]);
  // frame bars (brass) around glass
  for (const s of [-1, 1]) {
    b.addM(PX, new THREE.BoxGeometry(0.16, 2.3, 0.2), 'brass', [s * 1.6, alcY, SH + 0.42]);
    b.addM(PX, new THREE.BoxGeometry(3.4, 0.16, 0.2), 'brass', [0, alcY + s * 1.1, SH + 0.42]);
  }
  for (const [rx, ry] of [[-1.52, 1.02], [1.52, 1.02], [-1.52, -1.02], [1.52, -1.02]]) {
    b.addM(PX, new THREE.SphereGeometry(0.1, 8, 6), 'gold', [rx, alcY + ry, SH + 0.5]);
  }
  // glass pane
  b.addM(PX, new THREE.PlaneGeometry(3.02, 2.02), 'glass', [0, alcY, SH + 0.47]);
  // header plaque
  b.addM(PX, new THREE.BoxGeometry(2.2, 0.42, 0.16), 'brass', [0, alcY + 1.55, SH + 0.45]);

  // hanging sign bracket near entrance: "AURELIA HOROLOGIUM" plaque on +X face
  const PXp = trs([0, 0, 0], [0, Math.PI / 2, 0]);
  b.addM(PXp, new THREE.BoxGeometry(3.6, 0.95, 0.16), 'brassDark', [0, 7.75, SH + 0.35]);
  b.addM(PXp, new THREE.BoxGeometry(3.35, 0.72, 0.2), 'woodDark', [0, 7.75, SH + 0.38]);
  for (const s of [-1, 1]) {
    b.addM(PXp, new THREE.SphereGeometry(0.09, 8, 6), 'gold', [s * 1.56, 8.12, SH + 0.5]);
    b.addM(PXp, new THREE.SphereGeometry(0.09, 8, 6), 'gold', [s * 1.56, 7.38, SH + 0.5]);
  }

  // ================================================================ build & dynamic clock hands
  const staticGroup = b.build('tower');
  root.add(staticGroup);

  const handsRoot = new THREE.Group();
  handsRoot.name = 'clockHands';
  root.add(handsRoot);
  const hourMat = new THREE.MeshStandardMaterial({ color: 0x14110f, metalness: 0.85, roughness: 0.32, emissive: 0x3a2408, emissiveIntensity: 0.25 });
  const minuteMat = new THREE.MeshStandardMaterial({ color: 0x1c1713, metalness: 0.85, roughness: 0.28, emissive: 0x4a2d08, emissiveIntensity: 0.3 });
  const hubMat = M.brassPolished;
  const hourGeo = handGeometry(1.42, 0.34, 0.24, 0.1);
  const minuteGeo = handGeometry(2.08, 0.4, 0.17, 0.065);
  const counterMat = new THREE.MeshStandardMaterial({ color: 0xb08a4a, metalness: 0.95, roughness: 0.25 });
  const hands = [];
  for (let k = 0; k < 4; k++) {
    const face = new THREE.Group();
    face.position.set(0, CLOCK_Y, 0);
    face.rotation.y = k * Math.PI / 2;
    face.name = `clockFace${k}`;
    const hp = new THREE.Group(); hp.position.z = DIAL_Z + 0.1;
    const hMesh = new THREE.Mesh(hourGeo, hourMat); hMesh.castShadow = true; hMesh.receiveShadow = true;
    hp.add(hMesh);
    const hHub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 16), hubMat);
    hHub.rotation.x = Math.PI / 2; hHub.position.z = 0.05; hp.add(hHub);
    const hc = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), counterMat); hc.position.set(0, -0.1, 0.02); hp.add(hc);
    face.add(hp);

    const mp = new THREE.Group(); mp.position.z = DIAL_Z + 0.19;
    const mMesh = new THREE.Mesh(minuteGeo, minuteMat); mMesh.castShadow = true; mMesh.receiveShadow = true;
    mp.add(mMesh);
    const mHub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.13, 16), hubMat);
    mHub.rotation.x = Math.PI / 2; mHub.position.z = 0.05; mp.add(mHub);
    const mc = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), counterMat); mc.position.set(0, -0.1, 0.02); mp.add(mc);
    face.add(mp);
    handsRoot.add(face);
    hands.push({ face, hour: hp, minute: mp });
  }

  // selection metadata
  root.userData.selectable = {
    id: 'clocktower',
    title: 'The Aurelia Horologium',
    subtitle: 'Civic timepiece · est. MDCCCLXXXVII',
    description: 'The celestial clock tower at the heart of Aurelia. Its four enamel dials are driven by a single brass movement, wound daily by the town\'s aether engine.',
    focus: { position: [0, 34, 0], distance: 62, height: 18 },
  };

  // Animated flags on the finial
  return {
    root, hands, clockY: CLOCK_Y, topY: WORLD.groundY + TOP + 4.8,
    update(hours) {
      const h = ((hours % 12) + 12) % 12;
      const m = (hours % 1) * 60;
      const hourAng = (h / 12 + m / 720) * TAU;
      const minAng = (m / 60) * TAU;
      for (const f of hands) {
        f.hour.rotation.z = -hourAng;
        f.minute.rotation.z = -minAng;
      }
    },
  };
}

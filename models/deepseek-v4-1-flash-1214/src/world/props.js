// Reusable street furniture and small props assembled into a StaticBuilder.
import * as THREE from 'three';
import { trs } from '../core/builder.js';
import { TAU } from '../core/utils.js';

// Classic Victorian lantern post. Built in local coords and placed at (x,y,z).
export function addLampPost(b, x, y, z, { h = 3.3, ry = 0, double = false, mat = 'iron', glass = 'lampGlass', baseMat = 'stoneDark', scale = 1 } = {}) {
  const P = trs([x, y, z], [0, ry, 0], [scale, scale, scale]);
  b.addM(P, new THREE.CylinderGeometry(0.26, 0.34, 0.3, 8), baseMat, [0, 0.13, 0]);
  b.addM(P, new THREE.CylinderGeometry(0.16, 0.24, 0.3, 8), baseMat, [0, 0.42, 0]);
  b.addM(P, new THREE.CylinderGeometry(0.065, 0.1, h - 0.55, 8), mat, [0, 0.55 + (h - 0.55) / 2, 0]);
  b.addM(P, new THREE.TorusGeometry(0.11, 0.035, 6, 10), 'brass', [0, 0.62, 0], [Math.PI / 2, 0, 0]);
  b.addM(P, new THREE.TorusGeometry(0.085, 0.03, 6, 10), 'brass', [0, h - 0.45, 0], [Math.PI / 2, 0, 0]);
  const lantern = (ox, oy, oz) => {
    // bracket arm
    b.addM(P, new THREE.BoxGeometry(0.06, 0.06, Math.abs(ox) + 0.05), mat, [ox * 0.5, oy + 0.55, oz]);
    b.addM(P, new THREE.CylinderGeometry(0.045, 0.045, 0.32, 6), mat, [ox, oy + 0.36, oz]);
    // cap + finial
    b.addM(P, new THREE.ConeGeometry(0.25, 0.2, 4), mat, [ox, oy + 0.26, oz], [0, Math.PI / 4, 0]);
    b.addM(P, new THREE.SphereGeometry(0.055, 8, 6), 'brass', [ox, oy + 0.4, oz]);
    b.addM(P, new THREE.BoxGeometry(0.3, 0.36, 0.3), glass, [ox, oy, oz]);
    // corner frame
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b.addM(P, new THREE.BoxGeometry(0.035, 0.4, 0.035), mat, [ox + sx * 0.16, oy, oz + sz * 0.16]);
    }
    b.addM(P, new THREE.BoxGeometry(0.36, 0.04, 0.36), mat, [ox, oy - 0.2, oz]);
    b.addM(P, new THREE.CylinderGeometry(0.035, 0.06, 0.14, 6), mat, [ox, oy - 0.28, oz]);
  };
  const topY = 0.55 + (h - 0.55) - 0.35;
  lantern(0, topY, 0);
  if (double) {
    lantern(0.48, topY - 0.06, 0); lantern(-0.48, topY - 0.06, 0);
  }
  return [x, y + topY * scale, z];
}

// Curved-armed deco lamp (for plazas / bridges)
export function addDecoLamp(b, x, y, z, { h = 3.6, ry = 0, scale = 1 } = {}) {
  const P = trs([x, y, z], [0, ry, 0], [scale, scale, scale]);
  b.addM(P, new THREE.CylinderGeometry(0.24, 0.4, 0.35, 8), 'stoneWarm', [0, 0.16, 0]);
  b.addM(P, new THREE.CylinderGeometry(0.1, 0.2, 0.5, 8), 'stoneWarm', [0, 0.55, 0]);
  b.addM(P, new THREE.CylinderGeometry(0.05, 0.085, h - 0.8, 8), 'iron', [0, 0.8 + (h - 0.8) / 2, 0]);
  for (const yy of [0.95, h * 0.55, h - 0.3]) b.addM(P, new THREE.TorusGeometry(0.085, 0.035, 6, 10), 'brass', [0, yy, 0], [Math.PI / 2, 0, 0]);
  // globe
  b.addM(P, new THREE.SphereGeometry(0.24, 12, 10), 'lampGlass', [0, h, 0], [0, 0, 0], [1, 1.15, 1]);
  b.addM(P, new THREE.TorusGeometry(0.24, 0.035, 6, 12), 'brass', [0, h, 0], [Math.PI / 2, 0, 0]);
  b.addM(P, new THREE.ConeGeometry(0.16, 0.22, 8), 'brass', [0, h + 0.33, 0]);
  b.addM(P, new THREE.SphereGeometry(0.055, 8, 6), 'gold', [0, h + 0.47, 0]);
  return [x, y + h * scale, z];
}

export function addBench(b, x, y, z, ry = 0) {
  const P = trs([x, y, z], [0, ry, 0]);
  for (let i = 0; i < 3; i++) b.addM(P, new THREE.BoxGeometry(1.55, 0.055, 0.14), 'woodLight', [0, 0.46, -0.14 + i * 0.16]);
  for (let i = 0; i < 3; i++) b.addM(P, new THREE.BoxGeometry(1.55, 0.13, 0.05), 'woodLight', [0, 0.68 + i * 0.17, -0.28 - i * 0.02], [-0.14, 0, 0]);
  for (const sx of [-0.66, 0.66]) {
    b.addM(P, new THREE.BoxGeometry(0.07, 0.46, 0.44), 'iron', [sx, 0.23, -0.02]);
    b.addM(P, new THREE.BoxGeometry(0.07, 0.52, 0.07), 'iron', [sx, 0.72, -0.3], [-0.14, 0, 0]);
    b.addM(P, new THREE.BoxGeometry(0.09, 0.06, 0.56), 'iron', [sx, 0.63, -0.02]);
    b.addM(P, new THREE.SphereGeometry(0.055, 8, 6), 'brass', [sx, 0.9, -0.34]);
  }
}

export function addBarrel(b, x, y, z, s = 1, ry = 0) {
  const P = trs([x, y, z], [0, ry, 0], [s, s, s]);
  b.addM(P, new THREE.CylinderGeometry(0.3, 0.3, 0.72, 10), 'wood', [0, 0.36, 0], [0, 0, 0], [1, 1, 1]);
  b.addM(P, new THREE.CylinderGeometry(0.33, 0.33, 0.36, 10), 'wood', [0, 0.36, 0]);
  for (const yy of [0.1, 0.62]) b.addM(P, new THREE.CylinderGeometry(0.335, 0.335, 0.06, 12), 'iron', [0, yy, 0]);
  b.addM(P, new THREE.CylinderGeometry(0.28, 0.28, 0.03, 10), 'woodDark', [0, 0.735, 0]);
}

export function addCrate(b, x, y, z, s = 0.6, ry = 0, mat = 'woodLight') {
  const P = trs([x, y + s / 2, z], [0, ry, 0]);
  b.addM(P, new THREE.BoxGeometry(s, s, s), mat, [0, 0, 0]);
  for (const side of [-1, 1]) {
    b.addM(P, new THREE.BoxGeometry(s + 0.04, 0.07, 0.07), 'woodDark', [0, side * (s / 2 - 0.05), s / 2 + 0.01]);
    b.addM(P, new THREE.BoxGeometry(s + 0.04, 0.07, 0.07), 'woodDark', [0, side * (s / 2 - 0.05), -s / 2 - 0.01]);
    b.addM(P, new THREE.BoxGeometry(0.07, s + 0.04, 0.07), 'woodDark', [side * (s / 2 - 0.05), 0, s / 2 + 0.01]);
  }
  b.addM(P, new THREE.BoxGeometry(0.06, s * 1.25, 0.05), 'woodDark', [0, 0, s / 2 + 0.02], [0, 0, Math.PI / 4]);
}

// Adds a little window flower box in a parent (house-local) frame. Front faces +Z.
const FLOWER_MATS = ['paintedRed', 'awningOchre', 'plasterLilac', 'paintedCream', 'plasterRose'];
export function addFlowerBox(b, P, x, y, z, width = 0.9) {
  b.addM(P, new THREE.BoxGeometry(width, 0.2, 0.24), 'woodDark', [x, y, z]);
  b.addM(P, new THREE.BoxGeometry(width + 0.06, 0.05, 0.28), 'wood', [x, y + 0.11, z]);
  const n = Math.max(3, Math.round(width / 0.2));
  for (let i = 0; i < n; i++) {
    const px = x - width * 0.42 + (i / (n - 1)) * width * 0.84;
    const pz = z + (i % 2 ? 0.05 : -0.04);
    b.addM(P, new THREE.ConeGeometry(0.075, 0.2, 5), 'paintedGreen', [px, y + 0.2, pz], [0, i * 1.3, 0]);
    b.addM(P, new THREE.SphereGeometry(0.07, 6, 5), FLOWER_MATS[(i + Math.round(x * 10)) % FLOWER_MATS.length], [px, y + 0.32 + (i % 2) * 0.04, pz]);
  }
}

// Planter / small shrub in a stone box
export function addPlanter(b, x, y, z, w = 1.3, d = 0.55, h = 0.5, bloom = true) {
  const P = trs([x, y, z]);
  b.addM(P, new THREE.BoxGeometry(w, h, d), 'stoneWarm', [0, h / 2, 0]);
  b.addM(P, new THREE.BoxGeometry(w + 0.12, 0.1, d + 0.12), 'stone', [0, h + 0.02, 0]);
  const n = Math.max(3, Math.round(w / 0.26));
  for (let i = 0; i < n; i++) {
    const px = -w * 0.42 + (i / (n - 1)) * w * 0.84;
    const pz = ((i % 2) - 0.5) * d * 0.35;
    b.addM(P, new THREE.IcosahedronGeometry(0.23 + (i % 3) * 0.045, 1), 'paintedGreen', [px, h + 0.2, pz], [i, i * 0.7, 0], [1, 0.85, 1]);
    if (bloom) {
      for (let k = 0; k < 2; k++) {
        const fm = FLOWER_MATS[(i + k * 2) % FLOWER_MATS.length];
        b.addM(P, new THREE.SphereGeometry(0.06, 6, 5), fm, [px + (k ? 0.1 : -0.08), h + 0.36 + k * 0.05, pz + (k ? 0.08 : -0.05)]);
      }
    }
  }
}

// A market stall with striped awning, goods and a little painted sign.
export function addMarketStall(b, M, x, y, z, ry, awningMat, signIdx, rng) {
  const P = trs([x, y, z], [0, ry, 0]);
  // posts
  for (const sx of [-1.05, 1.05]) for (const sz of [-0.62, 0.62]) {
    const hh = sz > 0 ? 2.25 : 2.65;
    b.addM(P, new THREE.BoxGeometry(0.09, hh, 0.09), 'woodDark', [sx, hh / 2, sz]);
  }
  // counter
  b.addM(P, new THREE.BoxGeometry(2.2, 0.12, 0.85), 'woodLight', [0, 1.02, 0.2]);
  b.addM(P, new THREE.BoxGeometry(2.1, 0.9, 0.7), 'wood', [0, 0.5, 0.2]);
  for (let i = 0; i < 5; i++) b.addM(P, new THREE.BoxGeometry(0.38, 0.72, 0.05), i % 2 ? 'woodLight' : 'wood', [-0.82 + i * 0.41, 0.5, 0.57]);
  // awning: striped slope (front lower)
  b.addM(P, new THREE.BoxGeometry(2.5, 0.06, 1.65), awningMat, [0, 2.42, 0.06], [0.36, 0, 0]);
  // scalloped valance
  for (let i = 0; i < 7; i++) {
    b.addM(P, new THREE.CylinderGeometry(0.18, 0.18, 0.05, 8, 1, false, 0, Math.PI), i % 2 ? awningMat : 'fabricCream', [-1.05 + i * 0.35, 1.92, 0.84], [Math.PI / 2, 0, Math.PI]);
  }
  // goods: crates, bottles, bread, fruit
  const goodsMats = ['roofOchre', 'plasterRose', 'awningOchre', 'paintedRed', 'paintedGreen'];
  for (let i = 0; i < 9; i++) {
    const gx = -0.85 + i * 0.21;
    if (i % 3 === 0) b.addM(P, new THREE.BoxGeometry(0.26, 0.2, 0.3), 'woodLight', [gx, 1.18, 0.2]);
    else if (i % 3 === 1) {
      b.addM(P, new THREE.CylinderGeometry(0.06, 0.07, 0.3, 7), 'brassDark', [gx, 1.23, 0.05]);
      b.addM(P, new THREE.SphereGeometry(0.05, 6, 5), 'copper', [gx, 1.24, 0.2]);
    } else {
      for (let k = 0; k < 3; k++) b.addM(P, new THREE.SphereGeometry(0.08, 6, 5), goodsMats[(i + k) % goodsMats.length], [gx - 0.07 + k * 0.08, 1.16 + k * 0.025, 0.28 + (k % 2) * 0.1]);
    }
  }
  // sign (framed board on the back edge of the stall, facing the front)
  b.addM(P, new THREE.BoxGeometry(1.9, 0.56, 0.1), 'woodDark', [0, 2.92, -0.58]);
  b.addM(P, new THREE.BoxGeometry(1.74, 0.44, 0.05), 'sign' + signIdx, [0, 2.92, -0.51]);
  // little hanging lantern
  b.addM(P, new THREE.CylinderGeometry(0.03, 0.03, 0.28, 6), 'brass', [1.05, 2.25, 0.62]);
  b.addM(P, new THREE.BoxGeometry(0.2, 0.26, 0.2), 'lampGlass', [1.05, 2.06, 0.62]);
  b.addM(P, new THREE.ConeGeometry(0.16, 0.13, 4), 'brass', [1.05, 2.26, 0.62], [0, Math.PI / 4, 0]);
  return P;
}

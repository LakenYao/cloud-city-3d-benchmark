// The Aetheric Heart — the great mechanical engine suspended beneath Aurelia.
//
// Mechanical model
// ----------------
// * External gears are generated with true involute-like tooth profiles on the pitch
//   circle (module m, pitch radius r = m*T/2). Child gears are placed one pitch-radius
//   sum from their parent and their phase is solved so that a tooth of one gear always
//   enters a gap of the other at the line of centres:
//        (alpha - phiA) * TA / 2pi  +  (alpha + pi - phiB) * TB / 2pi  =  n + 1/2
//   Angular velocity ratio is  wB = -wA * TA / TB  (external gears counter-rotate).
// * The central shaft is also the crank of a 7-cylinder radial engine behind the gear
//   plane. Every piston obeys exact crank-slider kinematics:
//        rho(theta) = r*cos(d) + sqrt(L^2 - r^2*sin(d)^2),  d = theta - alpha_cyl
//   Connecting rods connect the rotating crankpin to the wrist pin with constant length L.
// * Open belts link pulley wheels on gear axles to the two aether turbines; belt linear
//   speed equals rim speed of the driving pulley, and belt fasteners travel with it.
// * Everything is driven by one integrated drive angle, so changing engine speed
//   propagates smoothly and frame-rate independently through all coupled parts.
// * Exploded view offsets are a pure function of a single smoothed 0..1 parameter, so
//   the assembly always reconstructs to its exact original position (no cumulative drift).
import * as THREE from 'three';
import { StaticBuilder, trs, makeOnionRoof } from '../core/builder.js';
import { TAU, clamp, lerp, damp, smoothstep, smootherstep, RNG } from '../core/utils.js';

export const ENGINE_CENTER = new THREE.Vector3(0, -30.5, 0);
export const BASE_OMEGA = 0.62; // rad/s of the great wheel at engine speed 1.0

const R_FRAME = 13.2;
const Z_GEAR = 0.4;
const Z_FRONT = 3.25;
const Z_BACK = -2.05;
const Z_BELT = -1.85;
const Z_TURB = -2.65;
const Z_CRANK = -4.3;
const Z_FLY = -6.1;

// Radial engine geometry constants (engine-local XY plane at z = Z_CRANK)
const CRANK_R = 1.5; // crank throw
const ROD_L = 4.2; // connecting rod length
const BORE_START = 2.45;
const PISTON_Z_OFF = 0.085;

// Cylinder positions: 7 cylinders evenly spaced around the crank axis
const CYL_ANGLES = [];
for (let i = 0; i < 7; i++) CYL_ANGLES.push(i * TAU / 7 + 0.17);

// Main gear train (positions derived from module 0.28 and pitch radii)
//  G0 44T rp 6.16 at (0,0)   root, w = +1
//  G1 14T rp 1.96 at (8.12,0)                      w = -44/14
//  G2 22T rp 3.08 at (8.9952, 4.9632)  (80 deg)    w = +2
//  G3 12T rp 1.68 at (-7.105,-3.313)   (205 deg)   w = -44/12
//  G4 18T rp 2.52 at (-7.517, 4.34)    (150 deg)   w = -44/18
//  G5 15T rp 2.10 at (-4.13, -7.151)   (240 deg)   w = -44/15
//  G6 10T rp 1.40 at (-1.099, -8.901)  (-30 deg from G5)  w = +44/10
//  G7 28T rp 3.92 at (5.6, -5.6)       (315 deg)   w = -44/28
const MODULE = 0.28;
const GEAR_SPECS = [
  { id: 'G0', teeth: 44, pos: [0, 0], mat: 'brass', spokes: 6, thickness: 0.94, rim: 0.62, phase: 0.13, hub: 'brassDark' },
  { id: 'G1', teeth: 14, pos: [8.12, 0], parent: 'G0', mat: 'steel', solid: true, thickness: 0.58, hub: 'brassDark', pulley: { r: 1.05, mat: 'brass' } },
  { id: 'G2', teeth: 22, pos: [8.9952, 4.9632], parent: 'G1', mat: 'copper', spokes: 4, thickness: 0.64, rim: 0.50, hub: 'brassDark' },
  { id: 'G3', teeth: 12, pos: [-7.105, -3.313], parent: 'G0', mat: 'bronze', solid: true, thickness: 0.52, hub: 'steel' },
  { id: 'G4', teeth: 18, pos: [-7.517, 4.34], parent: 'G0', mat: 'brassPolished', spokes: 4, thickness: 0.6, rim: 0.5, hub: 'brassDark', pulley: { r: 1.05, mat: 'brass' } },
  { id: 'G5', teeth: 15, pos: [-4.13, -7.153], parent: 'G0', mat: 'copper', spokes: 3, thickness: 0.55, rim: 0.42, hub: 'brassDark' },
  { id: 'G6', teeth: 10, pos: [-1.0989, -8.903], parent: 'G5', mat: 'steel', solid: true, thickness: 0.48, hub: 'brassPolished' },
  { id: 'G7', teeth: 28, pos: [7.1276, -7.1276], parent: 'G0', mat: 'brass', spokes: 5, thickness: 0.7, rim: 0.55, hub: 'copper' },
];

// Turbine pods (belt-driven from gear-train pulleys, open belts -> same rotation sense as their pulley)
const TURBINE_DEFS = [
  { id: 'TL', cx: -11.6, cy: -2.0, R: 2.48, blades: 9, bladeMat: 'copper', hubMat: 'brass', shroudMat: 'copperAged', beltFrom: 'G4', rPulley: 1.95, mat: 'copper', phase: 0.4, dir: -1, off: [-3.6, -0.5, 1.1] },
  { id: 'TR', cx: 12.35, cy: -3.05, R: 2.48, blades: 8, bladeMat: 'brassPolished', hubMat: 'steel', shroudMat: 'brassDark', beltFrom: 'G1', rPulley: 1.9, mat: 'brass', phase: 1.1, dir: -1, off: [3.7, -0.6, 1.1] },
];

// Propeller pods under the keel (axis Y, counter-rotating pair)
const POD_DEFS = [
  { x: -3.9, y: -12.75, ratio: 2.45, phase: 0.3, off: [-1.7, -3.2, 0] },
  { x: 3.9, y: -12.75, ratio: -2.45, phase: 1.4, off: [1.7, -3.2, 0] },
];
const POD_R = 2.05;

// ------------------------------------------------------------------ geometry helpers

function circlePoints(r, n, clockwise = false) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (clockwise ? -1 : 1) * (i / n) * TAU;
    pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r));
  }
  return pts;
}

// Toothed gear ring with a trapezoidal involute approximation; tooth occupies 0.5 pitch at
// the pitch circle and is slightly thinned for clearance.
function makeGearRingGeometry({ teeth, module, thickness, rimDepth, solid }) {
  const rp = (module * teeth) / 2;
  const ro = rp + module * 1.02;
  const rf = rp - module * 1.25;
  const rRoot = rf - module * 0.05;
  const h = TAU / teeth;
  const pts = [];
  for (let i = 0; i < teeth; i++) {
    const c = i * h;
    // root → tip → root (left flank to right flank of tooth i)
    pts.push(new THREE.Vector2(Math.cos(c - h * 0.315) * rRoot, Math.sin(c - h * 0.315) * rRoot));
    pts.push(new THREE.Vector2(Math.cos(c - h * 0.255) * (rf + (ro - rf) * 0.35), Math.sin(c - h * 0.255) * (rf + (ro - rf) * 0.35)));
    pts.push(new THREE.Vector2(Math.cos(c - h * 0.148) * ro, Math.sin(c - h * 0.148) * ro));
    pts.push(new THREE.Vector2(Math.cos(c + h * 0.148) * ro, Math.sin(c + h * 0.148) * ro));
    pts.push(new THREE.Vector2(Math.cos(c + h * 0.255) * (rf + (ro - rf) * 0.35), Math.sin(c + h * 0.255) * (rf + (ro - rf) * 0.35)));
    pts.push(new THREE.Vector2(Math.cos(c + h * 0.315) * rRoot, Math.sin(c + h * 0.315) * rRoot));
    // root gap between this tooth and the next
    if (teeth <= 28) {
      pts.push(new THREE.Vector2(Math.cos(c + h * 0.405) * rRoot, Math.sin(c + h * 0.405) * rRoot));
      pts.push(new THREE.Vector2(Math.cos(c + h * 0.595) * rRoot, Math.sin(c + h * 0.595) * rRoot));
    } else {
      pts.push(new THREE.Vector2(Math.cos(c + h * 0.5) * rRoot, Math.sin(c + h * 0.5) * rRoot));
    }
  }
  const shape = new THREE.Shape(pts);
  const rIn = solid ? 0 : rp - module * 1.25 - rimDepth;
  if (!solid && rIn > module * 0.4) {
    shape.holes.push(new THREE.Path(circlePoints(rIn, Math.max(28, teeth * 2), true)));
  }
  const bevel = Math.min(0.034, module * 0.12, thickness * 0.1);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness, bevelEnabled: bevel > 0.004, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, steps: 1, curveSegments: 1,
  });
  geo.translate(0, 0, -thickness / 2);
  geo.computeVertexNormals();
  return { geo, rp, ro, rf, rIn: Math.max(rIn, 0) };
}

// Build one rotating gear (tooth ring + hub + spokes + optional pulley) and solve its
// phase/ratio relative to its parent.
function buildGearUnit(M, spec, module, opts) {
  const thickness = spec.thickness ?? 0.55;
  const solid = spec.solid ?? spec.teeth <= 12;
  const rimDepth = spec.rim ?? module * 2.3;
  const info = makeGearRingGeometry({ teeth: spec.teeth, module, thickness, rimDepth, solid });
  const { rp, ro, rf, rIn } = info;
  const z = spec.z ?? opts.z ?? 0;
  const pivot = new THREE.Group();
  pivot.name = 'gear_' + spec.id;
  pivot.position.set(spec.pos[0], spec.pos[1], z);

  const ring = new THREE.Mesh(info.geo, M[spec.mat]);
  ring.castShadow = true; ring.receiveShadow = true;
  pivot.add(ring);

  const sb = new StaticBuilder(M);
  const hubR = Math.max(module * 2.3, rp * 0.17 + module * 0.35);
  const hubMat = spec.hub || 'brassDark';
  const spokeMat = spec.spokeMat || spec.mat;
  const hubGeo = new THREE.CylinderGeometry(hubR, hubR * 1.06, thickness + 0.34, 22).rotateX(Math.PI / 2);
  sb.addAt(hubGeo, hubMat);
  // polished hub cap & collar
  sb.addAt(new THREE.CylinderGeometry(hubR * 0.62, hubR * 0.7, 0.16, 18).rotateX(Math.PI / 2), 'brassPolished', [0, 0, thickness / 2 + 0.23]);
  sb.addAt(new THREE.TorusGeometry(hubR * 0.92, module * 0.16, 6, 22), 'brassPolished', [0, 0, thickness / 2 + 0.06]);
  const nBolts = Math.max(5, Math.min(10, Math.round(spec.teeth / 4)));
  for (let k = 0; k < nBolts; k++) {
    const a = (k / nBolts) * TAU + 0.2;
    sb.addAt(new THREE.SphereGeometry(module * 0.32, 6, 5), 'brassPolished', [Math.cos(a) * hubR * 0.84, Math.sin(a) * hubR * 0.84, thickness / 2 + 0.22]);
  }
  if (!solid && rIn > hubR * 1.15) {
    const nSpokes = spec.spokes ?? (spec.teeth >= 36 ? 6 : (spec.teeth >= 20 ? 4 : 3));
    const r0 = hubR * 0.72, r1 = rIn + rimDepth * 0.55;
    const sw = Math.max(module * 1.05, (r1 - r0) * 0.12);
    const len = r1 - r0;
    for (let k = 0; k < nSpokes; k++) {
      const a = (k / nSpokes) * TAU + (spec.spokeOffset ?? 0.26);
      const mid = (r0 + r1) / 2;
      // tapered spoke: wider at hub, slimmer at rim
      const g = new THREE.BoxGeometry(len, sw, thickness * 0.52);
      sb.addAt(g, spokeMat, [Math.cos(a) * mid, Math.sin(a) * mid, 0], [0, 0, a]);
      // lightening hole rim ring around the spoke root
      sb.addAt(new THREE.CylinderGeometry(hubR * 0.42, hubR * 0.42, thickness * 0.6, 10).rotateX(Math.PI / 2), 'brassDark', [Math.cos(a + TAU / nSpokes / 2) * (r0 + rIn) * 0.56, Math.sin(a + TAU / nSpokes / 2) * (r0 + rIn) * 0.56, 0]);
    }
    // inner rim band
    sb.addAt(new THREE.TorusGeometry(rIn + rimDepth * 0.32, rimDepth * 0.26, 6, 36), spokeMat, [0, 0, 0]);
  } else {
    // solid pinion: decorative concentric rings
    sb.addAt(new THREE.TorusGeometry(Math.max(hubR * 1.1, rp * 0.58), module * 0.11, 6, 26), 'brassDark', [0, 0, thickness / 2 + 0.045]);
  }
  // optional belt pulley on the back of the gear (same rigid body)
  if (spec.pulley) {
    const pr = spec.pulley.r;
    const pz = Z_BELT - (spec.z ?? 0);
    sb.addAt(new THREE.TorusGeometry(pr, 0.13, 8, 40), spec.pulley.mat || 'brass', [0, 0, pz]);
    sb.addAt(new THREE.TorusGeometry(pr * 0.78, 0.08, 6, 32), 'brassDark', [0, 0, pz]);
    sb.addAt(new THREE.CylinderGeometry(0.34, 0.34, 0.55, 14).rotateX(Math.PI / 2), hubMat, [0, 0, pz]);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * TAU + 0.3;
      sb.addAt(new THREE.BoxGeometry(pr * 0.86, 0.2, 0.18), 'brassDark', [Math.cos(a) * pr * 0.5, Math.sin(a) * pr * 0.5, pz], [0, 0, a]);
    }
    for (let k = 0; k < 4; k++) {
      const a = k * TAU / 4 + 0.7;
      sb.addAt(new THREE.CylinderGeometry(0.085, 0.085, 0.36, 8).rotateX(Math.PI / 2), 'steel', [Math.cos(a) * pr, Math.sin(a) * pr, pz + 0.06]);
    }
  }
  pivot.add(sb.build('gearRig_' + spec.id));
  return { pivot, info, thickness, teeth: spec.teeth, rp, ro, rIn, solid };
}

// General gear train builder. Returns entries with solved phase and angular ratio.
function buildGearTrain(M, specs, module, opts = {}) {
  const entries = new Map();
  const list = [];
  for (const spec of specs) {
    const unit = buildGearUnit(M, spec, module, opts);
    const { teeth, rp, ro, rIn } = unit;
    let ratio, phase;
    if (!spec.parent) {
      ratio = spec.ratio ?? 1;
      phase = spec.phase ?? 0.13;
    } else {
      const p = entries.get(spec.parent);
      if (!p) throw new Error('[mechanics] parent gear not yet built: ' + spec.parent);
      const alpha = Math.atan2(spec.pos[1] - p.pos[1], spec.pos[0] - p.pos[0]);
      const Tp = p.teeth, Tc = teeth;
      ratio = -p.ratio * Tp / Tc;
      // mesh phase invariant: (alpha-phiA)*TA/2pi + (alpha+pi-phiB)*TB/2pi = n + 1/2
      phase = alpha + Math.PI - (TAU / Tc) * (0.5 - ((alpha - p.phase) * Tp) / TAU);
    }
    const entry = {
      ...unit, ...spec, pos: spec.pos, ratio, phase, parent: spec.parent || null,
      meshParent: spec.parent || null,
      meshDir: spec.parent ? Math.atan2(spec.pos[1] - entries.get(spec.parent).pos[1], spec.pos[0] - entries.get(spec.parent).pos[0]) : 0,
    };
    entries.set(spec.id, entry);
    list.push(entry);
  }
  return list;
}

function updateGearTrain(gears, angle) {
  for (let i = 0; i < gears.length; i++) {
    const g = gears[i];
    g.pivot.rotation.z = g.phase + g.ratio * angle;
  }
}

// ------------------------------------------------------------------ belt geometry

// Returns polyline of an open belt loop (clockwise traversal) around two pulleys.
function beltLoopPoints(c1, r1, c2, r2, step = 48) {
  const dx = c2[0] - c1[0], dy = c2[1] - c1[1];
  const d = Math.hypot(dx, dy);
  const beta = Math.atan2(dy, dx);
  const phi = Math.acos(clamp((r1 - r2) / d, -0.999, 0.999));
  const t1 = beta + phi; // upper tangent normal
  const t2 = beta - phi; // lower tangent normal
  const pts = [];
  const n1 = Math.max(8, Math.round(step * (TAU - 2 * phi) / TAU));
  const n2 = Math.max(4, Math.round(step * (2 * phi) / TAU));
  // arc on pulley 2 from t1 clockwise down to t2
  for (let i = 0; i <= n2; i++) {
    const a = lerp(t1, t2, i / n2);
    pts.push([c2[0] + Math.cos(a) * r2, c2[1] + Math.sin(a) * r2]);
  }
  // arc on pulley 1 from t2 clockwise to t1 - 2pi (long way around the outside)
  for (let i = 0; i <= n1; i++) {
    const a = lerp(t2, t1 - TAU, i / n1);
    pts.push([c1[0] + Math.cos(a) * r1, c1[1] + Math.sin(a) * r1]);
  }
  return pts;
}

function arcLengthTable(pts) {
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { cum, total: cum[cum.length - 1] };
}

function sampleLoop(pts, table, s) {
  const total = table.total;
  s = ((s % total) + total) % total;
  const cum = table.cum;
  let lo = 0, hi = cum.length - 1;
  while (lo + 1 < hi) { const mid = (lo + hi) >> 1; if (cum[mid] <= s) lo = mid; else hi = mid; }
  const seg = cum[hi] - cum[lo] || 1;
  const t = (s - cum[lo]) / seg;
  const x = lerp(pts[lo][0], pts[hi][0], t), y = lerp(pts[lo][1], pts[hi][1], t);
  const tx = (pts[hi][0] - pts[lo][0]) / seg, ty = (pts[hi][1] - pts[lo][1]) / seg;
  return { x, y, tx, ty };
}

function makeBeltMesh(M, c1, r1, c2, r2, thickness = 0.13, width = 0.44, z = Z_BELT) {
  const outer = beltLoopPoints(c1, r1 + thickness, c2, r2 + thickness, 64);
  const inner = beltLoopPoints(c1, r1, c2, r2, 64);
  const shape = new THREE.Shape(outer.map(p => new THREE.Vector2(p[0], p[1])));
  shape.holes.push(new THREE.Path(inner.slice().reverse().map(p => new THREE.Vector2(p[0], p[1]))));
  const geo = new THREE.ExtrudeGeometry(shape, { depth: width, bevelEnabled: false, steps: 1, curveSegments: 1 });
  geo.translate(0, 0, z - width / 2);
  const mesh = new THREE.Mesh(geo, M.rubber);
  mesh.castShadow = true; mesh.receiveShadow = true;
  mesh.name = 'driveBelt';
  return mesh;
}

// ------------------------------------------------------------------ conduit helpers

function makeGlowMaterial(hex, intensity = 1.3) {
  return new THREE.MeshStandardMaterial({
    color: 0x0b2226, emissive: hex, emissiveIntensity: intensity, roughness: 0.32, metalness: 0.15,
  });
}

// ------------------------------------------------------------------ clock alcove mini gear train

export function buildAlcoveMechanism(M) {
  const group = new THREE.Group();
  group.name = 'clockAlcoveMechanism';
  const module = 0.058;
  const specs = [
    { id: 'CA', teeth: 20, pos: [0, 0], mat: 'brass', spokes: 4, thickness: 0.14, rim: 0.13, phase: 0.2, hub: 'brassDark', z: 0.16 },
    { id: 'CB', teeth: 10, pos: [0.8568, -0.1511], parent: 'CA', mat: 'steel', solid: true, thickness: 0.12, hub: 'brassPolished', z: 0.16 },
    { id: 'CC', teeth: 14, pos: [0.7359, -0.8365], parent: 'CB', mat: 'copper', spokes: 3, thickness: 0.13, rim: 0.14, hub: 'brassDark', z: 0.16 },
  ];
  const gears = buildGearTrain(M, specs, module, { alcove: true, z: 0.16 });
  // shorten hubs for the slim alcove gears by scaling their rig groups along Z
  for (const g of gears) {
    g.pivot.position.set(g.pos[0] + 0.1, g.pos[1] + 0.62, g.pos[2]);
    group.add(g.pivot);
  }
  // mounting plate & axle caps behind the gears
  const sb = new StaticBuilder(M);
  sb.addAt(new THREE.BoxGeometry(2.5, 2.25, 0.08), 'bronze', [0.28, 0.1, 0.02]);
  sb.addAt(new THREE.TorusGeometry(1.2, 0.06, 6, 36), 'brassPolished', [0.28, 0.1, 0.07]);
  for (const g of gears) {
    sb.addAt(new THREE.CylinderGeometry(0.075, 0.09, 0.3, 12).rotateX(Math.PI / 2), 'brassPolished', [g.pos[0] + 0.1, g.pos[1] + 0.62, 0.32]);
    sb.addAt(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 14).rotateX(Math.PI / 2), 'iron', [g.pos[0] + 0.1, g.pos[1] + 0.62, 0.05]);
  }
  // vertical drive shaft rising from the top gear
  sb.addAt(new THREE.CylinderGeometry(0.055, 0.055, 0.95, 10), 'steel', [0.1, 1.45, 0.2]);
  sb.addAt(new THREE.TorusGeometry(0.09, 0.03, 6, 16).rotateX(Math.PI / 2), 'brassPolished', [0.1, 1.05, 0.2]);
  sb.addAt(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 14).rotateX(Math.PI / 2), 'brass', [0.1, 1.02, 0.2]);
  group.add(sb.build('alcoveRig'));
  group.userData.selectableRef = 'clockwork';
  // Place on the tower's +X face, in front of the glass pane
  group.position.set(3.86, 10.35, 0);
  group.rotation.y = Math.PI / 2;
  return {
    group, gears,
    update(angle) { updateGearTrain(gears, angle * 0.78); },
  };
}

// ------------------------------------------------------------------ main engine

export function buildEngine(M, opts = {}) {
  const root = new THREE.Group();
  root.name = 'engine';
  root.position.copy(ENGINE_CENTER);
  root.userData.selectableRef = 'engine';

  const glowTeal = makeGlowMaterial(0x37e0d2, 1.35);
  const glowAmber = makeGlowMaterial(0xffb347, 1.25);
  const glowBlue = makeGlowMaterial(0x6fc4ff, 1.1);
  const glowMats = [glowTeal, glowAmber, glowBlue];
  const rng = new RNG(0xae7e2);

  // ---------------- layers (groups moved by exploded view)
  const frameLayer = new THREE.Group(); frameLayer.name = 'engineFrame';
  const gearLayer = new THREE.Group(); gearLayer.name = 'gearTrain';
  const frontLayer = new THREE.Group(); frontLayer.name = 'frontBrackets';
  const crankLayer = new THREE.Group(); crankLayer.name = 'crankAssembly';
  const flyLayer = new THREE.Group(); flyLayer.name = 'flywheel';
  const condLayer = new THREE.Group(); condLayer.name = 'conduits';
  const turbineLayers = [], podLayers = [];
  root.add(frameLayer, gearLayer, frontLayer, crankLayer, flyLayer, condLayer);

  // ---------------- gear train
  const gears = buildGearTrain(M, GEAR_SPECS, MODULE, { z: Z_GEAR });
  const gearById = new Map(gears.map(g => [g.id, g]));
  for (const g of gears) {
    g.pivot.position.z = Z_GEAR;
    g.pivot.userData.selectableRef = 'engine';
    gearLayer.add(g.pivot);
  }
  // side face detail rings on the great wheel (brass inlays)
  {
    const sb = new StaticBuilder(M);
    sb.addAt(new THREE.TorusGeometry(4.55, 0.085, 8, 72), 'brassPolished', [0, 0, 0.5]);
    sb.addAt(new THREE.TorusGeometry(4.55, 0.06, 8, 72), 'copper', [0, 0, -0.5]);
    for (let k = 0; k < 12; k++) {
      const a = k * TAU / 12 + 0.1;
      sb.addAt(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 10).rotateX(Math.PI / 2), 'brassPolished', [Math.cos(a) * 5.28, Math.sin(a) * 5.28, 0.5]);
    }
    gearById.get('G0').pivot.add(sb.build('greatWheelTrim'));
  }

  // gear axles (part of the gear layer so they travel with the gears when exploded)
  {
    const sb = new StaticBuilder(M);
    for (const g of gears) {
      const x = g.pos[0], y = g.pos[1];
      const len = (g.id === 'G0') ? 0 : (Z_FRONT - Z_BACK + 1.2);
      if (g.id === 'G0') continue; // central shaft is built with the crank assembly
      const zMid = (Z_FRONT + Z_BACK) / 2;
      sb.addAt(new THREE.CylinderGeometry(0.3, 0.3, len, 14).rotateX(Math.PI / 2), 'steel', [x, y, zMid]);
      // axle front nut & brass washer
      sb.addAt(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 6).rotateX(Math.PI / 2), 'brassPolished', [x, y, Z_FRONT + 0.42]);
      sb.addAt(new THREE.CylinderGeometry(0.38, 0.38, 0.1, 16).rotateX(Math.PI / 2), 'brass', [x, y, Z_FRONT + 0.3]);
      // back collar
      sb.addAt(new THREE.TorusGeometry(0.42, 0.11, 6, 16), 'brassDark', [x, y, Z_BACK]);
    }
    // central shaft front section (runs through the great wheel)
    sb.addAt(new THREE.CylinderGeometry(0.52, 0.56, 7.4, 20).rotateX(Math.PI / 2), 'steel', [0, 0, 0.85]);
    sb.addAt(new THREE.CylinderGeometry(0.8, 0.8, 0.5, 18).rotateX(Math.PI / 2), 'brassPolished', [0, 0, 5.6]);
    sb.addAt(new THREE.CylinderGeometry(0.95, 0.95, 0.24, 20).rotateX(Math.PI / 2), 'brassDark', [0, 0, 5.95]);
    sb.addAt(new THREE.TorusGeometry(1.15, 0.16, 8, 26), 'brass', [0, 0, 6.12]);
    const g0 = gearById.get('G0');
    sb.addAt(new THREE.CylinderGeometry(0.68, 0.78, 0.7, 18).rotateX(Math.PI / 2), 'brass', [0, 0, 3.25]);
    gearLayer.add(sb.build('gearAxles'));
  }

  // ---------------- FRONT bearing bracket layer: front ring, cantilever arms, bearing bosses
  {
    const sb = new StaticBuilder(M);
    // front hoop
    sb.addAt(new THREE.TorusGeometry(R_FRAME, 0.34, 10, 96), 'brass', [0, 0, Z_FRONT]);
    sb.addAt(new THREE.TorusGeometry(R_FRAME, 0.44, 8, 96), 'iron', [0, 0, Z_FRONT - 0.55]);
    // decorative front hoop rivets
    for (let k = 0; k < 36; k++) {
      const a = (k / 36) * TAU;
      sb.addAt(new THREE.SphereGeometry(0.15, 7, 5), 'brassPolished', [Math.cos(a) * (R_FRAME + 0.3), Math.sin(a) * (R_FRAME + 0.3), Z_FRONT + 0.08]);
    }
    // radial arms from each gear axle to the hoop
    const armAngles = { G0: 1.57, G1: 0.08, G2: 1.0, G3: -2.75, G4: 2.4, G5: -1.98, G6: -1.2, G7: -0.75 };
    for (const g of gears) {
      const x = g.pos[0], y = g.pos[1];
      const ang = armAngles[g.id] ?? Math.atan2(y, x);
      const ex = Math.cos(ang) * (R_FRAME - 0.1), ey = Math.sin(ang) * (R_FRAME - 0.1);
      const dx = ex - x, dy = ey - y, len = Math.hypot(dx, dy), a2 = Math.atan2(dy, dx);
      // main arm beam (twin rails with gaps) — box rotated around Z
      sb.addAt(new THREE.BoxGeometry(len, 0.34, 0.26), 'brassDark', [x + dx / 2, y + dy / 2, Z_FRONT], [0, 0, a2]);
      sb.addAt(new THREE.BoxGeometry(len * 0.86, 0.13, 0.34), 'brassPolished', [x + dx / 2, y + dy / 2, Z_FRONT + 0.04], [0, 0, a2]);
      // bearing boss at the axle
      sb.addAt(new THREE.CylinderGeometry(0.72, 0.82, 0.42, 20).rotateX(Math.PI / 2), 'brass', [x, y, Z_FRONT + 0.1]);
      sb.addAt(new THREE.TorusGeometry(0.62, 0.13, 8, 22), 'brassPolished', [x, y, Z_FRONT + 0.34]);
      sb.addAt(new THREE.CylinderGeometry(0.4, 0.4, 0.16, 6).rotateX(Math.PI / 2), 'steelDark', [x, y, Z_FRONT + 0.42]);
      // rivets along arm
      for (let k = 1; k <= 4; k++) {
        const t = k / 5;
        sb.addAt(new THREE.SphereGeometry(0.085, 6, 5), 'steel', [x + dx * t, y + dy * t, Z_FRONT + 0.23]);
      }
      // end gusset where arm meets hoop
      sb.addAt(new THREE.BoxGeometry(0.7, 0.7, 0.22), 'brassDark', [ex, ey, Z_FRONT], [0, 0, a2]);
    }
    frontLayer.add(sb.build('frontBracket'));
    frontLayer.userData.selectableRef = 'engine';
  }

  // ---------------- FRAME layer: back hoop, truss, suspension, crankcase, barrels, keel, pods' shrouds
  const frameSb = new StaticBuilder(M);
  {
    const sb = frameSb;
    // back heavy hoop + secondary inner hoop
    sb.addAt(new THREE.TorusGeometry(R_FRAME, 0.46, 10, 96), 'iron', [0, 0, Z_BACK]);
    sb.addAt(new THREE.TorusGeometry(R_FRAME - 0.55, 0.18, 8, 80), 'brassDark', [0, 0, Z_BACK - 0.3]);
    sb.addAt(new THREE.TorusGeometry(R_FRAME - 3.2, 0.26, 8, 72), 'iron', [0, 0, Z_BACK - 0.35]);
    // connecting trusses between back and front hoops at 12 positions
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU + 0.12;
      const cx = Math.cos(a) * R_FRAME, cy = Math.sin(a) * R_FRAME;
      sb.beam(null, 'iron', [cx, cy, Z_BACK], [cx, cy, Z_FRONT - 0.5], 0.42, 0.38);
      // X-brace to the next station (only on back third)
      const a2 = a + TAU / 12;
      const nx = Math.cos(a2) * R_FRAME, ny = Math.sin(a2) * R_FRAME;
      sb.beam(null, 'ironLight', [cx, cy, Z_BACK], [nx, ny, Z_BACK + 1.35], 0.16, 0.16);
      sb.beam(null, 'ironLight', [nx, ny, Z_BACK], [cx, cy, Z_BACK + 1.35], 0.16, 0.16);
      // brass collar on each station
      sb.addAt(new THREE.TorusGeometry(0.42, 0.11, 6, 14), 'brass', [cx, cy, Z_BACK + 0.15]);
      // rivets on hoop
      sb.addAt(new THREE.SphereGeometry(0.2, 7, 5), 'brassPolished', [cx * 0.985, cy * 0.985, Z_BACK + 0.44]);
    }
    // rear spokes to the central flywheel bearing housing
    for (let k = 0; k < 4; k++) {
      const a = k * TAU / 4 + TAU / 8;
      const p0 = [Math.cos(a) * (R_FRAME - 0.4), Math.sin(a) * (R_FRAME - 0.4), Z_BACK - 0.2];
      const p1 = [Math.cos(a) * 2.15, Math.sin(a) * 2.15, Z_BACK - 1.25];
      sb.beam(null, 'iron', p0, p1, 0.36, 0.3);
      sb.beam(null, 'ironLight', [p0[0] * 0.86, p0[1] * 0.86, Z_BACK - 0.85], [p1[0] * 1.15, p1[1] * 1.15, Z_BACK - 1.25], 0.15, 0.15);
      sb.addAt(new THREE.SphereGeometry(0.3, 8, 6), 'brass', [p1[0], p1[1], p1[2]]);
    }
    // rear bearing housing
    sb.addAt(new THREE.CylinderGeometry(1.55, 1.75, 1.5, 26).rotateX(Math.PI / 2), 'iron', [0, 0, Z_BACK - 1.45]);
    sb.addAt(new THREE.TorusGeometry(1.55, 0.18, 8, 30), 'brass', [0, 0, Z_BACK - 0.72]);
    sb.addAt(new THREE.TorusGeometry(1.4, 0.15, 8, 30), 'brassDark', [0, 0, Z_BACK - 2.2]);
    for (let k = 0; k < 10; k++) {
      const a = k * TAU / 10;
      sb.addAt(new THREE.SphereGeometry(0.12, 6, 5), 'brassPolished', [Math.cos(a) * 1.56, Math.sin(a) * 1.56, Z_BACK - 1.0]);
    }
    // crankcase ring
    sb.addAt(new THREE.TorusGeometry(3.35, 0.58, 12, 64), 'iron', [0, 0, Z_CRANK]);
    sb.addAt(new THREE.TorusGeometry(3.35, 0.16, 8, 64), 'brass', [0, 0, Z_CRANK + 0.48]);
    sb.addAt(new THREE.TorusGeometry(3.35, 0.16, 8, 64), 'brassDark', [0, 0, Z_CRANK - 0.5]);
    // central crank bearing support plate at front of crank layer (static part of frame)
    sb.addAt(new THREE.TorusGeometry(2.2, 0.32, 10, 40), 'brassDark', [0, 0, Z_CRANK + 0.95]);
    for (let k = 0; k < 6; k++) {
      const a = k * TAU / 6 + 0.2;
      sb.beam(null, 'iron', [Math.cos(a) * 2.2, Math.sin(a) * 2.2, Z_CRANK + 0.95], [Math.cos(a) * 4.4, Math.sin(a) * 4.4, Z_CRANK + 2.3], 0.22, 0.22);
    }
  }

  // radial cylinder cage: glass sleeves, fin rings, heads, valve gear, support struts
  {
    const sb = frameSb;
    for (let i = 0; i < 7; i++) {
      const a = CYL_ANGLES[i];
      const P = trs([0, 0, Z_CRANK + (i - 3) * PISTON_Z_OFF], [0, 0, a], 1);
      // transparent sleeve
      const sleeve = new THREE.CylinderGeometry(0.76, 0.76, 5.15, 22, 1, true).rotateZ(-Math.PI / 2);
      // glass sleeves are merged too (M.glass is transparent, drawn after opaque meshes)
      sb.addM(P, sleeve, 'glass', [BORE_START + 2.575, 0, 0]);
      // cooling fin rings (hollow tori so the piston stays visible)
      for (let k = 0; k < 8; k++) {
        const x = BORE_START + 0.35 + k * 0.68;
        const fin = new THREE.TorusGeometry(0.86, 0.115, 8, 26).rotateY(Math.PI / 2);
        sb.addM(P, fin, k % 2 ? 'brass' : 'iron', [x, 0, 0]);
      }
      // barrel base flange at the crankcase
      sb.addM(P, new THREE.CylinderGeometry(1.02, 1.08, 0.34, 22).rotateZ(-Math.PI / 2), 'brassDark', [BORE_START - 0.05, 0, 0]);
      sb.addM(P, new THREE.TorusGeometry(1.0, 0.1, 8, 26).rotateY(Math.PI / 2), 'brass', [BORE_START + 0.14, 0, 0]);
      // four longitudinal tie rods around the sleeve
      for (let k = 0; k < 4; k++) {
        const ang = k * TAU / 4 + 0.35;
        const oy = Math.cos(ang) * 1.02, oz = Math.sin(ang) * 1.02;
        sb.addM(P, new THREE.CylinderGeometry(0.075, 0.075, 5.5, 8).rotateZ(-Math.PI / 2), 'steel', [BORE_START + 2.75, oy, oz]);
        sb.addM(P, new THREE.CylinderGeometry(0.14, 0.14, 0.12, 8).rotateZ(-Math.PI / 2), 'brass', [BORE_START + 0.2, oy, oz]);
        sb.addM(P, new THREE.CylinderGeometry(0.14, 0.14, 0.12, 8).rotateZ(-Math.PI / 2), 'brass', [7.86, oy, oz]);
      }
      // cylinder head
      const headX = 7.95;
      sb.addM(P, new THREE.CylinderGeometry(0.98, 0.92, 0.62, 22).rotateZ(-Math.PI / 2), 'iron', [headX, 0, 0]);
      sb.addM(P, new THREE.CylinderGeometry(0.74, 0.86, 0.22, 20).rotateZ(-Math.PI / 2), 'brass', [headX + 0.4, 0, 0]);
      sb.addM(P, new THREE.TorusGeometry(0.94, 0.1, 8, 26).rotateY(Math.PI / 2), 'brassDark', [headX - 0.28, 0, 0]);
      // valve stems & springs
      for (const s of [-1, 1]) {
        sb.addM(P, new THREE.CylinderGeometry(0.075, 0.075, 0.95, 8).rotateZ(-Math.PI / 2), 'steel', [headX + 0.75, s * 0.36, 0.18]);
        sb.addM(P, new THREE.CylinderGeometry(0.16, 0.16, 0.14, 10).rotateZ(-Math.PI / 2), 'brassPolished', [headX + 1.22, s * 0.36, 0.18]);
      }
      // central glowing igniter in each head
      // (glow added separately so it uses the emissive material)
      // head bolts
      for (let k = 0; k < 6; k++) {
        const ang = k * TAU / 6 + 0.2;
        sb.addM(P, new THREE.CylinderGeometry(0.11, 0.11, 0.1, 6).rotateZ(-Math.PI / 2), 'steel', [headX - 0.17, Math.cos(ang) * 0.68, Math.sin(ang) * 0.68]);
      }
      // support struts tying the cylinder head to the outer frame, and the barrel base to the crankcase
      const dx = Math.cos(a), dy = Math.sin(a);
      sb.beam(null, 'iron', [dx * 8.85, dy * 8.85, Z_CRANK], [dx * (R_FRAME - 0.25), dy * (R_FRAME - 0.25), Z_BACK + 0.15], 0.26, 0.26, true);
      sb.beam(null, 'ironLight', [dx * 6.2 + dy * 0.9, dy * 6.2 - dx * 0.9, Z_CRANK], [dx * (R_FRAME - 0.2) + dy * 1.2, dy * (R_FRAME - 0.2) - dx * 1.2, Z_BACK + 0.15], 0.16, 0.16, true);
      sb.addAt(new THREE.SphereGeometry(0.34, 8, 6), 'brass', [dx * 8.95, dy * 8.95, Z_CRANK]);
    }
  }

  // keel + outriggers + prop shrouds
  {
    const sb = frameSb;
    sb.beam(null, 'iron', [-5.4, -12.75, 0], [5.4, -12.75, 0], 0.62, 0.44);
    sb.beam(null, 'iron', [-4.2, -12.75, 1.0], [4.2, -12.75, 1.0], 0.3, 0.3);
    sb.beam(null, 'iron', [-4.2, -12.75, -1.0], [4.2, -12.75, -1.0], 0.3, 0.3);
    for (const s of [-1, 1]) {
      sb.beam(null, 'iron', [s * 2.6, -R_FRAME + 0.2, 0], [s * 3.5, -11.9, 0], 0.5, 0.42);
      sb.beam(null, 'iron', [s * 7.4, -R_FRAME + 1.1, 0], [s * 4.8, -12.2, 0], 0.42, 0.36);
      sb.beam(null, 'ironLight', [s * 4.4, -10.6, 1.8], [s * 4.4, -12.5, 1.8], 0.2, 0.2);
      sb.beam(null, 'copper', [s * 0.4, -12.95, 0.55], [s * 3.6, -12.95, 0.55], 0.13, 0.13, true);
    }
    // central keel sump & aether lantern housing hanging under the cross beam
    sb.addAt(new THREE.CylinderGeometry(1.55, 1.2, 1.1, 16), 'iron', [0, -13.45, 0]);
    sb.addAt(new THREE.TorusGeometry(1.35, 0.18, 8, 24).rotateX(Math.PI / 2), 'brass', [0, -13.0, 0]);
    sb.addAt(new THREE.TorusGeometry(1.05, 0.14, 8, 24).rotateX(Math.PI / 2), 'brassPolished', [0, -13.96, 0]);
    for (let k = 0; k < 8; k++) {
      const a = k * TAU / 8;
      sb.beam(null, 'brassDark', [Math.cos(a) * 1.2, -13.95, Math.sin(a) * 1.2], [Math.cos(a) * 0.75, -14.65, Math.sin(a) * 0.75], 0.14, 0.14, true);
    }
    // prop shrouds (horizontal) at each pod
    for (const pod of POD_DEFS) {
      sb.addAt(new THREE.TorusGeometry(POD_R, 0.27, 12, 48).rotateX(Math.PI / 2), 'brassDark', [pod.x, pod.y, 0]);
      sb.addAt(new THREE.TorusGeometry(POD_R + 0.28, 0.1, 8, 48).rotateX(Math.PI / 2), 'brass', [pod.x, pod.y, 0]);
      sb.addAt(new THREE.TorusGeometry(POD_R + 0.28, 0.1, 8, 48).rotateX(Math.PI / 2), 'brass', [pod.x, pod.y - 0.34, 0]);
      // stator struts from hub housing to shroud
      for (let k = 0; k < 4; k++) {
        const a = k * TAU / 4 + Math.PI / 4;
        sb.beam(null, 'ironLight', [pod.x + Math.cos(a) * 0.55, pod.y, Math.sin(a) * 0.55], [pod.x + Math.cos(a) * (POD_R - 0.12), pod.y, Math.sin(a) * (POD_R - 0.12)], 0.16, 0.12);
      }
      // mounting collar onto keel beam
      sb.addAt(new THREE.CylinderGeometry(0.52, 0.6, 0.75, 14), 'brass', [pod.x, pod.y + 0.55, 0]);
      sb.addAt(new THREE.TorusGeometry(0.52, 0.12, 8, 20).rotateX(Math.PI / 2), 'brassPolished', [pod.x, pod.y - 0.78, 0]);
    }
  }

  // suspension pylons (cradle) from hoop to hull anchors
  const pylonAngles = [0.33, 0.95, Math.PI / 2, Math.PI - 0.95, Math.PI - 0.33];
  {
    const sb = frameSb;
    for (const a of pylonAngles) {
      const c = Math.cos(a), s = Math.sin(a);
      const P0 = new THREE.Vector3(c * R_FRAME, s * R_FRAME, 0);
      const P1 = new THREE.Vector3(c * R_FRAME * 1.06, s * R_FRAME + 2.8, 0);
      const P2 = new THREE.Vector3(c * R_FRAME * 1.2, s * R_FRAME + 6.9, 0);
      const P3 = new THREE.Vector3(c * R_FRAME * 1.32, 19.6, 0);
      const pts = [P0, P1, P2, P3];
      for (let i = 0; i < 3; i++) {
        sb.beam(null, i === 2 ? 'brassDark' : 'iron', pts[i].toArray(), pts[i + 1].toArray(), 0.48 + i * 0.05, 0.42 + i * 0.04);
        // twin side plates for an engineered look
        const off = new THREE.Vector3(0, 0, 0.42);
        if (i < 2) {
          sb.beam(null, 'ironLight', pts[i].clone().add(off).toArray(), pts[i + 1].clone().add(off).toArray(), 0.14, 0.3);
          sb.beam(null, 'ironLight', pts[i].clone().sub(off).toArray(), pts[i + 1].clone().sub(off).toArray(), 0.14, 0.3);
        }
        // joint collar
        const tor = new THREE.TorusGeometry(0.52, 0.16, 8, 18);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), pts[i + 1].clone().sub(pts[i]).normalize());
        sb.addAt(tor, 'brass', [pts[i].x, pts[i].y, 0], [0, 0, 0]);
        void q;
      }
      // copper pressure line alongside each pylon
      sb.beam(null, 'copper', [P0.x * 1.01 + s * 0.55, P0.y + 0.2, -0.65], [P2.x + s * 0.55, P2.y, -0.65], 0.16, 0.16, true);
      // hull anchor plate & bolts
      sb.addAt(new THREE.CylinderGeometry(1.15, 1.35, 0.55, 18), 'iron', [P3.x, P3.y + 0.1, 0]);
      sb.addAt(new THREE.TorusGeometry(1.05, 0.16, 8, 24).rotateX(Math.PI / 2), 'brass', [P3.x, P3.y - 0.22, 0]);
      for (let k = 0; k < 6; k++) {
        const b = k * TAU / 6;
        sb.addAt(new THREE.SphereGeometry(0.15, 7, 5), 'steel', [P3.x + Math.cos(b) * 0.86, P3.y - 0.44, Math.sin(b) * 0.86]);
      }
      // long diagonal tie rods from hoop to pylon elbow
      sb.beam(null, 'steel', [Math.cos(a - 0.42) * R_FRAME, Math.sin(a - 0.42) * R_FRAME, Z_BACK], [P1.x, P1.y, -0.3], 0.16, 0.16, true);
      sb.beam(null, 'steel', [Math.cos(a + 0.42) * R_FRAME, Math.sin(a + 0.42) * R_FRAME, Z_BACK], [P1.x, P1.y, -0.3], 0.16, 0.16, true);
    }
    // horizontal cradle ring joining the pylons at mid height
    const cradle = new THREE.TorusGeometry(R_FRAME * 1.14, 0.26, 8, 48, Math.PI); // half ring for the upper arc
    sb.addAt(cradle, 'iron', [0, R_FRAME + 2.15, 0], [0, 0, 0.0]);
    for (const a of pylonAngles) {
      sb.addAt(new THREE.SphereGeometry(0.36, 8, 6), 'brass', [Math.cos(a) * R_FRAME * 1.06, Math.sin(a) * R_FRAME + 2.8, 0]);
    }
  }

  frameLayer.add(frameSb.build('engineFrameMerged'));
  frameLayer.userData.selectableRef = 'engine';

  // small glowing igniter gems in cylinder heads & glow trims
  {
    for (let i = 0; i < 7; i++) {
      const a = CYL_ANGLES[i], z = Z_CRANK + (i - 3) * PISTON_Z_OFF;
      const gem = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), glowAmber);
      gem.position.set(Math.cos(a) * 8.72, Math.sin(a) * 8.72, z);
      frameLayer.add(gem);
      const glowRing = new THREE.Mesh(new THREE.TorusGeometry(POD_R - 0.2, 0.055, 8, 48).rotateX(Math.PI / 2), glowTeal);
      glowRing.position.set(POD_DEFS[i % 2].x, POD_DEFS[i % 2].y - 0.02, 0);
      if (i < 2) frameLayer.add(glowRing);
    }
    // keel lamp lens (glowing sphere in a brass cage)
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.66, 16, 12), glowAmber);
    lens.position.set(0, -14.05, 0);
    frameLayer.add(lens);
    const lamp = new THREE.PointLight(0xffbf6a, 0, 26, 1.9);
    lamp.position.set(0, -13.4, 0);
    lamp.name = 'keelLamp';
    root.add(lamp);
    root.userData.keelLamp = lamp;
  }

  // ---------------- CRANK assembly: crank disc + 7 rods + 7 pistons (exact slider-crank)
  const crankAngle0 = gearById.get('G0').phase; // the crank is keyed to the great wheel
  {
    const sb = new StaticBuilder(M);
    // counterweighted single-throw crank disc rotating about Z
    sb.addAt(new THREE.CylinderGeometry(1.05, 1.05, 0.7, 24).rotateX(Math.PI / 2), 'steel', [0, 0, 0]);
    sb.addAt(new THREE.TorusGeometry(1.05, 0.17, 8, 26), 'brass', [0, 0, 0.38]);
    sb.addAt(new THREE.TorusGeometry(1.05, 0.17, 8, 26), 'brass', [0, 0, -0.38]);
    // crank webs from hub to pin (pin at +X local)
    for (const zz of [-0.32, 0.32]) {
      sb.addAt(new THREE.BoxGeometry(CRANK_R + 0.85, 0.62, 0.26), 'iron', [(CRANK_R) / 2, 0, zz]);
      sb.addAt(new THREE.CylinderGeometry(0.47, 0.47, 0.3, 18).rotateX(Math.PI / 2), 'brassDark', [CRANK_R, 0, zz]);
    }
    // crankpin
    sb.addAt(new THREE.CylinderGeometry(0.27, 0.27, 1.28, 16).rotateX(Math.PI / 2), 'steel', [CRANK_R, 0, 0]);
    sb.addAt(new THREE.SphereGeometry(0.3, 10, 8), 'brassPolished', [CRANK_R, 0, 0.66]);
    // counterweight fan opposite the pin
    for (let k = 0; k < 7; k++) {
      const a = Math.PI - 0.72 + (k / 6) * 1.44;
      sb.addAt(new THREE.BoxGeometry(1.45, 0.48, 0.42), 'iron', [Math.cos(a) * 1.75, Math.sin(a) * 1.75, 0], [0, 0, a]);
      sb.addAt(new THREE.CylinderGeometry(0.11, 0.11, 0.66, 8).rotateX(Math.PI / 2), 'brassPolished', [Math.cos(a) * 2.36, Math.sin(a) * 2.36, 0]);
    }
    // main shaft section for the crank layer (long shaft through crankcase to flywheel)
    sb.addAt(new THREE.CylinderGeometry(0.56, 0.56, 3.3, 20).rotateX(Math.PI / 2), 'steel', [0, 0, -0.45]);
    sb.addAt(new THREE.CylinderGeometry(0.85, 0.85, 0.4, 20).rotateX(Math.PI / 2), 'brassDark', [0, 0, 0.85]);
    for (let k = 0; k < 8; k++) {
      const a = k * TAU / 8;
      sb.addAt(new THREE.SphereGeometry(0.12, 6, 5), 'brassPolished', [Math.cos(a) * 0.85, Math.sin(a) * 0.85, 1.06]);
    }
    const crankDisc = sb.build('crankDisc');
    crankDisc.position.set(0, 0, Z_CRANK);
    crankDisc.name = 'crankDisc';
    crankDisc.userData.selectableRef = 'pistons';
    crankLayer.add(crankDisc);
    crankLayer.userData.selectableRef = 'pistons';
    crankLayer.userData.crankDisc = crankDisc;

    // rods and pistons
    const rods = [], pistons = [];
    for (let i = 0; i < 7; i++) {
      // --- rod geometry along +Y, big end at y=0, small end at y=L
      const rb = new StaticBuilder(M);
      const eyeR = 0.42, smallR = 0.3;
      rb.addAt(new THREE.TorusGeometry(eyeR, 0.14, 8, 18), 'bronze', [0, 0, 0]);
      rb.addAt(new THREE.CylinderGeometry(eyeR, eyeR, 0.28, 18).rotateX(Math.PI / 2), 'bronze', [0, 0, 0]);
      rb.addAt(new THREE.CylinderGeometry(smallR, smallR, 0.3, 16).rotateX(Math.PI / 2), 'steel', [0, ROD_L, 0]);
      rb.addAt(new THREE.TorusGeometry(smallR, 0.11, 8, 16), 'steel', [0, ROD_L, 0]);
      // I-beam shank
      rb.addAt(new THREE.BoxGeometry(0.34, ROD_L - 0.9, 0.14), 'steel', [0, ROD_L / 2, 0]);
      rb.addAt(new THREE.BoxGeometry(0.14, ROD_L - 0.9, 0.3), 'steel', [0, ROD_L / 2, 0]);
      rb.addAt(new THREE.BoxGeometry(0.2, 0.5, 0.2), 'brass', [0, 0.78, 0]);
      rb.addAt(new THREE.BoxGeometry(0.16, 0.36, 0.17), 'brass', [0, ROD_L - 0.64, 0]);
      const rod = rb.build('rod' + i);
      rod.position.z = Z_CRANK + (i - 3) * PISTON_Z_OFF;
      rod.userData.selectableRef = 'pistons';
      crankLayer.add(rod);
      rods.push(rod);

      // --- piston geometry along +X, wrist pin at origin
      const pb = new StaticBuilder(M);
      pb.addAt(new THREE.CylinderGeometry(0.58, 0.6, 1.28, 22).rotateZ(-Math.PI / 2), 'steel', [0.3, 0, 0]);
      pb.addAt(new THREE.CylinderGeometry(0.6, 0.6, 0.14, 22).rotateZ(-Math.PI / 2), 'brassDark', [0.9, 0, 0]);
      for (const px of [0.42, 0.62]) {
        pb.addAt(new THREE.TorusGeometry(0.6, 0.055, 6, 22).rotateY(Math.PI / 2), 'steelDark', [px, 0, 0]);
      }
      pb.addAt(new THREE.CylinderGeometry(0.2, 0.2, 0.86, 12).rotateX(Math.PI / 2), 'brassPolished', [0, 0, 0]);
      pb.addAt(new THREE.BoxGeometry(0.46, 0.42, 0.7), 'iron', [0.02, 0, 0]);
      const piston = pb.build('piston' + i);
      piston.position.z = Z_CRANK + (i - 3) * PISTON_Z_OFF;
      piston.userData.selectableRef = 'pistons';
      piston.userData.cylAngle = CYL_ANGLES[i];
      crankLayer.add(piston);
      pistons.push(piston);
    }
    root.userData.rods = rods;
    root.userData.pistons = pistons;
  }

  // ---------------- FLYWHEEL layer (mounted on the same main shaft, heavy rim)
  {
    const sb = new StaticBuilder(M);
    const R = 3.55;
    sb.addAt(new THREE.TorusGeometry(R, 0.58, 12, 72), 'iron', [0, 0, 0]);
    sb.addAt(new THREE.TorusGeometry(R + 0.34, 0.22, 10, 72), 'brass', [0, 0, 0]);
    sb.addAt(new THREE.TorusGeometry(R + 0.34, 0.16, 8, 72), 'brassPolished', [0, 0, 0.42]);
    sb.addAt(new THREE.TorusGeometry(R + 0.34, 0.16, 8, 72), 'brassDark', [0, 0, -0.42]);
    // hub & six spokes
    sb.addAt(new THREE.CylinderGeometry(1.15, 1.25, 1.4, 24).rotateX(Math.PI / 2), 'steel', [0, 0, 0]);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * TAU + 0.26;
      const g = new THREE.BoxGeometry(R - 1.0, 0.52, 0.46);
      sb.addAt(g, 'iron', [Math.cos(a) * (R + 1.0) / 2, Math.sin(a) * (R + 1.0) / 2, 0], [0, 0, a]);
      sb.addAt(new THREE.BoxGeometry(R - 1.4, 0.2, 0.56), 'brass', [Math.cos(a) * (R + 1.0) / 2, Math.sin(a) * (R + 1.0) / 2, 0], [0, 0, a]);
      // timing mark / balance weight on rim
      sb.addAt(new THREE.CylinderGeometry(0.24, 0.24, 1.02, 10).rotateX(Math.PI / 2), 'brassPolished', [Math.cos(a) * (R + 0.34), Math.sin(a) * (R + 0.34), 0]);
    }
    // central shaft tail & retaining nut
    sb.addAt(new THREE.CylinderGeometry(0.56, 0.56, 1.5, 18).rotateX(Math.PI / 2), 'steel', [0, 0, 0.4]);
    sb.addAt(new THREE.CylinderGeometry(0.8, 0.8, 0.3, 6).rotateX(Math.PI / 2), 'brassPolished', [0, 0, 1.35]);
    const fly = sb.build('flywheel');
    fly.position.set(0, 0, Z_FLY);
    fly.name = 'flywheel';
    fly.userData.selectableRef = 'engine';
    flyLayer.add(fly);
    flyLayer.userData.selectableRef = 'engine';
    root.userData.flywheel = fly;
  }

  // ---------------- TURBINE pods (rotor + pulley + shroud + belt + fasteners)
  const turbines = [];
  for (const def of TURBINE_DEFS) {
    const layer = new THREE.Group();
    layer.name = 'turbine_' + def.id;
    layer.position.set(0, 0, 0);
    layer.userData.selectableRef = 'turbines';
    layer.userData.explodeOffset = new THREE.Vector3(...def.off);
    const gearPulley = gearById.get(def.beltFrom);
    if (!gearPulley || !gearPulley.pulley) throw new Error('[mechanics] missing driving pulley for ' + def.id);
    const rGearPulley = gearPulley.pulley.r;
    const ratio = gearPulley.ratio * rGearPulley / def.rPulley;

    // rotor (blades + hub), rotates about Z
    const rbuilder = new StaticBuilder(M);
    const hubLen = 1.2;
    rbuilder.addAt(new THREE.CylinderGeometry(0.62, 0.72, hubLen, 20).rotateX(Math.PI / 2), def.hubMat, [0, 0, 0]);
    rbuilder.addAt(new THREE.TorusGeometry(0.7, 0.13, 8, 22), 'brassPolished', [0, 0, 0.42]);
    rbuilder.addAt(new THREE.ConeGeometry(0.44, 0.9, 14).rotateX(Math.PI / 2), 'brassPolished', [0, 0, 0.95]);
    rbuilder.addAt(new THREE.SphereGeometry(0.22, 10, 8), 'brass', [0, 0, 1.42]);
    for (let k = 0; k < def.blades; k++) {
      const a = (k / def.blades) * TAU;
      // blade: root at r=0.6, tip at r=R-0.04, twisted around the radial axis
      const g = new THREE.BoxGeometry(0.52, def.R - 0.62, 0.1);
      rbuilder.addAt(g, def.bladeMat, [0, 0.6 + (def.R - 0.62) / 2, 0.05], [0, 0.62, a]);
      // root fillet block
      rbuilder.addAt(new THREE.BoxGeometry(0.3, 0.34, 0.26), def.hubMat, [0, 0.66, 0.05], [0, 0, a]);
    }
    // tip band
    rbuilder.addAt(new THREE.TorusGeometry(def.R - 0.03, 0.085, 8, 48), 'steel', [0, 0, 0.32]);
    const rotor = rbuilder.build('turbineRotor_' + def.id);
    rotor.position.set(def.cx, def.cy, Z_TURB);
    rotor.name = 'turbineRotor_' + def.id;
    rotor.userData.selectableRef = 'turbines';
    layer.add(rotor);

    // rotating belt pulley in front of the turbine, same angular velocity as the rotor
    const pul = new StaticBuilder(M);
    pul.addAt(new THREE.TorusGeometry(def.rPulley, 0.14, 8, 48), 'brass', [0, 0, 0]);
    pul.addAt(new THREE.TorusGeometry(def.rPulley - 0.18, 0.09, 6, 40), 'brassDark', [0, 0, 0.03]);
    pul.addAt(new THREE.CylinderGeometry(0.42, 0.46, 0.56, 16).rotateX(Math.PI / 2), 'steel', [0, 0, 0]);
    for (let k = 0; k < 6; k++) {
      const a = k * TAU / 6 + 0.2;
      pul.addAt(new THREE.BoxGeometry(def.rPulley - 0.2, 0.22, 0.2), 'brassDark', [Math.cos(a) * def.rPulley / 2, Math.sin(a) * def.rPulley / 2, 0], [0, 0, a]);
    }
    for (let k = 0; k < 5; k++) {
      const a = k * TAU / 5 + 0.5;
      pul.addAt(new THREE.CylinderGeometry(0.085, 0.085, 0.42, 8).rotateX(Math.PI / 2), 'steel', [Math.cos(a) * (def.rPulley - 0.07), Math.sin(a) * (def.rPulley - 0.07), 0.02]);
    }
    const pulley = pul.build('turbinePulley_' + def.id);
    pulley.position.set(def.cx, def.cy, Z_BELT);
    pulley.userData.selectableRef = 'turbines';
    layer.add(pulley);

    // static shroud housing around rotor + mounting struts to the frame hoop
    const hs = new StaticBuilder(M);
    hs.addAt(new THREE.TorusGeometry(def.R + 0.3, 0.27, 12, 56), def.shroudMat, [def.cx, def.cy, Z_TURB]);
    hs.addAt(new THREE.TorusGeometry(def.R + 0.52, 0.1, 8, 56), 'brass', [def.cx, def.cy, Z_TURB + 0.2]);
    hs.addAt(new THREE.TorusGeometry(def.R + 0.52, 0.1, 8, 56), 'brass', [def.cx, def.cy, Z_TURB - 0.2]);
    hs.addAt(new THREE.CylinderGeometry(1.25, 1.45, 0.8, 20).rotateX(Math.PI / 2), 'iron', [def.cx, def.cy, Z_TURB - 0.95]);
    hs.addAt(new THREE.TorusGeometry(1.28, 0.16, 8, 24), 'brass', [def.cx, def.cy, Z_TURB - 0.62]);
    // 5 stator vanes behind the rotor
    for (let k = 0; k < 5; k++) {
      const a = k * TAU / 5 + 0.35;
      hs.addAt(new THREE.BoxGeometry(0.5, def.R - 0.9, 0.14), 'ironLight', [def.cx + Math.cos(a) * (0.7 + (def.R - 0.8) / 2), def.cy + Math.sin(a) * (0.7 + (def.R - 0.8) / 2), Z_TURB - 0.5], [0, 0.5, a + Math.PI / 2]);
    }
    // support arms from the main hoop to the shroud
    const dirLen = Math.hypot(def.cx, def.cy);
    const ux = def.cx / dirLen, uy = def.cy / dirLen;
    // support arms: from the hoop point nearest in the pod's direction out to the shroud rim
    const hx = ux * R_FRAME, hy = uy * R_FRAME;
    for (const tilt of [-0.38, 0.38]) {
      const c = Math.cos(tilt), s = Math.sin(tilt);
      const ax = ux * c - uy * s, ay = ux * s + uy * c;
      hs.beam(null, 'iron', [hx, hy, Z_TURB - 0.2], [def.cx + ax * (def.R + 0.3), def.cy + ay * (def.R + 0.3), Z_TURB], 0.34, 0.3);
      hs.addAt(new THREE.SphereGeometry(0.32, 8, 6), 'brass', [def.cx + ax * (def.R + 0.3), def.cy + ay * (def.R + 0.3), Z_TURB]);
    }
    hs.addAt(new THREE.SphereGeometry(0.4, 8, 6), 'brass', [hx, hy, Z_TURB - 0.2]);
    // remove accidental degenerate placeholder beams by rebuilding? (they are zero length, skipped by builder geometry generation)
    const housing = hs.build('turbineHousing_' + def.id);
    housing.userData.selectableRef = 'turbines';
    layer.add(housing);

    // glow ring inside the shroud
    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(def.R + 0.04, 0.075, 8, 56), glowTeal);
    glowRing.position.set(def.cx, def.cy, Z_TURB + 0.42);
    layer.add(glowRing);

    // belt (static loop) + travelling brass fasteners
    const c1 = [gearPulley.pos[0], gearPulley.pos[1]], c2 = [def.cx, def.cy];
    const belt = makeBeltMesh(M, c1, rGearPulley, c2, def.rPulley, 0.13, 0.44, Z_BELT);
    belt.userData.selectableRef = 'turbines';
    layer.add(belt);
    const loop = beltLoopPoints(c1, rGearPulley + 0.13, c2, def.rPulley + 0.13, 72);
    const table = arcLengthTable(loop);
    const nFast = Math.max(10, Math.round(table.total / 1.15));
    const fastMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.9 });
    const fasteners = new THREE.InstancedMesh(new THREE.BoxGeometry(0.26, 0.13, 0.48), fastMat, nFast);
    fasteners.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(nFast * 3), 3);
    const fc = new THREE.Color(0xd9b36a);
    for (let k = 0; k < nFast; k++) fasteners.setColorAt(k, fc);
    fasteners.castShadow = false; fasteners.frustumCulled = false; fasteners.renderOrder = 1;
    fasteners.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    fasteners.userData = { loop, table, nFast, advance: -gearPulley.ratio * rGearPulley, phase: rng.range(0, table.total) };
    fasteners.userData.frustumCulled = false;
    layer.add(fasteners);

    root.add(layer);
    const t = { def, layer, rotor, pulley, ratio, phase: def.phase, fasteners, rPulley: def.rPulley };
    turbines.push(t);
    turbineLayers.push(layer);
  }

  // ---------------- PROPELLER pods (horizontal axis, counter-rotating)
  const pods = [];
  for (const def of POD_DEFS) {
    const layer = new THREE.Group();
    layer.name = 'propPod';
    layer.userData.selectableRef = 'engine';
    layer.userData.explodeOffset = new THREE.Vector3(...def.off);
    const sb = new StaticBuilder(M);
    sb.addAt(new THREE.CylinderGeometry(0.38, 0.46, 1.5, 16), 'iron', [0, 0, 0]);
    sb.addAt(new THREE.CylinderGeometry(0.5, 0.5, 0.2, 16), 'brass', [0, 0, 0.72]);
    sb.addAt(new THREE.ConeGeometry(0.36, 0.7, 14), 'brassPolished', [0, -0.95, 0]);
    sb.addAt(new THREE.TorusGeometry(0.44, 0.1, 8, 20).rotateX(Math.PI / 2), 'brass', [0, 0.86, 0]);
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * TAU;
      sb.addAt(new THREE.BoxGeometry(0.56, 0.09, POD_R - 0.7), 'brassPolished', [Math.sin(a) * (0.45 + (POD_R - 0.8) / 2), 0, Math.cos(a) * (0.45 + (POD_R - 0.8) / 2)], [0.46, a, 0]);
      sb.addAt(new THREE.BoxGeometry(0.3, 0.26, 0.3), 'brassDark', [Math.sin(a) * 0.55, 0, Math.cos(a) * 0.55], [0, a, 0]);
    }
    sb.addAt(new THREE.TorusGeometry(POD_R - 0.32, 0.055, 6, 40).rotateX(Math.PI / 2), 'steel', [0, 0, 0]);
    const rotor = sb.build('propRotor');
    rotor.position.set(def.x, def.y, 0);
    rotor.name = 'propRotor';
    rotor.userData.selectableRef = 'engine';
    layer.add(rotor);
    root.add(layer);
    pods.push({ def, layer, rotor });
    podLayers.push(layer);
  }

  // ---------------- AETHER CONDUITS (glowing tubes, brass collars, travelling pulses)
  const conduitCurves = [];
  {
    const routes = [
      [[-11.6, 0.9, -2.3], [-12.9, 5.0, -1.9], [-11.0, 10.0, -1.4], [-6.9, 14.4, -0.7], [-3.6, 17.5, 0.0], [-3.0, 19.4, 0.0]],
      [[12.35, -0.25, -2.3], [13.9, 4.0, -1.9], [11.2, 9.4, -1.4], [6.7, 14.2, -0.7], [3.6, 17.5, 0.0], [3.0, 19.4, 0.0]],
      [[-4.7, -10.4, -3.1], [-7.9, -5.4, -2.1], [-9.2, 1.6, -1.7], [-6.4, 10.2, -1.0], [-2.1, 17.2, -0.2], [-1.4, 19.4, 0.0]],
      [[4.7, -10.4, -3.1], [7.9, -5.4, -2.1], [9.2, 1.6, -1.7], [6.4, 10.2, -1.0], [2.1, 17.2, -0.2], [1.4, 19.4, 0.0]],
    ];
    const collarSb = new StaticBuilder(M);
    for (const route of routes) {
      const curve = new THREE.CatmullRomCurve3(route.map(p => new THREE.Vector3(...p)), false, 'catmullrom', 0.55);
      curve.arcLengthDivisions = 140;
      const pts = curve.getSpacedPoints(64);
      // dark pressure hose core
      const hose = new THREE.Mesh(new THREE.TubeGeometry(curve, 96, 0.19, 8, false), M.rubber);
      hose.castShadow = false; hose.receiveShadow = false;
      condLayer.add(hose);
      // glowing inner conduit slightly offset toward the viewer
      const glowCurve = new THREE.CatmullRomCurve3(pts.map(p => p.clone()), false, 'catmullrom', 0.55);
      const glowTube = new THREE.Mesh(new THREE.TubeGeometry(glowCurve, 96, 0.105, 8, false), glowTeal);
      glowTube.position.z = 0.17;
      condLayer.add(glowTube);
      // brass collars along the hose
      for (let k = 1; k < 12; k++) {
        const t = k / 12;
        const p = curve.getPointAt(t), tan = curve.getTangentAt(t);
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
        const m = new THREE.Matrix4().compose(p, q, new THREE.Vector3(1, 1, 1));
        collarSb.add(new THREE.TorusGeometry(0.26, 0.07, 6, 14), 'brass', m);
      }
      conduitCurves.push({ curve, points: pts, length: curve.getLength() });
    }
    // a closed aether ring looping under the crankcase
    const ringPts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * TAU;
      ringPts.push(new THREE.Vector3(Math.cos(a) * 5.9, -9.95 + Math.sin(a * 2) * 0.35, Math.sin(a) * 5.9 + 0.3));
    }
    const ringCurve = new THREE.CatmullRomCurve3(ringPts, true, 'catmullrom', 0.5);
    ringCurve.arcLengthDivisions = 160;
    const ringHose = new THREE.Mesh(new THREE.TubeGeometry(ringCurve, 140, 0.2, 8, true), M.rubber);
    condLayer.add(ringHose);
    const ringGlow = new THREE.Mesh(new THREE.TubeGeometry(ringCurve, 140, 0.085, 8, true), glowBlue);
    ringGlow.scale.set(1, 1.03, 1.03);
    condLayer.add(ringGlow);
    conduitCurves.push({ curve: ringCurve, closed: true, length: ringCurve.getLength() });

    condLayer.add(collarSb.build('conduitCollars'));

    // travelling energy pulses (one instanced mesh for all conduits)
    const counts = [15, 15, 13, 13, 12];
    const total = counts.reduce((a, b) => a + b, 0);
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const pulses = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 8, 6), pulseMat, total);
    pulses.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(total * 3), 3);
    const cTeal = new THREE.Color(0x9ffff1), cAmber = new THREE.Color(0xffd27a), cBlue = new THREE.Color(0xaad9ff);
    let idx = 0;
    const pulseInfo = [];
    for (let ci = 0; ci < counts.length; ci++) {
      for (let k = 0; k < counts[ci]; k++) {
        const c = ci === 4 ? cBlue : (k % 3 === 0 ? cAmber : cTeal);
        pulses.setColorAt(idx, c);
        pulseInfo.push({ ci, phase: (k / counts[ci]) + rng.range(-0.02, 0.02), speed: 0.42 + (ci % 2) * 0.1, idx });
        idx++;
      }
    }
    pulses.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    pulses.frustumCulled = false;
    pulses.renderOrder = 2;
    pulses.name = 'aetherPulses';
    condLayer.add(pulses);
    root.userData.pulses = pulses;
    root.userData.pulseInfo = pulseInfo;
    root.userData.conduitCurves = conduitCurves;
  }

  // point lights to spill teal/amber light on the frame at night
  const lightA = new THREE.PointLight(0x48e6d8, 0, 46, 1.9);
  lightA.position.set(0, 2, 6.5);
  const lightB = new THREE.PointLight(0xffb45a, 0, 34, 2.0);
  lightB.position.set(0, -11.5, 2.5);
  root.add(lightA, lightB);

  // ------------------------------------------------------------------ runtime state
  const state = {
    driveAngle: gearById.get('G0').phase,
    speed: clamp(opts.engineSpeed ?? 1, 0, 3),
    speedTarget: clamp(opts.engineSpeed ?? 1, 0, 3),
    flow: 0,
    exploded: 0, explodedTarget: 0,
    ratios: Object.fromEntries(gears.map(g => [g.id, +g.ratio.toFixed(4)])),
  };

  const dummy = new THREE.Object3D();

  function applyExploded() {
    const e = smootherstep(0, 1, state.exploded);
    gearLayer.position.set(0, 0, 5.4 * e);
    frontLayer.position.set(0, 0, 8.8 * e);
    crankLayer.position.set(0, 0, -4.6 * e);
    flyLayer.position.set(0, 0, -9.4 * e);
    condLayer.position.set(0, 2.6 * e, -0.6 * e);
    for (const t of turbines) t.layer.position.set(t.def.off[0] * e, t.def.off[1] * e, t.def.off[2] * e);
    for (const p of pods) p.layer.position.set(p.def.off[0] * e, p.def.off[1] * e, p.def.off[2] * e);
  }

  function update(dt, time, params = {}) {
    const { engineSpeed = 1, exploded = 0, env = null } = params;
    state.speedTarget = clamp(engineSpeed, 0, 3);
    state.speed = damp(state.speed, state.speedTarget, 1.6, dt);
    state.exploded = damp(state.exploded, clamp(exploded, 0, 1), 3.0, dt);
    const dAngle = state.speed * BASE_OMEGA * dt;
    state.driveAngle += dAngle;
    const ang = state.driveAngle;
    state.flow += dt * (0.035 + 0.075 * state.speed);

    // gears
    updateGearTrain(gears, ang);

    // crank + flywheel are keyed to the great wheel
    const g0 = gearById.get('G0');
    const crankAngle = g0.phase + ang; // == g0 rotation angle
    const crankDisc = crankLayer.userData.crankDisc;
    crankDisc.rotation.z = crankAngle; // disc pin built at +X; keyed to the great wheel
    root.userData.flywheel.rotation.z = g0.phase + ang;

    // rods + pistons (exact crank-slider)
    const rods = root.userData.rods, pistons = root.userData.pistons;
    for (let i = 0; i < 7; i++) {
      const a = CYL_ANGLES[i];
      const d = crankAngle - a;
      const sinD = Math.sin(d), cosD = Math.cos(d);
      const rho = CRANK_R * cosD + Math.sqrt(ROD_L * ROD_L - CRANK_R * CRANK_R * sinD * sinD);
      const px = CRANK_R * Math.cos(crankAngle), py = CRANK_R * Math.sin(crankAngle);
      const wx = rho * Math.cos(a), wy = rho * Math.sin(a);
      const dx = wx - px, dy = wy - py;
      const rod = rods[i];
      rod.position.set(px, py, rod.position.z);
      rod.rotation.z = Math.atan2(-dx, dy);
      const piston = pistons[i];
      piston.position.set(wx, wy, piston.position.z);
      piston.rotation.z = a;
    }

    // turbines
    for (const t of turbines) {
      const a = t.phase + t.ratio * ang;
      t.rotor.rotation.z = a;
      t.pulley.rotation.z = a;
      // belt fasteners travel with rim speed of the driving pulley (same linear belt speed everywhere)
      const f = t.fasteners;
      const u = f.userData;
      const base = u.phase + u.advance * (ang - g0.phase);
      for (let k = 0; k < u.nFast; k++) {
        const s = sampleLoop(u.loop, u.table, base + (k / u.nFast) * u.table.total);
        dummy.position.set(s.x, s.y, Z_BELT);
        dummy.rotation.set(0, 0, Math.atan2(s.ty, s.tx) - Math.PI / 2);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        f.setMatrixAt(k, dummy.matrix);
      }
      f.instanceMatrix.needsUpdate = true;
    }

    // propellers
    for (const p of pods) {
      p.rotor.rotation.y = p.def.phase + p.def.ratio * ang;
    }

    // aether pulses along conduits
    {
      const pulses = root.userData.pulses, info = root.userData.pulseInfo;
      for (let k = 0; k < info.length; k++) {
        const inf = info[k];
        const c = conduitCurves[inf.ci];
        const len = c.length || 1;
        let s = (inf.phase + state.flow * inf.speed) % 1;
        if (s < 0) s += 1;
        const p = c.curve.getPointAt(s) || c.curve.getPoint(0);
        dummy.position.set(p.x, p.y, p.z + 0.17);
        const sc = 0.75 + 0.35 * Math.sin((state.flow * 14 + k) * 1.7);
        dummy.scale.setScalar(sc);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        pulses.setMatrixAt(k, dummy.matrix);
      }
      pulses.instanceMatrix.needsUpdate = true;
    }

    applyExploded();

    // glow response to engine speed and environment
    const nightBoost = env ? (0.55 + 0.75 * env.night + 0.25 * env.daylight) : 1;
    const pulse = 0.86 + 0.14 * Math.sin(time * 2.1);
    const e = (0.55 + 0.6 * state.speed) * nightBoost * pulse;
    glowTeal.emissiveIntensity = 1.15 * e;
    glowAmber.emissiveIntensity = 1.05 * e;
    glowBlue.emissiveIntensity = 0.95 * e;
    lightA.intensity = 16 * e;
    lightB.intensity = 9 * e;
    if (root.userData.keelLamp) root.userData.keelLamp.intensity = 11 * e;
    if (env && env.lamp !== undefined) {
      const add = 0.25 + 0.85 * env.lamp;
      glowTeal.emissiveIntensity *= add;
      glowAmber.emissiveIntensity *= add;
      glowBlue.emissiveIntensity *= add;
      lightA.intensity *= add;
      lightB.intensity *= add;
      if (root.userData.keelLamp) root.userData.keelLamp.intensity *= add;
    }
  }

  return {
    root, gears, gearById, turbines, pods, conduitCurves, glowMats,
    state, ratios: state.ratios,
    update, applyExploded,
    setExploded(v) { state.explodedTarget = clamp(v, 0, 1); },
    setSpeed(v) { state.speedTarget = clamp(v, 0, 3); },
    constants: { R_FRAME, Z_GEAR, Z_FRONT, Z_BACK, Z_CRANK, Z_FLY, CRANK_R, ROD_L, CYL_ANGLES, MODULE, BASE_OMEGA },
  };
}

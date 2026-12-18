import { TAU, clamp, damp, Spring, mod } from '../core/math.js';

/**
 * EngineSim holds the kinematics and (simplified) dynamics of the island engine.
 * It has no rendering code. A single generalised coordinate, `phi` (the rotation of
 * the main vertical shaft), drives every rigidly geared component, so a change of
 * speed propagates through the whole train by construction.
 *
 * Frames. Gears live in a 2D plane (u, v) whose normal is the shaft axis:
 *   'Y' vertical shafts:    world (x, y, z) = (u, level, -v), positive = about +Y
 *   'X' horizontal shafts:  world (x, y, z) = (level, v, -u), positive = about +X
 */
export const PRESSURE_ANGLE = (20 * Math.PI) / 180;
export const pitchRadius = (g) => (g.m * g.N) / 2;

/** Gear catalogue. `N` teeth, module `m`, plane frame, centre (u, v), axial level, face width. */
export const GEARS = {
  wheel: { frame: 'Y', N: 72, m: 0.36, u: 0, v: 0, level: -15, width: 0.9, shaft: 'main' },
  pinionA: { frame: 'Y', N: 18, m: 0.36, level: -15, width: 1.2, shaft: 'liftA', mesh: 'wheel', dir: -Math.PI / 2 },
  pinionB: { frame: 'Y', N: 18, m: 0.36, level: -15, width: 1.2, shaft: 'liftB', mesh: 'wheel', dir: Math.PI / 6 },
  pinionC: { frame: 'Y', N: 18, m: 0.36, level: -15, width: 1.2, shaft: 'liftC', mesh: 'wheel', dir: (5 * Math.PI) / 6 },

  crankGearE: { frame: 'X', N: 20, m: 0.25, u: 0, v: -26, level: 17.2, width: 0.7, shaft: 'crankE' },
  layGearE: { frame: 'X', N: 50, m: 0.25, level: 17.2, width: 0.6, shaft: 'layE', mesh: 'crankGearE', dir: 2.793 },
  stepGearE: { frame: 'X', N: 40, m: 0.25, u: 'layGearE', level: 18.6, width: 0.55, shaft: 'layE' },
  dynamoGear: { frame: 'X', N: 16, m: 0.25, level: 18.6, width: 0.75, shaft: 'dynamo', mesh: 'stepGearE', dir: 1.222 },

  crankGearW: { frame: 'X', N: 20, m: 0.25, u: 0, v: -26, level: -17.2, width: 0.7, shaft: 'crankW' },
  layGearW: { frame: 'X', N: 50, m: 0.25, level: -17.2, width: 0.6, shaft: 'layW', mesh: 'crankGearW', dir: 2.793 },
};

/** Bevel set that couples both crankshafts to the main vertical shaft. Apex at (0, -26, 0). */
export const BEVEL = { wheelN: 48, pinionN: 16, m: 0.22, apexY: -26 };
BEVEL.wheelR = (BEVEL.wheelN * BEVEL.m) / 2;
BEVEL.pinionR = (BEVEL.pinionN * BEVEL.m) / 2;
BEVEL.ratio = BEVEL.wheelN / BEVEL.pinionN;

export const CRANK = { y: -26, throw: 1.05, rod: 3.7, xs: [8, 10, 12], phases: [0, TAU / 3, (2 * TAU) / 3] };
export const BELTS = {
  governor: { level: 15.9, r1: 1.3, r2: 1.95, u2: 7.5, v2: -31, source: 'crankE' },
  fan: { level: -15.9, r1: 1.3, r2: 1.95, u2: 7.5, v2: -31, source: 'crankW' },
};
/** Walking-beam pump: crank disc on layW, rocker pivot, coupler, second arm driving a plunger. */
export const BEAM = { r: 1.15, pivot: { u: -1.4, v: -14.6 }, armA: 5.9, armB: 5.0, coupler: 8.35, pumpU: 3.7, pumpRod: 3.2, level: -21.2 };
export const GOVERNOR = { arm: 1.5, g: 9.81, gain: 1.15 };

// Resolve centres and the phase/ratio of each gear relative to phi.
const shafts = {
  main: { ratio: 1, phase: 0 },
  crankE: { ratio: BEVEL.ratio, phase: -Math.PI / 2 + Math.PI / BEVEL.pinionN },
  crankW: { ratio: -BEVEL.ratio, phase: -Math.PI / 2 + Math.PI / BEVEL.pinionN },
};
for (const [id, g] of Object.entries(GEARS)) {
  g.id = id;
  if (typeof g.u === 'string') {
    const s = GEARS[g.u];
    g.u = s.u;
    g.v = s.v;
  }
  if (!g.mesh) { g.offset = 0; continue; }
  const p = GEARS[g.mesh], d = pitchRadius(p) + pitchRadius(g);
  g.u = p.u + Math.cos(g.dir) * d;
  g.v = p.v + Math.sin(g.dir) * d;
  const ps = shafts[p.shaft];
  const k = p.N / g.N;
  // theta2 = dir + pi + pi/N2 - (theta1 - dir) * N1/N2 puts a gap opposite each driving tooth.
  shafts[g.shaft] = { ratio: -ps.ratio * k, phase: g.dir + Math.PI + Math.PI / g.N - (ps.phase + p.offset - g.dir) * k };
  g.offset = 0;
}
export const SHAFTS = shafts;

/** Crank-slider: piston pin height above the crank axis for crank angle a. */
export const sliderHeight = (a, r = CRANK.throw, l = CRANK.rod) => r * Math.sin(a) + Math.sqrt(l * l - (r * Math.cos(a)) ** 2);

/** Intersection of two circles, choosing the side given by `sign`. */
export function circleIntersect(x0, y0, r0, x1, y1, r1, sign = 1) {
  const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy);
  const a = (r0 * r0 - r1 * r1 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r0 * r0 - a * a));
  return [x0 + (a * dx) / d - (sign * h * dy) / d, y0 + (a * dy) / d + (sign * h * dx) / d];
}

/** Four-bar walking beam driven by crank angle a. All values in the X frame plane. */
export function beamPose(a) {
  const B = BEAM, c = GEARS.layGearW;
  const pin = [c.u + B.r * Math.cos(a), c.v + B.r * Math.sin(a)];
  const end = circleIntersect(B.pivot.u, B.pivot.v, B.armA, pin[0], pin[1], B.coupler, -1);
  const ang = Math.atan2(end[1] - B.pivot.v, end[0] - B.pivot.u);
  const far = [B.pivot.u - B.armB * Math.cos(ang), B.pivot.v - B.armB * Math.sin(ang)];
  const dx = B.pumpU - far[0];
  const plunger = far[1] - Math.sqrt(B.pumpRod ** 2 - dx * dx);
  return { pin, end, angle: ang, far, plunger };
}

export class EngineSim {
  constructor() {
    this.phi = 0;
    this.target = 1; // throttle, 1 = nominal
    this.speed = 1; // fraction of nominal speed, has flywheel inertia
    this.nominal = 0.62; // rad/s of the main shaft at throttle 1
    this.pressure = 0.72; // boiler pressure, 0..1
    this.governor = new Spring(0.4, 1.1, 0.45);
    this.mount = new Spring(0, 1.6, 0.12); // engine frame on its suspension springs
    this.altitude = new Spring(0, 0.045, 0.75); // island height error, world units
    this.beltPhase = { governor: 0, fan: 0 };
    this.energy = 0; // distance travelled by pulses in the conduits
  }
  get omega() { return this.speed * this.nominal; }
  /** Angle of a named shaft in its own frame. */
  angle(shaft) { const s = SHAFTS[shaft]; return s.ratio * this.phi + s.phase; }
  rpm(shaft) { return (Math.abs(SHAFTS[shaft].ratio) * this.omega * 60) / TAU; }
  /** Lift scales with the square of propeller speed, as for any fixed-pitch rotor. */
  get lift() { return this.speed * this.speed; }

  step(dt, shake = 0) {
    // First-order flywheel response: the same decay for any frame rate.
    const before = this.speed;
    this.speed = damp(this.speed, this.target, 0.55, dt);
    const lag = (before - this.target) * (1 - Math.exp(-0.55 * dt)) / 0.55;
    const dphi = this.nominal * (this.target * dt + lag); // exact integral of speed
    this.phi += dphi;
    this.pressure = damp(this.pressure, clamp(0.3 + 0.42 * this.target, 0, 1), 0.35, dt);

    const crank = Math.abs(SHAFTS.crankE.ratio) * dphi;
    for (const k of Object.keys(BELTS)) this.beltPhase[k] += crank * BELTS[k].r1;
    this.energy += dphi * 6;

    // Conical-pendulum governor: cos(theta) = g / (omega² L), limited by its stops.
    const w = Math.abs(SHAFTS.crankE.ratio) * this.omega * (BELTS.governor.r1 / BELTS.governor.r2) * 2.6;
    const c = (GOVERNOR.g * 0.62) / Math.max(1e-4, w * w * GOVERNOR.arm);
    this.governor.target = clamp(Math.acos(clamp(c, -1, 1)), 0.28, 1.15);
    this.governor.step(dt);

    this.mount.target = -0.12 * this.lift + shake;
    this.mount.step(dt);
    // Below nominal lift the island settles lower; the atmosphere gets denser and catches it.
    this.altitude.target = clamp((this.lift - 1) * 9, -16, 14);
    this.altitude.step(dt);
  }

  /** Snapshot used by the inspection panel. */
  readout() {
    const a = mod(this.angle('crankE'), TAU);
    return {
      crank: this.rpm('crankE'), main: this.rpm('main'), lift: this.rpm('liftA'), dynamo: this.rpm('dynamo'),
      pressure: this.pressure, liftRatio: this.lift, stroke: (sliderHeight(a) - (CRANK.rod - CRANK.throw)) / (2 * CRANK.throw),
      governor: (this.governor.x * 180) / Math.PI,
    };
  }
}

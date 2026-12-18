import * as THREE from 'three';
import { Batch } from '../geometry/Batch.js';
import { Kit, PAL } from '../world/Kit.js';
import { T, box, cyl, extrude, lathe, tube, pipe, torus, circlePts, sphere, coil, MeshBuilder, along } from '../geometry/primitives.js';
import { addGear, bevelGeometry, bladeGeometry } from '../geometry/gears.js';
import { surface } from '../materials/Materials.js';
import { GEARS, BEVEL, CRANK, BELTS, BEAM, SHAFTS, sliderHeight, beamPose, pitchRadius } from './EngineSim.js';
import { TAU, lerp, smoothstep, smootherstep } from '../core/math.js';

const UP = Math.PI / 2;
/** Plane frames from EngineSim expressed as rotations: local z is the shaft axis. */
const FRAME = { Y: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -UP), X: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), UP) };

/**
 * Assemblies, in the order they separate. `to` is the exploded displacement; positions are
 * always evaluated from the rest pose, so assembling and exploding can never accumulate drift.
 */
export const ASSEMBLIES = {
  frame: { title: 'Suspension frame', to: [0, 0, 0], text: 'A lattice ring hung from the rock on eight coil springs. It carries the whole machine and keeps its tremor out of the streets above.' },
  wheel: { title: 'Great wheel', to: [0, 1.3, 0], text: 'Seventy-two involute teeth driving three eighteen-tooth pinions, so each lift shaft turns four times for every turn of the wheel and in the opposite sense.' },
  boilers: { title: 'Pressure chambers', to: [0, -3, 0], radial: 6.5, text: 'Four riveted chambers heated by cloudstone, a mineral that gives off warmth as it dries. Pressure follows the throttle with a lag, as it would in a real boiler.' },
  steam: { title: 'Steam mains', to: [0, -0.8, 0], text: 'Copper mains carry pressure from the chambers to the cylinder heads. The bright pulses show the direction and rate of flow.' },
  cylinders: { title: 'Twin cylinder banks', to: [0, -4.2, 0], text: 'Two banks of three, with the casting cut away on both sides. Each head brightens on its power stroke, 120 degrees after its neighbour.' },
  pistons: { title: 'Pistons and connecting rods', to: [0, -8.6, 0], text: 'True crank-slider motion: the rods are rigid, so each piston lingers a little longer at the bottom of its stroke than at the top.' },
  cranks: { title: 'Crankshafts and flywheels', to: [0, -13.4, 0], text: 'The two shafts turn opposite ways, which cancels most of their vibration. The flywheels store enough energy to smooth a change of throttle over several seconds.' },
  lift: { title: 'Lift shafts and turbines', to: [0, -9.5, 0], radial: 4, text: 'Three ducted shafts. Turbine stages draw air down the cavity and the rotors below push it away. Lift rises with the square of their speed.' },
  bevel: { title: 'Bevel transfer', to: [0, -17.5, 0], text: 'One forty-eight-tooth crown meets a sixteen-tooth pinion from each bank, turning horizontal rotation into vertical at three to one.' },
  bed: { title: 'Engine bed', to: [0, -22, 0], text: 'Twin box girders with bearing pedestals. Everything that turns is lined up from this one casting.' },
  rotor: { title: 'Main lift rotor', to: [0, -13.5, 0], text: 'The slowest and largest rotor, fixed to the same shaft as the great wheel.' },
  east: { title: 'Dynamo train', to: [8.5, -2, 0], text: 'A compound train off the east crank spins the dynamo that lights the city, and a belt drives the flyball governor beside it.' },
  west: { title: 'Pump train', to: [-8.5, -2, 0], text: 'The west crank works a walking beam that lifts lake water to the cistern, and a belted fan that keeps the cavity clear of steam.' },
};
const ORDER = ['rotor', 'bed', 'bevel', 'lift', 'cranks', 'pistons', 'cylinders', 'east', 'west', 'boilers', 'steam', 'wheel', 'frame'];

export function buildEngine(ctx) {
  const { root, mats, U, sim } = ctx;
  const engine = new THREE.Group();
  engine.name = 'engine';
  root.add(engine);
  const rng = ctx.rng.fork('engine');

  const uPulse = { value: 0 }, uPress = { value: 0.7 }, uBeltE = { value: 0 }, uBeltW = { value: 0 }, uPower = { value: 1 };
  const conduit = (colour, name) => surface(U, 'copper', { metalness: 1 }, {
    uniforms: { uPulse, uPower }, fragmentHead: `uniform float uPulse, uPower; /*${name}*/`,
    fragment: `float q_ = fract(vMUv.y * .135 - uPulse * .16); float w_ = smoothstep(.0, .12, q_) * smoothstep(.42, .16, q_); float slot_ = smoothstep(.82, .95, sin(vMUv.x * 26.)); emit += ${colour} * (w_ * slot_ * 3.4 + slot_ * .12) * uPower;`, defines: { NO_WEATHER: 1, NO_LAMPS: 1 },
  });
  const belt = (u, name) => surface(U, 'fabric', { side: THREE.DoubleSide, roughness: 0.8 }, { uniforms: { uBelt: u }, fragmentHead: `uniform float uBelt; /*${name}*/`, fragment: 'float q_ = fract((vMUv.y - uBelt) / .42); col *= .7 + .35 * smoothstep(.06, .1, q_) * smoothstep(1., .96, q_); float s_ = fract((vMUv.y - uBelt) / 5.1); col = mix(col, vec3(.55, .42, .22), step(s_, .03));', defines: { NO_WEATHER: 1, NO_LAMPS: 1 } });
  const M = { ...mats, steamline: conduit('vec3(1., .45, .12)', 'steam'), aether: conduit('vec3(.18, .85, .80)', 'aether!'), beltE: belt(uBeltE, 'e'), beltW: belt(uBeltW, 'ww') };

  const asm = {};
  for (const [id, a] of Object.entries(ASSEMBLIES)) { const g = new THREE.Group(); g.name = id; engine.add(g); asm[id] = { id, ...a, group: g, batch: new Batch(), parts: [] }; asm[id].kit = new Kit(ctx, asm[id].batch, rng.fork(id)); }
  const rotors = [];
  /** Adds a rotating part. Geometry is authored in the shaft frame: z is the axis, levels are absolute. */
  const rotor = (id, shaft, frame, u, v, fn, parent = asm[id].group) => {
    const holder = new THREE.Group(), spin = new THREE.Group(), q = new Batch();
    holder.quaternion.copy(FRAME[frame]);
    holder.position.copy(new THREE.Vector3(u, v, 0).applyQuaternion(FRAME[frame]));
    fn(q);
    spin.add(q.build(M, { name: `${id}-${shaft}` }));
    holder.add(spin);
    parent.add(holder);
    const r = { spin, angle: typeof shaft === 'function' ? shaft : () => sim.angle(shaft) };
    rotors.push(r);
    return holder;
  };
  const axial = (z) => T(0, 0, z, UP); // cylinder along the shaft axis
  const collar = (q, z, r = 0.6, w = 0.35) => { q.add('brass', cyl(r, r, w, 18, 0.05), axial(z), PAL.brass); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; q.add('iron', cyl(0.05, 0.05, w + 0.1, 6), T(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, z, UP), PAL.iron); } };

  /* ---------------- Suspension frame --------------------------------------------------- */
  {
    const { batch: b, kit: k } = asm.frame, R = 23, n = 24, p = (i, y, r = R) => [Math.cos((i / n) * TAU) * r, y, Math.sin((i / n) * TAU) * r];
    for (let i = 0; i < n; i++) {
      for (const y of [-12.6, -13.9]) b.beam('paint', p(i, y), p(i + 1, y), 0.3, 0.3, '#33524f');
      b.beam('paint', p(i, -12.6), p(i, -13.9), 0.2, 0.2, '#33524f');
      b.rod('iron', p(i, -12.6), p(i + 1, -13.9), 0.06, PAL.iron, 5); b.rod('iron', p(i + 1, -12.6), p(i, -13.9), 0.06, PAL.iron, 5);
      for (const y of [-12.6, -13.9]) for (const s of [-0.06, 0.06]) { const q = p(i + s * 3, y, R - 0.17); b.rivet('brass', ...q, 0.07, PAL.brass); }
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU + Math.PI / 6, c = Math.cos(a), s = Math.sin(a);
      b.beam('paint', [c * 1.2, -12.5, s * 1.2], [c * R, -12.6, s * R], 0.34, 0.5, '#33524f');
      for (let q = 1; q < 8; q++) { const r0 = 1.2 + (q - 1) * 3, r1 = r0 + 1.5; b.rod('iron', [c * r0, -12.2, s * r0], [c * r1, -11.4, s * r1], 0.05, PAL.iron, 5); b.rod('iron', [c * r1, -11.4, s * r1], [c * (r0 + 3), -12.2, s * (r0 + 3)], 0.05, PAL.iron, 5); }
      b.beam('iron', [c * 2, -11.4, s * 2], [c * 21.5, -11.4, s * 21.5], 0.14, 0.14, PAL.iron);
    }
    b.add('iron', lathe([[0.5, -13.2], [1.5, -13.2], [1.5, -12.1], [0.9, -11.6], [0.8, -10.9], [0.5, -10.9], [0.5, -13.2]], 24), T(), PAL.iron);
    b.add('brass', torus(1.45, 0.1, 28, 8), T(0, -12.2, 0), PAL.brass);
    // Bearing housings above each lift pinion.
    for (const id of ['pinionA', 'pinionB', 'pinionC']) { const g = GEARS[id], x = g.u, z = -g.v, a = Math.atan2(z, x); b.add('iron', lathe([[0.42, -13.4], [0.95, -13.4], [0.95, -12.6], [0.6, -12.2], [0.42, -12.2], [0.42, -13.4]], 18), T(x, 0, z), PAL.iron); for (const s of [-0.2, 0.2]) b.beam('paint', [x, -12.7, z], [Math.cos(a + s) * R, -12.7, Math.sin(a + s) * R], 0.26, 0.36, '#33524f'); for (const s of [-0.45, 0.45]) b.beam('paint', [x, -12.7, z], [Math.cos(a + s) * 10, -12.55, Math.sin(a + s) * 10], 0.2, 0.26, '#33524f'); }
    // Hangers that carry the engine bed.
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      b.beam('paint', [sx * 22.4, -13.9, sz * 2.6], [sx * 22.4, -29.6, sz * 2.6], 0.42, 0.42, '#33524f');
      b.rod('iron', [sx * 22.4, -15, sz * 2.6], [sx * 22.4, -29, -sz * 2.6], 0.08, PAL.iron, 6);
      b.beam('paint', [sx * 22.4, -14, sz * 2.6], [sx * 19.5, -13.9, sz * 12], 0.24, 0.3, '#33524f');
      for (let y = -15; y > -29; y -= 2) b.rivet('brass', sx * 22.62, y, sz * 2.6, 0.08, PAL.brass);
    }
  }
  // Coil springs between rock and ring stretch with the mount displacement.
  const springs = [];
  const springGeo = coil(0.55, 0.11, 1, 7, 7);
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) / 8) * TAU, g = new THREE.Group(), q = new Batch();
    q.add('brass', springGeo, T(), '#c89a52');
    const s = q.build(M, { name: 'spring' }); g.add(s); g.position.set(Math.cos(a) * 23, -9.3, Math.sin(a) * 23); root.add(g);
    const d = new Batch();
    d.cyl('iron', 0.8, 0.8, 0.25, 0, 0, 0, PAL.iron, 16, 0.04); d.cyl('iron', 0.2, 0.2, 2.2, 0, -1.0, 0, PAL.iron, 10); d.cyl('iron', 0.95, 0.8, 1.0, 0, 0.55, 0, PAL.iron, 12);
    g.add(d.build(M, { name: 'spring-seat' }));
    springs.push(s);
  }

  /* ---------------- Great wheel train ---------------------------------------------------- */
  rotor('wheel', 'main', 'Y', 0, 0, (q) => {
    const g = GEARS.wheel;
    addGear(q, 'bronze', { ...g, bore: 0.6, spokes: 8, color: '#b98a4e', rimKey: 'brass', m4: T(0, 0, g.level) });
    q.add('iron', cyl(0.58, 0.58, 9.5, 22), axial(-15.6), '#62676f');
    collar(q, -13.6, 1.0); collar(q, -16.8, 0.95); collar(q, -20.1, 1.0, 0.5);
    for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; q.add('copper', cyl(0.13, 0.13, 1.1, 8), T(Math.cos(a) * 11.3, Math.sin(a) * 11.3, g.level, UP), PAL.copper); }
  });

  /* ---------------- Lift shafts ------------------------------------------------------------ */
  const blade = bladeGeometry({ r0: 0.5, r1: 5.1, chord0: 1.0, chord1: 1.5, pitch0: 0.95, pitch1: 0.42, thick: 0.1, sweep: 0.5, n: 12 });
  const vane = bladeGeometry({ r0: 0.6, r1: 2.25, chord0: 0.4, chord1: 0.5, pitch0: 0.95, pitch1: 0.65, thick: 0.035, sweep: 0.08, n: 4 });
  const liftGroups = [];
  for (const id of ['pinionA', 'pinionB', 'pinionC']) {
    const g = GEARS[id], holder = new THREE.Group(), x = g.u, z = -g.v;
    asm.lift.group.add(holder);
    liftGroups.push({ holder, dir: new THREE.Vector3(x, 0, z).normalize() });
    rotor('lift', g.shaft, 'Y', g.u, g.v, (q) => {
      addGear(q, 'brass', { ...g, bore: 0.36, spokes: 5, color: PAL.brass, m4: T(0, 0, g.level) });
      q.add('iron', cyl(0.34, 0.34, 23.6, 16), axial(-23.8), '#62676f');
      collar(q, -17.6, 0.62); collar(q, -26, 0.62); collar(q, -33.6, 0.7, 0.5);
      for (let s = 0; s < 3; s++) {
        const lv = -20.3 - s * 1.5;
        q.add('copper', cyl(0.72, 0.72, 0.5, 18, 0.05), axial(lv), PAL.copper);
        for (let i = 0; i < 18; i++) q.add('brass', vane, T(0, 0, lv, UP).multiply(T(0, 0, 0, 0, (i / 18) * TAU + s * 0.2)), '#cfa460');
      }
      for (let i = 0; i < 3; i++) q.add('brass', blade, T(0, 0, -35, UP).multiply(T(0, 0, 0, 0, (i / 3) * TAU)), '#c79a55');
      q.add('copper', lathe([[0, -1.3], [0.35, -1.1], [0.7, -0.5], [0.82, 0.1], [0.8, 0.5], [0.5, 0.9], [0, 0.9]], 20, { crease: 0.9 }), T(0, 0, -35, UP), PAL.copper);
    }, holder);
    const b = new Batch(), y0 = -24.6, y1 = -19.2;
    b.within(T(x, 0, z), () => {
      for (const y of [y0, (y0 + y1) / 2, y1]) b.add('iron', torus(2.5, 0.1, 40, 8), T(0, y, 0), PAL.iron);
      for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; b.rod('brass', [Math.cos(a) * 2.5, y0, Math.sin(a) * 2.5], [Math.cos(a) * 2.5, y1, Math.sin(a) * 2.5], 0.07, PAL.brass, 6); }
      for (const y of [y1, y0]) { b.add('iron', lathe([[0.4, -0.16], [0.66, -0.16], [0.66, 0.16], [0.4, 0.16], [0.4, -0.16]], 16), T(0, y, 0), PAL.iron); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; b.beam('iron', [Math.cos(a) * 0.6, y, Math.sin(a) * 0.6], [Math.cos(a) * 2.5, y, Math.sin(a) * 2.5], 0.1, 0.16, PAL.iron); } }
      // Rotor duct with stays.
      b.add('copper', lathe([[5.42, -0.75], [5.6, -0.8], [5.75, 0], [5.6, 0.8], [5.42, 0.75], [5.35, 0], [5.42, -0.75]], 56, { crease: 0.9 }), T(0, -35, 0), PAL.copper);
      for (const y of [-35.7, -34.3]) b.add('brass', torus(5.62, 0.07, 56, 6), T(0, y, 0), PAL.brass);
      b.add('iron', lathe([[0.4, -0.3], [0.8, -0.3], [0.8, 0.3], [0.4, 0.3], [0.4, -0.3]], 18), T(0, -32.6, 0), PAL.iron);
      for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.5; b.rod('iron', [Math.cos(a) * 0.7, -32.6, Math.sin(a) * 0.7], [Math.cos(a) * 5.5, -34.4, Math.sin(a) * 5.5], 0.1, PAL.iron, 7); b.rod('iron', [Math.cos(a) * 2.5, y0, Math.sin(a) * 2.5], [Math.cos(a) * 0.7, -32.4, Math.sin(a) * 0.7], 0.07, PAL.iron, 6); }
    });
    holder.add(b.build(M, { name: 'lift-cage' }));
  }

  /* ---------------- Crankshafts, pistons, cylinders ------------------------------------------- */
  const web = extrude([...circlePts(0.46, 10, CRANK.throw, 0, -1.9, 1.9), ...circlePts(1.5, 14, -0.1, 0, 2.15, 4.13)], 0.2, [], 0.02);
  for (const side of [1, -1]) {
    const shaft = side > 0 ? 'crankE' : 'crankW';
    rotor('cranks', shaft, 'X', 0, CRANK.y, (q) => {
      const journal = (a, c) => q.add('iron', cyl(0.36, 0.36, Math.abs(c - a), 18), axial((a + c) / 2), '#757b84');
      const xs = CRANK.xs.map((x) => x * side);
      let last = 5.6 * side;
      xs.forEach((x, i) => {
        journal(last, x - 0.42 * side); last = x + 0.42 * side;
        for (const o of [-0.34, 0.34]) q.add('iron', web, T(0, 0, x + o, 0, 0, CRANK.phases[i]), '#6b7078');
        q.add('brass', cyl(0.27, 0.27, 0.5, 16), T(Math.cos(CRANK.phases[i]) * CRANK.throw, Math.sin(CRANK.phases[i]) * CRANK.throw, x, UP), PAL.brass);
      });
      journal(last, 17.8 * side);
      collar(q, 13.0 * side, 0.6, 0.3);
      // Flywheel: heavy rim, six curved arms.
      const F = T(0, 0, 14.5 * side);
      const up = UP;
      q.add('paint', lathe([[3.55, -0.36], [4.2, -0.36], [4.28, -0.28], [4.28, 0.28], [4.2, 0.36], [3.55, 0.36], [3.55, -0.36]], 72), F.clone().multiply(T(0, 0, 0, up)), '#8c3427');
      for (const z of [-0.37, 0.37]) q.add('brass', torus(3.9, 0.05, 72, 6), F.clone().multiply(T(0, 0, z, up)), PAL.brass);
      q.add('iron', cyl(0.8, 0.8, 0.9, 22, 0.06), F.clone().multiply(T(0, 0, 0, up)), PAL.iron);
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU, pt = (r, d) => [Math.cos(a + d) * r, Math.sin(a + d) * r, 0]; q.add('paint', tube([pt(0.6, 0), pt(1.6, 0.16), pt(2.6, 0.16), pt(3.65, 0)], 0.17, 8), F, '#8c3427'); }
      for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU; q.rivet('brass', Math.cos(a) * 4.02, Math.sin(a) * 4.02, 14.5 * side + 0.37, 0.06, PAL.brass); }
      // Belt pulley.
      q.add('iron', lathe([[0.36, -0.4], [1.2, -0.4], [1.38, -0.4], [1.38, -0.34], [1.3, -0.3], [1.3, 0.3], [1.38, 0.34], [1.38, 0.4], [0.36, 0.4]], 32), T(0, 0, 15.9 * side, up), PAL.iron);
      const cg = GEARS[side > 0 ? 'crankGearE' : 'crankGearW'];
      addGear(q, 'brass', { ...cg, bore: 0.37, spokes: 5, color: PAL.brass, m4: T(0, 0, cg.level) });
      const bp = bevelGeometry({ N: BEVEL.pinionN, m: BEVEL.m, mateN: BEVEL.wheelN, face: 1.25, dir: -side, bore: 0.35 });
      q.add('brass', bp.geo, T(0, 0, BEVEL.wheelR * side), PAL.brass);
      q.add('iron', cyl(0.75, 0.75, 0.5, 18, 0.05), axial((BEVEL.wheelR + 0.72) * side), PAL.iron);
    });
  }
  rotor('bevel', 'main', 'Y', 0, 0, (q) => {
    const bw = bevelGeometry({ N: BEVEL.wheelN, m: BEVEL.m, mateN: BEVEL.pinionN, face: 1.25, dir: 1, bore: 0.6 });
    const lv = BEVEL.apexY - BEVEL.pinionR;
    q.add('bronze', bw.geo, T(0, 0, lv), '#b98a4e');
    q.add('iron', cyl(0.58, 0.58, 12.6, 22), axial(-26.6), '#62676f');
    q.add('iron', lathe([[0.58, -0.4], [2.4, -0.55], [1.2, -1.1], [0.95, -1.5], [0.58, -1.5]], 24), T(0, 0, lv, UP), PAL.iron);
    collar(q, -20.65, 1.0, 0.4); collar(q, -32.4, 1.0, 0.5); collar(q, -24.2, 0.85);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; q.add('brass', cyl(0.09, 0.09, 0.2, 6), T(Math.cos(a) * 1.9, Math.sin(a) * 1.9, lv - 0.75, UP), PAL.brass); }
  });

  const pistonProto = (() => {
    const q = new Batch();
    q.add('copper', lathe([[0, -0.25], [0.5, -0.25], [0.57, -0.2], [0.57, 0.12], [0.6, 0.12], [0.6, 0.2], [0.57, 0.2], [0.57, 0.3], [0.6, 0.3], [0.6, 0.38], [0.57, 0.38], [0.57, 0.5], [0.6, 0.5], [0.6, 0.58], [0.57, 0.58], [0.55, 0.72], [0.3, 0.78], [0, 0.78]], 26), T(), '#d6905f');
    q.add('iron', cyl(0.13, 0.13, 1.1, 12), T(0, 0, 0, 0, 0, UP), PAL.iron);
    return q.build(M, { name: 'piston' });
  })();
  const rodProto = (() => {
    const q = new Batch(), l = CRANK.rod;
    const prof = [[-0.16, 0.36], [0.16, 0.36], [0.11, l - 0.2], [-0.11, l - 0.2]];
    q.add('iron', extrude(prof, 0.1), T(0, 0, 0, 0, UP), '#8a9099');
    for (const s of [-1, 1]) q.add('iron', extrude([[s * 0.2, 0.34], [s * 0.12, 0.34], [s * 0.075, l - 0.18], [s * 0.15, l - 0.18]], 0.24), T(0, 0, 0, 0, UP), '#8a9099');
    q.add('brass', lathe([[0.28, -0.17], [0.46, -0.17], [0.46, 0.17], [0.28, 0.17], [0.28, -0.17]], 22), T(0, 0, 0, 0, 0, UP), PAL.brass);
    q.add('brass', lathe([[0.13, -0.15], [0.25, -0.15], [0.25, 0.15], [0.13, 0.15], [0.13, -0.15]], 18), T(0, l, 0, 0, 0, UP), PAL.brass);
    for (const z of [-0.4, 0.4]) q.add('iron', cyl(0.055, 0.055, 0.5, 6), T(0, 0, z), PAL.iron);
    return q.build(M, { name: 'conrod' });
  })();
  const cyls = [];
  for (const side of [1, -1]) CRANK.xs.forEach((x, i) => {
    const piston = pistonProto.clone(), rod = rodProto.clone();
    asm.pistons.group.add(piston, rod);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), new THREE.MeshBasicMaterial({ color: 0x000000 }));
    head.position.set(x * side, -19.75, 0);
    asm.cylinders.group.add(head);
    cyls.push({ x: x * side, shaft: side > 0 ? 'crankE' : 'crankW', phase: CRANK.phases[i], piston, rod, head, way: side });
    const { batch: b } = asm.cylinders;
    b.within(T(x * side, 0, 0), () => {
      // Two shells leave windows on both faces; liner, flanges, studs and cooling fins.
      for (const s of [0, Math.PI]) {
        const o = { start: s - 0.95, length: 1.9 };
        b.add('paint', lathe([[0.63, -23.4], [0.86, -23.4], [0.86, -19.95], [0.63, -19.95], [0.63, -23.4]], 18, o), T(), '#33524f');
        for (let f = 0; f < 6; f++) b.add('paint', lathe([[0.85, -22.9 + f * 0.5], [1.0, -22.87 + f * 0.5], [1.0, -22.79 + f * 0.5], [0.85, -22.76 + f * 0.5]], 18, o), T(), '#33524f');
        for (const e of [-0.95, 0.95]) { const a = s + e; b.box('brass', 0.26, 3.45, 0.05, Math.cos(a) * 0.75, -21.68, Math.sin(a) * 0.75, PAL.brass, { ry: -a }); }
      }
      b.add('brass', lathe([[0.63, -23.55], [1.12, -23.55], [1.12, -23.38], [0.63, -23.38]], 28), T(), PAL.brass);
      b.add('brass', lathe([[0.63, -19.97], [1.12, -19.97], [1.12, -19.78], [0.63, -19.78]], 28), T(), PAL.brass);
      b.add('copper', lathe([[0.3, -19.8], [0.98, -19.8], [0.94, -19.4], [0.6, -19.1], [0.28, -19.0], [0.28, -18.6], [0, -18.6]], 24, { crease: 0.8 }), T(), PAL.copper);
      for (let q = 0; q < 10; q++) { const a = (q / 10) * TAU; b.add('iron', cyl(0.055, 0.055, 0.34, 6), T(Math.cos(a) * 1.04, -19.82, Math.sin(a) * 1.04), PAL.iron); b.add('iron', cyl(0.055, 0.055, 0.3, 6), T(Math.cos(a) * 1.04, -23.46, Math.sin(a) * 1.04), PAL.iron); }
    });
  });
  for (const side of [1, -1]) {
    const { batch: b } = asm.cylinders;
    for (const z of [-1.25, 1.25]) {
      b.beam('paint', [6.6 * side, -23.75, z], [13.4 * side, -23.75, z], 0.3, 0.36, '#33524f');
      for (const x of [7, 9, 11, 13]) b.beam('paint', [x * side, -23.75, z], [x * side, -29.4, Math.sign(z) * 2.6], 0.2, 0.26, '#33524f');
    }
    for (const x of [7, 9, 11, 13]) b.beam('paint', [x * side, -23.75, -1.25], [x * side, -23.75, 1.25], 0.2, 0.3, '#33524f');
    b.add('copper', pipe([[6.6 * side, -18.3, 0], [8 * side, -18.3, 0], [10 * side, -18.3, 0], [12.9 * side, -18.3, 0]], 0.32, 12), T(), PAL.copper);
    for (const x of [6.7, 9, 11, 12.9]) b.add('brass', torus(0.35, 0.07, 18, 6), T(x * side, -18.3, 0, 0, 0, UP), PAL.brass);
  }

  /* ---------------- Bed ------------------------------------------------------------------------- */
  {
    const { batch: b } = asm.bed;
    for (const z of [-2.6, 2.6]) {
      for (const dy of [-0.32, 0.32]) b.beam('paint', [-22.6, -30 + dy, z], [22.6, -30 + dy, z], 0.62, 0.1, '#2e4a48');
      b.beam('paint', [-22.6, -30, z], [22.6, -30, z], 0.12, 0.62, '#2e4a48');
      for (let x = -22; x <= 22; x += 1) { b.rivet('brass', x, -29.64, z + 0.2, 0.055, PAL.brass); b.rivet('brass', x, -29.64, z - 0.2, 0.055, PAL.brass); if (x % 2 === 0) b.box('paint', 0.08, 0.56, 0.56, x, -30, z, '#2e4a48'); }
    }
    for (let x = -21; x <= 21; x += 3.5) b.beam('paint', [x, -30.1, -2.6], [x, -30.1, 2.6], 0.2, 0.3, '#2e4a48');
    for (const side of [1, -1]) for (const x of [6.75, 9, 11, 13.35, 16.5]) {
      const X = x * side;
      b.add('iron', extrude([[-2.5, -29.65], [2.5, -29.65], [2.2, -29.3], [0.75, -26.3], [0.62, -25.95], [0.36, -25.95], [0, -26.4], [-0.36, -25.95], [-0.62, -25.95], [-0.75, -26.3], [-2.2, -29.3]], 0.26, [[[-1.25, -29.2], [0, -27.2], [1.25, -29.2]].reverse()]), T(X, 0, 0, 0, UP), PAL.iron);
      b.add('brass', lathe([[0.37, -0.2], [0.58, -0.2], [0.58, 0.2], [0.37, 0.2], [0.37, -0.2]], 22), T(X, -26, 0, 0, 0, UP), PAL.brass);
      b.add('brass', cyl(0.12, 0.09, 0.22, 8), T(X, -25.32, 0), PAL.brass);
    }
    b.add('iron', lathe([[0.62, -31.8], [1.5, -31.8], [1.5, -30.6], [1.0, -30.0], [0.62, -30.0], [0.62, -31.8]], 24), T(), PAL.iron);
    for (const x of [-1.3, 1.3]) b.beam('paint', [x, -30.3, -2.6], [x, -30.3, 2.6], 0.3, 0.4, '#2e4a48');
    // Outriggers to the foot bearings of the lift shafts.
    for (const id of ['pinionA', 'pinionB', 'pinionC']) {
      const g = GEARS[id], x = g.u, z = -g.v, sz = Math.sign(z);
      b.add('iron', lathe([[0.38, -30.5], [0.85, -30.5], [0.85, -29.6], [0.38, -29.6], [0.38, -30.5]], 18), T(x, 0, z), PAL.iron);
      for (const s of [-1, 1]) b.beam('paint', [x + s * 0.6, -30.05, z], [x + s * (Math.abs(x) < 1 ? 5 : 1.8), -30.05, sz * 2.6], 0.26, 0.36, '#2e4a48');
    }
  }

  /* ---------------- Main rotor --------------------------------------------------------------------- */
  const big = bladeGeometry({ r0: 1.0, r1: 9.2, chord0: 1.7, chord1: 2.3, pitch0: 0.85, pitch1: 0.36, thick: 0.17, sweep: 1.2, n: 18 });
  rotor('rotor', 'main', 'Y', 0, 0, (q) => {
    q.add('iron', cyl(0.58, 0.58, 12.6, 22), axial(-39.2), '#62676f');
    collar(q, -33.1, 1.0, 0.5);
    for (let i = 0; i < 5; i++) { q.add('bronze', big, T(0, 0, -44.5, UP).multiply(T(0, 0, 0, 0, (i / 5) * TAU)), '#b98a4e'); }
    q.add('copper', lathe([[0, -2.6], [0.4, -2.4], [1.1, -1.3], [1.5, -0.2], [1.5, 0.8], [1.1, 1.4], [0.6, 1.7]], 30, { crease: 0.9 }), T(0, 0, -44.5, UP), PAL.copper);
    q.add('brass', torus(1.52, 0.1, 36, 8), T(0, 0, -44.2, UP), PAL.brass);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; q.rod('brass', [Math.cos(a) * 0.6, Math.sin(a) * 0.6, -39.5], [Math.cos(a) * 4.4, Math.sin(a) * 4.4, -44.1], 0.07, PAL.brass, 6); }
  });

  /* ---------------- Boilers and mains ------------------------------------------------------------------ */
  const boilers = [];
  for (const sx of [1, -1]) for (const sz of [1, -1]) {
    const X = sx * 10, Z = sz * 17.3, g = new THREE.Group(), b = new Batch(), k = new Kit(ctx, b, rng);
    b.within(T(X, -20.5, Z), () => {
      const p = [[0, -3.7]];
      for (let i = 1; i <= 8; i++) { const a = (i / 8) * UP; p.push([Math.sin(a) * 2.2, -2.2 - Math.cos(a) * 1.5]); }
      for (let i = 0; i <= 8; i++) { const a = (i / 8) * UP; p.push([Math.cos(a) * 2.2, 2.2 + Math.sin(a) * 1.5]); }
      b.add('copper', lathe(p, 40, { crease: 0.7 }), T(), '#c27e54');
      for (const y of [-2.2, -0.75, 0.75, 2.2]) { b.add('brass', lathe([[2.18, y - 0.13], [2.28, y - 0.13], [2.28, y + 0.13], [2.18, y + 0.13]], 44), T(), PAL.brass); for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU; b.rivet('iron', Math.cos(a) * 2.29, y, Math.sin(a) * 2.29, 0.05, PAL.iron); } }
      const out = Math.atan2(X, Z) + Math.PI; // face the engine
      b.within(T(0, 0, 0, 0, out), () => {
        b.add('iron', cyl(0.72, 0.72, 0.3, 22, 0.05), T(0, -1.45, 2.2, UP), PAL.iron); b.add('glow', cyl(0.46, 0.46, 0.34, 20), T(0, -1.45, 2.22, UP), '#ff7a2a');
        for (let i = -2; i <= 2; i++) b.box('iron', 0.06, 0.95, 0.06, i * 0.18, -1.45, 2.42, PAL.iron);
        b.add('brass', cyl(0.42, 0.42, 0.16, 24, 0.03), T(0, 0.1, 2.28, UP), PAL.brass); b.add('plain', cyl(0.35, 0.35, 0.18, 24), T(0, 0.1, 2.285, UP), '#f3ead6');
        for (let i = 0; i < 9; i++) { const a = lerp(-2.2, 2.2, i / 8); b.box('iron', 0.02, 0.07, 0.02, Math.sin(a) * 0.27, 0.1 + Math.cos(a) * 0.27, 2.38, '#222', { rz: -a }); }
      });
      for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.5; b.rod('iron', [Math.cos(a) * 2.1, 2.3, Math.sin(a) * 2.1], [Math.cos(a) * 1.6, 6.7, Math.sin(a) * 1.6], 0.09, PAL.iron, 7); }
      b.cyl('brass', 0.2, 0.2, 0.6, 0.9, 3.7, 0, PAL.brass, 12); b.cyl('iron', 0.32, 0.32, 0.1, 0.9, 4.05, 0, PAL.iron, 12);
    });
    g.add(b.build(M, { name: 'boiler' }));
    const needle = new Batch(); needle.box('paint', 0.03, 0.27, 0.02, 0, 0.11, 0, '#b02a1c');
    const nd = needle.build(M, { name: 'needle' }), out = Math.atan2(X, Z) + Math.PI;
    nd.position.set(X + Math.sin(out) * 2.4, -20.4, Z + Math.cos(out) * 2.4); nd.rotation.order = 'YXZ'; nd.rotation.y = out;
    g.add(nd);
    asm.boilers.group.add(g);
    boilers.push({ g, nd, dir: new THREE.Vector3(X, 0, Z).normalize() });
    ctx.smoke.push({ x: X + 0.9, y: -16.2, z: Z, n: 10, vy: 0.9, life: 3.6, s0: 0.12, s1: 1.2, alpha: 0.26, color: [1, 0.96, 0.92], wind: 0.12 });
    const { batch: s } = asm.steam;
    s.add('steamline', pipe([[X, -16.7, Z], [X * 0.995, -16.3, Z * 0.9], [sx * 11, -17.0, sz * 10], [sx * 10, -17.4, sz * 4], [sx * 10, -17.6, sz * 1.2], [sx * 10, -18.1, 0]], 0.28, 12, 9), T(), PAL.copper);
    for (const pt of [[X, -16.5, Z * 0.97], [sx * 11, -17.0, sz * 10], [sx * 10.05, -17.4, sz * 4.2]]) s.add('brass', torus(0.34, 0.08, 18, 7), T(pt[0], pt[1], pt[2], UP), PAL.brass);
    s.add('iron', torus(0.42, 0.05, 20, 6), T(sx * 10.9, -16.2, sz * 8.6), '#a33b2c'); s.rod('iron', [sx * 10.9, -17, sz * 8.6], [sx * 10.9, -16.2, sz * 8.6], 0.05, PAL.iron, 6);
    for (let q = 0; q < 4; q++) { const a = (q / 4) * TAU; s.rod('iron', [sx * 10.9, -16.2, sz * 8.6], [sx * 10.9 + Math.cos(a) * 0.42, -16.2, sz * 8.6 + Math.sin(a) * 0.42], 0.03, '#a33b2c', 5); }
  }

  /* ---------------- Dynamo train (east) and pump train (west) -------------------------------------------- */
  const gearRotor = (id, key, extra) => { const g = GEARS[key]; rotor(id, g.shaft, 'X', g.u, g.v, extra); };
  gearRotor('east', 'layGearE', (q) => {
    addGear(q, 'bronze', { ...GEARS.layGearE, bore: 0.34, spokes: 6, color: '#b98a4e', m4: T(0, 0, 17.2) });
    addGear(q, 'brass', { ...GEARS.stepGearE, bore: 0.34, spokes: 5, color: PAL.brass, m4: T(0, 0, 18.6) });
    q.add('iron', cyl(0.32, 0.32, 4.4, 16), axial(18.2), '#757b84');
  });
  gearRotor('east', 'dynamoGear', (q) => {
    addGear(q, 'copper', { ...GEARS.dynamoGear, bore: 0.3, spokes: 0, color: PAL.copper, m4: T(0, 0, 18.6) });
    q.add('iron', cyl(0.28, 0.28, 6.8, 16), axial(21.0), '#757b84');
    q.add('copper', cyl(0.98, 0.98, 2.2, 30, 0.05), axial(22), '#c9784a');
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU; q.add('brass', box(0.12, 0.1, 2.3), T(Math.cos(a) * 1.0, Math.sin(a) * 1.0, 22, 0, 0, a), PAL.brass); }
    q.add('brass', cyl(0.5, 0.5, 0.5, 24), axial(24.0), PAL.brass);
  });
  gearRotor('west', 'layGearW', (q) => {
    addGear(q, 'bronze', { ...GEARS.layGearW, bore: 0.34, spokes: 6, color: '#b98a4e', m4: T(0, 0, -17.2) });
    q.add('iron', cyl(0.32, 0.32, 5.0, 16), axial(-18.9), '#757b84');
    q.add('iron', extrude([...circlePts(0.4, 8, BEAM.r, 0, -1.6, 1.6), ...circlePts(0.62, 10, 0, 0, 1.75, 4.53)], 0.24), T(0, 0, BEAM.level + 0.42), '#6b7078');
    q.add('brass', cyl(0.17, 0.17, 0.75, 12), T(BEAM.r, 0, BEAM.level + 0.1, UP), PAL.brass);
  });

  const pedestal = (b, x, z, y, foot, w = 0.28) => { // A-frame carrying a horizontal bearing
    b.add('iron', lathe([[0.33, -0.2], [0.55, -0.2], [0.55, 0.2], [0.33, 0.2], [0.33, -0.2]], 18), T(x, y, z, 0, 0, UP), PAL.iron);
    for (const f of foot) b.beam('paint', [x, y, z], f, w, w, '#33524f');
  };
  {
    const { batch: b, kit: k } = asm.east, L = GEARS.layGearE, D = GEARS.dynamoGear, lz = -L.u, dz = -D.u;
    for (const x of [16.3, 19.9]) pedestal(b, x, lz, L.v, [[x, -29.7, 2.6], [x, -13.9, 12.5]]);
    b.within(T(22, D.v, dz), () => {
      for (const s of [0.55, 0.55 + Math.PI]) b.add('paint', lathe([[1.14, -1.15], [1.75, -1.15], [1.85, -1.0], [1.85, 1.0], [1.75, 1.15], [1.14, 1.15], [1.14, -1.15]], 20, { start: s, length: 2.1 }), T(0, 0, 0, 0, 0, UP), '#8c3427');
      for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.3; b.add('copper', torus(0.36, 0.13, 16, 7), T(0, Math.cos(a) * 1.5, Math.sin(a) * 1.5, a, 0, 0, 1, 1, 2.1), PAL.copper); }
      for (const x of [-1.3, 1.3]) b.add('brass', torus(1.75, 0.09, 36, 7), T(x, 0, 0, 0, 0, UP), PAL.brass);
      b.add('glow', torus(1.06, 0.04, 36, 6), T(1.2, 0, 0, 0, 0, UP), '#43e0d0');
      for (const s of [-1, 1]) { b.beam('paint', [0, 1.6, s * 1.2], [0, 2.7, s * 1.2], 0.6, 0.3, '#33524f'); }
    });
    for (const x of [20.2, 24.2]) pedestal(b, x, dz, D.v, [[x * 0.97, -13.7, dz + 1.6], [x * 0.97, -13.7, dz - 1.6]], 0.2);
    const top = [22, D.v + 1.8, dz];
    for (const s of [-0.5, 0.5]) b.add('aether', pipe([[top[0] + s, top[1], top[2]], [22 + s, -13, dz + 0.4], [23 + s, -11.5, dz + 2.5], [21 + s, -10, dz + 5], [19 + s, -8.4, dz + 6]], 0.16, 10, 8), T(), PAL.copper);
    b.box('wood', 1.8, 1.2, 0.2, 19.4, -20.8, 11.6, '#6b4a30'); for (let i = 0; i < 3; i++) b.add('brass', cyl(0.2, 0.2, 0.1, 18), T(18.9 + i * 0.5, -20.6, 11.45, UP), PAL.brass);
    for (const s of [-0.7, 0.7]) b.beam('iron', [19.4 + s, -21.4, 11.7], [19.4 + s, -21.9, 24], 0.1, 0.1, PAL.iron);
  }
  // Belts and driven shafts.
  const beltRun = (id, bl, key) => {
    const s = Math.sign(bl.level), du = bl.u2, dv = bl.v2 - CRANK.y, d = Math.hypot(du, dv), f = Math.atan2(dv, du), al = Math.acos((bl.r1 - bl.r2) / d), pts = [];
    for (let i = 0; i <= 18; i++) { const a = f + al + (i / 18) * (TAU - 2 * al); pts.push([Math.cos(a) * bl.r1, CRANK.y + Math.sin(a) * bl.r1]); }
    for (let i = 0; i <= 18; i++) { const a = f - al + (i / 18) * 2 * al; pts.push([du + Math.cos(a) * bl.r2, bl.v2 + Math.sin(a) * bl.r2]); }
    const P = [], N = [], uv = [], idx = [], n = pts.length; let run = 0;
    for (let i = 0; i <= n; i++) {
      const p = pts[i % n], a = pts[(i - 1 + n) % n], c = pts[(i + 1) % n]; if (i) run += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
      const tx = c[0] - a[0], ty = c[1] - a[1], l = Math.hypot(tx, ty), nx = ty / l, ny = -tx / l;
      for (const [w, o, e] of [[-0.28, 0.05, 1], [0.28, 0.05, 1], [-0.28, 0, -1], [0.28, 0, -1]]) { P.push(p[0] + nx * o, p[1] + ny * o, bl.level + w); N.push(nx * e, ny * e, 0); uv.push(w, run); }
      if (i < n) { const q = i * 4; idx.push(q, q + 1, q + 4, q + 1, q + 5, q + 4, q + 2, q + 6, q + 3, q + 3, q + 6, q + 7, q, q + 4, q + 2, q + 2, q + 4, q + 6, q + 1, q + 3, q + 5, q + 3, q + 7, q + 5); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.userData.metricUV = true;
    const X = new THREE.Matrix4().makeRotationFromQuaternion(FRAME.X);
    asm[id].batch.add(key, g, X, '#8a5a38');
    const drivenAngle = () => (s * sim.beltPhase[bl === BELTS.governor ? 'governor' : 'fan']) / bl.r2;
    rotor(id, drivenAngle, 'X', du, bl.v2, (q) => {
      q.add('paint', lathe([[0.3, -0.36], [1.85, -0.36], [2.03, -0.36], [2.03, -0.31], [1.95, -0.28], [1.95, 0.28], [2.03, 0.31], [2.03, 0.36], [0.3, 0.36]], 44), T(0, 0, bl.level, UP), '#8c3427');
      for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; for (const z of [-0.38, 0.38]) q.add('brass', cyl(0.3, 0.3, 0.05, 14), T(Math.cos(a) * 1.15, Math.sin(a) * 1.15, bl.level + z, UP), PAL.brass); }
      q.add('iron', cyl(0.22, 0.22, 3.6, 14), axial(bl.level + s * 1.3), '#757b84');
      if (id === 'east') q.add('brass', bevelGeometry({ N: 14, m: 0.11, mateN: 14, face: 0.36, dir: 1, bore: 0.2 }).geo, T(0, 0, 18.4 - 0.77), PAL.brass);
      else {
        const fb = bladeGeometry({ r0: 0.4, r1: 2.0, chord0: 0.6, chord1: 0.95, pitch0: 0.9, pitch1: 0.5, thick: 0.05, sweep: 0.3, n: 6 });
        for (let i = 0; i < 6; i++) q.add('brass', fb, T(0, 0, -18.9, UP).multiply(T(0, 0, 0, 0, (i / 6) * TAU)), PAL.brass);
        q.add('copper', sphere(0.5, 16, 10), T(0, 0, -18.95), PAL.copper);
      }
    });
    return drivenAngle;
  };
  const govAngle = beltRun('east', BELTS.governor, 'beltE');
  beltRun('west', BELTS.fan, 'beltW');
  {
    const { batch: b } = asm.east;
    pedestal(b, 16.9, -7.5, -31, [[16.9, -30.1, -2.6]], 0.24);
    b.add('iron', lathe([[0.2, -31.9], [1.0, -31.9], [1.0, -31.7], [0.4, -31.5], [0.3, -31.4]], 18), T(18.4, 0, -7.5), PAL.iron); b.beam('paint', [18.4, -31.9, -7.5], [18.4, -30.1, -2.6], 0.3, 0.2, '#33524f'); b.beam('paint', [16.9, -31.2, -7.5], [18.4, -31.8, -7.5], 0.22, 0.2, '#33524f');
    const { batch: w } = asm.west;
    pedestal(w, -16.9, -7.5, -31, [[-16.9, -30.1, -2.6]], 0.24);
    w.add('brass', lathe([[2.12, -0.5], [2.3, -0.55], [2.4, 0], [2.3, 0.55], [2.12, 0.5], [2.06, 0], [2.12, -0.5]], 44, { crease: 0.9 }), T(-18.9, -31, -7.5, 0, 0, UP), PAL.brass);
    for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.4; w.rod('iron', [-17.1, -31, -7.5], [-18.6, -31 + Math.cos(a) * 2.2, -7.5 + Math.sin(a) * 2.2], 0.06, PAL.iron, 6); }
    const L = GEARS.layGearW, lz = -L.u;
    for (const x of [-16.3, -19.4]) pedestal(w, x, lz, L.v, [[x, -29.7, 2.6], [x, -13.9, 12.5]]);
    // Beam trestle and pump barrel.
    const P = BEAM.pivot, px = BEAM.level;
    for (const s of [-0.5, 0.5]) { w.beam('paint', [px + s, P.v, -P.u], [px + s, -13.8, -P.u + 1.4], 0.2, 0.24, '#33524f'); w.beam('paint', [px + s, P.v, -P.u], [px + s, -13.8, -P.u - 1.4], 0.2, 0.24, '#33524f'); }
    w.add('brass', cyl(0.24, 0.24, 1.3, 14), T(px, P.v, -P.u, 0, 0, UP), PAL.brass);
    const pz = -BEAM.pumpU;
    w.add('copper', lathe([[0.52, -23.6], [0.72, -23.6], [0.72, -19.3], [0.86, -19.3], [0.86, -19.1], [0.52, -19.1], [0.52, -23.6]], 24), T(px, 0, pz), PAL.copper);
    for (const y of [-22.6, -21.2, -19.9]) w.add('brass', torus(0.73, 0.06, 24, 6), T(px, y, pz), PAL.brass);
    w.add('steamline', pipe([[px, -23.6, pz], [px, -24.6, pz], [px - 1.5, -25, pz - 1], [px - 3, -20, pz - 2], [px - 2.2, -12, pz - 3], [px + 1, -8.6, pz - 5]], 0.22, 10, 8), T(), '#8fb3b0');
    for (const s of [-1, 1]) w.beam('paint', [px + s * 0.7, -22, pz], [px * 0.995 - s * 0.2, -29.8, -2.6], 0.2, 0.2, '#33524f');
  }
  // Flyball governor.
  const gov = new THREE.Group(), govSpin = new THREE.Group();
  gov.position.set(18.4, -31, -7.5); gov.add(govSpin); asm.east.group.add(gov);
  {
    const q = new Batch();
    q.add('iron', cyl(0.12, 0.12, 4.6, 12), T(0, 1.9, 0), '#757b84');
    q.add('brass', bevelGeometry({ N: 14, m: 0.11, mateN: 14, face: 0.36, dir: 1, bore: 0.13 }).geo, T(0, -0.77, 0, -UP), PAL.brass);
    q.add('brass', cyl(0.3, 0.3, 0.3, 16, 0.04), T(0, 4.1, 0), PAL.brass); q.ball('copper', 0.16, 0, 4.4, 0, PAL.copper, 12);
    govSpin.add(q.build(M, { name: 'governor' }));
  }
  const arms = [], sleeve = (() => { const q = new Batch(); q.add('brass', lathe([[0.13, -0.16], [0.42, -0.16], [0.3, 0], [0.42, 0.16], [0.13, 0.16], [0.13, -0.16]], 20), T(), PAL.brass); const g = q.build(M, { name: 'sleeve' }); govSpin.add(g); return g; })();
  for (const s of [0, Math.PI]) {
    const a = new THREE.Group(), l = new THREE.Group(), q = new Batch(), r = new Batch(), side = new THREE.Group();
    q.rod('iron', [0, 0, 0], [0, -1.5, 0], 0.05, PAL.iron, 6); q.ball('brass', 0.34, 0, -1.6, 0, PAL.brass, 16);
    r.rod('iron', [0, 0, 0], [0, 1.0, 0], 0.035, PAL.iron, 6);
    a.add(q.build(M, { name: 'fly' })); l.add(r.build(M, { name: 'link' })); side.rotation.y = s; side.add(a, l); a.position.set(0.14, 4.1, 0); govSpin.add(side); arms.push({ a, l });
  }
  // Walking beam.
  const beam = new THREE.Group(), coupler = new THREE.Group(), plunger = new THREE.Group(), pumpRod = new THREE.Group();
  asm.west.group.add(beam, coupler, plunger, pumpRod);
  {
    const A = BEAM.armA, B = BEAM.armB, q = new Batch();
    // Authored along +z = towards the crank; y up.
    q.add('paint', extrude([[-B - 0.3, -0.14], [0, -0.62], [A + 0.3, -0.14], [A + 0.3, 0.14], [0, 0.62], [-B - 0.3, 0.14]], 0.3, [[[0.7, -0.3], [A * 0.72, -0.06], [A * 0.72, 0.06], [0.7, 0.3]].reverse(), [[-B * 0.7, -0.06], [-0.7, -0.3], [-0.7, 0.3], [-B * 0.7, 0.06]].reverse()]), T(0, 0, 0, 0, -UP), '#8c3427');
    for (const z of [A, -B, 0]) q.add('brass', cyl(z ? 0.2 : 0.4, z ? 0.2 : 0.4, 0.5, 16, 0.03), T(0, 0, z, 0, 0, UP), PAL.brass);
    beam.add(q.build(M, { name: 'beam' })); beam.position.set(BEAM.level, BEAM.pivot.v, -BEAM.pivot.u);
    const c = new Batch(); c.add('iron', cyl(0.1, 0.1, BEAM.coupler, 10), T(0, BEAM.coupler / 2, 0), '#8a9099'); for (const y of [0, BEAM.coupler]) c.add('brass', cyl(0.28, 0.28, 0.22, 16, 0.03), T(0, y, 0, 0, 0, UP), PAL.brass);
    coupler.add(c.build(M, { name: 'coupler' }));
    const p = new Batch(); p.add('iron', cyl(0.07, 0.07, BEAM.pumpRod, 9), T(0, -BEAM.pumpRod / 2, 0), '#8a9099'); pumpRod.add(p.build(M, { name: 'pump-rod' }));
    const l = new Batch(); l.add('brass', cyl(0.48, 0.48, 2.0, 22, 0.04), T(0, -0.9, 0), PAL.brass); plunger.add(l.build(M, { name: 'plunger' }));
  }

  for (const a of Object.values(asm)) if (a.batch.items.size) a.group.add(a.batch.build(M, { name: a.id }));

  /* ---------------- Guide lines for the exploded view ------------------------------------------------------ */
  const lineGeo = new THREE.BufferGeometry(), anchors = [];
  const anchorOf = { wheel: [0, -15, 0], steam: [10, -17.4, 4], cylinders: [10, -21, 0], pistons: [-10, -22, 0], cranks: [14.5, -26, 0], bevel: [0, -27, 0], bed: [0, -30, 2.6], rotor: [0, -44, 0], east: [18, -22, 8], west: [-18, -22, 8] };
  for (const [id, p] of Object.entries(anchorOf)) anchors.push({ id, p: new THREE.Vector3(...p) });
  lineGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(anchors.length * 6), 3));
  const lineMat = new THREE.LineDashedMaterial({ color: '#ffd79a', transparent: true, opacity: 0, dashSize: 0.35, gapSize: 0.25 });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  lines.frustumCulled = false;
  engine.add(lines);

  /* ---------------- Simulation -------------------------------------------------------------------------------- */
  const v = new THREE.Vector3(), glow = new THREE.Color();
  const state = { explode: 0, target: 0 };
  const offset = (a, out) => {
    const i = ORDER.indexOf(a.id), n = ORDER.length, w = 0.45, t0 = (i / n) * (1 - w);
    const e = smootherstep((state.explode - t0) / w);
    a.e = e;
    return out.set(a.to[0] * e, a.to[1] * e, a.to[2] * e);
  };
  ctx.onUpdate((dt, s) => {
    for (const r of rotors) r.spin.rotation.z = r.angle() % TAU;
    for (const c of cyls) {
      const a = sim.angle(c.shaft) + c.phase, y = CRANK.y + sliderHeight(a), py = CRANK.y + CRANK.throw * Math.sin(a), pz = -CRANK.throw * Math.cos(a);
      c.piston.position.set(c.x, y, 0);
      c.rod.position.set(c.x, py, pz);
      c.rod.rotation.x = Math.atan2(-pz, y - py);
      // Power on the down-stroke: cos(a) * direction of rotation < 0.
      const vel = Math.cos(a) * c.way, fire = smoothstep(0.1, -0.7, vel) * smoothstep(-0.9, 0.5, Math.sin(a)) * sim.pressure * Math.min(1, sim.speed * 1.5);
      c.head.material.color.copy(glow.setRGB(3.2, 1.15, 0.25).multiplyScalar(0.06 + fire));
    }
    const th = sim.governor.x;
    govSpin.rotation.y = govAngle();
    for (const g of arms) { g.a.rotation.z = th; const ex = 0.14 + Math.sin(th) * 0.85, ey = 4.1 - Math.cos(th) * 0.85, dx = ex - 0.3, h = Math.sqrt(Math.max(0.01, 1 - dx * dx)); g.l.position.set(0.3, ey - h, 0); g.l.rotation.z = -Math.asin(Math.min(1, dx)); sleeve.position.y = ey - h; }
    const p = beamPose(sim.angle('layW')), X = BEAM.level;
    beam.rotation.x = Math.atan2(-(p.end[1] - BEAM.pivot.v), -(p.end[0] - BEAM.pivot.u));
    coupler.position.set(X, p.pin[1], -p.pin[0]); coupler.rotation.x = Math.atan2(-(p.end[0] - p.pin[0]), p.end[1] - p.pin[1]);
    pumpRod.position.set(X, p.far[1], -p.far[0]); { const dy = p.far[1] - p.plunger, dz = -BEAM.pumpU + p.far[0]; pumpRod.rotation.x = Math.atan2(-dz, dy); }
    plunger.position.set(X, p.plunger, -BEAM.pumpU);
    uBeltE.value = sim.beltPhase.governor; uBeltW.value = -sim.beltPhase.fan; uPulse.value = sim.energy; uPower.value = 0.25 + 0.75 * Math.min(1.4, sim.speed); uPress.value = sim.pressure;
    for (const b of boilers) b.nd.rotation.z = -lerp(-2.2, 2.2, sim.pressure + 0.012 * Math.sin(s.time * 9 + b.dir.x * 5));

    engine.position.y = sim.mount.x;
    const gap = 3.15 - sim.mount.x;
    for (const q of springs) { q.scale.y = gap; q.position.y = -gap; }

    // Exploded view, always evaluated from the rest pose.
    if (Math.abs(state.target - state.explode) > 1e-5) state.explode += Math.sign(state.target - state.explode) * Math.min(Math.abs(state.target - state.explode), dt / 3.6);
    else state.explode = state.target;
    for (const a of Object.values(asm)) a.group.position.copy(offset(a, v));
    for (const b of boilers) b.g.position.copy(b.dir).multiplyScalar(asm.boilers.radial * asm.boilers.e);
    for (const l of liftGroups) l.holder.position.copy(l.dir).multiplyScalar(asm.lift.radial * asm.lift.e);
    lineMat.opacity = Math.min(0.75, state.explode * 2);
    lines.visible = state.explode > 0.01;
    if (lines.visible) {
      const P = lineGeo.attributes.position;
      anchors.forEach((a, i) => { const o = asm[a.id].group.position; P.setXYZ(i * 2, a.p.x, a.p.y, a.p.z); P.setXYZ(i * 2 + 1, a.p.x + o.x, a.p.y + o.y, a.p.z + o.z); });
      P.needsUpdate = true;
      lines.computeLineDistances();
    }
  });

  ctx.engine = { group: engine, asm, state, labels: anchors };
  const info = (id, proxy, view, facts) => ctx.select({ id: `engine-${id}`, engine: id, title: ASSEMBLIES[id].title, kicker: 'The Undersong', text: ASSEMBLIES[id].text, objects: [asm[id].group], proxy, parent: asm[id].group, view, facts });
  const rpm = (n) => `${n.toFixed(1)} rpm`;
  info('wheel', [{ c: [0, -15, 0], s: [26, 1.4, 26], cyl: 1 }], { target: [4, -15, 4], yaw: 0.6, pitch: -0.5, dist: 30 }, () => [['Teeth', `${GEARS.wheel.N} : ${GEARS.pinionA.N}`], ['Pitch radius', `${pitchRadius(GEARS.wheel).toFixed(2)} m`], ['Speed', rpm(sim.rpm('main'))], ['Pinions', rpm(sim.rpm('liftA'))]]);
  info('boilers', [1, -1].flatMap((a) => [1, -1].map((c) => ({ c: [a * 10, -20.5, c * 17.3], s: [4.6, 7.4, 4.6] }))), { target: [10, -20.3, -17.3], yaw: -0.645, pitch: 0.02, dist: 14 }, () => [['Pressure', `${(sim.pressure * 12).toFixed(1)} bar`], ['Chambers', '4']]);
  info('cylinders', [1, -1].map((a) => ({ c: [a * 10, -20.6, 0], s: [6.6, 5.4, 2.6] })), { target: [10, -22.5, 0], yaw: 0.25, pitch: 0.02, dist: 13 }, () => [['Bore', '1.26 m'], ['Firing interval', '120°'], ['Pressure', `${(sim.pressure * 12).toFixed(1)} bar`]]);
  info('pistons', [1, -1].map((a) => ({ c: [a * 10, -24.2, 0], s: [5.4, 1.6, 2.2] })), { target: [10, -24, 0], yaw: 0.35, pitch: 0.05, dist: 11 }, () => [['Stroke', `${(2 * CRANK.throw).toFixed(2)} m`], ['Rod length', `${CRANK.rod} m`], ['Cylinder 1 at', `${Math.round(sim.readout().stroke * 100)}% of stroke`]]);
  info('cranks', [...[1, -1].map((a) => ({ c: [a * 14.5, -26, 0], s: [1.4, 8.6, 8.6] })), ...[1, -1].map((a) => ({ c: [a * 10, -26.3, 0], s: [8, 2.6, 2.6] }))], { target: [11, -26, 0], yaw: -0.42, pitch: 0.08, dist: 14 }, () => [['Speed', rpm(sim.rpm('crankE'))], ['Throttle', `${Math.round(sim.speed * 100)}%`], ['Ratio to main', `${BEVEL.ratio} : 1`]]);
  info('bevel', [{ c: [0, -27, 0], s: [11, 2.4, 11], cyl: 1 }], { target: [2.6, -26.6, 0], yaw: 0.5, pitch: 0.38, dist: 14 }, () => [['Teeth', `${BEVEL.wheelN} : ${BEVEL.pinionN}`], ['Output', rpm(sim.rpm('main'))]]);
  info('rotor', [{ c: [0, -44.5, 0], s: [18.6, 2.4, 18.6], cyl: 1 }], { target: [0, -42, 0], yaw: 0.5, pitch: -0.1, dist: 34 }, () => [['Speed', rpm(sim.rpm('main'))], ['Lift', `${Math.round(sim.lift * 100)}% of weight`]]);
  info('lift', ['pinionA', 'pinionB', 'pinionC'].map((id) => ({ c: [GEARS[id].u, -27, -GEARS[id].v], s: [6, 17, 6] })), { target: [GEARS.pinionA.u, -27, -GEARS.pinionA.v], yaw: 0.2, pitch: -0.08, dist: 24 }, () => [['Speed', rpm(sim.rpm('liftA'))], ['Stages', '3 turbine, 1 rotor'], ['Lift', `${Math.round(sim.lift * 100)}% of weight`]]);
  info('east', [{ c: [18, -23, 8.2], s: [2.4, 12.6, 12.6] }, { c: [22, GEARS.dynamoGear.v, -GEARS.dynamoGear.u], s: [4, 4, 4] }, { c: [17.6, -29.4, -7.5], s: [4.2, 6, 4.2] }], { target: [19, -21.5, 6], yaw: 1.05, pitch: 0.05, dist: 19 }, () => [['Dynamo', rpm(sim.rpm('dynamo'))], ['Train', '20:50 · 40:16'], ['Governor arms', `${sim.readout().governor.toFixed(0)}°`]]);
  info('west', [{ c: [-18, -23, 8.2], s: [2.4, 12.6, 12.6] }, { c: [-21, -15, 1], s: [1.4, 3, 13] }, { c: [-18, -31, -7.5], s: [5, 5, 5] }], { target: [-19.5, -20, 2.5], yaw: -1.98, pitch: 0.02, dist: 21 }, () => [['Pump', rpm(sim.rpm('layW'))], ['Cistern', `${Math.round(ctx.weather.reservoir * 100)}% full`]]);
  info('bed', [1, -1].map((a) => ({ c: [0, -30, a * 2.6], s: [45, 0.8, 0.8] })), { target: [-2, -29, 0], yaw: -0.2, pitch: -0.14, dist: 30 }, () => [['Span', '45 m'], ['Pedestals', '10']]);
  info('frame', [{ c: [0, -13.2, 0], s: [47, 1.6, 47], ring: 1 }], { target: [0, -14, 0], yaw: -0.25, pitch: -0.33, dist: 44 }, () => [['Springs', '8'], ['Deflection', `${(sim.mount.x * 1000).toFixed(0)} mm`]]);

  catwalk(ctx);
  // Working light for the cavity.
  const lights = [[0, -20, 0, 90], [17, -22, 9, 46], [-17, -22, 9, 46], [0, -33, -12, 60]].map(([x, y, z, i]) => { const l = new THREE.PointLight('#ffa65a', i, 52, 1.7); l.position.set(x, y, z); engine.add(l); return { l, i }; });
  ctx.onUpdate((dt, s) => { for (const q of lights) q.l.intensity = q.i * (0.75 + 0.45 * s.night) * (0.45 + 0.55 * Math.min(1.3, sim.speed)) * s.engineLight; });
}

/** Inspection gallery around the cavity, with lamps, tool chests and a lift from the street. */
function catwalk(ctx) {
  const { root, mats } = ctx, b = new Batch(), k = new Kit(ctx, b, ctx.rng.fork('catwalk')), R = 26.6, Y = -22, n = 48;
  const p = (a, r, y = Y) => [Math.cos(a) * r, y, Math.sin(a) * r];
  const inner = [], outer = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, c = ((i + 1) / n) * TAU;
    for (let q = 0; q < 4; q++) { const r = R - 0.6 + q * 0.4; b.beam('iron', p(a, r), p(c, r), 0.26, 0.05, '#5c6168'); }
    for (const r of [R - 0.75, R + 0.75]) b.beam('iron', p(a, r, Y - 0.08), p(c, r, Y - 0.08), 0.08, 0.2, PAL.iron);
    b.beam('iron', p(a, R - 0.75, Y - 0.1), p(a, R + 0.75, Y - 0.1), 0.08, 0.12, PAL.iron);
    // Hung from the cavity roof, so it stays supported where the rock opens.
    if (i % 4 === 0) { for (const q of [-0.8, 0.8]) b.rod('iron', p(a, R + q, Y - 0.1), p(a, R + q * 0.6, -9.2), 0.055, PAL.iron, 6); b.beam('iron', p(a, R - 0.8, Y - 0.2), p(a, R + 0.8, Y - 0.2), 0.12, 0.16, PAL.iron); b.rod('brass', p(a, R - 0.86, Y - 0.2), p(a, R + 0.86, Y - 0.2), 0.07, PAL.brass, 6); }
    inner.push(p(a, R - 0.72)); outer.push(p(a, R + 0.72));
    if (i % 6 === 2) { b.rod('iron', p(a, R + 0.75), p(a, R + 0.75, Y + 2.2), 0.05, PAL.iron, 6); b.add('lamp', sphere(0.14, 10, 7), T(...p(a, R + 0.45, Y + 2.1)), '#ffb866', [0, 0]); b.add('brass', lathe([[0.26, 0], [0.06, 0.14], [0.04, 0.22], [0, 0.22]], 12), T(...p(a, R + 0.45, Y + 2.16)), PAL.brass); b.rod('iron', p(a, R + 0.75, Y + 2.2), p(a, R + 0.45, Y + 2.36), 0.03, PAL.iron, 5); }
  }
  k.railing(inner, { h: 0.8, gap: 0.6, closed: true, post: 0.035 });
  k.railing(outer, { h: 0.8, gap: 0.6, closed: true, post: 0.035 });
  for (const a of [0.4, 2.2, 3.9, 5.3]) { k.crate(...p(a, R + 0.3), 0.45, -a); k.barrel(...p(a + 0.035, R + 0.35), 0.5); }
  root.add(b.build(mats, { name: 'gallery' }));
  ctx.galleryRadius = R; ctx.galleryY = Y;
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { GEARS, SHAFTS, BEVEL, CRANK, BEAM, EngineSim, pitchRadius, sliderHeight, beamPose } from '../src/engine/EngineSim.js';
import { involuteOutline } from '../src/geometry/gearProfile.js';
import { Spring, angleDelta } from '../src/core/math.js';

const pairs = Object.values(GEARS).filter((g) => g.mesh).map((g) => [GEARS[g.mesh], g]);

test('meshing external gears turn in opposite directions at the tooth-count ratio', () => {
  for (const [a, b] of pairs) {
    const ra = SHAFTS[a.shaft].ratio, rb = SHAFTS[b.shaft].ratio;
    assert.ok(ra * rb < 0, `${a.id}/${b.id} same direction`);
    assert.ok(Math.abs(rb / ra + a.N / b.N) < 1e-12);
  }
});

test('centre distance equals the sum of pitch radii and modules match', () => {
  for (const [a, b] of pairs) {
    assert.equal(a.m, b.m);
    assert.equal(a.level, b.level);
    assert.ok(Math.abs(Math.hypot(a.u - b.u, a.v - b.v) - pitchRadius(a) - pitchRadius(b)) < 1e-9);
  }
});

const inside = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const place = (g, phi) => {
  const s = SHAFTS[g.shaft], t = s.ratio * phi + s.phase, c = Math.cos(t), q = Math.sin(t);
  return involuteOutline(g.N, g.m).pts.map(([x, y]) => [g.u + x * c - y * q, g.v + x * q + y * c]);
};
test('involute teeth never interpenetrate through a full tooth cycle', () => {
  for (const [a, b] of pairs)
    for (let k = 0; k < 12; k++) {
      const phi = (k / 12) * ((2 * Math.PI) / a.N / Math.abs(SHAFTS[a.shaft].ratio)) + 1.7;
      const A = place(a, phi), B = place(b, phi);
      const near = (P, o) => P.filter(([x, y]) => Math.hypot(x - o.u, y - o.v) < pitchRadius(o) + o.m * 1.1);
      for (const [x, y] of near(A, b)) assert.ok(!inside(B, x, y), `${a.id} tooth inside ${b.id}`);
      for (const [x, y] of near(B, a)) assert.ok(!inside(A, x, y), `${b.id} tooth inside ${a.id}`);
    }
});

test('bevel pinions turn opposite ways at 3:1', () => {
  assert.equal(SHAFTS.crankE.ratio, BEVEL.ratio);
  assert.equal(SHAFTS.crankW.ratio, -BEVEL.ratio);
});

test('crank-slider keeps the rod length constant and has the right stroke', () => {
  let lo = 1e9, hi = -1e9;
  for (let a = 0; a < 6.283; a += 0.01) {
    const y = sliderHeight(a);
    const d = Math.hypot(CRANK.throw * Math.cos(a), y - CRANK.throw * Math.sin(a));
    assert.ok(Math.abs(d - CRANK.rod) < 1e-9);
    lo = Math.min(lo, y); hi = Math.max(hi, y);
  }
  assert.ok(Math.abs(hi - lo - 2 * CRANK.throw) < 1e-3);
});

test('walking beam is a closed four-bar linkage over the whole revolution', () => {
  let prev = null;
  for (let a = 0; a <= 6.3; a += 0.02) {
    const p = beamPose(a);
    assert.ok(Math.abs(Math.hypot(p.end[0] - p.pin[0], p.end[1] - p.pin[1]) - BEAM.coupler) < 1e-9);
    assert.ok(Math.abs(Math.hypot(p.end[0] - BEAM.pivot.u, p.end[1] - BEAM.pivot.v) - BEAM.armA) < 1e-9);
    assert.ok(Number.isFinite(p.plunger));
    if (prev !== null) assert.ok(Math.abs(angleDelta(prev, p.angle)) < 0.05, 'no branch flip');
    prev = p.angle;
  }
});

test('simulation does not depend on frame rate', () => {
  const run = (fps) => {
    const e = new EngineSim();
    e.target = 1.8;
    for (let i = 0; i < fps * 10; i++) e.step(1 / fps);
    return e;
  };
  const a = run(30), b = run(144);
  assert.ok(Math.abs(a.phi - b.phi) < 1e-6, `${a.phi} vs ${b.phi}`);
  assert.ok(Math.abs(a.speed - b.speed) < 1e-9);
  const s = (n) => { const q = new Spring(0, 1.3, 0.2); q.target = 1; for (let i = 0; i < n; i++) q.step(2 / n); return q.x; };
  assert.ok(Math.abs(s(20) - s(977)) < 1e-9);
});

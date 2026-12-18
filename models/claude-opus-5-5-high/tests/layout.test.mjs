import test from 'node:test';
import assert from 'node:assert/strict';
import { Layout, SITES } from '../src/world/Layout.js';

const L = new Layout(1887);

test('the same seed reproduces the same island', () => {
  const M = new Layout(1887), K = new Layout(5);
  let diff = 0;
  for (let i = 0; i < 400; i++) {
    const x = (i % 20) * 5 - 50, z = Math.floor(i / 20) * 5 - 50;
    assert.equal(L.groundAt(x, z), M.groundAt(x, z));
    diff += Math.abs(L.groundAt(x, z) - K.groundAt(x, z));
  }
  assert.ok(diff > 1, 'a different seed gives a different island');
});

test('rivers run downhill and sit above their beds', () => {
  for (const r of L.rivers) {
    for (let i = 1; i < r.path.pts.length; i++) assert.ok(r.path.pts[i][1] <= r.path.pts[i - 1][1] + 0.02);
    for (let s = 1; s < r.path.length - 4; s += 1) {
      const p = r.path.at(s);
      if (L.inside(p[0], p[2], 1)) assert.ok(L.groundAt(p[0], p[2]) < p[1] - 0.2, `bed above water at ${p}`);
    }
  }
});

test('viaduct clears the ground outside the tunnel', () => {
  let buried = 0;
  for (let s = 0; s < L.rail.length; s += 1) {
    const p = L.rail.at(s);
    assert.ok(L.inside(p[0], p[2], 2), 'track leaves the island');
    if (L.groundAt(p[0], p[2]) > p[1] - 0.8) {
      buried++;
      assert.ok(Math.hypot(p[0] - SITES.mountain.x, p[2] - SITES.mountain.z) < 30, `buried outside the mountain at ${p}`);
    }
  }
  assert.ok(buried > 10, 'there is a tunnel');
});

test('streets cross the river on bridges', () => assert.ok(L.bridges.length >= 2, `${L.bridges.length}`));

import test from 'node:test';
import assert from 'node:assert/strict';
import { smootherstep } from '../src/core/math.js';

// Camera flights raise sin(e * pi) to a fractional power, so an easing value above 1 becomes NaN.
test('smootherstep never leaves 0..1, even where rounding bites', () => {
  for (const t of [0, 0.9999947853086497, 1, 1.5, -0.5]) { const e = smootherstep(t); assert.ok(e >= 0 && e <= 1, `t=${t} gave ${e}`); }
  for (let i = 0; i < 400000; i++) { const e = smootherstep(1 - (i / 400000) * 0.01); assert.ok(e <= 1); }
});
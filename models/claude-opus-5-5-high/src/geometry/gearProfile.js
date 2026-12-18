import { PRESSURE_ANGLE } from '../engine/EngineSim.js';

const inv = (a) => Math.tan(a) - a;

/**
 * Outline of an involute spur gear as [x, y] points, counter-clockwise, with the
 * centre of tooth 0 on the +x axis. Standard proportions: addendum 1m, dedendum 1.25m.
 */
export function involuteOutline(N, m, { backlash = 0.04, flank = 5 } = {}) {
  const rp = (m * N) / 2, rb = rp * Math.cos(PRESSURE_ANGLE), ra = rp + m, rf = rp - 1.25 * m;
  const halfPitch = Math.PI / (2 * N) - (backlash * m) / rp;
  const half = (r) => halfPitch + inv(PRESSURE_ANGLE) - (r > rb ? inv(Math.acos(rb / r)) : 0);
  const r0 = Math.max(rb, rf + 0.12 * m);
  const pts = [];
  const push = (r, a) => pts.push([r * Math.cos(a), r * Math.sin(a)]);
  for (let k = 0; k < N; k++) {
    const c = (k * 2 * Math.PI) / N, h0 = Math.min(half(r0), Math.PI / N - 0.004);
    push(rf, c - Math.min(Math.PI / N - 0.002, h0 * 1.06));
    for (let i = 0; i <= flank; i++) { const r = r0 + ((ra - r0) * i) / flank; push(r, c - half(r)); }
    push(ra, c);
    for (let i = flank; i >= 0; i--) { const r = r0 + ((ra - r0) * i) / flank; push(r, c + half(r)); }
    push(rf, c + Math.min(Math.PI / N - 0.002, h0 * 1.06));
  }
  return { pts, rp, ra, rf, rb };
}

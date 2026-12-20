// The bridge outline as a smooth closed curve: a centripetal Catmull-Rom spline through the traced points, sharp only at the four corners of the feet. Metres: u across, w up.
import { JI } from './ji.js';
const kept = new Map();
export function jiCurve(kind, steps = 6) {
  const key = kind + steps; if (kept.has(key)) return kept.get(key); const o = JI.outline[kind], n = o.length, first = o.findIndex(p => p[1] === 0), P = o.map((_, i) => o[(first + i) % n]), out = [];
  const cuts = P.flatMap((p, i) => p[1] === 0 ? [i] : []).concat(n), mix = (a, b, ta, tb, t) => [0, 1].map(i => ((tb - t) * a[i] + (t - ta) * b[i]) / (tb - ta));
  for (let c = 0; c + 1 < cuts.length; c++) {
    const run = []; for (let i = cuts[c]; i <= cuts[c + 1]; i++) run.push(P[i % n]); const m = run.length; if (m === 2) { out.push(run[0]); continue; }
    const ext = [[2 * run[0][0] - run[1][0], 2 * run[0][1] - run[1][1]], ...run, [2 * run[m - 1][0] - run[m - 2][0], 2 * run[m - 1][1] - run[m - 2][1]]];
    for (let i = 1; i < m; i++) { const [a, b, d, e] = ext.slice(i - 1, i + 3), gap = (p, q) => Math.sqrt(Math.hypot(q[0] - p[0], q[1] - p[1])), t1 = gap(a, b), t2 = t1 + gap(b, d), t3 = t2 + gap(d, e);
      for (let k = 0; k < steps; k++) { const t = t1 + (t2 - t1) * k / steps, A = mix(a, b, 0, t1, t), B = mix(b, d, t1, t2, t), C = mix(d, e, t2, t3, t); out.push(mix(mix(A, B, 0, t2, t), mix(B, C, t1, t3, t), t1, t2, t)); } }
  }
  kept.set(key, out); return out;
}
// The same bridge as plain faces, for the drawing without 3D. Coarse: only the corners of the traced outline that its shape needs, and a slanted edge instead of the round one. Fine: the smooth outline with a rounded edge. at: [across, up, along]. sides: four corners each; caps: the two flat faces, nearer the plucking end first.
const FEW = [0, 2, 3, 5, 7, 9, 11, 12, 14, 15, 16, 18, 19, 21], solids = new Map();
export function jiFaces(kind, fine = false) {
  const key = kind + fine; if (solids.has(key)) return solids.get(key); const o = JI.outline[kind], N = o.length, c = (fine ? [...jiCurve(kind, 3)] : [...FEW, ...FEW.slice(1, -1).reverse().map(i => N - i)].map(i => o[i])), n = c.length, d = JI.depth / 2, at = [], sides = [], k = o[2][1] / JI.outline.normal[2][1], R = fine ? 3 : 1;
  if (c.reduce((t, a, i) => { const b = c[(i + 1) % n]; return t + a[0] * b[1] - b[0] * a[1]; }, 0) < 0) c.reverse(); const turn = c.map((_, i) => { const a = c[(i + n - 1) % n], b = c[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });      // pointing inward
  for (const [sign, j] of [...Array.from({ length: R + 1 }, (_, j) => [-1, R - j]), ...Array.from({ length: R + 1 }, (_, j) => [1, j])]) { const q = Math.PI / 2 * j / R, r = .0013, into = r * (1 - Math.cos(q)); c.forEach(([u, w], i) => { const top = .0035 * Math.max(0, Math.min(1, (w / k - .049) / .006)); at.push([u + into * turn[i][0], w <= 0 ? 0 : w + into * turn[i][1], sign * (d - (1 - Math.sin(q)) * (r + top))]); }); }
  const last = 2 * R + 1; for (let g = 0; g < last; g++) for (let i = 0; i < n; i++) { const a = g * n + i, b = g * n + (i + 1) % n; sides.push([a, b, b + n, a + n]); } const caps = [c.map((_, i) => n - 1 - i), c.map((_, i) => last * n + i)];
  if (kind === 'last') { const b = at.length; for (let i = 0; i < 8; i++) at.push([i & 1 ? .0155 : .0095, i & 2 ? .0105 : i & 1 ? .004 : .0065, i & 4 ? d : 0]); sides.push(...[[0, 2, 3, 1], [4, 5, 7, 6], [0, 1, 5, 4], [2, 6, 7, 3], [0, 4, 6, 2], [1, 3, 7, 5]].map(f => f.map(i => b + i))); }
  const q = { at, sides, caps }; solids.set(key, q); return q;
}

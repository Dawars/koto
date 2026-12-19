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

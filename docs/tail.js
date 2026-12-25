// The left end of the koto (ryubi), as the photos show it: the end is cut in a shallow curve, and behind the left string ridge lie a dark plate with the string holes, the oak leaf (kashiwaba),
// the cloth the strings run over, the strings themselves, and the spare string in two coils. Measured on a photo of a whole koto with its camera worked out: ridge 22.7 cm from the end, 22.3 cm in the CT picture of another (three old koto: 12.5 % of the length), corners 3 cm back.
import { GEOM, NS } from './koto-model.js'; import { stringAcross, TOPY, woodTop } from './body-view.js';

const half = x => TOPY(x) / 8, LEN = GEOM.length, CUT = .030, FROM = LEN - .16, TAU = 2 * Math.PI;
// Where a point of a koto with square ends lies once the left end is cut round.
export const cutBack = (x, y) => x > FROM ? x - CUT * Math.min(1, y / half(x)) ** 2 * (x - FROM) / (LEN - FROM) : x;
const endAt = y => LEN - CUT * Math.min(1, Math.abs(y) / half(LEN)) ** 2;
// A point on the top of the wood, from its real shape: x along the koto, v across, from edge to edge (-1 to 1).
export const onTop = (x, v) => { const y = v * half(x); return [cutBack(x, y), y, woodTop(x, y)]; };
// The outline of the top on the screen. From low down the arch rises over the edge behind it, so the outermost points of each cut count, not the edges.
export function outline(project, n = 24, m = 12) {
  const S = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => project(onTop(LEN * i / n, 2 * j / m - 1)))), p = S[0][m / 2], q = S[n][m / 2], side = c => (q[0] - p[0]) * (c[1] - p[1]) - (q[1] - p[1]) * (c[0] - p[0]);
  const out = S.map(r => { let a = 0, b = 0; r.forEach((c, j) => { if (side(c) > side(r[a])) a = j; if (side(c) < side(r[b])) b = j; }); return [a, b]; }), arc = (r, a, b) => a < b ? r.slice(a, b + 1) : r.slice(b, a + 1).reverse();
  return [...S.map((r, i) => r[out[i][0]]), ...arc(S[n], ...out[n]), ...S.map((r, i) => r[out[i][1]]).reverse(), ...arc(S[0], out[0][1], out[0][0])];
}
// The two string ridges: place, half width. They reach just over both edges.
export const ridges = () => [GEOM.headX, GEOM.headX + GEOM.total].map(x => [x, half(x) + .002]);

// Colours, linear: 0 hardwood, 1 string (its colour comes from the skin), 2 cloth, 3 gold, 4 red, 5 ivory, 6 a hole, 7 the darker hardwood of plate and leaf.
export const TONES = [[.105, .045, .026], [.50, .45, .34], [.022, .020, .045], [.52, .33, .07], [.36, .035, .03], [.72, .66, .52], [.012, .007, .005], [.060, .026, .018]];

// The oak leaf: half widths at places from the end (0) to its tips (1): the middle lobe, then the inner and the outer edge of the two at the sides.
const LEAF = [[0, .030, .030, .050], [.20, .030, .030, .054], [.27, .020, .038, .056], [.40, .012, .037, .058], [.50, .014, .031, .060], [.62, .023, .032, .062], [.74, .026, .040, .064], [.86, .021, .048, .066], [.95, .011, .050, .067], [1, .001, .0675, .068]];
const leafAt = (u, k) => { const i = Math.max(1, LEAF.findIndex(r => r[0] >= u)), [a, b] = [LEAF[i - 1], LEAF[i]], t = (u - a[0]) / (b[0] - a[0]); return a[k] + (b[k] - a[k]) * t * t * (3 - 2 * t); };

let made = null;
// All of it as triangles: at = corners [x, y, z], idx, tone per corner; parts = [tone, first, last + 1] in the order in which a painter would lay them down; the first one lies behind the wood.
export function tail() {
  if (made) return made; const at = [], idx = [], tone = [], parts = [], ridge = GEOM.headX + GEOM.total, on = (x, y, h) => [x, y, woodTop(x, y) + h];
  const part = (t, f) => { const a = idx.length; f((A, B, p) => { const o = at.length; for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) { at.push(p(i / A, j / B)); tone.push(t); if (i < A && j < B) { const k = o + i * (B + 1) + j; idx.push(k, k + 1, k + B + 2, k, k + B + 2, k + B + 1); } } }); parts.push([t, a, idx.length]); };
  const disc = (grid, x, y, r, h) => grid(14, 1, (a, b) => on(x + b * r * Math.cos(TAU * a), y + b * r * Math.sin(TAU * a), h));
  // a string through some points, as a little roof, so that it catches the light
  const thread = (grid, P, w, N) => { const line = u => { const q = u * (P.length - 1), i = Math.min(P.length - 2, Math.floor(q)), t = q - i; return P[i].map((v, k) => v + (P[i + 1][k] - v) * t); }; grid(N, 2, (a, b) => { const p = line(a), c = line(Math.min(1, a + .01)), d = line(Math.max(0, a - .01)), l = Math.hypot(c[0] - d[0], c[1] - d[1]) || 1, s = (b - .5) * w; return [p[0] - (c[1] - d[1]) / l * s, p[1] + (c[0] - d[0]) / l * s, p[2] + (b === .5 ? w / 2 : 0)]; }); };

  const strings = over => part(1, grid => {      // from the ridge every string runs to the end in one of three bundles, then down over it (first, as a painter needs it); a short loop goes to its hole
    for (let s = 0; s < NS; s++) { const Y = stringAcross(s), b = s < 4 ? 0 : s < 9 ? 1 : 2, i = s - [0, 4, 9][b], y = (b - 1) * .030 + (i - [1.5, 2, 1.5][b]) * .0024, e = endAt(y), z0 = woodTop(ridge, Y) + .0155, z1 = woodTop(e, y) + .0045;
      if (over) { thread(grid, [[e, y, z1], [e + .0012, y, z1 - .002], [e + .0016, y, z1 - .03]], .0019, 6); continue; } thread(grid, [...Array.from({ length: 13 }, (_, k) => { const u = k / 12, x = ridge + (e - ridge) * u, q = Y + (y - Y) * u; return [x, q, Math.max(z0 + (z1 - z0) * u, woodTop(x, q) + .0045)]; })], .0019, 24);
      thread(grid, [0, 1, 2, 3, 4].map(k => { const u = k / 4; return [ridge + .003 + .0185 * u, Y + .0045 * Math.sin(Math.PI * u), woodTop(ridge, Y) + .0165 + .0035 * Math.sin(Math.PI * u) - .0135 * u * u]; }), .0017, 8); }
  });
  strings(true);
  part(7, grid => {      // the plate under the ridge (shiburoku), and its tongues down the sides
    grid(3, 30, (a, b) => { const x = ridge - .016 + .047 * a; return on(x, (2 * b - 1) * half(x), .0014); });
    for (const s of [-1, 1]) grid(16, 1, (a, b) => { const x = ridge - .016 + .047 * a, u = 2 * a - 1; return [x, s * (half(x) + .0009), woodTop(x, half(x)) + .0014 - b * (.013 + .005 * Math.sqrt(1 - u * u) + .0018 * Math.cos(3 * Math.PI * u))]; });
  });
  part(7, grid => { const D = .128, edge = [[() => 0, 1, 1], [2, 3, 1], [2, 3, -1]]; for (const [a, b, s] of edge) for (const m of a === 2 ? [s] : [1, -1]) grid(36, 3, (i, j) => { const p = typeof a === 'function' ? 0 : leafAt(i, a), y = m * (p + (leafAt(i, b) - p) * j); return on(endAt(y) - D * i, y, .0012); }); });
  const scallop = y => .034 + .004 * Math.abs(Math.cos(y / .046 * Math.PI * 2));
  part(3, grid => grid(2, 32, (a, b) => { const y = .0475 * (2 * b - 1); return on(endAt(y) - (scallop(y) + .0028) * a + .0004, y, .0021); }));
  part(2, grid => grid(2, 32, (a, b) => { const y = .046 * (2 * b - 1); return on(endAt(y) - scallop(y) * a + .0005, y, .0027); }));
  for (const [t, r, h] of [[3, .0085, .0031], [4, .0062, .0035], [3, .0022, .0039]]) part(t, grid => { for (const y of [-.031, 0, .031]) disc(grid, endAt(y) - .0165, y, r, h); });
  for (const [t, r, h] of [[5, .0036, .0026], [6, .0021, .0032]]) part(t, grid => { for (let s = 0; s < NS; s++) disc(grid, ridge + .0215, stringAcross(s), r, h); });
  strings(false);
  part(1, grid => { for (const [s, x, rx, ry] of [[-1, ridge + .098, .050, .048], [1, ridge + .102, .054, .050]]) for (let k = 0; k < 5; k++) grid(56, 2, (a, b) => { const t = TAU * a, r = 1 - .042 * k + .012 * Math.sin(2 * t + k), w = (b - .5) * .0021, X = x + (rx * r + w) * Math.cos(t), Y = s * (ry + .0015) + (ry * r + w) * Math.sin(t) + .004 * Math.cos(t); return on(X, Y, .0115 + (b === .5 ? .001 : 0) + (s > 0 ? .0015 : 0)); }); });      // the spare string
  return made = { at, idx, tone, parts };
}

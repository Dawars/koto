// What the close-up photos show under the koto and at its right end: the rims of the two sound holes, the carved zigzag (ayasugi) seen through them, the bars inside, the strips the left end stands on, the plates for the legs and the mouth.
// Only for the 3D view that can be turned round; the game never looks from below. Everything moves with the closest point of the outer wood, like the bricks of body-inside.js.
import { GEOM, SHAPE } from './koto-model.js'; import { TOPY, woodTop } from './body-view.js'; import { tail } from './tail.js';

const LEN = GEOM.length, base = SHAPE.low, half = x => TOPY(x) / 8, wall = x => .11 * TOPY(x);
// Traced from the photos, the same numbers as HOLES in body_fem/koto_fem.py: x of both ends, half width, then share of the length -> share of the half width.
export const HOLES = {
  head: [.143, .235, .0635, [[0, 0], [.01, .279], [.03, .466], [.06, .626], [.10, .756], [.16, .870], [.23, .940], [.31, .980], [.40, .998], [.50, .997], [.60, .976], [.70, .925], [.78, .850], [.85, .745], [.91, .606], [.95, .465], [.98, .301], [.993, .180], [1, 0]]],
  tail: [1.703, 1.796, .056, [[0, 0], [.01, .298], [.03, .498], [.06, .667], [.10, .802], [.16, .916], [.23, .978], [.31, 1], [.40, .988], [.50, .947], [.60, .888], [.70, .822], [.80, .761], [.90, .722], [1, .700]]],
};
const ceiling = (x, y) => { const v = Math.min(1, Math.abs(y) / half(x)), t = SHAPE.thick(x) * (1 - .22 * v); return Math.max(woodTop(x, y) - t, base(x) + .014); };      // the inside of the shell, as in koto_fem.py

export const UNDER = `
struct B_ { @builtin(position) p: vec4f, @location(0) w: vec3f, @location(1) n: vec3f, @location(2) x: vec3f, @location(3) @interpolate(flat) kind: f32 };
@vertex fn under(@location(0) x: vec3f, @location(1) n: vec3f, @location(2) v: u32, @location(3) kind: f32) -> B_ { var o: B_; o.w = x + shift(v); o.p = t.mvp * vec4f(o.w, 1.); o.n = n; o.x = x; o.kind = kind; return o; }
@fragment fn trim(i: B_) -> @location(0) vec4f {
  let figure = grain(i.x); let s = abs(fract(i.x.y / .028) - .5) * 4. - 1.; let k = (i.x.x + .006 * s) / .0095; let blur = fwidth(k);
  var n = normalize(i.n); let v = normalize(t.eye.xyz - i.w); if (dot(n, v) < 0.) { n = -n; } var c = vec3f(.100, .034, .022); var dim = 1.; var gloss = .10;                      // 0: dark hardwood
  if (i.kind > .5 && i.kind < 1.5) {                                            // 1: the carved inside of the shell: grooves 1 cm apart in a zigzag 2.8 cm wide
    let f = fract(k); let sharp = 1. - smoothstep(.3, .9, blur); let cut = (smoothstep(.0, .12, f) - smoothstep(.12, 1., f)) * sharp;
    n = normalize(n + vec3f(.55, .40 * sign(fract(i.x.y / .028) - .5), 0.) * (f - .5) * sharp); c = vec3f(.46, .31, .15) * (.72 + .42 * cut); dim = .62; gloss = 0.; }
  if (i.kind > 1.5 && i.kind < 2.5) { c = vec3f(.34, .22, .11) * figure; dim = .8; gloss = 0.; }                                                                          // 2: bars and walls of plain paulownia
  if (i.kind > 2.5) { c = vec3f(.016, .009, .007); gloss = 0.; }                // 3: deep shadow
  if (i.kind > 3.5) { let k = u32(i.kind - 3.5); c = select(TONES[k], skin[4].xyz * .74, k == 1u); gloss = .05; }                                                              // from 4: the colours of tail.js
  let sun = normalize(vec3f(-.45, .35, .85)); let l = .40 + .60 * max(dot(n, sun), 0.) + .45 * pow(max(dot(n, v), 0.), 2.);
  return vec4f(pow(c * l * dim + gloss * pow(max(dot(n, v), 0.), 24.) * .35, vec3f(1. / 2.2)), 1.); }`;

// The outline as a smooth line of points [x, y], from the middle of the side nearest the head round one side; the bell of the tail stays open.
export function outline(h, N = 8) {
  const [a, b, w, o] = HOLES[h], shut = o.at(-1)[1] === 0, side = o.map(([u, v]) => [a + (b - a) * u, w * v]), other = side.map(([x, y]) => [x, -y]), loop = shut ? [...side, ...other.slice(1, -1).reverse()] : [...[...side].reverse(), ...other.slice(1)], n = loop.length, at = i => shut ? loop[(i + n) % n] : loop[Math.max(0, Math.min(n - 1, i))], out = [];
  for (let i = 0; i < (shut ? n : n - 1); i++) { const [p, q, r, s] = [at(i - 1), at(i), at(i + 1), at(i + 2)], d = [p, q, r].map((c, j) => Math.sqrt(Math.hypot(...[q, r, s][j].map((v, k) => v - c[k]))) || 1e-6);
    for (let j = 0; j < N; j++) { const t = j / N; out.push([0, 1].map(k => { const m1 = ((q[k] - p[k]) / d[0] - (r[k] - p[k]) / (d[0] + d[1]) + (r[k] - q[k]) / d[1]) * d[1], m2 = ((r[k] - q[k]) / d[1] - (s[k] - q[k]) / (d[1] + d[2]) + (s[k] - r[k]) / d[2]) * d[1], A = r[k] - q[k]; return q[k] + t * (m1 + t * (3 * A - 2 * m1 - m2 + t * (m1 + m2 - 2 * A))); })); } }
  if (!shut) out.push(at(n - 1)); return { line: out, shut };
}

// The solver's bricks follow an opening with straight edges, some of them inside it. For the view, the wood's edge is drawn back under the rim, 4 mm from the outline.
export function tuck(X) {
  const Y = X.slice();
  for (const h in HOLES) { const [a, b, w] = HOLES[h], { line, shut } = outline(h, 16), n = line.length, mid = (a + b) / 2;
    for (let i = 0; i < X.length; i += 3) { const [x, y, z] = [X[i], X[i + 1], X[i + 2]]; if (x < a - .006 || x > b + (shut ? .006 : .001) || Math.abs(y) > w + .006 || z > base(x) + .002) continue;
      let m = 1e9, k = 0; line.forEach(([p, q], j) => { const d = Math.hypot(p - x, q - y); if (d < m) { m = d; k = j; } }); const p = line[shut ? (k + n - 1) % n : Math.max(0, k - 1)], q = line[shut ? (k + 1) % n : Math.min(n - 1, k + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]); let u = [(q[1] - p[1]) / l, (p[0] - q[0]) / l]; if (u[0] * (line[k][0] - mid) + u[1] * line[k][1] < 0) u = u.map(v => -v);
      const out = (x - line[k][0]) * u[0] + (y - line[k][1]) * u[1]; if (out > .004 || !shut && x > b - .001 && Math.abs(y) < w * HOLES[h][3].at(-1)[1] - .004) continue; Y[i] = Math.min(x > b - .001 && !shut ? x : 9, line[k][0] + .004 * u[0]); Y[i + 1] = line[k][1] + .004 * u[1]; Y[i + 2] = base(Y[i]); } }
  return Y;
}

// Triangles: x, normal, kind per corner. X: points of the outer wood, to find what each corner moves with.
export function under(X) {
  const P = [], K = [], put = (p, n, k) => (P.push([p, n]), K.push(k)), tri = (a, b, c, k, n) => { n ??= cross(a, b, c); for (const p of [a, b, c]) put(p, n, k); }, cross = (a, b, c) => { const u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]), q = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...q) || 1; return q.map(v => v / l); };
  const quad = (a, b, c, d, k) => { tri(a, b, c, k); tri(a, c, d, k); }, grid = (A, B, k, f) => { const g = Array.from({ length: A + 1 }, (_, i) => Array.from({ length: B + 1 }, (_, j) => f(i / A, j / B))); for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) quad(g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1], k); };
  // a bar with square ends that follows the bow: from x a to b, y c to d (numbers or functions of x), z up from the underside
  const box = (a, b, c, d, lo, hi, k, N = 1) => { const f = v => typeof v === 'function' ? v : () => v, [C, D] = [f(c), f(d)], at = (x, i) => [x, (i & 1 ? D : C)(x), base(x) + (i & 2 ? hi : lo)]; for (let j = 0; j < N; j++) { const x = a + (b - a) * j / N, X = a + (b - a) * (j + 1) / N; for (const [p, q] of [[0, 1], [1, 3], [3, 2], [2, 0]]) quad(at(x, p), at(X, p), at(X, q), at(x, q), k); } for (const x of [a, b]) quad(at(x, 0), at(x, 1), at(x, 3), at(x, 2), k); };

  grid(91, 16, 1, (i, j) => { const x = .012 + (LEN - .054) * i, y = (2 * j - 1) * wall(x); return [x, y, ceiling(x, y)]; });                                                          // the inside of the shell
  for (const s of [-1, 1]) grid(91, 1, 2, (i, j) => { const x = .012 + (LEN - .054) * i, y = s * wall(x); return [x, y, j ? ceiling(x, y) : base(x) + .0005]; });
  for (const x of [.0125, LEN - .0425]) grid(1, 12, 2, (i, j) => { const y = (2 * j - 1) * wall(x); return [x, y, i ? ceiling(x, y) : base(x) + .0005]; });
  const [thick, high] = SHAPE.bar, B = SHAPE.back; for (const x of SHAPE.bars) box(x - thick / 2, x + thick / 2, () => -wall(x), () => wall(x), B, B + high, 2);
  { const [m, t] = SHAPE.wall; for (const x of [m - t / 2, m + t / 2]) grid(1, 12, 2, (i, j) => { const y = (2 * j - 1) * wall(x); return [x, y, i ? ceiling(x, y) : base(x) + .0005]; }); }      // the closed wall near the player

  // rims: 9 mm of dark wood, rounded, 2 mm proud of the back, and a smooth edge through its thickness
  const CUT = [[.002, .010], [0, -.0008], [.0022, -.0021], [.0048, -.0024], [.0072, -.0018], [.009, .0006]];
  for (const h in HOLES) { const { line, shut } = outline(h), n = line.length, mid = (HOLES[h][0] + HOLES[h][1]) / 2, nrm = line.map((_, i) => { const a = line[shut ? (i + n - 1) % n : Math.max(0, i - 1)], b = line[shut ? (i + 1) % n : Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, q = [(b[1] - a[1]) / l, (a[0] - b[0]) / l], o = (line[i][0] - mid) * q[0] + line[i][1] * q[1] < 0 ? -1 : 1; return q.map(v => v * o); });
    const ring = line.map(([x, y], i) => CUT.map(([r, z]) => { const X = x + nrm[i][0] * r; return [X, y + nrm[i][1] * r, base(X) + z]; })), soft = (i, j) => { const a = CUT[Math.max(0, j - 1)], b = CUT[Math.min(CUT.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), r = (b[1] - a[1]) / l, z = -(b[0] - a[0]) / l; return [nrm[i][0] * r, nrm[i][1] * r, z]; };
    for (let i = 0; i < (shut ? n : n - 1); i++) { const e = (i + 1) % n; for (let j = 0; j + 1 < CUT.length; j++) for (const [q, w] of [[i, j], [e, j], [e, j + 1], [i, j], [e, j + 1], [i, j + 1]]) put(ring[q][w], soft(q, w), 0); } }

  box(LEN - .049, LEN + .0005, -.043, .043, -.0024, .010, 0, 3);                                                                                                                         // the plate the strings run over on their way out of the bell
  for (const s of [-1, 1]) {
    box(LEN - .24, LEN + .0005, x => s * (half(x) - .0125), x => s * (half(x) - .0012), -.017, .001, 0, 8); box(LEN - .012, LEN + .0005, s * .043, x => s * (half(x) - .002), -.010, .001, 0);         // the strips the left end stands on (ryusoku, 18-22 cm x 1.1 x 1.7)
    box(.006, .034, x => s * .081, x => s * (half(x) - .004), -.0016, .001, 0); const c = [.020, s * .0985]; for (let i = 0; i < 16; i++) { const p = j => { const a = Math.PI * j / 8, x = c[0] + .0048 * Math.cos(a); return [x, c[1] + .0048 * Math.sin(a), base(x) - .0018]; }; tri([c[0], c[1], base(c[0]) - .0018], p(i), p(i + 1), 3, [0, 0, -1]); } }      // plates with the holes for the legs
  const rim = (y, d) => { const Y = half(0) - d; return [y * Y, Math.max(.001, woodTop(0, y * half(0)) - d)]; }, N = 24; for (let i = 0; i < N; i++) { const a = 2 * i / N - 1, b = 2 * (i + 1) / N - 1, x = -.0006, [y0, z0] = rim(a, 0), [y1, z1] = rim(b, 0), [Y0, Z0] = rim(a, .009), [Y1, Z1] = rim(b, .009); quad([x, y0, z0], [x, y1, z1], [x, Y1, Z1], [x, Y0, Z0], 0); quad([x, y0, 0], [x, y1, 0], [x, Y1, .009], [x, Y0, .009], 0); quad([x, Y0, .009], [x, Y1, .009], [x, Y1, Z1], [x, Y0, Z0], 3); }      // the mouth at the right end
  for (const s of [-1, 1]) quad([-.0006, s * half(0), 0], [-.0006, s * (half(0) - .009), .009], [-.0006, ...rim(s, .009)], [-.0006, ...rim(s, 0)], 0);

  return records(X, P, K);
}
// What lies on the left end (tail.js), in the same form.
export function above(X) { const { at, idx, tone } = tail(), P = [], K = []; for (let i = 0; i < idx.length; i += 3) { const [a, b, c] = [0, 1, 2].map(j => at[idx[i + j]]), u = b.map((v, k) => v - a[k]), w = c.map((v, k) => v - a[k]), q = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...q) || 1, n = q.map(v => v / l); for (const p of [a, b, c]) { P.push([p, l > 1e-12 ? n : [0, 0, 1]]); K.push(4 + tone[idx[i]]); } } return records(X, P, K); }
function records(X, P, K) {
  const seen = new Map(), near = ([x, y, z]) => { const k = `${x.toFixed(4)} ${y.toFixed(4)} ${z.toFixed(4)}`; let b = seen.get(k); if (b === undefined) { let m = 1e9; for (let i = 0; i < X.length; i += 3) { const d = (X[i] - x) ** 2 + (X[i + 1] - y) ** 2 + (X[i + 2] - z) ** 2; if (d < m) { m = d; b = i / 3; } } seen.set(k, b); } return b; };
  const d = new Float32Array(8 * P.length), u = new Uint32Array(d.buffer); P.forEach(([p, n], i) => { d.set([...p, ...n, 0, K[i]], 8 * i); u[8 * i + 6] = near(p); }); return { data: d, count: P.length };
}

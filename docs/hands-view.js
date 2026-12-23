// Draws the hands of hands.js with WebGL, for together.html?hands=1: skin, nails, a thin drawn outline, the three picks on the right hand, and a soft shadow on the wood. The wrist fades out like a colour in a woodblock print (bokashi).
// One small canvas serves all kotos: the hands of a koto are drawn on it and copied into the koto’s flat picture, over the rings, the blossoms and the petals. Without WebGL 2 there are no hands.
// The hand is cut out of Meta's Momentum Human Rig (MHR), Apache License 2.0: see hand.LICENSE.md. tools: the shape is packed in hand.bin.gz.
import { binary } from './binary.js'; import { open } from './old-gl.js'; import { createHands, SIZE, WORN, dressed, FINGERS, skeleton } from './hands.js';
const VS = `#version 300 es
in vec3 x; in vec3 m; in vec4 joint; in vec4 pull; in vec4 stuff; in vec3 tip; in vec4 fold; uniform vec4 B[48]; uniform vec4 arm; uniform mat4 mvp; uniform vec4 how; uniform vec2 size; out vec3 w; out vec3 n; out vec3 rest; out vec4 c; out vec3 nail; out vec4 k;
vec3 bend(vec3 p, float a) { float c = cos(a), s = sin(a); return p * c + cross(arm.xyz, p) * s + arm.xyz * dot(arm.xyz, p) * (1. - c); }      // the wrist, towards the elbow
void main() {
  float a = arm.w * smoothstep(.022, -.040, x.x); vec3 x0 = bend(x, a), m0 = bend(m, a), X = vec3(0.), N = vec3(0.); for (int i = 0; i < 4; i++) { int j = 3 * int(joint[i] + .5); vec4 p = vec4(x0, 1.); X += pull[i] * vec3(dot(B[j], p), dot(B[j + 1], p), dot(B[j + 2], p)); N += pull[i] * vec3(dot(B[j].xyz, m0), dot(B[j + 1].xyz, m0), dot(B[j + 2].xyz, m0)); }
  if (how.x == 2.) { float t = max(0., X.z - .064) / .85; X = vec3(X.xy + t * vec2(.24, -.18), .064); }      // its shadow, away from the sun of still-view.js, just under the strings
  w = X; n = N; rest = x; c = stuff; nail = tip; k = fold; vec4 p = mvp * vec4(X, 1.); gl_Position = vec4(p.xy, 2. * p.z - p.w, p.w);
  if (how.x == 1.) { vec4 q = mvp * vec4(X + N * .001, 1.); vec2 d = (q.xy / q.w - p.xy / p.w) * size; gl_Position.xy += normalize(d + 1e-5) * how.y * 2. / size * p.w; }      // the outline: the hand once more, a little fatter, seen from inside
}`;
const FS = `#version 300 es
precision highp float; in vec3 w; in vec3 n; in vec3 rest; in vec4 c; in vec3 nail; in vec4 k; uniform vec4 how; uniform vec3 eye; uniform vec3 fist[5]; out vec4 o;
// Knuckles, so that one sees where a finger bends. k: how far this spot lies beyond the middle joint and beyond the last joint, how far beside the middle of the finger (m), and whether it is on the back (1) or inside (-1).
float line(float u, float at, float thick) { float t = max(thick, .75 * fwidth(u)); u = (u - at) / t; return exp(-u * u) * min(1., 1.6 * thick / t + .25); }      // a crease; far away it gets paler, not thicker
float spot(float u, float v, float a, float b) { return exp(-u * u / (a * a) - v * v / (b * b)); }
float back() { return smoothstep(.0, .55, k.w); }
// The relief of the back of the hand, in metres: knuckles, the sinews behind them, and a trace of the folds over the joints. It is only seen by its light and shade, as on a real hand.
float relief() {
  float v = k.z, m = k.x, e = k.y, bow = 16. * v * v, side = smoothstep(.0090, .0040, abs(v)), h = 0.;
  h += .00130 * spot(m, v, .0060, .0062) + .00060 * spot(e, v, .0042, .0060);
  h -= side * .000018 * (line(m + bow, -.0036, .0007) + 1.2 * line(m + .5 * bow, -.0012, .0007) + 1.2 * line(m - .5 * bow, .0012, .0007) + line(m - bow, .0036, .0007) + .9 * line(e + .5 * bow, -.0009, .0006) + .7 * line(e - .5 * bow, .0012, .0006));
  for (int i = 1; i < 5; i++) { vec2 d = rest.xy - fist[i].xy, a = normalize(fist[i].xy - vec2(-.010, .3 * fist[i].y)); float along = dot(d, a), off = d.x * a.y - d.y * a.x; h += (.0030 * exp(-dot(d, d) / .000060) + .00075 * exp(-off * off / .0000075) * smoothstep(-.058, -.025, along) * smoothstep(.004, -.006, along)); }
  return h * back();
}
vec3 bumped(vec3 q) {      // the direction of the skin with this relief (after M. Mikkelsen, 2010)
  float h = relief(); vec3 a = dFdx(w), b = dFdy(w), r = cross(b, q), s = cross(q, a); float d = dot(a, r); return normalize(abs(d) * q - sign(d) * (dFdx(h) * r + dFdy(h) * s) + q * 1e-12);
}
float hollow() {      // less light reaches the hollows: around the joints and between the knuckles
  float v = k.z, m = k.x, e = k.y, o = .40 * (spot(m, v, .0120, .02) - spot(m, v, .0068, .02)) + .18 * (spot(e, v, .0080, .02) - spot(e, v, .0046, .02)), n = 0., g = 0.; for (int i = 1; i < 5; i++) { vec2 d = rest.xy - fist[i].xy; n = max(n, exp(-dot(d, d) / .000075)); g += exp(-dot(d, d) / .000200); }
  return back() * clamp(max(o, 0.) + .95 * max(0., min(g, 1.) - n), 0., 1.);
}
vec3 skinOf(vec3 s) {
  float palm = smoothstep(.05, .55, -k.w), v = k.z, m = k.x, e = k.y, red = back() * (.8 * spot(m, v, .0065, .0080) + .5 * spot(e, v, .0042, .0070)) + palm * (.40 * spot(m, v, .0030, .02) + .35 * spot(e, v, .0026, .02)) + .30 * smoothstep(.010, .022, e), ink = palm * (line(m, -.0009, .00040) + .8 * line(m, .0011, .00036) + line(e, 0., .00040));
  for (int i = 1; i < 5; i++) { vec2 d = rest.xy - fist[i].xy; red += .5 * back() * exp(-dot(d, d) / .000095); }
  s = mix(s, vec3(.66, .175, .115), .16 * clamp(red, 0., 1.)); return mix(s, vec3(.24, .070, .050), .34 * clamp(ink, 0., 1.));
}
void main() {
  float a = smoothstep(-.092, -.034, rest.x);
  if (how.x == 0. && a < .97 != how.z > .5) discard;      // first the solid part, then the fading wrist over it
  if (how.x == 2.) { if (abs(w.y) > .124 || w.x < 0. || w.x > 1.82) discard; o = vec4(vec3(.05, .02, .03) * a, a); return; }
  if (how.x == 1.) { vec3 ink = c.w < .5 ? vec3(.30, .13, .10) : c.w < 1.5 ? vec3(.36, .27, .16) : c.w < 2.5 ? vec3(.20, .02, .04) : vec3(.42, .20, .16); a = .8 * smoothstep(-.050, -.012, rest.x); o = vec4(ink * a, a); return; }
  vec3 q = normalize(n), v = normalize(eye - w), sun = normalize(vec3(-.45, .35, .85)); if (dot(q, v) < 0.) q = -q; if (c.w < .5) q = bumped(q); float l = dot(q, sun), up = .5 + .5 * q.z, rim = pow(1. - max(dot(q, v), 0.), 3.), gloss = max(dot(q, normalize(sun + v)), 0.); vec3 s;
  if (c.w < .5) { float day = smoothstep(-.45, .85, l), half_ = smoothstep(-.05, .30, l); vec3 skin = skinOf(c.rgb); vec2 d = max(vec2(max(-nail.x, nail.x - 1.) * 11.5, (abs(nail.y) - 1.) * 4.7), 0.); float beside = smoothstep(.15, .5, nail.z) * smoothstep(1.7, .0, length(d));      // the skin close around a nail: a small wall with its shade
    skin *= mix(vec3(1.), vec3(.78, .62, .58), beside); s = skin * mix(vec3(.42, .27, .27), vec3(1.10, 1.05, 1.), .55 * day + .45 * half_) * (.80 + .20 * up); s *= mix(vec3(1.), vec3(.60, .46, .44), hollow()); s += vec3(.30, .10, .06) * rim * .35 + vec3(1., .95, .9) * (.05 * pow(gloss, 18.) ); }
  else if (c.w > 2.5) {      // a nail: pink where it lies on the finger, the pale half-moon at its root, the light edge at its end
    float edge = 1. - .16 * nail.y * nail.y, moon = smoothstep(.24, .15, nail.x + .10 * nail.y * nail.y), white = smoothstep(edge - .10, edge - .05, nail.x), day = smoothstep(-.45, .85, l); vec3 plate = mix(mix(c.rgb * vec3(1.12, 1.13, 1.32), vec3(.93, .69, .59), .55 * moon), vec3(.95, .84, .73), .85 * white);
    plate *= 1. - .22 * smoothstep(.72, 1., abs(nail.y)) - .20 * smoothstep(.10, .0, nail.x) - .25 * (1. - nail.z); s = plate * mix(vec3(.46, .32, .32), vec3(1.08, 1.04, 1.), day) * (.80 + .20 * up) + vec3(1., .96, .92) * (.30 * pow(gloss, 45.) + .10 * pow(gloss, 9.)) + vec3(.30, .10, .06) * rim * .2; }
  else { float hard = c.w < 1.5 ? 1. : 0.; s = c.rgb * (.40 + .22 * hard + .55 * smoothstep(-.4, .9, l)) + vec3(1., .97, .9) * mix(.06 * pow(gloss, 14.), .45 * pow(gloss, 60.), hard) + .10 * rim * hard; }
  o = vec4(pow(s, vec3(1. / 2.2)) * a, a);
}`;
const SKIN = [.74, .435, .30];
// The hand as it was packed: every coordinate for itself, as steps from the corner before.
export function unpack(b) {
  const len = new DataView(b).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, len))); let p = 4 + len; const steps = n => { const d = new Int16Array(b.slice(p, p += 2 * n)), o = new Int32Array(n); let v = 0; for (let i = 0; i < n; i++) o[i] = v += d[i]; return o; };
  const xyz = [0, 1, 2].map(() => steps(H.n)), tri = steps(3 * H.tri), bytes = () => Array.from({ length: 4 }, () => new Uint8Array(b, (p += H.n) - H.n, H.n)), joint = bytes(), pull = bytes(); return { rig: H, n: H.n, at: i => xyz.map(c => c[i] * H.unit * SIZE), tri, joint: i => joint.map(c => c[i]), pull: i => pull.map(c => c[i] / 255) };
}
// The nails: a thin curved plate on every fingertip, laid over the skin of the hand at rest. [where it starts and ends along the last bone, half its width], in metres.
const NAIL = [[.0112, .0240, .0063], [.0092, .0207, .0046], [.0104, .0226, .0048], [.0096, .0213, .0046], [.0090, .0197, .0040]], ALONG = 12, ACROSS = 10;
function nailOn(g, local, own, tris) {
  const [from, to, wide] = NAIL[g], faces = []; for (let i = 0; i < tris.length; i += 3) if (own[tris[i]] && own[tris[i + 1]] && own[tris[i + 2]]) faces.push([local[tris[i]], local[tris[i + 1]], local[tris[i + 2]]]);
  const skin = (u, v) => { let z = -1; for (const [a, b, c] of faces) { const d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(d) < 1e-12) continue; const p = ((u - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (v - a[1])) / d, q = ((b[0] - a[0]) * (v - a[1]) - (u - a[0]) * (b[1] - a[1])) / d; if (p >= -1e-6 && q >= -1e-6 && p + q <= 1 + 1e-6) z = Math.max(z, a[2] + p * (b[2] - a[2]) + q * (c[2] - a[2])); } return z; };
  const place = (s, r) => [from + .0020 * r * r + .0010 * r ** 6 + s * (to - from - .0044 * r * r - .0012 * r ** 6), wide * r * (.93 + .07 * Math.sin(Math.PI * Math.min(1, s * 1.2)))], form = (u, v) => { const x = (u - from) / .01, y = v / .005; return [1, x, x * x, y, y * y]; };
  // the smooth curve closest to the skin below, then lifted until it lies on it
  const A = Array.from({ length: 5 }, () => new Array(6).fill(0)), seen = []; for (let i = 0; i <= 8; i++) for (let k = -4; k <= 4; k++) { const [u, v] = place(i / 10, k / 4.4), z = skin(u, v); if (z < 0) continue; const f = form(u, v); seen.push([f, z]); f.forEach((a, m) => { f.forEach((b, n) => { A[m][n] += a * b; }); A[m][5] += a * z; }); }
  for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) if (k !== i) { const q = A[k][i] / A[i][i]; for (let n = i; n < 6; n++) A[k][n] -= q * A[i][n]; } const w = A.map((a, i) => a[5] / a[i]), over = f => f.reduce((a, v, i) => a + v * w[i], 0), lift = Math.max(...seen.map(([f, z]) => z - over(f))) + .00012, top = (s, r) => { const [u, v] = place(s, r); return [u, v, over(form(u, v)) + lift]; };
  const at = [], dir = [], on = [], tri = [], N = ACROSS + 1, unit = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
  for (let i = 0; i <= ALONG; i++) for (let k = 0; k <= ACROSS; k++) { const s = i / ALONG, r = 2 * k / ACROSS - 1, e = .01, a = top(s - e, r), b = top(s + e, r), c = top(s, r - e), d = top(s, r + e), x = b.map((v, q) => v - a[q]), y = d.map((v, q) => v - c[q]); at.push(top(s, r)); dir.push(unit([x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]])); on.push([s, r, 1]); if (i < ALONG && k < ACROSS) { const q = i * N + k; tri.push(q, q + N, q + N + 1, q, q + N + 1, q + 1); } }
  // its rim, down into the skin: one sees that the nail has a thickness
  const round = []; for (let i = 0; i < ALONG; i++) round.push(i * N); for (let k = 0; k < ACROSS; k++) round.push(ALONG * N + k); for (let i = ALONG; i > 0; i--) round.push(i * N + ACROSS); for (let k = ACROSS; k > 0; k--) round.push(k);
  const mid = [(from + to) / 2, 0], b = at.length; round.forEach(q => { const p = at[q], o = unit([(p[0] - mid[0]) / (to - from), (p[1] - mid[1]) / (2 * wide), 0]); for (const down of [0, .0007]) { at.push([p[0], p[1], p[2] - down]); dir.push(unit([o[0], o[1], .35])); on.push([...on[q].slice(0, 2), 0]); } }); round.forEach((_, i) => { const a = b + 2 * i, c = b + 2 * ((i + 1) % round.length); tri.push(a, a + 1, c + 1, a, c + 1, c); });
  return { at, dir, on, tri, lift };
}
// All that is drawn, as one list of corners: the hand, its nails, then the three picks. STEP numbers a corner: place 3, direction 3, joints 4, pulls 4, colour and stuff 4, place on the nail 3, place beside the joints 4.
const STEP = 25, NONE = [-1, -1, 0, 0]; function solid(hand, style) {
  const S = skeleton(hand.rig), zero = S.bones(new Array(21).fill(0)), dir = Array.from({ length: hand.n }, () => [0, 0, 0]), at = Array.from({ length: hand.n }, (_, i) => hand.at(i)), tri = [...hand.tri], data = []; for (let i = 0; i < tri.length; i += 3) { const [a, b, c] = [at[tri[i]], at[tri[i + 1]], at[tri[i + 2]]], u = b.map((v, k) => v - a[k]), w = c.map((v, k) => v - a[k]), g = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; for (let k = 0; k < 3; k++) for (let h = 0; h < 3; h++) dir[tri[i + k]][h] += g[h]; }
  at.forEach((x, i) => { const J = hand.joint(i), W = hand.pull(i), l = Math.hypot(...dir[i]) || 1, end = [3, 6, 9, 12, 15].findIndex(j => J[0] === j && W[0] > .5); let nail = [-1, 0, 0]; if (end >= 0) { const F = zero[3 * end + 3], [from, to, wide] = NAIL[end], d = x.map((v, k) => v - F[0][k]), [u, v, z] = [1, 2, 3].map(k => d[0] * F[k][0] + d[1] * F[k][1] + d[2] * F[k][2]); nail = [(u - from) / (to - from), v / wide, z / .004]; }
    let f = -1, most = .3; for (let g = 0; g < 5; g++) { const p = J.reduce((s, j, q) => s + (j > 3 * g && j <= 3 * g + 3 ? W[q] : 0), 0); if (p > most) { most = p; f = g; } } if (f < 0) f = [0, 1, 2, 3, 4].reduce((a, b) => Math.hypot(...x.map((v, q) => v - zero[3 * b + 1][0][q])) < Math.hypot(...x.map((v, q) => v - zero[3 * a + 1][0][q])) ? b : a);
    const along = j => { const F = zero[j]; return [1, 2].map(q => x.reduce((s, v, r) => s + (v - F[0][r]) * F[q][r], 0)); }, [u, v] = along(3 * f + 2), [e, v2] = along(3 * f + 3), F = most > .3 ? zero[e > -.008 ? 3 * f + 3 : u > -.012 ? 3 * f + 2 : 3 * f + 1] : zero[0];
    data.push(...x, ...dir[i].map(v => v / l), ...J, ...W, ...SKIN, 0, ...nail, u, e, e > -.008 ? v2 : v, dir[i].reduce((s, q, r) => s + q * F[3][r], 0) / l); });
  // a lid on the cut wrist: it is never seen itself, but hides the inside of the outline
  const edges = new Map(); for (let i = 0; i < tri.length; i += 3) for (let k = 0; k < 3; k++) { const a = tri[i + k], b = tri[i + (k + 1) % 3]; if (!edges.delete(`${b} ${a}`)) edges.set(`${a} ${b}`, [a, b]); } const rim = [...edges.values()].filter(([a]) => at[a][0] < -.06), lid = data.length / STEP, mid = [0, 1, 2].map(k => rim.reduce((v, [a]) => v + at[a][k], 0) / rim.length); data.push(...mid, -1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, ...SKIN, 0, -1, 0, 0, ...NONE); for (const [a, b] of rim) tri.push(b, a, lid);
  for (let g = 0; g < 5; g++) { const F = zero[3 * g + 3], own = at.map((_, i) => hand.joint(i)[0] === 3 * g + 3 && hand.pull(i)[0] > .5), local = at.map(x => { const d = x.map((v, k) => v - F[0][k]); return [1, 2, 3].map(k => d[0] * F[k][0] + d[1] * F[k][1] + d[2] * F[k][2]); }), Q = nailOn(g, local, own, hand.tri), b = data.length / STEP, put = p => [0, 1, 2].map(i => F[1][i] * p[0] + F[2][i] * p[1] + F[3][i] * p[2]);
    Q.at.forEach((p, i) => data.push(...put(p).map((v, k) => v + F[0][k]), ...put(Q.dir[i]), 3 * g + 3, 0, 0, 0, 1, 0, 0, 0, ...SKIN, 3, ...Q.on[i], ...NONE)); for (const q of Q.tri) tri.push(b + q); }
  const skin = tri.length; FINGERS.forEach((name, f) => { const s = dressed(name, style), P = WORN[name], F = zero[3 * f + 3], b = data.length / STEP, into = p => [-p[0], p[1], -p[2]], put = p => [0, 1, 2].map(i => F[1][i] * p[0] + F[2][i] * p[1] + F[3][i] * p[2]); s.at.forEach((p, i) => { const q = into(p); q[0] += P.edge - P.L / 2; q[2] -= P.T / 2 + P.R * .93; data.push(...put(q).map((v, k) => v + F[0][k]), ...put(into(s.dir[i])), 3 * f + 3, 0, 0, 0, 1, 0, 0, 0, ...s.col[i].slice(0, 3), 1 + s.col[i][3], -1, 0, 0, ...NONE); }); for (const t of s.tri) tri.push(b + t); });
  // from a bone at rest to the hand: the turn back
  const back = zero.map(F => p => { const d = p.map((v, k) => v - F[0][k]); return [1, 2, 3].map(k => d[0] * F[k][0] + d[1] * F[k][1] + d[2] * F[k][2]); }); return { data: new Float32Array(data), tri: new Uint16Array(tri), skin, back, S };
}
export async function handsView({ calm = () => false, style = 'square', who = 'first' } = {}) {
  const cv = document.createElement('canvas'), gl = open(cv, { antialias: true, alpha: true, premultipliedAlpha: true, depth: true }); if (!gl || gl.one) return null; const hand = unpack(await binary('hand')), M = solid(hand, style); let lost = false; cv.addEventListener('webglcontextlost', () => { lost = true; });
  const P = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(P, h); } const inputs = [['x', 3], ['m', 3], ['joint', 4], ['pull', 4], ['stuff', 4], ['tip', 3], ['fold', 4]]; inputs.forEach(([n], i) => gl.bindAttribLocation(P, i, n)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { console.warn('hands:', gl.getProgramInfoLog(P), ...gl.getAttachedShaders(P).map(h => gl.getShaderInfoLog(h))); return null; }
  gl.useProgram(P); const U = Object.fromEntries(['B', 'mvp', 'how', 'size', 'eye', 'arm', 'fist'].map(n => [n, gl.getUniformLocation(P, n)])); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, M.data, gl.STATIC_DRAW); let off = 0; inputs.forEach(([, n], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 4 * STEP, off); off += 4 * n; }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, M.tri, gl.STATIC_DRAW);
  gl.uniform3fv(U.fist, new Float32Array([0, 1, 2, 3, 4].flatMap(f => M.S.bones(new Array(21).fill(0))[f ? 3 * f + 1 : 2][0])));
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthFunc(gl.LEQUAL); gl.clearColor(0, 0, 0, 0);
  // the three rows of every bone's matrix: from the hand at rest to the koto
  const matrices = ({ W, bones, size }) => { const o = new Float32Array(192), turn = (F, p) => [0, 1, 2].map(i => F[1][i] * p[0] + F[2][i] * p[1] + F[3][i] * p[2]), go = (F, p) => turn(F, p).map((v, i) => v + F[0][i]); bones.forEach((G, j) => { const put = p => go(W, go(G, M.back[j](p).map(v => v * size))), z = put([0, 0, 0]), c = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(e => put(e).map((v, i) => v - z[i])); for (let r = 0; r < 3; r++) o.set([c[0][r], c[1][r], c[2][r], z[r]], 12 * j + 4 * r); }); return o; };
  const seats = new Map(), stats = [];
  const draw = (o, A, two, solidness) => {      // into the flat picture o of the koto A
    const D = A.D ?? 1, { e, m } = A.camera(A.W, A.H), sets = two.map(h => { const u = h.elbow, l = Math.hypot(u[1], u[2]) || 1; return { h, B: matrices(h), arm: [0, u[2] / l, -u[1] / l, Math.min(1.1, Math.acos(Math.max(-1, Math.min(1, -u[0]))))] }; }), box = [1e9, 1e9, -1e9, -1e9]; for (const { h: { W, bones, elbow } } of sets) for (const G of [[elbow.map(v => .09 * v)], [elbow.map(v => .045 * v)], ...bones]) { const p = [0, 1, 2].map(i => W[0][i] + W[1][i] * G[0][0] + W[2][i] * G[0][1] + W[3][i] * G[0][2]), [x, y, k] = A.project(p), r = .055 * k; box[0] = Math.min(box[0], x - 1.5 * r); box[1] = Math.min(box[1], y - r); box[2] = Math.max(box[2], x + r); box[3] = Math.max(box[3], y + 1.6 * r); }
    const x0 = Math.max(0, Math.floor(box[0])), y0 = Math.max(0, Math.floor(box[1])), w = Math.min(A.W, Math.ceil(box[2])) - x0, h = Math.min(A.H, Math.ceil(box[3])) - y0; if (w < 2 || h < 2 || lost) return;
    const run = (k, passes) => { const cw = Math.ceil(w * k), ch = Math.ceil(h * k); if (cv.width < cw || cv.height < ch) { cv.width = Math.max(cv.width, cw); cv.height = Math.max(cv.height, ch); } gl.viewport(Math.round(-x0 * k), Math.round(ch - (A.H - y0) * k), Math.round(A.W * k), Math.round(A.H * k)); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(U.mvp, false, m); gl.uniform3fv(U.eye, e); gl.uniform2f(U.size, A.W * k, A.H * k); for (const s of sets) { gl.uniform4fv(U.B, s.B); gl.uniform4fv(U.arm, s.arm); passes(s); } o.drawImage(cv, 0, cv.height - ch, w * k, h * k, x0, y0, w, h); }, all = s => gl.drawElements(gl.TRIANGLES, s.h.left ? M.skin : M.tri.length, gl.UNSIGNED_SHORT, 0);
    o.globalAlpha = .30 * solidness; gl.disable(gl.CULL_FACE); run(Math.max(.12, Math.min(.3, 60 / w)), s => { gl.uniform4f(U.how, 2, 0, 0, 0); gl.disable(gl.BLEND); all(s); gl.enable(gl.BLEND); });      // the shadow: very small, so that it grows soft
    o.globalAlpha = solidness; run(D, s => { gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(s.h.left ? gl.CW : gl.CCW); for (const part of [0, 1]) { gl.uniform4f(U.how, 0, 0, part, 0); gl.colorMask(false, false, false, false); all(s); gl.colorMask(true, true, true, true); all(s); } gl.uniform4f(U.how, 1, 1.1 * D, 0, 0); gl.cullFace(gl.FRONT); all(s); gl.disable(gl.CULL_FACE); }); o.globalAlpha = 1;
  };
  const of = (key, A) => { let q = seats.get(key); if (!q) seats.set(key, q = { hands: createHands(hand.rig, { lengths: () => A.L, mark: s => A.mark(s), calm, style, who }), a: 0, t: 0 }); return q; };
  return { stats, canvas: cv, of: (key, A) => of(key, A).hands, touch: (key, A, e, ms) => of(key, A).hands.touch(e, ms),
    // a blossom that nobody plays, in the open room, as if somebody had
    show(key, A, b, ms, speed) { const go = (e, wait = 0) => wait > 0 ? setTimeout(() => this.touch(key, A, e, performance.now()), 1000 * wait / speed) : this.touch(key, A, e, ms), b2 = b.push ?? b.pull; if (b.roll) for (let t = 0, i = 0; t < b.roll.end; t += .078 * speed, i++) go(['p', b.roll.strings[i % b.roll.strings.length], .5, 0, 0], t); else if (b.slide) b.slide.strings.forEach((s, i) => go(['p', s, .5, 0, 0], b.slide.at[i])); else if (b.rub) go(['r', b.rub.s, .5, 0]); else for (const n of b.notes) go(['p', n.s, .5, b.bell ? .5 : 0, 0]); if (b2) { go(['b', b2.s, b2.up ?? b2.down, .12, 0], b2.rise + .001); go(['b', b2.s, 0, .1, 0], b2.end); } },
    // on: is somebody there? The hands come and go within half a second.
    draw(key, o, A, ms, song, on = true) { const q = of(key, A), t0 = performance.now(); q.a = Math.max(0, Math.min(1, q.a + (on ? 1 : -1) * Math.min(100, ms - q.t) / 450)); q.t = ms; if (!q.a || !A.look.s) return; draw(o, A, q.hands.at(ms, song), q.a); stats.push(performance.now() - t0); if (stats.length > 2000) stats.shift(); } };
}

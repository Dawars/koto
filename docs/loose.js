// Draws what is loose on the koto, a pick or a bridge that tips over, on a small canvas of its own that is copied over the picture. So it fits all three ways in which the koto is drawn. Only the place where something moves is drawn, and only when it changed.
// With WebGL: the koto is measured there (depth), so that it can hide things, and strings that run over a loose thing are drawn again on top of it. Without 3D the same from plain faces (ji-draw.js). Light and bridge colours are those of body-view.js.
import { NS, GEOM } from './koto-model.js'; import { JI } from './ji.js'; import { IVORY } from './skins.js'; import { loose as skin, BAR, TOPY, jiShape, lying, onString, seatOf, stringAcross, woodTop } from './body-view.js'; import { cutBack, ridges } from './tail.js'; import { tsumeFaces, tsumeShape } from './tsume.js'; import { jiFaces } from './ji-shape.js'; import { facing, jiSolid, paintFaces } from './ji-draw.js';
const VS = `#version 300 es
in vec3 x; in vec3 m; in vec4 c; uniform mat4 mvp; uniform mat3 R; uniform vec3 p; uniform vec4 floor_; uniform vec3 sun; out vec3 w; out vec3 n; out vec4 k; out vec3 r;
void main() { w = R * x + p; n = R * m; k = c; r = x; if (floor_.w > -50.) { float t = (dot(floor_.xyz, w) + floor_.w) / dot(floor_.xyz, sun); w -= sun * max(t, 0.); } vec4 q = mvp * vec4(w, 1.); gl_Position = vec4(q.xy, 2. * q.z - q.w, q.w); }`;
const FS = `#version 300 es
precision highp float; in vec3 w; in vec3 n; in vec4 k; in vec3 r; uniform vec3 eye; uniform vec4 floor_; uniform float dark; uniform float lit_; out vec4 o;
float rnd(vec3 p) { p = fract(p * vec3(.1031, .1130, .0973) + .07); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
void main() { if (floor_.w > -50.) { o = vec4(.03, .008, .02, 1.) * dark; o.rgb *= .5; return; }
  vec3 a = normalize(n), v = normalize(eye - w), sun = normalize(vec3(-.45, .35, .85)); if (dot(a, v) < 0.) a = -a; float l = .34 + .75 * max(dot(a, sun), 0.) + .25 * pow(max(dot(a, v), 0.), 3.), h = max(dot(a, normalize(sun + v)), 0.), rim = pow(1. - max(dot(a, v), 0.), 3.); vec3 c;
  if (k.w == 2.) c = k.rgb * mix(l, 1.05, .4) + .14 * pow(h, 36.);                                                            // a bridge
  else if (k.w == 1.) c = k.rgb * (.9 + .22 * rnd(floor(r * 5200.))) * l + .10 * pow(h, 14.) + .05 * rim;                    // leather
  else c = k.rgb * mix(l, 1.02, .34) + vec3(1., .97, .9) * (.42 * pow(h, 70.) + .10 * pow(h, 9.) + .16 * rim);               // the polished plate
  o = vec4(pow(c * (1. + .5 * lit_), vec3(1. / 2.2)), 1.); }`;
const VL = `#version 300 es
in vec4 x; void main() { gl_Position = vec4(x.xy, 2. * x.z - x.w, x.w); }`, FL = `#version 300 es
precision mediump float; out vec4 o; void main() { o = vec4(.93, .87, .72, 1.); }`;
const EYE3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], mul = (A, v) => [0, 1, 2].map(i => A[0][i] * v[0] + A[1][i] * v[1] + A[2][i] * v[2]);
// How a bridge stands that leans by `lean` (radians) towards dir (-1: the plucking end, 1: away from it), turning about the edge of its feet.
export function jiPose(s, L, lean, dir) {
  const { x, place } = seatOf(s, L), e = dir * JI.depth / 2, C = Math.cos(lean), S = Math.sin(lean); let [y, z] = place(0, 0, true); const [y1, z1] = place(1, 0, true); let c = y1 - y, n = z1 - z;
  if (s % 12 === 0) { const [Y, Z, a] = lying(s, L), b = Math.atan2(n, c), t = b + (a - b) * S; y += (Y - y) * S; z += (Z - z) * S; c = Math.cos(t); n = Math.sin(t); }      // the two that hold on to the edges come to lie flat on the wood like the others
  const tilt = v => [v[0], v[1] * c - v[2] * n, v[1] * n + v[2] * c], R = [tilt([C, 0, -dir * S]), tilt([0, 1, 0]), tilt([dir * S, 0, C])], q = mul(R, [e, 0, 0]); return { R, p: [x + e - q[0], y - q[1], z - q[2] + .0004] };
}
// The tip of a bridge, in radians, t seconds after it lost its balance: down in 0.04 s, two small bounces, still.
export const leanAt = (t, slow = 1) => { t /= slow; const E = Math.PI / 2; return t <= 0 ? 0 : t < .04 ? E * (t / .04) ** 2.4 : t < .13 ? E - .2 * Math.sin(Math.PI * (t - .04) / .09) : t < .18 ? E - .06 * Math.sin(Math.PI * (t - .13) / .05) : E; };
// ---- where something moves ---- shapes: 'tsume thumb square' | 'ji middle'
const at3 = ({ R, p }, v) => { const q = mul(R, v); return [q[0] + p[0], q[1] + p[1], q[2] + p[2]]; }, simple = new Map();
// A shape with few corners: { at, faces, box: its eight outermost corners }
function few(shape) {
  if (simple.has(shape)) return simple.get(shape); const [what, a, b] = shape.split(' '); let at, faces; if (what === 'tsume') { const t = tsumeFaces(a, b); at = t.at; faces = [...t.plate, ...t.ring].map(q => q.f); } else { const t = jiFaces(a); at = t.at.map(([u, w, x]) => [x, u, w]); faces = [...t.sides, ...t.caps]; }
  const ends = [0, 1, 2].map(k => [Math.min(...at.map(p => p[k])), Math.max(...at.map(p => p[k]))]), q = { at, faces, box: Array.from({ length: 8 }, (_, i) => ends.map((e, k) => e[i >> k & 1])) }; simple.set(shape, q); return q;
}
// The faces of a simple shape as triangles; ears are cut off those that are not bulging everywhere, like the flat sides of a bridge.
export function triangles({ at, faces }) {
  const out = []; for (const f of faces) { const left = [...f], n = [0, 0, 0]; f.forEach((i, k) => { const a = at[i], b = at[f[(k + 1) % f.length]]; for (let h = 0; h < 3; h++) { const u = (h + 1) % 3, v = (h + 2) % 3; n[h] += (a[u] - b[u]) * (a[v] + b[v]); } }); const k = n.reduce((m, v, h) => Math.abs(v) > Math.abs(n[m]) ? h : m, 0), [u, v] = [(k + 1) % 3, (k + 2) % 3], way = Math.sign(n[k]) || 1, turn = (a, b, c) => way * ((at[b][u] - at[a][u]) * (at[c][v] - at[a][v]) - (at[b][v] - at[a][v]) * (at[c][u] - at[a][u]));
    for (let i = 0, guard = 0; left.length > 3 && guard < 2000; guard++, i++) { const m = left.length, [a, b, c] = [left[i % m], left[(i + 1) % m], left[(i + 2) % m]]; if (turn(a, b, c) < 0 || left.some(q => q !== a && q !== b && q !== c && turn(a, b, q) >= 0 && turn(b, c, q) >= 0 && turn(c, a, q) >= 0)) continue; out.push(a, b, c); left.splice((i + 1) % m, 1); } for (let i = 1; i + 1 < left.length; i++) out.push(left[0], left[i], left[i + 1]); }
  return out;
}
// The wood under a thing as a plane, for its shadow, and the directions of light that make the shadow soft.
const floorUnder = ({ p }) => { const x = p[0], y = Math.max(-.118, Math.min(.118, p[1])), g = (woodTop(x, y + .001) - woodTop(x, y - .001)) / .002, e = Math.hypot(1, g); return [0, -g / e, 1 / e, -(woodTop(x, y) + .0007 - g * y) / e]; };
const sunAt = (i, N, wide = .34) => { const a = i * 2.4, r = wide * Math.sqrt(i / N); return [-.45 + r * Math.cos(a), .35 + r * Math.sin(a), .95]; }, fallen = (q, F, sun) => { const t = Math.max(0, (F[0] * q[0] + F[1] * q[1] + F[2] * q[2] + F[3]) / (F[0] * sun[0] + F[1] * sun[1] + F[2] * sun[2])); return q.map((v, i) => v - sun[i] * t); };
const eyeOf = ({ m }, w, h) => p => { const k = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15]; return [(.5 + .5 * (m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / k) * w, (.5 - .5 * (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / k) * h, k]; };
// The part of the picture [left, top, wide, high] in pixels that these things and their shadows can touch; null: nothing to see.
export function around(things, cam, w, h, ratio) {
  const W = Math.round(w * ratio), H = Math.round(h * ratio), see = eyeOf(cam, w, h); let a = 1e9, b = 1e9, c = -1e9, d = -1e9; const add = q => { const [x, y, k] = see(q); if (k < .02) { a = b = 0; c = w; d = h; return; } a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); };
  for (const t of things) { const F = floorUnder(t); for (const v of few(t.shape).box) { const q = at3(t, v); add(q); if (t.p[2] > 0) for (let i = 0; i < 4; i++) add(fallen(q, F, [-.45 + [.34, 0, -.34, 0][i], .35 + [0, .34, 0, -.34][i], .95])); } }
  const x0 = Math.max(0, Math.floor(a * ratio) - 3), y0 = Math.max(0, Math.floor(b * ratio) - 3), x1 = Math.min(W, Math.ceil(c * ratio) + 3), y1 = Math.min(H, Math.ceil(d * ratio) + 3); return x1 > x0 && y1 > y0 ? [x0, y0, x1 - x0, y1 - y0] : null;
}
// Bridges that stand beside the things, inside this part of the picture.
const beside = (things, lengths, cam, w, h, ratio, [x, y, wide, high]) => Array.from({ length: NS }, (_, s) => s).filter(s => !things.some(t => t.s === s)).map(s => ({ s, shape: `ji ${JI.kindOf[s]}`, ...jiPose(s, lengths[s], 0, 1) })).filter(t => { const see = eyeOf(cam, w, h), q = few(t.shape).box.map(v => see(at3(t, v))), u = q.map(p => p[0] * ratio), v = q.map(p => p[1] * ratio); return Math.max(...u) > x && Math.min(...u) < x + wide && Math.max(...v) > y && Math.min(...v) < y + high; });
const soften = (things, steady) => things.map(t => t.lit ? { ...t, lit: steady ? .12 : Math.round(t.lit / .024) * .024 } : t);      // the slow pulse in steps too small to see, so that what lies still is drawn some 15 times a second and not 60 or 120 times. steady: no pulse, drawn once
// What was drawn is kept, and copied as long as nothing changes. render: draws the part and says where on its canvas it lies. rough: that was a quick picture with few faces, so it is drawn once more as soon as nothing moves.
function layer(cv, render, rest) {
  let was = '', part = null, from = [0, 0]; return { ...rest, cv, get lost() { return rest.gone?.() ?? false; },
    // things: [{ shape, R, p, lit, s: the string of a bridge }]; cam: { e, m } as in body-view.js; w, h: the picture in points, ratio: pixels per point; bare: no koto below, only the things
    paint(o, { things, cam, w, h, ratio, lengths, bare = false }) {
      things = soften(things, rest.steady); const key = JSON.stringify([things, Array.from(cam.m), w, h, ratio, lengths ? [...lengths] : 0, skin.ji]); if (key !== was || part && rest.rough?.()) { was = key; part = bare ? [0, 0, Math.round(w * ratio), Math.round(h * ratio)] : around(things, cam, w, h, ratio); if (part) from = render({ things, cam, w, h, ratio, lengths, bare, part }); } if (!part) return; const [x, y, a, b] = part; o.drawImage(cv, ...from, a, b, x / ratio, y / ratio, a / ratio, b / ratio);
    },
  };
}
// A canvas grows as needed, in steps, and shrinks only when it is far too big.
const fitted = (cv, a, b) => { const up = v => Math.ceil(v / 64) * 64, big = cv.width * cv.height > 6 * up(a) * up(b); if (cv.width < a || cv.height < b || big) { const [w, h] = big ? [up(a), up(b)] : [Math.max(cv.width, up(a)), Math.max(cv.height, up(b))]; cv.width = w; cv.height = h; } };

// ---- without WebGL ----
export function flatLoose() {
  const cv = document.createElement('canvas'), g = cv.getContext('2d'); let pose = '', rough = false;
  return layer(cv, ({ things, cam, w, h, ratio, lengths, bare, part }) => {
    fitted(cv, part[2], part[3]); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, part[2], part[3]); g.save(); g.beginPath(); g.rect(0, 0, part[2], part[3]); g.clip(); g.setTransform(ratio, 0, 0, ratio, -part[0], -part[1]);
    const project = eyeOf(cam, w, h), eye = cam.e, key = JSON.stringify(things.map(t => [t.R, t.p])), fine = key === pose || bare; pose = key; rough = !fine; const far = q => Math.hypot(...q.p.map((v, i) => v - eye[i])), order = [...things].sort((a, b) => far(b) - far(a)), rgb = skin.ji ?? IVORY, near = bare ? [] : beside(things, lengths, cam, w, h, ratio, part);
    if (!bare) { const N = fine ? 9 : 5; g.fillStyle = `rgba(4,1,3,${fine ? .075 : .131})`; for (const t of things) { if (t.p[2] < 0) continue; const { at, faces } = few(t.shape), F = floorUnder(t), P = at.map(v => at3(t, v)); for (let i = 0; i < N; i++) { const Q = P.map(q => project(fallen(q, F, sunAt(i, N, fine ? .34 : .16)))), some = faces.filter(f => facing(Q, f)); g.beginPath(); for (const f of some) { f.forEach((k, j) => g[j ? 'lineTo' : 'moveTo'](Q[k][0], Q[k][1])); g.closePath(); } g.fill(); } } g.globalCompositeOperation = 'destination-out'; for (const t of near) jiSolid(g, JI.kindOf[t.s], t, { project, eye, rgb, fine }); g.globalCompositeOperation = 'source-over'; }
    for (const t of order) { const [what, a, b] = t.shape.split(' '), view = { project, eye, lit: t.lit ?? 0 }; if (what === 'ji') jiSolid(g, a, t, { ...view, rgb, fine }); else { const q = tsumeFaces(a, b, fine), P = q.at.map(v => at3(t, v)), above = t.R[2].reduce((m, v, i) => m + v * (eye[i] - t.p[i]), 0) > -q.half; paintFaces(g, P, above ? [q.ring, q.plate] : [q.plate, q.ring], view); } }
    if (!bare) { g.globalCompositeOperation = 'source-atop'; const behind = cover(order, { project, eye }), keep = (P, Q, f) => f.length > 4 ? !f.some(i => behind(P[i], Q[i])) : !behind([0, 1, 2].map(k => (P[f[0]][k] + P[f[2]][k]) / 2), [0, 1].map(k => (Q[f[0]][k] + Q[f[2]][k]) / 2)); for (const t of near.sort((a, b) => far(b) - far(a))) jiSolid(g, JI.kindOf[t.s], t, { project, eye, rgb, fine, keep }); strings(g, order, { project, behind, lengths, thick: 1.7 * Math.max(.3, Math.min(1, w / 700)) }); } g.restore(); return [0, 0];
  }, { steady: true, rough: () => rough, warm() {} });
}
// Says of a point of the room (and its place on the canvas) whether a face of these things lies between it and the eye.
function cover(things, { project, eye }) {
  const hides = things.flatMap(t => { const { at, faces } = few(t.shape), P = at.map(v => at3(t, v)), Q = P.map(q => project(q)); return faces.filter(f => facing(Q, f)).map(f => { const a = P[f[0]], n = [0, 0, 0]; f.forEach((i, k) => { const u = P[i], v = P[f[(k + 1) % f.length]]; for (let h = 0; h < 3; h++) n[h] += (u[(h + 1) % 3] - v[(h + 1) % 3]) * (u[(h + 2) % 3] + v[(h + 2) % 3]); }); const q = f.map(i => Q[i]), xs = q.map(v => v[0]), ys = q.map(v => v[1]); return { q, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), n, a }; }); });
  return (p, [x, y]) => hides.some(F => { if (x < F.x0 || x > F.x1 || y < F.y0 || y > F.y1) return false; let on = false; for (let i = 0, j = F.q.length - 1; i < F.q.length; j = i++) { const [a, b] = F.q[i], [c, d] = F.q[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) on = !on; } if (!on) return false; const n = F.n, up = n[0] * (F.a[0] - eye[0]) + n[1] * (F.a[1] - eye[1]) + n[2] * (F.a[2] - eye[2]), down = n[0] * (p[0] - eye[0]) + n[1] * (p[1] - eye[1]) + n[2] * (p[2] - eye[2]); return up / down < .999; });
}
// The strings that run over a thing, piece by piece, without those behind it.
function strings(g, things, { project, behind, lengths, thick }) {
  g.strokeStyle = 'rgb(237,222,184)'; g.lineWidth = thick; g.lineCap = 'butt'; g.beginPath(); const done = new Set(); for (const t of things) for (let s = 0; s < NS; s++) { if (done.has(s) || Math.abs(stringAcross(s) - t.p[1]) > .06) continue; done.add(s); let pen = false, last = null; for (let i = 0; i <= 60; i++) { const x = t.p[0] - .075 + i * .0025; if (x < GEOM.headX || x > GEOM.headX + GEOM.total) continue; const p = onString(s, lengths[s], x), q = project(p), free = !behind(p, q); if (free) { if (!pen && last) g.moveTo(last[0], last[1]); if (pen || last) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); } pen = free; last = q; } } g.stroke();
}

// ---- with WebGL ----
// The layer for this browser: flat when the game runs without 3D (a browser that closed twice by itself must not start WebGL again), and when WebGL is missing.
export const createLoose = (flat = false) => { if (!flat) try { const l = glLoose(); if (l) return l; } catch (e) { console.warn('loose things without WebGL:', e.message); } return flatLoose(); };
function glLoose() {
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { antialias: true, alpha: true, stencil: true, premultipliedAlpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' }); if (!gl) return null;
  const program = (v, f, names) => { const P = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(P, h); } names.forEach((n, i) => gl.bindAttribLocation(P, i, n)); gl.linkProgram(P); return P; };
  const P = program(VS, FS, ['x', 'm', 'c']), Q = program(VL, FL, ['x']), U = Object.fromEntries(['mvp', 'R', 'p', 'floor_', 'sun', 'eye', 'dark', 'lit_'].map(n => [n, gl.getUniformLocation(P, n)]));
  const solid = ({ at, dir, col, tri }) => { const d = new Float32Array(at.length * 10); at.forEach((p, i) => { d.set(p, 10 * i); d.set(dir?.[i] ?? [0, 0, 1], 10 * i + 3); d.set(col?.[i] ?? [0, 0, 0, 0], 10 * i + 6); }); const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); [3, 3, 4].forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 40, [0, 12, 24][i]); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, Uint32Array.from(tri), gl.STATIC_DRAW); return { v, n: tri.length }; };
  const grid = (A, B, f) => { const at = [], tri = []; for (let a = 0; a <= A; a++) for (let b = 0; b <= B; b++) { at.push(f(a / A, b / B)); if (a < A && b < B) { const i = a * (B + 1) + b, j = i + B + 1; tri.push(i, i + 1, j + 1, i, j + 1, j); } } return solid({ at, tri }); }, half = x => .125 * TOPY(x);
  const koto = [grid(60, 32, (a, b) => { const x = a * GEOM.length, y = (2 * b - 1) * half(x); return [cutBack(x, y), y, woodTop(x, y) - .0003]; }), ...[-1, 1].map(k => grid(60, 1, (a, b) => { const x = a * GEOM.length, y = k * half(x); return [cutBack(x, y), y, b * woodTop(x, y)]; })), ...ridges().map(([x0, wide]) => grid(40, BAR.length - 1, (a, b) => { const y = wide * (2 * a - 1), [dx, h] = BAR[Math.round(b * (BAR.length - 1))]; return [x0 + dx, y, woodTop(x0, y) + h]; }))];
  const shapes = new Map(), shapeOf = key => { const C = skin.ji ?? IVORY, k = key.startsWith('ji') ? `${key} ${C}` : key; if (!shapes.has(k)) { const [what, a, b] = k.split(' '); if (what === 'few') { const q = few(key.slice(4)); shapes.set(k, solid({ at: q.at, tri: triangles(q) })); } else if (what === 'tsume') shapes.set(k, solid(tsumeShape(a, b))); else { const { at, tri, dir } = jiShape(a); shapes.set(k, solid({ at: at.map(([u, w, x]) => [x, u, w]), dir: dir.map(d => [d[2], d[0], d[1]]), tri, col: at.map(([, w]) => { const t = Math.min(1, Math.max(0, w / .022)), f = .62 + .38 * t * t * (3 - 2 * t); return [C[0] * f, C[1] * f, C[2] * f, 2]; }) })); } } return shapes.get(k); };
  const strips = gl.createBuffer(), lines = gl.createVertexArray(); gl.bindVertexArray(lines); gl.bindBuffer(gl.ARRAY_BUFFER, strips); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); const set = (R, p) => { gl.uniformMatrix3fv(U.R, false, R.flat()); gl.uniform3fv(U.p, p); }, put = q => { gl.bindVertexArray(q.v); gl.drawElements(gl.TRIANGLES, q.n, gl.UNSIGNED_INT, 0); };
  const render = ({ things, cam, w, h, ratio, lengths, bare, part: [x0, y0, W, H] }) => {
      if (gl.isContextLost()) return [0, 0]; fitted(cv, W, H); const full = [w * ratio, h * ratio], m = Float32Array.from(cam.m); for (let i = 0; i < 16; i += 4) { m[i] = cam.m[i] * full[0] / W + cam.m[i + 3] * ((full[0] - 2 * x0) / W - 1); m[i + 1] = cam.m[i + 1] * full[1] / H + cam.m[i + 3] * (1 - (full[1] - 2 * y0) / H); }      // the camera, narrowed to this part
      gl.viewport(0, 0, W, H); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, W, H); gl.colorMask(true, true, true, true); gl.depthMask(true); gl.stencilMask(255); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST); gl.useProgram(P); gl.uniformMatrix4fv(U.mvp, false, m); gl.uniform3fv(U.eye, cam.e); gl.uniform4f(U.floor_, 0, 0, 0, -99);
      if (!bare) {
        gl.colorMask(false, false, false, false); set(EYE3, [0, 0, 0]); koto.forEach(put); for (const t of beside(things, lengths, cam, w, h, ratio, [x0, y0, W, H])) { set(t.R, t.p); put(shapeOf(`few ${t.shape}`)); } gl.colorMask(true, true, true, true);
        // soft shadows on the wood: the thing pressed flat along a few slightly different directions of the light
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.STENCIL_TEST); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-3, -60); const N = 9; gl.uniform1f(U.dark, .075);
        for (const t of things) { gl.uniform4f(U.floor_, ...floorUnder(t)); set(t.R, t.p); for (let i = 0; i < N; i++) { gl.clear(gl.STENCIL_BUFFER_BIT); gl.stencilFunc(gl.EQUAL, 0, 255); gl.uniform3f(U.sun, ...sunAt(i, N)); put(shapeOf(`few ${t.shape}`)); } }
        gl.clear(gl.STENCIL_BUFFER_BIT); gl.uniform4f(U.floor_, 0, 0, 0, -99); gl.disable(gl.POLYGON_OFFSET_FILL); gl.disable(gl.BLEND); gl.depthMask(true); gl.stencilFunc(gl.ALWAYS, 1, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
      }
      for (const t of things) { gl.uniform1f(U.lit_, t.lit ?? 0); set(t.R, t.p); put(shapeOf(t.shape)); } if (bare) return [0, cv.height - H];
      // strings over it
      const out = [], c4 = p => [0, 1, 2, 3].map(r => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]), thick = 1.7 * ratio * Math.max(.3, Math.min(1, w / 700)) / 2; for (const t of things) for (let s = 0; s < NS; s++) { if (Math.abs(stringAcross(s) - t.p[1]) > .06) continue; const ji = GEOM.headX + lengths[s], xs = [...Array.from({ length: 13 }, (_, i) => t.p[0] - .075 + i * .0125), ji].filter(x => x >= GEOM.headX && x <= GEOM.headX + GEOM.total).sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i++) { const a = c4(onString(s, lengths[s], xs[i])), b = c4(onString(s, lengths[s], xs[i + 1])), dx = (b[0] / b[3] - a[0] / a[3]) * W, dy = (b[1] / b[3] - a[1] / a[3]) * H, l = Math.hypot(dx, dy) || 1, ox = -dy / l * thick * 2 / W, oy = dx / l * thick * 2 / H, v = (q, k) => [q[0] + k * ox * q[3], q[1] + k * oy * q[3], q[2], q[3]]; out.push(...v(a, 1), ...v(a, -1), ...v(b, 1), ...v(b, 1), ...v(a, -1), ...v(b, -1)); } }
      gl.useProgram(Q); gl.bindVertexArray(lines); gl.bindBuffer(gl.ARRAY_BUFFER, strips); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.STREAM_DRAW); gl.stencilFunc(gl.EQUAL, 1, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); gl.drawArrays(gl.TRIANGLES, 0, out.length / 4); gl.disable(gl.STENCIL_TEST); return [0, cv.height - H];
  };
  // warm: gets everything ready for a shape, so that its first picture comes at once
  return layer(cv, render, { gone: () => gl.isContextLost(), warm(shape) { if (gl.isContextLost()) return; fitted(cv, 1, 1); gl.viewport(0, 0, 1, 1); gl.useProgram(P); gl.uniformMatrix4fv(U.mvp, false, new Float32Array(16)); set(EYE3, [0, 0, 0]); for (const q of [shape, `few ${shape}`, ...[...new Set(JI.kindOf)].map(k => `few ji ${k}`)]) put(shapeOf(q)); koto.forEach(put); gl.useProgram(Q); gl.bindVertexArray(lines); gl.bindBuffer(gl.ARRAY_BUFFER, strips); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(12), gl.STREAM_DRAW); gl.drawArrays(gl.TRIANGLES, 0, 3); } });
}

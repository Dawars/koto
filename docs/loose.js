// Draws what is loose on the koto, a pick or a bridge that tips over, with WebGL on a canvas of its own. The stage lays it over the koto, so it fits all three ways in which the koto is drawn.
// The koto itself is only measured here (depth), so that it can hide things; strings that run over a loose thing are drawn again on top of it. Light and bridge colours are those of body-view.js.
import { NS, GEOM } from './koto-model.js'; import { JI } from './ji.js'; import { BAR, TOPY, jiShape, onString, seatOf, stringAcross, woodTop } from './body-view.js'; import { tsumeShape } from './tsume.js';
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
  const { x, place } = seatOf(s, L), [y, z] = place(0, 0, true), [y1, z1] = place(1, 0, true), c = y1 - y, n = z1 - z, e = dir * JI.depth / 2, C = Math.cos(lean), S = Math.sin(lean), tilt = v => [v[0], v[1] * c - v[2] * n, v[1] * n + v[2] * c], R = [tilt([C, 0, -dir * S]), tilt([0, 1, 0]), tilt([dir * S, 0, C])], q = mul(R, [e, 0, 0]); return { R, p: [x + e - q[0], y - q[1], z - q[2] + .0004] };
}
export function createLoose() {
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl2', { antialias: true, alpha: true, stencil: true, premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!gl) return null;
  const program = (v, f, names) => { const P = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(P, h); } names.forEach((n, i) => gl.bindAttribLocation(P, i, n)); gl.linkProgram(P); return P; };
  const P = program(VS, FS, ['x', 'm', 'c']), Q = program(VL, FL, ['x']), U = Object.fromEntries(['mvp', 'R', 'p', 'floor_', 'sun', 'eye', 'dark', 'lit_'].map(n => [n, gl.getUniformLocation(P, n)]));
  const solid = ({ at, dir, col, tri }) => { const d = new Float32Array(at.length * 10); at.forEach((p, i) => { d.set(p, 10 * i); d.set(dir?.[i] ?? [0, 0, 1], 10 * i + 3); d.set(col?.[i] ?? [0, 0, 0, 0], 10 * i + 6); }); const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); [3, 3, 4].forEach((n, i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 40, [0, 12, 24][i]); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, Uint32Array.from(tri), gl.STATIC_DRAW); return { v, n: tri.length }; };
  const grid = (A, B, f) => { const at = [], tri = []; for (let a = 0; a <= A; a++) for (let b = 0; b <= B; b++) { at.push(f(a / A, b / B)); if (a < A && b < B) { const i = a * (B + 1) + b, j = i + B + 1; tri.push(i, i + 1, j + 1, i, j + 1, j); } } return solid({ at, tri }); }, half = x => .125 * TOPY(x);
  const koto = [grid(60, 32, (a, b) => { const x = a * GEOM.length, y = (2 * b - 1) * half(x); return [x, y, woodTop(x, y) - .0003]; }), ...[-1, 1].map(k => grid(60, 1, (a, b) => { const x = a * GEOM.length, y = k * half(x); return [x, y, b * woodTop(x, y)]; })), ...[GEOM.headX, GEOM.headX + GEOM.total].map(x0 => grid(40, BAR.length - 1, (a, b) => { const y = -.112 + .224 * a, [dx, h] = BAR[Math.round(b * (BAR.length - 1))]; return [x0 + dx, y, woodTop(x0, y) + h]; }))];
  const shapes = new Map(), shapeOf = k => { if (!shapes.has(k)) { const [what, a, b] = k.split(' '); if (what === 'tsume') shapes.set(k, solid(tsumeShape(a, b))); else { const { at, tri, dir } = jiShape(a); shapes.set(k, solid({ at: at.map(([u, w, x]) => [x, u, w]), dir: dir.map(d => [d[2], d[0], d[1]]), tri, col: at.map(([, w]) => { const t = Math.min(1, Math.max(0, w / .022)), f = .62 + .38 * t * t * (3 - 2 * t); return [.86 * f, .82 * f, .73 * f, 2]; }) })); } } return shapes.get(k); };
  const strips = gl.createBuffer(), lines = gl.createVertexArray(); gl.bindVertexArray(lines); gl.bindBuffer(gl.ARRAY_BUFFER, strips); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0); let was = ''; const set = (R, p) => { gl.uniformMatrix3fv(U.R, false, R.flat()); gl.uniform3fv(U.p, p); }, put = q => { gl.bindVertexArray(q.v); gl.drawElements(gl.TRIANGLES, q.n, gl.UNSIGNED_INT, 0); };
  return {
    cv, get lost() { return gl.isContextLost(); },
    // things: [{ shape: 'tsume thumb square' | 'ji middle', R, p, lit }]; cam: { e, m } as in body-view.js; bare: no koto below, only the things. size: in points, ratio: pixels per point
    draw({ things, cam, w, h, ratio, lengths, bare = false }) {
      const W = Math.round(w * ratio), H = Math.round(h * ratio), key = JSON.stringify([things, Array.from(cam.m), W, H, lengths ? [...lengths] : 0]); if (key === was || gl.isContextLost()) return cv; was = key; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      gl.viewport(0, 0, W, H); gl.colorMask(true, true, true, true); gl.depthMask(true); gl.stencilMask(255); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.STENCIL_TEST); gl.useProgram(P); gl.uniformMatrix4fv(U.mvp, false, cam.m); gl.uniform3fv(U.eye, cam.e); gl.uniform4f(U.floor_, 0, 0, 0, -99);
      if (!bare) {
        gl.colorMask(false, false, false, false); set(EYE3, [0, 0, 0]); koto.forEach(put); for (let s = 0; s < NS; s++) { const t = things.find(q => q.s === s); if (t) continue; const { R, p } = jiPose(s, lengths[s], 0, 1); set(R, p); put(shapeOf(`ji ${JI.kindOf[s]}`)); } gl.colorMask(true, true, true, true);
        // soft shadows on the wood: the thing pressed flat along a few slightly different directions of the light
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.STENCIL_TEST); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-3, -60); const N = 9; gl.uniform1f(U.dark, .075);
        for (const t of things) { const x = t.p[0], y = Math.max(-.118, Math.min(.118, t.p[1])), g = (woodTop(x, y + .001) - woodTop(x, y - .001)) / .002, e = Math.hypot(1, g), z = woodTop(x, y) + .0007; gl.uniform4f(U.floor_, 0, -g / e, 1 / e, -(-g * y + z) / e); set(t.R, t.p); for (let i = 0; i < N; i++) { gl.clear(gl.STENCIL_BUFFER_BIT); gl.stencilFunc(gl.EQUAL, 0, 255); const a = i * 2.4, r = .34 * Math.sqrt(i / N); gl.uniform3f(U.sun, -.45 + r * Math.cos(a), .35 + r * Math.sin(a), .95); put(shapeOf(t.shape)); } }
        gl.clear(gl.STENCIL_BUFFER_BIT); gl.uniform4f(U.floor_, 0, 0, 0, -99); gl.disable(gl.POLYGON_OFFSET_FILL); gl.disable(gl.BLEND); gl.depthMask(true); gl.stencilFunc(gl.ALWAYS, 1, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE);
      }
      for (const t of things) { gl.uniform1f(U.lit_, t.lit ?? 0); set(t.R, t.p); put(shapeOf(t.shape)); } if (bare) return cv;
      // strings over it
      const m = cam.m, out = [], c4 = p => [0, 1, 2, 3].map(r => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]), thick = 1.7 * ratio * Math.max(.3, Math.min(1, w / 700)) / 2; for (const t of things) for (let s = 0; s < NS; s++) { if (Math.abs(stringAcross(s) - t.p[1]) > .06) continue; const ji = GEOM.headX + lengths[s], xs = [...Array.from({ length: 13 }, (_, i) => t.p[0] - .075 + i * .0125), ji].filter(x => x >= GEOM.headX && x <= GEOM.headX + GEOM.total).sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i++) { const a = c4(onString(s, lengths[s], xs[i])), b = c4(onString(s, lengths[s], xs[i + 1])), dx = (b[0] / b[3] - a[0] / a[3]) * W, dy = (b[1] / b[3] - a[1] / a[3]) * H, l = Math.hypot(dx, dy) || 1, ox = -dy / l * thick * 2 / W, oy = dx / l * thick * 2 / H, v = (q, k) => [q[0] + k * ox * q[3], q[1] + k * oy * q[3], q[2], q[3]]; out.push(...v(a, 1), ...v(a, -1), ...v(b, 1), ...v(b, 1), ...v(a, -1), ...v(b, -1)); } }
      gl.useProgram(Q); gl.bindVertexArray(lines); gl.bindBuffer(gl.ARRAY_BUFFER, strips); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.STREAM_DRAW); gl.stencilFunc(gl.EQUAL, 1, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); gl.drawArrays(gl.TRIANGLES, 0, out.length / 4); gl.disable(gl.STENCIL_TEST); return cv;
    },
  };
}

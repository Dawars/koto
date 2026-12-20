// The koto as a still picture, drawn once with WebGL whenever the camera, a bridge or its look changes: for browsers without WebGPU and for those too slow for the live vibration.
// The same shapes, wood, light and picture as in body-view.js (its WGSL "solid" and "grain" in GLSL; change both together). Strings and glow are drawn on top by game-stage.js.
import { NS, GEOM } from './koto-model.js'; import { JI } from './ji.js'; import { ART, IVORY } from './skins.js'; import { seatOf, woodTop, jiShape, BAR, TOPY } from './body-view.js';
const VS = `#version 300 es
in vec3 x; in vec3 m; in float kind; uniform vec4 skin[4]; uniform mat4 mvp; uniform vec4 q; out vec3 w; out vec3 n; out vec4 r; out vec3 c;
void main() { w = x; n = m; r = vec4(x, kind == 0. ? 1. : 0.); c = vec3(.105, .045, .026);
  if (kind == 2.) { float k = 1. / sqrt(1. + q.w * q.w), s = q.w * k; w = vec3(q.x + x.x, q.y + x.y * k - x.z * s, q.z + x.y * s + x.z * k); n = vec3(m.x, m.y * k - m.z * s, m.y * s + m.z * k); c = skin[3].xyz * (.62 + .38 * smoothstep(0., .022, x.z)); }
  vec4 p = mvp * vec4(w, 1.); gl_Position = vec4(p.xy, 2. * p.z - p.w, p.w); }`;
const FS = `#version 300 es
precision highp float; in vec3 w; in vec3 n; in vec4 r; in vec3 c; uniform vec3 eye; uniform vec4 skin[4]; uniform sampler2D art; out vec4 o;
float rnd(vec2 p) { vec2 q = fract(p * vec2(.1031, .1130) + .07); vec2 s = q + dot(q, q.yx + 33.33); return fract((s.x + s.y) * s.x); }
float soft(vec2 p) { vec2 i = floor(p), f = p - i, u = f * f * (3. - 2. * f); return mix(mix(rnd(i), rnd(i + vec2(1., 0.)), u.x), mix(rnd(i + vec2(0., 1.)), rnd(i + vec2(1., 1.)), u.x), u.y); }
float grain(vec3 p) {
  if (skin[0].w == 2.) { vec2 a = p.xy * vec2(9., 21.) + vec2(3., 40.); float k = 15. * soft(a + 1.3 * vec2(soft(a * 1.7 + 9.), soft(a * 1.7 + 31.))) + 2.2 * soft(a * 3.), w = fwidth(k), f = fract(k); return 1.06 - .40 * mix(max(exp(-5. * f), smoothstep(1. - max(1.5 * w, .12), 1., f)), .24, smoothstep(.4, .9, w)) + .22 * (soft(a * .7 + 70.) - .5); }
  bool flat_ = skin[0].w == 0.; vec2 pith = flat_ ? vec2(.012 + .020 * (soft(vec2(p.x * 1.5, 9.5)) - .5), -.015 + .020 * (soft(vec2(p.x * 1.9, 21.5)) - .5)) : vec2(0., -.9);
  float r = (flat_ ? length(p.yz - pith) + .012 * p.x : p.y * 1.02 + .12 * p.z + .004 * soft(vec2(p.x * 1.3, 7.))) + .0011 * (soft(vec2(p.x * 4., p.y * 26. + 50.)) - .5), k = r / .0052 + 1.2 * soft(vec2(r * 60., 4.5));
  float w = fwidth(k), f = fract(k), thin = max(exp(-7. * f), smoothstep(1. - max(1.5 * w, .10), 1., f)), ring = mix(thin, .2, smoothstep(.4, .9, w));
  float q = (p.y * .9 + p.z * .7) * 700., seen = 1. - smoothstep(.35, 1., fwidth(q)), fibre = (soft(vec2(p.x * 7., q)) - .5) * seen;
  return 1.08 - .46 * ring + .13 * fibre + .20 * (soft(vec2(p.x * 2.2, p.y * 9. + 80.)) - .5); }
float flakes(vec2 p, float turn, float size, float off, float few) { vec2 q = vec2(p.x * cos(turn) - p.y * sin(turn), p.x * sin(turn) + p.y * cos(turn)) * size + off, i = floor(q), a = vec2(rnd(i + 57.), rnd(i.yx + 113.)); float r = .07 + .17 * a.x * a.y, w = length(fwidth(q)) * .5 + .02; return step(few, rnd(i.yx * 1.37 + 7.)) * (1. - smoothstep(r - w, r + w, length(q - i - .25 - .5 * a))) * (.4 + .6 * a.y); }
float dust(vec3 p) { vec2 s = vec2(p.x, p.y + p.z); float few = .86 - .42 * soft(s * vec2(7., 16.) + 30.); return max(flakes(s, .5, 330., 10., few), max(flakes(s, 1.3, 450., 250., few), flakes(s, 2.2, 560., 900., few))); }
void main() {
  bool round_ = dot(n, n) > .01; vec3 a = round_ ? normalize(n) : normalize(cross(dFdx(w), dFdy(w))), v = normalize(eye - w); if (dot(a, v) < 0.) a = -a; if (r.w > .5 && a.z > .6) a = normalize(vec3(0., 4.6 * r.y, 1.));
  vec3 sun = normalize(vec3(-.45, .35, .85)); float l = .34 + .75 * max(dot(a, sun), 0.) + .25 * pow(max(dot(a, v), 0.), 3.), lit = round_ ? mix(l, 1.05, .4) : l, shine = pow(max(dot(a, normalize(sun + v)), 0.), 36.) * (round_ ? skin[3].w : skin[1].y * r.w), figure = mix(1., max(1. + (grain(r.xyz) - 1.) * skin[1].x, .2), r.w);
  vec2 at = vec2((skin[2].y - r.x) / (skin[2].y - skin[2].x), .5 + .5 * r.y / skin[2].z), edge = fwidth(at) + .004, inside = smoothstep(vec2(0.), edge, at) * smoothstep(vec2(0.), edge, 1. - at);
  vec4 pic = texture(art, at) * inside.x * inside.y * step(.03, r.z) * step(.5, abs(a.z)) * r.w * skin[1].z; vec3 own = mix(mix(c, skin[0].xyz, r.w) * figure, vec3(.72, .44, .12), dust(r.xyz) * skin[1].w * r.w) * (1. - pic.a) + pic.rgb * mix(1., figure, .2);
  o = vec4(pow(own * lit + shine, vec3(1. / 2.2)), 1.); }`;
export function stillView(root, { camera }) {
  root.innerHTML = '<div class="vib-stage"><canvas></canvas></div>'; root.classList.add('bare'); const cv = root.querySelector('canvas'), gl = cv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, powerPreference: 'low-power' }); if (!gl) { root.replaceChildren(); return null; }
  const P = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); gl.attachShader(P, h); } ['x', 'm', 'kind'].forEach((n, i) => gl.bindAttribLocation(P, i, n)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { console.warn('still koto:', gl.getProgramInfoLog(P), gl.getShaderInfoLog(gl.getAttachedShaders(P)[1])); root.replaceChildren(); return null; }
  gl.useProgram(P); const U = Object.fromEntries(['mvp', 'q', 'eye', 'skin', 'art'].map(n => [n, gl.getUniformLocation(P, n)]));
  const solid = (at, dir, idx, kind) => { const d = new Float32Array(at.length * 7); at.forEach((p, i) => { d.set(p, 7 * i); if (dir) d.set(dir[i], 7 * i + 3); d[7 * i + 6] = kind; }); const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); [[0, 3, 0], [1, 3, 12], [2, 1, 24]].forEach(([i, n, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, o); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, Uint32Array.from(idx), gl.STATIC_DRAW); return { v, n: idx.length }; };
  const grid = (A, B, f) => { const at = [], idx = []; for (let a = 0; a <= A; a++) for (let b = 0; b <= B; b++) { at.push(f(a / A, b / B)); if (a < A && b < B) { const i = a * (B + 1) + b, j = i + B + 1; idx.push(i, i + 1, j + 1, i, j + 1, j); } } return [at, idx]; }, half = x => .125 * TOPY(x), len = GEOM.length;
  const top = grid(60, 40, (a, b) => { const x = a * len, y = (2 * b - 1) * half(x); return [x, y, woodTop(x, y)]; }), side = grid(60, 1, (a, b) => { const x = a * len, y = half(x), low = .025 * (1 - (2 * a - 1) ** 2); return [x, y, low + b * (woodTop(x, y) - low)]; })      /* the bottom of a koto is arched */, parts = [solid(top[0], null, top[1], 0), solid(side[0], null, side[1], 0)];
  for (const x0 of [GEOM.headX, GEOM.headX + GEOM.total]) { const [at, idx] = grid(40, BAR.length - 1, (a, b) => { const y = -.112 + .224 * a, [dx, h] = BAR[Math.round(b * (BAR.length - 1))]; return [x0 + dx, y, woodTop(x0, y) + h]; }), e = 40 * BAR.length; for (let i = 1; i + 1 < BAR.length; i++) idx.push(0, i, i + 1, e, e + i, e + i + 1); parts.push(solid(at, null, idx, 1)); }
  const kinds = Object.fromEntries([...new Set(JI.kindOf)].map(k => { const { at, tri, dir } = jiShape(k); return [k, solid(at.map(([u, w, b]) => [b, u, w]), dir.map(d => [d[2], d[0], d[1]]), tri, 2)]; })), seats = new Float32Array(4 * NS), was = new Float32Array(16), S = new Float32Array(16), tex = gl.createTexture(); let dirty = true;
  gl.enable(gl.DEPTH_TEST); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); cv.addEventListener('webglcontextlost', () => { me.lost = true; });
  const me = {
    lost: false, wake() { dirty = true; },
    lengths(L) { L.forEach((l, s) => { const { x, place } = seatOf(s, l), [y, z] = place(0, 0), [y1, z1] = place(1, 0); seats.set([x, y, z, (z1 - z) / (y1 - y)], 4 * s); }); dirty = true; },
    skin({ kind = 0, rgb, grain = 1, shine = .04, dust = 0, ji = IVORY }, art) { S.set([...rgb, kind, grain, shine, art ? 1 : 0, dust, ...ART.x, ART.y, 0, ...ji]); if (art) { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE, art); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const d of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, d, gl.CLAMP_TO_EDGE); } dirty = true; },
    frame(W, H, ratio) {                                                         // true when it drew
      const w = Math.round(W * ratio), h = Math.round(H * ratio), { e, m } = camera(W, H); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; dirty = true; } for (let i = 0; i < 16 && !dirty; i++) dirty = Math.abs(m[i] - was[i]) > 1e-6; if (!dirty || me.lost) return false; dirty = false; was.set(m);
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(U.mvp, false, m); gl.uniform3fv(U.eye, e); gl.uniform4fv(U.skin, S); const draw = p => { gl.bindVertexArray(p.v); gl.drawElements(gl.TRIANGLES, p.n, gl.UNSIGNED_INT, 0); };
      for (let s = 0; s < NS; s++) { gl.uniform4fv(U.q, seats.subarray(4 * s, 4 * s + 4)); draw(kinds[JI.kindOf[s]]); } for (const p of [...parts].reverse()) draw(p); return true;
    },
  }; return me;
}

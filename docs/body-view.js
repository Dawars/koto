// Live 3D view of the vibrating koto. The audio thread sends bursts of its real movement, body-worker.js sorts them by frequency; here every frequency is slowed down
// to a speed the eye can follow and made larger, each range by its own amount. Shapes come from body_fem/export_motion.py.
import { binary } from './binary.js'; import { BRICK, PANEL, bricks } from './body-inside.js';
import { NS, GEOM, inharmonicity, jiStand, stringY } from './koto-model.js'; import { JI } from './ji.js'; import { ART, IVORY } from './skins.js'; import { jiCurve } from './ji-shape.js'; import { WAVE } from './koto-engine.js'; import { COAT, CLOTH, sway } from './lacquer.js';

export const RANGES = [[75, 200, '#d03b3b'], [200, 450, '#c98500'], [450, 1000, '#0f9a8a'], [1000, 2200, '#3f7fe8'], [2200, 5001, '#d55181']];   // colours checked for colour blindness, neighbour against neighbour
// A string lies still in the groove and swings from the edge of its bridge on, on both sides: the first piece of each curve goes from the middle of the bridge to its edge.
const HALF = JI.depth / 2, beyond = j => Math.max(0, j - 1) / (SEG - 1);
const NB = RANGES.length, NW = 4 * NS, NH = WAVE / 2 - 8, SEG = 48, PTS = SEG + 1, TAU = 2 * Math.PI, TILES = 1 + NB;
const REACH = [.034, .028, .021, .015, .011], SWING = .034;                     // metres on screen at exaggeration 1: short patterns get smaller bumps, so they stay readable
const slow = f => 0.75 * (Math.max(40, f) / 85) ** 0.25;                        // shown cycles per second: higher tones still move faster, but only a little
const rgb = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2), short = v => { if (!(v > 0)) return '–'; const e = 10 ** (Math.floor(Math.log10(v)) - 1); v = Math.round(v / e) * e; return v >= 1e6 ? `${+(v / 1e6).toPrecision(2)} million` : Math.round(v).toLocaleString('en'); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
export const TOPY = x => x < 1.1 ? .935 + .065 * x / 1.1 : 1 - .035 * (x - 1.1) / .72;
function topZ(x, y) { const u = 2 * x / 1.82 - 1, H = .085 - .023 * u * u, v = Math.min(1, Math.abs(8 * y / TOPY(x))), hs = .045 * H / .085; return hs + (H - hs) * (1 - v * v) + .025 * (1 - u * u); }   // same surface as koto_fem.py

const shader = (wood, thick, rigid, tints) => `
struct Tile { mvp: mat4x4f, eye: vec4f, on: array<vec4f, 2>, tint: vec4f, px: vec4f };   // on: which ranges count in this picture; tint: string colour; px: 2/width, 2/height, tile, pixel ratio
@group(0) @binding(0) var<uniform> t: Tile;
@group(0) @binding(1) var<storage, read> D: array<vec4f>;                      // range x point: movement, size of the swing 0..1
@group(0) @binding(2) var<storage, read> S: array<vec4f>;                      // string points: place, closeness to the bridge
@group(0) @binding(3) var<storage, read> N: array<vec4u>;                      // per string: foot, foot, right end, left end
@group(0) @binding(4) var<storage, read> A: array<vec4f>;                      // per string and side: brightness
@group(0) @binding(5) var<uniform> skin: array<vec4f, 7>;                     // wood colour, cut; grain, shine, picture 0/1, gold dust; where the picture lies: x from, x to, half width, how far from the right end it is cloth, or 0; bridge colour, shine; string colour; colour of the sky in the polish, how polished; colour of the sun or the moon in it
@group(0) @binding(6) var art: texture_2d<f32>;
@group(0) @binding(7) var smooth_: sampler;
const COL = array<vec3f, ${NB}>(${tints.map(c => `vec3f(${rgb(c).map(v => v.toFixed(4)).join()})`).join()});
const M = ${NB}u;
fn on(b: u32) -> f32 { return t.on[b / 4u][b % 4u]; }
fn pts() -> u32 { return arrayLength(&D) / M; }
fn shift(v: u32) -> vec3f { var d = vec3f(); ${rigid ? '' : 'for (var b = 0u; b < M; b++) { d += D[b * pts() + v].xyz * on(b); } '}return d; }
fn glow(v: u32) -> vec4f { var c = vec3f(); var w = 0.; for (var b = 0u; b < M; b++) { let g = D[b * pts() + v].w * on(b); let h = g * g * g; let q = h * h; c += COL[b] * q; w += q; } return vec4f(1.25 * c / max(w, 1e-7), 1. - exp(-2.6 * pow(w, .1667) * smoothstep(0., .12, pow(w, .1667)))); }   // the range that moves this spot most sets the colour
const STAND = array<vec2f, ${NS}>(${Array.from({ length: NS }, (_, s) => `vec2f(${jiStand(s).map(v => v.toFixed(5))})`).join()});
fn rock(s: u32, u: f32, w: f32) -> vec3f { let a = shift(N[s].x); let b = shift(N[s].y); let D = STAND[s].x; return mix(b, a, u / D + .5) - vec3f(0., w / D * (a.z - b.z), 0.); }   // a stiff bridge on two moving feet: u across, w up
fn perch(s: u32) -> vec3f { return rock(s, 0., STAND[s].y); }
struct O { @builtin(position) p: vec4f, @location(0) w: vec3f, @location(1) c: vec3f, @location(2) g: vec4f, @location(3) r: vec4f, @location(4) n: vec3f };
@vertex fn body(@location(0) x: vec3f, @builtin(vertex_index) v: u32) -> O { var o: O; o.w = x + shift(v); o.p = t.mvp * vec4f(o.w, 1.); o.c = vec3f(${wood}); o.g = ${rigid ? 'vec4f(0.)' : 'glow(v)'}; o.r = vec4f(x, 1.); return o; }
// One bridge shape drawn once per string. x: along the koto, across and up the shape; q: where it stands and the slope of the wood there.
fn bridge(x: vec3f, m: vec3f, q: vec4f, s: u32) -> O {
  var o: O; let c = 1. / sqrt(1. + q.w * q.w); let n = q.w * c; o.w = vec3f(q.x + x.x, q.y + x.y * c - x.z * n, q.z + x.y * n + x.z * c) + rock(s, x.y, x.z); o.p = t.mvp * vec4f(o.w, 1.);
  o.n = vec3f(m.x, m.y * c - m.z * n, m.y * n + m.z * c); o.c = skin[3].xyz * (.62 + .38 * smoothstep(0., .022, x.z)); o.g = vec4f(0.); o.r = vec4f(0.); return o; }
@vertex fn ji(@location(0) x: vec3f, @location(1) m: vec3f, @location(2) q: vec4f, @location(3) s: u32) -> O { return bridge(x, m, q, s); }
${rigid ? `// A polished coat mirrors the bridges: the same shape upside down under the wood, drawn only where wood covers it, and fainter the further it is from its foot.
@vertex fn twin(@location(0) x: vec3f, @location(1) m: vec3f, @location(2) q: vec4f, @location(3) s: u32) -> O { var o = bridge(x * vec3f(1., 1., -1.), m * vec3f(1., 1., -1.), q, s); o.c = skin[3].xyz; o.g = vec4f(x.z); return o; }
@fragment fn ghost(i: O) -> @location(0) vec4f { let n = normalize(i.n); let l = .45 + .55 * max(dot(n, normalize(vec3f(-.45, .35, -.6))), 0.); return vec4f(pow(i.c * l, vec3f(1. / 2.2)) * .30 * exp(-i.g.x * 26.) * skin[5].w, 0.); }` : ''}
@vertex fn part(@location(0) x: vec3f, @location(1) m: vec2u) -> O {          // the two end bridges
  var o: O; let s = m.x; let u = f32(m.y >> 3u) / 255.; var d: vec3f; if ((m.y & 7u) == 3u) { d = mix(shift(N[s].z), shift(N[min(s + 1u, 12u)].z), u); } else { d = mix(shift(N[s].w), shift(N[min(s + 1u, 12u)].w), u); }
  o.w = x + d; o.p = t.mvp * vec4f(o.w, 1.); o.c = vec3f(.105, .045, .026); o.g = vec4f(0.); o.r = vec4f(0.); return o; }
// Paulownia grain. The body is cut from a log whose growth rings are slightly tapering, wavy cylinders round a pith below the koto: the cut itself then draws long arches along the middle and close lines at the sides. Each ring starts with a dark band of wide pores.
fn rnd(p: vec2f) -> f32 { let q = fract(p * vec2f(.1031, .1130) + .07); let s = q + dot(q, q.yx + 33.33); return fract((s.x + s.y) * s.x); }
fn soft(p: vec2f) -> f32 { let i = floor(p); let f = p - i; let u = f * f * (3. - 2. * f); return mix(mix(rnd(i), rnd(i + vec2f(1., 0.)), u.x), mix(rnd(i + vec2f(0., 1.)), rnd(i + vec2f(1., 1.)), u.x), u.y); }
fn grain(p: vec3f) -> f32 {
  if (skin[0].w == 2.) { let a = p.xy * vec2f(9., 21.) + vec2f(3., 40.); let k = 15. * soft(a + 1.3 * vec2f(soft(a * 1.7 + 9.), soft(a * 1.7 + 31.))) + 2.2 * soft(a * 3.); let w = fwidth(k); let f = fract(k); return 1.06 - .40 * mix(max(exp(-5. * f), smoothstep(1. - max(1.5 * w, .12), 1., f)), .24, smoothstep(.4, .9, w)) + .22 * (soft(a * .7 + 70.) - .5); }      // contours of a wavy field: the figure of a burl
  let pith = select(vec2f(0., -.9), vec2f(.012 + .020 * (soft(vec2f(p.x * 1.5, 9.5)) - .5), -.015 + .020 * (soft(vec2f(p.x * 1.9, 21.5)) - .5)), skin[0].w == 0.);      // straight grain: the pith is far to the side, so the rings cross the board upright
  let r = select(p.y * 1.02 + .12 * p.z + .004 * soft(vec2f(p.x * 1.3, 7.)), length(p.yz - pith) + .012 * p.x, skin[0].w == 0.) + .0011 * (soft(vec2f(p.x * 4., p.y * 26. + 50.)) - .5); let k = r / .0052 + 1.2 * soft(vec2f(r * 60., 4.5));
  let w = fwidth(k); let f = fract(k); let thin = max(exp(-7. * f), smoothstep(1. - max(1.5 * w, .10), 1., f)); let ring = mix(thin, .2, smoothstep(.4, .9, w));
  let q = (p.y * .9 + p.z * .7) * 700.; let seen = 1. - smoothstep(.35, 1., fwidth(q)); let fibre = (soft(vec2f(p.x * 7., q)) - .5) * seen;
  return 1.08 - .46 * ring + .13 * fibre + .20 * (soft(vec2f(p.x * 2.2, p.y * 9. + 80.)) - .5); }
// Gold flakes strewn into the lacquer (nashiji): one flake in some of the cells of a fine grid, each with its own size, place and brightness; three grids, turned against each other, so that no rows show. Denser in soft clouds.
${COAT}${CLOTH}
${rigid ? 'struct Two { @location(0) c: vec4f, @location(1) k: vec2f };      // k: how strongly a glow shows here, and whether this is wood at all\n@fragment fn solid(i: O) -> Two {' : '@fragment fn solid(i: O) -> @location(0) vec4f {'}
  let flat_ = cross(dpdx(i.w), dpdy(i.w)); let round = dot(i.n, i.n) > .01; var n = normalize(select(flat_, i.n, round)); let v = normalize(t.eye.xyz - i.w); if (dot(n, v) < 0.) { n = -n; }${rigid ? ' if (i.r.w > .5 && n.z > .6) { n = normalize(vec3f(0., 4.6 * i.r.y, 1.)); }      // the still koto: the true arch instead of flat tiles' : ''}
  let sun = normalize(vec3f(-.45, .35, .85)); let l = .34 + .75 * max(dot(n, sun), 0.) + .25 * pow(max(dot(n, v), 0.), 3.); let lit = select(l, mix(l, 1.05, .4), round); let shine = pow(max(dot(n, normalize(sun + v)), 0.), 36.) * select(skin[1].y * i.r.w, skin[3].w, round);
  let figure = mix(1., max(1. + (grain(i.r.xyz) - 1.) * skin[1].x, .2), i.r.w);
  let at = vec2f((skin[2].y - i.r.x) / (skin[2].y - skin[2].x), .5 + .5 * i.r.y / skin[2].z); let inside = smoothstep(0., fwidth(at.x) + .004, at.x);
  var raw = mix(i.c, skin[0].xyz, i.r.w) * figure; if (skin[5].w > 0. && skin[1].w > 0.) { raw = mix(raw, gilt(raw, i.r.xyz, strewn(i.r.xyz), l), skin[1].w * i.r.w); }
  let pic = textureSample(art, smooth_, at) * inside * i.r.w * skin[1].z; let own = raw * (1. - pic.a) + pic.rgb * mix(1., figure, .2);                                  // the colours are light on the wood, so the grain stays visible in them
  ${rigid ? 'var seen = own * lit + shine; if (skin[5].w > 0.) { seen = own * lit * (1. - bounce(i.r.xyz, n, v, skin[5].w * i.r.w).z) + shine * (1. - i.r.w); } let woven = cloth(i.r.xyz, n, v, sun); let sewn = pic.a * step(i.r.x + 1e-5, skin[2].w); seen = mix(seen, pic.rgb * (woven.x + woven.y) + .04 * woven.y, sewn); return Two(vec4f(pow(seen, vec3f(1. / 2.2)), 1.), vec2f((.16 + .62 * l) * figure / 1.4, 1.) * i.r.w * (1. - .7 * sewn)); }' : 'let a = i.g.w * t.tint.w; let c = own * lit * (1. - .45 * a) + i.g.xyz * a * (.16 + .62 * l) * figure + shine; return vec4f(pow(c, vec3f(1. / 2.2)), 1.); }'}
struct L { @builtin(position) p: vec4f, @location(0) c: vec4f, @location(1) @interpolate(linear) e: f32, @location(2) @interpolate(flat) h: f32 };
fn place(k: u32, s: u32, side: u32) -> vec4f { let q = S[k]; let end = select(shift(N[s].z), shift(N[s].w), side == 1u); return vec4f(q.xyz + mix(end, perch(s), q.w), 1.); }
fn ribbon(v: u32, inst: u32, kind: u32, width: f32) -> L {
  var o: L; let q = v % 6u; let end = u32(q == 1u || q == 2u || q == 4u); let up = f32(q == 2u || q == 4u || q == 5u) * 2. - 1.; let s = inst / 2u; let side = inst % 2u;
  let base = (u32(t.px.z) * 3u + kind) * ${2 * NS * PTS}u + inst * ${PTS}u + v / 6u; let a = t.mvp * place(base, s, side); let b = t.mvp * place(base + 1u, s, side);
  let dir = normalize((b.xy / b.w - a.xy / a.w) / t.px.xy + vec2f(1e-6, 0.)); let c = select(a, b, end == 1u); o.h = width * t.px.w * .5; let out = o.h + ${rigid ? '1.' : '0.'}; o.p = c + vec4f(vec2f(-dir.y, dir.x) * up * out * t.px.xy * c.w, 0., 0.); o.e = up * out; o.p.z -= .0004 * c.w; return o; }
@vertex fn cord(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> L { let a = A[i].x * f32(min(v / 6u, 1u)); var o = ribbon(v, i, 0u, ${thick} + 1.5 * a); o.c = vec4f(mix(skin[4].xyz, t.tint.xyz, a), 1.); return o; }
@vertex fn half(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> L { let k = i / ${2 * NS}u; let j = i % ${2 * NS}u; var o = ribbon(v, j, k + 1u, 2.2); o.c = vec4f(select(vec3f(1., .72, .25), vec3f(.45, .78, 1.), k == 1u), .95 * smoothstep(.15, .5, A[j].x)); return o; }
@fragment fn line(i: L) -> @location(0) vec4f { return vec4f(i.c.xyz * i.c.w, i.c.w); }
${rigid ? `// The game's koto stands still, so it is drawn once, carefully, and kept. A picture is then: the kept koto, the glow on its wood, and the strings with soft edges.
@group(1) @binding(0) var base: texture_2d<f32>;
@group(1) @binding(1) var keen: texture_2d<f32>;
@group(1) @binding(2) var deep: texture_depth_2d;
@group(1) @binding(3) var nearer: sampler_comparison;
// With a polish two more pictures are kept: what each spot mirrors, and how its gold flake leans. From these the light of the moment is worked out, without drawing the koto again.
struct Facts { @location(0) m: vec4f, @location(1) f: vec4f };      // m: sideways, up, how much, place along the koto; f: lean x, y, how much gold, place across
@fragment fn facts(i: O) -> Facts {
  var n = normalize(cross(dpdx(i.w), dpdy(i.w))); let v = normalize(t.eye.xyz - i.w); if (dot(n, v) < 0.) { n = -n; } let top = step(.6, n.z); if (n.z > .6) { n = normalize(vec3f(0., 4.6 * i.r.y, 1.)); } let o = strewn(i.r.xyz);
  let at = vec2f((skin[2].y - i.r.x) / (skin[2].y - skin[2].x), .5 + .5 * i.r.y / skin[2].z); let pic = textureSample(art, smooth_, at).a * step(0., at.x) * skin[1].z;
  return Facts(vec4f(bounce(i.r.xyz, n, v, skin[5].w * (1. - pic * step(i.r.x + 1e-5, skin[2].w))), i.r.x), vec4f(.5 + .7 * lean(o, n, v, normalize(vec3f(-.45, .35, .85))), o.z * skin[1].w * (1. - pic) * (.3 + .7 * top), .5 + 4. * i.r.y)); }
@fragment fn none() -> Facts { return Facts(vec4f(0.), vec4f(0.)); }
struct Air { way: vec4f, more: vec4f, ring: array<vec4f, 4> };      // way: where the light has swayed to, and what that does to the flakes; more: seconds, pixels per point; ring: how strongly each string sounds
@group(1) @binding(4) var mirror: texture_2d<f32>;
@group(1) @binding(5) var leaf: texture_2d<f32>;
@group(1) @binding(6) var<uniform> air: Air;
fn ringing(y: f32) -> f32 { let s = clamp((y - .5) / 4. / ${(stringAcross(1) - stringAcross(0)).toFixed(5)} - ${(stringAcross(0) / (stringAcross(1) - stringAcross(0))).toFixed(4)}, 0., 11.999); let i = u32(s); return mix(air.ring[i / 4u][i % 4u], air.ring[(i + 1u) / 4u][(i + 1u) % 4u], fract(s)); }
fn flash(at: vec2i, hit: f32) -> vec3f { let f = textureLoad(leaf, at, 0); if (f.z < .01) { return vec3f(0.); } let k = f.xy * 90.; return glitter((f.xy - .5) / .7 + air.way.zw + hit * .11 * vec2f(sin(air.more.x * 21. + k.x), sin(air.more.x * 17. + k.y)), f.z * (1. + 1.2 * hit)); }
@fragment fn alight(@builtin(position) p: vec4f) -> @location(0) vec4f {
  let at = vec2i(p.xy); let b = textureLoad(base, at, 0); if (b.w < .01) { return b; } var m = textureLoad(mirror, at, 0); if (m.z <= 0. && b.w < .999) { m = max(textureLoad(mirror, at + vec2i(0, 1), 0), textureLoad(mirror, at - vec2i(0, 1), 0)); }      // the soft rim of the koto mirrors what the wood next to it does
  if (m.z <= 0.) { return b; } let hit = ringing(textureLoad(leaf, at, 0).w);
  var c = pow(b.xyz / b.w, vec3f(2.2)) + heaven(m.xy + vec2f(0., .030 * hit * sin(m.w * 70. - air.more.x * 16.)), skin[5].xyz, skin[6].xyz, air.way.xy) * m.z * 2.6;
  if (skin[1].w > 0.) { c += flash(at, hit); let d = max(1., air.more.y); for (var i = 1; i < 6; i++) { let o = i32(round(f32(i) * d)); let g = flash(at + vec2i(o, 0), hit) + flash(at - vec2i(o, 0), hit) + flash(at + vec2i(0, o), hit) + flash(at - vec2i(0, o), hit); c += max(g - 2.5, vec3f(0.)) * .012 * f32((6 - i) * (6 - i)); } }      // a strong flash glares: four short rays
  return vec4f(pow(c, vec3f(1. / 2.2)) * b.w, b.w); }
@vertex fn full(@builtin(vertex_index) v: u32) -> @builtin(position) vec4f { return vec4f(f32(v & 1u) * 4. - 1., f32(v >> 1u) * 4. - 1., 0., 1.); }
@fragment fn copy(@builtin(position) p: vec4f) -> @location(0) vec4f { return textureLoad(base, vec2u(p.xy), 0); }
struct W { @builtin(position) p: vec4f, @location(0) g: vec4f };
@vertex fn warm(@location(0) x: vec3f, @builtin(vertex_index) v: u32) -> W { return W(t.mvp * vec4f(x, 1.), glow(v)); }
@fragment fn shine(i: W) -> @location(0) vec4f { let at = vec2u(i.p.xy); let b = textureLoad(base, at, 0); let k = textureLoad(keen, at, 0).xy; let a = i.g.w * i.g.w * t.tint.w; if (a < .002 || b.w < .01) { return b; }
  let c = pow(b.xyz / b.w, vec3f(2.2)) * (1. - .45 * a * k.y) + i.g.xyz * a * k.x * 1.4; return vec4f(pow(c, vec3f(1. / 2.2)) * b.w, b.w); }
@fragment fn thread(i: L) -> @location(0) vec4f { let a = clamp(i.h + .5 - abs(i.e), 0., min(1., 2. * i.h)) * textureSampleCompareLevel(deep, nearer, i.p.xy * t.px.xy * .5, i.p.z); return vec4f(i.c.xyz * a, a); }` : ''}${BRICK}`;
const MOVE = `
struct One { shape: u32, range: u32, re: f32, im: f32 };
@group(0) @binding(0) var<storage, read> U: array<u32>;                        // shapes: 691 x points, three signed bytes each
@group(0) @binding(1) var<storage, read> Q: array<One>;
@group(0) @binding(2) var<storage, read> R: array<vec4f>;                      // per range: first, last + 1, moving 0/1, 1 / reach
@group(0) @binding(3) var<storage, read_write> D: array<vec4f>;
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  let n = arrayLength(&D) / ${NB}u; let v = id.x; if (v >= n) { return; }
  for (var b = 0u; b < ${NB}u; b++) { var r = vec3f(); var q = vec3f(); for (var i = u32(R[b].x); i < u32(R[b].y); i++) { let s = unpack4x8snorm(U[Q[i].shape * n + v]).xyz; r += s * Q[i].re; q += s * Q[i].im; }
    D[b * n + v] = vec4f(r * R[b].z, sqrt(dot(r, r) + dot(q, q)) * R[b].w); } }`;

const shared = {}, load = (name = 'body-motion') => shared[name] ??= binary(name).then(b => {
  const hl = new Uint32Array(b, 0, 1)[0], H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl))); let o = 4 + hl; const take = (T, n) => { const a = new T(b, o, n); o += a.byteLength; return a; };
  const X = Float32Array.from(take(Float32Array, 3 * H.n)), quads = take(Uint32Array, 4 * H.quads), f = take(Float32Array, H.K), air = take(Float32Array, H.K), top = take(Float32Array, H.K), s = take(Int8Array, 3 * H.n * H.K), shape = new Uint32Array(H.n * H.K);
  for (let i = 0; i < shape.length; i++) shape[i] = (s[3 * i] & 255) | (-s[3 * i + 1] & 255) << 8 | (s[3 * i + 2] & 255) << 16;      // the file counts across the koto the other way round: mirrored here, so that the plucking end is on the player's right
  for (let i = 0; i < H.n; i++) X[3 * i + 1] *= -1; const idx = new Uint32Array(6 * H.quads); for (let q = 0; q < H.quads; q++) [0, 1, 2, 0, 2, 3].forEach((c, j) => { idx[6 * q + j] = quads[4 * q + c]; });
  return { n: H.n, K: H.K, of: H.of ?? H.K, keep: H.keep, X, idx, f, air, top, shape };
});

// The real bridge as a solid: its smooth outline cut into triangles front and back, with rounded edges, softer round the top. The last string's bridge has a hook that holds on to the edge of the koto.
const solids = new Map();
export function jiShape(kind) {
  if (solids.has(kind)) return solids.get(kind); let o = jiCurve(kind, 5); const n = o.length, d = JI.depth / 2, at = [], tri = [], area = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  if (o.reduce((t, a, i) => { const b = o[(i + 1) % n]; return t + a[0] * b[1] - b[0] * a[1]; }, 0) < 0) o = [...o].reverse();
  const nrm = o.map((_, i) => { const a = o[(i + n - 1) % n], b = o[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), R = 4;   // pointing inward
  const ring = (sign, j) => { const t = Math.PI / 2 * j / R; o.forEach(([u, w], i) => { const r = .0011, long = r + .0035 * Math.max(0, Math.min(1, (w - .049) / .006)), c = 1 - Math.cos(t); at.push([u + nrm[i][0] * r * c, w <= 0 ? 0 : w + nrm[i][1] * r * c, sign * (d - long * (1 - Math.sin(t)))]); }); };
  for (let j = 0; j <= R; j++) ring(-1, R - j); for (let j = 0; j <= R; j++) ring(1, j); const rings = 2 * R + 2; for (let g = 0; g + 1 < rings; g++) for (let i = 0; i < n; i++) { const a = g * n + i, b = g * n + (i + 1) % n; tri.push(a, b, b + n, a, b + n, a + n); }
  const face = at.slice(0, n), bay = new Set(face.map((_, i) => i).filter(i => area(face[(i + n - 1) % n], face[i], face[(i + 1) % n]) <= 1e-13)), left = face.map((_, i) => i), ears = []; for (let guard = 0; left.length > 3 && guard < 40000; guard++) { const m = left.length, i = guard % m, [a, b, c] = [left[(i + m - 1) % m], left[i], left[(i + 1) % m]], A = face[a], P = face[b], C = face[c]; if (area(A, P, C) <= 1e-13) { if (Math.abs(area(A, P, C)) < 1e-13) left.splice(i, 1); continue; } if (left.some(k => bay.has(k) && k !== a && k !== b && k !== c && area(A, P, face[k]) >= 0 && area(P, C, face[k]) >= 0 && area(C, A, face[k]) >= 0)) continue; ears.push(a, b, c); left.splice(i, 1); } ears.push(...left);
  tri.push(...ears, ...ears.map(i => i + (rings - 1) * n));
  if (kind === 'last') { const b = at.length; for (let i = 0; i < 8; i++) at.push([i & 1 ? .0155 : .0095, i & 2 ? .0105 : i & 1 ? .004 : .0065, i & 4 ? d : 0]); tri.push(...[0, 1, 3, 0, 3, 2, 4, 6, 7, 4, 7, 5, 0, 4, 5, 0, 5, 1, 2, 3, 7, 2, 7, 6, 0, 2, 6, 0, 6, 4, 1, 5, 7, 1, 7, 3].map(i => b + i)); }
  const sum = at.map(() => [0, 0, 0]); for (let i = 0; i < tri.length; i += 3) { const [a, b, c] = [at[tri[i]], at[tri[i + 1]], at[tri[i + 2]]], m = cross(b.map((v, k) => v - a[k]), c.map((v, k) => v - a[k])); for (let k = 0; k < 3; k++) for (let h = 0; h < 3; h++) sum[tri[i + k]][h] += m[h]; }      // soft shading: each corner takes the mean direction of the faces round it
  const q = { at, tri, dir: sum.map(m => unit(m)) }; solids.set(kind, q); return q;
}

// The cut through one of the two end bridges: along the koto, up.
export const BAR = [[-.0065, -.004], [-.006, .008], [-.0042, .0132], [0, .0155], [.0042, .0132], [.006, .008], [.0065, -.004]];
// Where a bridge stands at string length L, and where its groove holds the string: square on the curved wood, so the outer ones lean outward. The last one holds on to the edge with its hook, so its outer foot stands right there.
export const stringAcross = s => -stringY(s);
// gone: bridges that loose.js draws just now, because they lean or lie; here they are hidden inside the wood. down: their strings run straight from end to end.
export const loose = { gone: new Set(), down: new Set() };
const seats = [];
export function seatOf(s, L) {                                                  // asked many times a picture: the last answer for every string is kept
  const gone = loose.gone.has(s), down = loose.down.has(s); if (seats[s]?.L === L && seats[s].gone === gone && seats[s].down === down) return seats[s]; const x = GEOM.headX + L, [D, H] = jiStand(s), lim = (s === 12 ? TOPY(x) / 8 : .113) - D / 2, y = Math.max(-lim, Math.min(lim, stringAcross(s))), za = topZ(x, y - D / 2), zb = topZ(x, y + D / 2), q = Math.hypot(D, zb - za), c = D / q, n = (zb - za) / q, place = (u, w, own) => [(y + u * c - w * n) * (gone && !own ? .5 : 1), (za + zb) / 2 - .0006 + u * n + w * c - (gone && !own ? H + .006 : 0)], Y = stringAcross(s), u = L / GEOM.total, straight = (1 - u) * topZ(GEOM.headX, Y) + u * topZ(GEOM.headX + GEOM.total, Y) + .016; return seats[s] = { L, x, y, D, place, gone, down, tip: down ? [Y, Math.max(straight, topZ(x, Y) + .018)] : place(0, H + .0006, true) };
}
// A point of a resting string: x along the koto, [x, across, up].
export function onString(s, L, x) {
  const y = stringAcross(s), a = GEOM.headX, b = a + GEOM.total, { x: m, tip } = seatOf(s, L), [e, u] = x < m ? [a, (m - x) / (m - a)] : [b, (x - m) / (b - m)]; return [x, tip[0] + (y - tip[0]) * u, tip[1] + (topZ(e, y) + .016 - tip[1]) * u];
}
export const woodTop = topZ;

// drive: the page calls frame() itself with its own camera(width, height), ratio(moving) = pixels per point, and no controls; drive.lost() is called when the graphics chip drops the picture; wood and glow set the look; rigid (only with drive): the wood only glows and stays in place, so it is drawn once and kept until the camera, a bridge or the look changes; tints: one colour per range; motion: the file with the wood's movement.
export async function bodyView(root, { sound, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, height = '', drive = null, wood = '.115, .062, .030', cord: cordCol = '.50, .45, .34', thick = '1.3', glow = 1, rigid = false, tints = RANGES.map(r => r[2]), motion }) {
  if (drive) root.classList.add('bare');                                        // before the loading starts: the game never shows these controls
  root.innerHTML = `<div class="vib-bar"><div class="seg three" role="radiogroup" aria-label="Layout"><label><input type="radio" name="vib-lay" value="all" checked><span>All in one</span></label><label><input type="radio" name="vib-lay" value="split"><span>Side by side</span></label></div>
    <label class="inline">Exaggeration <input type="range" data-k="amp" min="0" max="3" step="0.05" value="1"></label><label class="inline">Slow motion speed <input type="range" data-k="speed" min="0.1" max="3" step="0.05" value="1"></label><button type="button" class="vib-near" aria-pressed="false">Close-up of the strings</button></div>
    <div class="vib-stage"><canvas class="vib" tabindex="0" aria-label="The koto in 3D, vibrating with the sound. Drag up or down to tip it, pinch or press plus and minus to zoom, arrow keys also work."></canvas><canvas class="vib-marks" aria-hidden="true"></canvas><div class="vib-names" aria-hidden="true"></div><p class="vib-msg" role="status">Loading the 3D koto…</p></div>${drive ? '' : PANEL}
    <div class="vib-ranges" role="group" aria-label="Frequency ranges. Press one to see it alone."></div>
    <div class="vib-bar"><label class="check"><input type="checkbox" data-k="move" ${calm ? '' : 'checked'}> Movement</label><label class="check"><input type="checkbox" data-k="true"> True proportions</label><label class="check"><input type="checkbox" data-k="halves"> Show the two travelling waves</label></div><p class="vib-hands">White marks show the hands: a pick where a string is plucked, a finger where it is pushed, pulled or lightly touched.</p><p class="vib-note" aria-live="polite"></p><p class="vib-note vib-facts" hidden></p>`;
  const q = s => root.querySelector(s), cv = q('canvas'), msg = q('.vib-msg'), names = q('.vib-names'), note = q('.vib-note'), st = { lay: 'all', solo: -1, amp: 1, swing: 1, speed: 1, move: !calm, true: false, halves: false, cut: 'whole', lines: false, air: false, mode: 0, yaw: -.36, pitch: .5, roll: 0, dist: 1, cx: .82 }; if (height) cv.style.height = height;
  const fail = t => { msg.hidden = false; msg.textContent = t; return null; };
  const adapter = await navigator.gpu?.requestAdapter(); if (!adapter) return fail('The 3D view needs WebGPU, which this browser does not offer. The sound works without it.');
  let B; try { B = await load(motion); } catch (e) { return fail(`The 3D koto could not be loaded: ${e.message}`); } const { n, K, X, f } = B;
  const dev = await adapter.requestDevice(), ctx = cv.getContext('webgpu'), format = navigator.gpu.getPreferredCanvasFormat(); ctx.configure({ device: dev, format, alphaMode: 'premultiplied' }); let broken = false;
  dev.addEventListener('uncapturederror', e => { if (!broken) { broken = true; fail('The 3D view failed to draw. Details are in the browser console.'); console.error(e.error.message); } }); let closed = false; dev.lost.then(() => { broken = true; if (closed) return; fail('The graphics card dropped the 3D view. Reload the page to get it back.'); drive?.lost?.(); });

  // ---- graphics memory ----
  const G = GPUBufferUsage, buf = (data, usage) => { const b = dev.createBuffer({ size: Math.max(16, data.byteLength ?? data), usage: usage | G.COPY_DST }); if (data.byteLength) dev.queue.writeBuffer(b, 0, data); return b; };
  const KB = NB * K, one = new ArrayBuffer(16 * KB), oneU = new Uint32Array(one), oneF = new Float32Array(one), head = new Float32Array(4 * NB);   // a resonance can move in several ranges at once
  const bU = buf(B.shape, G.STORAGE), bQ = buf(one, G.STORAGE), bR = buf(head, G.STORAGE), bD = buf(16 * NB * n, G.STORAGE), bX = buf(X, G.VERTEX), bI = buf(B.idx, G.INDEX), cord = new Float32Array(TILES * 3 * 2 * NS * PTS * 4), bS = buf(cord, G.STORAGE), link = new Uint32Array(4 * NS), bN = buf(link, G.STORAGE), lit = new Float32Array(4 * 2 * NS), bA = buf(lit, G.STORAGE), STEP = 256, uni = new Float32Array(STEP / 4 * TILES), bT = buf(uni, G.UNIFORM);
  const kinds = [...new Set(JI.kindOf)].map(kind => { const { at, tri, dir } = jiShape(kind), of = Array.from({ length: NS }, (_, s) => s).filter(s => JI.kindOf[s] === kind); return { of, count: tri.length, v: buf(Float32Array.from(at.flatMap(([u, w, back], i) => [back, u, w, dir[i][2], dir[i][0], dir[i][1]])), G.VERTEX), i: buf(Uint32Array.from(tri), G.INDEX) }; }), order = kinds.flatMap(k => k.of), stand = new ArrayBuffer(20 * NS), standF = new Float32Array(stand), standU = new Uint32Array(stand), bZ = buf(stand, G.VERTEX);      // bridges: one shape per kind, one small record per string
  const ACROSS = 40, SHAPE = BAR, RIM = SHAPE.length, PARTS = 2 * RIM * (ACROSS + 1);      // the two end bridges: a rounded bar bent to the arch of the wood
  const part = new ArrayBuffer(20 * PARTS), partF = new Float32Array(part), partU = new Uint32Array(part), bar = []; for (let a = 0; a < ACROSS; a++) for (let i = 0; i + 1 < RIM; i++) { const v = a * RIM + i; bar.push(v, v + 1, v + RIM + 1, v, v + RIM + 1, v + RIM); } for (let i = 1; i + 1 < RIM; i++) bar.push(0, i, i + 1, ACROSS * RIM, ACROSS * RIM + i, ACROSS * RIM + i + 1);
  const partI = Uint32Array.from([0, RIM * (ACROSS + 1)].flatMap(o => bar.map(i => o + i))), bP = buf(part, G.VERTEX), bJ = buf(partI, G.INDEX);
  const mod = dev.createShaderModule({ code: shader(wood, thick, rigid, tints) }), V = GPUShaderStage.VERTEX, lay = dev.createBindGroupLayout({ entries: [{ binding: 0, visibility: V | GPUShaderStage.FRAGMENT, buffer: { type: 'uniform', hasDynamicOffset: true } }, ...[1, 2, 3, 4].map(binding => ({ binding, visibility: V, buffer: { type: 'read-only-storage' } })), { binding: 5, visibility: V | GPUShaderStage.FRAGMENT, buffer: { type: 'uniform' } }, { binding: 6, visibility: GPUShaderStage.FRAGMENT, texture: {} }, { binding: 7, visibility: GPUShaderStage.FRAGMENT, sampler: {} }] }), layout = dev.createPipelineLayout({ bindGroupLayouts: [lay] });
  const blend = { color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' }, alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' } }, pipe = (vs, fs, buffers = [], soft = false) => dev.createRenderPipeline({ layout, vertex: { module: mod, entryPoint: vs, buffers }, fragment: { module: mod, entryPoint: fs, targets: [{ format, ...(soft ? { blend } : {}) }, ...(rigid ? [{ format: 'rg8unorm' }] : [])] }, primitive: { topology: 'triangle-list' }, depthStencil: { format: 'depth24plus', depthWriteEnabled: !soft, depthCompare: 'less' }, multisample: { count: 4 } });
  const inBody = [{ arrayStride: 12, attributes: [{ shaderLocation: 0, offset: 0, format: 'float32x3' }] }], inPart = [{ arrayStride: 20, attributes: [{ shaderLocation: 0, offset: 0, format: 'float32x3' }, { shaderLocation: 1, offset: 12, format: 'uint32x2' }] }], inJi = [{ arrayStride: 24, attributes: [0, 12].map((offset, shaderLocation) => ({ shaderLocation, offset, format: 'float32x3' })) }, { arrayStride: 20, stepMode: 'instance', attributes: [{ shaderLocation: 2, offset: 0, format: 'float32x4' }, { shaderLocation: 3, offset: 16, format: 'uint32' }] }], pBody = pipe('body', 'solid', inBody), pPart = pipe('part', 'solid', inPart), pJi = pipe('ji', 'solid', inJi), pCord = rigid ? null : pipe('cord', 'line'), pHalf = rigid ? null : pipe('half', 'line', [], true), pBrick = drive ? null : pipe('brick', 'cell', [{ arrayStride: 32, attributes: [[0, 'float32x3'], [12, 'float32x3'], [24, 'uint32'], [28, 'float32']].map(([offset, format], shaderLocation) => ({ shaderLocation, offset, format })) }]);
  // the kept koto: pipelines that only measure depth, and those that compose the picture from it
  const F = GPUShaderStage.FRAGMENT, lay2 = rigid && dev.createBindGroupLayout({ entries: [...[0, 1].map(binding => ({ binding, visibility: F, texture: {} })), { binding: 2, visibility: F, texture: { sampleType: 'depth' } }, { binding: 3, visibility: F, sampler: { type: 'comparison' } }] }), both = rigid && dev.createPipelineLayout({ bindGroupLayouts: [lay, lay2] }), nearer = rigid && dev.createSampler({ compare: 'less-equal', magFilter: 'linear', minFilter: 'linear' });
  const deepPipe = (vs, buffers) => rigid && dev.createRenderPipeline({ layout, vertex: { module: mod, entryPoint: vs, buffers }, primitive: { topology: 'triangle-list' }, depthStencil: { format: 'depth24plus', depthWriteEnabled: true, depthCompare: 'less' } }), top = (vs, fs, buffers = [], soft = false) => rigid && dev.createRenderPipeline({ layout: both, vertex: { module: mod, entryPoint: vs, buffers }, fragment: { module: mod, entryPoint: fs, targets: [{ format, ...(soft ? { blend } : {}) }] }, primitive: { topology: 'triangle-list' } });
  const pTwin = rigid && dev.createRenderPipeline({ layout, vertex: { module: mod, entryPoint: 'twin', buffers: inJi }, fragment: { module: mod, entryPoint: 'ghost', targets: [{ format, blend: { color: { srcFactor: 'one', dstFactor: 'one' }, alpha: { srcFactor: 'zero', dstFactor: 'one' } } }, { format: 'rg8unorm', writeMask: 0 }] }, primitive: { topology: 'triangle-list' }, depthStencil: { format: 'depth24plus', depthWriteEnabled: false, depthCompare: 'greater' }, multisample: { count: 4 } });
  const dBody = deepPipe('body', inBody), dPart = deepPipe('part', inPart), dJi = deepPipe('ji', inJi), cCopy = top('full', 'copy'),
    fact = (vs, fs, buffers) => dev.createRenderPipeline({ layout, vertex: { module: mod, entryPoint: vs, buffers }, fragment: { module: mod, entryPoint: fs, targets: [{ format: 'rgba16float' }, { format: 'rgba8unorm' }] }, primitive: { topology: 'triangle-list' }, depthStencil: { format: 'depth24plus', depthWriteEnabled: true, depthCompare: 'less' } }), factual = rigid && { body: fact('body', 'facts', inBody), part: fact('part', 'none', inPart), ji: fact('ji', 'none', inJi) },
    lay3 = rigid && dev.createBindGroupLayout({ entries: [...[0, 4, 5].map(binding => ({ binding, visibility: F, texture: {} })), { binding: 6, visibility: F, buffer: { type: 'uniform' } }] }), cAlight = rigid && dev.createRenderPipeline({ layout: dev.createPipelineLayout({ bindGroupLayouts: [lay, lay3] }), vertex: { module: mod, entryPoint: 'full' }, fragment: { module: mod, entryPoint: 'alight', targets: [{ format }] }, primitive: { topology: 'triangle-list' } }), air = new Float32Array(24), bAir = buf(air, G.UNIFORM),
     cGlow = top('warm', 'shine', inBody), cThread = top('cord', 'thread', [], true);
  let polished = false; const LEVELS = 7, sheet = (w, h) => dev.createTexture({ size: [w, h], mipLevelCount: LEVELS, format: 'rgba8unorm-srgb', usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT }), bK = buf(112, G.UNIFORM); let tex = sheet(ART.W, ART.H);
  const skin = ({ kind = 0, rgb: c = wood.split(',').map(Number), grain = 1, shine = .04, dust = 0, ji = IVORY, cord: string = cordCol.split(',').map(Number), coat = 0, air = [1, .6, .62], lamp = [1, .8, .6], cloth = 0, over = ART.x }, art = null) => { if (polished !== coat > 0) { polished = coat > 0; drop(kept); kept = null; }      // the look of the wood, the bridges and the strings, and a canvas for the picture at the right end
    dev.queue.writeBuffer(bK, 0, new Float32Array([...c, kind, grain, shine, art ? 1 : 0, dust, ...over, ART.y, cloth, ...ji, ...string, 0, ...air, coat, ...lamp, 0])); if (art && (art.width !== tex.width || art.height !== tex.height)) { tex.destroy(); tex = sheet(art.width, art.height); gDraw = bound(); } if (art) for (let l = 0; l < LEVELS; l++) { const w = art.width >> l, h = art.height >> l, s = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = s.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(art, 0, 0, w, h); dev.queue.copyExternalImageToTexture({ source: s }, { texture: tex, mipLevel: l, premultipliedAlpha: true }, [w, h]); } wake();
  };
  const res = b => ({ buffer: b }), bound = () => dev.createBindGroup({ layout: lay, entries: [{ binding: 0, resource: { buffer: bT, size: 160 } }, ...[bD, bS, bN, bA].map((b, i) => ({ binding: i + 1, resource: res(b) })), { binding: 5, resource: res(bK) }, { binding: 6, resource: tex.createView() }, { binding: 7, resource: dev.createSampler({ magFilter: 'linear', minFilter: 'linear', mipmapFilter: 'linear', ...(rigid ? { maxAnisotropy: 4 } : {}) }) }] }), pMove = dev.createComputePipeline({ layout: 'auto', compute: { module: dev.createShaderModule({ code: MOVE }), entryPoint: 'main' } }), gMove = dev.createBindGroup({ layout: pMove.getBindGroupLayout(0), entries: [bU, bQ, bR, bD].map((b, binding) => ({ binding, resource: res(b) })) }); let gDraw = bound();

  // ---- bridges and string ends ----
  const Ls = new Float32Array(NS), ends = [], tip = []; const nearest = (x, y) => { if (rigid) return 0; const z = topZ(x, y); let m = 1e9, k = 0; for (let i = 0; i < n; i++) { const d = (X[3 * i] - x) ** 2 + (X[3 * i + 1] - y) ** 2 + (X[3 * i + 2] - z) ** 2; if (d < m) { m = d; k = i; } } return k; };
  const Yof = stringAcross, x0 = GEOM.headX, x1 = GEOM.headX + GEOM.total; for (let s = 0; s < NS; s++) { link[4 * s + 2] = nearest(x0, Yof(s)); link[4 * s + 3] = nearest(x1, Yof(s)); ends[s] = [topZ(x0, Yof(s)) + .016, topZ(x1, Yof(s)) + .016]; }
  const vert = (i, x, y, z, s, m) => { partF.set([x, y, z], 5 * i); partU.set([s, m], 5 * i + 3); };
  for (const [e, x] of [[0, x0], [1, x1]]) for (let a = 0; a <= ACROSS; a++) { const y = -.112 + .224 * a / ACROSS; let s = 0; while (s < 11 && Yof(s + 1) < y === Yof(0) < Yof(12)) s++; const u = Math.max(0, Math.min(1, (y - Yof(s)) / (Yof(s + 1) - Yof(s)))); SHAPE.forEach(([dx, h], i) => vert(e * RIM * (ACROSS + 1) + a * RIM + i, x + dx, y, topZ(x, y) + h, s, 3 + e | Math.round(255 * u) << 3)); } dev.queue.writeBuffer(bP, 0, part);
  function seat(s, L) {                                                         // stand bridge s at string length L
    Ls[s] = L; const { x, y, D, place, tip: t } = seatOf(s, L); link[4 * s] = nearest(x, y + D / 2); link[4 * s + 1] = nearest(x, y - D / 2); tip[s] = t;
    const [Y, Z] = place(0, 0), [Y1, Z1] = place(1, 0), i = 5 * order.indexOf(s); standF.set([x, Y, Z, (Z1 - Z) / (Y1 - Y)], i); standU[i + 4] = s;
  }

  // ---- the live state ----
  const queue = [], amp = new Float32Array(KB), goal = new Float32Array(KB), turn = new Float32Array(KB).map(() => Math.random() * TAU), big = new Float32Array(NB), peak = new Float32Array(NB), spec = new Float32Array(WAVE * 2), specTop = new Float32Array(NB); let now_ = null;
  const mag = new Float32Array(NW * NH), magTo = new Float32Array(NW * NH), ph = new Float32Array(NW * NH), own = new Float32Array(NW * NH), loud = new Float32Array(NW), age = new Float32Array(NW).fill(9), f0 = new Float32Array(NW).fill(200), bend = new Float32Array(NS), strong = new Float32Array(NW); let speak = 0, speakB = new Float32Array(NB), still = true, last = 0, mesh = true, lastT = 0;
  const worker = new Worker(`body-worker.js${globalThis.VERSION ?? ''}`, { type: 'module' }); let sent = 0; worker.onmessage = ({ data: m }) => { sent--; sound.later({ type: 'spare', a: m.look }); if (document.hidden || queue.length > 400) queue.length = 0; queue.push(m); if (!drive) wake(); };
  const some = a => { const o = new Float32Array(KB); for (let b = 0; b < NB; b++) for (let k = 0; k < K; k++) o[b * K + k] = a[b * B.of + B.keep[k]]; return o; };      // a small file holds only some of the resonances that the sound reports
  // In the lab the bridges follow the sound. The game (drive) says itself where they stand: what the sound reports is a moment old, and would pull a bridge back while it is dragged.
  function take(m) {
    const dt = Math.min(.1, Math.max(.001, m.t - lastT)); lastT = m.t; still = m.still; const brief = m.size.length === NB * K; mesh = m.mesh && (brief || m.size.length === NB * B.of); if (mesh) { now_ = B.keep && !brief ? { ...m, size: some(m.size), freq: some(m.freq), time: some(m.time) } : m; goal.set(now_.size); } else { goal.fill(0); now_ = null; }
    const L = m.tail; bend.set(L.subarray(NS)); let moved = false; if (!drive) for (let s = 0; s < NS; s++) if (Math.abs(L[s] - Ls[s]) > 2e-4) { seat(s, L[s]); moved = true; } if (moved) { dev.queue.writeBuffer(bZ, 0, stand); dev.queue.writeBuffer(bN, 0, link); dirty = true; }
    for (let l = 0; l < NW; l++) { const e = m.loud[l], a = l * NH; f0[l] = sound.ctx.sampleRate / m.per[l]; age[l] += dt; if (e > 1.4 * loud[l] + 1e-5) age[l] = 0; loud[l] = e; for (let h = a; h < a + NH; h++) { magTo[h] = m.mag[h]; if (age[l] < .06) { ph[h] = m.arg[h]; mag[h] = m.mag[h]; } } }   // just after a pluck the shape is copied exactly, then it runs on in slow motion
  }
  function ease(dt) { const a = 1 - Math.exp(-dt / .022), b = 1 - Math.exp(-dt / .05); for (let i = 0; i < KB; i++) amp[i] += (goal[i] > amp[i] ? a : b) * (goal[i] - amp[i]); for (let i = 0; i < mag.length; i++) mag[i] += b * (magTo[i] - mag[i]); }
  // Resonances driven by the same overtone keep their true timing against each other: the strongest one leads.
  const chief = new Int32Array(WAVE * 2); function lockPhases(dt) {
    if (!now_) return; const { freq, time, hz } = now_, pull = 1 - Math.exp(-dt / .1); for (let b = 0; b < NB; b++) { chief.fill(-1); const o = b * K, bin = i => Math.round(freq[i] / hz); for (let i = o; i < o + K; i++) if (goal[i]) { const c = chief[bin(i)]; if (c < 0 || goal[i] > goal[c]) chief[bin(i)] = i; }
      for (let i = o; i < o + K; i++) if (goal[i]) { const c = chief[bin(i)]; if (c === i) continue; let d = time[i] - time[c] + turn[c] - turn[i]; d -= TAU * Math.round(d / TAU); turn[i] += pull * d; } }
  }

  // ---- one picture ----
  const gains = new Float32Array(NB), inB = (l, h) => RANGES.findIndex(r => f0[l] * (h + 1) < r[1] && f0[l] * (h + 1) >= r[0]); let cordGain = 0, cordGains = new Float32Array(NB);
  let oneTurn = 0; const oneRange = () => RANGES.findIndex(r => f[st.mode - 1] < r[1]);
  function oneMode(dt) {                                                        // a single resonance instead of the sound
    const k = st.mode - 1, b = oneRange(), v = REACH[0] * st.amp; oneTurn = st.move ? (oneTurn + st.speed * dt * TAU * .7) % TAU : 0; for (let i = 0; i < NB; i++) head.set([0, i === b ? 1 : 0, 1, .8 / REACH[0]], 4 * i); oneU[0] = k; oneU[1] = b; oneF[2] = v * Math.cos(oneTurn); oneF[3] = v * Math.sin(oneTurn); dev.queue.writeBuffer(bQ, 0, one, 0, 16); dev.queue.writeBuffer(bR, 0, head);
  }
  function bodyState(dt) {
    big.fill(0); for (let i = 0; i < KB; i++) big[Math.floor(i / K)] += amp[i] * amp[i] * (1 - .7 * B.air[i % K]); let widest = 0;
    for (let b = 0; b < NB; b++) { big[b] = Math.sqrt(big[b] / 6.6) * 3; peak[b] = Math.max(big[b], 1e-11, peak[b] * Math.exp(-dt / 25)); widest = Math.max(widest, peak[b]); } for (let b = 0; b < NB; b++) gains[b] = st.true ? REACH[0] / widest : REACH[b] / peak[b];   // about three times the average swing counts as the biggest
    const sp = st.move ? st.speed * dt * TAU : 0; let c = 0; for (let b = 0; b < NB; b++) { head[4 * b] = c; for (let k = 0; k < K; k++) { const i = b * K + k; if (now_) turn[i] = (turn[i] + sp * slow(now_.freq[i] || 100)) % TAU; const v = amp[i] * gains[b] * st.amp * B.top[k]; if (v < 2e-5) continue; oneU[4 * c] = k; oneU[4 * c + 1] = b; oneF[4 * c + 2] = v * Math.cos(turn[i]); oneF[4 * c + 3] = v * Math.sin(turn[i]); c++; } head[4 * b + 1] = c; head[4 * b + 2] = st.move ? 1 : 0; head[4 * b + 3] = 1 / REACH[b]; }
    dev.queue.writeBuffer(bQ, 0, one, 0, Math.max(16, 16 * c)); dev.queue.writeBuffer(bR, 0, head); return c;
  }
  const wb = new Float32Array(NB), eb = new Float32Array(NB), part2 = new Float32Array(PTS * 2 * 3), eSin = new Float32Array(PTS * NH), eCos = new Float32Array(PTS * NH); for (let i = 0; i < PTS; i++) for (let h = 0; h < NH; h++) { eSin[i * NH + h] = Math.sin(Math.PI * (h + 1) * beyond(i)); eCos[i * NH + h] = Math.cos(Math.PI * (h + 1) * beyond(i)); }
  const ONE = 2 * NS * PTS * 4; function strings(dt, tiles) {
    let wide = 0; wb.fill(0); const sp = st.move ? st.speed * dt * TAU : 0;
    for (let l = 0; l < NW; l++) { if (!loud[l]) { strong[l] = 0; continue; } const s = l % NS, side = l >= 2 * NS, In = inharmonicity(side ? GEOM.total - Ls[s] : Ls[s]), g = slow(f0[l]); let e = 0; eb.fill(0); for (let h = 0; h < NH; h++) { const i = l * NH + h, nn = h + 1, m2 = mag[i] * mag[i], b = inB(l, h); ph[i] += sp * g * nn * Math.sqrt((1 + In * nn * nn) / (1 + In)); own[i] += sp * slow(f0[l] * nn); e += m2; if (b >= 0) eb[b] += m2; } strong[l] = 2 * Math.sqrt(e); wide = Math.max(wide, strong[l]); for (let b = 0; b < NB; b++) wb[b] = Math.max(wb[b], 2 * Math.sqrt(eb[b])); }
    speak = Math.max(wide, 1e-6, speak * Math.exp(-dt / 25)); cordGain = SWING / speak; for (let b = 0; b < NB; b++) { speakB[b] = Math.max(wb[b], 1e-8, speakB[b] * Math.exp(-dt / 25)); cordGains[b] = st.true ? cordGain : .8 * SWING / speakB[b]; }
    for (const tile of tiles) for (let s = 0; s < NS; s++) for (let side = 0; side < 2; side++) {
      const inst = 2 * s + side, b = tile - 1, gain = (b < 0 ? cordGain : cordGains[b]) * st.amp * st.swing, kinds = b < 0 && st.halves ? 3 : 1; part2.fill(0);
      for (let pol = 0; pol < 2; pol++) { const l = (2 * side + pol) * NS + s; if (!loud[l] || strong[l] * cordGain < 1e-5 && b < 0) continue;
        for (let h = 0; h < NH; h++) { if (b >= 0 && inB(l, h) !== b) continue; const i = l * NH + h, m = mag[i] * gain, t = b < 0 ? ph[i] : own[i]; if (m < 2e-6) continue; const c = m * Math.cos(t), z = m * Math.sin(t);      // the wave going out minus the wave coming back
          for (let j = 0; j < PTS; j++) { const S = eSin[j * NH + h], C = eCos[j * NH + h]; part2[6 * j + pol] += 2 * z * S; if (kinds === 3) { part2[6 * j + 2 + pol] += c * C + z * S; part2[6 * j + 4 + pol] += z * S - c * C; } } } }
      const xB = x0 + Ls[s], yE = Yof(s), [yB, zB] = tip[s], xE = side ? x1 : x0, zE = ends[s][side], dip = side ? Math.max(0, bend[s]) * .007 : 0;
      for (let k = 0; k < kinds; k++) { let o = 4 * (((tile * 3 + k) * 2 * NS + inst) * PTS); for (let j = 0; j < PTS; j++) { const rim = Math.min(.5, HALF / Math.abs(xE - xB)), w = beyond(j), u = j && rim + (1 - rim) * w, v = 1 - u; cord[o++] = xB * v + xE * u; cord[o++] = yB * v + yE * u - part2[6 * j + 2 * k + 1]; cord[o++] = zB * v + zE * u + part2[6 * j + 2 * k] - dip * Math.max(0, 1 - Math.abs(w - .25) / (w < .25 ? .25 : .75)); cord[o++] = v; } }
      if (tile === tiles[0]) lit[4 * inst] = Math.min(1, (Math.max(strong[2 * side * NS + s], strong[(2 * side + 1) * NS + s]) / speak) ** .5);
    }
    if (tiles.length > 1) dev.queue.writeBuffer(bS, 0, cord); else { const o = tiles[0] * 3 * ONE; dev.queue.writeBuffer(bS, 4 * o, cord, o, tiles[0] === 0 && st.halves ? 3 * ONE : ONE); } dev.queue.writeBuffer(bA, 0, lit);      // only the strings that are shown
  }
  let ms = null, depth = null, rectW = 0, rectH = 0; function size() { const r = { width: cv.clientWidth, height: cv.clientHeight }, d = drive?.ratio?.(dirty) ?? Math.min(2, devicePixelRatio || 1), w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d)); rectW = r.width; rectH = r.height; if (rigid) { room(w, h); return; } if (ms && cv.width === w && cv.height === h) return; cv.width = w; cv.height = h; ms?.destroy(); depth?.destroy(); const t = f => dev.createTexture({ size: [w, h], sampleCount: 4, format: f, usage: GPUTextureUsage.RENDER_ATTACHMENT }); ms = t(format); depth = t('depth24plus'); }
  // the kept koto: fine work textures (4 samples a pixel), released when it has stood still for a while, and the finished picture in three parts: colour, how the glow shows, depth
  let kept = null, work = null, dirty = true, idle = 0, seen = new Float32Array(16); const drop = o => { for (const t of o?.all ?? []) t.destroy(); };
  function room(w, h) {
    if (kept && cv.width === w && cv.height === h) return; if (cv.width !== w) cv.width = w; if (cv.height !== h) cv.height = h; drop(kept); drop(work); work = null; dirty = true; const U = GPUTextureUsage, t = f => dev.createTexture({ size: [w, h], format: f, usage: U.RENDER_ATTACHMENT | U.TEXTURE_BINDING }), all = [t(format), t('rg8unorm'), t('depth24plus'), ...(polished ? [t('rgba16float'), t('rgba8unorm'), t(format)] : [])], views = all.map(a => a.createView());
    kept = { all, views, group: dev.createBindGroup({ layout: lay2, entries: [...[views[5] ?? views[0], views[1], views[2]].map((resource, binding) => ({ binding, resource })), { binding: 3, resource: nearer }] }), light: polished && dev.createBindGroup({ layout: lay3, entries: [...[[0, 0], [4, 3], [5, 4]].map(([binding, i]) => ({ binding, resource: views[i] })), { binding: 6, resource: res(bAir) }] }) };
  }
  const things = (p, body, parts, ji, twin) => { p.setBindGroup(0, gDraw, [0]); const bridges = pipe => { p.setPipeline(pipe); p.setVertexBuffer(1, bZ); let first = 0; for (const k of kinds) { p.setVertexBuffer(0, k.v); p.setIndexBuffer(k.i, 'uint32'); p.drawIndexed(k.count, k.of.length, 0, 0, first); first += k.of.length; } }, wood = () => { p.setPipeline(body); p.setVertexBuffer(0, bX); p.setIndexBuffer(bI, 'uint32'); p.drawIndexed(B.idx.length); }; if (twin) { wood(); bridges(twin); } bridges(ji); p.setPipeline(parts); p.setVertexBuffer(0, bP); p.setIndexBuffer(bJ, 'uint32'); p.drawIndexed(partI.length); if (!twin) wood(); };      // front to back, so that covered wood is never shaded; with a polish the wood comes first, then what it mirrors
  function keepKoto(enc) {
    const U = GPUTextureUsage, clear = { loadOp: 'clear', storeOp: 'discard', clearValue: { r: 0, g: 0, b: 0, a: 0 } }; if (!work) { const all = [format, 'rg8unorm', 'depth24plus'].map(f => dev.createTexture({ size: [cv.width, cv.height], sampleCount: 4, format: f, usage: U.RENDER_ATTACHMENT | (U.TRANSIENT_ATTACHMENT ?? 0) })); work = { all, views: all.map(t => t.createView()) }; }
    const a = enc.beginRenderPass({ colorAttachments: [0, 1].map(i => ({ ...clear, view: work.views[i], resolveTarget: kept.views[i] })), depthStencilAttachment: { view: work.views[2], depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'discard' } }); things(a, pBody, pPart, pJi, polished && pTwin); a.end();
    const d = enc.beginRenderPass({ colorAttachments: polished ? [3, 4].map(i => ({ ...clear, storeOp: 'store', view: kept.views[i] })) : [], depthStencilAttachment: { view: kept.views[2], depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'store' } }); if (polished) things(d, factual.body, factual.part, factual.ji); else things(d, dBody, dPart, dJi); d.end();
  }
  // The light on a polished koto sways slowly. How often it is worked out depends on how fast the graphics chip is; where pictures come too slowly, or to save battery, it stands still for a while.
  const tide = { t: 0, at: 0, slow: 0, until: 0, wait: 30000, ring: new Float32Array(NS) };
  function swaying(now, gap) {
    if (!polished || drive.sway?.() === false || now < tide.until) return false; tide.slow = pace.took > 12 && gap > 20 && gap < 250 ? tide.slow + 1 : Math.max(0, tide.slow - .25); if (tide.slow > 40) { tide.slow = 0; tide.until = now + tide.wait; tide.wait *= 2; return false; } return now - tide.at >= (pace.took < 5 ? 0 : pace.took < 10 ? 30 : 62);
  }
  function alight(enc, now, moves) {
    const dt = Math.min(.1, (now - (tide.at || now)) / 1000); tide.at = now; if (moves) tide.t += dt; for (let s = 0; s < NS; s++) { const to = moves ? Math.max(lit[8 * s], lit[8 * s + 4]) ** 2 : 0; tide.ring[s] += (to - tide.ring[s]) * (1 - Math.exp(-dt / (to > tide.ring[s] ? .02 : .25))); }
    air.set([...sway(tide.t), tide.t, cv.width / rectW], 0); air.set(tide.ring, 8); dev.queue.writeBuffer(bAir, 0, air); const p = enc.beginRenderPass({ colorAttachments: [{ view: kept.views[5], loadOp: 'clear', storeOp: 'store', clearValue: { r: 0, g: 0, b: 0, a: 0 } }] }); p.setBindGroup(0, gDraw, [0]); p.setBindGroup(1, kept.light); p.setPipeline(cAlight); p.draw(3); p.end();
  }
  function compose(enc) {
    const p = enc.beginRenderPass({ colorAttachments: [{ view: ctx.getCurrentTexture().createView(), loadOp: 'clear', storeOp: 'store', clearValue: { r: 0, g: 0, b: 0, a: 0 } }] }); p.setBindGroup(0, gDraw, [0]); p.setBindGroup(1, kept.group); p.setPipeline(cCopy); p.draw(3); if (glowing) { p.setPipeline(cGlow); p.setVertexBuffer(0, bX); p.setIndexBuffer(bI, 'uint32'); p.drawIndexed(B.idx.length); } p.setPipeline(cThread); p.draw(6 * SEG, 2 * NS); p.end();
  }
  // The game's picture. Nothing is sent to the graphics chip while nothing changes.
  let glowing = false, moving = false, timing = false; const pace = { took: 0, sharp: 0 };
  function stillFrame(now) {
    const gap = now - (last || now), dt = Math.min(.05, gap / 1000); last = now; const c = sound.ctx, heard = c ? c.currentTime - (c.outputLatency || 0) - (sound.lag || 0) : 0; while (queue.length && (queue[0].t <= heard || queue.length > 40)) take(queue.shift());
    const cam = drive.camera(cv.clientWidth, cv.clientHeight); for (let i = 0; i < 16; i++) if (Math.abs(cam.m[i] - seen[i]) > 1e-6) { dirty = true; break; } size(); if (dirty) idle = 0; else if (work && ++idle > 40) { drop(work); work = null; }
    const live = loud.some(v => v > 0) || queue.length || !still || big.some((v, b) => v * gains[b] > 1e-4); const sways = swaying(now, gap); if (!dirty && !live && !moving && !sways) return false; moving = !!live;
    ease(dt); lockPhases(dt); const n = bodyState(dt), was = glowing; glowing = n > 0; strings(dt, [0]); if (dirty) seen.set(cam.m);
    uni.set(cam.m, 0); uni.set([...cam.e, 1], 16); uni.fill(1, 20, 20 + NB); uni.set([1, .96, .82, glow, 2 / cv.width, 2 / cv.height, 0, cv.width / rectW * Math.max(.3, Math.min(1, rectW / 700))], 28); dev.queue.writeBuffer(bT, 0, uni, 0, 36);
    const enc = dev.createCommandEncoder(); if (glowing || was) { const k = enc.beginComputePass(); k.setPipeline(pMove); k.setBindGroup(0, gMove); k.dispatchWorkgroups(Math.ceil(B.n / 64)); k.end(); }
    const fresh = dirty; if (dirty) keepKoto(enc); if (polished && (dirty || sways)) alight(enc, now, sways); dirty = false; compose(enc); dev.queue.submit([enc.finish()]); if (!timing) { timing = true; const t = performance.now(); dev.queue.onSubmittedWorkDone().then(() => { timing = false; pace.took = performance.now() - t; pace.moving = fresh; }, () => { timing = false; }); } return true;
  }
  function camera(aspect) {
    const d = st.dist * Math.max(1.4, 5.3 / aspect), eye = [d * Math.cos(st.pitch) * Math.sin(st.yaw), d * Math.cos(st.pitch) * Math.cos(st.yaw), d * Math.sin(st.pitch)], lean = v => [v[0], v[1] * Math.cos(st.roll) - v[2] * Math.sin(st.roll), v[1] * Math.sin(st.roll) + v[2] * Math.cos(st.roll)], z0 = unit(eye), x0 = unit(cross([0, 0, 1], z0)), z = lean(z0), x = lean(x0), y = cross(z, x), F = 1 / Math.tan(.2), N = .05, R = 30, c = [st.cx, 0, .06], e = lean(eye).map((v, i) => v + c[i]), A = F / aspect, P = R / (N - R), C = N * R / (N - R);
    return { e, m: [0, 1, 2, 3].flatMap(i => { const X = i < 3 ? x[i] : -dot(x, e), Y = i < 3 ? y[i] : -dot(y, e), Z = i < 3 ? z[i] : -dot(z, e); return [A * X, F * Y, P * Z + (i === 3 ? C : 0), -Z]; }) };
  }
  let due = 0, shown = '', textAt = 0; const wake = () => { if (drive) dirty = true; else due ||= requestAnimationFrame(frame); };
  function frame(now) {
    due = 0; if (broken || !cv.clientWidth) return; if (rigid) return stillFrame(now); const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; size(); const c = sound.ctx, heard = c ? c.currentTime - (c.outputLatency || 0) - (sound.lag || 0) : 0; while (queue.length && (queue[0].t <= heard || queue.length > 40)) take(queue.shift());
    const tiles = st.mode ? [0] : st.solo >= 0 ? [st.solo + 1] : st.lay === 'split' ? [0, 1, 2, 3, 4, 5] : [0], cols = tiles.length > 1 ? (rectW > 900 ? 3 : 2) : 1, rows = Math.ceil(tiles.length / cols), w = Math.floor(cv.width / cols), h = Math.floor(cv.height / rows); ease(dt); lockPhases(dt); bodyState(dt); if (st.mode) oneMode(dt); strings(dt, tiles); const cam = drive ? drive.camera(w, h) : camera(w / h);
    tiles.forEach(t => { const o = t * STEP / 4; uni.set(cam.m, o); uni.set([...cam.e, 1], o + 16); uni.fill(0, o + 20, o + 28); if (t) uni[o + 20 + t - 1] = 1; else uni.fill(1, o + 20, o + 20 + NB); uni[o + 25] = st.mode ? Math.cos(oneTurn) : 0; uni[o + 26] = st.lines ? 1 : 0; uni.set([...(t ? rgb(RANGES[t - 1][2]).map(v => v ** .45) : [1, .96, .82]), glow], o + 28); uni.set([2 / w, 2 / h, t, cv.width / rectW * Math.max(.3, Math.min(1, w / cv.width * rectW / 700))], o + 32); }); dev.queue.writeBuffer(bT, 0, uni);
    const enc = dev.createCommandEncoder(), k = enc.beginComputePass(); k.setPipeline(pMove); k.setBindGroup(0, gMove); k.dispatchWorkgroups(Math.ceil(n / 64)); k.end();
    const p = enc.beginRenderPass({ colorAttachments: [{ view: ms.createView(), resolveTarget: ctx.getCurrentTexture().createView(), loadOp: 'clear', storeOp: 'discard', clearValue: drive ? { r: 0, g: 0, b: 0, a: 0 } : { r: .141, g: .102, b: .075, a: 1 } }], depthStencilAttachment: { view: depth.createView(), depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'discard' } });
    tiles.forEach((t, i) => { p.setViewport((i % cols) * w, Math.floor(i / cols) * h, w, h, 0, 1); p.setBindGroup(0, gDraw, [t * STEP]); if (opened()) { p.setPipeline(pBrick); p.setVertexBuffer(0, inner.v); p.draw(inner.count); } else if (mesh || st.mode) { p.setPipeline(pBody); p.setVertexBuffer(0, bX); p.setIndexBuffer(bI, 'uint32'); p.drawIndexed(B.idx.length); } if (st.cut === 'lid' && opened()) return; const half = st.cut === 'half' && opened(); p.setPipeline(pPart); p.setVertexBuffer(0, bP); p.setIndexBuffer(bJ, 'uint32'); if (half) { const a = 6 * (RIM - 1) * ACROSS; for (const at of [0, partI.length / 2]) p.drawIndexed(a / 2, 1, at); } else p.drawIndexed(partI.length); p.setPipeline(pJi); p.setVertexBuffer(1, bZ); let first = 0; for (const k of kinds) { p.setVertexBuffer(0, k.v); p.setIndexBuffer(k.i, 'uint32'); if (half) k.of.forEach((s, i) => { if (!cutOff(s)) p.drawIndexed(k.count, 1, 0, 0, first + i); }); else p.drawIndexed(k.count, k.of.length, 0, 0, first); first += k.of.length; } const row = half ? order.filter(s => !cutOff(s)) : null; p.setPipeline(pCord); if (row) for (const s of row) p.draw(6 * SEG, 2, 0, 2 * s); else p.draw(6 * SEG, 2 * NS); if (!t && st.halves) { p.setPipeline(pHalf); if (row) for (const s of row) for (const k of [0, 2 * NS]) p.draw(6 * SEG, 2, 0, k + 2 * s); else p.draw(6 * SEG, 4 * NS); } }); p.end(); dev.queue.submit([enc.finish()]);
    const key = `${tiles}${cols}`; if (key !== shown) { shown = key; names.style.gridTemplateColumns = `repeat(${cols}, 1fr)`; names.innerHTML = tiles.length > 1 ? tiles.map(t => `<span>${t ? `${label(t - 1)} Hz` : 'All together'}</span>`).join('') : ''; }
    meters(now); const busy = (!drive && hands(cam.m, rectW / cols, rectH / rows, heard)) || (st.mode && st.move) || !still || queue.length || loud.some(v => v > 0) || big.some((v, b) => v * gains[b] > 1e-4); if (busy) wake(); else last = 0;
  }

  // ---- where the hands are ----
  const hits = [], mk = q('.vib-marks'), h2 = mk.getContext('2d'), spot = (m, p, w, h) => { const c = r => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]; return [(c(0) / c(3) * .5 + .5) * w, (.5 - c(1) / c(3) * .5) * h]; };
  function hands(m, w, h, heard) {                                               // pictures of the pick and the fingers, in the first tile; true while something is shown
    const d = Math.min(2, devicePixelRatio || 1); if (mk.width !== Math.round(rectW * d) || mk.height !== Math.round(rectH * d)) { mk.width = Math.round(rectW * d); mk.height = Math.round(rectH * d); } h2.setTransform(1, 0, 0, 1, 0, 0); h2.clearRect(0, 0, mk.width, mk.height); h2.setTransform(d, 0, 0, d, 0, 0);
    const word = (t, x, y) => { h2.font = '600 14px ui-sans-serif, system-ui, sans-serif'; h2.textBaseline = 'middle'; h2.lineWidth = 4; h2.strokeStyle = 'rgba(20,12,8,.85)'; h2.strokeText(t, x, y); h2.fillStyle = '#fff'; h2.fillText(t, x, y); }, shape = (f, w = 2) => { h2.beginPath(); f(); h2.fillStyle = '#fff'; h2.fill(); h2.lineWidth = w; h2.strokeStyle = 'rgba(20,12,8,.85)'; h2.stroke(); }; let any = false;
    for (let i = hits.length - 1; i >= 0; i--) { const a = hits[i], age = heard - a.t; if (age < 0) { any = true; continue; } if (age > .8) { hits.splice(i, 1); continue; } if (cutOff(a.s)) continue; any = true; const [x, y] = spot(m, onString(a.s, Ls[a.s], x0 + a.x), w, h); h2.globalAlpha = Math.min(1, (0.8 - age) * 2.5); h2.lineWidth = 2.5; h2.strokeStyle = '#fff'; h2.beginPath(); h2.arc(x, y, 5 + 26 * Math.min(1, age * 2.2), 0, 7); h2.stroke();
      shape(() => { h2.moveTo(x, y); h2.lineTo(x - 6, y + 15); h2.lineTo(x - 5, y + 25); h2.quadraticCurveTo(x, y + 29, x + 5, y + 25); h2.lineTo(x + 6, y + 15); h2.closePath(); }); if (a.touch) { const [u, v] = spot(m, onString(a.s, Ls[a.s], x0 + Ls[a.s] * a.touch), w, h); shape(() => h2.ellipse(u, v - 8, 7, 9, 0, 0, 7)); h2.textAlign = 'left'; word('touch', u + 13, v - 9); } h2.globalAlpha = 1; }
    for (let s = 0; s < NS; s++) { const b = bend[s]; if (Math.abs(b) < .12 || cutOff(s)) continue; any = true; const xB = x0 + Ls[s], [x, y0, z] = onString(s, Ls[s], xB + .25 * (x1 - xB)), [u, v] = spot(m, [x, y0, z - Math.max(0, b) * .007], w, h), [bx, by] = spot(m, tip[s] ? [xB, ...tip[s]] : [xB, y0, z], w, h), l = Math.hypot(bx - u, by - v) || 1, [ax, ay] = b > 0 ? [0, 1] : [(bx - u) / l, (by - v) / l], n = 10 + 9 * Math.min(2, Math.abs(b)), o = b > 0 ? -n - 8 : 8;
      shape(() => { const P = (f, g) => [u + ax * (o + f) - ay * g, v + ay * (o + f) + ax * g]; h2.moveTo(...P(0, 3)); h2.lineTo(...P(n - 9, 3)); h2.lineTo(...P(n - 9, 8)); h2.lineTo(...P(n, 0)); h2.lineTo(...P(n - 9, -8)); h2.lineTo(...P(n - 9, -3)); h2.lineTo(...P(0, -3)); h2.closePath(); }); shape(() => h2.ellipse(u, v, 7, 7, 0, 0, 7)); h2.textAlign = 'right'; word(`${b > 0 ? 'push +' : 'pull −'}${Math.round(Math.abs(b) * 10) / 10}`, u - 13, v - (b > 0 ? 8 : 12)); }
    return any;
  }

  // ---- the five ranges: button, live meter, how much it is enlarged and slowed ----
  const label = b => `${RANGES[b][0] === 75 ? 80 : RANGES[b][0].toLocaleString('en')}–${(RANGES[b][1] === 5001 ? 5000 : RANGES[b][1]).toLocaleString('en')}`;
  const btn = RANGES.map((r, b) => { const e = document.createElement('button'); e.type = 'button'; e.setAttribute('aria-pressed', 'false'); e.innerHTML = `<span class="vib-h"><i style="background:${r[2]}"></i>${label(b)} Hz</span><canvas aria-hidden="true"></canvas><span class="vib-x"></span>`; e.addEventListener('click', () => { st.solo = st.solo === b ? -1 : b; sync(); }); q('.vib-ranges').append(e); return { e, c: e.querySelector('canvas'), x: e.querySelector('.vib-x') }; });
  function meters(now) {                                                        // live spectrum of the wood's movement: place = frequency, height = size over 50 dB
    for (let b = 0; b < NB; b++) { const c = btn[b].c, w = c.clientWidth, h = c.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w) continue; if (c.width !== Math.round(w * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.fillStyle = RANGES[b][2]; const [lo, hi] = RANGES[b]; if (now_) { const X = v => Math.log(v / lo) / Math.log(hi / lo) * w; specTop[b] *= .995; for (let i = now_.lim[b]; i < now_.lim[b + 1]; i++) specTop[b] = Math.max(specTop[b], now_.spec[i]); for (let i = now_.lim[b]; i < now_.lim[b + 1]; i++) { const y = 1 + 10 * Math.log10(now_.spec[i] / specTop[b] + 1e-9) / 50, l = Math.max(0, X((i - .5) * now_.hz)), q = Math.min(w, X((i + .5) * now_.hz)); if (y > 0 && !still) g.fillRect(l, h * (1 - y), Math.max(1, q - l - (q - l > 4 ? 2 : 0)), h); } } g.fillRect(0, h - 1, w, 1); }
    if (now - textAt < 350) return; textAt = now; for (let b = 0; b < NB; b++) { const c = Math.sqrt(RANGES[b][0] * RANGES[b][1]), t = st.mode ? (b === oneRange() ? 'shown now' : 'not shown') : peak[b] > 1.1e-11 && mesh ? `${short(gains[b] * st.amp)}× larger, ${st.move ? `${short(c / slow(c) / st.speed)}× slower` : 'frozen'}` : 'quiet'; if (btn[b].x.textContent !== t) btn[b].x.textContent = t; }
    const t = st.mode ? oneText() : !mesh && lastT ? 'The “Simple guess” body has no 3D shape, so only the strings are shown. Choose the 3D koto to see the wood.' : st.true ? 'All ranges are enlarged equally. The high tones nearly vanish because they move the wood hundreds of times less.' : st.halves ? 'Each string is the sum of two travelling waves: orange runs away from the bridge, blue runs back. Where they always cancel, the string seems to stand still.' : `Wood: every range has its own enlargement, shown above. Strings: ${speak > 2e-6 ? `${short((st.solo >= 0 ? cordGains[st.solo] : cordGain) * st.amp)}× larger.` : 'waiting for a pluck.'} Colour shows which range moves the wood most at each spot.`; if (note.textContent !== t) note.textContent = t;
  }
  // ---- looking inside, and single resonances ----
  let inner = null, stage_ = 0; const open_ = () => st.cut !== 'whole' || st.lines || st.air, opened = () => !!inner?.v && open_(), cutOff = s => opened() && (st.cut === 'lid' || st.cut === 'half' && Yof(s) > 1e-6), facts = q('.vib-facts');
  const oneText = () => { const a = B.air[st.mode - 1]; return `Resonance ${st.mode} of ${K}, at ${Math.round(f[st.mode - 1])} Hz. ${a > .6 ? `Mostly the air moves.${st.air ? '' : ' Show the air inside to see where its pressure builds up.'}` : a > .2 ? 'Wood and air move together.' : 'Mostly the wood moves.'} ${st.air ? 'Orange and blue air have opposite pressures.' : 'A bridge on a still, uncoloured spot hardly drives this one.'}`; };
  async function look() {
    const me = ++stage_; facts.hidden = !open_(); if (open_()) { try { inner ??= await bricks(X); } catch (e) { facts.textContent = `The inside could not be loaded: ${e.message}`; return; } if (me !== stage_ || broken) return; facts.textContent = inner.facts; const d = inner.faces(st); inner.v?.destroy(); inner.v = buf(d, G.VERTEX); inner.count = d.length / 8; } sync();
  }
  if (!drive) {
    const cuts = root.querySelectorAll('input[name=vib-cut]'), slider = q('.vib-mode'), out = q('.vib-mode-out'); cuts.forEach(i => i.addEventListener('change', () => { st.cut = i.value; look(); }));
    root.querySelectorAll('[data-in]').forEach(i => i.addEventListener('change', () => { st[i.dataset.in] = i.checked; if (st.air && st.cut === 'whole') { st.cut = 'lid'; cuts.forEach(c => { c.checked = c.value === 'lid'; }); } look(); }));
    slider.addEventListener('input', () => { st.mode = +slider.value; oneTurn = 0; const t = st.mode ? `${Math.round(f[st.mode - 1])} Hz` : 'off'; out.textContent = t; slider.setAttribute('aria-valuetext', t); if (st.air) look(); else sync(); });
  }
  function sync() { btn.forEach((b, i) => b.e.setAttribute('aria-pressed', st.solo === i)); textAt = 0; wake(); }
  root.querySelectorAll('input[name=vib-lay]').forEach(i => i.addEventListener('change', () => { st.lay = i.value; st.solo = -1; sync(); })); root.querySelectorAll('[data-k]').forEach(i => i.addEventListener('input', () => { st[i.dataset.k] = i.type === 'checkbox' ? i.checked : +i.value; sync(); }));

  const near = q('.vib-near'); near.addEventListener('click', () => { const on = near.getAttribute('aria-pressed') !== 'true'; near.setAttribute('aria-pressed', on); Object.assign(st, on ? { yaw: -.95, pitch: .4, roll: 0, dist: .36, cx: .44 } : { yaw: -.36, pitch: .5, roll: 0, dist: 1, cx: .82 }); wake(); });

  // ---- turning and zooming ----
  if (drive) cv.removeAttribute('tabindex');
  const ptr = new Map(); let gap = 0; if (!drive) {                                // the koto only tips toward or away from you, so its long axis never moves on the picture
  const tip = d => { st.roll = Math.max(-1.5 - st.pitch, Math.min(1.4 - st.pitch, st.roll - d)); wake(); }, slide = d => { if (st.dist < .9) { st.cx = Math.max(0, Math.min(1.82, st.cx + d * st.dist * 1.6)); wake(); } }, zoom = k => { st.dist = Math.max(.15, Math.min(2.5, st.dist * k)); wake(); };
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); gap = 0; }); cv.addEventListener('pointermove', e => { const a = ptr.get(e.pointerId); if (!a) return; const b = [e.clientX, e.clientY]; if (ptr.size === 1) { tip((a[1] - b[1]) * .008); slide((b[0] - a[0]) / cv.clientWidth); } ptr.set(e.pointerId, b); if (ptr.size === 2) { const [u, v] = [...ptr.values()], g = Math.hypot(u[0] - v[0], u[1] - v[1]); if (gap) zoom(gap / g); gap = g; } }); for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => { ptr.delete(e.pointerId); gap = 0; });
  cv.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(Math.exp(e.deltaY * .008)); }, { passive: false });      // a pinch on the trackpad zooms; plain scrolling moves the page
  cv.addEventListener('keydown', e => { const k = { ArrowLeft: () => slide(-.06), ArrowRight: () => slide(.06), ArrowUp: () => tip(.1), ArrowDown: () => tip(-.1), '+': () => zoom(.9), '=': () => zoom(.9), '-': () => zoom(1.1) }[e.key]; if (k) { e.preventDefault(); e.stopPropagation(); k(); } }); }

  const lengths = L => { L.forEach((v, s) => seat(s, v)); dev.queue.writeBuffer(bZ, 0, stand); dev.queue.writeBuffer(bN, 0, link); wake(); };
  const edges = [...RANGES.map(r => r[0]), 5001], hear = m => { if (m.hits?.length) hits.push(...m.hits); if (sent > 3) { sound.later({ type: 'spare', a: m.look }); return; } sent++; worker.postMessage({ ...m, fs: sound.ctx.sampleRate, edges, wave: WAVE, loops: NW, harmonics: NH }, [m.look.buffer]); }; sound.watch(hear, B.keep); new ResizeObserver(wake).observe(cv); msg.hidden = true;
  skin({}); return { st, lengths, skin, wake, sync, frame, pace, on(v) { sound.watch(v ? hear : null, B.keep); if (v) wake(); }, debug: { frame, device: dev, amp, turn, big, peak, gains, mag, ph, loud, f, queue, head, get now() { return now_; } }, close() { closed = true; sound.watch(null); worker.terminate(); broken = true; dev.destroy(); root.replaceChildren(); } };
}

// Puts the view into a foldable section: loaded when first opened, idle while folded.
export function foldView(sound, start) {
  const box = document.getElementById('vibFold'), q = { view: null, lengths(L) { q.view?.lengths(L); } }; let begun = false; try { if (localStorage.getItem('vib') === 'shut') box.open = false; } catch { /* private window */ }
  const go = async () => { try { localStorage.setItem('vib', box.open ? 'open' : 'shut'); } catch { /* private window */ } if (box.open && !begun) { begun = true; q.view = await bodyView(document.getElementById('vib'), { sound }); q.view?.lengths(start()); } q.view?.on(box.open); }; box.addEventListener('toggle', go); if (box.open) go(); return q;
}

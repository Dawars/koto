// Looking inside the koto in the live 3D view: the solver's own bricks (body_fem/export_view.py), cut open, with the braces and the air.
// They move with the skin of body-view.js: every corner follows the closest point of the outer wood, so the cut koto vibrates with the sound too.
import { binary } from './binary.js';
const AIR = 3;                                                                  // kinds: 0 shell, back and sides, 1 brace, 2 end wood, 3 air, 4 soundhole

export const PANEL = `<div class="vib-bar vib-look"><div class="seg cut" role="radiogroup" aria-label="Look inside"><label><input type="radio" name="vib-cut" value="whole" checked><span>Whole</span></label><label><input type="radio" name="vib-cut" value="lid"><span>Top removed</span></label><label><input type="radio" name="vib-cut" value="half"><span>Cut in half</span></label></div>
  <label class="check"><input type="checkbox" data-in="lines"> Show the bricks</label><label class="check"><input type="checkbox" data-in="air"> Show the air inside</label><label class="inline">One resonance <input type="range" class="vib-mode" min="0" max="48" step="1" value="0"><output class="vib-mode-out">off</output></label></div>`;

// Added to the shader of body-view.js. t.on[1].y: swing of the air pressure, t.on[1].z: lines round the bricks.
export const BRICK = `
struct C { @builtin(position) p: vec4f, @location(0) w: vec3f, @location(1) uv: vec2f, @location(2) @interpolate(flat) kind: f32, @location(3) g: vec4f, @location(4) pr: f32, @location(5) x: vec3f };
@vertex fn brick(@location(0) x: vec3f, @location(1) q: vec3f, @location(2) v: u32, @location(3) pr: f32) -> C {
  var o: C; o.w = x; o.g = vec4f(0.); if (q.z < 2.5) { o.w += shift(v); o.g = glow(v); } o.p = t.mvp * vec4f(o.w, 1.); o.uv = q.xy; o.kind = q.z; o.pr = pr * t.on[1].y; o.x = x; return o; }
@fragment fn cell(i: C) -> @location(0) vec4f {
  var n = normalize(cross(dpdx(i.w), dpdy(i.w))); let v = normalize(t.eye.xyz - i.w); if (dot(n, v) < 0.) { n = -n; } let figure = grain(i.x);
  let e = min(i.uv, 1. - i.uv); let fw = fwidth(i.uv); let edge = (1. - min(smoothstep(0., fw.x * 1.2, e.x), smoothstep(0., fw.y * 1.2, e.y))) * t.on[1].z;
  var c = vec3f(.40, .25, .125) * mix(1., figure, .6); if (i.kind > .5 && i.kind < 1.5) { c = vec3f(.19, .075, .028) * mix(1., figure, .4); } if (i.kind > 1.5 && i.kind < 2.5) { c = vec3f(.27, .15, .07) * mix(1., figure, .5); }
  if (i.kind > 2.5) { c = mix(vec3f(.62, .68, .64), select(vec3f(.02, .10, .42), vec3f(.55, .10, .015), i.pr > 0.), clamp(abs(i.pr), 0., 1.)); }
  let l = .34 + .75 * max(dot(n, normalize(vec3f(-.45, .35, .85))), 0.) + .25 * pow(max(dot(n, v), 0.), 3.); let a = i.g.w * t.tint.w;
  c = c * l * (1. - .45 * a) + i.g.xyz * a * (.16 + .62 * l); return vec4f(pow(c * (1. - .7 * edge), vec3f(1. / 2.2)), 1.); }`;

// X: points of the outer wood. faces(look): corners of all visible brick faces, 8 numbers each: place, position on the face and kind, closest skin point, air pressure.
export async function bricks(X) {
  const buf = await binary('mesh-view'), hl = new Uint32Array(buf, 0, 1)[0], H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))); let o = 4 + hl; const take = (T, n) => { const a = new T(buf, o, n); o += a.byteLength; return a; };
  const V = Float32Array.from(take(Float32Array, H.nv * 3)), E = take(Uint32Array, H.ne * 8), P = take(Int16Array, H.nm * H.nv), K = take(Uint8Array, H.ne); for (let i = 1; i < V.length; i += 3) V[i] *= -1;      // mirrored like the skin
  const near = new Uint32Array(H.nv); for (let v = 0; v < H.nv; v++) { let m = 1e9; for (let i = 0; i < X.length; i += 3) { const d = (X[i] - V[3 * v]) ** 2 + (X[i + 1] - V[3 * v + 1]) ** 2 + (X[i + 2] - V[3 * v + 2]) ** 2; if (d < m) { m = d; near[v] = i / 3; } } }
  const cen = Array.from({ length: H.ne }, (_, e) => { const c = [0, 0, 0]; for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) c[k] += V[3 * E[8 * e + i] + k] / 8; return c; });
  const layer = new Uint8Array(H.ne), col = new Map(); cen.forEach((c, e) => { const k = `${c[0].toFixed(3)} ${Math.round(c[1] * 500)}`; (col.get(k) ?? col.set(k, []).get(k)).push(e); }); for (const a of col.values()) a.sort((p, q) => cen[p][2] - cen[q][2]).forEach((e, i) => { layer[e] = i; });      // 0 is the back, 1-2 the hollow, 3-4 the shell
  const key = Array.from({ length: 6 * H.ne }, (_, i) => H.faces[i % 6].map(j => E[8 * Math.floor(i / 6) + j]).sort((a, b) => a - b).join()), UV = [[0, 0], [1, 0], [1, 1], [0, 1]], solid = K.reduce((n, k) => n + (k < AIR), 0);
  return {
    facts: `This is the exact mesh the sound was computed from: ${solid.toLocaleString('en')} bricks of paulownia (${H.wood} kg) and ${(H.ne - solid).toLocaleString('en')} of air, ${H.dofs.toLocaleString('en')} unknowns, ${H.modes} resonances below 5,000 Hz. Inner parts are drawn moving like the outer wood closest to them.`,
    faces({ cut, air, mode }) {
      const isAir = e => K[e] >= AIR, show = e => !(cut === 'half' && cen[e][1] > 0) && !(cut === 'lid' && layer[e] >= 3) && (air || !isAir(e)), seen = new Map();      // a face shows when no visible neighbour is behind it
      for (let e = 0; e < H.ne; e++) if (show(e)) for (let f = 0; f < 6; f++) { const k = key[6 * e + f], q = seen.get(k); if (q === undefined) seen.set(k, 6 * e + f); else if (isAir(Math.floor(q / 6)) === isAir(e)) seen.delete(k); }
      const d = new Float32Array(seen.size * 48), u = new Uint32Array(d.buffer); let i = 0;
      for (const id of seen.values()) { const e = Math.floor(id / 6), c = H.faces[id % 6].map(j => E[8 * e + j]); for (const j of [0, 1, 2, 0, 2, 3]) { const v = c[j]; d.set([V[3 * v], V[3 * v + 1], V[3 * v + 2], ...UV[j], K[e], 0, mode && isAir(e) ? P[(mode - 1) * H.nv + v] / 32767 : 0], i); u[i + 6] = near[v]; i += 8; } }
      return d;
    },
  };
}

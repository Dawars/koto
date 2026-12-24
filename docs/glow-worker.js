// The live glow of the big screen, worked out beside the page: what the wood really does just now, as a small picture of its top (along the koto W, across H), which glow-bake.js lays on
// the koto in place of the stored ones. In: what the audio thread sees of the body, 23 times a second (watch in koto-processor.js). It needs no WebGPU.
import { analyse } from './body-worker.js'; import { NB, EDGES, glowOf, lift } from './glow-light.js';
export const W = 80, H = 12, LONG = 1.84, WIDE = .125, NC = W * H;
const SIGMA = .014, CUT = .02;      // SIGMA: metres; a spot of the solver's koto counts softly around itself. CUT: a resonance below this share of the strongest one in its range is left out
// FLOOR: the biggest swing of each range in a single pluck of middle strength, the quietest of the 13 strings. What is quieter than that glows less, instead of being blown up to full light.
export const FLOOR = [2.9e-8, 5.5e-8, 3.5e-8, 7.2e-9, 2.4e-10];
// The shapes of the glow's resonances (body-glow.bin) on the cells of the picture: for each resonance and cell how far it moves, along x, y and z.
export function shapesOf(ab) {
  const hl = new Uint32Array(ab, 0, 1)[0], h = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, hl))); let o = 4 + hl; const take = (T, n) => { const a = new T(ab, o, n); o += a.byteLength; return a; };
  const X = take(Float32Array, 3 * h.n); take(Uint32Array, 4 * h.quads); take(Float32Array, h.K); const air = take(Float32Array, h.K), top = take(Float32Array, h.K), s = take(Int8Array, 3 * h.n * h.K), U = new Float32Array(3 * NC * h.K), wt = new Float32Array(NC), near = [];
  for (let i = 0; i < h.n; i++) { const x = X[3 * i], y = -X[3 * i + 1]; if (X[3 * i + 2] < .04) continue; const u = x / LONG * (W - 1), v = (y / WIDE + 1) / 2 * (H - 1);      // y: mirrored across, so that the plucking end is on the player's right
    for (let q = Math.max(0, Math.floor(v - 3)); q <= Math.min(H - 1, Math.ceil(v + 3)); q++) for (let p = Math.max(0, Math.floor(u - 3)); p <= Math.min(W - 1, Math.ceil(u + 3)); p++) { const dx = (p - u) * LONG / (W - 1), dy = (q - v) * 2 * WIDE / (H - 1), w = Math.exp(-(dx * dx + dy * dy) / (2 * SIGMA * SIGMA)); if (w > .02) { near.push(i, q * W + p, w); wt[q * W + p] += w; } } }
  for (let k = 0; k < h.K; k++) for (let j = 0; j < near.length; j += 3) { const c = near[j + 1], w = near[j + 2] / wt[c] * top[k] / 127, a = 3 * (k * h.n + near[j]), b = 3 * (k * NC + c); U[b] += s[a] * w; U[b + 1] += s[a + 1] * w; U[b + 2] += s[a + 2] * w; }
  return { K: h.K, keep: h.keep, air: Float32Array.from(air), U, wood: Uint8Array.from(wt, w => w > .05 ? 1 : 0) };
}
// One koto: its glow from picture to picture. Each range is measured against the biggest it was lately, as in body-view.js.
export function createGlow({ K, air, U, wood }) {
  const peak = Float64Array.from(FLOOR), re = new Float32Array(3 * NC), im = new Float32Array(3 * NC), far = new Float32Array(NB * NC), g = new Float64Array(NB); let last = 0;
  // m: what analyse() found. Out: the light added to each cell, red, green, blue from 0 to 255.
  return ({ size, freq, time, hz }, t = 0) => {
    const dt = Math.max(0, Math.min(5, t - last)), pic = new Uint8Array(3 * NC); last = t; far.fill(0);
    for (let b = 0; b < NB; b++) {
      let e = 0, most = 0; for (let k = 0; k < K; k++) { const v = size[b * K + k]; e += v * v * (1 - .7 * air[k]); if (v > most) most = v; } peak[b] = Math.max(FLOOR[b], Math.sqrt(e / 6.6) * 3, peak[b] * Math.exp(-dt / 25)); if (!(most > 1e-5 * peak[b])) continue;
      // Resonances driven by the same overtone keep their true timing against each other, so they add up with it; different overtones add up as if their timing were random.
      const by = new Map(); for (let k = 0; k < K; k++) { const j = b * K + k; if (size[j] < CUT * most) continue; const n = Math.round(freq[j] / hz); if (!by.has(n)) by.set(n, []); by.get(n).push(k); }
      for (const list of by.values()) { re.fill(0); im.fill(0); for (const k of list) { const j = b * K + k, c = size[j] * Math.cos(time[j]), s = size[j] * Math.sin(time[j]), o = 3 * k * NC; for (let i = 0; i < 3 * NC; i++) { const u = U[o + i]; re[i] += u * c; im[i] += u * s; } }
        for (let p = 0, i = 0; p < NC; p++, i += 3) far[b * NC + p] += re[i] * re[i] + re[i + 1] * re[i + 1] + re[i + 2] * re[i + 2] + im[i] * im[i] + im[i + 1] * im[i + 1] + im[i + 2] * im[i + 2]; }
    }
    for (let p = 0; p < NC; p++) { if (!wood[p]) continue; for (let b = 0; b < NB; b++) g[b] = Math.min(1.2, Math.sqrt(far[b * NC + p]) / peak[b]); const { c, a } = glowOf(g); if (a < .003) continue; const l = lift(c, a); for (let i = 0; i < 3; i++) pic[3 * p + i] = Math.min(255, Math.round(255 * l[i])); }
    return pic;
  };
}
// body: the file, first. Then look by look: { look, K, t, fs, wave, loops, harmonics }. Back: { pic, t, took: ms it needed, look: the memory, to be used again }.
if (typeof WorkerGlobalScope !== 'undefined') { let glow = null; self.onmessage = ({ data: m }) => { if (m.body) { const S = shapesOf(m.body); glow = createGlow(S); self.postMessage({ keep: S.keep }); return; } const t0 = performance.now(), pic = glow(analyse({ ...m, edges: EDGES }), m.t); self.postMessage({ pic, t: m.t, took: performance.now() - t0, look: m.look }, [pic.buffer, m.look.buffer]); }; }

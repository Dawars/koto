// The glow on the wood for kotos drawn without WebGPU (the still and the flat koto, and every koto of the big screen in together.html): worked out beforehand.
// Each string is plucked once on the simulated koto (all resonances, tuned to hirajoshi). The movement of the body is taken apart into the five ranges as for the live
// glow (body-worker.js), and the glow of body-view.js is worked out from it on the top of the wood, as the light it adds there, at the brightest moment of the note.
// Out: glow.png, a picture of 13 strips, each the top of the koto seen from above (along: x 0 to 1.82 m, across: y -0.125 to 0.125 m), and glow.json, how strong each one is over time. node tools/bake_glow.mjs (needs ffmpeg)
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url'; import { gunzipSync } from 'node:zlib';
import { KotoEngine, WAVE } from '../koto-engine.js'; import { meshBody, tuningLengths, NS } from '../koto-model.js'; import { analyse } from '../body-worker.js';
const at = n => fileURLToPath(new URL(`../${n}`, import.meta.url)), raw = n => { const f = readFileSync(at(n)); return f.buffer.slice(f.byteOffset, f.byteOffset + f.byteLength); };
export const RANGES = [[75, 200], [200, 450], [450, 1000], [1000, 2200], [2200, 5001]], REACH = [.034, .028, .021, .015, .011], GLOW = ['#c8321e', '#ee5a26', '#ff8a3c', '#ffbe66', '#ffeec4'];      // as in body-view.js and game-stage.js
export const W = 120, H = 16, LONG = 1.82, WIDE = .125, STEP = 2048 / 48000, KEY = .06;      // a strip: W along the koto, H across; KEY: the moment baked, in seconds after the pluck
const fs = 48000, VEL = .7, SECONDS = 3, NB = RANGES.length, NW = 4 * NS, NH = WAVE / 2 - 8, edges = [...RANGES.map(r => r[0]), 5001];

// The glow's resonances and their shapes, read as body-view.js reads them (mirrored across, so that the plucking end is on the player's right).
function glowBody() {
  const b = gunzipSync(Buffer.from(raw('body-glow.bin.gz'))), ab = b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), hl = new Uint32Array(ab, 0, 1)[0], h = JSON.parse(new TextDecoder().decode(new Uint8Array(ab, 4, hl))); let o = 4 + hl; const take = (T, n) => { const a = new T(ab, o, n); o += a.byteLength; return a; };
  const X = Float32Array.from(take(Float32Array, 3 * h.n)); take(Uint32Array, 4 * h.quads); take(Float32Array, h.K); const air = take(Float32Array, h.K), top = take(Float32Array, h.K), s = take(Int8Array, 3 * h.n * h.K);
  for (let i = 0; i < h.n; i++) X[3 * i + 1] *= -1; return { n: h.n, K: h.K, keep: h.keep, X, air, top, s };
}

// One pluck: the size of every glow resonance in every range, every 43 ms, as the audio thread and body-worker.js would report it.
function pluck(s, body, G) {
  const e = new KotoEngine(fs, { body, lengths: tuningLengths('hirajoshi') }), K = G.K, where = Int32Array.from({ length: body.modes.length }, (_, j) => G.keep.indexOf(j)), l = new Float32Array(128), r = new Float32Array(128), out = [];
  e.pluck(s, VEL); for (let tick = 0; tick * 128 < SECONDS * fs; tick++) { const b = tick % 16; if (b === 0) e.burst = { a: new Float32Array(e.lookSize(K)), n: 0, K, at: where }; e.process(l, r, 128);
    if (b === 7) { const a = e.burst.a; e.burst = null; e.lookStrings(a, 256 * K); { const m = analyse({ look: a, K, fs, edges, wave: WAVE, loops: NW, harmonics: NH }); out.push({ size: m.size, freq: m.freq, time: m.time, hz: m.hz }); } } }
  return out;
}

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), COL = GLOW.map(rgb), smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// The glow of one spot from how far each range moves it (0..1), as glow() in body-view.js: the range that moves it most sets the colour. Out: colour and how strongly it shows.
// What the glow adds to the wood. body-view.js adds it in linear light, which brightens a dark wood far more than a plain layer would: c = wood^2.2 (1 - .45 a) + glow a k 1.4,
// with k about .56 where the wood is well lit. Here worked out against the wood of the still koto, to be added with 'lighter' on the canvas.
export const WOOD = [.47, .33, .22]; export const lift = (c, a) => WOOD.map((w, i) => Math.max(0, (w ** 2.2 * (1 - .45 * a) + c[i] * a * .56 * 1.4) ** (1 / 2.2) - w));
export function glowOf(g) { const c = [0, 0, 0]; let w = 0; for (let b = 0; b < NB; b++) { const q = g[b] ** 6; for (let i = 0; i < 3; i++) c[i] += COL[b][i] * q; w += q; } const r = w ** (1 / 6), a = 1 - Math.exp(-2.6 * r * smooth(0, .12, r)); return { c: c.map(v => Math.min(1, 1.25 * v / Math.max(w, 1e-12))), a: a * a * .95 }; }

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const body = meshBody(raw('body-mesh.bin')), G = glowBody(), K = G.K, runs = Array.from({ length: NS }, (_, s) => pluck(s, body, G));
  // As in body-view.js: each range is measured against the biggest it was lately. Here that is the note itself, as when one string is plucked alone.
  const big = size => Array.from({ length: NB }, (_, b) => { let e = 0; for (let k = 0; k < K; k++) e += size[b * K + k] ** 2 * (1 - .7 * G.air[k]); return Math.sqrt(e / 6.6) * 3; }), peak = new Float64Array(NB);
  // Spots on the top of the wood, and how much each one counts in each cell of the strip: a soft round mark of about 1.5 cm, so that the strip is smooth between the spots.
  const SIGMA = .014, spots = []; for (let i = 0; i < G.n; i++) { const [x, y, z] = [0, 1, 2].map(j => G.X[3 * i + j]); if (z < .04) continue; const u = x / LONG * (W - 1), v = (y / WIDE + 1) / 2 * (H - 1), cells = [];
    for (let q = Math.floor(v - 3); q <= Math.ceil(v + 3); q++) for (let p = Math.floor(u - 4); p <= Math.ceil(u + 4); p++) { if (p < 0 || p >= W || q < 0 || q >= H) continue; const dx = (p - u) * LONG / (W - 1), dy = (q - v) * 2 * WIDE / (H - 1), w = Math.exp(-(dx * dx + dy * dy) / (2 * SIGMA * SIGMA)); if (w > .02) cells.push(q * W + p, w); } spots.push([i, cells]); }
  // How far range b moves spot i. Resonances driven by the same overtone keep their true timing against each other (lockPhases in body-view.js), so they add up
  // with it; different overtones add up as if their timing were random.
  const swing = ({ size, freq, time, hz }, b, i) => { const by = new Map(); for (let k = 0; k < K; k++) { const j = b * K + k, v = size[j] * G.top[k]; if (v < 1e-13) continue; const o = 3 * (k * G.n + i), g = Math.round(freq[j] / hz), c = Math.cos(time[j]), sn = Math.sin(time[j]); let a = by.get(g); if (!a) by.set(g, a = new Float64Array(6)); for (let d = 0; d < 3; d++) { const x = G.s[o + d] / 127 * v; a[d] += x * c; a[d + 3] += x * sn; } }
    let e = 0; for (const a of by.values()) for (const x of a) e += x * x; return Math.sqrt(e) / peak[b]; };
  const pic = new Uint8Array(W * H * NS * 4), loud = [];
  for (let s = 0; s < NS; s++) {
    peak.fill(1e-11); for (const { size } of runs[s]) big(size).forEach((v, b) => { peak[b] = Math.max(peak[b], v); }); const run = runs[s], level = run.map(({ size }) => big(size).reduce((a, v, b) => Math.max(a, v / peak[b]), 0)); loud.push(level.map(v => +v.toFixed(3)));
    { const size = run[Math.round(KEY / STEP)], sum = new Float64Array(W * H * 4), wt = new Float64Array(W * H);
      for (const [i, cells] of spots) { const { c, a } = glowOf(Array.from({ length: NB }, (_, b) => swing(size, b, i))); for (let j = 0; j < cells.length; j += 2) { const p = cells[j], w = cells[j + 1]; for (let k = 0; k < 3; k++) sum[4 * p + k] += c[k] * a * w; sum[4 * p + 3] += a * w; wt[p] += w; } }
      const row = s * H; for (let p = 0; p < W * H; p++) { if (wt[p] < .05) continue; const a = sum[4 * p + 3] / wt[p], o = 4 * (row * W + p); const d = lift(Array.from({ length: 3 }, (_, j) => sum[4 * p + j] / wt[p] / Math.max(a, 1e-9)), a), m = Math.max(...d); if (m < 1 / 255) continue; for (let j = 0; j < 3; j++) pic[o + j] = Math.round(255 * d[j] / m); pic[o + 3] = Math.round(255 * m); } }
  }
  const tmp = join(tmpdir(), 'koto-glow.rgba'); writeFileSync(tmp, pic); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H * NS}`, '-i', tmp, '-pred', 'mixed', at('glow.png')]); unlinkSync(tmp);
  writeFileSync(at('glow.json'), JSON.stringify({ w: W, h: H, long: LONG, wide: WIDE, key: KEY, step: +STEP.toFixed(5), loud }));
  console.log(`glow.png ${readFileSync(at('glow.png')).length} bytes`);
}
(await import('./models.mjs')).made('glow.png');      // notes the versions of the models it was made with

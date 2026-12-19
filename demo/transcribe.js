// Finds koto plucks, pushes, pulls and harmonics in a recording. Works on mono audio at 22050 Hz; runs in a web worker or in node.
// 1 onsets -> 2 which pitches start there -> 3 all note strengths and the koto's own overtone levels fitted together -> 4 tuning and strings -> 5 bends.
import { PARTIALS } from './koto-partials.js'; import { inharmonicity, lengthFor } from './koto-model.js';
export const RATE = 22050; const N = 4096, HOP = 256, LO = 45, HI = 98, NB = 1100;   // 5.4 Hz bins up to 5.9 kHz
const mf = m => 440 * 2 ** ((m - 69) / 12);

function fft(re, im) {
  const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let l = 2; l <= n; l <<= 1) { const h = l >> 1, a = -2 * Math.PI / l, cr = Math.cos(a), ci = Math.sin(a); for (let i = 0; i < n; i += l) { let wr = 1, wi = 0; for (let k = i; k < i + h; k++) { const r = re[k + h] * wr - im[k + h] * wi, q = re[k + h] * wi + im[k + h] * wr; re[k + h] = re[k] - r; im[k + h] = im[k] - q; re[k] += r; im[k] += q; const t = wr * cr - wi * ci; wi = wr * ci + wi * cr; wr = t; } } }
}
// Magnitudes of one window that starts at sample a and is `len` long, on the 4096-point grid; a sine of height 1 reads 1.
function spec(x, a, len, bins = NB) {
  const re = new Float64Array(N), im = new Float64Array(N); let W = 0; for (let i = 0; i < len; i++) { const w = 0.5 - 0.5 * Math.cos(2 * Math.PI * (i + 0.5) / len); W += w; re[i] = (x[a + i] ?? 0) * w; } fft(re, im); const o = new Float32Array(bins); for (let k = 0; k < bins; k++) o[k] = 2 * Math.hypot(re[k], im[k]) / W; return o;
}
const hann = (d, w) => { const u = Math.abs(d) / w; if (u < 1e-6) return 1; if (u >= 2) return 0; if (Math.abs(u - 1) < 1e-6) return 0.5; return Math.abs(Math.sin(Math.PI * u) / (Math.PI * u) / (1 - u * u)); };   // peak shape; w = N / window length

export function onsets(x) {
  const n = 1024, F = Math.max(1, Math.floor((x.length - n) / HOP)), K = 372, flux = new Float32Array(F); let prev = [], top = 0; const fr = [];
  for (let i = 0; i < F; i++) { const re = new Float64Array(n), im = new Float64Array(n); for (let k = 0; k < n; k++) re[k] = x[i * HOP + k] * (0.5 - 0.5 * Math.cos(2 * Math.PI * k / n)); fft(re, im); const m = new Float32Array(K); for (let k = 6; k < K; k++) { m[k] = Math.hypot(re[k], im[k]); top = Math.max(top, m[k]); } fr.push(m); }
  for (let i = 2; i < F; i++) { let s = 0; for (let k = 6; k < K; k++) { const c = v => Math.log1p(3000 * v / top); const p = Math.max(c(fr[i - 2][k]), c(fr[i - 2][k - 1]), c(fr[i - 2][Math.min(K - 1, k + 1)])); s += Math.max(0, c(fr[i][k]) - p); } flux[i] = s / K; }
  const out = []; for (let i = 3; i < F - 3; i++) {
    if (flux[i] < flux[i - 1] || flux[i] <= flux[i + 1] || flux[i] < flux[i - 2] || flux[i] < flux[i + 2]) continue;
    const near = Array.from(flux.subarray(Math.max(0, i - 30), i + 30)).sort((a, b) => a - b), med = near[near.length >> 1]; if (flux[i] < med * 1.6 + 0.1) continue;
    const t = (i * HOP + n * 0.62) / RATE; if (out.length && t - out.at(-1).t < 0.045) { if (flux[i] > out.at(-1).w) out[out.length - 1] = { t, w: flux[i] }; } else out.push({ t, w: flux[i] });
  }
  return out;
}

// Reference pitch: the cents offset that best lines up strong spectral peaks with semitones.
export function tuningOffset(x, on) {
  let c = 0, s = 0; for (const o of on) { const S = spec(x, Math.round((o.t + 0.03) * RATE), 4096); let top = 0; for (const v of S) top = Math.max(top, v);
    for (let k = 25; k < 250; k++) if (S[k] > 0.25 * top && S[k] > S[k - 1] && S[k] >= S[k + 1]) { const a = Math.log(S[k - 1] + 1e-12), b = Math.log(S[k] + 1e-12), d = Math.log(S[k + 1] + 1e-12), f = (k + 0.5 * (a - d) / (a - 2 * b + d)) * RATE / N, m = 69 + 12 * Math.log2(f / 440); c += S[k] / top * Math.cos(2 * Math.PI * m); s += S[k] / top * Math.sin(2 * Math.PI * m); } }
  return Math.atan2(s, c) / (2 * Math.PI);
}

function makeBook(off) {                                                         // overtone positions, levels and decays for each pitch
  const A = {}; for (let m = LO; m <= HI; m++) { const p = PARTIALS[m] ?? PARTIALS[Math.min(98, Math.max(45, m))]; if (!p) continue; const f = mf(m + off), B = inharmonicity(lengthFor(f)), n = p[0].map((_, i) => i + 1); A[m] = { f, at: n.map(k => k * f * Math.sqrt((1 + B * k * k) / (1 + B)) * N / RATE), a: p[0].map(v => Math.max(v, 0.02)), d: [...p[1]] }; } return A;
}
// Non-negative fit of a spectrum by a few pitches (Kullback-Leibler, multiplicative steps).
function explain(D, book, ms, w, rounds = 60) {
  const T = ms.map(m => { const q = book[m], v = []; q.at.forEach((c, i) => { for (let k = Math.ceil(c - 2 * w); k <= c + 2 * w; k++) if (k > 0 && k < NB) v.push([k, q.a[i] * hann(k - c, w)]); }); return v; });
  const g = ms.map(() => 0.1), norm = T.map(v => v.reduce((s, q) => s + q[1], 0)); const M = new Float32Array(NB);
  for (let r = 0; r < rounds; r++) { M.fill(1e-7); T.forEach((v, i) => { for (const [k, a] of v) M[k] += g[i] * a; }); T.forEach((v, i) => { let s = 0; for (const [k, a] of v) s += a * D[k] / M[k]; g[i] *= s / (norm[i] * 1.03); }); }
  return g;
}

export function transcribe(x, { quality = 'high', scale = null, progress = () => {} } = {}) {
  let peak = 0; for (const v of x) peak = Math.max(peak, Math.abs(v)); if (peak < 1e-5) return { notes: [], tuning: null, off: 0 }; x = x.map(v => v / peak);
  const on = onsets(x); progress(0.15); if (!on.length) return { notes: [], tuning: null, off: 0 };
  const off = tuningOffset(x, on), book = makeBook(off), all = Object.keys(book).map(Number); let cand = [];
  on.forEach((o, i) => {
    const gap = (on[i + 1]?.t ?? o.t + 1) - o.t, len = Math.max(1400, Math.min(4096, Math.round((gap + 0.015) * RATE))), w = N / len, S1 = spec(x, Math.round((o.t + 0.008) * RATE), len), S0 = spec(x, Math.max(0, Math.round((o.t - 0.015) * RATE) - len), len);
    const D = new Float32Array(NB); let e = 0; for (let k = 14; k < NB; k++) { const p = Math.max(S0[k], S0[k - 1] * 0.9, (S0[k + 1] ?? 0) * 0.9); D[k] = Math.max(0, S1[k] - p); e = Math.max(e, D[k]); }
    if (e < 2e-4) return; const g = explain(D, book, all, w), top = Math.max(...g);
    all.forEach((m, j) => { if (g[j] > 0.07 * top && g[j] > 4e-4 && (g[j] >= (g[j - 1] ?? 0) && g[j] >= (g[j + 1] ?? 0))) cand.push({ t: o.t, m, g: g[j], rel: g[j] / top }); });
    if (i % 40 === 0) progress(0.15 + 0.35 * i / on.length);
  });
  if (quality === 'high') cand = joint(x, cand, book, progress); else cand = cand.filter(c => c.rel > 0.2 && !(overtone(c, cand)?.g * 0.85 > c.g));
  cand = tidy(cand); let tuning = findTuning(cand, scale); cand = tidy(cand, tuning); tuning = findTuning(cand, scale); const notes = assign(cand, tuning); progress(0.92); for (const n of notes) bend(x, n, off, notes); for (const n of notes) decide(n); progress(1);
  return { notes: notes.sort((a, b) => a.t - b.t || a.s - b.s), tuning, off, seconds: x.length / RATE };
}

const OVER = new Set([12, 19, 24, 28, 31, 34, 36]), overtone = (c, l) => l.reduce((b, q) => Math.abs(q.t - c.t) < 0.02 && OVER.has(c.m - q.m) && !(b?.g > q.g) ? q : b, null);
// Remove what is too soft for the music around it, and the soft clatter of the pick touching the string just before a pluck.
function tidy(cand, tuning) {
  const ev = []; for (const c of [...cand].sort((a, b) => a.t - b.t)) { if (ev.length && c.t - ev.at(-1).t < 0.02) { ev.at(-1).g = Math.max(ev.at(-1).g, c.g); ev.at(-1).l.push(c); } else ev.push({ t: c.t, g: c.g, l: [c] }); }
  const open = tuning && new Set(tuning.strings); return ev.flatMap((e, i) => {
    const near = ev.filter(q => Math.abs(q.t - e.t) < 2.5).map(q => q.g).sort((a, b) => a - b), ref = near[Math.floor(0.7 * (near.length - 1))], next = ev[i + 1]; if (next && next.t - e.t < 0.11 && e.g < 0.5 * next.g) return [];
    return e.l.filter(c => c.g > (!open ? 0.2 : open.has(c.m) ? 0.16 : 0.4) * ref && (!open || open.has(c.m) || c.g > 0.5 * e.g));
  });
}
// Fit the strengths of all candidate notes to the whole spectrogram at once, let each pitch learn this koto's overtone levels, drop what is not needed.
function joint(x, cand, book, progress) {
  const H = 512, F = Math.floor(x.length / H), V = []; for (let i = 0; i < F; i++) V.push(spec(x, i * H - 2048, N, NB)); progress(0.6);
  const build = () => { const by = {}; cand.sort((a, b) => a.t - b.t); for (const c of cand) (by[c.m] ??= []).push(c); for (const l of Object.values(by)) l.forEach((c, i) => { c.end = l[i + 1]?.t ?? Infinity; }); };
  const each = (c, fn) => { const q = book[c.m], t0 = c.t, i0 = Math.max(0, Math.ceil((t0 * RATE - 1500) / H)), i1 = Math.min(F - 1, Math.floor(Math.min(t0 + 1.6, c.end) * RATE / H)); for (let i = i0; i <= i1; i++) { const lag = i * H / RATE - t0, cover = Math.min(1, Math.max(0, 0.5 + lag * RATE / 3000)), env = cover * cover * (3 - 2 * cover); if (env <= 0) continue; for (let n = 0; n < q.at.length; n++) { const a = env * Math.exp(-q.d[n] * Math.max(0, lag)); if (a < 0.003) continue; const c0 = Math.round(q.at[n]); for (let k = c0 - 1; k <= c0 + 1; k++) if (k < NB) fn(i, k, n, a * hann(k - q.at[n], 1)); } } };
  const fit = (rounds, learn) => {
    build(); const M = V.map(() => new Float32Array(NB)), fill = () => { for (const m of M) m.fill(3e-5); for (const c of cand) { const A = book[c.m].a; each(c, (i, k, n, v) => { M[i][k] += c.g * A[n] * v; }); } };
    for (let r = 0; r < rounds; r++) {
      fill(); for (const c of cand) { const A = book[c.m].a; let up = 0, dn = 0; each(c, (i, k, n, v) => { const q = A[n] * v; up += q * V[i][k] / M[i][k]; dn += q; }); c.g *= up / (dn * 1.02 + 1e-9); }
      if (learn && r % 3 === 2) { fill(); const U = {}; for (const c of cand) { const u = U[c.m] ??= [new Float64Array(12), new Float64Array(12)]; each(c, (i, k, n, v) => { u[0][n] += c.g * v * V[i][k] / M[i][k]; u[1][n] += c.g * v; }); }
        for (const [m, u] of Object.entries(U)) { const q = book[m], p0 = PARTIALS[m]?.[0] ?? q.a; q.a = q.a.map((a, n) => { const want = Math.max(0.02, p0[n] ?? 0.02), w = 0.04 * u[1][0]; return (a * u[0][n] + w * want) / (u[1][n] + w + 1e-9); }); const t = Math.max(...q.a); q.a = q.a.map(a => Math.max(0.004, a / t)); for (const c of cand) if (c.m === +m) c.g *= t; } }
    }
  };
  const prune = (lim, floor) => { const groups = new Map(); for (const c of cand) groups.set(c.t, Math.max(groups.get(c.t) ?? 0, c.g)); const loud = [...groups.values()].sort((a, b) => a - b)[Math.floor(groups.size * 0.8)]; cand = cand.filter(c => c.g > lim * groups.get(c.t) && c.g > floor * loud); };
  // First the lowest explanation alone, so every string learns its own overtones from the whole piece; then upper notes must show more than that.
  const parents = cand.filter(c => !overtone(c, cand)), upper = cand.filter(c => overtone(c, cand)); cand = parents; fit(24, true); progress(0.7); prune(0.12, 0.02); fit(12, true); progress(0.76);
  const base = new Set(cand); cand = [...cand, ...upper.map(c => ({ ...c, g: c.g * 0.3 }))]; fit(24, false); progress(0.84);
  // An upper note that comes with nearly every pluck of a lower string is that string's overtone, or another string ringing along with it.
  const seen = {}, pair = {}; for (const c of base) seen[c.m] = (seen[c.m] ?? 0) + 1; for (const c of cand) { const q = base.has(c) ? null : overtone(c, cand); if (q && c.g > 0.35 * q.g) pair[`${q.m} ${c.m}`] = (pair[`${q.m} ${c.m}`] ?? 0) + 1; }
  cand = cand.filter(c => { const q = base.has(c) ? null : overtone(c, cand); if (!q) return true; const often = (pair[`${q.m} ${c.m}`] ?? 0) / seen[q.m]; return c.g > q.g * (often > 0.35 ? 1.8 : 0.75); }); prune(0.15, 0.04); fit(8, false); prune(0.18, 0.05);
  return cand;
}

export const SCALES = { 'Hirajōshi': [0, -7, -5, -4, 0, 1, 5, 7, 8, 12, 13, 17, 19], 'Kumoijōshi': [0, -7, -6, -2, 0, 1, 5, 6, 10, 12, 13, 17, 18], 'Nakazorajōshi': [0, -7, -5, -4, 0, 2, 3, 7, 8, 12, 14, 15, 19], 'Nogijōshi': [0, -7, -5, -3, 0, 2, 5, 7, 9, 12, 14, 17, 19], 'Gakujōshi': [0, -7, -5, -3, 0, 2, 4, 7, 9, 12, 14, 16, 19] };
// The tuning and key that let most notes be played on open strings (hirajoshi on D is the usual choice, so others must earn it); then single strings may move if the music asks for it.
export function findTuning(cand, only = null) {
  const H = {}; for (const c of cand) H[c.m] = (H[c.m] ?? 0) + Math.sqrt(c.g); const total = Object.values(H).reduce((a, b) => a + b, 0); let best = null; const fit = st => { const S = new Set(st); let v = 0; for (const [m, h] of Object.entries(H)) { const p = +m; v += h * (S.has(p) ? 1 : S.has(p - 1) ? 0.35 : S.has(p - 2) ? 0.4 : S.has(p - 12) ? 0.1 : -0.4); } return v; };
  for (const [name, steps] of Object.entries(SCALES)) if (!only || only === name) for (const low of [false, true]) for (let key = 57; key <= 69; key++) { const st = steps.map((q, i) => key + q - (i === 0 && low ? 12 : 0)), v = fit(st) - total * (0.008 * Math.abs(key - 62) + (low ? 0.001 : 0) + (name === 'Hirajōshi' ? 0 : 0.02)); if (!best || v > best.v) best = { v, name, strings: st }; }
  let moved = 0;
  for (let round = 0; round < (only ? 0 : 4); round++) { let gain = null; for (let s = 0; s < 13; s++) for (const d of [-2, -1, 1, 2]) { const st = [...best.strings]; st[s] += d; if (s > 1 && (st[s] <= st[s - 1] || st[s] >= (st[s + 1] ?? 999))) continue; const v = fit(st), from = H[best.strings[s]] ?? 0, to = H[st[s]] ?? 0; if (to > 2 * from && v > best.v + 0.012 * total && v > (gain?.v ?? 0)) gain = { v, st }; } if (!gain) break; best = { ...best, v: gain.v, strings: gain.st }; moved++; }
  return { name: moved ? `${best.name}, ${moved} string${moved > 1 ? 's' : ''} moved` : best.name, strings: best.strings };
}
function assign(cand, tuning) {
  const last = new Array(13).fill(-9), out = []; for (const c of [...cand].sort((a, b) => a.t - b.t || b.g - a.g)) {
    let pick = null; tuning.strings.forEach((p, s) => { const d = c.m - p, base = d === 0 ? 0 : d === 2 ? 2 : d === 1 ? 2.2 : d === 3 ? 4 : d === 12 ? 3 : 99; const cost = base + (c.t - last[s] < 0.03 ? 50 : 0) + (s === 0 && d === 0 ? 0.3 : 0); if (!pick || cost < pick.cost) pick = { s, d, cost }; });
    if (pick.cost >= 50 || c.m > Math.max(...tuning.strings) + 3) continue; last[pick.s] = c.t; out.push({ t: c.t, s: pick.s, m: c.m, g: c.g, start: pick.d === 12 ? 0 : pick.d, harmonic: pick.d === 12 });
  } return out;
}
// For scores that only give pitches and times: choose a tuning and a string for every note.
export function arrange(notes) { const cand = notes.map(n => ({ ...n, g: n.g ?? 0.5 })), tuning = findTuning(cand), out = assign(cand, tuning); for (const n of out) { n.curve = []; n.tech = n.harmonic ? 'harmonic' : n.start ? 'pushed' : 'plain'; } return { notes: out, tuning, lost: cand.length - out.length }; }
// Follow the pitch after the pluck on the overtone that stands out best.
function bend(x, n, off, notes) {
  const next = notes.filter(q => q.s === n.s && q.t > n.t + 0.02).reduce((a, q) => Math.min(a, q.t), n.t + 1.5), end = Math.min(next - 0.03, x.length / RATE - 0.1), L = 1536, f0 = mf(n.m + off), track = []; n.curve = []; if (end - n.t < 0.16) return;
  const tracks = []; for (const k of [1, 2, 3, 4, 5]) {
    const f = f0 * k; if (f > 5000) break; let busy = 0, stop = end; for (const q of notes) if (q !== n && q.t > n.t - 1.5 && q.t < end) for (let h = 1; h < 7; h++) if (Math.abs(12 * Math.log2(mf(q.m + off) * h / f)) < 3.4) if (q.t > n.t + 0.02) stop = Math.min(stop, q.t - 0.02); else busy = Math.max(busy, q.g / h / (n.g / k) * Math.exp(-3 * Math.max(0, n.t - q.t)));
    if (busy > 1.5) continue;
    const tr = [], pre = spec(x, Math.max(0, Math.round((n.t - 0.02) * RATE) - L), L, Math.min(NB, Math.ceil(f * 1.3 * N / RATE) + 4)); let at = 0, a0 = 0; for (let t = n.t + 0.03; t + L / RATE < stop; t += 0.02) {
      const S = spec(x, Math.round(t * RATE), L, Math.min(NB, Math.ceil(f * 1.3 * N / RATE) + 4)); let bv = 0, bd = 0; for (let d = -2.4; d <= 3.4; d += 0.1) { if (Math.abs(d - at) > 1) continue; const kf = f * 2 ** (d / 12) * N / RATE, i = Math.floor(kf), v = S[i] + (S[i + 1] - S[i]) * (kf - i) - (Math.abs(d) > 0.35 ? 1.5 * Math.max(pre[i], pre[i + 1]) : 0); if (v > bv) { bv = v; bd = d; } }
      const kf = f * 2 ** (bd / 12) * N / RATE; let i = Math.round(kf); if (S[i + 1] > S[i]) i++; else if (S[i - 1] > S[i]) i--; const a = Math.log(S[i - 1] + 1e-9), b = Math.log(S[i] + 1e-9), c = Math.log(S[i + 1] + 1e-9), q = a - 2 * b + c, fi = (i + (q < 0 ? Math.max(-1, Math.min(1, 0.5 * (a - c) / q)) : 0)) * RATE / N, d = 12 * Math.log2(fi / f);
      a0 = Math.max(a0, bv); if (bv < 0.06 * a0 || bv < 1.5e-4) break; at = Math.abs(d - bd) < 0.6 ? d : bd; tr.push([t - n.t, at]);
    }
    if (tr.length < 5) continue; const z = tr.slice(0, 4).map(q => q[1]).sort((u, v) => u - v)[1], far = tr.map(q => q[1] - z).filter(d => Math.abs(d) > 0.4), hit = far.length >= 4 ? Math.sign(far.reduce((u, v) => u + v, 0)) : 0; tracks.push({ tr, hit, clean: busy < 0.1, score: tr.length * Math.sqrt(a0) * (busy < 0.1 ? 1 : 0.4) });
  }
  const longest = Math.max(0, ...tracks.map(q => q.tr.length)), votes = h => tracks.filter(q => q.hit === h && q.tr.length > 0.7 * longest).reduce((u, q) => u + (q.clean ? 2 : 1), 0), dir = [1, -1].find(h => votes(h) >= 2 && votes(h) >= votes(0)) ?? 0, best = tracks.filter(q => q.hit === dir).sort((u, v) => v.score - u.score)[0];
  if (best) n.curve = best.tr.map((q, i, a) => [q[0], [a[Math.max(0, i - 1)][1], q[1], a[Math.min(a.length - 1, i + 1)][1]].sort((u, v) => u - v)[1]]);
}
function decide(n) {                                                             // keep only bends that are clear and last
  const c = n.curve, zero = c.length ? [...c.slice(0, 4)].map(q => q[1]).sort((a, b) => a - b)[1] : 0, rel = c.map(([t, d]) => [t, d - (Math.abs(zero) < 0.4 ? zero : 0)]); n.curve = []; n.tech = n.harmonic ? 'harmonic' : n.start > 0 ? 'pushed' : 'plain';
  let run = 0, hi = 0; for (const [, d] of rel) { if (Math.abs(d) > 0.4) { run++; if (Math.abs(d) > Math.abs(hi)) hi = d; } } if (run < 4 || n.harmonic) return;
  n.tech = hi > 0 ? 'push' : 'pull'; n.depth = +hi.toFixed(2); n.curve = rel.filter((_, i) => i % 2 === 0).map(([t, d]) => [+t.toFixed(3), +(Math.abs(d) < 0.15 ? 0 : d).toFixed(2)]);
}

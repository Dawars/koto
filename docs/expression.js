// Expression: what a person adds to the notes that a score does not write down. Every song gets it once, after the menu works (duets.js), so the first page stays small.
// The player decides when a blossom is caught, nothing else: so the playback shapes the time of the piece, how loud each note is and the left hand's vibrato, for the player's notes and for the koto's own alike.
// - Phrases: the tune breathes where it rests or holds a note (phrases). Only the tune counts, not the accompaniment (low notes).
// - Time: towards the end of a phrase the music holds back (ritardando) on its longer notes, and the time it takes is the breath before the next phrase. The last phrase slows down most. A song grows by one or two hundredths. The blossoms move with the notes, so the player follows the same time.
// - Loudness: each phrase swells towards its middle and lands softly, higher notes stand out a little, notes under the tune stay under it, and no two strokes are quite the same.
// - Vibrato (揺り色, yuri): on a held note the left hand presses the string behind the bridge again and again, a little, after the note has sounded for a moment. Pushes, pulls, harmonics, tremolos and slides are left as they are.
// ?strict=1 in the address plays every song as written, to compare.
import { prepare } from './note-events.js'; import { TUNE } from './game-core.js';
export const EXPR = { hold: .25, last: .6, swell: .36, height: .12, land: .86, under: .9, vary: .03, wide: .45, depth: .3, rate: 4.6, after: .28, longest: 2.6 };
export const STRICT = /[?&]strict=1(&|$)/.test(globalThis.location?.search ?? '');
const own = n => n.tech !== 'rub' && n.tech !== 'tremolo' && n.tech !== 'slide', luck = (t, k) => { let h = Math.imul(Math.round(t * 1000) + 7, 0x9e3779b1) ^ Math.imul(k + 3, 0x85ebca6b); h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h ^= h >>> 13; return (h >>> 0) / 4294967296 * 2 - 1; };
// The phrases of a song: [{ a, z, b }] with its first and last tune note and where the next phrase starts. A phrase ends where the tune waits clearly longer than it usually does, and lasts at least five and a half beats (2.2 s at the least); one longer than sixteen beats is cut at its longest wait. Parts of a piece (p.starts) always begin a phrase.
export function phrases(p) {
  const on = [...new Set(p.notes.filter(n => !n.low).map(n => Math.round(n.t * 100) / 100))].sort((a, b) => a - b); if (on.length < 2) return [{ a: on[0] ?? 0, z: on[0] ?? 0, b: p.seconds }];
  const gap = on.slice(1).map((t, i) => t - on[i]), usual = [...gap].sort((a, b) => a - b)[Math.floor(gap.length / 2)], parts = (p.starts ?? []).map(s => s.t), cut = [], q = p.quarter ?? .5, least = Math.max(2.2, 5.5 * q), most = Math.max(2 * least, 16 * q);
  let from = 0; for (let i = 0; i < gap.length; i++) { const len = on[i] - on[from], part = parts.some(t => t > on[i] + .01 && t <= on[i + 1] + .01);
    if (part || gap[i] >= 1.75 * usual && len >= least) { cut.push(i); from = i + 1; continue; }
    if (on[i + 1] - on[from] > most) { let k = -1; for (let j = from; j <= i; j++) if (on[j] - on[from] >= least / 2 && (k < 0 || gap[j] >= gap[k])) k = j; if (k >= 0) { cut.push(k); from = k + 1; i = Math.max(i, k); } } }
  const out = []; let a = 0; for (const i of [...cut, on.length - 1]) { out.push({ a: on[a], z: on[i], b: on[i + 1] ?? p.seconds }); a = i + 1; } return out;
}
// How much slower than written the music goes at time t (1: as written). It never goes faster, so no two notes come closer than the score has them and every level keeps its gaps.
function pace(P) {
  const shape = (u, last) => 1 + (last ? EXPR.last : EXPR.hold) * Math.max(0, (u - .7) / .3) ** 2;
  return t => { const i = P.findLastIndex(q => q.a <= t + 1e-9); if (i < 0) return 1; const q = P[i], u = Math.min(1, (t - q.a) / Math.max(.01, q.b - q.a)); return shape(u, i === P.length - 1); };
}
// Piece time as it is now played: the written time t goes to W(t). Only waits of at least EXPR.wide seconds between two notes are stretched; quick notes stay as quick as written. So the gaps that decide on each level which notes are the player's (LEVELS in game-core.js) never change sides.
function warp(P, end, on) {
  const d = pace(P), step = .01, n = Math.ceil((end + 5) / step), W = new Float64Array(n + 1), wide = new Uint8Array(n).fill(1);
  for (let i = 0; i + 1 < on.length; i++) if (on[i + 1] - on[i] < EXPR.wide) for (let k = Math.floor(on[i] / step); k < Math.min(n, Math.ceil(on[i + 1] / step)); k++) wide[k] = 0;
  for (let i = 0; i < n; i++) W[i + 1] = W[i] + step * (wide[i] ? d((i + .5) * step) : 1);
  return t => { if (t <= 0) return t; const x = t / step, i = Math.min(n - 1, Math.floor(x)); return W[i] + (x - i) * (W[i + 1] - W[i]); };
}
// A held note's vibrato as a press curve: it starts after a moment, swells, and fades before the note ends.
export function vibrato(hold) {
  const end = Math.min(hold - .12, EXPR.longest), from = Math.min(EXPR.after, hold * .3), q = 1 / (4 * EXPR.rate), curve = [[0, 0]]; if (end - from < 4 * q) return null;
  for (let t = from, k = 0; t <= end; t += q, k++) { const grow = Math.min(1, (t - from) / .45, (end - t) / .35), up = [0, .5, 1, .5][k % 4]; curve.push([+t.toFixed(3), +(EXPR.depth * grow * up).toFixed(3)]); }
  curve.push([+(end + q).toFixed(3), 0]); return curve;
}
// Gives one song its expression, in place. Songs that have it already are left as they are.
export function express(p) {
  if (STRICT || p.expressed || !p.notes?.length) return p; p.expressed = true;
  const P = phrases(p), W = warp(P, p.seconds, [...new Set(p.notes.map(n => n.t))].sort((a, b) => a - b)), S = p.tuning.strings, top = new Map(), tune = p.notes.filter(n => !n.low && own(n));
  for (const n of tune) { const k = Math.round(n.t * 100); if (!top.has(k) || S[n.s] > S[top.get(k).s]) top.set(k, n); }
  const lead = new Set(top.values()), pitch = n => S[n.s] + (n.start ?? 0), all = [...lead].map(pitch), mid = all.reduce((a, m) => a + m, 0) / all.length, phraseOf = t => P.findLast(q => q.a <= t + .005) ?? P[0];
  const level = P.map(q => { const m = [...lead].filter(n => n.t >= q.a - .005 && n.t <= q.z + .005).map(pitch); return m.length ? { lo: Math.min(...m), hi: Math.max(...m), mean: m.reduce((a, x) => a + x, 0) / m.length } : { lo: mid, hi: mid, mean: mid }; });
  const loud = (n, two = false) => { const q = phraseOf(n.t), i = P.indexOf(q), L = level[i], u = (n.t - q.a) / Math.max(.3, q.z - q.a); let f = 1 - EXPR.swell / 2 + EXPR.swell * Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
    f *= 1 + .08 * Math.max(-1, Math.min(1, (L.mean - mid) / 7)); if (!two && lead.has(n)) f *= 1 + EXPR.height * (2 * (pitch(n) - L.lo) / Math.max(1, L.hi - L.lo) - 1); else if (!two && own(n)) f *= EXPR.under;
    if (Math.abs(n.t - q.z) < .01 && !two) f *= i === P.length - 1 ? .8 : EXPR.land; return f * (1 + EXPR.vary * luck(n.t, n.s)); };
  // vibrato on held tune notes: a phrase's last note when it holds at least 0.9 s, any other from 1.5 s on (in written time)
  const onsets = [...new Set(p.notes.filter(own).map(n => Math.round(n.t * 100) / 100))].sort((a, b) => a - b), hold = n => (onsets.find(t => t > n.t + .02) ?? p.seconds) - n.t;
  const shake = (n, others = []) => { if ((n.tech ?? 'plain') !== 'plain' || n.curve?.length || n.start || n.low) return; const h = Math.min(hold(n), ...others.filter(m => m.s === n.s && m.t > n.t + .02).map(m => m.t - n.t)), end = P.some(q => Math.abs(q.z - n.t) < .01); if (h >= (end ? .9 : 1.5)) { const c = vibrato(h); if (c) n.curve = c; } };
  const copy = new Map(), base = new Map(); prepare({ tuning: p.tuning, notes: p.notes.map(n => { const m = { ...n }; copy.set(m, n); return m; }) }).notes.forEach(m => base.set(copy.get(m), m.vel));
  for (const n of p.notes) { if (n.tech !== 'rub' && n.v === undefined) n.v = Math.min(1, Math.max(.15, base.get(n) * loud(n))); if (lead.has(n)) shake(n, p.notes); }
  const move = n => { const t0 = n.t, t1 = W(t0); if (n.len) n.len = W(t0 + n.len) - t1; if (n.busy) n.busy = W(t0 + n.busy) - t1; if (n.curve?.length) n.curve = n.curve.map(([dt, v]) => [+(W(t0 + dt) - t1).toFixed(4), v]); n.t = t1; };
  if (p.second) { const two = p.second.notes; for (const n of two) { if (n.tech !== 'rub') n.vel = n.v = Math.min(1, Math.max(.12, n.vel * loud(n, true))); if (!n.low && !n.curve?.length) { const h = Math.min(2.6, ...two.filter(m => m.t > n.t + .02).map(m => m.t - n.t)); if (h >= 1.5 && (n.tech ?? 'plain') === 'plain' && !n.start) { const c = vibrato(h); if (c) n.curve = c; } } } two.forEach(move); prepare(p.second); }
  p.notes.forEach(move); for (const s of p.starts ?? []) { s.written = s.t; s.t = W(s.t); } p.warp = W; if (p.moves) p.moves = p.moves.map(([t, s, m]) => [W(t), s, m]); if (TUNE[p.id]) TUNE[p.id] = TUNE[p.id].map(W); p.seconds = W(p.seconds); p.phrases = P.map(q => ({ a: W(q.a), z: W(q.z), b: W(q.b) }));
  return p;
}

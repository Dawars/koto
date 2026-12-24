// Expression: what a person adds to the notes that a score does not write down. Every song gets it once, after the menu works (duets.js), so the first page stays small.
// The player decides when a blossom is caught, nothing else: so the playback shapes the time of the piece, how loud each note is and the left hand's vibrato, for the player's notes and for the koto's own alike.
// - Phrases: the tune breathes where it rests or holds a note (phrases). Only the tune counts, not the accompaniment (low notes).
// - Time: towards the end of a phrase the music holds back (ritardando) on its longer notes, and the time it takes is the breath before the next phrase. The last phrase slows down most. A song grows by one or two hundredths. The blossoms move with the notes, so the player follows the same time.
// - Loudness, in dB, because that is how it is heard (the koto sounds twice as strong, +6 dB, at twice the `v`): each phrase starts softly, swells towards its middle and lands softly. The whole song grows too: its loudest phrase comes after about two thirds. Higher notes stand out a little, notes under the tune stay under it, and no two strokes are quite the same.
// - Vibrato (揺り色, yuri): a slow, small sway on a few long notes only, at most one phrase in four: the left hand moves the pitch up by about 20 cents and down by about 15, three times a second, starts a moment after the pluck and is still after three or four waves. Measured on an arranger's own performance, on held notes in the one part of the piece that asks for swaying (peaks 0.48, 0.81, 1.11 and 1.43 s after the pluck). One other player of that part, and six of seven players of another modern piece, hardly shake their held notes at all, so most notes stay still, and so does the second koto. Pushes, pulls, harmonics, tremolos and slides are left as they are.
// This is all that changes the rhythm. On top of it only the strings of a chord are struck a few milliseconds apart: feel.js, in chart (game-core.js), and for duets in duets.js.
// ?strict=1 in the address plays every song as written, to compare.
import { prepare } from './note-events.js'; import { TUNE } from './game-core.js'; import { STRICT } from './feel.js';
export const EXPR = { hold: .25, last: .6, wide: .45,
  swell: 9, top: 4, song: 5, height: 1.5, land: -2.5, close: -5, under: -2, vary: .8,      // dB: how much a phrase grows, how far its middle lies above the written loudness, how much the song grows, ...
  up: .23, down: .16, fall: .86, rate: 3.1, after: .34, times: 3.5, held: 1.5, few: 4 };      // vibrato: semitones up and down, how much is left of it after each wave, waves a second, seconds before it starts, waves; the shortest note that gets it, and one phrase in how many
export { STRICT };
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
// A held note's vibrato as a press curve: waves around the note's pitch, each smaller than the one before. A point every 0.02 s, as long as the hand of the sound model takes for one step (noteEvents), so the pitch glides. It ends after a half wave more than a whole number, at rest.
export function vibrato(hold, depth = 1) {
  const k = Math.min(EXPR.times, Math.floor((hold - .12 - EXPR.after) * EXPR.rate - .5) + .5); if (k < 1.5) return null;
  const at = x => { const w = Math.sin(2 * Math.PI * x); return depth * EXPR.fall ** x * w * (w > 0 ? EXPR.up : EXPR.down); }, curve = [[0, 0]], long = k / EXPR.rate;
  for (let t = 0; t < long; t += .02) curve.push([+(EXPR.after + t).toFixed(3), +at(t * EXPR.rate).toFixed(3)]); curve.push([+(EXPR.after + long).toFixed(3), 0]); return curve;
}
// dB to a factor, and a soft ceiling: a loud note comes close to 1 but keeps its place above the others
const db = v => 10 ** (v / 20), cap = v => v < .7 ? v : .7 + .3 * Math.tanh((v - .7) / .3);
// Gives one song its expression, in place. Songs that have it already are left as they are.
export function express(p) {
  if (STRICT || p.expressed || !p.notes?.length) return p; p.expressed = true;
  const P = phrases(p), W = warp(P, p.seconds, [...new Set(p.notes.map(n => n.t))].sort((a, b) => a - b)), S = p.tuning.strings, top = new Map(), tune = p.notes.filter(n => !n.low && own(n));
  for (const n of tune) { const k = Math.round(n.t * 100); if (!top.has(k) || S[n.s] > S[top.get(k).s]) top.set(k, n); }
  const lead = new Set(top.values()), pitch = n => S[n.s] + (n.start ?? 0), all = [...lead].map(pitch), mid = all.reduce((a, m) => a + m, 0) / all.length, phraseOf = t => P.findLast(q => q.a <= t + .005) ?? P[0];
  const level = P.map(q => { const m = [...lead].filter(n => n.t >= q.a - .005 && n.t <= q.z + .005).map(pitch); return m.length ? { lo: Math.min(...m), hi: Math.max(...m), mean: m.reduce((a, x) => a + x, 0) / m.length } : { lo: mid, hi: mid, mean: mid }; });
  const peak = p.seconds * .66, grown = q => { const t = (q.a + q.z) / 2; return EXPR.song * (Math.max(0, 1 - Math.abs(t - peak) / peak) - .5); };      // the song's own arc
  const loud = (n, two = false) => { const q = phraseOf(n.t), i = P.indexOf(q), L = level[i], u = Math.min(1, Math.max(0, (n.t - q.a) / Math.max(.3, q.z - q.a))); let d = EXPR.top - EXPR.swell * (1 - Math.sin(Math.PI * u) ** .8);
    d += (P.length > 2 ? grown(q) : 0) + Math.max(-1, Math.min(1, (L.mean - mid) / 7)); if (!two && lead.has(n)) d += EXPR.height * (2 * (pitch(n) - L.lo) / Math.max(1, L.hi - L.lo) - 1); else if (!two && own(n)) d += EXPR.under;
    if (Math.abs(n.t - q.z) < .01 && !two) d += i === P.length - 1 ? EXPR.close : EXPR.land; return db(d + EXPR.vary * luck(n.t, n.s)); };
  // vibrato on the longest held tune notes, one a phrase at most and one phrase in EXPR.few (in written time)
  const onsets = [...new Set(p.notes.filter(own).map(n => Math.round(n.t * 100) / 100))].sort((a, b) => a - b), hold = n => Math.min(onsets.find(t => t > n.t + .02) ?? p.seconds, ...p.notes.filter(m => m.s === n.s && m.t > n.t + .02).map(m => m.t)) - n.t;
  const long = P.map(q => [...lead].filter(n => phraseOf(n.t) === q && (n.tech ?? 'plain') === 'plain' && !n.curve?.length && !n.start && n.bare !== 'left').map(n => [n, hold(n)]).filter(q => q[1] >= EXPR.held).sort((a, b) => b[1] - a[1])[0]).filter(Boolean).sort((a, b) => b[1] - a[1] || a[0].t - b[0].t);
  const sway = new Map(long.slice(0, Math.ceil(P.length / EXPR.few)));
  const copy = new Map(), base = new Map(); prepare({ tuning: p.tuning, notes: p.notes.map(n => { const m = { ...n }; copy.set(m, n); return m; }) }).notes.forEach(m => base.set(copy.get(m), m.vel));
  for (const n of p.notes) { if (n.tech !== 'rub' && n.v === undefined) n.v = Math.max(.15, cap(base.get(n) * loud(n))); if (sway.has(n)) n.curve = vibrato(sway.get(n), 1 + .2 * luck(n.t, 20)); }
  const move = n => { const t0 = n.t, t1 = W(t0); if (n.len) n.len = W(t0 + n.len) - t1; if (n.busy) n.busy = W(t0 + n.busy) - t1; if (n.curve?.length) n.curve = n.curve.map(([dt, v]) => [+(W(t0 + dt) - t1).toFixed(4), v]); n.t = t1; n.was ??= t0; };      // was: the written time, by which quick notes become a short slide (glissandi in game-core.js)
  if (p.second) { const two = p.second.notes; for (const n of two) { if (n.tech !== 'rub') n.vel = n.v = Math.max(.12, cap(n.vel * loud(n, true))); } two.forEach(move); prepare(p.second); }
  for (const b of p.band ?? []) { for (const n of b.notes) { if (n.tech !== 'rub') n.vel = n.v = Math.max(.12, cap((n.vel ?? n.v) * loud(n, true))); move(n); } if (b.kind === 'koto') prepare(b); }      // the band breathes with the koto
  p.notes.forEach(move); for (const s of p.starts ?? []) { s.written = s.t; s.t = W(s.t); } if (p.parts) { p.written = { parts: p.parts }; p.parts = p.parts.map(W); } if (p.dynamics) p.dynamics = p.dynamics.map(([t, ...mark]) => [W(t), ...mark]); p.warp = W; if (p.moves) p.moves = p.moves.map(([t, s, m]) => [W(t), s, m]); if (TUNE[p.id]) TUNE[p.id] = TUNE[p.id].map(W); p.seconds = W(p.seconds); p.phrases = P.map(q => ({ a: W(q.a), z: W(q.z), b: W(q.b) }));
  return p;
}

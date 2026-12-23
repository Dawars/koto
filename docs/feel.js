// How a koto player times the notes of a written song, measured on 30 performances (README, "Timing in real playing"). Of what was measured, the game uses only the strings of a chord, struck a few milliseconds apart.
// The rhythm stays even: the user wants the music to breathe between phrases (expression.js) but not to be uneven, so even, soften and drift are 0. The measured values stand beside them.
// One map turns written time into played time, the same for every voice and for both kotos of a duet, so they stay together. Then the strings of one chord are spread a little.
// The same song always comes out the same (the dice are seeded by its id). n.on: the moment of the whole chord, before its strings are spread: when its blossom falls. n.at keeps the written time: the rules of the game (chart in game-core.js) count gaps in it, so a level never gets harder or easier by chance.
// ?strict=1 in the address plays every song as written, to compare: no timing from here, no expression (expression.js).
export const STRICT = /[?&]strict=1(&|$)/.test(globalThis.location?.search ?? '');
const FREE = new Set(['tremolo', 'slide', 'rub']);      // their own timing is in tremolo.js and note-events.js
export const FEEL = {
  even: 0,         // measured .06: each moment is off by this share of the shorter gap next to it (about 7% between two gaps that are written the same)
  most: .12,       // and never more
  soften: 0,       // measured .1: long-short (2:1) is played as about 1.85:1: the note between moves this share of the way towards the middle
  tied: .1,        // notes closer than this (seconds) to the next one lead into it, as the run-up to a rolled chord does: they move with it and keep their distance
  drift: 0,        // .03 was a guess: the pace wanders slowly, over about two bars, by about this much each way
  spread: { octave: .002, next: [.008, .024], other: [.0, .018], nearFirst: .6, most: .025 },      // seconds between the strings of a chord; under the 0.03 s in which the game counts notes as one chord
};
export function dice(text) { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
// parts: lists of notes (written time in n.t), changed in place. quarter: seconds of one beat. pitch(n, part): its midi note, to know octaves. floors: gaps written at least this long (seconds) are never played shorter: a blossom has to be gone before the next one comes (LEVELS in game-core.js).
export function feel(parts, { id, quarter, pitch = () => 0, floors = [], f = FEEL }) {
  const r = dice(id), all = parts.flat(), key = t => Math.round(t * 1e4), M = [...new Set(all.map(n => key(n.t)))].sort((a, b) => a - b).map(k => k / 1e4), T = M.filter((t, i) => !(M[i + 1] - t < f.tied));
  if (STRICT || T.length < 3) return parts;
  // the slow wander of the pace: a smooth offset through points two bars apart. It comes back to the beat, so a long song never runs away from its written time (scenes and previews go by that)
  const step = 8 * quarter, knots = Array.from({ length: Math.ceil((T.at(-1) - T[0]) / step) + 2 }, (_, i) => i ? f.drift * step / 2 * Math.max(-2, Math.min(2, normal(r))) : 0), off = t => { const u = (t - T[0]) / step, i = Math.floor(u), w = u - i, s = w * w * (3 - 2 * w); return knots[i] * (1 - s) + knots[i + 1] * s; };
  const P = T.map(t => t + off(t));
  // long-short softened, then every moment a little early or late
  const Q = [...P]; for (let i = 1; i + 1 < T.length; i++) { const a = T[i] - T[i - 1], b = T[i + 1] - T[i]; if (Math.abs(a - b) > 1e-6 && Math.max(a, b) <= 2 * quarter + 1e-6) Q[i] = P[i] + f.soften * ((P[i - 1] + P[i + 1]) / 2 - P[i]); }
  for (let i = 1; i < T.length; i++) { const g = Math.min(Q[i] - Q[i - 1], i + 1 < T.length ? Q[i + 1] - Q[i] : Infinity), e = Math.max(-f.most, Math.min(f.most, f.even * normal(r))); Q[i] += e * g; }
  for (let j = 1; j < T.length; j++) for (let i = j - 1; i >= 0 && T[j] - T[i] < Math.max(0, ...floors) + 1; i--) for (const w of floors) if (T[j] - T[i] >= w - 2e-4 && Q[j] - Q[i] < w) Q[j] = Q[i] + w + 1e-6;
  const to = new Map(); for (let k = M.length - 1, i = T.length - 1; k >= 0; k--) { while (i > 0 && T[i - 1] >= M[k]) i--; to.set(key(M[k]), Q[i] - (T[i] - M[k])); }
  for (const n of all) { n.at ??= n.t; n.t = n.on = to.get(key(n.t)); }
  // the strings of one chord: an octave is struck together, neighbouring strings one after the other, the nearer one (higher number) first more often
  parts.forEach((notes, part) => {
    const by = new Map(); for (const n of notes) if (!FREE.has(n.tech)) { const k = key(n.at); by.has(k) ? by.get(k).push(n) : by.set(k, [n]); }
    for (const c of by.values()) {
      if (c.length < 2) continue; c.sort((a, b) => a.s - b.s); if (r() < f.spread.nearFirst) c.reverse(); let lag = 0;
      for (let i = 1; i < c.length; i++) { if (c[i].s === c[i - 1].s) { c[i].t += lag; continue; }      // the tune and the bass on one string are one pluck
        const d = Math.abs(pitch(c[i], part) - pitch(c[i - 1], part)), [lo, hi] = Math.abs(c[i].s - c[i - 1].s) === 1 ? f.spread.next : f.spread.other; lag = Math.min(f.spread.most, lag + (d && d % 12 === 0 ? f.spread.octave * r() : lo + (hi - lo) * r())); c[i].t += lag; }
    }
  });
  return parts;
}

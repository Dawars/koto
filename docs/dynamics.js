// How loud every tone of a song is: one loudness for the moment, and all follow it: the petals, the notes the koto plays by itself, wrong taps, and glissandi of the player's own.
// It has two parts. The marks of the song (p.dynamics), as in sheet music: [[seconds, 'p'], [seconds, 'f'], ...]; with true as a third value the loudness moves evenly to the next mark (a hairpin). A song without marks is mf throughout. And how loud the petals around that moment really are.
// The strings of a koto are not equally loud: plucked alike, some are 10 dB louder than others. So equal strength is not equal loudness, and a background note or a wrong tap could drown the petals. LOUD knows each string.
export const MARKS = { pp: -10, p: -6, mp: -3, mf: 0, f: 3, ff: 5 };      // dB
export const UNDER = 4, WRONG = 1, NEAR = 1.2;      // dB: the background stays at least this far below the petals around it, a tap that belongs to no petal this far. NEAR: seconds within which petals count as around
// dB(A) of each string at strength .62 for its pitches, from the lowest one (MIDI number) up by half tones. Written by tools/string_loudness.mjs; run it again when the sound of the koto changes.
export const LOUD = [[50,[-33.1,-31.9,-32.8,-32.8,-33,-31.7,-30.7,-29.7,-29.7,-31.2,-30.2,-30.1,-31.8,-29.7,-30.1]],[52,[-32,-32.4,-30.6,-31.9,-32.2,-33.6]],[54,[-32.5,-31.5,-33.2,-33.6,-33.7,-33.9]],[55,[-34.5,-34.7,-34.4,-32.5,-33.9,-33.6]],[57,[-32.2,-31.5,-30.9,-30.7,-31.5,-31.1,-30.2,-31.8]],[59,[-30.9,-30.6,-29.6,-28.7,-29.3,-29.1,-27.9,-25.8]],[61,[-31.6,-33.1,-31.1,-30.8,-30.1,-27.6,-27.7]],[62,[-33.9,-32.4,-32.5,-30.3,-28.7,-29.8,-30.9,-32.4]],[66,[-28.2,-28.9,-29.1,-29.5,-29.6,-30.6,-29]],[67,[-29.4,-28.7,-29.7,-28.6,-28.8,-27.9,-27.8,-29]],[69,[-28.9,-29.7,-31.4,-31.7,-31.2,-30.5,-30.6,-30]],[71,[-33.4,-31.6,-32.3,-31.6,-30.6,-31.1,-33.4,-34.6,-34.3]],[74,[-29.6,-29.7,-30.1,-30.9,-31.7,-30.7,-32.9,-35.8]]];
// soft: a ceiling that loud notes come close to without all ending up equally loud, as in expression.js
const soft = v => v < .7 ? v : .7 + .3 * Math.tanh((v - .7) / .3), FULL = .62, db = v => 20 * Math.log10(v), amp = d => 10 ** (d / 20);
export const stringLoud = (s, m) => { const [from, row] = LOUD[s] ?? [0, [-33]]; return row[Math.max(0, Math.min(row.length - 1, Math.round(m) - from))]; };
export function levelAt(marks, t) {
  if (!marks?.length) return 0; let i = marks.findLastIndex(q => q[0] <= t); if (i < 0) i = 0; const [at, name, grows] = marks[i], next = marks[i + 1], a = MARKS[name]; return grows && next && t > at ? a + (MARKS[next[1]] - a) * (t - at) / (next[0] - at) : a;
}
// Gives every note of a chart its loudness (from n.base, its strength in the song, so it may be called again), and c.tone(t, s): the strength of a tap at time t on string s that belongs to no petal.
export function shade(c) {
  const strings = c.tuning?.strings; if (!strings || !c.blossoms) return c; const of = (n, st = strings) => db(n.vel / FULL) + stringLoud(n.s, st[n.s]);
  const mark = n => { const up = amp(levelAt(c.dynamics, n.t)); n.base ??= n.tech === 'rub' ? n.v ?? 1 : n.vel ?? FULL; n.vel = up > 1 ? Math.max(n.base, soft(n.base * up)) : Math.min(1, n.base * up); if (n.tech === 'rub') n.v = n.vel; };
  const own = c.blossoms.flatMap(b => b.notes), rest = c.auto ?? [], second = c.second?.notes ?? []; [...own, ...rest, ...second].forEach(mark);
  const petals = c.blossoms.filter(b => !b.rub).map(b => [b.t, Math.max(...b.notes.map(n => of(n)))]), mean = petals.reduce((a, [t, d]) => a + d - levelAt(c.dynamics, t), 0) / (petals.length || 1) || -33, wide = NEAR * (c.speed ?? 1);
  // how loud the petals around time t are, in dB(A); far from all of them, as loud as those of the song usually are
  const music = t => { let sum = .05 * (mean + levelAt(c.dynamics, t)), all = .05; for (const [at, d] of petals) { const x = (at - t) / wide; if (Math.abs(x) < 3) { const w = Math.exp(-x * x); sum += w * d; all += w; } } return sum / all; };
  // where a phrase dies away between louder ones, the background stays below the soft petals right there, too
  const near = t => { const d = petals.filter(q => Math.abs(q[0] - t) < wide).map(q => q[1]); return d.length > 1 ? Math.max(...d) + 1 : Infinity; };
  const under = (n, st) => { if (n.tech === 'rub') return; const over = of(n, st) - (Math.min(music(n.t), near(n.t)) - UNDER); if (over > 0) n.vel *= amp(-over); };
  rest.forEach(n => under(n)); second.forEach(n => under(n, c.second.tuning.strings));
  c.tone = (t, s, st = strings) => Math.max(.12, Math.min(1, FULL * amp(music(t) - WRONG - stringLoud(s, st[s])))); return c;
}

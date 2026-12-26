// How loud every tone of a song is: one loudness for the moment, and all follow it: the petals, the notes the koto plays by itself, wrong taps, and glissandi of the player's own.
// It has two parts. The marks of the song (p.dynamics), as in sheet music: [[seconds, 'p'], [seconds, 'f'], ...]; with true as a third value the loudness moves evenly to the next mark (a hairpin). A song without marks is mf throughout. And how loud the petals around that moment really are.
// The strings of a koto are not equally loud: plucked alike, some are 10 dB louder than others. So equal strength is not equal loudness, and a background note or a wrong tap could drown the petals. LOUD knows each string.
export const MARKS = { pp: -10, p: -6, mp: -3, mf: 0, f: 3, ff: 5 };      // dB
export const UNDER = 4, TEACHER = 2, WRONG = 1, NEAR = 1.2;      // dB: the background stays at least this far below the petals around it, a tap that belongs to no petal this far. TEACHER: the same for the teacher of Round 1 (round.js), who should be heard as a second player; with the softer second koto (QUIET in duets.js) that is 4 dB in all. NEAR: seconds within which petals count as around
// dB(A) of each string at strength .62 for its pitches, from the lowest one (MIDI number) up by half tones. Written by tools/string_loudness.mjs; run it again when the sound of the koto changes.
export const LOUD = [[50,[-33.2,-32.9,-32.3,-33,-32.1,-32.4,-31.3,-30.7,-30.7,-31.1,-31,-31.8,-31,-29.9,-28.6]],[51,[-33,-31.9,-32.5,-30.8,-32.4,-32.1,-32.3]],[54,[-31.9,-33,-34.2,-33.4,-32.4,-33.2]],[55,[-36.1,-34.6,-33.4,-33.8,-35,-34.8]],[57,[-32.7,-31.4,-31.1,-30.2,-30,-31,-30.6,-29]],[59,[-31.2,-31.7,-29.9,-30,-29.9,-28.3,-28,-28.7]],[61,[-31.1,-32.2,-30.7,-29.4,-29.6,-29.7,-29.9]],[62,[-33.7,-32.4,-30.2,-31.3,-32.2,-33.6,-33.6,-33.5]],[66,[-29.6,-29.9,-30.2,-29.9,-29.2,-29.6,-30.7]],[67,[-30.2,-30.2,-29.7,-29.5,-29.6,-28.5,-29.8,-28.2]],[69,[-30.2,-30,-29.3,-30.7,-29.5,-31.1,-29.4,-28]],[71,[-33.3,-31.9,-30.1,-30.3,-29.6,-32.7,-33.7,-36.1,-33.3]],[74,[-30,-28.9,-27,-30,-31.1,-31.3,-29.5,-32.7]]];
// All songs are about equally loud: EVEN says how many dB each is turned up or down, so that the whole of it comes to TARGET (LUFS). It counts for everything in the song, both kotos and the band, and goes with the volume (play.js, together.js), not with the notes. A song that is not here stays as it is. Measured and printed by tools/song_loudness.mjs; run it again when a song or the sound of the koto changes.
// The numbers are for the big screen. Alone on a phone the second koto only accompanies, which makes a duet DUET dB softer.
export const TARGET = -22, DUET = 1.9, EVEN = { amadare: 0.5, ameagari: -1, buranko: 1, 'chiru-momiji': 1.5, csillagok: 1, csitari: 2, edo: 1, 'edo-ensemble': -2, erdo: -2, furusato: 2, 'furusato-duo': -1, hanabi: -4, hatsuhi: -4.5, 'hina-no-yoru': -2, hoshiai: -2, hotaru: 2, 'hyakki-yagyo': -3.5, 'hyu-dorodoro': -2, imayo: -0.5, kagome: 0.5, kitsunebi: -1.5, kojo: 0.5, 'kojo-duo': -2.5, 'kojo-night': -1.5, lanchid: -2, maritsuki: 3, mushi: 0, ode: 2, rokudan: 7, ryugu: -0.5, sakura: 4, 'sakura-duo': -1, 'sakura-long': 3, soran: 0.5, 'soran-ensemble': -3, taketori: 1, 'taki-nobori': -4.5, tako: -1.5, tetsudo: -1.5, 'tobi-ishi': -2, toryanse: -1.5, 'toryanse-ensemble': -3, usagi: 0, vidrocki: 0.5, wheel: -4, 'yuki-no-eki': 0, yukimi: 3, zuizui: 0, zwiefacher: -5 };
export const evenOf = (id, second = false) => Object.hasOwn(EVEN, id) ? 10 ** ((EVEN[id] + (second ? DUET : 0)) / 20) : 1;
// soft: a ceiling that loud notes come close to without all ending up equally loud, as in expression.js
const soft = v => v < .7 ? v : .7 + .3 * Math.tanh((v - .7) / .3), FULL = .62, db = v => 20 * Math.log10(v), amp = d => 10 ** (d / 20);
export const stringLoud = (s, m) => { const [from, row] = LOUD[s] ?? [0, [-33]]; return row[Math.max(0, Math.min(row.length - 1, Math.round(m) - from))]; };
export function levelAt(marks, t) {
  if (!marks?.length) return 0; let i = marks.findLastIndex(q => q[0] <= t); if (i < 0) i = 0; const [at, name, grows] = marks[i], next = marks[i + 1], a = MARKS[name]; return grows && next && t > at ? a + (MARKS[next[1]] - a) * (t - at) / (next[0] - at) : a;
}
// Gives every note of a chart its loudness (from n.base, its strength in the song, so it may be called again), and c.tone(t, s): the strength of a tap at time t on string s that belongs to no petal.
export function shade(c) {
  c.even = evenOf(c.id, !!c.second);
  const strings = c.tuning?.strings; if (!strings || !c.blossoms) return c; const of = (n, st = strings) => db(n.vel / FULL) + stringLoud(n.s, st[n.s]);
  const mark = n => { const up = amp(levelAt(c.dynamics, n.t)); n.base ??= n.tech === 'rub' ? n.v ?? 1 : n.vel ?? FULL; n.vel = up > 1 ? Math.max(n.base, soft(n.base * up)) : Math.min(1, n.base * up); if (n.tech === 'rub') n.v = n.vel; };
  const own = c.blossoms.flatMap(b => b.notes), rest = c.auto ?? [], second = c.second?.notes ?? []; [...own, ...rest, ...second].forEach(mark);
  const petals = c.blossoms.filter(b => !b.rub).map(b => [b.t, Math.max(...b.notes.map(n => of(n)))]), mean = petals.reduce((a, [t, d]) => a + d - levelAt(c.dynamics, t), 0) / (petals.length || 1) || -33, wide = NEAR * (c.speed ?? 1);
  // how loud the petals around time t are, in dB(A); far from all of them, as loud as those of the song usually are
  const music = t => { let sum = .05 * (mean + levelAt(c.dynamics, t)), all = .05; for (const [at, d] of petals) { const x = (at - t) / wide; if (Math.abs(x) < 3) { const w = Math.exp(-x * x); sum += w * d; all += w; } } return sum / all; };
  // where a phrase dies away between louder ones, the background stays below the soft petals right there, too
  const near = t => { const d = petals.filter(q => Math.abs(q[0] - t) < wide).map(q => q[1]); return d.length > 1 ? Math.max(...d) + 1 : Infinity; };
  const under = (n, st, by = UNDER) => { if (n.tech === 'rub') return; const over = of(n, st) - (Math.min(music(n.t), near(n.t)) - by); if (over > 0) n.vel *= amp(-over); };
  rest.forEach(n => under(n)); second.forEach(n => under(n, c.second.tuning.strings, c.part || c.equal ? TEACHER : UNDER));      // equal: a piece for two people, whose second koto is more than an accompaniment
  c.tone = (t, s, st = strings) => Math.max(.12, Math.min(1, FULL * amp(music(t) - WRONG - stringLoud(s, st[s])))); return c;
}

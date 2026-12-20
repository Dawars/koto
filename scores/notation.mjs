// How the pieces for two kotos are written, and what the game would get from them. Nothing here is loaded by the site.
// Koto 1 is the player's part, koto 2 a second instrument with its own tuning that accompanies.
//
// Bars are separated by |, notes by commas: "F#4 .5" is a note of half a beat, "r 1" a rest, "s1 2" string 1 whatever it is tuned to.
// "B3+B4 1" two strings at once. "B4° 1" a harmonic. "F4^1 2" a push (押): plucked, then pressed up one half tone half way through ("F4^1@.5 2": after half a beat; "F#4^1@1 1 3": the pushed note is held for three beats, into the next bar). "F#4v1 1" a pull (ヒ): it sinks one half tone and comes back.
// "*B4 4" a tremolo of four beats, "*F#4+B4 4" one on two strings. ">13-1 2" a slide from string 13 to string 1. "~G3 4 4" four scrapes spread over four beats.
// A note ending in _ is accompaniment inside the part (soft, and never the one a long press holds; where two strings have its pitch it takes the far one, so the tune keeps its own), one ending in ! is stressed.
// Levels, koto 1 only: a plain word is played on every level. "n:" before it: from Normal on. "f:" only on Every note. Below that the koto plays the note by itself, so the piece always sounds whole.
// A part may be several lines that sound together, each with the same number of beats.
//
// The notes that come out are the game's own (docs/game-core.js, docs/note-events.js): t in seconds, s the string from 0, g how strong, tech, curve, len, beats, low.
// New is `koto`: the levels on which the koto plays the note by itself, 'easy' or 'easynormal'. `second` is koto 2: its tuning and its notes, ready to play.
import { slideNote, rubNote } from '../docs/game-core.js'; import { prepare } from '../docs/note-events.js';
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, midi = q => NOTE[q[0]] + (q[1] === '#' ? 1 : 0) + 12 * (+q.at(-1) + 1), KOTO = ['', 'easy', 'easynormal'];
const PUSH = (d, up, end) => [[0, 0], [d - .08, 0], [d - .02, up * .75], [d + .03, up], [end, up]], PULL = (len, down) => [[0, 0], [.25, 0], [.32, -.7 * down], [.37, -down], [.75, -down], [.83, -.3 * down], [.89, 0]].map(([t, v]) => [t * Math.min(1, len), v]);
function line(text, { t0, beat, strings, bar, second, quarter, name }) {
  const notes = [], level = w => /^[nf]:/.test(w) ? [w[0] === 'n' ? 1 : 2, w.slice(2)] : [0, w]; let t = 0, bars = 0; const at = (q, low) => q[0] === 's' ? +q.slice(1) - 1 : low ? strings.indexOf(midi(q)) : strings.lastIndexOf(midi(q)), when = () => t0 + t * beat;
  for (const b of text.split('|')) {
    const from = t; for (const word of b.split(',').map(x => x.trim()).filter(Boolean)) {
      const [lv, w] = level(word), [q, d = 1, k = 1] = w.split(/\s+/), len = +d * beat, put = (n, l = lv) => { if (!(n.s >= 0 && n.s < 13)) throw new Error(`${name}: "${word}" has no string`); notes.push(second || !l ? n : { ...n, koto: KOTO[l] }); };
      if (q[0] === '*') { const on = q.slice(1).split('+').map(x => at(x)); put({ t: when(), s: on.at(-1), g: second ? .3 : .45, tech: 'tremolo', len: len - .12, ...(on.length > 1 ? { strings: on } : {}) }); }
      else if (q[0] === '>') { const [a, z] = q.slice(1).split('-'); put({ ...slideNote(when(), a - 1, z - 1, len - .1), ...(second ? { g: .3 } : {}) }); }
      else if (q[0] === '~') for (let i = 0; i < +k; i++) put(rubNote(t0 + (t + i * d / k) * beat, at(q.slice(1)), d / k * beat * .8), lv || 2);
      else if (q !== 'r') q.split('+').forEach((member, i) => {
        const [own, x] = level(member), m = /^(s\d+|[A-G]#?\d)(°?)(?:\^(\d)(?:@([\d.]+))?)?(?:v(\d))?([_!]?)$/.exec(x); if (!m) throw new Error(`${name}: cannot read "${word}"`);
        const [, p, bell, up, rise, down, mark] = m, soft = mark === '_', low = !second && (soft || i > 0), n = { t: when(), s: at(p, soft), beats: len / quarter, g: second ? (soft ? .26 : mark ? .5 : .36) : soft ? .32 : mark ? .72 : low ? .4 : (t - from) % bar === 0 ? .62 : .5, ...(low ? { low } : {}) };
        if (bell) n.tech = 'harmonic'; if (up) { n.tech = 'push'; n.curve = PUSH((rise ? +rise : +d / 2) * beat, +up, (w.split(/\s+/)[2] ?? d) * beat - .12); } if (down) { n.tech = 'pull'; n.curve = PULL(len, +down); } put(n, own || lv);
      });
      t += +d;
    }
    if (Math.abs(t - from - bar) > 1e-9) throw new Error(`${name}: bar ${bars + 1} of a line has ${t - from} beats, not ${bar}: ${b.trim().slice(0, 40)}`); bars++;
  }
  return { notes, beats: t };
}
// A piece from its sections: each has a speed and both parts. Returns the song as the game wants it, with koto 2 in `second` (its own tuning, its notes ready to play).
export function piece({ id, title, strings, second, sections, taste, bar = 4, ...rest }) {
  const notes = [], other = [], quarter = 60 / sections[taste[0]].bpm, starts = []; let t0 = .3;
  for (const [i, S] of sections.entries()) {
    const beat = 60 / S.bpm, o = { t0, beat, bar: S.bar ?? bar, quarter }, all = [].concat(S.one).map(x => line(x, { ...o, strings, name: `${title}, part ${i + 1}, koto 1` })), two = [].concat(S.two).map(x => line(x, { ...o, strings: second, second: true, name: `${title}, part ${i + 1}, koto 2` })), n = all[0].beats;
    if ([...all, ...two].some(l => l.beats !== n)) throw new Error(`${title}, part ${i + 1}: the lines have ${[...all, ...two].map(l => l.beats)} beats`);
    notes.push(...all.flatMap(l => l.notes)); other.push(...two.flatMap(l => l.notes)); starts.push({ t: t0, beat, name: S.name, bar: o.bar }); t0 += n * beat;
  }
  const [k, from, to] = taste, at = b => starts[k].t + b * starts[k].beat;
  return { ...rest, id, title, quarter, tuning: { strings }, notes, seconds: t0 + 1.2, starts, sections, line: [at(from) - .02, at(to) - .1], second: prepare({ tuning: { strings: second }, notes: other }) };
}
// The notes of koto 1 a player has on a level ('easy', 'normal', 'full'), and those the koto plays for them. Harmonics, pulls and tremolos are the player's from Normal on, scrapes on Every note, as everywhere in the game.
export const LEVELS = ['easy', 'normal', 'full'];
export function forLevel(p, level) { const mine = [], koto = []; for (const n of p.notes) (n.koto?.includes(level) ? koto : mine).push(n); return { mine, koto }; }

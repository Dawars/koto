// The songs that come after the menu works (play.js), so that the first page stays small: concert pieces for two kotos, our own arrangements of old tunes, and two pieces of the piece player.
// Koto 1 is the player's part. Koto 2 accompanies on a second instrument with its own tuning (partner, at the end of this file).
// Every note here was written for this game from the bare tunes; no arrangement, recording or score of anyone else was used.
import { SONGS, TUNE, FLOORS, slideNote, rubNote, chart } from './game-core.js'; import { prepare, noteEvents } from './note-events.js'; import { feel } from './feel.js'; import { GEOM, DEFAULTS, lengthFor } from './koto-model.js'; import { lengthsOf as lengths } from './strings.js'; import { REGIONS, PATH } from './progress.js'; import { SCALES } from './scales.js'; import { SONG_SCENE } from './looks.js'; import { IDS } from './replay.js'; import { EN } from './texts.js'; import { express } from './expression.js'; import { CLASSICS } from './classics.js'; import { PARTS } from './band-score.js'; import { ensembles } from './ensembles.js';
// ---- how a part is written ----
// Bars are separated by |, notes by commas: "F#4 .5" is a note of half a beat, "r 1" a rest, "s1 2" string 1 whatever it is tuned to.
// "B3+B4 1" two strings at once. "B4° 1" a harmonic. "F4^1 2" a push (押): plucked, then pressed up one half tone half way through ("F4^1@.5 2": after half a beat; "F#4^1@1 1 3": the pushed note is held for three beats, into the next bar). "F#4v1 1" a pull (ヒ): it sinks one half tone and comes back.
// "G3/D4/D5 1" a rolled chord: the last note falls on the beat and is the player's, the others run up to it just before and are always the koto's. "B4- .25" a soft stroke, as a back-stroke after the same note is (すくい爪).
// "A4^1~ 2" a push that is let go again before the note ends. "A4t1 1" a quick touch of the left hand right after the pluck (突き色): the note jumps up a half tone and falls back. "G4w 3" the left hand sways a long note (ゆり). These two are done by the koto, the player only plucks.
// "B4p 1" plucked with a bare finger of the left hand, "B4P 1" with one of the right hand (指): softer and rounder. The player taps it like any other note, and the string sounds that way by itself.
// "*B4 4" a tremolo of four beats, "*F#4+B4 4" one on two strings. ">13-1 2" a slide from string 13 to string 1. "~G3 4 4" four scrapes spread over four beats.
// A note ending in _ is accompaniment inside the part (soft, and never the one a long press holds; where two strings have its pitch it takes the far one, so the tune keeps its own), one ending in ! is stressed.
// Levels, koto 1 only (and koto 2 of a piece with both, below): a plain word is played on every level. "n:" before it: from Normal on. "f:" only on Hard. Below that the koto plays the note by itself, so the piece always sounds whole (`koto` on the note, read by chart in game-core.js).
// "A4o 1" plucked further along the string, 10 cm (on a short string a fifth of it): round and soft; "A4oo 1" twice as far, dark and hollow; "A4' 1" close to the end bridge, hard. Behind p, before everything else: "A4po^1_ 1". On the last note of a rolled chord or a tremolo it holds for all of it; ">13-1o 2" for a slide. The player taps as always (along in note-events.js).
// A part may be several lines that sound together, each with the same number of beats.
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, midi = q => NOTE[q[0]] + (q[1] === '#' ? 1 : 0) + 12 * (+q.at(-1) + 1), KOTO = ['', 'easy', 'easynormal', 'easynormalfull'];
const PUSH = (d, up, end) => [[0, 0], [d - .08, 0], [d - .02, up * .75], [d + .03, up], [end, up]], ROLL = .06, TOUCH = up => [[0, 0], [.07, 0], [.11, up], [.17, up], [.25, 0]], SWAY = len => Array.from({ length: Math.max(0, Math.floor((len - .45) / .1)) }, (_, i) => [.3 + .1 * i, i % 2 ? .3 : 0]), PULL = (len, down) => [[0, 0], [.25, 0], [.32, -.7 * down], [.37, -down], [.75, -down], [.83, -.3 * down], [.89, 0]].map(([t, v]) => [t * Math.min(1, len), v]);
const SPOT = { o: 1, oo: 2, "'": -1 }, SIGN = /(oo?|')$/;
// Such a sign, or any degree between -1 and 2, in cm further along than usual, for a string tuned to m
export const inward = (d, m) => Math.round(10 * (d < 0 ? 4.5 * d : d * Math.min(10, 20 * Math.min(GEOM.maxL, Math.max(GEOM.minL, lengthFor(440 * 2 ** ((m - 69) / 12))))))) / 10;
export function line(text, { t0, beat, strings, bar, second, quarter, name, even }) {
  const notes = [], level = w => /^[nf]:/.test(w) ? [w[0] === 'n' ? 1 : 2, w.slice(2)] : [0, w]; let t = 0, bars = 0; const at = (note, low) => { const q = note.replace(SIGN, ''); return q[0] === 's' ? +q.slice(1) - 1 : low ? strings.indexOf(midi(q)) : strings.lastIndexOf(midi(q)); }, when = () => t0 + t * beat, spot = (q, s) => { const k = SIGN.exec(q)?.[1]; return k ? { along: inward(SPOT[k], strings[s]) } : {}; };
  for (const b of text.split('|')) {
    const from = t; for (const word of b.split(',').map(x => x.trim()).filter(Boolean)) {
      const [lv, w] = level(word), [q, d = 1, k = 1] = w.split(/\s+/), len = +d * beat, put = (n, l = lv) => { if (!(n.s >= 0 && n.s < 13)) throw new Error(`${name}: "${word}" has no string`); notes.push(second || !l ? n : { ...n, koto: KOTO[l] }); };
      if (q[0] === '*') { const on = q.slice(1).split('+').map(x => at(x)); put({ t: when(), s: on.at(-1), g: second ? .3 : .45, tech: 'tremolo', len: len - .12, ...(on.length > 1 ? { strings: on } : {}), ...spot(q, on.at(-1)) }); }
      else if (q[0] === '>') { const [a, z] = q.slice(1).split('-').map(x => parseInt(x)); put({ ...slideNote(when(), a - 1, z - 1, len - .1), ...(second ? { g: .3 } : {}), ...spot(q, Math.round((a + z) / 2) - 1) }); }
      else if (q[0] === '~') for (let i = 0; i < +k; i++) put(rubNote(t0 + (t + i * d / k) * beat, at(q.slice(1)), d / k * beat * .8), lv || 2);
      else if (q !== 'r') { const rolled = q.split('/'); rolled.slice(0, -1).forEach((x, i) => put({ t: when() - (rolled.length - 1 - i) * ROLL, s: at(x), beats: .25, g: second ? .3 : .4, ...(second ? {} : { low: true }), ...spot(rolled.at(-1).split('+')[0].replace(/[_!-]$/, ''), at(x)) }, 3));
        rolled.at(-1).split('+').forEach((member, i) => {
        const [own, x] = level(member), m = /^(s\d+|[A-G]#?\d)(°?)([pP]?)(oo?|')?(?:\^(\d)(~?)(?:@([\d.]+))?)?(?:v(\d))?(?:t(\d))?(w?)([_!-]?)$/.exec(x); if (!m) throw new Error(`${name}: cannot read "${word}"`);
        const [, p, bell, finger, far, up, back, rise, down, touch, sway, mark] = m, soft = mark === '_', low = !second && (soft || i > 0), n = { t: when(), s: at(p, soft), beats: len / quarter, g: second ? (soft ? .26 : mark === '!' ? .5 : .36) : soft ? .32 : mark === '-' ? .38 : mark ? .72 : low ? .4 : !even && (t - from) % bar === 0 ? .62 : .5, ...(low ? { low } : {}) };
        // Keep the written backstroke for the hands. A matching preceding
        // thumb on this string is still required by the gesture planner.
        if (mark === '-') n.gesture = 'sukui';
        if (far) n.along = inward(SPOT[far], strings[n.s]); if (bell) n.tech = 'harmonic'; else if (finger && !up && !down) n.bare = finger === 'p' ? 'left' : 'right'; if (up) { const hold = (w.split(/\s+/)[2] ?? d) * beat - .12; n.tech = 'push'; n.curve = PUSH((rise ? +rise : +d / 2) * beat, +up, back ? hold - .2 : hold); if (back) n.curve.push([hold - .1, 0]); } if (down) { n.tech = 'pull'; n.curve = PULL(len, +down); }
        if (touch) { n.curve = TOUCH(+touch); n.orn = 'touch'; } if (sway) { n.curve = SWAY(len); n.orn = 'sway'; } put(n, own || lv);
      }); }
      t += +d;
    }
    if (Math.abs(t - from - bar) > 1e-9) throw new Error(`${name}: bar ${bars + 1} of a line has ${t - from} beats, not ${bar}: ${b.trim().slice(0, 40)}`); bars++;
  }
  return { notes, beats: t };
}
// even: all notes of the tune are equally strong, as a player reads a sheet that gives no loudness; a piece without it stresses the first beat of each bar.
// A piece from its sections: each has a speed and both parts. Returns the song as the game wants it, with koto 2 in `second` (its own tuning, its notes ready to play).
// mark: how loud a section is, 'p' or 'mf' as in dynamics.js; it holds for the kotos, not for the band.
// both: true: two people play, and neither only accompanies. Koto 2 is read exactly like koto 1: levels, stressed notes, accompaniment (_). lead, in a section: who has the tune, bar by bar: '1 1 2 2 12 1/2 -' (koto 1, koto 2, both at once, first one and in the second half of the bar the other, nobody). Whoever does not have it plays softer, by ASIDE, and a little further along the strings (LISTEN, a degree as below), as teachers tell pupils to accompany: so the tune stays clear in its colour, too. Where a section says place, that holds.
// place, in a section: ['0 0 1 1', '1 1 0'], how far along the string koto 1 and koto 2 pluck, bar by bar, the last one to the end: a degree as in inward (0 as usual, 1 like "o", 2 like "oo", -1 like "'"); '0>1' moves within the bar, '0/1' changes in its middle. A note with a sign of its own keeps that.
// players: who else accompanies (band.js), as [{ kind: 'shakuhachi' | 'shamisen' | 'bass' | 'koto', tuning, pan, gain }], and in each section `band` with one part for each of them, written as band-score.js says (a koto: as here). Without `two` there is no second koto.
const ASIDE = .67, LISTEN = .6;      // about 3.5 dB; 6 cm
const degree = (c, bars) => { const all = `${c}`.trim().split(/\s+/), b = Math.max(0, bars + .01), q = all[Math.min(all.length - 1, Math.floor(b))], [x, y = x] = q.split(/[/>]/).map(Number), k = b % 1; return q.includes('>') ? x + (y - x) * k : k < .5 ? x : y; };
function aside(N, starts, me, tuned) {
  const g = N.map(n => n.g ?? .5).sort((a, b) => a - b), ref = g[Math.floor(g.length * .6)] || .5;      // as in prepare (note-events.js)
  for (const n of N) { const i = starts.findLastIndex(s => s.t <= n.t + .02), s = starts[i]; if (!s?.lead || n.tech === 'rub') continue; const b = (n.t + .02 - s.t) / s.beat / s.bar, who = s.lead.trim().split(/\s+/)[Math.floor(b)] ?? '', now = who.includes('/') ? who.split('/')[b % 1 < .5 ? 0 : 1] : who; if (now && now !== '-' && !now.includes(me)) { n.v = ASIDE * Math.min(1, Math.max(.2, .62 * ((n.g ?? .5) / ref) ** .5)); if (!n.bare) n.along ??= inward(LISTEN, tuned[n.s]); } }
}
export function piece({ id, title, strings, second, sections, taste, bar = 4, players = [], ...rest }) {
  const notes = [], other = [], band = players.map(p => ({ ...p, notes: [] })), quarter = 60 / sections[taste[0]].bpm, starts = [], marks = []; let t0 = .3;
  for (const [i, S] of sections.entries()) {
    const beat = 60 / S.bpm, o = { t0, beat, bar: S.bar ?? bar, quarter, even: rest.even }, all = [].concat(S.one).map(x => line(x, { ...o, strings, name: `${title}, part ${i + 1}, koto 1` })), two = [].concat(S.two ?? []).map(x => line(x, { ...o, strings: second, second: !rest.both, name: `${title}, part ${i + 1}, koto 2` })), n = all[0].beats;
    [[all, strings], [two, second]].forEach(([L, tuned], k) => { const c = S.place?.[k]; if (c) for (const q of L.flatMap(l => l.notes)) if (q.along === undefined && q.tech !== 'rub') { const d = degree(c, (q.t - t0) / beat / o.bar); q.along = d ? inward(d, tuned[q.s]) : 0; } });
    if ([...all, ...two].some(l => l.beats !== n)) throw new Error(`${title}, part ${i + 1}: the lines have ${[...all, ...two].map(l => l.beats)} beats`);
    band.forEach((p, k) => { const o2 = { t0, beat, bar: o.bar, tuning: p.tuning, before: p.notes.at(-1), name: `${title}, part ${i + 1}, ${p.kind} ${k + 1}` }, x = S.band?.[k]; if (x) p.notes.push(...p.kind === 'koto' ? line(x, { ...o, strings: p.tuning, second: true, name: o2.name }).notes : PARTS[p.kind](x, o2)); });
    notes.push(...all.flatMap(l => l.notes)); other.push(...two.flatMap(l => l.notes)); starts.push({ t: t0, beat, name: S.name, bar: o.bar, ...(S.lead ? { lead: S.lead } : {}) }); if (S.mark) marks.push([Math.max(0, t0 - .06), S.mark]); t0 += n * beat;
  }
  if (rest.both) { aside(notes, starts, '1', strings); aside(other, starts, '2', second); } const [k, from, to] = taste, at = b => starts[k].t + b * starts[k].beat; TUNE[id] = [at(from) - .02, at(to) - .1];
  return { ...rest, id, title, quarter, tuning: { strings }, notes, seconds: t0 + 1.2, starts, ...(marks.length ? { dynamics: marks } : {}), ...(second ? { second: prepare({ tuning: { strings: second }, notes: other }) } : {}), ...(band.length ? { band: band.map(p => p.kind === 'koto' ? prepare(p) : p) } : {}) };
}
// ---- the pieces ----
// The tune: Rentarō Taki, 1901 (he died in 1903), as the first print has it, with the E sharp; it is the one in game-core.js. Everything else is ours.
// Koto 1 keeps the tuning of the first Kōjō no Tsuki of the game. Koto 2 is tuned lower and wider: D3 E3 F#3 G3 A3 B3 C#4 D4 F#4 G4 B4 D5 F#5.
// Moonrise (slow, free) · the tune, plain · the tune again, first low under high notes of koto 2, then with a ringing string between its notes · a storm: the tune fast, then runs, tremolos and slides · the last line, broad · the moon sets.
const CASTLE = [59, 54, 55, 59, 61, 62, 64, 65, 66, 67, 71, 73, 74], LOWER = [50, 52, 54, 55, 57, 59, 61, 62, 66, 67, 71, 74, 78];
const KOJO = piece({ id: 'kojo-duo', title: 'Kōjō no Tsuki, duet', strings: CASTLE, second: LOWER, taste: [1, 0, 7], sections: [
  { name: 'moonrise', bpm: 54,
    one: ['B3+n:s1 2,n:F#4° 1,n:B4° 1|D5+n:D4 1.5,C#5 .5,B4 2|G4+n:G3 1,F#4 1,F4^1 2|B3 3,r 1|>13-1 2,r 2', 'r 4|r 4|r 4|n:*D5 3,r 1|r 4'],
    two: 'r 1,F#3 .5,B3 .5,D4 .5,F#4 .5,B4 .5,D5 .5|G3 1,B3 1,G4 1,D4 .5,B3 .5|E3 1,D3 .5,B3 .5,C#4 1,F#3 .5,C#4 .5|B3 .5,D4 .5,F#4 .5,B4 .5,D5 .5,F#5 .5,D5 .5,B4 .5|r 2,F#3 1,B3 1' },
  { name: 'tune', bpm: 60,
    one: ['F#4 .5,F#4 .5,B4 .5,C#5 .5,D5 .5,C#5 .5,B4 1|G4 .5,G4 .5,F#4 .5,F4^1@.5 1.5,r 1|F#4 .5,F#4 .5,B4 .5,C#5 .5,D5 .5,C#5 .5,B4 1|G4 .5,E4 .5,F#4 .75,n:F#4 .25,B3+n:s1 1,r 1|D4 .5,D4 .5,C#4 .5,B3 .5,G4 .75,n:G4 .25,F#4 1|E4 .5,F#4 .5,G4 .75,n:G4 .25,F#4v1 1,r 1|F#4+n:F#3 .5,F#4 .5,B4+n:B3 .5,C#5 .5,D5+n:D4 .5,C#5 .5,B4 1|G4 .5,E4 .5,F#4 .75,n:F#4 .25,B3+n:s1 2',
      'n:s1_ 1,f:D4_ 1,n:F#3_ 1,f:D4_ 1|n:G3_ 1,f:D4_ 1,n:F#3_ 1,f:C#4_ 1|n:s1_ 1,f:D4_ 1,n:F#3_ 1,f:D4_ 1|n:G3_ 1,n:F#3_ 1,r 2|n:F#3_ 2,n:G3_ 1,f:D4_ 1|n:G3_ 1,f:s1_ 1,n:F#3_ 1,f:C#4_ 1|r 4|n:G3_ 1,n:F#3_ 1,r 2'],
    two: 'B3 1,D4 .5,F#4 .5,B3 1,D4 .5,F#4 .5|G3 1,B3 .5,D4 .5,F#3 1,F#4° .5,B4° .5|B3 1,D4 .5,F#4 .5,B3 .5,F#4 .5,D4 .5,F#4 .5|E3 1,F#3 1,B3 .5,F#4 .5,B4 .5,F#4 .5|D3 1,A3 .5,F#3 .5,G3 1,B3 .5,D4 .5|E3 1,G3 .5,B3 .5,F#3 .5,C#4 .5,F#4 1|B3 .5,F#4 .5,D4 .5,F#4 .5,B3 .5,F#4 .5,D4 .5,F#4 .5|E3 1,F#3 1,B3 .5,D4 .5,F#4 .5,B4 .5' },
  { name: 'again', bpm: 66,
    one: ['F#3 .25,f:F#3 .25,F#3 .25,f:G3 .25,B3 .25,f:B3 .25,C#4 .25,f:B3 .25,D4 .25,f:D4 .25,C#4 .25,f:D4 .25,B3+n:s1 1|G4+n:G3 .25,f:G4 .25,G4 .25,f:G4 .25,F#4 .5,F4^1@.5 1.5,r 1|F#3 .25,f:F#3 .25,F#3 .25,f:G3 .25,B3 .25,f:C#4 .25,C#4 .25,f:D4 .25,D4 .25,f:D4 .25,C#4 .25,f:C#4 .25,B3+n:s1 1|G4 .25,f:G4 .25,E4 .25,f:E4 .25,F#4 .75,f:F#4 .25,B3+n:s1 1,r 1|D4 .25,f:F#4_ .25,D4 .25,f:F#4_ .25,C#4 .25,f:F#4_ .25,B3 .25,f:F#4_ .25,G4 .75,f:G4 .25,F#4 1|E4 .25,f:B3_ .25,F#4 .25,f:B3_ .25,G4 .75,f:G4 .25,F#4 1,n:F#4° .5,n:B4° .5|F#4+n:F#3 .25,f:B3_ .25,F#4 .25,f:B3_ .25,B4+n:B3 .25,f:F#4_ .25,C#5 .25,f:F#4_ .25,D5+n:D4 .25,f:F#4_ .25,C#5 .25,f:F#4_ .25,B4+n:B3 1|G4 .25,f:B3_ .25,E4 .25,f:B3_ .25,F#4 .75,f:F#4 .25,B3+n:s1 2',
      'r 4|r 4|r 4|r 4|n:F#3_ 2,n:G3_ 2|n:G3_ 1,r 1,n:F#3_ 1,r 1|r 4|n:G3_ 1,n:F#3_ 1,r 2'],
    two: 'r .5,D5 .5,B4 .5,F#5 .5,D5 .5,F#5 .5,B4 1|G3 1,B3 .5,D4 .5,F#3 1,F#5 .25,D5 .25,B4 .25,F#4 .25|r .5,F#5 .5,D5 .5,F#5 .5,B4 .5,F#5 .5,D5 1|E3 1,F#3 1,B3 .5,F#4 .5,B4 .5,D5 .5|D3 .5,A3 .5,F#3 .5,D3 .5,G3 .5,D4 .5,B3 .5,D4 .5|E3 .5,B3 .5,G3 .5,B3 .5,F#3 .5,C#4 .5,F#4 1|B3 .5,F#4 .5,D4 .5,F#4 .5,B3 .5,F#4 .5,D4 .5,F#4 .5|E3 .5,B3 .5,F#3 .5,C#4 .5,B3 .5,D4 .5,F#4 .5,B4 .5' },
  { name: 'storm', bpm: 96,
    one: ['~G3 4 4|F#4 .5,n:F#4 .5,B4 .5,n:C#5 .5,D5 .5,n:C#5 .5,B4 1|G4 .5,n:G4 .5,F#4 .5,n:F4 .5,F#4 1,n:B3 .25,f:C#4 .25,n:D4 .25,f:E4 .25|F#4 .5,n:F#4 .5,B4 .5,n:C#5 .5,D5 .5,n:C#5 .5,B4 1|G4 .5,n:E4 .5,F#4 .75,f:F#4 .25,B3 1,n:F#3 .25,f:G3 .25,n:B3 .25,f:C#4 .25|D4 .5,n:D4 .5,C#4 .5,n:B3 .5,G4 .75,f:G4 .25,F#4 1|E4 .5,n:F#4 .5,G4 .75,f:G4 .25,F#4 1,n:D5 .25,f:C#5 .25,n:B4 .25,f:G4 .25|F#4+n:F#3 .5,n:F#4 .5,B4+n:B3 .5,n:C#5 .5,D5+n:D4 .5,n:C#5 .5,B4+n:B3 1|G4 .5,n:E4 .5,F#4 .75,f:F#4 .25,B3+n:s1 1,r 1'
      + '|F#4 .5,n:F#4 .5,B4 .5,n:C#5 .5,D5+n:D4 2|G4 .5,n:G4 .5,B4 .5,n:C#5 .5,D5+n:D4 2|D5 .25,f:C#5 .25,n:B4 .25,f:G4 .25,F#4 .25,f:G4 .25,n:B4 .25,f:C#5 .25,D5 .25,f:C#5 .25,n:B4 .25,f:G4 .25,F#4 .25,f:F4 .25,n:E4 .25,f:D4 .25|C#4 .25,f:D4 .25,n:E4 .25,f:F4 .25,F#4 .25,f:G4 .25,n:B4 .25,f:C#5 .25,D5 1,>13-1 1|s1 4|D4 4|D5+n:D4 1,C#5+n:C#4 1,B4+n:B3 2|>13-1 2,r 2',
      'r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|n:*F#4+B4 4|n:*B4+D5 4|r 4|r 4',
      'r 4|f:s1_ 2,f:F#3_ 2|f:G3_ 2,f:F#3_ 1,r 1|f:s1_ 2,f:F#3_ 2|f:G3_ 1,f:F#3_ 1,r 2|f:F#3_ 2,f:G3_ 2|f:G3_ 2,f:F#3_ 1,r 1|r 4|f:G3_ 1,f:F#3_ 1,r 1,~G3 1 1|f:s1_ 2,r 2|f:G3_ 2,r 2|r 4|r 4|r 4|r 4|r 4|r 4'],
    two: 'B3_ .5,F#4_ .5,B3_ .5,F#4_ .5,B3 .5,F#4 .5,B3 .5,F#4 .5|B3 .5,F#4 .5,D4 .5,F#4 .5,B3 .5,F#4 .5,D4 .5,F#4 .5|G3 .5,D4 .5,B3 .5,D4 .5,F#3 .5,C#4 .5,F#3 .5,F#4 .5|B3 .5,F#4 .5,D4 .5,F#4 .5,B3 .5,F#4 .5,B4 .5,F#4 .5|E3 .5,B3 .5,F#3 .5,C#4 .5,B3 .5,F#4 .5,B3 .5,F#4 .5|D3 .5,A3 .5,F#3 .5,D3 .5,G3 .5,D4 .5,B3 .5,D4 .5|E3 .5,B3 .5,G3 .5,B3 .5,F#3 .5,C#4 .5,F#3 .5,F#4 .5|B3 .5,F#4 .5,D4 .5,F#4 .5,B3 .5,F#4 .5,D4 .5,F#4 .5|E3 .5,B3 .5,F#3 .5,C#4 .5,B3 1,>1-13 1'
      + '|B3! 1,D4 1,F#4 .5,F#4 .5,B4 .5,D5 .5|G3! 1,D4 1,G4 .5,G4 .5,B4 .5,D5 .5|B3 .5,F#4 .5,D4 .5,F#4 .5,G3 .5,D4 .5,B3 .5,G3 .5|E3 .5,B3 .5,B3 .5,D4 .5,F#3 .5,C#4 .5,F#3 1|>1-13 2,>13-1 2|B3 .5,D4 .5,F#4 .5,B4 .5,D5 .5,F#5 .5,D5 .5,B4 .5|G3! 1,F#3! 1,B3 .5,F#4 .5,B4 1|r 2,D3 2' },
  { name: 'broad', bpm: 72,
    one: ['F#4+n:F#3+f:B3 1,F#4 1,B4+n:B3 1,C#5+n:C#4 1|D5+n:D4+f:B4 1,C#5+n:C#4 1,B3 2|G4+n:G3 1,E4^2@1 2.5,n:F#4 .5|B3+n:s1+f:F#3 4', 'r 4|r 2,n:*B4 2|r 4|r 4'],
    two: 'B3 .5,F#4 .5,B4 .5,D5 .5,B3 .5,F#4 .5,F#3 .5,C#4 .5|G3 .5,D4 .5,F#3 .5,C#4 .5,B3 .5,F#4 .5,B4 .5,F#5 .5|E3 1,G3 .5,B3 .5,F#3 1,C#4 .5,F#4 .5|B3 .5,F#4 .5,B4 .5,D5 .5,F#5 2' },
  { name: 'moonset', bpm: 54,
    one: ['F#3 2,B3 2|>1-13 2,r 2|B3+n:s1+f:F#3 4', 'n:F#4° 1,n:B4° 1,n:D5° 2|r 4|r 4'],
    two: 'D3 1,F#3 1,B3 1,F#4 1|r 2,D5° 1,B4° 1|B3_ 1,F#4_ 1,B4° 2' },
] });
// The tune: Rentarō Taki, 1901, in its first print with the E sharp (the one in docs/game-core.js). Everything else is ours.
// Koto 1 keeps the tuning of the game's Kōjō no Tsuki. Koto 2 has a whole low octave and five high strings for its harmonics: D3 E3 F#3 G3 A3 B3 C#4 D4 F#4 A4 B4 C#5 D5.
// The tune has four lines of two bars. All of it is heard in one piece only at the end. Before that: its first notes as a question, its first half shared between harmonics and the plain voice, the same half in a warm major colour (the banquet), its second half over a hammering second koto (the camp), and pieces of it in the wind.
const MOON = [50, 52, 54, 55, 57, 59, 61, 62, 66, 69, 71, 73, 74];
const NIGHT = piece({ id: 'kojo-night', title: 'Kōjō no Tsuki, at night', strings: CASTLE, second: MOON, taste: [8, 0, 7], tuneIn: 'moon', sections: [
  { name: 'night', bpm: 48,
    one: ['F#3 4|B3 2,r 2|F#4 1,F#4 1,B4 2|C#5 2,r 2', 'r 4|r 2,~G3 2 1|r 4|r 2,n:F#4° 1,n:B4° 1'],
    two: 'r 2,D3_ 2|r 1,F#3_ 1,D3_ 2|B3_ 1,r 1,D4_ 1,F#4° 1|F#3_ 2,C#4_ 1,r 1' },
  { name: 'moonrise', bpm: 54,
    one: ['B3 4|G4 .5,G4 .5,F#4 .5,F4^1@.5 1.5,r 1|F#3 4|G4 .5,E4 .5,F#4 .75,n:F#4 .25,B3+n:s1 2|B3 2,D4 2|>1-13 2,r 2', 'n:*F#4 4|r 4|n:*B4 4|r 4|n:F#4°+f:B4° 2,n:B4°+f:D5° 2|r 4'],
    two: 'F#4° .5,F#4° .5,B4° .5,C#5° .5,D5° .5,C#5° .5,B4° 1|G3_ 1,r 1,F#3_ 1,C#4_ 1|F#4° .5,F#4° .5,B4° .5,C#5° .5,D5° .5,C#5° .5,B4° 1|E3_ 1,F#3_ 1,B3_ 2|D3_ 1,A3_ 1,F#4° 1,A4° 1|A3 1,C#4 1,A4 2' },
  { name: 'spring', bpm: 72,
    one: ['F#4+n:D4 .5,F#4 .5,B4+n:G4 .5,C#5 .5,D5+n:F#4 .5,C#5 .5,B4+n:G4 1|G4+n:B3 .5,G4 .5,F#4+n:D4 .5,F4 .5,F#4+n:D4 1,n:F#4° .5,n:B4° .5|F#4+n:D4 .5,F#4 .5,B4+n:G4 .5,C#5 .5,D5+n:F#4 .5,C#5 .5,B4+n:G4 1|G4+n:B3 .5,E4 .5,F#4+n:D4 .75,f:F#4 .25,B3+n:s1 2',
      'r .75,f:D4_ .25,r .75,f:D4_ .25,r .75,f:D4_ .25,r 1|r .75,f:D4_ .25,r 3|r .75,f:D4_ .25,r .75,f:D4_ .25,r .75,f:D4_ .25,r 1|r .75,f:B3_ .25,r 3'],
    two: 'D3 .75,A3 .25,G3 .75,B3 .25,F#3 .75,A3 .25,G3 .75,D4 .25|G3 .75,D4 .25,F#3 .75,D4 .25,D3 .75,A3 .25,F#4_ .5,D4_ .5|D3 .75,A3 .25,G3 .75,B3 .25,F#3 .75,D4 .25,G3 .75,B3 .25|G3 .75,B3 .25,A3 .75,C#4 .25,B3 1,F#3 1' },
  { name: 'cups', bpm: 80,
    one: ['D4 .5,n:F#4_ .5,G3 .5,n:F#4_ .5,F#3 .5,n:F#4_ .5,G3 .5,n:D4_ .5|G4+n:B3 .5,G4 .5,F#4+n:D4 .5,F4 .5,F#4+n:D4 1,r 1|D4 .5,n:F#4_ .5,G3 .5,n:F#4_ .5,F#3 .5,n:F#4_ .5,G3 .5,n:B3_ .5|G4+n:B3 .5,E4 .5,F#4+n:D4 .75,f:F#4 .25,B3+n:s1 2',
      'r .75,f:B3_ .25,r .75,f:D4_ .25,r .75,f:B3_ .25,r 1|r 4|r .75,f:B3_ .25,r .75,f:D4_ .25,r .75,f:B3_ .25,r 1|r 4'],
    two: 'F#4! .5,F#4! .5,B4! .5,C#5! .5,D5! .5,C#5! .5,B4! 1|G3 .75,D4 .25,F#3 .75,D4 .25,D3 .75,A3 .25,D4_ .5,F#4_ .5|F#4_ .5,F#4_ .5,B4_ .5,C#5_ .5,D5_ .5,C#5_ .5,B4_ 1|G3 .75,B3 .25,A3 .75,C#4 .25,B3 1,F#3 1' },
  { name: 'frost', bpm: 76,
    one: ['r 2,D5+n:D4 .5,B4 1.5|D5+n:D4 .5,B4 .5,r 1,B4+n:B3 .5,F#4 1.5', '~G3 2 2,r 2|r 4'],
    two: 'B3 .5,F#4 .5,B3 .5,F#4 .5,B3 .5,F#4 .5,B3 .5,F#4 .5|B3 .5,F#4 .5,B3 .5,F#4 .5,B3 .5,F#4 .5,B3 .5,F#4 .5' },
  { name: 'camp', bpm: 88,
    one: ['F#4 .25,f:F#4 .25,n:F#4 .25,f:F#4 .25,G4 .25,f:G4 .25,n:G4 .25,f:G4 .25,F#4 .25,f:F#4 .25,n:F#4 .25,f:F#4 .25,F4 .25,f:F4 .25,n:F4 .25,f:F4 .25|F#4 .25,f:F#4 .25,n:F#4 .25,f:F#4 .25,G4 .25,f:G4 .25,n:G4 .25,f:G4 .25,B4 .25,f:B4 .25,n:B4 .25,f:B4 .25,D5 .25,f:D5 .25,n:D5 .25,f:D5 .25|D4+n:D5 .5,n:D4 .5,C#4+n:C#5 .5,n:B3 .5,G4+n:G3 .75,f:G4 .25,F#4+n:F#3 1|E4 .5,n:F#4 .5,G4+n:G3 .75,f:G4 .25,F#4+n:F#3 1,r 1',
      'r 4|r 4|r 4|r 3,~G3 1 1'],
    two: 'B3 .5,F#4 .5,B3 .5,D4 .5,B3 .5,F#4 .5,C#4 .5,C#4 .5|B3 .5,F#4 .5,B3 .5,D4 .5,G3 .5,D4 .5,B3 .5,F#4 .5|B3 .5,F#4 .5,F#3 .5,F#4 .5,G3 .5,D4 .5,F#3 .5,C#4 .5|E3 .5,B3 .5,G3 .5,B3 .5,F#3 .5,C#4 .5,F#3 .5,C#4 .5' },
  { name: 'swords', bpm: 100,
    one: 'F#4+n:F#3+f:B3 .5,n:F#4 .5,B4+n:B3 .5,n:C#5 .5,D5+n:D4+f:F#4 .5,n:C#5 .5,B4+n:B3 1|G4+n:G3 .5,n:E4 .5,F#4+n:F#3 .75,f:F#4 .25,B3+n:s1 1,>1-13 1',
    two: 'B3! .5,F#4 .5,B3 .5,F#4 .5,B3! .5,F#4 .5,B3 .5,F#4 .5|E3 .5,B3 .5,F#3 .5,C#4 .5,B3! 1,r 1' },
  { name: 'ruin', bpm: 50,
    one: ['r 2,G4 1,F#4 1|F4^1 3,r 1|B3 4|E4 1,F#4 1,G4v1 2|F#4 2,r 2', '~G3 2 2,r 2|r 4|n:*F#4+B4 3,r 1|r 4|r 2,~G3 2 1'],
    two: 'D3_ 2,r 2|C#4_ 1,r 1,F#3_ 2|B3 1,A3 1,G3 1,F#3 1|E3_ 1,r 1,G3_ 1,B3_ 1|F#3_ 1,C#4_ 1,r 2' },
  { name: 'moon', bpm: 56,
    one: ['F#4 .5,F#4 .5,B4 .5,C#5 .5,D5 .5,C#5 .5,B4 1|G4 .5,G4 .5,F#4 .5,F4^1@.5 1.5,r 1|F#4 .5,F#4 .5,B4 .5,C#5 .5,D5 .5,C#5 .5,B4 1|G4 .5,E4 .5,F#4 .75,n:F#4 .25,B3+n:s1 1,r 1|D4 .5,D4 .5,C#4 .5,B3 .5,G4 .75,n:G4 .25,F#4 1|E4 .5,F#4 .5,G4 .75,n:G4 .25,F#4 1,n:F#4°+f:B4° 1|F#4+n:F#3 .5,F#4 .5,B4+n:B3 .5,C#5 .5,D5+n:D4 .5,C#5 .5,B4+n:B3 1|G4 .5,E4 .5,F#4 .75,n:F#4 .25,B3+n:s1 2',
      'n:D4_ 1,f:G3_ 1,n:F#3_ 1,f:B3_ 1|n:G3_ 1,f:D4_ 1,n:C#4_ 1,f:F#3_ 1|n:B3_ 1,f:G3_ 1,n:D4_ 1,f:B3_ 1|n:G3_ 1,n:F#3_ 1,r 2|n:B3_ 1,f:F#3_ 1,n:G3_ 1,f:B3_ 1|n:G3_ 1,f:B3_ 1,n:F#3_ 1,r 1|r 4|n:G3_ 1,n:F#3_ 1,r 2'],
    two: 'B3_ 1,D5° 1,F#4° 1,D5° 1|G3_ 1,B4° 1,C#4_ 1,F#4° .5,C#5° .5|D3_ 1,B4° 1,D5° 1,F#4° 1|E3_ 1,C#4_ 1,B3_ 1,F#4° .5,B4° .5|D3_ 1,A3_ 1,B4° 1,D5° 1|E3_ 1,B3_ 1,F#3_ 1,D5° 1|B3 .5,F#4 .5,D4 .5,F#4 .5,B3 .5,F#4 .5,D4 .5,B4° .5|E3_ 1,F#3_ 1,B3_ 1,F#4° 1' },
  { name: 'end', bpm: 48,
    one: ['F#3 2,B3 2|B3+n:F#3 4', 'n:F#4°+f:B4° 2,n:B4°+f:D5° 2|r 4'],
    two: 'r 2,D3_ 2|r 2,F#4° 2' },
] });
// The tune: Teiichi Okano, printed in 1914 in the school songbook; he died in 1941. It is the one in docs/game-core.js. Everything else is ours.
// Koto 1 keeps the tuning of the game's Furusato. Koto 2 is tuned lower, with the notes its chords need: D3 E3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4 D5.
// From far away (koto 2 opens, harmonics answer) · the tune, plain, over rolling chords · a slide · the tune again in running notes with a second voice under it, then koto 2 takes the tune and koto 1 plays above, and the last line together · the last words once more, and the end.
const HOME = [62, 55, 57, 59, 62, 66, 67, 69, 71, 72, 74, 76, 79], LOW = [50, 52, 55, 57, 59, 60, 62, 64, 66, 67, 69, 71, 74];
const FURUSATO = piece({ id: 'furusato-duo', title: 'Furusato, duet', strings: HOME, second: LOW, bar: 3, taste: [1, 0, 11], sections: [
  { name: 'far', bpm: 76,
    one: ['r 3|G4 3|C5 1,C5 1,A4 1|G4+n:G3 3', 'r 3|n:D5° 1,n:B4° 1,n:D5° 1|r 3|r 3'],
    two: 'G3 1,D4 1,G4 1|B3 1,G4 1,D4 1|C4 1,G4 1,F#4 1|G3 1,D4 1,B4 1' },
  { name: 'tune', bpm: 80,
    one: ['G4 1,G4 1,G4 1|A4 1.5,B4 .5,A4 1|B4 1,B4 1,C5 1|D5 2,r 1|C5 1,D5 1,E5 1|B4 1.5,C5 .5,B4 1|A4 1,A4 1,F#4^1@1 1 3|r 3|A4 .5,G4 .5,A4 1,D4 1|G4 .5,A4 .5,B4 1,B4 1|C5 .5,B4 .5,C5 1.5,E5 .5|D5 .5,C5 .5,B4 1,r 1|D5 1,D5 1,D5 1|G4 1.5,A4^2@.5 1.5|C5 1,C5 1,A4 1|G4v1 2,r 1',
      'n:G3_ 1,f:B3_ 1,f:D4_ 1|n:A3_ 1,f:D4_ 1,f:F#4_ 1|n:G3_ 1,f:D4_ 1,r 1|n:B3_ 1,f:D4_ 1,f:G4_ 1|n:G3_ 1,r 2|n:B3_ 1,f:D4_ 1,f:G4_ 1|n:A3_ 1,r 2|n:G3_ 1,f:B3_ 1,f:D4_ 1|n:A3_ 1,f:F#4_ 1,r 1|n:G3_ 1,f:D4_ 1,f:D4_ 1|n:G3_ 1,r 2|n:B3_ 1,f:D4_ 1,f:G4_ 1|n:G3_ 1,f:B3_ 1,f:D4_ 1|n:B3_ 1,r 2|n:A3_ 1,r 1,f:D4_ 1|n:G3_ 1,f:B3_ 1,f:D4_ 1'],
    two: 'G3 .5,B3 .5,D4 .5,G4 .5,D4 .5,B3 .5|D3 .5,A3 .5,D4 .5,F#4 .5,D4 .5,A3 .5|G3 .5,B3 .5,D4 .5,G4 .5,C4 .5,E4 .5|G3 .5,B3 .5,D4 .5,G4 .5,B4 .5,G4 .5|C4 .5,E4 .5,G4 .5,E4 .5,C4 .5,E4 .5|G3 .5,D4 .5,B3 .5,E4 .5,D4 .5,B3 .5|D3 .5,A3 .5,C4 .5,F#4 .5,D4 .5,A3 .5|G3 .5,B3 .5,D4 .5,G4 .5,B4 .5,D5 .5|D3 .5,B3 .5,D4 .5,F#4 .5,A3 .5,F#4 .5|G3 .5,D4 .5,B3 .5,D4 .5,G3 .5,D4 .5|C4 .5,G4 .5,E4 .5,G4 .5,C4 .5,G4 .5|G3 .5,E4 .5,D4 .5,G4 .5,B4 .5,G4 .5|G3 .5,B3 .5,D4 .5,G4 .5,B4 .5,G4 .5|E3 .5,B3 .5,E4 .5,C4 .5,E4 .5,B3 .5|A3 .5,E4 .5,C4 .5,E4 .5,D4 .5,F#4 .5|G3 .5,D4 .5,B3 .5,D4 .5,G4 1' },
  { name: 'slide', bpm: 80,
    one: ['G3 3|>1-13 2,r 1', 'n:G4° 1,n:B4° 1,n:D5° 1|r 3'],
    two: 'G3 1,D4 1,G4 1|D3 1,A3 1,F#4 1' },
  { name: 'again', bpm: 84,
    one: ['G4+f:G3 .5,n:D4_ .5,G4 .5,n:B3_ .5,G4 .5,n:D4_ .5|A4+f:A3 .5,n:F#4_ .5,n:D4_ .5,B4 .5,A4 .5,n:F#4_ .5|B4+f:B3 .5,n:G4_ .5,B4 .5,n:D4_ .5,C5 .5,n:G4_ .5|D5+f:D4 .5,n:B4_ .5,n:G4_ .5,n:D4_ .5,n:G4_ .5,n:B4_ .5|C5+f:G3 .5,n:G4_ .5,D5 .5,n:G4_ .5,E5 .5,n:G4_ .5|B4+f:B3 .5,n:G4_ .5,n:D4_ .5,C5 .5,B4 .5,n:G4_ .5|A4+f:A3 .5,n:F#4_ .5,A4 .5,n:D4_ .5,F#4 .5,n:D4_ .5|G4+f:G3 .5,n:D4_ .5,n:B3_ .5,n:G3_ .5,n:B3_ .5,n:D4_ .5'
      + '|F#4 .5,n:D4_ .5,A4 .5,n:F#4_ .5,D5 .5,n:A4_ .5|B4 .5,n:D4_ .5,D5 .5,n:B4_ .5,G5 .5,n:D5_ .5|E5 .5,n:G4_ .5,C5 .5,n:G4_ .5,E5 .5,n:G4_ .5|D5 .5,n:G4_ .5,B4 .5,n:G4_ .5,D5 .5,n:B4_ .5|D5+n:D4+f:G4 1,D5 1,D5+n:B4 1|G4+n:B3 1.5,A4 .5,B4+n:G3 1|C5+n:A3 1,C5 1,A4+n:D4 1|G4+n:G3 3',
      'r 3|r 3|r 3|r 2.25,f:A4_ .25,r .25,f:D5_ .25|r 3|r 3|r 3|r 2.75,f:G4_ .25|r 3|r 3|r 3|r 2.25,f:C5_ .25,r .25,f:C5_ .25|r 3|r 3|r 3|r 3'],
    two: 'G3+B3 2,D4 1|D3+F#4 1.5,G4 .5,F#4 1|G3+G4 1,D4 1,E4 1|G3+B4 1,G4 1,D4 1|C4+E4 1,F#4 1,G4 1|G3+G4 1.5,E4 .5,D4 1|D3+F#4 1,C4 1,D4 1|G3+B3 1,D4 1,G3 1'
      + '|A3! .5,G3! .5,A3! 1,D3! 1|G3! .5,A3! .5,B3! 1,B3! 1|C4! .5,B3! .5,C4! 1.5,E4! .5|D4! .5,C4! .5,B3! 1,r 1|G3 .5,D4 .5,G4 .5,B4 .5,D5 .5,B4 .5|E3 .5,B3 .5,E4 .5,C4 .5,E4 .5,B3 .5|A3 .5,E4 .5,C4 .5,E4 .5,D4 .5,F#4 .5|G3 .5,D4 .5,B3 .5,D4 .5,G4 1' },
  { name: 'home', bpm: 72,
    one: ['C5+n:A3 1,C5 1,A4+n:D4 1|G3 3|B3 3|>13-1 2,r 1|G4+n:G3+f:B3 3|r 3', 'r 3|n:*G4 3|n:B4° 1,n:G4° 1,n:B4° 1|r 3|r 3|n:D5° 3'],
    two: 'C4 1,E4 1,F#4 1|G3 .5,B3 .5,D4 .5,G4 .5,B4 .5,D5 .5|E3 1,B3 1,E4 1|C4 1,A3 1,D3 1|G3 .5,D4 .5,G4 .5,B4 .5,D5 1|G3+G4 3' },
] });
// ---- Ameagari (雨上がり, after the rain), for two kotos ----
// Our own piece, tune and all, in a mixed tuning (scores/scales.md): Hirajōshi with B♭ raised to C. A C D is then the open kind of three notes, D E♭ G keeps its half step. Pushes bring back what the tuning left out: A up to B♭ is the old dark note, E♭ up to F opens the other half step too.
// Koto 2 has both forms in the middle, B♭ and C, E♭ and F: D3 G3 A3 B♭3 C4 D4 E♭4 F4 G4 A4 C5 D5 G5.
// Written the way players shape such a piece: hardly any difference in loudness (even), and the life in the ornaments: rolled chords, back-strokes, pushes that are let go, quick touches of the left hand, pulls, harmonics, tremolos.
// The last drops · the sky opens (the tune) · puddles (hopping, the two kotos in turn, runs of three strings) · a last cloud · after the rain (the tune again, koto 2 in harmonics) · the last drop.
const CLEAR = [62, 55, 57, 60, 62, 63, 67, 69, 72, 74, 75, 79, 81], UNDER = [50, 55, 57, 58, 60, 62, 63, 65, 67, 69, 72, 74, 79];
const AME = piece({ id: 'ameagari', title: 'Ameagari', even: true, strings: CLEAR, second: UNDER, taste: [1, 0, 7.9], sections: [
  { name: 'drops', bpm: 60,
    one: ['G3 4|G3/D4/D5 2,D#4v1 2|A3w 2,C4 1,D4 1|D#4^2 2,D4t1 2|G4 .75,f:G4- .25,A4 .75,f:A4- .25,C5 .75,f:C5- .25,D5 1|D#5 1,D5 1,G3 2', 'n:D5° 1,r 1,n:G4° .5,n:D5° .5,r 1|r 4|r 1,n:A4° .5,n:A4° .5,r 2|r 4|r 4|r 2,n:*D5 2'],
    two: 'r 1.5,A4° .5,r 1,D5° 1|G3 1,D4 1,r 1,G4° 1|r 2,C5° .5,r .5,D5° 1|C4 1,A3 1,D3 2|G3 .5,D4 .5,A3 .5,F4 .5,C4 .5,G4 .5,D4 .5,A4 .5|C4 1,G3 1,>1-13 2' },
  { name: 'sky', bpm: 72,
    one: ['G3/D4/D5 1.5,C5 .5,A4t1 .75,f:A4- .25,G4 1|A4 .5,C5 .5,D5t1 .75,f:D5- .25,D#5 1,D5+n:D4 1|G4t2 1,A4^1~ 1.5,G4 .5,D4w 1|D#4^2 2,D4 1,n:D5° .5,n:G4° .5|G3/D4/D5 1.5,C5t2 .5,A4 .75,f:A4- .25,C5w 1|D5 .5,D#5 .5,G4/D5/G5 1,D#5 .5,D5w 1.5|C5t2 .75,f:C5- .25,A4 .5,G4 .5,A4^1~ 1.5,G4 .5|D4 .5,D#4 .5,G4w+n:G3 3', 'r 2,n:D4_ 1,r 1|n:C4_ 2,n:G3_ 2|n:G3_ 2,r 2|n:C4_ 2,n:G3_ 2|r 2,n:D4_ 1,r 1|n:G3_ 2,n:C4_ 2|n:C4_ 1,r 1,n:G3_ 2|r 4'],
    two: 'G3 .5,D4 .5,G4 .5,C4 .5,D3 .5,A3 .5,G3 .5,D4 .5|F4 1,D4 .5,A3 .5,C4 .5,G4 .5,G3 .5,D4 .5|G3 .5,D4 .5,D4 .5,G3 .5,A#3 .5,D4 .5,G3 .5,D3 .5|C4 .5,G3 .5,F4 .5,A3 .5,D3 .5,A3 .5,D4 .5,G3 .5|G3 .5,D4 .5,G4 .5,C4 .5,D3 .5,A3 .5,F4 .5,C4 .5|G3 1,D#4 .5,G4 .5,C4 .5,G3 .5,D4 .5,G4 .5|F4 1,F4 .5,D4 .5,D4 .5,A#3 .5,G3 .5,D4 .5|D3 .5,C4 .5,G3 .5,D4 .5,G4 .5,D4 .5,G3 1' },
  { name: 'puddles', bpm: 100,
    one: ['G4 .25,f:G4- .25,n:A4 .5,C5 .25,f:C5- .25,n:D5 .5,C5 .25,f:C5- .25,n:A4 .5,G4t2 1|G3 1,C4 1,G3 1,n:D5° .5,n:G4° .5|A4 .25,f:A4- .25,n:C5 .5,D5 .25,f:D5- .25,n:D#5 .5,D5 .25,f:D5- .25,n:C5 .5,A4t1 1|D4 1,A3 1,D4 1,n:A4° .5,n:D5° .5|D5 .5,f:D#5 .25,f:D5 .25,C5+n:C4 .5,f:D5 .25,f:C5 .25,A4+n:A3 .5,f:C5 .25,f:A4 .25,G4t2+n:G3 1|G4 .5,f:G4- .25,f:A4 .25,C5 .5,f:A4 .25,f:C5- .25,D5 .5,f:C5 .25,f:D5- .25,D#5 1|G3/D4/D5 1,A4+f:A3 .5,n:D5 .5,G3/D4/C5 1,G4+f:G3 .5,n:C5 .5|A3/D4/A4 1,C5+f:C4 .5,n:A4 .5,G3/D4/G4w 2|G4 .25,f:G4- .25,n:A4 .5,C5 .25,f:C5- .25,n:D5 .5,C5 .25,f:C5- .25,n:A4 .5,G4t2 1|A4 .25,f:A4- .25,n:C5 .5,D5 .25,f:D5- .25,n:D#5 .5,D5 .25,f:D5- .25,n:C5 .5,A4t1 1|G4 .25,f:A4 .25,n:C5 .25,f:D5 .25,D#5 .25,f:G5 .25,n:A5 .5,G5 1,D#5 .5,n:D5 .5|G3 2,>13-1 2',
      'r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 4|n:*D5 2,r 2'],
    two: 'G3 .75,D4 .25,G3 .75,D4 .25,C4 .75,G4 .25,G3 1|G4 .5,A4 .5,C5 .5,D5 .5,C5 .5,A4 .5,G4 1|F4 .75,C4 .25,D4 .75,A3 .25,G3 .75,D4 .25,F4 1|A4 .5,C5 .5,D5 .5,C5 .5,D5 .5,C5 .5,A4 1|G3 .75,D4 .25,C4 .75,G3 .25,D4 .75,A3 .25,G3 1|G3 .75,D4 .25,F4 .75,C4 .25,G3 .75,D4 .25,C4 1|G3 1,D5° .5,r .5,F4 1,C5° .5,r .5|D3 1,A4° .5,r .5,G3 .5,D4 .5,G4 .5,D5 .5|r 1,G3 .5,A3 .5,C4 .5,D4 .5,C4 .5,A3 .5|A3 1,D4 .75,A3 .25,G3 .75,D4 .25,F4 1|G3 .5,C4 .5,G3 .5,C4 .5,D#4 .5,G4 .5,C4 .5,G3 .5|D3 .5,A3 .5,D4 .5,A4 .5,D5 1,r 1' },
  { name: 'cloud', bpm: 56,
    one: ['D#4v1 2,D4t1 2|A3^1~ 2,G3 2|s1 4|A3 1,C4 1,D4w 2', 'r 4|r 4|n:*D4+D#4 3,r 1|r 4'],
    two: 'A#3 2,G3 1,D3 1|r 1,D#4 1,D4 2|G3 1,C4 1,A#3 1,A3 1|D3 2,D5° 1,G4° 1' },
  { name: 'after', bpm: 76,
    one: ['G3/D4/D5 1.5,C5 .5,A4t1 .75,f:A4- .25,G4 1|A4 .5,C5 .5,D5t1 .75,f:D5- .25,D#5 1,D5+n:D4 1|G4t2 1,A4^1~ 1.5,G4 .5,D4w 1|D#4^2 2,D4 1,n:D5° .5,n:G4° .5|G3/D4/D5 1.5,C5t2 .5,A4 .75,f:A4- .25,C5w 1|D5 .5,D#5 .5,G4/D5/G5 1,D#5 .5,D5w 1.5|C5t2 .75,f:C5- .25,A4 .5,G4 .5,A4^1~ 1.5,G4 .5|D4 .5,D#4 .5,G3 3', 'r 2,n:D4_ 1,r 1|n:C4_ 2,n:G3_ 2|n:G3_ 2,r 2|n:C4_ 2,n:G3_ 2|r 2,n:D4_ 1,r 1|n:G3_ 2,n:C4_ 2|n:C4_ 1,r 1,n:G3_ 2|r 1,n:*G4 3'],
    two: 'G3 1,D5° .5,C5° .5,D3 1,G4° 1|F4 1,D5° 1,C4 1,G3 .5,D4 .5|G3 1,D4 1,A#3 1,G3 .5,D3 .5|C4 1,F4 1,D3 1,D4 .5,G3 .5|G3 1,D5° .5,C5° .5,D3 1,F4 1|G3 .5,C4 .5,D#4 1,C4 1,G3 1|F4 1,D4 1,D4 .5,A#3 .5,G3 1|D3 .5,C4 .5,G3 1,D4 1,G4 1' },
  { name: 'last', bpm: 60,
    one: ['G3/D4/A4 2,r 2|D#4v1 2,D4w 2|G3/D4/G4+n:D5+f:A4 4', 'r 2,n:D5° 1,r 1|r 4|r 4'],
    two: 'D3 2,A4° 1,D5° 1|C4 2,G3 2|r 2,D5° 2' },
] });
// ---- The wheel, for two kotos ----
// Our own piece, tune and all, in the Hirajōshi of Sakura: a spinning wheel. It is the practice piece of round 1 for an even flow over all strings: koto 1 moves in even eighths, nearly always to the next string, in a turn of four notes that keeps coming back; koto 2, the wheel itself, runs twice as fast under it and never stops.
// The wheel starts · turning: the turn on three strings (8, 9, 10) · the thread runs: the same turn wanders down to the lowest string and up to the highest, and koto 2 changes places with it · both, a little faster · the wheel comes to rest: a slide over all strings and one long D.
// Koto 2 is tuned lower: D3 E♭3 G3 A3 B♭3 D4 E♭4 G4 A4 B♭4 D5 E♭5 G5. Its beat is always low, middle, high, middle; W writes one bar of it from the three notes of each beat (B: one beat).
const HIRA = [62, 55, 57, 58, 62, 63, 67, 69, 70, 74, 75, 79, 81], TREADLE = [50, 51, 55, 57, 58, 62, 63, 67, 69, 70, 74, 75, 79];
const TURN = { a: 'D3 A3 D4', g: 'G3 A#3 D4', e: 'D#3 G3 A#3', d: 'D3 G3 D4', q: 'D3 G3 A#3', m: 'A#3 D4 G4', p: 'A3 D4 G4', k: 'A3 D4 A4', h: 'G3 D4 G4', u: 'D3 A#3 D#4', n: 'D#3 A#3 D#4', r: 'D3 D4 G4', s: 'G3 D4 A4', A: 'D4 A4 D5', G: 'G4 A#4 D5', E: 'D#4 G4 A#4', D: 'D4 G4 D5' };
// The low note of a beat is a little stronger than the three after it, and the one that starts a bar is stressed: the foot on the treadle. A turn written with a capital letter lies above the tune (koto 1 is low there), so all of it is soft.
const B = (c, first = false) => { const [x, y, z] = TURN[c].split(' '); return `${x}${c < 'a' ? '_' : first ? '!' : ''} .25,${y}_ .25,${z}_ .25,${y}_ .25`; }, W = bars => bars.split(' ').map(b => [...b].map((c, i) => B(c, !i)).join(',')).join('|');
// The levels above Easy, written by rule: from Normal on the first note of every `pair` beats gets its octave (two strings at once, 合せ爪); on Hard each eighth of the bars in `back` is followed by a soft back-stroke on the same string (すくい爪).
const OCT = { G3: 'G4', A3: 'A4', 'A#3': 'A#4', D4: 'D5', 'D#4': 'D#5', G4: 'G3', A4: 'A3', 'A#4': 'A#3', D5: 'D4', 'D#5': 'D#4', G5: 'G4', A5: 'A4', s1: 'D5' };
const dress = (bars, { pair = 2, back = [] } = {}) => bars.split('|').map((b, i) => { let t = 0; return b.split(',').map(w => { const [q, d] = w.trim().split(' '), on = t % pair === 0 && OCT[q] ? `+n:${OCT[q]}` : ''; t += +d; return d === '.5' && back.includes(i + 1) ? `${q}${on} .25,f:${q}- .25` : `${q}${on} ${d}`; }).join(','); }).join('|');
const SPIN = 'A4 .5,A#4 .5,D5 .5,A#4 .5,A4 .5,A#4 .5,D5 1', BACK = 'D5 .5,A#4 .5,A4 .5,A#4 .5,D5 .5,A#4 .5,A4 1', ON = 'A4 .5,A#4 .5,D5 .5,A#4 .5,A4 .5,A#4 .5,D5 .5,D5 .5';
const WHEEL = piece({ id: 'wheel', title: 'The wheel', even: true, strings: HIRA, second: TREADLE, taste: [1, 0, 7.9], sections: [
  { name: 'start', bpm: 69, one: 'n:D5° 2,n:A4° 2', two: 'D3 .5,A3_ .5,D4_ .5,A3_ .5,' + W('aa') },
  { name: 'turning', bpm: 69,
    one: dress(`${SPIN}|${BACK}|${ON}|D5 .5,A4 .5,A#4 .5,D5 .5,A4 2|${SPIN}|${BACK}|A4 .5,A#4 .5,D5 .5,A#4 .5,D5 .5,A#4 .5,A4 .5,A#4 .5|D5 .5,A#4 .5,A4 .5,G4 .5,A4 2`, { back: [5, 6, 7] }),
    two: W('agag gaga amam gaak pmpm mpmp pgqp gdak') },
  { name: 'thread', bpm: 69,
    one: dress('D5 .5,A#4 .5,A4 .5,A#4 .5,A#4 .5,A4 .5,G4 .5,A4 .5|A4 .5,G4 .5,D#4 .5,G4 .5,G4 .5,D#4 .5,D4 1|D#4 .5,D4 .5,A#3 .5,D4 .5,D4 .5,A#3 .5,A3 .5,A#3 .5|A#3 .5,A3 .5,G3 .5,A3 .5,A#3 .5,A3 .5,G3 1'
      + '|s1 .5,G3 .5,A3 .5,G3 .5,A3 .5,A#3 .5,D4 .5,A#3 .5|D4 .5,D#4 .5,G4 .5,D#4 .5,G4 .5,A4 .5,A#4 1|A4 .5,A#4 .5,D5 .5,A#4 .5,D5 .5,D#5 .5,G5 .5,D#5 .5|G5 .5,A5 .5,G5 .5,D#5 .5,G5 .5,A5 1.5'
      + '|A5 .5,G5 .5,D#5 .5,G5 .5,D#5 .5,D5 .5,A#4 .5,D5 .5|D5 .5,A4 .5,A#4 .5,D5 .5,A4 2'),
    two: W('gagd deea EGAA ADAG GDAg qedg agme dedk degm geak') },
  { name: 'both', bpm: 76,
    one: dress(`${SPIN}|D5 .5,D#5 .5,G5 .5,D#5 .5,G5 .5,A5 .5,G5 1|G5 .5,D#5 .5,D5 .5,A#4 .5,D5 .5,A#4 .5,A4 1|A4 .5,G4 .5,D#4 .5,G4 .5,D#4 .5,D4 .5,A#3 1`
      + `|A#3 .5,A3 .5,G3 .5,A3 .5,A#3 .5,D4 .5,D#4 .5,G4 .5|${ON}|D5 .5,A#4 .5,A4 .5,G4 .5,D#4 .5,D4 .5,A#3 .5,A3 .5|G3 .5,A3 .5,A#3 .5,D4 .5,D4 2`, { pair: 1, back: [1, 2, 3, 4, 6] }),
    two: W('rgrg qesh egqa rege ADGE rmrm gpmA Dgaa') },
  { name: 'rest', bpm: 60, one: '>13-1 2,D4+n:s1 2', two: 'D3 .25,A3_ .25,D4_ .25,A3_ .25,D3 .5,A3_ .5,D3/A3/D4 2' },
] });
// ---- Sakura for two ----
// The showcase of round 1: the tune everybody knows from the first minute of the game, in koto 1, and a second voice of its own in koto 2. The tune is the old one, written out here from memory of the song; every other note is ours.
// Petals (three long notes) · the tune, plain: koto 2 answers in its long notes, the first answer an echo of the tune an octave lower · wind (the long notes again, koto 2 runs) · the tune again, a little faster, over the turning of the wheel, with the one push of the piece near its end; koto 2 rolls a tremolo above it at "izaya, izaya" · the petals fall: a slide and the last chord.
const AGAIN = 'G4+n:G3 .75,f:G4- .25,G4 .75,f:G4- .25,A4 2|G4 .75,f:G4- .25,G4 .75,f:G4- .25,A4+n:A3 2', BLOOM = 'G4+n:G3 .75,f:G4- .25,A4 .75,f:A4- .25,A#4 .75,f:A#4- .25,A4 1|G4 .75,f:G4- .25,A4 .5,G4 .5,D#4+n:D#5 2|D4+n:s1 .75,f:D4- .25,A#3 .75,f:A#3- .25,D4 .75,f:D4- .25,D#4 1|D4 .75,f:D4- .25,D4 .5,A#3 .5,A3+n:A4 2';
const SAKURA2 = piece({ id: 'sakura-duo', title: 'Sakura for two', strings: HIRA, second: TREADLE, taste: [3, 0, 7.9], sections: [
  { name: 'petals', bpm: 66,
    one: ['D5 2,A#4 2|A4 4', 'r 1,n:D4° 1,r 1,n:A#3° 1|r 1,n:A3° 1,n:D4° 1,r 1'],
    two: 'D3 1,D5° 1,G3 1,A#4° 1|D3 .5,A3 .5,D4 .5,A3 .5,D4 1,r 1' },
  { name: 'tune', bpm: 66,
    one: 'G4+n:G3 1,G4 1,A4 2|G4 1,G4 1,A4 2|G4+n:G3 1,A4 1,A#4 1,A4 1|G4 1,A4 .25,f:A4- .25,G4 .25,f:G4- .25,D#4 2|D4+n:s1 1,A#3 1,D4 1,D#4 1|D4 1,D4 .5,A#3 .5,A3 2|G4+n:G3 1,A4 1,A#4 1,A4 1|G4 1,A4 .25,f:A4- .25,G4 .25,f:G4- .25,D#4 2|D4+n:s1 1,A#3 1,D4 1,D#4 1|D4 1,D4 .5,A#3 .5,A3 2|G4+n:G3 1,G4 1,A4 2|G4 1,G4 1,A4 2|D4+n:s1 1,D#4 1,A4 .5,G4 .5,D#4 1|D4 4',
    two: 'D3 1,D4 1,A3 .5,G3 .5,A3 1|G3 1,D4 1,A3 .5,A#3 .5,D4 .5,A#3 .5|D#3 .5,A#3 .5,D3 .5,A3 .5,G3 .5,D4 .5,D3 .5,A3 .5|G3 1,D4 .5,A#3 .5,D#3 .5,G3 .5,A#3 1|G3 .5,D4 .5,D#3 .5,G3 .5,D3 .5,A3 .5,D#3 .5,A#3 .5|G3 1,D3 .5,G3 .5,D3 .5,A3 .5,D4 1|G3 .5,D4 .5,D3 .5,A3 .5,D#3 .5,A#3 .5,D3 .5,A3 .5'
      + '|D#3 1,D4 .5,A#3 .5,G3 .5,A#3 .5,D#4 1|D3 .5,A3 .5,G3 .5,A#3 .5,D3 .5,G3 .5,D#3 .5,G3 .5|G3 1,D4 .5,G3 .5,D3 .5,A3 .5,D4 .5,A3 .5|D3 .5,A3 .5,D4 1,A3 .5,G3 .5,A3 1|G3 .5,D4 .5,G3 1,A3 .5,A#3 .5,D4 .5,A#3 .5|G3 1,D#3 .5,A#3 .5,D3 .5,A#3 .5,G3 1|D3 1,A3 .5,D4 .5,D#4 .5,D4 .5,A3 1' },
  { name: 'wind', bpm: 72,
    one: ['D5 2,A#4 2|A4 4', 'r 1,n:D4° 1,r 1,n:A#3° 1|r 1,n:A3° 1,n:D4° 1,r 1'],
    two: `${W('gmeg')}|${B('a')},${B('a')},${B('k')},A3 .25,D4 .25,A4 .25,D5 .25` },
  { name: 'again', bpm: 72,
    one: [`${AGAIN}|${BLOOM}|${BLOOM}|${AGAIN.replace('G4+n:G3', 'G4+n:G5').replace('A4+n:A3', 'A4+n:A5')}|D4^1@1 2,A4 .25,f:A4- .25,G4 .25,f:G4- .25,D#4 1|D4+n:s1 4`,
      'r 3,n:D4° 1|r 3,n:D4° 1|r 4|r 3,n:G4° 1|r 4|r 3,n:D4° 1|r 4|r 3,n:G4° 1|r 4|r 3,n:D4° 1|r 4|r 4|r 4|r 2,n:A4° 1,n:D5° 1'],
    two: `${W('hdak gdap eaga gdeE GEAG GAAa eama gden DEAE GAak')}|*D5 2,${B('a')},${B('k')}|*D#5 2,${B('a')},${B('p')}|${W('gere')}|${B('a')},${B('a')},D3 .5,A3_ .5,D4 1` },
  { name: 'fall', bpm: 60,
    one: '>13-1 2,r 2|A3/D4/D5 4',
    two: 'D5° 1,A4° 1,D4° 1,r 1|D3/A3/D4 4' },
] });
// ---- Etenraku Imayō (越天楽今様), for koto and shakuhachi ----
// The tune: the melody of the court piece Etenraku, to which verses have been sung since the Middle Ages (imayō); nobody is named as its author. Children in Japan learn it in the sixth year of school, and Kuroda Bushi, the song of Fukuoka, came from it. Taken note for note from a school sheet with its four lines of four bars (checked on 24 December 2026). Everything else is ours.
// It has five tones, A B D E G, which are the open strings of Nogijōshi, the tuning of Kagome Kagome: no string is ever pushed.
// The shakuhachi is a player of the band (band.js, its notation in band-score.js). Morning: the flute alone over three low strings · the tune on the koto, the flute answers in its breaths and climbs above the last line · the flute has the tune and the koto accompanies in steps over neighbouring strings (eighths from Normal on) · the last line once more, both together, a slide, and the flute goes last.
const COURT = [62, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81];
const IMAYO = piece({ id: 'imayo', title: 'Etenraku Imayō', strings: COURT, taste: [1, 0, 7.9], players: [{ kind: 'shakuhachi' }], sections: [
  { name: 'morning', bpm: 58, mark: 'mf',
    one: ['A3 4|G3 2,A3 2|G3 2,A3 2', 'r 2,n:E4_ 2|n:D4_ 2,n:E4_ 2|r 2,n:E4_ 1,n:A4° 1'],
    band: ['A4^w 3,r 1|B4 1,-D5 1,-E5w 2|D5 1,-B4 1,-A4w> 2'] },
  { name: 'tune', bpm: 84,
    one: ['G4 2,A4 .75,f:A4- .25,A4 1|E4 .75,f:E4- .25,E4 1,D4 1,E4 1|A4 1,A4 .75,f:A4- .25,A4t2 1,G4 1|A4w 3,r 1|G4 2,A4 .75,f:A4- .25,A4 1|B4 .75,f:B4- .25,B4 1,D5t2 1,B4 1|A4 1,A4 .75,f:A4- .25,A4 1,G4 1|A4w 3,r 1'
      + '|E4 1,E4 .75,f:E4- .25,E4 1,E4 1|E4w 2,D4 1,B3 1|E4 1,E4 .75,f:E4- .25,D4 1,E4 1|A4 2,E4 1,D4 1|B4 1,B4 .75,f:B4- .25,D5 1,D5 1|E5 1,E5 .75,f:E5- .25,D5 1,B4 1|A4 1,A4 .75,f:A4- .25,A4t2 1,G4 1|A4w 3,r 1',
      'n:G3_ 2,n:A3_ 2|n:A3_ 2,n:G3_ 1,r 1|n:A3_ 2,r 1,n:G3_ 1|n:A3_ 3,n:E4° 1|n:G3_ 2,n:A3_ 2|n:B3_ 2,n:G3_ 2|n:A3_ 2,r 1,n:G3_ 1|n:A3_ 3,n:E4° 1'
      + '|n:A3_ 2,n:B3_ 2|n:A3_ 2,n:G3_ 2|n:A3_ 2,n:G3_ 1,r 1|n:D4_ 2,n:A3_ 1,n:G3_ 1|n:B3_ 2,n:D4_ 2|n:E4_ 2,n:G3_ 1,n:B3_ 1|n:A3_ 2,r 1,n:G3_ 1|n:A3_ 4'],
    band: ['r 4|r 4|r 4|r 1,E5_ 1,-D5 1,-E5 1|-D5w 4|G5 2,-B5 1,-G5 1|A5 3,-G5 1|-E5w> 3,r 1|r 2,B4_ 2|-A4 2,-B4 1,-G4 1|r 4|r 2,E5 1,-G5 1|-B5 2,-A5 2|G5 2,-B5 1,-G5 1|-E5 3,-D5 1|-E5w> 3,r 1'] },
  { name: 'flute', bpm: 88, mark: 'p',
    one: ['D4 .5,n:G4 .5,B3 .5,n:G4 .5,E4 .5,n:A4 .5,D4 .5,n:A4 .5|A3 .5,n:E4 .5,B3 .5,n:E4 .5,G3 .5,n:D4 .5,A3 .5,n:E4 .5|E4 .5,n:A4 .5,D4 .5,n:A4 .5,E4 .5,n:A4 .5,B3 .5,n:G4 .5|A3 .5,n:E4 .5,D4 .5,n:A4 .5,E4 .5,n:A4 .5,G4 .5,n:B4 .25,f:D5 .25'
      + '|G4 .5,n:D5 .5,D4 .5,n:G4 .5,E4 .5,n:A4 .5,D4 .5,n:A4 .5|G4 .5,n:B4 .5,E4 .5,n:G4 .5,G4 .5,n:D5 .5,E4 .5,n:G4 .5|D4 .5,n:A4 .5,E4 .5,n:A4 .5,D4 .5,n:A4 .5,B3 .5,n:G4 .5|A3 .5,n:E4 .5,D4 .5,n:A4 .5,E4 .5,n:A4 .5,D4 .5,n:A4 .25,f:B4 .25'
      + '|A3 .5,n:E4 .5,B3 .5,n:E4 .5,A3 .5,n:E4 .5,G3 .5,n:E4 .5|B3 .5,n:E4 .5,A3 .5,n:E4 .5,G3 .5,n:D4 .5,B3 .5,n:D4 .5|A3 .5,n:E4 .5,B3 .5,n:E4 .5,G3 .5,n:D4 .5,A3 .5,n:E4 .5|D4 .5,n:A4 .5,E4 .5,n:A4 .5,A3 .5,n:E4 .5,G3 .5,n:D4 .5'
      + '|G3 .5,n:D4 .5,B3 .5,n:G4 .5,D4 .5,n:G4 .5,B3 .5,n:G4 .5|E4 .5,n:G4 .5,B3 .5,n:G4 .5,A3 .5,n:D4 .5,G3 .5,n:D4 .5|A3 .5,n:D4 .5,E4 .5,n:D4 .5,A3 .5,n:E4 .5,D4 .5,n:B3 .5|A3 .5,n:E4 .5,D4 .5,n:E4 .5,A4 .5,n:D5 .5,B4 .5,n:E5 .25,f:G5 .25',
      'f:G3_ 2,f:A3_ 2|r 1,f:G4 1,r 2|f:A3_ 2,f:A3_ 2|r 3,f:G3_ 1|f:G3_ 2,f:A3_ 2|f:G3_ 2,f:G3_ 2|f:A3_ 2,f:A3_ 2|r 2,f:A3_ 2|r 1,f:B4 1,r 1,f:B4 1|r 1,f:A4 1,r 2|r 1,f:G4 1,r 2|f:D4_ 2,r 2|r 2,f:G3_ 2|f:A3_ 2,r 2|r 2,f:E4 2|r 2,f:A3_ 2'],
    band: ['G5 2,-A5 1,-A5 1|-E5 1,-E5 1,-D5 1,-E5 1|A5 1,-A5 1,-A5 1,-G5 1|-A5w> 3,r 1|G5 2,-A5 1,-A5 1|-B5 1,-B5 1,-D6 1,-B5 1|A5 1,-A5 1,-A5 1,-G5 1|-A5w> 3,r 1'
      + '|E5^ 1,-E5 1,-E5 1,-E5 1|-E5w 2,-D5 1,-B4 1|E5 1,-E5 1,-D5 1,-E5 1|/A5 2,-E5 1,-D5 1|B4 1,-B4 1,-D5 1,-D5 1|-E5 1,-E5 1,-D5 1,-B4 1|A4 1,-A4 1,-A4 1,-G4 1|-A4w> 3,r 1'] },
  { name: 'together', bpm: 64, mark: 'mf',
    one: ['B4 1,B4 1,D5 1,D5 1|E5 1,E5 1,D5 1,B4 1|A4 1,A4 1,A4 1,G4 1|A3/E4/A4w 4|>13-1 2,r 2|A4 4', 'n:B3_ 1,r 1,n:D4_ 1,r 1|n:E4_ 1,r 1,n:D4_ 1,n:B3_ 1|n:A3_ 1,r 1,n:A3_ 1,n:G3_ 1|r 4|r 2,n:E4° 1,n:A4° 1|n:E4_ 4'],
    band: ['B5 2,-D6 2|-B5 2,-A5 1,-G5 1|A5 3,-G5 1|-A5w 4|r 1,E5_ 1,-D5 1,-B4 1|-A4w> 4'] },
] });
// ---- second voices for five songs of the first list ----
// The teacher's koto in round 1, for the songs as they are: not one of their own notes changes, so best scores and challenge links stay valid. Koto 2 has the tuning of the song, so it can also play any note of koto 1. Round 1 uses it on Easy, where the notes that the koto plays by itself rest when a teacher plays. So each voice is the whole accompaniment: what is written here, and with it every note of the song that Easy leaves to the koto (its low notes, and the quick notes of the tune that follow too closely for Easy), copied from the song itself (`song` on the note).
// It is kept beside the song as `teacher` ({ tuning, notes }, ready to play like the `second` of a duet), not as its `second`: so the song stays a song for one koto everywhere (the menu, two players in a room, the editor) until the round hands it to the second koto: c.second = c.teacher.
// What is written here never plucks a string of the song at the same moment. Kagome Kagome: a low answer on the second beat, and in the rests where the children's ring stands still. Usagi: it holds a low note in every bar; the second time through a second one follows it. Edo Lullaby: it answers in the rests and under the long notes, falling the first time, and closes on the note the tune began under.
const VOICES = {
  kagome: 'r 1,E4 1|r 1,D4 .5,E4 .5|r 1,A3 1|r 1,B3 .5,A3 .5|r 1,E4 .5,D4 .5|r 1,B3 .5,A3 .5|r 1,E4 1|r 1,D4 .5,E4 .5|r 1,A3 1|r 1,B3 .5,A3 .5|r 1,E4 .5,D4 .5|r 1,E4 .5,D4 .5|A3 1,r 1',
  usagi: 'r 1,C4 1|r 1,E4 1|r 1,C4 1|r 1,E4 1|r 1,E4 1|r 1,C4 1|r 1,A3 1|r 1,A3 1|r 1,E4 1|r 1,C4 .5,A3 .5|r 1,E4 .5,B3 .5|r 1,C4 .5,A3 .5|r 1,E4 .5,B3 .5|r 1,E4 .5,A3 .5|r 1,C4 .5,A3 .5|r 1,A3 1|r 1,A3 1|r 1,E4 1',
  edo: 'r 1,C4 1,r 2|E4 .5,r 3.5|E4 .5,r 3.5|r 1,C4 .5,B3 .5,A3 1,r 1|r 2,E4 .5,C4 .5,r 1|E4 .5,r 3.5|E4 1,r 3|r 1,E4 .5,C4 .5,E4 1,r 1|r 1,C4 .5,A3 .5,r 2|E4 .5,C4 .5,r 3|E4 .5,r 3.5|r 1,C4 .5,B3 .5,A3 1,r 1|r 2,E4 .5,C4 .5,r 1|E4 .5,r 3.5|E4 1,r 3|r 1,E4 .5,C4 .5,E4 2',  // Round 2. Kōjō no Tsuki: it holds while the tune runs and moves while the tune holds. Where the player pushes a note up, it plays that pitch as a plain note at the moment the push should arrive (seven times), so the ear hears whether the push went far enough. In the empty castle three harmonics fall from far away; in the second verse, full of running notes, it has one note in a bar, and at the end it walks down to the B the tune began on.
  kojo: 'r 2.5,D4 .5,B3 1|r 1,B3 2,D4 .5,C#4 .5|r 1,D4 2,B3 1|r 1,B3 1,F#4 2|r 1,D4 2,B3 1|r 1,F#4 2,B3 1|r 2.5,D4 .5,B3 1|r .5,F#4_ .5,B3 1,r 2|r 1,D4 2,B3 1|r 1,D4 3|r 1,D5°_ 1,B4°_ 1,F#4°_ 1|r 1,D4 2,F#4_ 1|r 1,F#4°_ 3|r 2,C#5_ 2|r 1,F#4°_ 3|r 1,F#4_ 3|r 2,B3_ 2|r .5,F#4_ 1.5,C#5_ 2|r 1,F#4°_ 3|r 1,F#4_ 3|r 2,D4 2|r 1,F#3 1,D4 1,B3 1',
  // Mushi no Koe: a low answer where the tune rests, a held ground under the bells, and at the end of each of their bars two quick high notes, one more insect.
  mushi: 'r 1,E4 1,r 1,C4 1|r 3,E4 .5,D4 .5|C4 2,G3 1.5,E5_ .25,G5_ .25|r 1,E4 1,r 1,C4 1|r 3,E4 .5,D4 .5|C4 2,G3 1.5,E5_ .25,G5_ .25|r .5,C4 1,r 2.5|r 1,E4 1,r .5,D4 .5,r 1|r .5,E4 1,r 1.5,C4 1|r 1,D4 1,E4 2|r 1,E4 .5,C4 .5,r 1,C4 .5,D4 .5|r 2.5,E4 .5,C4 .5,D4 .5|C4 1,E4 1,G3 1.5,E5_ .25,G5_ .25|r 1,E4 .5,C4 .5,r 1,C4 .5,D4 .5|r 2.5,E4 .5,C4 .5,D4 .5|C4 1,E4 1,G3 1.5,E5_ .25,G5_ .25|r .5,C4 1,r 1,C4 1.5|r 1,E4 1,r .5,D4 .5,r 1|r .5,E4 1,r 1.5,C4 1|r 1,D4 1,E4 1,C4 1',
};
export const VOICED = Object.keys(VOICES);
for (const id of VOICED) { const p = SONGS.find(q => q.id === id); if (p && !p.teacher) { const strings = p.tuning.strings, own = chart(p, 'easy').auto.map(n => ({ ...p.notes[n.nth], song: true }));      /* chart numbers the notes of the song (nth); here they still have their written time */
    p.teacher = prepare({ tuning: { strings }, notes: [...line(VOICES[id], { t0: .3, beat: p.quarter, strings, bar: p.bar, second: true, quarter: p.quarter, name: `${p.title}, koto 2` }).notes, ...own] }); } }
// ---- two pieces of the piece player ----
// Maritsuki and the first dan of Rokudan, note for note as pieces/ has them (classics.js, made by tools/make_classics.mjs, which also says from which level on each note is the player's). No second koto.
const TECH = { p: 'push', q: 'pushed', l: 'pull' };
function classic({ id, title, quarter, taste, strings, seconds, notes }) {      // expressed, played: these are read from a person's playing, so expression.js leaves their timing and loudness as they are
  const times = [...new Set(notes.map(n => n[0]))]; TUNE[id] = taste;
  return { id, title, quarter, tuning: { strings }, seconds, expressed: true, played: true, notes: notes.map(([t, s, g, lv, tech, start = 0, curve = []]) => ({ t, s, g, start, tech: TECH[tech] ?? 'plain', curve, beats: Math.min(8, ((times[times.indexOf(t) + 1] ?? t + 4 * quarter) - t) / quarter), ...(lv ? { koto: KOTO[lv] } : {}) })) };
}
export const CLASSIC = CLASSICS.map(classic);
// ---- into the game ----
// Each piece: where it stands on the map (after the songs that are there), its scale, its scene, and its own number in challenge links (replay.js). The numbers start at 40 and never change, so that songs added to the first list later do not move them.
// Their words in English are here; the other languages have them in their lists. scores/ (beside docs/) has each piece as a page to read, its story, and a script that plays it into a file.
export const DUETS = [KOJO, NIGHT, FURUSATO, AME], ROUND1 = [WHEEL, SAKURA2], WINDS = [IMAYO] /* with a shakuhachi in place of the second koto */, ENSEMBLES = ensembles(piece) /* two kotos, shakuhachi and shamisen: ensembles.js */, WORDS = { 'region.round2': 'Round 2: Autumn night', 'region.round2.about': 'It begins with the song of the ruined castle and ends with it, grown richer. On the way: two strings at once, and harmonics.',      // the words of Round 2 come with its music, so that the first page stays small. ROUND1: the two pieces written for round 1, the practice piece and the showcase (the line of the round itself is ROUND in progress.js)
  'song.sakura-duo.title': SAKURA2.title, 'song.sakura-duo.by': 'Traditional, arranged for this page', 'song.sakura-duo.about': 'The tune of your first minute, now with a second koto that has a voice of its own.',
  'song.wheel.title': WHEEL.title, 'song.wheel.by': 'Written for this page', 'song.wheel.about': 'A spinning wheel, for two kotos: you turn it evenly, string after string, and the second koto runs twice as fast.',
  'song.imayo.title': IMAYO.title, 'song.imayo.by': 'Old court melody, arranged for this page', 'song.imayo.about': 'With a shakuhachi, the bamboo flute. Half way through it takes the tune, and you accompany.',
  'song.edo-ensemble.title': 'Edo Lullaby, for four', 'song.edo-ensemble.by': 'Traditional, arranged for this page', 'song.edo-ensemble.about': 'The nursemaid brings back a toy drum and a flute: a shamisen and a shakuhachi play them.',
  'song.toryanse-ensemble.title': 'Tōryanse, for four', 'song.toryanse-ensemble.by': 'Traditional, arranged for this page', 'song.toryanse-ensemble.about': 'At the gate the flute asks for the mother, and the shamisen answers for the guard. You tell the whole story.',
  'song.soran-ensemble.title': 'Sōran Bushi, for four', 'song.soran-ensemble.by': 'Traditional, Hokkaidō, arranged for this page', 'song.soran-ensemble.about': 'You lead the song, and a crew of shamisen and second koto answers. The flute is the wind.',
  'song.kojo-duo.title': KOJO.title, 'song.kojo-duo.by': 'Rentarō Taki, 1901, arranged for this page', 'song.kojo-duo.about': 'A concert piece in six parts. A second koto plays along with you.',
  'song.kojo-night.title': NIGHT.title, 'song.kojo-night.by': 'Rentarō Taki, 1901, arranged for this page', 'song.kojo-night.about': 'A night at the ruin, for two kotos. The whole tune comes only at the end.',
  'song.furusato-duo.title': FURUSATO.title, 'song.furusato-duo.by': 'Teiichi Okano, 1914, arranged for this page', 'song.furusato-duo.about': 'For two kotos. Half way through they change places, and you play above the tune.',
  'song.ameagari.title': AME.title, 'song.ameagari.by': 'Written for this page', 'song.ameagari.about': 'After the rain, for two kotos: the last drops, the sky opening, puddles to jump in.',
  'song.maritsuki.title': 'Maritsuki', 'song.maritsuki.by': 'Michio Miyagi', 'song.maritsuki.about': 'Bouncing a ball: the first page of a piece for children.',
  'song.rokudan.title': 'Rokudan, first dan', 'song.rokudan.by': 'Attributed to Yatsuhashi Kengyō, 17th century', 'song.rokudan.about': 'The most famous piece for koto alone has six parts, called dan. This is the first.',
};
const PLACE = { 'kojo-duo': ['kyushu', 'castle', 'castle', 40], 'kojo-night': ['kyushu', 'castle', 'castle', 41], 'furusato-duo': ['centre', 'major', 'alps', 42], maritsuki: ['kansai', 'hira', 'sakura', 43], rokudan: ['kansai', 'hira', 'kyoto', 44], ameagari: ['japan', 'clear', 'sakura', 45], wheel: ['centre', 'hira', 'alps', 46], 'sakura-duo': ['japan', 'hira', 'sakura', 47], imayo: ['kansai', 'nogi', 'kyoto', 48], 'edo-ensemble': ['edo', 'miyako', 'edo', 49], 'toryanse-ensemble': ['edo', 'gate', 'edo', 50], 'soran-ensemble': ['north', 'skip', 'snow', 51] };      // Miyagi was born in Kobe, and Yatsuhashi worked in Kyoto
export const LATE = [...ROUND1, ...DUETS, ...CLASSIC, ...WINDS, ...ENSEMBLES];      // late: the phrase of the day is never taken from them, so it is the same before and after they have loaded
for (const p of LATE) if (!SONGS.includes(p)) { const [region, scale, scene, n] = PLACE[p.id]; p.late = true; SONGS.push(p); IDS[n] = p.id; REGIONS.find(r => r.id === region).songs.push(p.id); PATH.push(p.id); if (!SCALES[scale].songs.includes(p.id)) SCALES[scale].songs.push(p.id); SONG_SCENE[p.id] = scene; }
Object.assign(EN, WORDS);
// ---- the second koto in the game ----
// It listens to what the first koto is told. play.js sends everything through sound.later: a song that starts (a try, a part of one after a pause, or the line the menu plays), "stop", "silence" and how loud. So the game needs no word about duets, and a piece without a second part leaves the second koto silent.
// Where the first koto is calculated, so is the second (second-koto.js). On phones, and wherever the first plays stored notes, the second plays stored notes too: two calculated kotos would be too much work there.
// st: the state of the game (mode, game, from, heardTo). loud(): how loud the first koto is. touch: a phone or tablet.
export const QUIET = .8, PAN = .35;      // the second koto is a little softer than the player's, and sits to the right
export const secondNotes = (c, from, to = Infinity, heard = -9) => c.second.notes.filter(n => n.t > from + .02 && n.t <= to && n.t >= heard);
export function partner({ st, sound, loud, touch = false }) {
  let two = null, soft = null, turn = 0, band = null, call = 0; const post = m => { if (soft) soft.post(m); else two?.later(m); }, later = sound.later;
  async function ready(L) {
    if (soft) return; if (sound.light || touch || !sound.node) {      // phones: stored notes
     if (two) { two.later({ type: 'quit' }); two.node.disconnect(); two = null; } const { loadNotes, lightKoto } = await import('./light-sound.js'), notes = await loadNotes(sound.ctx); if (soft) return; const out = new StereoPannerNode(sound.ctx, { pan: PAN }); out.connect(sound.bus); soft = lightKoto(sound.ctx, notes, out, L, () => {}); soft.post({ type: 'volume', value: loud() * QUIET }); return; }
    if (!two) { const { secondKoto } = await import('./second-koto.js'); two ??= secondKoto(sound, { params: () => ({ ...DEFAULTS }), volume: () => loud() * QUIET }); } await two.begin(L);
  }
  async function start(c, from, to, at0) {
    const mine = ++turn, L = lengths(c.second.tuning.strings), at = t => (t - from) / c.speed; try { await ready(L); } catch { return; } if (mine !== turn) return; two?.apart(true);
    L.forEach((v, s) => { post({ type: 'press', s, semis: 0 }); post({ type: 'move', s, L: v }); }); const now = sound.ctx.currentTime;
    post({ type: 'song', notes: secondNotes(c, from, to, st.heardTo ?? -9).flatMap(n => noteEvents(n, at)).filter(e => at0 + e.t > now + .01), at0 });      // what the wait for the second koto has cost is left out, never played late
  }
  // The band (band.js): shakuhachi, shamisen and bass koto of a song that names them, always calculated live, also on phones: together they are less work than one koto.
  async function join(c, from, to, at0) {
    const mine = ++call, at = t => (t - from) / c.speed; try { if (!band) { const { createBand } = await import('./band.js'); band ??= createBand(sound, { volume: () => loud() * QUIET, few: touch ? 80 : undefined }); } if (!await band.begin(c.band)) return; } catch (e) { console.warn('the band stays away:', e.message); return; } if (mine !== call) return;
    const now = sound.ctx.currentTime, heard = st.heardTo ?? -9; band.play(c.band, at, at0, n => n.t <= from + .02 || n.t > to || n.t < heard || at0 + at(n.t) < now + .01);
  }
  // The first koto is made in another way (the settings): the second follows when it next plays.
  sound.onturn = () => { turn++; if (two) { two.later({ type: 'quit' }); two.node?.disconnect(); two = null; } if (soft && !sound.light && !touch) { soft.close(); soft = null; } };
  const alone = m => { call++; band?.post(m); };
  sound.later = m => {
    later(m); if (!sound.ctx || sound.silent) return;
    if (m.type === 'stop' || m.type === 'silence') alone(m); else if (m.type === 'volume') band?.post({ ...m, value: st.silent ? 0 : m.value * QUIET }); else if (m.type === 'song') { const c = st.game?.c; if (c?.band?.length && !st.lesson && (st.mode === 'play' || st.mode === 'menu')) join(c, st.from, st.mode === 'menu' ? TUNE[c.id][1] : Infinity, m.at0); else alone({ type: 'stop' }); }
    if (m.type === 'stop' || m.type === 'silence') { turn++; post(m); } else if (m.type === 'volume') post({ ...m, value: st.silent ? 0 : m.value * QUIET });
    else if (m.type === 'song') { const c = st.game?.c, on = c?.second && !st.lesson && (st.mode === 'play' || st.mode === 'menu'); if (on) start(c, st.from, st.mode === 'menu' ? TUNE[c.id][1] : Infinity, m.at0); else { turn++; post({ type: 'stop' }); two?.apart(false); } }
  };
  // More notes for the second koto while it plays, as [note, ...] of the song on the strings of c.second: the teacher helps (round.js). warm: gets it ready before it is needed, so that its first note is not late.
  return { add(notes) { const c = st.game?.c, now = sound.ctx.currentTime; if (!c?.second || sound.silent) return; post({ type: 'add', at0: now, notes: notes.flatMap(n => noteEvents(n, t => (t - st.from) / c.speed)).map(e => ({ ...e, t: st.at + e.t - now })).filter(e => e.t > 0) }); }, warm(strings) { if (sound.ctx && !sound.silent) ready(lengths(strings)).catch(() => {}); },
    get on() { return !!(two?.node || soft); }, get light() { return !!soft; }, get band() { return !!band?.on; } };
}
// Test levels from other people's sheets, only on this computer (test-levels.js). They join SONGS before play.js adds the new songs to the menu.
if (['localhost', '127.0.0.1'].includes(globalThis.location?.hostname)) await import('./test-levels.js').then(m => m.addTests()).catch(() => {});
// Trial songs with the band (band-tries.js): also only here, until the instruments have been listened to.
if (['localhost', '127.0.0.1'].includes(globalThis.location?.hostname)) await import('./band-tries.js').then(m => m.addTries(piece)).catch(e => console.warn('band tries left out:', e.message));
// A song from the editor, only when the address asks for it (?draft=<id>, song-file.js). And the editor itself wants the songs as they are written.
{ const id = /[?&]draft=([\w-]+)/.exec(globalThis.location?.search ?? '')?.[1]; if (id) await import('./song-file.js').then(m => m.addDraft(id)).catch(e => console.warn('draft left out:', e.message)); }
globalThis.KOTO_WRITTEN?.(SONGS, TUNE);
// Every song, ours and these, gets the time, loudness and vibrato a person would give it (expression.js); ?strict=1 plays them as written.
// A teacher's voice goes through it as the second koto of its song, so it gets the same time; the song's own notes do not depend on it.
const taught = SONGS.filter(p => p.teacher && !p.second && !p.expressed); for (const p of taught) p.second = p.teacher;
SONGS.forEach(express);
// Then the strings of each chord are struck a little apart (feel.js), on the time expression.js made. A song for one koto gets it in chart (game-core.js); here both kotos of a duet get it by one map of time, so they stay together.
// A song with a teacher's voice is timed by chart like every song for one koto, and the voice by itself: the two maps of time are the same, because feel.js leaves the rhythm even (test/duets.test.mjs says when that changes).
for (const p of taught) { delete p.second; feel([p.teacher.notes], { id: `${p.id}, koto 2`, quarter: p.quarter, pitch: n => p.teacher.tuning.strings[n.s], floors: FLOORS }); prepare(p.teacher); }
for (const p of SONGS) if (p.second && !p.played) { feel([p.notes, p.second.notes], { id: p.id, quarter: p.quarter, pitch: (n, part) => (part ? p.second : p).tuning.strings[n.s], floors: FLOORS }); prepare(p.second); }

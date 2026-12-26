// The Hungarian songs (hungarian.js) for somebody who plays alone: the player has the tune all the time, and the second koto everything around it. In a room the two kotos trade the lines, as the score says.
// The rules are the user's, first for Csillagok: Easy is the plain tune, every sung note, without ornaments; Normal adds a few, Hard more. A long note is held because it is sung long, not to make it sway: a short syllable before a long one is a light tap, and of two equal long notes at the end of a line the first is held and the second rings.
// Written by Codex for Csillagok (26 December 2026), then made to fit the other three.
import { prepare } from './note-events.js';
// line: beats of one sung line; the kotos change places with each. swell: on which long note the left hand turns to the next note of the scale and back, as 'part bar:beat': half tones; more: also those on Hard. plain: no bend belongs to the tune, so Easy has none at all; Vidrócki and Csitári need them for notes without a string.
const SONGS = {
  csillagok: { line: 12, plain: true, swell: { 'song 1:2.5': -1, 'song 5:0.5': 1, 'song 8:0': 2, 'return 2:0': 2, 'return 3:2': -1 }, more: { 'song 2:2.5': 2, 'song 9:2': -1, 'song 11:0': 2, 'return 5:0': 2 } },
  vidrocki: { line: 6 }, csitari: { line: 16 }, erdo: { line: 8 },
};
// Where a note stands: in which part and bar, and whose tune it is there (0 or 1). By written beats, so that no change of speed moves a note into another bar.
function place(p, n) {
  const t = n.was ?? n.t, s = p.starts.findLast(s => (s.written ?? s.t) <= t + .001) ?? p.starts[0], beat = Math.round(4 * (t - (s.written ?? s.t)) / s.beat) / 4, verse = s.name === 'song' || s.name === 'return';
  return { verse, owner: verse ? Math.floor(beat / SONGS[p.id].line) % 2 ^ +(s.name === 'return') : 0, bar: `${s.name} ${1 + Math.floor(beat / s.bar)}`, beat: beat % s.bar };
}
const plain = n => !n.tech || n.tech === 'plain';
// The piece as one player has it on this level: a copy, the piece itself stays as the room has it.
export function songLine(source, level) {
  const { alone: _, ...rest } = source, p = structuredClone(rest), song = SONGS[p.id], easy = level === 'easy', hard = level === 'full', voices = [[], []];
  for (const [k, part] of [p, p.second].entries()) for (const n of part.notes) { const { owner, verse } = place(p, n); if (verse && owner === k && !n.low && n.tech !== 'harmonic') delete n.koto; voices[k ^ owner].push(n); }      // both kotos have the same strings, so nothing is tuned where they change places. Every syllable is the player's, also the short ones
  p.notes = voices[0]; p.second.notes = voices[1]; prepare(p); prepare(p.second);
  for (const part of [p, p.second]) {
    part.notes = part.notes.filter(n => hard || !n.low && (!easy || n.tech !== 'harmonic')); let last;
    for (const n of part.notes) {
      const { bar, beat, verse } = place(p, n); if (!hard && n.orn === 'touch') { n.curve = []; delete n.orn; }
      if (easy) { if (song.plain || plain(n)) n.curve = []; delete n.orn; if (n.tech === 'slide') { n.tech = 'plain'; n.beats = 2; delete n.to; delete n.len; } }      // one dark pluck where the hand sweeps later
      else if (verse && !n.low && n.s >= 3 && n.s <= 9 && n.beats >= 1.5 && plain(n)) { const turn = song.swell?.[`${bar}:${beat}`] ?? (hard && song.more?.[`${bar}:${beat}`]); if (turn) { n.tech = turn > 0 ? 'push' : 'pull'; delete n.orn; n.curve = [[0, 0], [.38, 0], [.51, turn], [.84, turn], [.97, 0]]; } }
    }
    for (const n of part.notes) {      // the second of two equal long notes rings by itself, a little softer. What still sways does so only a little, also where the koto plays it
      if (n.low || n.tech === 'harmonic' || n.tech === 'slide') continue; if (n.orn === 'sway') n.curve = n.curve.map(([t, v]) => [t, v * .32]);
      if (last && last.s === n.s && last.beats === 2 && n.beats === 2 && Math.abs((n.was - last.was) / p.quarter - 2) < .01) { n.release = true; n.curve = []; n.v *= .93; } last = n;
    }
    prepare(part);
  }
  if (!easy) clear(p); p.sung = held; return p;
}
// While the left hand bends a note of the tune, the second koto must not hold the same string where it was: a whole or a half tone beside the bent note it sounds wrong. Plucked together with it, that note goes, if another one keeps the beat; plucked during the bend, it moves to the string of the tone the tune has bent to.
function clear(p) {
  const T = p.tuning.strings, two = p.second.notes; for (const n of p.notes) {
    if (n.tech !== 'push' && n.tech !== 'pull' || !n.curve?.length) continue; const to = n.curve.reduce((a, [, v]) => Math.abs(v) > Math.abs(a) ? v : a, 0), end = n.t + n.curve.at(-1)[0], goal = T.findIndex(m => m === T[n.s] + Math.round(to));
    for (const q of two.filter(q => q.s === n.s && q.t > n.t - .03 && q.t < end)) { if (q.t < n.t + .03) { if (two.some(x => x !== q && Math.abs(x.t - q.t) < .03)) two.splice(two.indexOf(q), 1); } else if (goal >= 0) q.s = goal; }
  }
  prepare(p.second);
}
// What is held, and for how long (called by chart in game-core.js with the finished blossoms). SEC: the lengths were tried on Csillagok, where a quarter note lasts .75 seconds; at another speed they are as much longer or shorter.
const SEC = .75;
function held(c) {
  const k = (c.quarter ?? SEC) / SEC; for (const [i, b] of c.blossoms.entries()) {
    const n = b.notes[0], after = c.blossoms[i + 1], next = after?.notes[0];
    if (c.level !== 'easy') { if (n.release) b.long = null; if (b.long) { b.long.quiet = true; n.curve = [[0, 0], [.29, 0], [.39, .04], [.52, 0]]; } continue; }      // quiet: held without a sway (play.js)
    b.long = null; if (b.slide || b.roll || b.bell || b.push || n.low || !plain(n) || n.release) continue;
    const { verse, beat } = place(c, n), gap = Math.min(after?.t ?? c.seconds, n.next ?? Infinity, c.seconds) - b.t, beats = n.beats ?? 0;
    if (beats === .5 && next?.beats >= 1.5 && Math.abs((next.was - n.was) / c.quarter - .5) < .01) { n.v = Math.min(.92, n.v * 1.065); n.vel = n.v; continue; }      // the short syllable before a long one
    if (!(verse && beats === 1 && (beat === 0 || beat === 2 || gap > k)) && beats < 1.5) continue;
    const end = Math.min((beats === 1 ? .54 : beats === 1.5 ? .92 : 1.16) * k * c.speed, gap - .245 * c.speed); if (end < .44 * c.speed) continue;
    b.long = { s: n.s, end, room: gap - .12, quiet: true }; n.curve = [];
  }
  return c;
}

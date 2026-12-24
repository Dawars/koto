// Rules of the koto game: songs, which notes the player gets, timing and points. No drawing or sound here, so node can test it.
import { prepare, slideStrings, slideNotes } from './note-events.js'; import { feel } from './feel.js'; import { TUNINGS } from './koto-model.js';
// Names of levels and songs are repeated in texts.js, where the words about them are too (level.easy.about, song.usagi.by, song.usagi.about).
// Every level uses all 13 strings: string 1 is farthest away, string 13 nearest to the player. reach: how many strings a tap may be off. long: from how many beats on a note is held (a quarter note is one beat, and always a single tap).
// perfect, good: how many seconds a tap may be off. late: how long a blossom waits on its ring after its moment, so that there is time to find the string; whoever searches is late, not early. On Easy and Normal it stays below the shortest time to the next blossom (0.42 and 0.27 s).
export const LEVELS = {
  easy: { name: 'Easy', speed: 0.85, gap: 0.42, most: 1, long: 2, perfect: 0.085, good: 0.2, late: 0.4, reach: 1, strict: false },
  normal: { name: 'Normal', speed: 1, gap: 0.24, most: 2, long: 1.5, perfect: 0.065, good: 0.15, late: 0.24, reach: 0, strict: true, more: true },
  full: { name: 'Every note', speed: 1.1, gap: 0.05, most: 3, long: 1.5, perfect: 0.06, good: 0.13, late: 0.13, reach: 0, strict: true, more: true, rub: true, twin: true },
};
// Harmonics do not glide, so nothing but the yellow ring tells when to pluck. It starts so many seconds before the note, about as long as it takes to see a colour and tap: whoever reacts to it plucks on the beat. From then on the pluck counts.
export const REACT = .3;
export const FLOORS = Object.values(LEVELS).flatMap(v => [Math.max(v.gap, v.late + 1e-4) * v.speed, .6 * v.speed + .121]);      // for feel.js, in song time: no gap written longer than one of these is played shorter than it. The second is the room a long note needs
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, midi = q => NOTE[q[0]] + (q[1] === '#' ? 1 : 0) + 12 * (+q.at(-1) + 1);
// A scrape (散らし爪, chirashizume): one short flick along two strings. busy: seconds in which the hand has nothing else to do.
export const rubNote = (t, s, busy = .3) => ({ t, s, g: .4, low: true, tech: 'rub', busy });
// A slide (流し爪): one pick runs over all strings from s to `to`. Our own addition to the songs.
export const slideNote = (t, s, to, len = 1) => ({ t, s, to, len, g: .42, tech: 'slide' });
// A song from words like "B4 1" (note, beats; r is a rest; ~G3 4 2 scrapes that string and the next one twice, evenly spread over four beats) a bass line with one or two notes a bar, and `more`, a third voice written like the tune. low marks the bass, which Easy leaves to the koto.
// "B4° 1" is a harmonic: a touch in the middle of the string, and it sounds an octave higher. "*A4 4" is a tremolo of four beats, "*D4+A4 4" one on two strings at once, with a finger on each. ">13-1 2" is a slide from string 13 to string 1 in two beats.
function song({ tune, bass, more, bar = 4, pickup = 0, bpm, strings, times = 1, ...rest }) {
  const words = t => t.split(/[,|]/).map(x => x.trim()).filter(Boolean); tune = Array(times).fill(tune).join(','); bass = Array(times).fill(bass).join('|');
  const beat = 60 / bpm, notes = []; let t = 0; const at = (m, low) => low ? strings.indexOf(m) : strings.lastIndexOf(m);
  const sing = (w, low) => {
    const [q, d = 1, k = 1] = w.split(/\s+/); if (q[0] === '*') { const on = q.slice(1).split('+').map(x => at(midi(x), false)); notes.push({ t: 0.3 + t * beat, s: on.at(-1), g: .45, tech: 'tremolo', len: d * beat - .12, ...(on.length > 1 ? { strings: on } : {}) }); } else if (q[0] === '>') { const [a, b] = q.slice(1).split('-'); notes.push(slideNote(0.3 + t * beat, a - 1, b - 1, d * beat)); } else if (q[0] === '~') for (let i = 0; i < +k; i++) notes.push(rubNote(0.3 + (t + i * d / k) * beat, at(midi(q.slice(1)), false), d / k * beat * .8)); else if (q !== 'r') notes.push({ t: 0.3 + t * beat, s: at(midi(q.replace('°', '')), false), beats: +d, g: low ? 0.34 : (t - pickup) % bar === 0 ? 0.62 : 0.5, ...(low ? { low } : {}), ...(q.endsWith('°') ? { tech: 'harmonic' } : {}) }); t += +d;
  };
  if (more) { words(more).forEach(w => sing(w, true)); t = 0; } words(tune).forEach(w => sing(w));
  bass.split('|').forEach((b, i) => b.trim().split(/\s+/).forEach((q, k) => { if (q !== '-') notes.push({ t: 0.3 + (pickup + i * bar + k * bar / 2) * beat, s: at(midi(q), true), g: 0.3, low: true }); }));
  if (notes.some(n => n.s < 0)) throw new Error(`${rest.title}: a note has no string`); pushes(notes, strings); return { ...rest, bar, pickup, quarter: beat, tuning: { strings }, notes, seconds: 0.3 + t * beat + 1 };
}
// How much of a song is over (0 to 1, in steps of a thousandth) and the time left as it passes for the player, so a slower level has more of it.
// Where the parts of a song start, as shares of its length: I, II, III over the bar at the top. A song says so itself (parts), or has the sections it was written in (starts, duets.js). Of those, one shorter than LEAST of the song belongs to the part before it.
// A song that is one tune from start to end, or the same verse again, has none: a number promises something new.
const LEAST = .12, ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
export function partsOf({ parts, starts, seconds }) {
  const at = parts ?? (starts ?? []).reduce((all, { t }, i) => !i || t - all.at(-1) >= LEAST * seconds && seconds - t >= LEAST * seconds ? [...all, i ? t : 0] : all, []); return at.length > 1 ? at.map((t, i) => ({ t, share: t / seconds, name: ROMAN[i] })) : [];
}
// Practice: the same blossoms and the same time to catch each one, only further apart.
export const SLOWLY = .6, slowed = c => ({ ...c, speed: c.speed * SLOWLY, slow: true });
export function timeLeft(t, { seconds, speed }) { const s = Math.ceil(Math.max(0, seconds - Math.max(0, t)) / speed - 1e-6); return { share: Math.round(1000 * Math.min(1, Math.max(0, t / seconds))) / 1000, text: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }; }
// Where the tune climbs by one or two half tones, a koto player can pluck once and push the string (押) to reach the second note. About one such place every six seconds becomes a push; the tune stays the same. With one hand it is a long press, otherwise the koto does it.
export const EVERY = 6, APART = 1.5, HARD = 9;      // strings 11 to 13 are very hard to push on a real koto, so our songs do not ask for it; seconds between two pushes, and between a push and a harmonic: both belong to the left hand
function pushes(notes, strings) {
  const tune = notes.filter(n => !n.low), rubs = notes.filter(n => n.tech === 'rub'); let last = -2;
  for (let i = 0; i + 2 < tune.length; i++) {
    const a = tune[i], b = tune[i + 1], c = tune[i + 2]; if (a.tech || b.tech) continue; const up = strings[b.s] - strings[a.s], d = b.t - a.t, e = c.t - b.t; if (a.s > HARD || up < 1 || up > 2 || d < .34 || d > 1.3 || e < .34 || a.t - last < EVERY || rubs.some(r => r.t > a.t && r.t < c.t) || notes.some(n => n.tech === 'harmonic' && n.t > a.t - APART && n.t < c.t + APART) || notes.some(n => n.low && n.s === a.s && n.t > a.t - .01 && n.t < c.t)) continue;
    const end = d + Math.min(e - .12, 1.4); Object.assign(a, { tech: 'push', curve: [[0, 0], [d - .08, 0], [d - .02, up * .75], [d + .03, up], [end, up]] }); notes.splice(notes.indexOf(b), 1); tune.splice(i + 1, 1); last = a.t;
  }
}
// Old Japanese melodies after the notations in Japanese Wikipedia (うさぎ, かごめかごめ, 江戸子守唄, 通りゃんせ, ずいずいずっころばし, 故郷), read 2026-12-19. The bass lines are ours.
const MOON = 'F#4 .5,F#4 .5,B4 .5,C#5 .5,D5 .5,C#5 .5,B4|', NOW = 'G4 .5,E4 .5,F#4 .75,F#4 .25,B3,r', CASTLE = `${MOON}G4 .5,G4 .5,F#4 .5,F4 .5,F#4,r|${MOON}${NOW}|D4 .5,D4 .5,C#4 .5,B3 .5,G4 .75,G4 .25,F#4|E4 .5,F#4 .5,G4 .75,G4 .25,F#4,r|${MOON}${NOW}`, RUN = 'r .25,D4 .5,B3 .5,D4 .5,F#4 .5,F#4 .5,D4 .5,D4 .25,F#4 .25,D4 .25';
const MUSHI = 'G4 .5,E4 .5,A4 .5,A4 .5,G4 .5,G4 .5,E4|C5 .5,C5 .5,A4 .5,A4 .5,G4,r|', CHIN = 'G4° .5,A4° .5,G4° .5,A4° .5,G4° .5,G4° .5,G4°|';
const ODE = 'B4,B4,C5,D5|D5,C5,B4,A4|G4,G4,A4,B4|', END = 'A4 1.5,G4 .5,G4 2|';
export const SONGS = [
  song({ id: 'usagi', title: 'Usagi', bpm: 72, bar: 2, times: 2, strings: [64, 57, 59, 60, 62, 64, 65, 69, 71, 72, 76, 77, 81],
    tune: 'F4,F4 .5,A4 .5,B4 .5,A4 .5,B4 .5,r .5,F4 .5,F4 .5,F4 .5,A4 .5,B4 .5,A4 .5,B4 .5,r .5,A4 .5,B4 .5,C5 .5,C5 .5,B4 .5,A4 .25,A4 .25,F4 .5,E4 .5,A4 .5,F4 .5,E4,F4 .5,E4 .5,D4,E4 2',
    bass: 'A3|B3|A3|B3|A3|A3|A3|D4|B3' }),
  song({ id: 'kagome', title: 'Kagome Kagome', bpm: 66, bar: 2, strings: [62, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81],
    tune: 'A4,A4 .5,B4 .5,A4 .5,A4 .5,A4 .5,r .5,A4 .5,A4 .25,A4 .25,A4 .5,G4 .25,G4 .25,A4 .5,A4 .25,G4 .25,E4 .5,r .5,A4 .5,G4 .5,A4 .5,G4 .5,A4 .5,A4 .25,G4 .25,E4 .5,r .5,A4 .5,A4 .5,A4 .5,B4 .5,A4 .5,A4 .5,A4 .5,r .5,A4 .5,G4 .25,G4 .25,A4 .5,G4 .25,G4 .25,A4 .5,A4 .25,G4 .25,E4 .5,r .5,A4 .25,A4 .25,A4 .25,A4 .25,A4 .5,B4 .5,A4 .75,G4 .25,A4 1.5,r .5,>1-13 1.1,r 1',
    bass: 'A3|A3|D4|E4|D4|E4|A3|A3|D4|E4|D4|A3' }),
  song({ id: 'edo', title: 'Edo Lullaby', bpm: 70, times: 2, strings: [64, 55, 57, 59, 60, 64, 65, 69, 71, 72, 76, 77, 81],
    tune: 'F4 1.5,F4 .5,F4,E4,r .5,F4 .5,A4,F4,E4,r .5,C4 .5,E4 .5,F4 .5,A4,F4 .5,A4 .5,E4 3,r,A3 1.5,A3 .5,B3,A3 .5,B3 .5,r .5,C4 .5,E4,F4,E4,r .5,A3 .5,B3,C4,A3,B3 3,r',
    bass: 'A3|A3|A3|B3|-|A3|-|-' }),
  song({ id: 'toryanse', title: 'Tōryanse', rub: true, bpm: 112, strings: [62, 55, 57, 58, 62, 64, 65, 67, 69, 70, 74, 76, 81],
    tune: 'A4 2,A4,G4,A4,A4 .5,G4 .5,E4,~G3 1,A#4,A#4 .5,A#4 .5,D5,A#4 .5,A4 .5,A#4 .5,A4 .5,G4 .5,G4 .5,A4,r,A#4,A#4 1.5,D5 .5,A#4 .5,A4 .5,A#4 .5,A4 .5,G4 .5,G4 .5,A4,~G3 1,F4 1.5,F4 .5,A4,F4 .5,E4 .5,F4 .5,E4 .5,D4 .5,D4 .5,E4,~A3 1,F4 .5,F4,F4 .5,A4 .5,A4 .5,F4 .5,E4 .5,F4 .5,E4 .5,D4 .5,D4 .5,E4,~G3 1,A#4 .5,A#4 .5,A#4 .5,A#4 .5,D5 .5,D5 .5,A#4 .5,A4 .5,A#4 .5,A4 .5,G4 .5,G4 .5,A4 1.5,r .5,F4 .5,F4 .5,F4 .5,F4 .5,F4 .5,A4 .5,F4 .5,E4 .5,F4 .5,E4 .5,D4 .5,D4 .5,E4 2,r .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,G4 .5,A4 .5,A4 .5,A4 .5,G4 .5,D4 .5,D4 .5,E4,r .5,D4 .5,E4 .5,F4 .5,G4 .5,A4 .5,A#4 .5,A4 .5,A#4,D5,E5 .5,D5 .5,A#4,A4,A4 .5,G4 .5,A4 2',
    bass: 'A3 D4|A3 A3|G3 G3|G3 D4|G3 G3|G3 D4|D4 A3|A3 A3|D4 A3|A3 A3|G3 G3|G3 D4|D4 A3|A3 A3|D4 A3|D4 A3|A3 D4|G3 G3|D4 A3' }),
  song({ id: 'zuizui', title: 'Zui Zui Zukkorobashi', bpm: 132, bar: 2, strings: [64, 57, 59, 60, 64, 65, 66, 69, 71, 72, 73, 76, 81],
    tune: 'A4 .75,B4 .25,C5 .75,C5 .25,B4 .5,B4 .25,B4 .25,A4 .75,A4 .25,A4 .75,B4 .25,C5 .75,C5 .25,B4,r,A4 .75,A4 .25,F4 .75,E4 .25,A4 .75,A4 .25,B4 .75,B4 .25,E4,C5,B4,A4 .75,A4 .25,B4 1.5,A4 .5,B4 .75,A4 .25,F#4 .75,F#4 .25,F#4,r,B4 .5,B4 .5,B4 .5,B4 .5,B4 .5,B4 .5,C#5 .5,C#5 .5,B4 .5,B4 .5,A4 .5,A4 .5,B4,r,B4 .75,A4 .25,B4 .75,A4 .25,B4,r,A4 .75,B4 .25,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .75,B4 .25,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,B4 .5,C5 .5,C5 .5,B4,C5 .5,B4 .5,A4 2,B4 .5,r 1.5,r .5,B4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,B4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,B4 1.5,A4 .5,B4,r',
    bass: 'A3|E4|A3|E4|A3|A3|A3|E4|E4|B3|B3|E4|E4|E4|E4|E4|E4|A3|A3|A3|A3|A3|E4|A3|E4|E4|A3|A3|A3|E4|E4' }),
  song({ id: 'furusato', title: 'Furusato', bpm: 84, bar: 3, strings: [62, 55, 57, 59, 62, 66, 67, 69, 71, 72, 74, 76, 79],
    tune: 'G4,G4,G4,A4 1.5,B4 .5,A4,B4,B4,C5,D5 2,r,C5,D5,E5,B4 1.5,C5 .5,B4,A4,A4,F#4,G4 2,r,A4 .5,G4 .5,A4,D4,G4 .5,A4 .5,B4,B4,C5 .5,B4 .5,C5 1.5,E5 .5,D5 .5,C5 .5,B4,r,D5,D5,D5,G4 1.5,A4 .5,B4,C5,C5,A4,G4 2,r',
    bass: 'G3|D4|G3|G3|A3|G3|D4|G3|D4|G3|A3|G3|B3|G3|D4|G3' }),
  song({ id: 'hotaru', title: 'Hotaru no Hikari', bpm: 88, pickup: 1, strings: [62, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81],
    tune: 'D4|G4 1.5,G4 .5,G4,B4|A4 1.5,G4 .5,A4,B4|G4 1.5,G4 .5,B4,D5|E5 3,E5|D5 1.5,B4 .5,B4,G4|A4 1.5,G4 .5,A4,B4|G4 1.5,E4 .5,E4,D4|G4 3,E5|D5 1.5,B4 .5,B4,G4|A4 1.5,G4 .5,A4,E5|D5 1.5,B4 .5,B4,D5|E5 3,G5|D5 1.5,B4 .5,B4,G4|A4 1.5,G4 .5,A4,B4|G4 1.5,E4 .5,E4,D4|G4 3', bass: 'G3 D4|A3 D4|G3 D4|G3 G3|G3 D4|A3 D4|G3 G3|G3 D4|G3 D4|A3 D4|G3 D4|G3 G3|G3 D4|A3 D4|G3 G3|G3 D4' }),
  // Notations in Japanese Wikipedia (蟲のこゑ, 鉄道唱歌, ソーラン節), read 2026-12-19. The bells in the rests, the rubbing and the bass lines are ours. Mushi no Koe: school songbook of 1910, no author named. Tetsudō Shōka: Ōno Umewaka, died 1920.
  song({ id: 'mushi', title: 'Mushi no Koe', bpm: 88, times: 2, strings: [60, 55, 57, 60, 62, 64, 67, 69, 71, 72, 74, 76, 79],
    tune: `${MUSHI}${CHIN}${MUSHI}${CHIN}G4,E4 .5,A4 .5,G4 .5,G4 .5,E4 .5,E4 .5|C5 .5,C5 .5,B4 .5,A4 .5,G4,C5° .5,E5° .5|C5,B4 .5,A4 .5,G4 .5,G4 .5,E4|A4 .5,A4 .5,G4 .5,G4 .5,C4,E5° .5,C5° .5`, bass: 'C4 G3|A3 C4|-|C4 G3|A3 C4|-|C4 A3|A3 G3|A3 G3|G3 C4' }),
  song({ id: 'tetsudo', title: 'Tetsudō Shōka', rub: true, bpm: 100, bar: 2, times: 2, strings: [62, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81],
    tune: '~G3 4 4|G4 .75,G4 .25,G4 .75,A4 .25|B4 .75,B4 .25,B4 .75,A4 .25|G4 .75,G4 .25,G4 .75,E4 .25|D4 1.5,r .5|E4 .75,E4 .25,D4 .75,E4 .25|G4 .75,G4 .25,B4 .75,B4 .25|A4 .75,A4 .25,G4 .75,A4 .25|B4 1.5,r .5|~G3 4 4|D5 .75,D5 .25,D5 .75,D5 .25|D5 .75,D5 .25,E5 .75,D5 .25|B4 .75,G4 .25,A4 .75,B4 .25|A4 1.5,r .5|G4 .75,A4 .25,B4 .75,B4 .25|A4 .75,A4 .25,D5 .75,D5 .25|B4 .75,B4 .25,A4 .75,A4 .25|G4 1.5,r .5',
    bass: '-|-|G3 D4|G3 D4|G3 D4|D4 G3|G3 D4|G3 D4|D4 A3|G3 D4|-|-|G3 D4|G3 D4|G3 D4|D4 A3|G3 D4|A3 D4|G3 D4|G3' }),
  song({ id: 'soran', title: 'Sōran Bushi', rub: true, bpm: 104, bar: 2, strings: [60, 55, 57, 60, 62, 64, 67, 69, 71, 72, 74, 76, 79],
    tune: '~G3 4 2|G4,A4 .5,C5 .5|E5,D5 .5,C5 .5|E5,D5 .5,C5 .5|D5,C5 .5,G4 .5|A4,C5 .5,G4 .5|*A4 4|~G3 4 2|r .5,D5 .5,E5 .5,E5 .5|D5 .5,E5 .5,E5 .5,E5 .5|D5 .5,E5 .5,E5 .5,E5 .5|D5 .5,D5 .5,C5 .5,A4 .5|r .5,E4 .5,G4 .5,E4 .5|G4 .5,A4 .5,D5 .5,C5 1.5|D5 .5,E5 .5|C5 .5,D5 .25,C5 .25,A4 .5,G4 .5|~G3 4 2|A4,G4 .5,G4 .5|A4 .5,C5 .5,E5|E5 1.5,G5 .5|D5 .5,C5,G4 .5|*A4 4|~G3 4 2|A4 .5,A4 .5,A4 .75,A4 .25|A4 .5,A4 .5,*D4+A4 4',
    bass: '-|-|C4 G3|A3 E4|A3 E4|G3 C4|A3 E4|A3 A3|A3 A3|-|-|A3 E4|A3 E4|A3 E4|D4 A3|A3 E4|G3 A3|A3 E4|D4 G3|-|-|A3 E4|A3 E4|A3 E4|G3 C4|A3 A3|A3 A3|-|-|A3 E4|A3 A3' }),
  // parts: when part I, II and III start, in seconds. Here: the moon rises over a plain verse; wind in the empty castle; the verse with running notes, and the moon sets.
  // The tune of the first print of 1901, with its E sharp and its short notes: 中学唱歌, page 75, seen at ne.jp/asahi/sayuri/home/doyobook/doyo00taki.htm on 2026-12-19. Taki died in 1903. Everything around the tune is ours: the moon rises, a plain verse, wind in the empty castle (rubbing), a verse with running notes and bells, and the moon sets.
  song({ id: 'kojo', title: 'Kōjō no Tsuki', bpm: 66, parts: [0, 36.6, 43.9], strings: [59, 54, 55, 59, 61, 62, 64, 65, 66, 67, 71, 73, 74],
    tune: `B3 .5,D4 .5,F#4 .5,B4 .5,D5 2|G4 .5,F4 .5,F#4 3|${CASTLE}|r 4|D5 .5,C#5 .5,B4 .5,G4 .5,F#4 .5,F4 .5,F#4|${CASTLE}|B4 .5,F#4 .5,D4 .5,C#4 .5,B3 2|B3 .25,F#4 .25,B4 .25,D5 3.25`,
    more: [
      'r 3,B4 .5,F#4 .5|r 2,B4° .5,F#4° .5,r 1',
      'r 3.5,F#4 .5|r 2.5,C#4 .5,E4 .5,C#4 .5|r 3.5,D4 .5|r 2.5,D4 .5,F#4 .5,B4 .5|r 3.5,D4 .5|r 2.5,C#4 .5,E4 .5,C#4 .5|r 3.5,F#4 .5|r 2.5,F#4° .5,B4° .5,D5° .5',
      '~G3 4 2|r 3.5,C#4 .5',
      `${RUN}|r .25,B3 .5,D4 .5,C#4 .5,C#4 .5,C#4 .25,E4 .25,C#4 .25,F#4° .5,C#5° .5|${RUN}|r .25,B3 .5,C#4 .5,D4 .25,r .75,D4 .25,F#4 .25,B4 .25,D5 .25,B4 .25,F#4 .25,D4 .25|r .25,F#4 .5,B4 .5,F#4 .5,D4 .5,B4 .25,D5 .25,r .5,C#4 .25,D4 .25,C#4 .25|r .25,B4 .5,B4 .5,B4 .25,D5 .25,r .5,C#4 .25,E4 .25,C#4 .25,F#4° .5,C#5° .5|${RUN}|r .25,B3 .5,C#4 .5,D4 .25,r .75,D4 .25,F#4 .25,B4 .25,D5 .5,r .5`,
      'r 2.5,F#4 .5,B4° .5,D5° .5|r 2,B4° 2',
    ].join('|'),
    bass: 'B3 F#3|G3 F#3|B3 F#3|G3 F#3|B3 F#3|G3 B3|B3 G3|G3 F#3|B3 F#3|G3 B3|-|G3 F#3|B3 F#3|G3 F#3|B3 F#3|G3 B3|B3 G3|G3 F#3|B3 F#3|G3 B3|G3 F#3|B3 -' }),
  song({ id: 'ode', title: 'Ode to Joy', bpm: 104, strings: [62, 55, 57, 59, 62, 66, 67, 69, 71, 72, 74, 76, 79],
    tune: `${ODE}B4 1.5,A4 .5,A4 2|${ODE}${END}A4,A4,B4,G4|A4,B4 .5,C5 .5,B4,G4|A4,B4 .5,C5 .5,B4,A4|G4,A4,D4 2|${ODE}${END}`, bass: 'G3|D4|G3|A3|G3|D4|G3|A3 G3|D4|D4|D4|A3|G3|D4|G3|A3 G3' }),
];
// Sakura comes from the demo's own arrangement and opens the list; the short version stops where the sung melody ends.
export function addSakura(p) {
  const quarter = 60 / 66, times = [...new Set(p.notes.map(n => n.t))].sort((a, b) => a - b); for (const n of p.notes) n.beats = Math.round(((times[times.indexOf(n.t) + 1] ?? n.t + 4 * quarter) - n.t) / quarter * 2) / 2; p.quarter = quarter;      // the arrangement only says when notes start
  const end = p.notes.find(n => n.t > 20 && n.tech === 'harmonic').t, copy = f => p.notes.filter(f).map(n => ({ ...n })), last = Math.max(...p.notes.map(n => n.t)), close = slideNote(end - 2 * quarter, 12, 0, .95), ode = SONGS.findIndex(s => s.id === 'ode');
  SONGS.splice(ode, 0, { ...p, id: 'sakura-long', title: 'Sakura, long', notes: [...copy(() => true), { ...close }, { t: last + 2 * quarter, s: 9, strings: [6, 9], g: .4, tech: 'tremolo', len: 1.7 }, slideNote(last + 4.5 * quarter, 12, 0, .95), slideNote(last + 6 * quarter, 0, 12, .95)], seconds: last + 6 * quarter + 3, dynamics: [[0, 'mp'], [58.4, 'p'], [80.2, 'mp', true], [last, 'f']], parts: [0, 58.4, 80.2] /* the tune; its echo in harmonics; the tune in quick notes, then the showpiece */ });      // the showpiece at its end: a tremolo with two fingers, then over the whole koto and back
  SONGS.unshift({ ...p, id: 'sakura', title: 'Sakura', notes: [...copy(n => n.t < end), close], seconds: end + 1 });      // the slide after the last note: new players have just done one in their first minute
}
// A note the player pushes: the string, how many half tones, when the push starts and how long to hold, in seconds of song time after the pluck.
export const rubOf = n => n.tech === 'rub' ? { s: n.s, end: .3 } : null;      // end: how long its blossom is. The scrape itself is over in a tenth of a second
export const rollOf = n => n.tech === 'tremolo' ? { s: n.s, strings: n.strings ?? [n.s], end: n.len, need: Math.min(.6 * n.len, 1.6) } : null;      // how long it lasts, and how long the player has to keep the zigzag going
export const slideOf = n => n.tech === 'slide' ? { s: n.s, to: n.to, dir: Math.sign(n.to - n.s), strings: slideStrings(n), at: slideNotes(n).map(q => q.t - n.t), run: !!n.run, end: n.len, need: n.run ? Math.max(2, n.run.length - 1) : Math.ceil(.7 * (Math.abs(n.to - n.s) + 1)) } : null;      // need: how many of its strings have to sound. How fast is up to the player
// BRIEF: a bend shorter than this, in seconds of song time, is over before a hand can follow it, like the quick poke (突き色) of Maritsuki, and its tail would hide under its blossom. The koto makes it, and the blossom is a plain one.
// A push is a half tone, a whole one or one and a half (1 to 3 half tones), also where the song was read from a recording that is a little off.
// press: the player presses first and then plucks (押し手), so the note is high from its first moment (early). press says until when, in seconds after the pluck. Only pieces written for it have it (school.js); in all others such a note is the koto's, and their points stay what they were.
export const BRIEF = .3, pushOf = n => { if (n.press && n.start > 0) return { s: n.s, up: Math.min(3, Math.round(n.start)), rise: 0, end: Math.min(n.press, n.next - n.t - .1), early: true }; if (n.tech !== 'push' || n.start) return null; const up = Math.max(...n.curve.map(q => q[1])); if (!(up > 0)) return null; const rise = n.curve.filter(q => q[1] === 0 && q[0] < n.curve.find(q => q[1] >= up * .9)[0]).at(-1)?.[0] ?? 0, end = Math.min(n.curve.filter(q => q[1] > 0).at(-1)[0], n.next - n.t - .1); return end - rise < BRIEF ? null : { s: n.s, up: Math.max(1, Math.min(3, Math.round(up))), rise, end }; };
// How far a push goes where the song asks for none: as far as the song itself pushes that string, at the place nearest to t, otherwise up to the next string, if that is no more than one and a half tones away, or else a whole tone. So the note always lands on one that fits.
export const stepUp = (strings, s, c = null, t = 0) => { const own = (c?.blossoms ?? []).filter(b => b.push?.s === s).sort((a, b) => Math.abs(a.t - t) - Math.abs(b.t - t))[0]; if (own) return own.push.up; const gap = Math.min(...(strings ?? []).filter(v => v > strings[s] + .5)) - strings?.[s]; return gap < 3.5 ? Math.round(gap) : 2; };
// A note the player pulls (ヒ): the string, how many half tones it sinks (below zero), when the pull starts and how long to hold, in seconds of song time after the pluck.
export const pullOf = n => { if (n.tech !== 'pull' || n.start || !n.curve?.length) return null; const down = Math.min(...n.curve.map(q => q[1])); if (!(down < 0)) return null; const low = n.curve.filter(q => q[1] < 0), rise = n.curve.filter(q => q[1] === 0 && q[0] < low[0][0]).at(-1)?.[0] ?? 0, end = Math.min(low.at(-1)[0], (n.next ?? 1e9) - n.t - .1); return end - rise < BRIEF ? null : { s: n.s, down, rise, end }; };
// A long note: the string, and how long the finger stays down, in seconds of song time. `until`: when the hand is needed elsewhere. `room`: how long the note has its string for itself.
// The finger stays only for the first part of the note, then the string rings on by itself: that feels like a koto, and leaves time to reach the next string. STAY: the share of the note, and the shortest and longest stay in real seconds.
export const STAY = { share: .55, least: .45, most: 1.5 };
const longOf = (n, quarter, until, speed) => { const room = Math.min(n.t + n.beats * quarter, n.next ?? 1e9, until) - n.t; return { s: n.s, room: room - .12, end: Math.min(room - .12, Math.max(STAY.least * speed, Math.min(STAY.most * speed, STAY.share * room))) }; };
// The song as a koto player times it (feel.js), the same on every level. A duet comes timed already, both kotos by one map (duets.js), and so does a piece read from a person's playing (p.played).
const played = p => p.played || p.notes.some(n => n.at != null) ? p : (feel([p.notes], { id: p.id ?? p.title ?? '', quarter: p.quarter ?? .9, pitch: n => p.tuning.strings[n.s], floors: FLOORS }), p);
// Quick notes in one direction are one movement and become a short slide: three neighbouring strings or more, at most an eighth apart, or four notes at most a sixteenth apart that may skip strings (those stay silent; three are enough for grace notes, except on Easy). QUICK: the most seconds from note to note, neighbours, with skipped strings, grace notes; slower ones are easy to tap, and stand far apart in the picture.
// It ends on its last string or runs into a blossom of its own (last): one with a tail, a tremolo, two at once, or the note of the tune that grace notes lead to. The notes between come alone. The accompaniment (low) counts too, but not on Easy, where the koto plays it. Where the koto plays more than half of them on this level, they stay as they are. All this in written time, before the music breathes (n.was, expression.js).
export const QUICK = { near: .32, skip: .25, grace: .15 };
export function glissandi({ notes, quarter = 0 }, V, level, rolls) {
  const at = n => n.was ?? n.at ?? n.t, easy = V.most === 1, koto = n => n.koto?.includes(level), times = [], out = new Set(notes); for (const n of notes) { const g = times.at(-1); if (g && at(n) - at(g[0]) < .03) g.push(n); else times.push([n]); }
  for (let i = 0; i < times.length; i++) for (const a of times[i]) for (const dir of [-1, 1]) {
    if (easy && a.low || a.tech !== 'plain' || a.bare || koto(a) || !out.has(a)) continue; const run = [a]; let last = null, far = 1, slow = 0;
    for (const g of times.slice(i + 1)) {
      const p = run.at(-1), d = at(g[0]) - at(p), way = n => (n.s - p.s) * dir, n = g.filter(n => !(easy && n.low) && out.has(n) && way(n) > 0).sort((x, y) => way(x) - way(y))[0]; if (!n || d > (way(n) > 1 ? Math.min(.3 * quarter, QUICK.skip) : Math.min(.55 * quarter, QUICK.near)) || easy && g.some(x => !x.low && x.s > n.s)) break; slow = Math.max(slow, d);
      if (n.bare) break; if (n.tech !== 'plain' || n.beats >= V.long || g.filter(x => !koto(x)).length > 1) { if (!koto(n) && (n.tech !== 'tremolo' || rolls) && !['slide', 'rub', 'harmonic'].includes(n.tech)) { last = n; far = Math.max(far, way(n)); } break; } far = Math.max(far, way(n)); if (way(n) > 1 && !n.low && !koto(n) && run.every(x => x.low)) { last = n; break; } run.push(n);
    }
    if (!last) while (koto(run.at(-1))) run.pop(); if (run.length < 2 || run.length + !!last < (far > 1 && (easy || slow > QUICK.grace) ? 4 : 3) || run.filter(koto).length > run.length / 2) continue; const vel = Math.max(...run.map(n => n.vel)); run.forEach(n => { n.k = n.vel / vel; out.delete(n); }); out.add({ ...a, vel, tech: 'slide', to: run.at(-1).s, len: run.at(-1).t - a.t, run, last, koto: undefined });
  }
  return [...out].sort((a, b) => a.t - b.t);
}
// What a slide runs into without the finger lifting: the blossom of its last note, a tremolo that waits there or on the next string, or a slide that goes on the same way. Never back: where the direction changes, the hand lifts and touches again.
const follows = (b, x, quarter) => { const { to, dir, end } = b.slide, d = (x.t - b.t - end) / quarter, on = x.roll?.strings ?? [x.lane]; return b.notes[0].last && x.notes.some(n => n.nth === b.notes[0].last.nth) || !!x.roll && d <= 1.3 && (on.includes(to) || on.includes(to + dir)) || x.slide?.dir === dir && (x.lane - to) * dir > 0 && Math.abs(x.lane - to) <= (d <= .3 ? 4 : d <= .55 ? 1 : -1); };
// Splits a song into blossoms the player catches and notes the koto plays by itself.
// koto: levels on which the koto plays this note by itself, like 'easynormal' (the pieces of duets.js say for each note from which level on it is the player's).
// one: for playing with one hand. Never two blossoms at once, and nothing else to catch while a string is held; the koto plays the rest. Only here a long press pushes the string (押). Otherwise a long press is a long note.
// left: the player's left hand pushes, and from Normal on pulls too (ヒ): the right hand plucks, then the left side of the screen or the space bar bends the note. Without it the koto bends by itself.
export function chart(p, level, one = false, rubbing = LEVELS[level].rub || p.rub && LEVELS[level].more, bells = LEVELS[level].more, rolls = LEVELS[level].more, left = false, sliding = rolls !== false) {      // sliding: the player slides across the strings, on every level. rubbing, bells: the player rubs the strings (from Normal on in songs made for it) and plays the harmonics and tremolos (from Normal on), otherwise the koto does
  const V = LEVELS[level], alone = one || !V.twin, q = prepare(played({ ...p, notes: p.notes.map((n, nth) => ({ ...n, nth })) })), groups = []; if (sliding) q.notes = glissandi(q, V, level, rolls); const auto = q.notes.filter(n => n.koto?.includes(level)), mine = [], rubs = q.notes.filter(n => n.tech === 'rub'), trems = q.notes.filter(n => n.tech === 'tremolo').map(n => alone && rolls && n.strings ? { ...n, strings: undefined } : n), slides = q.notes.filter(n => n.tech === 'slide'); let last = -9;
  q.notes = q.notes.filter(n => !auto.includes(n)); if (alone && rolls) auto.push(...q.notes.filter(n => n.tech === 'tremolo' && n.strings).flatMap(n => n.strings.filter(s => s !== n.s).map(s => ({ ...n, s, strings: undefined, split: true }))));      // two fingers are for Every note. Below it, and with one hand, the player rolls one string and the koto the other
  if (sliding) mine.push(...slides.map(n => ({ t: n.run ? n.on ?? n.t : n.t, lane: n.s, notes: [n], state: '', push: null, slide: slideOf(n) }))); else auto.push(...slides);
  if (rubbing) mine.push(...rubs.map(n => ({ t: n.t, lane: n.s, notes: [n], state: '', push: null, rub: rubOf(n) }))); else auto.push(...rubs);
  if (rolls) mine.push(...trems.map(n => ({ t: n.t, lane: n.s, notes: [n], state: '', push: null, roll: rollOf(n) }))); else auto.push(...trems);
  const at = n => n.at ?? n.t, full = [...(rubbing ? rubs.map(n => [at(n), Math.max(.3, n.busy)]) : []), ...(rolls ? trems.map(n => [at(n), n.len]) : []), ...(sliding ? slides.map(n => [at(n), n.len, n.last]) : [])],      // who plays what is decided in written time (n.at), so the timing of feel.js never moves a note from the player to the koto
     busy = (t, notes) => full.some(([a, d, last]) => !(V.most > 1 && notes.includes(last)) && t > a - V.gap * V.speed && t < a + d + .05);      // one hand cannot pluck while it scrapes or rolls
  for (const n of q.notes) { if (n.tech === 'rub' || n.tech === 'tremolo' || n.tech === 'slide') continue; if (n.tech === 'harmonic' && !bells) { auto.push(n); continue; } const g = groups.at(-1); const on = n.on ?? n.t; if (g && on - g.t < 0.03) g.notes.push(n); else groups.push({ t: on, at: at(n), notes: [n] }); }
  const key = n => q.tuning.strings[n.s];
  for (const g of groups) {
    for (const n of slides) if (n.run && at(n) < g.at && !g.notes.includes(n.last)) last = Math.max(last, at(n) + n.len); g.notes.sort((a, b) => key(b) - key(a) || a.nth - b.nth); const tune = g.notes.filter(n => !n.low); if (V.most > 1 && !one && sliding && slides.some(n => n.run && Math.abs(at(n) - g.at) < .03)) { mine.push(...g.notes.slice(0, V.most - 1).map(n => ({ t: g.t, lane: n.s, notes: [n], state: '', push: null }))); auto.push(...g.notes.slice(V.most - 1)); continue; }      /* another string together with the first one of a run */ if (busy(g.at, g.notes) || g.at - last < V.gap * V.speed || (V.most === 1 && !tune.length)) { auto.push(...g.notes); continue; }
    last = g.at; const take = one && g.notes.length ? [tune[0] ?? g.notes[0]] : V.most === 1 ? [tune[0]] : V.most === 2 && g.notes.length > 2 ? [g.notes[0], g.notes.at(-1)] : g.notes.slice(0, V.most); auto.push(...g.notes.filter(n => !take.includes(n))); mine.push(...take.map(n => ({ t: g.t, lane: n.s, notes: [n], state: '', push: left && !one || one && !n.press ? pushOf(n) : null, pull: left && !one && V.more ? pullOf(n) : null, bell: n.tech === 'harmonic', ...(n.bare ? { bare: n.bare } : {}) })));
  }
  const blossoms = []; for (const m of mine) { const b = blossoms.find(x => x.t === m.t && x.lane === m.lane); if (b) { b.notes.push(...m.notes); b.push ??= m.push; b.pull ??= m.pull; b.bell ||= m.bell; } else blossoms.push(m); }
  if (one) for (const b of blossoms.filter(b => b.push)) { const during = blossoms.filter(x => x.t > b.t && x.t < b.t + b.push.end); if (during.some(x => x.notes.some(n => !n.low))) b.push = null; else for (const x of during) { auto.push(...x.notes); blossoms.splice(blossoms.indexOf(x), 1); } } if (one) auto.sort((a, b) => a.t - b.t);
  // Long notes: one tail at a time, on the tune. It ends before the next note of the tune and before anything else the same hand has to do. With more than two low notes meanwhile it is a tap.
  if (!one) for (const b of blossoms) { const n = b.notes[0]; if (b.rub || b.roll || b.bell || b.bare === 'left' || n.low || n.tech !== 'plain' || !(n.beats >= V.long) || blossoms.some(x => x.long && x.t === b.t)) continue; const L = longOf(n, p.quarter ?? 1, Math.min(...blossoms.filter(x => x.t > b.t + .03 && (x.rub || x.roll || x.slide || x.bell || !x.notes[0].low)).map(x => x.t)), V.speed); if (L.room / V.speed >= .6 && blossoms.filter(x => x.t > b.t + .03 && x.t < b.t + L.room && at(x.notes[0]) < at(n) + n.beats * (p.quarter ?? 1) - .001).length <= 2) { b.long = L; b.notes[0] = { ...n, curve: [] }; } }      // the player's hand makes a long note sway (left-hand.js), so the vibrato written into it (expression.js) goes
  blossoms.sort((a, b) => a.t - b.t || a.lane - b.lane); blossoms.forEach((b, i) => { if (!b.push?.early) return; b.early = true; b.push.on = !!blossoms[i - 1]?.early && blossoms[i - 1].push.s === b.push.s; });      /* on: the note before was pressed on the same string, so the hand may stay down */ for (const b of blossoms) if (b.slide) { const t = blossoms.find(x => x.t > b.t + .03)?.t; b.slide.then = blossoms.find(x => x.t === t && follows(b, x, p.quarter ?? 1)) ?? null; }
  return { ...q, level, speed: V.speed, left: left && !one && blossoms.some(b => b.push || b.pull), blossoms, auto };
}
// What plays when a song is chosen: the line everybody knows, not the introduction or a scrape before it. From and to in seconds of the song, as in its notes; the end falls where the sung line takes a breath. Sakura: "sakura, sakura". Kojo no Tsuki: "haru koro no hana no en".
export const TUNE = { sakura: [7.4, 13.1], 'sakura-long': [7.4, 13.1], usagi: [0, 2.9], kagome: [0, 3.1], edo: [0, 6.4], toryanse: [0, 3.6], zuizui: [0, 3.1], furusato: [0, 6.8], hotaru: [0, 5.5], mushi: [0, 4.5], tetsudo: [2.5, 6.5], soran: [2.4, 5.9], kojo: [7.4, 12.7], ode: [0, 5] };
export function opening(c) { const [from, to] = TUNE[c.id], w = n => n.at ?? n.t, notes = [...c.auto, ...c.blossoms.flatMap(b => b.notes)].filter(n => w(n) >= from && w(n) <= to).sort((a, b) => a.t - b.t); return { from: Math.min(from, ...notes.map(n => (n.on ?? n.t) - .01)), notes }; }      // the line is chosen in written time; a player may start it a moment early
// The blossom that the left hand bends now: plucked, and its tail is not over. Pressing right after the pluck counts too, although the note rises before the tail does. A press more than NEARLY seconds after the rise only gets points for the rest of the tail (loosen); many tails last less than half a second.
export const NEARLY = .15, toBend = (c, kind, t) => c.blossoms.find(b => b[kind] && (b.state === 'perfect' || b.state === 'good') && !b.held && t < b.t + b[kind].end) ?? null, bentInTime = (c, b, kind, t) => t < b.t + b[kind].rise + NEARLY * c.speed;
// Which techniques a song asks for at this level, as the player has it: 'push', 'pull', 'bell', 'rub', 'roll', 'long'. The others are switched off in the song.
export const asks = (c, kind) => c.blossoms.some(b => b[kind]);
// Sung figures (唱歌, shōga): koto players sing what they play, and teachers teach songs that way (the table is in the design report). Sakura is the example. A plain pluck (テン) gets no name; two strings at once are シャン (shan), three neighbouring strings going down, each at most 3/4 of a beat after the last, コロリン (kororin). シャシャテン and the others need figures the game does not have yet. Only what the player plays counts.
// Returns the figures in the order of the song: { w: 'shan' or 'kororin', of: its blossoms }.
export const SUNG = new Set(['sakura']);
export function sung(c) {
  const figures = [], times = [...new Set(c.blossoms.map(b => b.t))].sort((a, b) => a - b), at = i => c.blossoms.filter(b => b.t === times[i]), near = .75 * (c.quarter ?? .5);
  for (let i = 0; i < times.length; i++) {
    const g = at(i); if (g.length > 1) { figures.push({ w: 'shan', of: g }); continue; }
    const S = g[0].slide; if (S) { const last = S.then?.lane === S.to - 1; if (S.dir < 0 && S.strings.length + last === 3) figures.push({ w: 'kororin', of: last ? [g[0], S.then] : g }); continue; }      /* played as one movement */
    const [b2, b3] = [at(i + 1), at(i + 2)]; if (b2.length === 1 && b3.length === 1 && b2[0].lane === g[0].lane - 1 && b3[0].lane === g[0].lane - 2 && times[i + 1] - times[i] <= near && times[i + 2] - times[i + 1] <= near) { figures.push({ w: 'kororin', of: [g[0], b2[0], b3[0]] }); i += 2; }
  }
  return figures;
}
// How loud a tap on string s sounds that catches nothing at time t: like the petals around it (dynamics.js), or simply as strong as the nearest one.
export const loudAt = (c, t, s) => c.tone?.(t, s) ?? c.blossoms.reduce((a, b) => Math.abs(b.t - t) < Math.abs(a.t - t) ? b : a, c.blossoms[0] ?? { t: 0, notes: [] }).notes[0]?.vel ?? .62;
// The scales of free play, as the notes of the thirteen strings. Free style in a room (together-core.js) has the same ones.
export const freeScales = () => ({ hirajoshi: TUNINGS.hirajoshi.steps.map(s => 62 + s), kumoi: TUNINGS.kumoi.steps.map(s => 62 + s), bright: SONGS.find(s => s.id === 'hotaru').tuning.strings });
export const FREE = 10;      // blossoms for each stray tap that costs nothing
// Long runs without a miss are celebrated: each time the points multiply, then at every 25.
// How far to the next step of the points: small petals beside the number, 0 to 10. At ×4 all of them are full.
export const stepsOf = (streak, times) => times >= 4 ? 10 : streak % 10;
// A run you can see: how many pale petals drift across at ×1 to ×4. None with less motion, half to save battery or on a slow device.
export const windFor = (times, { calm = false, easy = false } = {}) => calm ? 0 : Math.round([0, 0, 5, 12, 26][Math.min(4, Math.max(1, times))] * (easy ? .5 : 1));
export const runAt = n => n === 10 || n === 20 || n === 30 || n >= 50 && n % 25 === 0;
// Points come from a list that a link can carry: for each blossom whether it was caught and how early or late, how much of its long press was held, and where the wrong taps fell. STEP: taps are rounded to this many seconds, and one letter of a link holds -31 to 31 steps.
export const STEP = .008, MOST = 31;
// A tail (long note, push, pull) is worth 50 points, given in PARTS steps by the share of it that was held. All of them only when it was held to its end, or as good as (FULL); letting go LAST seconds early is the end. A tremolo counts the same way, by how long it sounded (zigzag.js). The other techniques are done or not done: all steps or none. b.part: how many steps, b.held: all of them.
export const PARTS = 5, FULL = .95, LAST = .12, tailOf = b => b.long ?? b.push ?? b.pull, canHold = b => !!(b.long || b.push || b.pull || b.rub || b.roll || b.slide);      // canHold: is there anything beyond the tap that brings points?
// Counts a performance, blossom by blossom in the order of the song, so that the result never depends on which of two taps arrived first. strays: for each wrong tap the number of the blossom it came before. A blossom that is still to come is left out.
export function tally(blossoms, strays, strict) {
  let points = 0, streak = 0, longest = 0, k = 0; const at = [...strays].sort((a, b) => a - b);
  for (let i = 0; i <= blossoms.length; i++) {
    while (k < at.length && at[k] <= i) { k++; if (strict) streak = 0; } const b = blossoms[i]; if (!b || !b.state) continue; if (b.state === 'missed') { streak = 0; points += 50 / PARTS * (b.part ?? 0); continue; }      // a long note that was only taken up later
    const times = 1 + Math.min(3, Math.floor(streak / 10)); points += ((b.state === 'perfect' ? 100 : 50) + 50 / PARTS * (b.part ?? 0)) * times; streak++; longest = Math.max(longest, streak);
  }
  return { points, streak, longest };
}
// The most points a chart can bring: every blossom perfect and held to its end, in one run. A chart with a `worth` has its points multiplied by it (evened in together-core.js). `bonus`: points for playing at the same moment as others (createSame there).
export const mostOf = c => tally(c.blossoms.map(b => ({ state: 'perfect', part: canHold(b) ? PARTS : 0 })), [], false).points;
export class Game {
  constructor(c) { this.c = c; this.V = LEVELS[c.level]; this.perfect = this.good = this.missed = this.pushed = this.rung = this.rubbed = this.rolled = this.slid = this.kept = this.strays = 0; this.next = 0; this.where = []; this.lanes = []; this.sum = null; }      // where, lanes: for each wrong tap the blossom it came before, and its string
  get count() { return this.sum ??= tally(this.c.blossoms, this.where, this.V.strict); }
  get points() { return Math.round(this.count.points * (this.c.worth ?? 1)) + (this.c.bonus ?? 0); } get streak() { return this.count.streak; } get longest() { return this.count.longest; }
  get times() { return 1 + Math.min(3, Math.floor(this.streak / 10)); }
  get total() { return this.c.blossoms.length; }
  get caught() { return this.perfect + this.good; }
  // A tap that catches nothing is a stray. One for every ten blossoms is free, each further one counts like a missed blossom, so tapping everywhere no longer gives a branch in full bloom.
  get free() { return Math.floor(this.total / FREE); }
  get extra() { return Math.max(0, this.strays - this.free); }
  get bloom() { return this.total ? this.caught / (this.total + this.extra) : 0; }
  // Can blossom b be caught at t?
  due(b, t) { const d = (t - b.t) / this.c.speed; return d >= -(b.bell ? Math.max(REACT, this.V.good) : this.V.good) - 1e-9 && d <= this.V.late + 1e-9; }
  // t is song time; windows are in real seconds, so a slower song does not change how exact a tap must be. reach: strings a tap may be off (a fingertip is wider than the space between two strings).
  // bells: false leaves out harmonics, which have their own place on the string; a key on the keyboard plays both.
  tap(lane, t, reach = this.V.reach, bells = true, count = true) {      // count: false leaves a wrong tap to the caller (glide.js)
    const w = Math.max(this.V.good, this.V.late) * this.c.speed; let best = null, far = 1e9; for (let i = this.next; i < this.total && this.c.blossoms[i].t <= t + Math.max(w, REACT * this.c.speed); i++) { const b = this.c.blossoms[i], off = b.rub ? Math.min(Math.abs(b.lane - lane), Math.abs(b.lane + 1 - lane)) : b.roll ? Math.min(...b.roll.strings.map(s => Math.abs(s - lane))) : b.slide ? Math.max(0, Math.abs(b.lane - lane) - 1) : Math.abs(b.lane - lane), d = off + Math.abs(b.t - t) / w * .9; if (!b.state && (bells || !b.bell) && off <= reach && this.due(b, t) && d < far) { best = b; far = d; } }
    return best ? this.take(best, t) : count ? this.miss(t, lane) : null;
  }
  // A wrong tap: it counts where it fell in the song, before the first blossom that comes later.
  miss(t = this.c.blossoms[this.next]?.t ?? 1e9, lane = 0) { this.strays++; let i = this.next; while (i < this.total && this.c.blossoms[i].t <= t) i++; this.where.push(i); this.lanes.push(lane); this.sum = null; return null; }
  forgive(lane) { const i = this.lanes.lastIndexOf(lane); if (i < 0) return; this.strays--; this.where.splice(i, 1); this.lanes.splice(i, 1); this.sum = null; }      // the last wrong tap on this string was none
  // How early or late, in steps of STEP seconds as the player hears them. Perfect and good are judged from the rounded number, the one a link carries.
  take(best, t) { return this.set(best, Math.max(-MOST, Math.min(MOST, Math.round((t - best.t) / (STEP * this.c.speed))))); }
  set(best, off) {
    if (best.bell) this.rung++; best.off = off; best.state = Math.abs(off) * STEP <= this.V.perfect + 1e-9 ? 'perfect' : 'good'; this[best.state]++; this.sum = null; return best;
  }
  // A note that was bent although no tail asked for it is good at best. It counts as caught a little too early or late, so that a link needs no word for it.
  soften(b) { if (b.state !== 'perfect') return; this.perfect--; this.good++; b.state = 'good'; b.off = (b.off < 0 ? -1 : 1) * (Math.floor(this.V.perfect / STEP + 1e-6) + 1); this.sum = null; }
  // The technique was done too: a long note or a push held to its end, the swipe along the string, a zigzag that lasted, or a slide over most of its strings. Extra points, no penalty without it. Returns the points it gave.
  held(b) { if (b.held || !b.state || b.state === 'missed') return 0; const was = this.points; b.held = true; b.part = PARTS; b.grip = null; this[b.rub ? 'rubbed' : b.roll ? 'rolled' : b.slide ? 'slid' : b.long ? 'kept' : 'pushed']++; this.sum = null; return this.points - was; }
  // A tail in the hand. grip: from now on it is held; first: the hand was there in time, so it counts from where the tail starts. loosen: let go, or over; what was held before is added. Returns the points that brings. open: can the tail still be taken up? A long note also when its blossom was missed; a push or pull only bends a string that was plucked.
  reach(b) { const p = tailOf(b), from = p.rise ?? 0; return [from, Math.max(from + .01, p.end - LAST * this.c.speed)]; }
  open(b, t) { if (!tailOf(b) || b.held || !(b.state === 'missed' ? b.long : b.state)) return false; const at = t - b.t; return at > 0 && at < this.reach(b)[1]; }
  grip(b, t, first = false) { const [from, to] = this.reach(b); b.grip = first ? from : Math.max(from, Math.min(to, t - b.t)); }
  loosen(b, t) { if (b.grip == null) return 0; const [from, to] = this.reach(b); b.stay = (b.stay ?? 0) + Math.max(0, Math.min(to, t - b.t) - b.grip); b.grip = null; return this.share(b, b.stay / (to - from)); }
  share(b, x) { if (x >= FULL && b.state !== 'missed') return this.held(b); const n = Math.min(PARTS - 1, Math.round(x * PARTS)); if (b.held || n <= (b.part ?? 0)) return 0; const was = this.points; b.part = n; this.sum = null; return this.points - was; }
  get toHold() { return this.c.blossoms.filter(b => b.long).length; }
  get toRoll() { return this.c.blossoms.filter(b => b.roll).length; }
  get toSlide() { return this.c.blossoms.filter(b => b.slide).length; }
  get toRub() { return this.c.blossoms.filter(b => b.rub).length; }
  get toPush() { return this.c.blossoms.filter(b => b.push || b.pull).length; } get toRing() { return this.c.blossoms.filter(b => b.bell).length; }
  pass(t) { const lost = []; for (const w = this.V.late * this.c.speed; this.next < this.total && this.c.blossoms[this.next].t < t - w; this.next++) { const b = this.c.blossoms[this.next]; if (!b.state) { b.state = 'missed'; this.missed++; lost.push(b); } } if (lost.length) this.sum = null; return lost; }
}

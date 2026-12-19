// Rules of the koto game: songs, which notes the player gets, timing and points. No drawing or sound here, so node can test it.
import { prepare } from './note-events.js';
// Every level uses all 13 strings: string 1 is farthest away, string 13 nearest to the player. reach: how many strings a tap may be off. long: from how many beats on a note is held (a quarter note is one beat, and always a single tap).
export const LEVELS = {
  easy: { name: 'Easy', speed: 0.85, gap: 0.42, most: 1, long: 2, perfect: 0.085, good: 0.2, reach: 1, strict: false, about: 'Tune only, a little slower. The string next to it counts too.' },
  normal: { name: 'Normal', speed: 1, gap: 0.24, most: 2, long: 1.5, perfect: 0.065, good: 0.15, reach: 0, strict: true, more: true, about: 'Two notes at once' },
  full: { name: 'Every note', speed: 1.1, gap: 0.05, most: 3, long: 1.5, perfect: 0.06, good: 0.13, reach: 0, strict: true, more: true, rub: true, about: 'Nothing is left out, and it goes a little faster. Where strings are scraped (散らし爪), you do it' },
};
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, midi = q => NOTE[q[0]] + (q[1] === '#' ? 1 : 0) + 12 * (+q.at(-1) + 1);
// A scrape (散らし爪, chirashizume): one short flick along two strings. busy: seconds in which the hand has nothing else to do.
export const rubNote = (t, s, busy = .3) => ({ t, s, g: .4, low: true, tech: 'rub', busy });
// A song from words like "B4 1" (note, beats; r is a rest; ~G3 4 2 scrapes that string and the next one twice, evenly spread over four beats) a bass line with one or two notes a bar, and `more`, a third voice written like the tune. low marks the bass, which Easy leaves to the koto.
// "B4° 1" is a harmonic: a touch in the middle of the string, and it sounds an octave higher. "*A4 4" is a tremolo of four beats.
function song({ tune, bass, more, bar = 4, pickup = 0, bpm, strings, times = 1, ...rest }) {
  const words = t => t.split(/[,|]/).map(x => x.trim()).filter(Boolean); tune = Array(times).fill(tune).join(','); bass = Array(times).fill(bass).join('|');
  const beat = 60 / bpm, notes = []; let t = 0; const at = (m, low) => low ? strings.indexOf(m) : strings.lastIndexOf(m);
  const sing = (w, low) => {
    const [q, d = 1, k = 1] = w.split(/\s+/); if (q[0] === '*') notes.push({ t: 0.3 + t * beat, s: at(midi(q.slice(1)), false), g: .45, tech: 'tremolo', len: d * beat - .12 }); else if (q[0] === '~') for (let i = 0; i < +k; i++) notes.push(rubNote(0.3 + (t + i * d / k) * beat, at(midi(q.slice(1)), false), d / k * beat * .8)); else if (q !== 'r') notes.push({ t: 0.3 + t * beat, s: at(midi(q.replace('°', '')), false), beats: +d, g: low ? 0.34 : (t - pickup) % bar === 0 ? 0.62 : 0.5, ...(low ? { low } : {}), ...(q.endsWith('°') ? { tech: 'harmonic' } : {}) }); t += +d;
  };
  if (more) { words(more).forEach(w => sing(w, true)); t = 0; } words(tune).forEach(w => sing(w));
  bass.split('|').forEach((b, i) => b.trim().split(/\s+/).forEach((q, k) => { if (q !== '-') notes.push({ t: 0.3 + (pickup + i * bar + k * bar / 2) * beat, s: at(midi(q), true), g: 0.3, low: true }); }));
  if (notes.some(n => n.s < 0)) throw new Error(`${rest.title}: a note has no string`); pushes(notes, strings); return { ...rest, quarter: beat, tuning: { strings }, notes, seconds: 0.3 + t * beat + 1 };
}
// How much of a song is over (0 to 1, in steps of a thousandth) and the time left as it passes for the player, so a slower level has more of it.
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
  song({ id: 'usagi', title: 'Usagi', by: 'Traditional', about: 'A rabbit hops as it looks at the full moon.', bpm: 72, bar: 2, times: 2, strings: [64, 57, 59, 60, 62, 64, 65, 69, 71, 72, 76, 77, 81],
    tune: 'F4,F4 .5,A4 .5,B4 .5,A4 .5,B4 .5,r .5,F4 .5,F4 .5,F4 .5,A4 .5,B4 .5,A4 .5,B4 .5,r .5,A4 .5,B4 .5,C5 .5,C5 .5,B4 .5,A4 .25,A4 .25,F4 .5,E4 .5,A4 .5,F4 .5,E4,F4 .5,E4 .5,D4,E4 2',
    bass: 'A3|B3|A3|B3|A3|A3|A3|D4|B3' }),
  song({ id: 'kagome', title: 'Kagome Kagome', by: 'Traditional', about: 'A circle game: guess who stands behind you.', bpm: 66, bar: 2, strings: [62, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81],
    tune: 'A4,A4 .5,B4 .5,A4 .5,A4 .5,A4 .5,r .5,A4 .5,A4 .25,A4 .25,A4 .5,G4 .25,G4 .25,A4 .5,A4 .25,G4 .25,E4 .5,r .5,A4 .5,G4 .5,A4 .5,G4 .5,A4 .5,A4 .25,G4 .25,E4 .5,r .5,A4 .5,A4 .5,A4 .5,B4 .5,A4 .5,A4 .5,A4 .5,r .5,A4 .5,G4 .25,G4 .25,A4 .5,G4 .25,G4 .25,A4 .5,A4 .25,G4 .25,E4 .5,r .5,A4 .25,A4 .25,A4 .25,A4 .25,A4 .5,B4 .5,A4 .75,G4 .25,A4 .5,r .5',
    bass: 'A3|A3|D4|E4|D4|E4|A3|A3|D4|E4|D4|A3' }),
  song({ id: 'edo', title: 'Edo Lullaby', by: 'Traditional', about: 'An old cradle song from Edo, today Tokyo.', bpm: 70, times: 2, strings: [64, 55, 57, 59, 60, 64, 65, 69, 71, 72, 76, 77, 81],
    tune: 'F4 1.5,F4 .5,F4,E4,r .5,F4 .5,A4,F4,E4,r .5,C4 .5,E4 .5,F4 .5,A4,F4 .5,A4 .5,E4 3,r,A3 1.5,A3 .5,B3,A3 .5,B3 .5,r .5,C4 .5,E4,F4,E4,r .5,A3 .5,B3,C4,A3,B3 3,r',
    bass: 'A3|A3|A3|B3|-|A3|-|-' }),
  song({ id: 'toryanse', title: 'Tōryanse', by: 'Traditional', about: 'A gate game, once heard at many pedestrian crossings.', bpm: 112, strings: [62, 55, 57, 58, 62, 64, 65, 67, 69, 70, 74, 76, 81],
    tune: 'A4 2,A4,G4,A4,A4 .5,G4 .5,E4,~G3 1,A#4,A#4 .5,A#4 .5,D5,A#4 .5,A4 .5,A#4 .5,A4 .5,G4 .5,G4 .5,A4,r,A#4,A#4 1.5,D5 .5,A#4 .5,A4 .5,A#4 .5,A4 .5,G4 .5,G4 .5,A4,~G3 1,F4 1.5,F4 .5,A4,F4 .5,E4 .5,F4 .5,E4 .5,D4 .5,D4 .5,E4,~A3 1,F4 .5,F4,F4 .5,A4 .5,A4 .5,F4 .5,E4 .5,F4 .5,E4 .5,D4 .5,D4 .5,E4,~G3 1,A#4 .5,A#4 .5,A#4 .5,A#4 .5,D5 .5,D5 .5,A#4 .5,A4 .5,A#4 .5,A4 .5,G4 .5,G4 .5,A4 1.5,r .5,F4 .5,F4 .5,F4 .5,F4 .5,F4 .5,A4 .5,F4 .5,E4 .5,F4 .5,E4 .5,D4 .5,D4 .5,E4 2,r .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,G4 .5,A4 .5,A4 .5,A4 .5,G4 .5,D4 .5,D4 .5,E4,r .5,D4 .5,E4 .5,F4 .5,G4 .5,A4 .5,A#4 .5,A4 .5,A#4,D5,E5 .5,D5 .5,A#4,A4,A4 .5,G4 .5,A4 2',
    bass: 'A3 D4|A3 A3|G3 G3|G3 D4|G3 G3|G3 D4|D4 A3|A3 A3|D4 A3|A3 A3|G3 G3|G3 D4|D4 A3|A3 A3|D4 A3|D4 A3|A3 D4|G3 G3|D4 A3' }),
  song({ id: 'zuizui', title: 'Zui Zui Zukkorobashi', by: 'Traditional', about: 'A quick finger game, and the fastest song here.', bpm: 132, bar: 2, strings: [64, 57, 59, 60, 64, 65, 66, 69, 71, 72, 73, 76, 81],
    tune: 'A4 .75,B4 .25,C5 .75,C5 .25,B4 .5,B4 .25,B4 .25,A4 .75,A4 .25,A4 .75,B4 .25,C5 .75,C5 .25,B4,r,A4 .75,A4 .25,F4 .75,E4 .25,A4 .75,A4 .25,B4 .75,B4 .25,E4,C5,B4,A4 .75,A4 .25,B4 1.5,A4 .5,B4 .75,A4 .25,F#4 .75,F#4 .25,F#4,r,B4 .5,B4 .5,B4 .5,B4 .5,B4 .5,B4 .5,C#5 .5,C#5 .5,B4 .5,B4 .5,A4 .5,A4 .5,B4,r,B4 .75,A4 .25,B4 .75,A4 .25,B4,r,A4 .75,B4 .25,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .75,B4 .25,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,B4 .5,C5 .5,C5 .5,B4,C5 .5,B4 .5,A4 2,B4 .5,r 1.5,r .5,B4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,B4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,A4 .5,B4 1.5,A4 .5,B4,r',
    bass: 'A3|E4|A3|E4|A3|A3|A3|E4|E4|B3|B3|E4|E4|E4|E4|E4|E4|A3|A3|A3|A3|A3|E4|A3|E4|E4|A3|A3|A3|E4|E4' }),
  song({ id: 'furusato', title: 'Furusato', by: 'Teiichi Okano, 1914', about: 'Homesick for the hills and rivers of childhood.', bpm: 84, bar: 3, strings: [62, 55, 57, 59, 62, 66, 67, 69, 71, 72, 74, 76, 79],
    tune: 'G4,G4,G4,A4 1.5,B4 .5,A4,B4,B4,C5,D5 2,r,C5,D5,E5,B4 1.5,C5 .5,B4,A4,A4,F#4,G4 2,r,A4 .5,G4 .5,A4,D4,G4 .5,A4 .5,B4,B4,C5 .5,B4 .5,C5 1.5,E5 .5,D5 .5,C5 .5,B4,r,D5,D5,D5,G4 1.5,A4 .5,B4,C5,C5,A4,G4 2,r',
    bass: 'G3|D4|G3|G3|A3|G3|D4|G3|D4|G3|A3|G3|B3|G3|D4|G3' }),
  song({ id: 'hotaru', title: 'Hotaru no Hikari', by: 'Auld Lang Syne', about: 'In Japan it is sung at graduations and played when shops close.', bpm: 88, pickup: 1, strings: [62, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81],
    tune: 'D4|G4 1.5,G4 .5,G4,B4|A4 1.5,G4 .5,A4,B4|G4 1.5,G4 .5,B4,D5|E5 3,E5|D5 1.5,B4 .5,B4,G4|A4 1.5,G4 .5,A4,B4|G4 1.5,E4 .5,E4,D4|G4 3,E5|D5 1.5,B4 .5,B4,G4|A4 1.5,G4 .5,A4,E5|D5 1.5,B4 .5,B4,D5|E5 3,G5|D5 1.5,B4 .5,B4,G4|A4 1.5,G4 .5,A4,B4|G4 1.5,E4 .5,E4,D4|G4 3', bass: 'G3 D4|A3 D4|G3 D4|G3 G3|G3 D4|A3 D4|G3 G3|G3 D4|G3 D4|A3 D4|G3 D4|G3 G3|G3 D4|A3 D4|G3 G3|G3 D4' }),
  // Notations in Japanese Wikipedia (蟲のこゑ, 鉄道唱歌, ソーラン節), read 2026-12-19. The bells in the rests, the rubbing and the bass lines are ours. Mushi no Koe: school songbook of 1910, no author named. Tetsudō Shōka: Ōno Umewaka, died 1920.
  song({ id: 'mushi', title: 'Mushi no Koe', by: 'School song, 1910', about: 'Crickets sing on an autumn night. Their voices are bells: harmonics.', bpm: 88, times: 2, strings: [60, 55, 57, 60, 62, 64, 67, 69, 71, 72, 74, 76, 79],
    tune: `${MUSHI}${CHIN}${MUSHI}${CHIN}G4,E4 .5,A4 .5,G4 .5,G4 .5,E4 .5,E4 .5|C5 .5,C5 .5,B4 .5,A4 .5,G4,C5° .5,E5° .5|C5,B4 .5,A4 .5,G4 .5,G4 .5,E4|A4 .5,A4 .5,G4 .5,G4 .5,C4,E5° .5,C5° .5`, bass: 'C4 G3|A3 C4|-|C4 G3|A3 C4|-|C4 A3|A3 G3|A3 G3|G3 C4' }),
  song({ id: 'tetsudo', title: 'Tetsudō Shōka', rub: true, by: 'Umewaka Ōno, 1900', about: 'The railway song. You are the steam engine: scrape the strings.', bpm: 100, bar: 2, times: 2, strings: [62, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81],
    tune: '~G3 4 4|G4 .75,G4 .25,G4 .75,A4 .25|B4 .75,B4 .25,B4 .75,A4 .25|G4 .75,G4 .25,G4 .75,E4 .25|D4 1.5,r .5|E4 .75,E4 .25,D4 .75,E4 .25|G4 .75,G4 .25,B4 .75,B4 .25|A4 .75,A4 .25,G4 .75,A4 .25|B4 1.5,r .5|~G3 4 4|D5 .75,D5 .25,D5 .75,D5 .25|D5 .75,D5 .25,E5 .75,D5 .25|B4 .75,G4 .25,A4 .75,B4 .25|A4 1.5,r .5|G4 .75,A4 .25,B4 .75,B4 .25|A4 .75,A4 .25,D5 .75,D5 .25|B4 .75,B4 .25,A4 .75,A4 .25|G4 1.5,r .5',
    bass: '-|-|G3 D4|G3 D4|G3 D4|D4 G3|G3 D4|G3 D4|D4 A3|G3 D4|-|-|G3 D4|G3 D4|G3 D4|D4 A3|G3 D4|A3 D4|G3 D4|G3' }),
  song({ id: 'soran', title: 'Sōran Bushi', rub: true, by: 'Traditional, Hokkaidō', about: 'Herring fishers haul in the net. Each scrape is a pull on the rope, each tremolo a shout.', bpm: 104, bar: 2, strings: [60, 55, 57, 60, 62, 64, 67, 69, 71, 72, 74, 76, 79],
    tune: '~G3 4 2|G4,A4 .5,C5 .5|E5,D5 .5,C5 .5|E5,D5 .5,C5 .5|D5,C5 .5,G4 .5|A4,C5 .5,G4 .5|*A4 4|~G3 4 2|r .5,D5 .5,E5 .5,E5 .5|D5 .5,E5 .5,E5 .5,E5 .5|D5 .5,E5 .5,E5 .5,E5 .5|D5 .5,D5 .5,C5 .5,A4 .5|r .5,E4 .5,G4 .5,E4 .5|G4 .5,A4 .5,D5 .5,C5 1.5|D5 .5,E5 .5|C5 .5,D5 .25,C5 .25,A4 .5,G4 .5|~G3 4 2|A4,G4 .5,G4 .5|A4 .5,C5 .5,E5|E5 1.5,G5 .5|D5 .5,C5,G4 .5|*A4 4|~G3 4 2|A4 .5,A4 .5,A4 .75,A4 .25|A4 .5,A4 .5,*A4 4',
    bass: '-|-|C4 G3|A3 E4|A3 E4|G3 C4|A3 E4|A3 A3|A3 A3|-|-|A3 E4|A3 E4|A3 E4|D4 A3|A3 E4|G3 A3|A3 E4|D4 G3|-|-|A3 E4|A3 E4|A3 E4|G3 C4|A3 A3|A3 A3|-|-|A3 E4|A3 A3' }),
  // The tune of the first print of 1901, with its E sharp and its short notes: 中学唱歌, page 75, seen at ne.jp/asahi/sayuri/home/doyobook/doyo00taki.htm on 2026-12-19. Taki died in 1903. Everything around the tune is ours: the moon rises, a plain verse, wind in the empty castle (rubbing), a verse with running notes and bells, and the moon sets.
  song({ id: 'kojo', title: 'Kōjō no Tsuki', by: 'Rentarō Taki, 1901', about: 'The moon over a ruined castle. The old tune, with our koto part around it.', bpm: 66, strings: [59, 54, 55, 59, 61, 62, 64, 65, 66, 67, 71, 73, 74],
    tune: `B3 .5,D4 .5,F#4 .5,B4 .5,D5 2|G4 .5,F4 .5,F#4 3|${CASTLE}|r 4|D5 .5,C#5 .5,B4 .5,G4 .5,F#4 .5,F4 .5,F#4|${CASTLE}|B4 .5,F#4 .5,D4 .5,C#4 .5,B3 2|B3 .25,F#4 .25,B4 .25,D5 3.25`,
    more: [
      'r 3,B4 .5,F#4 .5|r 2,B4° .5,F#4° .5,r 1',
      'r 3.5,F#4 .5|r 2.5,C#4 .5,E4 .5,C#4 .5|r 3.5,D4 .5|r 2.5,D4 .5,F#4 .5,B4 .5|r 3.5,D4 .5|r 2.5,C#4 .5,E4 .5,C#4 .5|r 3.5,F#4 .5|r 2.5,F#4° .5,B4° .5,D5° .5',
      '~G3 4 2|r 3.5,C#4 .5',
      `${RUN}|r .25,B3 .5,D4 .5,C#4 .5,C#4 .5,C#4 .25,E4 .25,C#4 .25,F#4° .5,C#5° .5|${RUN}|r .25,B3 .5,C#4 .5,D4 .25,r .75,D4 .25,F#4 .25,B4 .25,D5 .25,B4 .25,F#4 .25,D4 .25|r .25,F#4 .5,B4 .5,F#4 .5,D4 .5,B4 .25,D5 .25,r .5,C#4 .25,D4 .25,C#4 .25|r .25,B4 .5,B4 .5,B4 .25,D5 .25,r .5,C#4 .25,E4 .25,C#4 .25,F#4° .5,C#5° .5|${RUN}|r .25,B3 .5,C#4 .5,D4 .25,r .75,D4 .25,F#4 .25,B4 .25,D5 .5,r .5`,
      'r 2.5,F#4 .5,B4° .5,D5° .5|r 2,B4° 2',
    ].join('|'),
    bass: 'B3 F#3|G3 F#3|B3 F#3|G3 F#3|B3 F#3|G3 B3|B3 G3|G3 F#3|B3 F#3|G3 B3|-|G3 F#3|B3 F#3|G3 F#3|B3 F#3|G3 B3|B3 G3|G3 F#3|B3 F#3|G3 B3|G3 F#3|B3 -' }),
  song({ id: 'ode', title: 'Ode to Joy', by: 'Beethoven, 1824', about: 'Not Japanese, though choirs in Japan sing it every December.', bpm: 104, strings: [62, 55, 57, 59, 62, 66, 67, 69, 71, 72, 74, 76, 79],
    tune: `${ODE}B4 1.5,A4 .5,A4 2|${ODE}${END}A4,A4,B4,G4|A4,B4 .5,C5 .5,B4,G4|A4,B4 .5,C5 .5,B4,A4|G4,A4,D4 2|${ODE}${END}`, bass: 'G3|D4|G3|A3|G3|D4|G3|A3 G3|D4|D4|D4|A3|G3|D4|G3|A3 G3' }),
];
// Sakura comes from the demo's own arrangement and opens the list; the short version stops where the sung melody ends.
export function addSakura(p) {
  const quarter = 60 / 66, times = [...new Set(p.notes.map(n => n.t))].sort((a, b) => a - b); for (const n of p.notes) n.beats = Math.round(((times[times.indexOf(n.t) + 1] ?? n.t + 4 * quarter) - n.t) / quarter * 2) / 2; p.quarter = quarter;      // the arrangement only says when notes start
  const end = p.notes.find(n => n.t > 20 && n.tech === 'harmonic').t, copy = f => p.notes.filter(f).map(n => ({ ...n })), ode = SONGS.findIndex(s => s.id === 'ode');
  SONGS.splice(ode, 0, { ...p, id: 'sakura-long', title: 'Sakura, long', by: 'Traditional, arranged for this page', about: 'Two minutes, with chords and bell-like notes.', notes: copy(() => true) });
  SONGS.unshift({ ...p, id: 'sakura', title: 'Sakura', by: 'Traditional', about: 'The cherry blossom song. The koto bends some notes by itself.', notes: copy(n => n.t < end), seconds: end - 0.5 });
}
// A note the player pushes: the string, how many half tones, when the push starts and how long to hold, in seconds of song time after the pluck.
export const rubOf = n => n.tech === 'rub' ? { s: n.s, end: .3 } : null;      // end: how long its blossom is. The scrape itself is over in a tenth of a second
export const rollOf = n => n.tech === 'tremolo' ? { s: n.s, end: n.len, need: Math.min(.6 * n.len, 1.6) } : null;      // how long it lasts, and how long the player has to keep the zigzag going
export const pushOf = n => { if (n.tech !== 'push' || n.start) return null; const up = Math.max(...n.curve.map(q => q[1])); return up > 0 ? { s: n.s, up, rise: n.curve.filter(q => q[1] === 0 && q[0] < n.curve.find(q => q[1] >= up * .9)[0]).at(-1)?.[0] ?? 0, end: Math.min(n.curve.filter(q => q[1] > 0).at(-1)[0], n.next - n.t - .1) } : null; };
// A long note: the string, and how long the finger stays down, in seconds of song time. `until`: when the hand is needed elsewhere.
const longOf = (n, quarter, until) => ({ s: n.s, end: Math.min(n.t + n.beats * quarter, n.next ?? 1e9, until) - n.t - .12 });
// Splits a song into blossoms the player catches and notes the koto plays by itself.
// one: for playing with one hand. Never two blossoms at once, and nothing else to catch while a string is held; the koto plays the rest. Only here a long press pushes the string (押). Otherwise the koto pushes by itself, and a long press is a long note.
export function chart(p, level, one = false, rubbing = LEVELS[level].rub || p.rub && LEVELS[level].more, bells = LEVELS[level].more, rolls = LEVELS[level].more) {      // rubbing, bells: the player rubs the strings (from Normal on in songs made for it) and plays the harmonics and tremolos (from Normal on), otherwise the koto does
  const V = LEVELS[level], q = prepare({ ...p, notes: p.notes.map(n => ({ ...n })) }), groups = [], auto = [], mine = [], rubs = q.notes.filter(n => n.tech === 'rub'), trems = q.notes.filter(n => n.tech === 'tremolo'); let last = -9;
  if (rubbing) mine.push(...rubs.map(n => ({ t: n.t, lane: n.s, notes: [n], state: '', push: null, rub: rubOf(n) }))); else auto.push(...rubs);
  if (rolls) mine.push(...trems.map(n => ({ t: n.t, lane: n.s, notes: [n], state: '', push: null, roll: rollOf(n) }))); else auto.push(...trems);
  const full = [...(rubbing ? rubs.map(n => [n.t, Math.max(.3, n.busy)]) : []), ...(rolls ? trems.map(n => [n.t, n.len]) : [])], busy = t => full.some(([a, d]) => t > a - V.gap * V.speed && t < a + d + .05);      // one hand cannot pluck while it scrapes or rolls
  for (const n of q.notes) { if (n.tech === 'rub' || n.tech === 'tremolo') continue; if (n.tech === 'harmonic' && !bells) { auto.push(n); continue; } const g = groups.at(-1); if (g && n.t - g.t < 0.03) g.notes.push(n); else groups.push({ t: n.t, notes: [n] }); }
  const key = n => q.tuning.strings[n.s];
  for (const g of groups) {
    g.notes.sort((a, b) => key(b) - key(a)); const tune = g.notes.filter(n => !n.low); if (busy(g.t) || g.t - last < V.gap * V.speed || (V.most === 1 && !tune.length)) { auto.push(...g.notes); continue; }
    last = g.t; const take = one && g.notes.length ? [tune[0] ?? g.notes[0]] : V.most === 1 ? [tune[0]] : V.most === 2 && g.notes.length > 2 ? [g.notes[0], g.notes.at(-1)] : g.notes.slice(0, V.most); auto.push(...g.notes.filter(n => !take.includes(n))); mine.push(...take.map(n => ({ t: g.t, lane: n.s, notes: [n], state: '', push: one ? pushOf(n) : null, bell: n.tech === 'harmonic' })));
  }
  const blossoms = []; for (const m of mine) { const b = blossoms.find(x => x.t === m.t && x.lane === m.lane); if (b) { b.notes.push(...m.notes); b.push ??= m.push; b.bell ||= m.bell; } else blossoms.push(m); }
  if (one) for (const b of blossoms.filter(b => b.push)) { const during = blossoms.filter(x => x.t > b.t && x.t < b.t + b.push.end); if (during.some(x => x.notes.some(n => !n.low))) b.push = null; else for (const x of during) { auto.push(...x.notes); blossoms.splice(blossoms.indexOf(x), 1); } } if (one) auto.sort((a, b) => a.t - b.t);
  // Long notes: one tail at a time, on the tune. It ends before the next note of the tune and before anything else the same hand has to do. With more than two low notes meanwhile it is a tap.
  if (!one) for (const b of blossoms) { const n = b.notes[0]; if (b.rub || b.roll || b.bell || n.low || n.tech !== 'plain' || !(n.beats >= V.long) || blossoms.some(x => x.long && x.t === b.t)) continue; const L = longOf(n, p.quarter ?? 1, Math.min(...blossoms.filter(x => x.t > b.t + .03 && (x.rub || x.roll || x.bell || !x.notes[0].low)).map(x => x.t))); if (L.end / V.speed >= .6 && blossoms.filter(x => x.t > b.t + .03 && x.t < b.t + L.end).length <= 2) b.long = L; }
  return { ...q, level, speed: V.speed, blossoms: blossoms.sort((a, b) => a.t - b.t || a.lane - b.lane), auto };
}
export const FREE = 10;      // blossoms for each stray tap that costs nothing
// Long runs without a miss are celebrated: each time the points multiply, then at every 25.
export const runAt = n => n === 10 || n === 20 || n === 30 || n >= 50 && n % 25 === 0;
export class Game {
  constructor(c) { this.c = c; this.V = LEVELS[c.level]; this.points = this.streak = this.longest = this.perfect = this.good = this.missed = this.pushed = this.rung = this.rubbed = this.rolled = this.kept = this.strays = 0; this.next = 0; }
  get times() { return 1 + Math.min(3, Math.floor(this.streak / 10)); }
  get total() { return this.c.blossoms.length; }
  get caught() { return this.perfect + this.good; }
  // A tap that catches nothing is a stray. One for every ten blossoms is free, each further one counts like a missed blossom, so tapping everywhere no longer gives a branch in full bloom.
  get free() { return Math.floor(this.total / FREE); }
  get extra() { return Math.max(0, this.strays - this.free); }
  get bloom() { return this.total ? this.caught / (this.total + this.extra) : 0; }
  // t is song time; windows are in real seconds, so a slower song does not change how exact a tap must be. reach: strings a tap may be off (a fingertip is wider than the space between two strings).
  // bells: false leaves out harmonics, which have their own place on the string; a key on the keyboard plays both.
  tap(lane, t, reach = this.V.reach, bells = true) {
    const w = this.V.good * this.c.speed; let best = null, far = 1e9; for (let i = this.next; i < this.total && this.c.blossoms[i].t <= t + w; i++) { const b = this.c.blossoms[i], off = b.rub ? Math.min(Math.abs(b.lane - lane), Math.abs(b.lane + 1 - lane)) : Math.abs(b.lane - lane), d = off + Math.abs(b.t - t) / w * .9; if (!b.state && (bells || !b.bell) && off <= reach && Math.abs(b.t - t) <= w && d < far) { best = b; far = d; } }
    return best ? this.take(best, t) : this.miss();
  }
  miss() { this.strays++; if (this.V.strict) this.streak = 0; return null; }
  take(best, t) {
    if (best.bell) this.rung++; const exact = Math.abs(best.t - t) <= this.V.perfect * this.c.speed; best.state = exact ? 'perfect' : 'good'; this[best.state]++; this.points += (exact ? 100 : 50) * this.times; this.streak++; this.longest = Math.max(this.longest, this.streak); return best;
  }
  // The technique was done too: a long note or a push held to its end, the swipe along the string, or a zigzag that lasted. Extra points, no penalty without it.
  held(b) { if (b.held) return 0; b.held = true; this[b.rub ? 'rubbed' : b.roll ? 'rolled' : b.long ? 'kept' : 'pushed']++; const p = 50 * this.times; this.points += p; return p; }
  get toHold() { return this.c.blossoms.filter(b => b.long).length; }
  get toRoll() { return this.c.blossoms.filter(b => b.roll).length; }
  get toRub() { return this.c.blossoms.filter(b => b.rub).length; }
  get toPush() { return this.c.blossoms.filter(b => b.push).length; } get toRing() { return this.c.blossoms.filter(b => b.bell).length; }
  pass(t) { const lost = []; for (const w = this.V.good * this.c.speed; this.next < this.total && this.c.blossoms[this.next].t < t - w; this.next++) { const b = this.c.blossoms[this.next]; if (!b.state) { b.state = 'missed'; this.missed++; this.streak = 0; lost.push(b); } } return lost; }
}

// The koto school, a trial: a path of its own beside Round 1 and the map, with a small piece for each technique. It is open from the start, gives no petals and counts for nothing else.
// The order and the method follow a series of free video lessons, "Teach me, Kotomen!" by Yoshiaki Okawa (2022): one technique, one little piece written for it, slowly together, then in time. The pieces here are our own. No note, tuning or rhythm is taken from the ones in the videos, which are protected; each stop links to its lesson instead.
// All pieces stand in Hirajoshi, the scale of Sakura, so nothing is tuned in between. A second koto plays along (partner in duets.js). Loaded when somebody opens the school (play.js). Its words are only here and only in English, until the trial is over.
import { SONGS, TUNE } from './game-core.js'; import { SCALES } from './scales.js'; import { SONG_SCENE } from './looks.js'; import { EN } from './texts.js'; import { prepare } from './note-events.js';
export const HIRA = [62, 55, 57, 58, 62, 63, 67, 69, 70, 74, 75, 79, 81], LOW = [50, 55, 57, 58, 62, 63, 67, 69, 70, 74, 75, 79, 81];      // string 1 of the second koto is an octave lower
// ---- how a piece is written ----
// Bars are separated by |, notes by commas: "7 1" is string 7 for one beat, "r 1" a rest, "7+2 2" two strings at once, the tune first.
// "9<2 2" press first (押し手): the string is already pressed up by two half tones when it is plucked, and stays so for two beats. "9>2@1 3" pluck, then press (後押し), one beat after the pluck. "*10 3" a tremolo of three beats, "*9+7 2" one on two strings.
export function read(text, { beat, bar = 4, second = false, name = '' }) {
  const notes = []; let t = 0;
  text.split('|').forEach((b, i) => {
    const from = t; for (const w of b.split(',').map(x => x.trim()).filter(Boolean)) {
      const [q, d] = w.split(/\s+/), len = +d, at = .3 + t * beat; if (!(len > 0)) throw new Error(`${name}: "${w}" has no length`); t += len; if (q === 'r') continue;
      if (q[0] === '*') { const on = q.slice(1).split('+').map(x => +x - 1); notes.push({ t: at, s: Math.max(...on), g: .45, tech: 'tremolo', len: len * beat - .12, beats: len, ...(on.length > 1 ? { strings: on } : {}) }); continue; }
      q.split('+').forEach((x, k) => {
        const m = /^(\d+)(?:<(\d)|>(\d)@([\d.]+))?$/.exec(x); if (!m || +m[1] < 1 || +m[1] > 13) throw new Error(`${name}: cannot read "${w}"`);
        const n = { t: at, s: m[1] - 1, beats: len, g: second ? .26 : k ? .42 : t - len === from ? .56 : .5, ...(k && !second ? { low: true } : {}) }, end = len * beat - .1;
        if (m[2]) Object.assign(n, { tech: 'pushed', start: +m[2], press: end }); if (m[3]) { const rise = m[4] * beat; Object.assign(n, { tech: 'push', curve: [[0, 0], [rise - .06, 0], [rise, m[3] * .75], [rise + .05, +m[3]], [end, +m[3]]] }); } notes.push(n);
      });
    }
    if (Math.abs(t - from - bar) > 1e-9) throw new Error(`${name}: bar ${i + 1} has ${t - from} beats, not ${bar}`);
  });
  return { notes, beats: t };
}
// ---- the stops ----
// lesson: its number in the series, video: its address there. level: the one it is played at; a piece has only this one. one: the player, two: the second koto.
const VIDEO = 'https://www.youtube.com/watch?v=';
export const STOPS = [
  { id: 'school-1', title: 'Down and up again', lesson: 2, video: 'CuP0efxUlDU', level: 'easy', bpm: 76, about: 'Every string once, from the nearest to the farthest and back. Let each note ring.',
    one: '13 1,12 1,11 1,10 1|9 1,8 1,7 2|8 1,7 1,6 1,5 1|4 1,3 1,2 2|2 1,3 1,4 1,5 1|6 1,7 1,8 2|9 1,10 1,11 1,12 1|10 1,8 1,7 2',
    two: '5 1,8 1,7 1,8 1|4 1,7 1,9 1,7 1|3 1,5 1,7 1,5 1|1 1,2 1,5 1,2 1|1 1,2 1,5 1,2 1|2 1,4 1,7 1,4 1|4 1,7 1,9 1,7 1|1 1,3 1,2 2' },
  { id: 'school-2', title: 'Two hands', lesson: 3, video: 'wc1WikyJv_A', level: 'normal', bpm: 72, about: 'A low string and a high one at the same moment. On a real koto the left middle finger plucks the low one.',
    one: '7+2 2,8 1,9 1|10+5 3,9 1|8+3 2,7 1,8 1|9+4 4|9+6 2,10 1,11 1|12+7 3,10 1|9+4 1,8+3 1,7+2 2|7+2 4',
    two: 'r 1,5 1,7 1,5 1|r 1,8 1,10 1,7 1|r 1,5 1,8 1,5 1|r 1,7 1,9 1,7 1|r 1,7 1,9 1,7 1|r 1,9 1,10 1,9 1|r 2,5 1,4 1|2 1,5 1,7 2' },
  { id: 'school-3', title: 'Three picks', lesson: 4, video: 'CjXu-znQSPQ', level: 'normal', bpm: 84, about: 'Pairs in quick succession. On a real koto thumb, index and middle finger share them.',
    one: '7 1,10+5 1,8 1,10+5 1|9 1,11+6 1,10 2|12+7 1,11 1,10+5 1,9 1|8+3 3,r 1|7 1,10+5 1,8 1,10+5 1|9 1,12+7 1,11+6 2|10+5 1,9+4 1,8+3 1,8 1|7+2 4',
    two: '2 1,r 1,3 1,r 1|4 1,r 1,1 1,5 1|2 1,r 1,1 1,r 1|3 1,5 1,8 1,5 1|2 1,r 1,3 1,r 1|4 1,r 1,6 1,4 1|1 1,2 1,3 1,1 1|2 1,5 1,7 2' },
  { id: 'school-4', title: 'Press, then pluck', lesson: 5, video: 'Tyd89C1-5Hg', level: 'normal', bpm: 66, about: 'The left hand is there first, so the note is high from its first moment. That is how a koto plays notes that have no string of their own.',
    one: '7 1,8 1,9<2 2|8 1,7 1,8 2|7 1,8 1,9<2 2|10 4|12 1,10 1,11<2 2|10 1,9 1,8 2|7 1,5 1,6<2 2|7 4',
    two: '2 1,3 1,5 1,3 1|1 1,3 1,5 1,3 1|2 1,3 1,5 1,3 1|1 1,3 1,5 1,8 1|4 1,5 1,9 1,5 1|1 1,5 1,3 1,1 1|2 1,4 1,1 1,4 1|2 1,5 1,7 2' },
  { id: 'school-5', title: 'Pluck, then press', lesson: 5, video: 'Tyd89C1-5Hg', level: 'normal', bpm: 66, about: 'The note starts low and rises: first a whole beat after the pluck, later right after it.',
    one: '7 1,8 1,9>2@1 2|10 2,9 1,8 1|11>2@1 2,10 2|9 1,8 1,7 2|6>2@.4 2,7 2|8 1,7 1,9>2@.4 2|10 1,9 1,8 2|7 4',
    two: '2 1,3 1,5 1,3 1|1 1,5 1,4 1,3 1|4 1,5 1,9 1,5 1|1 1,3 1,2 2|4 1,5 1,2 1,5 1|3 1,5 1,2 1,3 1|1 1,5 1,3 2|2 1,5 1,7 2' },
  { id: 'school-6', title: 'Three ways to press', lesson: 5, video: 'Tyd89C1-5Hg', level: 'normal', bpm: 66, about: 'All of them in one piece: before the pluck, right after it, and a beat later. The golden bar shows when.',
    one: '7 1,8 1,9<2 2|10 2,9 1,8 1|9>2@.4 2,10 2|12 1,11 1,10 2|11>2@1 3,10 1|9 1,8 1,7 2|6<2 2,7 2|8 1,9<2 2,8 1|10 1,11>2@.4 2,10 1|9>2@1 2,8 2|7 1,6<2 2,5 1|7 4',
    two: '2 1,3 1,5 1,3 1|1 1,5 1,4 1,3 1|2 1,5 1,1 1,5 1|4 1,7 1,1 1,5 1|4 1,5 1,9 1,5 1|1 1,3 1,2 2|1 1,4 1,2 1,5 1|3 1,2 1,5 1,3 1|1 1,4 1,5 1,4 1|2 1,5 1,3 2|2 1,1 1,4 1,1 1|2 1,5 1,7 2' },
  { id: 'school-7', title: 'A long breath', lesson: 7, video: 'obF91hwo17g', level: 'normal', bpm: 72, about: 'A koto note fades. A tremolo carries it on: many small strokes on one string.',
    one: '7 1,8 1,9 1,10 1|*10 3,9 1|8 1,9 1,10 1,12 1|*12 3,11 1|10 1,9 1,8 1,7 1|*8 4|7 1,5 1,6 1,7 1|*7 4',
    two: '2 1,5 1,4 1,5 1|1 1,3 1,5 1,4 1|3 1,5 1,1 1,4 1|2 1,4 1,5 1,6 1|1 1,2 1,3 1,2 1|1 1,3 1,5 1,3 1|2 1,1 1,4 1,2 1|2 1,4 1,5 1,2 1' },
  { id: 'school-8', title: 'Two at once', lesson: 8, video: '1cEmpwb6Bls', level: 'full', bpm: 66, about: 'Two strings tremble together, one finger on each. This is hard on a real koto too.',
    one: '*9+7 2,*10+8 2|10 1,9 1,8 2|*12+10 4|11 1,10 1,9 2|*10+8 2,*9+7 2|8 1,7 1,6 1,5 1|*7+5 4|7+2 4',
    two: '2 1,4 1,1 1,3 1|1 1,2 1,3 1,5 1|4 1,5 1,7 1,5 1|6 1,4 1,2 1,4 1|1 1,3 1,2 1,4 1|1 1,2 1,4 1,2 1|2 1,4 1,5 1,4 1|2 1,5 1,7 2' },
  // The tune is by Rentaro Taki (1901; he died in 1903). Hirajoshi lacks four of its notes: E and F lie above string 6 and 11, G sharp above string 7. So here the player presses for them, as koto players do.
  { id: 'school-9', title: 'Kōjō no Tsuki, pressed', lesson: 0, level: 'normal', bpm: 54, by: 'Rentarō Taki, 1901', about: 'The tune of the castle ruin without tuning the koto anew: the left hand makes the notes that are missing. On the same string it may stay down.',
    one: '8 .5,8 .5,10 .5,11<1 .5,11<2 .5,11<1 .5,10 1|9 .5,9 .5,8 .5,7<1 .5,8 2|8 .5,8 .5,10 .5,11<1 .5,11<2 .5,11<1 .5,10 1|9 .5,7 .5,8 .75,8 .25,5 2|6<2 .5,6<2 .5,6<1 .5,5 .5,9 .75,9 .25,8 1|7 .5,8 .5,9 .75,9 .25,8 2|8 .5,8 .5,10 .5,11<1 .5,11<2 .5,11<1 .5,10 1|9 .5,7 .5,8 .75,8 .25,5 2',
    two: '1 1,5 1,3 1,5 1|4 1,2 1,3 1,5 1|1 1,5 1,3 1,5 1|2 1,3 1,1 1,3 1|1 1,3 1,2 1,3 1|2 1,4 1,3 1,1 1|1 1,5 1,3 1,5 1|2 1,3 1,1 2' },
];
// The path as "Your paths" shows it, like a region. at: the level of each piece. link: where to see it on a real koto.
export const SCHOOL = { id: 'school', scene: 'sakura', sign: 'kansai', songs: STOPS.map(S => S.id), at: Object.fromEntries(STOPS.map(S => [S.id, S.level])), link: id => { const S = STOPS.find(q => q.id === id); return S?.video ? [`${VIDEO}${S.video}`, `See it on a real koto: lesson ${S.lesson}`] : null; } };
export const nextLesson = (passed, id) => { const i = SCHOOL.songs.indexOf(id), n = SCHOOL.songs[i + 1]; return n ? { song: n, level: SCHOOL.at[n] } : null; };
export function pieces() {
  return STOPS.map(S => {
    const beat = 60 / S.bpm, one = read(S.one, { beat, name: `${S.title}, koto 1` }), two = read(S.two, { beat, second: true, name: `${S.title}, koto 2` }); if (one.beats !== two.beats) throw new Error(`${S.title}: the two kotos have ${one.beats} and ${two.beats} beats`);
    // played: written in even time, for both kotos; expressed: no timing or loudness is added
    return { id: S.id, title: S.title, quarter: beat, tuning: { strings: [...HIRA] }, notes: one.notes, seconds: .3 + one.beats * beat + 1.2, late: true, school: true, expressed: true, played: true, second: prepare({ tuning: { strings: [...LOW] }, notes: two.notes }) };
  });
}
let there = false;
// Puts the pieces into the game, once. They stand on no path of the map, so all of them are open (isOpen in progress.js).
export function enter() {
  if (there) return SCHOOL; there = true;
  for (const [i, p] of pieces().entries()) { const S = STOPS[i]; SONGS.push(p); TUNE[p.id] = [0, .3 + 8 * p.quarter - .05]; SCALES.hira.songs.push(p.id); SONG_SCENE[p.id] = S.id === 'school-9' ? 'castle' : 'sakura'; Object.assign(EN, { [`song.${p.id}.title`]: S.title, [`song.${p.id}.by`]: S.by ?? 'Koto school', [`song.${p.id}.about`]: S.about }); }
  Object.assign(EN, { 'region.school': 'Koto school', 'region.school.about': 'A trial: one small piece for each technique. The order follows the free video lessons “Teach me, Kotomen!” by Yoshiaki Ōkawa. The pieces are our own.' }); return SCHOOL;
}

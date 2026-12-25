// The rounds with a teacher (the game plan, section 3): who plays what on the second koto, a song that goes twice, help for a player who got lost, a taste of the showcase of the round, and the question about music after the tutorial. Which songs are in the round and when they open: progress.js.
// Loaded with the other files a song needs (play.js), before the first one starts.
import { chart, TUNE } from './game-core.js'; import { ROUND, WAYS, played, through, stopOf } from './progress.js'; import { t as tr } from './texts.js';
// The small tunes with a teacher, on Easy. Sakura is played alone. The pieces for two kotos (duets.js) have a second part of their own; the teacher plays that one.
// In Round 2 every stop has one, on the level it is played at there.
export const TAUGHT = ['kagome', 'tetsudo', 'usagi', 'edo', 'wheel', 'sakura-duo'], taught = (song, level) => level === 'easy' && TAUGHT.includes(song) || stopOf(song, level) >= 0;
// What the teacher plays. tune: the player's part along with them, with the quick notes that Easy leaves out. voice: the second part, `teacher` of the song ({ tuning: { strings }, notes }, as `second` in duets.js), or, while it has none, the notes that the koto plays by itself in this song. The voice is written for Easy and has the notes the koto plays there (`song`); on a harder level the player has some of them, so there it is what was written for it and the notes that are left.
// The player's koto then plays nothing by itself. What the player catches is the same either way, so points, petals and links are those of the song as it always was. The notes are copies, because dynamics.js gives each its loudness.
export function withTeacher(c, p, part = 'voice') {
  if (p.second && part === 'voice') return c;
  const copy = n => ({ ...n }), own = c.blossoms.flatMap(b => b.notes), second = part === 'tune' ? { tuning: c.tuning, notes: [...own, ...c.auto.filter(n => !n.low)].map(copy).sort((a, b) => a.t - b.t) } : p.teacher ? { tuning: p.teacher.tuning, notes: (c.level === 'easy' ? p.teacher.notes : [...p.teacher.notes.filter(n => !n.song), ...c.auto].sort((a, b) => a.t - b.t)).map(copy) } : { tuning: c.tuning, notes: c.auto.map(copy) };
  const out = { ...c, auto: [], second, part }; return part === 'tune' ? firstPart(out, p) : out;
}
// A song with a teacher goes twice until it has been passed on that level: first slowly, at the speed of practice, and the teacher plays the tune along; then at full speed, and the teacher plays the second part. Nothing counts the first time.
export const PARTS = ['tune', 'voice'], turnsOf = (song, level, passed) => passed.includes(`${song} ${level}`) ? ['voice'] : PARTS;
// The slow time lasts SLOW_MOST seconds at the most. A longer song stops there where its tune takes a breath (phrases, expression.js).
export const SLOW_MOST = 75;
export function firstPart(c, p) {
  const most = SLOW_MOST * c.speed, end = c.seconds <= most ? 0 : (p.phrases ?? []).map(q => q.b).filter(t => t <= most).at(-1); if (!end) return c; const cut = list => list.filter(n => (n.at ?? n.t) < end - .05);
  return { ...c, blossoms: cut(c.blossoms), auto: cut(c.auto), ...(c.second ? { second: { ...c.second, notes: cut(c.second.notes) } } : {}), ...(c.parts ? { parts: c.parts.filter(t => t < end) } : {}), seconds: end + 1.2 };
}
// ---- help ----
// Three blossoms missed in a row, and the teacher joins the tune, until the player has caught three. No word is said about it.
export const LOST = 3, AHEAD = .5;      // AHEAD: how many seconds before its time a note is handed to the second koto
export function helper() {
  let on = false, seen = 0, missed = 0, caught = 0; const given = new Set();
  return {
    get on() { return on; },
    // g: the game, t: the time of the song. Returns the blossoms whose notes the teacher should play now, each once.
    step(g, t) {
      const B = g.c.blossoms; for (; seen < B.length && B[seen].state; seen++) { if (B[seen].state === 'missed') { missed++; caught = 0; } else { caught++; missed = 0; } if (missed >= LOST) on = true; else if (caught >= LOST) on = false; }
      if (!on || g.c.part === 'tune') return []; const out = B.filter(b => !b.state && !given.has(b) && b.t > t && b.t < t + AHEAD * g.c.speed); out.forEach(b => given.add(b)); return out;
    },
  };
}
// The same tone on a koto that is tuned in another way: on the string with that pitch, or pressed up to it from the next one below. Null when it is too far away.
export function onto(n, from, to) {
  const m = from[n.s]; let s = -1; to.forEach((v, i) => { if (v <= m && m - v <= 2 && (s < 0 || v > to[s])) s = i; }); return s < 0 ? null : { ...n, s, start: (n.start ?? 0) + m - to[s] };
}
// ---- a taste of later ----
// Before a round, once: some seconds of its showcase. For Round 1 that is after the tutorial, for Round 2 before its first stop. from and to: seconds of the song before feel.js spreads its chords (n.at), each time a whole line.
export const SHOWCASE = { song: 'sakura-duo', level: 'full', from: 66.7, to: 73.5 }, SPARE = { song: 'sakura', level: 'normal', from: 7.4, to: 14 }, NIGHT = { song: 'kojo', level: 'normal', from: 44.9, to: 52.3 };      // SPARE: while the pieces for two kotos could not be loaded. NIGHT: before the first stop of Round 2, its showcase with the teacher
// The map unlocks many songs. Use the existing duet preview from central Japan.
export function japanShowcase() {
  const song = 'furusato-duo', [from, to] = TUNE[song];
  return { song, level: 'full', from, to };
}
export function excerpt(p, level, from, to, lead = 1) {
  const w = n => n.at ?? n.t, some = list => list.filter(n => w(n) >= from && w(n) <= to).map(n => ({ ...n })), notes = some(p.notes), other = p.second ? some(p.second.notes) : [], t0 = Math.min(...[...notes, ...other].map(n => n.t)) - lead;
  for (const n of [...notes, ...other]) { n.t -= t0; if (n.at != null) n.at -= t0; if (n.next != null) n.next -= t0; if (n.on != null) n.on -= t0; }
  const c = chart({ ...p, notes, second: undefined, parts: undefined, starts: undefined, dynamics: undefined, seconds: Math.max(...notes.map(n => n.t)) + 1.8 }, level); if (other.length) c.second = { ...p.second, notes: other }; return c;
}
// ---- the question ----
// Once, right after the first tutorial and nowhere else: has the player made music before? Only who has for years is asked whether the harder versions should open at once (WAYS.ahead in progress.js). Nobody is asked for their age, and the answer to the second question can be changed in the settings.
export const MUSIC = ['new', 'some', 'years'];
// The pictures on the answers: a bud, a blossom that opens, an open blossom.
const PETAL = '<path d="M0 0C-10-5-11-16-4-20L0-17 4-20C11-16 10-5 0 0Z" fill="#f7b3c4" stroke="#c9506f" stroke-width="1.2" stroke-linejoin="round"/>', petals = (turns, k = 1) => turns.map(a => `<g transform="rotate(${a}) scale(${k})">${PETAL}</g>`).join(''), STEM = '<path d="M0 0Q-1 8 1 15" fill="none" stroke="#6b4a3a" stroke-width="2.4" stroke-linecap="round"/><path d="M0 2C-5 1-7-3-7-6L0-3 7-6C7-3 5 1 0 2Z" fill="#8a3a52"/>';
const PICTURES = {
  bud: `<g transform="translate(24 30)"><path d="M0 0C-9-3-8-14 0-21 8-14 9-3 0 0Z" fill="#f08aa6" stroke="#c9506f" stroke-width="1.2"/>${STEM}</g>`,
  half: `<g transform="translate(24 31)">${petals([-46, 46, -20, 20])}${STEM}</g>`,
  open: `<g transform="translate(24 24)">${petals([0, 72, 144, 216, 288])}${[0, 72, 144, 216, 288].map(a => `<path transform="rotate(${a + 36})" d="M0 0V-7" stroke="#c9506f" stroke-width="1.2"/>`).join('')}<circle r="3" fill="#f2c84e"/></g>`,
}, ON = { new: 'bud', some: 'half', years: 'open' };
export function question({ el, say, keep, lead = '', ahead, then }) {
  const card = (text, small, answers) => { const d = el('div'), row = el('div'); row.className = 'go'; d.className = 'ask'; if (lead && small === null) d.append(el('p', lead)); d.append(el('b', text)); if (small) d.append(el('p', small)); for (const [words, act, picture] of answers) { const b = el('button'), p = el('span'); p.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true">${PICTURES[picture]}</svg>`; b.append(p, el('span', words)); b.type = 'button'; b.onclick = act; row.append(b); } d.append(row); say(d); row.firstChild.focus({ preventScroll: true }); };
  const done = () => { say(''); then(); };
  card(tr('ask.music'), null, MUSIC.map(k => [tr(`ask.${k}`), () => { keep.set('game-music', k); if (k !== 'years') return done(); card(tr('ask.ahead'), tr('ask.aheadText'), [[tr('ask.open'), () => { ahead(true); done(); }, 'open'], [tr('ask.steps'), () => { ahead(false); done(); }, 'bud']]); }, ON[k]]));
}
// ---- in the game ---- what play.js asks for; o: its functions and state
// st.turns: how often the song goes and what the teacher plays each time ('tune', 'voice'), or nothing for a song without a teacher; st.turn: which time it is. "Play again" after the counted one is that one alone.
export function lessons({ st, sound, stage, el, say, keep, play, songChart, songOf, mode, menu, begin, letAllGo, offerHome, loud, lead, known, passed }) {
  const sung = p => p.teacher ? { ...p, second: { tuning: p.teacher.tuning, notes: p.teacher.notes.filter(n => !n.song) } } : p, uncounted = () => !st.auto && !st.lesson && !!st.turns && st.turn < st.turns.length - 1, quiet = () => { sound.later({ type: 'stop' }); sound.later({ type: 'silence' }); };
  // teaches: is there a teacher in the song that is chosen now? Not in a room on a big screen: that one hears only what the player's own koto does (together-solo.js), so there the koto plays its part as it always did, and nothing goes twice.
  const inRoom = () => { try { return !!st.room || !!st.guest || !!sessionStorage.getItem('together-in'); } catch { return !!st.room || !!st.guest; } }, teaches = () => taught(st.song, st.level) && !inRoom();
  const says = () => [tr(`teach.${st.turns[st.turn]}`), tr(uncounted() ? 'teach.free' : 'teach.counts')].join(tr('join.text'));
  function takeTurns(auto, same) { const did = st.turns && st.turn === st.turns.length - 1, all = auto || st.slow || st.reading || st.rival || !teaches() ? null : turnsOf(st.song, st.level, passed()); st.turns = all && same && did ? all.slice(-1) : all; st.turn = 0; }
  function secondTime() { letAllGo(); quiet(); st.turn++; play(songChart(), lead); say(says(), 3600); }
  // The koto plays a few seconds of a song by itself, and nothing is counted. A tap, a key or "Skip" ends it; so does leaving the page (away). Afterwards everything is as it was, and `then` goes on.
  function tease({ song, level, from, to }, words, then, dress = p => p) {
    const was = { game: st.game, auto: st.auto, demo: st.demo }, t0 = performance.now(), me = { skip: () => me.end(), tap() { if (performance.now() - t0 > 600) me.end(); }, end(away = false) { if (st.tease !== me) return; st.tease = null; quiet(); stage.holding.clear(); stage.push.fill(0); Object.assign(st, was, { mode: 'pause', pos: was.game ? was.game.c.seconds + 1 : 0 }); say(''); then(away); } };
    Object.assign(st, { tease: me, lesson: null, wait: false, auto: true, demo: false }); play(excerpt(dress(songOf(song)), level, from, to), .8); say(words);
  }
  // The end of the first tutorial (tuneNow in play.js): the question about music, then some seconds of what the round leads to, then the whole song. The koto is in tune already, so nothing is tuned again.
  // Whoever leaves without an answer, or comes to the Home Screen with the tutorial behind them, is not asked later: on its own, before a song, the question looked like a second tutorial.
  function meet(prize = '') {
    st.lesson = {}; st.game = null; st.pos = 0; mode('lesson'); stage.show('learn'); question({ el, say, keep, lead: prize, ahead(on) { st.ahead = WAYS.ahead = on; keep.set('game-ahead', on ? 'yes' : 'no'); }, then: () => offerHome(() => { const show = songOf(SHOWCASE.song) ? SHOWCASE : SPARE, go = away => { st.lesson = null; st.plain = false; if (away) menu(); else begin(false); }; if (loud()) tease(show, tr('later.round', { r: 1, title: tr(`song.${show.song}.title`) }), go); else go(); }) });
  }
  // The first stop of Round 2, before it is played for the first time: some seconds of how the same song will sound at the end of the round.
  const nightfall = () => st.song === NIGHT.song && st.level === 'easy' && !st.slow && !st.reading && !st.rival && !inRoom() && loud() && !keep.get('game-night', '') && !played(passed(), NIGHT.song);
  function showNight() { st.game = null; st.pos = 0; tease(NIGHT, tr('later.round', { r: 2, title: tr(`song.${NIGHT.song}.title`) }), away => { if (away) return menu(); keep.set('game-night', 'seen'); begin(false); }, sung); }      // who leaves the page meanwhile hears it the next time
  function previewStage(japan, hint, back) {
    const clip = japan ? japanShowcase() : NIGHT;
    tease(clip, tr('song.' + clip.song + '.title') + ' · ' + hint, () => { menu(); back(); }, sung);
  }
  return { previewStage, teaches, uncounted, says, takeTurns, secondTime, meet, nightfall, showNight };
}

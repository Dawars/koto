// Round 1 with a teacher (the game plan, section 3): who plays what on the second koto, a song that goes twice, help for a player who got lost, a taste of later, and the question about music after the tutorial. Which songs are in the round and when they open: progress.js.
// Loaded with the other files a song needs (play.js), before the first one starts.
import { chart } from './game-core.js'; import { ROUND, WAYS, played, through } from './progress.js'; import { t as tr } from './texts.js';
// The small tunes with a teacher, on Easy. Sakura is played alone, and the pieces for two kotos (duets.js) have a second part of their own.
export const TAUGHT = ['kagome', 'tetsudo', 'usagi', 'edo'], taught = (song, level) => level === 'easy' && TAUGHT.includes(song);
// What the teacher plays. tune: the player's part along with them, with the quick notes that Easy leaves out. voice: the second part, `teacher` of the song ({ tuning: { strings }, notes }, as `second` in duets.js), or, while it has none, the notes that the koto plays by itself in this song.
// The player's koto then plays nothing by itself. What the player catches is the same either way, so points, petals and links are those of the song as it always was. The notes are copies, because dynamics.js gives each its loudness.
export function withTeacher(c, p, part = 'voice') {
  const copy = n => ({ ...n }), own = c.blossoms.flatMap(b => b.notes), second = part === 'tune' ? { tuning: c.tuning, notes: [...own, ...c.auto.filter(n => !n.low)].map(copy).sort((a, b) => a.t - b.t) } : p.teacher ? { tuning: p.teacher.tuning, notes: p.teacher.notes.map(copy) } : { tuning: c.tuning, notes: c.auto.map(copy) };
  return { ...c, auto: [], second, part };
}
// A song of the round goes twice until it has been passed once: one time the teacher plays the tune along, one time the second part. Nothing counts the first time. Which comes first is still open, so Kagome Kagome can be heard both ways: ?teacher=tune starts with the tune together, ?teacher=voice with the second part, and with either of them it always goes twice.
export const ORDERS = { tune: ['tune', 'voice'], voice: ['voice', 'tune'] };
export const orderOf = (song, passed, wish) => song === 'kagome' && ORDERS[wish] ? ORDERS[wish] : played(passed, song) ? ['voice'] : ORDERS[ORDERS[wish] ? wish : 'tune'];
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
// A few seconds of a song in its last form, on Every note, after it was passed for the first time; and at the start of the round some of its showcase. from and to: seconds of the song before feel.js spreads its chords (n.at), each time a whole line.
export const LATER = { sakura: [52.4, 58.5], kagome: [0, 6.4], tetsudo: [0, 6.4], usagi: [0, 6.3], edo: [0, 6.5], wheel: [89.9, 96], 'sakura-duo': [109, 115] };
export const SHOWCASE = { song: 'sakura-duo', level: 'full', from: 66.7, to: 73.5 }, SPARE = { song: 'sakura', level: 'normal', from: 7.4, to: 14 };      // SPARE: while the pieces for two kotos could not be loaded
export function excerpt(p, level, from, to, lead = 1) {
  const w = n => n.at ?? n.t, some = list => list.filter(n => w(n) >= from && w(n) <= to).map(n => ({ ...n })), notes = some(p.notes), other = p.second ? some(p.second.notes) : [], t0 = Math.min(...[...notes, ...other].map(n => n.t)) - lead;
  for (const n of [...notes, ...other]) { n.t -= t0; if (n.at != null) n.at -= t0; if (n.next != null) n.next -= t0; if (n.on != null) n.on -= t0; }
  const c = chart({ ...p, notes, second: undefined, parts: undefined, starts: undefined, dynamics: undefined, seconds: Math.max(...notes.map(n => n.t)) + 1.8 }, level); if (other.length) c.second = { ...p.second, notes: other }; return c;
}
export const laterOf = song => LATER[song] ? { song, level: 'full', from: LATER[song][0], to: LATER[song][1] } : null;
// ---- the question ----
// Once, after the tutorial: has the player made music before? Only who has for years is asked whether the harder versions should open at once (WAYS.ahead in progress.js). Nobody is asked for their age, and the answer to the second question can be changed in the settings.
export const MUSIC = ['new', 'some', 'years'];
export function question({ el, say, keep, lead = '', ahead, then }) {
  const card = (text, small, answers) => { const d = el('div'), row = el('div'); row.className = 'go'; d.className = 'ask'; if (lead && small === null) d.append(el('p', lead)); d.append(el('b', text)); if (small) d.append(el('p', small)); for (const [words, act] of answers) { const b = el('button', words); b.type = 'button'; b.onclick = act; row.append(b); } d.append(row); say(d); row.firstChild.focus({ preventScroll: true }); };
  const done = () => { say(''); then(); };
  card(tr('ask.music'), null, MUSIC.map(k => [tr(`ask.${k}`), () => { keep.set('game-music', k); if (k !== 'years') return done(); card(tr('ask.ahead'), tr('ask.aheadText'), [[tr('ask.open'), () => { ahead(true); done(); }], [tr('ask.steps'), () => { ahead(false); done(); }]]); }]));
}
// ---- in the game ---- what play.js asks for; o: its functions and state
// st.turns: how often the song goes and what the teacher plays each time ('tune', 'voice'), or nothing for a song without a teacher; st.turn: which time it is. "Play again" after the counted one is that one alone.
export function lessons({ st, sound, stage, el, say, keep, play, songChart, songOf, mode, menu, begin, letAllGo, offerHome, loud, lead, known, passed }) {
  const wish = new URLSearchParams(location.search).get('teacher'), uncounted = () => !st.auto && !st.lesson && !!st.turns && st.turn < st.turns.length - 1, quiet = () => { sound.later({ type: 'stop' }); sound.later({ type: 'silence' }); };
  // teaches: is there a teacher in the song that is chosen now? Not in a room on a big screen: that one hears only what the player's own koto does (together-solo.js), so there the koto plays its part as it always did, and nothing goes twice.
  const inRoom = () => { try { return !!st.room || !!st.guest || !!sessionStorage.getItem('together-in'); } catch { return !!st.room || !!st.guest; } }, teaches = () => taught(st.song, st.level) && !inRoom();
  const says = () => [tr(`teach.${st.turns[st.turn]}`), tr(uncounted() ? 'teach.free' : 'teach.counts')].join(tr('join.text'));
  function takeTurns(auto, same) { const did = st.turns && st.turn === st.turns.length - 1, all = auto || st.slow || st.reading || st.rival || !teaches() ? null : orderOf(st.song, passed(), wish); st.turns = all && same && did ? all.slice(-1) : all; st.turn = 0; }
  function secondTime() { letAllGo(); quiet(); st.turn++; play(songChart(), lead); say(says(), 3600); }
  // The koto plays a few seconds of a song by itself, and nothing is counted. A tap, a key or "Skip" ends it; so does leaving the page (away). Afterwards everything is as it was, and `then` goes on.
  function tease({ song, level, from, to }, words, then) {
    const was = { game: st.game, auto: st.auto, demo: st.demo }, t0 = performance.now(), me = { skip: () => me.end(), tap() { if (performance.now() - t0 > 600) me.end(); }, end(away = false) { if (st.tease !== me) return; st.tease = null; quiet(); stage.holding.clear(); stage.push.fill(0); Object.assign(st, was, { mode: 'pause', pos: was.game ? was.game.c.seconds + 1 : 0 }); say(''); then(away); } };
    Object.assign(st, { tease: me, lesson: null, wait: false, auto: true, demo: false }); play(excerpt(songOf(song), level, from, to), .8); say(words);
  }
  // After a song of the round was passed on Easy for the first time: how it sounds on Every note, and then the result. True while that plays.
  function taste(finish) { if (st.tasted || st.auto || st.rival || inRoom() || st.game.c.slow || st.level !== 'easy' || !through(st.game.bloom) || played(passed(), st.song) || !loud()) return false; const o = laterOf(st.song); if (!o) return false; st.tasted = true; tease(o, tr('later.song'), () => finish()); return true; }
  // After the tutorial: the question about music, once, then some seconds of what the round leads to, then the whole song. unasked: the page was closed before the answer, or the game went from the browser to the Home Screen.
  const unasked = () => !keep.get('game-music', '') && known.size && !passed().length && !+keep.get('game-played', 0) && !st.rival && !inRoom() && st.song === ROUND.songs[0];
  function meet(prize = '') {
    st.lesson = {}; st.game = null; st.pos = 0; mode('lesson'); stage.show('learn'); question({ el, say, keep, lead: prize, ahead(on) { st.ahead = WAYS.ahead = on; keep.set('game-ahead', on ? 'yes' : 'no'); }, then: () => offerHome(() => { const show = songOf(SHOWCASE.song) ? SHOWCASE : SPARE, go = away => { st.lesson = null; st.plain = false; if (away) menu(); else begin(false); }; if (loud()) tease(show, tr('later.round', { title: tr(`song.${show.song}.title`) }), go); else go(); }) });
  }
  return { teaches, uncounted, says, takeTurns, secondTime, taste, unasked, meet };
}

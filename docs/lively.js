// A livelier start, a trial (the game plan, section 3): Kagome Kagome as question and answer, on a page of its own, #/path/lively, beside the version of Round 1, which stays as it is. Loaded with the koto school (school.js), whose way of writing notes it uses. Its words are only in English until the trial is over.
// What is different: no even tune from start to end. The teacher asks and the player answers with a figure, then they swap, then the player repeats what the teacher does, on the same strings but each time in another rhythm. Before the first time an exercise that runs in time, and after a push or a long press there is time to reach the next string.
// コロリン (kororin), three neighbouring strings going down, is tapped string by string, never slid: its rhythm is the point (the user, 24 December 2026). Koto players tell three of them apart: even, long first (コーロリン), and the first two close together, then a gap (コロッリン). Slides stay rare: only the big one, twice, and it ends as a real one does (シャーンレン, hikiren): the hand glides from string 1 to 11, lifts, and plucks the last two strings together on the beat (the user, the same day). One tap sounds both (`13&12`).
import { chart } from './game-core.js'; import { prepare } from './note-events.js';
// Bars of four beats, strings by number. The tune is the one of Kagome Kagome in game-core.js; everything around it is ours. Both kotos are tuned as that song is. No note of the player's is shorter than half a beat, so Easy leaves all of them to the player.
// Teacher alone · six lines: the teacher starts each, the player ends it · "who stands behind you?": the big slide · five lines swapped · the echo: four figures of the teacher's, each repeated · the question again, a long note, the slide.
const NOGI = [62, 55, 57, 59, 62, 64, 67, 69, 71, 74, 76, 79, 81];
export const TALK = { id: 'school-kagome', title: 'Kagome Kagome, question and answer', lively: true, level: 'easy', bpm: 80, strings: NOGI, taste: [32, 40], by: 'Traditional, arranged for this page',
  about: 'The new way: the teacher asks, you answer with ko-ro-rin. Then you swap, and at the end you repeat what the teacher does.',
  one: 'r 4|3 1.5,6 .5,r 1,7 .5,6 .5|5 1,r 1,8 .5,7 .5,6 1|r 1,2 1,8 .5,7 .5,6 1|3 1.5,6 .5,r 1,7 .5,6 .5|5 1,r 1,8 1,7 .5,6 .5|r 1,5 .5,4 .5,3 1,r 1|>1-11 1.5,r .5,13&12 1,r 1'
    + '|8 1,8 .5,9 .5,8 1,3 1|8 1,8 .5,7 .5,r 1,3 1|8 .5,7 .5,8 1,r 1,2 1|8 .5,8 .5,8>2@.5 3|8 1,8 .5,7 .5,r 2'
    + '|r 2,10 1,9 .5,8 .5|r 2,9 .5,8 .5,7 1|r 2,8 .5,7 1,6 .5|r 2,5 1,4 .5,3 .5|r 1,8 .5,8 .5,8>2@.5 2|8 3,r 1|>1-11 1.5,r .5,13&12 1,r 1',
  asks: 'r 2,10 .25,9 .25,8 1.5|8 1,8 .5,9 .5,8 .5,8 .5,8 .5,r .5|8 .5,8 .25,8 .25,8 .5,7 .25,7 .25,r 2|8 .5,7 .5,8 .5,7 .5,r 2|8 .5,8 .5,8 .5,9 .5,8 .5,8 .5,8 .5,r .5|8 .5,7 .25,7 .25,8 .5,7 .25,7 .25,r 2|8 .25,8 .25,8 .25,8 .25,8 .5,9 .5,8 .75,7 .25,8 1|r 2.5,10 .25,9 .25,8 1'
    + '|r 3.5,7 .25,6 .25|5 2,8 .5,8 .25,7 .25,6 1|5 2,8 .5,8 .25,7 .25,6 1|r 2,8 .5,8 .5,8 .5,7 .25,6 .25|5 2,8 .5,8 .25,7 .25,6 1'
    + '|10 1,9 .5,8 .5,r 2|9 .5,8 .5,7 1,r 2|8 .5,7 1,6 .5,r 2|5 1,4 .5,3 .5,r 2|10 .25,9 .25,8 .5,r 2,8 .75,7 .25|r 2.5,10 .25,9 .25,8 1|r 2.5,10 .25,9 .25,8 1',
  under: '3 1,6 1,3 2|r 4|r 2,3 1,4 1|r 2,3 1,4 1|r 4|r 2,3 1,4 1|3 1,r 3|3 2,r 2|3 1.5,6 1.5,r 1|r 1,3 1,r 2|r 1,2 1,r 2|3 1.5,6 .5,3 2|r 1,3 1,r 2|3 2,2 2|5 2,3 2|4 2,2 2|1 2,1 2|r 1,5 1,3 1,r 1|3 1,6 1,3 2|3 2,r 1,3 1' };
// ---- room after a hold ----
// After a push, a pull or a long press the next blossom comes ROOM seconds later at the earliest. A tail that is too long ends sooner; one for which less than LEAST would be left goes, and the note is a tap. On Easy a push only has to arrive: its tail ends SHORT seconds after the note is up. `stay`: how long the koto then holds the string by itself, so that letting go at the end of the tail does not make the note sink (left-hand.js).
export const ROOM = .6, SHORT = .3, LEAST = .25;
export function roomy(c) {
  const v = c.speed, B = c.blossoms;
  for (const b of B) for (const k of ['long', 'push', 'pull']) {
    const h = b[k]; if (!h) continue; const next = Math.min(...B.filter(x => x.t > b.t + .03).map(x => x.t)) - b.t - ROOM * v, end = Math.min(h.end, next, k === 'push' && c.level === 'easy' ? h.rise + SHORT * v : Infinity);
    b[k] = end < (h.rise ?? 0) + LEAST * v ? null : { ...h, end, ...(k === 'push' ? { stay: h.end } : {}) };
  }
  return c;
}
// ---- the two times ----
// For round.js. The first time, slowly, the teacher plays the player's answers along with their own part, the second time only their own. The player's koto plays nothing by itself. names: draws the words of the figures (named), called by watcher in round.js.
export function talks(c, p, part) {
  for (const n of c.auto.filter(n => n.joins)) c.blossoms.find(b => b.t === n.t).notes.push(n); c.auto = c.auto.filter(n => !n.joins);      // two strings with one stroke: the tap sounds the second one too
  const own = c.blossoms.flatMap(b => b.notes).map(n => ({ ...n })), loud = p.second.notes.filter(n => n.g > .4), names = named([...figures(loud.map(n => ({ t: n.t, lane: n.s })), p.quarter).map(f => ({ ...f, theirs: true })), ...figures(c.blossoms.map(b => ({ t: b.t, lane: b.lane, b })), p.quarter), ...sweeps(c.blossoms)], p.quarter);
  return { ...roomy(c), second: part === 'tune' ? { tuning: p.second.tuning, notes: [...p.second.notes.map(n => ({ ...n })), ...own].sort((a, b) => a.t - b.t) } : p.second, part, talks: true, names };
}
// ---- the three rhythms of kororin ----
// Three neighbouring strings going down, at most a beat apart and slow enough to be tapped. kind: even, long first, or the first two close together. The words stand beside the strings, on the right of the rings, and light up as each string sounds; a long one has a line. Cream: the teacher's, yellow: the player's.
export const WORDS = { even: ['ko', 'ro', 'rin'], long: ['kō', 'ro', 'rin'], gap: ['ko', 'rō', 'rin'], sweep: ['shān', 'ren', 'ren'] };
export function figures(list, quarter) {
  const L = [...list].sort((a, b) => a.t - b.t), out = []; for (let i = 0; i + 2 < L.length; i++) { const [x, y, z] = L.slice(i, i + 3), d = (y.t - x.t) / quarter, e = (z.t - y.t) / quarter; if (y.lane !== x.lane - 1 || z.lane !== y.lane - 1 || Math.min(d, e) < .45 || Math.max(d, e) > 1.05 || L[i + 3]?.lane === z.lane - 1 && (L[i + 3].t - z.t) / quarter < .55) continue; out.push({ t: x.t, at: [x.t, y.t, z.t], lanes: [x.lane, y.lane, z.lane], kind: d > e * 1.3 ? 'long' : e > d * 1.3 ? 'gap' : 'even', of: x.b ? [x.b, y.b, z.b] : null }); i += 2; }
  return out;
}
// A big slide and its landing, the two blossoms of one figure.
export const sweeps = B => B.filter(b => b.slide && !b.slide.run).flatMap(b => { const z = B.filter(x => x.t > b.t).sort((x, y) => x.t - y.t)[0]; return z?.notes.length > 1 ? [{ t: b.t, at: [b.t, z.t, z.t], lanes: [b.lane, z.lane, z.notes[1].s], kind: 'sweep', of: [b, z, z] }] : []; });
export const named = (list, quarter) => { const F = [...list].sort((a, b) => a.t - b.t); return (o, A, t, ring) => {
  const f = F.find(f => t < f.at[2] + .8 * quarter); if (!f || f.t - t > 1.6 * quarter) return; const small = A.phone(), r = small ? 11 : 15;
  o.save(); o.textAlign = 'center'; o.textBaseline = 'middle'; o.font = `700 ${r}px ui-rounded, "Hiragino Maru Gothic ProN", system-ui, sans-serif`;
  f.lanes.forEach((s, i) => { const [x, y] = A.at(s, ring), b = f.of?.[i], on = b ? b.state === 'perfect' || b.state === 'good' : t >= f.at[i], X = x + (small ? 35 : 62) /* on a phone just left of the points */; o.globalAlpha = b?.state === 'missed' ? .4 : on ? 1 : .8; o.fillStyle = on ? f.theirs ? '#fff6e4' : '#ffd45e' : '#1d1b3a'; o.beginPath(); o.roundRect(X - r * 1.5, y - r * .85, r * 3, r * 1.7, r * .85); o.fill(); o.fillStyle = on ? '#1d1b3a' : '#fff6e4'; o.fillText(WORDS[f.kind][i], X, y + 1); }); o.restore();
}; };
// The second koto from its two lines: what it asks and answers is as loud as a tune, what lies under it is soft.
export const voices = (S, read, o) => { const asks = read(S.asks, { ...o, second: true, name: `${S.title}, the teacher` }), under = read(S.under, { ...o, second: true, name: `${S.title}, under it` }); return { beats: asks.beats === under.beats ? asks.beats : NaN, notes: [...asks.notes.map(n => ({ ...n, g: .46 })), ...under.notes].sort((a, b) => a.t - b.t) }; };
// ---- the exercise ----
// It runs in time, unlike those of warm-up.js, whose blossoms wait: nobody learns a rhythm from a clock that stops. Always the same three strings. The teacher plays the even one twice, then the player; then the one that starts long, and the one with the gap. Six of nine notes are enough, and after the third round the song starts anyway.
const ON = [7, 6, 5], EVEN = [0, .5, 1], LONG = [0, 1, 1.5], GAP = [0, .5, 1.5];
export function echo(quarter) {
  const play = (beat, R) => R.map((d, i) => ({ t: .3 + (beat + d) * quarter, s: ON[i], g: .5, beats: .5 })), all = list => list.flatMap(q => play(...q));
  return { second: all([[0, EVEN], [4, EVEN], [8, LONG], [12, GAP]]), notes: all([[6, EVEN], [10, LONG], [14, GAP]]), seconds: .3 + 16.5 * quarter };
}
export function drill({ st, ring, say, play, now, quarter, strings, done }) {
  const D = echo(quarter), me = { skip: () => over() }; let round = 0; const over = () => { if (st.lesson !== me) return; st.lesson = null; st.wait = false; done(); };
  function go() {
    st.lesson = me; st.wait = false; st.auto = false; const c = chart({ title: 'exercise', quarter, played: true, expressed: true, tuning: { strings }, notes: D.notes.map(n => ({ ...n })), seconds: D.seconds }, 'easy'), second = prepare({ tuning: { strings }, notes: D.second.map(n => ({ ...n })) });
    me.names = named([...figures(second.notes.map(n => ({ t: n.t, lane: n.s })), quarter).map(f => ({ ...f, theirs: true })), ...figures(c.blossoms.map(b => ({ t: b.t, lane: b.lane, b })), quarter)], quarter);
    play({ ...c, second, part: 'voice', talks: true }, 1.4); say(round ? 'Once more: listen, then play the same three strings in the same rhythm.' : 'Listen: ko-ro-rin. Then play the same three strings in the same rhythm.');
  }
  Object.assign(me, {
    ended(g) { const good = g.caught >= 6; if (good || ++round > 2) { say(good ? 'Three rhythms on the same three strings. Now the song.' : 'Now the song.'); setTimeout(over, 1300); } else go(); },
    draw(o, A) { if (st.mode === 'play') me.names(o, A, now(), ring); },
  });
  go();
}

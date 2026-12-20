// The left hand in songs (left-hand.js): what a push or pull that is already there does to the note, and what it earns. Also how loud a wrong tap is, and what the keys do.
import { readFileSync } from 'node:fs'; import { SONGS, LEVELS, addSakura, chart, Game, loudAt } from '../game-core.js'; import { bendingHand } from '../left-hand.js'; import { noteEvents } from '../note-events.js';
let fails = 0; const ok = (c, s) => { console.log(c ? 'ok  ' : 'FAIL', s); if (!c) fails++; }, read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'); addSakura(JSON.parse(read('pieces/sakura.json')));
// A small song: a tail on string 6 at 2 s, a plain note on string 6 at 4 s, a tail on string 8 at 6 s. The clock and the timers are ours.
const real = setTimeout, clear = clearTimeout; let clock = 0, jobs = []; globalThis.setTimeout = (f, ms) => { const j = { at: clock + ms / 1000, f }; jobs.push(j); return j; }; globalThis.clearTimeout = j => { jobs = jobs.filter(x => x !== j); };
const until = t => { for (;;) { const j = jobs.filter(j => j.at <= t).sort((a, b) => a.at - b.at)[0]; if (!j) break; jobs = jobs.filter(x => x !== j); clock = j.at; j.f(); } clock = t; };
function table(kind, touch = false) {
  clock = 0; jobs = []; const tail = kind === 'push' ? { up: 2 } : { down: -1 }, note = (t, s, k) => ({ t, lane: s, state: '', notes: [{ t, s, vel: .6, start: 0, next: t + 2, tech: 'plain', curve: k ? [[.5, kind === 'push' ? 2 : -1]] : [] }], push: null, pull: null, ...(k ? { [kind]: { s, rise: .5, end: 1.5, ...tail } } : {}) });
  const c = { level: 'normal', speed: 1, seconds: 9, blossoms: [note(2, 6, true), note(4, 6, false), note(6, 8, true)] }, g = new Game(c), sent = [], marks = [], st = { game: g, mode: 'play' }, stage = { holding: new Set(), push: new Float64Array(13), burst: (s, k, text) => marks.push(text) };
  const hand = bendingHand({ st, now: () => clock, push: (s, d) => sent.push([s, d]), stage, touch, score() {} });
  const pluck = i => { const b = c.blossoms[i]; clock = b.t; g.take(b, b.t); hand.plain(b.notes[0].s); const bent = hand.ready(b), n = b.push || b.pull ? { ...b.notes[0], curve: [], start: bent } : b.notes[0]; return noteEvents(n, t => t - n.t, 0).map(e => e.type === 'press' ? e.semis : e.type); };
  return { c, g, st, hand, pluck, sent, marks, stage };
}
for (const [kind, d] of [['push', 2], ['pull', -1]]) for (const early of [.1, 2]) {
  const T = table(kind); until(2 - early); T.hand.press('key', kind); const before = T.sent.length, first = T.pluck(0); until(3.9); const won = T.g.pushed, plain = T.pluck(1); until(5.9); const second = T.pluck(2); until(8); T.hand.lift('key');
  ok(before === 0 && first.join() === `${d},pluck`, `${kind} ${early} s before the pluck: the string is bent when it is plucked, nothing sets it back (${first})`);
  ok(won === 1 && plain.join() === '0,pluck' && second.join() === `${d},pluck` && T.g.pushed === 1, `${kind} ${early} s early and held on: a plain note stays plain, the next tail is bent, one press earns one bonus`);
  ok(T.sent.length === 1 && T.sent[0].join() === '8,0' && !T.stage.holding.size, `${kind} ${early} s early: only the last string is let go at the end (${T.sent.join(' ')})`);
}
{ const T = table('push'); T.hand.press('key', 'push'); T.pluck(0); until(3.8); T.hand.lift('key'); until(5); T.hand.press('key', 'push'); T.pluck(2); until(8); ok(T.g.pushed === 2, 'pressed anew for each tail: two bonuses'); }
{ const T = table('push'); const first = T.pluck(0); until(2.3); T.hand.press('key', 'push'); until(3.6); ok(first.join() === '0,pluck' && T.sent[0].join() === '6,2' && T.g.pushed === 1, 'pluck, then press: as before'); T.hand.lift('key'); ok(T.sent.at(-1).join() === '6,0', 'let go: the string goes back'); }
{ const T = table('push'); T.hand.press('key', 'push'); T.pluck(0); until(2.6); T.hand.lift('key'); until(5); ok(T.g.pushed === 0 && T.sent.at(-1).join() === '6,0', 'let go before the end of the tail: no bonus'); }
{ const T = table('push'); T.hand.press('key', 'pull'); ok(!T.hand.has('key') && T.pluck(0).join() === '0,pluck', 'a pull does nothing in a song without pulls, and does not push'); }
{ const T = table('push', true); T.hand.press(1, 'push', 8); const near = T.pluck(0); const U = table('push', true); U.hand.press(1, 'push', 9); const far = U.pluck(0); ok(near[0] === 2 && far[0] === 0 && U.marks.length === 1, 'a finger two strings off still bends the note, three off does not, and the right string is pointed out'); }
{ const T = table('push'); T.hand.press('key', 'push'); T.pluck(0); ok(T.hand.bends(6) && !T.hand.bends(5), 'a wrong tap can tell which string is bent'); T.hand.clear(); ok(!T.hand.bends(6) && !jobs.length, 'everything let go: no timer is left'); }
globalThis.setTimeout = real; globalThis.clearTimeout = clear;
{ const all = SONGS.flatMap(p => Object.keys(LEVELS).map(l => chart(p, l))), v = all.flatMap(c => Array.from({ length: 40 }, (_, i) => loudAt(c, c.seconds * i / 39))); ok(Math.min(...v) >= .4 && Math.max(...v) <= 1 && loudAt({ blossoms: [] }, 1) === .62, `a wrong tap is as loud as the notes around it (${Math.min(...v).toFixed(2)} to ${Math.max(...v).toFixed(2)}, until now 0.22)`); }
{ const page = read('play.js'); ok(/vel: loudAt\(g\.c, t\)/.test(page) && /vel: loudAt\(g\.c, b\.t\)/.test(page) && !/vel: 0?\.22/.test(page), 'the game uses it for wrong taps and for the open string of a harmonic');
  ok(/BENDS = \{ ArrowDown: 2, ArrowUp: -1 \}/.test(page) && /\{ ArrowDown: 'push', ArrowUp: 'pull' \}\[e\.code\]/.test(page) && /BELLS = \['Space', 'KeyH'\]/.test(page), 'the keys do the same in songs and in free play: space for harmonics, ↓ pushes, ↑ pulls'); ok(!/slideArrow/.test(page) && /slideKey\(l\)/.test(page), 'the slide is the keys of the strings one after the other; ↑ and ↓ do not play it'); }
console.log(fails ? `${fails} FAILED` : 'all passed'); process.exitCode = fails ? 1 : 0;

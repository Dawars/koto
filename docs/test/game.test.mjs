// Checks of the game rules. node test/game.test.mjs
import { readFileSync } from 'node:fs'; import { SONGS, LEVELS, addSakura, chart, Game } from '../game-core.js'; import { GEOM, lengthFor } from '../koto-model.js'; import { noteEvents } from '../note-events.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
addSakura(JSON.parse(readFileSync(new URL('../pieces/sakura.json', import.meta.url)))); ok(SONGS.length === 14 && SONGS[0].id === 'sakura', 'fourteen songs, Sakura first');
for (const p of SONGS) {
  const L = p.tuning.strings.map(m => lengthFor(440 * 2 ** ((m - 69) / 12))); ok(L.every(x => x >= GEOM.minL && x <= GEOM.maxL), `${p.title}: every bridge fits on the koto, ${Math.min(...L).toFixed(2)} to ${Math.max(...L).toFixed(2)} m`);
  for (const level in LEVELS) {
    const c = chart(p, level), V = LEVELS[level], B = c.blossoms, perLane = new Array(13).fill(0); B.forEach(b => perLane[b.lane]++);
    const heard = B.reduce((a, b) => a + b.notes.length, 0) + c.auto.length, times = [...new Set(B.map(b => b.t))], gap = Math.min(...times.slice(1).map((t, i) => (t - times[i]) / V.speed)), most = Math.max(...times.map(t => B.filter(b => b.t === t).length));
    ok(heard === p.notes.length && gap >= V.gap - 1e-9 && most <= V.most && B.every(b => b.lane === b.notes[0].s) && perLane.filter(Boolean).length > 3, `${p.title}, ${V.name}: ${B.length} blossoms, at least ${gap.toFixed(2)} s apart, ${c.auto.length} notes by itself, per string ${perLane}`);
    const g = new Game(c); for (const b of B) { g.pass(b.t); g.tap(b.lane, b.t + 0.02); } g.pass(1e9); ok(g.perfect === B.length && g.missed === 0 && g.bloom === 1 && g.longest === B.length, '  playing it right gives a full branch');
    const z = new Game(chart(p, level)); z.pass(1e9); ok(z.missed === B.length && z.points === 0, '  doing nothing misses all');
  }
}
{ const g = new Game(chart(SONGS[0], 'normal')), b = g.c.blossoms[0]; ok(g.tap((b.lane + 5) % 13, b.t) === null || g.c.blossoms[1].t === b.t, 'a wrong string does not count'); ok(g.tap(b.lane, b.t - 0.3) === null, 'much too early does not count'); ok(g.tap(b.lane, b.t + 0.1) === b && b.state === 'good', 'a little late is good'); ok(g.tap(b.lane, b.t) !== b, 'one blossom counts once'); }
{ const g = new Game(chart(SONGS[0], 'easy')), b = g.c.blossoms[0]; ok(g.tap(b.lane + 2, b.t) === null && g.tap(b.lane + 1, b.t) === b, 'Easy takes the string next to it, but not two away'); }
{ const c = chart(SONGS.find(s => s.id === 'sakura'), 'easy'), n = c.blossoms.flatMap(b => b.notes).find(n => n.tech === 'pull'), e = noteEvents(n, t => t - n.t, 0); ok(e[1].type === 'pluck' && e[1].t === 0 && e.some(x => x.semis < -0.9) && e.every(x => x.t >= 0 && Number.isFinite(x.t)), 'a bent note is plucked at once, then bent by itself'); }
for (const p of SONGS) {      // one hand: never two at once, nothing else to catch while a string is held, and no note gets lost
  const bad = Object.keys(LEVELS).filter(level => { const c = chart(p, level, true), B = c.blossoms, t = B.map(b => b.t); return new Set(t).size !== B.length || B.reduce((a, b) => a + b.notes.length, 0) + c.auto.length !== p.notes.length || B.some(b => b.push && B.some(x => x.t > b.t && x.t < b.t + b.push.end)) || B.length < 20; }), n = k => Object.keys(LEVELS).map(l => chart(p, l, k).blossoms.length).join(', '); ok(!bad.length, `${p.title}, one hand: ${n(true)} blossoms instead of ${n(false)} ${bad}`);
}
for (const p of SONGS) for (const level in LEVELS) {      // long presses: the pushed string gives a note of the tuning, and is let go before it is plucked again
  const c = chart(p, level), P = c.blossoms.filter(b => b.push), fits = P.every(b => { const { s, up, rise, end } = b.push, again = c.blossoms.concat(c.auto.map(n => ({ t: n.t, notes: [n] }))).some(x => x.t > b.t + .01 && x.t < b.t + end && x.notes.some(n => n.s === s)); return up >= 1 && up <= 2 && rise > .2 && end > rise + .2 && !again; });
  const bells = c.blossoms.filter(b => b.bell).length, rubs = c.blossoms.filter(b => b.rub).length; ok(P.every(b => b.push.s < 10), `${p.title}, ${level}: no push on the hard strings 11 to 13`); ok(P.length + bells + rubs + c.auto.filter(n => n.tech === 'harmonic' || n.tech === 'rub').length > 0 && fits, `${p.title}, ${level}: ${P.length} long presses, ${bells} harmonics, ${rubs} rubs`); if (!P.length) continue; const g = new Game(c); g.tap(P[0].lane, P[0].t); const was = g.points; g.held(P[0]); g.held(P[0]); ok(g.pushed === 1 && g.points === was + 50, '  holding on counts once');
}
for (const level in LEVELS) {      // songs made for one technique: on Easy the koto does it, from Normal on the player
  const easy = level === 'easy', c = chart(SONGS.find(s => s.id === 'mushi'), level), g = new Game(c), b = c.blossoms.find(b => b.bell), self = c.auto.filter(n => n.tech === 'harmonic').length; ok(easy ? !b && self === 36 : g.toRing === 36 && !self, `Mushi no Koe, ${level}: ${g.toRing} harmonics for the player, ${self} for the koto`);
  if (b) { ok(g.tap(b.lane, b.t, 0, false) === null && g.tap(b.lane, b.t) === b && g.rung === 1, '  a tap at the rings does not play one, its own place or key does'); ok(noteEvents(b.notes[0], t => t - b.t, 0).some(m => m.type === 'pluck' && m.opt.touch === .5), '  it sounds an octave higher'); }
  for (const id of ['tetsudo', 'soran']) { const c = chart(SONGS.find(s => s.id === id), level), R = c.blossoms.filter(b => b.rub); ok(easy ? !R.length && c.auto.filter(n => n.tech === 'rub').length === 4 : R.length === 4 && R.every(r => !c.blossoms.some(b => b !== r && b.t > r.t - .01 && b.t < r.t + r.rub.end)), `${id}, ${level}: ${R.length} rubs for the player, nothing to pluck meanwhile`); }
  for (const p of SONGS) { const B = chart(p, level).blossoms, P = B.filter(b => b.push || b.notes.some(n => n.tech === 'pull')), far = Math.min(99, ...B.filter(b => b.bell).flatMap(b => P.map(q => Math.abs(q.t - b.t)))); if (B.some(b => b.bell)) ok(far >= 1.5, `${p.title}, ${level}: ${B.filter(b => b.bell).length} harmonics, at least ${far === 99 ? 'no push anywhere near' : far.toFixed(1) + ' s from a push or pull'}`); }
}
{ // the old tunes as printed: how they begin, in half tones above the first note. A push sounds two notes of the tune
  const first = (id, n, from = 0) => { const p = SONGS.find(s => s.id === id), S = p.tuning.strings, m = p.notes.filter(n => !n.low && n.t > from).flatMap(n => n.tech === 'push' ? [S[n.s], S[n.s] + Math.max(...n.curve.map(q => q[1]))] : [S[n.s]]); return m.slice(0, n).map(v => v - m[0]).join(' '); };
  ok(first('kojo', 13, 7.5) === '0 0 5 7 8 7 5 1 1 0 -1 0 0' && first('mushi', 7) === '0 -3 2 2 0 0 -3' && first('tetsudo', 8) === '0 0 0 2 4 4 4 2', 'Kōjō no Tsuki, Mushi no Koe and Tetsudō Shōka begin as printed');
}
for (const p of SONGS.slice(1)) { const last = [], hit = p.notes.slice().sort((a, b) => a.t - b.t).filter(n => { const was = last[n.s] ?? -9; last[n.s] = n.t; return n.t - was < .1; }); ok(!hit.length, `${p.title}: no string is needed twice at once${hit.length ? `, but at ${hit.map(n => n.t.toFixed(2))}` : ''}`); }
console.log(fails ? `${fails} failed` : 'all checks passed'); process.exit(fails ? 1 : 0);

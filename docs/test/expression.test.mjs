// Checks of the expression every song gets after the menu (expression.js): time, loudness, vibrato, and that the game plays as before. node test/expression.test.mjs
import { readFileSync } from 'node:fs'; import { SONGS, TUNE, LEVELS, addSakura, chart } from '../game-core.js'; import { ORDER } from '../progress.js'; import { noteEvents } from '../note-events.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; }, read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
addSakura(JSON.parse(read('pieces/sakura.json'))); const plain = SONGS.map(p => structuredClone({ ...p, second: p.second && { ...p.second } })), tune0 = structuredClone(TUNE);
const { DUETS } = await import('../duets.js'), { express, phrases, vibrato, EXPR, STRICT } = await import('../expression.js');
const written = id => plain.find(q => q.id === id);      // the songs of the first page as written; the pieces for two kotos are checked with their expression in duets.test.mjs
const OURS = SONGS.filter(p => !p.played);      // Maritsuki and Rokudan are read from people's playing (duets.js): they keep the timing and loudness they were played with
ok(!STRICT && SONGS.every(p => p.expressed), `all ${SONGS.length} songs have their expression once the pieces for two kotos are loaded`);
{ const p = SONGS[0], t = p.notes.map(n => n.t).join(); express(p); ok(p.notes.map(n => n.t).join() === t, 'a song is given its expression only once'); }
// ---- time ----
for (const p of SONGS) {
  const q = written(p.id); if (!q) continue; const on = x => [...new Set(x.notes.map(n => Math.round(n.t * 1000) / 1000))].sort((a, b) => a - b), a = on(q), b = on(p);
  const closer = a.length === b.length ? a.slice(1).findIndex((t, i) => b[i + 1] - b[i] < t - a[i] - 2e-3) : -2, grow = p.seconds / q.seconds;
  if (closer >= 0 || grow < 1 || grow > 1.05) ok(false, `${p.title}: no two notes come closer than written (${closer}), and it grows by ${((grow - 1) * 100).toFixed(1)} %`);
}
ok(true, 'time: in every song no two notes come closer than written, and none grows by more than 5 %');
{ const p = SONGS.find(p => p.id === 'sakura'), q = written('sakura'), P = phrases(q), n = P.length, late = t => p.warp(t) - t, slow = (i, k) => late(P[i].a) - late(P[k].a);
  ok(n >= 6 && P.every(x => x.b - x.a >= 2.2), `Sakura has ${n} phrases of ${P.map(x => (x.b - x.a).toFixed(1)).join(', ')} s`);
  const breath = P.slice(1).map((x, i) => slow(i + 1, i)); ok(breath.every(d => d > .05 && d < .5), `between two phrases the music holds back and breathes: ${breath.map(d => d.toFixed(2)).join(', ')} s more than written`); }
ok(SONGS.every(p => TUNE[p.id][0] < TUNE[p.id][1] && TUNE[p.id][1] < p.seconds) && Object.keys(tune0).every(id => TUNE[id][0] >= tune0[id][0] - 1e-9), 'the line each song plays in the menu moves with the time');
// ---- the game stays the same game ----
for (const p of SONGS) { const q = written(p.id); if (!q) continue; const n = c => c.blossoms.flatMap(b => b.notes).length + c.auto.length, bad = ORDER.filter(l => { const A = chart(q, l), B = chart(p, l), more = B.blossoms.length - A.blossoms.length; return more !== 0 || n(A) !== n(B) || ['push', 'pull', 'bell', 'roll', 'rub', 'slide'].some(k => A.blossoms.filter(b => b[k]).length !== B.blossoms.filter(b => b[k]).length); }); if (bad.length) ok(false, `${p.title}: ${bad} has other blossoms than as written`); }
ok(true, 'every song has as many blossoms on every level as written, with the same techniques');
for (const p of DUETS) { const W = p.warp, two = p.second.notes, one = p.notes; ok(W && two.every(n => n.t > 0) && Math.abs(W(p.starts[1].written) - p.starts[1].t) < 1e-9 && p.starts.every((s, i) => !i || s.t > p.starts[i - 1].t), `${p.title}: the second koto keeps time with the first, part by part`); }
// ---- loudness ----
{ const all = OURS.flatMap(p => p.notes.filter(n => n.tech !== 'rub')); ok(all.every(n => n.v >= .15 && n.v <= 1), 'every note has a loudness of its own, between 0.15 and 1');
  let up = 0, k = 0; for (const p of OURS) for (const q of phrases(written(p.id) ?? p)) { const pick = (u0, u1) => p.notes.filter(n => !n.low && n.tech !== 'rub' && n.t >= p.warp(q.a + u0 * (q.z - q.a)) - .01 && n.t <= p.warp(q.a + u1 * (q.z - q.a)) + .01).map(n => n.v), m = x => x.reduce((a, v) => a + v, 0) / x.length, mid = pick(.35, .65), edge = [...pick(0, .12), ...pick(.88, 1)]; if (mid.length && edge.length) { k++; if (m(mid) > m(edge)) up++; } }
  ok(up / k > .75, `a phrase is louder in its middle than at its ends: ${up} of ${k} phrases`);
  const kojo = SONGS.find(p => p.id === 'kojo'), lead = kojo.notes.filter(n => !n.low && (n.tech ?? 'plain') === 'plain'), low = kojo.notes.filter(n => n.low && n.tech !== 'rub'), m = x => x.reduce((a, n) => a + n.v, 0) / x.length; ok(m(low) < m(lead) * .85, `the notes under the tune stay under it (Kōjō no Tsuki: ${m(low).toFixed(2)} against ${m(lead).toFixed(2)})`);
  const wide = OURS.map(p => { const d = p.notes.filter(n => n.tech !== 'rub').map(n => 20 * Math.log10(n.v)).sort((a, b) => a - b), at = u => d[Math.floor(u * (d.length - 1))]; return at(.95) - at(.05); });
  ok(wide.every(d => d > 10 && d < 18), `loud and soft are 10 to 18 dB apart in every song (nineteen notes of twenty): ${Math.min(...wide).toFixed(0)} to ${Math.max(...wide).toFixed(0)} dB`);
  const faint = SONGS.flatMap(p => p.notes.filter(n => n.tech !== 'rub')), few = faint.filter(n => n.v <= .1501).length; ok(few < faint.length * .04, `hardly any note is at the lowest loudness: ${few} of ${faint.length}`);
  const v = new Set(SONGS[0].notes.map(n => n.v.toFixed(3))); ok(v.size > SONGS[0].notes.length * .6, 'no two strokes are quite the same'); }
// ---- vibrato ----
{ let pink = 0, twice = 0, kept = 0; for (const p of SONGS) { for (const l of ORDER) for (const b of chart(p, l).blossoms) if (b.long) { pink++; if (b.notes.some(n => n.s === b.long.s && n.curve?.length)) twice++; } kept += p.notes.filter(n => (n.tech ?? 'plain') === 'plain' && n.curve?.length).length; }
  ok(pink > 100 && !twice && kept > 40, `on the ${pink} pink notes only the player's hand makes the string sway, and the song itself keeps its vibrato (${kept} notes)`); }
{ const c = vibrato(2.2), cents = q => Math.round(q[1] * 100), sways = n => n.curve?.some(q => q[1] < 0) && n.curve.every(q => Math.abs(q[1]) < .3) /* not the bends written into a piece */, shaky = OURS.flatMap(p => p.notes.filter(n => (n.tech ?? 'plain') === 'plain' && sways(n)).map(n => [p, n, Math.min(p.seconds, ...p.notes.filter(m => m.s === n.s && m.t > n.t + .01).map(m => m.t))]));
  ok(c[0][1] === 0 && c.at(-1)[1] === 0 && c[1][0] >= .3 && c.at(-1)[0] < 1.6 && vibrato(.8) === null, 'vibrato: it starts after a moment, ends at rest within 1.6 s, and a short note has none');
  const tops = c.filter((q, i) => i && i < c.length - 1 && q[1] > c[i - 1][1] && q[1] >= c[i + 1][1]), lows = c.filter((q, i) => i && i < c.length - 1 && q[1] < c[i - 1][1] && q[1] <= c[i + 1][1]), pace = (tops.length - 1) / (tops.at(-1)[0] - tops[0][0]);
  ok(tops.length === 4 && lows.length === 3 && tops.every((q, i) => cents(q) <= 24 && cents(q) >= 10 && (!i || q[1] < tops[i - 1][1])) && lows.every(q => cents(q) >= -17 && cents(q) <= -8) && Math.abs(pace - 3.1) < .2, `a slow, small sway that dies away: up ${tops.map(cents).join(', ')} and down ${lows.map(cents).join(', ')} cents, ${pace.toFixed(1)} a second`);
  ok(shaky.length >= 20 && OURS.every(p => shaky.filter(q => q[0] === p).length <= Math.ceil(p.phrases.length / EXPR.few)) && shaky.every(([, n, next]) => !n.low && n.curve.every(([t]) => n.t + t < next)), `only a few long notes have it: ${shaky.length} in ${OURS.length} songs, at most one phrase in ${EXPR.few}, each before its string sounds again`);
  ok(DUETS.every(p => p.second.notes.every(n => (n.tech ?? 'plain') !== 'plain' || !n.curve?.length)), 'the second koto holds its notes still');
  ok(OURS.every(p => p.notes.filter(n => n.tech === 'push' || n.tech === 'pull').every(n => Math.max(...n.curve.map(q => Math.abs(q[1]))) >= 1)), 'pushes and pulls stay what they were');
  const [p, n, next] = shaky[0], ev = noteEvents({ ...n, vel: n.v, start: 0, next }, t => t - n.t), press = ev.filter(e => e.type === 'press'); ok(press.length >= 6 && press.some(e => e.semis > .1) && press.some(e => e.semis < -.07) && press.at(-1).semis === 0, `the left hand moves the string up and down: ${press.length} moves on one note of ${p.title}`); }
{ const p = SONGS.find(q => q.id === 'sakura-long'); ok(p.parts[1] > 58.5 && [1, 2].every(i => Math.abs(p.dynamics[i][0] - p.parts[i]) < .01) && p.dynamics.at(-1)[0] < p.seconds, 'the marks p and f move with the music, as its parts do'); }
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exit(fails ? 1 : 0);

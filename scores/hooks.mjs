// How often does the hook of each new song come back, when is it first heard, and how is the tune made? node scores/hooks.mjs
import './written.mjs'; const { piece } = await import('../docs/duets.js'), { originals } = await import('../docs/originals.js');
// the hook of each: steps in half tones and lengths in beats, from the first bar(s) of its main part; it counts at any height, and also with one step changed
const HOOK = { kitsunebi: [[0, 5], [.5, 1]], tako: [[12, -5, 2], [.5, 1, .5]], 'tobi-ishi': [[7, -2, 2, 3, -3], [.5, .5, .5, .5, 1]], 'yuki-no-eki': [[-1, -2, -5], [1.5, .5, .5]] };
for (const p of originals(piece, { steady: true })) {
  const S = p.tuning.strings, at = t => { const s = p.starts.filter(x => x.t <= t + .01).at(-1); return s; }, tune = new Map(); for (const n of p.notes) { if (n.low || ['slide', 'rub', 'harmonic', 'tremolo'].includes(n.tech)) continue; const k = Math.round(n.t * 100); if (!tune.has(k) || S[n.s] > S[tune.get(k).s]) tune.set(k, n); }
  const T = [...tune.values()].sort((a, b) => a.t - b.t), iv = T.slice(1).map((n, i) => S[n.s] - S[T[i].s]), len = T.slice(1).map((n, i) => (n.t - T[i].t) / at(T[i].t).beat), [H, L] = HOOK[p.id], hits = [], near = [];
  for (let i = 0; i + H.length <= iv.length; i++) { const beats = L.every((d, j) => Math.abs(len[i + j] - d) < .05), off = H.filter((h, j) => iv[i + j] !== h).length; if (beats && !off) hits.push(T[i].t); else if (beats && off === 1) near.push(T[i].t); }
  const pitch = T.map(n => S[n.s]), share = f => Math.round(100 * iv.filter(f).length / iv.length), hand = T.filter(n => n.curve?.length).length;
  console.log(`${p.title.padEnd(13)} hook ${hits.length} times, changed ${near.length} times, first after ${hits[0].toFixed(1)} s; tune of ${T.length} notes from ${Math.min(...pitch)} to ${Math.max(...pitch)}; ${share(x => !x)}% repeat, ${share(x => x && Math.abs(x) < 3)}% steps, ${share(x => Math.abs(x) > 4)}% leaps of a fourth and more; of the steps down ${share(x => x < 0 && x > -5)}%, up ${share(x => x > 0 && x < 5)}%; leaps up ${share(x => x > 4)}%, down ${share(x => x < -4)}%; left hand on ${hand} notes (${Math.round(100 * hand / T.length)}%)`);
}

// Glissandi in songs where nobody asked for one: a finger that runs across the strings, or keys pressed one after the other. play.js makes the sound; here is what it costs.
// A tap that catches nothing is a wrong tap. The first strings of a glissando look just like one, so such a tap waits a moment: when the hand runs on, it was none. A glissando is free, and may start on a blossom or end on one. One that runs over a blossom and further than the string beside it counts as one wrong tap, or a hand that sweeps back and forth would catch the whole song.
export const SETTLE = 250, KEYS = 160, RUN = 3;      // ms a tap waits; ms from key to key; so many keys in a row are a glissando (a finger shows it by moving)
export function createGlide({ stray, clock = () => performance.now() }) {      // stray(q): q is a wrong tap after all
  const hands = new Map();      // h: s: its string, open: taps that wait, run: it is a glissando, hit: the blossom it has just run over, since: strings after that
  const settle = h => { clearTimeout(h.timer); h.open.splice(0).forEach(stray); }, wait = h => { clearTimeout(h.timer); h.timer = setTimeout(() => settle(h), SETTLE); };
  const over = (h, q, caught) => { if (caught) { h.hit = q; h.since = 0; } else if (h.hit && ++h.since > 1) { stray(h.hit); h.hit = null; } };
  const A = {
    // q: the string and the moment, kept for stray. caught: this tap has caught a blossom.
    down(id, q, caught) { A.up(id); const h = { s: q.s, open: caught ? [] : [q], run: false, hit: null, since: 0, dir: 0, n: 1, at: clock() }; hands.set(id, h); if (!caught) wait(h); return h; },
    runs(id) { const h = hands.get(id); if (h) { clearTimeout(h.timer); h.open = []; h.run = true; } },
    cross(id, q, caught) { const h = hands.get(id); if (h) over(h, q, caught); },
    key(q, caught) {
      const h = hands.get('keys'), way = h ? q.s - h.s : 0, ms = clock(); if (!h || ms - h.at > KEYS || Math.abs(way) !== 1 || h.dir && way !== h.dir) { A.down('keys', q, caught); return; }
      Object.assign(h, { s: q.s, dir: way, at: ms }); h.n++; if (!caught && !h.run) { h.open.push(q); wait(h); } if (!h.run && h.n >= RUN && h.open.length) A.runs('keys'); if (h.run) over(h, q, caught);
    },
    up(id) { const h = hands.get(id); if (!h) return; hands.delete(id); settle(h); },
    clear() { [...hands.keys()].forEach(A.up); },
  };
  return A;
}

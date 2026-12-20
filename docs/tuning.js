// Tuning before a song: one bridge after another stands wrong, and the player slides it until the string is right, as koto players do before every piece.
// The feedback works like a strobe tuner: a row of blossoms drifts one way when the string is too low, the other way when it is too high, and stands still when it is in tune.
// Bridges cannot pass through each other: one is 17 mm deep and its feet stand 49 mm apart, so with strings 17.5 mm apart it meets the bridges of the next two strings on either side. Pushed against one, it shoves it along and out of tune.
import { GEOM } from './koto-model.js'; import { t as tr, tw as trw } from './texts.js';
const DEPTH = .017, REACH = 2;
const OFF = { easy: 10, normal: 7, full: 5 }, COUNT = { easy: 3, normal: 4, full: 6 };      // cents that still count as in tune; strings to tune
// How bridges share the board: gives place(j, x), which moves bridge j to length x, and everything in its way with it, and returns how far it got: the ends of the koto stop the whole row. L changes; right: their usual places, which tell who stands on which side.
export const sharing = (L, right) => function place(j, x, way = Math.sign(x - L[j])) {
  x = Math.min(GEOM.maxL, Math.max(GEOM.minL, x)); if (!way) return x;
  for (let k = Math.max(0, j - REACH); k <= Math.min(12, j + REACH); k++) { const far = (right[k] - right[j]) * way; if (k === j || far <= 0) continue; const room = Math.min(DEPTH, .9 * far), to = x + way * room; if ((to - L[k]) * way > 1e-9) x = place(k, to, way) - way * room; }
  L[j] = x; return x;
};
// count: how many strings stand wrong (the level decides otherwise). only: which ones may. words: { start, moved } instead of the usual first hint, and a second one once the bridge has moved.
export function tuning({ c, level, right, stage, sound, say, pluck, done, calm, touch, name = '', prize = '', count = COUNT[level], only = null, words = {} }) {
  const used = new Map(); for (const b of c.blossoms) used.set(b.lane, (used.get(b.lane) ?? 0) + 1);
  const favourites = only ?? [...used].filter(([s]) => right[s] > GEOM.minL + .03 && right[s] < GEOM.maxL - .06).sort((a, b) => b[1] - a[1]).slice(0, count + 3).map(([s]) => s).sort(() => Math.random() - .5);
  const L = [...right], tol = OFF[level]; let s = -1, tuned = 0, bumps = 0, cents = 0, phase = 0, shown = 0, calmFor = 0, held = false, next = 0, last = performance.now(), over = false, solved = 0;
  const hit = new Map(), off = j => 1200 * Math.log2(right[j] / L[j]), todo = () => right.map((_, j) => j).filter(j => Math.abs(off(j)) > tol), measure = () => { cents = off(s); };
  const place = sharing(L, right);
  const move = x => { const before = [...L]; place(s, x); stage.lengths([...L]); L.forEach((v, j) => { if (v === before[j]) return; sound.later({ type: 'move', s: j, L: v }); if (j !== s) knock(j, before[j]); }); };
  const knock = (j, was) => { const now = performance.now(), h = hit.get(j); if (!h || now - h.t > 400) { pluck(j, .2); } hit.set(j, { t: now }); if (Math.abs(1200 * Math.log2(right[j] / was)) <= tol && Math.abs(off(j)) > tol) { bumps++; say(tr('tune.bumped', { n: j + 1 }), 2200); } };
  for (const j of favourites) {      // out of tune by 60 to 150 cents, also when that pushes neighbours; on Easy rather where there is room
    if (todo().length >= count) break; const before = [...L];
    for (let k = 0; k < 24; k++) { place(j, right[j] * 2 ** (-(60 + 90 * Math.random()) * (Math.random() < .5 ? -1 : 1) / 1200)); if (Math.abs(off(j)) > 25 && (level !== 'easy' || k > 15 || L.every((v, m) => m === j || v === before[m]))) break; before.forEach((v, m) => { L[m] = v; }); }
  }
  const first = todo(); L.forEach((v, j) => sound.later({ type: 'move', s: j, L: v })); stage.lengths([...L]);
  const step = () => { const left = todo(); if (!left.length) return end(false); s = left[0]; measure(); shown = cents; calmFor = 0; solved = 0; next = performance.now() + 500; stage.focus = GEOM.headX + right[s]; stage.show('tune'); if (tuned) say(tr('tune.more', { n: left.length }), 1300); else say(words.start ?? trw('tune.start', touch, { name })); };
  function end(skipped) { if (over) return; over = true; right.forEach((v, s) => { L[s] = v; sound.later({ type: 'move', s, L: v }); }); stage.lengths([...right]); say(skipped ? '' : prize ? bumps ? prize : tr('tune.cleanPrize', { prize }) : tr(bumps ? 'tune.done' : 'tune.clean'), prize ? 2500 : 1700); if (skipped) return done(); stage.show('whole'); for (let k = 0; k < 13; k++) setTimeout(() => me.live && pluck(12 - k, .34), 250 + 62 * k); setTimeout(() => me.live && done(), prize ? 2600 : 1900); }
  const me = {
    live: true, skip: () => end(true), stop() { over = true; me.live = false; },
    shift(metres) { if (over || solved) return; const was = cents; move(L[s] - metres); measure(); if (words.moved && metres) { say(words.moved); words = {}; } if (Math.abs(cents - was) > 2.5) calmFor = 0; },      // to the right = toward the plucking end = shorter = higher
    cents(d) { if (!over && !solved) me.shift(L[s] * (1 - 2 ** (-d / 1200))); }, hold(on) { held = on; if (on) return; next = Math.min(next, performance.now() + 60); }, again() { next = 0; },
    draw(o, A, ms) {
      const dt = Math.min(.05, (ms - last) / 1000); last = ms; if (over || s < 0) return; const good = Math.abs(cents) <= tol;
      if (!solved) { if (good) { calmFor += dt; if (calmFor > (held ? .7 : .3)) { solved = ms; tuned++; move(right[s]); cents = 0; pluck(s, .6); stage.burst(s, 'perfect', tr('tune.inTune'), GEOM.headX + right[s]); } } else calmFor = 0; if (ms > next && !solved) { next = ms + (held ? 900 : 1900); pluck(s, held ? .34 : .5); } } else if (ms - solved > 950) { step(); return; }
      shown += (cents - shown) * (1 - Math.exp(-dt * 14)); phase += dt * Math.sign(shown) * Math.min(3.2, (Math.abs(shown) < 1 ? 0 : .22) + Math.abs(shown) * .028) * (calm ? .4 : 1);
      // the other bridges: a red dot marks those out of tune, a red ring one that was just pushed
      L.forEach((v, j) => { if (j === s) return; const h = hit.get(j), age = h ? (ms - h.t) / 550 : 9, bad = Math.abs(off(j)) > tol; if (!bad && age > 1) return; const [x, y] = A.at(j, GEOM.headX + v), q = Math.max(16, A.look.s * .026); o.fillStyle = '#fff7ee'; o.strokeStyle = '#d8342c'; if (bad) { o.beginPath(); o.arc(x, y - 13, 6.5, 0, 7); o.fill(); o.fillStyle = '#d8342c'; o.beginPath(); o.arc(x, y - 13, 4.5, 0, 7); o.fill(); } if (age < 1) { o.globalAlpha = 1 - Math.max(0, age); o.lineWidth = 4; o.beginPath(); o.ellipse(x, y + q * .4, q * (1 + (calm ? 0 : .35 * age)), q * 1.15 * (1 + (calm ? 0 : .35 * age)), 0, 0, 7); o.stroke(); o.globalAlpha = 1; } });
      // the string and its bridge
      const [x, y] = A.at(s, GEOM.headX + L[s]), [x0, y0] = A.at(s, GEOM.headX), col = good ? '#ffd45e' : '#fff7ee', far = Math.max(18, A.look.s * .030); o.lineCap = 'round'; o.strokeStyle = col; o.globalAlpha = .9; o.lineWidth = 4; o.beginPath(); o.moveTo(x0, y0); o.lineTo(x, y); o.stroke(); o.globalAlpha = 1;
      o.lineWidth = 4; o.strokeStyle = 'rgba(38,16,40,.75)'; for (const pass of [0, 1]) { if (pass) { o.lineWidth = 2.4; o.strokeStyle = col; } o.beginPath(); o.ellipse(x, y + far * .35, far, far * 1.15, 0, 0, 7); o.stroke(); if (!good) { const d = cents < 0 ? 1 : -1, a = x + d * (far + 12), b = a + d * 34; o.beginPath(); o.moveTo(a, y); o.lineTo(b, y); o.moveTo(b - d * 11, y - 9); o.lineTo(b, y); o.lineTo(b - d * 11, y + 9); o.stroke(); } }
      if (level === 'easy' && !good) { const [tx, ty] = A.at(s, GEOM.headX + right[s]); o.globalAlpha = .55 + .3 * Math.sin(ms / 260); o.setLineDash([5, 6]); o.strokeStyle = '#ffd45e'; o.lineWidth = 2.4; o.beginPath(); o.ellipse(tx, ty + far * .35, far, far * 1.15, 0, 0, 7); o.stroke(); o.setLineDash([]); o.globalAlpha = 1; }
      // the tuner
      const w = Math.min(560, A.W - 40), low = A.H < 520, h = low ? 58 : 82, X = (A.W - w) / 2, Y = low ? 62 : 164; o.fillStyle = 'rgba(253,235,230,.96)'; o.beginPath(); o.roundRect(X, Y, w, h, 20); o.fill(); o.save(); o.beginPath(); o.roundRect(X, Y, w, h, 20); o.clip(); const gap = low ? 46 : 58, r = low ? 15 : 19, cy = Y + (low ? 22 : 31), mid = A.W / 2, p = ((phase % 1) + 1) % 1;
      for (let k = -Math.ceil(w / gap / 2) - 1; k <= w / gap / 2 + 1; k++) { const fx = mid + (k + p) * gap; o.globalAlpha = Math.max(.12, 1 - Math.abs(fx - mid) / (w * .52)); o.drawImage(good ? A.stamps.gold : A.stamps.pink, fx - r, cy - r, 2 * r, 2 * r); } o.globalAlpha = 1; o.restore();
      const by = Y + h - (low ? 13 : 19), at = mid + Math.max(-1, Math.min(1, shown / 150)) * (w / 2 - 96); o.textBaseline = 'middle'; o.font = `600 ${low ? 13 : 15}px ui-rounded, "Hiragino Maru Gothic ProN", system-ui, sans-serif`; o.fillStyle = '#1d1b3a'; o.textAlign = 'left'; o.fillText(tr('tune.low'), X + 16, by); o.textAlign = 'right'; o.fillText(tr('tune.high'), X + w - 16, by); o.fillStyle = '#e7bfc3'; o.beginPath(); o.roundRect(mid - w / 2 + 88, by - 3, w - 176, 6, 3); o.fill(); o.fillStyle = '#d9a441'; const z = Math.max(5, tol / 150 * (w / 2 - 96)); o.beginPath(); o.roundRect(mid - z, by - 7, 2 * z, 14, 6); o.fill(); o.fillStyle = good ? '#1d1b3a' : '#bf2f2a'; o.beginPath(); o.arc(at, by, 7, 0, 7); o.fill();
    },
    get state() { return { s, cents, solved, over, bumps, first, left: todo(), L: [...L] }; },
  }; step(); return me;
}

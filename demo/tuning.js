// Tuning before a song: one bridge after another stands wrong, and the player slides it until the string is right, as koto players do before every piece.
// The feedback works like a strobe tuner: a row of blossoms drifts one way when the string is too low, the other way when it is too high, and stands still when it is in tune.
import { GEOM } from './koto-model.js';
const OFF = { easy: 10, normal: 7, full: 5 }, COUNT = { easy: 3, normal: 4, full: 6 };      // cents that still count as in tune; strings to tune
export function tuning({ c, level, right, stage, sound, say, pluck, done, calm, touch }) {
  const used = new Map(); for (const b of c.blossoms) used.set(b.lane, (used.get(b.lane) ?? 0) + 1);
  const picks = [...used].filter(([s]) => right[s] > GEOM.minL + .03 && right[s] < GEOM.maxL - .06).sort((a, b) => b[1] - a[1]).slice(0, COUNT[level] + 2).map(([s]) => s).sort(() => Math.random() - .5).slice(0, COUNT[level]).sort((a, b) => a - b);
  const L = [...right], tol = OFF[level]; let i = -1, cents = 0, phase = 0, shown = 0, calmFor = 0, held = false, next = 0, last = performance.now(), over = false, solved = 0;
  const put = s => { stage.lengths([...L]); sound.later({ type: 'move', s, L: L[s] }); }, measure = () => { const s = picks[i]; cents = 1200 * Math.log2(right[s] / L[s]); };
  for (const s of picks) { const off = (60 + 90 * Math.random()) * (Math.random() < .5 ? -1 : 1); L[s] = Math.min(GEOM.maxL, Math.max(GEOM.minL, right[s] * 2 ** (-off / 1200))); sound.later({ type: 'move', s, L: L[s] }); } stage.lengths([...L]);
  const step = () => { i++; if (i >= picks.length) return end(false); measure(); shown = cents; calmFor = 0; solved = 0; next = performance.now() + 500; stage.focus = GEOM.headX + right[picks[i]]; stage.show('tune'); if (i) say(`Good. ${picks.length - i} more.`, 1300); else say(touch ? 'Slide left or right until the blossoms stand still' : 'Tuning: drag left or right, or use the arrow keys, until the blossoms stand still'); };
  function end(skipped) { if (over) return; over = true; right.forEach((v, s) => { L[s] = v; sound.later({ type: 'move', s, L: v }); }); stage.lengths([...right]); say(skipped ? '' : 'Your koto is in tune.', 1500); if (skipped) return done(); stage.show('whole'); for (let k = 0; k < 13; k++) setTimeout(() => me.live && pluck(12 - k, .34), 250 + 62 * k); setTimeout(() => me.live && done(), 1900); }
  const me = {
    live: true, skip: () => end(true), stop() { over = true; me.live = false; },
    shift(metres) { if (over || solved) return; const s = picks[i]; L[s] = Math.min(GEOM.maxL, Math.max(GEOM.minL, L[s] - metres)); const was = cents; put(s); measure(); if (Math.abs(cents - was) > 2.5) calmFor = 0; },      // to the right = toward the plucking end = shorter = higher
    cents(d) { if (!over && !solved) me.shift(L[picks[i]] * (1 - 2 ** (-d / 1200))); }, hold(on) { held = on; if (on) return; next = Math.min(next, performance.now() + 60); }, again() { next = 0; },
    draw(o, A, ms) {
      const dt = Math.min(.05, (ms - last) / 1000); last = ms; if (over || i < 0) return; const s = picks[i], good = Math.abs(cents) <= tol;
      if (!solved) { if (good) { calmFor += dt; if (calmFor > (held ? .7 : .3)) { solved = ms; L[s] = right[s]; put(s); cents = 0; pluck(s, .6); stage.burst(s, 'perfect', 'In tune', GEOM.headX + right[s]); } } else calmFor = 0; if (ms > next && !solved) { next = ms + (held ? 900 : 1900); pluck(s, held ? .34 : .5); } } else if (ms - solved > 950) { step(); return; }
      shown += (cents - shown) * (1 - Math.exp(-dt * 14)); phase += dt * Math.sign(shown) * Math.min(3.2, (Math.abs(shown) < 1 ? 0 : .22) + Math.abs(shown) * .028) * (calm ? .4 : 1);
      // the string and its bridge
      const [x, y] = A.at(s, GEOM.headX + L[s]), [x0, y0] = A.at(s, GEOM.headX), col = good ? '#ffd45e' : '#fff7ee', far = Math.max(18, A.look.s * .030); o.lineCap = 'round'; o.strokeStyle = col; o.globalAlpha = .9; o.lineWidth = 4; o.beginPath(); o.moveTo(x0, y0); o.lineTo(x, y); o.stroke(); o.globalAlpha = 1;
      o.lineWidth = 4; o.strokeStyle = 'rgba(38,16,40,.75)'; for (const pass of [0, 1]) { if (pass) { o.lineWidth = 2.4; o.strokeStyle = col; } o.beginPath(); o.ellipse(x, y + far * .35, far, far * 1.15, 0, 0, 7); o.stroke(); if (!good) { const d = cents < 0 ? 1 : -1, a = x + d * (far + 12), b = a + d * 34; o.beginPath(); o.moveTo(a, y); o.lineTo(b, y); o.moveTo(b - d * 11, y - 9); o.lineTo(b, y); o.lineTo(b - d * 11, y + 9); o.stroke(); } }
      if (level === 'easy' && !good) { const [tx, ty] = A.at(s, GEOM.headX + right[s]); o.globalAlpha = .55 + .3 * Math.sin(ms / 260); o.setLineDash([5, 6]); o.strokeStyle = '#ffd45e'; o.lineWidth = 2.4; o.beginPath(); o.ellipse(tx, ty + far * .35, far, far * 1.15, 0, 0, 7); o.stroke(); o.setLineDash([]); o.globalAlpha = 1; }
      // the tuner
      const w = Math.min(560, A.W - 40), low = A.H < 520, h = low ? 58 : 82, X = (A.W - w) / 2, Y = low ? 62 : 164; o.fillStyle = 'rgba(253,235,230,.96)'; o.beginPath(); o.roundRect(X, Y, w, h, 20); o.fill(); o.save(); o.beginPath(); o.roundRect(X, Y, w, h, 20); o.clip(); const gap = low ? 46 : 58, r = low ? 15 : 19, cy = Y + (low ? 22 : 31), mid = A.W / 2, p = ((phase % 1) + 1) % 1;
      for (let k = -Math.ceil(w / gap / 2) - 1; k <= w / gap / 2 + 1; k++) { const fx = mid + (k + p) * gap; o.globalAlpha = Math.max(.12, 1 - Math.abs(fx - mid) / (w * .52)); o.drawImage(good ? A.stamps.gold : A.stamps.pink, fx - r, cy - r, 2 * r, 2 * r); } o.globalAlpha = 1; o.restore();
      const by = Y + h - (low ? 13 : 19), at = mid + Math.max(-1, Math.min(1, shown / 150)) * (w / 2 - 96); o.textBaseline = 'middle'; o.font = `600 ${low ? 13 : 15}px ui-rounded, "Hiragino Maru Gothic ProN", system-ui, sans-serif`; o.fillStyle = '#1d1b3a'; o.textAlign = 'left'; o.fillText('Too low', X + 16, by); o.textAlign = 'right'; o.fillText('Too high', X + w - 16, by); o.fillStyle = '#e7bfc3'; o.beginPath(); o.roundRect(mid - w / 2 + 88, by - 3, w - 176, 6, 3); o.fill(); o.fillStyle = '#d9a441'; const z = Math.max(5, tol / 150 * (w / 2 - 96)); o.beginPath(); o.roundRect(mid - z, by - 7, 2 * z, 14, 6); o.fill(); o.fillStyle = good ? '#1d1b3a' : '#bf2f2a'; o.beginPath(); o.arc(at, by, 7, 0, 7); o.fill();
    },
    get state() { return { i, s: picks[i], cents, picks, solved }; },
  }; step(); return me;
}

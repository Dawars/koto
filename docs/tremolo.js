// How a player's hands make fast repeated strokes and left-hand plucks. Measured on seven recordings (README, "Tremolo and left-hand plucks").
// It only writes n.play = { dt, gain, opt, bend } on the notes; note-events.js plays it. The same piece always gets the same "chance", so it always sounds the same.
// `times`: factors on the pick settings of the chosen koto, so each koto keeps its own colour.
export const FINGER = { pluckPos: 0.045, times: { pluckForce: 0.58, release: 1.83, scrape: 0.36 } };          // a soft finger, 3.5 to 6 cm from the end of the string, instead of the pick
export const STROKE = { contact: 23, grip: 0.5, rattle: 0.1, times: { pluckPos: 1.26, release: 1.08, scrape: 1 } };    // the pick lies on the string for 23 ms before it lets go
const FAST = 0.16, LEAST = 4, UP = 1.6, db = v => 10 ** (v / 20), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
// chance between -1 and 1, bell shaped, from a time and a number: not from what was played before, so it does not matter where you start
export function chance(t, k) { let h = Math.imul(Math.round(t * 1000) + 1, 0x9e3779b1) ^ Math.imul(k + 1, 0x85ebca6b), s = 0; for (let i = 0; i < 3; i++) { h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39); h ^= h >>> 15; s += (h >>> 0) / 4294967296; } return s / 1.5 - 1; }

// Long tones breathe: they rise, stay, and fade before the next one, dB. Tones longer than about 4 s do so several times.
function breath(t, A, B, lone) {
  const n = Math.max(1, Math.round((B - A) / 3.2)), q = clamp((t - A) / (B - A), 0, 0.9999) * n, i = Math.floor(q), v = q - i, up = 6 * (1 + 0.4 * chance(A, 70 + i)), down = (lone && i === n - 1 ? 9 : 6) * (1 + 0.4 * chance(A, 90 + i));
  return 1.5 - up * (1 - ease(v / 0.35)) - down * ease((v - 0.65) / 0.35);
}

// Runs: at least four strokes on one string, less than 0.16 s apart, at the same pitch.
export function runs(notes) {
  const open = new Map(), all = [];
  for (const n of notes) { const r = open.get(n.s), l = r?.at(-1), plain = n.tech !== 'harmonic' && !n.curve?.length && n.hand !== 'left'; if (plain && l && n.t - l.t < FAST && n.t > l.t && n.start === l.start) r.push(n); else if (plain) { const q = [n]; open.set(n.s, q); all.push(q); } else open.delete(n.s); }
  return all.filter(r => r.length >= LEAST);
}
export function shape(p, { shake = true } = {}) {
  const notes = p.notes, found = runs(notes), inRun = new Set(found.flat()), pass = [];
  for (const n of notes) { delete n.play; if (n.hand === 'left' && n.tech !== 'harmonic') n.play = { opt: FINGER }; else if (n.kind === 'up' && !inRun.has(n)) n.play = { opt: { times: { scrape: UP } } }; }
  for (const r of found) { const a = r[0].t, g = (r.at(-1).t - a) / (r.length - 1), b = r.at(-1).t + g, q = pass.at(-1); if (q && a < q.b + FAST) { q.runs.push(r); q.b = Math.max(q.b, b); } else pass.push({ a, b, g, runs: [r] }); }      // runs that overlap or follow at once are one passage
  for (const { a, b, g, runs: R } of pass) {
    const at = [...new Set(R.flatMap(r => [r[0].t, r.at(-1).t + g]))].sort((x, y) => x - y).filter((t, i, v) => !i || t - v[i - 1] > 2 * g), long = b - a > 1.2, tune = R.length > 1;      // fixed moments: every new tone of the tune stays on its beat
    // A written tremolo has equal gaps and equal force. Notes taken from a recording already have their own: those stay.
    const even = R.every(r => { const d = r.slice(1).map((n, i) => n.t - r[i].t).sort((x, y) => x - y), m = d[d.length >> 1]; return d.filter(v => Math.abs(v - m) < 0.0025).length > 0.8 * d.length; }), flat = R.every(r => r.filter(n => n.vel === r[1].vel).length > 0.8 * r.length);
    const beats = [...new Set(R.flatMap(r => r.map(n => n.t)))].sort((x, y) => x - y).filter((t, i, v) => !i || t - v[i - 1] > 0.01), others = notes.filter(n => !inRun.has(n) && n.t > a + 0.05 && n.t < b - 0.05), sing = shake && !tune && !others.length && b - a > 1.5 && R[0].some(n => n.kind === 'trem');
    for (const r of R) r.forEach((n, i) => {
      const j = Math.max(0, at.findLastIndex(t => t <= n.t + 1e-6)), A = at[j], B = at[j + 1] ?? b, up = beats.findLastIndex(t => t <= n.t + 1e-6) % 2 === 1, c = j => chance(n.t, j), own = j => chance(n.t, j + 10 * (n.s + 1)); let dt = 0, l = 0;
      if (even) {
        const v = clamp((n.t - A) / (B - A), 0, 1), w = B - A > 1 ? (tune ? (j ? 0.03 : 0.22) : -0.1) : 0;      // a swelling first tone gets faster, a single long tone slows down at its end
        dt = w * (B - A) * v * (1 - v) * (w < 0 ? v * 1.6 : 1) + (B - A > 1.5 ? 0.05 * v * (1 - v) * Math.sin(6.28 * ((n.t - A) / 2.3 + chance(A, 8))) : 0) + (n.t > A + g / 2 ? g * (0.015 * (up ? 1 : -1) + 0.12 * c(1)) : 0);
      }
      if (flat) {
        l = 2 * own(2) + (up ? -0.3 : 0.3) - (r.at(-1).kind === 'trem' ? 3 : 0);      // written tremolos were louder than any of three players makes them
        if (long) l += (B - A > 1 ? breath(n.t, A, B, !tune) : 0) - (tune && !j ? 6 * (1 - ease((n.t - a) / Math.min(1.4, at[1] - a))) : 0);      // a tune starts from very soft
      }
      const m = (up ? UP : 1) * db(2.5 * own(4));      // the back stroke scrapes more
      n.play = { dt, gain: db(l), opt: !i ? {} : {      // the first stroke on a string is an ordinary pluck
         contact: STROKE.contact * (1 + 0.25 * own(5)), grip: STROKE.grip, rattle: STROKE.rattle * m / db(1.5), times: { scrape: STROKE.times.scrape * m, pluckPos: STROKE.times.pluckPos * (1 + 0.3 * own(6)), release: STROKE.times.release * (1 + 0.35 * own(7)) } } };
    });
    if (sing) sway(R[0], a, b);
  } return p;
}
// Left hand on a long single tone (yuri): the string is pushed and let go about five times a second, up to 0.9 half tones, after a moment of rest, and calms down before the end.
function sway(r, a, b) {
  const T = b - a, from = a + clamp(0.2 * T, 0.35, 0.9), to = b - 0.1; let ph = 0, t = from, last = -1; const path = [];
  while (t < to) { const c = Math.floor(ph); if (c !== last) last = c; const rate = 4.9 * (1 + 0.16 * chance(a, 20 + c)), d = 0.9 * (1 + 0.14 * chance(a, 60 + c)) * ease((t - from) / 0.55 + 0.15) * (1 - 0.75 * ease((t - to + 0.7) / 0.7)); path.push([t, d * (0.5 - 0.5 * Math.cos(2 * Math.PI * ph))]); t += 0.0125; ph += 0.0125 * rate; }
  path.push([to, 0]); r.forEach((n, i) => { const end = r[i + 1]?.t ?? Infinity; n.play.bend = path.filter(q => q[0] >= n.t && q[0] < end).map(([x, d]) => [x - n.t, d]); if (n.t > from) n.play.held = true; });
}

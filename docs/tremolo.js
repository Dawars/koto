// How a player's hands make fast repeated strokes and left-hand plucks. Measured on seven recordings (README, "Tremolo and left-hand plucks").
// It only writes n.play = { dt, gain, opt, bend } on the notes; note-events.js plays it. The same seed always gives the same "chance", so a piece sounds the same again; the pages draw a new seed every time it is played.
// `times`: factors on the pick settings of the chosen koto, so each koto keeps its own colour.
export const FINGER = { pluckPos: 0.045, times: { pluckForce: 0.58, release: 1.83, scrape: 0.36 }, bare: true };          // a soft finger, 3.5 to 6 cm from the end of the string, instead of the pick. `bare` tells the light version to take off the high tones
export const STROKE = { contact: 23, grip: 0.5, rattle: 0.1, times: { pluckPos: 1.26, release: 1.08, scrape: 1 } };    // the pick lies on the string for 23 ms before it lets go
const FAST = 0.16, LEAST = 4, UP = 1.6, db = v => 10 ** (v / 20), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ease = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
// Plucking without the pick (it fell off): the same soft touch as the left hand, at the usual place of the right one.
export const THUMB = { ...FINGER, pluckPos: 0.025 };
// chance between -1 and 1, bell shaped, from a time and a number: not from what was played before, so it does not matter where you start
export function chance(t, k) { let h = Math.imul(Math.round(t * 1000) + 1, 0x9e3779b1) ^ Math.imul(k + 1, 0x85ebca6b), s = 0; for (let i = 0; i < 3; i++) { h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39); h ^= h >>> 15; s += (h >>> 0) / 4294967296; } return s / 1.5 - 1; }

// Tremolo is a matter of taste, so every long tone gets its own manner. Each number walks through 0..1 in big steps: neighbours always differ clearly, and nothing comes back soon.
const STEPS = [0.618, 0.414, 0.732, 0.236, 0.646, 0.317, 0.586, 0.449], mix = (a, b, q) => a + (b - a) * q;
function manner(seed, k) {
  const q = STEPS.map((d, i) => (0.5 + 0.5 * chance(seed, 100 + i) + k * d) % 1);
  return { peak: q[0], deep: mix(3, 19, q[1]), pace: mix(-0.24, 0.24, q[2]), from: 2 ** mix(-0.8, 0.8, q[3]), to: 2 ** mix(-0.8, 0.8, q[4]), pair: 5 * q[5] ** 2.5, loose: mix(0.07, 0.16, q[6]), soft: 2 ** mix(-0.5, 0.5, q[7]) };
}      // where it is loudest, how far it swells (dB), faster or slower, where the hand starts and ends on the string, how much every second stroke stands out (dB), how uneven, how soft the touch

// the swell of one manner, dB, at v = 0..1
const swell = (m, v) => Math.min(0.4 * m.deep, 3.5) - m.deep * ease(v < m.peak ? (m.peak - v) / Math.max(m.peak, 0.35) : (v - m.peak) / Math.max(1 - m.peak, 0.35));

// Runs: at least four strokes on one string, less than 0.16 s apart, at the same pitch.
export function runs(notes) {
  const open = new Map(), all = [];
  for (const n of notes) { const r = open.get(n.s), l = r?.at(-1), plain = n.tech !== 'harmonic' && !n.curve?.length && n.hand !== 'left' && !n.bare; if (plain && l && n.t - l.t < FAST && n.t > l.t && n.start === l.start) r.push(n); else if (plain) { const q = [n]; open.set(n.s, q); all.push(q); } else open.delete(n.s); }
  return all.filter(r => r.length >= LEAST);
}
// seed and turn: which manners come, in which order. Without them the piece itself decides.
export function shape(p, { shake = true, seed, turn: first = 0 } = {}) {
  const notes = p.notes, found = runs(notes), inRun = new Set(found.flat()), pass = [], shift = seed ?? 0;
  for (const n of notes) { delete n.play; if (n.hand === 'left' && n.tech !== 'harmonic') n.play = { opt: FINGER }; else if (n.kind === 'up' && !inRun.has(n)) n.play = { opt: { times: { scrape: UP } } }; }
  for (const r of found) { const a = r[0].t, g = (r.at(-1).t - a) / (r.length - 1), b = r.at(-1).t + g, q = pass.at(-1); if (q && a < q.b + FAST) { q.runs.push(r); q.b = Math.max(q.b, b); } else pass.push({ a, b, g, runs: [r] }); }      // runs that overlap or follow at once are one passage
  let count = first, turn = first; seed ??= found[0]?.[0].t ?? 0;
  for (const { a, b, g, runs: R } of pass) {
    const at = [...new Set(R.flatMap(r => [r[0].t, r.at(-1).t + g]))].sort((x, y) => x - y).filter((t, i, v) => !i || t - v[i - 1] > 2 * g), tune = R.length > 1, parts = at.slice(0, -1).flatMap((A, i) => { const B = at[i + 1], n = Math.max(1, Math.round((B - A) / 3.2)); let was; return Array.from({ length: n }, (_, k) => { const m = manner(seed, count++), step = was ? swell(was, 1) - swell(m, 0) : 0; if (was) m.from = was.to; was = m; return { A: A + (B - A) * k / n, D: (B - A) / n, m, step }; }); });      // fixed moments: every new tone of the tune stays on its beat. Tones longer than about 5 s change their manner on the way, without a jump
    // A written tremolo has equal gaps and equal force. Notes taken from a recording already have their own: those stay.
    const even = R.every(r => { const d = r.slice(1).map((n, i) => n.t - r[i].t).sort((x, y) => x - y), m = d[d.length >> 1]; return d.filter(v => Math.abs(v - m) < 0.0025).length > 0.8 * d.length; }), flat = R.every(r => r.filter(n => n.vel === r[1].vel).length > 0.8 * r.length);
    const beats = [...new Set(R.flatMap(r => r.map(n => n.t)))].sort((x, y) => x - y).filter((t, i, v) => !i || t - v[i - 1] > 0.01), others = notes.filter(n => !inRun.has(n) && n.t > a + 0.05 && n.t < b - 0.05), sing = shake && !tune && !others.length && b - a > 1.5 && R[0].some(n => n.kind === 'trem');
    for (const r of R) r.forEach((n, i) => {
      const { A, D, m, step } = parts.findLast(q => q.A <= n.t + 1e-6) ?? parts[0], v = clamp((n.t - A) / D, 0, 1), size = clamp((D - 0.3) / 1.2, 0, 1), up = beats.findLastIndex(t => t <= n.t + 1e-6) % 2 === 1, own = j => chance(n.t + shift, j + 10 * (n.s + 1)); let dt = 0, l = 0;
      if (even) dt = size * m.pace * Math.min(1, 2.4 / D) * D * v * (1 - v) + (n.t > A + g / 2 ? g * (0.015 * (up ? 1 : -1) + m.loose * chance(n.t + shift, 1)) : 0);
      if (flat) l = 2 * own(2) + (up ? -0.5 : 0.5) * m.pair - (r.at(-1).kind === 'trem' ? 3 : 0) + size * (swell(m, v) + step * (1 - ease(v / 0.4)));      // written tremolos were louder than any of three players makes them
      const hiss = (up ? UP : 1) * db(2.5 * own(4)), hand = m.from * (m.to / m.from) ** ease(v);      // the back stroke scrapes more; the hand wanders along the string, and plucks more gently where the string gives way more
      n.play = { dt, gain: db(l) * (flat ? hand ** -0.8 : 1), opt: !i ? {} : {      // the first stroke on a string is an ordinary pluck
         contact: STROKE.contact * (1 + 0.25 * own(5)), grip: STROKE.grip, rattle: STROKE.rattle * hiss / db(1.5), times: { scrape: STROKE.times.scrape * hiss, pluckPos: STROKE.times.pluckPos * hand * (1 + 0.3 * own(6)), release: STROKE.times.release * m.soft * (1 + 0.35 * own(7)) } } };
    });
    if (sing) sway(R[0], a, b, (0.5 + 0.5 * chance(seed, 120) + turn++ * 0.618) % 1);
  } return p;
}
// Left hand on a long single tone (yuri): the string is pushed and let go 4 to 6 times a second after a moment of rest, and calms down before the end. `q`: in about 2 of 5 tones the hand stays still, in the others it goes from shallow to nearly a half tone.
function sway(r, a, b, q) {
  if (q < 0.4) return;
  const T = b - a, x = (q - 0.4) / 0.6, from = a + clamp(mix(0.45, 0.15, x) * T, 0.35, 1.6), to = b - 0.1, speed = mix(4.3, 5.4, (x * 2.6) % 1), deep = mix(0.35, 1, x); let ph = 0, t = from; const path = [];
  while (t < to) { const c = Math.floor(ph), d = deep * (1 + 0.14 * chance(a, 60 + c)) * ease((t - from) / 0.55 + 0.15) * (1 - 0.75 * ease((t - to + 0.7) / 0.7)); path.push([t, d * (0.5 - 0.5 * Math.cos(2 * Math.PI * ph))]); t += 0.0125; ph += 0.0125 * speed * (1 + 0.16 * chance(a, 20 + c)); }
  path.push([to, 0]); r.forEach((n, i) => { const end = r[i + 1]?.t ?? Infinity; n.play.bend = path.filter(q => q[0] >= n.t && q[0] < end).map(([x, d]) => [x - n.t, d]); if (n.t > from) n.play.held = true; });
}

// A drawn variant: another manner, other small unevenness, and the hand sways or not.
export const draw = (rnd = Math.random) => ({ seed: 1 + Math.floor(rnd() * 1e5) / 10, turn: Math.floor(rnd() * 1e4) });
// The strokes of one tremolo in a song of the game: string, start and length in seconds. Every call draws a variant.
// strings: several strings at once, with one finger on each. Every finger keeps its own pace, as fingers do. Each is a little softer, and no left hand sways.
export const EACH = 0.085, TWO = .76; export function roll({ s, t, len, vel = .6, start = 0, strings }, pick = draw()) {
  if (strings?.length > 1) return strings.flatMap((s, k) => roll({ s, t: t + k * .02, len: len - k * .02, vel: vel * TWO }, k ? draw() : pick).map(q => ({ ...q, play: { ...q.play, bend: [], held: false } }))).sort((a, b) => a.t - b.t);
  const n = Math.max(LEAST, Math.round(len / EACH)), notes = Array.from({ length: n }, (_, i) => ({ s, t: t + i * len / n, vel, start, curve: [], tech: 'plain', kind: 'trem', next: i < n - 1 ? t + (i + 1) * len / n : Infinity })); return shape({ notes }, pick).notes;
}

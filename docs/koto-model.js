// Koto physical model: parameters and pure functions shared by the audio engine, the page and the tests.
// Evidence tags: [P] published for koto or paulownia, [B] borrowed from another instrument, [A] assumed here,
// [F] fitted to four recorded kotos at once (calibration/fit_multi.py); several settings trade off, so each single value is uncertain.

import { JI } from './ji.js';
export const STEADY = { rise: 2.5, fall: .15, eye: [.2126, .7152, .0722], shown: .784 };      // how fast the glow may change, so that it never flashes: glow-light.js. Here, because every way of drawing it loads this file
export const WAVE = 96;      // points of a wave on a string that the engine hands to the picture (koto-engine.js, KOTO_WAVE in engine/koto.c). Here, so that the picture does not need the engine
export const NS = 13;                 // strings
export const RESONANCES = 720;         // of the 3D koto, below 5 kHz
export const NP = 26;                 // bridge ports: 13 up-down, then 13 sideways

export const GEOM = {
  length: 1.84, width: 0.246,         // [P] Kimi Coaldrake's koto (2020)
  headX: 0.09,                        // [A] fixed bridge (ryukaku) to the player's end. On her koto it is 10.9 cm (CT picture); the pictures for the right end are made for 9
  total: 1.50,                        // [P] string length between the fixed bridges: the left one 22.3 cm from the end in the CT picture, 22.7 on a photo of another modern koto, 12.5 % of the length on three old ones (Nogawa 2011)
  stringPitch: 0.0175,                // [A] spacing between strings
  minL: 0.15, maxL: 1.32,             // [P] speaking length about 0.16-1.3 m (Chinen 2011)
};

// The shape of the wood, the same numbers as body-4 in body_fem/versions.py (test/shape.test.mjs compares both with the calculated koto): Kimi Coaldrake's koto, measured in the CT pictures of her paper (2020, figure 1). x: metres from the player's end.
// A table of [x, value], smoothed over 6 cm so that the light runs evenly over the wood.
const along = rows => { const at = x => { const k = Math.max(1, rows.findIndex(r => r[0] >= x)), [a, b] = [rows[k - 1], rows[k]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }, end = GEOM.length, N = 184, t = Array.from({ length: N + 1 }, (_, i) => { let v = 0; for (let k = -3; k <= 3; k++) { const x = i * end / N, d = Math.min(x, end - x, .01 * Math.abs(k)) * Math.sign(k); v += at(x + d) / 7; } return v; }); return x => { const u = Math.min(N - 1e-9, Math.max(0, x / end * N)), i = Math.floor(u); return t[i] + (t[i + 1] - t[i]) * (u - i); }; };
export const SHAPE = {
  half: along([[0, .1197], [.45, .123], [.8, .1199], [1, .1199], [1.3, .1162], [1.6, .1119], [1.84, .1076]]),      // half the width
  high: along([[0, .076], [.044, .078], [.14, .082], [.27, .0855], [.40, .088], [.55, .089], [.77, .0885], [1, .084], [1.17, .080], [1.33, .0766], [1.5, .0742], [1.69, .0733], [1.84, .072]]),      // height of the body in the middle, without the bow
  thick: along([[0, .029], [.14, .029], [.27, .0305], [.40, .0315], [.50, .0375], [.60, .038], [.75, .0385], [.85, .037], [1, .0363], [1.15, .0343], [1.3, .0323], [1.4, .0305], [1.5, .0275], [1.6, .0266], [1.84, .0266]]),      // the shell in the middle
  low: x => .028 * (1 - (2 * x / GEOM.length - 1) ** 2),      // the bow: how high the underside is
  back: .0113, bars: [.427, .807, 1.187, 1.556], bar: [.030, .012], wall: [.069, .011],      // thickness of the back; the middles of the four bars, their width and height; the closed wall near the player: middle, thickness
  top(x, y) { const H = SHAPE.high(x), v = Math.min(1, Math.abs(y) / SHAPE.half(x)), side = .045 * H / .085; return side + (H - side) * (1 - v * v) + SHAPE.low(x); },
};

export const STRING = {
  tension: 147, mu: 0.00105,          // [P] N, kg/m: monofilament polyester (Chinen 2011)
  diameter: 0.0011,                   // [A]
  E: 10e9,                            // [A] Pa
};

export const DEFAULTS = {
  tanDelta: 0.00767,   // [F] loss in bending the string
  stringLoss: 0.000251,// [F] steady loss factor of the twisted polyester (one koto measured alone gave 0.0006)
  airLoss: 1,          // [F] drag of the air on the string, relative to the formula for a smooth one. From 409 tones that ring for 1-6 s (README, "How long tones ring")
  pluckPos: 0.0115,    // [F] m from the fixed bridge
  pluckAngle: 71.9,    // [F] degrees from the top plate (published approximation: 45)
  pluckForce: 5.9,     // [P] N (Shimizu 2012)
  release: 0.464,      // [F] ms, how sharply the pick lets go
  mobility: 0.681,     // [F] multiplies every body admittance
  bodyQ: 1,            // [A] multiplies every body Q
  jointLoss: 0.0297,   // [F] mesh body: loss in glue joints and supports, added to the computed wood and sound losses
  scrape: 0.00553,     // [F] pick noise on the string, relative to the pull
  rubForce: 0.23,      // [F] N, one ridge of the string against the side of the pick, at 1 m/s (scrape; this and the next seven from two recordings)
  rubRidge: 0.0012,    // [M] m between two ridges of the twisted string: 1.2 string widths in a close-up photo
  rubUneven: 0.1,      // [F] how unevenly the ridges follow each other
  rubEdge: 930,        // [F] Hz, how sharp one click is
  rubLow: 350,         // [F] Hz, below this the ridges hardly push
  rubHiss: 0.2,        // [F] share of plain friction noise
  rubRise: 3,          // [F] ms, how quickly the hand gets going, and leaves
  rubTug: 0.06,        // [F] N, the tug as the pick leaves: after it the string rings
  rubHold: 0.25,       // [F] how firmly the pick stops the string (1 = completely)
  hiss: 7.04,          // [F] loudness of body sound above 5 kHz
  ji: 'plastic',       // [P] real outline and weight, 25 g (body_fem/ji.py); or 'ivory', the same shape in the old material [A]
  footStiff: 1.05e7,   // [F] N/m, springiness of the paulownia under one foot (computed from the wood: 2.4 to 5e6)
  bridgeQ: 0.723,      // [F] how sharp those two resonances are
  path: 'two',         // 'string' | 'one' | 'two'
};

export const waveSpeed = (semis = 0) => Math.sqrt(STRING.tension / STRING.mu) * 2 ** (semis / 12);
export const Z0 = Math.sqrt(STRING.tension * STRING.mu);
export const lengthFor = f => waveSpeed() / (2 * f);
export const freqFor = (L, semis = 0) => waveSpeed(semis) / (2 * L);

// How hard to pluck at a place (m from the end), so that it is about as loud as at the usual place. Made up: README, "Notes to the code"
export const evenly = (pos, from = DEFAULTS.pluckPos) => pos ? (from / pos) ** .8 : 1, forceAt = (v, pos, from) => Math.min(v * evenly(pos, from), Math.max(v, 1.3));      // forceAt: the same, but no place asks for more than 1.3
// USUAL: where the rings are, m from the end bridge. placeFor: the place for the sound, for a hand so far from there
export const USUAL = .055, placeFor = on => on >= 0 ? DEFAULTS.pluckPos + on : .006 + (USUAL + Math.max(-USUAL, on)) * (DEFAULTS.pluckPos - .006) / USUAL;

// [P] intervals in semitones from string 1; string 1 = D4 is a choice that fits the 47.5 cm bridge position of string 7
export const TUNINGS = {
  hirajoshi: { label: 'Hirajōshi', steps: [0, -7, -5, -4, 0, 1, 5, 7, 8, 12, 13, 17, 19] },
  kumoi: { label: 'Kumoijōshi', steps: [0, -7, -6, -2, 0, 1, 5, 6, 10, 12, 13, 17, 18] },
};
export const D4 = 293.665;
export const tuningLengths = key => TUNINGS[key].steps.map(s => lengthFor(D4 * 2 ** (s / 12)));

// Loss factor 1/Q of one partial: air drag plus bending loss in the string material.
export function stringLoss(f, tanDelta, airLoss = DEFAULTS.airLoss) {
  const rho = STRING.mu / (Math.PI * STRING.diameter ** 2 / 4);
  const M = STRING.diameter / 4 * Math.sqrt(2 * Math.PI * f / 1.5e-5);
  const air = 1.2 / rho * (2 * Math.SQRT2 * M + 1) / (M * M) * airLoss;   // [B] euphonics 5.4.5, without its factor for guitar strings (diameter in mm + 0.2)
  const k = 2 * Math.PI * f / waveSpeed();
  const EI = STRING.E * Math.PI * STRING.diameter ** 4 / 64;
  return air + tanDelta * EI * k * k / (STRING.tension + EI * k * k);
}

// Stiffness makes high partials sharp: f_n = n f0 sqrt(1 + B n^2). With E = 10 GPa this matches a recorded koto within a few cents.
export const inharmonicity = L => Math.PI ** 3 * STRING.E * STRING.diameter ** 4 / (64 * STRING.tension * L * L);
// Two equal first-order allpass filters per round trip, y = a x + x1 - a y1, giving low partials a longer trip than high ones.
export function stiffFilter(f0, L, fs, loss) {                                  // the loss filter already bends partials a little, so only the rest is added
  const B = inharmonicity(L), n = Math.max(2, Math.floor(4500 / f0)), trip = k => fs / (f0 * Math.sqrt((1 + B * k * k) / (1 + B)));
  const pd = (a, f) => { const w = 2 * Math.PI * f / fs; return 2 * (w - 2 * Math.atan2(a * Math.sin(w), 1 + a * Math.cos(w)) * 1) / w; };
  const fn = fs * n / trip(n), want = trip(1) - trip(n) - (loss.delay - loss.delayAt(fn)); let lo = -0.95, hi = 0;
  for (let i = 0; i < 45; i++) { const a = (lo + hi) / 2; if (pd(a, f0) - pd(a, fn) > want) lo = a; else hi = a; }
  const a = (lo + hi) / 2; return { a, delay: pd(a, f0) };
}

// One-pole loss filter for a round trip of frequency f0: y = b*x + a*y1. Never amplifies.
export function lossFilter(f0, tanDelta, fs, steady = 0, airLoss = DEFAULTS.airLoss) {
  const target = f => Math.exp(-Math.PI * (f / f0) * (stringLoss(f, tanDelta, airLoss) + steady));
  const fh = Math.min(12 * f0, 7000), g1 = target(f0), gh = target(fh);
  const c1 = Math.cos(2 * Math.PI * f0 / fs), ch = Math.cos(2 * Math.PI * fh / fs);
  const mag = (a, c) => (1 - a) / Math.sqrt(1 + a * a - 2 * a * c);
  let lo = 0, hi = 0.95;
  for (let i = 0; i < 50; i++) { const a = (lo + hi) / 2; if (mag(a, ch) / mag(a, c1) > gh / g1) lo = a; else hi = a; }
  const a = (lo + hi) / 2, g = Math.min(0.99999, g1 / mag(a, c1));
  const delayAt = f => { const w = 2 * Math.PI * f / fs; return Math.atan2(a * Math.sin(w), 1 - a * Math.cos(w)) / w; };   // samples
  return { a, b: g * (1 - a), delay: delayAt(f0), delayAt, target, mag: f => g * mag(a, Math.cos(2 * Math.PI * f / fs)) };
}

// ---- body ------------------------------------------------------------------------------------
// Free-free beam shape with m nodal lines, rms about 1 (m >= 2).
function beam(m, u) {
  if (m === 0) return 1;
  if (m === 1) return Math.sqrt(3) * (2 * u - 1);
  const b = (m - 0.5) * Math.PI;
  return Math.exp(-b * u) + Math.SQRT2 * Math.cos(b * u + Math.PI / 4) + (m % 2 ? -1 : 1) * Math.exp(-b * (1 - u));
}

// Frequencies: the whole koto, as Coaldrake 2020 (J. Acoust. Soc. Am. 148, 3153) calculated it and partly measured it [P]. Until December 2026 the list held 132, 181, 211, 365, 405 and
// 451 Hz, which are tones of Ando's loose back and top plates, not of a koto. Only the shapes at 100 Hz (bending) and 184 Hz (twisting) are published; the others are those of our own
// 3-D koto (body_fem/), paired by kind and order [A]. All masses, Qs and radiation gains are assumed [A].
const NAMED = [
  { f: 85, mass: 3.0, air: true, m: 1, rad: 1.0, name: 'air in the box, one half wave' },
  { f: 100, mass: 6.6, m: 2, n: 0, rad: 0.8, name: 'whole body bending, 2 still lines' },
  { f: 157, mass: 3.0, air: true, m: 2, rad: 0.6, name: 'air in the box, two half waves' },
  { f: 184, mass: 6.6, m: 1, n: 1, rad: 0.4, name: 'twisting' },
  { f: 202, mass: 6.6, m: 3, n: 0, rad: 0.6, name: 'whole body bending, 3 still lines' },
  { f: 259, mass: 6.6, m: 4, n: 0, rad: 0.5, name: 'shell and air together' },
  { f: 268, mass: 6.6, m: 2, n: 1, rad: 0.4, name: 'bending sideways, with a twist' },
  { f: 286, mass: 6.6, m: 2, n: 1, rad: 0.4, name: 'twisting, 2 still lines' },
  { f: 304, mass: 6.6, m: 4, n: 0, rad: 0.6, name: 'whole body bending, 4 still lines' },
  { f: 352, mass: 6.6, m: 3, n: 1, rad: 0.4, name: 'twisting, 3 still lines' },
  { f: 362, mass: 4.5, m: 0, n: 2, rad: 0.8, name: 'shell flexing across its width' },
  { f: 398, mass: 4.5, m: 3, n: 0, rad: 0.8, name: 'shell flexing, 3 still lines' },
  { f: 411, mass: 4.5, m: 5, n: 0, rad: 0.8, name: 'shell flexing, 5 still lines' },
  { f: 444, mass: 4.5, m: 4, n: 1, rad: 0.6, name: 'twisting, 4 still lines' },
  { f: 492, mass: 4.5, m: 4, n: 0, rad: 0.9, name: 'shell flexing, 4 still lines' },
];

export function sketchBody(count = 64) {
  let seed = 20261218;
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const modes = NAMED.map(d => ({ ...d, known: true }));
  // Filler above 500 Hz [A]: the real koto has modes here but none are published.
  const n = Math.max(0, count - modes.length), step = 3600 / Math.max(1, n);
  for (let i = 0; i < n; i++) {
    const f = 500 + (i + 0.2 + 0.6 * rnd()) * step;
    modes.push({ f, mass: 4, m: 2 + Math.floor(rnd() * 4 + f / 450), n: Math.floor(rnd() * 4), rad: 0.5 + 0.7 * rnd(), known: false });
  }
  for (const k of modes) {
    k.Q = k.air ? 20 : k.f < 100 ? 15 : k.f < 500 ? 30 : 40;                   // [A] from harp and piano ranges [B]
    const s = rnd() < 0.5 ? -1 : 1, spread = Math.min(1, k.f / 1500) * (rnd() - 0.5) * 1.2;
    k.rad *= 1 / Math.hypot(1, 700 / k.f);                                      // weak sound below about 700 Hz
    k.radL = k.rad * (k.f < 300 ? 1 : s) * (1 + spread);
    k.radR = k.rad * (k.f < 300 ? 1 : s) * (1 - spread);
  }
  return { kind: 'sketch', modes };
}

// Body computed from the 3-D koto mesh (body_fem/): one Float32/Int16 file. Ports are stored at bridge positions along the koto.
export function meshBody(buffer) {
  const h = new Float32Array(buffer, 0, 4), K = h[0], NX = h[1], v = new Float32Array(buffer, 16, 9 * K), q = new Int16Array(buffer, 16 + 36 * K, K * NP * NX), modes = [];
  for (let k = 0; k < K; k++) { const c = i => v[i * K + k]; modes.push({ f: c(0), wood: c(1), rad: c(2), air: c(3), mass: 1, aL: c(4), bL: c(5), aR: c(6), bR: c(7), tab: q.subarray(k * NP * NX, (k + 1) * NP * NX), top: c(8) / 32767, NX, x0: h[2], dx: h[3], known: true }); }
  return { kind: 'mesh', modes };
}
// The same koto standing somewhere else (body-stand.bin, body-desk.bin): other sound towards the listener, and new shapes for the lowest resonances.
export function placeBody(body, buffer) {
  const h = new Float32Array(buffer, 0, 4), K = h[0], NX = h[1], n = h[2], v = new Float32Array(buffer, 16, 9 * K), q = new Int16Array(buffer, 16 + 36 * K, n * NP * NX);
  return { ...body, modes: body.modes.map((m, k) => { const c = i => v[i * K + k]; return { ...m, f: c(0), wood: c(1), rad: c(2), air: c(3), aL: c(4), bL: c(5), aR: c(6), bR: c(7), ...(k < n ? { tab: q.subarray(k * NP * NX, (k + 1) * NP * NX), top: c(8) / 32767 } : {}) }; }) };
}
export const modeQ = (k, { bodyQ = 1, jointLoss = DEFAULTS.jointLoss } = {}) => bodyQ * (k.tab ? 1 / (k.wood + k.rad + jointLoss) : k.Q);

export function shapeAt(k, x, y) {                                             // x along the body, y across, metres
  const u = Math.min(1, Math.max(0, x / GEOM.length)), v = Math.min(1, Math.max(0, y / GEOM.width + 0.5));
  if (k.air) return 2 * Math.sin(Math.PI * k.m * u) * Math.sin(Math.PI * v);
  return beam(k.m, u) * beam(k.n, v);
}

// The bridge under string s: distance between its feet and height of its string groove (m), and its moving weight (kg) and give (N/m) at the groove, up-down and sideways.
export const jiStand = s => JI.stand[JI.kindOf[s]];
export function jiBody(s, { ji = DEFAULTS.ji, footStiff = DEFAULTS.footStiff } = {}) {
  const F = JI.foot, n = F.length, u = Math.min(n - 1.001, Math.max(0, Math.log(footStiff / F[0]) / Math.log(F[n - 1] / F[0]) * (n - 1))), i = Math.floor(u), r = u - i, t = (JI.table[ji] ?? JI.table.plastic)[JI.kindOf[s]];
  return Object.fromEntries(['up', 'side'].map(c => { const [k, m] = t[c].map(a => a[i] * (a[i + 1] / a[i]) ** r); return [c, { k, m }]; }));
}

// A bridge that falls over [calculated, no recording found]. height: how far it lifts the string above the straight line between the string's ends; push: how hard the string
// presses it down (N); slack: half tones the string drops when the bridge is gone, because it is then less stretched.
export function bridgeLoad(s, L) {
  const H = jiStand(s)[1], height = H - FALL.line, k = 1 / L + 1 / (GEOM.total - L), EA = STRING.E * Math.PI * STRING.diameter ** 2 / 4;
  return { H, height, push: STRING.tension * height * k, slack: 6 * Math.log2(1 - EA * height * height * k / (2 * GEOM.total * STRING.tension)) };
}
export const FALL = {
  mass: 0.025,         // [P] kg, plastic bridge
  line: 0.016,         // [A] m, how high the straight string runs above the board
  room: 0.003,         // [A] m, how far the free string can swing down before it slaps on the fallen bridge or the board
  hit: 0.0015,         // [A] s, how long the bridge presses on the wood in one knock. Shorter: a hard clack, longer: a dull boom
  bounce: 0.3,         // [A] part of its speed the bridge keeps when it bounces
  loud: 0.21,          // [A] turned down by 13.5 dB, so that it is clearly louder than a strong pluck but no blow (10 dB before the soundholes were put right)
};

// A dropped pick (tsume) that hits a string or the board [guessed sizes, no recording].
export const PICK = {
  mass: 0.0015,        // [A] kg, what string or wood feels of a pick of 3 g, which mostly lands on an edge or corner
  hard: 2e5,           // [A] N/m, springiness where pick and string touch
  at: 0.055,           // [A] m from the fixed bridge: where it falls in the picture
  knock: 0.0005,       // [A] s, how long it touches the wood
  bounce: 0.35,        // [A]
  even: v => 0.9 * Math.max(0, v) ** 0.75,      // [A] the speed that is calculated with. With the real one (v) the slow touches, under 0.3 m/s, would hardly be heard
};

// The tip of a left-hand finger that lands on a string while nobody plucks. Compared with one recorded touch of a pen in the left hand (README).
export const TIP = {
  speed: 0.6,          // [A] m/s, a quick touch. Laid down gently, as koto teachers do it, it is hardly heard
  off: 0.008,          // [A] m, how far beside the middle a hand lands. Exactly in the middle there would be a tap but no tone after it
  hard: 8000,          // [A] N/m, springiness of a firm fingertip
  drag: 0.5,           // [A] kg/s, its softness: it takes a bit more than a third of what passes
  stop: 0.0005,        // [A] s, how soon the hand stops: it rests on the string and hardly pushes
  leave: 0.2,          // [A] m/s, how fast it goes up again
};

export const stringY = s => (6 - s) * GEOM.stringPitch;                        // string 1 is farthest from the player

// How strongly mode k moves the string notch of bridge s, up-down and sideways (bridge treated as rigid).
export function portShape(k, s, L) {
  if (k.tab) { const u = Math.min(k.NX - 1.001, Math.max(0, (L - k.x0) / k.dx)), i = Math.floor(u), r = u - i, at = p => { const o = p * k.NX + i; return k.top * ((1 - r) * k.tab[o] + r * k.tab[o + 1]); }; return [at(s), at(NS + s)]; }
  const x = GEOM.headX + L, y = stringY(s), [d, h] = jiStand(s);
  const a = shapeAt(k, x, y + d / 2), b = shapeAt(k, x, y - d / 2);
  return [(a + b) / 2, h / d * (a - b)];
}

// |bridge admittance| of one port at many frequencies, for the plot (m/s per N).
export function admittanceCurve(modes, s, L, freqs, p = {}, side = 0) {
  const m = modes.map(k => { const q = portShape(k, s, L)[side], w = 2 * Math.PI * k.f; return [w * w, w / modeQ(k, p), (p.mobility ?? 1) * q * q / k.mass]; });
  return freqs.map(f => { const w = 2 * Math.PI * f; let re = 0, im = 0; for (const [w2, b, c] of m) { const A = w2 - w * w, B = w * b, g = c * w / (A * A + B * B); re += g * B; im += g * A; } return Math.hypot(re, im); });
}
// One port at one frequency.
export function admittance(modes, s, L, f, p = {}, side = 0) {
  const mobility = p.mobility ?? 1;
  const w = 2 * Math.PI * f; let re = 0, im = 0;
  for (const k of modes) {
    const q = portShape(k, s, L)[side], wk = 2 * Math.PI * k.f, A = wk * wk - w * w, B = w * wk / modeQ(k, p);
    const g = mobility * q * q * w / k.mass / (A * A + B * B);                  // i w / (A + iB)
    re += g * B; im += g * A;
  }
  return Math.hypot(re, im);
}
// Loss to the modes left out above 5 kHz, m/s/N up-down and sideways: the mesh body's own average just below 5 kHz
export const G_HIGH = [6e-4, 5e-3], F_HIGH = 5000;

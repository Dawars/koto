// Koto physical model: parameters and pure functions shared by the audio engine, the page and the tests.
// Evidence tags: [P] published for koto or paulownia, [B] borrowed from another instrument, [A] assumed here.

export const NS = 13;                 // strings
export const NP = 26;                 // bridge ports: 13 up-down, then 13 sideways

export const GEOM = {
  length: 1.82, width: 0.25,          // [P] Kita & Seo 2026; Ando drawing
  headX: 0.09,                        // [A] fixed bridge (ryukaku) to the player's end
  total: 1.65,                        // [A] string length between the fixed bridges
  stringPitch: 0.0175,                // [A] spacing between strings
  jiHeight: 0.055, jiFeet: 0.05,      // [P] about 6 cm (Coaldrake), 3-5 cm elsewhere; feet 5 cm
  minL: 0.15, maxL: 1.32,             // [P] speaking length about 0.16-1.3 m (Chinen 2011)
};

export const STRING = {
  tension: 147, mu: 0.00105,          // [P] N, kg/m: monofilament polyester (Chinen 2011)
  diameter: 0.0011,                   // [A]
  E: 10e9,                            // [A] Pa
};

export const DEFAULTS = {
  tanDelta: 0.04,      // [A] string material loss
  pluckPos: 0.03,      // [A] m from the fixed bridge
  pluckAngle: 45,      // [P] degrees from the top plate (Coaldrake's approximation)
  pluckForce: 5.9,     // [P] N (Shimizu 2012)
  release: 0.25,       // [A] ms, how sharply the pick lets go
  mobility: 1,         // [A] multiplies every body admittance
  bodyQ: 1,            // [A] multiplies every body Q
  path: 'two',         // 'string' | 'one' | 'two'
};

export const waveSpeed = (semis = 0) => Math.sqrt(STRING.tension / STRING.mu) * 2 ** (semis / 12);
export const Z0 = Math.sqrt(STRING.tension * STRING.mu);
export const lengthFor = f => waveSpeed() / (2 * f);
export const freqFor = (L, semis = 0) => waveSpeed(semis) / (2 * L);

// [P] intervals in semitones from string 1; string 1 = D4 is a choice that fits the 47.5 cm bridge position of string 7
export const TUNINGS = {
  hirajoshi: { label: 'Hirajōshi', steps: [0, -7, -5, -4, 0, 1, 5, 7, 8, 12, 13, 17, 19] },
  kumoi: { label: 'Kumoijōshi', steps: [0, -7, -6, -2, 0, 1, 5, 6, 10, 12, 13, 17, 18] },
};
export const D4 = 293.665;
export const tuningLengths = key => TUNINGS[key].steps.map(s => lengthFor(D4 * 2 ** (s / 12)));

// Loss factor 1/Q of one partial: air drag plus bending loss in the string material.
export function stringLoss(f, tanDelta) {
  const rho = STRING.mu / (Math.PI * STRING.diameter ** 2 / 4);
  const M = STRING.diameter / 4 * Math.sqrt(2 * Math.PI * f / 1.5e-5);
  const air = 1.2 / rho * (2 * Math.SQRT2 * M + 1) / (M * M) * (STRING.diameter * 1e3 + 0.2);   // [B] euphonics 5.4.5
  const k = 2 * Math.PI * f / waveSpeed();
  const EI = STRING.E * Math.PI * STRING.diameter ** 4 / 64;
  return air + tanDelta * EI * k * k / (STRING.tension + EI * k * k);
}

// One-pole loss filter for a round trip of frequency f0: y = b*x + a*y1. Never amplifies.
export function lossFilter(f0, tanDelta, fs) {
  const target = f => Math.exp(-Math.PI * (f / f0) * stringLoss(f, tanDelta));
  const fh = Math.min(9 * f0, 5000), g1 = target(f0), gh = target(fh);
  const c1 = Math.cos(2 * Math.PI * f0 / fs), ch = Math.cos(2 * Math.PI * fh / fs);
  const mag = (a, c) => (1 - a) / Math.sqrt(1 + a * a - 2 * a * c);
  let lo = 0, hi = 0.95;
  for (let i = 0; i < 50; i++) { const a = (lo + hi) / 2; if (mag(a, ch) / mag(a, c1) > gh / g1) lo = a; else hi = a; }
  const a = (lo + hi) / 2, g = Math.min(0.99999, g1 / mag(a, c1));
  const w = 2 * Math.PI * f0 / fs;
  const delay = Math.atan2(a * Math.sin(w), 1 - a * Math.cos(w)) / w;          // phase delay in samples
  return { a, b: g * (1 - a), delay, target, mag: f => g * mag(a, Math.cos(2 * Math.PI * f / fs)) };
}

// ---- body ------------------------------------------------------------------------------------
// Free-free beam shape with m nodal lines, rms about 1 (m >= 2).
function beam(m, u) {
  if (m === 0) return 1;
  if (m === 1) return Math.sqrt(3) * (2 * u - 1);
  const b = (m - 0.5) * Math.PI;
  return Math.exp(-b * u) + Math.SQRT2 * Math.cos(b * u + Math.PI / 4) + (m % 2 ? -1 : 1) * Math.exp(-b * (1 - u));
}

// Frequencies of the first eight are published. Which shape belongs to which is simplified from Ando's
// nodal-line drawings [P/A]. All masses, Qs and radiation gains are assumed [A].
const NAMED = [
  { f: 85, mass: 3.0, air: true, rad: 1.0, name: 'air in the box' },
  { f: 100, mass: 6.6, m: 2, n: 0, rad: 0.8, name: 'whole body bending' },
  { f: 132, mass: 6.6, m: 5, n: 0, rad: 0.5, name: 'body bending, 5 nodal lines' },
  { f: 181, mass: 6.6, m: 6, n: 0, rad: 0.6, name: 'body bending, 6 nodal lines' },
  { f: 211, mass: 6.6, m: 3, n: 1, rad: 0.4, name: 'twisting' },
  { f: 365, mass: 4.5, m: 4, n: 2, rad: 0.8, name: 'shell flexing, 4 nodal lines' },
  { f: 405, mass: 3.5, m: 0, n: 2, rad: 1.0, name: 'shell flexing across its width' },
  { f: 451, mass: 3.5, m: 3, n: 2, rad: 0.9, name: 'shell flexing across its width' },
];

export function makeBody(count = 64) {
  let seed = 20261218;
  const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const modes = NAMED.map(d => ({ ...d, known: true }));
  // Filler above 451 Hz [A]: the real koto has modes here but none are published.
  const n = Math.max(0, count - modes.length), step = 3600 / Math.max(1, n);
  for (let i = 0; i < n; i++) {
    const f = 500 + (i + 0.2 + 0.6 * rnd()) * step;
    modes.push({ f, mass: 4, m: 2 + Math.floor(rnd() * 4 + f / 450), n: Math.floor(rnd() * 4), rad: 0.5 + 0.7 * rnd(), known: false });
  }
  for (const k of modes) {
    k.Q = k.air ? 20 : k.f < 100 ? 15 : k.f < 500 ? 30 : 40;                   // [A] from harp and piano ranges [B]
    const s = rnd() < 0.5 ? -1 : 1, spread = Math.min(1, k.f / 1500) * (rnd() - 0.5) * 1.2;
    k.radL = k.rad * (k.f < 300 ? 1 : s) * (1 + spread);
    k.radR = k.rad * (k.f < 300 ? 1 : s) * (1 - spread);
  }
  return modes;
}

export function shapeAt(k, x, y) {                                             // x along the body, y across, metres
  const u = Math.min(1, Math.max(0, x / GEOM.length)), v = Math.min(1, Math.max(0, y / GEOM.width + 0.5));
  if (k.air) return 2 * Math.sin(Math.PI * u) * Math.sin(Math.PI * v);
  return beam(k.m, u) * beam(k.n, v);
}

export const stringY = s => (6 - s) * GEOM.stringPitch;                        // string 1 is farthest from the player

// How strongly mode k moves the string notch of bridge s, up-down and sideways (bridge treated as rigid).
export function portShape(k, s, L) {
  const x = GEOM.headX + L, y = stringY(s), d = GEOM.jiFeet;
  const a = shapeAt(k, x, y + d / 2), b = shapeAt(k, x, y - d / 2);
  return [(a + b) / 2, GEOM.jiHeight / d * (a - b)];
}

// |bridge admittance| of one port, for the plot (m/s per N).
export function admittance(modes, s, L, f, { mobility = 1, bodyQ = 1 } = {}, side = 0) {
  const w = 2 * Math.PI * f; let re = 0, im = 0;
  for (const k of modes) {
    const p = portShape(k, s, L)[side], wk = 2 * Math.PI * k.f, A = wk * wk - w * w, B = w * wk / (k.Q * bodyQ);
    const g = mobility * p * p * w / k.mass / (A * A + B * B);                  // i w / (A + iB)
    re += g * B; im += g * A;
  }
  return Math.hypot(re + mobility * G_HIGH, im);
}
export const G_HIGH = 3e-4;           // [A] m/s/N, steady loss to the modes left out above 4 kHz

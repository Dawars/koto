// The sound of a pick racing over the ridges of a string, for browsers that cannot calculate the koto live: the same clicks as in koto-engine.js, worked out beforehand.
import { DEFAULTS } from './koto-model.js';
export const RUB_GAIN = .013;      // the level of one live flick at strength 1, first tenth of a second
const clicks = (fs, seed, p = DEFAULTS) => {      // gives one sample of clicks and hiss for a hand that moves at v m/s
  const rnd = () => (seed = seed * 48271 % 2147483647) / 1073741823.5 - 1, pole = hz => 1 - Math.exp(-2 * Math.PI * hz / fs), E = pole(p.rubEdge), W = pole(p.rubLow); let at = 0, next = 1, a = 0, b = 0, c = 0;
  return v => { at += v / (p.rubRidge * fs); let k = p.rubHiss * v * rnd(); if (at >= next) { at -= next; next = 1 + p.rubUneven * rnd(); k += Math.sqrt(v) * (1 + .6 * rnd()) * fs / 1e4; } a += E * (k - a); b += E * (a - b); c += W * (b - c); return b - c; };
};
const level = (x, n = x.length) => { let e = 0; for (let i = 0; i < n; i++) e += x[i] ** 2; return Math.sqrt(e / n); };
// One flick on a string of pitch f: the whoosh for `time` seconds, then the string rings on.
export function flickSound(f, fs, time = .09, way = .12, seconds = 1.6) {
  const n = Math.round(fs * seconds), N = time * fs, P = fs / f, H = 8192, loop = new Float64Array(H), x = new Float32Array(n), go = clicks(fs, 1 + Math.round(f)), w = P - Math.floor(P), i0 = Math.floor(P); let h = 0;
  for (let i = 0; i < n; i++) {
    const u = i / N, y = u < 1 ? go(way / time * 6 * u * (1 - u)) : 0, back = (1 - w) * loop[(i - i0) & (H - 1)] + w * loop[(i - i0 - 1) & (H - 1)]; h += .8 * (back - h);
    const s = y + (u < 1 ? .8 : .994) * h; loop[i & (H - 1)] = s; x[i] = s * Math.min(1, (n - i) / (.3 * fs));      // while the pick lies on it, the string hardly rings
  }
  const k = RUB_GAIN / level(x, Math.round(.1 * fs)); return x.map(v => v * k);
}
// A hand that keeps moving at 1 m/s, for free play. It repeats; played faster it sounds higher, just like a faster hand.
export function rubSound(fs, seconds = .8) {
  const n = Math.round(fs * seconds), k = Math.round(.02 * fs), go = clicks(fs, 7), x = new Float32Array(n + k); for (let i = -k; i < n + k; i++) { const y = go(1); if (i >= 0) x[i] = y; }
  for (let i = 0; i < k; i++) { const u = i / k; x[i] = x[i] * u + x[n + i] * (1 - u); } const out = x.slice(0, n), g = RUB_GAIN / level(out); return out.map(v => v * g);      // the end runs into the start
}

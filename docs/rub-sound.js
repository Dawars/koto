// The sound of a pick rubbed along a string, for browsers that cannot calculate the koto live: uneven noise with the tone measured on the live koto, ringing a little through the string.
export const RUB_GAIN = .008;      // the level of one live stroke at strength 1
export function rubSound(f, fs, seconds = .8) {
  const n = Math.round(fs * seconds), P = fs / f, i0 = Math.floor(P), w = P - i0, H = 8192, loop = new Float64Array(H), x = new Float32Array(n), pole = hz => 1 - Math.exp(-2 * Math.PI * hz / fs), D = pole(820), U = pole(410), R = pole(250); let seed = 1 + Math.round(f), a = 0, b = 0, d = 0, e = 0, g = 0, r = 0, h = 0; const rnd = () => (seed = seed * 48271 % 2147483647) / 1073741823.5 - 1, lead = Math.round(.1 * fs);
  for (let i = 0; i < n + lead; i++) {
    const q = rnd(); r += R * (rnd() - r); a += D * (q - a); b += D * (a - b); d += D * (b - d); e += U * (d - e); g += U * (d - e - g);
    const back = (1 - w) * loop[(i - i0) & (H - 1)] + w * loop[(i - i0 - 1) & (H - 1)]; h += .7 * (back - h); const y = (d - e - g + .0025 * q) * Math.max(0, 1 + 4 * r) + .78 * h; loop[i & (H - 1)] = y; if (i >= lead) x[i - lead] = y;
  }
  const k = Math.round(.02 * fs); for (let i = 0; i < k; i++) { const u = i / k; x[i] = x[i] * u + x[n - k + i] * (1 - u); } const out = x.slice(0, n - k), rms = Math.sqrt(out.reduce((s, v) => s + v * v, 0) / out.length); return out.map(v => v / rms * RUB_GAIN);      // the end runs into the start, so it can be repeated
}

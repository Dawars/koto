// The light of the glow on the wood: from how far each range of tones moves a spot to its colour and strength. The same rule as glow() in body-view.js, for the glow that is laid on
// the koto as a small picture: the stored one (tools/bake_glow.mjs, glow-bake.js) and the live one of the big screen (glow-worker.js).
import { STEADY } from './koto-model.js'; export const { rise: RISE, fall: FALL, eye: EYE } = STEADY;
export const RANGES = [[75, 200], [200, 450], [450, 1000], [1000, 2200], [2200, 5001]], GLOW = ['#ff4d3d', '#ffa52e', '#ff7d9c', '#c58bff', '#ffe08a'], NB = RANGES.length, EDGES = [...RANGES.map(r => r[0]), 5001];      // as in body-view.js and game-stage.js
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), COL = GLOW.map(rgb), smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// The glow of one spot from how far each range moves it (0..1): the range that moves it most sets the colour. Out: colour and how strongly it shows.
export function glowOf(g) { const c = [0, 0, 0]; let w = 0; for (let b = 0; b < NB; b++) { const q = g[b] ** 6; for (let i = 0; i < 3; i++) c[i] += COL[b][i] * q; w += q; } const r = w ** (1 / 6), a = 1 - Math.exp(-2.6 * r * smooth(0, .12, r)); return { c: c.map(v => Math.min(1, 1.25 * v / Math.max(w, 1e-12))), a: a * a * .95 }; }
// What the glow adds to the wood. body-view.js adds it in linear light, which brightens a dark wood far more than a plain layer would: c = wood^2.2 (1 - .45 a) + glow a k 1.4,
// with k about .56 where the wood is well lit. Here worked out against the wood of the still koto, to be added with 'lighter' on the canvas.
export const WOOD = [.47, .33, .22], lift = (c, a) => WOOD.map((w, i) => Math.max(0, (w ** 2.2 * (1 - .45 * a) + c[i] * a * .56 * 1.4) ** (1 / 2.2) - w));
// Light that flashes can bring on a seizure in people with photosensitive epilepsy, and annoys everybody else. So the glow may brighten and fade only so fast, whatever the music does.
// Three flashes a second are the limit (WCAG 2.3.1), and a flash needs a fall of .1 in relative luminance. It takes .67 s at FALL, so no second can hold more than 2; on the lightest wood, where the same light counts about double, not more than 3. README, "Light that does not flash"
// RISE, FALL: relative luminance a second. EYE: how much each colour counts for the eye. shown: how much of the glow reaches the eye in body-view.js where the wood is well lit (.56 of 1.4).
const LIT = WOOD.map(w => w ** 2.2), FINE = 2048, OUT = LIT.map((l, i) => Float32Array.from({ length: FINE + 1 }, (_, q) => Math.min(1, l + q / FINE) ** (1 / 2.2) - WOOD[i])); export const linear = (v, i) => (WOOD[i] + v) ** 2.2 - LIT[i];      // from what is added to the wood on a canvas to light, and back (OUT)
// One picture of n spots. step(want, dt): want: the light (linear) that the music asks for, red, green, blue for each spot; dt: seconds since the last picture. Out: is there any light? The picture is then in .data, for a canvas (added: 0 to 255, with how strongly it shows).
export function steady(n) {
  const have = new Float32Array(3 * n), data = new Uint8ClampedArray(4 * n); return { have, data,
    step(want, dt) {
      let any = false; for (let p = 0, i = 0, o = 0; p < n; p++, i += 3, o += 4) {
        const y = EYE[0] * have[i] + EYE[1] * have[i + 1] + EYE[2] * have[i + 2], to = EYE[0] * want[i] + EYE[1] * want[i + 1] + EYE[2] * want[i + 2], up = to > 0 ? RISE * dt / to : 0, down = y > 0 ? Math.max(0, 1 - FALL * dt / y) : 0; let m = 0;
        for (let j = 0; j < 3; j++) { const h = have[i + j], w = want[i + j], v = have[i + j] = w > h ? Math.min(w, h + up * w) : Math.max(w, h * down); if (v > 0) m = Math.max(m, data[o + j] = 255 * OUT[j][Math.min(FINE, Math.round(v * FINE))]); else data[o + j] = 0; }
        data[o + 3] = m; if (m) { any = true; const k = 255 / m; for (let j = 0; j < 3; j++) data[o + j] *= k; }
      } return any; } };
}

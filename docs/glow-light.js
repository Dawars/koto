// The light of the glow on the wood: from how far each range of tones moves a spot to its colour and strength. The same rule as glow() in body-view.js, for the glow that is laid on
// the koto as a small picture: the stored one (tools/bake_glow.mjs, glow-bake.js) and the live one of the big screen (glow-worker.js).
export const RANGES = [[75, 200], [200, 450], [450, 1000], [1000, 2200], [2200, 5001]], GLOW = ['#ff4d3d', '#ffa52e', '#ff7d9c', '#c58bff', '#ffe08a'], NB = RANGES.length, EDGES = [...RANGES.map(r => r[0]), 5001];      // as in body-view.js and game-stage.js
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), COL = GLOW.map(rgb), smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// The glow of one spot from how far each range moves it (0..1): the range that moves it most sets the colour. Out: colour and how strongly it shows.
export function glowOf(g) { const c = [0, 0, 0]; let w = 0; for (let b = 0; b < NB; b++) { const q = g[b] ** 6; for (let i = 0; i < 3; i++) c[i] += COL[b][i] * q; w += q; } const r = w ** (1 / 6), a = 1 - Math.exp(-2.6 * r * smooth(0, .12, r)); return { c: c.map(v => Math.min(1, 1.25 * v / Math.max(w, 1e-12))), a: a * a * .95 }; }
// What the glow adds to the wood. body-view.js adds it in linear light, which brightens a dark wood far more than a plain layer would: c = wood^2.2 (1 - .45 a) + glow a k 1.4,
// with k about .56 where the wood is well lit. Here worked out against the wood of the still koto, to be added with 'lighter' on the canvas.
export const WOOD = [.47, .33, .22], lift = (c, a) => WOOD.map((w, i) => Math.max(0, (w ** 2.2 * (1 - .45 * a) + c[i] * a * .56 * 1.4) ** (1 / 2.2) - w));

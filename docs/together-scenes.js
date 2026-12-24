// The backgrounds of "Your koto" (scenery.js, looks.js) as stages of "Together": the same places and seasons, told once more as a woodblock print in three sheets one behind the other. See together-prints.js for how a sheet is drawn; no existing print is copied.
// far: sky and horizon. mid: what the place is known for. near: what stands just behind the people. Both views use the same three, so the place stays the same when the camera changes sides (together-world.js, together-front.js).
import { sheet } from './ink.js'; import { VIEWS } from './views.js';
const { sin, cos, PI, min, abs, floor, sqrt } = Math, dice = s => () => (s = s * 48271 % 2147483647) / 2147483647, mix = (a, b, f) => a + (b - a) * f;
const INK = '#2b2636', PAPER = '#f1e6cd', RED = '#c2432f', GOLD = '#dfb25a', LIT = '#ffdc8c', DARK = '#3b2630';
const FAR = [-54, 54, -3, 21], MID = [-31, 31, -1.2, 13.5], NEAR = [-19, 19, -1, 8.6], both = f => { f(-1); f(1); };

// ---- how each place is lit, and what lives in it ---- wood: the boards of the stage. edge: their front. land: the ground, its colour and kind. key, sky, ground, fog, top, low: light, as in together-world.js. show: what a long run does. drift: what passes through the air all the time. claps: how many clap along. like: which of the first three the simpler, painted stage takes its people and lanterns from
const day = { key: [1.9, 1.64, 1.26], sky: [.32, .38, .46], ground: [.20, .19, .13], fog: [.62, .64, .60], thick: .004, air: [.86, .84, .76, .05], top: [.12, .32, .55], low: [.72, .72, .62], lamps: [] };
const dusk = { key: [1.15, .86, .70], sky: [.28, .20, .32], ground: [.22, .11, .09], fog: [.30, .14, .16], thick: .010, air: [.42, .22, .30, .06], top: [.03, .02, .09], low: [.60, .28, .20], stars: 1, lamps: [[-4.6, 6.6, .9, 1.9, .95, .38], [4.6, 6.6, .9, 1.9, .95, .38], [0, 11, 1, 1.8, .9, .36]] };
const night = { key: [.74, .78, .84], sky: [.17, .21, .34], ground: [.10, .11, .14], fog: [.05, .08, .14], thick: .011, air: [.10, .17, .30, .06], top: [.006, .012, .05], low: [.12, .19, .30], stars: 1, lamps: [[-4.6, 6.2, .9, 1.7, 1.0, .5], [4.6, 6.2, .9, 1.7, 1.0, .5]] };
const pale = [.44, .275, .145], brown = [.36, .20, .105];
export const PLACES = {
  sakura: { ...day, like: 'garden', wood: pale, edge: [.52, .06, .035], land: [[.24, .36, .11], 'GRASS'], hang: 'blossom', show: 'birds', drift: 'petals', bits: ['#f6cdd0', '#fbe3dd', '#efb3bd'], claps: .12, low: [.80, .66, .56] },
  moon: { ...night, like: 'garden', wood: brown, edge: [.16, .09, .06], land: [[.075, .13, .085], 'GRASS'], show: 'birds', bird: [.62, .70, .92], drift: 'seeds', bits: ['#efe6c8'], claps: .05 },
  castle: { ...night, like: 'hall', wood: brown, edge: [.10, .12, .17], land: [[.085, .13, .115], 'GRASS'], show: 'birds', bird: [.66, .74, .88], drift: 'seeds', bits: ['#dfe9e2'], claps: .06 },
  firefly: { ...night, like: 'garden', wood: brown, edge: [.12, .10, .07], land: [[.05, .115, .06], 'GRASS'], show: 'swarm', drift: 'fireflies', bits: ['#e2ff9a'], claps: .06, fog: [.03, .10, .10], air: [.06, .20, .18, .06], sky: [.14, .27, .27], low: [.10, .24, .20] },
  edo: { ...day, like: 'matsuri', wood: pale, edge: [.10, .17, .28], land: [[.44, .33, .21], 'EARTH'], show: 'birds', drift: 'petals', bits: ['#f8dcd8', '#fbf0dc'], claps: .16, key: [1.75, 1.40, 1.04] },
  alps: { ...day, like: 'garden', wood: pale, edge: [.30, .18, .09], land: [[.23, .38, .10], 'GRASS'], show: 'birds', drift: 'seeds', bits: ['#fbf8ea'], claps: .12 },
  kyoto: { ...dusk, like: 'matsuri', wood: brown, edge: [.42, .045, .035], land: [[.21, .13, .11], 'EARTH'], show: 'fireworks', drift: 'sparks', bits: ['#f0dca6', '#d9574a'], claps: .12 },
  snow: { ...day, like: 'matsuri', wood: brown, edge: [.24, .14, .09], land: [[.72, .78, .82], 'FELT'], show: 'birds', gull: 1, drift: 'snow', bits: ['#ffffff'], claps: .16, key: [1.0, 1.04, 1.08], sky: [.36, .42, .50], ground: [.26, .29, .33], fog: [.55, .62, .68], air: [.74, .80, .84, .07], top: [.10, .18, .30], low: [.66, .70, .70] },
  coral: { ...day, like: 'garden', wood: pale, edge: [.50, .13, .06], land: [[.80, .68, .47], 'FELT'], show: 'birds', gull: 1, drift: 'glints', bits: ['#f39a8c', '#fbe3dd'], claps: .18, key: [2.05, 1.80, 1.36], sky: [.32, .48, .54] },
  ship: { ...day, like: 'matsuri', wood: [.42, .27, .15], edge: [.22, .13, .08], land: [[.36, .235, .135], 'WOOD'], show: 'birds', gull: 1, drift: 'glints', bits: ['#f8efd6'], claps: .12, key: [1.6, 1.28, .98] },
  autumn: { ...day, like: 'garden', wood: pale, edge: [.40, .10, .05], land: [[.36, .25, .10], 'GRASS'], show: 'birds', drift: 'leaves', bits: ['#c8372f', '#e2703a', '#e8a03c', '#d9b23c'], claps: .10, key: [1.80, 1.42, 1.00], low: [.80, .64, .44], top: [.07, .20, .34] },
  rain: { ...day, like: 'garden', wood: brown, edge: [.09, .17, .15], land: [[.13, .24, .125], 'GRASS'], show: 'birds', drift: 'rain', bits: ['#e6f0f2'], claps: .06, key: [1.06, 1.12, 1.10], sky: [.34, .42, .46], ground: [.15, .19, .16], fog: [.44, .52, .51], thick: .009, air: [.62, .69, .68, .06], top: [.055, .115, .155], low: [.56, .60, .54] },
  stars: { ...night, like: 'matsuri', wood: brown, edge: [.085, .09, .25], land: [[.055, .085, .10], 'GRASS'], show: 'fireworks', drift: 'gold', claps: .16 },
  winter: { ...dusk, like: 'garden', wood: brown, edge: [.25, .07, .075], land: [[.64, .70, .84], 'FELT'], show: 'birds', drift: 'snow', bits: ['#ffffff'], claps: .06, key: [.96, .90, 1.0], sky: [.30, .32, .50], ground: [.24, .26, .37], fog: [.36, .37, .53], thick: .008, air: [.52, .52, .68, .06], top: [.018, .032, .125], low: [.62, .49, .50] },
  newyear: { ...day, like: 'matsuri', wood: pale, edge: [.48, .05, .04], land: [[.42, .29, .22], 'EARTH'], show: 'birds', drift: 'petals', bits: ['#fbe8dc', '#f7c4c4', '#ffffff'], claps: .16, key: [1.62, 1.16, .86], sky: [.34, .30, .38], ground: [.24, .16, .12], fog: [.62, .44, .38], air: [.86, .62, .50, .05], top: [.05, .08, .24], low: [.84, .56, .36] },
  dolls: { ...day, like: 'garden', wood: pale, edge: [.52, .05, .06], land: [[.27, .40, .13], 'GRASS'], hang: 'blossom', show: 'birds', drift: 'petals', bits: ['#f7b6c8', '#fde4ea', '#f29ab2'], claps: .12, low: [.84, .70, .62] },
  carp: { ...day, like: 'matsuri', wood: pale, edge: [.10, .26, .42], land: [[.25, .42, .10], 'GRASS'], show: 'birds', drift: 'seeds', bits: ['#f8fbe6'], claps: .18, key: [2.0, 1.78, 1.36], top: [.06, .24, .52], low: [.66, .76, .64] },
  fireworks: { ...night, like: 'matsuri', wood: brown, edge: [.26, .05, .07], land: [[.12, .085, .09], 'EARTH'], show: 'fireworks', drift: 'sparks', bits: ['#ffcf80'], claps: .24, sky: [.20, .17, .34], fog: [.08, .06, .15], air: [.18, .12, .30, .06], low: [.24, .15, .28] },
};
export const SCENIC = Object.keys(PLACES);
const up = ([x0, x1, z0, z1], y) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], draw = (name, what, size, k) => { const P = sheet(...size, k); VIEWS[name][what](P); return P.print(); };
// The three sheets of a place, the farthest first, as together-world.js hangs them. fine: 0 to 1, how many dots. near: how far away the last one stands
export const sheetsOf = (name, fine, near = 10.6) => [{ c: draw(name, 'far', FAR, 38 * fine), at: up(FAR, 38) }, { c: draw(name, 'mid', MID, 66 * fine), at: up(MID, 20) }, { c: draw(name, 'near', NEAR, 106 * fine), at: up(NEAR, near), sway: ['sakura', 'moon', 'firefly', 'alps', 'coral', 'rain', 'stars', 'dolls', 'carp'].includes(name) ? .0010 : 0 }];
// The boards the kotos lie on, the ground before them and the people on it. From the players' side the ground rises a little from row to row.
const LOW = -.34, RISE = .12;
const lightOf = q => Object.fromEntries(['key', 'sky', 'ground', 'fog', 'thick', 'air', 'top', 'low', 'stars', 'lamps'].filter(k => q[k] !== undefined).map(k => [k, q[k]]));
export function buildPlace(name, M, KINDS, coats) {
  const q = PLACES[name], [col, kind] = q.land, blossom = q.hang === 'blossom'; M.box(0, -2.2, -.05, 26, 9.6, .05, q.wood, KINDS.WOOD); M.box(0, 2.62, LOW, 26, .06, -LOW, q.edge, KINDS.GLOSS); M.box(0, 21, LOW - .06, 90, 37, .06, col, KINDS[kind]); const rows = Array.from({ length: 6 }, (_, r) => ({ y: 3.7 + r * .92, z: LOW + RISE * r, half: 7 + r * .5, gap: .64 })); for (const { y, z } of rows.slice(1)) M.box(0, y + .7, LOW, 60, 2.3, z - LOW, col, KINDS[kind]);
  if (blossom) both(s => { const limb = (a, b, c, r) => M.tube([a, b.map((v, i) => v + (i === 2 ? .1 : 0)), c], r, [.10, .05, .04], KINDS.ROCK, .35); limb([s * 7, 4.4, 1.6], [s * 4, 4.2, 2.5], [s * .4, 4, 2.42], .085); limb([s * 5.4, 4.3, 2.2], [s * 3.6, 4.0, 2.14], [s * 1.7, 3.8, 2.24], .045); });
  return { ...lightOf(q), rows, stand: 0, coats, hang: blossom ? { y: 4.05, z: 2.42, kind: 'blossom' } : { y: 3.4, z: 2.3, kind: 'lantern' } };
}
export function buildFront(name, M, edge, KINDS, coats) {
  const q = PLACES[name], [col, kind] = q.land; M.box(0, (edge + 3) / 2, -.05, 26, 3 - edge, .05, q.wood, KINDS.WOOD); M.box(0, edge - .03, -.95, 26, .06, .9, q.edge, KINDS.GLOSS); M.box(0, 21, -.36, 90, 36, .06, col, KINDS[kind]); M.box(0, edge - 10, -1.01, 90, 20, .06, col, KINDS[kind]);
  return { back: true, stand: 0, coats, room: [1.0, 5.5], ...lightOf(q), air: [...q.air.slice(0, 3), 0], hang: { y: 1.7, kind: q.hang ?? 'lantern' }, lamps: q.lamps.length ? [[-3.4, 1.6, 1.7, 1.9, 1.0, .42], [3.4, 1.6, 1.7, 1.9, 1.0, .42]] : [] };
}
// The same sheets on one flat picture, for a browser without WebGL: put where the camera of the stage would see them, down to y (pixels).
export function flatPlace(c, name, W, H, y) { const f = .92 * H, eye = [-2.6, 1.75], q = PLACES[name]; c.fillStyle = `rgb(${q.land[0].map((v, i) => Math.round(255 * Math.min(1, v * (q.key[i] + q.sky[i]) * .72) ** .4545))})`; c.fillRect(0, 0, W, y);
  for (const { c: pic, at } of sheetsOf(name, .5)) { const [[x0, d, z0], , [x1, , z1]] = at, k = f / (d - eye[0]); c.save(); c.beginPath(); c.rect(0, 0, W, y); c.clip(); c.drawImage(pic, W / 2 + x0 * k, .27 * H - (z1 - eye[1]) * k, (x1 - x0) * k, (z1 - z0) * k); c.restore(); pic.width = pic.height = 0; } }
export const boardsOf = name => PLACES[name].wood.map(v => Math.round(255 * min(1, v * 1.25) ** (1 / 2.2)));

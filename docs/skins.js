// How the player's koto looks: the wood, a picture on its right end, the bridges and the strings. Some are bought with petals in the store: those with a price in GOODS (progress.js), the others are free. Everything is drawn here; a player's own picture stays in their browser.
import { jiCurve } from './ji-shape.js';
export const ART = { W: 378, H: 1024, x: [0, .087], y: .1177 };               // picture in pixels, and where it lies: metres from the right end, half its width across. It covers all the wood from under the end bridge to the edges, and runs on over them down the sides
export const BOARD = { W: 4096, H: 512, x: [0, 1.84] };      // the same for a picture over the whole koto
// rgb: the colour; of plain wood, that of the bare wood. sear: the colour of the char on it, which the bridges rub off where they stand (lacquer.js). kind: how the board is cut from the log. grain: how strong the figure is. shine: polish. coat: a polished coat that mirrors the sky (lacquer.js). dust: gold flakes strewn into the lacquer; shell: they are mother-of-pearl. board: the picture over the whole koto (the function in makie.js that draws it).
export const WOODS = {
  flat: { name: 'Flat cut', kind: 0, rgb: [.36, .178, .060], sear: [.056, .024, .010], grain: 1, shine: .04, swatch: 'repeating-radial-gradient(ellipse 60% 26% at 10% 50%, #a9703f 0 5px, #7e4c28 6px 7px)' },
  straight: { name: 'Straight grain', kind: 1, rgb: [.365, .184, .068], sear: [.088, .040, .017], grain: .9, shine: .04, swatch: 'repeating-linear-gradient(#bf8a55 0 4px, #98673a 5px 6px)' },
  swirl: { name: 'Swirling grain', kind: 2, rgb: [.36, .170, .053], sear: [.048, .019, .008], grain: 1.15, shine: .07, swatch: 'repeating-radial-gradient(circle at 30% 60%, #9c5a30 0 4px, #6d3719 5px 6px)' },
  lacquer: { name: 'Black lacquer', kind: 0, rgb: [.0065, .0048, .0062], grain: .35, shine: .17, coat: 1, swatch: 'linear-gradient(160deg, #57505a 0 8%, #17131a 30% 100%)' },
  red: { name: 'Red lacquer', kind: 0, rgb: [.27, .014, .010], grain: .3, shine: .20, coat: 1, swatch: 'linear-gradient(160deg, #e58a78 0 8%, #9c2a20 30% 100%)' },
  indigo: { name: 'Indigo lacquer', kind: 0, rgb: [.014, .034, .115], grain: .35, shine: .20, coat: 1, swatch: 'linear-gradient(160deg, #7f93c4 0 8%, #1f3566 30% 100%)' },
  green: { name: 'Green lacquer', kind: 0, rgb: [.017, .051, .028], grain: .3, shine: .18, coat: 1, swatch: 'linear-gradient(160deg, #8fb39c 0 8%, #23402f 30% 100%)' },      // 青漆: the old lacquer called "blue", made of yellow and indigo
  gold: { name: 'Gold dust', kind: 0, rgb: [.011, .0058, .0045], grain: .25, shine: .20, coat: 1, dust: 1, swatch: 'radial-gradient(circle at 30% 30%, #f7dc96 0 1px, transparent 1.6px) 0 0/9px 11px, radial-gradient(circle at 70% 60%, #d9a441 0 1.2px, transparent 1.8px) 3px 4px/13px 9px, #1d1412' },
  musashino: { name: 'Musashino flowers', kind: 0, rgb: [.0085, .0052, .0046], grain: .25, shine: .18, coat: 1, dust: .3, board: 'paint', swatch: '#1d1412' },
  amber: { name: 'Amber lacquer', kind: 0, rgb: [.098, .021, .0085], grain: .95, shine: .20, coat: 1, swatch: 'linear-gradient(160deg, #d9a078 0 8%, #6b2f1a 30% 100%)' },      // 溜塗: clear brown lacquer over red, through which the grain is seen
  shell: { name: 'Mother-of-pearl', kind: 0, rgb: [.0062, .0072, .0098], grain: .25, shine: .20, coat: 1, dust: 1, shell: 1, swatch: 'radial-gradient(circle at 30% 30%, #9fe6d4 0 1.1px, transparent 1.7px) 0 0/9px 11px, radial-gradient(circle at 70% 60%, #e6a8cf 0 1.2px, transparent 1.8px) 3px 4px/13px 9px, radial-gradient(circle at 50% 50%, #9db8f2 0 1px, transparent 1.6px) 5px 2px/11px 13px, #10141c' },      // 微塵貝: crushed shell strewn into black lacquer
  stream: { name: 'Golden stream', kind: 0, rgb: [.0085, .0058, .0048], grain: .25, shine: .18, coat: 1, dust: .12, board: 'stream', swatch: '#1d1412' },
};
// The bridges (ji): colour and shine; tip: the colour of the top, and from which height on, in metres. Strings: their colour on the screen, always a light one, because the strings have to stand out on every wood.
export const IVORY = [.86, .82, .73, .14];
export const BRIDGES = {
  white: { name: 'White', rgb: IVORY, swatch: '#f1ebda' },
  black: { name: 'Black', rgb: [.040, .034, .042, .55], swatch: '#3a343c' },
  red: { name: 'Red', rgb: [.46, .040, .026, .40], swatch: '#b5382c' },
  gold: { name: 'Gold', rgb: [.74, .46, .13, .55], swatch: '#dcae58' },
  wood: { name: 'Rosewood', rgb: [.115, .034, .021, .30], tip: [.86, .82, .73, .0438], swatch: '#5a2f24' },      // as on the kotos of old: dark hardwood, and only the tip under the string is ivory
  jade: { name: 'Jade', rgb: [.33, .56, .40, .45], swatch: '#9cc4a8' },
  cherry: { name: 'Cherry pink', rgb: [.80, .42, .46, .30], swatch: '#e8b0b6' },
};
export const CORDS = {
  cream: { name: 'Cream', rgb: [.93, .87, .72] },
  gold: { name: 'Gold', rgb: [1, .80, .36] },
  rose: { name: 'Rose', rgb: [1, .79, .80] },
  sky: { name: 'Sky blue', rgb: [.70, .89, 1] },
  wisteria: { name: 'Wisteria', rgb: [.87, .82, 1] },
  leaf: { name: 'Young leaf', rgb: [.82, .95, .70] },
};
export const FREE_SKIN = { wood: 'flat', art: 'blossom', ji: 'white', cord: 'cream' };      // the koto of somebody who has never changed theirs
export const SKINS = { wood: WOODS, ji: BRIDGES, cord: CORDS };      // and art: PICTURES, below
// Everything the 3D view and the still picture need to know, from a choice like { wood: 'red', ji: 'gold', cord: 'cream' }.
// A bridge too much like the wood, such as black on black lacquer, is lightened until it stands out: tuning needs to see it.
export const light = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2], apart = (a, b) => (Math.max(light(a), light(b)) + .05) / (Math.min(light(a), light(b)) + .05);
const clear = (ji, wood) => { let out = ji; for (let k = .02; apart(out, wood) < 2 && k < 1; k += .02) out = ji.map((v, i) => i < 3 ? v + (IVORY[i] - v) * k : v); return out; };
// tint: on the big screen of "Play together" the cloth at the head and the picture on the right end are in the colour of the player, { main, light, deep } as in together-stages.js, so everybody finds their koto. tail: the colour of that cloth, linear.
const rgbOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), between = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
export const lookOf = (c, tint) => ({ ...tint ? { tail: between(rgbOf(tint.deep), rgbOf(tint.main), .75).map(v => (v / 255) ** 2.2) } : {}, ...WOODS[c.wood] ?? WOODS.flat, ji: clear((BRIDGES[c.ji] ?? BRIDGES.white).rgb, (WOODS[c.wood] ?? WOODS.flat).rgb), tip: BRIDGES[c.ji]?.tip, cord: (CORDS[c.cord] ?? CORDS.cream).rgb, over: WOODS[c.wood]?.board ? BOARD.x : ART.x, cloth: PICTURES[c.art]?.cloth ? WOODS[c.wood]?.board ? ART.x[1] : 1 : 0 });      // over: where the picture lies. cloth: how far from the right end it is cloth, in metres, or 0
export const GOLD = ['#f7dc96', '#d9a441', '#a8701f'], TAU = 2 * Math.PI, { W, H } = ART;
export const rand = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;
export const gold = (c, y0 = 0, y1 = H) => { const g = c.createLinearGradient(0, y0, W, y1); g.addColorStop(0, GOLD[0]); g.addColorStop(.5, GOLD[1]); g.addColorStop(1, GOLD[0]); return g; };
export const dust = (c, n, r) => { c.fillStyle = GOLD[0]; for (let i = 0; i < n; i++) { c.globalAlpha = .25 + .6 * r(); c.beginPath(); c.arc(W * r(), H * r(), .8 + 2 * r() * r(), 0, TAU); c.fill(); } c.globalAlpha = 1; };
function blossom(c, x, y, r, a, petal, heart) {
  c.save(); c.translate(x, y); c.rotate(a); for (let k = 0; k < 5; k++) { c.rotate(TAU / 5); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-r * .78, -r * .42, -r * .5, -r * 1.06, -r * .1, -r); c.lineTo(0, -r * .84); c.lineTo(r * .1, -r); c.bezierCurveTo(r * .5, -r * 1.06, r * .78, -r * .42, 0, 0); c.fillStyle = petal; c.fill(); c.strokeStyle = heart; c.lineWidth = Math.max(1, r * .035); c.stroke(); }
  for (let k = 0; k < 10; k++) { c.rotate(TAU / 10); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r * .42); c.stroke(); c.beginPath(); c.arc(0, -r * .44, r * .05, 0, TAU); c.fillStyle = heart; c.fill(); } c.restore();
}
// The pictures for the right end. Only the blossoms, the usual ones, are drawn in this file; the others are in pictures.js, which is loaded when one of them is first worn or shown. cloth: a woven cover (cloth in lacquer.js draws the threads).
export const PICTURES = {
  none: { name: 'Plain wood' },
  blossom: { name: 'Blossoms', draw(c) {
    const r = rand(11); dust(c, 160, r); c.strokeStyle = gold(c); c.lineCap = 'round'; let x = -10, y = H * .86; const limb = (x, y, a, w, n) => { for (let i = 0; i < n; i++) { const X = x + Math.cos(a) * 92, Y = y + Math.sin(a) * 92; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + X) / 2 + 14 * (r() - .5), (y + Y) / 2 + 22 * (r() - .5), X, Y); c.stroke(); if (w > 5 && i % 2) limb(X, Y, a + (i % 4 === 1 ? .8 : -.9), w * .42, 2); x = X; y = Y; w *= .86; a += (r() - .42) * .34; } };
    limb(x, y, -1.05, 22, 9); for (const [x, y, s, a] of [[96, 690, 62, .2], [214, 560, 74, 1], [120, 452, 46, .5], [262, 384, 60, .1], [166, 262, 70, .8], [292, 196, 44, .3], [226, 118, 34, 1.2], [58, 838, 38, .9], [300, 690, 40, .4]]) blossom(c, x, y, s, a, s > 55 ? '#ffd9df' : '#f8b4c2', '#b3243f'); } },
  waves: { name: 'Waves' },
  moon: { name: 'Moon' },
  maple: { name: 'Maple' },
  fuji: { name: 'Mountain' },
  wisteria: { name: 'Wisteria' },
  cranes: { name: 'Cranes' },
  koi: { name: 'Koi' },
  geese: { name: 'Geese over the sandbanks' },
  pine: { name: 'Pine wind' },
  sleeves: { name: 'Layered sleeves' },
  kikyo: { name: 'Bellflower' },
  cricket: { name: 'Singing cricket' },
  yatsuhashi: { name: 'Eight bridges' },
  tonight: { name: 'Tonight’s moon' },
  sasa: { name: 'Snow on bamboo grass' },
  frame: { name: 'Hardwood frame' },
  fans: { name: 'Floating fans' },
  hare: { name: 'Hares on the waves' },
  shochikubai: { name: 'Pine, bamboo, plum' },
  dolls: { name: 'Paper dolls' },
  carps: { name: 'Carp streamers' },
  hanabi: { name: 'Fireworks' },
  hemp: { name: 'Hemp leaf cloth', cloth: true },
  arrows: { name: 'Arrow feather cloth', cloth: true },
  brocade: { name: 'Gold brocade', cloth: true },
  bridges: { name: 'Bridges on a stream', cloth: true },
  stripes: { name: 'Edo stripes', cloth: true },
  scrolls: { name: 'Vine scrolls', cloth: true },
  own: { name: 'Your picture' },
};
SKINS.art = PICTURES;
// What can be seen of a picture with clear parts: the box around it, from 0 to 1. null: the picture has no clear parts. a: its pixels (red, green, blue, opacity), w by h.
export function seen(a, w, h) {
  let x0 = w, y0 = h, x1 = -1, y1 = -1, clear = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = a[4 * (y * w + x) + 3]; if (v < 250) clear++; if (v > 8) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
  return clear < .005 * w * h ? null : x1 < 0 ? [0, 0, 1, 1] : [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h];
}
const look = own => { const k = Math.min(1, 256 / Math.max(own.width, own.height)), w = Math.max(1, Math.round(own.width * k)), h = Math.max(1, Math.round(own.height * k)), c = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d', { willReadFrequently: true }); c.drawImage(own, 0, 0, w, h); return seen(c.getImageData(0, 0, w, h).data, w, h); };
// To keep a picture in the browser: JPEG is small but fills clear parts with black, so those become WebP, or PNG in Safari.
export const packArt = s => look(s) ? s.toDataURL('image/webp', .9) : s.toDataURL('image/jpeg', .86);
// A file that is fetched when it is first needed: until then null, and `came` is called when it is there.
const got = {}, asked = {}, bring = (name, load, came) => { if (got[name]) return got[name]; (asked[name] ??= load().then(m => { got[name] = m; }, () => { asked[name] = null; })).then(() => { if (got[name]) came?.(); }); return null; };
const far = came => bring('pictures', () => import('./pictures.js'), came), flowers = came => bring('makie', () => import('./makie.js'), came), apiece = id => id !== 'none' && id !== 'own' && PICTURES[id];
export function drawArt(id, own, came) {
  const s = Object.assign(document.createElement('canvas'), { width: W, height: H }), c = s.getContext('2d'); if (apiece(id)) (PICTURES[id].draw ?? far(came)?.DRAW[id])?.(c);
  if (id === 'own' && own) {
    if (own.width === W && own.height === H) c.drawImage(own, 0, 0); else {      // a photo fills the place; a picture with clear parts, such as a crest, is shown whole on the wood
      const b = look(own), [x0, y0, x1, y1] = b ?? [0, 0, 1, 1], w = (x1 - x0) * own.width, h = (y1 - y0) * own.height, k = (b ? Math.min : Math.max)(W / w, H / h); c.imageSmoothingQuality = 'high'; c.drawImage(own, x0 * own.width, y0 * own.height, w, h, (W - w * k) / 2, (H - h * k) / 2, w * k, h * k);
    }
  }
  return s;
}
// The picture for the 3D view: the one on the right end, or with a wood that has a board the whole koto, with that one in its place. null: nothing to show. The flowers are fetched when they are first needed: until then the lacquer is plain, and `came` is called when they are there.
// The picture in the colours of one player: what is dark in it becomes the deep one, what is light the light one, and where the wood would show through lies cloth in the player's colour. So the pattern stays and can be told at a glance from the next koto. A photo of the player's own keeps its colours and gets a frame.
function inColour(id, own, { main, light, deep }, came) {
  const s = drawArt(id, own, came), c = s.getContext('2d', { willReadFrequently: true }), M = rgbOf(main), L = rgbOf(light), D = between(rgbOf(deep), M, .3); if (id === 'own' && own) { c.lineWidth = 60; c.strokeStyle = main; c.strokeRect(0, 0, W, H); c.lineWidth = 5; c.strokeStyle = light; c.strokeRect(33, 33, W - 66, H - 66); return s; }
  const p = c.getImageData(0, 0, W, H), a = p.data, open = seen(a, W, H) !== null, tone = l => open && l < .4 ? .3 * l : l;      /* open: on wood; there a red leaf would be as dark as the cloth and get lost, so it becomes darker */ for (let i = 0; i < a.length; i += 4) { const o = a[i + 3] / 255, y = tone((.2126 * a[i] + .7152 * a[i + 1] + .0722 * a[i + 2]) / 255) * o + .36 * (1 - o), k = y < .45 ? y / .45 : Math.min(1, (y - .45) / .4); for (let j = 0; j < 3; j++) a[i + j] = y < .45 ? D[j] + (M[j] - D[j]) * k : M[j] + (L[j] - M[j]) * k; a[i + 3] = 255; }
  c.putImageData(p, 0, 0); if (!apiece(id)) { c.fillStyle = deep; c.fillRect(0, 0, 46, H); c.fillStyle = light; c.fillRect(44, 0, 4, H); } return s;      // without a picture: plain cloth with a sewn edge
}
export function coverOf(choice, own, came, tint) {
  const end = tint ? inColour(choice.art, own, tint, came) : !choice.art || choice.art === 'none' ? null : drawArt(choice.art, own, came); if (!WOODS[choice.wood]?.board) return end;
  const s = Object.assign(document.createElement('canvas'), { width: BOARD.W, height: BOARD.H }), c = s.getContext('2d'), x = BOARD.W * (1 - ART.x[1] / BOARD.x[1]); flowers(came)?.[WOODS[choice.wood].board](c, BOARD.W, BOARD.H); if (end) { c.clearRect(x, 0, BOARD.W, BOARD.H); c.imageSmoothingQuality = 'high'; c.drawImage(end, x, 0, BOARD.W - x, BOARD.H); } return s;
}
// The auto tuner: a bridge under its string that slides to and fro. tile: in colour on wood, for the store; otherwise in the colour of the words beside it.
export function tunerIcon(tile) {
  const [cord, ji, way] = tile ? ['#f3e6cf', '#fbf6ea', '#ffd45e'] : Array(3).fill('currentColor'), line = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const all = line(tile ? 'M-4 4.2H29' : 'M1.5 4.2H22.5', tile ? 1.1 : 1.5, cord) + `<path fill="${ji}" d="M10.7 5h2.6l.5 2.1c.5 2.4 2 5.2 4.5 8.4h-3.8c-.5-2-1.3-3.1-2.5-3.1s-2 1.1-2.5 3.1H5.7c2.5-3.2 4-6 4.5-8.4z"/>` + line('M4.6 20.3H19.4M7.4 17.5 4.6 20.3l2.8 2.8M16.6 17.5 19.4 20.3l-2.8 2.8', 2.1, way);
  return `<svg class="tunes" viewBox="0 0 24 24" aria-hidden="true">${tile ? `<path fill="#85552f" d="M0 0h24v24H0z"/><g transform="translate(2.4 1.3) scale(.8)">${all}</g>` : all}</svg>`;
}
// A small picture of a skin for its button: the picture itself, a bridge, three strings on wood, or a piece of the wood.
export function swatch(name, id) {
  if (name === 'art' && apiece(id)) { const s = drawArt(id, null, () => s.getContext('2d').drawImage(drawArt(id), 0, 0)); return s; } if (WOODS[id]?.board && name === 'wood') { const s = Object.assign(document.createElement('canvas'), { width: 124, height: 124 }), c = s.getContext('2d'), fill = () => { c.fillStyle = WOODS[id].swatch; c.fillRect(0, 0, 124, 124); if (got.makie) { const k = 124 / 452; c.setTransform(k, 0, 0, k, -BOARD.W * .565 * k, -60 * k); got.makie[WOODS[id].board](c, BOARD.W, BOARD.H); c.setTransform(1, 0, 0, 1, 0, 0); } }; flowers(fill); fill(); return s; } if (name !== 'ji') { const e = document.createElement('i'); if (name === 'wood') e.style.background = WOODS[id].swatch; else if (name === 'cord') { const col = `rgb(${CORDS[id].rgb.map(v => Math.round(255 * v)).join()})`; e.style.background = `linear-gradient(transparent 14px, ${col} 14px 17px, transparent 17px 29px, ${col} 29px 32px, transparent 32px 44px, ${col} 44px 47px, transparent 47px), #6d4122`; } else if (id === 'own') e.textContent = '+'; return e; }
  const s = Object.assign(document.createElement('canvas'), { width: 124, height: 124 }), c = s.getContext('2d'); c.fillStyle = '#85552f'; c.fillRect(0, 0, 124, 124); c.beginPath(); jiCurve('normal', 5).forEach(([u, w], i) => c[i ? 'lineTo' : 'moveTo'](62 + u * 1750, 112 - w * 1750)); c.closePath(); c.fillStyle = BRIDGES[id].swatch; c.fill(); if (BRIDGES[id].tip) { c.save(); c.clip(); c.fillStyle = BRIDGES.white.swatch; c.fillRect(0, 0, 124, 112 - BRIDGES[id].tip[3] * 1750); c.restore(); } c.strokeStyle = '#00000055'; c.lineWidth = 2; c.stroke(); return s;
}

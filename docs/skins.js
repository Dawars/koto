// How the player's koto looks: the wood, a picture on its right end, the bridges and the strings. Some are bought with petals in the store: those with a price in GOODS (progress.js), the others are free. Everything is drawn here; a player's own picture stays in their browser.
import { jiCurve } from './ji-shape.js';
export const ART = { W: 378, H: 1024, x: [0, .087], y: .1177 };               // picture in pixels, and where it lies: metres from the right end, half its width across. It covers all the wood from under the end bridge to the edges, and runs on over them down the sides
export const BOARD = { W: 4096, H: 512, x: [0, 1.82] };      // the same for a picture over the whole koto
// kind: how the board is cut from the log. grain: how strong the figure is. shine: polish. coat: a polished coat that mirrors the sky (lacquer.js). dust: gold flakes strewn into the lacquer. board: a picture over the whole koto (makie.js).
export const WOODS = {
  flat: { name: 'Flat cut', kind: 0, rgb: [.27, .118, .046], grain: 1, shine: .04, swatch: 'repeating-radial-gradient(ellipse 60% 26% at 10% 50%, #a9703f 0 5px, #7e4c28 6px 7px)' },
  straight: { name: 'Straight grain', kind: 1, rgb: [.36, .185, .080], grain: .9, shine: .04, swatch: 'repeating-linear-gradient(#bf8a55 0 4px, #98673a 5px 6px)' },
  swirl: { name: 'Swirling grain', kind: 2, rgb: [.25, .085, .032], grain: 1.15, shine: .07, swatch: 'repeating-radial-gradient(circle at 30% 60%, #9c5a30 0 4px, #6d3719 5px 6px)' },
  lacquer: { name: 'Black lacquer', kind: 0, rgb: [.0065, .0048, .0062], grain: .35, shine: .17, coat: 1, swatch: 'linear-gradient(160deg, #57505a 0 8%, #17131a 30% 100%)' },
  red: { name: 'Red lacquer', kind: 0, rgb: [.27, .014, .010], grain: .3, shine: .20, coat: 1, swatch: 'linear-gradient(160deg, #e58a78 0 8%, #9c2a20 30% 100%)' },
  indigo: { name: 'Indigo lacquer', kind: 0, rgb: [.014, .034, .115], grain: .35, shine: .20, coat: 1, swatch: 'linear-gradient(160deg, #7f93c4 0 8%, #1f3566 30% 100%)' },
  gold: { name: 'Gold dust', kind: 0, rgb: [.011, .0058, .0045], grain: .25, shine: .20, coat: 1, dust: 1, swatch: 'radial-gradient(circle at 30% 30%, #f7dc96 0 1px, transparent 1.6px) 0 0/9px 11px, radial-gradient(circle at 70% 60%, #d9a441 0 1.2px, transparent 1.8px) 3px 4px/13px 9px, #1d1412' },
  musashino: { name: 'Musashino flowers', kind: 0, rgb: [.0085, .0052, .0046], grain: .25, shine: .18, coat: 1, dust: .3, board: true, swatch: '#1d1412' },
};
// The bridges (ji): colour and shine. Strings: their colour on the screen, always a light one, because the strings have to stand out on every wood.
export const IVORY = [.86, .82, .73, .14];
export const BRIDGES = {
  white: { name: 'White', rgb: IVORY, swatch: '#f1ebda' },
  black: { name: 'Black', rgb: [.040, .034, .042, .55], swatch: '#3a343c' },
  red: { name: 'Red', rgb: [.46, .040, .026, .40], swatch: '#b5382c' },
  gold: { name: 'Gold', rgb: [.74, .46, .13, .55], swatch: '#dcae58' },
};
export const CORDS = {
  cream: { name: 'Cream', rgb: [.93, .87, .72] },
  gold: { name: 'Gold', rgb: [1, .80, .36] },
  rose: { name: 'Rose', rgb: [1, .79, .80] },
  sky: { name: 'Sky blue', rgb: [.70, .89, 1] },
};
export const SKINS = { wood: WOODS, ji: BRIDGES, cord: CORDS };      // and art: PICTURES, below
// Everything the 3D view and the still picture need to know, from a choice like { wood: 'red', ji: 'gold', cord: 'cream' }.
// A bridge too much like the wood, such as black on black lacquer, is lightened until it stands out: tuning needs to see it.
export const light = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2], apart = (a, b) => (Math.max(light(a), light(b)) + .05) / (Math.min(light(a), light(b)) + .05);
const clear = (ji, wood) => { let out = ji; for (let k = .02; apart(out, wood) < 2 && k < 1; k += .02) out = ji.map((v, i) => i < 3 ? v + (IVORY[i] - v) * k : v); return out; };
export const lookOf = c => ({ ...WOODS[c.wood] ?? WOODS.flat, ji: clear((BRIDGES[c.ji] ?? BRIDGES.white).rgb, (WOODS[c.wood] ?? WOODS.flat).rgb), cord: (CORDS[c.cord] ?? CORDS.cream).rgb, over: WOODS[c.wood]?.board ? BOARD.x : ART.x, cloth: PICTURES[c.art]?.cloth ? WOODS[c.wood]?.board ? ART.x[1] : 1 : 0 });      // over: where the picture lies. cloth: how far from the right end it is cloth, in metres, or 0
const GOLD = ['#f7dc96', '#d9a441', '#a8701f'], TAU = 2 * Math.PI, { W, H } = ART;
const rand = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;
const gold = (c, y0 = 0, y1 = H) => { const g = c.createLinearGradient(0, y0, W, y1); g.addColorStop(0, GOLD[0]); g.addColorStop(.5, GOLD[1]); g.addColorStop(1, GOLD[0]); return g; };
const dust = (c, n, r) => { c.fillStyle = GOLD[0]; for (let i = 0; i < n; i++) { c.globalAlpha = .25 + .6 * r(); c.beginPath(); c.arc(W * r(), H * r(), .8 + 2 * r() * r(), 0, TAU); c.fill(); } c.globalAlpha = 1; };
function blossom(c, x, y, r, a, petal, heart) {
  c.save(); c.translate(x, y); c.rotate(a); for (let k = 0; k < 5; k++) { c.rotate(TAU / 5); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-r * .78, -r * .42, -r * .5, -r * 1.06, -r * .1, -r); c.lineTo(0, -r * .84); c.lineTo(r * .1, -r); c.bezierCurveTo(r * .5, -r * 1.06, r * .78, -r * .42, 0, 0); c.fillStyle = petal; c.fill(); c.strokeStyle = heart; c.lineWidth = Math.max(1, r * .035); c.stroke(); }
  for (let k = 0; k < 10; k++) { c.rotate(TAU / 10); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r * .42); c.stroke(); c.beginPath(); c.arc(0, -r * .44, r * .05, 0, TAU); c.fillStyle = heart; c.fill(); } c.restore();
}
function maple(c, x, y, r, a, fill) {
  c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = fill; c.beginPath(); const tips = [[-2.35, .5], [-1.55, .78], [-.78, .95], [0, 1.08], [.78, .95], [1.55, .78], [2.35, .5]];
  c.moveTo(0, r * .16); for (const [t, l] of tips) { const p = (b, d) => [Math.sin(t + b) * d * r, -Math.cos(t + b) * d * r]; c.lineTo(...p(-.36, l * .36)); c.lineTo(...p(-.17, l * .66)); c.lineTo(...p(0, l)); c.lineTo(...p(.17, l * .66)); c.lineTo(...p(.36, l * .36)); } c.closePath(); c.fill();
  c.strokeStyle = GOLD[0]; c.lineWidth = r * .03; for (const [t, l] of tips) { c.beginPath(); c.moveTo(0, r * .1); c.lineTo(Math.sin(t) * l * r * .82, -Math.cos(t) * l * r * .82); c.stroke(); } c.lineWidth = r * .06; c.beginPath(); c.moveTo(0, r * .1); c.quadraticCurveTo(r * .1, r * .5, -r * .05, r * .85); c.stroke(); c.restore();
}
const hem = (c, band, thread) => { c.fillStyle = band; c.fillRect(0, 0, 46, H); c.fillStyle = thread; c.fillRect(44, 0, 4, H); for (let y = 8; y < H; y += 26) c.fillRect(33, y, 4, 15); };      // the sewn edge along the end bridge
export const PICTURES = {
  none: { name: 'Plain wood' },
  blossom: { name: 'Blossoms', draw(c) {
    const r = rand(11); dust(c, 160, r); c.strokeStyle = gold(c); c.lineCap = 'round'; let x = -10, y = H * .86; const limb = (x, y, a, w, n) => { for (let i = 0; i < n; i++) { const X = x + Math.cos(a) * 92, Y = y + Math.sin(a) * 92; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + X) / 2 + 14 * (r() - .5), (y + Y) / 2 + 22 * (r() - .5), X, Y); c.stroke(); if (w > 5 && i % 2) limb(X, Y, a + (i % 4 === 1 ? .8 : -.9), w * .42, 2); x = X; y = Y; w *= .86; a += (r() - .42) * .34; } };
    limb(x, y, -1.05, 22, 9); for (const [x, y, s, a] of [[96, 690, 62, .2], [214, 560, 74, 1], [120, 452, 46, .5], [262, 384, 60, .1], [166, 262, 70, .8], [292, 196, 44, .3], [226, 118, 34, 1.2], [58, 838, 38, .9], [300, 690, 40, .4]]) blossom(c, x, y, s, a, s > 55 ? '#ffd9df' : '#f8b4c2', '#b3243f'); } },
  waves: { name: 'Waves', draw(c) {
    c.fillStyle = '#16264f'; c.fillRect(0, 0, W, H); const R = 59; for (let row = -1, y = 0; y < H + 2 * R; row++, y += R / 2) for (let x = (row & 1 ? R : 0) - R; x < W + 2 * R; x += 2 * R) { for (const [k, col] of [[1, '#16264f'], [.97, '#e2b656'], [.91, '#1d3364'], [.69, '#e2b656'], [.64, '#1d3364'], [.40, '#e2b656'], [.34, '#1d3364']]) { c.fillStyle = col; c.beginPath(); c.arc(x, y + R, R * k, 0, TAU); c.fill(); } } } },
  moon: { name: 'Moon', draw(c) {
    const r = rand(5); dust(c, 240, r); c.fillStyle = gold(c, 120, 420); c.beginPath(); c.ellipse(190, 270, 106, 132, 0, 0, TAU); c.fill(); c.strokeStyle = '#e9c775'; c.lineCap = 'round';
    for (let i = 0; i < 30; i++) { const x = W * r(), lean = (r() - .35) * 190, top = 400 + 330 * r(); c.lineWidth = 3 + 3 * r(); c.beginPath(); c.moveTo(x, H + 10); c.quadraticCurveTo(x + lean * .15, (H + top) / 2, x + lean, top); c.stroke(); if (i % 3 === 0) for (let k = 0; k < 11; k++) { const u = k / 11; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x + lean * (1 - .16 * u), top + 74 * u); c.quadraticCurveTo(x + lean + 18, top + 74 * u + 2, x + lean + 34 - 10 * u, top + 74 * u + 30); c.stroke(); } } } },
  maple: { name: 'Maple', draw(c) { const r = rand(23); dust(c, 140, r); for (const [x, y, s, a, f] of [[92, 150, 112, -.5, '#c8342a'], [256, 300, 96, .6, '#e0662a'], [116, 446, 84, 1.4, '#d99a2b'], [246, 590, 118, -.2, '#b3202a'], [88, 726, 88, .9, '#e0662a'], [250, 868, 100, -1, '#c8342a'], [304, 92, 54, 1.9, '#d99a2b'], [40, 920, 62, .2, '#d99a2b']]) maple(c, x, y, s, a, f); } },
  fuji: { name: 'Mountain', draw(c) {
    const r = rand(31), sky = c.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#16264f'); sky.addColorStop(.55, '#3c5c8f'); sky.addColorStop(1, '#e8b48a'); c.fillStyle = sky; c.fillRect(0, 0, W, H); dust(c, 130, r); c.fillStyle = gold(c, 90, 250); c.beginPath(); c.arc(248, 176, 60, 0, TAU); c.fill();
    const slope = k => { c.beginPath(); c.moveTo(-330, H); c.bezierCurveTo(-60, 880, 70, 640, 134, 440); c.quadraticCurveTo(176, 452, 218, 440); c.bezierCurveTo(282, 640, 412, 880, 682, H); c.closePath(); c[k](); }; c.fillStyle = '#27396b'; slope('fill'); c.save(); slope('clip');
    c.fillStyle = '#fbf6ee'; c.beginPath(); c.moveTo(0, 430); c.lineTo(W, 430); c.lineTo(W, 690); [[306, 640], [280, 720], [252, 618], [226, 760], [198, 640], [174, 730], [150, 626], [122, 752], [96, 622], [70, 706], [46, 640], [0, 690]].forEach(p => c.lineTo(...p)); c.closePath(); c.fill(); c.restore();
    for (const [x, y, w] of [[-30, 800, 260], [170, 880, 250], [-60, 960, 300], [210, 700, 190]]) { c.fillStyle = gold(c, y - 30, y + 60); c.beginPath(); c.roundRect(x, y, w, 26, 13); c.roundRect(x + 40, y - 22, w * .55, 26, 13); c.roundRect(x + 70, y + 20, w * .5, 22, 11); c.fill(); } } },
  wisteria: { name: 'Wisteria', draw(c) {
    const r = rand(17); dust(c, 150, r); c.strokeStyle = gold(c); c.lineCap = 'round'; for (const [w, y, d] of [[20, 70, 60], [11, 128, -50], [8, 40, 90]]) { c.lineWidth = w; c.beginPath(); c.moveTo(-10, y); c.bezierCurveTo(110, y + d, 230, y - d, W + 10, y + d * .3); c.stroke(); }
    for (const [x, y, s, a, f] of [[60, 130, 60, -.7, '#4f7f4a'], [150, 96, 64, .5, '#6c9a55'], [262, 118, 62, -.3, '#4f7f4a'], [320, 70, 50, .8, '#6c9a55'], [20, 60, 44, .4, '#6c9a55']]) for (let k = -2; k <= 2; k++) { c.save(); c.translate(x, y); c.rotate(a + k * .55); c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * .24, s * .5, 0, s); c.quadraticCurveTo(-s * .24, s * .5, 0, 0); c.fill(); c.restore(); }
    for (const [x, y, n] of [[70, 170, 17], [176, 150, 25], [286, 160, 20], [122, 420, 10], [236, 470, 12]]) for (let i = 0; i < n; i++) { const u = i / n, w = 46 * (1 - u) ** .7 + 5, Y = y + i * 27, X = x + 7 * Math.sin(i * .5); for (const k of [-1, 1, 0]) { const R = 17 - 8 * u; c.save(); c.translate(X + k * w * .62, Y + Math.abs(k) * -7); c.fillStyle = ['#efe2fb', '#c9aaf0', '#a583dd', '#8462c4'][Math.min(3, (u * 3 + r() * 1.3) | 0)]; c.beginPath(); c.ellipse(-R * .4, 0, R * .75, R, .5, 0, TAU); c.ellipse(R * .4, 0, R * .75, R, -.5, 0, TAU); c.fill(); c.restore(); } } } },
  cranes: { name: 'Cranes', draw(c) {
    const r = rand(41); dust(c, 200, r); c.fillStyle = '#c23a2b'; c.beginPath(); c.arc(206, 262, 118, 0, TAU); c.fill();
    const crane = (x, y, s, a) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); const line = () => { c.strokeStyle = '#e2b656'; c.lineWidth = 1.6; c.stroke(); }; c.strokeStyle = '#e2b656'; c.lineCap = 'round'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-34, 4); c.lineTo(-84, 15); c.moveTo(-34, 7); c.lineTo(-80, 21); c.stroke();
      for (const up of [-1, 1]) { for (let k = 0; k < 7; k++) { const u = k / 6; c.fillStyle = k > 3 ? '#2a2024' : '#fffaf2'; c.beginPath(); c.moveTo(16 - 30 * u, up * 2); c.quadraticCurveTo(10 - 52 * u, up * (52 - 10 * u), -2 - 74 * u, up * (96 - 34 * u)); c.quadraticCurveTo(-8 - 44 * u, up * (48 - 12 * u), 4 - 34 * u, up * 2); c.fill(); line(); } c.fillStyle = '#fffaf2'; c.beginPath(); c.moveTo(22, 0); c.quadraticCurveTo(26, up * 46, 0, up * 99); c.quadraticCurveTo(-8, up * 50, -26, 0); c.fill(); line(); }
      c.fillStyle = '#fffaf2'; c.beginPath(); c.moveTo(32, 0); c.quadraticCurveTo(6, -14, -40, 0); c.quadraticCurveTo(6, 14, 32, 0); c.fill(); for (const [col, w] of [['#e2b656', 9.5], ['#2a2024', 6.5]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(27, 0); c.quadraticCurveTo(48, -7, 66, 0); c.stroke(); } c.fillStyle = '#fffaf2'; c.beginPath(); c.ellipse(71, 0, 7, 5, 0, 0, TAU); c.fill(); c.fillStyle = '#d23524'; c.beginPath(); c.ellipse(72, -2, 4.5, 3, 0, 0, TAU); c.fill(); c.strokeStyle = '#e2b656'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(78, 0); c.lineTo(94, 1); c.stroke(); c.restore(); };
    crane(150, 300, 1.45, -.85); crane(226, 590, 1.2, -1.1); crane(110, 830, 1, -.7); } },
  koi: { name: 'Koi', draw(c) {
    const r = rand(29), deep = c.createLinearGradient(0, 0, W, H); deep.addColorStop(0, '#0f4a55'); deep.addColorStop(1, '#0a2c40'); c.fillStyle = deep; c.fillRect(0, 0, W, H); c.strokeStyle = '#e2b656'; for (const [x, y, R] of [[70, 130, 96], [300, 520, 120], [60, 900, 110]]) for (let k = 1; k < 5; k++) { c.globalAlpha = .75 - .13 * k; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, R * k / 4, R * k / 5.4, 0, 0, TAU); c.stroke(); } c.globalAlpha = 1; dust(c, 90, r);
    const koi = (x, y, s, a, skin, spots) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); const fin = (X, Y, A, l, w) => { c.save(); c.translate(X, Y); c.rotate(A); c.fillStyle = '#fff3e4cc'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .5, -w, l, -w * .5); c.quadraticCurveTo(l * .86, 0, l, w * .5); c.quadraticCurveTo(l * .5, w * .7, 0, 0); c.fill(); c.restore(); };
      fin(52, -26, -2.1, 50, 22); fin(52, 26, 2.1, 50, 22); fin(-30, -18, -2.4, 30, 13); fin(-30, 18, 2.4, 30, 13); fin(-112, 12, 2.8, 74, 34); const body = () => { c.beginPath(); c.moveTo(104, 0); c.bezierCurveTo(96, -34, 20, -42, -40, -20); c.quadraticCurveTo(-90, -4, -118, 12); c.quadraticCurveTo(-84, 16, -40, 22); c.bezierCurveTo(20, 40, 96, 34, 104, 0); c.closePath(); };
      c.fillStyle = skin; body(); c.fill(); c.save(); body(); c.clip(); for (const [X, Y, w, h, f] of spots) { c.fillStyle = f; c.beginPath(); c.ellipse(X, Y, w, h, .3, 0, TAU); c.fill(); } c.strokeStyle = '#00000022'; c.lineWidth = 1.4; for (let i = -9; i < 6; i++) for (let k = -3; k < 4; k++) { c.beginPath(); c.arc(i * 12 + (k & 1 ? 6 : 0), k * 11, 8, -1, 1); c.stroke(); } c.restore(); c.fillStyle = '#1d1b1f'; for (const k of [-1, 1]) { c.beginPath(); c.arc(84, k * 15, 4, 0, TAU); c.fill(); } c.restore(); };
    koi(190, 300, 1.35, -1.2, '#fff6ea', [[46, -8, 34, 22, '#e2502c'], [-26, 8, 28, 20, '#e2502c']]); koi(160, 716, 1.3, 1.9, '#f0a03c', [[40, 6, 30, 16, '#f8c46a'], [-40, 0, 24, 12, '#d9732a']]); } },
  // Cloth covers for the right end, as many kotos wear them: woven, rough, without polish (cloth in lacquer.js draws the threads).
  hemp: { name: 'Hemp leaf cloth', cloth: true, draw(c) {      // 麻の葉: every triangle of a grid joined to its middle
    c.fillStyle = '#1c3563'; c.fillRect(0, 0, W, H); c.strokeStyle = '#e9e2cf'; c.lineWidth = 4.5; c.lineCap = 'round'; const a = 126, h = a * Math.sqrt(3) / 2; c.beginPath();
    for (let j = -1; j * h < H + h; j++) for (let i = -1; i * a < W + a; i++) { const x = i * a + (j & 1 ? a / 2 : 0), y = j * h, P = [x, y], Q = [x + a, y], R = [x + a / 2, y + h], S = [x - a / 2, y + h]; for (const [A, B] of [[P, Q], [P, R], [P, S]]) { c.moveTo(...A); c.lineTo(...B); } for (const T of [[P, Q, R], [P, R, S]]) { const m = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3]; for (const p of T) { c.moveTo(...m); c.lineTo(...p); } } } c.stroke(); hem(c, '#12244a', '#e9e2cf'); } },
  arrows: { name: 'Arrow feather cloth', cloth: true, draw(c) {      // 矢絣: feathers of arrows, every second row the other way round
    const w = 63, l = 148, d = 44; c.fillStyle = '#efe6d6'; c.fillRect(0, 0, W, H); for (let k = 0; k * w < W; k++) for (let y = -2 * l; y < H + l; y += 2 * l) { const x = k * w, s = k & 1 ? -1 : 1, o = k & 1 ? l : 0; for (const u of [0, 1]) { const e = x + 2 + u * w / 2, f = x + (u + 1) * w / 2 - (u ? 2 : 1), a = u ? 0 : s * d, b = u ? s * d : 0; c.fillStyle = u ? '#6b2f63' : '#7d3b74'; c.beginPath(); c.moveTo(e, y + o + a + d); c.lineTo(f, y + o + b + d); c.lineTo(f, y + o + b + d + l); c.lineTo(e, y + o + a + d + l); c.fill(); } } hem(c, '#4c1f47', '#efe6d6'); } },
  brocade: { name: 'Gold brocade', cloth: true, draw(c) {      // 金襴: linked rings woven in gold, with chrysanthemums
    c.fillStyle = '#8a1a22'; c.fillRect(0, 0, W, H); c.strokeStyle = '#d7a648'; c.lineWidth = 5; const R = 47; for (let y = 0; y < H + R; y += R) for (let x = y / R & 1 ? R : 0; x < W + R; x += 2 * R) { c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke(); c.fillStyle = '#d7a648'; c.beginPath(); c.arc(x, y, 6, 0, TAU); c.fill(); }
    for (const [x, y, r, f] of [[112, 150, 88, '#f3e3bd'], [282, 356, 80, '#e2b04e'], [118, 566, 92, '#e2b04e'], [278, 770, 86, '#f3e3bd'], [104, 944, 72, '#e2b04e']]) { c.save(); c.translate(x, y); c.fillStyle = '#8a1a22'; c.beginPath(); c.arc(0, 0, r * 1.1, 0, TAU); c.fill(); for (const [n, k, g] of [[16, 1, f], [16, .66, '#b3402f'], [12, .56, f]]) for (let i = 0; i < n; i++) { c.save(); c.rotate(TAU * i / n); c.fillStyle = g; c.strokeStyle = '#6d1219'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, -r * k * .62, r * k * 2.6 / n, r * k * .38, 0, 0, TAU); c.fill(); c.stroke(); c.restore(); } c.fillStyle = '#6d1219'; c.beginPath(); c.arc(0, 0, r * .15, 0, TAU); c.fill(); c.restore(); } hem(c, '#4d0e14', '#e2b04e'); } },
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
export function drawArt(id, own) {
  const s = Object.assign(document.createElement('canvas'), { width: W, height: H }), c = s.getContext('2d'); PICTURES[id]?.draw?.(c);
  if (id === 'own' && own) {
    if (own.width === W && own.height === H) c.drawImage(own, 0, 0); else {      // a photo fills the place; a picture with clear parts, such as a crest, is shown whole on the wood
      const b = look(own), [x0, y0, x1, y1] = b ?? [0, 0, 1, 1], w = (x1 - x0) * own.width, h = (y1 - y0) * own.height, k = (b ? Math.min : Math.max)(W / w, H / h); c.imageSmoothingQuality = 'high'; c.drawImage(own, x0 * own.width, y0 * own.height, w, h, (W - w * k) / 2, (H - h * k) / 2, w * k, h * k);
    }
  }
  return s;
}
// The picture for the 3D view: the one on the right end, or with a wood that has a board the whole koto, with that one in its place. null: nothing to show. The flowers are fetched when they are first needed: until then the lacquer is plain, and `came` is called when they are there.
let makie = null, coming = null; const flowers = came => { if (makie) return true; (coming ??= import('./makie.js').then(m => { makie = m; }, () => { coming = null; })).then(() => { if (makie) came?.(); }); return false; };
export function coverOf(choice, own, came) {
  const end = !choice.art || choice.art === 'none' ? null : drawArt(choice.art, own); if (!WOODS[choice.wood]?.board) return end;
  const s = Object.assign(document.createElement('canvas'), { width: BOARD.W, height: BOARD.H }), c = s.getContext('2d'), x = BOARD.W * (1 - ART.x[1] / BOARD.x[1]); if (flowers(came)) makie.paint(c, BOARD.W, BOARD.H); if (end) { c.clearRect(x, 0, BOARD.W, BOARD.H); c.imageSmoothingQuality = 'high'; c.drawImage(end, x, 0, BOARD.W - x, BOARD.H); } return s;
}
// A small picture of a skin for its button: the picture itself, a bridge, three strings on wood, or a piece of the wood.
export function swatch(name, id) {
  if (name === 'art' && PICTURES[id].draw) return drawArt(id); if (WOODS[id]?.board && name === 'wood') { const s = Object.assign(document.createElement('canvas'), { width: 124, height: 124 }), c = s.getContext('2d'), fill = () => { c.fillStyle = WOODS[id].swatch; c.fillRect(0, 0, 124, 124); if (makie) { const k = 124 / 452; c.setTransform(k, 0, 0, k, -BOARD.W * .565 * k, -60 * k); makie.paint(c, BOARD.W, BOARD.H); c.setTransform(1, 0, 0, 1, 0, 0); } }; flowers(fill); fill(); return s; } if (name !== 'ji') { const e = document.createElement('i'); if (name === 'wood') e.style.background = WOODS[id].swatch; else if (name === 'cord') { const col = `rgb(${CORDS[id].rgb.map(v => Math.round(255 * v)).join()})`; e.style.background = `linear-gradient(transparent 14px, ${col} 14px 17px, transparent 17px 29px, ${col} 29px 32px, transparent 32px 44px, ${col} 44px 47px, transparent 47px), #6d4122`; } else if (id === 'own') e.textContent = '+'; return e; }
  const s = Object.assign(document.createElement('canvas'), { width: 124, height: 124 }), c = s.getContext('2d'); c.fillStyle = '#85552f'; c.fillRect(0, 0, 124, 124); c.beginPath(); jiCurve('normal', 5).forEach(([u, w], i) => c[i ? 'lineTo' : 'moveTo'](62 + u * 1750, 112 - w * 1750)); c.closePath(); c.fillStyle = BRIDGES[id].swatch; c.fill(); c.strokeStyle = '#00000055'; c.lineWidth = 2; c.stroke(); return s;
}

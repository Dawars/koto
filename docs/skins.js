// How the player's koto looks: the wood, and a picture on its right end. Everything is drawn here; a player's own picture stays in their browser.
export const ART = { W: 352, H: 1024, x: [.003, .077], y: .113 };               // picture in pixels, and where it lies: metres from the right end, half its width across
// kind: how the board is cut from the log. grain: how strong the figure is. shine: polish.
export const WOODS = {
  flat: { name: 'Flat cut', kind: 0, rgb: [.27, .118, .046], grain: 1, shine: .04, swatch: 'repeating-radial-gradient(ellipse 60% 26% at 10% 50%, #a9703f 0 5px, #7e4c28 6px 7px)' },
  straight: { name: 'Straight grain', kind: 1, rgb: [.36, .185, .080], grain: .9, shine: .04, swatch: 'repeating-linear-gradient(#bf8a55 0 4px, #98673a 5px 6px)' },
  swirl: { name: 'Swirling grain', kind: 2, rgb: [.25, .085, .032], grain: 1.15, shine: .07, swatch: 'repeating-radial-gradient(circle at 30% 60%, #9c5a30 0 4px, #6d3719 5px 6px)' },
  lacquer: { name: 'Black lacquer', kind: 0, rgb: [.014, .011, .013], grain: .35, shine: .17, swatch: 'linear-gradient(160deg, #57505a 0 8%, #17131a 30% 100%)' },
};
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
  own: { name: 'Your picture' },
};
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

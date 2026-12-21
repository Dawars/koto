// What the left hand does, to be seen: the moment it pushes or pulls, the sign of the bend (押 push, ヒ pull) floats up from the finger and fades. No ring and no disc: the bar of the blossom shows the rest.
// The bent string glows. Keys, the bend wheel and the koto itself have no finger: for them the sign rises from the string near its bridge, or further right on the string where the bridge is outside the picture or close to its edge.
const COLOUR = { push: { fill: '#ffd45e', line: '#7d1630', sign: '押' }, pull: { fill: '#8fbcf0', line: '#16335f', sign: 'ヒ' } }, FINGER = 38, LIFE = 900, RISE = 44, SIZE = 34;
// Where the sign starts beside a finger: above it, or at its right where there is no room above.
export const signAt = (x, y, r = 18) => y > FINGER + 2 * r + 8 ? [x, y - FINGER - r + 4] : [x + FINGER + r - 4, y];
const shown = new Map(); let signs = [];      // shown: which bend of each hand or string has had its sign already
export function showHands(o, A, { ms, gap, ring, font, calm, hands = [] }) {
  const near = s => { const least = A.W * .28; let q = A.at(s, A.headX + A.L[s] + .05); if (q[0] < least) q = [least, A.at(s, A.alongAt(least))[1]]; return [q[0], Math.max(SIZE * .7, q[1] - gap * .5)]; }, seen = new Set();
  const once = (key, bend, kind, s, x, y) => { seen.add(key); if (shown.get(key) === bend) return; shown.set(key, bend); signs.push({ kind, t: ms, at: x === undefined ? near(s) : signAt(x, y) }); };
  A.push.forEach((v, s) => {
    if (!v) return; const kind = v < 0 ? 'pull' : 'push', k = calm ? 1 : Math.min(1, (ms - Math.abs(v)) / 130), a = A.at(s, ring), b = A.at(s, A.headX + A.L[s]);
    o.lineCap = 'round'; for (const [c, w, t] of [[COLOUR[kind].fill, 9, .38], ['#fffbe9', 2.5, .95]]) { o.globalAlpha = t * k; o.strokeStyle = c; o.lineWidth = w; o.beginPath(); o.moveTo(...a); o.lineTo(...b); o.stroke(); } o.globalAlpha = 1;
    if (!hands.some(h => h.on && h.s === s)) once(`s${s}`, kind, kind, s);
  });
  for (const h of hands) {
    if (h.on || h.ready) once(h.id ?? `s${h.s}`, h.up ?? h.kind, h.kind, h.s, h.x, h.y);
    if (h.swipe) { const u = h.x + FINGER + 12 + (calm ? 5 : 10 * (ms / 700 % 1)), y = h.y; o.lineCap = o.lineJoin = 'round'; for (const [c, w] of [[COLOUR.pull.line, 9], [COLOUR.pull.fill, 5]]) { o.strokeStyle = c; o.lineWidth = w; o.beginPath(); o.moveTo(u, y); o.lineTo(u + 26, y); o.moveTo(u + 16, y - 10); o.lineTo(u + 26, y); o.lineTo(u + 16, y + 10); o.stroke(); } }
  }
  for (const key of shown.keys()) if (!seen.has(key)) shown.delete(key);
  signs = signs.filter(q => ms - q.t < LIFE); o.textAlign = 'center'; o.textBaseline = 'middle'; o.lineJoin = 'round'; o.font = `800 ${SIZE}px ${font}`;
  for (const { kind, t, at: [x, y] } of signs) { const a = Math.max(0, (ms - t) / LIFE), up = calm ? 0 : RISE * (1 - (1 - a) ** 2), C = COLOUR[kind]; o.globalAlpha = Math.min(1, 2.2 * (1 - a)); o.lineWidth = 7; o.strokeStyle = C.line; o.strokeText(C.sign, x, y - up); o.fillStyle = C.fill; o.fillText(C.sign, x, y - up); } o.globalAlpha = 1;
}

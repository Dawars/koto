// What the left hand does, to be seen: the moment it pushes or pulls, the sign of the bend (押 push, ヒ pull, 揺 vibrato) floats up from the finger and fades. No ring and no disc: the bar of the blossom shows the rest.
// The bent string glows. Keys, the bend wheel and the koto itself have no finger: for them the sign rises from the string near its bridge, or further right on the string where the bridge is outside the picture or close to its edge.
const COLOUR = { push: { fill: '#ffd45e', line: '#7d1630', sign: '押' }, pull: { fill: '#8fbcf0', line: '#16335f', sign: 'ヒ' }, sway: { fill: '#ff9fb8', line: '#7d1630', sign: '揺' } }, FINGER = 38, LIFE = 900, RISE = 44, SIZE = 34;
// Where the sign starts beside a finger: above it, or at its right where there is no room above.
export const signAt = (x, y, r = 18) => y > FINGER + 2 * r + 8 ? [x, y - FINGER - r + 4] : [x + FINGER + r - 4, y];
const shown = new Map(); let signs = [];      // shown: which bend of each hand or string has had its sign already
export function showHands(o, A, { ms, gap, ring, font, calm, hands = [], free = false }) {
  const near = s => { const least = A.W * .28; let q = A.at(s, A.headX + A.L[s] + .05); if (q[0] < least) q = [least, A.at(s, A.alongAt(least))[1]]; return [q[0], Math.max(SIZE * .7, q[1] - gap * .5)]; }, seen = new Set();
  const once = (key, bend, kind, s, x, y) => { seen.add(key); if (shown.get(key) === bend) return; shown.set(key, bend); signs.push({ kind, t: ms, at: x === undefined ? near(s) : signAt(x, y) }); };
  A.push.forEach((bend, s) => {
    const v = bend || A.sway[s]; if (!v) return; const kind = !bend ? 'sway' : v < 0 ? 'pull' : 'push', k = calm ? 1 : Math.min(1, Math.max(0, ms - Math.abs(v)) / 130) * (bend ? 1 : .7 + .3 * Math.sin((ms - v) * Math.PI / 100)) /* a string that sways glows by turns */, a = A.at(s, ring), b = A.at(s, A.free(s)), far = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;      // the glow ends at the right edge of the bridge, its round end included
    for (const [c, w, t] of [[COLOUR[kind].fill, 9, .38], ['#fffbe9', 2.5, .95]]) { o.globalAlpha = t * k; o.strokeStyle = c; o.lineWidth = w; o.lineCap = 'round'; o.beginPath(); o.moveTo(...a); o.lineTo(b[0] + (a[0] - b[0]) * w / 2 / far, b[1] + (a[1] - b[1]) * w / 2 / far); o.stroke(); } o.globalAlpha = 1;
    if (bend ? !hands.some(h => h.on && h.s === s) : free) /* in songs the pink bar shows the vibrato, and a sign would cover other blossoms */ once(`s${s}`, kind, kind, s);
  });
  for (const h of hands) {
    if (h.on || h.ready) once(h.id ?? `s${h.s}`, h.up ?? h.kind, h.kind, h.s, h.x, h.y);
    if (h.swipe) { const d = calm ? 5 : 10 * (ms / 700 % 1), far = h.x + FINGER + 12, push = h.kind === 'push', y = Math.min(h.y, (A.H ?? 1e9) - 26) /* the whole arrow stays in the picture */, p = push ? (a, b) => [far + 10 + b, y - 13 + d + a] : (a, b) => [far + d + a, h.y + b];      /* the arrow of the swipe that is asked for: down for a push, right for a pull */ o.lineCap = o.lineJoin = 'round'; for (const [c, w] of [[COLOUR[h.kind].line, 9], [COLOUR[h.kind].fill, 5]]) { o.strokeStyle = c; o.lineWidth = w; o.beginPath(); o.moveTo(...p(0, 0)); o.lineTo(...p(26, 0)); o.moveTo(...p(16, -10)); o.lineTo(...p(26, 0)); o.lineTo(...p(16, 10)); o.stroke(); } }
  }
  for (const key of shown.keys()) if (!seen.has(key)) shown.delete(key);
  signs = signs.filter(q => ms - q.t < LIFE); o.textAlign = 'center'; o.textBaseline = 'middle'; o.lineJoin = 'round'; o.font = `800 ${SIZE}px ${font}`;
  for (const { kind, t, at: [x, y] } of signs) { const a = Math.max(0, (ms - t) / LIFE), up = calm ? 0 : RISE * (1 - (1 - a) ** 2), C = COLOUR[kind]; o.globalAlpha = Math.min(1, 2.2 * (1 - a)); o.lineWidth = 7; o.strokeStyle = C.line; o.strokeText(C.sign, x, y - up); o.fillStyle = C.fill; o.fillText(C.sign, x, y - up); } o.globalAlpha = 1;
}

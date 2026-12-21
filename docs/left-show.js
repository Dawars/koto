// What the left hand does, to be seen: a ring around the finger with the sign of the bend (押 push, ヒ pull), pale while it waits for its note, coloured and filling up while it holds the tail, ✓ when the tail is won.
// The bent string glows. Keys and the bend wheel have no finger: for them ring and sign are on the string near its bridge, or at the edge of the picture where the bridge is outside.
const COLOUR = { push: { fill: '#ffd45e', line: '#7d1630', ink: '#4a1020', sign: '押' }, pull: { fill: '#8fbcf0', line: '#16335f', ink: '#0e2444', sign: 'ヒ' } }, PALE = '#fffaf5', FINGER = 38;
// Where the sign goes beside the ring of a finger: above it, or at its right where there is no room above.
export const signAt = (x, y, r = 18) => y > FINGER + 2 * r + 8 ? [x, y - FINGER - r + 4] : [x + FINGER + r - 4, y];
export function showHands(o, A, { ms, gap, ring, font, calm, hands = [] }) {
  const disc = (kind, x, y, r, { on = true, done = false } = {}) => { const C = COLOUR[kind]; o.globalAlpha = on ? 1 : .88; o.lineWidth = 3; o.strokeStyle = C.line; o.fillStyle = on ? C.fill : PALE; o.beginPath(); o.arc(x, y, r, 0, 7); o.fill(); o.stroke(); o.fillStyle = C.ink; o.textAlign = 'center'; o.textBaseline = 'middle'; o.font = `700 ${Math.round(r * 1.15)}px ${font}`; o.fillText(done ? '✓' : C.sign, x, y + 1); o.globalAlpha = 1; };
  const round = (h, x, y, r) => {      // the ring: dashed while it waits, then as full as the tail is held
    const C = COLOUR[h.kind], arc = (colour, width, to = 7, from = 0) => { o.strokeStyle = colour; o.lineWidth = width; o.beginPath(); o.arc(x, y, r, from, to); o.stroke(); }; o.lineCap = 'round';
    if (!h.on) { o.setLineDash([2, 9]); arc('rgba(40,14,20,.55)', 7); arc(PALE, 4); o.setLineDash([]); return; }
    arc(C.line, 9); arc(PALE, 5); arc(C.fill, 5, -Math.PI / 2 + 2 * Math.PI * (h.done ? 1 : h.part), -Math.PI / 2);
  };
  A.push.forEach((v, s) => {
    if (!v) return; const kind = v < 0 ? 'pull' : 'push', k = calm ? 1 : Math.min(1, (ms - Math.abs(v)) / 130), r = Math.max(13, gap * .62), q = A.at(s, A.headX + A.L[s] + .05), x = Math.max(r + 14, q[0]), y = Math.max(r + 4, q[1]), a = A.at(s, ring), b = A.at(s, A.headX + A.L[s]), h = hands.find(h => h.on && h.s === s);
    o.lineCap = 'round'; for (const [c, w, t] of [[COLOUR[kind].fill, 9, .38], ['#fffbe9', 2.5, .95]]) { o.globalAlpha = t * k; o.strokeStyle = c; o.lineWidth = w; o.beginPath(); o.moveTo(...a); o.lineTo(...b); o.stroke(); } o.globalAlpha = 1;
    if (h && h.x !== undefined) return;      /* the sign is at the finger */ if (h) round(h, x, y, r + 8); disc(kind, x, y - (1 - k) * 22, r, { done: h?.done });
  });
  for (const h of hands) {
    if (h.x === undefined) { if (!h.on && h.s >= 0) { const r = Math.max(13, gap * .62), q = A.at(h.s, A.headX + A.L[h.s] + .05), x = Math.max(r + 14, q[0]), y = Math.max(r + 4, q[1]); round(h, x, y, r + 8); disc(h.kind, x, y, r, h); } continue; }
    round(h, h.x, h.y, FINGER); disc(h.kind, ...signAt(h.x, h.y), 18, h);
    if (h.swipe) { const u = h.x + FINGER + 12 + (calm ? 5 : 10 * (ms / 700 % 1)), y = h.y; o.lineCap = o.lineJoin = 'round'; for (const [c, w] of [[COLOUR.pull.line, 9], [COLOUR.pull.fill, 5]]) { o.strokeStyle = c; o.lineWidth = w; o.beginPath(); o.moveTo(u, y); o.lineTo(u + 26, y); o.moveTo(u + 16, y - 10); o.lineTo(u + 26, y); o.lineTo(u + 16, y + 10); o.stroke(); } }
  }
}

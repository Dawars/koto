import { GEOM } from './koto-model.js'; import { freeEnd, leftEnd, pressAt } from './strings.js';
// Light along the swinging part of string s: pushed, pulled, swaying, or the one being tuned. strokes: [colour, width, strength]. The round end stays right of the bridge's edge. from: where it starts, metres from the right end; L: its length, if not the one in the picture; k: strength of all strokes. held: so many half tones a hand presses it down: then its left side is lit too, from the left edge of the bridge on.
export function litString(o, A, s, strokes, { from = GEOM.headX, L = A.L[s], dash = [], k = 1, held = 0 } = {}) {
  const a = A.at(s, from), b = A.at(s, freeEnd(L)), far = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; o.lineCap = o.lineJoin = 'round'; o.setLineDash(dash);
  for (const [colour, w, alpha = 1] of strokes) { const u = w / 2 / far; o.globalAlpha = alpha * k; o.strokeStyle = colour; o.lineWidth = w; o.beginPath(); o.moveTo(...a); o.lineTo(b[0] + (a[0] - b[0]) * u, b[1] + (a[1] - b[1]) * u); o.stroke(); if (held > 0) { const e = A.at(s, leftEnd(L), held), m = A.at(s, pressAt(L), held), v = Math.min(.9, w / 2 / (Math.hypot(m[0] - e[0], m[1] - e[1]) || 1)); o.beginPath(); o.moveTo(e[0] + (m[0] - e[0]) * v, e[1] + (m[1] - e[1]) * v); o.lineTo(...m); o.lineTo(...A.at(s, GEOM.headX + GEOM.total)); o.stroke(); } } o.setLineDash([]); o.globalAlpha = 1;
}
// ---- the divider between the hands ----
// Left of it the left hand pushes and pulls, every string. On a koto that happens left of the bridges, so the line runs along their right side as one smooth curve, down to the bridge of string 13. The bridges of the far strings mostly lie outside the picture: there it keeps TOP of the width free for a thumb, down to string 2, and swings out from there.
// SWING: 1 is a straight line. It swings only as far as the middles of the strings allow, where harmonics are pressed: CLEAR points away from them, and a fingertip from that of string 13. ABOVE: so far above string 1 a finger still means that string. BEND: how round both ends are.
// String 1 is often tuned like string 5 or lower, and its bridge is far to the left. Where it is tuned higher (some Hirajōshi have it an octave higher), its bridge stands further right than those of the next strings: there the line begins at that bridge and swings back to the left before string 2.
const TOP = .17, SWING = 2, CLEAR = 28, TIP = 36, ABOVE = 20, BEND = .08, round = u => (u + Math.hypot(u, BEND)) / 2, middle = (A, s) => GEOM.headX + A.L[s] / 2;
function curve(A) {
  const last = A.L.length - 1, x0 = Math.max(0, A.at(0, GEOM.headX + GEOM.total)[0]) + A.W * TOP, far = A.alongAt(x0), y0 = A.at(1, far)[1], y1 = A.at(last, GEOM.headX + A.L[last])[1], x1 = Math.max(A.W * .3, x0, Math.min(A.at(last, freeEnd(A.L[last]) - .02)[0], A.at(last, middle(A, last))[0] - TIP));
  const part = y => 1 - round(1 - round((y - y0) / (y1 - y0))); let p = SWING; for (let s = 1; s < last; s++) { const [x, y] = A.at(s, middle(A, s)), v = part(y), free = (x - CLEAR - x0) / (x1 - x0 || 1); if (free < 1) p = Math.min(p, Math.log(1 - Math.max(.01, free)) / Math.log(1 - v)); } p = Math.max(1, p);
  const start = Math.min(A.at(0, freeEnd(A.L[0]) - .02)[0], A.at(0, middle(A, 0))[0] - TIP), more = Math.max(0, start - x0), first = [0, .5, 1].map(k => A.at(0, A.alongAt(x0 + k * more))[1]), top = Math.max(0, Math.min(...first) - ABOVE), low = Math.max(...first), ease = y => { const k = Math.max(0, Math.min(1, (y - low) / Math.max(6, y0 - low))); return (1 - k * k) ** 4; };
  // s: the string a finger means; without it, the line as it is drawn
  const line = (y, s) => y < top ? 0 : x0 + (x1 - x0) * (1 - (1 - part(y)) ** p) + more * (s === undefined ? ease(y) : s ? 0 : 1); return { line, top, marks: clear(A, line, x1 + TIP) };
}
// Where harmonics are pressed: the real middles, or, when the line reaches one of them, all of them squeezed together evenly toward the nearest one, until each is clear of it. In very low tunings even the nearest one lies too far left: then they all move right, to px.
function clear(A, line, px) {
  const real = A.L.map((_, s) => middle(A, s)), near = Math.min(...real), to = Math.min(near, A.alongAt(px)), put = f => real.map(v => to + (v - near) * f), free = f => put(f).every((x, s) => { const [px, y] = A.at(s, x); return px >= line(y, s) + CLEAR - 1; });
  if (free(1)) return real; let lo = 0, hi = 1; for (let i = 0; i < 12; i++) { const f = (lo + hi) / 2; if (free(f)) lo = f; else hi = f; } return put(lo);
}
// How far right the line is at height y, for string s; mark: where the harmonic of string s is, in metres along the koto.
export function divider(A) {
  let key = '', at = null; const now = () => { const { s, x, y, a, p } = A.look, k = `${A.L} ${s} ${x} ${y} ${a} ${p} ${A.W} ${A.H}`; if (k !== key) { key = k; at = curve(A); } return at; };
  return Object.assign((y, s) => now().line(y, s), { top: () => now().top, mark: s => now().marks[s] });
}
// The left hand's side is a little lighter, and golden or blue while it bends a string.
export function showZone(o, A, hands, H) {
  const lit = hands?.find(h => h.on)?.kind, top = A.border.top?.() ?? 0, line = Array.from({ length: 121 }, (_, i) => top + (H - top) * i / 120).map(y => [A.border(y), y]), draw = q => { o.beginPath(); q.forEach(p => o.lineTo(...p)); };
  o.fillStyle = lit === 'push' ? 'rgba(255,212,94,.15)' : lit ? 'rgba(143,188,240,.18)' : 'rgba(255,225,170,.14)'; draw([[0, top], ...line, [0, H]]); o.fill(); draw(line); o.strokeStyle = 'rgba(255,240,215,.3)'; o.lineWidth = 2; o.lineJoin = 'round'; o.stroke();
}
// ---- the hand itself ----
// What the left hand does, to be seen, on every screen: the moment it pushes or pulls, the sign of the bend (押 push, ヒ pull, 揺 vibrato) floats up from the finger and fades. No ring and no disc: the bar of the blossom shows the rest.
// The bent string glows. Keys, the bend wheel and the koto itself have no finger: for them the sign rises from the string near its bridge, or further right on the string where the bridge is outside the picture or close to its edge.
const COLOUR = { push: { fill: '#ffd45e', line: '#7d1630', sign: '押' }, pull: { fill: '#8fbcf0', line: '#16335f', sign: 'ヒ' }, sway: { fill: '#ff9fb8', line: '#7d1630', sign: '揺' } }, FINGER = 38, LIFE = 900, RISE = 44, SIZE = 34;
// Where the sign starts beside a finger: above it, or at its right where there is no room above.
export const signAt = (x, y, r = 18) => y > FINGER + 2 * r + 8 ? [x, y - FINGER - r + 4] : [x + FINGER + r - 4, y];
const shown = new Map(); let signs = [];      // shown: which bend of each hand or string has had its sign already
export function showHands(o, A, { ms, gap, ring, font, calm, hands = [], signs: named = false }) {
  const near = s => { const least = A.W * .28; let q = A.at(s, A.headX + A.L[s] + .05); if (q[0] < least) q = [least, A.at(s, A.alongAt(least))[1]]; return [q[0], Math.max(SIZE * .7, q[1] - gap * .5)]; }, seen = new Set();
  const once = (key, bend, kind, s, x, y) => { seen.add(key); if (shown.get(key) === bend) return; shown.set(key, bend); signs.push({ kind, t: ms, at: x === undefined ? near(s) : signAt(x, y) }); };
  A.push.forEach((bend, s) => {
    const v = bend || A.sway[s]; if (!v) return; const kind = !bend ? 'sway' : v < 0 ? 'pull' : 'push', k = calm ? 1 : Math.min(1, Math.max(0, ms - Math.abs(v)) / 130) * (bend ? 1 : .7 + .3 * Math.sin((ms - v) * Math.PI / 100)) /* a string that sways glows by turns */;
    litString(o, A, s, [[COLOUR[kind].fill, 9, .38], ['#fffbe9', 2.5, .95]], { from: ring, k, held: kind === 'pull' ? 0 : A.low?.[s] ?? 0 });
    if (bend ? !hands.some(h => h.on && h.s === s) : named) /* in songs the pink bar shows the vibrato, and a sign would cover other blossoms */ once(`s${s}`, kind, kind, s);
  });
  for (const h of hands) {
    if (h.on || h.ready) once(h.id ?? `s${h.s}`, h.up ?? h.kind, h.kind, h.s, h.x, h.y);
    if (h.swipe) { const d = calm ? 5 : 10 * (ms / 700 % 1), far = h.x + FINGER + 12, push = h.kind === 'push', y = Math.min(h.y, (A.H ?? 1e9) - 26) /* the whole arrow stays in the picture */, p = push ? (a, b) => [far + 10 + b, y - 13 + d + a] : (a, b) => [far + d + a, h.y + b];      /* the arrow of the swipe that is asked for: down for a push, right for a pull */ o.lineCap = o.lineJoin = 'round'; for (const [c, w] of [[COLOUR[h.kind].line, 9], [COLOUR[h.kind].fill, 5]]) { o.strokeStyle = c; o.lineWidth = w; o.beginPath(); o.moveTo(...p(0, 0)); o.lineTo(...p(26, 0)); o.moveTo(...p(16, -10)); o.lineTo(...p(26, 0)); o.lineTo(...p(16, 10)); o.stroke(); } }
  }
  for (const key of shown.keys()) if (!seen.has(key)) shown.delete(key);
  signs = signs.filter(q => ms - q.t < LIFE); o.textAlign = 'center'; o.textBaseline = 'middle'; o.lineJoin = 'round'; o.font = `800 ${SIZE}px ${font}`;
  for (const { kind, t, at: [x, y] } of signs) { const a = Math.max(0, (ms - t) / LIFE), up = calm ? 0 : RISE * (1 - (1 - a) ** 2), C = COLOUR[kind]; o.globalAlpha = Math.min(1, 2.2 * (1 - a)); o.lineWidth = 7; o.strokeStyle = C.line; o.strokeText(C.sign, x, y - up); o.fillStyle = C.fill; o.fillText(C.sign, x, y - up); } o.globalAlpha = 1;
}

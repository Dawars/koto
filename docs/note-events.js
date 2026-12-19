import { roll } from './tremolo.js';
// Surizume (すり爪): the sides of two picks rub along two strings that lie next to each other. Every other stroke comes back.
export const rubPair = s => s > 11 ? [11, 12] : [s, s + 1];
// What the two hands do for one note: set the press, pluck, then bend the string along its curve. at(t) turns piece time into seconds from now. Shared by the piece player and the game.
// n.play (tremolo.js, only in the player): dt = earlier or later, gain, opt = how the string is touched, bend = the left hand sways a long tremolo, held = it does so already when this stroke comes.
export function noteEvents(n, at, soonest = 0.03) {
  if (n.tech === 'rub') return n.strokes.flatMap(([dt, len], k) => rubPair(n.s).map(s => ({ type: 'rub', s, vel: k % 2 ? 1.6 : 2.2, opt: { time: at(n.t + dt + len) - at(n.t + dt), to: k % 2 ? .045 : .085 }, t: Math.max(soonest, at(n.t + dt)) })));
  if (n.tech === 'tremolo') return roll(n).flatMap(q => noteEvents(q, at, soonest));      // drawn anew every time
  const { dt: late = 0, gain = 1, opt, bend = [], held } = n.play ?? {}, on = n.t + late, gap = at(n.next) - at(n.t), contact = opt?.contact ? Math.min(opt.contact, 450 * gap) : 4;
  const ev = [{ type: 'press', s: n.s, semis: n.start, time: 0.006, t: Math.max(0, at(on) - 0.035) }, { type: 'pluck', s: n.s, vel: n.vel * gain, opt: { ...opt, ...(opt?.contact ? { contact } : {}), ...(n.tech === 'harmonic' ? { touch: 0.5 } : {}) }, t: Math.max(soonest, at(on) - contact / 1000) }], c = n.curve.filter(q => n.t + q[0] < n.next - 0.06);
  if (held) ev.shift();
  for (const [dt, d] of bend) ev.push({ type: 'press', s: n.s, semis: n.start + d, time: 0.01, t: Math.max(0, at(n.t + dt)) });
  for (const [dt, d] of c) ev.push({ type: 'press', s: n.s, semis: n.start + d, time: 0.02, t: at(n.t + dt) });
  if (c.length || n.start) { const end = n.t + Math.max(0.5, (c.at(-1)?.[0] ?? 0.4) + 0.1); if (end < n.next - 0.15 && (c.at(-1)?.[1] ?? 0) !== 0) ev.push({ type: 'press', s: n.s, semis: n.start, time: 0.06, t: at(end) }); }
  return ev;
}
// Fills in loudness, curves and the time of the next note on the same string.
export function prepare(p, strings = 13) {
  const g = p.notes.map(n => n.g ?? 0.5).sort((a, b) => a - b), ref = g[Math.floor(g.length * 0.6)] || 0.5, last = new Array(strings).fill(null); p.notes.sort((a, b) => a.t - b.t);
  for (const n of p.notes) { n.vel = n.v ?? Math.min(1, Math.max(0.2, 0.62 * ((n.g ?? 0.5) / ref) ** 0.5)); n.curve ??= []; n.start ??= 0; n.tech ??= 'plain'; if (last[n.s]) last[n.s].next = n.t; last[n.s] = n; n.next = Infinity; } return p;
}

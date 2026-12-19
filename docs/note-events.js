import { roll } from './tremolo.js';
// A scrape: the sides of two picks flick along two strings that lie next to each other. The whoosh is always short, about 0.09 s, however slow the piece is: it only lasts while the hand races.
export const rubPair = s => s > 11 ? [11, 12] : [s, s + 1];
// What the two hands do for one note: set the press, pluck, then bend the string along its curve. at(t) turns piece time into seconds from now. Shared by the piece player and the game.
// n.play (tremolo.js, only in the player): dt = earlier or later, gain, opt = how the string is touched, bend = the left hand sways a long tremolo, held = it does so already when this stroke comes.
export function noteEvents(n, at, soonest = 0.03) {
  if (n.tech === 'rub') return rubPair(n.s).map((s, i) => ({ type: 'rub', s, vel: n.v ?? 1, opt: { time: .09, to: i ? .14 : .15 }, t: Math.max(soonest, at(n.t) + i * .004) }));
  if (n.tech === 'tremolo') return roll(n).flatMap(q => noteEvents(q, at, soonest));      // drawn anew every time
  const { dt: late = 0, gain = 1, opt, bend = [], held } = n.play ?? {}, on = n.t + late, gap = at(n.next) - at(n.t), contact = opt?.contact ? Math.min(opt.contact, 450 * gap) : 4;
  const ev = [{ type: 'press', s: n.s, semis: n.start, time: 0.006, t: Math.max(0, at(on) - 0.035) }, { type: 'pluck', s: n.s, vel: n.vel * gain, opt: { ...opt, ...(opt?.contact ? { contact } : {}), ...(n.tech === 'harmonic' ? { touch: 0.5 } : {}) }, t: Math.max(soonest, at(on) - contact / 1000) }], c = n.curve.filter(q => n.t + q[0] < n.next - 0.06);
  if (held) ev.shift();
  for (const [dt, d] of bend) ev.push({ type: 'press', s: n.s, semis: n.start + d, time: 0.01, t: Math.max(0, at(n.t + dt)) });
  for (const [dt, d] of c) ev.push({ type: 'press', s: n.s, semis: n.start + d, time: 0.02, t: at(n.t + dt) });
  if (c.length || n.start) { const end = n.t + Math.max(0.5, (c.at(-1)?.[0] ?? 0.4) + 0.1); if (end < n.next - 0.15 && (c.at(-1)?.[1] ?? 0) !== 0) ev.push({ type: 'press', s: n.s, semis: n.start, time: 0.06, t: at(end) }); }
  return ev;
}
// p.moves = [[time, string, pitch], ...]: places where the player slides a bridge in the middle of a piece. The tuning that holds at time t:
export const tuningAt = (p, t) => { const m = [...p.tuning.strings]; for (const [at, s, to] of p.moves ?? []) if (at <= t) m[s] = to; return m; };
// Fills in loudness, curves and the time of the next note on the same string.
export function prepare(p, strings = 13) {
  const g = p.notes.map(n => n.g ?? 0.5).sort((a, b) => a - b), ref = g[Math.floor(g.length * 0.6)] || 0.5, last = new Array(strings).fill(null); p.notes.sort((a, b) => a.t - b.t);
  for (const n of p.notes) { n.vel = n.v ?? Math.min(1, Math.max(0.2, 0.62 * ((n.g ?? 0.5) / ref) ** 0.5)); n.curve ??= []; n.start ??= 0; n.tech ??= 'plain'; if (last[n.s]) last[n.s].next = n.t; last[n.s] = n; n.next = Infinity; } return p;
}

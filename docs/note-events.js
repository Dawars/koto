import { FINGER, roll } from './tremolo.js'; import { evenly, placeFor, USUAL } from './koto-model.js';
// A scrape: the sides of two picks flick along two strings that lie next to each other. The whoosh is always short, about 0.09 s, however slow the piece is: it only lasts while the hand races.
export const rubPair = s => s > 11 ? [11, 12] : [s, s + 1];
// A slide (流し爪 away from the player, 引き連 towards): one pick runs over all strings from n.s to n.to in n.len seconds. It starts and ends a little slower, and the first and last strings sound louder than those between, as koto teachers describe it.
export const slideStrings = n => n.run ? n.run.map(q => q.s) : Array.from({ length: Math.abs(n.to - n.s) + 1 }, (_, i) => n.s + i * Math.sign(n.to - n.s)), slideTime = u => u + .5 * Math.sin(2 * Math.PI * u) / (2 * Math.PI), slideForce = (i, n) => .72 + .28 * Math.max(0, 1 - Math.min(i, n - 1 - i) / 3);
// A run of quick notes that became a slide (glissandi in game-core.js) keeps their times. k: how strong each is against the strongest.
export const slideNotes = n => n.run ? n.run.map(q => ({ ...q, vel: n.vel * q.k })) : slideStrings(n).map((s, i, all) => ({ s, t: n.t + n.len * slideTime(i / (all.length - 1)), vel: n.vel * slideForce(i, all.length), tech: 'plain', curve: [], start: 0, next: Infinity }));
const seen = n => n.place !== undefined ? { place: n.place } : n.along ? { place: Math.max(.01, USUAL + n.along / 100) } : {};      // where the hand is, for the picture: the player's finger (strings.js), where the sound does not go by it, or the place the note asks for
// n.along: so many centimetres further along the string than usual, towards its bridge: rounder and softer; less than 0: nearer to the end bridge, harder. Nobody is asked for it, as with n.bare. A harmonic is touched in the middle, so it stays well away from there.
const placed = (n, from) => { if (!n.along) return null; const on = (n.tech === 'harmonic' ? Math.min(7, n.along) : n.along) / 100; return from ? Math.max(.006, from + on) : placeFor(on); };
// What the two hands do for one note: set the press, pluck, then bend the string along its curve. at(t) turns piece time into seconds from now. Shared by the piece player and the game.
// n.play (tremolo.js, only in the player): dt = earlier or later, gain, opt = how the string is touched, bend = the left hand sways a long tremolo, held = it does so already when this stroke comes.
// n.bare: 'left' or 'right', plucked without a pick (LEVELS.md)
export function noteEvents(n, at, soonest = 0.03) {
  if (n.rubs) return (n.tech === 'plain' ? [n.rubs[0]] : n.rubs).flatMap(([dt, s, v]) => noteEvents({ tech: 'rub', t: n.t + dt, s, v }, at, soonest));
  if (n.tech === 'rub') return rubPair(n.s).map((s, i) => ({ type: 'rub', s, vel: n.v ?? 1, opt: { time: .09, to: i ? .14 : .15, ...seen(n) }, t: Math.max(soonest, at(n.t) + i * .004) }));
  const { along } = n; if (n.tech === 'tremolo') return roll(n).flatMap(q => noteEvents(along ? { ...q, along } : q, at, soonest));      // drawn anew every time
  if (n.tech === 'slide') return slideNotes(n).flatMap(q => noteEvents(along ? { ...q, along } : q, at, soonest));
  const { dt: late = 0, gain = 1, opt = n.bare && n.tech !== 'harmonic' ? FINGER : undefined, bend = [], held } = n.play ?? {}, on = n.t + late, gap = at(n.next) - at(n.t), contact = opt?.contact ? Math.min(opt.contact, 450 * gap) : 4, pos = placed(n, opt?.pluckPos);
  const ev = [{ type: 'press', s: n.s, semis: n.start, time: 0.006, t: Math.max(0, at(on) - 0.035) }, { type: 'pluck', s: n.s, vel: n.vel * gain * (pos ? evenly(pos, opt?.pluckPos) : 1), opt: { ...opt, ...(pos ? { pluckPos: pos } : {}), ...(opt?.contact ? { contact } : {}), ...(n.tech === 'harmonic' ? { touch: 0.5 } : {}), ...seen(n) }, t: Math.max(soonest, at(on) - contact / 1000) }], c = n.curve.filter(q => n.t + q[0] < n.next - 0.06);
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

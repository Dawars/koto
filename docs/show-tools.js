// What the pieces for "Play together" are written with: curves of speed, the shape of a line, who sits beside the kotos, and the last touch of a finished piece. shows.js makes all of them for a room; a player alone loads only this file and the songs of the Hungarian Route (hungary.js).
import { FLOORS, TUNE } from './game-core.js'; import { piece } from './duets.js'; import { prepare } from './note-events.js'; import { feel } from './feel.js'; import { midi } from './band-score.js'; import { SONG_SCENE } from './looks.js'; import { levelAt } from './dynamics.js';
// The speed of a piece as a curve. It is written at its fastest speed, and pace says for a part where in it (in beats) which speed is reached: { lights: [[0, 112], [28, 112], [32, 94]] }. Between two points it changes evenly; a part that is not named goes on as the one before ended.
// steady: every part at one speed, as the scripts in ../scores need it that count beats. swell: [part, beat] or [part, beat, mark]: from there the loudness of the kotos moves evenly to the next mark.
export const speeds = steady => function bend(p, pace, swell = []) {
  const at = (name, b) => { const q = p.starts.find(x => x.name === name); return q.t + b * q.beat; }, level = t => p.dynamics.filter(q => q[0] <= t + .1).at(-1)[1];
  for (const [name, b, mark] of swell) { const t = at(name, b), old = p.dynamics.find(q => Math.abs(q[0] - t) < .1); if (old) old[2] = true; else p.dynamics.push([t, mark ?? level(t), true]); p.dynamics.sort((a, b) => a[0] - b[0]); }
  for (const q of p.starts) { const now = pace[q.name]?.map(x => Math.round(x[1])); q.pace = now ? [...new Set(now)].join(' to ') : undefined; } let last = ''; for (const q of p.starts) { q.pace ??= last; last = q.pace.split(' to ').at(-1); }
  const points = p.starts.flatMap(q => (pace[q.name] ?? []).map(([b, bpm]) => [q.t + b * q.beat, bpm])), own = 60 / p.starts[0].beat, bpm = t => { const i = points.findLastIndex(q => q[0] <= t + 1e-9); if (i < 0) return points[0][1]; const [a, x] = points[i], [z, y] = points[i + 1] ?? [a, x]; return z > a ? x + (y - x) * (t - a) / (z - a) : x; };
  const step = .01, W = [0]; for (let i = 0; i < Math.ceil((p.seconds + 3) / step); i++) W.push(W[i] + step * own / bpm((i + .5) * step)); const w = t => { if (t <= 0) return t; const x = t / step, i = Math.min(W.length - 2, Math.floor(x)); return W[i] + (x - i) * (W[i + 1] - W[i]); };
  for (const q of p.starts) q.from = w(q.t); if (steady) return p;      // from: when the part begins as it is played
  const move = n => { const t0 = n.t, t1 = w(t0); if (n.len) n.len = w(t0 + n.len) - t1; if (n.busy) n.busy = w(t0 + n.busy) - t1; if (n.curve?.length) n.curve = n.curve.map(([d, v]) => [w(t0 + d) - t1, v]); n.t = t1; n.was ??= t0; };      // was, and written below: the time before the speed was bent, as expression.js keeps it; by them the beats are found (easier in together-core.js)
  p.notes.forEach(move); p.second.notes.forEach(move); prepare(p.second); for (const b of p.band ?? []) b.notes.forEach(move);
  for (const q of p.starts) { q.written = q.t; q.t = w(q.t); } TUNE[p.id] = TUNE[p.id].map(w);
  p.dynamics = p.dynamics.map(([t, ...x]) => [w(t), ...x]); p.seconds = w(p.seconds);
  if (p.both) for (const b of p.band ?? []) if (b.kind !== 'shakuhachi') for (const n of b.notes) n.v = Math.min(1.2, n.v * 10 ** (Math.max(0, levelAt(p.dynamics, n.t)) / 20)); return p;      // the marks are for the kotos, but where those are loud, shamisen and bass koto play louder, too, or nobody would hear them any more
};
// ---- how a line is shaped ---- The score says what is played and when; here is how: pressure, sway and breath, and fingers that a phone can hold. Never the time of a stroke. Codex wrote it for the fifteen show pieces (25 December 2026); the rules are the same for all of them, and each piece brings its own values:
// grips: for each koto { '1/2': 7 }, two strings struck at once, the tune first, and the string to which the second one moves, so that two fingers have three to eight strings between them.
// sway: [times a second, depth in cents] of the long tones. breath: [ms by which the shakuhachi lets go before its next breath, cents from below which it comes].
// arcs: { part: dB for each of its bars } for whoever leads; the other follows by half. under: { 'part 4': dB } for the accompanists in that bar. solo: { 'part 4': 1 } there koto 1 comes forward and koto 2 steps back. shape(part, koto 0 or 1, place in the bar, place in the part, both 0 to 1): more dB. quicker(part): sways so much faster there. trim, balance: dB for an accompanist, in the whole piece or in one bar. most(note, part, koto): the strongest that a note may get. tone(n, 'part 4', p): the last word on a tone of the shakuhachi.
const dB = d => 10 ** (d / 20), LINGER = ['one drop', 'parting', 'lights'];      // LINGER: in these parts the shakuhachi lets go earlier still
export function phrased(p, { grips, sway: [rate, cents], breath: [air, entry] = [0, 0], arcs = {}, under = {}, solo = {}, shape = () => 0, quicker = () => 0, trim = {}, balance = {}, most = () => 1, tone = () => {} }) {
  const where = t => { const s = p.starts.findLast(s => s.t <= t + .001) ?? p.starts[0], u = Math.max(0, (t - s.t + .00001) / (s.bar * s.beat)), i = Math.floor(u); return { name: s.name, key: `${s.name} ${i + 1}`, along: u / s.lead.trim().split(/\s+/).length, beat: u - i, weight: arcs[s.name]?.[i] ?? 0 }; };
  for (const [k, { notes }] of [p, p.second].entries()) {
    const at = new Map(); for (const n of notes) { const t = Math.round(n.t * 1e4); if (!at.has(t)) at.set(t, []); at.get(t).push(n); }
    for (const l of at.values()) { const to = grips[k][l.flatMap(n => n.strings ?? [n.s]).map(s => s + 1).join('/')], n = l.at(-1); if (to) { if (n.strings) n.strings[1] = to - 1; else n.s = to - 1; } }
    // a held tone of the tune ends where an answer comes that a second finger could not reach beside it
    const line = [...notes].sort((a, b) => a.t - b.t); line.forEach((n, i) => { if (n.low || !(n.beats >= 1.5) || (n.tech ?? 'plain') !== 'plain') return; for (const q of line.slice(i + 1)) { const beats = (q.t - n.t) / p.quarter, gap = Math.abs(n.s - q.s); if (beats >= n.beats - .001) break; if (beats >= .001 && q.low && q.koto !== 'easynormalfull' && (gap < 3 || gap > 8)) n.beats = Math.round(beats * 1e4) / 1e4; } });
    const force = notes.map(n => n.g ?? .5).sort((a, b) => a - b), ref = force[Math.floor(.6 * force.length)] || .5; let last = -Infinity;      // ref: as in prepare (note-events.js)
    for (const n of line) {
      if (n.tech === 'rub') continue; const { name, key, along, beat, weight } = where(n.t), lead = n.v === undefined, base = n.v ?? Math.min(1, Math.max(.2, .62 * Math.sqrt((n.g ?? .5) / ref))), focus = solo[key] ? solo[key] === k + 1 ? 1.2 : -2.6 : 0, taper = .6 * Math.sin(beat * Math.PI * 1.35 + .25) + (beat < .03 ? .55 : -.12), attack = n.low ? -.45 : lead ? .38 : -.22;
      n.v = Math.min(.95, base * dB(focus + shape(name, k, beat, along) + attack + taper + (lead ? weight : .55 * weight)), most(n, name, k));
      // the left hand leans on a long tone only after it has been struck, and is back before it ends
      if (n.low || n.s < 3 || n.s > 9 || n.bare || (n.tech ?? 'plain') !== 'plain' || n.curve?.length && n.orn !== 'sway') continue;
      const long = n.beats * p.quarter; if (!(long > .69) || n.orn !== 'sway' && (!lead || long < .85 || n.t - last < 2.1)) continue;
      const end = Math.min(3.2, long - .09), from = Math.min(.35, end * .32) + .038 * k, hz = rate + (k ? -.14 : .11) + quicker(name), deep = cents / 100 * (n.orn === 'sway' ? 1 : .64); n.orn = 'sway'; n.curve = [[0, 0], [from, 0]]; last = n.t;
      for (let j = 1; from + j / (2 * hz) < end - .045; j++) { const t = from + j / (2 * hz), u = (t - from) / (end - from); n.curve.push([t, j % 2 ? deep * Math.sin(Math.PI * u) ** .7 : 0]); } n.curve.push([end, 0]);
    }
  }
  for (const b of p.band) {
    b.gain *= dB(trim[b.kind] ?? 0); const tied = n => ['slur', 'slide', 'tap'].includes(n?.start);
    for (const [i, n] of b.notes.entries()) {
      const { name, key, beat, weight } = where(n.t), less = (under[key] ?? 0) + (balance[b.kind]?.[key] ?? 0); if (b.kind !== 'shakuhachi') { n.v *= dB(less + (beat < .025 ? .18 : beat > .74 ? -.94 : -.38) + .25 * weight); continue; }
      const next = b.notes[i + 1], ends = !tied(next), begins = !tied(n), rest = i ? n.t - b.notes[i - 1].t - b.notes[i - 1].len : 1;
      if (begins && n.len > .78 && n.start !== 'burst' && !n.from && rest > .48 && (n.len > 1.3 || !ends)) n.from = -entry / 100 * Math.min(1, .55 + .16 * n.len);
      if (ends && n.len > .45) { const gap = next ? Math.max(0, next.t - n.t - n.len) : 1, room = air / 1000 * (LINGER.includes(name) ? 1.45 : 1); n.len -= Math.min(n.len * .26, Math.max(.045, room - gap)); }
      if (n.len > 1.6 && !n.sway && !n.swell) n.sway = true; if (n.len > .64 && n.start !== 'burst') { if (ends) n.swell = n.swell > 1 ? 1.12 : Math.min(n.swell ?? .72, .72); else if (begins) n.swell ??= 1.19; }
      n.v = Math.min(.98, n.v * dB(less + (begins ? .17 : -.15) + .16 * weight)); tone(n, key, p);
    }
  } return p;
}
// Who sits beside the kotos: gain is how loud, against the seats in band.js.
export const flute = (gain, more) => ({ kind: 'shakuhachi', gain, ...more }), sangen = (gain, tuning = [50, 57, 62]) => ({ kind: 'shamisen', tuning, gain });
// a tuning from its names: strings('D3 G3 A3 A#3 D4 D#4 G4 A4 A#4 D5 D#5 G5 A5')
const strings = text => text.trim().split(/\s+/).map(midi), GREAT = strings('C2 D2 E2 F2 G2 A2 B2 C3 D3 E3 F3 G3 A3 B3 C4 D4 E4');
export const TOOLS = {
  piece, phrased, strings, flute, sangen, bass: (gain, tuning = GREAT) => ({ kind: 'bass', tuning, gain }),
  bars: (...list) => list.flat().join('|'), times: (n, text) => Array(n).fill(text).join('|'), rests: (n, beats) => Array(n).fill(`r ${beats}`).join('|'),      // bars joined, one bar n times, n empty bars
  up: (text, half) => text.replace(/([A-G]#?)(\d)/g, (_, a, o) => { const m = midi(a + o) + half; return ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'][m % 12] + (Math.floor(m / 12) - 1); }),      // the same, so many half tones higher
  soft: text => text.replace(/((?:s\d+|[A-G]#?\d)[^\s,|+/_!-]*)(?= )/g, '$1_'), plain: text => text.replace(/_(?= [.\d])/g, ''),      // every note soft; no note soft
  round: text => text.replace(/(?<!~)\b(s\d+|[A-G]#?\d)(°?[pP]?)(?![\do'])/g, '$1$2o'),      // every note plucked further along the string, but those that say where
};
// One finished piece. steady: see above. Its own file says expressed, so expression.js leaves it alone: it would slow down at the end of every phrase, and here the pulse has to go through.
export const make = (build, steady = false) => build({ ...TOOLS, bend: speeds(steady) });
// The last touch of a piece: its notes a little apart as fingers strike them, and its stage. Every page that asks for it gets the same one (ready), or a phone and the big screen would not speak of the same notes.
export const finish = (p, scene, more) => { Object.assign(p, { late: true, ...more }); feel([p.notes, p.second.notes], { id: p.id, quarter: p.quarter, pitch: (n, part) => (part ? p.second : p).tuning.strings[n.s], floors: FLOORS }); prepare(p.second); SONG_SCENE[p.id] = scene; return p; };

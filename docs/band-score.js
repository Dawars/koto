// How the parts of the band are written, and what the players' hands and breath do for each note. Used by the game (band.js), the page to try the instruments (band.html) and the script that plays a piece into a file (scores/band.mjs).
import { noteEvents } from './note-events.js';
// ---- how a part is written ----
// As in duets.js: bars are separated by |, notes by commas, "A4 .5" is a tone of half a beat, "r 1" a rest.
// Shakuhachi: "A4 1" starts with its own breath. "-B4 1" the breath goes on and only the fingers move; the same tone again in one breath is marked by a tap of a finger. "/B4 1" the pitch slides up or down to it (suri). "=A4 1" nothing new begins, the tone before is held on, also over a bar line and into the next part.
//   After the tone: ^ it comes up from half a tone below (the head was lowered), w the head sways on a long tone (yuri), ' a sharp start, ! a blast of air (muraiki), _ very soft, < or > the breath swells or sinks, . short. "=60 1"-like numbers are not used.
// Shamisen: "C4 .5" a stroke down with the plectrum, on the string where the hand stays lowest; "2:C4 .5" on string 2. "C3+C4 1" two strings. After the tone: u a stroke up (sukui), h plucked by the left hand (hajiki), t hammered by a finger (uchi), x stopped at once (keshi), ! strong, _ soft. "/D4 1" slides there from the tone before (suri), without a new stroke.
// Bass koto: as the second koto in duets.js, on 17 strings: "s1 2", "C2+C3 1", "G2^2 2" (push), "C3° 1" (harmonic), "*C2 4" (tremolo). New: C2p (plucked with the bare finger).
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }; export const midi = q => NOTE[q[0]] + (q.includes('#') ? 1 : q.includes('b') ? -1 : 0) + 12 * (+q.at(-1) + 1);
function* words(text, bar, name) {      // [beat, word, length], and checks that every bar is full
  let t = 0, bars = 0; for (const b of text.split('|')) { const from = t; for (const w of b.split(',').map(x => x.trim()).filter(Boolean)) { const [q, d = 1] = w.split(/\s+/); if (!(+d > 0)) throw new Error(`${name}: no length in "${w}"`); yield [t, q, +d, (t - from) < 1e-9]; t += +d; } bars++; if (bar && Math.abs(t - from - bar) > 1e-6) throw new Error(`${name}: bar ${bars} has ${+(t - from).toFixed(3)} beats, not ${bar}: ${b.trim().slice(0, 40)}`); } return t;
}
export function flutePart(text, { t0 = 0, beat = .5, bar = 0, name = 'shakuhachi', range = [61, 93], before } = {}) {      // before: the last tone of the part before this one
  const out = []; for (const [t, q, d] of words(text, bar, name)) {
    if (q === 'r') continue; const m = /^([-/=]?)([A-G][#b]?\d)([\^w'!_<>.]*)$/.exec(q); if (!m) throw new Error(`${name}: cannot read "${q}"`); if (m[1] === '=') { const on = out.at(-1) ?? before; if (!on || on.p !== midi(m[2]) || Math.abs(on.t + on.len - (t0 + t * beat)) > 1e-6) throw new Error(`${name}: nothing to hold on at "${q}"`); on.len += d * beat; if (m[3].includes('w')) on.sway = true; if (m[3].includes('>')) on.swell = .4; continue; } const p = midi(m[2]), has = c => m[3].includes(c), last = out.at(-1), tied = m[1] && last && Math.abs(last.t + last.len - (t0 + t * beat)) < 1e-6;
    if (p < range[0] || p > range[1]) throw new Error(`${name}: "${q}" is outside the flute`);
    out.push({ t: t0 + t * beat, len: d * beat * (has('.') ? .45 : 1), p, v: has('_') ? .3 : has('!') ? .95 : .58, start: tied ? (last.p === p ? 'tap' : m[1] === '/' ? 'slide' : 'slur') : has('!') ? 'burst' : has("'") ? 'tongue' : has('_') ? 'soft' : 'plain', ...(has('^') ? { from: -1 } : {}), ...(has('w') ? { sway: true } : {}), ...(has('<') ? { swell: 1.6 } : has('>') ? { swell: .4 } : {}) });
  }
  return out;
}
// The bass koto's part: words as in duets.js, but only what a bass needs. tuning: 17 midi numbers.
export function bassPart(text, { t0 = 0, beat = .5, bar = 0, tuning, name = 'bass koto' } = {}) {
  const out = []; for (const [t, q, d] of words(text, bar, name)) {
    if (q === 'r') continue; const slide = /^>(\d+)-(\d+)$/.exec(q), at = t0 + t * beat, len = d * beat; if (slide) { out.push({ t: at, len: len - .1, s: slide[1] - 1, to: slide[2] - 1, v: .5, tech: 'slide' }); continue; }
    const trem = q[0] === '*'; for (const x of (trem ? q.slice(1) : q).split('+')) {
      const m = /^(s\d+|[A-G][#b]?\d)(°?)(?:\^(\d))?([px!_]*)$/.exec(x); if (!m) throw new Error(`${name}: cannot read "${q}"`); const s = m[1][0] === 's' ? m[1].slice(1) - 1 : tuning.indexOf(midi(m[1])); if (!(s >= 0 && s < tuning.length)) throw new Error(`${name}: no string has ${m[1]}`); const has = c => m[4].includes(c);
      out.push({ t: at, len, s, v: trem ? .4 : has('!') ? .85 : has('_') ? .35 : .58, tech: trem ? 'tremolo' : m[2] ? 'harmonic' : m[3] ? 'push' : has('p') ? 'pizz' : 'plain', ...(m[3] ? { up: +m[3] } : {}), ...(has('x') ? { stop: true } : {}) }); }
  }
  return out;
}
export function shamisenPart(text, { t0 = 0, beat = .5, bar = 0, tuning = [50, 57, 62], name = 'shamisen' } = {}) {
  const out = [], place = (p, only) => { let best = null; tuning.forEach((o, s) => { const f = p - o; if (only !== undefined && s !== only || f < 0 || f > 24) return; if (!best || f < best.f) best = { s, f }; }); if (!best) throw new Error(`${name}: no string has ${p}`); return best; };
  for (const [t, q, d] of words(text, bar, name)) {
    if (q === 'r') continue; const m = /^(\/?)([^uhtx!_]+)([uhtx!_]*)$/.exec(q); if (!m) throw new Error(`${name}: cannot read "${q}"`); const has = c => m[3].includes(c);
    for (const [i, x] of m[2].split('+').entries()) { const [, only, pitch] = /^(?:([123]):)?([A-G][#b]?\d)$/.exec(x) ?? (() => { throw new Error(`${name}: cannot read "${q}"`); })(), last = m[1] && out.at(-1), { s, f } = place(midi(pitch), only ? only - 1 : last ? last.s : undefined);
      out.push({ t: t0 + t * beat + i * .012, len: d * beat, s, f, v: has('!') ? .95 : has('_') ? .35 : .62, how: m[1] ? 'slide' : has('u') ? 'up' : has('h') ? 'left' : has('t') ? 'tap' : 'down', ...(has('x') ? { stop: true } : {}) }); }
  }
  return out;
}
export const PARTS = { shakuhachi: flutePart, shamisen: shamisenPart, bass: bassPart };
// ---- what the player does ----
// Notes of one part, and at(t): seconds from now of a moment of the piece. Returns messages for band-processor.js. Everything that depends on the note before or after is worked out here, so the notes may have been moved in time.
export const TILL = { breath: .05, early: .045 };      // s: a breath ends this much before the next one begins, and starts this much early, because the tone needs a moment to come
export function events(kind, notes, at, who = 0, soonest = .02) {
  const out = [], N = [...notes].sort((a, b) => a.t - b.t), put = (t, m) => out.push({ who, t: Math.max(soonest, t), ...m });
  if (kind === 'shakuhachi') N.forEach((n, i) => {
    const next = N[i + 1], tied = ['tap', 'slur', 'slide'].includes(n.start), goes = next && ['tap', 'slur', 'slide'].includes(next.start), a = at(n.t), end = at(n.t + n.len), long = end - a, early = q => ({ tongue: .015, burst: .02, soft: .09 })[q.start] ?? TILL.early;
    put(a - (tied ? (n.start === 'slide' ? .06 : .008) : early(n)), { type: 'blow', pitch: n.p, vel: n.v, opt: { start: n.start === 'slide' ? 'slur' : n.start, time: n.start === 'slide' ? Math.min(.22, .35 * long) : .012, ...(n.from ? { from: n.from, scoop: Math.min(.16, .4 * long) } : {}) } });
    if (n.sway && long > .7) put(a + Math.min(.45, .35 * long), { type: 'shake', opt: { depth: .16, rate: 4.8, grow: Math.min(.6, long * .3) } }); if (n.swell) put(a + .25 * long, { type: 'swell', vel: Math.min(1, n.v * n.swell), time: .7 * long });
    if (!goes) put(Math.min(end - Math.min(TILL.breath + .04, .3 * long), next ? at(next.t) - early(next) - .02 : Infinity), { type: 'breathe', time: long > 1.2 ? .16 : .07 });      // always before the next breath begins, or it would stop that one
  });
  if (kind === 'koto') N.forEach(n => { for (const { t, ...m } of noteEvents(n, at, soonest)) put(t, m); });      // another koto: as the second one of a duet
  if (kind === 'bass') N.forEach(n => {      // the moment the string is let go falls on the beat, not the loudest one, as measured on players
    const a = at(n.t), end = at(n.t + n.len), pluck = (t, s, vel, opt = {}) => put(t - (opt.contact ?? 8) / 1000, { type: 'pluck', s, vel, opt: { contact: 8, ...opt } });
    if (n.tech === 'slide') { const k = Math.abs(n.to - n.s), way = Math.sign(n.to - n.s); for (let j = 0; j <= k; j++) pluck(a + (end - a) * j / k, n.s + way * j, n.v * (j && j < k ? .75 : 1)); return; }
    if (n.tech === 'tremolo') { const count = Math.max(2, Math.round((end - a) * 9)); for (let j = 0; j < count; j++) pluck(a + (end - a) * j / count, n.s, n.v * (j % 2 ? .85 : 1), { contact: 5 }); return; }
    pluck(a, n.s, n.v, n.tech === 'harmonic' ? { touch: .5 } : n.tech === 'pizz' ? { contact: 14, times: { release: 9, scrape: 0, pluckForce: .42 }, pluckPos: .3 } : {});
    if (n.up) { put(a + .4 * (end - a), { type: 'press', s: n.s, semis: n.up, time: .02 }); put(end - .02, { type: 'press', s: n.s, semis: 0, time: .05 }); } if (n.stop) put(end - .05, { type: 'still', s: n.s, time: .5 });
  });
  if (kind === 'shamisen') N.forEach(n => {
    const a = at(n.t); if (n.how === 'slide') put(a - .05, { type: 'finger', s: n.s, semis: n.f, time: .09 }); else { put(a - .03, { type: 'finger', s: n.s, semis: n.f, time: .003 });      // the string slips off the plectrum on the beat; plate and finger are there before
      put(a - (n.how === 'left' ? .008 : n.how === 'tap' ? .002 : .024), { type: 'strike', s: n.s, vel: n.v, opt: { how: n.how } }); } if (n.stop) put(a + Math.min(.12, .5 * (at(n.t + n.len) - a)), { type: 'mute', s: n.s });
  });
  return out;
}

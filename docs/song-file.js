import { COURT, GESTURES } from './hand-figures.js';
// The songs of the game as something to look at and change (editor.html): a song as it is written, every change to it, what each level makes of it, and what looks wrong. No drawing here, so node can test it (test/editor.test.mjs).
// A song file ("doc") holds the written notes, before expression.js lets them breathe and feel.js spreads the chords. It is never changed in place: every change gives a new one that shares the notes that stayed the same, so undo is a list of files.
//   { format, id, from, title, by, about, scale, scene, quarter, bar, pickup, seconds, rub, asIs, strings: [13 midi numbers], notes, second: { strings, notes }, starts, parts, dynamics, moves, tune: [from, to] }
//   note: { k, t, s, beats, g or v, low, koto, tech, len, strings, to, busy, curve, start, orn, bare, along, gesture, court } as in game-core.js; k is a number to find it by, and is not saved.
import { SONGS, TUNE, FLOORS, chart } from './game-core.js'; import { prepare } from './note-events.js'; import { feel } from './feel.js'; import { express, phrases } from './expression.js'; import { shade } from './dynamics.js'; import { SCALES, scaleOf } from './scales.js'; import { SONG_SCENE } from './looks.js'; import { EN } from './texts.js'; import { GEOM, lengthFor } from './koto-model.js';
export const FORMAT = 1, KEY = 'koto-songs', LEAD = .3;      // LEAD: seconds before the first beat of every song
export const TECHS = ['plain', 'push', 'pull', 'pushed', 'harmonic', 'tremolo', 'slide', 'rub'], KOTO = [undefined, 'easy', 'easynormal', 'easynormalfull'];      // KOTO[i]: the levels on which the koto plays a note that is the player's from level i on (3: never)
const FIELDS = ['t', 's', 'beats', 'g', 'v', 'low', 'koto', 'tech', 'len', 'strings', 'to', 'busy', 'curve', 'start', 'orn', 'bare', 'along', 'gesture', 'court']; let last = 0; const fresh = () => ++last;
const bare = n => { const m = {}; for (const f of FIELDS) { const v = n[f]; if (v === undefined || v === null || v === false || f === 'tech' && v === 'plain' || (f === 'start' || f === 'along') && !v || f === 'curve' && !v.length) continue; m[f] = v; } return m; };
const keyed = notes => notes.map(n => ({ k: fresh(), ...bare(n) }));
// The game only hears how loud a note is against the others of its song (prepare in note-events.js). So a song read from a recording, with very small numbers, is brought to the usual ones: its middle note at half. It sounds the same, and the sliders have room.
const level = notes => { const g = notes.map(n => n.g ?? .5).sort((a, b) => a - b), ref = g[Math.floor(g.length * .6)] || .5; return ref > .35 && ref < .7 ? notes : notes.map(n => n.g === undefined ? { ...n, g: .25 / ref } : { ...n, g: n.g * .5 / ref }); };
// ---- from the game's songs and back ----
export function fromSong(p, { title = p.title, by = '', about = '', scale = 'hira', scene = 'sakura', tune = null } = {}) {
  return { format: FORMAT, id: p.id, title, by, about, scale, scene, quarter: p.quarter ?? .6, bar: p.bar ?? 4, pickup: p.pickup ?? 0, seconds: p.seconds, rub: !!p.rub, asIs: !!(p.expressed || p.played), strings: [...p.tuning.strings], notes: keyed(level(p.notes)),
    second: p.second ? { strings: [...p.second.tuning.strings], notes: keyed(level(p.second.notes)) } : null, starts: p.starts?.map(s => ({ ...s })) ?? null, parts: p.parts ? [...p.parts] : null, dynamics: p.dynamics?.map(d => [...d]) ?? null, moves: p.moves?.map(m => [...m]) ?? null, tune: tune ? [...tune] : [LEAD, Math.min(p.seconds, LEAD + 5)] };
}
const loose = ({ k, ...n }) => ({ ...n, tech: n.tech ?? 'plain', start: n.start ?? 0, curve: n.curve?.map(q => [...q]) ?? [], ...(n.strings ? { strings: [...n.strings] } : {}) });
// The song as the game wants it. still: without breathing and spread chords, so that every time in it is the written one.
export function toSong(doc, { id = doc.id, still = false } = {}) {
  const p = { id, title: doc.title, quarter: doc.quarter, bar: doc.bar, tuning: { strings: [...doc.strings] }, notes: doc.notes.map(loose), seconds: doc.seconds, ...(doc.rub ? { rub: true } : {}) };
  if (still || doc.asIs) p.expressed = p.played = true; if (doc.starts) p.starts = doc.starts.map(s => ({ ...s })); if (doc.parts) p.parts = [...doc.parts]; if (doc.dynamics?.length) p.dynamics = doc.dynamics.map(d => [...d]); if (doc.moves) p.moves = doc.moves.map(m => [...m]);
  if (doc.second) p.second = prepare({ tuning: { strings: [...doc.second.strings] }, notes: doc.second.notes.map(loose) }); return p;
}
// What duets.js does with a song of the game: it breathes, then the strings of its chords are spread, for both kotos by one map.
export function played(p) { express(p); if (p.second && !p.played) { feel([p.notes, p.second.notes], { id: p.id, quarter: p.quarter, pitch: (n, part) => (part ? p.second : p).tuning.strings[n.s], floors: FLOORS }); prepare(p.second); } return p; }
// The written songs of the game: duets.js hands them over (globalThis.KOTO_WRITTEN) before it lets them breathe.
export const collect = (songs, tunes) => songs.map(p => fromSong(p, { title: EN[`song.${p.id}.title`] ?? p.title, by: EN[`song.${p.id}.by`] ?? '', about: EN[`song.${p.id}.about`] ?? '', scale: scaleOf(p.id) ?? 'hira', scene: SONG_SCENE[p.id] ?? 'sakura', tune: tunes[p.id] }));
export const empty = (id, title, strings) => ({ format: FORMAT, id, title, by: '', about: '', scale: 'hira', scene: 'sakura', quarter: 2 / 3, bar: 4, pickup: 0, seconds: LEAD + 32 * 2 / 3 + 1, rub: false, asIs: false, strings: [...strings], notes: [], second: null, starts: null, parts: null, dynamics: null, moves: null, tune: [LEAD, LEAD + 16 / 3] });
// ---- files ----
const noKeys = doc => ({ ...doc, notes: doc.notes.map(({ k, ...n }) => n), second: doc.second && { ...doc.second, notes: doc.second.notes.map(({ k, ...n }) => n) } });
export const pack = doc => { const { notes, second, ...head } = noKeys(doc), lines = l => `[\n${l.map(n => JSON.stringify(n)).join(',\n')}\n]`; return `${JSON.stringify(head, null, 1).slice(0, -2)},\n "notes": ${lines(notes)},\n "second": ${second ? `{ "strings": ${JSON.stringify(second.strings)}, "notes": ${lines(second.notes)} }` : 'null'}\n}\n`; };      // one note a line, so that two versions can be compared; times in full, because what is a short slide or a phrase hangs on them
const num = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; }, text = (v, most) => String(v ?? '').replace(/[\u0000-\u001f<>]/g, '').slice(0, most), LONGEST = 1800;
export const ALONG = [-5, 40];      // cm: how far from the usual place along the string a note can be plucked
const tuningIn = v => { if (!Array.isArray(v) || v.length !== 13 || v.some(m => !Number.isFinite(m) || m < 30 || m > 100)) throw new Error('a tuning needs 13 notes'); return v.map(Number); };
function noteIn(n) {
  if (!n || !Number.isFinite(n.t) || !Number.isInteger(n.s) || n.s < 0 || n.s > 12) throw new Error('a note has no time or no string'); const m = { t: num(n.t, 0, LONGEST), s: n.s }, tech = TECHS.includes(n.tech) ? n.tech : 'plain';
  if (n.beats !== undefined) m.beats = num(n.beats, .01, 64, 1); if (n.v !== undefined) m.v = num(n.v, .02, 1, .6); m.g = num(n.g, .001, 4, .5); if (n.g === undefined && m.v !== undefined) delete m.g; if (n.low) m.low = true; if (KOTO.includes(n.koto)) m.koto = n.koto; m.tech = tech;
  if (tech === 'tremolo' || tech === 'slide') m.len = num(n.len, .1, 60, 1); if (tech === 'slide') m.to = Math.round(num(n.to, 0, 12, 0)); if (tech === 'rub') m.busy = num(n.busy, .05, 10, .3); if (tech === 'tremolo' && Array.isArray(n.strings) && n.strings.length === 2 && n.strings.every(s => Number.isInteger(s) && s >= 0 && s < 13)) m.strings = [...n.strings];
  if (COURT.has(n.court)) m.court = n.court;
  if (GESTURES.has(n.gesture)) m.gesture = n.gesture;
  if (Array.isArray(n.curve)) m.curve = n.curve.filter(q => Array.isArray(q) && q.length === 2 && q.every(Number.isFinite)).slice(0, 400).map(([t, d]) => [num(t, 0, 60, 0), num(d, -4, 4, 0)]).sort((a, b) => a[0] - b[0]); if (n.start) m.start = num(n.start, -4, 4, 0); if (n.orn === 'touch' || n.orn === 'sway') m.orn = n.orn; const by = n.bare ?? n.hand; if (tech === 'plain' && (by === 'left' || n.bare === 'right')) { m.bare = by; if (by === 'left') { delete m.curve; delete m.orn; } } if (tech !== 'rub' && n.along) m.along = num(n.along, ...ALONG, 0); return bare(m);      // hand: 'left' is how the pieces of the piece player write it. That hand cannot bend the string as well
}
// Reads a song file, or a piece as the piece player saves and builds it (score.js). Files come from anywhere: only what is known is taken, and only in sensible sizes. Throws with a reason in words.
export function unpack(input) {
  const o = typeof input === 'string' ? JSON.parse(input) : input; if (!o || !Array.isArray(o.notes)) throw new Error('there are no notes in it'); if (o.notes.length > 20000) throw new Error('it has more than 20,000 notes');
  const strings = tuningIn(o.strings ?? o.tuning?.strings), notes = o.notes.map(noteIn), end = Math.max(1, ...notes.map(n => n.t + (n.len ?? 0))), list = (v, f) => Array.isArray(v) && v.length ? v.slice(0, 200).map(f).filter(Boolean) : null, at = v => num(v, 0, LONGEST, 0), quarter = num(o.quarter, .1, 4, .6);
  if (notes.some(n => n.beats === undefined)) { const on = [...new Set(notes.map(n => n.t))].sort((a, b) => a - b); for (const n of notes) n.beats ??= Math.min(8, Math.max(.25, Math.round(((on[on.indexOf(n.t) + 1] ?? n.t + 2 * quarter) - n.t) / quarter * 4) / 4)); }
  const two = o.second && Array.isArray(o.second.notes) ? { strings: tuningIn(o.second.strings ?? o.second.tuning?.strings), notes: keyed(level(o.second.notes.slice(0, 20000).map(noteIn))) } : null, seconds = num(o.seconds, .5, LONGEST, end + 1.5), tune = Array.isArray(o.tune) && o.tune.length === 2 ? o.tune.map(at) : [LEAD, Math.min(seconds, 5)];
  return { format: FORMAT, id: text(o.id, 60).replace(/[^\w-]/g, '') || 'song', ...(o.from ? { from: text(o.from, 60) } : {}), title: text(o.title, 80) || 'Untitled', by: text(o.by, 160), about: text(o.about, 300), scale: SCALES[o.scale] ? o.scale : 'hira', scene: /^[a-z]{1,20}$/.test(o.scene ?? '') ? o.scene : 'sakura', quarter, bar: Math.round(num(o.bar, 1, 12, 4)), pickup: num(o.pickup, 0, 12, 0), seconds, rub: !!o.rub, asIs: !!(o.asIs ?? (o.expressed || o.played)),
    strings, notes: keyed(level(notes)), second: two, starts: list(o.starts, s => s && Number.isFinite(s.t) && s.beat > 0 ? { t: at(s.t), beat: num(s.beat, .05, 8, .6), name: text(s.name, 40), bar: num(s.bar, 1, 12, 4) } : null), parts: list(o.parts, v => Number.isFinite(v) ? at(v) : null)?.map(Number) ?? null,
    dynamics: list(o.dynamics, d => Array.isArray(d) && Number.isFinite(d[0]) && ['pp', 'p', 'mp', 'mf', 'f', 'ff'].includes(d[1]) ? [at(d[0]), d[1], ...(d[2] ? [true] : [])] : null), moves: list(o.moves, m => Array.isArray(m) && m.length === 3 && m.every(Number.isFinite) && m[1] >= 0 && m[1] < 13 ? [...m] : null), tune: tune[1] > tune[0] ? tune : [0, 5] };
}
// ---- bars and beats ----
// The parts of a song with one speed each: { t, beat (seconds), bar (beats), name, end }. A song without written sections is one.
export function grid(doc) { const all = doc.starts?.length ? doc.starts : [{ t: LEAD, beat: doc.quarter, bar: doc.bar, name: '' }]; let first = 1; return all.map((s, i) => { const end = all[i + 1]?.t ?? Math.max(doc.seconds, s.t + s.beat), at = { ...s, bar: s.bar ?? 4, lead: i || doc.starts?.length ? 0 : doc.pickup, first, end }; first += Math.max(1, Math.round((end - s.t) / s.beat / at.bar)); return at; }); }
export const sectionAt = (G, t) => G.findLast(s => s.t <= t + 1e-6) ?? G[0];
export function placeOf(G, t) { const s = sectionAt(G, t), b = (t - s.t) / s.beat - s.lead, n = Math.floor(b / s.bar + 1e-6); return { bar: s.first + n, beat: b - n * s.bar + 1, section: s }; }
export const snap = (G, t, div) => { if (!div) return Math.max(0, t); const s = sectionAt(G, t), u = s.beat * div; return Math.max(0, s.t + Math.round((t - s.t) / u) * u); };
// ---- changes ----
const both = (doc, f) => ({ ...doc, notes: f(doc.notes, 0), second: doc.second && { ...doc.second, notes: f(doc.second.notes, 1) } });
export const all = doc => [...doc.notes, ...(doc.second?.notes ?? [])], partOf = (doc, k) => doc.second?.notes.some(n => n.k === k) ? 1 : 0;
export const patch = (doc, keys, f) => both(doc, l => l.some(n => keys.has(n.k)) ? l.map(n => keys.has(n.k) ? { k: n.k, ...bare(typeof f === 'function' ? f(n) : { ...n, ...f }) } : n) : l);
export const remove = (doc, keys) => both(doc, l => l.filter(n => !keys.has(n.k)));
export function add(doc, part, notes) { const made = keyed(notes), put = l => [...l, ...made].sort((a, b) => a.t - b.t); let d = part && doc.second ? { ...doc, second: { ...doc.second, notes: put(doc.second.notes) } } : { ...doc, notes: put(doc.notes) }; return { doc: longer(d), keys: new Set(made.map(n => n.k)) }; }
export const longer = doc => { const end = Math.max(0, ...all(doc).map(n => n.t + Math.max(.8, n.len ?? 0))); return end + .2 > doc.seconds ? { ...doc, seconds: end + 1.2 } : doc; };      // a song never ends before its last note
export const shift = (doc, keys, dt, ds) => { const chosen = all(doc).filter(n => keys.has(n.k)), lo = Math.min(...chosen.map(n => Math.min(n.s, n.to ?? n.s, ...(n.strings ?? [])))), hi = Math.max(...chosen.map(n => Math.max(n.s, n.to ?? n.s, ...(n.strings ?? [])))), d = Math.max(-lo, Math.min(12 - hi, ds)), e = Math.max(-Math.min(...chosen.map(n => n.t)), dt); return longer(patch(doc, keys, n => ({ ...n, t: n.t + e, s: n.s + d, ...(n.to !== undefined ? { to: n.to + d } : {}), ...(n.strings ? { strings: n.strings.map(s => s + d) } : {}) }))); };
// How long a note is, in seconds; what "length" means for each technique.
export const lengthOf = (doc, n) => n.len ?? n.busy ?? (n.beats ?? 1) * doc.quarter, withLength = (doc, n, sec) => n.tech === 'tremolo' || n.tech === 'slide' ? { ...n, len: Math.max(.1, sec) } : n.tech === 'rub' ? { ...n, busy: Math.max(.05, sec) } : { ...n, beats: Math.max(.05, sec / doc.quarter) };
export const loudness = n => Math.min(1, n.v ?? n.g ?? .5), withLoudness = (n, x) => { x = Math.min(1, Math.max(.05, x)); return n.v !== undefined ? { ...n, v: x } : { ...n, g: x }; };
// A bend of the left hand: up (or down) by `by` half tones, reached `rise` seconds after the pluck and held until `end`; back: then let go.
export function bend(by, rise, end, back) { const a = Math.max(0, rise - .05), c = rise, e = Math.max(c + .05, end), z = [[0, 0]]; if (a > .005) z.push([a, 0]); z.push([a + (c - a) * .55, by * .75], [Math.max(c, .02), by], [e, by]); if (back) z.push([e + .1, 0]); return z.map(([t, v]) => [Math.round(t * 1e4) / 1e4, Math.round(v * 1e3) / 1e3]); }
export function readBend(curve) { if (!curve?.length) return null; const by = curve.reduce((a, q) => Math.abs(q[1]) > Math.abs(a) ? q[1] : a, 0); if (!by) return null; const near = curve.filter(q => q[1] / by >= .9); return { by, rise: near[0][0], end: curve.filter(q => q[1] / by >= .5).at(-1)[0], back: Math.abs(curve.at(-1)[1]) < .05 }; }
export const touchCurve = (up = 1) => [[0, 0], [.07, 0], [.11, up], [.17, up], [.25, 0]], swayCurve = len => Array.from({ length: Math.max(0, Math.floor((len - .45) / .1)) }, (_, i) => [Math.round((.3 + .1 * i) * 100) / 100, i % 2 ? .3 : 0]);      // as in duets.js
// The same note played another way. What the new way needs is filled in, what it does not know is dropped.
export function withTech(doc, n, tech) {
  const len = Math.max(.35, lengthOf(doc, n)), { len: _1, to, strings, busy, curve, start, orn, bare: _2, tech: was, ...m } = n; if ((was ?? 'plain') === tech) return n; m.beats = Math.max(.05, len / doc.quarter); if (tech === 'plain') return m; m.tech = tech; if (tech === 'rub') delete m.along;
  if (tech === 'push' || tech === 'pull') { const mid = Math.min(.6, len * .4); m.curve = bend(tech === 'push' ? 2 : -1, mid, Math.max(mid + .35, len - .1), tech === 'pull'); } else if (tech === 'pushed') m.start = 1; else if (tech === 'tremolo') m.len = Math.max(.8, len - .12); else if (tech === 'slide') { m.to = n.s > 6 ? Math.max(0, n.s - 7) : Math.min(12, n.s + 7); m.len = Math.max(.4, Math.min(1, len)); } else if (tech === 'rub') { m.busy = .3; m.low = true; }
  return m;
}
export const fromLevel = n => Math.max(0, KOTO.indexOf(n.koto)), withFrom = (n, i) => ({ ...n, koto: KOTO[i] });
// Every time in the song goes through W. A tempo is changed that way, and room is made or taken away.
function retime(doc, W, stretch = null) {
  const move = n => { const t = W(n.t), k = stretch?.(n.t) ?? 1, m = { ...n, t }; if (k !== 1) { if (n.len) m.len = n.len * k; if (n.busy) m.busy = n.busy * k; if (n.curve) m.curve = n.curve.map(([a, v]) => [a * k, v]); } return m; };
  return { ...both(doc, l => l.map(move)), seconds: W(doc.seconds), starts: doc.starts?.map(s => ({ ...s, t: W(s.t) })) ?? null, parts: doc.parts?.map(W) ?? null, dynamics: doc.dynamics?.map(([t, ...d]) => [W(t), ...d]) ?? null, moves: doc.moves?.map(([t, ...m]) => [W(t), ...m]) ?? null, tune: doc.tune.map(W) };
}
export function setTempo(doc, i, bpm) {
  const G = grid(doc), s = G[i], beat = 60 / Math.min(300, Math.max(20, bpm)), k = beat / s.beat; if (Math.abs(k - 1) < 1e-9) return doc; const end = G[i + 1]?.t ?? Infinity, inside = t => t >= s.t - 1e-6 && t < end - 1e-6, W = t => t < s.t ? t : t < end ? s.t + (t - s.t) * k : t + (end - s.t) * (k - 1), d = retime(doc, W, t => inside(t) ? k : 1);
  if (!doc.starts?.length) return { ...d, quarter: beat }; d.starts[i].beat = beat; const by = new Set(all(doc).filter(n => inside(n.t)).map(n => n.k)); return patch(d, by, n => n.beats ? { ...n, beats: n.beats * k } : n);      // beats count the usual beat of the whole song
}
export const insertTime = (doc, at, sec) => retime(doc, t => t >= at - 1e-6 ? t + sec : t);
export function removeTime(doc, a, b) { const gone = new Set(all(doc).filter(n => n.t >= a - 1e-6 && n.t < b - 1e-6).map(n => n.k)), inside = t => t > a + 1e-6 && t < b - 1e-6, d = { ...remove(doc, gone), parts: doc.parts?.filter(t => !inside(t)) ?? null, dynamics: doc.dynamics?.filter(q => !inside(q[0])) ?? null }; return longer(retime(d, t => t <= a ? t : t < b ? a : t - (b - a))); }
// ---- undo ----
export class History {
  constructor(doc) { this.list = [doc]; this.i = 0; this.tag = null; }
  get doc() { return this.list[this.i]; }
  // tag: several changes in a row with the same tag (a slider on its way) are one step.
  push(doc, tag = null) { if (doc === this.doc) return; if (tag && tag === this.tag && this.i) this.list[this.i] = doc; else { this.list.splice(this.i + 1, Infinity, doc); if (this.list.length > 300) this.list.shift(); this.i = this.list.length - 1; } this.list.length = this.i + 1; this.tag = tag; }
  rest() { this.tag = null; }
  back() { this.tag = null; if (!this.i) return false; this.i--; return true; } again() { this.tag = null; if (this.i + 1 >= this.list.length) return false; this.i++; return true; }
}
// ---- what the game makes of it ----
// Who plays each note on a level: key -> { who: 'player' or 'koto', b: its blossom }. Times stay as written, so the blossoms can be drawn over the notes.
export function levelView(doc, level) {
  const c = chart(toSong(doc, { still: true }), level, false, undefined, undefined, undefined, true), who = new Map(doc.notes.map(n => [n.k, { who: 'koto', b: null }])), take = (n, b) => { const k = doc.notes[n.nth]?.k; if (k !== undefined) who.set(k, { who: 'player', b }); };
  for (const b of c.blossoms) for (const n of b.notes) if (n.run) n.run.forEach(q => take(q, b)); else take(n, b); return { who, blossoms: c.blossoms, speed: c.speed, seconds: c.seconds / c.speed };
}
// Everything to hear. asGame: with breathing, spread chords and the balance of loudness, at the speed of the level; otherwise as written. toPlayed and back: the breathing moves the notes, the picture shows them where they are written.
export function perform(doc, level, asGame) {
  const p = toSong(doc, { id: 'editor-play', still: !asGame }), end = p.seconds; if (!asGame) { prepare(p); return { notes: p.notes, second: p.second ?? null, speed: 1, toPlayed: t => t, toWritten: t => t, seconds: end }; }
  played(p); const c = shade(chart(p, level, false, undefined, undefined, undefined, true)), W = p.warp ?? (t => t), back = u => { let a = 0, b = end + 5; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (W(m) < u) a = m; else b = m; } return (a + b) / 2; };
  return { notes: [...c.auto, ...c.blossoms.flatMap(b => b.notes)], second: c.second ?? null, speed: c.speed, toPlayed: W, toWritten: p.warp ? back : W, seconds: p.seconds };
}
export const breaths = doc => doc.asIs || !doc.notes.some(n => !n.low) ? [] : phrases(toSong(doc, { still: true }));
// Things that look like a slip, or that nobody could play: { bad, text, keys }. bad: the song cannot be right this way.
export function problems(doc) {
  const out = [], say = (bad, text, notes) => { if (notes.length) out.push({ bad, text, keys: new Set(notes.map(n => n.k)) }); };
  if (!doc.notes.length) return [{ bad: true, text: 'There are no notes yet.', keys: new Set() }];
  const reach = strings => strings.map((m, s) => [s, lengthFor(440 * 2 ** ((m - 69) / 12))]).filter(([, L]) => L < GEOM.minL - .002 || L > GEOM.maxL + .002).map(([s]) => s + 1), far = reach(doc.strings), far2 = doc.second ? reach(doc.second.strings) : [];
  if (far.length) out.push({ bad: true, text: `No bridge can stand where string ${far.join(', ')} would need it.`, keys: new Set() }); if (far2.length) out.push({ bad: true, text: `Koto 2: no bridge can stand where string ${far2.join(', ')} would need it.`, keys: new Set() });
  for (const [part, notes] of [doc.notes, doc.second?.notes ?? []].entries()) {
    const own = [...notes].sort((a, b) => a.t - b.t), name = part ? 'Koto 2: ' : '', twice = [], cut = [], soon = [], flat = [], many = []; const on = Array.from({ length: 13 }, () => null);
    for (const [i, n] of own.entries()) {
      const p = on[n.s]; if (p && n.t - p.t < .03 && n.tech !== 'rub' && p.tech !== 'rub') twice.push(p, n); if (p?.curve && readBend(p.curve) && p.tech !== 'plain' && n.t - p.t < readBend(p.curve).rise) cut.push(p); on[n.s] = n; if (n.tech === 'slide' && n.to === n.s || (n.tech === 'push' || n.tech === 'pull') && !readBend(n.curve)) flat.push(n);
      const chord = []; for (let j = i; j < own.length && own[j].t - n.t < .03; j++) if (own[j].tech !== 'slide') chord.push(own[j]); if (chord.length > 4 && !(i && n.t - own[i - 1].t < .03)) many.push(...chord);
    }
    const left = own.filter(n => (n.tech === 'push' || n.tech === 'pull' || n.tech === 'harmonic') && !(part || fromLevel(n) === 3)); if (!part) for (let i = 1; i < left.length; i++) if (left[i].t - left[i - 1].t < .5 && left[i].t - left[i - 1].t > .03 && left[i].s !== left[i - 1].s && !(left[i].tech === 'harmonic' && left[i - 1].tech === 'harmonic')) soon.push(left[i]);
    say(true, `${name}two notes at once on the same string`, twice); say(true, `${name}a slide, push or pull that goes nowhere`, flat); say(false, `${name}the string is plucked again before its push or pull is reached`, cut); say(false, `${name}more than four strings at once`, many); say(false, `${name}the left hand has less than half a second to reach the next string`, soon);
    if (!part) say(false, 'pushes on strings 11 to 13, which are very hard to push on a real koto', own.filter(n => n.tech === 'push' && n.s > 9 && fromLevel(n) < 3));
  }
  if (doc.tune[1] - doc.tune[0] < 1.5) out.push({ bad: false, text: 'The line for the menu is shorter than a second and a half.', keys: new Set() }); return out;
}
// ---- songs of your own, kept in this browser ----
const box = () => { try { return globalThis.localStorage ?? null; } catch { return null; } };
export function saved(store = box()) { try { const o = JSON.parse(store?.getItem('koto-songs') ?? '{}'); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch { return {}; } }
export function keep(doc, store = box()) { try { store.setItem('koto-songs', JSON.stringify({ ...saved(store), [doc.id]: noKeys(doc) })); return true; } catch { return false; } }
export function forget(id, store = box()) { const o = saved(store); delete o[id]; try { store.setItem('koto-songs', JSON.stringify(o)); } catch { /* nothing to do about it */ } }
// play.html?draft=<id>: duets.js puts that song into the game of this browser, open on every level. It is on no path of the map, and earns nothing (p.draft in play.js).
export function addDraft(id, store = box()) {
  const o = saved(store)[id]; if (!o || SONGS.some(p => p.id === id)) return null; const doc = unpack(o), p = toSong(doc); p.late = p.draft = true; SONGS.push(p); TUNE[id] = [...doc.tune]; if (!SCALES[doc.scale].songs.includes(id)) SCALES[doc.scale].songs.push(id); SONG_SCENE[id] = doc.scene;
  Object.assign(EN, { [`song.${id}.title`]: doc.title, [`song.${id}.by`]: doc.by || 'You', [`song.${id}.about`]: doc.about || 'From the song editor' }); try { sessionStorage.setItem('game-tuned', `${doc.strings}`); } catch { /* then the koto is tuned first */ } return p;
}

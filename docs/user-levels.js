import { COURT, GESTURES } from './hand-figures.js';
// Levels made by players: a file dropped on the page, or chosen with "Add a level" (the way in on phones), becomes a song of the game with all its levels. docs/LEVELS.md says how such a file is written.
// It reads songs from the editor (.koto.json, song-file.js), levels written by hand (.json), MIDI (.mid) and MusicXML (.musicxml, .xml, and packed as .mxl). The kind is told from the content, because phones often lose the ending of a name.
// All of them end up as a song of the editor and go into the game the way its own songs do, so a level sounds here as it does with "Try it in the game" there.
// Everything stays in this browser (game-levels): nothing is sent anywhere. A file comes from anybody, so every value is checked and copied one by one, and texts are only ever shown as text.
// These levels stand on no path: all three difficulties are open, the best score is kept, and they earn no petals and open nothing, or a level with one note would buy the whole store.
import { t as tr, EN } from './texts.js'; import { TUNE } from './game-core.js'; import { SCENES, SONG_SCENE } from './looks.js';
const songFile = () => import('./song-file.js');      // only when there is a level
export const KEY = 'game-levels', LOW = 50, HIGH = 87, MOST = 5000, LONGEST = 900, BIGGEST = 5e6, ROOM = 50;      // LOW, HIGH: the notes a string can be tuned to, as MIDI numbers; at most so many notes, seconds, bytes and levels
const TECH = ['plain', 'pushed', 'push', 'pull', 'harmonic', 'tremolo', 'slide', 'rub'], MARKS = ['pp', 'p', 'mp', 'mf', 'f', 'ff'];
export class Bad extends Error { constructor(key, vars = {}) { super(key); this.key = key; this.vars = vars; } }
const num = (v, lo, hi) => typeof v === 'number' && v >= lo && v <= hi, whole = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi, ms = v => Math.round(v * 1000) / 1000;
const text = (s, most) => [...String(typeof s === 'string' ? s : '').replace(/[\u0000-\u001f\u007f<>{}[\]|¦]/g, ' ').replace(/\s+/g, ' ').trim()].slice(0, most).join('');
// ---- a level written by hand, checked ----
// A push or pull without a curve of its own: up (or down) half way through the note, and back before the next one.
const bend = (tech, depth, room) => { const d = Math.min(.6, room / 2), end = Math.max(d + .1, Math.min(2.5, room - .1)); return tech === 'push' ? [[0, 0], [d - .08, 0], [d - .02, .75 * depth], [d + .03, depth], [end, depth]].map(([t, v]) => [Math.max(0, t), v]) : [[0, 0], [.25, 0], [.35, -depth], [.7, -depth], [.85, 0]].map(([t, v]) => [t * Math.min(1, room), v]); };
function part(p, quarter) {
  const strings = p?.tuning?.strings; if (!Array.isArray(strings) || strings.length !== 13 || !strings.every(m => whole(m, LOW, HIGH))) throw new Bad('mine.badTuning', { low: LOW, high: HIGH });
  if (!Array.isArray(p.notes) || !p.notes.length) throw new Bad('mine.badEmpty'); if (p.notes.length > MOST) throw new Bad('mine.badLong', { n: MOST, min: LONGEST / 60 });
  const times = [...new Set(p.notes.map(n => n?.t))].sort((a, b) => a - b), after = new Map(times.map((t, i) => [t, times[i + 1] ?? t + 4 * quarter]));
  const notes = p.notes.map((n, i) => {
    const need = (ok, what) => { if (!ok) throw new Bad('mine.badNote', { n: i + 1, what }); }, may = (k, ok) => { if (n[k] === undefined || n[k] === null) return false; need(ok(n[k]), k); return true; };
    need(n && typeof n === 'object', '{}'); if (typeof n.t === 'number' && n.t > LONGEST) throw new Bad('mine.badLong', { n: MOST, min: LONGEST / 60 }); need(num(n.t, 0, LONGEST), 't'); need(whole(n.s, 0, 12), 's'); const tech = n.tech ?? 'plain', gap = after.get(n.t) - n.t; need(TECH.includes(tech), 'tech');
    const o = { t: ms(n.t), s: n.s, g: may('g', v => num(v, 0, 1)) ? ms(n.g) : .5, beats: may('beats', v => num(v, 0, 64)) ? ms(n.beats) : Math.min(4, Math.round(gap / quarter * 4) / 4) };
    if (may('court', v => COURT.has(v))) o.court = n.court;
    if (may('gesture', v => GESTURES.has(v))) o.gesture = n.gesture;
    if (tech !== 'plain') o.tech = tech; else if (may('bare', v => v === 'left' || v === 'right')) o.bare = n.bare; if (tech !== 'rub' && may('along', v => num(v, -5, 40)) && n.along) o.along = ms(n.along); if (n.low) o.low = true; if (may('koto', v => /^(easy|normal|full)*$/.test(v))) o.koto = n.koto;
    if (may('start', v => num(v, -3, 3)) && n.start) o.start = ms(n.start); else if (tech === 'pushed') o.start = 2;
    if (tech === 'push' || tech === 'pull') { const own = may('curve', c => Array.isArray(c) && c.length <= 200 && c.every((q, k) => Array.isArray(q) && num(q[0], 0, 30) && num(q[1], -3, 3) && (!k || q[0] >= c[k - 1][0]))) && n.curve.length; o.curve = (own ? n.curve : bend(tech, may('depth', v => num(Math.abs(v), .1, 3)) ? Math.abs(n.depth) : tech === 'push' ? 2 : 1, Math.max(.4, o.beats * quarter))).map(q => [ms(q[0]), ms(q[1])]); }
    if (tech === 'tremolo') { o.len = may('len', v => num(v, .2, 30)) ? ms(n.len) : Math.max(.4, ms(o.beats * quarter - .12)); if (may('strings', v => Array.isArray(v) && v.length === 2 && v.every(s => whole(s, 0, 12)) && v[0] !== v[1] && v.includes(n.s))) o.strings = [...n.strings]; }
    if (tech === 'slide') { need(whole(n.to, 0, 12) && n.to !== n.s, 'to'); o.to = n.to; o.len = may('len', v => num(v, .1, 10)) ? ms(n.len) : 1; }
    if (tech === 'rub') { o.low = true; o.busy = may('busy', v => num(v, .1, 10)) ? ms(n.busy) : .3; } return o;
  }).sort((a, b) => a.t - b.t);
  return { tuning: { strings: [...strings] }, notes };
}
// raw: what stood in the file. name: the name of the file, for a level without a title. Returns the level as the game's own songs are written, or throws Bad with the text that says what is wrong.
export function check(raw, name = '') {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.notes)) throw new Bad('mine.badFile');
  const quarter = num(raw.quarter, .15, 4) ? raw.quarter : num(raw.bpm, 15, 400) ? 60 / raw.bpm : .6, one = part(raw, quarter), title = text(raw.title, 60) || text(name.replace(/\.[^.]*$/, ''), 60) || 'Koto', by = text(raw.by, 80), about = text(raw.about, 160);
  const ends = Math.max(...one.notes.map(n => n.t + (n.len ?? Math.min(4, n.beats * quarter)))), seconds = ms(ends + 1.5), p = { title, by, about, quarter: ms(quarter), ...one, seconds };
  if (one.notes.some(n => n.tech === 'rub')) p.rub = true; if (raw.second) p.second = part(raw.second, quarter); if (typeof raw.scene === 'string' && Object.hasOwn(SCENES, raw.scene)) p.scene = raw.scene;
  if (Array.isArray(raw.parts) && raw.parts.length < 9 && raw.parts.every((t, i, all) => num(t, 0, seconds) && (!i || t > all[i - 1]))) p.parts = [...raw.parts];
  if (Array.isArray(raw.dynamics) && raw.dynamics.length < 200 && raw.dynamics.every((q, i, all) => Array.isArray(q) && num(q[0], 0, LONGEST) && MARKS.includes(q[1]) && (!i || q[0] >= all[i - 1][0]))) p.dynamics = raw.dynamics.map(([t, m, grows]) => grows === true ? [t, m, true] : [t, m]);
  p.tune = Array.isArray(raw.tune) && num(raw.tune[0], 0, seconds) && num(raw.tune[1], raw.tune[0] + .5, seconds) ? [raw.tune[0], raw.tune[1]] : [one.notes[0].t - .02, one.notes[0].t + 6];      // what sounds when the level is chosen
  return p;
}
// The same title by the same person is the same level: a newer file takes the place of the old one. (The editor counts its own songs, so its mine-1 is another song in every browser.)
export function idOf({ title, by }) { let h = 2166136261; for (const c of `${title}\n${by}`) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return `level-${h.toString(36)}`; }
// ---- any level as a song of the editor ----
// A song from the editor has its strings at the top. The editor's own reader takes it; here we only say what is wrong in the player's language.
export const fromEditor = raw => !!raw && Array.isArray(raw.strings) && Array.isArray(raw.notes);
export async function song(raw, name = '') {
  const { unpack } = await songFile(); let doc; if (!fromEditor(raw)) doc = unpack(check(raw, name)); else {
    const lists = [raw.notes, raw.second?.notes ?? []], at = raw.notes.findIndex(n => !n || !Number.isFinite(n.t) || !whole(n.s, 0, 12)); if (!raw.notes.length) throw new Bad('mine.badEmpty'); if (lists.some(l => l.length > MOST) || raw.notes.some(n => n?.t > LONGEST)) throw new Bad('mine.badLong', { n: MOST, min: LONGEST / 60 });
    if (raw.strings.length !== 13 || !raw.strings.every(m => num(m, 30, 100))) throw new Bad('mine.badTuning', { low: LOW, high: HIGH }); if (at >= 0) throw new Bad('mine.badNote', { n: at + 1, what: raw.notes[at] && Number.isFinite(raw.notes[at].t) ? 's' : 't' }); doc = unpack(raw); }
  for (const [k, most] of [['title', 60], ['by', 80], ['about', 160]]) doc[k] = text(doc[k], most); if (!Object.hasOwn(SCENES, doc.scene)) doc.scene = 'sakura'; doc.title ||= 'Koto'; doc.id = idOf(doc); for (const l of [doc.notes, doc.second?.notes ?? []]) for (const n of l) delete n.k; return doc;
}
// ---- files ----
// A packed MusicXML file (.mxl) is a zip: the first score in it, unpacked. Never more than BIGGEST bytes.
export async function unzip(buf) {
  const d = new DataView(buf), u = new Uint8Array(buf); let e = buf.byteLength - 22; while (e >= 0 && d.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Bad('mine.badFile'); let o = d.getUint32(e + 16, true);
  for (let k = d.getUint16(e + 10, true); k > 0; k--) {
    if (d.getUint32(o, true) !== 0x02014b50) break; const how = d.getUint16(o + 10, true), size = d.getUint32(o + 20, true), n = d.getUint16(o + 28, true), at = d.getUint32(o + 42, true), name = new TextDecoder().decode(u.subarray(o + 46, o + 46 + n)); o += 46 + n + d.getUint16(o + 30, true) + d.getUint16(o + 32, true);
    if (/^META-INF\//.test(name) || !/\.(musicxml|xml)$/i.test(name)) continue; const from = at + 30 + d.getUint16(at + 26, true) + d.getUint16(at + 28, true), data = u.subarray(from, from + size); if (how === 0) return new TextDecoder().decode(data); if (how !== 8) break;
    const r = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), out = []; let all = 0; for (;;) { const { done, value } = await r.read(); if (done) break; all += value.length; if (all > BIGGEST) { r.cancel(); throw new Bad('mine.badFile'); } out.push(value); } return new Blob(out).text();
  }
  throw new Bad('mine.badFile');
}
// Reads a file. Returns { doc: the level, lost: how many notes of a score did not fit on the koto }.
export async function read(file) {
  if (file.size > BIGGEST) throw new Bad('mine.badFile');
  try {
    const buf = await file.arrayBuffer(), head = String.fromCharCode(...new Uint8Array(buf, 0, Math.min(4, buf.byteLength))), name = file.name ?? '', title = name.replace(/\.[^.]*$/, '');
    if (head === 'MThd') { const raw = (await import('./score.js')).readMidi(buf, title); return { doc: await song(raw, name), lost: raw.lost ?? 0 }; }
    const s = head.startsWith('PK') ? await unzip(buf) : new TextDecoder().decode(buf); if (/^\s*</.test(s)) { const raw = (await import('./score.js')).readMusicXml(s, title); return { doc: await song(raw, name), lost: raw.lost ?? 0 }; }
    return { doc: await song(JSON.parse(s), name), lost: 0 };
  } catch (e) { throw e instanceof Bad ? e : new Bad('mine.badFile'); }      // not JSON, a broken score: whatever a reader says about it, it is not a level
}
// ---- the levels of this browser ----
export const list = [];
// Makes a level one that the game can play: it breathes like the game's songs, and has its words, its scene and the line that sounds when it is chosen.
async function join(doc) {
  const { toSong, played } = await songFile(), p = toSong(doc); TUNE[p.id] = [...doc.tune]; played(p);      // breathing moves the line of the menu along too
  const i = list.findIndex(q => q.id === p.id), s = Math.round(p.seconds); p.late = true; if (i < 0) list.push(p); else list[i] = p; SONG_SCENE[p.id] = doc.scene;
  Object.assign(EN, { [`song.${p.id}.title`]: doc.title, [`song.${p.id}.by`]: doc.by || tr('mine.by'), [`song.${p.id}.about`]: doc.about || tr('mine.about', { n: doc.notes.length, time: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }) }); return p;
}
const kept = keep => { try { const all = JSON.parse(keep.get(KEY, '[]')); return Array.isArray(all) ? all : []; } catch { return []; } };
// Whatever was kept is checked again like a file, so a broken entry only loses itself.
export async function load(keep) { for (const raw of kept(keep)) { try { await join(await song(raw)); } catch { /* left out */ } } return list; }
// Returns whether there was room for it. Without room it can be played until the page is closed.
export function save(keep, doc) { const s = JSON.stringify([doc, ...kept(keep).filter(q => q?.id !== doc.id)].slice(0, ROOM)); keep.set(KEY, s); return keep.get(KEY, '') === s; }
export function remove(keep, id) { const i = list.findIndex(p => p.id === id); if (i >= 0) list.splice(i, 1); keep.set(KEY, JSON.stringify(kept(keep).filter(q => q?.id !== id))); delete SONG_SCENE[id]; }
// ---- the page: the button, the list and the place to drop ----
// host: { keep, song1(p): puts a song into the list, show(id): the menu with this song chosen, first(): the first song of the game, inMenu(), say }
export function userLevels({ keep, song1, show, first, inMenu, say }) {
  const $ = i => document.getElementById(i), el = (n, t = '') => Object.assign(document.createElement(n), { textContent: t }), label = id => $(`song-${id}`)?.closest('label'), tell = s => { if (inMenu()) { $('mineText').textContent = s; $('mineText').scrollIntoView({ block: 'nearest' }); } else say(s, 6000); };
  // Its own levels stand first in the list. "Remove" asks once more in its own words before it does anything.
  function put(p) {
    label(p.id)?.remove(); song1(p); const l = label(p.id), b = el('button', tr('mine.remove')); b.type = 'button'; b.className = 'quiet'; let sure = 0;
    b.onclick = () => { if (!sure) { b.textContent = tr('mine.sure'); sure = setTimeout(() => { sure = 0; b.textContent = tr('mine.remove'); }, 4000); return; } clearTimeout(sure); l.remove(); remove(keep, p.id); $('mineText').textContent = ''; show(first()); }; l.append(b); $('songs').prepend(l);
  }
  [...list].reverse().forEach(put);
  async function add(files) {
    let last = null, lost = 0, room = true; for (const f of files) { try { const r = await read(f); room = save(keep, r.doc) && room; put(await join(r.doc)); last = r.doc; lost = r.lost; } catch (e) { if (!(e instanceof Bad)) throw e; tell(tr(e.key, { ...e.vars, file: text(f.name, 40) })); return; } }
    if (!last) return; show(last.id); $('mineText').textContent = [tr('mine.ready', { title: last.title }), lost && tr('mine.lost', { n: lost }), !room && tr('mine.full')].filter(Boolean).join(tr('join.text')); $('start').scrollIntoView({ block: 'nearest' }); $('start').focus({ preventScroll: true });
  }
  for (const [i, k] of [['start', 'click'], ['songs', 'change']]) $(i).addEventListener(k, () => { $('mineText').textContent = ''; });      // it has been read
  $('mineAdd').onclick = () => $('mineFile').click(); $('mineFile').onchange = () => { const files = [...$('mineFile').files]; $('mineFile').value = ''; add(files); };
  // Dropping works on the whole page, in every screen. Without preventDefault the browser would leave the game and open the file.
  const drop = el('div', tr('mine.drop')), files = e => !!e.dataTransfer?.types && [...e.dataTransfer.types].includes('Files'), on = up => { drop.hidden = !up; }; drop.className = 'drop'; drop.hidden = true; $('stage').append(drop);
  for (const k of ['dragenter', 'dragover']) addEventListener(k, e => { if (!files(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; on(true); });
  addEventListener('dragleave', e => { if (!e.relatedTarget) on(false); }); addEventListener('drop', e => { on(false); if (!files(e)) return; e.preventDefault(); add([...e.dataTransfer.files]); });
  return { add };
}

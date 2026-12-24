// Test levels that only this computer has: arrangements by other people, read from their sheets, to hear how the game plays a piece written by a person next to the pieces written for it.
// Their notes lie in pieces/private/ (git leaves that folder out), so they never go online. duets.js loads this file only on localhost; the page online never asks for it.
// pieces/private/levels.json lists them: [{ id, file, title, by, about, scale, scene, tune: [from, to] }]. The id must end in -solo or -duo, so that play.js waits for them when one was played last. A duet's file has the first koto's notes and `second: { tuning, notes }`; the second koto plays that by itself (partner in duets.js).
// A file may write each difficulty by itself: `levels: { easy, normal, full }`, three lists of notes that are played instead of `notes`. Then Easy may ask for scrapes, harmonics and tremolos too.
// `rubs: [[seconds after the note, string, force], ...]` on a note makes one movement of many scrapes: on a `rub` one swipe sounds them all, on a `tremolo` they sound as long as the finger rubs to and fro, and the zigzag is violet, the colour of scrapes. `tip: { full: '...' }` is the line shown at the start of a difficulty, instead of the usual one.
// In a room (together-room.js) the big screen on this computer gives such a piece to the phones that have joined, straight and encrypted, as they cannot load it themselves: admit() takes it in there.
// A level here is open at every level from the start (it stands on no path of the map, see isOpen in progress.js) and earns nothing that counts elsewhere.
import { SONGS, TUNE } from './game-core.js'; import { SCALES } from './scales.js'; import { SONG_SCENE } from './looks.js'; import { EN } from './texts.js'; import { prepare } from './note-events.js';
export const LOCAL = ['localhost', '127.0.0.1'];
const json = async f => { const r = await fetch(new URL(`pieces/private/${f}`, import.meta.url)); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); };
// own: the piece's line of levels.json. It marks a piece as one that only this computer has.
function enter(p) { const L = p.own; SONGS.push(p); TUNE[L.id] = L.tune; SCALES[L.scale]?.songs.push(L.id); if (L.scene) SONG_SCENE[L.id] = L.scene; Object.assign(EN, { [`song.${L.id}.title`]: L.title, [`song.${L.id}.by`]: L.by, [`song.${L.id}.about`]: L.about }); }
// A piece that came from the big screen of a room. It can only be a new one, never replace a song of the game, and its words are plain text.
const plain = s => String(s ?? '').replace(/[<>&\p{C}]/gu, '').slice(0, 120), few = (l, most) => Array.isArray(l) && l.length > 0 && l.length <= most, playable = q => few(q?.tuning?.strings, 13) && q.tuning.strings.length === 13 && q.tuning.strings.every(Number.isFinite) && few(q.notes, 5000) && q.notes.every(n => n && Number.isFinite(n.t) && Number.isInteger(n.s) && n.s >= 0 && n.s < 13 && (!n.rubs || few(n.rubs, 200) && n.rubs.every(r => few(r, 3) && r.every(Number.isFinite) && r[1] >= 0 && r[1] < 13)));
export function admit(p) {
  const L = p?.own, id = p?.id; if (typeof id !== 'string' || !/^[a-z0-9-]{1,60}-(solo|duo)$/.test(id) || !L || !playable(p) || p.second && !playable(p.second) || p.levels && !['easy', 'normal', 'full'].every(l => playable({ ...p, notes: p.levels[l] })) || !Number.isFinite(p.seconds)) return false; if (SONGS.some(q => q.id === id)) return true;
  enter({ ...p, own: { id, title: plain(L.title), by: plain(L.by), about: plain(L.about), scale: Object.hasOwn(SCALES, L.scale) ? L.scale : 'hira', scene: Object.values(SONG_SCENE).includes(L.scene) ? L.scene : undefined, tune: few(L.tune, 2) && L.tune.every(Number.isFinite) ? L.tune : [0, 7] } }); return true;
}
export async function addTests() {
  let list; try { list = await json('levels.json'); } catch { return []; }      // no private folder on this computer: nothing to add
  const added = [];
  for (const L of list) {
    if (!/-(solo|duo)$/.test(L.id) || SONGS.some(p => p.id === L.id)) continue;
    try { const p = { ...await json(L.file), id: L.id, own: L }; if (p.second) prepare(p.second); enter(p); added.push(p); } catch (e) { console.warn('test level left out:', e.message); }
  }
  return added;
}

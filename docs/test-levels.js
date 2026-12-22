// Test levels that only this computer has: arrangements by other people, read from their sheets, to hear how the game plays a piece written by a person next to the pieces written for it.
// Their notes lie in pieces/private/ (git leaves that folder out), so they never go online. duets.js loads this file only on localhost; the page online never asks for it.
// pieces/private/levels.json lists them: [{ id, file, title, by, about, scale, scene, tune: [from, to] }]. The id must end in -solo or -duo, so that play.js waits for them when one was played last. A duet's file has the first koto's notes and `second: { tuning, notes }`; the second koto plays that by itself (partner in duets.js).
// A level here is open at every level from the start (it stands on no path of the map, see isOpen in progress.js) and earns nothing that counts elsewhere.
import { SONGS, TUNE } from './game-core.js'; import { SCALES } from './scales.js'; import { SONG_SCENE } from './looks.js'; import { EN } from './texts.js'; import { prepare } from './note-events.js';
export const LOCAL = ['localhost', '127.0.0.1'];
const json = async f => { const r = await fetch(new URL(`pieces/private/${f}`, import.meta.url)); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); };
export async function addTests() {
  let list; try { list = await json('levels.json'); } catch { return []; }      // no private folder on this computer: nothing to add
  const added = [];
  for (const L of list) {
    if (!/-(solo|duo)$/.test(L.id) || SONGS.some(p => p.id === L.id)) continue;
    try { const p = { ...await json(L.file), id: L.id }; if (p.second) prepare(p.second); SONGS.push(p); TUNE[L.id] = L.tune; SCALES[L.scale]?.songs.push(L.id); if (L.scene) SONG_SCENE[L.id] = L.scene; Object.assign(EN, { [`song.${L.id}.title`]: L.title, [`song.${L.id}.by`]: L.by, [`song.${L.id}.about`]: L.about }); added.push(p); } catch (e) { console.warn('test level left out:', e.message); }
  }
  return added;
}

// The show pieces: one for each of the stages that came with the backdrops of "Your koto", made to show the place, who listens there and what the instruments can do. show/README.md says how they are written and why.
// Each is a file of its own in show/, and the name of the file is the id of the piece. It exports a function that gets these tools and returns the finished piece, so one that is not finished breaks only itself. Also hook: [part, from, to], the figure that should stay in the ear, in beats of that part.
import './written.mjs'; import { readdirSync } from 'node:fs';
const { piece } = await import('../docs/duets.js'), { speeds, flute, sangen } = await import('../docs/originals.js'), { midi } = await import('../docs/band-score.js'), home = new URL('./show/', import.meta.url);
// a tuning from its names: strings('D3 G3 A3 A#3 D4 D#4 G4 A4 A#4 D5 D#5 G5 A5')
const strings = text => text.trim().split(/\s+/).map(midi), GREAT = strings('C2 D2 E2 F2 G2 A2 B2 C3 D3 E3 F3 G3 A3 B3 C4 D4 E4');
const TOOLS = {
  piece, strings, flute, sangen, bass: (gain, tuning = GREAT) => ({ kind: 'bass', tuning, gain }),
  bars: (...list) => list.flat().join('|'), times: (n, text) => Array(n).fill(text).join('|'), rests: (n, beats) => Array(n).fill(`r ${beats}`).join('|'),      // bars joined, one bar n times, n empty bars
  up: (text, half) => text.replace(/([A-G]#?)(\d)/g, (_, a, o) => { const m = midi(a + o) + half; return ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'][m % 12] + (Math.floor(m / 12) - 1); }),      // the same, so many half tones higher
  soft: text => text.replace(/((?:s\d+|[A-G]#?\d)[^\s,|+/_!-]*)(?= )/g, '$1_'), plain: text => text.replace(/_(?= [.\d])/g, ''),      // every note soft; no note soft
};
export const IDS = readdirSync(home).filter(f => f.endsWith('.mjs')).map(f => f.slice(0, -4)).sort();
export async function show(only = [], { steady = false } = {}) {
  const out = []; for (const id of IDS) {
    if (only.length && !only.includes(id)) continue; const m = await import(new URL(`${id}.mjs`, home)); let p; try { p = m.default({ ...TOOLS, bend: speeds(steady) }); } catch (e) { e.message = `scores/show/${id}.mjs: ${e.message}`; throw e; }
    if (p.id !== id) throw new Error(`scores/show/${id}.mjs: the piece calls itself ${p.id}`); if (new Set(p.starts.map(s => s.beat)).size > 1) throw new Error(`scores/show/${id}.mjs: write every part at the same bpm, the fastest of the piece; how fast it really goes stands in the curve for bend`); out.push(Object.assign(p, { hook: m.hook, about: m.about, show: true, equal: true }));      // equal: dynamics.js
  } return out;
}

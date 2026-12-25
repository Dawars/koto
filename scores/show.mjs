// The show pieces: one for each of the stages that came with the backdrops of "Your koto", made to show the place, who listens there and what the instruments can do. show/README.md says how they are written and why.
// Each is a file of its own in show/ (the tools it gets are in ../docs/shows.js; bundle.mjs puts all of them into the game), and the name of the file is the id of the piece. It exports a function that gets these tools and returns the finished piece, so one that is not finished breaks only itself. Also hook: [part, from, to], the figure that should stay in the ear, in beats of that part.
import './written.mjs'; import { readdirSync } from 'node:fs';
const { make } = await import('../docs/shows.js'), home = new URL('./show/', import.meta.url);
export const IDS = readdirSync(home).filter(f => f.endsWith('.mjs')).map(f => f.slice(0, -4)).sort();
export async function show(only = [], { steady = false } = {}) {
  const out = []; for (const id of IDS) {
    if (only.length && !only.includes(id)) continue; const m = await import(new URL(`${id}.mjs`, home)); let p; try { p = make(m.default, steady); } catch (e) { e.message = `scores/show/${id}.mjs: ${e.message}`; throw e; }
    if (p.id !== id) throw new Error(`scores/show/${id}.mjs: the piece calls itself ${p.id}`); if (new Set(p.starts.map(s => s.beat)).size > 1) throw new Error(`scores/show/${id}.mjs: write every part at the same bpm, the fastest of the piece; how fast it really goes stands in the curve for bend`); out.push(Object.assign(p, { hook: m.hook, about: m.about, show: true, equal: true }));      // equal: dynamics.js
  } return out;
}

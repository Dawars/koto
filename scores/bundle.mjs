// Puts the show pieces of show/ into the game, as docs/show-pieces.js: only the notes, without the words of the score pages and without whole lines of comment. node scores/bundle.mjs      (run it after every change of a piece; docs/test/together.test.mjs says when it was forgotten)
import './written.mjs'; import { readdirSync, readFileSync, writeFileSync } from 'node:fs'; import { fileURLToPath } from 'node:url';
const home = new URL('./show/', import.meta.url), to = new URL('../docs/show-pieces.js', import.meta.url), KEY = 'export default function';
export function bundle() {
  const all = readdirSync(home).filter(f => f.endsWith('.mjs')).sort().map(f => { const s = readFileSync(new URL(f, home), 'utf8'), i = s.indexOf(KEY); if (i < 0) throw new Error(`${f}: no ${KEY}`); return `'${f.slice(0, -4)}': function${s.slice(i + KEY.length).trimEnd().split('\n').filter(l => !/^\s*\/\//.test(l)).join('\n').replace(/;$/, '')},`; });
  return `// Made by ../scores/bundle.mjs from the files in ../scores/show/. Change those and run it again, not this file.\nexport const PIECES = {\n${all.join('\n')}\n};\n`;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const s = bundle(); writeFileSync(to, s); console.log(`docs/show-pieces.js: ${Math.round(s.length / 1000)} kB`); }

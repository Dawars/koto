// Makes classics.js: two pieces of the piece player as songs of the game, Maritsuki (the first page, as in pieces/maritsuki.json) and the first dan of Rokudan (pieces/rokudan.json up to where its second dan begins).
// The notes stay as they are; "Every note" is the piece. This tool only says for each note from which level on it is the player's (0 Easy, 1 Normal, 2 Every note), so that Easy and Normal are the piece made simpler, not thinned at random.
// Run it after a piece or the rule changed: node tools/make_classics.mjs. test/duets.test.mjs says when classics.js is old.
import { readFileSync, writeFileSync } from 'node:fs';
const read = f => JSON.parse(readFileSync(new URL(`../pieces/${f}.json`, import.meta.url)));
// The rule. Notes struck together are one moment. A moment weighs as much as it lasts until the next one (a long note carries the tune, a short one leads to it), a little more if it is loud or bent by the left hand.
// Easy takes the heaviest moments first and leaves out any that would come within `easy` seconds of one it has; Normal keeps those and adds more the same way with `normal` seconds. Of a moment Easy plays the highest note, Normal the highest and the lowest.
// The two times are a little more than the game asks between two blossoms on these levels (0.36 and 0.24 s). A slow piece gets longer ones, or Easy would be nearly all of it.
export function levels(notes, strings, [EASY, NORMAL] = [.43, .25]) {
  const all = [...notes].sort((a, b) => a.t - b.t), moments = []; for (const n of all) { const m = moments.at(-1); if (m && n.t - m.t < .03) m.notes.push(n); else moments.push({ t: n.t, notes: [n] }); }
  const loud = [...all].map(n => n.g).sort((a, b) => a - b)[all.length >> 1]; moments.forEach((m, i) => { const lasts = Math.min(1.6, (moments[i + 1]?.t ?? m.t + 1.6) - m.t), g = Math.max(...m.notes.map(n => n.g)) / loud; m.w = lasts * (.8 + .2 * Math.min(2, g)) + (m.notes.some(n => n.tech === 'push' || n.tech === 'pull') ? .3 : 0) + (i === 0 || i === moments.length - 1 ? 9 : 0); });
  const pick = (had, apart) => { const got = [...had]; for (const m of [...moments].sort((a, b) => b.w - a.w || a.t - b.t)) if (!got.includes(m) && got.every(q => Math.abs(q.t - m.t) >= apart)) got.push(m); return got; }, easy = pick([], EASY), normal = pick(easy, NORMAL), lv = new Map();
  for (const m of moments) { const by = [...m.notes].sort((a, b) => strings[b.s] + b.start - strings[a.s] - a.start), l = easy.includes(m) ? 0 : normal.includes(m) ? 1 : 2; by.forEach((n, i) => lv.set(n, i === 0 ? l : i === by.length - 1 ? Math.max(1, l) : 2)); }
  return lv;
}
// A piece as the game's module keeps it: each note [t, string, strength, level, technique, start, curve], with only what it needs. Techniques: p push, q pushed before the pluck, l pull.
const TECH = { plain: '', push: 'p', pushed: 'q', pull: 'l' }, r = (v, k) => +v.toFixed(k);
function song(p, { id, title, to = Infinity, quarter, taste, apart }) {
  const notes = p.notes.filter(n => n.t < to).sort((a, b) => a.t - b.t || a.s - b.s), lv = levels(notes, p.tuning.strings, apart), bad = notes.filter(n => !(n.tech in TECH)); if (bad.length) throw new Error(`${id}: ${bad[0].tech} is new here`);
  return { id, title, quarter, taste, strings: p.tuning.strings, seconds: r(notes.at(-1).t + 2.6, 2), notes: notes.map(n => { const row = [r(n.t, 3), n.s, r(n.g, 3), lv.get(n), TECH[n.tech], n.start ?? 0, (n.curve ?? []).map(([t, v]) => [r(t, 3), r(v, 2)])]; while (row.length > 4 && (row.at(-1) === '' || row.at(-1) === 0 || Array.isArray(row.at(-1)) && !row.at(-1).length)) row.pop(); return row; }) };
}
// Rokudan is slow, about one note a second, so Easy keeps what is nearly a second apart (the beat) and Normal what is nearly half a second apart. Its first dan ends on string 5 at 109.3 s, and after the longest silence of the first minutes the second begins on string 10 at 110.6 s.
export const make = () => [song(read('maritsuki'), { id: 'maritsuki', title: 'Maritsuki', quarter: .714, taste: [.2, 5.4] }), song(read('rokudan'), { id: 'rokudan', title: 'Rokudan, first dan', to: 110.5, quarter: .8, taste: [.3, 11.6], apart: [.95, .45] })];
export const text = () => `// Made by tools/make_classics.mjs from pieces/maritsuki.json and pieces/rokudan.json: do not change it here, run the tool again. What the numbers of a note mean is said there; duets.js makes songs of them.\nexport const CLASSICS = [\n${make().map(s => JSON.stringify(s)).join(',\n')},\n];\n`;
if (import.meta.url === `file://${process.argv[1]}`) { writeFileSync(new URL('../classics.js', import.meta.url), text()); for (const s of make()) { const n = l => s.notes.filter(x => x[3] <= l).length; console.log(`${s.id}: ${s.seconds} s, ${n(0)} notes on Easy, ${n(1)} on Normal, ${n(2)} on Every note`); } }

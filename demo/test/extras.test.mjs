// Checks of the tuning phase, the koto looks and the packed files. node test/extras.test.mjs
import { readFileSync, existsSync } from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { SONGS, LEVELS, addSakura, chart } from '../game-core.js'; import { GEOM, lengthFor } from '../koto-model.js'; import { tuning } from '../tuning.js'; import { WOODS, PICTURES } from '../skins.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; }, here = f => new URL('../' + f, import.meta.url);
addSakura(JSON.parse(readFileSync(here('pieces/sakura.json'))));
const pen = new Proxy({}, { get: (o, k) => o[k] ?? (() => {}), set: (o, k, v) => (o[k] = v, true) });
for (const p of SONGS) for (const level in LEVELS) {
  const c = chart(p, level), right = p.tuning.strings.map(m => lengthFor(440 * 2 ** ((m - 69) / 12))), heard = [...right]; let lengths, finished = 0;
  const A = { W: 800, H: 600, look: { s: 1000 }, at: (s, x) => [x * 500, s * 20], stamps: {} };
  const t = tuning({ c, level, right, calm: false, touch: false, say() {}, pluck() {}, done: () => finished++, sound: { later: m => { if (m.type === 'move') heard[m.s] = m.L; } }, stage: { lengths: l => lengths = l, show() {}, burst() {} } });
  const n = t.state.picks.length, off = t.state.picks.map(s => Math.abs(1200 * Math.log2(right[s] / heard[s]))), wide = t.state.picks.every(s => heard[s] >= GEOM.minL && heard[s] <= GEOM.maxL);
  const first = t.state.cents; t.cents(first < 0 ? 10 : -10); const closer = Math.abs(t.state.cents) < Math.abs(first); let ms = performance.now();
  for (let k = 0; k < 4000 && t.state.i < n; k++) { if (!t.state.solved) t.cents(-t.state.cents + (k % 3 - 1)); t.draw(pen, A, ms += 33); }
  t.stop(); const exact = right.every((v, s) => Math.abs(v - heard[s]) < 1e-12 && Math.abs(v - lengths[s]) < 1e-12);
  ok(n >= 3 && off.every(v => v > 20) && wide && closer && t.state.i === n && exact, `${p.title}, ${level}: ${n} strings ${Math.min(...off).toFixed(0)}-${Math.max(...off).toFixed(0)} cents off, all end exactly right`);
}
ok(Object.values(WOODS).every(w => w.rgb.length === 3 && w.swatch) && Object.values(PICTURES).every(p => p.name) && PICTURES.blossom.draw, 'every wood and picture is complete');
for (const f of ['body-mesh', 'body-motion', 'mesh-view']) if (existsSync(here(f + '.bin'))) ok(gunzipSync(readFileSync(here(f + '.bin.gz'))).equals(readFileSync(here(f + '.bin'))), `${f}.bin.gz matches its .bin (else run tools/pack.mjs)`);
console.log(fails ? `${fails} failed` : 'all checks passed'); process.exit(fails ? 1 : 0);

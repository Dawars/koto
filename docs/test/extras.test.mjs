// Checks of the tuning phase, the koto looks and the packed files. node test/extras.test.mjs
import { readFileSync, existsSync } from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { SONGS, LEVELS, addSakura, chart } from '../game-core.js'; import { GEOM, lengthFor } from '../koto-model.js'; import { tuning } from '../tuning.js'; import { WOODS, PICTURES } from '../skins.js'; import { SCALES, scaleOf } from '../scales.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; }, here = f => new URL('../' + f, import.meta.url);
addSakura(JSON.parse(readFileSync(here('pieces/sakura.json'))));
const pen = new Proxy({}, { get: (o, k) => o[k] ?? (() => {}), set: (o, k, v) => (o[k] = v, true) });
for (const p of SONGS) for (const level in LEVELS) {
  const c = chart(p, level), right = p.tuning.strings.map(m => lengthFor(440 * 2 ** ((m - 69) / 12))), heard = [...right]; let lengths, finished = 0;
  const A = { W: 800, H: 600, look: { s: 1000 }, at: (s, x) => [x * 500, s * 20], stamps: {} };
  const t = tuning({ c, level, right, calm: false, touch: false, say() {}, pluck() {}, done: () => finished++, sound: { later: m => { if (m.type === 'move') heard[m.s] = m.L; } }, stage: { lengths: l => lengths = l, show() {}, burst() {} } });
  const n = t.state.first.length, off = t.state.first.map(s => Math.abs(1200 * Math.log2(right[s] / heard[s])));
  // no two bridges that can touch ever stand closer than a bridge is deep, or in the wrong order
  const apart = () => { const L = t.state.L; for (let a = 0; a < 13; a++) for (let b = Math.max(0, a - 2); b < a; b++) { const want = right[a] - right[b], is = (L[a] - L[b]) * Math.sign(want); if (is < Math.min(.017, .9 * Math.abs(want)) - 1e-6) return false; } return L.every(x => x >= GEOM.minL && x <= GEOM.maxL); };
  let good = apart(); const first = t.state.cents; t.cents(first < 0 ? 10 : -10); const closer = Math.abs(t.state.cents) < Math.abs(first); let ms = performance.now(), wild = 0;
  for (let k = 0; k < 9000 && !t.state.over; k++) { if (!t.state.solved) { if (wild < 60) { t.shift((Math.random() - .5) * .25); wild++; } else t.cents(-t.state.cents + (k % 3 - 1)); } good &&= apart(); t.draw(pen, A, ms += 33); }      // first a clumsy player, then a careful one
  const exact = right.every((v, s) => Math.abs(v - heard[s]) < 1e-12 && Math.abs(v - lengths[s]) < 1e-12), over = t.state.over, bumps = t.state.bumps; t.stop();
  ok(n >= 3 && off.every(v => v > 4.9) && good && closer && over && exact, `${p.title}, ${level}: ${n} bridges ${Math.min(...off).toFixed(0)}-${Math.max(...off).toFixed(0)} cents off, ${bumps} bumps by a clumsy player, none through another, all end exactly right`);
}
ok(SONGS.every(p => SCALES[scaleOf(p.id)]) && Object.values(SCALES).every(S => S.songs.length && S.songs.every(id => SONGS.some(p => p.id === id)) && S.about.length < 260), 'every song has a scale, every scale a song and a short text');
ok(Object.values(WOODS).every(w => w.rgb.length === 3 && w.swatch) && Object.values(PICTURES).every(p => p.name) && PICTURES.blossom.draw, 'every wood and picture is complete');
for (const f of ['body-mesh', 'body-motion', 'mesh-view']) if (existsSync(here(f + '.bin'))) ok(gunzipSync(readFileSync(here(f + '.bin.gz'))).equals(readFileSync(here(f + '.bin'))), `${f}.bin.gz matches its .bin (else run tools/pack.mjs)`);
console.log(fails ? `${fails} failed` : 'all checks passed'); process.exit(fails ? 1 : 0);

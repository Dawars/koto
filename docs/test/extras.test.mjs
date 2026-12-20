// Checks of the tuning phase, the koto looks and the packed files. node test/extras.test.mjs
import { readFileSync, existsSync } from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { SONGS, LEVELS, addSakura, chart } from '../game-core.js'; import { GEOM, lengthFor } from '../koto-model.js'; import { tuning } from '../tuning.js'; import { WOODS, PICTURES, seen } from '../skins.js'; import { SCALES, scaleOf } from '../scales.js'; import { bricks } from '../body-inside.js'; import { EN } from '../texts.js';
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
ok(SONGS.every(p => SCALES[scaleOf(p.id)]) && Object.values(SCALES).every(S => S.songs.length && S.songs.every(id => SONGS.some(p => p.id === id))) && Object.keys(SCALES).every(k => EN[`scale.${k}.about`]?.length < 260 && EN[`scale.${k}.name`] === SCALES[k].name), 'every song has a scale, every scale a song and a short text');
ok(Object.values(WOODS).every(w => w.rgb.length === 3 && w.swatch) && Object.values(PICTURES).every(p => p.name) && PICTURES.blossom.draw, 'every wood and picture is complete');
{ const pic = (w, h, f) => Uint8ClampedArray.from({ length: 4 * w * h }, (_, i) => i % 4 < 3 ? 90 : f((i >> 2) % w, Math.floor((i >> 2) / w))), box = seen(pic(20, 10, (x, y) => x >= 5 && x < 15 && y >= 2 && y < 8 ? 255 : 0), 20, 10);
  ok(seen(pic(20, 10, () => 255), 20, 10) === null && box.join() === '0.25,0.2,0.75,0.8' && seen(pic(4, 4, () => 0), 4, 4).join() === '0,0,1,1', 'your own picture: clear parts are noticed, and what can be seen is found'); }
for (const f of ['body-mesh', 'body-motion', 'mesh-view']) if (existsSync(here(f + '.bin'))) ok(gunzipSync(readFileSync(here(f + '.bin.gz'))).equals(readFileSync(here(f + '.bin'))), `${f}.bin.gz matches its .bin (else run tools/pack.mjs)`);
{ // looking inside: real files through the real code, with the page's fetch replaced by the disk
  const was = globalThis.fetch; globalThis.fetch = async u => new Response(readFileSync(here(String(u).split('/').pop()))); const raw = gunzipSync(readFileSync(here('body-motion.bin.gz'))), hl = raw.readUInt32LE(0), n = JSON.parse(raw.subarray(4, 4 + hl)).n, X = Float32Array.from({ length: 3 * n }, (_, i) => raw.readFloatLE(4 + hl + 4 * i) * (i % 3 === 1 ? -1 : 1));
  const B = await bricks(X); globalThis.fetch = was; const count = o => B.faces({ cut: 'whole', air: false, mode: 0, ...o }).length / 48, half = B.faces({ cut: 'half', air: false, mode: 0 }), air = B.faces({ cut: 'lid', air: true, mode: 1 }); let max = 0, most = -1; for (let i = 0; i < air.length; i += 8) max = Math.max(max, Math.abs(air[i + 7])); for (let i = 0; i < half.length; i += 8) most = Math.max(most, half[i + 1]);
  ok(count({}) > 1500 && count({ cut: 'lid' }) !== count({}) && most < .02, `inside view: ${count({})} faces, cut in half leaves one side`); ok(max > .5 && max <= 1, 'the lowest resonance has air pressure inside');
}
{ // the first minute: one slipped bridge, the one that is asked for, with other words
  const c = chart(SONGS[0], 'easy'), right = SONGS[0].tuning.strings.map(m => lengthFor(440 * 2 ** ((m - 69) / 12))), said = []; let done = 0;
  const t = tuning({ c, level: 'easy', right, count: 1, only: [6], words: { start: 'slipped', moved: 'still' }, calm: false, touch: true, say: x => said.push(x), pluck() {}, done: () => done++, sound: { later() {} }, stage: { lengths() {}, show() {}, burst() {} } }), S = t.state;
  ok(S.first.join() === '6' && S.s === 6 && Math.abs(S.cents) >= 25 && said[0] === 'slipped', `first minute: only string 七 stands wrong, by ${Math.abs(S.cents).toFixed(0)} cents`); t.cents(-S.cents * .5); ok(said[1] === 'still' && Math.abs(t.state.cents) < Math.abs(S.cents), 'once the bridge moves, the second hint comes'); t.stop(); }
console.log(fails ? `${fails} failed` : 'all checks passed'); process.exit(fails ? 1 : 0);

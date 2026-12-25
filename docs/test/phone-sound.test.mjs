// How the sound thread of a phone (koto-processor.js with `few`) follows what the phone can do: it starts with the 289 resonances heard most,
// adds more up to all 720 while the phone keeps up. When it does not: first fewer resonances, down to 180, then the page draws less, then the last
// resonances go, and only at the end it changes to stored notes. The phone's speed is played here by the clock the thread reads (Date.now): the work grows as 176 + K.
import { readFileSync } from 'node:fs'; import { tuningLengths } from '../koto-model.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const fs = 48000, block = 128 / fs * 1000, file = readFileSync(new URL('../body-mesh.bin', import.meta.url)), mesh = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength), order = JSON.parse(readFileSync(new URL('../order.json', import.meta.url)));
let Koto, posts = []; globalThis.AudioWorkletProcessor = class { port = { postMessage: m => posts.push(m) }; }; globalThis.registerProcessor = (_, c) => { Koto = c; }; globalThis.sampleRate = fs; globalThis.currentTime = 0;
await import('../koto-processor.js');
const realNow = Date.now;
// a phone whose sound takes `load(K)` of the time it has; plays a note every `every` blocks while `playing`, and returns the thread
function phone({ few = 289, ease = false } = {}) { posts = []; const k = new Koto({ processorOptions: { lengths: tuningLengths('hirajoshi'), body: 'mesh', mesh, order, few } }); if (ease) k.port.onmessage({ data: { type: 'ease', on: true } }); return k; }
function run(k, blocks, load, { playing = true, every = 60 } = {}) {
  const L = new Float32Array(128), R = new Float32Array(128);
  for (let i = 0; i < blocks; i++) {
    if (playing && i % every === 0) k.port.onmessage({ data: { type: 'pluck', s: (i / every) % 13, vel: 0.7 } });
    const cost = load(k.e.K) * block; let calls = 0; Date.now = () => (calls++ ? 1e6 + cost : 1e6);
    k.process([], [[L, R]]); globalThis.currentTime += 128 / fs;
  }
  Date.now = realNow;
}
const ring = (k, load) => { for (let i = 0; i < 40 && !k.e.asleep; i++) run(k, 250, load, { playing: false }); run(k, 2, load, { playing: false }); };      // rests until no string sounds: only then may resonances be added
const per = (at, K) => at / (176 + K);

{ const k = phone(), fast = K => per(.2, 289) * (176 + K); ok(k.e.K === 289, `a phone starts with the 289 resonances heard most (${k.e.K})`);
  run(k, 800, fast); ok(k.e.K === 289, 'while strings sound, none are added'); ring(k, fast); ok(k.e.K === 720, `a phone that keeps up gets all 720 once the strings rest (${k.e.K})`);
  run(k, 1600, fast); ok(k.e.K === 720 && !posts.some(m => m.heavy || m.slow), 'and keeps them while it keeps up'); }
{ const k = phone(), mid = K => per(.3, 289) * (176 + K); run(k, 800, mid); ring(k, mid); const K = k.e.K, then = mid(K);
  ok(K > 289 && K < 720 && then < .5, `a slower one gets as many as fit in less than half its time (${K}, then ${(100 * then).toFixed(0)}%)`); }
// what a slow moment costs, and what a slow phone. An iPhone lost its live 3D koto for a whole visit on 25 December 2026, although its sound needed only 18% of the time a minute later
const heavy = () => posts.filter(m => m.heavy).length, calm = () => posts.filter(m => m.calm).length;
{ const k = phone({ ease: true }), fast = K => per(.15, 289) * (176 + K), slow = K => 3.2 * fast(K); run(k, 800, fast); ring(k, fast); ok(k.e.K === 720, 'a fast iPhone: all 720');
  run(k, 1500, slow); const low = k.e.K; ok(!heavy() && low < 720 && low >= 180, `four seconds three times as slow: fewer resonances for a while (${low}), the 3D koto stays`);
  run(k, 1500, fast); ring(k, fast); ok(!heavy() && k.e.K > 500, `afterwards most of them are back (${k.e.K})`); }
{ const k = phone({ ease: true }), fast = K => per(.15, 289) * (176 + K); run(k, 760, () => 1.3); ok(!heavy() && k.e.K >= 180 && k.e.K < 289, `a slow start, while the browser compiles: fewer resonances (${k.e.K}), nothing else`);
  run(k, 800, fast); ring(k, fast); ok(!heavy() && k.e.K === 720, `and one slow moment is not held against it (${k.e.K})`); run(k, 760, () => .9); run(k, 760, fast); ring(k, fast); ok(k.e.K <= 576, `after a second one it stays below what was too much (${k.e.K})`); }
{ const k = phone({ ease: true }), slow = K => per(.75, 289) * (176 + K); run(k, 3000, slow); ok(!heavy() && k.e.K >= 180 && slow(k.e.K) < .6, `a phone a little too slow keeps the 3D koto with ${k.e.K} resonances`); }
{ const k = phone({ ease: true }), slow = K => per(1.3, 289) * (176 + K); run(k, 760, slow); ok(!heavy() && k.e.K === 180, 'far too slow: first down to 180'); run(k, 760, slow); ok(heavy() === 1 && k.e.K === 180, 'still too slow: then it asks the page to draw less'); run(k, 760, slow); ok(k.e.K < 180 && heavy() === 1, `then the last resonances go (${k.e.K})`);
  const easy = K => per(.2, 289) * (176 + K); run(k, 750 * 16, easy); ok(calm() === 1, 'half a minute with time to spare: the page may draw everything again'); ring(k, easy); run(k, 750 * 20, easy); ok(calm() === 1, 'it says so once'); }
{ const k = phone({ ease: true }), own = () => .3; run(k, 740, own); globalThis.KOTO_BAND = .5 * 750 * block; run(k, 20, own); ok(k.e.K < 289, `the band plays on the same thread and counts too (${k.e.K})`); globalThis.KOTO_BAND = 0; }
{ const k = phone(), hopeless = () => .95; for (let i = 0; i < 12 && !posts.some(m => m.slow); i++) run(k, 800, hopeless);
  ok(k.e.K === 60 && posts.some(m => m.slow), `far too slow even with 60: it says so, and the page plays stored notes (${k.e.K})`); }
{ const k = phone({ few: 180 }); ok(k.e.K === 180, 'started with fewer (battery saver)'); const fast = K => per(.15, 289) * (176 + K); k.port.onmessage({ data: { type: 'few', n: 180 } }); run(k, 800, fast); ring(k, fast);
  ok(k.e.K === 180, `saving battery, it adds none however fast the phone (${k.e.K})`); k.port.onmessage({ data: { type: 'few', n: 0 } }); run(k, 800, fast); ring(k, fast); ok(k.e.K > 600, `without saving, it adds them (${k.e.K})`); }
{ const k = phone(); k.port.onmessage({ data: { type: 'body', body: 'sketch' } }); k.port.onmessage({ data: { type: 'body', body: 'mesh' } }); ok(k.e.K === 289, `back to the 3D body: as many as before, not all at once (${k.e.K})`); }
{ const k = phone({ ease: true }), slow = K => per(.75, 289) * (176 + K); run(k, 800, slow); const late = posts.filter(m => m.uses), n = k.e.K; ok(!late.length || late.every(m => m.why === 'late' && m.uses < 289), 'fewer resonances: it says how many are left, and that the sound was late'); run(k, 1600, slow);
  const all = posts.filter(m => m.uses); ok(all.length > 0 && all.at(-1).uses === k.e.K && all.every(m => m.why === 'late'), `the last one it named is what it uses (${n}, then ${k.e.K})`); ok(!posts.some(m => m.uses && typeof m.uses !== 'number'), 'and it is a number: other messages have other names');
  const b = phone(); b.port.onmessage({ data: { type: 'few', n: 180 } }); ok(posts.some(m => m.uses === 180 && m.why === 'battery'), 'saving battery is named as the reason'); const f = phone(); run(f, 800, () => .1); ring(f, () => .1); ok(posts.some(m => m.uses === 720 && m.why === 'spare'), 'time to spare too'); }
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exitCode = fails ? 1 : 0;

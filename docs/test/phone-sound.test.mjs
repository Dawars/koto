// How the sound thread of a phone (koto-processor.js with `few`) follows what the phone can do: it starts with the 289 resonances heard most,
// adds more up to all 718 while the phone keeps up, first asks the page to draw less when it does not, then drops resonances, and only at the
// end changes to stored notes. The phone's speed is played here by the clock the thread reads (Date.now): the work grows as 176 + K.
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
  run(k, 800, fast); ok(k.e.K === 289, 'while strings sound, none are added'); ring(k, fast); ok(k.e.K === 718, `a phone that keeps up gets all 718 once the strings rest (${k.e.K})`);
  run(k, 1600, fast); ok(k.e.K === 718 && !posts.some(m => m.heavy || m.slow), 'and keeps them while it keeps up'); }
{ const k = phone(), mid = K => per(.3, 289) * (176 + K); run(k, 800, mid); ring(k, mid); const K = k.e.K, then = mid(K);
  ok(K > 289 && K < 718 && then < .5, `a slower one gets as many as fit in less than half its time (${K}, then ${(100 * then).toFixed(0)}%)`); }
{ const k = phone({ ease: true }), slow = K => per(.75, 289) * (176 + K); run(k, 800, slow);
  ok(posts.filter(m => m.heavy).length === 1 && k.e.K === 289, 'too slow: first it asks the page to draw less, and keeps its resonances');
  run(k, 800, slow); ok(k.e.K < 289 && posts.filter(m => m.heavy).length === 1, `still too slow: then it drops the quietest (${k.e.K})`);
  const easy = K => per(.2, 289) * (176 + K); for (let i = 0; i < 3; i++) { run(k, 800, easy); ring(k, easy); }
  ok(k.e.K > 200 && k.e.K <= Math.floor(.8 * 289), `with time to spare again it adds back, but fewer than were too many (${k.e.K})`); }
{ const k = phone(), hopeless = () => .95; for (let i = 0; i < 12 && !posts.some(m => m.slow); i++) run(k, 800, hopeless);
  ok(k.e.K === 60 && posts.some(m => m.slow), `far too slow even with 60: it says so, and the page plays stored notes (${k.e.K})`); }
{ const k = phone({ few: 180 }); ok(k.e.K === 180, 'started with fewer (battery saver)'); const fast = K => per(.15, 289) * (176 + K); k.port.onmessage({ data: { type: 'few', n: 180 } }); run(k, 800, fast); ring(k, fast);
  ok(k.e.K === 180, `saving battery, it adds none however fast the phone (${k.e.K})`); k.port.onmessage({ data: { type: 'few', n: 0 } }); run(k, 800, fast); ring(k, fast); ok(k.e.K > 600, `without saving, it adds them (${k.e.K})`); }
{ const k = phone(); k.port.onmessage({ data: { type: 'body', body: 'sketch' } }); k.port.onmessage({ data: { type: 'body', body: 'mesh' } }); ok(k.e.K === 289, `back to the 3D body: as many as before, not all at once (${k.e.K})`); }
{ const k = phone({ ease: true }), slow = K => per(.75, 289) * (176 + K); run(k, 800, slow); const late = posts.filter(m => m.uses), n = k.e.K; ok(!late.length || late.every(m => m.why === 'late' && m.uses < 289), 'fewer resonances: it says how many are left, and that the sound was late'); run(k, 1600, slow);
  const all = posts.filter(m => m.uses); ok(all.length > 0 && all.at(-1).uses === k.e.K && all.every(m => m.why === 'late'), `the last one it named is what it uses (${n}, then ${k.e.K})`); ok(!posts.some(m => m.uses && typeof m.uses !== 'number'), 'and it is a number: other messages have other names');
  const b = phone(); b.port.onmessage({ data: { type: 'few', n: 180 } }); ok(posts.some(m => m.uses === 180 && m.why === 'battery'), 'saving battery is named as the reason'); const f = phone(); run(f, 800, () => .1); ring(f, () => .1); ok(posts.some(m => m.uses === 718 && m.why === 'spare'), 'time to spare too'); }
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exitCode = fails ? 1 : 0;

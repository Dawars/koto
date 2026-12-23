// The C engine (engine/koto.c in WebAssembly) against the JavaScript one: the same scenes must give the same sound. node test/c-engine.test.mjs
// The two differ only in rounding: the C keeps the same steps in the same order, but its maths functions and sums of floats may round differently.
import { readFileSync } from 'node:fs'; import { KotoEngine } from '../koto-engine.js'; import { WasmKoto } from '../koto-wasm-engine.js'; import { meshBody, placeBody, sketchBody, tuningLengths, DEFAULTS } from '../koto-model.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const fs = 48000, N = 128, file = n => { const b = readFileSync(new URL(`../${n}`, import.meta.url)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
const meshFile = file('body-mesh.bin'), mesh = meshBody(meshFile), order = JSON.parse(readFileSync(new URL('../order.json', import.meta.url))), few = K => ({ ...mesh, modes: order.slice(0, K).map(k => mesh.modes[k]) });
// plays the same scene on both engines: act(e, block) before each block of 128. Gives how far apart they are, against the loudest sample.
function compare(name, seconds, act, opt = {}, tol = 1e-4) {
  const make = E => new E(fs, { body: opt.body ?? mesh, lengths: opt.lengths ?? tuningLengths('hirajoshi') }), a = make(KotoEngine), b = make(WasmKoto), n = Math.round(seconds * fs / N);
  const L1 = new Float32Array(N), R1 = new Float32Array(N), L2 = new Float32Array(N), R2 = new Float32Array(N); let peak = 0, diff = 0, e2 = 0, d2 = 0, ta = 0, tb = 0;
  for (let i = 0; i < n; i++) {
    act(a, i); act(b, i); let t = performance.now(); a.process(L1, R1, N); ta += performance.now() - t; t = performance.now(); b.process(L2, R2, N); tb += performance.now() - t;
    for (let j = 0; j < N; j++) for (const [x, y] of [[L1[j], L2[j]], [R1[j], R2[j]]]) { peak = Math.max(peak, Math.abs(x)); diff = Math.max(diff, Math.abs(x - y)); e2 += x * x; d2 += (x - y) ** 2; }
  }
  const rel = diff / (peak || 1), db = e2 ? 10 * Math.log10(d2 / e2 || 1e-30) : -300, same = rel < tol && a.asleep === b.asleep;
  ok(same && (peak > 0 || opt.quiet), `${name}: ${peak ? `largest gap ${rel.toExponential(1)} of the loudest sample, the difference ${db.toFixed(0)} dB under the sound` : 'silent'}; JS ${(ta / (n * N / fs * 10)).toFixed(1)}%, C ${(tb / (n * N / fs * 10)).toFixed(1)}% of real time`);
  return { a, b };
}
const at = (t, f) => (e, i) => { if (i === Math.round(t * fs / N)) f(e); }, all = (...fs) => (e, i) => fs.forEach(f => f(e, i));
compare('one pluck, the 3D body', 1.5, at(0, e => e.pluck(6, 0.8)));
compare('a string stopped by a fingertip, whole or all but its octave', 1.2, all(at(0, e => e.pluck(4, .75)), at(.1, e => e.pluck(7, .75)), at(.4, e => e.land(4, 1, { time: .3, mute: true })), at(.5, e => e.land(7, 1, { time: .3 }))));
compare('all 13 strings, one after another', 2, (e, i) => { if (i % 20 === 0 && i < 260) e.pluck(i / 20, 0.7); });
compare('the 289 resonances of a phone', 1.5, at(0, e => e.pluck(3, 0.9)), { body: few(289) });
compare('the sketched body', 1.5, at(0, e => e.pluck(9, 0.8)), { body: sketchBody() });
compare('push and pull while it rings', 2, all(at(0, e => e.pluck(5, 0.8)), at(0.3, e => e.press(5, 2, 0.1)), at(0.9, e => e.press(5, -1, 0.05)), at(1.4, e => e.press(5, 0))));
compare('a harmonic and a stopped string', 2, all(at(0, e => e.pluck(8, 0.75, { touch: 0.5 })), at(0.8, e => e.pluck(2, 0.8)), at(1.2, e => e.still(2))));
compare('tremolo strokes and a soft finger', 2, (e, i) => { if (i % 9 === 0 && i < 300) e.pluck(7, 0.6, i % 18 ? { contact: 23, grip: 0.5, rattle: 0.1, times: { pluckPos: 1.26, release: 1.08 } } : { pluckPos: 0.045, times: { pluckForce: 0.58, release: 1.83, scrape: 0.36 } }); });
compare('a scrape along a string, and a steady one', 2, all(at(0, e => e.rub(4, 1, { time: 0.3, from: 0.03, to: 0.3 })), at(1, e => e.rub(9, 0.8, { time: 0.2, from: 0.05, to: 0.2, speed: 0.5 }))));
compare('a bridge slides while the string rings', 2, all(at(0, e => e.pluck(6, 0.8)), at(0.2, e => e.moveBridge(6, 0.6)), at(1, e => e.moveBridge(6, 0.4))));
compare('a bridge falls and is put back', 3, all(at(0, e => e.pluck(4, 0.8)), at(0.3, e => e.fall(4, 0.7)), at(2, e => e.stand(4))));
compare('a pick falls on a string and on the wood', 1.5, all(at(0, e => e.hit(3, 0.8)), at(0.4, e => e.hit(13, 1)), at(0.6, e => e.hit(10, 0.4, { at: 0.1 }))));
compare('a left finger lands, stays and lifts', 2, all(at(0, e => e.land(5)), at(0.5, e => e.pluck(5, 0.75, { touch: 0.5 })), at(1, e => e.lift(5)), at(1.2, e => e.land(9, 0.4, { time: 0.3 }))));
compare('other settings: ivory bridges, a softer body', 2, all(at(0, e => e.set({ ji: 'ivory', mobility: 0.5, tanDelta: 0.01 })), at(0.1, e => e.pluck(6, 0.8)), at(1, e => e.set({ path: 'one' })), at(1.1, e => e.pluck(7, 0.8))));
compare('only the string', 1, all(at(0, e => e.set({ path: 'string' })), at(0.05, e => e.pluck(6, 0.8))));
compare('fewer resonances while it plays', 2, all(at(0, e => e.pluck(6, 0.8)), at(0.5, e => e.shrink(400)), at(1, e => e.shrink(180))));
compare('on a stand', 1.5, all(at(0, e => e.useBody(placeBody(mesh, file('body-stand.bin')))), at(0.01, e => e.pluck(6, 0.8))));
{ const { a, b } = compare('a finger rests while another string rings', 3, all(at(0, e => e.land(4)), at(0.1, e => e.pluck(8, 0.5)))); ok(a.asleep === b.asleep && a.tipped === b.tipped && a.tipped === 1 && !!a.tips[4] && !!b.tips[4], 'the resting finger is still there in both'); }
{ const { a, b } = compare('a quiet koto', 0.3, () => {}, { quiet: true }, 1); ok(a.asleep && b.asleep, 'nothing played: both stay asleep'); }
// the pictures of the 3D view
{ const make = E => new E(fs, { body: few(289) }), a = make(KotoEngine), b = make(WasmKoto), L = new Float32Array(N), R = new Float32Array(N); for (const e of [a, b]) { e.pluck(6, 0.8); for (let i = 0; i < 20; i++) e.process(L, R, N); }
  const at = Int32Array.from({ length: 289 }, (_, j) => order[j]), burst = e => { e.burst = { a: new Float32Array(e.lookSize(718)), n: 0, K: 718, at }; for (let i = 0; i < 8; i++) e.process(L, R, N); const q = e.burst; e.burst = null; const o = e.lookStrings(q.a, 256 * 718); return [q.a, q.n, o]; };
  const [x, n1, o1] = burst(a), [y, n2, o2] = burst(b); let d = 0, m = 0; for (let i = 0; i < x.length; i++) { d = Math.max(d, Math.abs(x[i] - y[i])); m = Math.max(m, Math.abs(x[i])); }
  ok(n1 === n2 && o1 === o2 && d / m < 1e-3, `the 3D view gets the same numbers (${n1} of the burst, ${o1 - 256 * 718} of the strings; largest gap ${(d / m).toExponential(1)})`); }
{ const a = new KotoEngine(fs, { body: mesh }), b = new WasmKoto(fs, { body: mesh }); a.pluck(6); b.pluck(6); const L = new Float32Array(N), R = new Float32Array(N); for (let i = 0; i < 40; i++) { a.process(L, R, N); b.process(L, R, N); }
  ok(Math.abs(a.stringEnergy() / b.stringEnergy() - 1) < 1e-3 && Math.abs(a.pitch(6) - b.pitch(6)) < 1e-9 && a.K === b.K && Object.keys(DEFAULTS).every(k => a.p[k] === b.p[k]), 'energy, pitch and settings agree'); }
// The native build, as the iPhone runs it (arm64 with its own vector unit and maths library), against the WebAssembly one. Needs Apple's clang.
{ const { execFileSync } = await import('node:child_process'), { tmpdir } = await import('node:os'), { join } = await import('node:path'), bin = join(tmpdir(), `koto-play-${process.pid}`), eng = n => new URL(`../engine/${n}`, import.meta.url).pathname;
  let built = true; try { execFileSync('xcrun', ['clang', '-O3', '-ffp-contract=off', '-Wall', '-Werror', '-o', bin, eng('play.c'), eng('koto.c')], { stdio: 'pipe' }); } catch { built = false; }
  if (!built) console.log('skip native build: no clang here');
  else for (const [name, scene] of [
    ['all 718 resonances: pluck, push, slide, fall and stand', 'body mesh 718\npluck 6 0.8\nrun 40\npress 6 2 0.1\nrun 60\nmove 3 0.5\npluck 3 0.7\nrun 50\nfall 9 0.6\nrun 80\nstand 9\nrun 120'],
    ['289 resonances: pick, finger, scrape, harmonic', 'body mesh 289\nhit 4 0.8\nrun 20\nhit 13 1\nland 5\nrun 40\npluck 5 0.75\nrun 40\nlift 5\nrub 8 0.9 0.2 0.03 0.25 0\nrun 100\nstill 8\nrun 40'],
    ['on a stand, then a desk, 289 resonances', `body mesh 289\npluck 6 0.8\nrun 30\nplace ${eng('../body-stand.bin')}\npluck 6 0.8\nrun 60\nplace ${eng('../body-desk.bin')}\npluck 3 0.8\nrun 60`],
    ['the sketched body, other settings', 'body sketch\nset 0.5 1 1\npluck 7 0.8 0.03\nrun 120\nset 0.681 0 0\npluck 2 0.8\nrun 100'],
  ]) {
    const raw = execFileSync(bin, [eng('../body-mesh.bin'), eng('../order.json')], { input: scene, maxBuffer: 1 << 28 }), c = new Float32Array(raw.buffer, raw.byteOffset, raw.byteLength / 4);
    let e = null, K0 = 718, o = 0, peak = 0, diff = 0; const L = new Float32Array(N), R = new Float32Array(N);
    for (const line of scene.split('\n')) { const [cmd, ...a] = line.split(' '), v = a.map(Number);
      if (cmd === 'body') { const body = a[0] === 'sketch' ? sketchBody() : v[1] < 718 ? few(v[1]) : mesh; e = new WasmKoto(fs, { body }); K0 = v[1]; }
      else if (cmd === 'place') { const b = placeBody(mesh, file(a[0].replace(/.*\/docs\//, ''))); e.useBody(K0 < 718 ? { ...b, modes: order.slice(0, K0).map(k => b.modes[k]) } : b); }
      else if (cmd === 'run') for (let i = 0; i < v[0]; i++) { e.process(L, R, N); for (let j = 0; j < N; j++) for (const [x, y] of [[L[j], c[o++]], [R[j], c[o++]]]) { peak = Math.max(peak, Math.abs(x)); diff = Math.max(diff, Math.abs(x - y)); } }
      else if (cmd === 'pluck') e.pluck(v[0], v[1], v.length > 2 ? { pluckPos: v[2] } : {}); else if (cmd === 'press') e.press(v[0], v[1], v[2]); else if (cmd === 'move') e.moveBridge(v[0], v[1]);
      else if (cmd === 'fall') e.fall(v[0], v[1]); else if (cmd === 'stand') e.stand(v[0]); else if (cmd === 'hit') e.hit(v[0], v[1]); else if (cmd === 'land') e.land(v[0]); else if (cmd === 'lift') e.lift(v[0]); else if (cmd === 'still') e.still(v[0]);
      else if (cmd === 'rub') e.rub(v[0], v[1], { time: v[2], from: v[3], to: v[4], speed: v[5] }); else if (cmd === 'set') e.set({ mobility: v[0], ji: v[1] ? 'ivory' : 'plastic', path: ['string', 'one', 'two'][v[2]] });
    }
    ok(o === c.length && peak > 0 && diff / peak < 1e-5, `native build: ${name}: largest gap ${(diff / peak).toExponential(1)} of the loudest sample`);
  }
  try { (await import('node:fs')).rmSync(bin); } catch { /* not built */ } }
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exitCode = fails ? 1 : 0;

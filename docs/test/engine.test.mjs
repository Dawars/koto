// Physics checks for the koto engine. Run: npm test
import { readFileSync } from 'node:fs';
import { KotoEngine as Engine } from '../koto-engine.js';
import { NS, TUNINGS, D4, lossFilter, lengthFor, inharmonicity, jiBody, meshBody, sketchBody } from '../koto-model.js'; import { JI } from '../ji.js';
const file = readFileSync(new URL('../body-mesh.bin', import.meta.url)), bodies = { mesh: meshBody(file.buffer.slice(file.byteOffset, file.byteOffset + file.length)), sketch: sketchBody() };
let current = 'mesh'; class KotoEngine extends Engine { constructor(fs, o = {}) { super(fs, { body: bodies[current], ...o }); } }
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const render = (e, secs, each) => { const N = Math.round(secs * e.fs / 128), o = new Float64Array(N * 128), L = new Float32Array(128), R = new Float32Array(128); for (let b = 0; b < N; b++) { each?.(b, b * 128 / e.fs); e.process(L, R, 128); o.set(L, b * 128); } return o; };
const amp = (x, fs, f, t, T = 0.1) => { const a = Math.round(t * fs), n = Math.round(T * fs); let c = 0, s = 0, W = 0; for (let i = 0; i < n; i++) { const w = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n), v = x[a + i] * w; c += v * Math.cos(2 * Math.PI * f * i / fs); s += v * Math.sin(2 * Math.PI * f * i / fs); W += w; } return 2 * Math.hypot(c, s) / W; };
const pitchOf = (x, fs, f0, t = 0.3, T = 1) => { let b = 0, bf = 0; for (let c = -60; c <= 60; c += 1) { const f = f0 * 2 ** (c / 1200), a = amp(x, fs, f, t, T); if (a > b) { b = a; bf = c; } } return bf; };
const dB = v => 20 * Math.log10(v);
const want = TUNINGS.hirajoshi.steps.map(s => D4 * 2 ** (s / 12));

const partial = (f, n) => n * f * Math.sqrt((1 + inharmonicity(lengthFor(f)) * n * n) / (1 + inharmonicity(lengthFor(f))));
// The simple body: tones of a whole koto, not of Ando's loose back and top plates (132, 181, 211, 365, 405, 451 Hz), and near the 3-D koto where the shape is known
{ const known = bodies.sketch.modes.filter(m => m.known), at = f => known.find(m => Math.abs(m.f - f) < 1), near = f => Math.min(...bodies.mesh.modes.map(m => Math.abs(m.f / f - 1)));
  ok(known.length === 15 && bodies.sketch.modes.length === 64 && [132, 181, 211, 365, 405, 451].every(f => !at(f)), 'the simple body has no tones of loose plates');
  ok(at(100).m === 2 && at(100).n === 0 && at(184).m === 1 && at(184).n === 1 && near(100) < .03 && near(184) < .07, `bending and twisting: 3-D koto ${(near(100) * 100).toFixed(0)} % and ${(near(184) * 100).toFixed(0)} % off the published koto`); }
for (current of ['sketch', 'mesh']) {
console.log(`\n===== ${current} body =====`);
for (const fs of [44100, 48000]) {
  const worst = {};
  for (const path of ['string', 'one', 'two']) { const c = want.map((f, s) => { const e = new KotoEngine(fs); e.set({ path }); e.pluck(s); return pitchOf(render(e, 1.4), fs, f); }); worst[path] = c; }
  ok(worst.string.every(c => Math.abs(c) <= 2), `${fs} Hz: rigid strings in tune, cents off: ${worst.string}`);
  ok(worst.two.every(c => Math.abs(c) <= 15), `${fs} Hz: with body, cents off: ${worst.two}`);
}
const fs = 48000;
{ // stiffness: partials against f_n = n f0 sqrt(1 + B n^2)
  const r = [0, 6, 12].map(s => [3, 5, 8, 12].map(n => { const e = new KotoEngine(fs); e.set({ path: 'string', tanDelta: 0.005 }); e.pluck(s); const f = partial(want[s], n); return f > 5000 ? 0 : pitchOf(render(e, 0.6), fs, f, 0.05, 0.4); }));
  ok(r.flat().every(c => Math.abs(c) <= 6), `stiff-string partials 3, 5, 8, 12 of strings 1, 7, 13, cents from theory: ${JSON.stringify(r)}`);
}
{ // loss filter against the target decay
  const r = want.map(f => { const l = lossFilter(f, 0.0095, fs, 0.0006); return [3, 6, 9].map(n => +(Math.log(l.mag(n * f)) / Math.log(l.target(n * f))).toFixed(2)); });
  console.log('loss filter / wanted loss at partials 3, 6, 9, strings 2, 7, 13:', JSON.stringify([r[1], r[6], r[12]]));
}
{ const e = new KotoEngine(fs); for (const s of [1, 6, 10]) e.pluck(s); render(e, 0.05); let prev = e.stringEnergy(), up = 0; const E0 = prev; for (let i = 0; i < 400; i++) { render(e, 0.01); const x = e.stringEnergy(); if (x > prev * (1 + 1e-9)) up++; prev = x; }
  console.log('string energy J', E0.toExponential(2), '->', prev.toExponential(2), 'rises', up); ok(prev < E0 * 0.05, 'energy dies away'); }
{ // the real bridge: published weight 25 g, small one 17 g; most of it moves up-down, less when rocking; softer wood gives more
  const a = jiBody(5), b = jiBody(1), c = jiBody(5, { footStiff: 1e6 }), v = jiBody(5, { ji: 'ivory' }); ok(JI.mass.plastic.normal === 25 && JI.mass.plastic.small === 17, 'bridge weights');
  ok(a.up.m > .015 && a.up.m < .025 && a.side.m < .6 * a.up.m && b.up.m < a.up.m && c.up.k < a.up.k && v.up.m > 1.15 * a.up.m, `bridge: ${(a.up.m * 1e3).toFixed(1)} g up-down, ${(a.side.m * 1e3).toFixed(1)} g sideways, bounce ${(Math.sqrt(a.up.k / a.up.m) / 6.283).toFixed(0)} Hz, rock ${(Math.sqrt(a.side.k / a.side.m) / 6.283).toFixed(0)} Hz`); }
{ // abuse: fast random plucks, bridge moves, presses, extreme settings
  const e = new KotoEngine(fs); e.set({ mobility: 8, bodyQ: 3, tanDelta: 0.005 }); let seed = 1; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const x = render(e, 10, b => { if (b % 8 === 0) { const s = Math.floor(r() * NS); e.pluck(s, r()); e.moveBridge(s, 0.1 + 1.3 * r()); e.press(s, 5 * r() - 2); } });
  const tail = render(e, 20); ok(x.every(Number.isFinite) && tail.every(Number.isFinite), `survives abuse, peak ${Math.max(...x.slice(0, 1e5).map(Math.abs)).toFixed(2)}, 20 s later ${Math.max(...tail.slice(-48000).map(Math.abs)).toExponential(1)}`);
}
{ const c = [1, 2, -1].map(b => { const e = new KotoEngine(fs); e.pluck(6); render(e, 0.2); e.press(6, b); render(e, 0.3); return pitchOf(render(e, 1.2), fs, want[6] * 2 ** (b / 12), 0.05); }); ok(c.every(v => Math.abs(v) <= 12), `left-hand press +1, +2, -1 semitones, cents off: ${c}`); }
{ // harmonics: the octave stays, the fundamental goes, and the touch never adds energy
  const r = want.map((f, s) => { const go = opt => { const e = new KotoEngine(fs); e.pluck(s, 0.8, opt); return render(e, 1.2); }, h = go({ touch: 0.5 }), n = go({}), rel = k => dB(amp(h, fs, partial(f, k), 0.25) / amp(n, fs, partial(f, k), 0.25)); return { odd: Math.round(rel(1)), even: Math.round(rel(2)), gap: Math.round(dB(amp(h, fs, partial(f, 2), 0.25) / amp(h, fs, f, 0.25))), cents: pitchOf(h, fs, partial(f, 2), 0.15, 0.8) }; });
  console.log('harmonic, per string: fundamental vs normal pluck, dB', r.map(q => q.odd).join(' '), '| octave vs normal pluck, dB', r.map(q => q.even).join(' ')); ok(r.every(q => q.odd < -25 && q.even > -6), 'harmonics keep the octave and lose the fundamental'); ok(r.every(q => q.gap > 10 && Math.abs(q.cents) <= 12), `harmonics sound an octave up: lead over fundamental dB ${r.map(q => q.gap).join(' ')}, cents off ${r.map(q => q.cents).join(' ')}`);
}
{ const e = new KotoEngine(fs); e.pluck(6); render(e, 0.3); e.press(6, -1, 0.06); render(e, 0.35); const lo = pitchOf(render(e, 0.4), fs, want[6] * 2 ** (-1 / 12), 0.0, 0.35); e.press(6, 0, 0.06); render(e, 0.35); const back = pitchOf(render(e, 0.5), fs, want[6], 0.0, 0.45); ok(Math.abs(lo) <= 12 && Math.abs(back) <= 12, `pull and let go (hiki-iro): cents off when pulled ${lo}, after ${back}`); }
{ const e = new KotoEngine(fs); e.pluck(6); render(e, 0.2); const x2 = e.L[6] * 2 ** (-2 / 12); e.moveBridge(6, x2); render(e, 0.3); ok(Math.abs(pitchOf(render(e, 1.2), fs, want[6] * 2 ** (2 / 12), 0.05)) <= 12, 'bridge moved while ringing changes pitch'); }
for (const path of ['string', 'one', 'two']) for (const s of [6]) {
  const e = new KotoEngine(fs); e.set({ path }); e.pluck(s); const x = render(e, 2.5), f = want[s];
  console.log(path.padEnd(6), 'string', s + 1, 'peak', Math.max(...x.map(Math.abs)).toFixed(3), '| partial: level dB at 0.1 s, decay dB/s 0.1-0.5 s:', [1, 2, 3, 4, 5, 7, 9].map(n => `${n}: ${dB(amp(x, fs, partial(f, n), 0.1)).toFixed(0)}, ${((dB(amp(x, fs, partial(f, n), 0.1)) - dB(amp(x, fs, partial(f, n), 0.5))) / 0.4).toFixed(0)}`).join(' | '));
}
{ const pk = want.map((_, s) => { const e = new KotoEngine(fs); e.pluck(s); return +Math.max(...render(e, 0.6).map(Math.abs)).toFixed(2); }); console.log('peak per string', pk.join(' '));
  const e = new KotoEngine(fs); for (let s = 0; s < NS; s++) e.pluck(s); console.log('all 13 at once, peak', Math.max(...render(e, 1).map(Math.abs)).toFixed(2)); }
{ const e = new KotoEngine(fs); let b = 9; for (let i = 0; i < 4; i++) { e.pluck(i); const t = performance.now(); render(e, 1); b = Math.min(b, (performance.now() - t) / 1000); } console.log(`${e.K} body modes: ${(b * 100).toFixed(0)}% of real time`); ok(b < 0.6, 'fast enough for live use'); }
{ const e = new KotoEngine(fs); for (let i = 0; i < 4; i++) e.pluck(i); const t = performance.now(); render(e, 1, b => e.moveBridge(6, 0.45 + 0.0005 * b)); console.log(`while dragging a bridge: ${((performance.now() - t) / 10).toFixed(0)}% of real time`); }
{ // long tones: on 99 recorded ones the lowest partial falls by 9-11 dB/s once the first half second is over (README, "How long tones ring")
  const r = [1, 2, 3, 4, 5, 6].map(s => { const e = new KotoEngine(fs); e.pluck(s); const x = render(e, 2.8), f = partial(want[s], 1); return (dB(amp(x, fs, f, .6)) - dB(amp(x, fs, f, 2.6))) / 2; }), mean = r.reduce((a, v) => a + v, 0) / 6; ok(mean > 8 && mean < 13, `long tones ring out: ${r.map(v => v.toFixed(0)).join(' ')} dB/s from 0.6 to 2.6 s, ${mean.toFixed(1)} on average`); }
{ const e = new KotoEngine(fs); e.pluck(6); render(e, 40); ok(e.asleep, 'goes to sleep when silent'); }
{ // a hand on one string: its own waves are gone at once, the others ring on, and it can be plucked again
  const own = (e, s) => { let a = 0; const B = e.buf[s], n = Math.round(e.per[s]); for (let i = 1; i <= n; i++) a += B[(e.w - i) & (B.length - 1)] ** 2; return a / n; }, gone = [], kept = []; for (let s = 0; s < NS; s++) { const run = stop => { const e = new KotoEngine(fs); e.pluck(s); e.pluck((s + 6) % NS); render(e, .4); if (stop) e.still(s); render(e, .12); return e; }, a = run(false), b = run(true); gone.push(dB(own(b, s) / own(a, s)) / 2); kept.push(dB(own(b, (s + 6) % NS) / own(a, (s + 6) % NS)) / 2); if (s === 4) { b.pluck(s); render(b, .1); const again = new KotoEngine(fs); again.pluck(s); render(again, .1); ok(Math.abs(dB(own(b, s) / own(again, s)) / 2) < 2, 'a stopped string can be plucked again'); } }
  ok(Math.max(...gone) < -8 && kept.every(v => Math.abs(v) < 2.5), `a hand stops one string: ${gone.map(v => v.toFixed(0)).join(' ')} dB after 0.12 s, the others change by at most ${Math.max(...kept.map(Math.abs)).toFixed(1)} dB`); }
}
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exit(fails ? 1 : 0);

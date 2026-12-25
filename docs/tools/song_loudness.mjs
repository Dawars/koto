// How loud every song is, played as in the game: both kotos and the band, with the same strengths, seats and volumes, without the room. node tools/song_loudness.mjs [song ...]     all songs: about two minutes; it then prints the list for ../dynamics.js (EVEN). level=easy: alone in the game, on that level. even: as they are heard, with EVEN counted in.
// For each song: the loudness of the whole (LUFS, ITU-R BS.1770), its loudest three seconds, and the highest peak before the limiter (koto-processor.js, sound.js), which begins to bend the sound at .7.
import { readFileSync } from 'node:fs'; import { cpus } from 'node:os'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url'; globalThis.location ??= { hostname: '', search: '' };
const FS = 24000, B = 128, file = f => { const b = readFileSync(new URL(`../${f}`, import.meta.url)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
// The filter for loudness, made for any sample rate (the numbers of the norm are for 48000 a second only).
function weighting(fs) {
  const f1 = 1681.974450955533, G = 3.999843853973347, Q1 = .7071752369554196, K = Math.tan(Math.PI * f1 / fs), Vh = 10 ** (G / 20), Vb = Vh ** .4996667741545416, a0 = 1 + K / Q1 + K * K, f2 = 38.13547087602444, Q2 = .5003270373238773, k = Math.tan(Math.PI * f2 / fs), c0 = 1 + k / Q2 + k * k;
  const two = (b0, b1, b2, a1, a2) => { let x1 = 0, x2 = 0, y1 = 0, y2 = 0; return x => { const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y; return y; }; };
  const shelf = two((Vh + Vb * K / Q1 + K * K) / a0, 2 * (K * K - Vh) / a0, (Vh - Vb * K / Q1 + K * K) / a0, 2 * (K * K - 1) / a0, (1 - K / Q1 + K * K) / a0), high = two(1, -2, 1, 2 * (k * k - 1) / c0, (1 - k / Q2 + k * k) / c0); return x => high(shelf(x));
}
const dB = v => 10 * Math.log10(v + 1e-15) - .691;
export function loudness(L, R, fs) {
  const step = Math.round(fs / 10), sums = []; { const l = weighting(fs), r = weighting(fs); for (let i = 0; i + step <= L.length; i += step) { let s = 0; for (let j = i; j < i + step; j++) s += l(L[j]) ** 2 + r(R[j]) ** 2; sums.push(s / step); } }
  const over = n => { const a = []; for (let i = 0; i + n <= sums.length; i++) { let s = 0; for (let j = 0; j < n; j++) s += sums[i + j]; a.push(s / n); } return a; }, mean = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length), blocks = over(4).filter(v => dB(v) > -70), gate = dB(mean(blocks)) - 10; return { whole: dB(mean(blocks.filter(v => dB(v) > gate))), most: dB(Math.max(0, ...over(30))) };
}
// parts: [{ kind, tuning, pan, gain, ev }], as scores/band.mjs has them.
async function play(parts, seconds) {
  const { KINDS, DO } = await import('../band-processor.js'), { WasmKoto } = await import('../koto-wasm-engine.js'), { meshBody, GEOM, DEFAULTS, lengthFor } = await import('../koto-model.js'), order = JSON.parse(readFileSync(new URL('../order.json', import.meta.url))), full = meshBody(file('body-mesh.bin')), body = { ...full, modes: order.slice(0, 289).map(k => full.modes[k]) }, files = { bass: file('body-bass.bin') };
  const N = Math.ceil((seconds + 2) * FS / B) * B, SL = new Float64Array(N), SR = new Float64Array(N), l = new Float32Array(B), r = new Float32Array(B), soft = x => { const a = Math.abs(x); return a < .7 ? x : Math.sign(x) * (.7 + .28 * Math.tanh((a - .7) / .28)); }; let alone = 0, hard = 0;
  for (const [i, q] of parts.entries()) {
    let e; if (q.kind === 'koto') { e = new WasmKoto(FS, { body, lengths: q.tuning.strings.map(m => Math.min(GEOM.maxL, Math.max(GEOM.minL, lengthFor(440 * 2 ** ((m - 69) / 12))))) }); e.set({ ...DEFAULTS }); } else e = KINDS[q.kind](FS, q, files, 80, i);
    const ev = q.ev.sort((a, b) => a.t - b.t), a = (q.pan + 1) * Math.PI / 4, gl = Math.cos(a) * Math.SQRT2, gr = Math.sin(a) * Math.SQRT2; let k = 0;
    for (let o = 0; o < N; o += B) { while (k < ev.length && ev[k].t <= o / FS) { const m = ev[k++]; DO[m.type]?.(e, m); } if (q.kind === 'shakuhachi') { e.process(l, B); r.set(l); } else e.process(l, r, B); for (let j = 0; j < B; j++) { let x = l[j] * q.gain, y = r[j] * q.gain; if (q.kind === 'koto') { alone = Math.max(alone, Math.abs(x), Math.abs(y)); x = soft(x); y = soft(y); } const m = (x + y) / 2, d = (x - y) / 2; SL[o + j] += gl * m + d; SR[o + j] += gr * m - d; } }
  }
  let peak = 0; for (let i = 0; i < N; i++) { const v = Math.max(Math.abs(SL[i]), Math.abs(SR[i])); peak = Math.max(peak, v); if (v > .7) hard++; } return { ...loudness(SL, SR, FS), alone, peak, hard: hard / N };
}
const QUIET = .8, PAN = .35;
export async function measure(id, level = '', even = false) {
  globalThis.document ??= { documentElement: { lang: 'en' } }; const G = await import('../game-core.js'); if (!G.SONGS.some(p => p.id === 'sakura')) G.addSakura(JSON.parse(readFileSync(new URL('../pieces/sakura.json', import.meta.url)))); await import('../duets.js'); await import('../shows.js'); const C = await import('../together-core.js'), { noteEvents } = await import('../note-events.js'), { events } = await import('../band-score.js'), { seated } = await import('../band.js'), { shade, evenOf } = await import('../dynamics.js');
  const p = C.songOf(id), at = t => t, up = even ? evenOf(id, !!level && !!p.second) : 1, koto = (notes, strings, pan, gain = 1) => ({ kind: 'koto', tuning: { strings }, pan, gain: gain * up, ev: notes.flatMap(n => noteEvents(n, at)) }), band = (p.band ?? []).map(seated).map(b => ({ ...b, gain: b.gain * QUIET * up, ev: events(b.kind, b.notes, at) }));
  if (level) { const c = shade(G.chart(p, level)); return play([koto([...c.auto, ...c.blossoms.flatMap(b => b.notes)], c.tuning.strings, c.second ? -PAN : 0), ...c.second ? [koto(c.second.notes, c.second.tuning.strings, PAN, QUIET)] : [], ...band], p.seconds); }      // alone in the game, on that level
  return play([...(p.second ? [0, 1] : [null]).map(part => koto(C.allNotes(id, part).notes, C.allNotes(id, part).strings, part === null ? 0 : part ? PAN : -PAN)), ...band], p.seconds);      // on the big screen, all of it
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), even = args.includes('even'), show = (id, level, m) => `${id.padEnd(18)} ${(level || 'big screen').padEnd(10)} whole ${m.whole.toFixed(1)}  loudest 3 s ${m.most.toFixed(1)}  peak of a koto ${m.alone.toFixed(2)}, of all ${m.peak.toFixed(2)}  above .7: ${(100 * m.hard).toFixed(2)}%`;
  if (args[0] === '--one') console.log(show(args[1], args[2], await measure(args[1], args[2], even)));
  else {
    globalThis.document = { documentElement: { lang: 'en' } }; const G = await import('../game-core.js'), { TARGET } = await import('../dynamics.js'); G.addSakura(JSON.parse(readFileSync(new URL('../pieces/sakura.json', import.meta.url)))); await import('../duets.js'); await import('../shows.js'); const how = args.filter(a => a.startsWith('level=')).map(a => a.slice(6)), some = args.filter(a => !a.includes('=') && a !== 'even'), ids = some.length ? some : [...G.CREW, ...G.SONGS].filter(p => !p.draft && !p.own).map(p => p.id), jobs = ids.flatMap(id => (how.length ? how : ['']).map(l => [id, l])), found = {};
    await Promise.all(Array.from({ length: Math.max(1, Math.min(6, cpus().length - 3)) }, async () => { for (let j; (j = jobs.shift());) await new Promise(done => { let out = ''; const c = spawn(process.execPath, [fileURLToPath(import.meta.url), '--one', ...j, ...even ? ['even'] : []], { stdio: ['ignore', 'pipe', 'inherit'] }); c.stdout.on('data', d => { out += d; }); c.on('close', () => { process.stdout.write(out); const m = /whole (-?[\d.]+)/.exec(out); if (m && !j[1]) found[j[0]] = +m[1]; done(); }); }); }));
    if (!some.length && !even && !how.length) console.log(`EVEN = { ${Object.keys(found).sort().map(id => `${/^\w+$/.test(id) ? id : `'${id}'`}: ${Math.round(2 * (TARGET - found[id])) / 2}`).join(', ')} };`);
  }
}

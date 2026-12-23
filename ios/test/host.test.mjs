// The app's sound thread (ios/Koto/host.c, built for this Mac) against what the page does with the same engine: koto-processor.js
// (volume, limit, notes on time) and the graph of sound.js (trim, room, soft limit of the output). node ios/test/host.test.mjs (needs Xcode)
import { execFileSync, spawnSync } from 'node:child_process'; import { readFileSync, writeFileSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { WasmKoto } from '../../docs/koto-wasm-engine.js'; import { meshBody, tuningLengths } from '../../docs/koto-model.js'; import { smallRoom } from '../../docs/sound.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const here = n => new URL(n, import.meta.url).pathname, docs = n => here(`../../docs/${n}`), bin = join(tmpdir(), `koto-host-${process.pid}`), roomFile = join(tmpdir(), `koto-room-${process.pid}.f32`);
execFileSync('xcrun', ['clang', '-O2', '-Wall', '-Wextra', '-Werror', '-ffp-contract=off', '-DKOTO_HOST_NO_AUDIO', `-I${here('../Koto')}`, `-I${docs('engine')}`, '-o', bin, here('host-test.c'), here('../Koto/host.c'), docs('engine/koto.c'), '-framework', 'Accelerate']);
const host = input => execFileSync(bin, [docs('body-mesh.bin'), docs('order.json')], { input, maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'pipe'] });
for (const [taps, blocks] of [[1000, 20], [24000, 300], [100, 3]]) { const e = +host(`conv ${taps} ${blocks}\n`).toString(); ok(e < 1e-5, `the room's convolution, ${taps} taps: ${e.toExponential(1)} from the exact sum`); }

// the page: the same koto, the same notes, then the graph of sound.js sample by sample
const fs = 48000, file = readFileSync(docs('body-mesh.bin')), mesh = meshBody(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength)), order = JSON.parse(readFileSync(docs('order.json')));
const fake = { sampleRate: fs, createBuffer: (ch, n) => { const d = Array.from({ length: ch }, () => new Float32Array(n)); return { getChannelData: c => d[c] }; } }, room = smallRoom(fake), irL = room.getChannelData(0), irR = room.getChannelData(1);
writeFileSync(roomFile, Buffer.concat([Buffer.from(irL.buffer), Buffer.from(irR.buffer)]));
const soft = x => { const a = Math.abs(x); return a < 0.7 ? x : Math.sign(x) * (0.7 + 0.28 * Math.tanh((a - 0.7) / 0.28)); };
// a StereoPannerNode on two channels, as the Web Audio standard has it
const panned = (l, r, p) => { const x = p <= 0 ? p + 1 : p, gl = Math.cos(x * Math.PI / 2), gr = Math.sin(x * Math.PI / 2); return p === 0 ? [l, r] : p < 0 ? [l + r * gl, r * gr] : [l * gl, r + l * gr]; };
function page(K, blocks, events, { wet = 0.55, trim = 1, volume = 1, second = 0, pan = 0, pan2 = 0, volume2 = 1 }) {
  const make = K => new WasmKoto(fs, { body: { ...mesh, modes: order.slice(0, K).map(k => mesh.modes[k]) }, lengths: tuningLengths('hirajoshi') });
  const kotos = [{ e: make(K), volume, pan, queue: [] }, ...second ? [{ e: make(second), volume: volume2, pan: pan2, queue: [] }] : []], L = new Float32Array(128), R = new Float32Array(128), n = blocks * 128;
  const dL = new Float64Array(n), dR = new Float64Array(n), step = 1 - Math.exp(-1 / (fs * 0.02)); let g = 0.55, tr = 1; const played = [];
  for (let b = 0; b < blocks; b++) {
    const sum = new Float64Array(256);
    kotos.forEach((k, who) => {
      for (const ev of events.filter(v => v.block === b && (v.who ?? 0) === who)) if (ev.at !== undefined) k.queue.push(ev); else ev.f(k.e);
      k.queue.sort((x, y) => x.at - y.at); while (k.queue.length && k.queue[0].at <= b * 128 / fs) { const q = k.queue.shift(); q.f(k.e); if (!who) played.push(q.s); }
      k.e.process(L, R, 128); for (let i = 0; i < 128; i++) { const [l, r] = panned(Math.fround(soft(L[i] * k.volume)), Math.fround(soft(R[i] * k.volume)), k.pan); sum[i] = Math.fround(sum[i] + l); sum[128 + i] = Math.fround(sum[128 + i] + r); }
    });
    for (let i = 0; i < 128; i++) { tr += (trim - tr) * step; dL[b * 128 + i] = Math.fround(sum[i] * tr); dR[b * 128 + i] = Math.fround(sum[128 + i] * tr); }
  }
  const out = new Float32Array(2 * n);
  for (let t = 0; t < n; t++) { g += (wet - g) * step; let rl = 0, rr = 0; for (let j = 0; j < irL.length && j <= t; j++) { rl += irL[j] * dL[t - j]; rr += irR[j] * dR[t - j]; } out[2 * t] = soft(Math.max(-4, Math.min(4, dL[t] + g * rl))); out[2 * t + 1] = soft(Math.max(-4, Math.min(4, dR[t] + g * rr))); }
  return { out, played };
}
function compare(name, K, blocks, script, set = {}) {
  const { second = 0, pan = 0, pan2 = 0, volume2 = 1, ...rest } = set, cmds = [`open ${K}`, `room ${roomFile}`, ...Object.entries(rest).map(([k, v]) => `${k} ${v}`), ...second ? [`second ${second}`, `pan ${pan}`, `+pan ${pan2}`, `+volume ${volume2}`] : []], events = []; let at = 0;
  for (const [b, line] of script) { if (b > at) { cmds.push(`render ${(b - at) * 128}`); at = b; } cmds.push(line); const [word, ...v] = line.split(' ').map((x, i) => i ? +x : x), who = word[0] === '+' ? 1 : 0, c = word.replace('+', '');
    if (c === 'pluck') events.push({ block: b, who, f: e => e.pluck(v[0], v[1]) }); else if (c === 'press') events.push({ block: b, who, f: e => e.press(v[0], v[1], 0.025) }); else if (c === 'queue') events.push({ block: b, who, at: v[0], s: v[1], f: e => e.pluck(v[1], v[2]) }); }
  cmds.push(`render ${(blocks - at) * 128}`);
  const r = execFileSync(bin, [docs('body-mesh.bin'), docs('order.json')], { input: cmds.join('\n') + '\n', maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'pipe'] }), got = new Float32Array(r.buffer, r.byteOffset, r.byteLength / 4);
  const { out } = page(K, blocks, events, set); let peak = 0, gap = 0; for (let i = 0; i < out.length; i++) { peak = Math.max(peak, Math.abs(out[i])); gap = Math.max(gap, Math.abs(out[i] - got[i])); }
  ok(got.length === out.length && peak > 0.01 && gap / peak < 1e-4, `${name}: largest gap ${(gap / peak).toExponential(1)} of the loudest sample (${got.length / 2} samples, buffers of 100, 156, 256 and 37)`);
}
compare('a pluck on the room, 289 resonances', 289, 300, [[0, 'pluck 6 0.8']]);
compare('notes on time, push, other volume, trim and room', 718, 400, [[0, 'pluck 3 0.7'], [2, 'queue 0.2 8 0.9'], [2, 'queue 0.1 5 0.6'], [60, 'press 3 2'], [150, 'queue 0.5 1 1']], { wet: 0.3, trim: 0.8, volume: 1.6 });
compare('a duet: the second koto on the right with its own notes on the same clock, the player’s on the left', 718, 400, [[0, 'pluck 3 0.7'], [0, '+queue 0.05 6 0.8'], [2, 'queue 0.2 8 0.9'], [2, '+queue 0.2 10 0.9'], [40, '+press 6 2'], [150, '+queue 0.5 1 1'], [150, 'queue 0.5 1 1']], { second: 289, pan: -0.35, pan2: 0.35, volume2: 0.8, wet: 0.4 });
{ const r = spawnSync(bin, [docs('body-mesh.bin'), docs('order.json')], { input: `open 289\nqueue 0.1 5 0.6\nqueue 0.05 8 0.9\nqueue 0.3 2 0.5\nrender 9600\n`, maxBuffer: 1 << 28 }), told = r.stderr.toString().trim().split('\n');
  ok(told.join(', ') === 'played 8 left 2, played 5 left 1', `notes come in time order and are told back: ${told.join(', ')}`); }
rmSync(bin); rmSync(roomFile); console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exitCode = fails ? 1 : 0;

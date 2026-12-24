// Plays single notes on the simulated koto (all resonances) and packs them as notes.mp3 + notes-map.json, for browsers that are too slow to calculate the sound live. node tools/make_notes.mjs   (needs ffmpeg; run it after the sound model changed)
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import { tmpdir } from 'node:os'; import { join } from 'node:path'; import { fileURLToPath } from 'node:url';
import { KotoEngine } from '../koto-engine.js'; import { meshBody, lengthFor, tuningLengths, GEOM } from '../koto-model.js';
const at = n => fileURLToPath(new URL(`../${n}`, import.meta.url)), f = readFileSync(at('body-mesh.bin')), body = meshBody(f.buffer.slice(f.byteOffset, f.byteOffset + f.byteLength)), fs = 44100, GUARD = .1, VEL = .7;
const MIDI = [55, 57, 59, 61, 63, 65, 67, 69, 71, 73, 75, 77, 79, 81], seconds = m => 5.4 - 2.6 * (m - 55) / 26, rest = tuningLengths('hirajoshi'), table = [], parts = []; let at0 = GUARD;
for (const m of MIDI) {      // every second semitone: a note is never shifted by more than one
  const L = Math.min(GEOM.maxL, Math.max(GEOM.minL, lengthFor(440 * 2 ** ((m - 69) / 12)))), s = rest.reduce((b, v, i) => Math.abs(v - L) < Math.abs(rest[b] - L) ? i : b, 0), e = new KotoEngine(fs, { body, lengths: rest }); e.moveBridge(s, L, true); e.pluck(s, VEL);
  const n = Math.ceil((seconds(m) + GUARD) * fs / 128) * 128, x = new Float32Array(2 * n), l = new Float32Array(128), r = new Float32Array(128), end = seconds(m) * fs; for (let o = 0; o < n; o += 128) { e.process(l, r, 128); for (let i = 0; i < 128; i++) { const k = Math.max(0, Math.min(1, (end - o - i) / (.5 * fs))), g = k * k * (3 - 2 * k); x[2 * (o + i)] = l[i] * g; x[2 * (o + i) + 1] = r[i] * g; } }
  table.push([m, +at0.toFixed(5), +seconds(m).toFixed(3)]); at0 += n / fs; parts.push(x);
}
const guard = 2 * Math.round(GUARD * fs), all = new Float32Array(guard + parts.reduce((a, p) => a + p.length, 0)); let o = guard; for (const p of parts) { all.set(p, o); o += p.length; } const peak = all.reduce((a, v) => Math.max(a, Math.abs(v)), 0), gain = .9 / peak;
for (let i = 0; i < all.length; i++) all[i] *= gain; const first = all.findIndex(v => Math.abs(v) > .01) / 2 / fs, raw = join(tmpdir(), 'koto-notes.raw'); writeFileSync(raw, Buffer.from(all.buffer));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'f32le', '-ar', `${fs}`, '-ac', '2', '-i', raw, '-c:a', 'libmp3lame', '-q:a', '1', '-map_metadata', '-1', at('notes.mp3')]); unlinkSync(raw);
writeFileSync(at('notes-map.json'), JSON.stringify({ vel: VEL, scale: 1 / gain, first: +first.toFixed(5), notes: table }));      // first: when the first note passes 1% of the peak, to find out how much silence a decoder adds in front
console.log(`${MIDI.length} notes, ${(all.length / 2 / fs).toFixed(1)} s, peak ${peak.toFixed(3)}, ${(readFileSync(at('notes.mp3')).length / 1e6).toFixed(2)} MB`);
(await import('./models.mjs')).made('notes.mp3');      // notes the versions of the models it was made with

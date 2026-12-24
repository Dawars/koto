// Plays a piece for two kotos (docs/duets.js) on two calculated kotos and writes what is heard to a WAV file, so that it can be listened to before it is in the game.
// node scores/render.mjs kojo-duo out.wav [from to] [one|two] [stage=3]     from, to: seconds of the piece. one, two: only that koto.
// stage=1 to 5: the piece as it grew (scores/composing.md). 1 the tune alone, 2 with koto 2, 3 with the ornaments of the right hand (rolled chords, back-strokes, fills, octaves), 4 with those of the left hand (pushes, pulls, touches, sways), 5 everything (harmonics, tremolos, slides, the bass of koto 1).
import { readFileSync, writeFileSync } from 'node:fs'; import { KotoEngine } from '../docs/koto-engine.js'; import { meshBody, GEOM, DEFAULTS, lengthFor } from '../docs/koto-model.js'; import { noteEvents, prepare } from '../docs/note-events.js';
const [id, out = `${id}.wav`, ...rest] = process.argv.slice(2), only = rest.find(x => x === 'one' || x === 'two'), stage = +(rest.find(x => x.startsWith('stage='))?.slice(6) ?? 5), [from = 0, to = Infinity] = rest.filter(x => !Number.isNaN(+x)).map(Number);
const { DUETS, ROUND1 } = await import('../docs/duets.js'), { SONGS, chart } = await import('../docs/game-core.js'), p = (q => q && (q.second ? q : { ...q, second: q.teacher, notes: chart(q, 'easy').blossoms.flatMap(b => b.notes) }))([...DUETS, ...ROUND1, ...SONGS.filter(q => q.teacher)].find(q => q.id === id)),      /* also a song of the first list with a teacher's koto (kagome, usagi, edo): as round 1 plays it on Easy, the player's notes on koto 1 and the rest on the teacher's koto */ fs = 44100, file = readFileSync(new URL('../docs/body-mesh.bin', import.meta.url)), body = () => meshBody(file.buffer.slice(file.byteOffset, file.byteOffset + file.length));
const COLOUR = ['harmonic', 'tremolo', 'slide', 'rub'], layer = (n, second) => COLOUR.includes(n.tech) ? 5 : second ? 2 : n.koto?.includes('full') || n.g === .38 ? 3 : n.low && n.g === .32 ? 5 : n.low || n.koto ? 3 : 1, staged = (N, second) => N.filter(n => layer(n, second) <= stage).map(n => stage >= 4 || !n.curve?.length ? n : { ...n, tech: 'plain', curve: [] });
const lengths = m => m.map(v => Math.min(GEOM.maxL, Math.max(GEOM.minL, lengthFor(440 * 2 ** ((v - 69) / 12))))), QUIET = .8, PAN = .35;
// each koto: its engine, what its hands do and when, how loud, and where it sits (-1 left, 1 right)
const kotos = [{ notes: prepare({ notes: staged(p.notes.map(n => ({ ...n })), false) }).notes, strings: p.tuning.strings, gain: 1, pan: -PAN, off: only === 'two' }, { notes: prepare({ notes: staged(p.second.notes.map(n => ({ ...n, next: undefined })), true) }).notes, strings: p.second.tuning.strings, gain: QUIET, pan: PAN, off: only === 'one' }].filter(k => !k.off).map(k => {
  const e = new KotoEngine(fs, { lengths: lengths(k.strings), body: body() }); e.set({ ...DEFAULTS }); const ev = k.notes.filter(n => n.t >= from - .05 && n.t < to).flatMap(n => noteEvents(n, t => t - from)).filter(x => x.t >= 0).sort((a, b) => a.t - b.t), a = (k.pan + 1) * Math.PI / 4; return { e, ev, i: 0, l: k.gain * Math.cos(a) * Math.SQRT2, r: k.gain * Math.sin(a) * Math.SQRT2 };
});
const end = Math.min(to, p.seconds + 2.5) - from, N = Math.ceil(end * fs), L = new Float32Array(N), R = new Float32Array(N), l = new Float32Array(128), r = new Float32Array(128);
for (let at = 0; at < N; at += 128) {
  const n = Math.min(128, N - at), t = at / fs;
  for (const k of kotos) {
    while (k.i < k.ev.length && k.ev[k.i].t <= t) { const m = k.ev[k.i++]; if (m.type === 'pluck') k.e.pluck(m.s, m.vel, m.opt); else if (m.type === 'press') k.e.press(m.s, m.semis, m.time); else if (m.type === 'rub') k.e.rub(m.s, m.vel, m.opt); }
    l.fill(0); r.fill(0); k.e.process(l, r, n); for (let i = 0; i < n; i++) { const mid = (l[i] + r[i]) / 2, side = (l[i] - r[i]) / 2; L[at + i] += k.l * mid + side; R[at + i] += k.r * mid - side; }
  }
}
let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); const g = .89 / (peak || 1), wav = Buffer.alloc(44 + N * 4);
wav.write('RIFF', 0); wav.writeUInt32LE(36 + N * 4, 4); wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(2, 22); wav.writeUInt32LE(fs, 24); wav.writeUInt32LE(fs * 4, 28); wav.writeUInt16LE(4, 32); wav.writeUInt16LE(16, 34); wav.write('data', 36); wav.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { wav.writeInt16LE(Math.round(L[i] * g * 32767), 44 + i * 4); wav.writeInt16LE(Math.round(R[i] * g * 32767), 46 + i * 4); }
writeFileSync(out, wav); console.log(`${out}: ${end.toFixed(1)} s, ${kotos.reduce((a, k) => a + k.ev.filter(x => x.type === 'pluck').length, 0)} plucks, peak ${peak.toFixed(3)}`);

// Gives every koto in kotos.json a "trim" so that the same passage is equally loud. The videos do not tell how loud each koto really was. node tools/even_loudness.mjs
import { KotoEngine } from '../koto-engine.js'; import { meshBody, lengthFor } from '../koto-model.js'; import { readFileSync, writeFileSync } from 'node:fs';
const at = f => new URL(f, import.meta.url), b = readFileSync(at('../body-mesh.bin')), body = meshBody(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)), kotos = JSON.parse(readFileSync(at('../kotos.json'))), p = JSON.parse(readFileSync(at('../pieces/sakura.json'))), fs = 48000, N = p.notes.filter(n => n.t < 40); let ref = 0;
for (const k of kotos) {
  const e = new KotoEngine(fs, { body, lengths: p.tuning.strings.map(m => lengthFor(440 * 2 ** ((m - 69) / 12))) }), l = new Float32Array(128), r = new Float32Array(128); e.set(k.params); let q = 0, s = 0, pk = 0;
  for (let i = 0; i < 40 * fs; i += 128) { while (q < N.length && N[q].t <= i / fs) { const n = N[q++]; e.pluck(n.s, 0.62, n.tech === 'harmonic' ? { touch: .5 } : undefined); } e.process(l, r, 128); for (const v of l) { s += v * v; pk = Math.max(pk, Math.abs(v)); } }
  const rms = Math.sqrt(s); ref ||= rms; k.trim = +(ref / rms).toFixed(2); console.log(k.label, 'trim', k.trim, 'peak after', (pk * k.trim).toFixed(2));
}
writeFileSync(at('../kotos.json'), JSON.stringify(kotos, null, 1));
(await import('node:child_process')).execFileSync('node', [(await import('node:url')).fileURLToPath(new URL('./models.mjs', import.meta.url)), 'made', 'kotos.json, loudness']);      // notes the versions of the models it was made with

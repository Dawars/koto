// Overtone levels and decays of the simulated koto for every pitch, used as the detector's starting point. Run: node tools/build_partials.mjs
import { KotoEngine } from '../koto-engine.js'; import { lengthFor, meshBody, inharmonicity } from '../koto-model.js'; import { readFileSync, writeFileSync } from 'node:fs';
const b = readFileSync(new URL('../body-mesh.bin', import.meta.url)), body = meshBody(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), fs = 44100, out = {};
const amp = (x, f, t, T = 0.08) => { const a = Math.round(t * fs), n = Math.round(T * fs); let c = 0, s = 0, W = 0; for (let i = 0; i < n; i++) { const w = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n); c += x[a + i] * w * Math.cos(2 * Math.PI * f * i / fs); s += x[a + i] * w * Math.sin(2 * Math.PI * f * i / fs); W += w; } return 2 * Math.hypot(c, s) / W; };
const e = new KotoEngine(fs, { body });
for (let m = 45; m <= 98; m++) {
  const f = 440 * 2 ** ((m - 69) / 12), L = lengthFor(f); if (L > 1.32 || L < 0.12) { if (L < 0.12) continue; }
  const s = Math.min(12, Math.max(0, Math.round((m - 55) / 2.2))); e.silence(); e.asleep = true; e.moveBridge(s, L, true); e.pluck(s, 0.8);
  const x = new Float64Array(fs), l = new Float32Array(128), r = new Float32Array(128); for (let i = 0; i + 128 <= fs; i += 128) { e.process(l, r, 128); for (let k = 0; k < 128; k++) x[i + k] = (l[k] + r[k]) / 2; }
  const B = inharmonicity(L), row = [[], []]; for (let n = 1; n <= 12; n++) { const g = n * f * Math.sqrt((1 + B * n * n) / (1 + B)); if (g > 8000) break; const a = amp(x, g, 0.02), z = amp(x, g, 0.32); row[0].push(a); row[1].push(Math.max(1, Math.min(60, Math.log(a / z) / 0.3))); }
  const p = Math.max(...row[0]); out[m] = [row[0].map(v => +(v / p).toFixed(4)), row[1].map(v => +v.toFixed(1))];
}
writeFileSync(new URL('../koto-partials.js', import.meta.url), `// Made by tools/build_partials.mjs: for each MIDI pitch, overtone levels and decay rates (1/s) of the simulated koto.\nexport const PARTIALS = ${JSON.stringify(out)};\n`); console.log(Object.keys(out).length, 'pitches');
(await import('./models.mjs')).made('koto-partials.js');      // notes the versions of the models it was made with

// Renders a note list through the koto engine. stdin: {fs, secs, f0:[13], notes:[{s,t,vel}], params, modes}; stdout: stereo float32
import { KotoEngine } from '../docs/koto-engine.js'; import { lengthFor, meshBody, sketchBody } from '../docs/koto-model.js'; import { readFileSync, writeSync } from 'node:fs';
const q = JSON.parse(readFileSync(0, 'utf8')), N = 128, B = Math.ceil(q.secs * q.fs / N), out = new Float32Array(B * N * 2), L = new Float32Array(N), R = new Float32Array(N);
const e = new KotoEngine(q.fs, { lengths: q.f0.map(lengthFor), body: q.body === 'sketch' ? sketchBody() : meshBody(new Uint8Array(readFileSync(new URL('../docs/body-mesh.bin', import.meta.url))).buffer) }); if (q.params) e.set(q.params);
const n = [...q.notes].sort((a, b) => a.t - b.t); let i = 0;
for (let b = 0; b < B; b++) { while (i < n.length && n[i].t <= b * N / q.fs) { e.pluck(n[i].s, n[i].vel ?? 0.8, n[i].opt); i++; } e.process(L, R, N); for (let k = 0; k < N; k++) { out[2 * (b * N + k)] = L[k]; out[2 * (b * N + k) + 1] = R[k]; } }
const buf = Buffer.from(out.buffer); let o = 0; while (o < buf.length) o += writeSync(1, buf, o);

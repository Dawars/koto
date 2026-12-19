// Starts the audio thread and builds the signal path: koto -> microphone tone (optional) -> straight out + room. Shared by both pages.
import { binary } from './binary.js';
export const meshFile = await binary('body-mesh').catch(() => null);
// A small, dry room like the one in the first calibration recording: a few early echoes, then noise fading in about 0.35 s (faster for high tones).
function smallRoom(c) {
  const fs = c.sampleRate, n = Math.round(0.5 * fs), b = c.createBuffer(2, n, fs); let seed = 11; const r = () => (seed = seed * 48271 % 2147483647) / 1073741823.5 - 1;
  for (const ch of [0, 1]) {
    const x = b.getChannelData(ch); let y = 0, e = 0;
    for (let i = Math.round(0.006 * fs); i < n; i++) { const t = i / fs, a = Math.exp(-2 * Math.PI * (9000 * Math.exp(-t / 0.12) + 700) / fs); y = a * y + (1 - a) * r(); x[i] = y * Math.exp(-6.9 * t / 0.38) * Math.min(1, (t - 0.006) / 0.012); }
    for (const [ms, g] of ch ? [[4.3, .5], [7.9, -.35], [12.7, .3], [19.1, .2]] : [[3.6, .5], [8.8, .35], [11.3, -.3], [21.7, .2]]) x[Math.round(ms * fs / 1000)] += g * 0.25;
    for (let i = 0; i < n; i++) e += x[i] * x[i]; for (let i = 0; i < n; i++) x[i] /= Math.sqrt(e);      // at gain 1 the room is as loud as the koto itself
  }
  return b;
}
// A gentle filter with the tone of one recording: dB = slope * x + curve * (x^2 - mean), x in octaves from 1 kHz (same shape as calibration/fit_multi.py).
function toneFilter(c, [slope, curve]) {
  const n = 512, fs = c.sampleRate, h = new Float32Array(n), db = f => { const x = Math.log2(Math.min(13000, Math.max(155, f)) / 1000); return slope * x + curve * (x * x - 4.4); };
  for (let i = 0; i < n; i++) { let v = 1 * 10 ** (db(1) / 20) / 2; for (let k = 1; k < n / 2; k++) v += 10 ** (db(k * fs / n) / 20) * Math.cos(2 * Math.PI * k * (i - n / 2) / n); h[i] = 2 * v / n * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / n)); }
  const b = c.createBuffer(1, n, fs); b.copyToChannel(h, 0); return b;
}
export function createSound({ start: first, onmessage, onerror }) {
  const q = { ctx: null, node: null, tone: null, room: 0.55, ready: null }; let wet, conv, filter, flat, gainFilter, trim, watcher = null;
  const route = () => { if (!q.ctx) return; const on = q.tone && (Math.abs(q.tone[0]) + Math.abs(q.tone[1]) > 0.05); if (on) filter.buffer = null, filter.buffer = toneFilter(q.ctx, q.tone); const t = q.ctx.currentTime; gainFilter.gain.setTargetAtTime(on ? 1 : 0, t, 0.02); flat.gain.setTargetAtTime(on ? 0 : 1, t, 0.02); };
  q.begin = () => q.ready ??= (async () => {
    try {
      const c = q.ctx = new AudioContext({ latencyHint: 'interactive' }), o = first(); await c.audioWorklet.addModule('koto-processor.js');
      q.node = new AudioWorkletNode(c, 'koto', { numberOfInputs: 0, outputChannelCount: [2], processorOptions: { lengths: o.lengths, body: o.body, mesh: meshFile } }); q.node.port.onmessage = ({ data }) => data.look ? watcher?.(data) : onmessage?.(data); if (watcher) q.node.port.postMessage({ type: 'watch', on: true }); q.node.onprocessorerror = () => onerror?.('The sound engine stopped. Reload the page to restart it.');
      flat = new GainNode(c); gainFilter = new GainNode(c, { gain: 0 }); filter = new ConvolverNode(c, { disableNormalization: true }); conv = new ConvolverNode(c, { buffer: q.roomBuffer?.(c) ?? smallRoom(c), disableNormalization: true }); wet = new GainNode(c, { gain: q.room });
      const out = new GainNode(c, { gain: 0.25 }), curve = Float32Array.from({ length: 4097 }, (_, i) => { const x = (i / 2048 - 1) * 4, a = Math.abs(x); return a < 0.7 ? x : Math.sign(x) * (0.7 + 0.28 * Math.tanh((a - 0.7) / 0.28)); }); out.connect(new WaveShaperNode(c, { curve })).connect(c.destination);   // koto and room together never clip
      trim = q.bus = new GainNode(c, { gain: q.trim ?? 1 }); q.node.connect(trim); trim.connect(flat); trim.connect(filter).connect(gainFilter); for (const s of [flat, gainFilter]) { s.connect(out); s.connect(conv); } conv.connect(wet).connect(out); route();
      q.node.port.postMessage({ type: 'set', params: o.params }); q.node.port.postMessage({ type: 'volume', value: o.volume });
    } catch (e) { q.ready = null; onerror?.(`Sound could not start: ${e.message}`); throw e; }
  })();
  q.send = async m => { await q.begin(); if (q.ctx.state !== 'running') await q.ctx.resume(); q.node.port.postMessage(m); };
  q.later = m => { if (q.node) q.node.port.postMessage(m); };                     // changes before the first note are picked up at start
  q.watch = f => { watcher = f; q.later({ type: 'watch', on: !!f }); };           // live pictures of the vibration for body-view.js
  q.setRoom = v => { q.room = v; if (wet) wet.gain.setTargetAtTime(v, q.ctx.currentTime, 0.02); };
  q.setRoomShape = make => { q.roomBuffer = make; if (conv) { conv.buffer = make?.(q.ctx) ?? smallRoom(q.ctx); } };
  q.setTrim = v => { q.trim = v ?? 1; if (trim) trim.gain.setTargetAtTime(q.trim, q.ctx.currentTime, 0.02); };   // evens out the loudness of the fitted kotos
  q.setTone = t => { q.tone = t; route(); };
  return q;
}

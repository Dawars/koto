// Starts the audio thread and builds the signal path: koto -> microphone tone (optional) -> straight out + room. Shared by all pages.
import { binary } from './binary.js'; import { RESONANCES } from './koto-model.js';
export let meshFile = null; let mesh; export const loadMesh = () => mesh ??= binary('body-mesh').catch(() => new Promise(r => setTimeout(r, 400)).then(() => binary('body-mesh'))).then(b => meshFile = b, () => { mesh = null; });      // the 3D body, 1.7 MB: pages ask for it when they need it. A second try, because without it the game has only stored notes, and the lab the rough simple body
// A small, dry room like the one in the first calibration recording: a few early echoes, then noise fading in about 0.35 s (faster for high tones).
export function smallRoom(c) {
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
export function toneFilter(c, [slope, curve]) {
  const n = 512, fs = c.sampleRate, h = new Float32Array(n), db = f => { const x = Math.log2(Math.min(13000, Math.max(155, f)) / 1000); return slope * x + curve * (x * x - 4.4); };
  for (let i = 0; i < n; i++) { let v = 1 * 10 ** (db(1) / 20) / 2; for (let k = 1; k < n / 2; k++) v += 10 ** (db(k * fs / n) / 20) * Math.cos(2 * Math.PI * k * (i - n / 2) / n); h[i] = 2 * v / n * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / n)); }
  const b = c.createBuffer(1, n, fs); b.copyToChannel(h, 0); return b;
}
export const EASY = 180;      // to save battery, phones calculate this many resonances: about 15% less work, and the tone is hardly less exact (0.63 instead of 0.54 dB off on average)
// light: play notes worked out beforehand (light-sound.js). few: on phones, calculate only the resonances that are heard most (order.json).
// share: the kotos of this sound share one thread and its time (koto-processor.js); fits: what a second one has to know for it.
// beside, set from outside: another sound of this page, whose context it shares (together-door.js)
// spare: play the stored notes when the 3D body does not load; they are nearer to it than the simple body (README, "Levels of the sound"). For pages that need nothing but the notes: the lab, the player and the room change the koto itself, and that only works live.
export function createSound({ start: first, onmessage, onerror, light = false, few = 0, share = false, spare = false }) {
  const q = { ctx: null, node: null, tone: null, room: 0.55, ready: null }; let wet, conv, filter, flat, gainFilter, trim, watcher = null, keep = null, telling = false, soft = null, loud = 1, easy = false, lack = ''; const lengths = []; let order = null, turning = Promise.resolve(), built = null, drops = 0;
  // Which way the sound is made, and every change of it with the time and the reason, for the details view and the console. way: 'live' (n resonances of the 3D koto), 'simple' (the rough stand-in) or 'stored' (notes)
  q.levels = []; const level = (way, n = 0, why = '') => { q.count = way === 'live' ? n : undefined; q.simple = way === 'simple'; q.levels.push({ at: new Date(), way, n, why }); console.info(`Koto sound: ${way === 'live' ? `${n} of ${RESONANCES} resonances, live` : way === 'simple' ? 'the simple body, not the computed koto' : 'stored notes'}${why ? ` (${why})` : ''}`); };
  const route = () => { if (!q.ctx) return; const on = q.tone && (Math.abs(q.tone[0]) + Math.abs(q.tone[1]) > 0.05); if (on) filter.buffer = null, filter.buffer = toneFilter(q.ctx, q.tone); const t = q.ctx.currentTime; gainFilter.gain.setTargetAtTime(on ? 1 : 0, t, 0.02); flat.gain.setTargetAtTime(on ? 0 : 1, t, 0.02); };
  q.begin = () => q.ready ??= (async () => {
    try {
      const Ctx = globalThis.AudioContext; if (!Ctx) { q.silent = true; q.ctx = { get currentTime() { return performance.now() / 1000; }, state: 'running', sampleRate: 48000, resume: async () => {} }; return; }      // no sound at all here: the game still runs, by the computer's clock
      if (navigator.audioSession) try { navigator.audioSession.type = 'playback'; } catch { /* older iPhones */ }      // otherwise the iPhone's silent switch also silences the koto
      const c = q.ctx = q.beside?.ctx ?? new Ctx({ latencyHint: 'interactive' }), going = c.resume().catch(() => {});
      const work = light ? null : thread(); work?.catch(() => {});      /* beside the body, not after it */ if (!light) { await loadMesh(); if (!meshFile && spare) { light = await import('./light-sound.js').then(m => m.fetchNotes()).then(() => true, () => false); lack = light ? 'no body' : ''; } } if (!light) await work; const o = first(); o.lengths.forEach((v, s) => { lengths[s] = v; }); loud = o.volume;
      if (!light) await quietly(() => make(o));
      flat = new GainNode(c); gainFilter = new GainNode(c, { gain: 0 }); filter = new ConvolverNode(c, { disableNormalization: true }); conv = new ConvolverNode(c, { buffer: q.roomBuffer?.(c) ?? smallRoom(c), disableNormalization: true }); wet = new GainNode(c, { gain: q.room });
      const out = new GainNode(c, { gain: 0.25 }), curve = Float32Array.from({ length: 4097 }, (_, i) => { const x = (i / 2048 - 1) * 4, a = Math.abs(x); return a < 0.7 ? x : Math.sign(x) * (0.7 + 0.28 * Math.tanh((a - 0.7) / 0.28)); }); (q.last = new WaveShaperNode(c, { curve })).connect(c.destination); (q.out = out).connect(q.last);   // koto and room together never clip
      trim = q.bus = new GainNode(c, { gain: q.trim ?? 1 }); q.node?.connect(trim); trim.connect(flat); trim.connect(filter).connect(gainFilter); for (const s of [flat, gainFilter]) { s.connect(out); s.connect(conv); } conv.connect(wet).connect(out); route();
      if (light) await toLight(lack); else tell(o); await Promise.race([going, new Promise(r => setTimeout(r, 400))]);
    } catch (e) { q.ready = null; onerror?.(`Sound could not start: ${e.message}`, 'start', e.message); throw e; }
  })();
  // On Android each dropout leaves some delay behind for good (README, "Late sound on Android"). So the sound stands still while a koto is made, and fresh() stops it for a moment if it has dropped out since. Only where the browser counts dropouts: not on iPhones.
  const soon = (p, ms = 500) => Promise.race([p.catch(() => {}), new Promise(r => setTimeout(r, ms))]), counts = () => !!q.ctx?.playbackStats;
  async function quietly(make) { if (!counts()) return make(); const done = new Promise(r => { built = r; }); await soon(q.ctx.suspend()); try { make(); await soon(done, 15000); } finally { built = null; await soon(q.ctx.resume()); } }
  q.fresh = async () => { if (!counts() || q.ctx.state !== 'running') return; const n = q.ctx.playbackStats.underrunEvents; if (n < drops + 3) return; drops = n; await soon(q.ctx.suspend()); await soon(q.ctx.resume()); };
  // The live koto: what its thread needs, its node, and what it has to know at the start.
  async function thread() { if (few) order ??= await fetch(`order.json${globalThis.VERSION ?? ''}`).then(r => r.json()).catch(() => null); await q.ctx.audioWorklet.addModule('koto-processor.js'); }
  function make(o) { q.node = new AudioWorkletNode(q.ctx, 'koto', { numberOfInputs: 0, outputChannelCount: [2], processorOptions: { lengths: o.lengths, body: o.body, mesh: meshFile, ...q.fits = { order, few, share } } }); q.node.port.onmessage = ({ data }) => data.look ? watcher?.(data) : data.ready ? built?.() : data.slow ? toLight('slow') : data.uses ? level('live', data.uses, data.why) : data.heavy ? q.onheavy?.() : data.calm ? q.oncalm?.() : data.work !== undefined ? (q.work = data.work, q.simple || (q.count = data.K)) : onmessage?.(data); if (q.onheavy) q.node.port.postMessage({ type: 'ease', on: true }); if (watcher) q.node.port.postMessage({ type: 'watch', on: true, keep }); if (telling) q.node.port.postMessage({ type: 'report', on: true }); q.node.onprocessorerror = () => { built?.(); onerror?.('The sound engine stopped. Reload the page to restart it.', 'stopped'); }; /* the second word lets a page use its own text */ }
  function tell(o) { q.node.port.postMessage({ type: 'set', params: o.params }); q.node.port.postMessage({ type: 'volume', value: o.volume }); if (o.body === 'mesh') level('live', order && few ? few : RESONANCES); else level('simple', 64, meshFile ? 'chosen' : 'no body'); if (o.place) q.node.port.postMessage({ type: 'place', buffer: o.place }); if (easy) q.thrift(true); }
  // Plays calculated notes instead: from the start, or when the audio thread says that it cannot keep up.
  async function toLight(why = '') { if (soft) return; const { loadNotes, lightKoto } = await import('./light-sound.js'), k = lightKoto(q.ctx, await loadNotes(q.ctx), trim, lengths, onmessage); q.node?.disconnect(); q.node?.port.postMessage({ type: 'quit' }); soft = k; soft.post({ type: 'volume', value: loud }); q.light = true; level('stored', 0, why); if (why && why !== 'chosen') q.onstored?.(); }
  // Changes between the live koto and stored notes while the page stays, for the settings: in the menu, or while a song waits. What was playing is silent afterwards. If the other way cannot be had, the old one stays.
  q.use = stored => { if (!q.ready) { light = stored; return turning; } return q.ready = turning = q.ready.then(async () => {
    if (q.silent || stored === !!soft) return; try { if (stored) await toLight('chosen'); else { await loadMesh(); if (!meshFile) return; await thread(); const o = { ...first(), lengths: [...lengths], volume: loud }; soft.close(); soft = null; q.light = false; await quietly(() => make(o)); q.node.connect(trim); tell(o); } q.onturn?.(); } catch (e) { console.warn('the sound stays as it is:', e.message); }
  }, () => { q.ready = null; light = stored; }); };
  const post = m => { if (m.type === 'move') lengths[m.s] = m.L; else if (m.type === 'volume') loud = m.value; else if (m.type === 'body' && !soft) level(m.body === 'mesh' ? 'live' : 'simple', m.body === 'mesh' ? RESONANCES : 64, 'chosen'); if (soft) soft.post(m); else q.node?.port.postMessage(m); };
  // After a phone call or a change of app the sound may say that it runs while it stands still.
  q.wake = async () => { await turning; const c = q.ctx; if (!c || q.silent) return; if (c.state !== 'running') await soon(c.resume()); else await q.fresh(); const t = c.currentTime; await new Promise(r => setTimeout(r, 60)); if (c.currentTime === t) { await soon(c.suspend()); await soon(c.resume()); } };
  // Seconds from the koto to the ear, as the browser says. Right after a start Android may say 3 s or 50: then what it said before.
  let late; Object.defineProperty(q, 'late', { get() { const c = q.ctx, v = c?.outputLatency; if (v > 0 && v < .6) late = v; return late ?? c?.baseLatency ?? 0; } });
  q.send = async m => { await q.begin(); if (q.ctx.state !== 'running') await q.ctx.resume(); post(m); };
  q.later = m => { post(m); };                     // changes before the first note are picked up at start
  q.watch = (f, only = null) => { watcher = f; keep = only; q.node?.port.postMessage({ type: 'watch', on: !!f, keep }); };           // live pictures of the vibration for body-view.js
  q.ease = () => q.node?.port.postMessage({ type: 'ease', on: true });      // the page can draw less again
  q.report = on => { telling = on; q.node?.port.postMessage({ type: 'report', on }); };      // how busy the audio thread is: q.work (1 = all the time it has) and q.count (resonances), every two seconds of sound
  q.thrift = on => { easy = on; q.node?.port.postMessage({ type: 'few', n: on ? EASY : 0 }); };
  q.setRoom = v => { q.room = v; if (wet) wet.gain.setTargetAtTime(v, q.ctx.currentTime, 0.02); };
  q.setRoomShape = make => { q.roomBuffer = make; if (conv) { conv.buffer = make?.(q.ctx) ?? smallRoom(q.ctx); } };
  q.setTrim = v => { q.trim = v ?? 1; if (trim) trim.gain.setTargetAtTime(q.trim, q.ctx.currentTime, 0.02); };   // evens out the loudness of the fitted kotos
  q.setTone = t => { q.tone = t; route(); };
  return q;
}

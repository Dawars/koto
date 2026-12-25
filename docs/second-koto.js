// A second koto for duets: its own strings and body, heard through the same microphone, room and clock as the first. Made only when a duet is first played; silent, it costs almost nothing.
// On the big screen of "Play together" (sound.fits.share) both share the time of one thread and have fewer resonances when that is not enough (koto-processor.js). `tight` says that this has happened:
// then settle(), called between two songs, gives the second koto a thread of its own, and both may have all of them again.
import { meshFile, smallRoom } from './sound.js'; import { RESONANCES } from './koto-model.js';
const HUM = 1e-6, CORES = 4, STEP = .012;      // HUM: a constant far below what a loudspeaker gives (-120 dB). An output that is quite silent for half a minute is put to sleep by Chrome, and its clock then moves by up to 45 ms against the other one. CORES: page, picture and two kotos. STEP: seconds; a larger change of the clocks is a jump, a smaller one mostly the grain of the measurement
const pause = ms => new Promise(r => setTimeout(r, ms)), hum = c => { const n = new ConstantSourceNode(c, { offset: HUM }); n.connect(c.destination); n.start(); return n; };
// Does each AudioContext have a thread of its own here? Two of them are silently kept busy for 70% of their time: on one thread they would fall behind. So it is in Chrome; a browser may put all sound of a page on one thread.
const BUSY = `registerProcessor('busy', class extends AudioWorkletProcessor { process() { this.owes = (this.owes ?? 0) + .7 * 128 / sampleRate * 1000; const t = Date.now(); if (this.owes >= 4) { while (Date.now() - t < Math.floor(this.owes)); this.owes -= Date.now() - t; } return currentTime < 3; } });`;
let apart = null; export const threadsApart = () => apart ??= (async () => {
  if (!((navigator.hardwareConcurrency ?? 0) >= CORES)) return false; const url = URL.createObjectURL(new Blob([BUSY], { type: 'text/javascript' })), all = [new AudioContext(), new AudioContext()];
  try { await Promise.all(all.map(async c => { await c.audioWorklet.addModule(url); await Promise.race([c.resume(), pause(1000)]); new AudioWorkletNode(c, 'busy', { numberOfInputs: 0 }).connect(c.destination); hum(c); })); await pause(150); const from = all.map(c => c.currentTime), t = performance.now(); await pause(500); const s = (performance.now() - t) / 1000; return all.every((c, i) => c.currentTime - from[i] > .92 * s); }
  catch { return false; } finally { URL.revokeObjectURL(url); for (const c of all) c.close().catch(() => {}); }
})();
// How far the clock of context b is ahead of a's, in seconds, for sound that is heard at the same moment; null when the browser does not say.
export const ahead = (a, b) => { const [x, y] = [a, b].map(c => c.getOutputTimestamp?.()); return x?.contextTime > 0 && y?.contextTime > 0 ? (y.contextTime - y.performanceTime / 1000) - (x.contextTime - x.performanceTime / 1000) : null; };
export const follow = (was, now) => now === null ? was : was === null || Math.abs(now - was) > STEP ? now : was + .1 * (now - was);

export function secondKoto(sound, { params, volume }) {
  let node = null, ready = null, here = null, there = null, own = null, watcher = null, keep = null, telling = false; const lengths = [], q = { tight: false, levels: [], get node() { return node; }, get own() { return !!own; } };
  const heard = ({ data }) => {
    if (data.look) { if (own) data.t -= own.gap; watcher?.(data); } else if (data.work !== undefined) { q.work = data.work; q.count = data.K; } else if (data.slow) q.onslow?.();
    else if (data.uses) { q.count = data.uses; if (data.why === 'late' && !own) q.tight = true; q.levels.push({ at: new Date(), way: 'live', n: data.uses, why: data.why }); console.info(`Second koto: ${data.uses} resonances, live (${data.why})`); }
  };
  const make = (c, L) => { const n = new AudioWorkletNode(c, 'koto', { numberOfInputs: 0, outputChannelCount: [2], processorOptions: { lengths: L, body: meshFile ? 'mesh' : 'sketch', mesh: meshFile, ...sound.fits?.share ? sound.fits : {} } }); n.up = new Promise((ok, no) => { n.onprocessorerror = () => no(new Error('the second koto could not start')); n.port.onmessage = () => { n.port.onmessage = heard; ok(); }; }); return n; };      // its first message: it is built and running
  const tell = () => { q.later({ type: 'set', params: params() }); q.later({ type: 'volume', value: volume() }); if (telling) q.report(true); if (watcher) q.watch(watcher, keep); };
  q.begin = L => ready ??= (async () => {
    L.forEach((v, s) => { lengths[s] = v; }); if (sound.node.app) node = sound.node.second(L, meshFile ? 'mesh' : 'sketch');      // in the iPhone app: from the app's own sound thread, as the first
    else { const c = sound.ctx; node = make(c, L); here = new StereoPannerNode(c); there = new StereoPannerNode(c); sound.node.disconnect(); sound.node.connect(here).connect(sound.bus); node.connect(there).connect(sound.bus); }
    tell(); await node.up;
  })();
  // Its own context has the same room and the same limit as sound.js. The two are only added after that, by the computer; together they stay below the limit (two kotos of a duet reach .6 of it).
  async function settled() {
    const a = sound.ctx, c = new AudioContext({ latencyHint: 'interactive', sampleRate: a.sampleRate }), over = () => { c.close().catch(() => {}); return false; };
    try {
      await Promise.race([c.resume(), pause(1000)]); if (c.state !== 'running') return over(); await c.audioWorklet.addModule('koto-processor.js'); const n = make(c, lengths), pan = new StereoPannerNode(c, { pan: .35 }), out = new GainNode(c, { gain: sound.out.gain.value }), conv = new ConvolverNode(c, { buffer: sound.roomBuffer?.(c) ?? smallRoom(c), disableNormalization: true }), last = new WaveShaperNode(c, { curve: sound.last.curve });
      n.connect(pan); pan.connect(out); pan.connect(conv).connect(new GainNode(c, { gain: sound.room })).connect(out); out.connect(last).connect(c.destination); await Promise.race([n.up, pause(4000).then(() => { throw new Error('it did not start'); })]);
      let gap = null; for (let i = 0; i < 40 && gap === null; i++) { await pause(25); gap = ahead(a, c); } if (gap === null) return over();
      const hums = [hum(a), hum(c)], o = { ctx: c, gap, end() { clearInterval(o.timer); hums[0].stop(); c.close().catch(() => {}); } }; o.timer = setInterval(() => { o.gap = follow(o.gap, ahead(a, c)); }, 100);
      node.port.onmessage = null; q.later({ type: 'quit' }); node.disconnect(); there.disconnect(); node = n; own = o; q.tight = false; q.count = RESONANCES; q.levels.push({ at: new Date(), way: 'live', n: RESONANCES, why: 'spare' }); tell(); console.info('Second koto: on a thread of its own'); return true;
    } catch (e) { console.warn('second koto stays where it is:', e.message); return over(); }
  }
  // Only while nothing sounds: what is still ringing ends.
  q.settle = async () => { if (!q.tight || own || !node || node.app) return false; if (await threadsApart()) return settled(); q.tight = false; return false; };
  q.later = m => { if (m.type === 'move') lengths[m.s] = m.L; if (own && m.at0 !== undefined) { own.gap = follow(own.gap, ahead(sound.ctx, own.ctx)); m = { ...m, at0: m.at0 + own.gap }; } node?.port.postMessage(m); };
  q.watch = (f, only = null) => { watcher = f; keep = only; if (!node || node.app) return; q.later({ type: 'watch', on: !!f, keep: only }); };      // what its wood does, for the live glow (glow-live.js), as sound.watch for the first koto
  q.report = on => { telling = on; q.later({ type: 'report', on }); };              // how busy its thread is, as sound.report: q.work and q.count
  q.apart = on => { if (!node) return; if (node.app) { sound.node.port.postMessage({ type: 'pan', value: on ? -0.35 : 0 }); q.later({ type: 'pan', value: 0.35 }); } else { here.pan.value = on ? -0.35 : 0; if (!own) there.pan.value = 0.35; } };      // sit the two kotos side by side
  q.wake = async () => { if (own && own.ctx.state !== 'running') await Promise.race([own.ctx.resume().catch(() => {}), pause(500)]); };
  q.quit = () => { q.later({ type: 'quit' }); node?.disconnect(); own?.end(); node = own = null; };
  q.lengths = lengths; return q;
}

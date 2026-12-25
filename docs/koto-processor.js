// Audio thread: runs the koto engine and plays queued notes on time.
import { WasmKoto as KotoEngine } from './koto-wasm-engine.js';      // the engine in C (engine/koto.c), as in the iPhone app; koto-engine.js is the same in JavaScript
import { meshBody, placeBody, sketchBody } from './koto-model.js';

const soft = x => { const a = Math.abs(x); return a < 0.7 ? x : Math.sign(x) * (0.7 + 0.28 * Math.tanh((a - 0.7) / 0.28)); };

class KotoProcessor extends AudioWorkletProcessor {
  constructor(o) {
    super();
    this.warmUp();
    const q = o.processorOptions; this.bodies = { sketch: sketchBody(), ...(q.mesh ? { mesh: meshBody(q.mesh) } : {}) }; this.floor = this.bodies.mesh;
    if (q.order && q.few && this.bodies.mesh) { const m = this.bodies.mesh; this.order = q.order; this.most = q.few; this.bodies.mesh = { ...m, modes: this.order.map(k => m.modes[k]) }; }      // phones: the resonances heard most, the loudest first; at the start `few` of them, more when the phone keeps up
    this.e = new KotoEngine(sampleRate, { lengths: q.lengths, body: this.sized(this.bodies[q.body]) });
    this.busy = this.blocks = this.bad = 0; this.queue = []; this.hits = []; this.tick = 0; this.volume = 1;
    this.port.onmessage = ({ data: m }) => {
      if (m.type === 'song') this.queue = m.notes.map(n => ({ ...n, at: (m.at0 ?? currentTime + 0.1) + n.t })).sort((a, b) => a.at - b.at);
      else if (m.type === 'add') { const t0 = Math.max(currentTime, m.at0 ?? 0); this.queue = this.queue.concat(m.notes.map(n => ({ ...n, at: t0 + n.t }))).sort((a, b) => a.at - b.at); }      // more notes while others are waiting
      else if (m.type === 'stop') this.queue = []; else if (m.type === 'quit') this.over = true; else if (m.type === 'report') { this.report = m.on; this.busy = this.blocks = 0; }
      else this.run(m);
    };
    this.port.postMessage({ ready: true });      // the long part is over: sound.js lets the sound stand still until here
  }
  // Play a throwaway koto silently, so the browser has compiled the hot loops before the first real note. A slow phone stops early: it took 3 s there, and without a compiler (GrapheneOS) it is for nothing.
  warmUp() {
    const e = new KotoEngine(sampleRate), L = new Float32Array(128), R = new Float32Array(128), t0 = Date.now();
    for (let i = 0; i < 360 && Date.now() - t0 < 150; i++) {
      if (i % 12 === 0) e.pluck(i / 12 % 13, 0.8); if (i === 60) e.fall(3); if (i === 100) e.stand(3);
      if (i % 10 === 0) { e.press(i % 13, i % 3); e.moveBridge(i % 13, 0.4 + (i % 7) * 0.05); }
      if (i % 120 === 0) e.set({ path: ['string', 'one', 'two'][i / 120] });
      e.process(L, R, 128);
    }
  }
  run(m) {
    const e = this.e;
    if (m.type === 'pluck') { e.pluck(m.s, m.vel, m.opt); if (this.watch) this.hits.push({ s: m.s, x: Math.min(m.opt?.pluckPos ?? e.p.pluckPos, e.L[m.s] / 2), touch: m.opt?.touch ?? 0, t: currentTime }); }      // where the hands are, for the 3D view
    else if (m.type === 'rub') e.rub(m.s, m.vel, m.opt);
    else if (m.type === 'press') e.press(m.s, m.semis, m.time);
    else if (m.type === 'still') e.still(m.s);
    else if (m.type === 'land') e.land(m.s, m.speed, m.opt);                     // a finger of the left hand comes down on a string, and goes up again
    else if (m.type === 'lift') e.lift(m.s);
    else if (m.type === 'move') e.moveBridge(m.s, m.L);
    else if (m.type === 'fall') e.fall(m.s, m.vel);                              // a bridge falls over, and is put back
    else if (m.type === 'stand') e.stand(m.s, m.L);
    else if (m.type === 'hit') e.hit(m.s, m.speed, m.opt);                       // a dropped pick touches a string (0-12) or the wood (13)
    else if (m.type === 'set') e.set(m.params);
    else if (m.type === 'body') { e.silence(); e.burst = null; e.useBody(this.sized(this.bodies[m.body])); }
    else if (m.type === 'place' && this.floor) { const b = m.buffer ? placeBody(this.floor, m.buffer) : this.floor; this.bodies.mesh = this.order ? { ...b, modes: this.order.map(k => b.modes[k]) } : b; if (e.body.kind === 'mesh') { const K = e.K; e.silence(); e.burst = null; e.useBody(this.order ? { ...this.bodies.mesh, modes: this.bodies.mesh.modes.slice(0, K) } : this.bodies.mesh); } }      // on the floor, a stand or a desk
    else if (m.type === 'volume') this.volume = m.value;
    else if (m.type === 'watch') { this.watch = m.on; this.keep = m.keep ?? null; this.map = null; this.still = false; }
    else if (m.type === 'spare') this.spare = m.a;
    else if (m.type === 'few') { this.want = m.n; this.fit(); }
    else if (m.type === 'ease') this.ease = m.on;                                 // the page can still draw less, to give the sound more time
    else if (m.type === 'silence') { this.queue = []; e.silence(); }
  }
  // Phones: as many resonances as wanted (saving battery) and as the device can do. Fewer at once, more only while no string sounds.
  aim() { return Math.min(this.order.length, this.want || 1e9, this.most || 1e9); }
  sized(b) { return this.order && b.kind === 'mesh' ? { ...b, modes: b.modes.slice(0, this.aim()) } : b; }
  fit() { if (!this.order || this.e.body.kind !== 'mesh') return; const K = this.aim(), e = this.e, was = e.K; this.wider = K > e.K; if (K === e.K || this.wider && !e.asleep) return; e.burst = null; if (this.wider) e.useBody({ ...this.bodies.mesh, modes: this.bodies.mesh.modes.slice(0, K) }); else e.shrink(K); this.map = null; this.wider = false; this.port.postMessage({ uses: e.K, why: this.want && K === this.want ? 'battery' : was < e.K ? 'spare' : 'late' }); }
  // Phones: measures how long the work takes (the clock here counts whole milliseconds, so over two seconds). Too much: first the page draws less
  // (once), then the quietest resonances go, and when even 60 are too many it says so (stored notes then). Time to spare: resonances come back,
  // up to all 720, but never again as many as were once too many. The work grows as 176 + K resonances (timed in Safari's and Chrome's engines).
  balance() {
    const load = this.busy / (this.blocks * 128 / sampleRate * 1000); this.busy = this.blocks = 0; if (this.report) this.port.postMessage({ work: load, K: this.e.K }); if (!this.order) return; const K = this.e.K;
    if (load < .6) { this.bad = 0; const n = Math.min(this.order.length, Math.floor(.45 / Math.max(load, .05) * (176 + K) - 176), this.ceil ? Math.floor(.8 * this.ceil) : 1e9); if (n > K + 20 && K >= this.aim()) { this.most = n; this.fit(); } return; }
    if (this.ease) { this.ease = false; this.port.postMessage({ heavy: load }); return; }
    if (K > 60) { const n = Math.max(60, Math.round(K * Math.min(.7, .5 / load))); this.ceil = Math.min(this.ceil || 1e9, K); this.most = n; this.fit(); } else if (load > .85 && ++this.bad > 1) { this.bad = -1e9; this.port.postMessage({ slow: load }); }
  }
  // Where each calculated resonance goes in the list that the picture wants: all of them in their usual order, or only those in `keep`.
  places() { if (!this.order && !this.keep) return null; return this.map ??= Int32Array.from({ length: this.e.K }, (_, j) => { const k = this.order ? this.order[j] : j; return this.keep ? this.keep.indexOf(k) : k; }); }
  process(_, [[L, R]]) {
    if (this.over) return false; const t0 = this.order || this.report ? Date.now() : 0;
    if (this.wider && this.e.asleep) this.fit();
    while (this.queue.length && this.queue[0].at <= currentTime) { const n = this.queue.shift(); this.run(n); this.port.postMessage({ played: n.s, by: n.type, left: this.queue.length }); }
    const r = R ?? L, e = this.e, n = L.length;
    if (this.watch && n === 128) {                                              // 23 times a second: a burst of 8 blocks (21 ms) of the body's movement, then the waves on the strings
      const b = this.tick % 16; if (b === 0 && !(e.asleep && this.still)) { const K = this.keep?.length ?? (this.order ? 720 : e.K), size = e.lookSize(K), a = this.spare?.length === size ? this.spare : new Float32Array(size); this.spare = null; if (e.asleep || e.p.path === 'string') a.fill(0); if (this.keep || this.order) a.fill(0); e.burst = { a, n: 0, K, at: this.places() }; }
      const slept = e.asleep; e.process(L, r, n);
      if (b === 7 && e.burst) { const { a, K } = e.burst; e.burst = null; if (a.length === e.lookSize(K)) { this.still = slept; if (slept) a.fill(0); e.lookStrings(a, 256 * K); this.port.postMessage({ look: a, K, mesh: e.body.kind === 'mesh', t: currentTime - 0.008, still: slept, hits: this.hits.splice(0) }, [a.buffer]); } }
    } else { e.burst = null; e.process(L, r, n); }
    for (let i = 0; i < L.length; i++) { L[i] = soft(L[i] * this.volume); if (R) R[i] = soft(R[i] * this.volume); }
    if (++this.tick % 12 === 0) this.port.postMessage({ level: Float32Array.from(this.e.level), bend: Float32Array.from(this.e.bend) });
    if (t0 && !e.asleep) { this.busy += Date.now() - t0; if (++this.blocks >= 750) this.balance(); }
    return true;
  }
}
registerProcessor('koto', KotoProcessor);

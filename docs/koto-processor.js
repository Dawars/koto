// Audio thread: runs the koto engine and plays queued notes on time.
import { WasmKoto as KotoEngine } from './koto-wasm-engine.js';      // the engine in C (engine/koto.c); koto-engine.js is the same in JavaScript
import { meshBody, placeBody, sketchBody } from './koto-model.js';

const EASE = 180, CALM = 15;      // balance, below
const soft = x => { const a = Math.abs(x); return a < 0.7 ? x : Math.sign(x) * (0.7 + 0.28 * Math.tanh((a - 0.7) / 0.28)); };

// The big screen of "Play together" has two kotos and the band on this thread (`share`). Each koto alone would see only its own work and find it bearable, so here all of it is judged together.
// The work of a koto grows as 176 + K resonances (units). From what one unit costs follows what the thread has to do once every koto plays that sounded in the last REST seconds: more than HIGH, and all
// of them go down to the same number of resonances, so that AIM is left. That is known as soon as the second koto starts to play, before the thread is late. Time to spare: up again, while a koto is silent, to a little less than AIM, or to all resonances if these take no more than FULL (one koto on a core of a small ARM board).
const HIGH = .8, AIM = .65, FULL = .77, LATE = .95, LOST = 1.25, PART = 94, PARTS = 8, REST = 20, LEAST = 60, units = K => 176 + K;      // PART: blocks (a quarter of a second) that are measured together; two of them above LATE, or one above LOST, are enough to act, else PARTS of them (two seconds)
export class Hall {
  constructor() { this.kotos = new Set(); this.parts = []; this.cost = this.band = this.bad = 0; this.ceil = Infinity; this.at = -1; this.clear(); }
  clear() { this.busy = this.done = this.other = this.blocks = 0; }
  who() { return [...this.kotos].filter(k => currentTime - k.heard < REST); }
  sum(who) { return who.reduce((a, k) => a + units(k.e.K), 0); }
  tick() { if (this.at === currentTime) return; this.at = currentTime; if (this.blocks === PART) this.part(); this.blocks++; }
  play(k) { const was = currentTime - k.heard < REST; k.heard = currentTime; if (!was && this.cost && this.need() > HIGH) this.lower(); }      // before a koto calculates: one that was silent for long, or is new, joins the others
  work(k, ms) { this.tick(); this.busy += ms; this.done += units(k.e.K); }
  extra(ms) { this.tick(); this.other += ms; }                                    // the band (band-processor.js)
  need() { return this.band + this.cost * this.sum(this.who()); }
  part() {
    const t = this.blocks * 128 / sampleRate * 1000; if (this.done) this.parts.push({ cost: this.busy / this.done / (t / this.blocks), band: this.other / t, load: (this.busy + this.other) / t }); this.clear();
    const p = this.parts, lost = p.at(-1)?.load > LOST, late = lost || p.length > 1 && p.slice(-2).every(q => q.load > LATE), of = late ? p.slice(lost ? -1 : -2) : p, mean = n => of.reduce((a, q) => a + q[n], 0) / of.length; if (!p.length) return;
    this.cost = mean('cost'); this.band = mean('band'); if (!late && p.length < PARTS) return; this.parts = []; const need = this.need(), load = mean('load'); for (const k of this.kotos) if (k.report) k.port.postMessage({ work: load, K: k.e.K });
    if (need > HIGH) { this.ceil = Math.min(this.ceil, this.sum(this.who())); if (!this.lower() && ++this.bad > 1) { this.bad = -1e9; [...this.kotos][0].port.postMessage({ slow: need }); } } else { this.bad = 0; this.raise(this.who()); }
  }
  // Every koto gets the same number. Says whether any had some to give.
  lower() { const who = this.who(), n = Math.max(LEAST, Math.floor((AIM - this.band) / this.cost / who.length - 176)); let any = false; for (const k of who) if (n < k.e.K) { k.most = n; k.fit(); any = true; } else k.most = Math.min(k.most, n); return any; }
  raise(who) { if (!this.cost || !who.length) return; const all = who.reduce((a, k) => a + units(k.order.length), 0), room = this.band + this.cost * all <= FULL ? all : (AIM - .05 - this.band) / this.cost, n = Math.floor(Math.min(room, .8 * this.ceil) / who.length - 176); for (const k of who) if (n > k.e.K + 20 || n >= k.order.length && k.e.K < n) { k.most = n; k.fit(); } }      // never again as much as was once too much
  leave(k) { if (!this.kotos.delete(k)) return; this.parts = []; this.clear(); this.bad = 0; this.raise([...this.kotos]); }                                                              // the others have its time
}

class KotoProcessor extends AudioWorkletProcessor {
  constructor(o) {
    super();
    this.warmUp();
    const q = o.processorOptions; this.bodies = { sketch: sketchBody(), ...(q.mesh ? { mesh: meshBody(q.mesh) } : {}) }; this.floor = this.bodies.mesh;
    if (q.order && q.few && this.bodies.mesh) { const m = this.bodies.mesh; this.order = q.order; this.most = q.few; this.bodies.mesh = { ...m, modes: this.order.map(k => m.modes[k]) }; }      // phones: the resonances heard most, the loudest first; at the start `few` of them, more when the phone keeps up
    this.e = new KotoEngine(sampleRate, { lengths: q.lengths, body: this.sized(this.bodies[q.body]) });
    if (q.share && this.order) { this.hall = globalThis.KOTO_HALL ??= new Hall(); this.hall.kotos.add(this); this.heard = -Infinity; }
    this.busy = this.blocks = this.bad = this.late = this.calm = this.dips = 0; this.first = q.few || Infinity; this.queue = []; this.hits = []; this.tick = 0; this.volume = 1;
    this.port.onmessage = ({ data: m }) => {
      if (m.type === 'song') this.queue = m.notes.map(n => ({ ...n, at: (m.at0 ?? currentTime + 0.1) + n.t })).sort((a, b) => a.at - b.at);
      else if (m.type === 'add') { const t0 = Math.max(currentTime, m.at0 ?? 0); this.queue = this.queue.concat(m.notes.map(n => ({ ...n, at: t0 + n.t }))).sort((a, b) => a.at - b.at); }      // more notes while others are waiting
      else if (m.type === 'stop') this.queue = []; else if (m.type === 'quit') { this.over = true; this.hall?.leave(this); } else if (m.type === 'report') { this.report = m.on; this.busy = this.blocks = 0; }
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
  // Phones: measures how long the work takes, with that of the band (the clock here counts whole milliseconds, so over two seconds). A slow moment does not make a slow phone: a browser that compiles something,
  // or a slow core of the processor, can take three times as long for a while. So what comes back by itself goes first: resonances, down to EASE, which is hardly heard. Only when it is still too much does the page
  // draw less; after CALM times two seconds with time to spare it may draw everything again. Then the last resonances go, and when even 60 are too many it says so (stored notes then).
  // Time to spare: resonances come back, up to all 720, but not again as many as were too many (more than at the start: once, else twice). The work grows as 176 + K resonances (timed in Safari's and Chrome's engines).
  balance() {
    const t = this.blocks * 128 / sampleRate * 1000, band = (globalThis.KOTO_BAND ?? 0) / t, own = this.busy / t, load = own + band; this.busy = this.blocks = globalThis.KOTO_BAND = 0; if (this.report) this.port.postMessage({ work: load, K: this.e.K }); if (!this.order) return; const K = this.e.K;
    if (load < .6) {
      this.bad = this.late = 0; if (this.gave && load < .4) { if (++this.calm >= CALM) { this.gave = false; this.port.postMessage({ calm: load }); } } else this.calm = 0;
      const n = Math.min(this.order.length, Math.floor(Math.max(0, .45 - band) / Math.max(own, .05) * (176 + K) - 176), this.ceil ? Math.floor(.8 * this.ceil) : 1e9); if (n > K + 20 && K >= this.aim()) { this.most = n; this.fit(); } return;
    }
    this.late++; this.calm = 0; if (this.ease && this.late > 1 && K <= EASE) { this.ease = false; this.gave = true; this.port.postMessage({ heavy: load }); return; }
    if (K > 60) { const n = Math.max(K > EASE ? EASE : 60, Math.round(K * Math.min(.7, .5 / load))); if (this.late === 1 && (K > this.first || !this.ease || this.dips++)) this.ceil = Math.min(this.ceil || 1e9, K); this.most = n; this.fit(); } else if (load > .85 && ++this.bad > 1) { this.bad = -1e9; this.port.postMessage({ slow: load }); }
  }
  // Where each calculated resonance goes in the list that the picture wants: all of them in their usual order, or only those in `keep`.
  places() { if (!this.order && !this.keep) return null; return this.map ??= Int32Array.from({ length: this.e.K }, (_, j) => { const k = this.order ? this.order[j] : j; return this.keep ? this.keep.indexOf(k) : k; }); }
  process(_, [[L, R]]) {
    if (this.over) return false; const t0 = this.order || this.report ? Date.now() : 0;
    if (this.wider && this.e.asleep) this.fit();
    while (this.queue.length && this.queue[0].at <= currentTime) { const n = this.queue.shift(); this.run(n); this.port.postMessage({ played: n.s, by: n.type, left: this.queue.length }); }
    const r = R ?? L, e = this.e, n = L.length; if (this.hall && !e.asleep) this.hall.play(this);
    if (this.watch && n === 128) {                                              // 23 times a second: a burst of 8 blocks (21 ms) of the body's movement, then the waves on the strings
      const b = this.tick % 16; if (b === 0 && !(e.asleep && this.still)) { const K = this.keep?.length ?? (this.order ? 720 : e.K), size = e.lookSize(K), a = this.spare?.length === size ? this.spare : new Float32Array(size); this.spare = null; if (e.asleep || e.p.path === 'string') a.fill(0); if (this.keep || this.order) a.fill(0); e.burst = { a, n: 0, K, at: this.places() }; }
      const slept = e.asleep; e.process(L, r, n);
      if (b === 7 && e.burst) { const { a, K } = e.burst; e.burst = null; if (a.length === e.lookSize(K)) { this.still = slept; if (slept) a.fill(0); e.lookStrings(a, 256 * K); this.port.postMessage({ look: a, K, mesh: e.body.kind === 'mesh', t: currentTime - 0.008, still: slept, hits: this.hits.splice(0) }, [a.buffer]); } }
    } else { e.burst = null; e.process(L, r, n); }
    for (let i = 0; i < L.length; i++) { L[i] = soft(L[i] * this.volume); if (R) R[i] = soft(R[i] * this.volume); }
    if (++this.tick % 12 === 0) this.port.postMessage({ level: Float32Array.from(this.e.level), bend: Float32Array.from(this.e.bend) });
    if (this.hall) { if (!e.asleep) this.hall.work(this, Date.now() - t0); } else if (t0 && !e.asleep) { this.busy += Date.now() - t0; if (++this.blocks >= 750) this.balance(); }
    return true;
  }
}
registerProcessor('koto', KotoProcessor);

// The C engine (engine/koto.c, built into koto-wasm.js) behind the same face as KotoEngine of koto-engine.js, so that pages, the audio thread and the tests can use either.
// The iPhone app runs the same C natively. test/c-engine.test.mjs plays both engines side by side and checks that they sound the same.
import { kotoWasm } from './koto-wasm.js';
import { DEFAULTS, NS, NP, sketchBody, tuningLengths, freqFor } from './koto-model.js';

const KEYS = ['tanDelta', 'stringLoss', 'airLoss', 'pluckPos', 'pluckAngle', 'pluckForce', 'release', 'mobility', 'bodyQ', 'jointLoss', 'scrape', 'rubForce', 'rubRidge', 'rubUneven', 'rubEdge', 'rubLow', 'rubHiss', 'rubRise', 'rubTug', 'rubHold', 'hiss', 'footStiff', 'bridgeQ'];
const OWN = ['pluckForce', 'pluckAngle', 'pluckPos', 'release', 'scrape', 'touch', 'touchTime', 'contact', 'grip', 'rattle'];
const PATHS = { string: 0, one: 1, two: 2 }, JIS = { plastic: 0, ivory: 1 };
// koto.h: koto_get and koto_addr
const G = { ASLEEP: 0, K: 1, KIND: 2, FALLEN: 3, TIPPED: 4, TIP: 5, TIP_LEFT: 6, DOWN: 7, DOWN_STILL: 8, EX_RUB: 9, W: 10, PER: 11, L: 12, BEND: 13, LEVEL: 14, U: 15, YP: 16, MODE_F: 17, RUBBING: 18, D: 19 };
const A = { LEVEL: 0, BEND: 1, L: 2, PER: 3, MF: 4, MMASS: 5, MQ: 6, MWOOD: 7, MRAD: 8, MAIR: 9, MAL: 10, MBL: 11, MAR: 12, MBR: 13, MTOP: 14, MX0: 15, MDX: 16, MNX: 17, MTAB: 18, MRADL: 19, MRADR: 20, MM: 21, MN: 22, MISAIR: 23, U: 24, YP: 25 };
const FULL = 720, BASE = 1024;

export class WasmKoto {
  constructor(fs, { body = sketchBody(), lengths = tuningLengths('hirajoshi'), Kmax = FULL, make = kotoWasm, strings = NS, params = null } = {}) {      // make, strings, params: another build of the engine with its own settings (bass-koto.js)
    this.fs = fs; this.p = { ...DEFAULTS }; this.Kmax = Math.max(Kmax, body.modes.length);
    const size = 0; const x = make(BASE); this.NS = strings; this.x = x; const need = x.koto_size(this.Kmax); this.top = BASE + need; this.grow(this.top + 4 * 65536);
    this.k = x.koto_init(BASE, this.Kmax, fs); this.files = new Map(); this.burstOn = null; this.outN = 0; void size;
    this.args = this.take(256); this.pk = this.take(256); this.lens = this.take(8 * strings);
    this.f64(this.lens, strings).set(lengths); x.koto_lengths(this.k, this.lens);
    this.useBody(body); if (params) this.set(params);
  }
  // ---- memory ----
  grow(n) { const m = this.x.memory, have = m.buffer.byteLength; if (n > have) m.grow(Math.ceil((n - have) / 65536)); }
  take(n) { const at = this.top = (this.top + 15) & ~15; this.top += n; this.grow(this.top); return at; }
  f64(at, n) { return new Float64Array(this.x.memory.buffer, at, n); }
  f32(at, n) { return new Float32Array(this.x.memory.buffer, at, n); }
  i32(at, n) { return new Int32Array(this.x.memory.buffer, at, n); }
  addr(what) { return this.x.koto_addr(this.k, what); }
  get(what, i = 0) { return this.x.koto_get(this.k, what, i); }
  file(buffer) { let at = this.files.get(buffer); if (at === undefined) { at = this.take(buffer.byteLength); new Uint8Array(this.x.memory.buffer, at, buffer.byteLength).set(new Uint8Array(buffer)); this.files.set(buffer, at); } return at; }
  // ---- the body ----
  useBody(body) {
    const K = body.modes.length; if (K > this.Kmax) throw Error(`more resonances (${K}) than room for ${this.Kmax}`);
    for (const q of body.modes) if (q.tab) this.file(q.tab.buffer);      // first: copying a file may grow the memory, which ends every view of it
    const rows = {}; for (const [n, a] of Object.entries(A)) if (/^M/.test(n)) rows[n] = a; const at = n => this.addr(rows[n]), d = n => this.f64(at(n), K), i = n => this.i32(at(n), K);
    const F = d('MF'), M = d('MMASS'), Q = d('MQ'), W = d('MWOOD'), R = d('MRAD'), AI = d('MAIR'), aL = d('MAL'), bL = d('MBL'), aR = d('MAR'), bR = d('MBR'), TOP = d('MTOP'), X0 = d('MX0'), DX = d('MDX'), RL = d('MRADL'), RR = d('MRADR');
    const NX = i('MNX'), TAB = i('MTAB'), MM = i('MM'), MN = i('MN'), AIR = i('MISAIR');
    body.modes.forEach((q, j) => {
      F[j] = q.f; M[j] = q.mass ?? 1; Q[j] = q.Q ?? 0; W[j] = q.wood ?? 0; R[j] = q.rad ?? 0; AI[j] = typeof q.air === 'number' ? q.air : 0; aL[j] = q.aL ?? 0; bL[j] = q.bL ?? 0; aR[j] = q.aR ?? 0; bR[j] = q.bR ?? 0;
      TOP[j] = q.top ?? 0; X0[j] = q.x0 ?? 0; DX[j] = q.dx ?? 1; RL[j] = q.radL ?? 0; RR[j] = q.radR ?? 0; NX[j] = q.NX ?? 0; MM[j] = q.m ?? 0; MN[j] = q.n ?? 0; AIR[j] = q.air === true ? 1 : 0;
      TAB[j] = q.tab ? this.file(q.tab.buffer) + q.tab.byteOffset : 0;
    });
    this.x.koto_use_body(this.k, K, body.kind === 'mesh' ? 1 : 0); this.body = body; this.modes = body.modes;
  }
  shrink(K) { this.x.koto_shrink(this.k, K); this.body = { ...this.body, modes: this.modes.slice(0, K) }; this.modes = this.body.modes; }
  set(params) {
    Object.assign(this.p, params); const v = this.f64(this.args, KEYS.length); KEYS.forEach((n, i) => { v[i] = this.p[n]; });
    this.i32(this.args + 8 * KEYS.length, 2).set([JIS[this.p.ji] ?? 0, PATHS[this.p.path] ?? 2]); this.x.koto_set(this.k, this.args);
  }
  // ---- playing ----
  pluck(s, vel = 1, opt = {}) {
    const v = this.f64(this.pk, 20); OWN.forEach((n, i) => { v[i] = opt[n] ?? NaN; v[10 + i] = opt.times?.[n] ?? 1; }); this.x.koto_pluck(this.k, s, vel, this.pk);
  }
  press(s, semis, time = 0.025) { this.x.koto_press(this.k, s, semis, time); }
  moveBridge(s, L, now = false) { this.x.koto_move(this.k, s, L, now ? 1 : 0); }
  land(s, speed = NaN, { at = NaN, time = NaN, hard = NaN, drag = NaN, mute = false } = {}) { this.x.koto_land(this.k, s, speed, at, time, hard, drag); if (mute) this.still(s); }
  lift(s) { this.x.koto_lift(this.k, s); }
  still(s, time = NaN) { this.x.koto_still(this.k, s, time); }
  rub(s, vel = 1, { time = NaN, from = NaN, to = NaN, speed = NaN } = {}) { this.x.koto_rub(this.k, s, vel, time, from, to, speed); }
  fall(s, vel = NaN) { this.x.koto_fall(this.k, s, vel); }
  stand(s, L = NaN) { this.x.koto_stand(this.k, s, L); }
  hit(s, speed = NaN, { at = NaN } = {}) { this.x.koto_hit(this.k, s, speed, at); }
  silence() { this.x.koto_silence(this.k); }
  process(outL, outR, n = outL.length) {
    if (n > this.outN) { this.outN = n; this.oL = this.take(4 * n); this.oR = this.take(4 * n); }
    const q = this.burst; if (q) { if (q !== this.burstOn) { this.burstOn = q; if (q.a.length > (this.bASize ?? 0)) { this.bASize = q.a.length; this.bA = this.take(4 * q.a.length); } if (q.at) { if (q.at !== this.atWas) { if (q.at.length > (this.bAtSize ?? 0)) { this.bAtSize = q.at.length; this.bAt = this.take(4 * q.at.length); } this.i32(this.bAt, q.at.length).set(q.at); this.atWas = q.at; this.f32(this.bA, q.a.length).fill(0); /* else resonances that are no longer calculated would show their last movement for ever */ } } this.x.koto_burst(this.k, this.bA, q.K, q.at ? this.bAt : 0); this.bFrom = 0; } }
    else if (this.burstOn) { this.burstOn = null; this.x.koto_burst(this.k, 0, 0, 0); }
    this.x.koto_process(this.k, this.oL, this.oR, n); outL.set(this.f32(this.oL, n)); outR.set(this.f32(this.oR, n));
    if (q) { const m = this.x.koto_burst_n(this.k); if (m > q.n) q.a.set(this.f32(this.bA + 4 * q.n, m - q.n), q.n); q.n = m; }
  }
  // ---- what the pages and the tests look at ----
  lookSize(K = this.K) { return this.x.koto_look_size(this.k, K); }
  lookStrings(a, o) { const n = this.lookSize(0); if (!this.look) this.look = this.take(4 * n); const end = this.x.koto_look_strings(this.k, this.look, 0); a.set(this.f32(this.look, end), o); return o + end; }
  stringEnergy() { return this.x.koto_energy(this.k); }
  pitch(s) { return freqFor(this.L[s], this.bend[s]); }
  get asleep() { return !!this.get(G.ASLEEP); }
  get K() { return this.get(G.K); }
  get fallen() { return this.get(G.FALLEN); }
  get tipped() { return this.get(G.TIPPED); }
  get rubbing() { return this.get(G.RUBBING); }
  get w() { return this.get(G.W); }
  get tips() { return Array.from({ length: this.NS }, (_, s) => this.get(G.TIP, s) ? { left: this.get(G.TIP_LEFT, s) } : null); }
  get down() { return Array.from({ length: this.NS }, (_, s) => this.get(G.DOWN, s) ? { still: !!this.get(G.DOWN_STILL, s) } : null); }
  get ex() { return Array.from({ length: this.NS }, (_, s) => ({ rub: this.get(G.EX_RUB, s) })); }
  get L() { return this.f64(this.addr(A.L), this.NS); }
  get bend() { return this.f64(this.addr(A.BEND), this.NS); }
  get level() { return this.f64(this.addr(A.LEVEL), this.NS); }
  get per() { return this.f64(this.addr(A.PER), 4 * this.NS); }
  get u() { return this.f64(this.addr(A.U), this.K); }
  get yp() { return this.f64(this.addr(A.YP), this.K); }
}

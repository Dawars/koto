// Real-time koto: 13 strings x 2 directions x 2 segments (digital waveguides) joined to a modal body.
// The bridge equations are solved exactly on every sample, so the body cannot add energy to the strings.
import { WAVE, FALL, PICK, TIP, bridgeLoad, jiBody, NS, NP, GEOM, DEFAULTS, Z0, G_HIGH, F_HIGH, sketchBody, modeQ, portShape, lossFilter, stiffFilter, waveSpeed, freqFor, tuningLengths } from './koto-model.js';
import { kernel } from './modal-kernel.js';

const SIZE = 4096, MASK = SIZE - 1, NW = NP * 2;   // waveguides: plucked side 0..25, far side 26..51

export { WAVE }; export const BURST = 256;
const inc2 = (v, p) => v[p] + v[NP + p];

export class KotoEngine {
  constructor(fs, { body = sketchBody(), lengths = tuningLengths('hirajoshi') } = {}) {
    this.fs = fs; this.p = { ...DEFAULTS };
    this.buf = Array.from({ length: NW }, () => new Float64Array(SIZE)); this.w = 0;
    for (const n of ['lp', 'la', 'lb', 'd', 'dT', 'in', 'sa', 'x1', 'y1', 'y2', 'per', 'turn']) this[n] = new Float64Array(NW);
    for (const n of ['inc', 'vb', 'rhs', 'hx', 'hy', 'am', 'as', 'ak', 'al', 'ga', 'Dq', 'hm', 'hs', 'be', 'vn']) this[n] = new Float64Array(NP);
    this.inv = new Float64Array(NP * NP); this.mat = Array.from({ length: NP }, () => new Float64Array(2 * NP));
    this.L = Float64Array.from(lengths); this.LT = Float64Array.from(lengths);
    this.bend = new Float64Array(NS); this.bendT = new Float64Array(NS); this.bendK = new Float64Array(NS).fill(0.025);
    this.touch = Array.from({ length: NS }, () => ({ n: 0, fade: 1, a: 0, b: 0, rho: 0 }));
    this.ex = Array.from({ length: NS }, () => ({ on: false, n: 0, up: 0, down: 0, tail: 0, amp: 0, rub: 0, grip: 0, rattle: 0, cV: 0, cH: 0, comb: 0, z1: 0, z2: 0, hist: new Float64Array(512) }));
    this.rubs = Array.from({ length: NS }, () => ({ on: false, n: 0, len: 1, amp: 0, steady: 0, way: 0, v: 0, x: 0, from: 0, to: 0, rho: 0, ridge: 0, next: 1, click: 0, c0: 0, c1: 0, c2: 0, lift: 0 })); this.rubbing = 0;
    this.down = new Array(NS).fill(null); this.fallen = 0; this.slack = new Float64Array(NS); this.fallHiss = [0, 0]; this.hits = []; this.tips = new Array(NS).fill(null); this.tipped = 0; this.clacks = []; this.clackF = 0; this.clackHp = new Float64Array(4);
    this.level = new Float64Array(NS); this.seed = 1; this.quiet = 0; this.asleep = true;
    this.hpA = Math.exp(-2 * Math.PI * F_HIGH / fs); this.hiL = Float64Array.from({ length: NP }, (_, i) => Math.cos(i * 2.4)); this.hiR = Float64Array.from({ length: NP }, (_, i) => Math.cos(i * 2.4 + 1.1));
    this.useBody(body);
    for (let s = 0; s < NS; s++) this.tune(s, true);
  }
  // Each bridge is a mass on a damped spring (the feet on soft wood), one pair up-down and one sideways. Trapezoidal rule, so it
  // stores and loses energy but never makes any. Seen from the body it is again "force = Dq * (incoming - body velocity)".
  setBridge() {
    const { bridgeQ } = this.p, D = 2 * Z0, dt = 1 / this.fs, ji = Array.from({ length: NS }, (_, s) => jiBody(s, this.p));
    for (let p = 0; p < NP; p++) {
      const { k, m } = ji[p % NS][p < NS ? 'up' : 'side'], w = Math.sqrt(k / m);   // weight and give of the real bridge shape
      const a = dt / (2 * m), s = k * dt / 2 + m * w / bridgeQ, q = 1 / (1 + a * D + a * s);
      this.am[p] = a; this.as[p] = s; this.ak[p] = k * dt / 2; this.al[p] = q; this.ga[p] = q * a * s; this.Dq[p] = s * (1 - q * a * s);
      if (this.down[p % NS]) for (const n of ['am', 'as', 'ak', 'al', 'ga', 'Dq']) this[n][p] = 0;      // a fallen bridge no longer joins string and body
    }
  }
  // Load a body into the kernel's memory: shapes (K x 28), then 12 rows of K numbers, then the small exchange arrays.
  useBody(body) {
    this.body = body; this.modes = body.modes; const K = this.K = body.modes.length, o1 = K * 112, o2 = o1 + 96 * K, k = this.k = kernel(o2 + 8192), m = k.memory.buffer;
    this.phi = new Float32Array(m, 0, K * 28); const row = i => new Float64Array(m, o1 + 8 * K * i, K);
    [this.g, this.c1, this.c2, this.s1, this.s2, this.u, this.yp, this.wr, this.aL, this.bL, this.aR, this.bR] = Array.from({ length: 12 }, (_, i) => row(i));
    this.o = { c: o1, s1: o1 + 24 * K, F: o2, vh: o2 + 128, out: o2 + 256, A: o2 + 1024 };
    this.F = new Float32Array(m, o2, 28); this.vh = new Float32Array(m, o2 + 128, 28); this.out = new Float64Array(m, o2 + 256, 2); this.A = new Float32Array(m, o2 + 1024, 784);
    const mesh = body.kind === 'mesh', scale = mesh ? OUT_MESH : OUT_SKETCH;
    body.modes.forEach((q, i) => { this.wr[i] = Math.PI * q.f / this.fs; this.aL[i] = scale * (mesh ? q.aL : q.radL); this.aR[i] = scale * (mesh ? q.aR : q.radR); this.bL[i] = mesh ? -scale * q.bL : 0; this.bR[i] = mesh ? -scale * q.bR : 0; });
    this.setBody();
  }
  // Goes on with only the first K resonances of the list, without a click: for a device that cannot keep up.
  shrink(K) { const was = ['s1', 's2', 'u', 'yp'].map(n => this[n].slice(0, K)), body = { ...this.body, modes: this.modes.slice(0, K) }; this.useBody(body); ['s1', 's2', 'u', 'yp'].forEach((n, i) => this[n].set(was[i])); }
  set(params) {
    const body = ['mobility', 'bodyQ', 'jointLoss', 'ji', 'footStiff', 'bridgeQ'].some(q => q in params), loss = 'tanDelta' in params || 'stringLoss' in params || 'airLoss' in params;
    Object.assign(this.p, params);
    if (body) this.setBody();
    if (loss) for (let s = 0; s < NS; s++) this.tune(s);
  }
  moveBridge(s, L, now = false) {
    this.LT[s] = Math.min(GEOM.maxL, Math.max(GEOM.minL, L));
    if (now || this.asleep) { this.L[s] = this.LT[s]; this.setPort(s); this.solve(); this.tune(s, true); }
  }
  press(s, semis, time = 0.025) { this.bendT[s] = Math.min(4, Math.max(-2, semis)) + this.slack[s]; this.bendK[s] = Math.max(0.005, time); if (this.asleep) { this.bend[s] = this.bendT[s]; this.tune(s, true); } }
  pluck(s, vel = 1, opt = {}) {                          // opt: other settings for this pluck only; opt.times: factors on the koto's own settings
    const own = { ...this.p, ...opt }; for (const k in opt.times) own[k] *= opt.times[k];
    const { pluckForce, pluckAngle, pluckPos, release, scrape, touch = 0, touchTime = 0.09, contact = 4, grip = 0, rattle = 0 } = own, e = this.ex[s], fs = this.fs, a = pluckAngle * Math.PI / 180;
    const pos = Math.min(pluckPos, this.L[s] * 0.5);
    e.on = true; e.n = 0; e.up = Math.max(1, Math.round(contact * 1e-3 * fs)); e.down = Math.max(2, release * 1e-3 * fs * (1.6 - 0.6 * vel));
    e.amp = vel * pluckForce / (2 * Z0); e.cV = Math.sin(a); e.cH = Math.cos(a);
    e.comb = Math.min(500, 2 * pos / waveSpeed(this.bend[s]) * fs); e.rub = scrape * e.amp; e.tail = Math.round(0.004 * fs); e.hist.fill(0);
    // Fast repeated strokes: the pick lies on the string for `contact` ms before it lets go. grip 0-1: how hard it drags there. That takes the high
    // tones out of the old note and lets the low ones live on (without grip the old note is muted altogether). rattle: noise of pick and string meanwhile.
    e.grip = grip; e.rattle = rattle * e.amp; e.z2 = 0; if (e.rattle) e.tail = Math.round(0.008 * fs);
    // Harmonic: a finger rests lightly `touch` of the way along the plucked side. It drags on the string there, so only partials with a
    // still point under the finger survive. a and b are where the two passing waves are in the delay line at that spot.
    this.touch[s].n = 0;
    if (touch > 0 && this.tips[s]) { const h = this.tips[s], n = Math.round((0.004 + touchTime) * fs); if (h.left < 0 || h.left > n) h.left = n; }      // a finger that rests there leaves as soon as the string sings
    if (touch > 0) this.rest(s, touch, 0.004 + touchTime);
    this.asleep = false; this.quiet = 0;
  }
  rest(s, touch, time) { const h = this.touch[s], P = 2 * this.L[s] / waveSpeed(this.bend[s]) * this.fs, gap = P * (1 - touch); h.a = Math.max(0, Math.min(P * touch / 2, Math.min(this.d[s], this.d[NS + s]) - gap - 5)); h.b = h.a + gap; h.rho = 0.5; h.fade = Math.round(0.02 * this.fs); h.n = Math.round(time * this.fs); }
  // A finger of the left hand lands on string s at `speed` m/s, `at` of the way along the plucked side, and stays there until `lift` (or `time` seconds). Nobody
  // plucks: only the landing sounds, a soft tap in which both halves of the string ring, an octave higher when it is the middle. A pluck meanwhile gives a harmonic.
  land(s, speed = TIP.speed, { at = 0.5 + TIP.off / this.L[s], time = 0, hard = TIP.hard, drag = TIP.drag, mute = false } = {}) {
    if (this.down[s]) return; if (!this.tips[s]) this.tipped++;
    this.rest(s, 0.5, 0.15);      // it stops a string that still rings, all but the octave
    this.tips[s] = { at: Math.min(0.8, Math.max(0.15, at)), v: speed, deep: 0, hard, drag, left: time ? Math.round(time * this.fs) : -1 }; this.asleep = false; this.quiet = 0; if (mute) this.still(s);      // mute: the octave as well
  }
  lift(s) { const h = this.tips[s]; if (h) h.left = 0; }
  // A hand rests on string s and stops it, like the finger of a harmonic, but at a spot where none of the strong partials stands still.
  still(s, time = 0.4) {
    const h = this.touch[s], P = 2 * this.L[s] / waveSpeed(this.bend[s]) * this.fs, gap = P * 0.62; if (this.asleep || this.down[s]) return;
    h.a = Math.max(0, Math.min(P * 0.19, Math.min(this.d[s], this.d[NS + s]) - gap - 5)); h.b = h.a + gap; h.rho = 0.5; h.fade = Math.round(0.05 * this.fs); h.n = Math.round(time * this.fs);
  }
  // A scrape: the side of the pick runs along the string, `from` to `to` (metres from the fixed bridge) in `time` seconds. The string is a rope of
  // four strands, so the pick clicks over one ridge every rubRidge metres: speed / spacing is the pitch of the whoosh, and it glides with the hand.
  // Meanwhile the pick keeps the string still where it lies. Only when it leaves does the string ring.
  // speed (m/s): the hand keeps moving that fast (free play, where the next piece follows). Without it the hand starts, races and leaves by itself.
  rub(s, vel = 1, { time = 0.09, from = 0.03, to = 0.15, speed = 0 } = {}) {
    const r = this.rubs[s], old = r.on, inside = x => Math.min(0.3 * this.L[s], Math.max(0.02, x)); if (!old) { r.v = r.rho = r.click = r.c0 = r.c1 = r.c2 = r.ridge = 0; r.next = 1; r.x = inside(from); }
    Object.assign(r, { on: true, n: 0, len: Math.max(1, Math.round(time * this.fs)), amp: vel, steady: speed, way: Math.abs(to - from) / time, from: r.x, to: inside(to), lift: Math.round(0.02 * this.fs) });
    this.rubbing = NS; this.asleep = false; this.quiet = 0;
  }
  // The bridge of string s falls over. vel 0-1: how hard it is knocked. Afterwards the string is free from end to end (about 110 Hz) until `stand`.
  fall(s, vel = 0.5) {
    if (this.down[s]) return; const b = bridgeLoad(s, this.L[s]), c = waveSpeed(this.bend[s]) * FALL.loud;
    // From now on the waves are counted from the straight line between the string's ends. Seen from there the bridge holds the string up: a standing triangle, which is the energy that is set free.
    for (const [q, L] of [[s, this.L[s]], [NP + s, GEOM.total - this.L[s]]]) { const v = c * b.height / (2 * L); for (let i = 0; i < SIZE; i++) this.buf[q][i] += v; for (const a of [this.lp, this.x1, this.y1, this.y2]) a[q] += v; }
    this.down[s] = { ...b, head: c * b.height / (2 * this.L[s]), tail: c * b.height / (2 * (GEOM.total - this.L[s])), tips: true, lean: 0.03, turn: (0.3 + 2.7 * vel) / b.H, y: b.height, hit: 0, knock: 0, lift: 0, hx: 0, hy: 0, gx: 0, gy: 0 };
    this.fallen++; this.ex[s].on = this.rubs[s].on = false; this.touch[s].n = 0; if (this.tips[s]) { this.tips[s] = null; this.tipped--; } this.slack[s] = b.slack; this.bendT[s] += b.slack; this.bendK[s] = 0.01; this.setPort(s); this.setBridge(); this.solve(); this.hold(s); this.asleep = false; this.quiet = 0;
  }
  // The bridge is put back under the string, at L if given. The hand stops the string first (25 ms).
  stand(s, L = this.LT[s]) { const d = this.down[s]; if (!d) return this.moveBridge(s, L); this.LT[s] = Math.min(GEOM.maxL, Math.max(GEOM.minL, L)); if (this.asleep) this.up(s); else d.lift ||= 1; }
  up(s) {
    this.down[s] = null; this.fallen--; this.slack[s] = 0; this.bend[s] = this.bendT[s] = 0; this.L[s] = this.LT[s]; this.hold(s);
    for (const q of [s, NS + s, NP + s, NP + NS + s]) { this.buf[q].fill(0); for (const a of [this.lp, this.x1, this.y1, this.y2]) a[q] = 0; } this.setPort(s); this.setBridge(); this.solve(); this.tune(s, true); if (!this.fallen) this.F.fill(0, NP);
  }
  hold(s) { for (const p of [s, NS + s]) for (const a of [this.hx, this.hy, this.hm, this.hs]) a[p] = 0; }
  // A dropped pick hits string s (0-12) or the wood (13) at `speed` m/s. at: metres from the fixed bridge.
  hit(s, speed = 0.5, { at = PICK.at } = {}) {
    if (s >= NS) this.clacks.push({ n: 0, f: PICK.mass * PICK.even(speed) * (1 + PICK.bounce) * Math.PI / (2 * PICK.knock) });
    else this.hits.push({ s, at: Math.min(at, 0.45 * this.L[s]), v: PICK.even(speed), deep: 0, n: 0 });
    this.asleep = false; this.quiet = 0;
  }
  silence() { this.hits = []; this.tips.fill(null); this.tipped = 0; this.clacks = []; this.clackF = 0; this.clackHp.fill(0); this.F.fill(0, NP); for (const d of this.down) if (d) { d.tips = false; d.still = true; d.head = d.tail = d.knock = d.hx = d.hy = d.gx = d.gy = 0; } for (const b of this.buf) b.fill(0); for (const a of [this.lp, this.x1, this.y1, this.y2, this.s1, this.s2, this.u, this.yp, this.hx, this.hy, this.hm, this.hs, this.level]) a.fill(0); for (const e of this.ex) e.on = false; for (const h of this.touch) h.n = 0; for (const r of this.rubs) r.on = false; }

  // ---- coefficients ----
  tune(s, now = false) {
    const c = waveSpeed(this.bend[s]);
    for (const side of [0, 1]) {
      const L = side ? GEOM.total - this.L[s] : this.L[s], f = lossFilter(c / (2 * L), this.p.tanDelta, this.fs, this.p.stringLoss, this.p.airLoss), q = stiffFilter(c / (2 * L), L, this.fs, f);
      for (const pol of [0, 1]) {
        const i = side * NP + pol * NS + s;
        this.la[i] = f.a; this.lb[i] = f.b; this.dT[i] = 2 * L / c * this.fs - f.delay - q.delay; this.sa[i] = q.a; this.per[i] = 2 * L / c * this.fs;
        if (now) this.d[i] = this.dT[i];
      }
    }
  }
  setPort(s) {
    if (this.down[s]) {      // forces of a fallen bridge: where it stood and where its top lands
      const at = (k, x) => portShape(this.modes[k], s, x)[0];
      for (let k = 0; k < this.K; k++) { const o = k * 28; this.phi[o + s] = at(k, this.L[s]); this.phi[o + NS + s] = at(k, this.L[s] + this.down[s].H); } return;
    }
    for (let k = 0; k < this.K; k++) { const [v, h] = portShape(this.modes[k], s, this.L[s]); this.phi[k * 28 + s] = v; this.phi[k * 28 + NS + s] = h; } }
  setBody() {
    const { fs } = this, { mobility } = this.p;
    for (let k = 0; k < this.K; k++) {
      const m = this.modes[k], w = 2 * Math.PI * m.f, Q = modeQ(m, this.p), r = Math.exp(-w / (2 * Q * fs)), g = mobility * Q * (1 - r * r) / (2 * w * m.mass);
      if (this.g[k] > 0) { this.s1[k] *= g / this.g[k]; this.s2[k] *= g / this.g[k]; }
      this.g[k] = g; this.c1[k] = 2 * r * Math.cos(w / fs); this.c2[k] = r * r;
    }
    for (let s = 0; s < NS; s++) this.setPort(s);
    for (let k = 0; k < this.K; k++) { this.phi[k * 28 + NP] = portShape(this.modes[k], 6, 0)[0]; this.phi[k * 28 + NP + 1] = portShape(this.modes[k], 6, GEOM.total)[0]; }      // the board at the two ends of the strings: only for a string without a bridge and a dropped pick
    this.setBridge(); this.solve();
  }
  solve() {                                             // inverse of I + Y0*D, D = 2*Z0
    const A = this.mat, { inv, Dq } = this, q = (1 + this.hpA) / 2 * this.p.mobility;
    this.k.gram(0, this.o.c, this.o.A, this.K, 1);
    for (let a = 0; a < NP; a++) { A[a].fill(0); for (let b = 0; b < NP; b++) A[a][b] = this.A[a * 28 + b] * Dq[b]; A[a][a] += 1 + q * Dq[a] * G_HIGH[a < NS ? 0 : 1]; A[a][NP + a] = 1; }
    for (let i = 0; i < NP; i++) {                      // no pivoting needed: the matrix is I plus a positive one
      const R = A[i], q = 1 / R[i]; for (let k = i; k < 2 * NP; k++) R[k] *= q;
      for (let j = 0; j < NP; j++) if (j !== i) { const S = A[j], t = S[i]; if (t) for (let k = i; k < 2 * NP; k++) S[k] -= t * R[k]; }
    }
    for (let a = 0; a < NP; a++) for (let b = 0; b < NP; b++) inv[a * NP + b] = A[a][NP + b];
  }
  glide(n) {                                            // once per block: move bridges and tension smoothly
    let moved = false; const kL = 1 - Math.exp(-n / (0.02 * this.fs)), bk = this.bendK;
    for (let s = 0; s < NS; s++) {
      const dL = this.LT[s] - this.L[s], dB = this.bendT[s] - this.bend[s]; if (!dL && !dB) continue;
      if (dL) { this.L[s] = Math.abs(dL) < 1e-5 ? this.LT[s] : this.L[s] + kL * dL; this.setPort(s); moved = true; }
      if (dB) this.bend[s] = Math.abs(dB) < 1e-4 ? this.bendT[s] : this.bend[s] + (1 - Math.exp(-n / (bk[s] * this.fs))) * dB;
      this.tune(s);
    }
    if (moved) this.solve();
  }

  // ---- audio ----
  process(outL, outR, n = outL.length) {
    if (this.asleep) { outL.fill(0); outR.fill(0); return; }
    if (this.rubbing) { const { fs, p } = this, pole = hz => 1 - Math.exp(-2 * Math.PI * hz / fs); this.rubK = { RISE: 1 - Math.exp(-1 / (p.rubRise * 1e-3 * fs)), EDGE: pole(p.rubEdge), LOW: pole(p.rubLow), STEP: 1 / (p.rubRidge * fs), TUG: 0.001 * fs }; }
    this.glide(n); for (let q = 0; q < NW; q++) this.turn[q] = (this.turn[q] + n / this.per[q]) % 1;
    const { buf, d, dT, lp, la, lb, sa, x1, y1, y2, inv, inc, vh, vb, F, rhs, K, ex, level, k, o, out, hx, hy, hpA, hiL, hiR, am, as, ak, al, ga, Dq, hm, hs, be, vn, touch } = this, vin = this.in;
    const D = 2 * Z0, gm = this.p.mobility, hb = (1 + hpA) / 2, hissV = this.p.hiss * OUT_HIGH, path = this.p.path, two = path === 'two', body = path !== 'string';
    let w = this.w, peak = 0; const lv = 1 - Math.exp(-1 / (0.03 * this.fs)), rattleK = 1 - Math.exp(-2 * Math.PI * (1000) / this.fs);
    for (let i = 0; i < n; i++) {
      // 1. waves arriving at each bridge
      for (let q = 0; q < NW; q++) {
        if (d[q] !== dT[q]) { const e = dT[q] - d[q]; d[q] = Math.abs(e) < 1e-6 ? dT[q] : d[q] + e * 0.01; }
        const B = buf[q], j = Math.floor(d[q]) - 1, f = d[q] - j, r = w - j;    // cubic Lagrange, 1 <= f < 2
        const f1 = f - 1, f2 = f - 2, f3 = f - 3;
        const x = -f1 * f2 * f3 / 6 * B[r & MASK] + f * f2 * f3 / 2 * B[(r - 1) & MASK] - f * f1 * f3 / 2 * B[(r - 2) & MASK] + f * f1 * f2 / 6 * B[(r - 3) & MASK];
        const z = lb[q] * x + la[q] * lp[q], a = sa[q]; lp[q] = z;
        const p1 = a * z + x1[q] - a * y1[q]; x1[q] = z; const p2 = a * p1 + y1[q] - a * y2[q]; y1[q] = p1; y2[q] = p2; vin[q] = -p2;   // stiffness
      }
      // 2. plucks: slow pull, quick release, seen directly and after reflecting from the fixed bridge
      for (let s = 0; s < NS; s++) {
        const e = ex[s]; if (!e.on) continue;
        const t = e.n++; let a = 0;
        if (t < e.up) {
          a = 0.5 - 0.5 * Math.cos(Math.PI * t / e.up);
          if (e.grip) for (let q = s; q < NP; q += NS) { const D = this.per[q] - e.comb, j = Math.floor(D), f = D - j, B = buf[q]; vin[q] -= e.grip * (vin[q] + (1 - f) * B[(w - j) & MASK] + f * B[(w - j - 1) & MASK]); }   // drag at the pick: the two passing waves there are pulled together
          else { vin[s] *= 0.75; vin[NS + s] *= 0.75; }  // the pick mutes the old note
        }
        else if (t < e.up + e.down) a = 0.5 + 0.5 * Math.cos(Math.PI * (t - e.up) / e.down);
        a *= e.amp;
        if (e.rub > 0) {                                // the pick scrapes over the string as it slips off
          this.seed = (this.seed * 48271) % 2147483647; const r = this.seed / 1073741823.5 - 1, rel = t - e.up;
          const env = rel < 0 ? Math.max(0, 1 + rel / (0.0015 * this.fs)) ** 2 : Math.exp(-rel / (0.0007 * this.fs));
          a += e.rub * env * (r - e.z1); e.z1 = r;      // difference of neighbours: rising spectrum
          if (e.rattle) { e.z2 += rattleK * (r - e.z2); a += e.rattle * e.z2 * (rel < 0 ? 0.6 + Math.exp(-t / (0.003 * this.fs)) : 0.6 * Math.exp(-rel / (0.002 * this.fs))); }   // strongest when the pick lands
        }
        e.hist[t & 511] = a;
        const ci = Math.floor(e.comb), cf = e.comb - ci, h = e.hist;
        const late = t > ci ? (1 - cf) * h[(t - ci) & 511] + cf * h[(t - ci - 1) & 511] : 0, v = late - a;
        vin[s] += v * e.cV; vin[NS + s] += v * e.cH;
        if (t > e.up + Math.max(e.down, e.tail) + e.comb + 2) e.on = false;
      }
      // 3. body velocity from past forces, then the exact bridge solution
      for (let p = 0; p < NP; p++) {                       // string + bridge, seen from the body
        const x = vin[p] + vin[NP + p], b = al[p] * (am[p] * (D * x - hs[p]) + hm[p]); be[p] = b; vn[p] = x; inc[p] = Dq[p] ? (as[p] * b + hs[p]) / Dq[p] : 0;
      }
      if (two) {
        k.back(0, o.s1, o.vh, K);
        for (let p = 0; p < NP; p++) rhs[p] = vh[p] + hpA * hy[p] - hb * hx[p] - inc[p];
        for (let a = 0; a < NP; a++) { let x = inc[a]; const q = a * NP; for (let b = 0; b < NP; b++) x += inv[q + b] * rhs[b]; vb[a] = x; }
      } else vb.fill(0);
      let direct = 0, hL = 0, hR = 0;
      for (let p = 0; p < NP; p++) {
        const f = Dq[p] * (inc[p] - vb[p]), G = gm * G_HIGH[p < NS ? 0 : 1], u = be[p] + ga[p] * vb[p], net = D * (vn[p] - u) - f, sp = ak[p] * (u - vb[p]);
        F[p] = f; hm[p] = u + am[p] * net; hs[p] = (f - as[p] * (u - vb[p])) + 2 * sp; vn[p] = two ? u : 0; if (p < NS) direct += path === 'string' ? D * inc2(vin, p) : f;
        const h = hb * (G * f - hx[p]) + hpA * hy[p]; hx[p] = G * f; hy[p] = h; hL += hiL[p] * h; hR += hiR[p] * h;   // loss to, and sound of, modes above 5 kHz
        buf[p][w & MASK] = vn[p] - vin[p]; buf[NP + p][w & MASK] = vn[p] - vin[NP + p];
      }
      if (this.clacks.length || this.clackHp[3]) { const h = this.clackStep(hb, hpA); hL += 0.8 * h; hR += 0.6 * h; }
      if (this.hits.length) this.hitStep(w);
      if (this.tipped) this.tipStep(w);
      if (this.fallen) { this.fallStep(w, hb, hpA); hL += this.fallHiss[0]; hR += this.fallHiss[1]; }
      for (let s = 0; s < NS; s++) {                       // fingers resting on a string: y -= rho u (u.y), which can only remove energy
        const h = touch[s]; if (h.n <= 0) continue;
        const rho = h.rho * Math.min(1, h.n-- / h.fade), ia = Math.floor(h.a), fa = h.a - ia, ib = Math.floor(h.b), fb = h.b - ib;
        for (let q = s; q < NP; q += NS) {
          const B = buf[q], a0 = (w - ia) & MASK, a1 = (w - ia - 1) & MASK, b0 = (w - ib) & MASK, b1 = (w - ib - 1) & MASK;
          const v = rho * ((1 - fa) * B[a0] + fa * B[a1] - (1 - fb) * B[b0] - fb * B[b1]);
          B[a0] -= v * (1 - fa); B[a1] -= v * fa; B[b0] += v * (1 - fb); B[b1] += v * fb;
        }
      }
      if (this.rubbing) this.rubStep(w);
      for (let s = 0; s < NS; s++) { const a = Math.abs(F[s]) + Math.abs(F[NS + s]); level[s] += lv * (a - level[s]); if (a > peak) peak = a; }
      // 4. body modes and the sound they radiate
      if (body) { k.fwd(0, o.F, o.c, o.out, K); if (this.burst && (i & 3) === 3) { const q = this.burst; if (q.at) { for (let j = 0; j < K; j++) if (q.at[j] >= 0) q.a[q.n + q.at[j]] = this.yp[j]; q.n += q.K; } else { q.a.set(this.yp, q.n); q.n += K; } } outL[i] = out[0] + hL * hissV; outR[i] = out[1] + hR * hissV; }
      else outL[i] = outR[i] = direct * OUT_STRING;
      w = (w + 1) & MASK;
    }
    this.w = w;
    this.quiet = peak < 1e-7 ? this.quiet + n : 0;
    if (this.quiet > this.fs / 4) { const rest = this.tips.map(h => h && { ...h, deep: 0, v: 0 }); this.silence(); this.tips = rest; this.tipped = rest.filter(Boolean).length; this.asleep = true; }      // fingers stay where they are
  }

  // One sample of every pick that touches a string: a small weight on a stiff spring. The string gives way, its waves come back from the ends and throw the pick off again.
  hitStep(w) {
    const { buf, fs, L, bend } = this, dt = 1 / fs, D = 2 * Z0, { mass, hard } = PICK;
    for (let i = this.hits.length - 1; i >= 0; i--) {
      const h = this.hits[i], c = waveSpeed(bend[h.s]), mid = L[h.s] / c * fs, off = h.at / c * fs, a = mid - off, b = mid + off, ia = Math.floor(a), fa = a - ia, ib = Math.floor(b), fb = b - ib, B = buf[h.s];
      const a0 = (w - ia) & MASK, a1 = (w - ia - 1) & MASK, b0 = (w - ib) & MASK, b1 = (w - ib - 1) & MASK, down = (1 - fb) * B[b0] + fb * B[b1] - (1 - fa) * B[a0] - fa * B[a1];      // how fast the string goes down there
      const f = Math.max(0, hard * (h.deep + dt * (h.v - down)) / (1 + hard * dt / D + hard * dt * dt / mass)), g = f / D;
      h.deep += dt * (h.v - f * dt / mass - down - g); h.v += dt * (9.81 - f / mass);
      B[a0] -= g * (1 - fa); B[a1] -= g * fa; B[b0] += g * (1 - fb); B[b1] += g * fb;
      if (++h.n > 0.03 * fs || h.deep < -0.0005) this.hits.splice(i, 1);      // gone: the next touch comes with its own message
    }
  }
  // One sample of every finger that has landed: soft flesh (a spring and a damper) on a hand that stops after a few milliseconds. The damper can only take energy away.
  tipStep(w) {
    const { buf, fs, L, bend } = this, dt = 1 / fs, D = 2 * Z0, slow = Math.exp(-dt / TIP.stop);
    for (let s = 0; s < NS; s++) {
      const h = this.tips[s]; if (!h) continue;
      if (h.left > 0) h.left--; h.v = h.left ? h.v * slow : h.v + (-TIP.leave - h.v) * (1 - slow);
      const P = L[s] / waveSpeed(bend[s]) * fs, a = P * (1 - h.at), b = P * (1 + h.at), ia = Math.floor(a), fa = a - ia, ib = Math.floor(b), fb = b - ib;
      const a0 = (w - ia) & MASK, a1 = (w - ia - 1) & MASK, b0 = (w - ib) & MASK, b1 = (w - ib - 1) & MASK, B = buf[s], H = buf[NS + s];
      const down = (1 - fb) * B[b0] + fb * B[b1] - (1 - fa) * B[a0] - fa * B[a1], f = Math.max(0, (h.hard * (h.deep + dt * (h.v - down)) + h.drag * (h.v - down)) / (1 + (h.drag + h.hard * dt) / D)), g = f / D;
      h.deep += dt * (h.v - down - g); B[a0] -= g * (1 - fa); B[a1] -= g * fa; B[b0] += g * (1 - fb); B[b1] += g * fb;
      if (f > 0) { const v = h.drag / (h.drag + D) * ((1 - fa) * H[a0] + fa * H[a1] - (1 - fb) * H[b0] - fb * H[b1]); H[a0] -= v * (1 - fa); H[a1] -= v * fa; H[b0] += v * (1 - fb); H[b1] += v * fb; }      // sideways it only rubs
      if (!h.left && h.deep < -0.001) { this.tips[s] = null; this.tipped--; }      // it has left the string
    }
  }
  // One sample of every pick that knocks on the wood; gives the sound above 5 kHz.
  clackStep(hb, hpA) {
    const len = PICK.knock * this.fs, q = this.clackHp; let f = 0; for (let i = this.clacks.length - 1; i >= 0; i--) { const c = this.clacks[i]; f -= c.f * Math.sin(Math.PI * c.n / len); if (++c.n >= len) this.clacks.splice(i, 1); } this.F[NP] = this.clackF = f;
    const x = f * G_HIGH[0] * this.p.mobility, g = hb * (x - q[0]) + hpA * q[1], h = hb * (g - q[2]) + hpA * q[3]; q[0] = x; q[1] = g; q[2] = g; q[3] = Math.abs(h) < 1e-12 ? 0 : h; return h;
  }

  // One sample of every string without a bridge. While the bridge tips, its top goes down with the string pressing on it; then it knocks on the board and bounces,
  // and the string is free: what arrives from one side goes on to the other. It swings 3 to 4 cm, so at first it slaps on the fallen bridge again and again.
  // The waves of the string are stored `loud` times smaller than calculated; everything here is in real metres and newtons, x / loud.
  fallStep(w, hb, hpA) {
    const { buf, F, fs, vin = this.in } = this, dt = 1 / fs, D = 2 * Z0, { mass, line, room, hit, bounce, loud } = FALL; let ends = 0, tails = 0; this.fallHiss[0] = this.fallHiss[1] = 0;
    for (let s = 0; s < NS; s++) {
      const d = this.down[s]; if (!d) continue;
      if (d.lift) { const g = Math.max(0, 1 - d.lift++ * dt / 0.004); for (let q = s; q < NW; q += NS) vin[q] *= g; }      // a hand on the string
      const x = vin[s] + vin[NP + s], z = vin[NS + s] + vin[NP + NS + s]; let u = x, foot = 0, top = 0;      // foot, top: forces on the board where the bridge stood and where its top lands
      if (!d.still) {      // the bridge: a stick that turns about its foot
        const I = mass * d.H * d.H / 3, sin = Math.sin(d.lean); let f = 0;
        if (d.tips) { const v = -d.H * sin * d.turn; f = -D * (x / loud - v); if (f > 0) u = v * loud; else f = 0; }      // f: how hard the string still presses
        const a = (f * d.H * sin + mass * 9.81 * d.H / 2 * sin) / I, rest = mass * d.H / 2 * (a * sin + d.turn * d.turn * Math.cos(d.lean)); d.turn += a * dt; if (!d.tips && d.turn < 0 && d.H * Math.cos(d.lean) > line + d.y) d.turn *= -0.7; d.lean += d.turn * dt;      // bouncing up, it meets the string
        foot = d.tips ? d.push - Math.max(0, f - rest) : d.push;      // what the board no longer carries
        if (d.lean >= Math.PI / 2) { d.lean = Math.PI / 2; d.tips = false; const v = d.turn; if (v * d.H > 0.05) { d.hit = 1; d.knock = I * v * (1 + bounce) / d.H * Math.PI / (2 * hit); d.turn = -bounce * v; } else d.still = true; }
      }
      if (d.hit) { const t = d.hit++ * dt / hit; if (t < 1) top = -d.knock * Math.sin(Math.PI * t); else d.hit = 0; }
      d.y += u / loud * dt; if (d.y < -room && u < 0 && !d.tips) { d.y -= u / loud * dt; u = 0; foot += D * x / loud; } d.y *= 1 - dt / 0.5;      // it slaps on something and stops there for a moment
      d.gone = d.still ? (d.gone ?? 1) * (1 - dt / 0.05) : 1; if (d.still) foot += d.push * d.gone;      // the lasting part of the push is silent: let it fade, so that the koto can go to sleep
      buf[s][w & MASK] = u - vin[s]; buf[NP + s][w & MASK] = u - vin[NP + s]; buf[NS + s][w & MASK] = z - vin[NS + s]; buf[NP + NS + s][w & MASK] = z - vin[NP + NS + s];
      const half = q => buf[q][(w - Math.round(this.per[q] / 2)) & MASK]; ends += D * (half(s) - d.head); tails += D * (half(NP + s) - d.tail); d.head *= d.still ? 1 - dt / 0.05 : 1; d.tail *= d.still ? 1 - dt / 0.05 : 1;
      F[s] = loud * foot; F[NS + s] = loud * top; const f = loud * (foot + top) * G_HIGH[0] * this.p.mobility, g = hb * (f - d.hx) + hpA * d.hy, h = hb * (g - d.gx) + hpA * d.gy; d.hx = f; d.hy = g; d.gx = g; d.gy = h; this.fallHiss[0] += this.hiL[s] * h; this.fallHiss[1] += this.hiR[s] * h;      // above 5 kHz; filtered twice, because these forces are mostly low
      if (d.lift * dt > 0.025) this.up(s);
    }
    if (this.fallen) { F[NP] = this.clackF + ends; F[NP + 1] = tails; }
  }

  // One sample of every pick that is being rubbed along a string: each ridge kicks the string at the pick, and the pick holds the string there.
  rubStep(w) {
    const { buf, fs, p, L, bend } = this, { RISE, EDGE, LOW, STEP, TUG } = this.rubK; let on = 0; const rnd = () => (this.seed = (this.seed * 48271) % 2147483647) / 1073741823.5 - 1;
    for (let s = 0; s < NS; s++) {
      const r = this.rubs[s]; if (!r.on) continue; on++;
      const u = Math.min(1, r.n++ / r.len), moving = r.n <= r.len; r.x = r.from + (r.to - r.from) * u * u * (3 - 2 * u);
      r.v += ((moving ? r.steady || r.way * 6 * u * (1 - u) : 0) - r.v) * RISE; r.rho += ((moving ? p.rubHold : 0) - r.rho) * RISE;
      if (!moving && r.n > r.len + r.lift) { r.on = false; continue; }
      r.ridge += r.v * STEP; r.click = 0; if (r.ridge >= r.next) { r.ridge -= r.next; r.next = 1 + p.rubUneven * rnd(); r.click = r.amp * Math.sqrt(r.v) * (1 + 0.6 * rnd()) * fs / 1e4; }      // no two ridges are quite alike
      const k = r.click + p.rubHiss * r.amp * r.v * rnd(); r.c0 += EDGE * (k - r.c0); r.c1 += EDGE * (r.c0 - r.c1); r.c2 += LOW * (r.c1 - r.c2); const left = r.n - r.len;      // up one side of the ridge and down the other: no lasting push, so little bass
      const q = ((r.c1 - r.c2) * p.rubForce + (!r.steady && left > 0 && left < TUG ? p.rubTug * r.amp * Math.sin(Math.PI * left / TUG) : 0)) / (2 * Z0);      // as the pick leaves, it tugs at the string
      const c = waveSpeed(bend[s]), mid = L[s] / c * fs, off = r.x / c * fs, a = mid - off, b = mid + off, ia = Math.floor(a), fa = a - ia, ib = Math.floor(b), fb = b - ib;
      const a0 = (w - ia) & MASK, a1 = (w - ia - 1) & MASK, b0 = (w - ib) & MASK, b1 = (w - ib - 1) & MASK;
      for (let pol = 0; pol < 2; pol++) {
        const B = buf[s + pol * NS], g = pol ? 0.35 * q : q, v = r.rho * ((1 - fa) * B[a0] + fa * B[a1] - (1 - fb) * B[b0] - fb * B[b1]) - g;
        B[a0] -= v * (1 - fa); B[a1] -= v * fa; B[b0] += v * (1 - fb); B[b1] += v * fb;
      }
    }
    this.rubbing = on;
  }

  // For the 3D view: the speed of every body resonance on every 4th sample of a burst (this.burst, filled in process), then one full trip of
  // the waves on every string at WAVE evenly spaced points, counted from a fixed point of the cycle, so that pictures taken at different times line up.
  lookStrings(a, o) {
    for (let q = 0; q < NW; q++) { const B = this.buf[q], P = this.per[q], t = this.turn[q]; for (let k = 0; k < WAVE; k++) { let r = t - k / WAVE; r -= Math.floor(r); const j = r * P, i = Math.floor(j), f = j - i; a[o++] = (1 - f) * B[(this.w - 1 - i) & MASK] + f * B[(this.w - 2 - i) & MASK]; } }
    for (let q = 0; q < NW; q++) a[o++] = this.per[q]; for (let s = 0; s < NS; s++) a[o++] = this.L[s]; for (let s = 0; s < NS; s++) a[o++] = this.bend[s]; return o;
  }
  lookSize(K = this.K) { return BURST * K + NW * WAVE + NW + 2 * NS; }

  stringEnergy() {                                      // joules stored in the waveguides
    let e = 0; for (let q = 0; q < NW; q++) for (let j = 1; j <= Math.floor(this.d[q]); j++) { const v = this.buf[q][(this.w - j) & MASK]; e += v * v; }
    return e * Z0 / this.fs;
  }
  pitch(s) { return freqFor(this.L[s], this.bend[s]); }
}
export const OUT_SKETCH = 450, OUT_MESH = 7.5, OUT_STRING = 0.4, OUT_HIGH = 150;   // loudness only. OUT_MESH = 1 would give pascal at 1.5 m

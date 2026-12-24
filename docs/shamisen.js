// A shamisen (sangen), calculated live: three strings over one bridge that stands on a drum skin. The skin is light and gives way easily, so it takes the strings' energy fast: that is the short, dry, loud tone.
// The big plectrum (bachi) hits the skin as it leaves the string, and the lowest string buzzes against the wood of the neck (sawari): it is not a sound that is added, the string really touches an edge near its upper end.
// Evidence tags as in koto-model.js: [P] published, [B] borrowed from another instrument, [A] assumed here, [F] set so that the calculated sound meets a measured one (test/band.test.mjs).
const TAU = 2 * Math.PI, SIZE = 2048, MASK = SIZE - 1, NS = 3, STEP = 32;
export const SANGEN = {
  length: .788,                       // m from the upper nut to the bridge, 2 shaku 6 sun on every shamisen [P]
  strings: [                          // weight (kg/m), thickness (m): silk 15-1, 14-2, 14-3 as used in jiuta, from strings that were weighed (Hosei University) [P]. The pull follows from the tuning: 42, 37 and 39 N at D3 G3 D4
    { mu: .78e-3, d: .00087 }, { mu: .39e-3, d: .00061 }, { mu: .18e-3, d: .00042 }],
  E: 2.3e9, tanDelta: .019, stringLoss: 5e-5,      // silk: how stiff it is, how much it loses in bending, and always [F]
  stopLoss: 2.3e-5, stopSoft: 45000,     // a string that is stopped with a finger loses this much more, and above this pitch (Hz) much more: flesh and nail are no hard nut [F]
  bridge: { mass: .0043, high: .010, feet: .055, apart: .0105 },      // buffalo horn with lead, 4.1 to 4.5 g and 8.5 to 10 mm high [P]; distance of the feet and of the strings [A]
  skin: { a: .202, b: .183, density: .42, pull: 15100, at: [.83, .5], Q: 5.5, high: 8.1, spread: .0129, top: 4500 },      // m along and across the strings, kg/m² [P]; N/m [F]; where the bridge stands (share of a and b) [A]; sharpness of the lowest resonance (5) and the higher ones (4 to 58 on a real one) [P for the range, F]; how strongly shapes that move no air on the whole are heard [F]
  air: .09, airy: .89,                 // m, depth of the box; share of its air that acts as a closed spring: the back is a skin too and gives way [F]
  low: [530, 240],                     // Hz: below these the sound gets weaker still, because front and back skin push against each other [P for the slope, F for the places]
  crisp: .0012,                           // the shapes of the skin above skin.top are not calculated one by one; so much of the bridge's push goes out directly instead [F]
  sawari: { at: .010, gap: 0, hard: 11500 },      // m from the upper nut to the edge of the neck; m of room above it: the resting string just touches; N/m: 2500 for one millimetre of contact on a biwa [P], here for a broader edge [F]
  bachi: { force: 7.6, release: .05, at: .135, stray: .18, lies: .024, noise: .07, skin: .039, dull: 3900, knock: .0026, angle: 81 },      // N; ms; m from the bridge, a sixth of the string [P]; by what share the hand misses that place, a little differently each time: always at one place, one overtone would be missing [F]; s that the plate lies on string and skin before the string slips off [P]; noise of plate on string; blow on the skin; Hz where that blow is loudest [P]; s in which it dies away [F]; degrees between the push and the skin [F]
  sharp: .012,                        // a string that is struck hard starts this much higher and sinks to its pitch within a third of a second, the lowest one most: it is stretched [P, half of the measured value]
  out: .075,
};
// The skin: a rectangle under tension with the air of the closed box behind it. The air only works on shapes that change the volume, and lifts them.
export function skinModes(p = SANGEN, top = p.skin.top ?? 4500) {
  const { a, b, density, pull, at, Q, high } = p.skin, c = Math.sqrt(pull / density), V = a * b * p.air, stiff = 1.2 * 343 ** 2 / V, list = [];
  for (let m = 1; m < 24; m++) for (let n = 1; n < 24; n++) {
    const k = Math.PI * Math.hypot(m / a, n / b), odd = m % 2 && n % 2, swept = odd ? 4 * a * b / (m * n * Math.PI ** 2) : 0, mass = density * a * b / 4, w2 = (c * k) ** 2 + p.airy * (m * n === 1 ? stiff * swept ** 2 / mass : 0), f = Math.sqrt(w2) / TAU; if (f > top) continue;
    const shape = (x, y) => Math.sin(m * Math.PI * x) * Math.sin(n * Math.PI * y), dy = p.bridge.feet / 2 / b, left = shape(at[0], at[1] - dy), right = shape(at[0], at[1] + dy), q = Q + (high - Q) * Math.min(1, Math.max(0, list.length ? f / list[0].f - 1 : 0) * 1.5);
    list.push({ f, Q: q, mass, up: (left + right) / 2 * .5 + shape(at[0], at[1]) * .5, rock: (right - left) / p.bridge.feet, hit: shape(at[0] - .24, .5 - .1), flow: swept, m, n });
  }
  return list.sort((x, y) => x.f - y.f);
}
export class Shamisen {
  constructor(fs, { tuning = [48, 55, 60], model = {} } = {}) {
    this.fs = fs; this.p = { ...SANGEN, ...model }; this.open = Float64Array.from(tuning); this.seed = 3; this.asleep = true; this.w = 0; this.quiet = 0; this.level = 0;
    this.buf = Array.from({ length: 2 * NS }, () => new Float64Array(SIZE));      // up-down 0-2, sideways 3-5
    for (const n of ['lp', 'x1', 'y1', 'y2', 'la', 'lb', 'sa', 'd', 'dT', 'vin']) this[n] = new Float64Array(2 * NS);
    this.semis = new Float64Array(NS); this.semisT = new Float64Array(NS); this.slide = new Float64Array(NS).fill(.01); this.per = new Float64Array(NS); this.damp = new Float64Array(NS); this.dampT = new Float64Array(NS);
    this.ex = Array.from({ length: NS }, () => ({ on: false, hist: new Float64Array(512) })); this.blow = { on: false, n: 0, v: 0 }; this.b0 = this.b1 = this.b2 = this.b3 = this.hl = this.hr = this.hl2 = this.hr2 = this.f1 = this.f2 = this.gl = this.gr = this.gl2 = this.gr2 = this.c0 = this.c9 = 0; this.touch = { deep: 0 };
    this.sharp = new Float64Array(NS); this.Z = this.p.strings.map((q, s) => q.mu * 2 * this.p.length * 440 * 2 ** ((this.open[s] - 69) / 12)); this.setBody(); for (let s = 0; s < NS; s++) this.tune(s, true);
  }
  setBody() {
    const { fs, p } = this, M = this.modes = skinModes(p), K = this.K = M.length; for (const n of ['g', 'c1', 'c2', 's1', 's2', 'up', 'rock', 'hit', 'aL', 'aR', 'near', 'yp']) this[n] = new Float64Array(K);
    let G = 0, H = 0, X = 0; M.forEach((q, k) => { const w = TAU * q.f, r = Math.exp(-w / (2 * q.Q * fs)); this.g[k] = q.Q * (1 - r * r) / (2 * w * q.mass); this.c1[k] = 2 * r * Math.cos(w / fs); this.c2[k] = r * r; this.up[k] = q.up; this.rock[k] = q.rock; this.hit[k] = q.hit;
      const far = q.m + q.n > 2 ? p.skin.spread : 0; this.near[k] = q.flow; this.aL[k] = far * (Math.sin(k * 2.4) > 0 ? 1 : -1); this.aR[k] = far * (Math.sin(k * 2.4 + 1.2) > 0 ? 1 : -1);      // the whole air pushed out reaches both ears alike; what only sloshes from one part of the skin to another differs from ear to ear
      G += this.g[k] * q.up * q.up; H += this.g[k] * q.rock * q.rock; X += this.g[k] * q.up * q.rock; });
    // One rigid bridge: it goes up and down (v) and rocks across the strings (r). Skin, strings and its own weight are solved together on every sample.
    const { mass, high, feet, apart } = p.bridge, I = mass * (feet * feet / 12 + high * high / 3), y = [apart, 0, -apart]; this.y = y; this.high = high; this.m2 = 2 * fs * mass; this.i2 = 2 * fs * I;
    // skin: [v, r] = held + Y [F, T]; bridge: F + m2 v = strings + memory
    const det = G * H - X * X || 1e-30, S = [H / det, -X / det, G / det]; this.S = S;
    const a = S[0] + this.m2 + this.Z.reduce((q, z) => q + z, 0), b = S[1] + this.Z.reduce((q, z, s) => q + z * y[s], 0), d = S[2] + this.i2 + this.Z.reduce((q, z, s) => q + z * (y[s] ** 2 + high ** 2), 0), D = a * d - b * b; this.inv = [d / D, -b / D, a / D]; this.mv = this.mr = 0;
  }
  setTuning(m) { this.open.set(m); this.Z = this.p.strings.map((q, s) => q.mu * 2 * this.p.length * 440 * 2 ** ((m[s] - 69) / 12)); this.setBody(); for (let s = 0; s < NS; s++) this.tune(s, this.asleep); }
  // ---- coefficients of one string: how long the wave takes, what it loses on the way, how much later its low partials come ----
  tune(s, now = false) {
    const { fs, p } = this, q = p.strings[s], hz = 440 * 2 ** ((this.open[s] + this.semis[s] - 69) / 12), L = p.length * 2 ** (-this.semis[s] / 12), stopped = this.semis[s] > .01, c = 2 * L * hz, T = q.mu * c * c, EI = p.E * Math.PI * q.d ** 4 / 64, rho = q.mu / (Math.PI * q.d ** 2 / 4);
    const loss = f => { const M = q.d / 4 * Math.sqrt(TAU * f / 1.5e-5), k = TAU * f / c; return 1.2 / rho * (2 * Math.SQRT2 * M + 1) / (M * M) + p.tanDelta * EI * k * k / (T + EI * k * k) + p.stringLoss + (stopped ? p.stopLoss * Math.sqrt(300 / Math.max(100, hz)) * (1 + (f / p.stopSoft) ** 2) : 0) + this.damp[s]; }, keep = f => Math.exp(-Math.PI * f / hz * loss(f));
    const fh = Math.min(30 * hz, 7000), mag = (a, f) => { const co = Math.cos(TAU * f / fs); return (1 - a) / Math.sqrt(1 + a * a - 2 * a * co); }; let lo = 0, hi = .95; for (let i = 0; i < 30; i++) { const a = (lo + hi) / 2; if (mag(a, fh) / mag(a, hz) > keep(fh) / keep(hz)) lo = a; else hi = a; }
    const a = (lo + hi) / 2, g = Math.min(.99999, keep(hz) / mag(a, hz)), lag = f => { const w = TAU * f / fs; return Math.atan2(a * Math.sin(w), 1 - a * Math.cos(w)) / w; };
    const B = Math.PI ** 2 * EI / (T * L * L), n = Math.max(2, Math.floor(4500 / hz)), trip = k => fs / (hz * Math.sqrt((1 + B * k * k) / (1 + B))), fn = fs * n / trip(n), pd = (e, f) => { const w = TAU * f / fs; return 2 * (w - 2 * Math.atan2(e * Math.sin(w), 1 + e * Math.cos(w))) / w; }, want = trip(1) - trip(n) - (lag(hz) - lag(fn)); lo = -.95; hi = 0;
    for (let i = 0; i < 30; i++) { const e = (lo + hi) / 2; if (pd(e, hz) - pd(e, fn) > want) lo = e; else hi = e; } const e = (lo + hi) / 2, off = this.lag(s, hz); this.per[s] = fs / hz;
    for (const i of [s, NS + s]) { this.la[i] = a; this.lb[i] = g * (1 - a); this.sa[i] = e; this.dT[i] = fs / hz - lag(hz) - pd(e, hz) - (i < NS ? off : 0); if (now) this.d[i] = this.dT[i]; }
  }
  // How much later (samples) the wave comes back because bridge and skin give way under string s, at this pitch.
  lag(s, hz) {
    const w = TAU * hz / this.fs, z = [Math.cos(w), -Math.sin(w)], K = this.K; let gr = [0, 0, 0], gi = [0, 0, 0];      // admittance of the skin at the bridge: y = g (1 - c2 z^2) / (1 - c1 z + c2 z^2)
    const z2 = [Math.cos(2 * w), -Math.sin(2 * w)]; for (let k = 0; k < K; k++) { const nr = this.g[k] * (1 - this.c2[k] * z2[0]), ni = -this.g[k] * this.c2[k] * z2[1], dr = 1 - this.c1[k] * z[0] + this.c2[k] * z2[0], di = -this.c1[k] * z[1] + this.c2[k] * z2[1], q = dr * dr + di * di, r = (nr * dr + ni * di) / q, i = (ni * dr - nr * di) / q, a = this.up[k], b = this.rock[k]; gr[0] += r * a * a; gi[0] += i * a * a; gr[1] += r * a * b; gi[1] += i * a * b; gr[2] += r * b * b; gi[2] += i * b * b; }
    // only up and down: the skin's resistance 1/y plus the bridge's weight j m w plus the two other strings, which hardly count
    const q = gr[0] ** 2 + gi[0] ** 2 || 1e-30, Rr = gr[0] / q, Ri = -gi[0] / q + this.m2 / 2 * 2 * Math.tan(w / 2) , Z = this.Z[s], num = [Rr - Z, Ri], den = [Rr + Z, Ri], ph = Math.atan2(num[1], num[0]) - Math.atan2(den[1], den[0]); return -ph / w;      // the wave comes back as (R - Z) / (R + Z)
  }
  rnd() { return (this.seed = this.seed * 48271 % 2147483647) / 1073741823.5 - 1; }
  // ---- playing ----
  // The left hand stops string s so many half tones above the open string (0: open). time: seconds, longer for a slide (suri).
  stop(s, semis, time = .004) { this.semisT[s] = Math.max(0, semis); this.slide[s] = Math.max(.002, time); if (this.asleep) { this.semis[s] = this.semisT[s]; this.tune(s, true); } }
  // how: 'down' (the plectrum strikes string and skin), 'up' (sukui: it scoops the string from below, no knock on the skin), 'left' (hajiki: a finger of the left hand plucks), 'tap' (uchi: a finger hammers the string down)
  pluck(s, vel = .7, { how = 'down', at = this.p.bachi.at * (1 + this.p.bachi.stray * this.rnd()) } = {}) {
    const { fs, p } = this, B = p.bachi, e = this.ex[s], L = p.length * 2 ** (-this.semis[s] / 12), H = { down: [1, 1, B.angle, 1], up: [.85, .8, 72, .6], left: [.6, 2.6, 40, .25], tap: [.32, 5, 86, .1] }[how], c = 2 * L * fs / this.per[s], pos = how === 'left' ? Math.min(L * .3, .16) : how === 'tap' ? L * .45 : Math.min(at, L * .3), a = H[2] * Math.PI / 180;
    Object.assign(e, { on: true, n: 0, up: Math.round((how === 'tap' ? .002 : how === 'left' ? .008 : B.lies) * fs), down: Math.max(3, B.release * H[1] * 1e-3 * fs * (1.7 - .7 * vel)), amp: vel * B.force * H[0] / (2 * this.Z[s]), cV: Math.sin(a), cH: Math.cos(a), comb: Math.min(500, 2 * pos / c * fs), rub: B.noise * H[3] * vel * .03 * B.force / (2 * this.Z[s]), z: 0 }); e.hist.fill(0);
    if (how === 'down') this.blow = { n: -e.up, v: vel ** 1.3, on: true };
    this.sharp[s] = p.sharp * vel * vel * [1, .5, .3][s] * (how === 'tap' ? .2 : 1); if (this.damp[s]) { this.damp[s] = 0; this.tune(s); } this.asleep = false; this.quiet = 0; return e.up / fs;
  }
  // The hand stops the sound of a string (keshi).
  mute(s, much = .06) { this.damp[s] = much; this.tune(s); }
  silence() { for (const b of this.buf) b.fill(0); for (const n of ['lp', 'x1', 'y1', 'y2', 's1', 's2', 'damp']) this[n].fill(0); for (const e of this.ex) e.on = false; this.blow.on = false; this.sharp.fill(0); this.touch.deep = 0; this.mv = this.mr = 0; this.asleep = true; this.quiet = 0; for (let s = 0; s < NS; s++) this.tune(s, true); }
  hands(n) {
    for (let s = 0; s < NS; s++) { const d = this.semisT[s] - this.semis[s]; if (!d) continue; this.semis[s] = Math.abs(d) < 1e-3 ? this.semisT[s] : this.semis[s] + d * (1 - Math.exp(-n / (this.slide[s] / 2.5 * this.fs))); this.tune(s); }
  }
  // ---- sound ----
  process(L, R, n = L.length) {
    if (this.asleep) { L.fill(0); R.fill(0); return; }
    const BL = this.p.bachi, bl = this.blow, dull = 1 - Math.exp(-TAU * BL.dull / this.fs), cut = Math.exp(-TAU * this.p.low[0] / this.fs), cut2 = Math.exp(-TAU * this.p.low[1] / this.fs), over_ = Math.exp(-TAU * (this.p.skin.top ?? 4500) / this.fs), crisp = this.p.crisp, far = 1 - Math.exp(-TAU * 1500 / this.fs) /* sloshing air is hardly heard below this */, { buf, d, dT, lp, x1, y1, y2, la, lb, sa, vin, K, g, c1, c2, s1, s2, up, rock, hit, aL, aR, near, yp, y, high, S, inv, m2, i2, Z, ex, fs, per, sharp } = this, saw = this.p.sawari, dt = 1 / fs, out = this.p.out * 1.2 / (4 * Math.PI) * fs; let peak = 0, w = this.w;
    for (let t = 0; t < n; t++) {
      if (t % STEP === 0) { this.hands(STEP); for (let s = 0; s < NS; s++) sharp[s] *= 1 - STEP * dt / .16; }
      for (let q = 0; q < 2 * NS; q++) {      // 1. waves that come back from the neck
        { const to = dT[q] * (1 - sharp[q % NS]); if (d[q] !== to) d[q] += (to - d[q]) * .03; } const B = buf[q], j = Math.floor(d[q]) - 1, f = d[q] - j, r = w - j, f1 = f - 1, f2 = f - 2, f3 = f - 3;
        const x = -f1 * f2 * f3 / 6 * B[r & MASK] + f * f2 * f3 / 2 * B[(r - 1) & MASK] - f * f1 * f3 / 2 * B[(r - 2) & MASK] + f * f1 * f2 / 6 * B[(r - 3) & MASK], z = lb[q] * x + la[q] * lp[q], a = sa[q]; lp[q] = z;
        const p1 = a * z + x1[q] - a * y1[q], p2 = a * p1 + y1[q] - a * y2[q]; x1[q] = z; y1[q] = p1; y2[q] = p2; vin[q] = -p2;
      }
      for (let s = 0; s < NS; s++) {      // 2. plucks
        const e = ex[s]; if (!e.on) continue; const k = e.n++; let a = 0; if (k < e.up) { a = .5 - .5 * Math.cos(Math.PI * k / e.up); vin[s] *= .8; vin[NS + s] *= .8; } else if (k < e.up + e.down) a = .5 + .5 * Math.cos(Math.PI * (k - e.up) / e.down); a *= e.amp;
        const v = this.rnd(), rel = k - e.up, env = rel < 0 ? Math.max(0, 1 + rel / (.0012 * fs)) : Math.exp(-rel / (.0009 * fs)); a += e.rub * env * (v - e.z); e.z = v; e.hist[k & 511] = a;
        const ci = Math.floor(e.comb), cf = e.comb - ci, late = k > ci ? (1 - cf) * e.hist[(k - ci) & 511] + cf * e.hist[(k - ci - 1) & 511] : 0, q = late - a; vin[s] += q * e.cV; vin[NS + s] += q * e.cH; if (k > e.up + e.down + .008 * fs + e.comb) e.on = false;
      }
      let tap = 0, air = 0; if (bl.on) { const k = bl.n++, u = k * dt, v = this.rnd(), env = k < 0 ? .09 * Math.exp(u / .012) : u < .002 ? .09 + .91 * u / .002 : Math.exp(-(u - .002) / BL.knock); this.b1 += dull * (v - this.b1); this.b0 += dull * (this.b1 - this.b0); this.b2 += .5 * dull * (this.b0 - this.b2); tap = BL.skin * BL.force * bl.v * env * 9 * (this.b0 - this.b2); air = tap * .0022; if (u > .045) bl.on = false; }      // the plate on the skin: soft before, hard when the string has slipped off, over after 20 ms
      let v0 = 0, r0 = 0; for (let k = 0; k < K; k++) { const h = s1[k] + (tap ? g[k] * hit[k] * tap : 0); v0 += up[k] * h; r0 += rock[k] * h; }      // 3. where the skin would go by itself, then skin, bridge and strings together
      let F = S[0] * v0 + S[1] * r0 + this.mv, T = S[1] * v0 + S[2] * r0 + this.mr; for (let s = 0; s < NS; s++) { const a = 2 * Z[s] * vin[s], b = 2 * Z[s] * vin[NS + s]; F += a; T += a * y[s] + b * high; }
      const v = inv[0] * F * 1 + inv[1] * T, r = inv[1] * F + inv[2] * T, fv = S[0] * (v - v0) + S[1] * (r - r0), fr = S[1] * (v - v0) + S[2] * (r - r0); this.mv = 2 * m2 * v - this.mv; this.mr = 2 * i2 * r - this.mr;
      for (let s = 0; s < NS; s++) { buf[s][w & MASK] = v + y[s] * r - vin[s]; buf[NS + s][w & MASK] = high * r - vin[NS + s]; }
      { // 4. sawari: near the upper end the open lowest string can go down only as far as the edge of the neck
        if (this.semis[0] < .01) { const P = per[0], a = P * .5 * (1 - saw.at / this.p.length), b = P - a, ia = Math.floor(a), fa = a - ia, ib = Math.floor(b), fb = b - ib, B = buf[0], a0 = (w - ia) & MASK, a1 = (w - ia - 1) & MASK, b0 = (w - ib) & MASK, b1 = (w - ib - 1) & MASK, h = this.touch;
          const down = (1 - fb) * B[b0] + fb * B[b1] - (1 - fa) * B[a0] - fa * B[a1], D = 2 * Z[0]; h.deep = h.deep * .9997 + dt * down; const over = h.deep - saw.gap; if (over > 0) { const f = saw.hard * over / (1 + saw.hard * dt / D), q = f / D; h.deep -= dt * q; B[a0] -= q * (1 - fa); B[a1] -= q * fa; B[b0] += q * (1 - fb); B[b1] += q * fb; } }
      }
      let l = 0, rr = 0, all = 0; for (let k = 0; k < K; k++) { const q = g[k] * (up[k] * fv + rock[k] * fr + hit[k] * tap), z = q + s1[k]; s1[k] = s2[k] + c1[k] * z; s2[k] = -q - c2[k] * z; const a = z - yp[k]; yp[k] = z; all += near[k] * a; l += aL[k] * a; rr += aR[k] * a; }      // 5. the skin moves and pushes the air
      this.f1 += far * (l - this.f1); this.f2 += far * (rr - this.f2); l = all + l - this.f1; rr = all + rr - this.f2; this.c0 = over_ * (this.c0 + fv - this.c9); this.c9 = fv; const x0 = out * l + air + crisp * this.c0, x1_ = out * rr + air * .8 + crisp * .8 * this.c0; this.hl = cut * (this.hl + x0 - this.hl2); this.hr = cut * (this.hr + x1_ - this.hr2); this.hl2 = x0; this.hr2 = x1_; this.gl = cut2 * (this.gl + this.hl - this.gl2); this.gr = cut2 * (this.gr + this.hr - this.gr2); this.gl2 = this.hl; this.gr2 = this.hr; L[t] = this.gl; R[t] = this.gr; const e = Math.abs(l); if (e > peak) peak = e; w = (w + 1) & MASK;
    }
    this.w = w; this.level = peak * out; this.quiet = peak * out < 2e-5 ? this.quiet + n : 0; if (this.quiet > fs / 4) this.silence();
  }
}

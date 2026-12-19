// Real-time koto: 13 strings x 2 directions x 2 segments (digital waveguides) joined to a modal body.
// The bridge equations are solved exactly on every sample, so the body cannot add energy to the strings.
import { NS, NP, GEOM, DEFAULTS, Z0, G_HIGH, makeBody, portShape, lossFilter, waveSpeed, freqFor, tuningLengths } from './koto-model.js';

const SIZE = 4096, MASK = SIZE - 1, NW = NP * 2;   // waveguides: plucked side 0..25, far side 26..51

export class KotoEngine {
  constructor(fs, { modes = 64, lengths = tuningLengths('hirajoshi') } = {}) {
    this.fs = fs; this.p = { ...DEFAULTS };
    this.modes = makeBody(modes); const K = this.K = this.modes.length;
    this.buf = Array.from({ length: NW }, () => new Float64Array(SIZE)); this.w = 0;
    this.lp = new Float64Array(NW); this.la = new Float64Array(NW); this.lb = new Float64Array(NW);
    this.d = new Float64Array(NW); this.dT = new Float64Array(NW);
    this.in = new Float64Array(NW); this.inc = new Float64Array(NP); this.vh = new Float64Array(NP);
    this.vb = new Float64Array(NP); this.F = new Float64Array(NP); this.rhs = new Float64Array(NP);
    this.phi = new Float64Array(K * NP); this.inv = new Float64Array(NP * NP);
    this.g = new Float64Array(K); this.c1 = new Float64Array(K); this.c2 = new Float64Array(K);
    this.s1 = new Float64Array(K); this.s2 = new Float64Array(K);
    this.rL = Float64Array.from(this.modes, m => m.radL); this.rR = Float64Array.from(this.modes, m => m.radR);
    this.mat = Array.from({ length: NP }, () => new Float64Array(2 * NP));
    this.L = Float64Array.from(lengths); this.LT = Float64Array.from(lengths);
    this.bend = new Float64Array(NS); this.bendT = new Float64Array(NS);
    this.ex = Array.from({ length: NS }, () => ({ on: false, n: 0, up: 0, hold: 0, down: 0, amp: 0, cV: 0, cH: 0, comb: 0, hist: new Float64Array(512) }));
    this.level = new Float64Array(NS); this.radL = 0; this.radR = 0; this.hp = 0; this.quiet = 0; this.asleep = true;
    this.radK = 1 - Math.exp(-2 * Math.PI * 700 / fs); this.hpK = 1 - Math.exp(-2 * Math.PI * 3000 / fs);
    this.setBody(); for (let s = 0; s < NS; s++) this.tune(s, true);
  }

  // ---- controls ----
  set(params) {
    const body = 'mobility' in params || 'bodyQ' in params, loss = 'tanDelta' in params;
    Object.assign(this.p, params);
    if (body) this.setBody();
    if (loss) for (let s = 0; s < NS; s++) this.tune(s);
  }
  moveBridge(s, L, now = false) {
    this.LT[s] = Math.min(GEOM.maxL, Math.max(GEOM.minL, L));
    if (now || this.asleep) { this.L[s] = this.LT[s]; this.setPort(s); this.solve(); this.tune(s, true); }
  }
  press(s, semis) { this.bendT[s] = Math.min(4, Math.max(-1.5, semis)); if (this.asleep) { this.bend[s] = this.bendT[s]; this.tune(s, true); } }
  pluck(s, vel = 1, opt = {}) {
    const { pluckForce, pluckAngle, pluckPos, release } = { ...this.p, ...opt }, e = this.ex[s], fs = this.fs, a = pluckAngle * Math.PI / 180;
    const pos = Math.min(pluckPos, this.L[s] * 0.5);
    e.on = true; e.n = 0; e.up = Math.round(0.004 * fs); e.down = Math.max(2, release * 1e-3 * fs * (1.6 - 0.6 * vel));
    e.amp = vel * pluckForce / (2 * Z0); e.cV = Math.sin(a); e.cH = Math.cos(a);
    e.comb = Math.min(500, 2 * pos / waveSpeed(this.bend[s]) * fs); e.hist.fill(0);
    this.asleep = false; this.quiet = 0;
  }
  silence() { for (const b of this.buf) b.fill(0); for (const a of [this.lp, this.s1, this.s2, this.level]) a.fill(0); this.radL = this.radR = this.hp = 0; for (const e of this.ex) e.on = false; }

  // ---- coefficients ----
  tune(s, now = false) {
    const c = waveSpeed(this.bend[s]);
    for (const side of [0, 1]) {
      const L = side ? GEOM.total - this.L[s] : this.L[s], f = lossFilter(c / (2 * L), this.p.tanDelta, this.fs);
      for (const pol of [0, 1]) {
        const i = side * NP + pol * NS + s;
        this.la[i] = f.a; this.lb[i] = f.b; this.dT[i] = 2 * L / c * this.fs - f.delay;
        if (now) this.d[i] = this.dT[i];
      }
    }
  }
  setPort(s) { for (let k = 0; k < this.K; k++) { const [v, h] = portShape(this.modes[k], s, this.L[s]); this.phi[k * NP + s] = v; this.phi[k * NP + NS + s] = h; } }
  setBody() {
    const { fs } = this, { mobility, bodyQ } = this.p;
    for (let k = 0; k < this.K; k++) {
      const m = this.modes[k], w = 2 * Math.PI * m.f, Q = m.Q * bodyQ, r = Math.exp(-w / (2 * Q * fs)), g = mobility * Q * (1 - r * r) / (2 * w * m.mass);
      if (this.g[k] > 0) { this.s1[k] *= g / this.g[k]; this.s2[k] *= g / this.g[k]; }
      this.g[k] = g; this.c1[k] = 2 * r * Math.cos(w / fs); this.c2[k] = r * r;
    }
    for (let s = 0; s < NS; s++) this.setPort(s);
    this.solve();
  }
  solve() {                                             // inverse of I + Y0*D, D = 2*Z0
    const A = this.mat, { g, phi, K, inv } = this, D = 2 * Z0, G = G_HIGH * this.p.mobility;
    for (let a = 0; a < NP; a++) { A[a].fill(0); A[a][a] = 1 + G * D; A[a][NP + a] = 1; }
    for (let k = 0; k < K; k++) { const o = k * NP, gD = g[k] * D; for (let a = 0; a < NP; a++) { const q = gD * phi[o + a], R = A[a]; for (let b = 0; b < NP; b++) R[b] += q * phi[o + b]; } }
    for (let i = 0; i < NP; i++) {                      // no pivoting needed: the matrix is I plus a positive one
      const R = A[i], q = 1 / R[i]; for (let k = i; k < 2 * NP; k++) R[k] *= q;
      for (let j = 0; j < NP; j++) if (j !== i) { const S = A[j], t = S[i]; if (t) for (let k = i; k < 2 * NP; k++) S[k] -= t * R[k]; }
    }
    for (let a = 0; a < NP; a++) for (let b = 0; b < NP; b++) inv[a * NP + b] = A[a][NP + b];
  }
  glide(n) {                                            // once per block: move bridges and tension smoothly
    let moved = false; const kL = 1 - Math.exp(-n / (0.02 * this.fs)), kB = 1 - Math.exp(-n / (0.025 * this.fs));
    for (let s = 0; s < NS; s++) {
      const dL = this.LT[s] - this.L[s], dB = this.bendT[s] - this.bend[s]; if (!dL && !dB) continue;
      if (dL) { this.L[s] = Math.abs(dL) < 1e-5 ? this.LT[s] : this.L[s] + kL * dL; this.setPort(s); moved = true; }
      if (dB) this.bend[s] = Math.abs(dB) < 1e-4 ? this.bendT[s] : this.bend[s] + kB * dB;
      this.tune(s);
    }
    if (moved) this.solve();
  }

  // ---- audio ----
  process(outL, outR, n = outL.length) {
    if (this.asleep) { outL.fill(0); outR.fill(0); return; }
    this.glide(n);
    const { buf, d, dT, lp, la, lb, phi, inv, g, c1, c2, s1, s2, rL, rR, inc, vh, vb, F, rhs, K, ex, level } = this, vin = this.in;
    const D = 2 * Z0, G = G_HIGH * this.p.mobility, path = this.p.path, two = path === 'two', body = path !== 'string';
    let w = this.w, peak = 0; const lv = 1 - Math.exp(-1 / (0.03 * this.fs));
    for (let i = 0; i < n; i++) {
      // 1. waves arriving at each bridge
      for (let q = 0; q < NW; q++) {
        if (d[q] !== dT[q]) { const e = dT[q] - d[q]; d[q] = Math.abs(e) < 1e-6 ? dT[q] : d[q] + e * 0.01; }
        const B = buf[q], j = Math.floor(d[q]) - 1, f = d[q] - j, r = w - j;    // cubic Lagrange, 1 <= f < 2
        const f1 = f - 1, f2 = f - 2, f3 = f - 3;
        const x = -f1 * f2 * f3 / 6 * B[r & MASK] + f * f2 * f3 / 2 * B[(r - 1) & MASK] - f * f1 * f3 / 2 * B[(r - 2) & MASK] + f * f1 * f2 / 6 * B[(r - 3) & MASK];
        lp[q] = lb[q] * x + la[q] * lp[q]; vin[q] = -lp[q];
      }
      // 2. plucks: slow pull, quick release, seen directly and after reflecting from the fixed bridge
      for (let s = 0; s < NS; s++) {
        const e = ex[s]; if (!e.on) continue;
        const t = e.n++; let a = 0;
        if (t < e.up) { a = 0.5 - 0.5 * Math.cos(Math.PI * t / e.up); vin[s] *= 0.75; vin[NS + s] *= 0.75; }  // the pick mutes the old note
        else if (t < e.up + e.down) a = 0.5 + 0.5 * Math.cos(Math.PI * (t - e.up) / e.down);
        a *= e.amp; e.hist[t & 511] = a;
        const ci = Math.floor(e.comb), cf = e.comb - ci, h = e.hist;
        const late = t > ci ? (1 - cf) * h[(t - ci) & 511] + cf * h[(t - ci - 1) & 511] : 0, v = late - a;
        vin[s] += v * e.cV; vin[NS + s] += v * e.cH;
        if (t > e.up + e.down + e.comb + 2) e.on = false;
      }
      // 3. body velocity from past forces, then the exact bridge solution
      for (let p = 0; p < NP; p++) { inc[p] = vin[p] + vin[NP + p]; vh[p] = 0; }
      if (two) {
        for (let k = 0; k < K; k++) { const h = s1[k], o = k * NP; for (let p = 0; p < NP; p++) vh[p] += phi[o + p] * h; }
        for (let p = 0; p < NP; p++) rhs[p] = vh[p] - inc[p];
        for (let a = 0; a < NP; a++) { let x = inc[a]; const o = a * NP; for (let b = 0; b < NP; b++) x += inv[o + b] * rhs[b]; vb[a] = x; }
      } else vb.fill(0);
      let direct = 0;
      for (let p = 0; p < NP; p++) {
        F[p] = D * (inc[p] - vb[p]); if (p < NS) direct += F[p];
        buf[p][w & MASK] = vb[p] - vin[p]; buf[NP + p][w & MASK] = vb[p] - vin[NP + p];
      }
      for (let s = 0; s < NS; s++) { const a = Math.abs(F[s]) + Math.abs(F[NS + s]); level[s] += lv * (a - level[s]); if (a > peak) peak = a; }
      // 4. body modes and the sound they radiate
      let yL = 0, yR = 0;
      if (body) {
        for (let k = 0; k < K; k++) {
          let f = 0; const o = k * NP; for (let p = 0; p < NP; p++) f += phi[o + p] * F[p];
          const gf = g[k] * f, y = gf + s1[k]; s1[k] = s2[k] + c1[k] * y; s2[k] = -gf - c2[k] * y;
          yL += rL[k] * y; yR += rR[k] * y;
        }
        this.hp += this.hpK * (direct - this.hp); const hi = (direct - this.hp) * G * 0.8;   // sound of the modes left out
        yL += hi; yR += hi;
        this.radL += this.radK * (yL - this.radL); this.radR += this.radK * (yR - this.radR); // weak radiation below 700 Hz
        outL[i] = (yL - this.radL) * OUT_BODY; outR[i] = (yR - this.radR) * OUT_BODY;
      } else outL[i] = outR[i] = direct * OUT_STRING;
      w = (w + 1) & MASK;
    }
    this.w = w;
    this.quiet = peak < 1e-7 ? this.quiet + n : 0;
    if (this.quiet > this.fs / 4) { this.silence(); this.asleep = true; }
  }

  stringEnergy() {                                      // joules stored in the waveguides
    let e = 0; for (let q = 0; q < NW; q++) for (let j = 1; j <= Math.floor(this.d[q]); j++) { const v = this.buf[q][(this.w - j) & MASK]; e += v * v; }
    return e * Z0 / this.fs;
  }
  pitch(s) { return freqFor(this.L[s], this.bend[s]); }
}
export const OUT_BODY = 110, OUT_STRING = 0.08;          // loudness only, set from the tests

// A shakuhachi, calculated live: a jet of air blown over an edge drives the resonances of the bore, and the bore pushes the jet to and fro. The tone starts by itself, gets brighter when it is blown harder and carries the
// noise of the breath, as in the real one; no waveform is stored or drawn. The jet drive is the one used for organ pipes and recorders (Fabre, Verge, Auvray): a wave on the jet grows on its way to the edge, the edge
// splits the flow, and the split flow pushes the air in the bore. The bore is a row of resonances (modes) instead of a tube with holes; each fingering has its own row (BORE).
// Evidence tags as in koto-model.js: [P] published, [B] borrowed from another instrument, [A] assumed here, [F] set so that the calculated sound meets a measured one (test/band.test.mjs).
const RHO = 1.2, SOUND = 345, TAU = 2 * Math.PI, MODES = 14, STEP = 32, SIZE = 4096, MASK = SIZE - 1;      // kg/m³; m/s in warm, damp breath; the player's hands and lips move every 32 samples
export const FLUTE = {
  lowest: 62,         // D4 with all holes closed: the usual flute of 1.8 shaku, 54.5 cm [P]. 64: the one of 1.6 shaku in E, the other length for playing with a koto
  kan: 12, dai: 25,   // so many half tones above it the same fingerings sound an octave higher (kan), and then a still higher resonance carries the tone (dai-kan) [P]
  sharp: .42,          // the resonances of the real bore are this much as sharp as calculated: rough walls and eddies at the holes take more [F]
  gap: .008,          // m from the lips to the edge [A]
  half: .0004,        // m, half the thickness of the jet [B]
  speed: 25,          // m/s, the jet at D4; it grows with the square root of the pitch [B]
  aim: [.93, .25],      // how far beside the edge the jet is aimed, in half thicknesses, in the low and the higher registers. At 0 the even harmonics are missing [F]
  cut: 1,           // waves on the jet faster than this many times the pitch no longer grow [F]
  low: .7,            // nor do waves slower than this many times the pitch: that keeps a tone from falling into the register below, as a faster and shorter jet does for a player [A]
  gain: 1.65,         // how much more the jet gives back than the bore loses, at medium loudness: 1 is silence, more is brighter [F]
  start: 7,           // so many times more while a tone starts: the player blows harder for a moment [F]
  lift: [3, 7],       // dB: how much more air the player gives to the lowest tone of each register than to its highest, so that they are about as loud as in the recording [F]
  spoil: 2.6,           // eddies at the mouth hole that take energy from loud tones [B]
  breath: .012,        // unrest of the jet, in half thicknesses [F]
  hiss: .01,         // the breath that is heard directly [F]
  loud: 3.2e-5,       // turns the change of the flow into sound: about as loud as a koto at the same strength
};
// The resonances of a real flute (Ranpo Yokoyama, 1.8 shaku) for each fingering: Hz / sharpness / dB against the first. Calculated in our research notes from the bore and holes that Yoshikawa and Kajiwara (2015, table 2)
// measured with a CT scan, with a player's lips at the end [P for the shape, calculated for the numbers]. They explain why every tone has a colour of its own. Above 2.5 kHz they go on evenly [A].
const table = q => { const m = q.split(' ').map(v => v.split('/').map(Number)); while (m.length < MODES) m.push([m.at(-1)[0] + 300, 90, Math.max(-20, m.at(-1)[2] - 1)]); return m; };
export const BORE = {
  ro: table('296/42/0 596/60/-4 908/73/-5 1189/79/-5 1474/87/-6 1755/86/-10 2045/93/-10 2348/96/-11'),
  tsu: table('351/47/0 702/64/-4 1031/71/-6 1234/67/-11 1475/87/-6 1796/95/-8 2116/92/-11 2402/81/-15'),
  re: table('396/50/0 800/67/-4 1118/60/-13 1238/73/-9 1556/89/-6 1868/79/-13 2118/88/-12 2438/92/-12'),
  chi: table('446/53/0 906/72/-3 1141/53/-26 1320/80/-5 1619/74/-12 1874/83/-12 2181/82/-14 2442/86/-14'),
  ri: table('525/55/0 692/53/-27 1052/75/-3 1301/67/-16 1542/81/-8 1804/82/-13 2124/83/-14 2340/98/-13'),
  hi: table('594/63/0 1150/74/-3 1376/64/-17 1672/70/-16 1830/81/-13 2178/81/-17 2434/95/-13 2750/82/-18'),
  top: table('400/40/-9 800/55/-7 1200/75/0 1600/80/-8 2000/85/-9 2400/90/-10'),      // the highest tones have cross fingerings that nobody has measured: an even bore whose third resonance is the strongest [A]
};
// The fingering for a pitch, and which of its resonances carries the tone. The tones between the open holes (E flat, E, F sharp, A flat, B flat, B, C sharp) are the next higher fingering with the head lowered or a hole half covered.
const FINGER = ['ro', 'tsu', 'tsu', 'tsu', 're', 're', 'chi', 'chi', 'ri', 'ri', 'ri', 'hi'], KAN = { ro: 1, tsu: 1, re: 1, chi: 1, ri: 2, hi: 1 };
export function fingering(p, f = FLUTE) {
  const n = Math.round(p), way = FINGER[((n - f.lowest) % 12 + 12) % 12]; const up = n - f.lowest; if (up < f.kan) return [way, 0]; if (up === f.dai - 1) return ['hi', 1]; if (up < f.dai) return [way, KAN[way]];
  return ['top', 2];
}
export class Shakuhachi {
  constructor(fs, { seed = 7, flute = {} } = {}) {
    this.fs = fs; this.f = { ...FLUTE, ...flute }; this.seed = seed;
    for (const n of ['x', 'v', 'w', 'g', 'a', 'wd', 'gd', 'ad']) this[n] = new Float64Array(MODES); this.jet = new Float64Array(SIZE); this.i = 0; this.left = 0;
    this.silence();
  }
  silence() {
    for (const n of ['x', 'v', 'jet']) this[n].fill(0);
    Object.assign(this, { asleep: true, V: 0, q: 0, l1: 0, l2: 0, l3: 0, tau: 40, tauD: 0, h1: 0, h2: 0, h3: 0, o1: 0, level: 0, left: 0,
      pitch: this.f.lowest, to: this.f.lowest, slide: .012, bend: 0, bendTo: 0, bendIn: .03, base: 0, air: 0, airTo: 0, airIn: .04, puff: 0, puffOut: .05, kick: 0, wild: 0, sway: null, age: 0, turn: 0, dark: 0, blip: null, wander: 0, n: 0, hold: null, grip: null });
  }
  rnd() { return (this.seed = this.seed * 48271 % 2147483647) / 1073741823.5 - 1; }
  // ---- playing ----
  // One tone. pitch: midi number, may lie between two. vel 0-1. start: 'soft' (the breath swells), 'plain', 'tongue' (a sharp start), 'burst' (muraiki: a blast of air), 'slur' (the breath goes on, only the fingers move),
  // 'tap' (the same tone again in one breath: a finger flicks over a hole). time: seconds of the fingers' move, longer for a slide (suri). from: half tones beside the pitch where it starts, for a scoop up from a lowered head.
  blow(pitch, vel = .6, { start = 'plain', time = .012, from = 0, scoop = .09, dark = 0 } = {}) {
    const slur = (start === 'slur' || start === 'tap') && this.air > .02;
    this.to = pitch; this.slide = slur ? Math.max(.004, time) : 0; this.airTo = Math.max(.02, vel); this.asleep = false; this.dark = dark; this.age = 0; this.sway = null;
    if (start === 'tap' && slur) this.blip = { n: 0, len: Math.round(.035 * this.fs), up: 2 };
    if (slur) { this.airIn = .05; return; }
    this.pitch = pitch; this.bend = from; this.bendTo = 0; this.bendIn = scoop; this.kick = start === 'soft' ? .3 : 1;
    [this.airIn, this.puff, this.puffOut] = { soft: [.09, .3, .08], tongue: [.012, 1, .03], burst: [.006, 1.3, .12] }[start] ?? [.035, .8, .05]; this.wild = start === 'burst' ? 1 : 0;
  }
  // The head goes down (meri, below 0) or up (kari) by so many half tones; a lowered head also covers the mouth hole, and the tone gets softer and darker.
  lean(semis, time = .06) { this.bendTo = semis; this.bendIn = Math.max(.005, time); }
  // The breath swells or sinks to another strength within a tone.
  swell(vel, time = .3) { this.airTo = Math.max(.02, vel); this.airIn = Math.max(.01, time / 2.5); }
  // Shaking the head (yuri): half tones, turns a second, and how long it takes to come in.
  shake({ depth = .3, rate = 5, grow = .4 } = {}) { this.sway = depth ? { depth, rate, grow } : null; this.turn = 0; this.age = 0; }
  stop(time = .07) { this.airTo = 0; this.airIn = Math.max(.008, time / 2.5); this.sway = null; }
  // ---- the hands, lips and breath, every 32 samples ----
  hands() {
    const { fs, f } = this, dt = STEP / fs, near = t => 1 - Math.exp(-dt / Math.max(1e-4, t)); this.n++;
    this.air += near(this.airIn) * (this.airTo - this.air); if (!this.airTo && this.air < .004) this.air = 0; this.puff *= Math.exp(-dt / this.puffOut); if (this.puff < .001) this.puff = 0; this.kick *= Math.exp(-dt / .045);
    if (this.slide > .02) { const d = this.to - this.pitch, s = dt / this.slide; this.left ||= Math.abs(d); this.pitch = Math.abs(d) <= this.left * s ? this.to : this.pitch + Math.sign(d) * this.left * s; if (this.pitch === this.to) this.left = 0; } else { this.pitch += near(this.slide / 2.5) * (this.to - this.pitch); if (Math.abs(this.to - this.pitch) < .002) this.pitch = this.to; }
    this.bend += near(this.bendIn / 2.5) * (this.bendTo - this.bend); this.wander += .02 * (this.rnd() - this.wander);      // no lip is quite still
    let shake = 0; const s = this.sway; if (s) { this.age += dt; this.turn += TAU * s.rate * dt; shake = Math.sin(this.turn) * Math.min(1, this.age / s.grow); }
    let blip = 0; if (this.blip) { this.blip.n += STEP; if (this.blip.n >= this.blip.len) this.blip = null; else blip = this.blip.up; }
    const low = Math.max(0, -(this.bend + (s ? s.depth * shake : 0))), p = this.pitch + this.bend + (s ? s.depth * shake : 0) + blip + .5 * this.wander - .35 * Math.max(0, 1 - this.air / .15) * (this.airTo ? 0 : 1), hz = 440 * 2 ** ((p - 69) / 12);
    const [way, r] = this.hold === this.to ? this.grip : (this.hold = this.to, this.grip = fingering(this.to, f)), M = BORE[way], up = hz * (1 - 3e-6 * hz) / M[r][0], A = 2 / (RHO * SOUND / (2 * M[0][0] * up)), first = M[0][0] / M[0][1];      // the bore as it is fingered; lips and head move all resonances together until the tone has its pitch. (1 - 3e-6 hz): the steps of the calculation make high tones a little sharp
    for (let k = 0; k < MODES; k++) { const [F, Q, dB] = M[k], h = F * up; this.wd[k] = TAU * h; this.gd[k] = h > .42 * fs ? 1e5 : TAU * h / (Q * f.sharp); this.ad[k] = A * 10 ** (dB / 20) * (F / Q) / first; }
    const air = Math.max(0, this.air * (1 + (s ? 1.2 * s.depth * shake : 0))), blown = Math.min(1.6, air + .12 * this.puff), dark = Math.min(1, this.dark + .22 * low), u = f.speed * Math.sqrt(hz / 293.66), k = 1 - Math.exp(-TAU * f.cut * hz / fs), w = TAU * hz / fs;
    const c = Math.cos(w), si = Math.sin(w), kl = 1 - Math.exp(-TAU * f.low * hz / fs), n2 = 1 - 2 * (1 - kl) * c + (1 - kl) ** 2, re = 1 - kl * (1 - (1 - kl) * c) / n2, im = kl * (1 - kl) * si / n2; this.lp = k; this.hp = kl;
    this.tauD = Math.max(1, Math.min(SIZE - 8, (Math.PI / 2 - 2 * Math.atan2((1 - k) * si, 1 - (1 - k) * c) + Math.atan2(im, re)) / w - 1));      // the player sets lips and breath so that the push of the jet comes at the right moment for this tone
    const dd = 4 / Math.PI * Math.sqrt(2 * f.half * f.gap), even = Math.sqrt(293.66 / hz) * 10 ** ((r ? f.lift[1] * Math.max(0, 1 - (this.to - f.lowest - f.kan) / 12) : f.lift[0] * Math.max(0, 1 - (this.to - f.lowest) / 11)) / 20), full = f.half * u * even * (1 - .55 * dark); this.src = RHO * dd / f.gap * fs; this.full = full * Math.min(1.25, .12 + 1.05 * blown) * Math.min(1, blown / .05);      // even: high tones need less air for the same loudness
    const held = k * k / (1 - 2 * (1 - k) * c + (1 - k) ** 2) * Math.hypot(re, im), aim = f.aim[r ? 1 : 0], slope = 1 - Math.tanh(aim) ** 2, gain = f.gain * (.75 + .25 * (Math.min(1.1, blown) / .6) ** 3) * (1 + f.start * this.kick) * (1 - .25 * dark), Yr = this.ad[r] / this.gd[r]; this.grow = this.full > 0 ? gain / (Yr * RHO * dd / f.gap * TAU * hz * this.full * held * slope) : 0;      // held, slope: what the slowness of the jet and its aim take away
    this.rough = f.breath * (1 + 2.2 * this.puff * (1 + 2 * this.wild)) * (1 + .6 * (1 - Math.min(1, blown))); this.blast = f.hiss * (blown ** 1.6 + .5 * this.puff * (1 + this.wild)) * Math.min(1, blown / .03); this.aimed = f.aim[r ? 1 : 0] * (1 + .5 * dark);
    if (this.n === 1) { this.w.set(this.wd); this.g.set(this.gd); this.a.set(this.ad); this.tau = this.tauD; }
  }
  // ---- sound: one channel ----
  process(out, n = out.length) {
    if (this.asleep) { out.fill(0); return; }
    const { x, v, w, g, a, wd, gd, ad, jet, fs, f } = this, dt = 1 / fs, S = f.loud * fs, spoil = f.spoil * .5 * RHO / .36; let { V, q, l1, l2, l3, i, tau, h1, h2, h3, o1 } = this, peak = 0;
    for (let t = 0; t < n; t++) {
      if ((t & (STEP - 1)) === 0) this.hands();
      tau += .004 * (this.tauD - tau); const j = Math.floor(tau), r = tau - j, late = (1 - r) * jet[(i - j) & MASK] + r * jet[(i - j - 1) & MASK]; l1 += this.lp * (late - l1); l2 += this.lp * (l1 - l2); l3 += this.hp * (l2 - l3);
      const e = this.rnd(), now = this.full * (1 + Math.tanh(this.grow * (l2 - l3) - this.aimed + this.rough * e * 4)), push = this.src * (now - q) - spoil * V * Math.abs(V); q = now;
      let sum = 0; for (let k = 0; k < MODES; k++) { w[k] += .01 * (wd[k] - w[k]); g[k] += .01 * (gd[k] - g[k]); a[k] += .01 * (ad[k] - a[k]); v[k] += dt * (a[k] * push - g[k] * v[k] - w[k] * w[k] * x[k]); x[k] += dt * v[k]; sum += v[k]; }
      const d = sum - V; V = sum; i = (i + 1) & MASK; jet[i] = V;
      h1 += .55 * (e - h1); h2 += .16 * (h1 - h2); h3 = h1 - h2;      // breath between about 1.3 and 6 kHz
      o1 += .62 * (S * d + this.blast * h3 - o1); out[t] = o1; const z = Math.abs(o1); if (z > peak) peak = z;
    }
    Object.assign(this, { V, q, l1, l2, l3, i, tau, h1, h2, h3, o1 }); this.level += .2 * (peak - this.level);
    if (!this.airTo && !this.air && !this.puff && peak < 1e-5) this.silence();
  }
}

// The bass koto (jūshichigen, 17 strings): the koto's own engine (engine/koto.c) built a second time with 17 strings, each with its own weight, over a body of 2.12 m that was calculated like the koto's (body_fem/bass.py).
// So everything the koto can do, the bass can do too: presses, pulls, harmonics, stopping, slides. engine/bass.mjs writes the numbers below into the C code; after a change run: node docs/engine/build.mjs bass
// Evidence tags as in koto-model.js. Sources: research_notes, "Shakuhachi shamisen and bass koto/bass_koto.md".
import { WasmKoto } from './koto-wasm-engine.js'; import { bassWasm } from './bass-wasm.js'; import { DEFAULTS } from './koto-model.js';
export const BASS = 17;
const hz = m => 440 * 2 ** ((m - 69) / 12), MAJOR = [36, 38, 40, 41, 43, 45, 47, 48, 50, 52, 53, 55, 57, 59, 60, 62, 64];      // C2 to E4, the usual tuning, also of Miyagi's large bass koto of 1921 [P]
export const BASS_GEOM = {
  length: 2.12, width: .33,           // [P] m, 2.10 to 2.15 and 31 to 35 cm on three instruments
  total: 1.86,                        // [P] m between the fixed bridges, read off a maker's photograph (±5%)
  headX: .125, stringPitch: .0178,    // [A] m
  minL: .24, maxL: 1.68,              // [A] m, how far the bridges can go
};
// Polyester strings by their number (weight in monme), one set as a shop sells it [P]; .06 g/m for each step of the number, from the koto's 17.5 = 1.05 g/m [calculated].
const NUMBER = [70, 65, 60, 60, 55, 55, 50, 50, 45, 45, 45, 40, 40, 40, 40, 35, 35];
// Speaking lengths in the usual tuning, read off the same photograph [P, ±10%], in m. They give a pull of 180 to 220 N on every string, although nothing forced them to.
const LENGTH = [1.58, 1.52, 1.41, 1.34, 1.22, 1.12, 1.05, 1.01, .93, .85, .81, .73, .66, .59, .56, .50, .45];
export const BASS_STRINGS = NUMBER.map((n, s) => { const mu = n * 6e-5; return { mu, d: 1.12 * Math.sqrt(4 * mu / (Math.PI * 1380)), T: mu * (2 * LENGTH[s] * hz(MAJOR[s])) ** 2 }; });      // d: 12% thicker than a solid string, because a twisted one has air in it, as the koto's
export const BASS_E = 2.5e9, BASS_MAJOR = MAJOR;      // Pa. The koto's string counts as a solid rod of 10 GPa; a thicker one is twisted from more fibres that slide on each other, so its stiffness grows with its area and not with the square of it [A]
export const bassLength = (m, s) => Math.min(BASS_GEOM.maxL, Math.max(BASS_GEOM.minL, Math.sqrt(BASS_STRINGS[s].T / BASS_STRINGS[s].mu) / (2 * hz(m))));
export const bassReach = s => [BASS_GEOM.maxL, BASS_GEOM.minL].map(L => 69 + 12 * Math.log2(Math.sqrt(BASS_STRINGS[s].T / BASS_STRINGS[s].mu) / (2 * L) / 440));      // the lowest and highest tone string s can be tuned to by its bridge alone
// What differs from the koto's settings: a bigger and thicker pick, further in; bridges of 94 instead of 25 g.
export const BASS_PLAY = {
  ...DEFAULTS, pluckPos: .12,         // [P] m from the fixed bridge: 12 to 13 cm, the koto's 2 to 3
  pluckForce: 11,                     // [calculated] N: strings of twice the resistance need twice the force for the same swing
  release: .28, mobility: .85,        // [F] ms; both from three short clips of a bass koto alone (harmonics 1 to 8 within about 5 dB on average)
};
// The body file has the koto's layout (meshBody in koto-model.js), with 34 rows of shapes for each resonance instead of 26.
// few: only so many of its resonances. The file has the ones that are heard most first.
export function bassBody(buffer, few = 1e9) {
  const h = new Float32Array(buffer, 0, 4), K = h[0], NX = h[1], NP = 2 * BASS, v = new Float32Array(buffer, 16, 9 * K), q = new Int16Array(buffer, 16 + 36 * K, K * NP * NX);
  return { kind: 'mesh', modes: Array.from({ length: Math.min(K, few) }, (_, k) => { const c = i => v[i * K + k]; return { f: c(0), wood: c(1), rad: c(2), air: c(3), mass: 1, aL: c(4), bL: c(5), aR: c(6), bR: c(7), tab: q.subarray(k * NP * NX, (k + 1) * NP * NX), top: c(8) / 32767, NX, x0: h[2], dx: h[3], known: true }; }) };
}
export class BassKoto extends WasmKoto {
  constructor(fs, { body, tuning = MAJOR, few }) { super(fs, { body: bassBody(body, few), lengths: tuning.map(bassLength), Kmax: 1, make: bassWasm, strings: BASS, params: BASS_PLAY }); this.tuning = tuning; }
  setTuning(t) { this.tuning = t; t.forEach((m, s) => this.moveBridge(s, bassLength(m, s), true)); }
}

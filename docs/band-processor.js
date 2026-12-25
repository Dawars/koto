// Audio thread of the band: the instruments that accompany the kotos (shakuhachi, shamisen, bass koto), all in one place, each with its seat and loudness. band.js on the page makes it and sends it notes.
import { Shakuhachi } from './shakuhachi.js'; import { Shamisen } from './shamisen.js'; import { BassKoto } from './bass-koto.js'; import { WasmKoto } from './koto-wasm-engine.js'; import { meshBody, sketchBody, lengthFor, GEOM } from './koto-model.js';
const hz = m => 440 * 2 ** ((m - 69) / 12), strings = t => t.map(m => Math.min(GEOM.maxL, Math.max(GEOM.minL, lengthFor(hz(m)))));
// More kotos in the background, with fewer resonances than the player's: those that are heard most (order.json).
const koto = (q, f, few = 180) => { const b = f.mesh ? meshBody(f.mesh) : sketchBody(), m = f.mesh && f.order ? f.order.slice(0, few).map(k => b.modes[k]) : b.modes; return new WasmKoto(q.fs, { body: { ...b, modes: m }, lengths: strings(q.tuning), Kmax: m.length }); };
// files: { bass, mesh, order }: the bodies of the bass koto and the koto. few: how many resonances of the bass koto are calculated.
export const KINDS = { shakuhachi: (fs, q, f, few, i = 0) => new Shakuhachi(fs, { seed: 7 + i, flute: q.lowest ? { lowest: q.lowest } : {} }), shamisen: (fs, q) => new Shamisen(fs, { tuning: q.tuning }), bass: (fs, q, f, few) => new BassKoto(fs, { body: f.bass, tuning: q.tuning, few }), koto: (fs, q, f) => koto({ ...q, fs }, f) };
// What one message does to an instrument. The page writes them (events in band-score.js); the script that renders a piece into a file uses the same list.
export const DO = {
  blow: (e, m) => e.blow(m.pitch, m.vel, m.opt), lean: (e, m) => e.lean(m.semis, m.time), swell: (e, m) => e.swell(m.vel, m.time), shake: (e, m) => e.shake(m.opt), breathe: (e, m) => e.stop(m.time),      // shakuhachi
  finger: (e, m) => e.stop(m.s, m.semis, m.time), strike: (e, m) => e.pluck(m.s, m.vel, m.opt), mute: (e, m) => e.mute(m.s, m.much),      // shamisen
  pluck: (e, m) => e.pluck(m.s, m.vel, m.opt), press: (e, m) => e.press(m.s, m.semis, m.time), still: (e, m) => e.still(m.s, m.time), rub: (e, m) => e.rub(m.s, m.vel, m.opt), move: (e, m) => e.moveBridge(m.s, m.L),      // bass koto: as the koto
};
if (globalThis.registerProcessor) registerProcessor('band', class extends AudioWorkletProcessor {
  constructor(o) {
    super(); this.players = []; this.queue = []; this.volume = 1; this.l = new Float32Array(128); this.r = new Float32Array(128); this.busy = this.blocks = 0;
    const q = o.processorOptions; this.files = q.files ?? {}; this.few = q.few; this.seat(q.players); this.port.postMessage({ ready: true });
    this.port.onmessage = ({ data: m }) => {
      if (m.type === 'players') { this.queue = []; Object.assign(this.files, m.files); this.seat(m.players); } else if (m.type === 'song') this.queue = m.notes.map(n => ({ ...n, at: m.at0 + n.t })).sort((a, b) => a.at - b.at);
      else if (m.type === 'add') this.queue = [...this.queue, ...m.notes.map(n => ({ ...n, at: m.at0 + n.t }))].sort((a, b) => a.at - b.at);      // more of a song that is already playing: the big screen hands it over bit by bit (together.js)
      else if (m.type === 'stop') { this.queue = []; for (const p of this.players) p.e.airTo && p.e.stop(.08); }      // plucked strings ring on, a flute without breath does not
      else if (m.type === 'silence') { this.queue = []; for (const p of this.players) p.e.silence(); } else if (m.type === 'volume') this.volume = m.value; else if (m.type === 'gain') { const p = this.players[m.who]; if (p) p.more = m.value; } else if (m.type === 'quit') this.over = true; else this.run(m);
    };
  }
  seat(list) { this.players = list.map((q, i) => { const a = ((q.pan ?? 0) + 1) * Math.PI / 4; return { e: KINDS[q.kind](sampleRate, q, this.files, this.few, i), kind: q.kind, g: q.gain ?? 1, l: (q.gain ?? 1) * Math.cos(a) * Math.SQRT2, r: (q.gain ?? 1) * Math.sin(a) * Math.SQRT2 }; }); }
  run(m) { const p = this.players[m.who]; if (p) DO[m.type]?.(p.e, m); }
  process(_, [[L, R]]) {
    if (this.over) return false; const hall = globalThis.KOTO_HALL, t0 = Date.now(); while (this.queue.length && this.queue[0].at <= currentTime) this.run(this.queue.shift());
    const n = L.length, { l, r } = this; for (const p of this.players) {
      if (p.e.asleep) continue; if (p.kind === 'shakuhachi') { p.e.process(l, n); r.set(l); } else p.e.process(l, r, n);
      const v = this.volume * (p.more ?? 1); for (let i = 0; i < n; i++) { const mid = (l[i] + r[i]) / 2, side = (l[i] - r[i]) / 2; L[i] += v * (p.l * mid + p.g * side); R[i] += v * (p.r * mid - p.g * side); }
    }
    if (this.players.some(p => !p.e.asleep)) { const ms = Date.now() - t0; if (hall) hall.extra(ms); else globalThis.KOTO_BAND = (globalThis.KOTO_BAND ?? 0) + ms; }      // the kotos make room for the band (koto-processor.js)
    return true;
  }
});

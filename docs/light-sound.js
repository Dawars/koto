// The koto for browsers that are too slow to calculate it live: notes worked out beforehand by the same simulation (tools/make_notes.mjs), played by the browser's own sound player. It takes the same messages as the audio thread (koto-processor.js).
// What is missing compared with the live koto: strings ringing along with each other, and the touch of the pick changing with strength.
import { NS, freqFor } from './koto-model.js'; import { rubSound, flickSound } from './rub-sound.js';
const hz = m => 440 * 2 ** ((m - 69) / 12), AHEAD = .16, EVEN = 1.18;      // EVEN: 1.5 dB, measured against the live koto
const ver = globalThis.VERSION ?? '';      // a new address with every publish, see play.html
let files; export const fetchNotes = () => files ??= (async () => {                // can start before the first tap
  const map = await fetch('notes-map.json' + ver).then(r => r.json()); let z = await fetch('notes.mp3' + ver).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null);
  if (!z) { const s = (await fetch('notes.mp3.json' + ver).then(r => r.json())).map(v => Uint8Array.from(atob(v), q => q.charCodeAt(0))); z = await new Blob(s).arrayBuffer(); } return { map, z };
})().catch(e => { files = null; throw e; });
export async function loadNotes(c) {
  const { map, z } = await fetchNotes(), buffer = await c.decodeAudioData(z.slice(0)), x = buffer.getChannelData(0), from = Math.round((map.first - .08) * buffer.sampleRate); let i = from; while (i < from + 9000 && Math.abs(x[i]) < .01) i++; return { ...map, buffer, shift: i / buffer.sampleRate - map.first };      // decoders add different amounts of silence in front
}
export function lightKoto(c, notes, out, lengths, said) {
  const rubbed = new Array(NS).fill(null), pieces = new Map(), L = [...lengths], bend = new Float64Array(NS), live = new Array(NS).fill(null), all = new Set(), master = new GainNode(c, { gain: 1 }); master.connect(out); let queue = [], timer = 0;
  const stop = (v, t, fade = .012) => { v.gain.gain.setTargetAtTime(0, t, fade / 3); try { v.src.stop(t + 2 * fade); } catch { /* it has ended */ } };
  const glide = (s, t, time) => { const v = live[s]; if (v) v.src.playbackRate.setTargetAtTime(freqFor(L[s], bend[s]) * v.up / v.base, Math.max(t, v.t), Math.max(.004, time)); };
  function pluck(s, vel, opt, t) {
    const up = opt?.touch ? Math.round(1 / opt.touch) : 1, f = freqFor(L[s], bend[s]) * up, n = notes.notes.reduce((a, b) => Math.abs(Math.log(hz(b[0]) / f)) < Math.abs(Math.log(hz(a[0]) / f)) ? b : a), base = hz(n[0]); t += Math.max(0, (opt?.contact ?? 4) - 4) / 1000; if (live[s]) stop(live[s], t); if (rubbed[s]) stop(rubbed[s], t);      // a stored note starts when the pick lets go
    const src = new AudioBufferSourceNode(c, { buffer: notes.buffer, playbackRate: f / base }), gain = new GainNode(c, { gain: EVEN * notes.scale * vel / notes.vel * (up > 1 ? .5 : 1) }), v = { src, gain, base, up, t }; src.connect(gain).connect(master); src.start(t, n[1] + notes.shift, n[2]); src.onended = () => { all.delete(v); gain.disconnect(); if (live[s] === v) live[s] = null; }; live[s] = v; all.add(v);
  }
  // Scraping: a flick is made once for every pitch. A hand that keeps moving (free play) is one endless piece, played as fast as the hand goes. A new stroke takes over from the last one.
  function rub(s, vel, opt, t) {
    const v0 = opt?.speed, f = freqFor(L[s], bend[s]), key = v0 === undefined ? Math.round(12 * Math.log2(f / 440)) : 'hand', time = opt?.time ?? .09, was = rubbed[s]; let x = pieces.get(key); if (!x) { const d = v0 === undefined ? flickSound(f, c.sampleRate) : rubSound(c.sampleRate); x = new AudioBuffer({ length: d.length, sampleRate: c.sampleRate }); x.copyToChannel(d, 0); pieces.set(key, x); }
    if (was) stop(was, t, .02); if (live[s]) stop(live[s], t, .05); const steady = v0 !== undefined, src = new AudioBufferSourceNode(c, { buffer: x, loop: steady, playbackRate: steady ? Math.max(.05, v0) : 1 }), gain = new GainNode(c, { gain: steady ? 0 : vel }), v = { src, gain, t }; src.connect(gain).connect(master);
    if (steady) { gain.gain.setTargetAtTime(vel * v0, t, .003); gain.gain.setTargetAtTime(0, t + time, .012); src.start(t, Math.random() * .5); src.stop(t + time + .1); } else src.start(t);
    src.onended = () => { all.delete(v); gain.disconnect(); if (rubbed[s] === v) rubbed[s] = null; }; rubbed[s] = v; all.add(v);
  }
  function run(m, t) {
    if (m.type === 'rub') { rub(m.s, m.vel, m.opt, t); return; } if (m.type === 'still') { if (live[m.s]) stop(live[m.s], t, .09); live[m.s] = null; return; }
    if (m.type === 'pluck') pluck(m.s, m.vel, m.opt, t); else if (m.type === 'press') { bend[m.s] = Math.min(4, Math.max(-2, m.semis)); glide(m.s, t, m.time ?? .025); } else if (m.type === 'move') { L[m.s] = m.L; glide(m.s, t, .02); }
  }
  // notes of a song wait here and are handed over a little before their time
  const feed = () => { const now = c.currentTime; while (queue.length && queue[0].at < now + AHEAD) { const m = queue.shift(); run(m, Math.max(now, m.at)); said?.({ played: m.s, left: queue.length }); } if (!queue.length) { clearInterval(timer); timer = 0; } else timer ||= setInterval(feed, 40); };
  const later = (list, t0) => { queue = queue.concat(list.map(n => ({ ...n, at: t0 + n.t }))).sort((a, b) => a.at - b.at); feed(); };
  return {
    post(m) {
      const now = c.currentTime; if (m.type === 'song') { queue = []; later(m.notes, m.at0 ?? now + .1); } else if (m.type === 'add') later(m.notes, Math.max(now, m.at0 ?? 0)); else if (m.type === 'stop') { queue = []; clearInterval(timer); timer = 0; }
      else if (m.type === 'silence') { queue = []; for (const v of all) stop(v, now); live.fill(null); rubbed.fill(null); bend.fill(0); } else if (m.type === 'volume') master.gain.setTargetAtTime(m.value, now, .01); else run(m, now);
    },
    get voices() { return all.size; }, L, bend, master,
  };
}

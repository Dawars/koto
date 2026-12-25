// The koto for browsers that are too slow to calculate it live: notes worked out beforehand by the same simulation (tools/make_notes.mjs), played by the browser's own sound player. It takes the same messages as the audio thread (koto-processor.js).
// What is missing compared with the live koto: strings ringing along with each other, and the touch of the pick changing with strength.
import { NS, GEOM, PICK, TIP, DEFAULTS, bridgeLoad, freqFor, tuningLengths } from './koto-model.js'; import { rubSound, flickSound } from './rub-sound.js';
const hz = m => 440 * 2 ** ((m - 69) / 12), AHEAD = .16, EVEN = 1.18, THUMB_TONE = [3, -3, .9];      // EVEN: 1.5 dB, measured against the live koto. THUMB_TONE: plucking without the pick, a low-pass filter (times the pitch; dB) and the loudness, set to match the live koto
// Plucked further along the string (opt.pluckPos, m from its end) partial k changes by sin(k pi p / L) / sin(k pi P / L), P being the usual place, where the stored notes were plucked. A running mean over the time in which the string's wave runs that way and back does the same, p / P times as strong: what is newer than that time (a delay, taken away) is added up. LEAK: the sum forgets, over a tenth of a second.
const LEAK = 2;
export function further(c, p, L, f, to) {
  const late = p / L / f, n = late * c.sampleRate, keep = Math.exp(-2 * Math.PI * LEAK / c.sampleRate), sum = new IIRFilterNode(c, { feedforward: [p / DEFAULTS.pluckPos * (1 - keep) / (1 - keep ** n)], feedback: [1, -keep] }), delay = new DelayNode(c, { maxDelayTime: .03, delayTime: late }), minus = new GainNode(c, { gain: -(keep ** n) });
  return { from(v) { v.connect(sum); v.connect(delay).connect(minus).connect(sum); sum.connect(to); }, off() { sum.disconnect(); } };
}
const ver = globalThis.VERSION ?? '';      // a new address with every publish, see play.html
// on hosts that only take text files the sounds are stored as text
const packed = async n => new Blob((await fetch(`${n}.json${ver}`).then(r => r.json())).map(v => Uint8Array.from(atob(v), q => q.charCodeAt(0)))).arrayBuffer();
// Falling bridges: fall.mp3 holds one of a low, a middle and a high string, one after the other (seconds; tools/make_fall.mjs).
export const FALLS = { strings: [1, 6, 11], every: 3.2, before: .05, lasts: 3 };
// After them, a dropped pick hitting the same three strings and then the wood (number 13) at 1 m/s. up: stored that much louder than they are.
export const HITS = { on: [1, 6, 11, 13], from: 9.7, every: 1.3, lasts: 1.2, up: [4, 4, 4, 1] };
// Last, a finger of the left hand that lands in the middle of the same three strings at 1 m/s, without a pluck.
export const TOUCHES = { on: [1, 6, 11], from: 14.9, every: 1.3, lasts: 1.2, up: 4 };
const fetchFall = c => fetch('fall.mp3' + ver).then(r => r.ok ? r.arrayBuffer() : packed('fall.mp3')).then(z => c.decodeAudioData(z));
let files; export const fetchNotes = () => files ??= (async () => {                // can start before the first tap
  const map = await fetch('notes-map.json' + ver).then(r => r.json()); let z = await fetch('notes.mp3' + ver).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null);
  return { map, z: z ?? await packed('notes.mp3') };
})().catch(e => { files = null; throw e; });
export async function loadNotes(c) {
  const falls = fetchFall(c).catch(() => null), { map, z } = await fetchNotes(), buffer = await c.decodeAudioData(z.slice(0)), x = buffer.getChannelData(0), from = Math.round((map.first - .08) * buffer.sampleRate); let i = from; while (i < from + 9000 && Math.abs(x[i]) < .01) i++; const ready = { ...map, buffer, shift: i / buffer.sampleRate - map.first }; falls.then(b => { ready.fall = b; }); return ready;      // decoders add different amounts of silence in front. Nobody has to wait for the falling bridge
}
export function lightKoto(c, notes, out, lengths, said) {
  const rubbed = new Array(NS).fill(null), pieces = new Map(), L = [...lengths], bend = new Float64Array(NS), live = new Array(NS).fill(null), down = new Array(NS).fill(null), all = new Set(), master = new GainNode(c, { gain: 1 }); master.connect(out); let queue = [], timer = 0;
  const stop = (v, t, fade = .012) => { v.gain.gain.setTargetAtTime(0, t, fade / 3); try { v.src.stop(t + 2 * fade); } catch { /* it has ended */ } };
  const pitch = s => down[s] ? freqFor(GEOM.total, down[s].slack + bend[s]) : freqFor(L[s], bend[s]);      // without its bridge the string is free from end to end
  const glide = (s, t, time) => { const v = live[s]; if (v) v.src.playbackRate.setTargetAtTime(pitch(s) * v.up / v.base, Math.max(t, v.t), Math.max(.004, time)); };
  function pluck(s, vel, opt, t) {
    const up = opt?.touch ? Math.round(1 / opt.touch) : 1, f = pitch(s) * up, n = notes.notes.reduce((a, b) => Math.abs(Math.log(hz(b[0]) / f)) < Math.abs(Math.log(hz(a[0]) / f)) ? b : a), base = hz(n[0]); t += Math.max(0, (opt?.contact ?? 4) - 4) / 1000; if (live[s]) stop(live[s], t); if (rubbed[s]) stop(rubbed[s], t);      // a stored note starts when the pick lets go
    const pos = opt?.bare ? 0 : Math.min(opt?.pluckPos ?? 0, .46 * L[s]), far = pos > 1.2 * DEFAULTS.pluckPos ? further(c, pos, L[s], pitch(s), master) : null;
    const src = new AudioBufferSourceNode(c, { buffer: notes.buffer, playbackRate: f / base }), gain = new GainNode(c, { gain: EVEN * notes.scale * vel / notes.vel * (up > 1 ? .5 : 1) * (opt?.bare ? THUMB_TONE[2] : 1) * (pos && !far ? pos / DEFAULTS.pluckPos : 1) }), v = { src, gain, base, up, t }; src.connect(gain); if (far) far.from(gain); else if (opt?.bare) gain.connect(new BiquadFilterNode(c, { type: 'lowpass', frequency: THUMB_TONE[0] * f, Q: THUMB_TONE[1] })).connect(master); else gain.connect(master); src.start(t, n[1] + notes.shift, n[2]); src.onended = () => { all.delete(v); gain.disconnect(); far?.off(); if (live[s] === v) live[s] = null; }; live[s] = v; all.add(v);
  }
  // A bridge falls over: one stored sound for every string, the nearest of three.
  function fall(s, vel, t) {
    if (down[s]) return; if (live[s]) stop(live[s], t); live[s] = null; const v = down[s] = { slack: bridgeLoad(s, L[s]).slack, t }; if (!notes.fall) return;
    const k = FALLS.strings.reduce((b, q, i) => Math.abs(q - s) < Math.abs(FALLS.strings[b] - s) ? i : b, 0); v.src = new AudioBufferSourceNode(c, { buffer: notes.fall }); v.gain = new GainNode(c, { gain: 1 / .9 }); v.src.connect(v.gain).connect(master); v.src.start(t, k * FALLS.every + FALLS.before - .02, FALLS.lasts); v.src.onended = () => { all.delete(v); v.gain.disconnect(); }; all.add(v);
  }
  // A dropped pick touches a string (0-12) or the wood (13).
  const rest = tuningLengths('hirajoshi');
  function hit(s, speed = .5, t) {
    if (!notes.fall) return; const f = s < NS ? pitch(s) : 0, near = i => s < NS ? (HITS.on[i] < NS ? Math.abs(Math.log(freqFor(rest[HITS.on[i]]) / f)) : 99) : -HITS.on[i], k = HITS.on.reduce((b, _, i) => near(i) < near(b) ? i : b, 0);
    const src = new AudioBufferSourceNode(c, { buffer: notes.fall, playbackRate: s < NS ? f / freqFor(rest[HITS.on[k]]) : 1 }), gain = new GainNode(c, { gain: PICK.even(speed) / PICK.even(1) / .9 / HITS.up[k] }), v = { src, gain, t }; src.connect(gain).connect(master); src.start(t, HITS.from + k * HITS.every, HITS.lasts); src.onended = () => { all.delete(v); gain.disconnect(); }; all.add(v);
  }
  // A finger of the left hand touches the middle of a string: the old note stops, and a soft tap with the octave in it remains.
  function land(s, speed = TIP.speed, t) {
    if (live[s]) stop(live[s], t, .03); live[s] = null; if (!notes.fall || down[s]) return; const T = TOUCHES, f = pitch(s), far = i => Math.abs(Math.log(freqFor(rest[T.on[i]]) / f)), k = T.on.reduce((b, _, i) => far(i) < far(b) ? i : b, 0), base = freqFor(rest[T.on[k]]);
    const src = new AudioBufferSourceNode(c, { buffer: notes.fall, playbackRate: f / base }), gain = new GainNode(c, { gain: speed / .9 / T.up }), v = { src, gain, base, up: 1, t }; src.connect(gain).connect(master); src.start(t, T.from + k * T.every, T.lasts); src.onended = () => { all.delete(v); gain.disconnect(); if (live[s] === v) live[s] = null; }; live[s] = v; all.add(v);
  }
  function stand(s, to, t) { const v = down[s]; if (to) L[s] = to; if (!v) { glide(s, t, .02); return; } if (all.has(v)) stop(v, t, .03); if (live[s]) stop(live[s], t, .03); live[s] = down[s] = null; bend[s] = 0; }
  // Scraping: a flick is made once for every pitch. A hand that keeps moving (free play) is one endless piece, played as fast as the hand goes. A new stroke takes over from the last one.
  function rub(s, vel, opt, t) {
    const v0 = opt?.speed, f = pitch(s), key = v0 === undefined ? Math.round(12 * Math.log2(f / 440)) : 'hand', time = opt?.time ?? .09, was = rubbed[s]; let x = pieces.get(key); if (!x) { const d = v0 === undefined ? flickSound(f, c.sampleRate) : rubSound(c.sampleRate); x = new AudioBuffer({ length: d.length, sampleRate: c.sampleRate }); x.copyToChannel(d, 0); pieces.set(key, x); }
    if (was) stop(was, t, .02); if (live[s]) stop(live[s], t, .05); const steady = v0 !== undefined, src = new AudioBufferSourceNode(c, { buffer: x, loop: steady, playbackRate: steady ? Math.max(.05, v0) : 1 }), gain = new GainNode(c, { gain: steady ? 0 : vel }), v = { src, gain, t }; src.connect(gain).connect(master);
    if (steady) { gain.gain.setTargetAtTime(vel * v0, t, .003); gain.gain.setTargetAtTime(0, t + time, .012); src.start(t, Math.random() * .5); src.stop(t + time + .1); } else src.start(t);
    src.onended = () => { all.delete(v); gain.disconnect(); if (rubbed[s] === v) rubbed[s] = null; }; rubbed[s] = v; all.add(v);
  }
  function run(m, t) {
    if (m.type === 'fall') { fall(m.s, m.vel, t); return; } if (m.type === 'hit') { hit(m.s, m.speed, t); return; } if (m.type === 'stand') { stand(m.s, m.L, t); return; } if (m.type === 'land') { land(m.s, m.speed, t); return; }
    if (m.type === 'rub') { rub(m.s, m.vel, m.opt, t); return; } if (m.type === 'still') { if (live[m.s]) stop(live[m.s], t, .09); live[m.s] = null; return; }
    if (m.type === 'pluck') pluck(m.s, m.vel, m.opt, t); else if (m.type === 'press') { bend[m.s] = Math.min(4, Math.max(-2, m.semis)); glide(m.s, t, m.time ?? .025); } else if (m.type === 'move') { L[m.s] = m.L; glide(m.s, t, .02); }
  }
  // notes of a song wait here and are handed over a little before their time
  const feed = () => { const now = c.currentTime; while (queue.length && queue[0].at < now + AHEAD) { const m = queue.shift(); run(m, Math.max(now, m.at)); said?.({ played: m.s, by: m.type, left: queue.length }); } if (!queue.length) { clearInterval(timer); timer = 0; } else timer ||= setInterval(feed, 40); };
  const later = (list, t0) => { queue = queue.concat(list.map(n => ({ ...n, at: t0 + n.t }))).sort((a, b) => a.at - b.at); feed(); };
  return {
    post(m) {
      const now = c.currentTime; if (m.type === 'song') { queue = []; later(m.notes, m.at0 ?? now + .1); } else if (m.type === 'add') later(m.notes, Math.max(now, m.at0 ?? 0)); else if (m.type === 'stop') { queue = []; clearInterval(timer); timer = 0; }
      else if (m.type === 'silence') { queue = []; for (const v of all) stop(v, now); live.fill(null); rubbed.fill(null); bend.fill(0); } else if (m.type === 'volume') master.gain.setTargetAtTime(m.value, now, .01); else run(m, now);
    },
    close() { this.post({ type: 'stop' }); this.post({ type: 'silence' }); setTimeout(() => master.disconnect(), 100); },
    get voices() { return all.size; }, L, bend, master,
  };
}

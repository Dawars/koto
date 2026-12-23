// The sound check of "Together", on one device: it plays a short melody in its turn, and listens with its microphone to the melodies of all devices, if it may. The big screen and the phones both use this; together-check.js decides what follows from it.
// Every pluck of the melody starts with a chirp, a tick of 20 ms that can be found in noise to the millisecond. The recording stays in the memory of this page and is dropped at once; only a few numbers for each melody go to the room: how late, how clear, how loud in six bands.
export const LONG = .02, AT = [0, .19, .43, .71, 1.04], MOST = 800, SLOT = 2.2, PHRASE = 1.35, BANDS = [250, 500, 1000, 2000, 4000, 8000], SOONER = .1;      // LONG: seconds of a chirp. AT: when the plucks come; no two gaps are alike, which keeps one from being taken for the next. MOST: ms, the longest delay that is looked for. SLOT: seconds from one device's melody to the next one's. BANDS: Hz
const FROM = 1200, TO = 5200, AGREE = 4, CLEAR = 6, EARLIER = .03, SHARE = .55, THIN = 3;      // Hz: what small loudspeakers and microphones both can do. AGREE: how many chirps have to say the same. CLEAR: how far one has to stand out of the noise. EARLIER, SHARE: a wall can send back more than comes straight, so a peak up to so many seconds before the highest one counts if it has this share of it. THIN: only every third sample is looked at, after a mean; SOONER, above: a browser that thinks its loudspeaker slower than it is plays too early, so the search begins so many seconds before the due time
export const chirp = fs => Float32Array.from({ length: Math.round(LONG * fs) }, (_, i, n = Math.round(LONG * fs)) => { const t = i / fs; return Math.sin(2 * Math.PI * (FROM * t + (TO - FROM) * t * t / (2 * LONG))) * Math.sin(Math.PI * (i + .5) / n) ** 2; });
// The melody: the beginning of "Sakura", handed on from one device to the next. Every note has its octave below and many overtones, so that all bands are heard.
const TUNE = [[69, 69, 71, 69, 71], [69, 71, 72, 71, 69], [71, 69, 65, 64, 60]];
export function phrase(fs, turn = 0) {
  const x = new Float32Array(Math.round(PHRASE * fs)), tick = chirp(fs), tune = TUNE[turn % TUNE.length];
  AT.forEach((at, i) => { const i0 = Math.round(at * fs), n = x.length - i0; for (const [m, a] of [[tune[i], .3], [tune[i] - 12, .3]]) { const f = 440 * 2 ** ((m - 69) / 12); for (let k = 1; k * f < 10000; k++) { const w = 2 * Math.PI * k * f / fs, c = 2 * Math.cos(w), fall = Math.exp(-(3 + .5 * k) / fs), g = a * k ** -.75; let s1 = 0, s2 = -Math.sin(w), e = g; for (let j = 0; j < n; j++) { x[i0 + j] += e * s1 * Math.min(1, j / (.003 * fs)); const s = c * s1 - s2; s2 = s1; s1 = s; e *= fall; } } } for (let j = 0; j < tick.length; j++) x[i0 + j] += .8 * tick[j]; });
  let top = 0; for (const v of x) top = Math.max(top, Math.abs(v)); for (let i = 0; i < x.length; i++) x[i] *= .9 / top * Math.min(1, (x.length - i) / (.08 * fs)); return x;
}
const thin = x => { const y = new Float32Array(Math.floor(x.length / THIN)); for (let i = 0; i < y.length; i++) { let v = 0; for (let k = 0; k < THIN; k++) v += x[THIN * i + k]; y[i] = v / THIN; } return y; };
// heard: the recording. start: the time of its first sample, on the clock on which the melody was due at t0. Returns the delay in seconds, or null when the chirps are not to be found.
export function delayIn(heard, fs, start, t0, wave = chirp(fs)) { return find(thin(heard), fs / THIN, start, t0, thin(wave)); }
function find(heard, fs, start, t0, wave) {
  const N = Math.round((MOST / 1000 + SOONER) * fs), n = wave.length, sum = new Float32Array(N), each = [];
  for (const at of AT) { const c = new Float32Array(N), i0 = Math.round((t0 + at - start) * fs); let power = 0; for (let d = 0; d < N; d++) { const from = i0 + d; if (from < 0 || from + n > heard.length) continue; let v = 0; for (let i = 0; i < n; i++) v += heard[from + i] * wave[i]; c[d] = v; power += v * v; } const rms = Math.sqrt(power / N); if (!(rms > 1e-9)) continue; for (let d = 0; d < N; d++) sum[d] += c[d] /= rms; each.push(c); }
  if (each.length < AGREE) return null; const size = d => Math.abs(sum[d]); let top = 0; for (let d = 1; d < N; d++) if (size(d) > size(top)) top = d; const first = Math.max(1, top - Math.round(EARLIER * fs)); let best = top; for (let d = first; d < top; d++) if (size(d) >= SHARE * size(top) && size(d) >= size(d - 1) && size(d) >= size(d + 1)) { let peak = d; for (let k = d; k < Math.min(top, d + .001 * fs); k++) if (size(k) > size(peak)) peak = k; best = peak; break; }
  const close = Math.round(.002 * fs), says = each.filter(c => { for (let d = Math.max(0, best - close); d <= Math.min(N - 1, best + close); d++) if (Math.abs(c[d]) >= CLEAR * .7) return true; return false; }).length; return says >= AGREE && size(best) / each.length >= CLEAR * .55 ? best / fs : null;
}
// The energy of a sound in each band, added up from its beginning: the energy between two moments is a difference.
function bandsOf(x, fs) {
  return BANDS.map(f => { const w = 2 * Math.PI * f / fs, a = Math.sin(w) / 2 / 1.4, a0 = 1 + a, b = a / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - a) / a0, sum = new Float64Array(x.length + 1); let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < x.length; i++) { const y = b * (x[i] - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x[i]; y2 = y1; y1 = y; sum[i + 1] = sum[i] + y * y; } return sum; });
}
const mean = (sum, fs, from, to) => { const a = Math.max(0, Math.min(sum.length - 1, Math.round(from * fs))), b = Math.max(a, Math.min(sum.length - 1, Math.round(to * fs))); return b > a ? (sum[b] - sum[a]) / (b - a) : null; }, dB = v => 10 * Math.log10(v), r1 = v => Math.round(10 * v) / 10;
const own = new Map(), sent = (fs, turn) => { const k = `${fs} ${turn % TUNE.length}`; if (!own.has(k)) own.set(k, bandsOf(phrase(fs, turn), fs).map(s => mean(s, fs, 0, PHRASE))); return own.get(k); };
// What a recording says about the melodies of n devices, the first of which was due at t0: for each [delay in ms, how far it stands out of the noise in dB, how loud it is in each band in dB (null: lost in the noise)], 0 when it was not heard, or -1 when the recording does not hold it. null: the microphone gave nothing at all.
export function listenTo(heard, fs, start, t0, n) {
  let any = 0; for (let i = 0; i < heard.length; i += 7) any = Math.max(any, Math.abs(heard[i])); if (any < 1e-6) return null; const less = thin(heard), wave = thin(chirp(fs)), sums = bandsOf(heard, fs), still = sums.map(s => mean(s, fs, .05, Math.max(.2, Math.min(t0 - start - .02, .6))));
  return Array.from({ length: n }, (_, i) => { const t = t0 + i * SLOT; if (t < start || t + PHRASE > start + heard.length / fs) return -1; const late = find(less, fs / THIN, start, t - SOONER, wave), d = late === null ? null : late - SOONER; if (d === null) return 0; const x = sent(fs, i), at = t + d - start; let loud = 0, quiet = 0;
    const b = sums.map((s, k) => { const e = mean(s, fs, at, at + PHRASE), before = mean(s, fs, at - .25, at - .02), z = Math.min(before ?? Infinity, still[k] ?? Infinity); if (k && k < 5) { loud += e; quiet += z; } return e > 1.6 * z ? r1(Math.max(-150, Math.min(50, dB((e - z) / x[k])))) : null; }); return [Math.round(1000 * d), r1(Math.max(0, Math.min(90, dB(loud / Math.max(quiet, loud * 1e-9))))), ...b]; });
}
// ---- the way out: a gain and six bands ---- what the check found out about this loudspeaker is evened out here. It lies before the last step of the sound, which keeps anything from clipping.
export function createFix(sound) {
  let all = null, gain; const make = () => { if (all || !sound.last) return !!all; const c = sound.ctx; all = BANDS.map((f, i) => new BiquadFilterNode(c, { type: i === 5 ? 'highshelf' : 'peaking', frequency: i === 5 ? 6500 : f, Q: 1.2, gain: 0 })); gain = new GainNode(c); sound.out.disconnect(); [sound.out, ...all, gain, sound.last].reduce((a, b) => (a.connect(b), b)); return true; };
  return { set(fix) { if (!fix && !all || !make()) return; const t = sound.ctx.currentTime; gain.gain.setTargetAtTime(10 ** ((fix?.g ?? 0) / 20), t, .03); all.forEach((q, i) => q.gain.setTargetAtTime(fix?.eq[i] ?? 0, t, .03)); }, get on() { return !!all; } };
}
// ---- the device ----
const EAR = `registerProcessor('ear', class extends AudioWorkletProcessor { process([[a]]) { if (a) this.port.postMessage({ f: currentFrame, a: a.slice() }); return true; } });`, APPLE = () => /iP(hone|ad|od)/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, wait = ms => new Promise(r => setTimeout(r, ms)), ready = new WeakMap();
export const canListen = () => !!navigator.mediaDevices?.getUserMedia && !!globalThis.AudioWorkletNode && isSecureContext;
// id: this device in the list of who plays ('screen' for the big screen). room(): the clock of the room in ms. volume(): what the player has set. fix: from createFix.
export function createEar({ sound, id, room, volume, send, fix }) {
  let stream = null, run = 0, willing = false, node = null; const session = type => { if (navigator.audioSession) try { navigator.audioSession.type = type; } catch { /* older iPhones */ } };      // an iPhone gives a page the microphone only when it says so, and plays more quietly meanwhile
  const shut = () => { const had = stream; stream = null; had?.getTracks().forEach(t => t.stop()); if (had) { session('playback'); sound.wake?.(); } };
  async function open() { if (stream?.active) return; session('play-and-record'); try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }); } catch (e) { session('playback'); throw new Error(e.name === 'NotAllowedError' || e.name === 'SecurityError' ? 'denied' : 'no'); } }
  const quiet = () => { try { node?.stop(); } catch { /* it had not begun */ } node = null; };
  async function record(c) {
    const mine = stream; if (!ready.has(c)) { const url = URL.createObjectURL(new Blob([EAR], { type: 'text/javascript' })); ready.set(c, c.audioWorklet.addModule(url).finally(() => URL.revokeObjectURL(url))); } await ready.get(c); const mic = c.createMediaStreamSource(mine), ear = new AudioWorkletNode(c, 'ear', { channelCount: 1, channelCountMode: 'explicit' }), none = new GainNode(c, { gain: 0 }), parts = []; ear.port.onmessage = e => parts.push(e.data); mic.connect(ear).connect(none).connect(c.destination);
    return () => { ear.port.onmessage = null; for (const n of [mic, ear, none]) n.disconnect(); if (!parts.length) return null; const f0 = parts[0].f, last = parts.at(-1), heard = new Float32Array(last.f - f0 + last.a.length); for (const { f, a } of parts) heard.set(a, f - f0); return { heard, start: f0 / c.sampleRate }; };
  }
  return {
    get willing() { return willing; }, get busy() { return !!node || !!stream; },
    // Asks for the microphone; the browser may ask the player. From then on this device listens whenever there is something to hear. Says 'ok', 'denied' or 'no'.
    async allow() { if (!canListen()) { send({ k: 'ears', on: false }); return 'no'; } try { await open(); } catch (e) { willing = false; send({ k: 'ears', on: false }); return e.message; } willing = true; send({ k: 'ears', on: true }); const mine = stream; setTimeout(() => { if (stream === mine && !run) shut(); }, 4000); return 'ok'; },
    // Without a question: only when the browser has said yes for good.
    async hello() { let may = null; try { may = canListen() ? await navigator.permissions?.query({ name: 'microphone' }) : null; } catch { /* the browser does not tell */ } willing = willing || may?.state === 'granted'; if (willing) send({ k: 'ears', on: true }); },
    // The room says who plays when: m.who one after the other from m.at on, m.ears: how many devices listen.
    async tune(m) {
      const r = run = m.run, still = () => run === r, turn = m.who.indexOf(id()), c = sound.ctx, stay = () => { if (still()) { run = 0; quiet(); shut(); } }; let stop = null; quiet(); try {
        if (c && c.state !== 'running') await sound.wake?.(); if (!still()) return; const live = c && !sound.silent && c.state === 'running', there = ms => c.currentTime + (ms - room()) / 1000; fix.set(null);
        if (turn >= 0) { if (!live || !(volume() > 0) || !sound.out) send({ k: 'dumb', run: r }); else { const x = phrase(c.sampleRate, turn), b = c.createBuffer(1, x.length, c.sampleRate), told = c.outputLatency || c.baseLatency || 0; b.copyToChannel(x, 0); const s = new AudioBufferSourceNode(c, { buffer: b }), g = new GainNode(c, { gain: 1.6 * volume() }); s.connect(g).connect(sound.out); s.onended = () => { g.disconnect(); if (node === s) node = null; }; s.start(Math.max(c.currentTime, there(m.at + 1000 * SLOT * turn) - told)); node = s; } }
        if (!willing) return; if (!live) return send({ k: 'ear', run: r, r: null }); try { await open(); stop = await record(c); } catch { willing = false; send({ k: 'ears', on: false }); return send({ k: 'ear', run: r, r: null }); }
        // An iPhone is quieter while it listens, so when others listen too it stops in time for its own melody.
        const apple = APPLE(), n = m.who.length, last = apple && turn > 0 && m.ears > 1 ? turn : n, took = Math.min(100, Math.round(1000 * (stream?.getAudioTracks()[0]?.getSettings().latency ?? .02))); await wait(Math.max(0, m.at - room()) + 1000 * SLOT * last - (last < n ? 450 : 0)); const got = stop(), t0 = there(m.at); stop = null; shut(); if (!still()) return; const all = got && listenTo(got.heard, c.sampleRate, got.start, t0, n); send({ k: 'ear', run: r, r: all, own: !apple, took });
      } finally { stop?.(); if (willing) stay(); else if (still()) run = 0; }
    },
    stop() { run = 0; quiet(); shut(); },
  };
}

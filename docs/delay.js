// Helps to set the sound delay: tap along with the sound, then see whether a blossom and its note come together. Opened from the settings.
export const BEAT = .8, MOST = 400; const WARM = 2, NEED = 8, NEAR = .06;
// How long after its note a tap came, in seconds. t: the tap, counted from the first note. A tap up to .2 s too early still belongs to the coming note.
export const behind = t => ((t + .2) % BEAT + BEAT) % BEAT - .2;
// What the taps say together. The first ones are for finding the beat, and one slip among the last eight does no harm. close: how many agree; lag: the delay in ms, once enough do.
export function measure(taps) {
  const last = taps.slice(WARM).slice(-NEED), mid = a => { const b = [...a].sort((x, y) => x - y), n = b.length; return n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2; }; if (!last.length) return { close: 0, mid: null, lag: null };
  const m = mid(last), near = last.filter(v => Math.abs(v - m) <= NEAR); return { close: near.length, mid: m, lag: last.length === NEED && near.length >= NEED - 1 ? Math.min(MOST, Math.max(0, Math.round(mid(near) * 100) * 10)) : null };
}
// heard(): the time of the sound that is heard now, with the delay st.lag taken off. set(ms): changes the setting. open(): starts the sound. shut(): back to the settings.
export function delayWizard({ st, sound, heard, set, open, shut, volume, stamps, calm }) {
  const $ = i => document.getElementById(i), box = $('delay'), pad = $('delayPad'), cv = $('delayPic'), g = cv.getContext('2d'), NOTES = 60, NOTE = 6; let step = '', from = 0, start = 0, taps = [], tapped = -1e9, due = 0;
  const beats = () => { start = sound.ctx.currentTime + .7; sound.later({ type: 'song', at0: start, notes: Array.from({ length: NOTES }, (_, k) => ({ type: 'pluck', s: NOTE, vel: .75, opt: {}, t: k * BEAT })) }); };
  const show = s => { step = s; taps = []; box.dataset.step = s; pad.disabled = s !== 'tap';
    $('delayText').textContent = s === 'tap' ? 'Tap each time you hear the note. Use only your ears. Your taps leave blossoms, and these gather at your delay.' : 'Does the blossom reach the ring just when you hear the note?';
    $('delayYes').hidden = $('delaySoon').hidden = $('delayLate').hidden = s === 'tap'; $('delayEye').textContent = s === 'tap' ? 'Skip tapping' : 'Tap again'; words(); (s === 'tap' ? pad : $('delayYes')).focus({ preventScroll: true }); beats(); };
  const words = () => { const ms = Math.round(st.lag * 1000); $('delayNow').textContent = step === 'tap' ? 'Tap here' : `Sound delay: ${ms} ms`; $('delaySoon').disabled = ms >= MOST; $('delayLate').disabled = ms <= 0; };
  const leave = keep => { if (!step) return; step = ''; cancelAnimationFrame(due); sound.later({ type: 'stop' }); sound.later({ type: 'silence' }); sound.later({ type: 'volume', value: volume() }); if (!keep) set(from); shut(); };
  const tap = stamp => { if (step !== 'tap') return; const ago = Math.min(.1, Math.max(0, (performance.now() - stamp) / 1000)), t = heard() + st.lag - ago - start; if (t < -.2) return; taps.push(behind(t)); tapped = performance.now(); const r = measure(taps); if (r.lag !== null) { set(r.lag); show('look'); } };
  const nudge = d => { set(Math.min(MOST, Math.max(0, Math.round(st.lag * 1000) + d))); words(); };
  // ---- the picture: a piece of the koto with one string ----
  const flower = (img, x, y, r, a = 1) => { g.globalAlpha = a; g.drawImage(img, x - r, y - r, 2 * r, 2 * r); g.globalAlpha = 1; }, text = (t, x, y, align) => { g.textAlign = align; g.fillText(t, x, y); };
  function draw(ms) {
    due = requestAnimationFrame(draw); const D = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (!W) return; if (cv.width !== Math.round(W * D) || cv.height !== Math.round(H * D)) { cv.width = Math.round(W * D); cv.height = Math.round(H * D); } g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    if (heard() - start > (NOTES - 1) * BEAT) beats(); const y = H * .5, line = (x0, x1, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y); g.lineTo(x1, y); g.stroke(); }; g.font = `600 13px ${getComputedStyle(box).fontFamily}`; g.textBaseline = 'middle';
    if (step === 'tap') {
      const r = measure(taps), x0 = 34, x1 = W - 34, X = v => x0 + (x1 - x0) * Math.min(1, Math.max(0, (v + .1) / .6)); line(x0, x1, 2, '#f3dfba'); g.fillStyle = '#fff1e4'; for (const v of [0, 200, 400]) { g.fillRect(X(v / 1000) - 1, y - 7, 2, 14); text(v ? `${v} ms` : 'No delay', X(v / 1000), y + 34, 'center'); }
      taps.slice(-WARM - NEED).forEach((v, i, all) => { const new_ = i === all.length - 1 ? Math.max(0, 1 - (ms - tapped) / 260) : 0; flower(stamps.pink, X(v), y, calm.matches ? 13 : 13 + 9 * new_, .35 + .6 * (i + 1) / all.length); });
      if (r.mid !== null) { g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.beginPath(); g.arc(X(r.mid), y, 20, 0, 7); g.stroke(); }
      for (let i = 0; i < NEED; i++) { const x = W / 2 + (i - (NEED - 1) / 2) * 24; if (i < r.close) flower(stamps.gold, x, 20, 11); else { g.fillStyle = '#e9a3af'; g.beginPath(); g.ellipse(x, 20, 3.4, 4.6, .3, 0, 7); g.fill(); } }
    } else {
      const t = heard() - start, rx = W * .76, speed = W * .76 / 1.7, k0 = Math.round(t / BEAT), off = t - k0 * BEAT, hit = k0 >= 0 && off >= 0 ? Math.max(0, 1 - off / .25) : 0; line(0, W, 2, '#f3dfba');
      g.beginPath(); g.arc(rx, y, 25 + 4 * hit, 0, 7); g.fillStyle = hit ? `rgba(255, 246, 232, ${.3 + .6 * hit})` : 'rgba(38, 16, 40, .66)'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#fff7ee'; g.stroke();
      for (let k = Math.max(0, k0 - 1); k < Math.min(NOTES, k0 + 4); k++) { const z = k * BEAT - t; if (z >= 0) flower(stamps.pink, rx - z * speed, y, 20); else if (z > -.35) flower(stamps.gold, rx, y, calm.matches ? 22 : 20 - 60 * z, 1 + z / .35); }
    }
  }
  pad.addEventListener('pointerdown', e => { e.preventDefault(); pad.focus({ preventScroll: true }); tap(e.timeStamp); }); pad.addEventListener('keydown', e => { if (e.code !== 'Space' && e.code !== 'Enter') return; e.preventDefault(); if (!e.repeat) tap(e.timeStamp); });
  $('delayEye').onclick = () => show(step === 'tap' ? 'look' : 'tap'); $('delaySoon').onclick = () => nudge(20); $('delayLate').onclick = () => nudge(-20); $('delayYes').onclick = () => leave(true); $('delayNo').onclick = () => leave(false); document.addEventListener('visibilitychange', () => { if (document.hidden) leave(false); });
  return { cancel: () => leave(false), async start() { from = Math.round(st.lag * 1000); await open(); if (sound.silent) return false; sound.later({ type: 'stop' }); sound.later({ type: 'silence' }); sound.later({ type: 'press', s: NOTE, semis: 0 }); sound.later({ type: 'volume', value: volume() || .6 }); return true; }, show() { show('tap'); cancelAnimationFrame(due); due = requestAnimationFrame(draw); } };
}

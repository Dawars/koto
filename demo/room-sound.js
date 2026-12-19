// Echoes of a box-shaped room from mirror images, with different softness per surface and octave band. Same method as room/ism.py.
const C = 344, CARPET = [.03, .07, .16, .35, .55, .62, .65], PANEL = [.28, .22, .17, .10, .10, .11, .12], BOARD = [.25, .12, .07, .05, .07, .09, .10], AIR = [0, .0003, .0006, .001, .0024, .0065, .022];   // share of energy swallowed at 125 Hz ... 8 kHz
// x along the back wall from the corner, y out of the back wall, z up, in metres. Corner, koto and camera are read from the video picture; W, D, H and soft are not visible there.
export const TATAMI = { W: 2.7, D: 3.6, H: 2.4, soft: 1.5, src: [1.0, 0.95, 0.2], mic: [0.52, 2.14, 0.9] };
export function roomEcho(r, fs = 48000, secs = 0.42) {
  const n = Math.round(secs * fs), R = secs * C, K = 64, loss = a => a.map(s => Math.sqrt(1 - Math.min(.99, Math.max(.005, 1 - (1 - s) ** r.soft)))), table = a => a.map(b => Float64Array.from({ length: K }, (_, k) => b ** k)), tw = table(loss(PANEL)), tf = table(loss(CARPET)), tc = table(loss(BOARD)), out = [];
  for (const side of [-.08, .08]) {                                              // two microphones 16 cm apart
    const mic = [r.mic[0] + side, r.mic[1], r.mic[2]], d0 = Math.hypot(...r.src.map((v, i) => v - mic[i])), B = AIR.map(() => new Float64Array(n)), N = [r.W, r.D, r.H].map(L => Math.ceil(R / (2 * L)) + 1); let seed = 7;
    for (let px = 0; px < 2; px++) for (let ix = -N[0]; ix <= N[0]; ix++) { const dx = (1 - 2 * px) * r.src[0] + 2 * ix * r.W - mic[0]; if (Math.abs(dx) > R) continue;
      for (let py = 0; py < 2; py++) for (let iy = -N[1]; iy <= N[1]; iy++) { const dy = (1 - 2 * py) * r.src[1] + 2 * iy * r.D - mic[1], q = dx * dx + dy * dy; if (q > R * R) continue; const kw = Math.abs(ix - px) + Math.abs(ix) + Math.abs(iy - py) + Math.abs(iy);
        for (let pz = 0; pz < 2; pz++) for (let iz = -N[2]; iz <= N[2]; iz++) {
          const dz = (1 - 2 * pz) * r.src[2] + 2 * iz * r.H - mic[2], d = Math.sqrt(q + dz * dz), t = Math.round((d - d0) / C * fs), kf = Math.abs(iz - pz), kc = Math.abs(iz); if (t >= n || t < 0 || kw >= K || (!kw && !kc && kf <= 1)) continue;   // the direct sound and the floor below the koto are already in the koto model
          seed = seed * 48271 % 2147483647; const g = (kw + kf + kc > 3 && seed & 1 ? -1 : 1) * d0 / d; for (let b = 0; b < 7; b++) B[b][t] += g * tw[b][kw] * tf[b][kf] * tc[b][kc] * Math.exp(-AIR[b] * (d - d0) / 2);
        } } }
    const y = new Float32Array(n), T = 256, M = 512;                              // put the bands together
    for (let b = 0; b < 7; b++) {
      const w = f => { const x = Math.log2(Math.max(f, 1) / 125); return (b === 0 && x < 0) || (b === 6 && x > 6) ? 1 : Math.max(0, 1 - Math.abs(x - b)); }, h = new Float64Array(2 * T - 1);
      for (let i = 0; i < h.length; i++) { let v = w(0) / 2; for (let k = 1; k < M / 2; k++) v += w(k * fs / M) * Math.cos(2 * Math.PI * k * (i - T + 1) / M); h[i] = 2 * v / M * (0.5 + 0.5 * Math.cos(Math.PI * (i - T + 1) / T)); }
      for (let i = 0; i < n; i++) { const v = B[b][i]; if (v) for (let j = Math.max(0, T - 1 - i), e = Math.min(h.length, n - i + T - 1); j < e; j++) y[i + j - T + 1] += v * h[j]; }
    }
    for (let i = n - 2400; i < n; i++) y[i] *= (n - i) / 2400; out.push(y);
  }
  return out;
}
export const roomBuffer = r => c => { const [a, b] = roomEcho(r, c.sampleRate), q = c.createBuffer(2, a.length, c.sampleRate); q.copyToChannel(a, 0); q.copyToChannel(b, 1); return q; };
// First bounces, for drawing: where each path touches the surface, how late it arrives and how loud it is at 1 kHz compared with the straight path.
export function bounces(r) {
  const d0 = Math.hypot(...r.src.map((v, i) => v - r.mic[i])), L = [r.W, r.D, r.H], one = (name, ax, at, a) => { const s = [...r.src]; s[ax] = 2 * at - s[ax]; const t = (at - r.mic[ax]) / (s[ax] - r.mic[ax]), p = r.mic.map((v, i) => v + t * (s[i] - v)), d = Math.hypot(...s.map((v, i) => v - r.mic[i])), abs = 1 - (1 - a[3]) ** r.soft; return { name, p, ms: (d - d0) / C * 1000, db: 20 * Math.log10(d0 / d) + 10 * Math.log10(1 - abs) }; };
  return [one('Floor', 2, 0, CARPET), one('Back wall', 1, 0, PANEL), one('Left wall', 0, 0, PANEL), one('Right wall', 0, L[0], PANEL), one('Wall behind the camera', 1, L[1], PANEL), one('Ceiling', 2, L[2], BOARD)];
}
// Room chooser shared by the koto pages: the general small room, or the one built from the video.
export function roomPicker(sel, sound, slider) {
  const own = () => { try { return JSON.parse(localStorage.getItem('room-own')); } catch { return null; } }, o = own(); sel.append(new Option('General small room', 'general'), new Option('Tatami room from a video', 'tatami')); if (o) sel.append(new Option('My changed tatami room', 'own'));
  const set = v => { slider.value = v; sound.setRoom(v); }; let general = +slider.value; const api = { koto(v) { if (v != null) general = v; if (sel.value === 'general') set(general); } };
  const go = () => { const r = { tatami: TATAMI, own: own() }[sel.value]; sound.setRoomShape(r ? roomBuffer(r) : null); set(r ? 1 : general); try { localStorage.setItem('room', sel.value); } catch { /* private window */ } };
  try { const k = localStorage.getItem('room'); if ([...sel.options].some(q => q.value === k)) sel.value = k; } catch { /* private window */ } sel.addEventListener('change', go); if (sel.value !== 'general') go(); return api;
}

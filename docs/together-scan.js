// Reads the code on the big screen with a phone's camera, inside the game: on an iPhone a code scanned with the camera app always opens in the browser, never in the game on the Home Screen. Safari cannot read codes by itself, so this file does. It reads the codes that qr.js makes (text as bytes, error correction M, versions 1 to 10), nothing else.
// Pictures stay on the phone. Of an address only the room is taken; the page never goes where a code points to.
import { EC, BLOCKS, ALL, MASK, EXP, LOG, mul, frame } from './qr.js'; import { isRoom } from './together-core.js';
const { abs, hypot, max, min, round, floor } = Math, inv = a => EXP[255 - LOG[a]];

// Puts right up to n / 2 wrong bytes in a block of data and n check bytes (Berlekamp and Massey, Forney). null: too many are wrong.
export function mend(block, n) {
  const B = block.length, S = Array.from({ length: n }, (_, i) => block.reduce((a, b) => mul(a, EXP[i]) ^ b, 0)); if (S.every(v => !v)) return block.slice(0, B - n);
  let L = [1], P = [1], l = 0, m = 1, b = 1; for (let i = 0; i < n; i++) { let d = S[i]; for (let k = 1; k <= l; k++) d ^= mul(L[k] ?? 0, S[i - k]); if (!d) { m++; continue; } const T = L.slice(), f = mul(d, inv(b)); P.forEach((v, k) => { L[k + m] = (L[k + m] ?? 0) ^ mul(f, v); }); for (let k = 0; k < L.length; k++) L[k] ??= 0; if (2 * l <= i) { l = i + 1 - l; P = T; b = d; m = 1; } else m++; }
  while (L.at(-1) === 0) L.pop(); if (L.length - 1 !== l || 2 * l > n) return null; const at = (p, x) => p.reduceRight((a, v) => mul(a, x) ^ v, 0), O = Array.from({ length: n }, (_, i) => L.reduce((a, v, k) => k <= i ? a ^ mul(v, S[i - k]) : a, 0)), out = block.slice(); let found = 0;
  for (let p = 0; p < B; p++) { const X = EXP[p % 255], x = inv(X); if (at(L, x)) continue; let low = 0; for (let k = 1; k < L.length; k += 2) low ^= mul(L[k], EXP[LOG[x] * (k - 1) % 255]); if (!low) return null; out[B - 1 - p] ^= mul(X, mul(at(O, x), inv(low))); found++; }
  if (found !== l || Array.from({ length: n }, (_, i) => out.reduce((a, v) => mul(a, EXP[i]) ^ v, 0)).some(v => v)) return null; return out.slice(0, B - n);
}
// The text of a pattern of N by N squares (rows of true and false). null: it is none of ours, or cannot be read.
const frames = new Map(), known = v => { if (!frames.has(v)) { const f = frame(v), marks = MASK.map((_, m) => { const Q = f.M.map(r => r.slice()); f.format(Q, m); return Q; }), spots = []; f.M.forEach((r, y) => r.forEach((_, x) => { if ((y === 8 || x === 8) && marks.some(Q => Q[y][x] !== marks[0][y][x])) spots.push([y, x]); })); frames.set(v, { ...f, marks, spots }); } return frames.get(v); };
export function textOf(Q) {
  const v = (Q.length - 17) / 4, F = known(v), N = F.N; let mask = -1, off = 7; F.marks.forEach((K, m) => { const d = F.spots.reduce((a, [y, x]) => a + (K[y][x] !== Q[y][x]), 0); if (d < off) { off = d; mask = m; } }); if (mask < 0) return null;
  const all = new Array(ALL[v]).fill(0); let k = 0; for (let x = N - 1, up = true; x > 0; x -= 2, up = !up) { if (x === 6) x--; for (let i = 0; i < N; i++) { const y = up ? N - 1 - i : i; for (const c of [x, x - 1]) if (F.M[y][c] === null) { if (Q[y][c] !== (MASK[mask](c, y) === 0) && k >> 3 < all.length) all[k >> 3] |= 128 >> (k & 7); k++; } } }
  const n = BLOCKS[v], data = ALL[v] - EC[v] * n, short = floor(data / n), longer = data % n, D = Array.from({ length: n }, () => []); let at = 0; for (let i = 0; i <= short; i++) for (let b = 0; b < n; b++) if (i < short || b >= n - longer) D[b].push(all[at++]); for (let i = 0; i < EC[v]; i++) for (const d of D) d.push(all[at++]);
  const got = []; for (const d of D) { const g = mend(d, EC[v]); if (!g) return null; got.push(...g); } if (got[0] >> 4 !== 4) return null; const bits = (p, c) => { let r = 0; for (let i = p; i < p + c; i++) r = r << 1 | got[i >> 3] >> 7 - (i & 7) & 1; return r; }, wide = v > 9 ? 16 : 8, many = bits(4, wide); if (4 + wide + 8 * many > 8 * got.length) return null;
  try { return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from({ length: many }, (_, i) => bits(4 + wide + 8 * i, 8))); } catch { return null; }
}
// The mean of every dot and its eight neighbours: takes the grain out of a picture that is dark or not sharp.
function smooth(g, w, h) { const out = g.slice(0, w * h); for (let y = 1; y < h - 1; y++) for (let x = 1, i = y * w + 1; x < w - 1; x++, i++) out[i] = (g[i - w - 1] + g[i - w] + g[i - w + 1] + g[i - 1] + g[i] + g[i + 1] + g[i + w - 1] + g[i + w] + g[i + w + 1]) / 9; return out; }
// Dark or light, for every dot, compared with what lies around it, as a lamp or a dim corner changes the whole picture. g: the grey picture, w by h.
function inked(g, w, h, fine) {
  const I = new Uint32Array((w + 1) * (h + 1)), out = new Uint8Array(w * h), R = max(8, min(w, h) >> (fine ? 4 : 3)); for (let y = 0; y < h; y++) { let s = 0; for (let x = 0; x < w; x++) { s += g[y * w + x]; I[(y + 1) * (w + 1) + x + 1] = I[y * (w + 1) + x + 1] + s; } }
  for (let y = 0; y < h; y++) { const a = max(0, y - R) * (w + 1), b = min(h, y + R + 1) * (w + 1), rows = (b - a) / (w + 1); for (let x = 0; x < w; x++) { const l = max(0, x - R), r = min(w, x + R + 1); if (g[y * w + x] * rows * (r - l) < .92 * (I[b + r] - I[b + l] - I[a + r] + I[a + l])) out[y * w + x] = 1; } } return out;
}
const like = r => { const m = (r[0] + r[1] + r[2] + r[3] + r[4]) / 7; return m >= 1 && [0, 1, 3, 4].every(i => abs(r[i] - m) < .6 * m + .5) && abs(r[2] - 3 * m) < 1.5 * m + .5 ? m : 0; };      // the corners: dark, light, dark, light, dark as 1 : 1 : 3 : 1 : 1, along every line through the middle
function corners(D, w, h) {
  const out = [], across = (x, y, dx, dy) => { const at = (i, j) => i >= 0 && j >= 0 && i < w && j < h ? D[j * w + i] : -1, r = [0, 0, 0, 0, 0]; if (at(x, y) !== 1) return null; let i = 0; while (at(x + dx * i, y + dy * i) === 1) i++; const f = i; while (at(x + dx * i, y + dy * i) === 0) { r[3]++; i++; } while (at(x + dx * i, y + dy * i) === 1) { r[4]++; i++; } i = 1; while (at(x - dx * i, y - dy * i) === 1) i++; const b = i - 1; while (at(x - dx * i, y - dy * i) === 0) { r[1]++; i++; } while (at(x - dx * i, y - dy * i) === 1) { r[0]++; i++; } r[2] = f + b; const m = like(r); return m ? { m, mid: (f - 1 - b) / 2 } : null; };
  for (let y = 0; y < h; y++) { const r = [0, 0, 0, 0, 0]; let c = 0, n = 0; for (let x = 0; x <= w; x++) { const v = x < w ? D[y * w + x] : 2; if (x && v === c) { n++; continue; } if (x) { r.shift(); r.push(n); if (c === 1 && r[0] && like(r)) { const cx = round(x - r[4] - r[3] - r[2] / 2 - .5), V = across(cx, y, 0, 1); if (V) { const cy = round(y + V.mid), H = across(cx, cy, 1, 0); if (H) { const X = cx + H.mid, Y = y + V.mid, m = (V.m + H.m) / 2, near = out.find(o => hypot(o.x - X, o.y - Y) < 2.5 * m && o.m < 1.6 * m && m < 1.6 * o.m); if (near) { const k = near.n++; near.x = (near.x * k + X) / near.n; near.y = (near.y * k + Y) / near.n; near.m = (near.m * k + m) / near.n; } else out.push({ x: X, y: Y, m, n: 1 }); } } } } c = v; n = 1; } }
  return out.sort((a, b) => b.n / b.m - a.n / a.m).slice(0, 9);
}
// The map from the squares of the code (four places a) to the dots of the picture (b).
function warp(a, b) {
  const M = []; for (let i = 0; i < 4; i++) { const [x, y] = a[i], [u, v] = b[i]; M.push([x, y, 1, 0, 0, 0, -u * x, -u * y, u], [0, 0, 0, x, y, 1, -v * x, -v * y, v]); }
  for (let i = 0; i < 8; i++) { let p = i; for (let j = i; j < 8; j++) if (abs(M[j][i]) > abs(M[p][i])) p = j; if (abs(M[p][i]) < 1e-9) return null; [M[i], M[p]] = [M[p], M[i]]; for (let j = 0; j < 8; j++) if (j !== i) { const f = M[j][i] / M[i][i]; for (let k = i; k < 9; k++) M[j][k] -= f * M[i][k]; } } const t = M.map((r, i) => r[8] / r[i]);
  return (x, y) => { const d = t[6] * x + t[7] * y + 1; return [(t[0] * x + t[1] * y + t[2]) / d, (t[3] * x + t[4] * y + t[5]) / d]; };
}
// Finds a code in a grey picture and says what it holds, or null. It may lie turned or be seen from the side. way: 0 takes the picture as it is, 1 smooths it first, 2 compares each dot with its near surroundings only, for a dim screen in a bright room. The camera view tries them by turns.
export function find(g, w, h, way = 0) {
  const D = inked(way ? smooth(g, w, h) : g, w, h, way === 2), F = corners(D, w, h), dark = (x, y) => { const i = floor(x + .5), j = floor(y + .5); return i >= 0 && j >= 0 && i < w && j < h && D[j * w + i] === 1; }, sets = [];
  for (let i = 0; i < F.length; i++) for (let j = i + 1; j < F.length; j++) for (let k = j + 1; k < F.length; k++) { const t = [F[i], F[j], F[k]], ms = t.map(p => p.m); if (max(...ms) > 1.9 * min(...ms)) continue; const far = (a, b) => hypot(a.x - b.x, a.y - b.y), d = [far(t[1], t[2]), far(t[0], t[2]), far(t[0], t[1])], o = d.indexOf(max(...d)), A = t[o]; let [B, C] = t.filter(p => p !== A); const p = far(A, B), q = far(A, C); if (min(p, q) < 10 * min(...ms) || max(p, q) > 2.2 * min(p, q)) continue; const cos = ((B.x - A.x) * (C.x - A.x) + (B.y - A.y) * (C.y - A.y)) / p / q; if (abs(cos) > .5) continue; if ((B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x) < 0) [B, C] = [C, B]; sets.push({ A, B, C, off: abs(cos) + abs(p / q - 1) + max(...ms) / min(...ms) }); }
  // how wide one square is on the way from one corner to another: its edge lies three and a half squares from the middle
  const square = (P, Q) => { const d = hypot(Q.x - P.x, Q.y - P.y), ux = (Q.x - P.x) / d, uy = (Q.y - P.y) / d; let was = true, turns = 0; for (let s = 0; s < d; s += .25) { const now = dark(P.x + ux * s, P.y + uy * s); if (now !== was) { was = now; if (++turns === 3) return s / 3.5; } } return 0; };
  for (const { A, B, C } of sets.sort((a, b) => a.off - b.off).slice(0, 8)) {
    const sides = [[A, B], [A, C]].map(([P, Q]) => { const a = square(P, Q), b = square(Q, P); return a && b ? hypot(Q.x - P.x, Q.y - P.y) / ((a + b) / 2) + 7 : 0; }).filter(Boolean); if (!sides.length) continue; const v0 = (sides.reduce((a, b) => a + b, 0) / sides.length - 17) / 4, first = round(v0);
    for (const v of [first, first + (v0 > first ? 1 : -1), first + (v0 > first ? -1 : 1)]) {
      if (v < 1 || v > 10) continue; const N = 17 + 4 * v, e = N - 7, ax = [(B.x - A.x) / e, (B.y - A.y) / e], ay = [(C.x - A.x) / e, (C.y - A.y) / e], flat = (x, y) => [A.x + ax[0] * (x - 3.5) + ay[0] * (y - 3.5), A.y + ax[1] * (x - 3.5) + ay[1] * (y - 3.5)], fourth = [];
      // the small square near the fourth corner tells how the picture is seen from the side
      if (v > 1) { const R = min(8, 2.5 + .14 * N); for (let j = -R; j <= R; j += .34) for (let i = -R; i <= R; i += .34) { let s = 0; for (let y = -2; y <= 2 && s > -4; y++) for (let x = -2; x <= 2; x++) { const [X, Y] = flat(N - 6.5 + i + x, N - 6.5 + j + y); s += dark(X, Y) === (max(abs(x), abs(y)) !== 1) ? 1 : -1; } if (s >= 17) fourth.push({ s: s - .15 * hypot(i, j), i, j }); } fourth.sort((a, b) => b.s - a.s); }
      const tries = []; for (const f of fourth) { if (tries.length > 4) break; const same = fourth.filter(q => hypot(q.i - f.i, q.j - f.j) < 1 && q.s > f.s - 3), i = same.reduce((a, q) => a + q.i, 0) / same.length, j = same.reduce((a, q) => a + q.j, 0) / same.length; if (!tries.some(t => hypot(t[0] - i, t[1] - j) < .8)) tries.push([i, j]); } tries.push(null);
      for (const t of tries) { const W = warp([[3.5, 3.5], [N - 3.5, 3.5], [3.5, N - 3.5], t ? [N - 6.5, N - 6.5] : [N - 3.5, N - 3.5]], [[A.x, A.y], [B.x, B.y], [C.x, C.y], t ? flat(N - 6.5 + t[0], N - 6.5 + t[1]) : flat(N - 3.5, N - 3.5)]); if (!W) continue;
        const Q = Array.from({ length: N }, (_, y) => Array.from({ length: N }, (_, x) => { let n = 0; for (const [a, b] of [[.5, .5], [.5, .5], [.3, .5], [.7, .5], [.5, .3], [.5, .7]]) n += dark(...W(x + a, y + b)); return n >= 3; })), text = textOf(Q); if (text !== null) return text; }
    }
  } return null;
}
// The room in what a code holds: the address of a phone's page (play.html?room=ABCD). '' for any other code.
export function roomIn(text) { try { const u = new URL(text), r = (u.searchParams.get('room') ?? '').toUpperCase(); return /^https?:$/.test(u.protocol) && isRoom(r) ? r : ''; } catch { return ''; } }

// ---- the camera ----
export const canScan = () => !!navigator.mediaDevices?.getUserMedia && isSecureContext;
const SIDE = 720, PAUSE = 90;
// Shows the camera in video and looks for a code until there is one. found(room), other(): a code, but not of a room. Gives stop(). Throws 'denied' or 'no' when there is no camera to be had.
export async function scan({ video, found, other }) {
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } } }); } catch (e) { throw new Error(e.name === 'NotAllowedError' || e.name === 'SecurityError' ? 'denied' : 'no'); }
  let on = true, timer = 0, turn = 0; const stop = () => { on = false; clearTimeout(timer); stream.getTracks().forEach(t => t.stop()); video.srcObject = null; }; const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), grey = new Uint8Array(SIDE * SIDE);
  Object.assign(video, { muted: true, playsInline: true, srcObject: stream }); video.play?.()?.catch(() => {}); let own = null; try { own = globalThis.BarcodeDetector && (await BarcodeDetector.getSupportedFormats()).includes('qr_code') ? new BarcodeDetector({ formats: ['qr_code'] }) : null; } catch { /* only ours then */ } if (!on) return stop;
  // By turns the whole picture, made smaller, and its middle dot by dot, for a screen far away.
  const look = async () => { if (!on) return; const W = video.videoWidth, H = video.videoHeight; let text = null; if (W && H && !document.hidden) { const part = turn++ % 2 ? min(SIDE, W, H) : min(W, H), k = turn % 4 === 1 ? max(W, H) : part, n = min(SIDE, k); c.width = c.height = n; x.fillStyle = '#888'; x.fillRect(0, 0, n, n); x.drawImage(video, (W - k) / 2, (H - k) / 2, k, k, 0, 0, n, n); try { text = own ? (await own.detect(c))[0]?.rawValue ?? null : null; } catch { own = null; } if (!on) return; if (text === null) { const d = x.getImageData(0, 0, n, n).data; for (let i = 0; i < n * n; i++) grey[i] = (d[4 * i] * 77 + d[4 * i + 1] * 150 + d[4 * i + 2] * 29) >> 8; text = find(grey, n, n, (turn >> 1) % 3); } } if (text !== null) { const room = roomIn(text); if (room) { stop(); return found(room); } other?.(); } timer = setTimeout(look, PAUSE); };
  look(); return stop;
}

// The tatami room: drawing, first echoes and listening. Geometry from room/camera.py, sound from room-sound.js.
import { createSound, meshFile, loadMesh } from './sound.js'; import { choices } from './places.js'; import { NS, DEFAULTS, tuningLengths } from './koto-model.js'; import { loadKotos, fillPicker } from './kotos.js'; import { TATAMI, roomEcho, bounces } from './room-sound.js';
await loadMesh();
const $ = id => document.getElementById(id), room = { ...TATAMI }, L = tuningLengths('hirajoshi'), params = { ...DEFAULTS }, say = t => { $('state').textContent = t; };
const sound = createSound({ start: () => ({ lengths: L, body: meshFile ? 'mesh' : 'sketch', params, volume: +$('volume').value }), onerror: say });

// ---- sound ----
let timer = 0, echo = null;
function rebuild() {
  echo = null; const make = c => { echo ??= roomEcho(room, c.sampleRate); const b = c.createBuffer(2, echo[0].length, c.sampleRate); echo.forEach((x, i) => b.copyToChannel(x, i)); return b; };
  sound.setRoomShape(make); const x = (echo ??= roomEcho(room, sound.ctx?.sampleRate ?? 48000))[0], fs = sound.ctx?.sampleRate ?? 48000; let e = 0; const back = new Float64Array(x.length); for (let i = x.length - 1; i >= 0; i--) back[i] = e += x[i] * x[i];
  const at = d => back.findIndex(v => v < back[0] * 10 ** (-d / 10)); $('fade').textContent = `Echoes fade away (by 60 dB) in about ${(3 * (at(25) - at(5)) / fs).toFixed(2)} s.`;
}
const level = () => sound.setRoom($('on').checked ? 1 : 0); $('on').addEventListener('change', level); level(); $('volume').addEventListener('input', e => sound.later({ type: 'volume', value: +e.target.value }));
$('listen').addEventListener('click', () => { const N = [[0, 6], [.45, 7], [.9, 8], [1.8, 6], [2.25, 7], [2.7, 8], [3.6, 12], [3.75, 10], [3.9, 7], [4.05, 4], [4.2, 1]]; sound.send({ type: 'song', notes: N.map(([t, s]) => ({ type: 'pluck', s, vel: .6, opt: {}, t: t + .05 })) }); });
fillPicker($('koto-pick'), await loadKotos(), k => { Object.assign(params, k.params); sound.later({ type: 'set', params: k.params }); sound.setTone(k.tone); sound.setTrim(k.trim); });

// ---- 3D drawing ----
const cv = $('view'), g = cv.getContext('2d'), CAM = { f: 1380.9, pan: .099, tilt: .285 }, view = { mode: 'out', az: .55, el: .5, dist: 6.6 }; let W = 0, H = 0, cam = null;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const n = Math.hypot(...a); return a.map(v => v / n); };
function aim() {
  if (view.mode === 'video') { const { pan: a, tilt: b, f } = CAM, fw = [Math.sin(a) * Math.cos(b), -Math.cos(a) * Math.cos(b), -Math.sin(b)], r = [Math.cos(a), Math.sin(a), 0]; cam = { eye: room.mic, r, u: cross(fw, r).map(v => -v), f: fw, k: f * Math.min(W / 1280, H / 720) }; if (cam.u[2] < 0) cam.u = cam.u.map(v => -v); return; }
  const c = [room.W / 2, room.D / 2, room.H * .3], el = view.mode === 'top' ? 1.5 : view.el, az = view.mode === 'top' ? 0 : view.az, d = view.dist * Math.max(1, 1.25 * H / W) * Math.max(room.W, room.D, 3.2) / 3.6, eye = [c[0] + d * Math.sin(az) * Math.cos(el), c[1] + d * Math.cos(az) * Math.cos(el), c[2] + d * Math.sin(el)], f = unit(sub(c, eye)), r = unit([-f[1], f[0], 0]); cam = { eye, r, u: null, f, k: H * 1.35 }; cam.u = cross(f, r); if (cam.u[2] < 0) cam.u = cam.u.map(v => -v);
}
const local = p => { const d = sub(p, cam.eye); return [dot(d, cam.r), dot(d, cam.u), dot(d, cam.f)]; }, flat = q => [W / 2 + cam.k * q[0] / q[2], H / 2 - cam.k * q[1] / q[2]], NEAR = .05;
function path(pts, close = true) {                                              // clipped at the near plane
  const q = pts.map(local), o = []; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; if (a[2] > NEAR) o.push(a); if ((close || i < q.length - 1) && (a[2] > NEAR) !== (b[2] > NEAR)) { const t = (NEAR - a[2]) / (b[2] - a[2]); o.push(a.map((v, j) => v + t * (b[j] - v))); } }
  g.beginPath(); o.forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](...flat(v))); if (close) g.closePath(); return o.length > 1;
}
const fill = (p, c) => { if (path(p)) { g.fillStyle = c; g.fill(); } }, line = (p, c, w = 1, dash = []) => { if (path(p, false)) { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(dash); g.stroke(); g.setLineDash([]); } };
const YAW = .072, AX = [Math.cos(YAW), Math.sin(YAW)], onKoto = (l, lat, z) => [.43 + AX[0] * l + AX[1] * lat, .883 + AX[1] * l - AX[0] * lat, z - .033 * l], arch = lat => -lat * lat / .54;   // l from the right-hand end, lat toward the player
function koto() {
  const top = .225, low = .14, half = .122, A = -.1, B = 1.72, n = 10, lat = i => -half + 2 * half * i / n, side = cam.eye[1] > .95 ? -half : half;
  for (const l of [.12, 1.45]) for (const s of [-.09, .09]) line([onKoto(l, s, low), onKoto(l, s, .033 * l)], '#2b1a10', 4);
  fill([onKoto(A, side, low), onKoto(B, side, low), onKoto(B, side, top + arch(half)), onKoto(A, side, top + arch(half))], '#54341f');
  const end = cam.eye[0] > 1.3 ? B : A; fill([onKoto(end, -half, low), ...Array.from({ length: n + 1 }, (_, i) => onKoto(end, lat(i), top + arch(lat(i)))), onKoto(end, half, low)], '#3c2415');
  for (let i = 0; i < n; i++) fill([onKoto(A, lat(i), top + arch(lat(i))), onKoto(B, lat(i), top + arch(lat(i))), onKoto(B, lat(i + 1) + .001, top + arch(lat(i + 1))), onKoto(A, lat(i + 1) + .001, top + arch(lat(i + 1)))], i % 2 ? '#7d5231' : '#85593a');
  for (let s = 0; s < NS; s++) { const y = (s - 6) * .0175, z = top + arch(y), l = L[s]; line([onKoto(0, y, z + .012), onKoto(l, y, z + .048), onKoto(1.62, y, z + .012)], '#f4ecd2', .8); fill([onKoto(l, y - .011, z), onKoto(l, y - .003, z + .048), onKoto(l, y + .003, z + .048), onKoto(l, y + .011, z)], '#fffaf0'); }
}
function surfaces() {
  const { W: w, D: d, H: h } = room, e = cam.eye, wood = '#d3ab72', pale = '#e6d9bd', groove = '#9c7443';
  const faces = [
    { on: e[2] > 0, p: [[0, 0, 0], [w, 0, 0], [w, d, 0], [0, d, 0]], c: '#c3cfba', seen: [[0, 0, 0], [0, .58, 0], [1.45, .73, 0], [1.74, 0, 0]], s: '#93b09a' },
    { on: e[1] > 0, p: [[0, 0, 0], [w, 0, 0], [w, 0, h], [0, 0, h]], c: pale, seen: [[0, 0, 0], [1.75, 0, 0], [1.75, 0, .83], [0, 0, .84]], s: wood, lines: [w, a => [a, 0]] },
    { on: e[0] > 0, p: [[0, 0, 0], [0, d, 0], [0, d, h], [0, 0, h]], c: '#dccfb1', seen: [[0, 0, 0], [0, .58, 0], [0, .57, .85], [0, 0, .84]], s: '#c49c63', lines: [d, a => [0, a]] },
    { on: e[0] < w, p: [[w, 0, 0], [w, d, 0], [w, d, h], [w, 0, h]], c: '#dccfb1', lines: [d, a => [w, a]] },
    { on: e[1] < d, p: [[0, d, 0], [w, d, 0], [w, d, h], [0, d, h]], c: pale, lines: [w, a => [a, d]] },
    { on: e[2] < h, p: [[0, 0, h], [w, 0, h], [w, d, h], [0, d, h]], c: '#efe8d6' }];
  for (const q of faces) { if (!q.on) continue; fill(q.p, q.c); if (q.seen) fill(q.seen, q.s); if (q.lines) for (let a = .046; a < q.lines[0]; a += .094) { const [x, y] = q.lines[1](a), known = q.seen && a < (q.p[1][0] ? 1.75 : .58); line([[x, y, 0], [x, y, h]], 'rgba(120,88,48,.16)', 1); if (known) line([[x, y, 0], [x, y, .84]], groove, 1.2); } line([...q.p, q.p[0]], '#7d7358', 1, q.seen ? [] : [5, 5]); }
  const bx = [[0, 0], [w, 0], [w, d], [0, d]]; for (const [x, y] of bx) line([[x, y, 0], [x, y, h]], '#8d8468', 1, [5, 5]); line([...bx.map(([x, y]) => [x, y, h]), [0, 0, h]], '#8d8468', 1, [5, 5]);
}
function label(p, t, dy = -10) { const q = local(p); if (q[2] < NEAR) return; const [x, y] = flat(q); g.font = '600 13px ui-sans-serif, system-ui'; const w = g.measureText(t).width; g.fillStyle = 'rgba(34,39,29,.82)'; g.fillRect(x - w / 2 - 6, y + dy - 14, w + 12, 20); g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(t, x, y + dy); }
function draw() {
  const r = devicePixelRatio || 1; W = cv.clientWidth; H = cv.clientHeight; if (cv.width !== Math.round(W * r)) cv.width = Math.round(W * r); if (cv.height !== Math.round(H * r)) cv.height = Math.round(H * r); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H); aim(); surfaces(); koto();
  if ($('rays').checked) for (const b of bounces(room)) { const a = Math.min(1, Math.max(.22, 1.25 + b.db / 10)); line([room.src, b.p, ...(view.mode === 'video' ? [] : [room.mic])], `rgba(163,60,20,${a})`, 2); const q = local(b.p); if (q[2] > NEAR) { g.beginPath(); g.arc(...flat(q), 4, 0, 7); g.fillStyle = '#a33c14'; g.fill(); } }
  if (view.mode === 'video') { const k = Math.min(W / 1280, H / 720); g.strokeStyle = '#22271d'; g.lineWidth = 1.5; g.strokeRect(W / 2 - 640 * k, H / 2 - 360 * k, 1280 * k, 720 * k); } else { label(room.mic, 'Camera and microphone'); label([1.75, 1.05, .2], 'Koto', 26); }
}
function table() { $('list').tBodies[0].replaceChildren(...bounces(room).sort((a, b) => a.ms - b.ms).map(b => { const r = document.createElement('tr'); r.append(...[b.name, `${b.ms.toFixed(1)} ms`, `${b.db.toFixed(0).replace('-', '−')} dB`].map(t => Object.assign(document.createElement('td'), { textContent: t }))); return r; })); }
const unit_ = { W: ' m', D: ' m', H: ' m', soft: '×' }, show = () => { for (const k of ['W', 'D', 'H', 'soft']) { $(k).value = room[k]; $(k + 'Out').textContent = room[k].toFixed(1) + unit_[k]; } say(`${room.W.toFixed(1)} × ${room.D.toFixed(1)} m, about ${(room.W * room.D / 1.62).toFixed(0)} mats. Drag to turn, scroll to zoom.`); table(); draw(); clearTimeout(timer); timer = setTimeout(rebuild, 150); };
for (const k of ['W', 'D', 'H', 'soft']) $(k).addEventListener('input', e => { room[k] = +e.target.value; show(); }); $('reset').addEventListener('click', () => { Object.assign(room, TATAMI); show(); });
$('use').addEventListener('click', () => { const same = ['W', 'D', 'H', 'soft'].every(k => room[k] === TATAMI[k]); try { if (!same) localStorage.setItem('room-own', JSON.stringify(room)); localStorage.setItem('room', same ? 'tatami' : 'own'); say('The koto pages now use this room.'); } catch { say('This browser does not allow saving, so the room could not be kept.'); } });
const pick = m => { view.mode = m; document.querySelector(`input[name=cam][value=${m}]`).checked = true; draw(); }; document.querySelectorAll('input[name=cam]').forEach(i => i.addEventListener('change', () => pick(i.value))); $('rays').addEventListener('change', draw);
const turn = (dx, dy) => { if (view.mode !== 'out') pick('out'); view.az -= dx; view.el = Math.min(1.45, Math.max(.05, view.el + dy)); draw(); }, zoom = k => { if (view.mode === 'video') return; view.dist = Math.min(14, Math.max(3, view.dist * k)); draw(); };
let drag = null; cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); }); cv.addEventListener('pointermove', e => { if (!drag) return; turn((e.clientX - drag[0]) * .008, (e.clientY - drag[1]) * .006); drag = [e.clientX, e.clientY]; }); for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, () => { drag = null; });
cv.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(e.deltaY * .001)); }, { passive: false }); cv.addEventListener('keydown', e => { const k = { ArrowLeft: [.1, 0], ArrowRight: [-.1, 0], ArrowUp: [0, .08], ArrowDown: [0, -.08] }[e.key]; if (k) { e.preventDefault(); turn(...k); } else if (e.key === '+' || e.key === '=') zoom(.9); else if (e.key === '-') zoom(1.1); });
new ResizeObserver(draw).observe(cv); show();
choices({ W: $('W'), D: $('D'), H: $('H'), soft: $('soft'), cam: document.querySelectorAll('input[name=cam]'), rays: $('rays'), on: $('on') });      // the room as it is set and the view stand in the address, so a refresh keeps them (places.js)

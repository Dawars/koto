import { createSound, meshFile, loadMesh } from './sound.js'; import { choices } from './places.js'; import { loadKotos, fillPicker, fillJi } from './kotos.js'; import { roomPicker } from './room-sound.js'; import { foldView } from './body-view.js'; import { jiPath } from './ji-draw.js';
import { NS, GEOM, DEFAULTS, TUNINGS, tuningLengths, lengthFor, freqFor, sketchBody, meshBody, placeBody, admittanceCurve, evenly } from './koto-model.js';
import { binary } from './binary.js'; await loadMesh();

const $ = id => document.getElementById(id);
const NAMES = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '斗', '為', '巾'];
import { CODES, US, watchKeys, isLetter } from './keys.js'; const CAPS = [...US];      // what is printed on the keys of the strings
const PATHS = {
  string: 'The raw push of the strings on rigid bridges. No wood at all, so it sounds thin and dry.',
  one: 'The body colours the sound but never acts back on the strings. Most simple instrument models stop here.',
  two: 'Strings and body push on each other. The wood now changes how long each overtone lasts, and other strings ring along.',
};
const state = { L: tuningLengths('hirajoshi'), bend: new Float32Array(NS), level: new Float32Array(NS), sel: 6, params: { ...DEFAULTS }, flash: new Float64Array(NS), touched: new Float64Array(NS).fill(-1e9), tech: 'plain' };
const bodies = { sketch: sketchBody(), ...(meshFile ? { mesh: meshBody(meshFile) } : {}) };
state.body = meshFile ? 'mesh' : 'sketch';
const BODIES = {
  mesh: `A 3D model of the whole koto: thick arched shell, back, inner bars, the air inside and two soundholes. Its shape was measured in the CT pictures of a real koto, made in Tokyo in 1981. Its ${bodies.mesh?.modes.length ?? 0} resonances and the sound each one sends to a listener 1.5 m away were worked out in advance.`,
  sketch: 'A rough version: fifteen published resonance frequencies of a whole koto with simplified shapes, and 49 invented ones above them.',
};

const GRID = Array.from({ length: 421 }, (_, i) => 50 * 80 ** (i / 420));

// ---- sound ----
const sound = createSound({ start: () => ({ lengths: state.L, body: state.body, params: state.params, place: state.place, volume: +$('volume').value }), onerror: t => say(t), onmessage: m => {
  if (m.level) { state.level = m.level; state.bend = m.bend; }
  if ('played' in m) { state.flash[m.played] = performance.now(); select(m.played); if (!m.left) songEnded(); }
} });
const { send, later } = sound, vib = foldView(sound, () => state.L);
const say = t => { $('hint').textContent = t; };

// ---- notes ----
const NOTE = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
function note(f) { const m = 69 + 12 * Math.log2(f / 440), r = Math.round(m), c = Math.round((m - r) * 100); return { name: NOTE[(r % 12 + 12) % 12] + (Math.floor(r / 12) - 1), cents: c, midi: r }; }
const cents = c => c ? `${c > 0 ? '+' : '−'}${Math.abs(c)} cents` : 'in tune';

// Left-hand techniques: a touch at the middle of the string (harmonic), or a push or pull beyond the bridge just after the pluck.
let hKey = false; const tech = () => hKey ? 'harmonic' : state.tech, gesture = new Map();
const HAND = { push: [1, 'pushed'], pull: [-1, 'pulled'] };
const level = (pos = state.params.pluckPos) => evenly(pos, base.pluckPos);      // plucked further in, a string would be far too loud
function pluck(s, vel = 0.8, opt, how = tech()) {
  select(s); state.flash[s] = performance.now(); endGesture(s);
  if (how === 'harmonic') { opt = { ...opt, touch: 0.5 }; if (opt.pluckPos > 0.35 * state.L[s]) delete opt.pluckPos;   // plucking at the still point would give no octave at all
    state.touched[s] = performance.now(); }
  const sent = send({ type: 'pluck', s, vel: vel * level(opt?.pluckPos), opt });
  if (HAND[how] && !held.has(s)) sent.then(() => {                              // pluck, bend, then let the string come back
    endGesture(s); const semis = HAND[how][0], mark = { x: (X(state.L[s]) + X(GEOM.total)) / 2, semis };
    gesture.set(s, { mark, ids: [setTimeout(() => { if (held.has(s)) return; held.set(s, mark); press(s, semis, 0.05); }, 260), setTimeout(() => endGesture(s), 900)] });
  });
  return sent;
}
function endGesture(s) { const q = gesture.get(s); if (!q) return; gesture.delete(s); q.ids.forEach(clearTimeout); if (held.get(s) === q.mark) { held.delete(s); press(s, 0, 0.06); } }
function press(s, semis, time) { later({ type: 'press', s, semis, time }); }
function move(s, L) { state.L[s] = Math.min(GEOM.maxL, Math.max(GEOM.minL, L)); later({ type: 'move', s, L: state.L[s] }); if (!sound.ctx) vib.lengths(state.L); label(s); if (s === state.sel) drawPlot(); }
function select(s) { if (state.sel !== s) { buttons[state.sel].removeAttribute('aria-current'); state.sel = s; drawPlot(); } buttons[s].setAttribute('aria-current', 'true'); $('plotName').textContent = NAMES[s]; }

const buttons = NAMES.map((n, s) => {
  const b = document.createElement('button'); b.type = 'button';
  b.innerHTML = `<span class="k">${n}</span><span class="n"></span><span class="c"></span>`;
  b.addEventListener('click', () => { pluck(s); played(s); }); b.addEventListener('keydown', e => {
    if (e.code !== 'ArrowLeft' && e.code !== 'ArrowRight') return; e.preventDefault();
    move(s, state.L[s] * 2 ** ((e.code === 'ArrowLeft' ? 10 : -10) / 1200)); describe(s);
  });
  const card = document.createElement('div'), more = document.createElement('div'); card.className = 'card'; more.className = 'more';
  for (const [how, sign, word] of [['harmonic', '○', 'harmonic'], ['push', '押', 'push'], ['pull', 'ヒ', 'pull']]) {
    const q = Object.assign(document.createElement('button'), { type: 'button', textContent: sign, title: word }); q.setAttribute('aria-label', `String ${s + 1}, ${word}`); q.addEventListener('click', () => { pluck(s, 0.8, undefined, how); played(s, how); }); more.append(q);
  }
  card.append(b, more); $('strings').append(card); return b;
});
function label(s) { const n = note(freqFor(state.L[s])), b = buttons[s]; b.querySelector('.n').textContent = n.name; b.querySelector('.c').textContent = n.cents ? `${n.cents > 0 ? '+' : '−'}${Math.abs(n.cents)}` : CAPS[s]; b.setAttribute('aria-label', `String ${s + 1}, ${n.name}, ${cents(n.cents)}. Left and right arrows move its bridge.`); }
function describe(s) { const f = freqFor(state.L[s]), n = note(f); say(`String ${NAMES[s]}: ${n.name}, ${cents(n.cents)}, ${f.toFixed(0)} Hz, bridge at ${(state.L[s] * 100).toFixed(1)} cm`); }
function played(s, how = tech()) { const n = note(freqFor(state.L[s])); if (how === 'harmonic') say(`String ${NAMES[s]}: harmonic, sounds ${note(2 * freqFor(state.L[s])).name}, an octave above ${n.name}`); else if (HAND[how]) say(`String ${NAMES[s]}: ${n.name}, then ${HAND[how][1]} a semitone ${how === 'push' ? 'up' : 'down'}`); else describe(s); }

// ---- koto drawing ----
const cv = $('koto'), g = cv.getContext('2d'); let W = 0, H = 0, wood = null;
const X = L => { const pad = Math.max(26, W * 0.035); return W - pad - L / GEOM.total * (W - 2 * pad); };      // distance from the right fixed bridge
const invX = x => { const pad = Math.max(26, W * 0.035); return (W - pad - x) / (W - 2 * pad) * GEOM.total; };
const Y = s => H * 0.085 + (H * 0.83) * s / (NS - 1);
function fit(c, ctx2) { const r = c.getBoundingClientRect(), d = devicePixelRatio || 1; c.width = Math.round(r.width * d); c.height = Math.round(r.height * d); ctx2.setTransform(d, 0, 0, d, 0, 0); return [r.width, r.height]; }
function paintWood() {
  wood = document.createElement('canvas'); wood.width = cv.width; wood.height = cv.height; const c = wood.getContext('2d'); c.scale(cv.width / W, cv.height / H);
  c.fillStyle = '#5b3a24'; c.fillRect(0, 0, W, H);
  let seed = 7; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let y = -10; y < H + 10; y += 3 + r() * 9) {                           // flat-sawn grain: long arches running lengthwise
    const k = (y / H - 0.5), a = 14 * r(), ph = r() * 6; c.beginPath(); c.lineWidth = 0.6 + r() * 1.8; c.strokeStyle = `rgba(${r() < 0.5 ? '28,14,6' : '150,100,62'},${0.12 + r() * 0.22})`;
    for (let x = 0; x <= W; x += 24) { const u = x / W - 0.5; c.lineTo(x, y + k * 46 * u * u * 4 + a * Math.sin(u * 5 + ph)); } c.stroke();
  }
}
function draw() {
  g.drawImage(wood, 0, 0, W, H);
  g.fillStyle = '#2b1a10'; for (const L of [0, GEOM.total]) g.fillRect(X(L) - 5, H * 0.03, 10, H * 0.94);
  g.fillStyle = '#e8dcc0'; for (const L of [0, GEOM.total]) g.fillRect(X(L) - 1.5, H * 0.03, 3, H * 0.94);
  const px = X(state.params.pluckPos); g.strokeStyle = 'rgba(238,241,228,.35)'; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(px, H * 0.04); g.lineTo(px, H * 0.96); g.stroke(); g.setLineDash([]);
  const now = performance.now();
  for (let s = 0; s < NS; s++) {
    const y = Y(s), xr = X(0), xj = X(state.L[s]), xl = X(GEOM.total), a = calm ? 0 : Math.min(9, 2.4 * Math.log10(1 + state.level[s] * 300)), hot = Math.max(0, 1 - (now - state.flash[s]) / 350);
    const p = held.get(s); g.lineCap = 'round';
    if (a > 0.3) { g.fillStyle = `rgba(245,238,215,${0.13 + 0.1 * hot})`; g.beginPath(); g.moveTo(xj, y); g.quadraticCurveTo((xj + xr) / 2, y - 2 * a, xr, y); g.quadraticCurveTo((xj + xr) / 2, y + 2 * a, xj, y); g.fill(); }
    const wob = a * Math.sin(now / 17 + s * 2);
    g.strokeStyle = s === state.sel ? '#fff8dc' : '#e2d5b0'; g.lineWidth = (s === state.sel ? 2 : 1.5) + hot;
    g.beginPath(); g.moveTo(xr, y); g.quadraticCurveTo((xj + xr) / 2, y + wob * 1.6, xj, y);
    const fx = p ? Math.min(xj - 14, p.x + Math.max(0, -p.semis) * 26) : 0, fy = p ? y + Math.max(0, p.semis) * 5 : 0;   // pushed down, or pulled toward the bridge
    if (p) { g.lineTo(fx, fy); g.lineTo(xl, y); } else g.lineTo(xl, y); g.stroke();
    if (p) { g.fillStyle = '#f2c9a8'; g.beginPath(); g.arc(fx, fy - 2, 8, 0, 7); g.fill(); }
    const tch = 1 - (now - state.touched[s]) / 450; if (tch > 0) { g.fillStyle = `rgba(242,201,168,${Math.min(1, tch * 2)})`; g.beginPath(); g.arc((xj + xr) / 2, y - 2, 8, 0, 7); g.fill(); }
    if (state.tech === 'all') { g.strokeStyle = 'rgba(242,201,168,.8)'; g.lineWidth = 1.5; g.beginPath(); g.arc((xj + xr) / 2, y, 5, 0, 7); g.stroke(); }
    const h = Math.min(13, H * 0.034); g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(xj - 2, y + 1.75 * h, 1.1 * h, 0.35 * h, 0, 0, 7); g.fill();
    g.fillStyle = '#f7f2e4'; g.strokeStyle = s === state.sel ? '#27457c' : '#8d7f62'; g.lineWidth = s === state.sel ? 2 : 1;
    { const ji = jiPath(s, 1.8 * h); g.save(); g.translate(xj, y); g.fill(ji); g.stroke(ji); g.restore(); }
    g.fillStyle = '#e8dcc0'; g.font = '12px system-ui, "Hiragino Sans"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(NAMES[s], W - 11, y);
  }
  requestAnimationFrame(draw);
}
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- plucking, bending and moving bridges by pointer ----
const held = new Map(), drags = new Map();
const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, performance.now()]; };
const row = y => Math.min(NS - 1, Math.max(0, Math.round((y - H * 0.085) / (H * 0.83) * (NS - 1))));
const onBridge = (x, s) => Math.abs(x - X(state.L[s])) < 13;
const hand = (s, semis) => say(`String ${NAMES[s]}: ${semis >= 0 ? 'pushed, +' : 'pulled, −'}${Math.abs(semis).toFixed(1)} semitones`);
const silent = s => state.level[s] < 0.0005 && performance.now() - state.flash[s] > 500;   // nothing left to bend, so pluck first
const onMiddle = (x, s) => Math.abs(x - (X(state.L[s]) + X(0)) / 2) < 14;
const pluckAt = (s, x, vel, how) => { const pos = Math.max(0.008, invX(x)); pluck(s, vel, { pluckPos: pos }, how); };
cv.addEventListener('touchstart', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });      // a held string is no long press: no buzz and no text cursor on Android (play.js does the same)
cv.addEventListener('pointerdown', e => {
  if (e.button) return; cv.setPointerCapture(e.pointerId); const [x, y, t] = at(e), s = row(y); select(s);
  if (onBridge(x, s)) { drags.set(e.pointerId, { kind: 'move', s, dx: x - X(state.L[s]) }); describe(s); }
  else if (x > X(state.L[s])) { drags.set(e.pointerId, { kind: 'pluck', y, t, s }); const how = state.tech === 'all' && !hKey && onMiddle(x, s) ? 'harmonic' : tech(); pluckAt(s, x, 0.8, how); played(s, how); }
  else {
    const quiet = silent(s), d = { kind: 'press', s, x, y, moved: false }, h = { x, semis: 0 }; drags.set(e.pointerId, d); endGesture(s); held.set(s, h);
    (quiet ? pluck(s, 0.8, undefined, 'plain') : Promise.resolve()).then(() => setTimeout(() => { if (held.get(s) !== h || d.moved) return; h.semis = 1; press(s, 1); hand(s, 1); }, quiet ? 300 : 240)); say(`String ${NAMES[s]}: hold to push, drag right to pull`);
  }
});
cv.addEventListener('pointermove', e => {
  const [x, y, t] = at(e), d = drags.get(e.pointerId);
  if (!d) { const s = row(y); cv.style.cursor = onBridge(x, s) ? 'ew-resize' : x > X(state.L[s]) ? 'pointer' : 'ns-resize'; return; }
  if (d.kind === 'move') {
    let L = invX(x - d.dx); const f = freqFor(Math.max(GEOM.minL, L)), n = note(f);
    if (!e.altKey && Math.abs(n.cents) < 18) L = lengthFor(440 * 2 ** ((n.midi - 69) / 12));
    move(d.s, L); describe(d.s);
  } else if (d.kind === 'press') {
    const dx = x - d.x, dy = y - d.y; if (!d.moved && Math.hypot(dx, dy) < 5) return; d.moved = true;
    const semis = dx > Math.abs(dy) ? Math.max(-2, -(dx - 5) / 40) : Math.min(3, Math.max(0, 1 + dy / 28)), h = held.get(d.s); if (h) { h.semis = semis; h.x = Math.max(X(GEOM.total) + 10, d.x); } press(d.s, semis); hand(d.s, semis);
  } else {
    const s = row(y); if (s === d.s) return; const v = Math.min(1, 0.45 + Math.abs(y - d.y) / Math.max(4, t - d.t) * 0.35), dir = Math.sign(s - d.s);
    for (let q = d.s + dir; ; q += dir) { if (x > X(state.L[q])) pluckAt(q, x, v); if (q === s) break; }
    Object.assign(d, { s, y, t });
  }
});
const release = e => { const d = drags.get(e.pointerId); if (!d) return; drags.delete(e.pointerId); if (d.kind === 'press') { held.delete(d.s); setTimeout(() => { if (!held.has(d.s)) press(d.s, 0); }, 225 * silent(d.s)); } };
cv.addEventListener('pointerup', release); cv.addEventListener('pointercancel', release);

// ---- keyboard ----
let bent = -1;
const bendKey = e => { bent = state.sel; endGesture(bent); const semis = e.code === 'ArrowUp' ? -1 : e.shiftKey ? 2 : 1; held.set(bent, { x: (X(state.L[bent]) + X(GEOM.total)) / 2, semis }); press(bent, semis); };
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.target.matches('select') || (e.code.startsWith('Arrow') && e.target.matches('input'))) return;   // arrows belong to a focused slider or switch
  const s = CODES.indexOf(e.code);
  if (s >= 0) { e.preventDefault(); if (!e.repeat) { pluck(s, e.shiftKey ? 1 : 0.75); played(s); } }
  else if (isLetter(e, 'h')) hKey = true;
  else if (e.code === 'ArrowUp' || e.code === 'ArrowDown') { e.preventDefault(); if (!e.repeat) bendKey(e); }
});
const unbend = () => { if (bent >= 0) { held.delete(bent); press(bent, 0); bent = -1; } };
addEventListener('keyup', e => { if (isLetter(e, 'h')) hKey = false; if (e.code === 'ArrowUp' || e.code === 'ArrowDown') unbend(); }); addEventListener('blur', () => { hKey = false; unbend(); });
$('tech').addEventListener('change', e => { state.tech = e.target.value; const all = state.tech === 'all'; $('allhint').hidden = !all; $('strings').classList.toggle('all', all); });

// ---- sliders and switches ----
const SLIDERS = {
  pluckSliders: [
    ['pluckPos', 'Distance from the right end (keys and buttons)', 0.008, 0.15, 0.001, v => `${(v * 100).toFixed(1)} cm`],
    ['pluckAngle', 'Direction', 0, 90, 5, v => v < 20 ? `${v}°, sideways` : v > 70 ? `${v}°, up-down` : `${v}°`],
    ['stringLoss', 'Loss inside the string', 0.0001, 0.005, 0.00001, v => `${(v * 100).toFixed(2)}%`],
    ['release', 'Edge of the pick', 0.03, 1.5, 0.01, v => v < 0.3 ? 'sharp' : v < 0.8 ? 'rounded' : 'soft fingertip'],
    ['scrape', 'Pick scrape', 0, 0.3, 0.001, v => v < 0.001 ? 'none' : `${(v * 100).toFixed(1)}%`],
  ],
  unknownSliders: [
    ['jointLoss', 'Loss in glue joints and supports (3D body)', 0, 0.05, 0.001, v => `${(v * 100).toFixed(1)}%`],
    ['mobility', 'How easily the body moves', -2, 3, 0.1, v => `× ${(2 ** v).toFixed(2)}`, Math.log2, v => 2 ** v],
    ['bodyQ', 'How long the body rings', -1.5, 1.5, 0.1, v => `× ${(2 ** v).toFixed(2)}`, Math.log2, v => 2 ** v],
  ],
};
const resets = []; let base = { ...DEFAULTS };                                  // reset goes back to the chosen koto
for (const [box, list] of Object.entries(SLIDERS)) for (const [key, text, min, max, step, show, from = v => v, to = v => v] of list) {
  const l = document.createElement('label'), i = Object.assign(document.createElement('input'), { type: 'range', min, max, step, value: from(DEFAULTS[key]) }), o = document.createElement('output');
  const sync = () => { const v = +i.value; o.textContent = show(v); i.setAttribute('aria-valuetext', o.textContent); state.params[key] = to(v); };
  i.addEventListener('input', () => { sync(); later({ type: 'set', params: { [key]: state.params[key] } }); drawPlot(); });
  l.append(text, o, i); $(box).append(l); sync(); resets.push(() => { i.value = from(base[key]); sync(); later({ type: 'set', params: { [key]: state.params[key] } }); });
}
$('reset').addEventListener('click', () => { resets.forEach(f => f()); drawPlot(); });
$('path').addEventListener('change', e => { state.params.path = e.target.value; $('pathText').textContent = PATHS[e.target.value]; later({ type: 'set', params: { path: e.target.value } }); });
$('pathText').textContent = PATHS.two;
const showBody = () => { $('bodyText').textContent = BODIES[state.body]; document.querySelector(`input[name=body][value=${state.body}]`).checked = true; };
if (!meshFile) document.querySelector('input[name=body][value=mesh]').disabled = true;
$('body').addEventListener('change', e => { state.body = e.target.value; later({ type: 'body', body: state.body }); showBody(); drawPlot(); }); showBody();
const STANDS = { floor: 'As tradition has it: the koto lies on its legs on the floor, and the listener kneels in front of it. The floor is close under the holes and throws the sound back up.', stand: 'Light legs for playing on a chair, 46.5 cm high. Nothing is close under the holes, and the sound reaches the floor later.', stage: 'The wooden stand of concert halls: a board at each end and a long slanted one below the koto, which throws the sound of the holes towards the audience.', desk: 'On its legs on a desk. The desk top is close under the holes like a floor, but the sound can get round its edges.' }, onFloor = bodies.mesh;
$('stands').disabled = !meshFile; $('standsText').textContent = STANDS.floor;
$('stands').addEventListener('change', async e => { const at = e.target.value; try { const b = at === 'floor' ? null : await binary(`body-${at}`); if ($('stands').value !== at) return; bodies.mesh = b ? placeBody(onFloor, b) : onFloor; state.place = b; later({ type: 'place', buffer: b }); $('standsText').textContent = STANDS[at]; drawPlot(); } catch { e.target.value = 'floor'; e.target.dispatchEvent(new Event('change')); say('This place could not be loaded.'); } });
for (const [k, t] of Object.entries(TUNINGS)) $('tuning').append(new Option(t.label, k));
$('tuning').addEventListener('change', e => { tuningLengths(e.target.value).forEach((L, s) => move(s, L)); say(`${TUNINGS[e.target.value].label} tuning`); });
$('volume').addEventListener('input', e => later({ type: 'volume', value: +e.target.value }));
$('room').addEventListener('input', e => sound.setRoom(+e.target.value)); sound.setRoom(+$('room').value);
$('silence').addEventListener('click', () => { later({ type: 'silence' }); songEnded(); });

// "Sakura Sakura" (traditional), as string numbers and beats
const A = [[7, 1], [7, 1], [8, 2], [7, 1], [7, 1], [8, 2]], B = [[7, 1], [8, 1], [9, 1], [8, 1], [7, 1], [8, .5], [7, .5], [6, 2], [5, 1], [4, 1], [5, 1], [6, 1], [5, 1], [5, .5], [4, .5], [3, 2]];
const SAKURA = [...A, ...B, ...B, ...A, [5, 1], [6, 1], [8, .5], [7, .5], [6, 1], [5, 4]];
// The scale in the calibration video, with its timing: strings 13 to 1, then 1 to 13.
const DOWN = [0, .438, .755, 1.054, 1.336, 1.611, 1.854, 2.086, 2.326, 2.571, 2.843, 3.126, 3.496], UP = [4.942, 5.347, 5.651, 5.904, 6.142, 6.355, 6.592, 6.795, 7.03, 7.264, 7.502, 7.766, 8.144];
const TUNES = {
  song: () => { let t = 0; return SAKURA.map(([n, b], i) => { const o = { type: 'pluck', s: n - 1, t, vel: level() * (i % 4 ? 0.62 : 0.78) }; t += b * 0.72; return o; }); },
  scale: () => [...DOWN.map((t, i) => [12 - i, t]), ...UP.map((t, i) => [i, t])].map(([s, t]) => ({ type: 'pluck', s, t, vel: 0.8 * level() })),
};
const LABEL = { song: 'Play Sakura', scale: 'Play scale' }; let playing = '';
const songEnded = () => { playing = ''; for (const k in LABEL) $(k).textContent = LABEL[k]; };
for (const k in TUNES) $(k).addEventListener('click', async () => {
  if (playing) later({ type: 'stop' }); if (playing === k) return songEnded();
  songEnded(); playing = k; $(k).textContent = 'Stop'; await send({ type: 'song', notes: TUNES[k]() });
});

// ---- bridge response plot ----
const pc = $('plot'), pg = pc.getContext('2d');
let plotDue = 0; const drawPlot = () => { plotDue ||= requestAnimationFrame(() => { plotDue = 0; paintPlot(); }); };
function paintPlot() {
  const [w, h] = fit(pc, pg), l = 44, r = 8, t = 20, b = 34, f0 = 50, f1 = 4000, hi = Math.log10(0.2), lo = Math.log10(3e-5), s = state.sel;
  const px = f => l + (w - l - r) * Math.log(f / f0) / Math.log(f1 / f0), py = v => t + (h - t - b) * (hi - Math.max(lo, Math.min(hi, Math.log10(v)))) / (hi - lo);
  pg.clearRect(0, 0, w, h); pg.font = '12px system-ui'; pg.textBaseline = 'middle';
  if (state.body === 'sketch') { pg.fillStyle = 'rgba(86,96,73,.10)'; pg.fillRect(px(500), t, px(f1) - px(500), h - t - b); pg.fillStyle = '#566049'; pg.textAlign = 'right'; pg.fillText('resonances here are invented', px(f1) - 4, t + 26); }
  pg.strokeStyle = '#cdd4bd'; pg.lineWidth = 1; pg.textAlign = 'right';
  for (const v of [1e-4, 1e-3, 1e-2, 1e-1]) { pg.beginPath(); pg.moveTo(l, py(v)); pg.lineTo(w - r, py(v)); pg.stroke(); pg.fillStyle = '#566049'; pg.fillText({ 0.0001: '0.1', 0.001: '1', 0.01: '10', 0.1: '100' }[v], l - 6, py(v)); }
  pg.textAlign = 'center'; for (const f of [100, 200, 500, 1000, 2000, 4000]) pg.fillText(f < 1000 ? f : `${f / 1000}k`, Math.min(px(f), w - 12), h - b + 12);
  pg.fillText('Frequency, Hz', l + (w - l - r) / 2, h - 7); pg.textAlign = 'left'; pg.fillText('mm/s per newton', 2, 8);
  const f = freqFor(state.L[s]); pg.strokeStyle = 'rgba(34,39,29,.45)'; for (let n = 1; n * f < f1; n++) { pg.beginPath(); pg.moveTo(px(n * f), h - b); pg.lineTo(px(n * f), h - b - (n === 1 ? 26 : 14)); pg.stroke(); }
  for (const [side, colour, width] of [[1, '#a34a1c', 1.4], [0, '#27457c', 2]]) { pg.strokeStyle = colour; pg.lineWidth = width; pg.beginPath(); admittanceCurve(bodies[state.body].modes, s, state.L[s], GRID, state.params, side).forEach((v, i) => pg.lineTo(px(GRID[i]), py(v))); pg.stroke(); }
  pg.textAlign = 'right'; pg.fillStyle = '#27457c'; pg.fillText('up-down', w - 150, 8); pg.fillStyle = '#a34a1c'; pg.fillText('sideways', w - 88, 8); pg.fillStyle = '#22271d'; pg.fillText('| overtones', w - r, 8);
}

const rooms = roomPicker($('room-pick'), sound, $('room'));
fillJi($('ji-pick'), ji => { state.params.ji = ji; later({ type: 'set', params: { ji } }); });
fillPicker($('koto-pick'), await loadKotos(), k => { base = { ...DEFAULTS, ...k.params }; Object.assign(state.params, k.params); later({ type: 'set', params: k.params }); resets.forEach(f => f()); sound.setTone(k.tone); sound.setTrim(k.trim); rooms.koto(k.room); drawPlot(); });
function layout() { [W, H] = fit(cv, g); paintWood(); drawPlot(); }
watchKeys(CAPS, { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } }, changed: () => buttons.forEach((_, s) => label(s)) });
for (let s = 0; s < NS; s++) label(s); select(6); new ResizeObserver(layout).observe(cv); layout(); draw();
choices({ tuning: $('tuning'), tech: document.querySelectorAll('input[name=tech]'), path: document.querySelectorAll('input[name=path]'), body: document.querySelectorAll('input[name=body]') });      // tuning, technique, string path and body stand in the address, so a refresh keeps them (places.js)
window.koto = { vib, state, send, sound, get ctx() { return sound.ctx; }, get node() { return sound.node; } };   // for testing in the console

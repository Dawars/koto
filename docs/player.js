import { createSound, meshFile, loadMesh } from './sound.js'; import { choices } from './places.js'; import { GEOM, NS, DEFAULTS, lengthFor } from './koto-model.js'; import { SCALES, RATE } from './transcribe.js'; import { NAMES, readMidi, readMusicXml, readTab } from './score.js'; import { loadKotos, fillPicker, fillJi } from './kotos.js'; import { roomPicker } from './room-sound.js'; import { foldView } from './body-view.js'; import { jiPath } from './ji-draw.js'; import { noteEvents, prepare, rubPair, tuningAt } from './note-events.js'; import { shape, draw as variant } from './tremolo.js'; import { secondKoto } from './second-koto.js';
await loadMesh();
const $ = id => document.getElementById(id), say = t => { $('state').textContent = t; }, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, time = s => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0')}`;
const st = { piece: null, pos: 0, at: 0, playing: false, speed: 1, L: Array.from({ length: NS }, () => 0.5), params: { ...DEFAULTS }, bend: new Float32Array(NS), level: new Float32Array(NS) };
const sound = createSound({ start: () => ({ lengths: st.L, body: meshFile ? 'mesh' : 'sketch', params: st.params, volume: +$('volume').value }), onerror: say, onmessage: m => { if (m.level) { st.level = m.level; st.bend = m.bend; } } });
const second = secondKoto(sound, { params: () => st.params, volume: () => +$('volume').value }), both = m => { sound.later(m); second.later(m); };      // the second koto plays the other part of a duet
const pieces = new Map(), vib = foldView(sound, () => st.L);

// ---- own pieces are kept in this browser ----
const db = new Promise((ok, no) => { const q = indexedDB.open('koto-player', 1); q.onupgradeneeded = () => q.result.createObjectStore('pieces', { keyPath: 'id' }); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
const store = async (mode, fn) => { const d = await db; return new Promise((ok, no) => { const q = fn(d.transaction('pieces', mode).objectStore('pieces')); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }); };

// ---- pieces ----
function addPiece(p, mine, group = mine ? mineGroup : builtGroup) { p.id ??= `my-${Date.now()}`; p.mine = mine; pieces.set(p.id, shape(prepare(p))); const o = new Option(p.title, p.id); group.append(o); if (!o.parentNode.parentNode) $('piece').append(o.parentNode); return p.id; }
const builtGroup = Object.assign(document.createElement('optgroup'), { label: 'Built in' }), mineGroup = Object.assign(document.createElement('optgroup'), { label: 'Mine' }), localGroup = Object.assign(document.createElement('optgroup'), { label: 'Only on this computer' });
const lengths = (p, t = 0) => tuningAt(p, t).map(m => Math.min(GEOM.maxL, Math.max(GEOM.minL, lengthFor(440 * 2 ** ((m + (p.off ?? 0) - 69) / 12))))), partner = p => pieces.get(p?.with), duet = p => $('duet').checked ? partner(p) : undefined;
function choose(id) {
  const p = pieces.get(id); if (!p) return; stop(); st.piece = p; $('piece').value = id; st.pos = 0; st.L = lengths(p); $('duet-row').hidden = !partner(p); $('duet-name').textContent = `Also play ${partner(p)?.part ?? 'the other part'}`; st.L.forEach((L, s) => sound.later({ type: 'move', s, L })); if (!sound.ctx) vib.lengths(st.L);
  const c = {}; for (const n of p.notes) c[n.tech] = (c[n.tech] ?? 0) + 1; const bits = [[c.push, 'push', 'pushes'], [c.pushed, 'note already pushed', 'notes already pushed'], [c.pull, 'pull', 'pulls'], [c.harmonic, 'harmonic', 'harmonics'], [c.rub, 'scrape', 'scrapes'], [p.moves?.length, 'bridge moved on the way', 'bridges moved on the way']].filter(b => b[0]).map(b => `${b[0]} ${b[0] > 1 ? b[2] : b[1]}`);
  say(`${p.title}: ${p.notes.length} notes${bits.length ? `, with ${bits.join(', ')}` : ''}. Tuning: ${p.tuning.name}.${p.lost ? ` ${p.lost} notes do not fit on a koto and were left out.` : ''}`); $('about').textContent = p.about ?? ''; if (/^https:\/\//.test(p.source ?? '')) $('about').append(' ', Object.assign(document.createElement('a'), { href: p.source, rel: 'noopener', textContent: 'The arranger’s page' })); $('remove').hidden = !p.mine; $('total').textContent = time(p.seconds); moved();
}

// ---- playing ----
function schedule(p = st.piece) {
  shape(p, variant()); const { speed } = st, ev = [], from = st.pos, at = t => (t - from) / speed;
  for (const n of p.notes) {
    if (n.t >= from - 0.02) ev.push(...noteEvents(n, at));
  }
  for (const [t, s] of p.moves ?? []) if (t > from) ev.push({ type: 'move', s, L: lengths(p, t)[s], t: at(t) }); return ev;
}
async function play() {
  const p = st.piece; if (!p) return; if (st.pos >= p.seconds - 0.1) st.pos = 0; try { await sound.begin(); } catch { return; } if (sound.ctx.state !== 'running') await sound.ctx.resume();
  const o = duet(p); if (o) await second.begin(lengths(o)); if (st.piece !== p || st.playing || duet(p) !== o) return; second.apart(!!o); if (o) lengths(o).forEach((L, s) => second.later({ type: 'move', s, L }));
  bridges(); st.L.forEach((L, s) => sound.later({ type: 'move', s, L })); for (let s = 0; s < NS; s++) both({ type: 'press', s, semis: 0 }); st.at = sound.ctx.currentTime + 0.12; st.from = st.pos; sound.later({ type: 'song', notes: schedule(), at0: st.at }); if (o) second.later({ type: 'song', notes: schedule(o), at0: st.at }); st.playing = true; $('play').textContent = 'Pause'; wake();
}
function stop(quiet = true) { if (st.playing) { st.pos = now(); st.playing = false; } $('play').textContent = 'Play'; both({ type: 'stop' }); if (quiet) both({ type: 'silence' }); for (let s = 0; s < NS; s++) both({ type: 'press', s, semis: 0 }); moved(); }
const now = () => st.playing ? Math.min(st.piece.seconds, Math.max(st.from, st.from + (sound.ctx.currentTime - (sound.ctx.outputLatency || 0) - st.at) * st.speed)) : st.pos;
function jump(t) { const go = st.playing; stop(); st.pos = Math.max(0, Math.min(st.piece.seconds, t)); bridges(); if (go) play(); moved(); }
function bridges(t = now()) { if (st.piece?.moves) st.L = lengths(st.piece, t); }      // where the bridges stand at this moment
function moved() { const t = now(); $('clock').textContent = time(t); if (document.activeElement !== $('seek') || !st.drag) $('seek').value = st.piece ? 1000 * t / st.piece.seconds : 0; $('seek').setAttribute('aria-valuetext', time(t)); wake(); }

// ---- drawing: koto on the left, coming notes arriving at the plucking end ----
const cv = $('roll'), g = cv.getContext('2d'); let W = 0, H = 0, wood = null, due = 0; const wake = () => { due ||= requestAnimationFrame(draw); };
const split = () => W * (W < 700 ? 0.36 : 0.42), X = L => split() - 14 - L / GEOM.total * (split() - 34), Y = s => H * 0.07 + H * 0.87 * s / (NS - 1), PX = () => W < 700 ? 70 : 105;
function paper() {
  wood = document.createElement('canvas'); wood.width = cv.width; wood.height = cv.height; const c = wood.getContext('2d'), k = cv.width / W; c.scale(k, k); c.fillStyle = '#5b3a24'; c.fillRect(0, 0, split(), H); let seed = 7; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647; c.save(); c.beginPath(); c.rect(0, 0, split(), H); c.clip();
  for (let y = -10; y < H + 10; y += 3 + r() * 9) { const q = y / H - 0.5, a = 14 * r(), ph = r() * 6; c.beginPath(); c.lineWidth = 0.6 + r() * 1.8; c.strokeStyle = `rgba(${r() < 0.5 ? '28,14,6' : '150,100,62'},${0.12 + r() * 0.22})`; for (let x = 0; x <= split(); x += 24) { const u = x / split() - 0.5; c.lineTo(x, y + q * 184 * u * u + a * Math.sin(u * 5 + ph)); } c.stroke(); } c.restore();
  c.fillStyle = '#4a2f1d'; c.fillRect(split(), 0, W - split(), H); c.fillStyle = '#2b1a10'; for (const L of [0, GEOM.total]) c.fillRect(X(L) - 4, H * 0.025, 8, H * 0.95); c.fillStyle = '#e8dcc0'; for (const L of [0, GEOM.total]) c.fillRect(X(L) - 1, H * 0.025, 2, H * 0.95);
}
const RUST = '#f0a070', BLUE = '#9dbcf2', VIOLET = '#b7a0ee', CREAM = '#f3ecd6';
function draw() {
  due = 0; if (!W || !st.piece) return; bridges(); const t = now(), p = st.piece, x0 = split() + 26, px = PX(), step = H * 0.87 / (NS - 1), clock = performance.now(); g.drawImage(wood, 0, 0, W, H);
  const act = new Array(NS).fill(null); for (const n of p.notes) { if (n.t > t) break; act[n.s] = n; if (n.tech === 'rub') act[rubPair(n.s)[1]] = n; }
  for (let s = 0; s < NS; s++) {
    const y = Y(s), n = act[s], dt = n ? t - n.t : 9, hot = Math.max(0, 1 - dt / 0.35), xr = X(0), xj = X(st.L[s]), xl = X(GEOM.total), a = st.playing && !calm ? Math.min(step * 0.3, 2.2 * Math.log10(1 + st.level[s] * 60)) : 0, b = st.playing ? st.bend[s] : 0;
    g.strokeStyle = 'rgba(243,236,214,.16)'; g.lineWidth = 1; g.beginPath(); g.moveTo(split(), y); g.lineTo(W, y); g.stroke();
    if (a > 0.4) { g.fillStyle = `rgba(245,238,215,${0.14 + 0.2 * hot})`; g.beginPath(); g.moveTo(xj, y); g.quadraticCurveTo((xj + xr) / 2, y - 2 * a, xr, y); g.quadraticCurveTo((xj + xr) / 2, y + 2 * a, xj, y); g.fill(); }
    const bent = Math.abs(b) > 0.12, fx = (xj + xl) / 2 + Math.max(0, -b) * 12, fy = y + Math.max(0, b) * Math.min(5, step * 0.16); g.strokeStyle = hot > 0 ? '#fff8dc' : '#e2d5b0'; g.lineWidth = 1.3 + 1.4 * hot; g.beginPath(); g.moveTo(xr, y); g.quadraticCurveTo((xj + xr) / 2, y + 1.6 * a * Math.sin(clock / 17 + s * 2), xj, y); if (bent) g.lineTo(fx, fy); g.lineTo(xl, y); g.stroke();
    if (bent) { g.fillStyle = b > 0 ? RUST : BLUE; g.beginPath(); g.arc(fx, fy - 1, 7, 0, 7); g.fill(); g.fillStyle = CREAM; g.font = '600 13px "Hiragino Sans", system-ui'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText(b > 0 ? `押 +${b.toFixed(1)}` : `ヒ −${(-b).toFixed(1)}`, fx, y - 9); }
    if (n?.tech === 'harmonic' && dt < 0.5) { g.strokeStyle = CREAM; g.lineWidth = 2.5; g.beginPath(); g.arc((xj + xr) / 2, y, 7, 0, 7); g.stroke(); }
    if (hot > 0 && n.tech === 'rub') { g.strokeStyle = VIOLET; g.globalAlpha = hot; g.lineWidth = 4; const x = xr - 14 - 60 * Math.min(1, dt / .09); g.beginPath(); g.moveTo(xr - 8, y); g.lineTo(x, y); g.stroke(); g.globalAlpha = 1; } else if (hot > 0) { g.fillStyle = `rgba(255,248,220,${hot})`; g.beginPath(); g.arc(X(0.02) - 2, y, 4 + 7 * hot * n.vel, 0, 7); g.fill(); }
    const h = Math.min(11, step * 0.36); g.fillStyle = '#f7f2e4'; g.save(); g.translate(xj, y); g.fill(jiPath(s, 1.9 * h)); g.restore();
    g.fillStyle = '#e8dcc0'; g.font = '13px "Hiragino Sans", system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(NAMES[s], split() + 8, y);
  }
  g.fillStyle = 'rgba(243,236,214,.55)'; g.fillRect(x0 - 1, 0, 2, H); g.save(); g.beginPath(); g.rect(split() + 18, 0, W, H); g.clip(); const seen = t + (W - x0) / px + 0.5; g.font = '12px system-ui'; g.textAlign = 'left'; g.textBaseline = 'top'; for (let q = Math.ceil(t / 2) * 2; q < seen; q += 2) { const x = x0 + (q - t) * px; g.fillStyle = 'rgba(243,236,214,.13)'; g.fillRect(x, 0, 1, H); }
  for (const n of p.notes) {
    if (n.t > seen) break; const len = Math.max(0.12, Math.min(n.next - n.t - 0.05, 1.1)), x = x0 + (n.t - t) * px; if (x + len * px < split()) continue; const y = Y(n.s), gone = n.t < t; if (n.tech === 'rub') { g.globalAlpha = (gone ? .4 : 1) * Math.min(1, .35 + .65 * n.vel); g.strokeStyle = VIOLET; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, Y(rubPair(n.s)[0]) - step * .2); g.lineTo(x + .07 * px, Y(rubPair(n.s)[1]) + step * .2); g.stroke(); g.lineCap = 'butt'; g.globalAlpha = 1; continue; } const r = Math.max(3.5, Math.min(step * 0.4, 3 + 7 * n.vel)), up = v => y - Math.max(-2, Math.min(2.4, v)) * step * 0.3, col = n.tech === 'push' ? RUST : n.tech === 'pull' ? BLUE : CREAM; g.globalAlpha = gone ? 0.45 : 1;
    g.strokeStyle = col; g.lineWidth = n.curve.length ? 3 : 1.6; if (!n.curve.length) g.globalAlpha *= 0.45; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, y); let lastX = x; for (const [dt, d] of n.curve) { if (dt > len) break; lastX = x + dt * px; g.lineTo(lastX, up(d)); } if (!n.curve.length) g.lineTo(x + len * px, y); g.stroke(); g.globalAlpha = gone ? 0.45 : 1;
    if (n.tech === 'harmonic') { g.fillStyle = '#4a2f1d'; g.strokeStyle = CREAM; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); } else { g.fillStyle = n.start ? RUST : CREAM; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    const mark = n.tech === 'push' ? '押' : n.tech === 'pull' ? 'ヒ' : n.start ? '押' : ''; if (mark) { g.fillStyle = col === CREAM ? RUST : col; g.font = '600 12px "Hiragino Sans", system-ui'; g.textBaseline = 'alphabetic'; g.fillText(mark, x + r + 1, n.tech === 'push' ? y + 13 : y - 5); }
    g.globalAlpha = 1;
  } g.restore();
  if (st.playing) { $('clock').textContent = time(t); if (!st.drag) $('seek').value = 1000 * t / p.seconds; if (t >= p.seconds - 0.02) { stop(false); st.pos = 0; moved(); } else wake(); }
}
new ResizeObserver(() => { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1; W = r.width; H = r.height; cv.width = Math.round(W * d); cv.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); paper(); wake(); }).observe(cv);

// ---- opening files ----
let worker = null; const busy = on => { $('busy').hidden = !on; $('file').disabled = on; };
async function keep(p) { try { const { mine, ...q } = p; await store('readwrite', s => s.put(JSON.parse(JSON.stringify(q, (k, v) => k === 'next' || k === 'play' ? undefined : v)))); } catch { say('This piece could not be saved, so it will be gone after you close the page.'); } }
async function open(file) {
  const title = file.name.replace(/\.[^.]+$/, ''), ext = file.name.split('.').pop().toLowerCase();
  try {
    let p; if (ext === 'mid' || ext === 'midi') p = readMidi(await file.arrayBuffer(), title); else if (ext === 'xml' || ext === 'musicxml') p = readMusicXml(await file.text(), title); else if (ext === 'json') { p = JSON.parse(await file.text()); if (!Array.isArray(p.notes) || p.tuning?.strings?.length !== NS || p.notes.some(n => !(n.s >= 0 && n.s < NS) || !Number.isFinite(n.t))) throw Error('this is not a koto score'); delete p.id; }
    else {
      busy(true); $('bar').value = 0; say(`Listening to ${title}…`); const c = new OfflineAudioContext(1, 1, RATE); let a; try { a = await c.decodeAudioData(await file.arrayBuffer()); } catch { throw Error('the browser cannot decode this sound file'); } const x = new Float32Array(a.length); for (let i = 0; i < a.numberOfChannels; i++) { const d = a.getChannelData(i); for (let k = 0; k < x.length; k++) x[k] += d[k] / a.numberOfChannels; }
      const q = await new Promise((ok, no) => { worker = new Worker('transcribe-worker.js', { type: 'module' }); $('cancel').onclick = () => { worker.terminate(); no(Error('cancelled')); }; worker.onerror = e => no(Error(e.message || 'the detector stopped')); worker.onmessage = ({ data: m }) => { if (m.progress) $('bar').value = m.progress; if (m.error) no(Error(m.error)); if (m.done) ok(m.done); }; worker.postMessage({ x, quality: $('careful').checked ? 'high' : 'quick', scale: $('hear').value || null }, [x.buffer]); }); worker.terminate(); if (!q.notes.length) throw Error('no koto notes were found in it');
      p = { title, ...q, about: 'Worked out from your recording by the page. Expect some wrong or missing notes.' };
    }
    const id = addPiece(p, true); await keep(p); choose(id);
  } catch (e) { say(e.message === 'cancelled' ? 'Cancelled.' : `${file.name} could not be opened: ${e.message}.`); } finally { busy(false); $('file').value = ''; }
}
$('file').addEventListener('change', e => { if (e.target.files[0]) open(e.target.files[0]); });
$('useTab').addEventListener('click', async () => { try { const n = [...pieces.values()].filter(p => p.mine).length + 1, p = readTab($('tab').value, { bpm: Math.min(300, Math.max(20, +$('bpm').value || 80)), scale: $('scale').value, low: $('low').checked, title: `My tablature ${n}` }); p.about = 'Typed tablature.'; const id = addPiece(p, true); await keep(p); choose(id); cv.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); } catch (e) { say(`The tablature has a problem: ${e.message}.`); } });
$('remove').addEventListener('click', async () => { const p = st.piece; if (!p?.mine) return; stop(); pieces.delete(p.id); $('piece').querySelector(`option[value="${CSS.escape(p.id)}"]`)?.remove(); await store('readwrite', s => s.delete(p.id)).catch(() => {}); choose(pieces.keys().next().value); });

// ---- controls ----
$('play').addEventListener('click', () => st.playing ? stop() : play()); $('piece').addEventListener('change', e => choose(e.target.value)); $('volume').addEventListener('input', e => both({ type: 'volume', value: +e.target.value })); $('room').addEventListener('input', e => sound.setRoom(+e.target.value));
$('speed').addEventListener('input', e => { const go = st.playing; if (go) stop(); st.speed = +e.target.value; $('speedOut').textContent = `${Math.round(st.speed * 100)}%`; if (go) play(); });
$('duet').addEventListener('change', () => { if (st.playing) { stop(); play(); } });
$('seek').addEventListener('input', () => { st.drag = true; $('clock').textContent = time($('seek').value / 1000 * st.piece.seconds); if (!st.playing) { st.pos = $('seek').value / 1000 * st.piece.seconds; wake(); } }); $('seek').addEventListener('change', () => { st.drag = false; jump($('seek').value / 1000 * st.piece.seconds); });
let grab = null; cv.addEventListener('pointerdown', e => { if (!st.piece || e.button) return; cv.setPointerCapture(e.pointerId); grab = { x: e.clientX, t: now(), go: st.playing }; stop(); }); cv.addEventListener('pointermove', e => { if (!grab) return; st.pos = Math.max(0, Math.min(st.piece.seconds, grab.t - (e.clientX - grab.x) / PX())); moved(); }); for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, () => { if (grab?.go) play(); grab = null; });
addEventListener('keydown', e => { if (e.target.matches('textarea, select, button, input:not([type=range]):not([type=checkbox])') || e.metaKey || e.ctrlKey) return; if (e.code === 'Space') { e.preventDefault(); st.playing ? stop() : play(); } });
for (const k of Object.keys(SCALES)) { $('scale').append(new Option(k, k)); $('hear').append(new Option(k, k)); } sound.setRoom(+$('room').value);
const rooms = roomPicker($('room-pick'), sound, $('room'));
fillJi($('ji-pick'), ji => { st.params.ji = ji; both({ type: 'set', params: { ji } }); });
fillPicker($('koto-pick'), await loadKotos(), k => { Object.assign(st.params, k.params); both({ type: 'set', params: k.params }); sound.setTone(k.tone); sound.setTrim(k.trim); rooms.koto(k.room); });
const listed = async (index, group) => { for (const f of await fetch(index).then(r => r.ok ? r.json() : []).catch(() => [])) { try { addPiece({ id: f, ...await fetch(`pieces/${f}.json`).then(r => r.json()) }, false, group); } catch { /* a missing file only removes that piece */ } } };
await listed('pieces/index.json', builtGroup);
if (['localhost', '127.0.0.1'].includes(location.hostname)) await listed('pieces/private/index.json', localGroup);   // pieces that must not go online: git ignores that folder
for (const p of await store('readonly', s => s.getAll()).catch(() => [])) addPiece(p, true);
if (pieces.size) choose(pieces.keys().next().value); else say('No pieces yet. Open a recording or type some tablature.');
if (!pieces.has('private/kojoexpr.1') && /piece=private(%2F|\/)kojoexpr\.1/i.test(location.hash)) history.replaceState(history.state, '', '#piece=kojo-solo');      // the address this piece had before it went online
choices({ piece: $('piece'), speed: $('speed'), duet: $('duet') });      // the chosen piece, its speed and the second part stand in the address, so a refresh keeps them (places.js)
window.player = { vib, st, sound, second, pieces, choose, play, stop, open, schedule };   // for testing in the console

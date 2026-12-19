// The koto game page: modes, controls and menus. Rules are in game-core.js, the picture in game-stage.js, the tutorial in tutorial.js, and the sound is the same simulated koto as in the lab.
import { createSound, meshFile } from './sound.js'; import { GEOM, NS, DEFAULTS, TUNINGS, lengthFor } from './koto-model.js'; import { SONGS, LEVELS, addSakura, chart, Game } from './game-core.js'; import { noteEvents } from './note-events.js'; import { createStage } from './game-stage.js'; import { tutorial } from './tutorial.js'; import { jiCurve } from './ji-shape.js'; import { JI } from './ji.js';
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion: reduce)'), touch = matchMedia('(pointer: coarse)'), LEAD = 2.4, KANJI = [...'一二三四五六七八九十斗為巾'];
const CODES = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'], labels = touch.matches ? KANJI : [...'1234567890-=⌫'];
const keep = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
try { addSakura(await fetch('pieces/sakura.json').then(r => r.json())); } catch { /* the other songs still work */ }

// ---- modes: 'menu' (a silent preview runs behind it), 'play', 'pause', 'done', 'free', 'lesson' (free strings with a task) ----
const st = { mode: 'menu', auto: true, song: keep.get('game-song', SONGS[0].id), level: keep.get('game-level', 'easy'), from: 0, at: 0, pos: 0, game: null, L: null, mute: false, last: 6, tuning: 'hirajoshi', lesson: null, wait: false }; if (!SONGS.some(s => s.id === st.song)) st.song = SONGS[0].id; if (!LEVELS[st.level]) st.level = 'easy';
const songOf = id => SONGS.find(s => s.id === id), lengths = strings => strings.map(m => Math.min(GEOM.maxL, Math.max(GEOM.minL, lengthFor(440 * 2 ** ((m - 69) / 12)))));
const sound = createSound({ start: () => ({ lengths: st.L, body: meshFile ? 'mesh' : 'sketch', params: { ...DEFAULTS }, volume: st.mute ? 0 : 1 }), onerror: t => say(t) });
const say = (t, ms = 0) => { clearTimeout(say.due); $('say').replaceChildren(t); if (ms) say.due = setTimeout(() => $('say').replaceChildren(), ms); };
const FREE = { hirajoshi: ['Hirajōshi, the classic', TUNINGS.hirajoshi.steps.map(s => 62 + s)], kumoi: ['Kumoijōshi, darker', TUNINGS.kumoi.steps.map(s => 62 + s)], bright: ['Bright, five notes', SONGS.find(s => s.id === 'hotaru').tuning.strings] };
st.L = lengths(FREE.hirajoshi[1]); const stage = await createStage({ sky: $('sky'), koto: $('koto3d'), top: $('game'), sound, calm });
const mode = m => { st.mode = m; $('stage').dataset.mode = m; const on = m !== 'menu' && m !== 'done'; $('hud').hidden = !on; $('menu').hidden = m !== 'menu'; $('rest').hidden = m !== 'pause'; $('done').hidden = m !== 'done'; $('pause').hidden = m !== 'play' || !!st.lesson; $('leave').hidden = !(m === 'free' || st.lesson); $('bend').hidden = m !== 'free'; $('stage').classList.toggle('playing', m !== 'menu'); $('stage').classList.toggle('learning', !!st.lesson); fit(); };
const tune = strings => { st.L = lengths(strings); stage.lengths(st.L); st.L.forEach((L, s) => { sound.later({ type: 'press', s, semis: 0 }); sound.later({ type: 'move', s, L }); }); };
// On a phone the game fills the screen and lies sideways.
function fit() { $('stage').classList.toggle('turned', touch.matches && $('stage').classList.contains('playing') && innerHeight > innerWidth); stage.size(); wake(); }
async function open() { $('start').disabled = $('watch').disabled = true; try { await sound.begin(); if (sound.ctx.state !== 'running') await sound.ctx.resume(); sound.later({ type: 'silence' }); } catch { say('The sound could not start. Reload the page to try again.'); throw new Error('no sound'); } finally { $('start').disabled = $('watch').disabled = false; } }
const whole = () => { if (!touch.matches || document.fullscreenElement) return; document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape')).catch(() => { /* the page turns the game by itself */ }); };

// ---- clock: song time as heard, smooth between the audio thread's steps ----
let drift = null;
const heard = () => { const c = sound.ctx; if (!c) return 0; const a = c.currentTime - (c.outputLatency || c.baseLatency || 0), w = performance.now() / 1000, d = a - w; drift = drift === null || Math.abs(d - drift) > 0.08 ? d : drift + (d - drift) * 0.05; return w + drift; };
const now = () => st.mode === 'play' ? st.from + (heard() - st.at) * st.game.c.speed : st.mode === 'menu' ? st.from + (performance.now() / 1000 - st.at) * st.game.c.speed : st.pos;

// ---- playing ----
async function begin(auto) {
  whole(); try { await open(); } catch { return; } if (!auto) { keep.set('game-song', st.song); keep.set('game-level', st.level); } st.lesson = null; st.wait = false; st.auto = auto; play(chart(songOf(st.song), st.level)); $('watching').hidden = !auto; $('stage').classList.toggle('auto', auto);
  say(auto ? '' : touch.matches ? 'Tap a string when its blossom reaches the ring' : 'Keys 1 to ⌫, or click the strings', 3800); if (!touch.matches) $('stage').scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
}
function play(c, lead = LEAD) { st.game = new Game(c); st.nextAuto = 0; st.heardTo = null; tune(c.tuning.strings); mode('play'); stage.show('play'); run(-lead); score(); }
function run(pos) {                                                             // (re)start the clock and hand the koto its own notes
  const c = st.game.c; drift = null; st.from = pos; st.at = sound.ctx.currentTime + 0.1; const at = t => (t - pos) / c.speed, ev = []; for (const n of c.auto) if (n.t > pos + 0.02 && n.t >= (st.heardTo ?? -9)) ev.push(...noteEvents(n, at)); sound.later({ type: 'song', notes: ev, at0: st.at }); wake();
}
const ring = s => { stage.shake[s] = performance.now(); st.last = s; wake(); };
const pluck = (notes, speed) => { sound.later({ type: 'add', notes: notes.flatMap(n => noteEvents(n, t => (t - n.t) / speed, 0)) }); notes.forEach(n => ring(n.s)); };
const strum = (s, vel = 0.6) => { sound.later({ type: 'pluck', s, vel, opt: {} }); ring(s); stage.down[s] = performance.now(); st.lesson?.plucked?.(s); };
function pause() { if (st.mode !== 'play' || st.lesson) return; st.pos = now(); st.heardTo = Math.max(st.heardTo ?? -9, st.pos); mode('pause'); sound.later({ type: 'stop' }); sound.later({ type: 'silence' }); $('resume').focus({ preventScroll: true }); say(''); }
async function resume() { if (st.mode !== 'pause') return; if (sound.ctx.state !== 'running') await sound.ctx.resume(); mode('play'); run(Math.max(-LEAD, st.pos - 1.5 * st.game.c.speed)); }      // a short run-up; notes already heard stay quiet
function menu() { sound.later({ type: 'stop' }); sound.later({ type: 'silence' }); st.lesson = null; st.wait = false; say(''); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); preview(); pick(); }
function preview() { const c = chart(songOf(st.song), st.level); st.game = new Game(c); st.nextAuto = 0; st.auto = true; tune(c.tuning.strings); st.from = calm.matches ? 3 : 0; st.at = performance.now() / 1000; if (st.mode !== 'menu' || !stage.name) mode('menu'); stage.show('whole'); }
function tap(lane, stamp = performance.now(), reach) {
  if (st.mode !== 'play' || st.auto) return; const g = st.game, late = Math.min(0.1, Math.max(0, (performance.now() - stamp) / 1000)), b = g.tap(lane, now() - late * g.c.speed, reach); stage.down[lane] = performance.now();
  if (b) { pluck(b.notes, g.c.speed); stage.burst(b.notes[0].s, b.state); st.lesson?.caught?.(b); } else { const s = lane; sound.later({ type: 'press', s, semis: 0, time: 0.006 }); sound.later({ type: 'pluck', s, vel: 0.22, opt: {} }); ring(s); } score();
}
function score() { const g = st.game; $('points').textContent = g.points.toLocaleString('en'); $('streak').textContent = g.streak; $('times').textContent = g.times > 1 ? `in a row, points ×${g.times}` : 'in a row'; }
function finish() {
  if (st.lesson) { st.pos = now(); st.mode = 'lesson'; $('stage').dataset.mode = 'lesson'; st.lesson.ended?.(st.game); return; } if (st.auto) { menu(); return; } const g = st.game, p = songOf(st.song), pct = Math.round(g.bloom * 100); st.pos = now(); say(''); const id = `game-best13-${st.song}-${st.level}`, best = +keep.get(id, 0); if (g.points > best) keep.set(id, g.points);
  $('result').textContent = pct === 100 ? 'Full bloom!' : `Your branch is ${pct}% in bloom`; $('verdict').textContent = `${p.title}, ${LEVELS[st.level].name.toLowerCase()}. ${g.points > best && best ? 'A new best score.' : pct >= 85 ? 'Beautifully played.' : pct >= 50 ? 'The tune comes through nicely.' : 'Listen to it once, then try again.'}`;
  $('score').replaceChildren(...[['Points', g.points.toLocaleString('en')], ['Perfect', g.perfect], ['Good', g.good], ['Longest run', g.longest]].map(([k, v]) => { const d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v; d.append(a, b); return d; }));
  const order = Object.keys(LEVELS), i = SONGS.indexOf(p), up = pct >= 85 && order.indexOf(st.level) < 2 ? { level: order[order.indexOf(st.level) + 1] } : { song: SONGS[(i + 1) % SONGS.length].id }; $('more').textContent = up.level ? `Try ${LEVELS[up.level].name.toLowerCase()}` : `Next: ${songOf(up.song).title}`; $('more').onclick = () => { Object.assign(st, up); pick(); begin(false); }; mode('done'); $('more').focus({ preventScroll: true });
}

// ---- free play ----
async function free() { whole(); try { await open(); } catch { return; } st.lesson = null; st.game = null; st.pos = 0; $('watching').hidden = true; tune(FREE[st.tuning][1]); mode('free'); stage.show('free'); say(touch.matches ? 'Tap the strings, or slide across them' : 'Click or slide across the strings, or use the keys 1 to ⌫. Arrow keys bend the last note.', 5000); }
for (const [k, [name]] of Object.entries(FREE)) $('tuning').append(new Option(name, k)); $('tuning').onchange = () => { st.tuning = $('tuning').value; tune(FREE[st.tuning][1]); $('tuning').blur(); };
const bend = d => { sound.later({ type: 'press', s: st.last, semis: d, time: d ? 0.09 : 0.12 }); };
for (const [id, d] of [['up', 2], ['down', -1]]) { const b = $(id); b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); b.classList.add('on'); bend(d); }); for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { b.classList.remove('on'); bend(0); }); }

// ---- controls ----
const local = e => { const r = $('game').getBoundingClientRect(); return $('stage').classList.contains('turned') ? [e.clientY - r.top, r.right - e.clientX] : [e.clientX - r.left, e.clientY - r.top]; }, fingers = new Map(), loose = () => st.mode === 'free' || st.mode === 'lesson';
$('game').addEventListener('pointerdown', e => {
  const [x, y] = local(e); if (st.mode === 'play') { e.preventDefault(); const { s } = stage.stringAt(x, y); tap(s, e.timeStamp, e.pointerType === 'mouse' ? undefined : 1 + (st.level === 'easy')); return; }
  if (!loose()) return; e.preventDefault(); $('game').setPointerCapture(e.pointerId); const { s, near } = stage.stringAt(x, y); fingers.set(e.pointerId, { y, t: e.timeStamp, first: near ? s : -1 }); if (near) strum(s);
});
$('game').addEventListener('pointermove', e => { const f = fingers.get(e.pointerId); if (!f || !loose()) return; const [x, y] = local(e), rows = stage.rows(Math.max(GEOM.headX + .01, stage.alongAt(x))), v = Math.abs(y - f.y) / Math.max(1, e.timeStamp - f.t), hit = rows.flatMap((r, s) => (r - f.y) * (r - y) < 0 ? [s] : []); if (y < f.y) hit.reverse(); for (const s of hit) { if (s !== f.first) strum(s, Math.min(.8, .35 + .25 * v)); f.first = -1; } Object.assign(f, { y, t: e.timeStamp }); });
for (const t of ['pointerup', 'pointercancel']) $('game').addEventListener(t, e => { if (fingers.delete(e.pointerId)) st.lesson?.lifted?.(); });
addEventListener('keydown', e => {
  if (e.code === 'Escape') { if (st.mode === 'play' && !st.lesson) pause(); else if (st.mode === 'pause') resume(); else if (loose() || st.lesson) menu(); return; } if (e.ctrlKey || e.metaKey || e.altKey || /^(SELECT|INPUT)$/.test(e.target.tagName) && st.mode === 'menu') return;
  if (st.mode === 'play') { const l = CODES.indexOf(e.code); if (l >= 0) { e.preventDefault(); if (!e.repeat) tap(l, e.timeStamp); } return; } if (!loose()) return; const s = CODES.indexOf(e.code);
  if (s >= 0) { e.preventDefault(); if (!e.repeat) strum(s); } else if (e.code === 'ArrowUp' || e.code === 'ArrowDown') { e.preventDefault(); if (!e.repeat) bend(e.code === 'ArrowUp' ? 2 : -1); }
}); addEventListener('keyup', e => { if (st.mode === 'free' && (e.code === 'ArrowUp' || e.code === 'ArrowDown')) bend(0); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

// ---- menu ----
const radio = (name, value, change) => { const i = Object.assign(document.createElement('input'), { type: 'radio', name, value, id: `${name}-${value}` }); i.addEventListener('change', () => change(value)); return i; }, el = (n, t) => Object.assign(document.createElement(n), { textContent: t ?? '' });
for (const p of SONGS) { const l = el('label'), i = el('i'); i.dataset.song = p.id; l.append(radio('song', p.id, v => { st.song = v; pick(); preview(); }), el('b', p.title), el('span', `${p.by}. ${p.about}`), i); $('songs').append(l); }
{ const d = el('div'), t = el('p'); t.id = 'levelText'; for (const [k, V] of Object.entries(LEVELS)) { const l = el('label'); l.append(radio('level', k, v => { st.level = v; pick(); preview(); }), V.name); d.append(l); } $('levels').append(d, t); }
function pick() { $(`song-${st.song}`).checked = $(`level-${st.level}`).checked = true; $('levelText').textContent = LEVELS[st.level].about; $('keys').textContent = touch.matches ? 'The game lies sideways, so turn your phone. Turn your sound on.' : 'Number row from 1 to ⌫, one key for each string, or the mouse.'; for (const i of document.querySelectorAll('[data-song]')) { const b = +keep.get(`game-best13-${i.dataset.song}-${st.level}`, 0); i.textContent = b ? `best ${b.toLocaleString('en')}` : ''; } }
$('start').onclick = () => begin(false); $('watch').onclick = () => begin(true); $('free').onclick = free; $('pause').onclick = pause; $('resume').onclick = resume; $('again').onclick = () => begin(st.auto); $('retry').onclick = () => begin(false); $('quit').onclick = $('other').onclick = $('leave').onclick = menu;
$('learn').onclick = async () => { whole(); try { await open(); } catch { return; } tutorial({ st, stage, say, el, play, chart, tune, strings: FREE.hirajoshi[1], touch: touch.matches, loose() { st.game = null; st.pos = 0; mode('lesson'); stage.show('play'); }, song() { st.song = SONGS[0].id; st.level = 'easy'; pick(); begin(false); }, free, menu }); $('watching').hidden = true; };
$('mute').onclick = () => { st.mute = !st.mute; $('mute').textContent = st.mute ? 'Sound off' : 'Sound on'; $('mute').setAttribute('aria-pressed', st.mute); sound.later({ type: 'volume', value: st.mute ? 0 : 1 }); };

// ---- every picture ----
let due = 0, onScreen = true; const wake = () => { due ||= requestAnimationFrame(draw); };
function draw(ms) {
  due = 0; const G = st.game, t = G ? now() : 0;
  if (G && (st.mode === 'play' || st.mode === 'menu')) {
    const c = G.c; if (st.wait) { const b = c.blossoms.find(b => !b.state); if (b && t > b.t) { st.from = b.t; st.at = heard(); } }                  // the tutorial's blossoms wait at the ring
    if (st.auto) while (st.nextAuto < c.blossoms.length && c.blossoms[st.nextAuto].t <= t) { const b = c.blossoms[st.nextAuto++]; b.state = 'perfect'; G.perfect++; stage.down[b.lane] = ms; if (st.mode === 'play') { pluck(b.notes, c.speed); stage.burst(b.notes[0].s, 'perfect', ''); } else b.notes.forEach(n => { stage.shake[n.s] = ms; }); }
    else if (!st.wait) { const lost = G.pass(t); if (lost.length) { lost.forEach(b => stage.burst(b.notes[0].s, 'missed')); score(); } }
    if (t > c.seconds + 1.4) { if (st.mode === 'menu') preview(); else finish(); }
  }
  const g = st.game, many = loose() && !g; stage.draw(ms, { speed: g?.c.speed ?? 1, blossoms: many || st.mode === 'done' ? [] : g?.c.blossoms, t, bloom: g?.bloom ?? 0, rings: st.mode !== 'menu' && st.mode !== 'done', labels: st.mode === 'menu' ? null : labels });
  if (onScreen && !document.hidden && (st.mode !== 'done' && st.mode !== 'pause' && !(st.mode === 'menu' && calm.matches && !stage.moving) || stage.moving || stage.petals.length || stage.marks.length)) wake();
}
new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) wake(); else pause(); }).observe($('stage'));

// ---- the koto from above, with the bridges where Sakura puts them ----
{ const at = lengths(FREE.hirajoshi[1]), NS2 = 'http://www.w3.org/2000/svg', add = (n, a) => { const e = document.createElementNS(NS2, n); for (const k in a) e.setAttribute(k, a[k]); $('picture').append(e); }; add('path', { d: 'M14 30 Q8 125 14 220 L1186 236 Q1196 125 1186 14 Z', fill: '#b98b5e' }); add('path', { d: 'M14 220 L1186 236 L1186 246 L14 229 Z', fill: '#6f4527' }); for (const x of [70, 1120]) add('rect', { x, y: 26, width: 9, height: 198, rx: 4, fill: '#4a2a1a' });
  for (let s = 0; s < NS; s++) { const y = 38 + s * 14.3, x = 1120 - 1041 * at[s] / GEOM.total, k = 780; add('path', { d: `M74 ${y}H1124`, stroke: '#f6ecca', 'stroke-width': 1.6 }); add('path', { d: `M${jiCurve(JI.kindOf[s], 3).map(([u, w]) => `${(x + u * k).toFixed(1)} ${(y + (JI.stand[JI.kindOf[s]][1] - w) * k * .62).toFixed(1)}`).join('L')}Z`, fill: '#fffaf0', stroke: '#c9b99c' }); } }

window.kotoGame = { st, sound, stage, tap, now, draw, begin, menu };
addEventListener('resize', fit); new ResizeObserver(() => { stage.size(); wake(); }).observe($('stage')); stage.size(); preview(); pick(); stage.start3d().then(wake);
import('./concerts.js').then(m => m.mountConcerts($('concerts'))).catch(() => { /* the game works without it */ });

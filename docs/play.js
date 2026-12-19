// The koto game page: modes, controls and menus. Rules are in game-core.js, the picture in game-stage.js, the tutorial in tutorial.js, and the sound is the same simulated koto as in the lab.
import { way, alive } from './quick.js'; import { qualityView } from './quality.js'; import { readSettings, settings } from './settings.js'; import { createSound, meshFile, loadMesh } from './sound.js'; import { GEOM, NS, DEFAULTS, TUNINGS, lengthFor } from './koto-model.js'; import { SONGS, LEVELS, addSakura, chart, Game, runAt } from './game-core.js'; import { noteEvents, rubPair } from './note-events.js'; import { roll } from './tremolo.js'; import { createStage, RING } from './game-stage.js'; import { tutorial } from './tutorial.js'; import { rubLesson } from './rub-lesson.js'; import { tuning } from './tuning.js'; import { warmUp } from './warm-up.js'; import { SCALES, scaleOf } from './scales.js'; import { jiCurve } from './ji-shape.js'; import { JI } from './ji.js'; import { WOODS, PICTURES, drawArt, packArt } from './skins.js';
const $ = i => document.getElementById(i), system = matchMedia('(prefers-reduced-motion: reduce)'), calm = { get matches() { return st.calm ?? system.matches; } }, touch = matchMedia('(pointer: coarse)'), LEAD = 2.4, KANJI = [...'一二三四五六七八九十斗為巾'];
const CODES = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'], labels = touch.matches ? KANJI : [...'1234567890-=⌫'];
const keep = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };
try { addSakura(await fetch('pieces/sakura.json').then(r => r.json())); } catch { /* the other songs still work */ }

// ---- modes: 'menu' (a silent preview runs behind it), 'play', 'pause', 'done', 'free', 'lesson' (free strings with a task) ----
const st = { mode: 'menu', auto: true, song: keep.get('game-song', SONGS[0].id), level: keep.get('game-level', 'easy'), from: 0, at: 0, pos: 0, game: null, L: null, mute: false, last: 6, tuning: 'hirajoshi', lesson: null, wait: false, tuner: null, tuned: '', set: false, ...readSettings(keep) }; if (!SONGS.some(s => s.id === st.song)) st.song = SONGS[0].id; if (!LEVELS[st.level]) st.level = 'easy';
const best13 = song => `game-best13-${song}-${st.level}${st.one ? '-one' : ''}`, songOf = id => SONGS.find(s => s.id === id), lengths = strings => strings.map(m => Math.min(GEOM.maxL, Math.max(GEOM.minL, lengthFor(440 * 2 ** ((m - 69) / 12)))));
const loud = () => st.mute ? 0 : st.volume, FEW = touch.matches ? 284 : 0, sound = createSound({ start: () => ({ lengths: st.L, body: meshFile ? 'mesh' : 'sketch', params: { ...DEFAULTS }, volume: loud() }), onerror: t => say(t), light: !!way.sound, few: FEW, onmessage: m => { if (m.played !== undefined && !stage.view) { stage.shake[m.played] = performance.now(); wake(); } } });
sound.lag = st.lag; (way.sound ? import('./light-sound.js').then(m => m.fetchNotes()) : loadMesh()).catch(() => { /* tried again at the first tap */ });      // while the menu is already there
const say = (t, ms = 0) => { clearTimeout(say.due); $('say').replaceChildren(t); if (ms) say.due = setTimeout(() => $('say').replaceChildren(), ms); };
const FREE = { hirajoshi: ['Hirajōshi, the classic', TUNINGS.hirajoshi.steps.map(s => 62 + s)], kumoi: ['Kumoijōshi, darker', TUNINGS.kumoi.steps.map(s => 62 + s)], bright: ['Bright, five notes', SONGS.find(s => s.id === 'hotaru').tuning.strings] };
st.L = lengths(FREE.hirajoshi[1]); const stage = await createStage({ sky: $('sky'), koto: $('koto3d'), top: $('game'), sound, calm, light: !!way.graphics, flat: way.flat });
const mode = m => { st.mode = m; st.set &&= m === 'menu' || m === 'pause'; $('settings').hidden = !st.set; alive?.at(m === 'menu' ? 'in the menu' : 'while playing'); $('stage').dataset.mode = m; const on = !['menu', 'done', 'dress', 'unlock'].includes(m); $('unlock').hidden = m !== 'unlock'; $('dress').hidden = m !== 'dress'; $('hud').hidden = !on || st.set; $('menu').hidden = m !== 'menu' || st.set; $('rest').hidden = m !== 'pause' || st.set; $('done').hidden = m !== 'done'; $('pause').hidden = m !== 'play' || !!st.lesson; $('leave').hidden = !(m === 'free' || m === 'tune' || st.lesson); $('skip').hidden = m !== 'tune' || st.fresh; if (m !== 'tune') { st.tuner?.stop(); st.tuner = null; } $('bend').hidden = m !== 'free'; $('stage').classList.toggle('playing', m !== 'menu' && m !== 'dress'); $('stage').classList.toggle('learning', !!st.lesson); fit(); present(); };
// Someone is playing from the first tap until the menu. Watching the koto play by itself doesn't count, and a card about a scale changes nothing.
const present = () => { if (st.mode !== 'unlock') st.players?.at(!['menu', 'dress'].includes(st.mode) && !(st.auto && ['play', 'pause', 'done'].includes(st.mode))); };
const tune = strings => { st.L = lengths(strings); stage.lengths(st.L); st.L.forEach((L, s) => { sound.later({ type: 'press', s, semis: 0 }); sound.later({ type: 'move', s, L }); }); };
// On a phone the game fills the screen and lies sideways.
function fit() { $('stage').classList.toggle('turned', touch.matches && $('stage').classList.contains('playing') && innerHeight > innerWidth); stage.size(); $('stage').classList.toggle('narrow', stage.phone()); soon(); }
async function open() { alive?.at('while starting'); const go = ['start', 'watch', 'free', 'learn'].map($), slow = setTimeout(() => say('Getting the koto ready…'), 350); go.forEach(b => { b.disabled = true; }); try { await sound.begin(); if (sound.ctx.state !== 'running') await sound.wake(); sound.later({ type: 'silence' }); say(''); if (sound.silent) setTimeout(() => say('No sound here: this browser blocks it, as Lockdown Mode does on iPhones.', 5000), 4200); else sound.ctx.onstatechange ??= () => { if (sound.ctx.state === 'interrupted') pause(); }; } catch { say('The sound could not start. Reload the page to try again.'); throw new Error('no sound'); } finally { clearTimeout(slow); go.forEach(b => { b.disabled = false; }); } }
const whole = () => { if (!touch.matches || document.fullscreenElement) return; document.documentElement.requestFullscreen?.({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape')).catch(() => { /* the page turns the game by itself */ }); };
// A swipe, another app or turning the phone can end full screen, and only a tap may start it again: a song pauses, and Continue or the button with four corners brings it back.
const corners = () => { $('full').hidden = !(touch.matches && document.fullscreenEnabled && !document.fullscreenElement); }; corners(); $('full').onclick = whole; document.addEventListener('fullscreenchange', () => { corners(); if (!document.fullscreenElement) pause(); });

// ---- clock: song time as heard, smooth between the audio thread's steps ----
let drift = null;
const heard = () => { const c = sound.ctx; if (!c) return 0; const a = c.currentTime - (c.outputLatency || c.baseLatency || 0) - st.lag, w = performance.now() / 1000, d = a - w; drift = drift === null || Math.abs(d - drift) > 0.08 ? d : drift + (d - drift) * 0.05; return w + drift; };
const now = () => st.mode === 'play' ? st.from + (heard() - st.at) * st.game.c.speed : st.mode === 'menu' ? st.from + (calm.matches ? 0 : (performance.now() / 1000 - st.at) * st.game.c.speed) : st.pos;      // with less motion the picture behind the menu stands still, however often it is drawn

// ---- playing ----
async function begin(auto) {
  whole(); try { await open(); } catch { return; } if (!auto) { keep.set('game-song', st.song); keep.set('game-level', st.level); } st.lesson = null; st.wait = false; st.auto = auto; const c = chart(songOf(st.song), st.level, st.one); $('watching').hidden = !auto; $('watching').textContent = st.demo ? 'Demo' : 'The koto plays by itself'; $('stage').classList.toggle('auto', auto && !st.demo); if (!touch.matches) $('stage').scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
  const id = scaleOf(st.song); st.fresh = !auto && !known.has(id); if (st.fresh) { scaleCard(id, c.tuning.strings, () => tuneUp(c, id)); return; }
  if (!auto && $('tuneFirst').checked && st.tuned !== `${c.tuning.strings}`) { tuneUp(c, id); return; }
  go(c, auto);
}
// ---- scales: each new one is introduced and then tuned, and stays collected in this browser ----
const known = new Set(keep.get('game-scales', '').split(',').filter(k => SCALES[k])), ALL = Object.keys(SCALES).length;
function sweep(strings) { clearTimeout(st.sweep); tune(strings); sound.later({ type: 'silence' }); let k = 0; const next = () => { if (st.mode !== 'unlock' || k > 12) return; const s = strings.map((m, i) => [m, i]).sort((a, b) => a[0] - b[0])[k++][1]; sound.later({ type: 'pluck', s, vel: .5, opt: {} }); ring(s); st.sweep = setTimeout(next, 150); }; st.sweep = setTimeout(next, 350); }
function scaleCard(id, strings, go) {      // go: what the main button does; without it the card is only to read
  const S = SCALES[id]; st.game = null; st.pos = 0; say(''); $('news').textContent = go ? 'New scale unlocked!' : 'Your scales'; $('seal').textContent = S.seal; $('scaleName').textContent = S.name; $('scaleKanji').textContent = S.kanji; $('scaleAbout').textContent = S.about; $('tuneIt').hidden = !go; $('tuneIt').textContent = 'Tune it'; $('tuneIt').onclick = () => { whole(); go(); }; $('hear').onclick = () => sweep(strings);
  mode('unlock'); stage.show('whole'); if (go) for (const s of [2, 6, 10]) stage.burst(s, 'perfect', '', .5 + s * .05); sweep(strings); (go ? $('tuneIt') : $('hear')).focus({ preventScroll: true });
}
function seals() {
  $('scaleText').textContent = known.size === ALL ? `All ${ALL} scales found. Pick a seal to read about it.` : `Scales: ${known.size} of ${ALL}. A new one always starts with tuning.`;
  $('seals').replaceChildren(...Object.entries(SCALES).map(([k, S]) => { const b = document.createElement('button'), has = known.has(k); b.type = 'button'; b.className = 'seal'; b.textContent = has ? S.seal : '?'; b.disabled = !has; b.title = has ? S.name : 'Not found yet'; b.setAttribute('aria-label', b.title); b.onclick = async () => { whole(); try { await open(); } catch { return; } scaleCard(k, songOf(S.songs[0]).tuning.strings); }; return b; }));
}
function tuneUp(c, id) {
  clearTimeout(st.sweep); const S = SCALES[id], left = known.size + 1; st.game = null; st.pos = 0; tune(c.tuning.strings); mode('tune'); st.tuner = tuning({ c, name: S.name, prize: st.fresh ? `${S.name} is yours, ${left === ALL ? 'and that is all of them!' : `${left} of ${ALL} scales.`}` : '', level: st.level, right: lengths(c.tuning.strings), stage, sound, say, calm: calm.matches, touch: touch.matches, pluck: (s, vel) => { sound.later({ type: 'pluck', s, vel, opt: {} }); ring(s); }, done() { st.tuned = `${c.tuning.strings}`; if (st.fresh) { known.add(id); keep.set('game-scales', [...known].join(',')); st.fresh = false; } go(c, false); } }); wake();
}
function go(c, auto) {
  const has = k => c.blossoms.some(b => b[k]), trick = auto ? null : ['bell', 'rub', 'roll'].find(k => has(k) && !tricks.has(k)); if (trick) { warmUp({ st, both: BOTH, trick, say, play, chart, strings: c.tuning.strings, touch: touch.matches, done() { st.lesson = null; st.wait = false; tricks.add(trick); keep.set('game-tricks', [...tricks].join(',')); go(c, false); } }); return; }
  play(c); $('say').classList.toggle('low', !auto && c.blossoms.some(b => b.t < 2.5 && b.lane < 5));      // on a phone the hint must not cover the first blossoms
  const tips = [has('bell') && (BOTH ? 'White blossoms: touch them with the left thumb and tap the ring of that string with the right, together' : `White blossoms: ${touch.matches ? 'press them' : 'click them, or press the key,'} when the ring has closed`), has('rub') && (has('roll') ? 'Violet: swipe left' : `A violet blossom: ${touch.matches ? 'touch its string and swipe left' : 'press on its string and drag left, or just press ←'}`), has('roll') && (has('rub') ? 'Green: zigzag' : `A green blossom: ${touch.matches ? 'touch its string and zigzag' : 'press on its string and zigzag, or press ← and → by turns'}`)].filter(Boolean);
  say(auto ? '' : tips.length ? tips.slice(0, has('rub') && has('roll') ? 3 : 1).join('. ') : touch.matches ? 'Tap a string when its blossom reaches the ring' : 'Keys 1 to ⌫, or click the strings', 3800);
}
function play(c, lead = LEAD) { letAllGo(); stage.holding.clear(); stage.push.fill(0); st.game = new Game(c); st.nextAuto = 0; st.heardTo = null; tune(c.tuning.strings); mode('play'); stage.show('play'); run(-lead); score(); }
function run(pos) {                                                             // (re)start the clock and hand the koto its own notes
  const c = st.game.c; drift = null; st.from = pos; st.at = sound.ctx.currentTime + 0.1; const at = t => (t - pos) / c.speed, ev = []; for (const n of c.auto) if (n.t > pos + 0.02 && n.t >= (st.heardTo ?? -9)) ev.push(...noteEvents(n, at)); sound.later({ type: 'song', notes: ev, at0: st.at }); wake();
}
const ring = s => { stage.shake[s] = performance.now(); st.last = s; wake(); };
const pluck = (notes, speed) => { sound.later({ type: 'add', notes: notes.flatMap(n => noteEvents(n, t => (t - n.t) / speed, 0)) }); notes.forEach(n => ring(n.s)); };
// ---- long press: the left hand pushes the string (押) ----
// On any string, holding for HOLD seconds pushes it up a whole tone until the finger lifts. On a blossom with a tail, the push comes when the tune needs it.
const HOLD = .3, holds = new Map(), push = (s, up, time = .07) => { sound.later({ type: 'press', s, semis: up, time }); stage.push[s] = up ? performance.now() : 0; wake(); };
function hold(id, s, b) {
  letGo(id); const h = { s, b, up: 2, on: false, timers: [] }, v = st.game?.c.speed ?? 1; holds.set(id, h); const later = (f, sec) => h.timers.push(setTimeout(f, Math.max(0, sec) * 1000));
  if (b?.push) { const p = b.push, t = now(); h.s = p.s; h.up = p.up; stage.holding.add(b); const wait = x => st.wait ? x / v : (b.t + x - t) / v; later(() => { h.on = true; push(h.s, h.up); st.lesson?.pushed?.(h.s); }, wait(p.rise)); later(() => { st.game?.held(b); stage.holding.delete(b); stage.burst(h.s, 'good', '押 Pushed'); score(); }, wait(p.end) - .12); }
  else later(() => { h.on = true; push(h.s, h.up); st.lesson?.pushed?.(h.s); }, HOLD);
}
// ---- harmonics ----
// One press in the middle of the string, where the blossom waits; the koto plucks by itself. Pressed a little beside it still counts, further off the string sounds dull.
const tricks = new Set(keep.get('game-tricks', '').split(',').filter(Boolean)), NEAR = touch.matches ? 40 : 32;
// To compare on a phone (?bells=both): the left thumb touches the blossom and the right one taps the ring of that string, at most 0.15 seconds apart.
const BOTH = /bells=both/.test(location.search), touched = new Map(), plucked = new Map(), joined = (map, lane) => performance.now() - (map.get(lane) ?? -1e9) < 150;
function both(q, lane, stamp) {      // q: the blossom that was touched, or null for a tap on the rings. True when this press has been dealt with
  if (q) { touched.set(q.b.lane, performance.now()); if (joined(plucked, q.b.lane)) tap(q.b.lane, stamp, 0, q); return true; }
  const b = st.game.c.blossoms.find(b => b.bell && !b.state && Math.abs(b.lane - lane) <= 1 && Math.abs(b.t - now()) <= st.game.V.good * st.game.c.speed); if (!b) return false; plucked.set(b.lane, performance.now()); if (joined(touched, b.lane)) tap(b.lane, stamp, 0, { b, far: 0, ripe: true }); return true;
}
function bellAt(x, y) {      // the white blossom under the finger: which one, how far from it (1 = the edge of what counts), and whether its time has come
  const g = st.game, t = now(), w = g.V.good * g.c.speed; let best = null; for (let i = g.next; i < g.total && g.c.blossoms[i].t < t + 1.5 * g.c.speed; i++) { const b = g.c.blossoms[i]; if (!b.bell || b.state) continue; const [u, v] = stage.at(b.lane, stage.mark(b.lane)), far = Math.hypot(u - x, v - y) / NEAR, ripe = Math.abs(b.t - t) <= w; if (far < 1.8 && (!best || ripe > best.ripe || ripe === best.ripe && far < best.far - .2)) best = { b, far, ripe, off: (x - u) / NEAR }; } return best;
}
// ---- scraping (すり爪): the side of the pick slides along the string ----
// On a violet blossom: touch the string in time, then swipe left. That one swipe is enough, the koto then plays the whole sound, also where it comes back. In free play and at the start of the lesson the finger or mouse makes the sound itself, and moving faster is louder.
const rubs = new Map(), TURN = touch.matches ? 9 : 7, SWIPE = touch.matches ? 14 : 10, scrape = (r, vel, time, tug) => { const to = r.x === null ? (r.dir > 0 ? .045 : .085) : stage.alongAt(r.x) - GEOM.headX; for (const s of rubPair(r.s)) { sound.later({ type: 'rub', s, vel, opt: { time, to, tug } }); stage.shake[s] = performance.now(); } st.last = r.s; wake(); };
function rub(id, s, b, x = null, y = 0) { const r = { s, b, x, from: x, far: x, y, dir: 0, up: 0, t: performance.now(), began: 0 }; rubs.set(id, r); if (b) stage.holding.add(b); return r; }
function swiped(id) { const b = rubs.get(id).b, g = st.game; rubs.delete(id); if (!g || !stage.holding.has(b) || !g.held(b)) return; pluck(b.notes, g.c.speed); stage.burst(b.rub.s, b.state, b.state === 'perfect' ? 'Perfect 擦' : 'Good 擦'); score(); }
function turn(r, dir, ms) { r.dir = dir; r.began = ms; if (dir < 0) st.lesson?.rubbed?.(r.s, dir); }
function rubTo(id, r, x, ms) {      // free play: left scrapes, and turning back at once makes a tremolo
  const v = Math.abs(x - r.x) / Math.max(4, ms - r.t), loud = Math.min(2.6, .7 + v * 1.3); if (!r.dir) { if (Math.abs(x - r.from) < TURN) return; r.x = r.far = x; r.t = ms; turn(r, Math.sign(x - r.from), ms); if (r.dir < 0) scrape(r, loud, .14, 1); return; }
  if ((x - r.far) * r.dir >= 0) { r.far = x; if (ms - r.t < 28 || x === r.x) return; r.x = x; r.t = ms; if (r.dir < 0) scrape(r, loud, .14, 0); } else if (Math.abs(x - r.far) > TURN) { const fast = ms - r.began < 600; r.far = r.x = x; r.t = ms; turn(r, -r.dir, ms); if (fast) startRoll(id, r); else if (r.dir < 0) scrape(r, Math.max(1.4, loud), .14, 1); }
}
// ---- tremolo ----
// A zigzag with the right hand, along the string or across it. The koto plays the fast strokes, and draws another variant every time (tremolo.js): swell, pace, colour, and whether the left hand sways. It goes on as long as the hand does.
const REST = 450, AHEAD = .12;
function startRoll(id, r) {
  const b = r.b, g = st.game, speed = g?.c.speed ?? 1, left = b ? b.t + b.roll.end - now() : 8; r.turned = performance.now(); if (left < .25) return;
  const fresh = len => ({ ev: roll({ s: r.s, t: 0, len, vel: b?.notes[0].vel }).flatMap(n => noteEvents(n, t => t / speed, 0)).sort((p, q) => p.t - q.t), i: 0, at: sound.ctx.currentTime + .02 }); r.roll = fresh(left); r.sung = 0; let was = performance.now(), quiet = false;
  const step = () => {
    const R = r.roll, ms = performance.now(), on = rubs.get(id) === r, alive = on && ms - r.turned < REST, t0 = sound.ctx.currentTime + .03, out = []; while (R.i < R.ev.length && R.at + R.ev[R.i].t < t0 + AHEAD) { const e = R.ev[R.i++]; if (alive) out.push({ ...e, t: Math.max(0, R.at + e.t - t0) }); }
    if (!alive && !quiet) sound.later({ type: 'press', s: r.s, semis: 0, time: .03 }); quiet = !alive; if (out.length) { sound.later({ type: 'add', notes: out, at0: t0 }); stage.shake[r.s] = ms; st.last = r.s; wake(); } if (alive) r.sung += (ms - was) / 1000 * speed; was = ms;
    if (b && r.sung >= Math.min(b.roll.need, .6 * left) && stage.holding.has(b) && g === st.game && g.held(b)) { stage.burst(b.roll.s, b.state, b.state === 'perfect' ? 'Perfect tremolo' : 'Good tremolo'); score(); }
    if (!on || !b && !alive || b && R.i >= R.ev.length) { clearInterval(timer); r.roll = null; if (on) { rubs.delete(id); const f = fingers.get(id); if (f) Object.assign(f, { x0: f.px ?? f.x0, y0: f.y, z: null }); } } else if (R.i >= R.ev.length) r.roll = fresh(8);
  }, timer = setInterval(step, 40); step();
}
function rollTo(id, r, x, y) {      // on a green blossom: any turn counts, along the string or across it
  const at = { dir: x, up: y }, far = r.ends ??= { dir: r.from, up: r.y }; for (const k of ['dir', 'up']) { const d = at[k] - far[k]; if (!r[k] || d * r[k] < 0 ? Math.abs(d) > TURN : true) { if (Math.sign(d) && Math.sign(d) !== r[k]) { r[k] = Math.sign(d); r.turned = performance.now(); if (!r.roll) startRoll(id, r); } far[k] = at[k]; } }
}
// Free play, across the strings: a zigzag or a slide? The hand turns back twice, quickly, and each way covers at most about two strings: a zigzag, on the string in the middle of it. Anything wider is a slide, also one that goes up and down.
const WIDE = 2.2, gapAt = x => { const q = stage.rows(Math.max(GEOM.headX + .01, stage.alongAt(x))); return (q[12] - q[0]) / 12; };
function zigzag(id, f, x, y, ms) {
  const z = f.z ??= { dir: 0, y: f.y0, t: ms, far: f.y0, at: ms, n: 0 }, gap = gapAt(x); if (!z.dir) { if (Math.abs(y - z.y) > 4) { z.dir = Math.sign(y - z.y); z.far = y; z.at = ms; } return false; }
  if ((y - z.far) * z.dir >= 0) { z.far = y; z.at = ms; return false; } if (Math.abs(y - z.far) < 4) return false;
  const wide = Math.abs(z.far - z.y) / gap, quick = z.at - z.t < 320; z.n = quick && wide > .25 && wide < WIDE ? z.n + 1 : 0; const mid = (z.far + z.y) / 2; Object.assign(z, { y: z.far, t: z.at, dir: -z.dir, far: y, at: ms }); if (z.n < 2) return false;
  f.z = null; letGo(id); const r = rub(id, stage.stringAt(x, mid).s, null, x, y); r.mid = mid; startRoll(id, r); return true;
}
// ← in a song: the swipe for the violet blossom whose string was pressed, or for the one that is due now. ← and → by turns: the zigzag
function rubKey(dir) {
  if (st.mode === 'play' && !st.auto) {
    const g = st.game; if (!stage.holding.has(rubs.get('keys')?.b)) { const t = now(), w = g.V.good * g.c.speed, b = g.c.blossoms.find(b => (b.rub && dir < 0 || b.roll) && !b.state && Math.abs(b.t - t) <= w); if (!b || tap(b.lane) !== b) return; rub('keys', (b.rub ?? b.roll).s, b); }
    const r = rubs.get('keys'); if (r.b.rub) { if (dir < 0) swiped('keys'); } else if (dir !== r.dir) { r.dir = dir; r.turned = performance.now(); if (!r.roll) startRoll('keys', r); } return;
  }
  const ms = performance.now(); let r = rubs.get('keys'); if (r && !r.roll && ms - r.began > 600) r = null; if (!r) { r = rub('keys', st.last, null); turn(r, dir, ms); if (dir < 0) scrape(r, 2.2, .2, 1); return; } if (dir === r.dir) { if (!r.roll && dir < 0) { r.began = ms; scrape(r, 2.2, .2, 1); st.lesson?.rubbed?.(r.s, dir); } return; } r.dir = dir; r.turned = ms; if (!r.roll) startRoll('keys', r);
}
function letGo(id) { const r = rubs.get(id); if (r?.b && stage.holding.has(r.b)) { stage.holding.delete(r.b); if (!r.b.held) stage.burst((r.b.rub ?? r.b.roll).s, 'good', r.b.rub ? '← Swipe left' : 'Zigzag ↔'); } rubs.delete(id); const h = holds.get(id); if (!h) return; holds.delete(id); h.timers.forEach(clearTimeout); stage.holding.delete(h.b); if (h.on) push(h.s, 0, .12); }
const letAllGo = () => { rubs.clear(); [...holds.keys()].forEach(letGo); };
const strum = (s, vel = 0.6) => { sound.later({ type: 'pluck', s, vel, opt: {} }); ring(s); stage.down[s] = performance.now(); st.lesson?.plucked?.(s); };
function pause() { if (st.mode !== 'play' || st.lesson) return; letAllGo(); st.pos = now(); st.heardTo = Math.max(st.heardTo ?? -9, st.pos); mode('pause'); sound.later({ type: 'stop' }); sound.later({ type: 'silence' }); $('resume').focus({ preventScroll: true }); say(''); }
async function resume() { if (st.mode !== 'pause') return; whole(); $('resume').disabled = true; await sound.wake(); $('resume').disabled = false; if (st.mode !== 'pause') return; mode('play'); run(Math.max(-LEAD, st.pos - 1.5 * st.game.c.speed)); }      // a short run-up; notes already heard stay quiet
function menu() { letAllGo(); clearTimeout(st.sweep); sound.later({ type: 'stop' }); sound.later({ type: 'silence' }); st.lesson = null; st.wait = false; say(''); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); preview(); pick(); }
function preview() { stage.holding.clear(); stage.push.fill(0); const c = chart(songOf(st.song), st.level, st.one); st.game = new Game(c); st.nextAuto = 0; st.auto = true; tune(c.tuning.strings); st.from = calm.matches ? 3 : 0; st.at = performance.now() / 1000; if (st.mode !== 'menu' || !stage.name) mode('menu'); stage.show('whole'); }
function tap(lane, stamp = performance.now(), reach, spot) {      // spot: what a finger found in the middle of the strings (bellAt), null for nothing; a key on the keyboard has none
  if (st.mode !== 'play' || st.auto) return; const g = st.game, late = Math.min(0.1, Math.max(0, (performance.now() - stamp) / 1000)), t = now() - late * g.c.speed, b = spot ? spot.ripe && spot.far <= 1 ? g.take(spot.b, t) : g.miss() : g.tap(lane, t, reach, spot === undefined); if (!b?.bell && !spot) stage.down[lane] = performance.now();
  if (b) { if (b.rub) rubPair(b.rub.s).forEach(ring); else pluck(b.notes.map(n => n.s === b.push?.s ? { ...n, curve: [] } : b.roll ? { ...n, tech: 'plain' } : n), g.c.speed); stage.burst(b.notes[0].s, b.state, b.rub || b.roll ? '' : undefined, b.bell ? stage.mark(b.lane) : undefined); st.lesson?.caught?.(b); run10(g); } else { const s = lane; sound.later({ type: 'press', s, semis: 0, time: 0.006 }); sound.later({ type: 'pluck', s, vel: 0.22, opt: spot ? { touch: .5 + Math.max(-.12, Math.min(.12, (spot.off || .5) * .08)) } : {} }); ring(s); } score(); return b;
}
// a long run: see runAt
const run10 = g => { if (st.lesson || !runAt(g.streak)) return; const before = 1 + Math.min(3, Math.floor((g.streak - 1) / 10)); stage.cheer(`${g.streak} in a row!`, g.times > before ? `Points ×${g.times}` : '', g.times); };
function score() { const g = st.game; stage.heat = st.lesson ? 1 : g.times; $('points').textContent = g.points.toLocaleString('en'); $('streak').textContent = g.streak; $('times').textContent = g.times > 1 ? `in a row, points ×${g.times}` : 'in a row'; }
function finish() {
  if (st.lesson) { st.pos = now(); st.mode = 'lesson'; $('stage').dataset.mode = 'lesson'; st.lesson.ended?.(st.game); return; } if (st.auto && !st.demo) { menu(); return; } const demo = st.auto, g = st.game, p = songOf(st.song), pct = Math.round(g.bloom * 100); st.pos = now(); say(''); const id = best13(st.song), best = +keep.get(id, 0); if (g.points > best && !demo) keep.set(id, g.points);
  $('result').textContent = pct === 100 ? 'Full bloom!' : `Your branch is ${pct}% in bloom`; $('verdict').textContent = `${p.title}, ${LEVELS[st.level].name.toLowerCase()}. ${demo ? 'This was the demo: a perfect score.' : g.points > best && best ? 'A new best score.' : pct >= 85 ? 'Beautifully played.' : pct >= 50 ? 'The tune comes through nicely.' : 'Listen to it once, then try again.'}`;
  $('score').replaceChildren(...[['Points', g.points.toLocaleString('en')], ['Perfect', g.perfect], ['Good', g.good], ['Longest run', g.longest], ...(g.toPush ? [['押 Pushed', `${g.pushed} of ${g.toPush}`]] : []), ...(g.toRing ? [['Bells', `${g.rung} of ${g.toRing}`]] : []), ...(g.toRoll ? [['Tremolo', `${g.rolled} of ${g.toRoll}`]] : []), ...(g.toRub ? [['擦 Scraped', `${g.rubbed} of ${g.toRub}`]] : [])].map(([k, v]) => { const d = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = k; b.textContent = v; d.append(a, b); return d; }));
  const order = Object.keys(LEVELS), i = SONGS.indexOf(p), up = pct >= 85 && order.indexOf(st.level) < 2 ? { level: order[order.indexOf(st.level) + 1] } : { song: SONGS[(i + 1) % SONGS.length].id }; $('more').textContent = up.level ? `Try ${LEVELS[up.level].name.toLowerCase()}` : `Next: ${songOf(up.song).title}`; $('more').onclick = () => { Object.assign(st, up); pick(); begin(false); }; if (demo) { $('more').textContent = 'Now you'; $('more').onclick = () => begin(false); } $('shareScore').hidden = demo; st.concerts?.(demo ? 0 : pct); if (!demo && pct) st.players?.song(); mode('done'); if (pct === 100) stage.shower(); wake(); $('more').focus({ preventScroll: true });
}

// ---- free play ----
async function free() { whole(); try { await open(); } catch { return; } st.lesson = null; st.game = null; st.pos = 0; $('watching').hidden = true; tune(FREE[st.tuning][1]); mode('free'); stage.show('free'); say(touch.matches ? 'Tap the strings, slide across them, hold one to push it (押), swipe left along one to scrape it (すり爪), or zigzag on one for a tremolo' : 'Click or slide across the strings, or use the keys 1 to ⌫. Hold one to push it (押), drag left along it to scrape it (すり爪), or zigzag on it for a tremolo.', 5000); }
for (const [k, [name]] of Object.entries(FREE)) $('tuning').append(new Option(name, k)); $('tuning').onchange = () => { st.tuning = $('tuning').value; tune(FREE[st.tuning][1]); $('tuning').blur(); };
const bend = d => { sound.later({ type: 'press', s: st.last, semis: d, time: d ? 0.09 : 0.12 }); };
for (const [id, d] of [['up', 2], ['down', -1]]) { const b = $(id); b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); b.classList.add('on'); bend(d); }); for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { b.classList.remove('on'); bend(0); }); }

// ---- controls ----
const local = e => { const r = $('game').getBoundingClientRect(); return $('stage').classList.contains('turned') ? [e.clientY - r.top, r.right - e.clientX] : [e.clientX - r.left, e.clientY - r.top]; }, fingers = new Map(), loose = () => st.mode === 'free' || st.mode === 'lesson';
$('game').addEventListener('pointerdown', e => {
  const [x, y] = local(e); if (st.mode === 'play' && !st.auto) { const q = bellAt(x, y); if (BOTH ? (q || x > stage.at(6, RING)[0] - 60) && both(q, stage.stringAt(x, y).s, e.timeStamp) : q) { e.preventDefault(); if (!BOTH) tap(q.b.lane, e.timeStamp, 0, q); return; } } if (st.mode === 'tune') { e.preventDefault(); $('game').setPointerCapture(e.pointerId); fingers.set(e.pointerId, { x }); st.tuner.hold(true); return; } if (st.mode === 'play') { e.preventDefault(); const { s } = stage.stringAt(x, y); const b = tap(s, e.timeStamp, e.pointerType === 'mouse' ? undefined : 1 + (st.level === 'easy'), null); if (!st.auto) { $('game').setPointerCapture(e.pointerId); if (b?.rub || b?.roll) rub(e.pointerId, (b.rub ?? b.roll).s, b, x, y); else hold(e.pointerId, b ? b.notes[0].s : s, b); } return; }
  if (!loose()) return; e.preventDefault(); $('game').setPointerCapture(e.pointerId); const { s, near } = stage.stringAt(x, y); fingers.set(e.pointerId, { y, x0: x, y0: y, t: e.timeStamp, first: near ? s : -1 }); if (near) { strum(s); hold(e.pointerId, s); }
});
$('game').addEventListener('pointermove', e => { const f = fingers.get(e.pointerId); if (f && st.mode === 'tune') { const [x] = local(e); st.tuner.shift((x - f.x) / stage.look.s * .4); f.x = x; return; } const r = rubs.get(e.pointerId); if (r?.b) { const [x, y] = local(e); if (r.b.roll) rollTo(e.pointerId, r, x, y); else if (r.from - x >= SWIPE) swiped(e.pointerId); return; } if (!f || !loose()) return; const [x, y] = local(e), rows = stage.rows(Math.max(GEOM.headX + .01, stage.alongAt(x))), v = Math.abs(y - f.y) / Math.max(1, e.timeStamp - f.t), hit = rows.flatMap((r, s) => (r - f.y) * (r - y) < 0 ? [s] : []); if (y < f.y) hit.reverse();
  if (r?.roll && Math.abs(y - (r.mid ??= r.y || y)) < WIDE * gapAt(x)) { rollTo(e.pointerId, r, x, y); Object.assign(f, { y, px: x, t: e.timeStamp }); return; }
  if (r && !r.roll && !(hit.length && Math.abs(y - f.y) > 2 * Math.abs(x - f.px))) { if (hit.length && !r.roll) r.s = stage.stringAt(x, y).s; rubTo(e.pointerId, r, x, e.timeStamp); Object.assign(f, { y, px: x, t: e.timeStamp }); return; } if (r) rubs.delete(e.pointerId);
  if (zigzag(e.pointerId, f, x, y, e.timeStamp)) { Object.assign(f, { x0: x, y0: y, y, px: x, t: e.timeStamp }); return; }
  if (!r && !hit.length && Math.abs(x - f.x0) > 14 && Math.abs(x - f.x0) > 2 * Math.abs(y - f.y0)) { const q = stage.stringAt(x, y); if (q.near) { letGo(e.pointerId); const n = rub(e.pointerId, q.s, null, f.x0); n.t = f.t; n.mid = y; rubTo(e.pointerId, n, x, e.timeStamp); } }
  if (hit.length) Object.assign(f, { x0: x, y0: y }); if (hit.some(s => s !== f.first)) letGo(e.pointerId); for (const s of hit) { if (s !== f.first) strum(s, Math.min(.8, .35 + .25 * v)); f.first = -1; } Object.assign(f, { y, px: x, t: e.timeStamp }); });
for (const t of ['pointerup', 'pointercancel']) $('game').addEventListener(t, e => { letGo(e.pointerId); if (fingers.delete(e.pointerId)) { st.lesson?.lifted?.(); st.tuner?.hold(false); } });
addEventListener('keydown', e => {
  if (e.code === 'Escape') { if (st.set) panel.close(); else if (st.mode === 'play' && !st.lesson) pause(); else if (st.mode === 'pause') resume(); else if (loose() || st.lesson || st.mode === 'tune' || st.mode === 'unlock') menu(); return; } if (e.ctrlKey || e.metaKey || e.altKey || /^(SELECT|INPUT)$/.test(e.target.tagName) && st.mode === 'menu') return;
  if (st.mode === 'tune') { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.code]; if (d) { e.preventDefault(); st.tuner.cents(d * (e.repeat ? 4 : 3)); } else if (e.code === 'Space' && e.target === document.body) { e.preventDefault(); st.tuner.again(); } return; }
  const way = { ArrowLeft: -1, ArrowRight: 1 }[e.code]; if (way && (st.mode === 'play' && !st.auto || loose())) { e.preventDefault(); if (!e.repeat) rubKey(way); return; }
  if (st.mode === 'play') { const l = CODES.indexOf(e.code); if (l >= 0) { e.preventDefault(); if (!e.repeat) { const b = tap(l, e.timeStamp); if (!st.auto) { rubs.delete('keys'); if (b?.rub || b?.roll) rub('keys', (b.rub ?? b.roll).s, b); else if (!b?.bell) hold(e.code, b ? b.notes[0].s : l, b); } } } return; } if (!loose()) return; const s = CODES.indexOf(e.code);
  if (s >= 0) { e.preventDefault(); if (!e.repeat) { strum(s); hold(e.code, s); } } else if (e.code === 'ArrowUp' || e.code === 'ArrowDown') { e.preventDefault(); if (!e.repeat) bend(e.code === 'ArrowUp' ? 2 : -1); }
}); addEventListener('blur', letAllGo); addEventListener('keyup', e => { letGo(e.code); if (st.mode === 'free' && (e.code === 'ArrowUp' || e.code === 'ArrowDown')) bend(0); });
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

// ---- menu ----
const radio = (name, value, change) => { const i = Object.assign(document.createElement('input'), { type: 'radio', name, value, id: `${name}-${value}` }); i.addEventListener('change', () => change(value)); return i; }, el = (n, t) => Object.assign(document.createElement(n), { textContent: t ?? '' });
for (const p of SONGS) { const l = el('label'), i = el('i'); i.dataset.song = p.id; l.append(radio('song', p.id, v => { st.song = v; pick(); preview(); }), el('b', p.title), el('span', `${p.by}. ${p.about}`), i); $('songs').append(l); }
{ const d = el('div'), t = el('p'); t.id = 'levelText'; for (const [k, V] of Object.entries(LEVELS)) { const l = el('label'); l.append(radio('level', k, v => { st.level = v; pick(); preview(); }), V.name); d.append(l); } $('levels').append(d, t); }
function pick() { $(`song-${st.song}`).checked = $(`level-${st.level}`).checked = true; { const p = songOf(st.song), bells = p.notes.some(n => n.tech === 'harmonic'), what = [bells && 'bells', p.rub && 'scraping', p.notes.some(n => n.tech === 'tremolo') && 'tremolos'].filter(Boolean).join(' and the '); $('levelText').textContent = LEVELS[st.level].about + (st.level === 'easy' && what ? ` The koto does the ${what}. From Normal on, it is your turn.` : ''); } $('keys').textContent = touch.matches ? 'The game lies sideways, so turn your phone. Turn your sound on.' : 'Number row from 1 to ⌫, one key for each string, or the mouse.'; for (const i of document.querySelectorAll('[data-song]')) { const b = +keep.get(best13(i.dataset.song), 0); i.textContent = b ? `best ${b.toLocaleString('en')}` : known.has(scaleOf(i.dataset.song)) ? '' : 'new scale'; } seals(); }
$('start').onclick = () => begin(false); $('watch').onclick = () => begin(true); $('skip').onclick = () => st.fresh || st.tuner?.skip(); $('notNow').onclick = menu; $('tuneFirst').checked = keep.get('game-tune', 'yes') === 'yes'; $('tuneFirst').onchange = () => keep.set('game-tune', $('tuneFirst').checked ? 'yes' : 'no'); $('free').onclick = free; $('pause').onclick = pause; $('resume').onclick = resume; $('again').onclick = $('retry').onclick = () => begin(st.auto); $('quit').onclick = $('other').onclick = $('leave').onclick = menu;
$('learn').onclick = async () => { whole(); try { await open(); } catch { return; } tutorial({ st, stage, say, el, play, chart, tune, strings: FREE.hirajoshi[1], touch: touch.matches, loose() { st.game = null; st.pos = 0; mode('lesson'); stage.show('learn'); }, song() { st.song = SONGS[0].id; st.level = 'easy'; pick(); begin(false); }, free, menu }); $('watching').hidden = true; };
$('learnRub').onclick = async () => { whole(); try { await open(); } catch { return; } $('watching').hidden = true; rubLesson({ st, say, el, play, chart, tune, strings: songOf('toryanse').tuning.strings, touch: touch.matches, loose() { st.game = null; st.pos = 0; mode('lesson'); stage.show('learn'); }, song() { st.song = 'toryanse'; st.level = 'full'; pick(); begin(false); }, free }); };
$('mute').onclick = () => { st.mute = !st.mute; $('mute').textContent = st.mute ? 'Sound off' : 'Sound on'; $('mute').setAttribute('aria-pressed', st.mute); sound.later({ type: 'volume', value: loud() }); };

// ---- settings ----
const panel = settings({ st, keep, radio, el, system, shut() { st.set = false; mode(st.mode); details?.show(); (st.mode === 'pause' ? $('resume') : $('setOpen')).focus({ preventScroll: true }); }, restart(want) { if (want.graphics === 'high' || want.sound === 'live') alive?.again(); location.reload(); },
  change(k) { if (k === 'volume') sound.later({ type: 'volume', value: loud() }); else if (k === 'lag') { sound.lag = st.lag; drift = null; } else if (k === 'large') fit(); else if (k === 'one' && st.mode === 'menu') { preview(); pick(); } else if (k === 'calm' && st.mode === 'menu') preview(); wake(); } });
const setUp = () => { st.set = true; panel.open(st.mode); mode(st.mode); details?.show(); $('setDone').focus({ preventScroll: true }); if (st.mode === 'menu') $('stage').scrollIntoView({ block: 'start' }); }; $('setOpen').onclick = $('setPause').onclick = setUp;

// ---- every picture ----
// Phones: at most about 60 pictures a second, also on screens that could show 120, and half of that behind the menu. Twice the pictures would be twice the work and heat.
let due = 0, onScreen = true, shownAt = 0, details = null; const wake = () => { due ||= requestAnimationFrame(tick); }, tick = ms => { due = 0; if (ms - shownAt < (st.save || touch.matches && st.mode === 'menu' ? 28 : touch.matches ? 10 : 0)) return wake(); shownAt = ms; details?.seen(); draw(ms); };
const soon = () => { shownAt = 0; wake(); };      // a change of size clears the picture, so do not wait then
function draw(ms) {
  const G = st.game, t = G ? now() : 0;
  if (G && (st.mode === 'play' || st.mode === 'menu')) {
    const c = G.c; if (st.wait) { const b = c.blossoms.find(b => !b.state); if (b && t > b.t) { st.from = b.t; st.at = heard(); } }                  // the tutorial's blossoms wait at the ring
    if (st.auto) while (st.nextAuto < c.blossoms.length && c.blossoms[st.nextAuto].t <= t) { const b = c.blossoms[st.nextAuto++]; const shown = st.demo && st.mode === 'play'; if (shown) G.take(b, b.t); else { b.state = 'perfect'; G.perfect++; } stage.down[b.lane] = ms; if (b.push || b.rub || b.roll) stage.holding.add(b); if (st.mode === 'play') { pluck(b.notes, c.speed); if (shown && b.rub) G.held(b); stage.burst(b.notes[0].s, 'perfect', !shown || b.roll ? '' : b.rub ? 'Perfect 擦' : undefined, b.bell ? stage.mark(b.lane) : undefined); if (shown) { score(); run10(G); } } else b.notes.forEach(n => { stage.shake[n.s] = ms; }); }
    for (const b of stage.holding) if ((b.rub || b.roll) && t > b.t + (b.rub ?? b.roll).end + (st.auto ? 0 : .45 * c.speed)) { stage.holding.delete(b); if (b.roll && st.auto && st.demo && st.mode === 'play') { G.held(b); stage.burst(b.roll.s, 'perfect', 'Perfect tremolo'); score(); } }
    if (st.auto) for (const b of stage.holding) { if (!b.push) continue; const q = t - b.t; stage.push[b.push.s] = q > b.push.rise && q < b.push.end ? stage.push[b.push.s] || ms : 0; if (q > b.push.end) { stage.holding.delete(b); if (st.demo && st.mode === 'play') { G.held(b); stage.burst(b.push.s, 'good', '押 Pushed'); score(); } } }
    else if (!st.wait) { const lost = G.pass(t); if (lost.length) { lost.forEach(b => stage.burst(b.notes[0].s, 'missed', undefined, b.bell ? stage.mark(b.lane) : undefined)); score(); } }
    if (t > c.seconds + 1.4) { if (st.mode === 'menu') preview(); else finish(); }
  }
  const g = st.game, many = loose() && !g; stage.draw(ms, { speed: g?.c.speed ?? 1, blossoms: many || st.mode === 'done' || st.mode === 'dress' ? [] : g?.c.blossoms, t, bloom: g?.bloom ?? 0, rings: !['menu', 'done', 'dress', 'tune', 'unlock'].includes(st.mode), extra: st.tuner && ((o, A, t) => st.tuner?.draw(o, A, t)), labels: st.mode === 'menu' ? null : labels });
  if (onScreen && !document.hidden && (st.mode !== 'done' && st.mode !== 'pause' && !(st.mode === 'menu' && calm.matches && !stage.moving) || stage.moving || stage.petals.length || stage.marks.length || stage.cheering)) wake();
}
details = qualityView({ st, stage, sound, way, few: FEW, touch, root: $('stage'), slot: () => $(st.set ? 'detailsIn' : 'detailsHere'), box: $('details'), keep, wake });
new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) wake(); else pause(); }).observe($('stage'));

// ---- your koto: wood and picture, kept in this browser ----
const dress = { wood: keep.get('koto-wood', 'flat'), art: keep.get('koto-art', 'blossom'), own: null }; if (!WOODS[dress.wood]) dress.wood = 'flat'; if (!PICTURES[dress.art]) dress.art = 'blossom';
const wear = () => { stage.dress(dress.wood, dress.art, dress.own); $('ownText').hidden = dress.art !== 'own'; wake(); };
for (const [box, name, all, key] of [['woods', 'wood', WOODS, 'koto-wood'], ['arts', 'art', PICTURES, 'koto-art']]) for (const [id, v] of Object.entries(all)) {
  const l = el('label'), s = v.draw ? drawArt(id) : el('i'); if (v.swatch) s.style.background = v.swatch; if (id === 'own') s.textContent = '+'; l.append(radio(name, id, () => { dress[name] = id; keep.set(key, id); wear(); if (id === 'own' && !dress.own) $('file').click(); }), s, el('span', v.name)); $(box).append(l); if (dress[name] === id) l.firstChild.checked = true;
}
$('style').onclick = () => { mode('dress'); stage.size(); stage.show('dress'); $('stage').scrollIntoView({ block: 'start' }); }; $('dressed').onclick = menu; $('pickOwn').onclick = () => $('file').click();
$('file').onchange = async () => { const f = $('file').files[0]; $('file').value = ''; if (!f) return; try { dress.own = drawArt('own', await createImageBitmap(f)); keep.set('koto-own', packArt(dress.own)); wear(); } catch { $('pickOwn').textContent = 'That file is not a picture. Choose another'; } };
{ const d = keep.get('koto-own', ''), i = new Image(); if (d) { i.onload = () => { dress.own = drawArt('own', i); if (dress.art === 'own') wear(); }; i.src = d; } } wear();
const where = /^(localhost|127\.)/.test(location.hostname) ? 'Play the koto' : location.host + location.pathname.replace(/play\.html$/, ''), send = touch.matches && !!navigator.canShare; $('shot').textContent = $('shareScore').textContent = send ? 'Share a picture' : 'Save a picture';
function picture(title) { stage.photo(title, where, { speed: 1, t: 0, bloom: st.mode === 'done' ? st.game?.bloom ?? 0 : .5 }).toBlob(async b => { const f = new File([b], 'my-koto.png', { type: 'image/png' }); if (send && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch { /* closed without sharing */ } return; } const a = Object.assign(el('a'), { href: URL.createObjectURL(b), download: f.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); }, 'image/png'); wake(); }
$('shot').onclick = () => picture('My koto'); $('shareScore').onclick = () => picture(`${songOf(st.song).title}: ${st.game.points.toLocaleString('en')} points, ${Math.round(st.game.bloom * 100)}% in bloom`);

// ---- the koto from above, with the bridges where Sakura puts them ----
{ const at = lengths(FREE.hirajoshi[1]), NS2 = 'http://www.w3.org/2000/svg', add = (n, a) => { const e = document.createElementNS(NS2, n); for (const k in a) e.setAttribute(k, a[k]); $('picture').append(e); }; add('path', { d: 'M14 30 Q8 125 14 220 L1186 236 Q1196 125 1186 14 Z', fill: '#b98b5e' }); add('path', { d: 'M14 220 L1186 236 L1186 246 L14 229 Z', fill: '#6f4527' }); for (const x of [70, 1120]) add('rect', { x, y: 26, width: 9, height: 198, rx: 4, fill: '#4a2a1a' });
  for (let s = 0; s < NS; s++) { const y = 38 + s * 14.3, x = 1120 - 1041 * at[s] / GEOM.total, k = 780; add('path', { d: `M74 ${y}H1124`, stroke: '#f6ecca', 'stroke-width': 1.6 }); add('path', { d: `M${jiCurve(JI.kindOf[s], 3).map(([u, w]) => `${(x + u * k).toFixed(1)} ${(y + (JI.stand[JI.kindOf[s]][1] - w) * k * .62).toFixed(1)}`).join('L')}Z`, fill: '#fffaf0', stroke: '#c9b99c' }); } }

$('fell').hidden = !way.sound.startsWith('stopped'); $('fullAgain').onclick = () => { alive.again(); location.reload(); };      // after the browser killed the page: say so, and offer the full version again
window.kotoGame = { light: way.graphics || way.sound, way, st, sound, stage, tap, now, draw, begin, menu };
addEventListener('resize', fit); new ResizeObserver(fit).observe($('stage')); stage.size(); preview(); pick(); stage.start3d().then(wake);
import('./concerts.js').then(m => m.concerts({ box: $('concerts'), hint: $('concertsHint') })).then(f => { st.concerts = f; }).catch(e => console.warn('concerts:', e.message));      // the game works without it
import('./players.js').then(m => { if (!m.counted(location)) return; st.players = m.players({ total: $('total'), others: [$('menuOthers'), $('doneOthers')] }); present(); }).catch(e => console.warn('players:', e.message));

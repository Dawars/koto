// Test scenes: every technique, a bridge that falls over and a pick (tsume) that falls off, one at a time. Each scene plays itself once, then it is your turn. "Play all" shows one after the other.
// Opened from the menu, which offers it on a developer's own computer and with ?scenes in the address; ?scenes=<id> starts with that scene.
import { GEOM, NS } from './koto-model.js'; import { loose as hidden, onString, stringAcross } from './body-view.js'; import { createLoose, jiPose, leanAt } from './loose.js'; import { PICKS, dropTsume, poseAt } from './tsume.js'; import { JI } from './ji.js'; import { noteEvents } from './note-events.js'; import { FINGER, THUMB, roll } from './tremolo.js'; import { sharing } from './tuning.js'; import { SONGS, chart, LEVELS } from './game-core.js';
const PLACE = .05, ear = [0, 1, 2], unit = v => { const l = Math.hypot(...v); return v.map(q => q / l); }, cross = (a, b) => ear.map(i => a[(i + 1) % 3] * b[(i + 2) % 3] - a[(i + 2) % 3] * b[(i + 1) % 3]), ease = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const yuri = Array.from({ length: 90 }, (_, i) => { const t = .3 + i * .02, u = (t - .3) / 1.8; return [t, .9 * Math.min(1, u * 5) * Math.min(1, (1 - u) * 4) * (.5 - .5 * Math.cos(2 * Math.PI * 5 * (t - .3)))]; });
// notes(s): what one touch plays. hand: how the pick moves. left: the sign of the left hand. part: which part of the koto is shown. may: what else the fingers can do, as in free play: rub (swipe left), zig (zigzag), hold (push: me.hold).
const RIGHT = [-.02, .42, 1.1], WHOLE = [0, 1.32];
export const TECHNIQUES = [
  { id: 'pluck', name: 'Pluck', kanji: '弾く', group: 'Right hand', part: RIGHT, demo: [4, 6, 7, 9, 7], text: 'The pick on the thumb pushes a string away from the player and lets it go.', turn: 'tap any string.', hand: 'pluck' },
  { id: 'slide', name: 'Slide', kanji: '流し爪', group: 'Right hand', part: RIGHT, demo: [0, 12], gap: 2.6, text: 'One pick runs across all the strings.', turn: 'slide across the strings, slow or fast.', hand: 'slide', once: true },
  { id: 'two', name: 'Two strings', kanji: '合わせ爪', group: 'Right hand', part: RIGHT, demo: [9, 8, 7], gap: 1.1, text: 'Thumb and middle finger pluck two strings together, here an octave apart.', turn: 'tap a string and its partner sounds with it.', hand: 'two' },
  { id: 'rake', name: 'Rake', kanji: '掻き爪', group: 'Right hand', part: RIGHT, demo: [1, 3, 5], gap: .9, text: 'The middle finger pulls over two neighbouring strings in one stroke, towards the player.', turn: 'tap the first of the two strings.', hand: 'rake', notes: s => [{ s: Math.min(11, s) }, { s: Math.min(11, s) + 1, t: .045 }] },
  { id: 'back', name: 'Back of the pick', kanji: 'すくい爪', group: 'Right hand', part: RIGHT, demo: [7, 8, 9], gap: 1.1, text: 'Down with the front of the pick, then up with its back, which scrapes a little more.', turn: 'tap a string for one stroke down and one up.', hand: 'back', notes: s => [{ s }, { s, t: .32, gain: .85, opt: { times: { scrape: 1.9, release: 1.2 } } }] },
  { id: 'tremolo', name: 'Tremolo', kanji: 'トレモロ', group: 'Right hand', part: RIGHT, demo: [7, 9], gap: 3.2, text: 'About twelve fast strokes a second on one string. Every tremolo swells in its own way.', turn: 'put a finger or the mouse on a string and zigzag quickly.', hand: 'roll', may: 'zig', len: 2.5 },
  { id: 'scrape', name: 'Scrape', kanji: '散らし爪', group: 'Right hand', part: RIGHT, demo: [6, 8, 7], gap: 1, text: 'The side of the pick races along the string, over the ridges of its twisted strands.', turn: 'put a finger or the mouse on a string and swipe left along it.', hand: 'rub', may: 'rub' },
  { id: 'thumb', name: 'Bare thumb', kanji: '爪なし', group: 'Right hand', part: RIGHT, demo: [4, 6, 7, 9, 7], text: 'Without the pick a pluck is softer and duller.', turn: 'tap any string.', hand: 'skin', notes: s => [{ s, opt: THUMB }] },
  { id: 'harmonic', name: 'Harmonic', kanji: 'ハーモニクス', group: 'Left hand', part: WHOLE, demo: [5, 7, 9], gap: 1.6, text: 'The left hand touches the middle of the string lightly. It rings like a bell, an octave higher.', turn: 'tap any string.', hand: 'pluck', left: '触', notes: s => [{ s, tech: 'harmonic' }] },
  { id: 'touch', name: 'Touch only', kanji: '触れる', group: 'Left hand', part: WHOLE, demo: [5, 7, 9], gap: 1.1, text: 'The left hand lands in the middle of the string before the right hand plucks. The old note stops, and the touch itself sounds: a soft tap with the octave in it.', turn: 'touch the middle of a string and stay there. Then tap its right end with another finger, or press its key: the harmonic.', hand: 'none' },
  { id: 'push', name: 'Push after', kanji: '後押し', group: 'Left hand', part: WHOLE, demo: [5, 7], gap: 2.6, text: 'The left hand pushes the ringing string down behind its bridge, and the note rises a whole tone.', turn: 'tap a string and keep holding. Let go and it sinks again.', hand: 'pluck', left: '押', may: 'hold', notes: s => [{ s, curve: [[.35, 0], [.41, 1], [.47, 2], [1.5, 2], [1.58, 1], [1.64, 0]] }] },
  { id: 'before', name: 'Push before', kanji: '押し手', group: 'Left hand', part: WHOLE, demo: [5, 7], gap: 2.4, text: 'The string is already pushed down when it is plucked, so the higher note starts at once. Then it sinks.', turn: 'tap any string.', hand: 'pluck', left: '押', notes: s => [{ s, start: 2, curve: [[1, 0], [1.04, -1], [1.08, -2]] }] },
  { id: 'dip', name: 'Quick push', kanji: '突き色', group: 'Left hand', part: WHOLE, demo: [5, 7, 9], gap: 1.5, text: 'A push that lets go at once: the note jumps up for a moment.', turn: 'tap any string.', hand: 'pluck', left: '突', notes: s => [{ s, curve: [[.26, .6], [.29, 1.7], [.33, 1.7], [.37, .6], [.4, 0]] }] },
  { id: 'pull', name: 'Pull', kanji: '引き色', group: 'Left hand', part: WHOLE, demo: [5, 7], gap: 2.2, text: 'The left hand draws the string towards the bridge. It gets slacker, and the note sinks.', turn: 'tap any string.', hand: 'pluck', left: '引', notes: s => [{ s, curve: [[.28, -.4], [.34, -.8], [.4, -1.1], [1.2, -1.1], [1.28, -.5], [1.36, 0]] }] },
  { id: 'sway', name: 'Vibrato', kanji: '揺り色', group: 'Left hand', part: WHOLE, demo: [5, 7], gap: 2.8, text: 'The left hand pushes and lets go about five times a second.', turn: 'tap any string.', hand: 'pluck', left: '揺', notes: s => [{ s, curve: yuri }] },
  { id: 'lefty', name: 'Left-hand pluck', kanji: '左手', group: 'Left hand', part: WHOLE, demo: [1, 3, 5, 3], text: 'The left hand plucks without a pick: a soft, round sound.', turn: 'tap any string.', hand: 'none', left: '左', notes: s => [{ s, opt: FINGER }] },
];
export const MISHAPS = [
  { id: 'bridge', name: 'Bridge falls', kanji: '柱', group: 'Mishaps', part: [.12, 1.12] }, { id: 'tsume', name: 'Pick falls off', kanji: '爪', group: 'Mishaps', part: [-.03, .42, 1.1] }, { id: 'flight', name: 'Pick flies off', kanji: '飛び爪', group: 'Mishaps', part: [-.03, .42, 1.1] }, { id: 'model', name: 'The picks up close', kanji: '箏爪', group: 'Mishaps', part: [0, .5] },
];
// Long runs: what a song shows at 10, 20, 30 and 50 notes in a row, and when a run ends. Blossoms of a song glide past meanwhile, so that one sees whether a storm leaves them easy to see.
export const RUNS = [[10, '10 in a row', '微風'], [20, '20 in a row', '花風'], [30, '30: petal storm', '桜吹雪'], [50, '50: the tempest', '花嵐'], [0, 'A run ends', '凪']].map(([run, name, kanji]) => ({ id: run ? `run${run}` : 'runend', run, name, kanji, group: 'Long runs', part: RIGHT }));
export const SCENES = [...MISHAPS, ...TECHNIQUES, ...RUNS];
// How a hand moves a bridge: v (m/s) is the real speed on the koto. Slower than SHAKE it stands, up to TIP it wobbles, above that it falls over. One that runs into its neighbour faster than RAM knocks it down.
export const SHAKE = .45, TIP = .95, RAM = .4;
// Which bridges a falling one lands on: the next string's when it stands within its height (56 mm), the one after only close to its wide feet.
export const inTheWay = (L, s, dir) => [1, -1, 2, -2].map(d => s + d).filter(k => { const gap = (L[k] - L[s]) * dir; return gap > 0 && gap < (Math.abs(k - s) === 1 ? .066 : .03); });
export { leanAt } from './loose.js'; import { flight } from './mishaps.js';

export function scenes({ st, stage, sound, el, say, strings, tune, show, wake, touch, calm, cheerRun, ring, strike: pl, letAllGo }) {      // ring, pl, letAllGo: a string sounds and is let go as on every other screen
  let gl = createLoose(stage.plain);
  const me = { id: null, slow: 1, tour: false, style: 'square' }, send = m => sound.later(m), right = () => [...st.L], late = () => { const c = sound.ctx; return 1000 * ((c?.outputLatency || c?.baseLatency || 0) + st.lag); };
  let rests = new Map(), due = [], L = [], place = null, hands = [], marks = [], fallen = new Map(), wobble = new Map(), drag = null, pick = null, off = null, look = { yaw: .5, pitch: .5, spin: 0 }, aim = null, T = null;
  const later = (f, sec) => { const id = setTimeout(() => { due = due.filter(d => d !== id); f(); }, sec * 1000); due.push(id); return id; }, clear = () => { due.forEach(clearTimeout); due = []; };
  // ---- the panel ----
  const box = el('div'), title = el('h2'), about = el('p'), list = el('div'), row = el('div'), choose = el('select'), B = {}; box.className = 'scenes'; list.className = 'list'; row.className = 'go'; about.className = 'lead'; choose.setAttribute('aria-label', 'Scene'); box.hidden = true;
  for (const g of ['Mishaps', 'Right hand', 'Left hand', 'Long runs']) { const d = el('div'), o = el('optgroup'); d.setAttribute('role', 'group'); d.setAttribute('aria-label', g); o.label = g; d.append(el('span', g)); for (const s of SCENES.filter(s => s.group === g)) { const b = el('button', s.name); b.type = 'button'; b.onclick = () => { me.tour = false; open(s.id); }; B[s.id] = b; d.append(b); o.append(new Option(`${s.name} ${s.kanji}`, s.id)); } list.append(d); choose.append(o); }
  choose.onchange = () => { me.tour = false; open(choose.value); }; { const d = el('div'); d.className = 'what'; d.append(title, about); box.append(list, choose, d, row); }; stage.root.append(box);
  const button = (name, f, on) => { const b = el('button', name); b.type = 'button'; if (on !== undefined) b.setAttribute('aria-pressed', on); b.onclick = () => f(b); row.append(b); return b; };
  function buttons() {
    row.replaceChildren(); const go = button('Show me', () => { me.tour = false; open(me.id); }); go.className = 'main';
    if (me.id === 'bridge') button('All fall', () => { halt(); for (let s = 0; s < NS; s++) later(() => fall(12 - s, -1, .6), .12 * s); }); if (me.id === 'bridge') button('All up', () => { halt(); [...fallen.keys()].forEach(rise); });
    if (me.id === 'tsume') { button('Drop', () => { halt(); if (pick.at === 'hand') let_go(); else back(() => let_go()); }); button('Put on', () => { halt(); back(); }); }
    if (me.id === 'model') for (const [k, n] of [['square', 'Ikuta 角爪'], ['round', 'Yamada 丸爪']]) button(n, () => { me.style = k; buttons(); wake(); }, me.style === k);
    if (me.id === 'bridge' || me.id === 'tsume') button('Slow', b => { me.slow = me.slow > 1 ? 1 : 6; b.setAttribute('aria-pressed', me.slow > 1); }, me.slow > 1);
    button(me.tour ? 'Stop' : 'Play all', () => { me.tour = !me.tour; if (me.tour) open(me.id); else { halt(); buttons(); } }, me.tour);
  }
  const your = t => say(`Your turn: ${t}`), halt = () => { clear(); if (me.tour) { me.tour = false; buttons(); } };
  const ended = turn => { if (me.tour) { const i = SCENES.findIndex(s => s.id === me.id); later(() => { if (i + 1 < SCENES.length) open(SCENES[i + 1].id); else { me.tour = false; open(SCENES[0].id, false); } }, .9); } else your(turn); };

  // ---- opening and closing ----
  function reset() { clear(); me.song = null; stage.heat = 1; letAllGo(); marks = []; led(0); send({ type: 'silence' }); for (const s of fallen.keys()) send({ type: 'stand', s, L: st.L[s] }); fallen.clear(); wobble.clear(); hidden.gone.clear(); hidden.down.clear(); hands = []; off?.stop(); off = swipe = null; rests.clear(); drag = pick = aim = null; tune(strings); L = right(); place = sharing(L, right()); }
  function open(id, play = true) {
    const was = me.id; T = SCENES.find(s => s.id === id) ?? SCENES[0]; id = me.id = T.id; reset(); stage.part = T.part; box.classList.toggle('slim', T.group === 'Long runs'); if (was === null || !['part', 'play'].includes(stage.name)) { box.hidden = false; show(); } say('');
    for (const k in B) B[k].setAttribute('aria-pressed', k === id); choose.value = id; title.replaceChildren(T.name, ' ', Object.assign(el('small', T.kanji), { lang: 'ja' })); about.textContent = T.text ?? TEXT[id]; buttons(); me.may = T.may ?? ''; clear_(was === null || calm());
    if (id === 'tsume') pick = { at: 'hand', t: 0 }; if (id === 'model') { look = { yaw: .45, pitch: .75, spin: calm() ? 0 : .5 }; } wake(); if (play) later(() => DEMO[id] ? DEMO[id]() : demo(), .5); else ended(T.turn ?? TURN[id]);
  }
  const clear_ = jump => { stage.clear = box.offsetTop + box.offsetHeight; stage.show(T?.group === 'Long runs' ? 'play' : 'part', jump); /* long runs are seen as in a song */ }; me.fit = () => { if (me.id !== null) clear_(true); };
  me.open = open; me.close = () => { if (me.id === null) return; reset(); me.id = null; me.tour = false; box.hidden = true; stage.lengths([...st.L]); };

  // ---- long runs ---- the song plays itself; the wind, the number and the light come from the same code as in a song
  function runs(n) {
    const c = chart(SONGS.find(s => s.id === 'mushi'), 'normal', false, false, false, false, false, false), from = 15.5 /* its busiest part */, t0 = performance.now() + late(); let i = c.blossoms.findIndex(b => b.t > from); c.blossoms.splice(0, i); i = 0; tune(c.tuning.strings); L = right(); place = sharing(L, right());
    me.song = { c, V: LEVELS.normal, bloom: 0, get t() { const t = from + (performance.now() - t0) / 1000; for (; c.blossoms[i]?.t <= t; i++) { const b = c.blossoms[i]; b.state = 'perfect'; stage.down[b.lane] = performance.now(); for (const q of b.notes) pl(q.s, .6); stage.burst(b.lane, 'perfect', ''); } return t; } };
    const at = n || 30; say(TEXT[T.id]); const times = Math.min(4, 1 + Math.floor(at / 10)), end = turn => later(() => ended(turn), n >= 30 ? 8 : 6); later(() => { stage.heat = times; cheerRun(at, times, n === 50 || !n ? times : times - 1); }, .6); if (!n) later(() => { stage.heat = 1; stage.burst(6, 'missed'); }, 3); end(n >= 30 ? 'watch the blossoms: are they still easy to see? While the run lasts the storm comes back every 9 seconds.' : '“Show me” plays it again.'); wake();
  }

  // ---- techniques ----
  const pitch = s => strings[s], partner = s => { for (const d of [-12, 12, -7, 7, -5, 5]) { const q = strings.findIndex((m, i) => i !== s && m === pitch(s) + d); if (q >= 0) return q; } return Math.max(0, s - 5); };
  const full = n => ({ t: 0, vel: .7, start: 0, curve: [], tech: 'plain', next: Infinity, ...n, play: { gain: n.gain ?? 1, opt: n.opt } });
  function perform(s, vel = .7, lead = 0) {
    const t0 = performance.now() + 1000 * lead + late(), many = T.id === 'two' ? [{ s }, { s: partner(s) }] : T.id === 'slide' ? Array.from({ length: NS }, (_, i) => ({ s: s ? 12 - i : i, t: i * .085, gain: .62 + .03 * Math.abs(i - 6) })) : T.notes?.(s) ?? [{ s }];
    const ev = T.hand === 'roll' ? roll({ s, t: 0, len: T.len, vel }).flatMap(n => noteEvents(n, t => t + lead, 0)) : T.hand === 'rub' ? noteEvents({ tech: 'rub', s, t: 0, v: 1 }, t => t + lead, 0) : many.flatMap(n => noteEvents(full({ vel, ...n }), t => t + lead, 0));
    send({ type: 'add', notes: ev }); const shake = (q, t) => later(() => { stage.shake[q] = performance.now(); wake(); }, lead + t); many.forEach(n => shake(n.s, n.t ?? 0));
    hands = hands.filter(h => h.kind === 'follow'); if (T.hand === 'two') hands.push({ kind: 'pluck', s, t0 }, { kind: 'pull', s: partner(s), t0 }); else if (T.hand !== 'none') hands.push({ kind: T.hand, s, t0 });
    if (T.left && !(me.may === 'hold' && !lead)) marks = [{ s, t0, glyph: T.left, curve: T.notes(s)[0].curve ?? [], start: T.notes(s)[0].start ?? 0, kind: T.id }]; wake();
  }
  // the left hand lands on string s and rests there until its finger (id) goes up; plucked meanwhile, the string gives the harmonic
  function land(s, id = 'demo') { send({ type: 'land', s, speed: 1 }); rests.set(s, { id, t0: performance.now() + late(), up: 0 }); ring(s); }
  function lift(id) { for (const [s, r] of rests) if (r.id === id && !r.up) { r.up = performance.now(); send({ type: 'lift', s }); wake(); } }
  function chime(s) { const r = rests.get(s), still = r && !r.up; hands = [{ kind: 'pluck', s, t0: performance.now() + late() }]; pl(s, .75, still ? { touch: .5 } : {}); if (still) { r.up = performance.now() + 90; say('The harmonic. The left hand leaves as soon as it sings.'); } }
  function demo() { T.demo.forEach((s, i) => later(() => perform(s, .7, .16), i * (T.gap ?? .62))); later(() => ended(T.turn), T.demo.length * (T.gap ?? .62) + .5); }
  me.strum = (s, vel) => { if (me.id === 'tsume') { pl(s, .7, pick.at === 'hand' ? {} : THUMB); return true; } if (T.group === 'Long runs' || ['bridge', 'flight', 'model'].includes(me.id)) { pl(s, .6, off ? THUMB : {}); return true; } halt(); if (T.id === 'touch') { chime(s); return true; } if (T.once) { hands = [{ kind: 'pluck', s, t0: performance.now() + late() }]; return false; } if (T.may) { if (T.hand === 'pluck') { hands = [{ kind: 'pluck', s, t0: performance.now() + late() }]; marks = []; } return false; } perform(s, vel); return true; };

  // ---- a bridge that falls over ----
  const bridges = () => { stage.lengths([...L]); wake(); }, tell = (s, was) => { if (L[s] !== was) send({ type: 'move', s, L: L[s] }); };
  function fall(s, dir, vel) { if (fallen.has(s)) return; wobble.delete(s); const wait = late(), T0 = performance.now() + wait; fallen.set(s, { dir, t0: T0, up: 0 }); later(() => { if (fallen.has(s)) for (const k of inTheWay(L, s, dir)) fall(k, dir, .85 * vel); }, .03 * me.slow); hidden.gone.add(s); send({ type: 'add', notes: [{ type: 'fall', s, vel, t: Math.max(0, .04 * me.slow - .02) }] }); later(() => { if (!fallen.has(s)) return; hidden.down.add(s); bridges(); ring(s); stage.burst(s, 'missed', ['Boom!', 'Gotón!', 'Clonk!'][s % 3], GEOM.headX + L[s]); }, (.04 * me.slow) + wait / 1000); bridges(); }
  function rise(s) { const f = fallen.get(s); if (!f || f.up) return; f.up = performance.now(); hidden.down.delete(s); send({ type: 'stand', s, L: L[s] }); bridges(); later(() => { fallen.delete(s); hidden.gone.delete(s); bridges(); pl(s, .5); }, .3); }
  function slide(s, x, v, dir) {      // v: how fast the hand goes; true when the bridge has fallen
    const before = [...L]; place(s, x); const hit = L.map((l, j) => j !== s && l !== before[j] && !fallen.has(j) ? j : -1).filter(j => j >= 0); L.forEach((_, j) => tell(j, before[j])); for (const j of hit) if (v > RAM) fall(j, dir, Math.min(1, v / 1.6)); if (v > TIP) { fall(s, dir, Math.min(1, v / 2)); return true; }      // it falls the way it was pushed
    const w = Math.max(0, (v - SHAKE) / (TIP - SHAKE)); if (w) { wobble.set(s, { w, t: performance.now() }); hidden.gone.add(s); } bridges(); return false;
  }
  function glide(s, to, sec, then) { const from = L[s], t0 = performance.now(), step = () => { const u = Math.min(1, (performance.now() - t0) / 1000 / sec), x = from + (to - from) * ease(u), v = Math.abs(to - from) * 6 * u * (1 - u) / sec; if (slide(s, x, v, Math.sign(to - from)) || u >= 1) then?.(); else later(step, .016); }; step(); }
  const DEMO = { ...Object.fromEntries(RUNS.map(r => [r.id, () => runs(r.run)])),
    bridge() { const s = 6, home = st.L[s]; say('Slowly: the note glides.'); pl(s); later(() => glide(s, home + .06, 1.1, () => { pl(s); later(() => { say('Faster: it wobbles.'); pl(s); glide(s, home - .015, .16, () => later(() => { say('Too fast!'); glide(s, home + .11, .14, () => { later(() => say('Without its bridge the string is long and slack, so it sounds very low.'), .5); later(() => pl(s), 2.2); later(() => { say('Flicked up again.'); [...fallen.keys()].forEach(rise); }, 4); later(() => { if (L[s] !== home) glide(s, home, .8, () => { pl(s); later(() => ended(TURN.bridge), 1); }); }, 4.9); }); }, .7)); }, .9); }), .5); },
    tsume() { let_go(() => { const tune_ = [7, 8, 9, 7]; say(pick.drop.end === 'off the koto' ? 'It fell off the koto. Now only the bare thumb is left.' : `It lies ${pick.drop.end}. Now only the bare thumb is left.`); tune_.forEach((s, i) => later(() => pl(s, .7, THUMB), .9 + i * .45)); later(() => back(() => { say('With the pick again.'); tune_.forEach((s, i) => later(() => pl(s, .7), .3 + i * .45)); later(() => ended(TURN.tsume), 2.6); }), 3.2); }); },
    // the end of Sakura's slide: the hand goes on, and the pick comes off halfway, as in the game
    flight() { const gap = .085, notes = Array.from({ length: NS }, (_, i) => ({ s: i, t: i * gap, gain: .62 + .03 * Math.abs(i - 6) })); send({ type: 'add', notes: notes.flatMap(n => noteEvents(full(n), t => t, 0)) }); notes.forEach(n => later(() => ring(n.s), n.t)); later(() => fly(6), 6 * gap); wake(); },
    touch() { T.demo.forEach((s, i) => { later(() => land(s), i * T.gap); later(() => lift('demo'), i * T.gap + .8); }); later(() => { say('Now with the right hand.'); land(7); }, 3.6); later(() => chime(7), 4.5); later(() => ended(T.turn), 6.6); },
    model() { later(() => ended(TURN.model), me.tour ? 4 : .1); },
  }, TURN = { flight: 'slide across the strings. Halfway over, the pick flies off your finger. While it lies there, a tap brings it back.', bridge: 'slide any bridge. Slowly, then fast. Tap a fallen one to stand it up.', tsume: 'tap the strings to drop the pick there. Then play, and tap the pick to put it on again.', model: 'drag to turn them.' }, TEXT = { run10: 'A light gust, and from now on a few petals drift along.', run20: 'A fuller gust with a whirl in it.', run30: 'A dense storm blows over, and comes back every 9 seconds while the run lasts.', run50: 'The whole picture full of petals, once. Also at 75, 100 and so on.', runend: 'After a miss the wind drops, and what still flies sinks and fades.', flight: 'The reward for a song on “Every note” with 85% or more in bloom. When the song ends with a slide, the pick comes off halfway.', bridge: 'Moved too fast or rammed into its neighbour, a bridge tips over with a boom, and knocks over those it lands on.', tsume: 'A pick of 3 grams drops on the strings. Every fall is calculated anew, with all the strings it touches.', model: 'Koto players wear three picks, on thumb, index and middle finger. Sizes are estimated.' };

  // ---- the pick that falls off ----
  // ---- the pick that flies off in the middle of a slide ---- the demo's, or the player's own, once it has crossed seven strings. As in the game the pick is not shown before it flies
  let swipe = null; const fly = (s, from = null) => { off = flight({ stage: { L: [...L] }, sound, say, calm: calm(), touch, seen: () => true, ring, late, view: () => gl, s, from, done() { off = null; wake(); later(() => ended(TURN.flight), .3); } }); wake(); }, carry = (x, y) => { const { s } = stage.stringAt(x, y), along = Math.max(GEOM.headX + .01, stage.alongAt(x)), rows = stage.rows(along), q = onString(s, L[s], along), gap = (rows[12] - rows[0]) / 12; hands = [{ kind: 'follow', x: along, y: q[1] + Math.max(-.02, Math.min(.02, (y - rows[s]) / gap * GEOM.stringPitch)), z: q[2] + .0005, t0: performance.now() }]; wake(); return s; };
  const hover = ms => { const c = onString(6, L[6], .145), b = calm() ? 0 : Math.sin(ms / 700); return { p: [.145, c[1] + .02, c[2] + .05 + .003 * b], R: hold('thumb', 1, .5 + .08 * b).R }; };
  function let_go(then, x = .12 + .05 * Math.random(), y = .12 * (Math.random() - .5)) {
    const drop = dropTsume({ x: Math.min(.25, Math.max(.06, x)), y, lengths: L }), wait = late(), t0 = performance.now() + 180 + wait; pick = { at: 'falls', drop, t0, from: hover(performance.now()) }; say(''); send({ type: 'add', notes: drop.hits.map(([t, s, v, x]) => ({ type: 'hit', s, speed: Math.min(1.5, v), opt: { at: Math.max(.012, x - GEOM.headX) }, t: .18 + t * me.slow })) }); for (const [t, s] of drop.hits) if (s < NS) later(() => ring(s), .18 + t * me.slow + wait / 1000);
    later(() => { if (pick?.drop !== drop) return; pick.at = 'lies'; wake(); (then ?? (() => say(`${drop.end === 'off the koto' ? 'It fell off the koto. Press “Put on”' : `It lies ${drop.end}. Tap it to put it on again`}. Until then you play with the bare thumb.`)))(); }, .2 + drop.t * me.slow + wait / 1000); wake();
  }
  function back(then) { if (!pick || pick.at === 'hand') return then?.(); const from = poseNow(performance.now()); pick = { at: 'back', t0: performance.now(), from }; later(() => { pick = { at: 'hand' }; wake(); then ? then() : say('The pick is on again. Tap the strings to drop it.'); }, .4); wake(); }
  const between = (a, b, u) => { const v = ear.map(i => a.p[i] + (b.p[i] - a.p[i]) * u), X = unit(ear.map(i => a.R[0][i] * (1 - u) + b.R[0][i] * u + 1e-6)), Y0 = ear.map(i => a.R[1][i] * (1 - u) + b.R[1][i] * u), Z = unit(cross(X, unit(Y0))); return { p: v, R: [X, cross(Z, X), Z] }; };
  function poseNow(ms) { if (pick.at === 'hand') return hover(ms); if (pick.at === 'back') { const u = ease((ms - pick.t0) / 400), q = between(pick.from, hover(ms), u); q.p[2] += .03 * Math.sin(Math.PI * u); return q; } const t = (ms - pick.t0) / 1000 / me.slow, a = poseAt(pick.drop, Math.max(0, t)); return t < 0 ? between(pick.from, a, ease(1 + (ms - pick.t0) / 180)) : a; }

  // ---- where the pick of a playing hand is ---- way: 1 = the thumb pushes away from the player, -1 = a finger pulls towards the player. tip: the corner that touches the string
  function hold(finger, way, lean, tip = [0, 0, 0]) { const P = PICKS[finger], Z = unit([.12, -way, .25 * way * lean]), up = unit([-.42, way > 0 ? lean : .25, .85]), k = up.reduce((s, v, i) => s + v * Z[i], 0), X0 = unit(up.map((v, i) => v - k * Z[i])), Y0 = cross(Z, X0), c = Math.cos(.42), s = Math.sin(.42), X = ear.map(i => X0[i] * c + Y0[i] * s), Y = cross(Z, X); return { R: [X, Y, Z], p: ear.map(i => tip[i] + X[i] * P.L / 2 - Y[i] * P.W / 2 * .86) }; }
  const fit = v => Math.exp(-v * v);
  function handAt(h, ms) {
    const a = (ms - h.t0) / 1000, x = GEOM.headX + PLACE, at = (s, dx = 0) => onString(Math.max(0, Math.min(12, s)), L[Math.max(0, Math.min(12, Math.round(s)))], x + dx), over = s => { const i = Math.floor(Math.min(11.999, Math.max(0, s))), f = s - i, p = at(i), q = at(i + 1); return ear.map(k => p[k] + (q[k] - p[k]) * f); }; let way = 1, finger = 'thumb', c = over(h.s ?? 0), y = 0, z = 0, gone = .9;
    if (h.kind === 'follow') { c = [h.x, h.y, h.z]; gone = 1e9; }
    else if (h.kind === 'slide') { const u = a / (12 * .085); c = over(h.s ? 12 - 12 * u : 12 * u); way = h.s ? 1 : -1; finger = h.s ? 'thumb' : 'middle'; z = .0015 + (u < 0 || u > 1 ? .012 * Math.min(1, Math.abs(u < 0 ? u : u - 1) * 6) : 0); gone = 1.5; }
    else if (h.kind === 'roll') { gone = T.len + .4; const on = a > -.03 && a < T.len; y = on ? .0035 * Math.sin(Math.PI * a / .085) : 0; z = on ? 0 : .008 * ease(Math.abs(a < 0 ? a : a - T.len) / .12); }
    else if (h.kind === 'rub') { const u = ease(a / .09); c = onString(h.s, L[h.s], GEOM.headX + .03 + .12 * u); z = a < 0 ? .01 * Math.min(1, -a / .1) : a > .1 ? .014 * ease((a - .1) / .2) : .0005; }
    else { way = h.kind === 'pull' || h.kind === 'rake' ? -1 : 1; finger = way < 0 ? 'middle' : 'thumb'; const far = h.kind === 'rake' ? .0175 : 0, hit = .03 + (far ? .045 : 0), one = (a, way) => { const m = a < 0 ? .007 * Math.min(1, -a / .12) : -.008 * ease(a / .07); return [way * m, a < 0 ? .007 * ease((-a - .03) / .09) : .012 * ease((a - .05) / .22)]; }; if (h.kind === 'back') { gone = 1.2; if (a > .16) { [y, z] = one(a - .32, -1); } else [y, z] = one(a, 1); z *= .6; } else { [y, z] = one(far && a > 0 ? Math.max(0, a - .05) : a, way); if (far) y += far * ease(Math.max(0, a) / .05); } }
    if (a > gone || a < -.3) return null; return { finger, gone: a > gone - .12 ? (gone - a) / .12 : 1, ...hold(finger, way, .55, [c[0], c[1] + y, c[2] + z]) };
  }

  // ---- the fingers of the player ---- true: dealt with here; otherwise the game goes on as in free play
  const reach = touch ? 50 : 38, near = (x, y, p) => { const [a, b] = stage.project(p); return Math.hypot(a - x, b - y); };
  me.finger = (what, id, x, y, ms) => {
    if (me.id === 'model') { if (what === 'down') aim = { id, x, y }; else if (what === 'move' && aim?.id === id) { look.yaw += (x - aim.x) * .009; look.pitch = Math.max(-1.5, Math.min(1.5, look.pitch + (y - aim.y) * .009)); aim.x = x; aim.y = y; look.spin = 0; wake(); } else if (what === 'up') aim = null; return true; }
    if (me.id === 'bridge') {
      if (what === 'down') { halt(); let best = null; for (let s = 0; s < NS; s++) { const f = fallen.get(s), p = f ? [GEOM.headX + L[s] + f.dir * .03, stringAcross(s), onString(s, L[s], GEOM.headX + L[s])[2] - .01] : [GEOM.headX + L[s], ...onString(s, L[s], GEOM.headX + L[s]).slice(1)], d = near(x, y, p); if (d < reach && (!best || d < best.d)) best = { s, d, f }; } if (!best) return false; if (best.f) { rise(best.s); return true; } drag = { id, s: best.s, off: stage.alongAt(x) - L[best.s], x, t: ms, v: 0 }; pl(best.s, .5); return true; }
      if (!drag || drag.id !== id) return fingersAway(what); if (what === 'up') { drag = null; return true; } const dt = Math.max(.004, (ms - drag.t) / 1000), along = stage.alongAt(x), v = Math.abs(along - stage.alongAt(drag.x)) / dt; if (x === drag.x) return true; drag.v += (v - drag.v) * (1 - Math.exp(-dt / .025)); const dir = Math.sign(along - stage.alongAt(drag.x)); Object.assign(drag, { x, t: ms }); if (slide(drag.s, along - drag.off, drag.v, dir)) { drag = null; say('Too fast! Tap the bridge to stand it up.'); } else if (drag.v > SHAKE) say('Careful, it wobbles.'); return true;
    }
    if (me.id === 'flight') {
      if (what === 'up') { if (swipe?.id === id) swipe = null; return false; } if (off) { if (what !== 'down') return false; off.tap(); return true; }
      if (what === 'down') { halt(); say(''); swipe = { id, seen: new Set() }; } if (swipe?.id !== id) return false; const s = carry(x, y), at = hands[0]; hands = []; swipe.seen.add(s); if (swipe.seen.size >= 7) { const { x: a, y: b, z: c } = at; swipe = null; later(() => fly(s, [a, b, c + .01]), 0); } return false;
    }
    if (me.id === 'tsume' && what === 'down') { halt(); if (pick.at === 'lies' && near(x, y, poseNow(performance.now()).p) < reach) { back(); return true; } if (pick.at === 'hand') { const { s } = stage.stringAt(x, y); let_go(null, stage.alongAt(x), stringAcross(s)); return true; } return pick.at !== 'lies'; }
    if (T?.id === 'touch') { if (what === 'up') lift(id); if (what !== 'down') return true; halt(); const { s } = stage.stringAt(x, y); if (stage.alongAt(x) > GEOM.headX + PLACE / 2 + L[s] / 4) land(s, id); else chime(s); return true; }
    if (T?.may === 'zig' || T?.may === 'rub') { if (what === 'up') hands = []; else { halt(); carry(x, y); } } return false;
  };
  const fingersAway = () => false;
  me.perform = perform; me.allows = k => me.id !== null && (me.may ?? '').includes(k);
  me.across = () => !!T && T.id !== 'model';

  // A technique of the left hand that the koto shows by itself bends its string like the player's own hand: with the light and the sign of songs and free play (left-show.js). since: when each string was bent, up (1) or down (-1)
  const BENDING = ['push', 'before', 'dip', 'pull'], since = new Map(), at = (m, a) => { const i = m.curve.findLastIndex(q => q[0] <= a); return m.start + (i < 0 ? 0 : m.curve[i][1]); };
  function led(ms) {
    const now = new Map(); for (const m of marks) { const a = (ms - m.t0) / 1000; if (a < (m.start ? -.1 : 0) || a > (m.curve.at(-1)?.[0] ?? 1) + .1) continue; if (m.kind === 'sway') { if (a >= m.curve[0][0]) now.set(m.s, 'sway'); } else if (BENDING.includes(m.kind)) { const v = at(m, a); if (Math.abs(v) > .15) now.set(m.s, Math.sign(v)); } }
    for (const s of since.keys()) if (!now.has(s)) { since.delete(s); stage.push[s] = stage.sway[s] = 0; } for (const [s, way] of now) if (since.get(s) !== way) { since.set(s, way); if (way === 'sway') stage.sway[s] = ms; else stage.push[s] = way * ms; }
  }

  // ---- one picture ----
  const orbit = () => { const d = .30, e = [0, -d, 0], f = 1 / Math.tan(.2), N = .05, R = 3, A = stage.W / stage.H; return { e, m: [f / A, 0, 0, 0, 0, 0, R / (R - N), 1, 0, f, 0, 0, 0, 0, -N * R / (R - N) + d * R / (R - N), d] }; };
  function model(o, A, ms) {
    look.yaw += look.spin * .016; o.fillStyle = 'rgba(38,14,48,.62)'; o.fillRect(0, 0, A.W, A.H); const C = Math.cos, S = Math.sin, { yaw: a, pitch: b } = look, spin = v => { const x = v[0] * C(a) - v[1] * S(a), y = v[0] * S(a) + v[1] * C(a), z = v[2]; return [x, y * C(b) - z * S(b), y * S(b) + z * C(b)]; }, wide = Math.min(.044, .036 * A.W / A.H), low = A.H < 520 ? -.012 : -.016;
    const things = ['thumb', 'index', 'middle'].map((f, i) => { const R = [[0, 0, 1], [1, 0, 0], [0, 1, 0]].map(spin), m = [0, 0, -.004 * 1]; return { shape: `tsume ${f} ${me.style}`, R, p: [(i - 1) * wide, 0, low + m[2] * 0] }; });
    gl.paint(o, { things, cam: orbit(), w: A.W, h: A.H, ratio: A.D, bare: true }); o.fillStyle = '#fff7ee'; o.textAlign = 'center'; o.textBaseline = 'middle'; o.font = '600 17px ui-rounded, "Hiragino Maru Gothic ProN", system-ui, sans-serif'; const k = A.H / 2 / Math.tan(.2) / .30; ['Thumb 親指', 'Index 人差し指', 'Middle 中指'].forEach((t, i) => o.fillText(t, A.W / 2 + (i - 1) * wide * k, A.H / 2 - (low - .028) * k));
  }
  me.draw = (o, A, ms) => {
    if (gl.lost) gl = createLoose(stage.plain); if (me.id === 'model') return model(o, A, ms); const things = [];
    for (const [s, w] of wobble) { const a = (ms - w.t) / 1000, k = Math.min(1, w.w) * Math.exp(-a * 7); if (k < .03) { wobble.delete(s); hidden.gone.delete(s); bridges(); } else things.push({ s, shape: `ji ${JI.kindOf[s]}`, ...jiPose(s, L[s], .3 * k * Math.abs(Math.sin(ms * .035)), Math.sin(ms * .035) < 0 ? -1 : 1) }); }
    for (const [s, f] of fallen) things.push({ s, shape: `ji ${JI.kindOf[s]}`, lit: f.up ? 0 : .12 + .12 * Math.sin(ms / 250), ...jiPose(s, L[s], f.up ? Math.PI / 2 * (1 - ease((ms - f.up) / 260)) : leanAt((ms - f.t0) / 1000, me.slow), f.dir) });
    if (pick) { const { p, R } = poseNow(ms); if (p[2] > -.11) things.push({ shape: `tsume thumb ${me.style}`, p, R, lit: pick.at === 'lies' ? .12 + .12 * Math.sin(ms / 250) : 0 }); }
    off?.draw(o, A, ms); for (const h of hands) { if (h.kind === 'skin') continue; const q = handAt(h, ms); if (q) things.push({ shape: `tsume ${q.finger} ${me.style}`, p: q.p, R: q.R }); } if (things.length) gl.paint(o, { things, cam: A.camera(A.W, A.H), w: A.W, h: A.H, ratio: A.D, lengths: L });
    // the left hand, or a bare finger, as a round sign on the string
    const sign = (s, x, glyph, deep, fade = 1) => { const [u, v] = A.at(s, x), r = Math.max(13, A.look.s * GEOM.stringPitch * .75); o.globalAlpha = fade; o.lineWidth = 3; o.strokeStyle = '#7d1630'; o.fillStyle = '#ffd45e'; o.beginPath(); o.arc(u, v - r * .9 * (1 - deep), r, 0, 7); o.fill(); o.stroke(); o.fillStyle = '#4a1020'; o.textAlign = 'center'; o.textBaseline = 'middle'; o.font = `700 ${Math.round(r * 1.1)}px ui-rounded, "Hiragino Maru Gothic ProN", system-ui, sans-serif`; o.fillText(glyph, u, v - r * .9 * (1 - deep) + 1); o.globalAlpha = 1; };
    for (const h of hands) if (h.kind === 'skin') { const a = (ms - h.t0) / 1000; if (a > -.15 && a < .8) sign(h.s, GEOM.headX + PLACE, '指', a < 0 ? 1 + a / .15 : 1 - ease(a / .2), Math.min(1, (.8 - a) * 5)); }
    for (const [s, r] of rests) { const a = (ms - r.t0) / 1000, b = r.up ? (ms - r.up) / 250 : 0; if (b > 1) { rests.delete(s); continue; } sign(s, GEOM.headX + L[s] / 2, '触', (a < 0 ? 0 : ease(a / .04)) * (1 - ease(b)), b > 0 ? 1 - b : 1); }
    led(ms);
    for (const m of marks) { if (m.kind !== 'harmonic' && m.kind !== 'lefty') continue; const a = (ms - m.t0) / 1000, harmonic = m.kind === 'harmonic', long = harmonic ? .5 : .6; if (a > long || a < -.4) continue; const fade = Math.min(1, (long - a) * 6, (a + .4) * 8); sign(m.s, GEOM.headX + (harmonic ? L[m.s] / 2 : FINGER.pluckPos), m.glyph, harmonic ? (a < .06 ? 1 : 1 - ease((a - .06) / .2)) : a < 0 ? 1 : 1 - ease(a / .2), fade); }
  };
  me.seen = { get ways() { return [...fallen].map(([s, f]) => [s, f.dir]); }, get fallen() { return [...fallen.keys()]; }, get pick() { return pick; }, get L() { return [...L]; }, glide, fall, rise, let_go, back, get hands() { return hands; } };
  return me;
}

// Strings that break. In the hundredth song a player starts, one string of their koto breaks, at some moment while they play. From then on it happens now and then, with at least ten songs in between. A new one costs petals.
// Until then the string is missing: no string and no bridge in the picture, and no sound. In songs its blossoms keep coming, but a tap on one is a miss (take in game-core.js). Only one string is missing at a time, and only such that every song can still be passed, so nobody gets stuck.
// Nothing is said during the song. A window of its own tells about it when the player comes to the menu next, or presses Start; after that the new string waits in the store.
// Whole kotos: a friend's challenge, the phrase of the day, lessons, the koto school, songs being written, and "Play together". The setting for mishaps turns it off, also for a string that is already missing.
// Loaded late: when a string is missing, or from the hundredth song on. The words are here too, because most players will not need them for a long time.
import { GEOM } from './koto-model.js'; import { JI } from './ji.js'; import { createLoose, jiPose, leanAt } from './loose.js'; import { loose as hidden, onString, woodTop } from './body-view.js'; import { RING } from './strings.js'; import { noteEvents } from './note-events.js'; import { bought, purse } from './progress.js'; import { t as tr, num } from './texts.js';
// FIRST: the song in which the first string breaks. SAFE: how many songs after a break, or after a new string, are safe. CHANCE: for each song after those. So a string lasts about 30 songs on average.
export const FIRST = 100, SAFE = 10, CHANCE = .05, PRICE = 2, KEY = 'game-string';
// Only strings that no song hangs on: without any of these about three quarters of the blossoms of every song can still be caught, or more, and half is enough to pass (snap.test.mjs). Without string 8, only a quarter of Kagome Kagome on Easy would be left.
export const CAN = [0, 3, 4, 5, 10, 11, 12];
// What is kept: how many songs had been started when a string last broke or was replaced, the string that is missing now, and whether the player has yet to be told: '', '100:3:new', '100:3' or '104'.
export const read = kept => { const [n, s, x] = String(kept ?? '').split(':'); return { since: /^\d+$/.test(n) ? +n : null, s: CAN.includes(+s) && s !== '' ? +s : null, untold: x === 'new' }; };
// Does a string break in the song that has just been started, the played-th?
export const breaks = (kept, played, rnd = Math.random) => { const { since, s } = read(kept); return s === null && (since === null ? played >= FIRST : played - since > SAFE && rnd() < CHANCE); };
// Which string, and when: as it is plucked, somewhere between the first fifth and the last.
export function moment(c, rnd = Math.random) {
  const any = l => l[Math.floor(rnd() * l.length)], b = any(c.blossoms.filter(b => CAN.includes(b.lane) && b.t > .2 * c.seconds && b.t < .8 * c.seconds)); return b ? { s: b.lane, t: b.t, b } : { s: any(CAN), t: (.2 + .6 * rnd()) * c.seconds };
}
// The missing string is silent, whoever plays on it: the player, or the koto in a song.
const SOUNDS = new Set(['pluck', 'rub', 'hit', 'land']); export const audible = (m, s) => s === null || m.s !== s || !SOUNDS.has(m.type);
// Pays for a string. Unlike everything else in the store it can be bought again, so its price adds up. The new text to keep, or null when the petals are not enough.
export const paid = (kept, earned) => { const own = bought(kept); return purse(earned, own) < PRICE ? null : Object.entries({ ...own, string: (own.string ?? 0) + PRICE }).map(([k, p]) => `${k}:${p}`).join(','); };

export const WORDS = {
  en: { snap: 'Snap!', title: 'String {n} broke', wow: 'You have played {songs} songs. Congratulations! So much playing wears the strings out, and over time they break, on every koto.', gone: 'String {n} is missing.', until: 'You can’t play sounds on that string until it’s been replaced.', name: 'A new string', later: 'Later' },
  de: { snap: 'Zack!', title: 'Saite {n} ist gerissen', wow: 'Du hast schon {songs} Lieder gespielt. Glückwunsch! So viel Spielen nutzt die Saiten ab, und mit der Zeit reißen sie, bei jeder Koto.', gone: 'Saite {n} fehlt.', until: 'Auf dieser Saite kannst du nicht spielen, bis sie ersetzt ist.', name: 'Eine neue Saite', later: 'Später' },
  es: { snap: '¡Zas!', title: 'Se ha roto la cuerda {n}', wow: 'Ya has tocado {songs} canciones. ¡Enhorabuena! Tocar tanto desgasta las cuerdas, y con el tiempo se rompen, en todos los kotos.', gone: 'Falta la cuerda {n}.', until: 'No puedes tocar sonidos en esa cuerda hasta que la cambies.', name: 'Una cuerda nueva', later: 'Más tarde' },
  fr: { snap: 'Clac !', title: 'La corde {n} a cassé', wow: 'Tu as déjà joué {songs} morceaux. Bravo ! Jouer autant use les cordes, et avec le temps elles cassent, sur tous les kotos.', gone: 'Il manque la corde {n}.', until: 'Tu ne peux pas jouer de sons sur cette corde tant qu’elle n’est pas remplacée.', name: 'Une corde neuve', later: 'Plus tard' },
  hu: { snap: 'Patt!', title: 'Elszakadt egy húr: {n}', wow: 'Már {songs} dalt játszottál. Gratulálunk! A sok játéktól elkopnak a húrok, és idővel elszakadnak, minden kotón.', gone: 'Hiányzik egy húr: {n}.', until: 'Azon a húron nem tudsz játszani, amíg ki nem cseréled.', name: 'Új húr', later: 'Később' },
  ja: { snap: 'プツン！', title: '{n}番の弦が切れました', wow: 'もう{songs}曲も弾きました。おめでとうございます！たくさん弾くと弦はすり減り、いつかは切れます。どの箏も同じです。', gone: '{n}番の弦がありません。', until: '張りかえるまで、その弦の音は弾けません。', name: '新しい弦', later: 'あとで' },
};
const word = (k, s, songs) => (WORDS[document.documentElement.lang] ?? WORDS.en)[k].replace('{n}', s + 1).replace('{songs}', num(songs ?? 0));

// The long end of the broken string, as beads on a line that pulls, falls and lies down on the wood. Metres and seconds, but slower than in life, where all is over in a twentieth of a second. p: its places at rest, from the break to the far end, which stays tied.
export function rope(p, rnd = Math.random) {
  const at = p.map(q => [...q]), n = at.length, side = rnd() < .5 ? -1 : 1, was = at.map((q, i) => { const u = (1 - i / (n - 1)) ** 2, a = 9 * i / n; return [q[0] - .0085 * u, q[1] - side * .0042 * u * Math.cos(a), q[2] - .0052 * u * (.4 + .6 * Math.cos(a * .7) ** 2)]; }), gap = Math.hypot(...[0, 1, 2].map(k => p[0][k] - p[1][k])) * .985, H = 1 / 240; let left = 0;
  // two beads d apart are moved to `want`: the far end does not move
  const pull = (i, j, want, k, least) => { const a = at[i], b = at[j], d = [0, 1, 2].map(k => b[k] - a[k]), l = Math.hypot(...d) || 1e-9; if (least && l >= want) return; const f = (l - want) / l * k * (j === n - 1 ? 1 : .5); for (let c = 0; c < 3; c++) { a[c] += d[c] * f; if (j < n - 1) b[c] -= d[c] * f; } };
  const step = () => {
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < 3; k++) { const v = (at[i][k] - was[i][k]) * .99; was[i][k] = at[i][k]; at[i][k] += v - (k === 2 ? 1.5 * H * H : 0); }
    for (let r = 0; r < 12; r++) { for (let i = n - 2; i >= 0; i--) pull(i, i + 1, gap, 1); for (const [m, w] of [[2, 1.97], [4, 3.72], [7, 5.6]]) for (let i = n - 1 - m; i >= 0; i--) pull(i, i + m, w * gap, .35, true); }      // it is stiff: it makes loops, no corners
    for (let i = 0; i < n - 1; i++) { const q = at[i], z = Math.abs(q[1]) > .125 ? -.02 : woodTop(Math.max(0, Math.min(GEOM.length, q[0])), Math.max(-.12, Math.min(.12, q[1]))) + .002; if (q[2] < z) { q[2] = z; for (let k = 0; k < 2; k++) was[i][k] += (q[k] - was[i][k]) * .12; was[i][2] = z; } }
  };
  return { at, run(dt) { for (left += Math.min(.05, dt); left >= H; left -= H) step(); } };
}

const FLY = 2.2, FALL = .14, STAND = .9, STEP = 1 / 30;      // seconds: how long the string is seen; when its bridge goes over, so that the snap is heard first; when the sound has forgotten both; between two pictures of the flight worked out before
export function snapping({ st, stage, sound, keep, $, calm, earned, songOf, uncounted, strike, late, changed }) {
  const kept = () => read(keep.get(KEY, '')), songs = () => +keep.get('game-played', 0), lent = () => !!(st.lesson || st.room || st.rival || st.daily || st.guest || songOf(st.song)?.school || songOf(st.song)?.draft) || st.mode === 'scene' || document.body.classList.contains('solo');
  // The string that is missing here and now, or null.
  const now = () => lent() || !st.mishaps ? null : kept().s;
  let silent = null; const show = s => { silent = s; if ((stage.cut ?? null) === s) return; stage.cut = hidden.cut = s; if (stage.L) stage.lengths([...stage.L]); };
  // Whatever plays on the missing string is not heard: the notes of a song, slides and scrapes that cross it.
  const say = sound.later; sound.later = m => { if (silent === null) return say(m); if (m.notes) return say({ ...m, notes: m.notes.filter(n => audible(n, silent)) }); if (audible(m, silent)) say(m); };
  const el = (tag, text, more = {}) => Object.assign(document.createElement(tag), { textContent: text ?? '', ...more }), left = () => purse(earned(), bought(keep.get('game-bought', '')));
  const buyer = done => { const n = left(), b = el('button', n < PRICE ? tr('store.more', { n: PRICE - n }) : tr('store.buy', { n: PRICE }), { type: 'button', className: 'main', disabled: n < PRICE }); b.onclick = () => { if (restring()) done(); }; return b; };
  function restring() {
    const { s } = kept(), k = paid(keep.get('game-bought', ''), earned()); if (s === null || k === null) return false; keep.set('game-bought', k); keep.set(KEY, String(songs())); show(now()); changed(); if (sound.ctx?.state === 'running') strike(s, .6); return true;
  }
  let plan = null, flight = null; const due = new Set(), later = (f, sec) => { const id = setTimeout(() => { due.delete(id); f(); }, 1000 * sec); due.add(id); };
  const land = () => { flight = null; };
  const me = {
    now, get flying() { return flight; },
    // every change of the screen
    at(mode) {
      if (mode !== 'play' && flight) { for (const id of due) clearTimeout(id); due.clear(); flight.over(); } if (mode !== 'play' && mode !== 'pause') plan = null; show(now()); if (mode === 'play' && st.game && !st.auto) st.game.c.cut = now();
      if (mode === 'menu') setTimeout(() => { if (st.mode === 'menu' && !$('menu').hidden) me.tell(); }, 500);
    },
    // The window that tells about it, once for each string. go: what the player was about to start. True when it is open.
    tell(go = null) {
      const k = kept(), s = now(); if (s === null || !k.untold || document.querySelector('dialog[open]')) return false; keep.set(KEY, `${k.since}:${s}`);
      const d = el('dialog', '', { className: 'toHome', id: 'snapped' }), title = el('h2', word('title', s), { id: 'snappedTitle' }), row = el('div', '', { className: 'go' }), shut = () => d.close(), wait = el('button', word('later'), { type: 'button', onclick: shut }), buy = buyer(shut); d.setAttribute('aria-labelledby', title.id); row.append(buy, wait);
      const texts = [word('wow', s, songs()), word('until'), tr('store.purse', { n: left() })].map((t, i) => el('p', t, { className: i > 1 ? 'purse' : 'lead' })); texts.forEach(p => { p.style.margin = '10px 0'; }); row.style.marginTop = '16px'; d.append(title, ...texts, row); $('store').after(d); d.addEventListener('close', () => { d.remove(); if (go) go(); else if (st.mode === 'menu') $('start').focus({ preventScroll: true }); }); d.showModal(); (buy.disabled ? wait : buy).focus(); return true;
    },
    // the store: a new string stands first while one is missing
    shelf(again) { const { s } = kept(); if (s === null || !st.mishaps) return; const d = el('div', '', { className: 'ware' }), w = el('div'); w.append(el('h3', word('name')), el('p', `${word('gone', s)} ${word('until')}`)); d.append(w, buyer(() => { again(); $('storeDone').focus(); })); $('goods').prepend(d); },
    // A song has begun: does a string break in it, and when? Its flight is worked out ahead, a little at a time, because that is too much for one picture on a slow phone.
    plan(c, rnd = Math.random) {
      plan = null; if (st.game?.c !== c || st.auto || lent() || !st.mishaps || uncounted() || !breaks(keep.get(KEY, ''), songs(), rnd)) return; const { s, t, b } = moment(c, rnd), L = stage.L[s], xb = RING + .02, end = GEOM.headX + GEOM.total, N = 46, r = rope(Array.from({ length: N }, (_, i) => onString(s, L, xb + (end - xb) * i / (N - 1)))), path = [r.at.map(q => [...q])], mine = plan = { c, s, t, b, L, path, gl: null };
      if (calm) return; mine.gl = createLoose(stage.plain); mine.gl.warm(`ji ${JI.kindOf[s]}`); const work = () => { if (plan !== mine && flight?.plan !== mine) return; r.run(STEP); path.push(r.at.map(q => [...q])); if (path.length * STEP < FLY) setTimeout(work, 24); }; setTimeout(work, 24);
    },
    // Every picture of a song. t: where it is. The string breaks near the hand, its long end whips away to the left, and its bridge, which nothing holds any more, falls over. The song goes on.
    watch(t) {
      if (!plan || t < plan.t || st.game?.c !== plan.c || plan.b && !plan.b.state && t < plan.t + 1) return;      /* its blossom is caught or missed first, so the break takes none away */ const { c, s } = plan, x = sound.ctx.currentTime, ahead = c.auto.flatMap(n => noteEvents(n, t => (t - st.from) / c.speed)).filter(e => st.at + e.t > x); if (t < plan.t + 1 && ahead.some(e => st.at + e.t < x + .06)) return;      // not in the same moment as a note that is just being handed over
      const mine = plan; plan = null; keep.set(KEY, `${songs()}:${s}:new`); silent = s;
      c.cut = s;
      sound.send({ type: 'song', at0: st.at, notes: ahead.filter(e => audible(e, s)) }).then(() => fly(mine));      // from now on the koto's own notes come without this string. send: to this koto alone; later would also start the second koto and the band anew (duets.js)
    },
  };
  function fly(mine) {
    const { s, L, path, gl } = mine, wait = late(), t0 = performance.now() + 1000 * wait, xb = RING + .02, near = [s - 1, s + 1, s - 2, s + 2].filter(k => k >= 0 && k < 13), stub = [.035, .02, .008, 0].map(d => onString(s, L, GEOM.headX + d)); let gone = false, stood = false;
    say({ type: 'add', notes: [{ type: 'pluck', s, vel: 1.4, opt: { pluckPos: .008 }, t: 0 }, { type: 'fall', s, dir: 1, vel: .7, t: FALL }, ...near.map((k, i) => ({ type: 'hit', s: k, speed: .75 - .13 * i, opt: { at: .12 + .1 * i }, t: .04 + .04 * i }))] });
    const stand = () => { if (!stood) say({ type: 'stand', s, L }); stood = true; }, part = () => { if (gone) return; gone = true; show(now()); };      // stand: as far as the sound knows, the bridge is up again under a string that nobody plucks
    later(() => { part(); stage.burst(s, 'missed', word('snap'), xb + .03); }, wait); later(stand, STAND); later(land, wait + FLY);
    flight = { plan: mine, over() { part(); stand(); land(); }, draw(o, A, ms) {
      if (!gone || calm) return; const t = (ms - t0) / 1000, fade = Math.min(1, (FLY - t) / .6); if (t < 0 || fade <= 0) return; const cord = `rgb(${(A.skin?.[0].cord ?? [.93, .87, .72]).map(v => Math.round(255 * v)).join()})`, at = Math.min(path.length - 1, t * (.3 + .55 * Math.min(1, t / 1.6)) / STEP) /* slower at first, while its end is still in the picture */, i = Math.min(path.length - 1, Math.floor(at)), next = path[Math.min(path.length - 1, i + 1)], long = path[i].map((q, k) => q.map((v, j) => v + (next[k][j] - v) * (at - i)));
      if (fade === 1) gl?.paint(o, { things: [{ s, shape: `ji ${JI.kindOf[s]}`, lit: 0, ...jiPose(s, L, leanAt(t - FALL, 2), 1) }], cam: A.camera(A.W, A.H), w: A.W, h: A.H, ratio: A.D, lengths: A.L });
      const curl = Math.min(1, t * 5), lines = [long, stub.map(([x, y, z], i) => [x - .01 * curl * (3 - i) / 3, y, z + .022 * curl * ((3 - i) / 3) ** 2])]; o.save(); o.globalAlpha = fade; o.lineJoin = o.lineCap = 'round'; for (const [c, w] of [['rgba(38,16,40,.6)', 5.4], [cord, 2.8]]) { o.strokeStyle = c; o.lineWidth = w; for (const line of lines) { o.beginPath(); const q = line.map(p => A.project(p)); o.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length - 1; i++) o.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2); o.lineTo(q.at(-1)[0], q.at(-1)[1]); o.stroke(); } }
      if (t < .22) { const [x, y] = A.project(path[0][0]), r = 10 + 150 * t; o.globalAlpha = 1 - t / .22; o.strokeStyle = '#fffbe8'; o.lineWidth = 3; o.beginPath(); for (let k = 0; k < 9; k++) { const a = k * .698 + .3; o.moveTo(x + r * .45 * Math.cos(a), y + r * .45 * Math.sin(a)); o.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } o.stroke(); } o.restore();
    } };
  }
  return me;
}

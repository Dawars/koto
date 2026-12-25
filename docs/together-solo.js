// A phone in a room that plays the ordinary game by itself: the first steps, a song, free play, tuning. The big screen shows it, so that others can watch and listen. One player has the stage at a time (together-room.js); for everybody else the game goes on, on their own phone alone.
// The game does not know about it. From here one looks on, twenty times a second, and tells the big screen what has changed: the blossoms, the clock of the song, the hits, and everything the strings do.
import { markOf, packChart, PIECE } from './together-core.js'; import { evenly } from './koto-model.js';
export const TICK = 50, HURRY = 25, SOON = .4, FRESH = 3000, DONE = 20000, DRIFT = .03;      // TICK: ms between two looks. HURRY: ms after which what the strings and bridges did leaves at the latest. SOON: seconds by which the koto's own notes go ahead to the big screen. FRESH: ms after which a phone that nobody touches says so when it asks for the stage (calm): then it is only for who is alone in the room. DONE: ms for which a result stays there. DRIFT: seconds the big screen's clock of the song may be wrong
// What is going on, in one word; '' is nothing to watch (the menu, the dressing table). 'demo': the koto plays the song by itself.
export const kindOf = ({ mode, lesson, plain, auto }) => mode === 'done' ? 'done' : mode === 'tune' ? 'tune' : mode === 'unlock' || lesson || plain && mode === 'play' ? 'learn' : mode === 'free' ? 'free' : mode === 'play' || mode === 'pause' ? auto ? 'demo' : 'song' : '';
export function createSolo({ st, holding, send, clogged = () => false, own = () => false, room, state, id, later, now, heard, audio = () => 0, clock = () => performance.now() }) {
  let on = false, timer = 0, hurry = 0, buf = [], queue = [], was = '', act = -1e9, doneAt = 0, asked = -1e9, real = false, word = '', fresh = true, chart, told = new Map(), sum = '', at = null, muted = '', volume = null, sent = -1e9, lost = false; const bent = new Array(13).fill(0), L = new Array(13).fill(null), r3 = v => Math.round(v * 1000) / 1000, clip = (v, a, b) => Math.min(b, Math.max(a, v));
  const mine = () => on && state()?.phase === 'solo' && state().solo?.id === id();
  // ---- the strings ---- each with the time at which it sounds, on the clock of the room
  function tell(m, wait, own = false) {      // own: the koto plays it by itself, so no hand of the player does
    const n = buf.length, t = room() + 1000 * Math.max(0, wait), s = m.s, at = m.opt?.place === undefined ? [] : [{ place: r3(clip(m.opt.place, 0, 1.9)) }]; if (m.type === 'pluck') buf.push([t, 'p', s, r3(clip((m.vel ?? .6) / (m.opt?.bare ? 1 : evenly(m.opt?.pluckPos)), 0, 1.5)), m.opt?.bare ? -1 : r3(clip(m.opt?.touch ?? 0, 0, 1)), ...at]); else if (m.type === 'rub') buf.push([t, 'r', s, r3(clip(m.vel ?? 1, 0, 1.5)), ...at]); else if (m.type === 'press') buf.push([t, 'b', s, r3(clip(m.semis, -4, 4)), r3(clip(m.time ?? .07, 0, 2))]); else if (m.type === 'land') buf.push([t, 't', s, m.opt?.mute ? 1 : 0]);
    else if (m.type === 'fall') buf.push([t, 'f', s, m.dir < 0 ? -1 : 1, r3(clip(m.vel ?? .5, 0, 1.5))]); else if (m.type === 'hit' && s < 13) buf.push([t, 'h', s, r3(clip(m.speed, 0, 2)), r3(clip(m.opt?.at ?? .3, 0, 1.5))]); else if (m.type === 'stand') buf.push([t, 'u', s, r3(clip(m.L, .1, 1.5))]);
    if (own) for (const e of buf.slice(n)) e.own = true;
  }
  const hand = (m, wait, own) => { if (wait > SOON) queue.push({ m, own, at: clock() + 1000 * wait }); else tell(m, wait, own); };
  // The koto's own notes are handed over once, at the start of the song, often before the big screen has given the stage. So they are always noted down, and told when their time comes, if this phone has the stage by then.
  const timed = m => { queue = []; if (m.type === 'song') collect({ ...m, type: 'add' }, true); };
  function collect(m, own = false) {
    if (m.type === 'add') { const ahead = m.at0 === undefined ? 0 : m.at0 - (audio() ? heard() : 0); for (const n of m.notes) hand(n, ahead + (n.t ?? 0), own); }
    else if (m.type === 'move') { buf = buf.filter(e => e[1] !== 'm' || e[2] !== m.s); buf.push([0, 'm', m.s, r3(m.L)]); } else if (m.type === 'silence') buf.push([0, 'q', 0]); else tell(m, 0);
  }
  function flush() {
    clearTimeout(hurry); hurry = 0; if (clogged()) buf = buf.filter(e => 'mbfuq'.includes(e[1])); if (!buf.length) return; const a = Math.round(room()), e = buf.map(b => { const [t, k, ...v] = b, at = v.at(-1)?.place; if (at !== undefined) v.pop(); return { own: !!b.own, e: 'prbfh'.includes(k) ? [k, ...v, r3(clip((t - a) / 1000, 0, 12)), ...(at === undefined ? [] : [at])] : [k, ...v] }; }); buf = []; while (e.length) { const { own } = e[0], n = e.findIndex((q, i) => i === 60 || q.own !== own); send({ k: 'str', e: e.splice(0, n < 0 ? e.length : n).map(q => q.e), a, own }); }
  }
  // Whatever the game tells its sound comes by here first. The phone keeps playing all of it, but without a sound while the big screen has it, so it can go on at once when the connection is lost.
  function hears(m) {
    if (m.type === 'move') L[m.s] = m.L; if (m.type === 'press') bent[m.s] = m.semis; if (m.type === 'volume') { volume = m.value; if (muted !== 'all') return false; later({ ...m, value: 0 }); return true; } if (!on) return false;
    if (m.type === 'pluck' || m.type === 'add' || m.type === 'rub' || m.type === 'song') act = clock(); if (m.type === 'song' || m.type === 'stop') { timed(m); if (!mine() || fresh) buf = []; } if (mine() && !fresh) { if (m.type !== 'song' && m.type !== 'stop') collect(m); if (buf.length) hurry ||= setTimeout(() => { if (on && mine() && !fresh) flush(); else hurry = 0; }, HURRY); } return false;
  }
  const mute = yes => { if (yes === muted) return; muted = yes; st.silent = !!yes; /* yes: 'all', or 'rest': the big screen plays the second koto and the band, the phone only the player's own. st.silent: a second koto or a band that is made only now starts without a sound too (partner in play.js) */ later({ type: 'volume', value: yes === 'all' ? 0 : volume ?? (st.mute ? 0 : st.volume) }); };
  // ---- the song ----
  function music(c) {
    chart = c; told = new Map(); sum = ''; at = null; const s = c ? packChart(c) : '', n = Math.max(1, Math.ceil(s.length / PIECE)); for (let i = 0; i < n; i++) send({ k: 'chart', i, n, s: s.slice(i * PIECE, (i + 1) * PIECE) }); if (L.every(v => v)) L.forEach((v, s) => collect({ type: 'move', s, L: v })); if (lost) { lost = false; bent.forEach((semis, s) => collect({ type: 'press', s, semis })); }
  }
  function time(c) {
    const next = st.wait && c.blossoms.find(b => !b.state), t = now(), v = st.mode === 'play' && !(next && t >= next.t - .02) ? c.speed : 0, a = room(), ms = clock(); if (at && at.v === v && Math.abs(at.t + at.v * (a - at.a) / 1000 - t) < DRIFT && ms - sent < 1000) return; at = { t, v, a }; sent = ms; send({ k: 'at', t: r3(t), v: r3(v), a: Math.round(a) });
  }
  function hits(c, G) {
    const h = []; c.blossoms.forEach((b, n) => { const m = markOf({ ...b, n }, holding.has(b)), s = m.join(); if (told.get(n) === s || !m[1] && !m[4] && !told.has(n)) return; told.set(n, s); h.push(m); }); const p = [G.points, G.streak, G.caught, G.total, G.extra, G.longest].map(Math.round), s = p.join(); if (!h.length && s === sum) return; sum = s; do send({ k: 'hits', h: h.splice(0, 250), p, a: Math.round(room()) }); while (h.length);
  }
  function tick() {
    const S = state(), ms = clock(), kind = kindOf(st); if (kind !== was) { if (kind === 'done') { doneAt = ms; real = was === 'song'; } was = kind; act = ms; } const due = queue.filter(q => q.at - ms < 1000 * SOON); if (due.length) { queue = queue.filter(q => !due.includes(q)); if (mine() && !fresh) for (const q of due) tell(q.m, (q.at - ms) / 1000, q.own); }
    mute(!mine() || own() || S.voice === 'phones' ? '' : S.voice === 'screen' ? 'all' : 'rest'); if (!S) { fresh = true; buf = []; return; } const live = kind && !(kind === 'done' && (!real || ms - doneAt > DONE)), say = JSON.stringify([kind, st.song, st.level]);
    if (!mine()) { fresh = true; buf = []; if (live && kind !== 'done' && S.phase === 'lobby' && !S.film && ms - asked > 1000) { asked = ms; word = say; send({ k: 'solo', kind, song: st.song, level: st.level, ...ms - act < FRESH ? {} : { calm: true } }); } return; }
    if (!live) { if (ms - asked > 1000) { asked = ms; send({ k: 'solo', on: false }); } return; } if (say !== word) { word = say; send({ k: 'solo', kind, song: st.song, level: st.level }); }
    const G = st.game, c = ['play', 'pause', 'lesson'].includes(st.mode) && G ? G.c : null; if (fresh) { fresh = false; music(c); } else if (kind !== 'done' && c !== chart) music(c); if (G && G.c === chart) { hits(chart, G); if (c) time(c); } flush();
  }
  // anew(): there is a new line. What went out over the old one may be lost, so all of it is told again.
  return { get on() { return on; }, get mine() { return mine(); }, hears, tick, anew() { fresh = lost = true; },
    start() { if (on) return; on = true; was = ''; act = -1e9; asked = -1e9; fresh = true; send({ k: 'alone', on: true }); timer = setInterval(tick, TICK); },
    stop() { if (!on) return; clearInterval(timer); clearTimeout(hurry); hurry = 0; send({ k: 'alone', on: false }); on = false; buf = []; queue = []; mute(false); } };
}

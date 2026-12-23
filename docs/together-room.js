// The room of a concert: who is in it, what is played, and when. It runs in the page on the big screen, which is the host. It decides nothing about notes; phones judge their own taps, so the Wi-Fi never costs points, and tell what happened. The time and the connections come from outside, so node can test it with a clock of its own.
// Whatever a phone says is checked here: anybody who has the code can say anything.
// Nobody needs to touch the big screen, and no player stands above the others: any phone may choose what is played and where, start it once everybody is ready, and take somebody out. A song that runs ends early only when more than half of the players want it.
import { room as newCode, SPEAKS, skinOf, isPicture, PICTURE, PIECE as BIT, nameOf, seats, speedOf, songOf, parts, songTime, isMark, chartOf, createSame, worthOf, MOST, MODES, KINDS, SCALES, VOICES, SETTINGS, LAG, LEAD, GRACE, TAIL, SILENT, NAME } from './together-core.js'; import { LEVELS, STEP, SONGS } from './game-core.js'; import { createCheck } from './together-check.js';
export const RATE = { a: 60, burst: 180 }, LONGEST = 8192, KEPT = 120000, PIECE = 12000, EMPTY = 10000, IDLE = 60000;      // EMPTY: ms until the koto of somebody who has lost the connection leaves the stage in free style, and until a room that everybody has lost goes back to its first page. IDLE: ms after which a player alone who does nothing leaves the stage to the open room. messages a second from one phone, and at once; characters in one; how long the lobby remembers somebody who has left (ms); characters of a private song in one message to a phone
const secret = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''), int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi, real = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
// What a phone may tell about its strings: [what, string, ...numbers]. 'p': plucked (strength, touched for a harmonic, seconds from now). 'b': bent (half tones, seconds). 'r': scraped. 't': touched, and whether that stops it. 'm': its bridge moves, so this much of it sounds now (m). 'q': all strings are quiet (only from somebody who plays alone).
const EVENTS = { p: e => e.length === 5 && real(e[2], 0, 1.5) && real(e[3], 0, 1) && real(e[4], 0, 12), b: e => e.length === 5 && real(e[2], -4, 4) && real(e[3], 0, 2) && real(e[4], 0, 12), r: e => e.length === 4 && real(e[2], 0, 1.5) && real(e[3], 0, 12), t: e => e.length === 3 && int(e[2], 0, 1), m: e => e.length === 3 && real(e[2], .1, 1.5), q: e => e.length === 2 };
export const isString = e => Array.isArray(e) && int(e[1], 0, 12) && typeof e[0] === 'string' && Object.hasOwn(EVENTS, e[0]) && EVENTS[e[0]](e);
const isLevel = l => typeof l === 'string' && Object.hasOwn(LEVELS, l), NONE = { points: 0, row: 0, caught: 0, all: 0, extra: 0, longest: 0 }, isScore = p => Array.isArray(p) && p.length === 6 && int(p[0], 0, 1e7) && p.slice(1).every(v => int(v, 0, 9999));
export function createRoom({ now, code = newCode() }) {
  const S = { code, mode: 'together', song: 'furusato-duo', scale: SCALES[0], level: 'easy', voice: VOICES[0], setting: SETTINGS[0], lag: 0, tape: false, film: false, solo: null, phase: 'lobby', run: 0, t0: 0, speed: 1, seconds: 0, same: 0, bonus: 0 }, players = [], links = new Set(); let ids = 0, moments = null, worth = 0, most = 0;      // setting, lag: the stage, and the sound delay of the big screen in ms. tape, film: the big screen tells whether it has a performance to watch again, and whether it shows it now. solo: who plays alone on the big screen just now (phase 'solo'), and what: { id, kind, song, level }. same, bonus: how often players played at the same moment, and the points that brought everybody
  const on = p => !!p.link && !p.hidden, time = (s = now()) => songTime(s, S.t0, S.speed), say = (l, m) => l.link.send(JSON.stringify(m)), screens = () => [...links].filter(l => l.role === 'screen'), all = m => { const s = JSON.stringify(m); for (const l of links) if (l.role) l.link.send(s); };
  const main = () => screens()[0]?.id ?? null, voters = () => players.filter(p => on(p) && p.seated), need = () => Math.floor(voters().length / 2) + 1, votes = () => voters().filter(p => p.end).length;
  // Ready: everybody who is there has said so. Who is alone need not. Empty: everybody (during a song: everybody who plays it) has left, or has been gone for a while.
  const ready = () => { const here = players.filter(p => on(p) && !p.alone); return here.length === 1 || here.length > 1 && here.every(p => p.ready); }, empty = () => !players.some(p => (S.phase !== 'play' || p.seated) && (p.link || !p.left && now() - p.lost <= EMPTY)); let was = true;
  const view = () => ({ k: 'room', ...S, main: main(), go: ready() && S.phase !== 'solo', empty: empty(), votes: votes(), need: need(), players: players.map(p => ({ id: p.id, name: p.name, level: p.level, one: p.one, koto: p.koto, skin: p.skin, seated: p.seated, ready: p.ready, alone: !!p.alone, end: !!p.end, loud: p.loud ?? null, fix: p.fix ?? null, on: on(p), trip: p.trip, gone: p.gone, score: p.score })) }), tell = () => { lend(); all(view()); };
  // A song that only this computer has (own, see test-levels.js): the phones get its notes from here, in pieces, before they hear that it is chosen. Each phone gets it once.
  function lend() { const p = songOf(S.song); if (!p?.own || S.mode === 'free') return; let text; for (const l of links) { if (l.role !== 'player' || (l.lent ??= new Set()).has(p.id)) continue; l.lent.add(p.id); text ??= JSON.stringify(p); const n = Math.ceil(text.length / PIECE); for (let i = 0; i < n; i++) say(l, { k: 'song', i, n, s: text.slice(i * PIECE, (i + 1) * PIECE) }); } }
  // In the lobby the seats follow whoever is there; during a song they stay as they are. In free style people come and go: a koto more for whoever comes, and one less when somebody leaves.
  const free = () => S.phase === 'play' && S.mode === 'free', seat = () => { if (free()) for (const p of players) { if (on(p) && !p.seated) { p.seated = true; p.koto = null; p.gone = []; p.marks = new Map(); p.score = NONE; } else if (p.seated && !p.link && (p.left || now() - p.lost > EMPTY)) p.seated = false; } if (S.phase === 'play') return; const here = players.filter(p => on(p) && !p.alone), at = seats(here, S.mode); for (const p of players) { p.koto = null; p.seated = false; } here.forEach((p, i) => { p.koto = at[i]; p.seated = true; }); if (S.phase === 'solo') { const p = soloist(); if (p) p.seated = true; } }, ended = () => { S.phase = 'lobby'; S.solo = null; for (const p of players) p.gone = []; seat(); }, changed = () => { seat(); if (S.phase === 'play' && votes() >= need()) { if (free()) S.phase = 'done'; else ended(); } if (free() && !players.some(p => p.seated) || S.phase !== 'lobby' && empty()) ended(); was = empty(); tell(); };
  // Somebody who plays alone has the stage until they stop, are gone, or have done nothing for a while. The others can join and get ready meanwhile.
  let busy = 0; const soloist = () => S.phase === 'solo' ? players.find(p => p.id === S.solo.id) : null, solos = l => l.role === 'player' && S.phase === 'solo' && S.solo.id === l.p.id, idle = () => { if (S.phase !== 'solo') return false; const p = soloist(); return !p || p.left || !p.alone || now() - busy > (on(p) ? IDLE : EMPTY); };
  const leaves = (p, from) => { if (S.phase !== 'play' || !p.seated || p.gone.at(-1)?.[1] === null) return; const t = time(from), last = p.gone.at(-1); if (last && last[1] >= t) last[1] = null; else p.gone.push([t, null]); if (p.gone.length > 60) p.gone.splice(0, 2, [p.gone[0][0], p.gone[1][1]]); };
  const comes = p => { const last = p.gone.at(-1); if (S.phase === 'play' && p.seated && last?.[1] === null && on(p)) last[1] = time() + GRACE * S.speed; };
  const check = createCheck({ S, now, screens, say, all, changed: () => changed(), phones: () => players.filter(p => on(p) && !p.alone).map(p => ({ p, link: p.link })) });      // who plays the sounds, and how loud everybody is
  const no = (l, why) => { say(l, { k: 'no', why }); l.link.close(4000); };
  function start() {
    seat(); const here = players.filter(p => p.seated); if (S.phase === 'play' || S.phase === 'solo' || !here.length || !ready()) return; check.stop(); const p = songOf(S.song); if (S.mode === 'duel') for (const q of here) q.level = S.level; S.speed = S.mode === 'free' ? 1 : speedOf(here.map(q => q.level)); S.seconds = S.mode === 'free' ? 0 : p.seconds; S.t0 = Math.round(now() + LEAD); S.phase = 'play'; S.run++;
    const charts = []; S.same = S.bonus = 0; moments = createSame();
    for (const q of players) { q.ready = q.end = false; q.gone = []; q.marks = new Map(); q.score = NONE; q.times = null; if (!q.seated || S.mode === 'free') continue; const c = chartOf(S.song, q.koto, q, S.speed); charts.push(c); q.score = { ...NONE, all: c.blossoms.length }; q.times = new Map(c.blossoms.map(b => [b.n, b.t / S.speed * 1000])); } ({ most, worth } = worthOf(charts, S.mode)); tell();
  }
  const lobby = () => { ended(); changed(); };
  // ---- what a device may say ----
  const FROM = {
    ping(l, m) { if (!real(m.c, 0, 1e12)) return; say(l, { k: 'pong', c: m.c, s: now() }); if (l.role === 'player' && real(m.trip, 0, 60000)) l.trip = Math.round(m.trip); },
    set(l, m) { if (l.role === 'player') { const p = l.p; if (m.name !== undefined) p.name = nameOf(m.name) || p.name; if (S.phase !== 'play' || !p.seated) { if (isLevel(m.level)) p.level = m.level; if (typeof m.one === 'boolean') p.one = m.one; if (m.want === 0 || m.want === 1) { for (const q of players) q.want = null; p.want = m.want; } /* the last wish counts */ } changed(); } },
    // The player's own picture on their koto. Only the big screen gets it.
    pic(l, m) { if (l.role !== 'player' || !int(m.n, 1, Math.ceil(PICTURE / BIT)) || typeof m.s !== 'string' || m.i !== (m.i ? l.pic?.length : 0)) return; if (!m.i) l.pic = []; l.pic.push(m.s); if (l.pic.length < m.n) return; const s = l.pic.join(''); l.pic = null; if (isPicture(s)) for (const q of screens()) say(q, { k: 'pic', id: l.p.id, s }); },
    ready(l, m) { const yes = m.on !== false; if (l.role === 'player' && S.phase !== 'play' && l.p.ready !== yes) { l.p.ready = yes; changed(); } },
    // Plays the ordinary game on this phone alone, or comes back to the others.
    alone(l, m) { if (l.role !== 'player' || S.phase === 'play' && l.p.seated) return; const yes = m.on !== false; if (!!l.p.alone === yes) return; if (!yes && solos(l)) ended(); l.p.alone = yes; l.p.ready = false; changed(); },
    // Wants the big screen for that, says what it is now, or gives the stage back.
    solo(l, m) { if (S.phase === 'lobby' && l.role === 'player' && l.p.alone && m.on !== false) check.stop();
      if (l.role !== 'player' || !l.p.alone) return; if (m.on === false) { if (solos(l)) lobby(); return; } if (!KINDS.includes(m.kind)) return; if (!solos(l)) { if (S.phase !== 'lobby' || S.film || !on(l.p)) return; S.phase = 'solo'; S.same = S.bonus = 0; l.p.score = NONE; }
      busy = now(); S.solo = { id: l.p.id, kind: m.kind, song: typeof m.song === 'string' && songOf(m.song) ? m.song : '', level: isLevel(m.level) ? m.level : 'easy' }; changed();
    },
    chart(l, m) { if (!solos(l) || !int(m.n, 1, Math.ceil(PICTURE / BIT)) || typeof m.s !== 'string' || m.i !== (m.i ? l.sheet?.length : 0)) return; if (!m.i) l.sheet = []; l.sheet.push(m.s); if (l.sheet.length < m.n) return; const s = l.sheet.join(''); l.sheet = null; busy = now(); l.p.score = NONE; for (const q of screens()) say(q, { k: 'chart', id: l.p.id, s }); },
    at(l, m) { if (!solos(l) || !real(m.t, -60, 3700) || !real(m.v, 0, 3) || !real(m.a, 0, 1e12)) return; if (m.v) busy = now(); for (const q of screens()) say(q, { k: 'at', id: l.p.id, t: m.t, v: m.v, a: m.a }); },
    away(l, m) { if (l.role !== 'player') return; const p = l.p, was = p.hidden; p.hidden = !!m.on; if (was === p.hidden) return; if (p.hidden) leaves(p); else comes(p); changed(); },
    hits(l, m) {
      const p = l.p, solo = solos(l); if (l.role !== 'player' || !solo && (S.phase !== 'play' || m.run !== S.run) || !p.seated || !Array.isArray(m.h) || m.h.length > 400 || !m.h.every(isMark) || !isScore(m.p)) return; const [points, row, caught, count, extra, longest] = m.p; p.score = { points, row, caught, all: count, extra, longest };
      if (solo) { busy = now(); for (const s of screens()) say(s, { k: 'hits', id: p.id, h: m.h, p: p.score, a: real(m.a, 0, 1e12) ? m.a : 0 }); return; }
      const met = []; for (const h of m.h) { const [n, state, off] = h, was = p.marks.get(n)?.[1]; if ((state === 1 || state === 2) && was !== 1 && was !== 2 && p.times?.has(n)) { const w = moments.hit(p.id, n, p.times.get(n) + off * STEP * 1000); if (w) { met.push(w); if (w.who.length === 2 && S.same < most) { S.same++; S.bonus += worth; } } } if (p.marks.size < 5000 || p.marks.has(n)) p.marks.set(n, h); } const out = { k: 'hits', id: p.id, h: m.h, p: p.score, a: real(m.a, 0, 1e12) ? m.a : 0 }; for (const s of screens()) say(s, out);
      if (met.length) all({ k: 'same', run: S.run, same: S.same, bonus: S.bonus, worth, who: met.map(w => w.who), a: out.a });
    },
    str(l, m) { if (l.role !== 'player' || S.phase !== 'play' && !solos(l) || !l.p.seated || !Array.isArray(m.e) || m.e.length > 60 || !m.e.every(isString)) return; busy = now(); const out = { k: 'str', id: l.p.id, e: m.e, a: real(m.a, 0, 1e12) ? m.a : 0 }; for (const s of screens()) say(s, out); },
    pick(l, m) { if (!l.role || S.phase === 'play') return; const said = () => [S.song, S.mode, S.scale, S.level].join(), before = said(); if (typeof m.song === 'string' && songOf(m.song)) S.song = m.song; if (MODES.includes(m.mode)) S.mode = m.mode; if (SCALES.includes(m.scale)) S.scale = m.scale; if (isLevel(m.level)) S.level = m.level; if (VOICES.includes(m.voice)) S.voice = m.voice; if (SETTINGS.includes(m.setting)) S.setting = m.setting; if (int(m.lag, 0, LAG)) S.lag = m.lag; if (l.role === 'player') check.chose(m); if (said() !== before) { if (S.phase === 'done') S.phase = 'lobby'; for (const p of players) p.ready = false; /* it is something else now: everybody is asked again */ } changed(); },
    start(l) { if (l.role) start(); },
    // Somebody wants to end what is being played, for everybody. More than half have to. After free style, which has no end of its own, the audience claps.
    end(l, m) { if (l.role !== 'player' || S.phase !== 'play' || !l.p.seated) return; const yes = m.on !== false; if (!!l.p.end !== yes) { l.p.end = yes; changed(); } },
    // From the last page back to the open room.
    stop(l) { if (free() && l.role === 'screen') { S.phase = 'done'; tell(); } else if (l.role === 'screen' && S.phase !== 'lobby' || l.role && S.phase === 'done') lobby(); },
    // Takes a player out. It is no ban: who was only slow, or was taken out by mistake, may join again.
    out(l, m) { if (l.role !== 'player') return; const p = players.find(p => p.id === m.id); if (!p || p === l.p || p.left) return; p.left = true; const o = p.link; if (o) no(o, 'out'); if (o && links.has(o)) drop(o); else if (!o) changed(); },
    // What the big screen tells about itself.
    show(l, m) { if (l.role !== 'screen') return; S.tape = !!m.tape; S.film = !!m.film; tell(); },
    // The big screen shows the last performance again, or stops showing it.
    replay(l, m) { if (l.role === 'player' && S.phase !== 'play' && S.phase !== 'solo') for (const s of screens()) say(s, { k: 'replay', on: m.on !== false }); },
    // The sound check: 'check' asks for one, 'ears' says whether a device may listen, 'ear' what it heard, 'dumb' that it cannot sound, 'said' what a player heard.
    check(l, m) { if (l.role === 'player') check.again(l, m); }, ears(l, m) { check.ears(l, m); }, ear(l, m) { check.heard(l, m); }, dumb(l, m) { check.dumb(l, m); }, said(l, m) { check.said(l, m); },
    leave(l) { if (l.role === 'player') { const p = l.p; p.left = true; drop(l); l.link.close(1000); } },
  };
  function hello(l, m) {
    if (m.role === 'screen') { if (!l.near) return no(l, 'code'); l.role = 'screen'; l.id = `s${++ids}`; say(l, { k: 'welcome', id: l.id, marks: S.phase === 'lobby' ? [] : players.filter(p => p.seated).map(p => [p.id, [...p.marks.values()]]) }); tell(); return; }
    if (m.role !== 'player' || m.room !== S.code) return no(l, 'code'); if (m.v !== SPEAKS) return no(l, 'old');
    let p = players.find(p => m.token === p.token); if (p) { if (p.link) { const old = p.link; p.link = null; old.p = null; old.role = ''; links.delete(old); old.link.send(JSON.stringify({ k: 'no', why: 'twice' })); old.link.close(4000); leaves(p, p.heard); } }
    else { if (players.filter(q => q.link || S.phase === 'play' && q.seated).length >= MOST) return no(l, 'full'); if (players.length >= 4 * MOST) players.splice(players.findIndex(q => !q.link && !q.seated), 1); p = { id: `p${++ids}`, token: secret(), name: '', level: 'easy', one: false, want: null, koto: null, seated: false, ready: false, gone: [], marks: new Map(), score: NONE }; players.push(p); }
    p.came = now(); p.link = l; p.skin = skinOf(m.skin); p.hidden = false; p.left = false; if (S.phase !== 'play' || !p.seated) p.alone = m.alone === true; p.ready = m.ready === true && S.phase !== 'play' && !p.alone; p.heard = now(); l.role = 'player'; l.p = p; l.id = p.id; p.name = nameOf(m.name) || p.name || `Koto ${ids}`.slice(0, NAME); if (S.phase !== 'play' || !p.seated) { if (isLevel(m.level)) p.level = m.level; if (typeof m.one === 'boolean') p.one = m.one; } comes(p);
    say(l, { k: 'welcome', id: p.id, token: p.token, songs: SONGS.filter(q => q.own && !q.draft).map(q => [q.id, q.own.title, !!q.second]), marks: (S.phase === 'play' || S.phase === 'done') && p.seated ? [[p.id, [...p.marks.values()]]] : [] }); changed();
  }
  function drop(l) { if (!links.delete(l)) return; if (l.role === 'player' && l.p?.link === l) { const p = l.p; p.link = null; p.ready = false; p.lost = now(); if (!p.hidden) leaves(p, p.left ? now() : p.heard); p.hidden = false; } if (l.role) changed(); }
  return {
    get code() { return S.code; }, get state() { return view(); }, tell,
    // A new connection. near: it is the big screen itself. Returns what to do with its messages and its end.
    join(link, { near = false } = {}) {
      const l = { link, near, role: '', id: '', p: null, since: now(), left: RATE.burst, at: now() }; links.add(l);
      return { gone: () => drop(l), said(text) {
        const t = now(); l.left = Math.min(RATE.burst, l.left + (t - l.at) / 1000 * RATE.a); l.at = t; if (!near && (--l.left < 0 || text.length > LONGEST)) { link.close(1008); drop(l); return; }
        let m; try { m = JSON.parse(text); } catch { link.close(1003); drop(l); return; } if (!m || typeof m !== 'object' || typeof m.k !== 'string') return; if (l.p) { l.p.heard = t; if (l.p.gone.at(-1)?.[1] === null && on(l.p)) { comes(l.p); tell(); } }
        if (!l.role) { if (m.k === 'hello') hello(l, m); return; } if (Object.hasOwn(FROM, m.k)) FROM[m.k](l, m);
      } };
    },
    // Four times a second: phones that have gone silent, connections that never said who they are, the end of the song.
    tick() {
      const t = now(); let news = false; for (const l of [...links]) { if (!l.role && t - l.since > 5000) { l.link.close(1008); drop(l); } else if (l.role === 'player' && l.trip !== l.p.trip && (l.p.trip === undefined || S.phase === 'lobby')) { l.p.trip = l.trip; news = true; } }
      for (const p of players) if (p.link && !p.hidden && t - p.heard > SILENT && p.gone.at(-1)?.[1] !== null && S.phase === 'play' && p.seated) { leaves(p, p.heard); news = true; } else if (p.link && t - p.heard > 6 * SILENT) { const l = p.link; l.link.close(1001); drop(l); }
      if (free() && players.some(p => p.seated && !p.link && t - p.lost > EMPTY) || empty() !== was) changed(); if (idle()) lobby(); check.tick();
      if (S.phase === 'play' && S.mode !== 'free' && time(t) > S.seconds + TAIL + 1.2 * S.speed) { S.phase = 'done'; news = true; } if (S.phase !== 'play') for (let i = players.length - 1; i >= 0; i--) { const p = players[i]; if (!p.link && (p.left && S.phase === 'lobby' || t - p.lost > KEPT)) { players.splice(i, 1); news = true; } } if (news) { if (S.phase === 'lobby') seat(); tell(); }
    },
  };
}

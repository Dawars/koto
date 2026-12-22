// "Together" on a phone: one player's own koto. The game is the one of play.js, with its touch controls, rings and points; from here it gets the blossoms of this player's part, the clock of the room, and a page to join on. The big screen (together.js) shows everybody.
// Taps are judged here, on this phone's own picture, so the Wi-Fi never costs points. What happened is told to the big screen at once.
import { t as tr, tw as trw, num } from './texts.js'; import { LEVELS, asks as wants } from './game-core.js'; import { chartOf, evened, createClock, songTime, giveUp, mark, markOf, isRoom, nameOf, result, SPEAKS, CODE, NAME, GRACE } from './together-core.js'; import { call } from './together-link.js'; import { wearWords } from './together-words.js';
const el = (tag, text, more = {}) => Object.assign(document.createElement(tag), text === undefined ? {} : { textContent: text }, more), GAP = 20, OWN = new Set(['pluck', 'add', 'rub', 'land', 'press']);      // GAP: ms between two messages about strings at least; what comes in between goes together. OWN: what the player's hands do to the strings
export async function join({ st, sound, stage, open, play, jam, mode, preview, score, letAllGo, whole, wake, say, keep, touch }) {
  await wearWords(); st.live = false; const css = el('link', undefined, { rel: 'stylesheet', href: `together.css${globalThis.VERSION ?? ''}` }), page = el('div', undefined, { id: 'together', className: 'join' }); page.setAttribute('role', 'dialog'); page.setAttribute('aria-label', tr('together.title')); document.head.append(css); document.body.append(page); document.body.classList.add('concert');
  const asks = new URLSearchParams(location.search), as = asks.get('as') ?? '', asked = (asks.get('room') ?? '').toUpperCase();      // as: tells players apart who share one browser, for trying it out on one computer
  let code = isRoom(asked) ? asked : '', S = null, id = '', link = null, clock = createClock(), trying = 0, over = false, run = 0, kept = [], told = null, frozen = null, hidAt = null, lent = [], wait = 0, lock = null, screen = 'form', why = '', once = 0;
  const store = () => `together-${code}${as}`, me = () => S?.players.find(p => p.id === id), send = m => link?.send(JSON.stringify(m)), onStage = () => st.mode === 'play' || st.mode === 'free', playing = () => S?.phase === 'play' && run === S.run && onStage(), free = () => S?.mode === 'free', time = () => songTime(clock.room(), S.t0, S.speed), mine = { name: nameOf(keep.get(`together-name${as}`, '')), level: LEVELS[st.level] ? st.level : 'easy', one: !!st.one };
  // ---- the strings, told to the big screen ---- and silent here when the sound comes from there
  let strings = [], due = 0, last = 0; const bent = new Array(13).fill(0), r3 = v => Math.round(v * 1000) / 1000;
  const flush = () => { due = 0; last = performance.now(); if (strings.length) send({ k: 'str', e: strings.splice(0).slice(-60), a: Math.round(clock.room()) }); marks(); }, soon = () => { if (due) return; const left = GAP - (performance.now() - last); due = 1; if (left <= 0) queueMicrotask(flush); else setTimeout(flush, left); };
  const note = (m, dt = 0) => { const t = r3(Math.max(0, Math.min(12, dt))); if (m.type === 'pluck') strings.push(['p', m.s, r3(m.vel), m.opt?.touch ?? 0, t]); else if (m.type === 'rub') strings.push(['r', m.s, r3(m.vel ?? 1), t]); else if (m.type === 'land') strings.push(['t', m.s, m.opt?.mute ? 1 : 0]); else if (m.type === 'press' && (dt || bent[m.s] !== m.semis)) { bent[m.s] = m.semis; strings.push(['b', m.s, r3(m.semis), r3(m.time ?? .07), t]); } };
  const later = sound.later; sound.later = m => { const on = playing() && OWN.has(m.type); if (on) { if (m.type === 'add') m.notes.forEach(n => note(n, n.t)); else note(m); if (strings.length) soon(); if (S.voice === 'screen') return; } later(m); };
  // ---- the blossoms ---- compared with what was told last
  function marks() {
    if (!playing() || !told || !st.game) return; const G = st.game, h = []; for (const b of G.c.blossoms) { const m = markOf(b, stage.holding.has(b)), s = m.join(); if (told.get(b.n) !== s && !(m[1] === 0 && !told.has(b.n) && !m[4])) { told.set(b.n, s); h.push(m); } }
    const p = [G.points, G.streak, G.caught, G.total, G.extra, G.longest], s = p.join(); if (!h.length && s === told.p) return; told.p = s; do send({ k: 'hits', run, h: h.splice(0, 250), p, a: Math.round(clock.room()) }); while (h.length);
  }
  const watch = () => { if (!playing()) return; marks(); requestAnimationFrame(watch); };
  // ---- free style ---- the game's own free play, in the scale of the room. The first player ends it for everybody, the others only leave.
  const at = i => document.getElementById(i), scaleWas = st.tuning; function freely() {
    const p = me(), r = run = S.run; screen = 'play'; st.auto = st.wait = st.reading = st.slow = st.demo = st.plain = st.mishaps = false; st.rival = st.daily = null; st.one = p.one; told = null; kept = []; bent.fill(0); st.clock = null; st.tuning = S.scale; whole(); jam(); door(); show(); wake();
    ['together.free.goes', 'free.tip1', 'free.tip2', 'free.tip3'].forEach((k, i) => setTimeout(() => { if (run === r && playing()) say(i ? trw(k, touch) : tr(k), 5000); }, i * 5200));
  }
  const door = () => { at('leave').textContent = tr(S?.lead === id ? 'together.free.stop' : 'together.leave'); };
  // ---- the song ----
  function begin() {
    if (free()) return freely(); const p = me(); run = S.run; screen = 'play'; st.auto = st.wait = st.reading = st.slow = st.demo = st.plain = st.mishaps = false; st.lesson = st.rival = st.daily = null; st.song = S.song; st.level = p.level; st.one = p.one; const c = chartOf(S.song, p.koto, p, S.speed); c.auto = []; c.second = undefined; if (S.mode === 'together') evened(c); told = new Map(); bent.fill(0);
    st.clock = () => frozen ?? time(); whole(); play(c); for (const m of kept) { mark(st.game, m); told.set(m[0], m.join()); } kept = []; yield_(); score(); say(`${p.koto === null ? tr('together.whole') : tr('together.yours', { n: p.koto + 1 })}. ${tr('together.goes')}`, 4500); { const r = run, left = [(wants(c, 'push') || wants(c, 'pull')) && 'play.tip.left', wants(c, 'bell') && 'play.tip.bell.both'].filter(Boolean); if (left.length && !p.one) setTimeout(() => { if (run === r && playing()) say(left.map(k => trw(k, touch)).join(tr('join.tips')), 4500); }, 4600); }      /* what the left hand does, as before a song played alone */ show(); requestAnimationFrame(watch); wake();
  }
  const yield_ = () => { const p = me(); if (p && st.game && playing() && giveUp(st.game, p.gone)) { score(); wake(); } };      // blossoms of the time away are the koto's
  function leaveSong() { letAllGo(); st.clock = null; frozen = null; st.tuning = scaleWas; at('leave').textContent = tr('hud.back'); mode('menu'); preview(S.song, me()?.level ?? 'easy'); }
  st.room = { ended() { if (screen !== 'play') return; marks(); screen = 'done'; leaveSong(); show(); }, leave() { if (free() && S.lead === id) send({ k: 'stop' }); else goAway(); }, get state() { return S; }, get link() { return link; }, get clock() { return clock; }, cut: () => link?.close() };      // the last one: for tests
  // ---- the connection ----
  // The clock starts anew with every connection, as the big screen's own may have started anew; the old one goes on until the new one knows the time.
  function ask(l, n = 10) { const c = createClock(); let k = 0; l.clock = c; const one = () => { if (link !== l || over) return; l.send(JSON.stringify({ k: 'ping', c: performance.now(), trip: c.trip ?? undefined })); clearTimeout(l.beat); l.beat = setTimeout(one, ++k < n ? 60 : 1000); }; clearTimeout(l.beat); one(); }
  async function connect(first = false) {
    const mineTurn = ++trying; try {
      const l = await call(code); if (over || mineTurn !== trying) return l.close(); link = l; l.onclose = () => gone(l); l.onmessage = s => { let m; try { m = JSON.parse(s); } catch { return; } hear(l, m); }; l.send(JSON.stringify({ k: 'hello', v: SPEAKS, role: 'player', room: code, token: keep.get(store(), ''), ready: true, ...mine })); ask(l); wait = 0; if (!first) say(tr(free() ? 'together.free.back' : 'together.back.in'), 2500);
    } catch (e) { if (over || mineTurn !== trying) return; if (first) { why = ['code', 'net', 'far', 'wall'].includes(e.message) ? e.message : 'net'; screen = 'form'; show(); return; } if (e.message === 'code' && ++once > 3) return end('closed'); wait = Math.min(8000, (wait || 500) * 2); setTimeout(connect, wait); }
  }
  function gone(l) { clearTimeout(l.beat); if (link !== l) return; link = null; if (over) return; say(tr(free() ? 'together.free.lost' : 'together.lost')); if (screen !== 'play') { page.classList.add('off'); show(); } once = 0; connect(); }
  function end(w) { over = true; why = w; const l = link; link = null; l?.close(); if (onStage()) leaveSong(); say(''); screen = 'form'; show(); over = false; S = null; run = 0; }
  function hear(l, m) {
    if (l !== link) return; if (m.k === 'pong') { l.clock.heard(m.c, m.s); if (l.clock.ready && clock !== l.clock) { clock = l.clock; news(); } return; }
    if (m.k === 'welcome') { id = m.id; keep.set(store(), m.token); kept = m.marks[0]?.[1] ?? []; if (told) told = new Map(); /* what happened while the connection was down is told now */ page.classList.remove('off'); awake(); } else if (m.k === 'no') { if (m.why === 'old' && renew()) return; if (m.why === 'old' || m.why === 'full' || m.why === 'twice') end(m.why); else end('code'); } else if (m.k === 'song') borrow(l, m); else if (m.k === 'room') { l.next = m; if (!l.busy) { S = m; news(); } }
  }
  // A song that only the big screen's computer has comes in pieces. The news about the room wait until it is in.
  async function borrow(l, { i, n, s }) {
    if (typeof s !== 'string' || !Number.isInteger(n) || n < 1 || n > 60 || i !== (i ? lent.length : 0)) return; if (!i) lent = []; lent.push(s); if (lent.length < n) return; const text = lent.join(''); lent = []; l.busy = true;
    try { (await import('./test-levels.js')).admit(JSON.parse(text)); } catch (e) { console.warn('song from the room:', e.message); } l.busy = false; if (l === link && l.next) { S = l.next; news(); }
  }
  function news() {
    const p = me(); if (!p) return; if (S.phase === 'play' && p.seated) { if (run !== S.run && clock === link?.clock) { if (onStage()) leaveSong(); begin(); return; } yield_(); if (free() && screen === 'play') door(); } else if (screen === 'play') { marks(); leaveSong(); screen = S.phase === 'done' ? 'done' : 'wait'; } else if (S.phase === 'lobby' || screen === 'find') screen = 'wait'; if (screen !== 'play') show();
  }
  // ---- sleep ---- A phone that sleeps, or shows something else, is away. Its clock may have stood still meanwhile, so the picture waits until the time is known again.
  const awake = async () => { try { if (!lock || lock.released) lock = await navigator.wakeLock?.request('screen'); } catch { /* not allowed now: the screen may go dark */ } };
  document.addEventListener('visibilitychange', () => {
    if (!S) return; if (document.hidden) { if (playing()) { letAllGo(); if (!free()) { hidAt = time(); frozen = hidAt; } marks(); } send({ k: 'away', on: true }); return; } awake(); sound.wake?.(); send({ k: 'away', on: false }); if (link) ask(link); if (hidAt === null) return;
    const from = hidAt, start = performance.now(), r = run, go = () => { if (run !== r || !st.clock) { frozen = null; return; } if (clock !== link?.clock && performance.now() - start < 9000) return setTimeout(go, 50); if (giveUp(st.game, [[from, time() + GRACE * S.speed]])) score(); frozen = null; wake(); }; hidAt = null; go();
  });
  addEventListener('pagehide', () => link?.close());
  if (touch) matchMedia('(orientation: portrait)').addEventListener('change', () => { if (S && screen !== 'form' && screen !== 'play') show(); });      // "Turn your phone sideways" goes once it lies sideways
  // ---- what the page shows ----
  const button = (key, f, main) => el('button', tr(key), { type: 'button', className: main ? 'main' : '', onclick: f }), song = () => tr(`song.${S.song}.title`); let shown = '';
  function show() {
    page.hidden = screen === 'play'; if (page.hidden) { shown = ''; return; } const key = JSON.stringify([screen, why, S, link && 1, mine, innerHeight > innerWidth]); if (key === shown) return; shown = key; const had = page.contains(document.activeElement) ? document.activeElement.id : '';
    page.replaceChildren(screen === 'form' ? form() : screen === 'find' ? el('p', tr('together.finding'), { className: 'lead' }) : lobby()); if (had) document.getElementById(had)?.focus({ preventScroll: true });
  }
  function form() {
    const f = el('form', undefined, { className: 'box2' }), field = (key, o) => { const l = el('label', tr(key)), i = el('input', undefined, { autocomplete: 'off', required: true, ...o }); l.append(i); return [l, i]; }, [a, c] = field('together.code', { id: 'tCode', value: code, maxLength: CODE, autocapitalize: 'characters', spellcheck: false }), [b, n] = field('together.name', { id: 'tName', value: mine.name, maxLength: 2 * NAME, enterKeyHint: 'go' });
    f.append(el('h1', tr('together.title'))); if (why) { const p = el('p', tr(`together.no.${why}`), { className: 'why' }); p.setAttribute('role', 'alert'); f.append(p); } if (!code || why) f.append(a); f.append(b); const go = el('button', tr('together.join'), { type: 'submit', className: 'main' }), foot = el('a', tr('together.back'), { href: 'play.html', className: 'quiet' }); f.append(go, foot);
    f.onsubmit = async e => { e.preventDefault(); const want = c.value.trim().toUpperCase(); if (!isRoom(want)) { why = 'code'; shown = ''; return show(); } code = want; mine.name = nameOf(n.value); if (!mine.name) return n.focus(); keep.set(`together-name${as}`, mine.name); n.blur(); why = ''; go.disabled = true; whole(); try { await open(); } catch { go.disabled = false; let p = f.querySelector('.why'); if (!p) { p = el('p', '', { className: 'why' }); p.setAttribute('role', 'alert'); f.insertBefore(p, b); } p.textContent = tr('play.soundFailed'); /* the game's own line lies behind this page */ return; } say(''); screen = 'find'; show(); connect(true); }; return f;
  }
  function lobby() {
    const d = el('div', undefined, { className: 'box2' }), p = me(); if (!p) return d; const done = screen === 'done', ended = S.phase === 'done' && p.score.all > 0, lead = S.players.find(q => q.id === S.lead), all = S.players.filter(q => q.on), set = o => { Object.assign(mine, o); send({ k: 'set', ...o }); };
    d.append(el('h1', !link ? tr('together.title') : done && free() ? tr('together.free.thanks') : done || ended ? S.mode === 'duel' && S.phase === 'done' ? wins() : tr('together.line', { points: num(p.score.points), pct: pct(p.score) }) : p.seated ? free() ? tr('together.free.yours') : p.koto === null ? tr('together.whole') : tr('together.yours', { n: p.koto + 1 }) : tr('together.title')));
    if (!link) { d.append(el('p', tr(free() ? 'together.free.lost' : 'together.lost'), { className: 'why' })); return d; } d.append(el('p', S.phase === 'play' && !p.seated ? tr('together.late') : done ? tr('together.done') : `${free() ? tr(`free.${S.scale}`) : song()} · ${tr(`together.mode.${S.mode}`)}`, { className: 'lead' })); if (S.phase === 'play') return d;
    const ul = el('ul', undefined, { className: 'who' }); for (const q of all) { const li = el('li', q.name); if (q.id === id) li.className = 'me'; if (q.koto !== null) li.append(el('span', tr('together.koto', { n: q.koto + 1 }))); ul.append(li); } d.append(ul);
    if (S.mode === 'together') { const g = el('div', undefined, { className: 'pick' }); g.setAttribute('role', 'group'); g.setAttribute('aria-label', tr('together.level')); for (const k of Object.keys(LEVELS)) { const b = el('button', tr(`level.${k}.name`), { type: 'button', id: `tL${k}`, onclick: () => set({ level: k }) }); b.setAttribute('aria-pressed', p.level === k); g.append(b); } d.append(g); }
    const l = el('label', undefined, { className: 'tick' }), box = el('input', undefined, { type: 'checkbox', id: 'tOne', checked: p.one, onchange: e => set({ one: e.target.checked }) }); l.append(box, tr('together.oneHand')); d.append(l);
    const go = el('div', undefined, { className: 'go' }); if (lead?.id === id) go.append(button(S.phase === 'done' ? 'together.again' : 'together.start', () => send({ k: 'start' }), true)); if (lead?.id === id && S.phase === 'done') go.append(button('together.replay', () => send({ k: 'replay' }))); if (S.mode === 'together' && all.length > 1) go.append(button('together.swap', () => send({ k: 'set', want: 1 - p.koto }))); go.append(button('together.leave', goAway)); d.append(go, el('p', lead?.id === id ? tr(free() ? 'together.free.you' : 'together.you') : tr('together.waits', { name: lead?.name ?? '' }), { className: 'small' })); if (touch && innerHeight > innerWidth) d.append(el('p', tr('together.turn'), { className: 'small' })); return d;
  }
  // This page is older than the one on the big screen: it loads itself anew, once.
  const renew = () => { try { if (sessionStorage.getItem('together-renewed') === `${SPEAKS}`) return false; sessionStorage.setItem('together-renewed', `${SPEAKS}`); } catch { return false; } over = true; const u = new URL(location.href); u.searchParams.set('room', code); location.replace(u); if (u.href === location.href) location.reload(); return true; };
  function goAway() { over = true; send({ k: 'leave' }); setTimeout(() => { location.href = 'play.html'; }, 150); }
  const pct = s => Math.round(100 * s.caught / Math.max(1, s.all + s.extra)), wins = () => { const R = result(S.players.filter(q => q.seated).map(q => ({ name: q.name, ...q.score })), 'duel').list.filter(q => q.place === 1); return R.length === 1 ? tr('together.wins', { name: R[0].name }) : tr('together.tie'); };
  show(); document.getElementById(code ? 'tName' : 'tCode')?.focus({ preventScroll: true }); return st.room;
}

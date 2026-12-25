// "Play together" and the game are two doors to one house. The big screen (together.js) opens inside the page of the game, which rests meanwhile: nothing is loaded twice, the sound goes on running, and the way back is there at once. together.html is the other door, for televisions, links and bookmarks: the big screen alone, without the game.
// The address says which of the two is shown, so a refresh, a bookmark and the browser's back and forward buttons do what they did when these were two pages.
import { t as tr } from './texts.js'; import { wearWords } from './together-words.js';
const el = (tag, text, more = {}) => Object.assign(document.createElement(tag), text === undefined ? {} : { textContent: text }, more);
export const PAGE = /\/together(\.html)?$/, small = () => Math.min(screen.width, screen.height) < 600;
// The screen stays bright while a room is open. It has to be asked for again after the page was hidden; where that is not allowed just now, the screen may go dark.
let lock = null; export const bright = { async on() { try { if (!lock || lock.released) lock = await navigator.wakeLock?.request('screen'); } catch { /* another time */ } }, off() { lock?.release?.().catch(() => {}); lock = null; } };
// What the big screen is drawn on.
export function bigPage() {
  const page = el('main', undefined, { id: 'big' }), part = (tag, id, className, more = {}) => el(tag, undefined, { id, className, ...more }), layer = id => { const c = part('canvas', id, 'layer'); c.setAttribute('aria-hidden', 'true'); return c; }, hall = part('div', 'hall', 'hall'), past = part('div', 'past', 'past2', { hidden: true }); hall.dataset.n = 0; for (const e of [hall, past]) e.setAttribute('aria-hidden', 'true'); past.append(el('i'));
  page.append(layer('far'), layer('crowd'), hall, past, part('div', 'bill', 'bill'), part('div', 'corner', 'corner', { hidden: true }), part('button', 'stop', 'stop2', { type: 'button', hidden: true }), part('div', 'room', 'room')); return page;
}
// The first page: open a room, join one, or back to the game. home: what the game gives when it is there ({ back, join }), else both are links. open(button): somebody wants a room. more: what else belongs on it.
export function gate({ home, open, more = [] }) {
  const tiny = small(), sheet = el('div', undefined, { className: 'sheet' }), go = el('div', undefined, { className: 'go' }), b = el('button', tr('together.open'), { type: 'button', className: tiny ? '' : 'main', onclick: () => open(b) }), link = (key, href, f, cls) => { const a = el('a', tr(key), { href, className: `button ${cls}` }); if (f) a.onclick = e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); f(); }; return a; };
  const join = link('together.joinRoom', 'play.html?room', home?.join, tiny ? 'main' : ''), back = link('together.back', 'play.html', home?.back, 'quiet'); go.append(...tiny ? [join, b] : [b, join], back); sheet.append(el('h1', tr('together.title')), el('p', tr(tiny ? 'together.small' : 'together.lead'), { className: 'lead' }), go, ...more); return sheet;
}
// ---- the door in the page of the game ----
// game: { sound, rest(on), join() } from play.js. rest(true): the game stands still, its keys too. join(): the page where a phone joins a room (together-phone.js), in this page as well.
export async function door(game) {
  const own = document.querySelector('main'), title = document.title, page = bigPage(); page.hidden = true; let tv = null, inside = false, then = null, css = null, loading = null;
  const dressed = () => css ??= new Promise(done => { const l = el('link', undefined, { rel: 'stylesheet', href: `together.css${globalThis.VERSION ?? ''}`, onload: done, onerror: done }); document.head.append(l); });      // the page is shown once it has its looks
  // On this computer the server says where phones find it (?at=, serve-lan.mjs), by sending the page on to another address.
  const reach = async () => { if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return ''; try { return new URL((await fetch('together.html')).url).searchParams.get('at') ?? ''; } catch { return ''; } };
  const home = { sound: game.sound, back: () => history.back(), join() { then = () => { history.replaceState(history.state, '', 'play.html?room'); game.join(); }; history.back(); } }, screenOf = () => loading ??= Promise.all([import('./together.js'), reach()]).then(([m, at]) => m.bigScreen({ ...home, at })).then(s => { game.sound.beside = s.sound; return tv = s; }, e => { loading = null; throw e; });
  // Saved to the Home Screen or the Dock from here, it is the big screen that is saved and not the game (together.webmanifest).
  const saves = [['link[rel=manifest]', 'href', './together.webmanifest'], ['meta[name=apple-mobile-web-app-title]', 'content', 'Koto stage']].flatMap(([q, k, v]) => { const e = document.querySelector(q); return e ? [[e, k, v, e.getAttribute(k)]] : []; }), savedAs = big => { for (const [e, k, v, was] of saves) e.setAttribute(k, big ? v : was); };
  function enter() { inside = true; savedAs(true); game.rest(true); own.hidden = true; page.hidden = false; document.body.classList.add('big'); document.title = `${tr('together.title')} · ${title}`; scrollTo(0, 0); }
  // A phone gets the first page alone: it is there to join a room, and the big screen is many times as large. It is loaded only when somebody opens a room on it.
  async function show() {
    await Promise.all([wearWords(), dressed()]); if (!page.isConnected) document.body.append(page); enter(); if (tv) return tv.rouse(); const room = page.querySelector('.room'); room.className = 'room gate';
    if (small()) { room.replaceChildren(gate({ home, open: async b => { b.disabled = true; game.sound.begin().catch(() => {}); /* now, as a browser allows sound only right after a tap */ try { await screenOf(); } catch { location.reload(); return; } if (inside) tv.open(); else tv.rest(); } })); return; }
    await screenOf(); if (!inside) tv.rest();
  }
  function hide() { inside = false; savedAs(false); tv?.rest(); page.hidden = true; own.hidden = false; document.body.classList.remove('big'); document.title = title; game.rest(false); const f = then; then = null; f?.(); }
  addEventListener('popstate', () => { const at = PAGE.test(location.pathname); if (at !== inside) at ? show().catch(() => location.reload()) : hide(); });
  return { get inside() { return inside; }, warm: () => { dressed(); wearWords(); if (!small()) import('./together.js'); }, go() { if (inside) return; if (!PAGE.test(location.pathname)) history.pushState({ ...history.state, big: true }, '', 'together.html'); return show().catch(() => location.reload()); } };
}

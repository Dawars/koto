// The address of every screen of the game. Whatever a player sees is a place, and the place stands after the # of the address. So a refresh brings the same screen back, and the browser's back and forward buttons go between the screens.
// The part after the # never leaves the browser: no server sees it, the site needs no rules for it, and it costs no page load. Query switches (?light, ?debug=1, ?scenes ...) stay in front of it, untouched.
//   (nothing)                        the menu, with the song and level played last
//   #/menu/<song>/<level>[/slow]     the menu with another song chosen
//   #/song/<song>/<level>            a song.   #/listen/...: the koto plays it by itself.   #/slow/...: practice at slow speed
//       .../scale  .../tune  .../tech    its steps before the first blossom: the card of a new scale, the tuning, the card of a new technique
//   #/vs/<performance>               a song against a friend's challenge
//   #/path[/<region>]   #/daily   #/learn   #/free/<tuning>   #/koto[/<skin>...]   #/scale/<id>   #/tech/<id>   #/scenes   #/result/<n>   #/own/<song>
//   #c<performance>   #m<song>       the links friends send, as they always were (replay.js, own-song.js)
//   ...?settings  ?delay  ?songs  ?send    what lies over the screen (?store, until December 2026: now #/koto)
// A place is a plain object: { screen, song, level, slow, step, text, tuning, id, n, skins, over }, with only the fields its screen has.
export const OVER = ['settings', 'delay', 'songs', 'send'], STEPS = ['scale', 'tune', 'tech'];
const WORD = /^[\w-]+$/, SONG = ['song', 'listen', 'slow'];
// Reads an address. Returns null for one that is not ours; whether a song or a scale of that name exists is for the page to say.
export function read(hash) {
  hash = String(hash ?? ''); if (/^#\/menu[\w/-]*\?store$/.test(hash)) return { screen: 'koto' }; if (hash === '' || hash === '#') return { screen: 'menu' };
  if (/^#c[\w-]{20,}$/.test(hash)) return { screen: 'dare', text: hash.slice(2) }; if (/^#m[\w-]{6,}$/.test(hash)) return { screen: 'theirs', text: hash.slice(2) };
  const m = /^#\/([\w/-]+)(?:\?(\w+))?$/.exec(hash); if (!m || m[2] && !OVER.includes(m[2])) return null; const [screen, ...a] = m[1].split('/'), p = { screen, ...(m[2] && { over: m[2] }) }, n = a.length; if (!a.every(x => WORD.test(x))) return null;
  const step = k => n === k || n === k + 1 && STEPS.includes(a[k]) ? { ...(n > k && { step: a[k] }) } : null;
  if (screen === 'menu') return n === 0 ? p : n === 2 || n === 3 && a[2] === 'slow' ? { ...p, song: a[0], level: a[1], ...(n === 3 && { slow: true }) } : null;
  if (SONG.includes(screen)) { const s = step(2); return s && { ...p, song: a[0], level: a[1], ...s }; }
  if (screen === 'vs') { const s = step(1); return s && { ...p, text: a[0], ...s }; }
  if (screen === 'path') return n === 0 ? p : n === 1 ? { ...p, id: a[0] } : null;
  if (screen === 'daily' || screen === 'learn' || screen === 'scenes') return n === 0 ? p : null;
  if (screen === 'free') return n === 0 ? p : n === 1 ? { ...p, tuning: a[0] } : null;
  if (screen === 'own') return n === 1 ? { ...p, text: a[0] } : null;
  if (screen === 'scale' || screen === 'tech') return n === 1 ? { ...p, id: a[0] } : null;
  if (screen === 'result') return n === 1 ? { ...p, n: a[0] } : null;
  if (screen === 'koto') return { ...p, ...(n && { skins: a }) };
  return null;
}
// Writes one. The plain menu has no address of its own: the page is then as a link to the game always was.
export function write(p) {
  const over = p?.over ? `?${p.over}` : '', at = (...a) => `#/${a.filter(Boolean).join('/')}${over}`;
  switch (p?.screen) {
    case 'menu': return p.song && p.level ? at('menu', p.song, p.level, p.slow && 'slow') : over ? at('menu') : '';
    case 'song': case 'listen': case 'slow': return at(p.screen, p.song, p.level, p.step);
    case 'vs': return at('vs', p.text, p.step);
    case 'path': return at('path', p.id);
    case 'daily': case 'learn': case 'scenes': return at(p.screen);
    case 'free': return at('free', p.tuning);
    case 'own': return at('own', p.text);
    case 'scale': case 'tech': return at(p.screen, p.id);
    case 'result': return at('result', p.n);
    case 'koto': return at('koto', ...(p.skins ?? []));
    case 'dare': return `#c${p.text}`;
    case 'theirs': return `#m${p.text}`;
    default: return '';
  }
}
export const base = hash => hash.replace(/\?\w+$/, '');      // the screen itself, without what lies over it
const plain = hash => { const p = read(hash); return p?.screen === 'menu' && !p.over; };
// How the browser's history gets from the top of `stack` (the addresses of ours that lie below the present one, oldest first) to `want`.
//   { back: n }   it lies n steps below: go back to it. Every plain menu counts as the same place, whichever song is chosen there.
//   { push }      a new entry: away from the menu, from the map to a region, or something laid over the screen
//   { replace }   everything else. A song, its result and the next song share one entry, so "back" from any of them is the menu.
export function step(stack, want) {
  const top = stack.at(-1); if (want === top) return {};
  for (let i = stack.length - 2; i >= 0; i--) if (stack[i] === want || plain(stack[i]) && plain(want)) return { back: stack.length - 1 - i };
  if (plain(top) && plain(want)) return { replace: true }; return plain(top) || want.startsWith(`${top}/`) && top === '#/path' || want !== base(want) && base(want) === base(top) ? { push: true } : { replace: true };
}
// The page's side. go(place): the browser went back or forward, bring the screen there. at(place): the page says where it is now.
// Each entry of the history carries the stack below it (history.state.koto), which a refresh keeps, so the way back is known after one too.
export function places({ history = globalThis.history, location = globalThis.location, listen = (type, f) => globalThis.addEventListener(type, f), go = () => {}, wait = 800 } = {}) {
  const now = () => location.hash === '#' ? '' : location.hash, url = h => location.pathname + location.search + h, kept = () => { const s = history.state?.koto; return Array.isArray(s) && s.length && s.at(-1) === now() ? s : null; };
  let stack = kept() ?? [now()], open = false, busy = null, want = null, asked = []; const first = read(now()), set = (push, h) => { stack = push ? [...stack, h] : [...stack.slice(0, -1), h]; history[push ? 'pushState' : 'replaceState']({ koto: stack }, '', url(h)); };
  if (!kept()) history.replaceState({ koto: stack }, '', url(now()));
  const told = () => { if (busy || want !== null) return; for (const f of asked.splice(0)) f(); };
  function settle(arrived = false) {
    if (busy || want === null) return told(); const s = step(stack, want);
    if (s.back && !arrived) { busy = setTimeout(arrive, wait); history.go(-s.back); return; }      // the answer comes as a popstate; if the browser has no such entry, the wait ends it
    if (s.push || s.replace || s.back) set(!!s.push, want); want = null; told();
  }
  function arrive() { clearTimeout(busy); busy = null; stack = kept() ?? [now()]; settle(true); }
  // popstate and hashchange both come for one step of the browser; the second finds nothing left to do.
  const moved = () => { if (/\/together(\.html)?$/.test(location.pathname)) return; if (busy) return arrive(); const h = now(), s = kept(); if (s && h === stack.at(-1) && s.length === stack.length) return; if (s) stack = s; else { stack = [...stack, '']; set(false, h); } /* an address typed by hand: the browser made a new entry for it */ want = null; if (open) go(read(h)); };
  listen('popstate', moved); listen('hashchange', moved);
  return {
    first,      // where the address pointed when the page loaded; null for an address that is not ours
    start() { open = true; },      // until then the page is still building its menu, and what it says about its place is ignored
    // Resolves when the address has followed.
    at(place) { if (!open) return Promise.resolve(); want = write(place); return new Promise(f => { asked.push(f); settle(); }); },
    get stack() { return [...stack]; },
  };
}
// ---- the other pages: the lab, the player and the room have one screen each ----
// Their choices stand in the address as #piece=usagi&speed=0.8. A refresh keeps them, and a link can carry them. Only what differs from the page's own start is written, a moment after the last change and into the same entry of the history.
// controls: { name: an element, or the radio buttons of one group }. To be called when the page has set itself up: what the address names is then chosen, and each control is told as if a person had done it.
export function choices(controls, { history = globalThis.history, location = globalThis.location, wait = 300 } = {}) {
  const group = c => !c.tagName, get = c => group(c) ? [...c].find(r => r.checked)?.value ?? '' : c.type === 'checkbox' ? c.checked ? 'yes' : 'no' : String(c.value), tell = (c, ...types) => { for (const t of types) c.dispatchEvent(new Event(t, { bubbles: true })); };
  const set = (c, v) => {
    if (group(c)) { const r = [...c].find(r => r.value === v && !r.disabled); if (r && !r.checked) { r.checked = true; tell(r, 'change'); } }
    else if (c.type === 'checkbox') { if (/^(yes|no)$/.test(v) && c.checked !== (v === 'yes')) { c.checked = v === 'yes'; tell(c, 'change'); } }
    else if (c.tagName === 'SELECT') { if ([...c.options].some(o => o.value === v) && c.value !== v) { c.value = v; tell(c, 'change'); } }
    else { const n = parseFloat(v); if (Number.isFinite(n) && n >= +c.min && n <= +c.max && String(c.value) !== v) { c.value = v; tell(c, 'input', 'change'); } }      // a slider or a number: nothing outside its range
  };
  const all = Object.entries(controls), start = Object.fromEntries(all.map(([k, c]) => [k, get(c)])), asked = new URLSearchParams(location.hash.slice(1)); let due = 0;
  const write = () => { const q = new URLSearchParams(); for (const [k, c] of all) if (get(c) !== start[k]) q.set(k, get(c)); const h = q.toString(); try { history.replaceState(history.state, '', location.pathname + location.search + (h ? `#${h}` : '')); } catch { /* a browser that allows only so many changes a minute */ } };
  const soon = () => { clearTimeout(due); due = setTimeout(write, wait); };
  for (const [k, c] of all) { if (asked.has(k)) set(c, asked.get(k)); for (const e of group(c) ? c : [c]) for (const t of ['change', 'input']) e.addEventListener(t, soon); } write(); return { write };
}

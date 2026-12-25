// "Together": where this big screen stands, at home or in a bar, café or at an event. The answer sets the page up: in a bar its name and the best scores stay in view for guests who are not playing.
// The page asks it as what it changes: who the high scores are for, just friends or all guests.
// Nobody is asked at first: a screen is for friends until somebody says otherwise. When it is used on many evenings it asks, as it may well stand in a bar; a link on the first page to change the answer shows only on a screen set up for a bar; for friends it is hidden for now (gate in together.js). Whoever sets up a bar need not wait for that: together.html?venue or ?venue=Bar%20Sakura asks for the name at once (asksVenue). No page links to it.
// Everything lies in this browser alone (localStorage, 'together-where'): the answer, the name, whether the screen may sound there (still: it may not; then only the phones do), the day it was first set up for a bar and the days on which a room was opened. Nothing is sent. Whoever changes that has to change what the page says about it too (`where.kept`).
import { t as tr } from './texts.js';
export const KEY = 'together-where', OFTEN = 8, WITHIN = 31, REST = 90, LONG = 30;      // asked after OFTEN evenings WITHIN so many days, then not for REST days. LONG: letters of a name
export const cleaned = s => [...String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').replace(/\p{C}/gu, '').trim()].slice(0, LONG).join('').trim();
// An evening ends at six in the morning: who plays past midnight has still played on one.
export const eveningOf = (d = new Date()) => { const e = new Date(d.getTime() - 6 * 36e5); return Math.round(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / 864e5); };
// The hidden link: the name it brings, '' if it brings none, null if it is not that link.
export const asksVenue = search => { const v = new URLSearchParams(search).get('venue'); return v === null ? null : cleaned(v); };
export function createWhere(store, evening = eveningOf) {
  let o = {}; try { o = JSON.parse(store.get()) ?? {}; } catch { /* not ours */ } const whole = Number.isInteger;
  let kind = o.kind === 'venue' ? 'venue' : 'home', name = cleaned(o.name), still = o.still === true, since = whole(o.since) ? o.since : null, again = whole(o.again) ? o.again : null, days = Array.isArray(o.days) ? o.days.filter(whole).slice(-WITHIN) : [];
  const save = () => store.set(JSON.stringify({ kind, name, still, since, again, days })), recent = () => days.filter(d => d > evening() - WITHIN && d <= evening()), often = () => kind === 'home' && recent().length >= OFTEN && (again === null || evening() - again >= REST);
  return {
    get kind() { return kind; }, get name() { return kind === 'venue' ? name : ''; }, get typed() { return name; }, get sound() { return kind !== 'venue' || !still; }, get since() { return kind === 'venue' ? since : null; }, get evenings() { return recent().length; }, get ask() { return often(); },
    set(k, n = name, sound = !still) { if (often()) again = evening(); kind = k; name = cleaned(n); still = !sound; if (k === 'venue') since ??= evening(); save(); }, opened() { days = [...new Set([...recent(), evening()])]; save(); },
  };
}

// ---- on the page ----
// sheet: makes a page of the big screen. first(key, n): the best of a list, as { names, points }.
export function showWhere(where, { room, sheet, first }) {
  const el = (tag, text, more = {}) => Object.assign(document.createElement(tag), text === undefined ? {} : { textContent: text }, more); let bar = null;
  const choice = (key, on, onclick) => { const b = el('button', undefined, { type: 'button', onclick }); b.append(el('b', tr(`together.where.${key}`)), el('span', tr(`together.where.${key}About`))); b.setAttribute('aria-pressed', on); return b; };
  function named(then, { head = 'together.where.venue', name = where.typed, more = [] } = {}) {
    const f = el('form', undefined, { className: 'naming' }), i = el('input', undefined, { type: 'text', maxLength: LONG, value: name, autocomplete: 'off' }), l = el('label', tr('together.where.name')), t = el('label', undefined, { className: 'tick3' }), box = el('input', undefined, { type: 'checkbox', checked: where.kind !== 'venue' || where.sound }),  go = el('div', undefined, { className: 'go' }), save = el('button', tr('together.where.done'), { type: 'submit', className: 'main' }); l.append(i); t.append(box, el('span', tr('together.where.sound')), el('small', tr('together.where.soundAbout'))); go.append(save); f.append(l, t, go); f.onsubmit = e => { e.preventDefault(); where.set('venue', i.value, box.checked); then(); };
    room.replaceChildren(sheet(el('h1', tr(head)), f, ...more)); (name && more.length ? save : i).focus();
  }
  return {
    // Shows the question in place of the first page; then() goes on when it is answered.
    ask(then) {
      const often = where.ask, both = el('div', undefined, { className: 'wheres' }); both.append(choice('home', where.kind === 'home', () => { where.set('home'); then(); }), choice('venue', where.kind === 'venue', () => named(then)));
      room.replaceChildren(sheet(el('h1', tr(often ? 'together.where.often' : 'together.where')), el('p', [...often ? [tr('together.where')] : [], tr('together.where.about')].join(tr('join.text')), { className: 'lead' }), both, el('p', tr('together.where.kept'), { className: 'small' }))); both.firstChild.focus();
    },
    // The hidden link. A name in it is only filled in, and one press saves it: opening a link alone changes nothing.
    register: (name, then) => named(then, { head: 'together.where.register', name: name || where.typed, more: [el('p', tr('together.where.kept'), { className: 'small' })] }),
    change: then => el('button', `${tr('together.where.set')}: ${where.kind === 'venue' ? where.name || tr('together.where.venue') : tr('together.where.home')}`, { type: 'button', className: 'quiet', onclick: then }),
    // The line along the lower edge of the open room in a bar. key: the list of the chosen song, null in free style, undefined for no line at all.
    line(key) {
      if (where.kind !== 'venue' || key === undefined) { bar?.remove(); bar = null; document.body.classList.remove('lined'); return; } if (!bar) { bar = el('div', undefined, { className: 'venue' }); document.body.append(bar); }
      const top = key ? first(key, 3) : []; bar.replaceChildren(...where.name ? [el('b', where.name)] : [], ...key ? [el('span', tr(top.length ? 'together.best' : 'together.best.none'), { className: 'small' })] : [], ...top.map((e, i) => { const s = el('span'); s.append(el('i', `${i + 1}.`), ` ${e.names} `, el('strong', e.points)); return s; })); bar.hidden = !bar.childNodes.length; document.body.classList.toggle('lined', !bar.hidden);
    },
  };
}

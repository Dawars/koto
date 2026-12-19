// Koto concerts and organisers in Hungary: a panel inside the game, only for players who seem to be there.
// It opens from one line under the result after a song that went well. The guess never leaves the page, and nothing is stored. Needs concerts.css.

// The time zone decides, because it says where someone is: an English browser in Budapest should see the list, a Hungarian one
// in London can't easily go. Language only counts when the browser hides its zone (privacy modes report none, or UTC).
export function looksHungarian({ timeZone, languages } = {}) {
  if (timeZone === 'Europe/Budapest') return true;
  if (timeZone && !/^(Etc\/)?(UTC|GMT|Unknown)$/.test(timeZone)) return false;
  return /^hu(-|$)/i.test([].concat(languages ?? [])[0] ?? '');
}
// On the developer's own computer the line always shows; ?concerts=no shows what other places see. Published pages are never on localhost.
const DEBUG = globalThis.location?.hostname === 'localhost' && !/[?&]concerts=no\b/.test(location.search);

const day = e => /^\d{4}-\d\d-\d\d(T\d\d:\d\d|$)/.test(e?.start) && !isNaN(Date.parse(e.start.slice(0, 10))) ? e.start.slice(0, 10) : '';

// Events from today on, earliest first. Both sides are calendar days in Hungary, so tonight's concert stays all day.
export function upcoming(events, now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en', { timeZone: 'Europe/Budapest', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(now)).map(x => [x.type, x.value]));
  const today = `${p.year}-${p.month}-${p.day}`;
  return (Array.isArray(events) ? events : []).filter(e => e?.title && day(e) >= today).sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0));
}
// The line under the result: only where something is listed, only after a song that went well, and once per visit.
export const hintNow = ({ near, pct, shown }) => !!near && pct >= 50 && !shown;

const TEXT = {
  hu: {
    title: 'Kotokoncertek Magyarországon', soon: 'Közelgő koncertek', none: d => `Most nem tudunk meghirdetett kotokoncertről Magyarországon (utoljára ellenőrizve: ${d}).`,
    follow: 'Kiket érdemes követni?', notDates: 'Ezek nem meghirdetett időpontok, hanem szervezők és előadók, akiknek már volt közük magyarországi kotokoncerthez.',
    ask: 'Kotokoncertet szervezel, vagy tudsz egyről?', tell: 'Írj nekünk', why: 'A helyet a böngésződ időzónájából vagy nyelvéből tippeljük meg. Ez a tipp nem hagyja el a böngésződet.',
    next: (d, c) => `Hallgass kotót élőben: ${d}, ${c}`, real: 'Hallgass kotót élőben is!', other: 'English', back: 'Vissza',
  },
  en: {
    title: 'Koto concerts in Hungary', soon: 'Coming up', none: d => `We don't know of any announced koto concert in Hungary right now (last checked ${d}).`,
    follow: 'Who to follow', notDates: 'These are not dated events, but organisers and performers who have been part of koto concerts in Hungary.',
    ask: 'Organising a koto concert, or know of one?', tell: 'Contact us', why: 'The place is a guess from your browser’s time zone or language. That guess never leaves your browser.',
    next: (d, c) => `Hear a koto live: ${d}, ${c}`, real: 'Now hear a real koto live', other: 'Magyar', back: 'Back',
  },
};

const make = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter(Boolean)); return n; };
const link = (text, url, cls = 'kc-link') => { if (!/^(https?:\/\/|mailto:)/i.test(url ?? '')) return make('span', '', text); const a = make('a', cls, text); a.href = url; if (/^http/i.test(url)) { a.target = '_blank'; a.rel = 'noopener'; } return a; };
const button = (text, act, cls) => { const b = make('button', cls, text); b.type = 'button'; b.onclick = act; return b; };

// box: the panel. hint: the line under the result. Returns after(percent), to be called when a song has ended. Elsewhere, or without data, nothing shows.
export async function concerts({ box, hint }) {
  const languages = [].concat(navigator.languages ?? navigator.language ?? []), near = DEBUG || looksHungarian({ timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, languages });
  if (!near) return () => { /* nothing to show here */ };
  const reply = await fetch(new URL('./concerts.json', import.meta.url)); if (!reply.ok) throw new Error(`concerts.json: ${reply.status}`); const data = await reply.json();
  let lang = languages.some(l => /^hu(-|$)/i.test(l)) ? 'hu' : 'en', shown = false;
  const say = v => String((v && typeof v === 'object' ? v[lang] ?? v.hu : v) ?? ''), date = (d, o = { year: 'numeric' }) => { const x = new Date(d); return isNaN(x) ? '?' : x.toLocaleDateString(lang === 'hu' ? 'hu-HU' : 'en-GB', { timeZone: 'UTC', month: 'long', day: 'numeric', ...o }); };
  function draw() {
    const t = TEXT[lang], events = upcoming(data.events), follow = data.follow ?? [], heading = make('h2', '', t.title); heading.id = 'kc-title';
    const swap = button(t.other, () => { lang = lang === 'hu' ? 'en' : 'hu'; draw(); box.querySelector('button').focus({ preventScroll: true }); }); swap.lang = lang === 'hu' ? 'en' : 'hu'; box.lang = lang;
    const contact = make('div', 'kc-ask', make('p', '', t.ask), link(t.tell, data.contact, 'button'));
    box.replaceChildren(...[make('div', 'kc-head', heading, make('div', 'go', swap, button(t.back, close, 'main'))),
      events.length ? make('h3', '', t.soon) : make('p', 'kc-strong', t.none(date(data.checked))), !events.length && contact,
      events.length && make('ul', 'kc-list', ...events.map(e => make('li', '', make('p', 'kc-strong', [date(day(e), { weekday: 'long', year: 'numeric' }), e.start.slice(11, 16)].filter(Boolean).join(', ')), make('h4', '', link(say(e.title), e.link)), make('p', '', [e.venue, e.city].map(say).filter(Boolean).join(', ')), e.performer && make('p', '', say(e.performer))))),
      events.length && contact, follow.length && make('div', '', make('h3', '', t.follow), make('p', '', t.notDates)),
      follow.length && make('ul', 'kc-list', ...follow.map(f => make('li', '', make('h4', '', link(say(f.name), f.link)), make('p', '', say(f.text))))), make('p', 'kc-why', t.why)].filter(Boolean));
  }
  // The panel takes the place of the result, and gives it back.
  const from = hint.closest('.menu');
  function open() { draw(); from.hidden = true; box.hidden = false; box.scrollTop = 0; box.parentElement.scrollIntoView({ block: 'start' }); box.querySelector('.main').focus({ preventScroll: true }); }
  function close() { box.hidden = true; from.hidden = false; hint.focus(); }
  box.addEventListener('keydown', e => { if (e.code === 'Escape') { e.stopPropagation(); close(); } });
  hint.onclick = open;
  return pct => { const e = upcoming(data.events)[0]; hint.hidden = !hintNow({ near, pct, shown: shown && !DEBUG }); if (hint.hidden) return; shown = true; hint.lang = lang; hint.textContent = e ? TEXT[lang].next(date(day(e), {}), say(e.city)) : TEXT[lang].real; };
}

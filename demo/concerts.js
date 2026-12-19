// "Hear a real koto": concerts and organisers in Hungary, for visitors whose browser looks Hungarian. Needs concerts.css.
// Nothing about the visitor leaves the page; the only thing ever stored is the choice to hide this section.
const HIDDEN = 'kc-hidden';
// On the developer's own computer the section always shows, even after "hide". Published pages are never on localhost.
const ALWAYS_SHOW = globalThis.location?.hostname === 'localhost';

// The time zone decides, because it says where someone is: an English browser in Budapest should see this, a Hungarian one
// in London can't easily go. Language only counts when the browser hides its zone (privacy modes report none, or UTC).
export function looksHungarian({ timeZone, languages } = {}) {
  if (timeZone === 'Europe/Budapest') return true;
  if (timeZone && !/^(Etc\/)?(UTC|GMT|Unknown)$/.test(timeZone)) return false;
  return /^hu(-|$)/i.test([].concat(languages ?? [])[0] ?? '');
}

const day = e => /^\d{4}-\d\d-\d\d(T\d\d:\d\d|$)/.test(e?.start) && !isNaN(Date.parse(e.start.slice(0, 10))) ? e.start.slice(0, 10) : '';

// Events from today on, earliest first. Both sides are calendar days in Hungary, so tonight's concert stays all day.
export function upcoming(events, now = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en', { timeZone: 'Europe/Budapest', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(now)).map(x => [x.type, x.value]));
  const today = `${p.year}-${p.month}-${p.day}`;
  return (Array.isArray(events) ? events : []).filter(e => e?.title && day(e) >= today).sort((a, b) => (a.start < b.start ? -1 : a.start > b.start ? 1 : 0));
}

const TEXT = {
  hu: {
    title: 'Hallgass kotót élőben!', lead: 'Ha Magyarországon vagy, vagy éppen ide készülsz, keress egy koncertet: a koto élőben egészen más élmény, mint képernyőn keresztül.',
    soon: 'Közelgő koncertek', none: d => `Most nem tudunk meghirdetett kotokoncertről Magyarországon (utoljára ellenőrizve: ${d}). A következőt az alábbi szervezőknél és előadóknál érdemes figyelni.`,
    follow: 'Kiket érdemes követni?', notDates: 'Ezek nem meghirdetett időpontok, hanem szervezők és előadók, akiknek már volt közük magyarországi kotokoncerthez.',
    why: 'Ez a rész a böngésződ időzónája vagy nyelve alapján jelenik meg. Ez csak tipp, és semmit sem küldünk el rólad.', hide: 'Elrejtés', other: 'English',
  },
  en: {
    title: 'Hear a koto live!', lead: 'If you are in Hungary, or on your way there, look for a concert: a koto in the room is a very different thing from a koto on a screen.',
    soon: 'Coming up', none: d => `We don't know of any announced koto concert in Hungary right now (last checked ${d}). The organisers and performers below are the ones to watch for the next one.`,
    follow: 'Who to follow', notDates: 'These are not dated events, but organisers and performers who have been part of koto concerts in Hungary.',
    why: 'This section appears because of your browser’s time zone or language. It is only a guess, and nothing about you is sent anywhere.', hide: 'Hide this', other: 'Magyar',
  },
};

const make = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids.filter(Boolean)); return n; };
const link = (text, url) => { if (!/^https?:\/\//i.test(url ?? '')) return make('span', '', text); const a = make('a', 'kc-link', text); a.href = url; a.target = '_blank'; a.rel = 'noopener'; return a; };
const button = (text, act) => { const b = make('button', 'kc-button', text); b.type = 'button'; b.onclick = act; return b; };

function draw(element, data, lang) {
  const t = TEXT[lang], say = v => String((v && typeof v === 'object' ? v[lang] ?? v.hu : v) ?? ''), events = upcoming(data.events), follow = (Array.isArray(data.follow) ? data.follow : []).filter(f => f?.name);
  const date = (d, o) => { const x = new Date(d); return isNaN(x) ? '?' : x.toLocaleDateString(lang === 'hu' ? 'hu-HU' : 'en-GB', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric', ...o }); };
  const swap = button(t.other, () => { draw(element, data, lang === 'hu' ? 'en' : 'hu'); element.querySelector('.kc-button').focus(); }); swap.lang = lang === 'hu' ? 'en' : 'hu';
  const hide = button(t.hide, () => { try { localStorage.setItem(HIDDEN, '1'); } catch { /* storage is off: hidden for this visit only */ } element.replaceChildren(); element.hidden = true; });
  const heading = make('h2', 'kc-title', t.title); heading.id = 'kc-title';
  const box = make('section', 'kc-section', make('div', 'kc-head', heading, make('div', 'kc-tools', swap, hide)), make('p', 'kc-lead', t.lead),
    events.length ? make('h3', 'kc-subtitle', t.soon) : make('p', 'kc-none', t.none(date(data.checked))),
    events.length && make('ul', 'kc-list', ...events.map(e => make('li', 'kc-card',
      make('p', 'kc-when', [date(day(e), { weekday: 'long' }), e.start.slice(11, 16)].filter(Boolean).join(', ')),
      make('h4', 'kc-name', link(say(e.title), e.link)), make('p', 'kc-text', [e.venue, e.city].map(say).filter(Boolean).join(', ')), e.performer && make('p', 'kc-text', say(e.performer))))),
    follow.length && make('h3', 'kc-subtitle', t.follow), follow.length && make('p', 'kc-text', t.notDates),
    follow.length && make('ul', 'kc-list', ...follow.map(f => make('li', 'kc-card', make('h4', 'kc-name', link(say(f.name), f.link)), make('p', 'kc-text', say(f.text))))),
    make('p', 'kc-why', t.why));
  box.lang = lang; box.setAttribute('aria-labelledby', 'kc-title'); element.replaceChildren(box); element.hidden = false;
}

// Fills the element, or leaves it empty and hidden. Never throws.
export async function mountConcerts(element) {
  if (!element) return;
  element.hidden = true;
  try {
    if (!ALWAYS_SHOW && !looksHungarian({ timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, languages: navigator.languages ?? navigator.language })) return;
    try { if (!ALWAYS_SHOW && localStorage.getItem(HIDDEN)) return; } catch { /* storage is off: show it */ }
    const reply = await fetch(new URL('./concerts.json', import.meta.url)); if (!reply.ok) return;
    const data = await reply.json(); if (data && (upcoming(data.events).length || data.follow?.length)) draw(element, data, 'hu');
  } catch (e) { element.replaceChildren?.(); element.hidden = true; console.warn('concerts:', e); }
}

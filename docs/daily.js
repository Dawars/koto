// The daily phrase: about 25 seconds of one song, chosen from the date, the same for everybody on that day. Three tries, the best one counts. A calendar marks the days that were played and leaves the others blank: no run of days to keep, no reminder, nothing to lose.
export const TRIES = 3, KEEP = 60, SHOWN = 14;      // tries a day; days that are remembered; days the calendar shows
const two = n => String(n).padStart(2, '0');
// A day as the player's own calendar has it: its name, and its number counted from 1 January 2026.
export const dayOf = (date = new Date()) => ({ key: `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`, n: Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(2026, 0, 1)) / 864e5) });
// Which phrase belongs to day n. The songs take turns, in steps of five so that neighbours in the list are days apart, and each time a song comes round its next part is due.
export function phraseOf(n, songs) { const m = ((n % 1e6) + 1e6) % 1e6, p = songs[m * 5 % songs.length], parts = Math.max(1, Math.round(p.seconds / 25)), k = (Math.floor(m / songs.length) + m % songs.length) % parts, len = p.seconds / parts; return { song: p.id, from: k * len, to: (k + 1) * len, part: k + 1, parts }; }
// That part of the song as a little song of its own.
export const cut = (p, from, to, lead = 1.4) => { const notes = p.notes.filter(n => n.t >= from && n.t < to).map(n => ({ ...n })), t0 = (notes.length ? Math.min(...notes.map(n => n.t)) : from) - lead; for (const n of notes) n.t -= t0; return { ...p, title: `${p.title}, daily`, notes, seconds: (notes.length ? Math.max(...notes.map(n => n.t)) : 0) + 1.6 }; };
// What is kept: for each day the best bloom in percent and the tries, as { '2026-12-20': [92, 2] }. A try beyond the third is practice and changes nothing.
export function count(days, key, pct) { const [best, tries] = days[key] ?? [0, 0]; if (tries >= TRIES) return { days, best, tries, counted: false }; const now = { ...days, [key]: [Math.max(best, pct), tries + 1] }, keys = Object.keys(now).sort(); for (const k of keys.slice(0, Math.max(0, keys.length - KEEP))) delete now[k]; return { days: now, best: Math.max(best, pct), tries: tries + 1, counted: true }; }
// The last days up to today, oldest first: [key, best or null].
export const lastDays = (days, today = new Date(), n = SHOWN) => Array.from({ length: n }, (_, i) => { const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (n - 1 - i)), key = dayOf(d).key; return [key, days[key]?.[0] ?? null]; });

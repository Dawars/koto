// Checks who gets the list of concerts, when the line under the result shows, and which events are kept: node test/concerts.test.mjs
import { looksHungarian, upcoming, hintNow, concerts } from '../concerts.js'; import { readFileSync } from 'node:fs';
let bad = 0; const check = (ok, t) => { console.log(ok ? 'ok  ' : 'FAIL', t); if (!ok) bad++; };
check(looksHungarian({ timeZone: 'Europe/Budapest', languages: ['en-US', 'en'] }), 'Budapest time zone, English browser: shown');
check(looksHungarian({ timeZone: 'Europe/Budapest', languages: ['hu-HU'] }), 'Budapest time zone, Hungarian browser: shown');
check(!looksHungarian({ timeZone: 'Europe/London', languages: ['hu-HU', 'en'] }), 'Hungarian language abroad: not shown');
check(looksHungarian({ timeZone: 'UTC', languages: ['hu'] }) && looksHungarian({ languages: ['hu-HU'] }), 'time zone hidden, Hungarian browser: shown');
check(!looksHungarian({ timeZone: 'UTC', languages: ['en', 'hu'] }), 'time zone hidden, Hungarian only second: not shown');
check(!looksHungarian({ timeZone: 'America/New_York', languages: ['en-US'] }), 'unrelated visitor: not shown');
check(!looksHungarian({}) && !looksHungarian() && !looksHungarian({ languages: ['hup'] }), 'nothing known, or another language starting with "hu": not shown');

const ev = (title, start) => ({ title, start }), names = (list, now) => upcoming(list, new Date(now)).map(e => e.title).join();
const list = [ev('next year', '2027-03-06T18:00+01:00'), ev('tonight', '2026-12-19T19:00+01:00'), ev('yesterday', '2026-12-18T19:00+01:00'), ev('today, no time', '2026-12-19')];
check(names(list, '2026-12-19T10:00+01:00') === 'today, no time,tonight,next year', 'past dropped, later today kept, earliest first');
check(names(list, '2026-12-19T23:30+01:00').includes('tonight') && names(list, '2026-12-20T00:30+01:00') === 'next year', 'the day ends at midnight in Hungary, not in UTC');
check(names(list, '2028-01-01T00:00Z') === '', 'all past: none left');
check([undefined, null, {}, 'x', [null, {}, ev('x', 'soon'), ev('x', '2027-99-99'), ev('', '2027-01-01')]].every(x => upcoming(x, new Date('2026-12-19')).length === 0), 'missing or broken data: no events, no error');

const data = JSON.parse(readFileSync(new URL('../concerts.json', import.meta.url))), real = /^\d{4}-\d\d-\d\d$/;
check(data.events.every(e => upcoming([e], new Date('2000-01-01')).length && e.city && e.venue && e.performer && /^https:/.test(e.link) && real.test(e.checked)), `concerts.json: all ${data.events.length} events complete`);
check(data.follow.length && data.follow.every(f => f.name.hu && f.name.en && f.text.hu && f.text.en && /^https:/.test(f.link) && /^https:/.test(f.source) && real.test(f.checked)), `concerts.json: all ${data.follow.length} organisers complete, in both languages`);
console.log('    still to come today:', upcoming(data.events).length);

check(/^(https:\/\/|mailto:)/.test(data.contact), 'concerts.json: a way to contact us');
check(hintNow({ near: true, pct: 50, shown: false }) && !hintNow({ near: true, pct: 49, shown: false }), 'line under the result: only after a song that went well');
check(!hintNow({ near: true, pct: 100, shown: true }) && !hintNow({ near: false, pct: 100, shown: false }), 'line under the result: once per visit, and never where nothing is listed');

// Without the list (fetch cannot read files here) nothing may appear, and play.js catches the error. Elsewhere nothing is even fetched.
const zone = Intl.DateTimeFormat.prototype.resolvedOptions, at = z => { Intl.DateTimeFormat.prototype.resolvedOptions = function () { return { ...zone.call(this), timeZone: z }; }; }, hint = { hidden: true };
at('Europe/Budapest'); let failed = false; try { await concerts({ box: {}, hint }); } catch { failed = true; } check(failed && hint.hidden, 'no data: no line');
at('Europe/Berlin'); const after = await concerts({ box: {}, hint }); after(100); check(hint.hidden, 'elsewhere: nothing is loaded and no line shows, however good the song');
process.exit(bad ? 1 : 0);

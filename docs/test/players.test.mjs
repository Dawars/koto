// Checks the numbers in the game, with the real counter (../../counter/worker.js) running on this computer: node test/players.test.mjs
import { counted, totals, company, players } from '../players.js'; import { local } from '../../counter/local.mjs'; import { Counter } from '../../counter/worker.js';
let bad = 0; const check = (ok, text) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${text}`); if (!ok) bad++; }, pause = ms => new Promise(r => setTimeout(r, ms)), until = async f => { for (let i = 0; i < 100 && !f(); i++) await pause(20); return !!f(); };
check(counted({ hostname: 'dawars.me' }) && !counted({ hostname: 'example.com' }) && !counted({ hostname: 'localhost' }) && counted({ hostname: 'localhost', search: '?counter' }), 'only the real page counts, others never call anything');
check(totals({ songs: 0, visits: 1 }) === '1 visit' && totals({ songs: 1234, visits: 5000 }) === '1,234 songs played · 5,000 visits' && totals({}) === '', 'totals as text, nothing for zero');
check(company(0) === '' && company(1) === '' && company(2) === '2 others are playing now', 'others only from two on');

const port = 8139, home = `http://localhost:${port}`, base = `${home}/koto/live/`, counter = await local(port), clock = Date.now; let ahead = 0; Date.now = () => clock() + ahead;
const now = async () => (await fetch(`${base}now`)).json(), status = (path, o) => fetch(base + path, o).then(r => r.status);
check(await status('visit', { method: 'POST' }) === 403 && await status('visit', { method: 'POST', headers: { origin: 'https://example.com' } }) === 403 && await status('visit') === 404 && await status('other') === 404 && (await now()).visits === 0, 'a visit only counts from the own page');

// Each player is the real code of the page, with the parts of a browser that it needs. Node's WebSocket takes the origin as a header.
class Socket extends WebSocket { constructor(url) { super(url, { headers: { origin: home } }); } }
const page = () => Object.assign(new EventTarget(), { hidden: false }), join = (every = 60_000) => { const p = page(), total = {}, others = [{}], me = players({ total, others }, { base, Socket, page: p, every, get: (u, o) => fetch(u, { ...o, headers: { origin: home } }) }); return { ...me, p, total, others: others[0], turn: hidden => { p.hidden = hidden; p.dispatchEvent(new Event('visibilitychange')); } }; };
const [a, b, c] = [join(), join(), join()]; await until(() => counter.kept.get('visits') === 3); check((await now()).visits === 3 && (await now()).playing === 0, 'three visits, nobody plays in the menu');
check(await until(() => a.numbers()?.visits >= 1) && a.numbers().songs === 0 && a.numbers().playing === 0, 'debug mode gets every number, also zeros');
check(await until(() => /visit/.test(a.total.textContent)) && a.others.hidden, 'the menu shows the visits, and nothing about others');
[a, b, c].forEach(x => x.at(true)); check(await until(() => counter.wires.size === 3) && await until(() => a.others.textContent === '2 others are playing now'), 'three play: each sees two others');
a.song(); await pause(100); check((await now()).songs === 0, 'a song "finished" after a moment does not count'); ahead = 60_000; a.song(); await until(() => counter.kept.get('songs')); a.song(); await pause(100); check((await now()).songs === 1 && await until(() => /1 song played/.test(b.total.textContent)), 'a real one counts once, and everyone sees it');
c.turn(true); check(await until(() => counter.wires.size === 2) && await until(() => a.others.hidden), 'a hidden page is not playing'); c.turn(false); check(await until(() => counter.wires.size === 3), 'and is again when it comes back');
b.at(false); check(await until(() => counter.wires.size === 2), 'back in the menu: no longer playing'); b.at(false); b.at(true); b.at(true); await until(() => counter.wires.size === 3); check((await now()).playing === 3, 'never counted twice');
ahead = 400_000; const d = join(50); d.at(true); await until(() => counter.wires.size >= 1 && [...counter.wires].some(w => w.pinged)); check((await now()).playing === 1, 'who gave no sign for minutes is gone, who gives one stays');
ahead = 0; const wrong = new WebSocket(`${base.replace('http', 'ws')}play`, { headers: { origin: 'https://example.com' } }); check(await new Promise(r => { wrong.onopen = () => r(false); wrong.onerror = () => r(true); }), 'other pages cannot join');
counter.stop(); await until(() => !counter.wires.size); d.at(true); d.song(); await pause(150); check(d.numbers() === null, 'the counter is gone: the page goes on without an error'); [a, b, c, d].forEach(x => x.stop());
Date.now = clock;

// A crowd: the numbers go out together, not at every change.
{ const all = new Set(), kept = new Map(), later = [], real = setTimeout; let sent = 0; globalThis.setTimeout = f => later.push(f);
  const crowd = new Counter({ setWebSocketAutoResponse() {}, getWebSockets: () => [...all], getWebSocketAutoResponseTimestamp: () => null, acceptWebSocket: w => all.add(w), storage: { get: async k => kept.get(k), put: async (k, v) => { kept.set(k, v); } } });
  globalThis.WebSocketPair = class { constructor() { let note; this[0] = {}; this[1] = { readyState: 1, send(t) { sent++; this.got = t; }, close() {}, serializeAttachment: x => { note = x; }, deserializeAttachment: () => note }; } };
  const ask = (what, method = 'GET') => crowd.fetch(new Request(`${base}${what}`, { method })); for (let i = 0; i < 100; i++) await ask('play'); const before = sent; for (let i = 0; i < 200; i++) await ask('play');
  check(before === 5050 && sent === before && later.length === 1, 'from a crowd on, joining sends nothing at once'); later.pop()(); await new Promise(setImmediate); check(sent === before + 300 && [...all].every(w => JSON.parse(w.got).playing === 300), 'then everybody hears the number together'); check(JSON.parse(await (await ask('visit', 'POST')).text()).playing === 300 && kept.get('visits') === 1, 'a visit still counts'); globalThis.setTimeout = real; }
process.exit(bad ? 1 : 0);

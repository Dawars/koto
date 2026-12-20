// The numbers in the game: visits, songs played, and how many others are playing now. They come from the small counter in ../counter, at live/ next to this page.
// The page sends only "a visit", "a song is finished" and, while someone plays, an open connection. Nothing about the person, and nothing is stored here. Without the counter the numbers stay hidden and the game is the same.
import { t as tr, num } from './texts.js';
const HOME = 'dawars.me', EVERY = 60_000;      // copies of the page on other addresses don't count; ms between looks at the menu, and between signs of life while playing
export const counted = ({ hostname, search = '' } = {}) => hostname === HOME || hostname === 'localhost' && /[?&]counter\b/.test(search);      // on localhost: node counter/local.mjs, then ?counter

const many = (n, one, more) => `${num(n)} ${n === 1 ? one : more}`;
export const totals = ({ songs, visits } = {}) => [songs > 0 && many(songs, tr('players.song'), tr('players.songs')), visits > 0 && many(visits, tr('players.visit'), tr('players.visits'))].filter(Boolean).join(' · ');
export const company = others => others >= 2 ? tr('players.others', { n: num(others) }) : '';      // one or nobody would only look lonely

// total, menuOthers, doneOthers: where the texts go. Returns at(playing), to be called when a game starts or ends, and song(), when one is finished.
export function players({ total, others }, { base = new URL('live/', location.href), Socket = WebSocket, get = fetch, page = document, every = EVERY } = {}) {
  let ws = null, want = false, last = null;
  const show = (n, mine) => { last = n; total.textContent = totals(n); total.hidden = !total.textContent; for (const e of others) { e.textContent = company(n.playing - mine); e.hidden = !e.textContent; } };
  const ask = (what, method) => get(new URL(what, base), { method, cache: 'no-store', credentials: 'omit' }).then(r => r.ok ? r.json() : null).then(n => { if (ws) return; if (n) show(n, 0); else last = null; }).catch(() => { if (!ws) last = null; /* offline, or the counter is full for today */ });
  function join() {
    if (ws || !want || page.hidden) return; const mine = ws = new Socket(new URL('play', base).href.replace(/^http/, 'ws'));
    mine.onmessage = e => { if (mine === ws && e.data !== 'pong') show(JSON.parse(e.data), 1); }; mine.onclose = () => { if (mine === ws) ws = last = null; };
  }
  const leave = () => { const old = ws; ws = null; old?.close(); };
  page.addEventListener('visibilitychange', () => { if (page.hidden) leave(); else if (want) join(); else ask('now', 'GET'); });
  const timer = setInterval(() => { if (page.hidden) return; if (want && !ws) join(); else if (ws?.readyState === 1) ws.send('ping'); else if (!want) ask('now', 'GET'); }, every);
  ask('visit', 'POST');
  return { at: playing => { want = playing; if (want) join(); else leave(); }, song: () => { if (ws?.readyState === 1) ws.send('song'); }, numbers: () => last,      // { visits, songs, playing } as the counter last said them, with oneself among the players; null without an answer
    stop: () => { clearInterval(timer); leave(); } };
}

// Lets the game start without a connection after the first visit, and makes it installable. The rule is simple on purpose: while there is a connection, everything comes from the network, exactly as without this file, and a copy is kept. Only when the network fails does the copy answer.
// So nobody ever plays an old version while online, and there is nothing to update by hand. A file with a new address (?v=time of publishing) replaces its older copies.
// Not kept: other sites, anything that is not a plain GET, and live/, the counter of visits.
const CACHE = 'koto-1';
const ours = req => { const u = new URL(req.url); return req.method === 'GET' && u.origin === self.location.origin && u.pathname.startsWith(new URL('./', self.location).pathname) && !u.pathname.includes('/live/') && !req.headers?.get?.('range'); };
async function keep(req, res) {
  if (!res || !res.ok || res.type === 'opaque') return; const cache = await caches.open(CACHE), path = new URL(req.url).pathname;
  for (const k of await cache.keys()) if (new URL(k.url).pathname === path && k.url !== req.url) await cache.delete(k);      // older versions of this file
  await cache.put(req, res);
}
const answer = req => fetch(req).then(res => { keep(req, res.clone()).catch(() => {}); return res; }, async () => (await caches.match(req)) ?? (req.mode === 'navigate' ? await caches.match(new URL('play.html', self.location).href, { ignoreSearch: true }) : undefined) ?? Response.error());
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== CACHE && k.startsWith('koto-')) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => { if (ours(e.request)) e.respondWith(answer(e.request)); });
// The first visit loaded its files before this worker was there: the page sends their addresses, and they are fetched once more (from the browser's own store, mostly) and kept.
self.addEventListener('message', e => { const list = e.data?.keep; if (Array.isArray(list)) e.waitUntil?.(Promise.all(list.slice(0, 300).map(u => { const req = new Request(u); return ours(req) ? fetch(req).then(res => keep(req, res)).catch(() => {}) : null; }))); });

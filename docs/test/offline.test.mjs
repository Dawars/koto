// Checks of the offline copy (sw.js) and of what makes the game installable. node test/offline.test.mjs
import { readFileSync, existsSync } from 'node:fs'; import vm from 'node:vm';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; }, here = f => new URL('../' + f, import.meta.url), SITE = 'https://dawars.me/koto/';
// a pretend browser: a network that can fail, and a store of copies
function world() {
  const store = new Map(), on = {}, net = { up: true, files: new Map(), asked: [] };
  const cache = { keys: async () => [...store.keys()].map(u => new Request(u)), put: async (req, res) => { store.set(req.url, await res.text()); }, delete: async req => store.delete(req.url ?? req), match: async (req, o) => { const u = req.url ?? req; for (const [k, v] of store) if (k === u || o?.ignoreSearch && k.split('?')[0] === u.split('?')[0]) return new Response(v); } };
  const self = { location: new URL(SITE + 'sw.js'), addEventListener: (t, f) => { on[t] = f; }, skipWaiting() {}, clients: { claim: async () => {} } };
  const ctx = vm.createContext({ self, URL, Request, Response, Promise, Array, caches: { open: async () => cache, keys: async () => ['koto-0', 'koto-1', 'other'], delete: async k => { net.dropped = [...(net.dropped ?? []), k]; }, match: cache.match }, fetch: async req => { net.asked.push(req.url); if (!net.up) throw new TypeError('offline'); const body = net.files.get(req.url); return body === undefined ? new Response('no', { status: 404 }) : new Response(body); } });
  vm.runInContext(readFileSync(here('sw.js'), 'utf8'), ctx);
  const get = async (url, init) => { let reply; on.fetch({ request: new Request(url, init), respondWith: p => { reply = p; } }); if (!reply) return null; const r = await reply; await new Promise(r => setTimeout(r, 5)); return r.type === 'error' ? 'error' : r.ok ? await r.text() : `status ${r.status}`; };
  return { store, on, net, get };
}
{ const w = world(), { net, store, get } = w; net.files.set(SITE + 'play.html', 'page 1'); net.files.set(SITE + 'play.js?v=1', 'code 1'); net.files.set(SITE + 'notes.mp3', 'sound');
  ok(await get(SITE + 'play.html') === 'page 1' && await get(SITE + 'play.js?v=1') === 'code 1' && store.size === 2, 'online: files come from the network, and a copy is kept');
  net.files.set(SITE + 'play.html', 'page 2'); ok(await get(SITE + 'play.html') === 'page 2' && store.get(SITE + 'play.html') === 'page 2', 'online: a changed file is seen at once, never the old copy');
  net.files.set(SITE + 'play.js?v=2', 'code 2'); await get(SITE + 'play.js?v=2'); ok(store.has(SITE + 'play.js?v=2') && !store.has(SITE + 'play.js?v=1') && store.size === 2, 'a file with a new address replaces its older copy');
  ok(await get(SITE + 'nothing.js') === 'status 404' && store.size === 2, 'a missing file is not kept');
  ok(await get('https://example.org/x.js') === null && await get(SITE + 'live/now') === null && await get(SITE + 'play.html', { method: 'POST' }) === null && await get('https://dawars.me/other/page.html') === null, 'other sites, the counter and anything but a plain GET are left alone');
  await w.on.message({ data: { keep: [SITE + 'notes.mp3', 'https://example.org/y', SITE + 'live/visit'] }, waitUntil: p => { w.wait = p; } }); await w.wait; ok(store.get(SITE + 'notes.mp3') === 'sound' && store.size === 3, 'what the first visit loaded before the worker was there is kept too');
  net.up = false; ok(await get(SITE + 'play.html') === 'page 2' && await get(SITE + 'play.js?v=2') === 'code 2' && await get(SITE + 'notes.mp3') === 'sound', 'offline: the copies answer');
  ok(await get(SITE + 'room.js') === 'error', 'offline: a file that was never loaded fails as it would without the worker');
  const open = async url => { let reply; w.on.fetch({ request: { url, method: 'GET', mode: 'navigate', headers: new Headers() }, respondWith: p => { reply = p; } }); return (await reply).text(); }; ok(await open(SITE + 'play.html?from=home') === 'page 2' && await open(SITE) === 'page 2', 'offline: opening the site in any way shows the game');
  let done; await w.on.activate({ waitUntil: p => { done = p; } }); await done; ok(net.dropped?.join() === 'koto-0', 'a new worker clears the store of an older one, and nothing of other pages'); }
// installable: a manifest with what browsers ask for
{ const m = JSON.parse(readFileSync(here('manifest.webmanifest'), 'utf8')), size = f => { const b = readFileSync(here(f)); return b.toString('latin1', 1, 4) === 'PNG' ? `${b.readUInt32BE(16)}x${b.readUInt32BE(20)}` : ''; }, page = readFileSync(here('play.html'), 'utf8');
  ok(m.name && m.short_name.length <= 12 && m.start_url === 'play.html' && m.scope === './' && /fullscreen|standalone/.test(m.display) && m.orientation === 'landscape' && m.background_color && m.theme_color, 'manifest: name, start page, full screen, sideways');
  ok(['192x192', '512x512'].every(s => m.icons.some(i => i.sizes === s && existsSync(here(i.src)) && size(i.src) === s && i.type === 'image/png')), 'manifest: icons of 192 and 512 points are there and have that size');
  ok(/<link rel="manifest" href="manifest\.webmanifest">/.test(page) && /serviceWorker\.register\('sw\.js'\)/.test(readFileSync(here('play.js'), 'utf8')), 'the game page names the manifest and starts the worker'); }
// a song must start offline even if only the menu was seen: the page asks the worker to keep what a song loads later
{ const play = readFileSync(here('play.js'), 'utf8'), later = play.match(/const LATER = \[([^\]]*)\]/)[1].split(',').map(x => x.trim().replace(/^[`']|[`']$/g, '').replace(/\$\{[^}]*\}/, '')), seen = new Set(), walk = f => { if (seen.has(f)) return; seen.add(f); for (const m of readFileSync(here(f), 'utf8').matchAll(/from\s+'\.\/([\w-]+\.js)'/g)) walk(m[1]); }; walk('koto-processor.js'); walk('light-sound.js');
  const fetched = [...readFileSync(here('light-sound.js'), 'utf8').matchAll(/fetch\('([\w.-]+)'/g)].map(m => m[1]), missing = [...seen, ...fetched, 'order.json'].filter(f => !later.includes(f)), gone = later.filter(f => !existsSync(here(f)));
  ok(!missing.length && !gone.length && seen.size >= 5, `the audio thread, its ${seen.size - 1} imports and the stored notes are kept at the first visit${missing.length ? `. Missing in LATER of play.js: ${missing}` : ''}${gone.length ? `. Not there: ${gone}` : ''}`); }
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exit(fails ? 1 : 0);

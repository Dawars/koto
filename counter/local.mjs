// The website together with the counter on this computer, for trying things out: node counter/local.mjs [port]. Needs nothing installed.
// It runs the real worker.js and imitates the few parts of Cloudflare that it uses. The totals are forgotten when it stops.
import { createServer } from 'node:http'; import { createHash } from 'node:crypto'; import { readFile } from 'node:fs/promises'; import { join, normalize, extname } from 'node:path'; import { pathToFileURL } from 'node:url';

// One end of a WebSocket on the wire: short text messages, close, nothing more.
class Wire {
  readyState = 1; #note = null; pinged = null; constructor(pipe, on) { this.pipe = pipe; let got = Buffer.alloc(0);
    const gone = () => { if (this.over) return; this.over = true; this.readyState = 3; on.close(this); }; pipe.on('close', gone).on('error', gone);
    pipe.on('data', d => { got = Buffer.concat([got, d]); while (got.length >= 6) { const size = got[1] & 127; if (size > 125) { pipe.destroy(); return; } if (got.length < 6 + size) return; const kind = got[0] & 15, key = got.subarray(2, 6), body = Buffer.from(got.subarray(6, 6 + size)).map((b, i) => b ^ key[i % 4]).toString(); got = got.subarray(6 + size); if (kind === 8) { this.readyState = 2; gone(); this.close(); } else if (kind === 1) on.message(this, body); } }); }
  frame(kind, text = '') { const b = Buffer.from(text); if (b.length > 125) throw new Error('too long for this imitation'); if (!this.pipe.destroyed) this.pipe.write(Buffer.concat([Buffer.from([128 | kind, b.length]), b])); }
  send(text) { if (this.readyState !== 1) throw new Error('not open'); this.frame(1, text); } close() { this.frame(8); this.readyState = 3; this.pipe.end(); }
  serializeAttachment(x) { this.#note = JSON.stringify(x); } deserializeAttachment() { return JSON.parse(this.#note); }
}
export async function local(port = 8132) {
  globalThis.WebSocketRequestResponsePair ??= class { constructor(a, b) { this.request = a; this.response = b; } };
  const { default: worker, Counter } = await import('./worker.js'), root = join(import.meta.dirname, '..', 'docs'), wires = new Set(), kept = new Map(); let auto, next, last = Promise.resolve();
  const turn = f => { const p = last.then(f); last = p.catch(e => console.error(e)); return p; };      // one event after the other, as at Cloudflare
  const ctx = { setWebSocketAutoResponse: p => { auto = p; }, getWebSockets: () => [...wires], getWebSocketAutoResponseTimestamp: w => w.pinged, acceptWebSocket: w => { wires.add(w); }, storage: { get: async k => kept.get(k), put: async (k, v) => { kept.set(k, v); } } };
  const counter = new Counter(ctx), env = { ORIGINS: `http://localhost:${port}`, COUNTER: { idFromName: n => n, get: () => ({ fetch: r => counter.fetch(r) }) } }, ask = (q, method = q.method) => new Request(`http://localhost${q.url}`, { method, headers: Object.fromEntries(Object.entries(q.headers).filter(([k]) => ['origin', 'upgrade'].includes(k))) });
  // Node knows no Upgrade header in a Request and no Response with status 101.
  globalThis.WebSocketPair = class { constructor() { this[0] = {}; this[1] = next; } }; const Plain = Response; globalThis.Response = class extends Plain { constructor(body, o = {}) { super(body, o.status === 101 ? { status: 200 } : o); this.joined = o.status === 101; } };
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.gz': 'application/gzip', '.mp3': 'audio/mpeg', '.bin': 'application/octet-stream' };
  const server = createServer(async (q, r) => {
    if (q.url.startsWith('/koto/live/')) { const a = await turn(() => worker.fetch(ask(q), env)); r.writeHead(a.status, Object.fromEntries(a.headers)).end(await a.text()); return; }
    try { const f = join(root, normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^\/koto\//, '/')); if (!f.startsWith(root) || !types[extname(f)]) throw 0; const body = await readFile(f); r.writeHead(200, { 'content-type': types[extname(f)], 'cache-control': 'no-store' }).end(body); } catch { r.writeHead(404).end('Not found'); }
  });
  server.on('upgrade', (q, pipe) => turn(async () => {
    pipe.on('error', () => { /* gone before it began */ }); const r = ask(q), real = r.headers.get.bind(r.headers); r.headers.get = k => k === 'upgrade' ? q.headers.upgrade : real(k); const early = []; let open = false;
    next = new Wire(pipe, { message: (w, t) => { if (t === auto.request) { w.pinged = new Date(); w.frame(1, auto.response); } else turn(() => counter.webSocketMessage(w, t)); }, close: w => { if (wires.delete(w)) turn(() => counter.webSocketClose(w)); } });
    const frame = next.frame.bind(next), me = next; me.frame = (...a) => { open ? frame(...a) : early.push(a); }; const a = await worker.fetch(r, env); if (!a.joined) { pipe.end(`HTTP/1.1 ${a.status} No\r\n\r\n`); return; }
    pipe.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${createHash('sha1').update(`${q.headers['sec-websocket-key']}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`).digest('base64')}\r\n\r\n`); open = true; early.forEach(a => frame(...a));
  }));
  await new Promise(ok => server.listen(port, '127.0.0.1', ok)); return { kept, wires, stop: () => { wires.forEach(w => w.pipe.destroy()); server.close(); server.closeAllConnections(); } };
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) { const port = +(process.argv[2] || 8132); await local(port); console.log(`Koto game with counter: http://localhost:${port}/koto/play.html`); }

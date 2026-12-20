// Counts visits, finished songs and people playing now for the koto game. Runs at Cloudflare, in front of the website, because GitHub Pages can only hand out files.
// It keeps two totals and nothing else: no cookies, names, addresses or logs. The page's side is docs/players.js, how to publish it is in README.md.
//   POST live/visit   one more visit, answers the numbers
//   GET  live/now     the numbers: { visits, songs, playing }
//   GET  live/play    a WebSocket that stays open while someone plays. It gets the numbers when they change; "song" means a song is finished, "ping" that the player is still there.
const SONG = 10_000, GONE = 150_000, MOST = 5000, CROWD = 100, PAUSE = 5000;      // ms: no song is shorter; a player who sent nothing for this long has lost the connection. At most this many players at once. From a crowd on, the numbers go out only once in a PAUSE (ms): telling everybody about everybody would be 25 million messages for 5000 players.

const no = (status, text) => new Response(text, { status });
export default {
  async fetch(request, env) {
    const what = new URL(request.url).pathname.split('/').pop(), own = env.ORIGINS.split(' ').includes(request.headers.get('origin')), socket = request.headers.get('upgrade')?.toLowerCase() === 'websocket';
    if (!(what === 'now' && request.method === 'GET' || what === 'visit' && request.method === 'POST' || what === 'play' && socket)) return no(404, 'Not found');
    if (what !== 'now' && !own) return no(403, 'Only from the koto page');
    return env.COUNTER.get(env.COUNTER.idFromName('koto')).fetch(request);      // one counter for everybody
  },
};

export class Counter {
  constructor(ctx) { this.ctx = ctx; ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); }      // answered without waking the counter, which costs nothing while it sleeps
  players(without) {
    const now = Date.now();
    return this.ctx.getWebSockets().filter(ws => { if (ws === without || ws.readyState !== 1) return false; const seen = Math.max(+(this.ctx.getWebSocketAutoResponseTimestamp(ws) ?? 0), ws.deserializeAttachment()?.joined ?? 0); if (now - seen < GONE) return true; try { ws.close(1001, 'gone'); } catch { /* already closed */ } return false; });
  }
  async add(name) { await this.ctx.storage.put(name, (await this.ctx.storage.get(name) ?? 0) + 1); }      // nothing else runs in between: Cloudflare holds back other events while the storage is busy
  async numbers(players) { return JSON.stringify({ visits: await this.ctx.storage.get('visits') ?? 0, songs: await this.ctx.storage.get('songs') ?? 0, playing: players.length }); }
  crowded() { return this.ctx.getWebSockets().length > CROWD; }
  async tell(without) { if (!this.crowded()) return this.send(without); this.due ??= setTimeout(() => { this.due = null; this.send(); }, PAUSE); }
  async send(without) { const players = this.players(without), text = this.last = await this.numbers(players); for (const ws of players) try { ws.send(text); } catch { /* it has just left */ } }

  async fetch(request) {
    const what = new URL(request.url).pathname.split('/').pop();
    if (what === 'play') {
      if (this.ctx.getWebSockets().length >= MOST) return no(503, 'Full');
      const { 0: theirs, 1: ours } = new WebSocketPair(), joined = Date.now(); this.ctx.acceptWebSocket(ours); ours.serializeAttachment({ joined, song: joined }); await this.tell();
      return new Response(null, { status: 101, webSocket: theirs });
    }
    if (what === 'visit') await this.add('visits');
    return new Response(this.due && this.last || await this.numbers(this.players()), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  }
  async webSocketMessage(ws, text) {
    const me = ws.deserializeAttachment(), now = Date.now(); if (text !== 'song' || now - me.song < SONG) return;      // no song ends that fast, so someone is only trying to raise the number
    ws.serializeAttachment({ ...me, song: now }); await this.add('songs'); await this.tell();
  }
  async webSocketClose(ws) { try { ws.close(); } catch { /* closed already */ } await this.tell(ws); }
  async webSocketError(ws) { await this.tell(ws); }
}

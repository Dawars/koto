// Lets phones join "Play together" from another network. Two devices that cannot reach each other directly meet at Cloudflare's relay (TURN), and that asks for a password. This small program hands out such passwords, each good for a few hours. The key they are made with stays here and never reaches a page.
// It keeps one number, how many it has handed out today, and nothing else: no names, addresses or logs. What goes through the relay is encrypted between the two devices. The page's side is docs/together-link.js, how to publish it is in README.md.
//   POST relay/pass   { iceServers, until }: what a browser needs to use the relay, and when that ends (ms since 1970)
const HOURS = 6, EACH = 40, WHILE = 600_000;      // how long a password is good for; passwords for one address within WHILE (ms). A room needs one for the big screen and one for each phone that cannot reach it directly. Everybody in a bar shares one address, and so do many who are on mobile data, so this must not be tight
const no = (status, text) => new Response(text, { status, headers: { 'cache-control': 'no-store' } });
// A browser looks at every address it is given, which takes time, so it only gets two: the quick one, and one that looks like an ordinary secure page, for networks that let nothing else through.
const FEW = /:3478\?transport=udp$|:443\?transport=tcp$|^stun:.*:3478$/;
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname.split('/').pop() !== 'pass' || request.method !== 'POST') return no(404, 'Not found');
    if (!env.ORIGINS.split(' ').includes(request.headers.get('origin'))) return no(403, 'Only from the koto page');
    if (!env.TURN_KEY_ID || !env.TURN_KEY_API_TOKEN) return no(503, 'Not set up');
    const may = await env.GATE.get(env.GATE.idFromName('koto')).fetch(new Request('https://gate/', { headers: { who: request.headers.get('cf-connecting-ip') ?? '' } })); if (!may.ok) return no(429, 'Too many');
    const until = Date.now() + HOURS * 3600_000, r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, { method: 'POST', headers: { authorization: `Bearer ${env.TURN_KEY_API_TOKEN}`, 'content-type': 'application/json' }, body: JSON.stringify({ ttl: HOURS * 3600 }) }).catch(() => null);
    if (!r?.ok) return no(502, 'The relay does not answer'); const { iceServers } = await r.json();
    return new Response(JSON.stringify({ iceServers: iceServers.map(s => ({ ...s, urls: [s.urls].flat().filter(u => FEW.test(u)) })).filter(s => s.urls.length), until }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  },
};
// So that nobody can use up the free amount: only so many passwords for one address in a while, and for everybody in a day. The addresses are only held in memory, for WHILE at most.
export class Gate {
  constructor(ctx, env) { this.ctx = ctx; this.most = +env.DAILY; this.seen = new Map(); }
  async fetch(request) {
    const now = Date.now(), who = request.headers.get('who'); for (const [k, v] of this.seen) if (now - v.since > WHILE) this.seen.delete(k);
    const mine = this.seen.get(who) ?? { since: now, n: 0 }; if (mine.n >= EACH) return no(429, 'Too many'); const day = new Date(now).toISOString().slice(0, 10), today = await this.ctx.storage.get('today'), n = today?.day === day ? today.n : 0; if (n >= this.most) return no(429, 'Too many');
    mine.n++; this.seen.set(who, mine); await this.ctx.storage.put('today', { day, n: n + 1 }); return new Response('ok');
  }
}

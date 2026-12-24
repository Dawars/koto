// How a phone and the big screen find each other and talk (together.html). The page on the big screen is the host, and each phone has a WebRTC data channel straight to it, over the Wi-Fi. A phone in another network that cannot reach it so goes through a relay; what it says is encrypted there too.
// Only the introduction needs a place that both can reach, as two browsers cannot call each other by address: one message there (the offer) and one back (the answer). That place is BROKER, the free one of the PeerJS project. It sees a room's number and how the two devices can be reached, never names, notes or taps: those go through the encrypted channel.
// On this computer alone (localhost) tabs of one browser introduce each other by BroadcastChannel, so tests and development reach nobody outside; ?meet=net asks for the broker there too.
export const BROKER = 'wss://0.peerjs.com/peerjs', PLACE = 'd4c1e09b7a52-', LONGEST = 8192, HELPER = [{ urls: 'stun:stun.cloudflare.com:3478' }], GATHER = 1500, WAIT = 7000, BEHIND = 1 << 20, CALLS = 24;
// PLACE: comes before the room's code, so that no other page's rooms get in the way. LONGEST: characters in a message from a phone. HELPER: tells a device its address outside the Wi-Fi; asked only when the two did not find each other inside it (some browsers and routers do not pass on the .local names by which they do). GATHER, WAIT: ms for one's own addresses, and for the channel to open. CALLS: attempts to get in at the same moment; a full room that has lost the Wi-Fi makes three for each phone.
const word = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('');
// ---- the relay ---- For its password there is a small program of ours next to the page (../relay). Only the real page asks it, or on this computer one with ?relay (node relay/local.mjs); relay=only leaves out every other way, for trying it. pass(): { iceServers, until }, or null when there is none: not published yet, used up for today, or offline. It is kept while it is good for another LASTS ms.
const here = globalThis.location ?? {}, trial = here.hostname === 'localhost' && /[?&]relay\b/.test(here.search), ONLY = trial && /[?&]relay=only\b/.test(here.search), LASTS = 3600e3, BREAK = 60e3; let ticket = null, asking = null, failed = -1e12;
export function pass({ get = globalThis.fetch, now = Date.now, on = here.hostname === 'dawars.me' || trial, base = here.href } = {}) {
  if (!on) return Promise.resolve(null); if (ticket && ticket.until - now() > LASTS) return Promise.resolve(ticket); if (now() - failed < BREAK) return Promise.resolve(null);
  return asking ??= get(new URL('relay/pass', base), { method: 'POST', cache: 'no-store', credentials: 'omit' }).then(r => r.ok ? r.json() : null).then(t => Array.isArray(t?.iceServers) && t.iceServers.length && Number.isFinite(t.until) ? t : null, () => null).then(t => { asking = null; if (t) ticket = t; else failed = now(); return t; });
}
// Whether two devices are in different networks, by the addresses in what they tell each other: null when they do not say. The same address outside, or the same first half of a long one, is the same network.
export function apart(a, b) {
  const outside = sdp => { const s = new Set(); for (const [, ip, type] of String(sdp).matchAll(/^a=candidate:\S+ \d+ \S+ \d+ (\S+) \d+ typ (\w+)/gm)) { if (type === 'relay' || /\.local$/.test(ip)) continue; if (ip.includes(':')) { if (/^[23]/.test(ip)) { const [head] = ip.split('::'), p = head.split(':'); s.add([0, 1, 2, 3].map(i => parseInt(p[i] || '0', 16).toString(16)).join(':')); } } else if (!/^(10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|0\.|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.)/.test(ip)) s.add(ip); } return s; }, x = outside(a), y = outside(b);
  return !x.size || !y.size ? null : ![...x].some(v => y.has(v));
}
const local = () => typeof location !== 'undefined' && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !/[?&](meet=net\b|at=)/.test(location.search);
// ---- the place to meet ---- on(what, from, data): a message came. what: OFFER, ANSWER, or EXPIRE (nobody has that number). state('open' | 'lost' | 'taken')
function near(id, { on, state }) {
  const c = new BroadcastChannel('koto-together'); c.onmessage = ({ data: m }) => { if (m.dst === id) on(m.type, m.src, m.payload); }; const t = setTimeout(() => state('open'), 0); return { send: (type, dst, payload) => c.postMessage({ type, src: id, dst, payload }), close() { clearTimeout(t); c.close(); } };
}
// The broker hangs up on messages that do not have the form of its own protocol, so ours are put into it here: n is their connectionId, and wide goes as metadata.
export const packed = (type, m) => ({ sdp: { type: type.toLowerCase(), sdp: m.sdp }, type: 'data', connectionId: `dc_${m.n}`, ...(type === 'OFFER' ? { label: `dc_${m.n}`, reliable: true, serialization: 'json', metadata: { wide: !!m.wide, relay: !!m.relay } } : {}) }), unpacked = p => p && typeof p === 'object' ? { sdp: p.sdp?.sdp, n: String(p.connectionId ?? '').slice(3), wide: p.metadata?.wide === true, relay: p.metadata?.relay === true } : null;
// A line to the broker can be dead without a word, after a computer slept for example, and then nobody could join any more. So a message to oneself goes round every ECHO ms; if it has not come back after DEAF ms, the line is made anew. So it is when the device says that its network is back.
// PROBE: the broker hangs up on anything that is not in the exact form of its own protocol; this one it passes on (tried on 24 December 2026).
export const ECHO = 20000, DEAF = 8000, AGAIN = 8000, PROBE = { candidate: { candidate: 'candidate:1 1 udp 1 0.0.0.0 9 typ host', sdpMid: '0', sdpMLineIndex: 0 }, type: 'data', connectionId: 'dc_echo' };
export function far(id, { on, state, token = word(), Socket = WebSocket, again = true }) {
  let ws, beat, retry, over = false, tries = 0, echo = 0, asked = 0; const online = () => { if (over || !again) return; clearTimeout(retry); if (ws) { const old = ws; ws = null; old.onclose = old.onerror = old.onmessage = null; old.close(); } go(); };
  const go = () => {
    ws = new Socket(`${BROKER}?key=peerjs&id=${encodeURIComponent(id)}&token=${token}&version=1.5.4`); const mine = ws, lost = () => { if (mine !== ws) return; ws = null; clearInterval(beat); if (over) return; state('lost'); if (again) retry = setTimeout(go, Math.min(AGAIN, 500 * 2 ** tries++)); };
    mine.onmessage = ({ data }) => { let m; try { m = JSON.parse(data); } catch { return; } if (m?.type === 'OPEN') { tries = 0; clearInterval(beat); echo = Date.now(); asked = 0; beat = setInterval(() => { if (mine.readyState !== 1) return; mine.send('{"type":"HEARTBEAT"}'); if (!again) return; const t = Date.now(); if (asked && t - asked > DEAF) { asked = 0; if (t - echo > DEAF) { mine.close(); lost(); } } else if (!asked && t - echo > ECHO) { asked = t; mine.send(JSON.stringify({ type: 'CANDIDATE', dst: id, payload: PROBE })); } }, 5000); state('open'); } else if (m?.type === 'ID-TAKEN') { over = true; mine.close(); state('taken'); } else if (m?.src === id) { echo = Date.now(); asked = 0; } else if (typeof m?.src === 'string') on(m.type, m.src, unpacked(m.payload)); }; mine.onclose = mine.onerror = lost;
  }; go(); globalThis.addEventListener?.('online', online);
  return { send(type, dst, payload) { if (ws?.readyState === 1) ws.send(JSON.stringify({ type, dst, payload: packed(type, payload) })); }, close() { over = true; globalThis.removeEventListener?.('online', online); clearInterval(beat); clearTimeout(retry); ws?.close(); } };
}
const meet = (id, o) => local() ? near(id, o) : far(id, o);
// ---- the channel ----
// All of a device's addresses go in one message, so one there and one back are enough.
const gathered = pc => new Promise(done => { const end = () => { clearTimeout(t); done(pc.localDescription.sdp); }, t = setTimeout(end, GATHER); if (pc.iceGatheringState === 'complete') end(); else pc.addEventListener('icegatheringstatechange', () => pc.iceGatheringState === 'complete' && end()); });
// What the rest of the program sees of a connection: send(text), close(), open, behind (characters that still wait to leave: the line stands still). onmessage and onclose may be set later; what comes before that waits.
function wire(pc, ch) {
  let done = false, hear = null, end = null; const early = [];
  const over = () => { if (done) return; done = true; end?.(); setTimeout(() => pc.close(), 200); };      // a last word ("room full") still has to leave
  ch.onmessage = ({ data }) => { if (done) return; if (typeof data !== 'string') return over(); hear ? hear(data) : early.length < 50 && early.push(data); }; ch.onclose = ch.onerror = over; pc.addEventListener('connectionstatechange', () => { if (pc.connectionState === 'failed' || pc.connectionState === 'closed') over(); });
  return { get open() { return !done; }, get behind() { return done ? 0 : ch.bufferedAmount; }, send(s) { if (done || ch.readyState !== 'open') return; if (ch.bufferedAmount > BEHIND) return over(); try { ch.send(s); } catch { over(); } }, close: over, set onmessage(f) { hear = f; early.splice(0).forEach(s => f(s)); }, set onclose(f) { end = f; if (done) f(); } };
}
const opened = (pc, ch, ms) => new Promise((yes, no) => { const t = setTimeout(() => no(new Error('time')), ms); if (ch.readyState === 'open') { clearTimeout(t); return yes(); } ch.addEventListener('open', () => { clearTimeout(t); yes(); }); pc.addEventListener('connectionstatechange', () => { if (pc.connectionState === 'failed') { clearTimeout(t); no(new Error('failed')); } }); });
// ---- the big screen ---- Opens the room and waits for phones. onlink(link): a phone is connected. state: as above.
export function host(code, { token, onlink, state }) {
  const calls = new Set();
  const place = meet(PLACE + code, { token, state, async on(type, src, m) {
    if (type !== 'OFFER' || typeof m?.sdp !== 'string' || m.sdp.length > 20000 || typeof m.n !== 'string' || calls.size >= CALLS) return; const pc = new RTCPeerConnection({ iceServers: m.relay ? (await pass())?.iceServers ?? HELPER : m.wide ? HELPER : [] }); calls.add(pc);
    try { const ch = new Promise(yes => { pc.ondatachannel = e => yes(e.channel); }), late = new Promise((_, no) => setTimeout(() => no(new Error('time')), WAIT + GATHER + (m.relay ? 4000 : 0))); late.catch(() => {}); await pc.setRemoteDescription({ type: 'offer', sdp: m.sdp }); await pc.setLocalDescription(await pc.createAnswer()); place.send('ANSWER', src, { sdp: await gathered(pc), n: m.n }); const c = await Promise.race([ch, late]), link = wire(pc, c); await opened(pc, c, WAIT); onlink(link); }
    catch { pc.close(); } finally { calls.delete(pc); }
  } }); return { close: () => place.close() };
}
// ---- the phone ---- Resolves to a link, or fails with an Error whose message says why: 'code' (no such room), 'net' (the meeting place cannot be reached), 'far' (they met, but have no way to each other), 'wall' (this browser lets no page connect directly: Vanadium on GrapheneOS as it comes, and others with WebRTC restricted; it then offers no address, and no screen could ever answer).
// It tries inside the Wi-Fi first. If that has not worked after HEAD ms, a second try with the helper runs beside it, and after FAR ms a third through the relay; the first that is open counts. link.apart: whether the two are in different networks, as far as one can tell; link.way: '' straight, 'wide' or 'relay'.
export const HEAD = 1200, FAR = 2800, REPLY = 3500;      // REPLY: ms within which the big screen has answered, if there is one
export async function call(code) {
  let tell = () => {}; const waits = new Map(), ready = new Promise((yes, no) => { const t = setTimeout(() => no(new Error('net')), WAIT); tell = s => { clearTimeout(t); s === 'open' ? yes() : no(new Error('net')); }; });
  const place = meet('p' + word(), { again: false, state: s => tell(s), on(type, src, m) { if (type === 'EXPIRE') for (const w of waits.values()) w.no(new Error('code')); else if (type === 'ANSWER' && src === PLACE + code && typeof m?.sdp === 'string') waits.get(m.n)?.yes(m.sdp); } });
  let won = false, met = false; const tries = []; const once = async way => {
    const servers = way === 'relay' ? (await pass())?.iceServers : way ? HELPER : []; if (!servers) throw new Error('none'); if (won) throw new Error('late');
    const pc = new RTCPeerConnection({ iceServers: servers, ...(ONLY ? { iceTransportPolicy: 'relay' } : {}) }), ch = pc.createDataChannel('koto'), n = word(), link = wire(pc, ch); tries.push(pc);
    try {
      await pc.setLocalDescription(await pc.createOffer()); const sdp = await gathered(pc); if (!/^a=candidate:\S+ \d+ udp /im.test(sdp)) throw new Error('wall'); const answer = new Promise((yes, no) => { const t = setTimeout(() => no(new Error('code')), REPLY + (way === 'relay' ? 3000 : 0)); waits.set(n, { yes: v => { clearTimeout(t); yes(v); }, no: e => { clearTimeout(t); no(e); } }); }); if (won) throw new Error('late');
      place.send('OFFER', PLACE + code, { sdp, n, wide: !!way, relay: way === 'relay' }); const theirs = await answer; await pc.setRemoteDescription({ type: 'answer', sdp: theirs }); met = true; await opened(pc, ch, WAIT); if (won) throw new Error('late'); won = true; link.apart = way ? apart(sdp, theirs) ?? way === 'relay' : null; link.way = way; for (const q of tries) if (q !== pc) q.close(); return link;
    } catch (e) { pc.close(); throw e; }
  };
  try {
    await ready; const timers = [], later = (way, ms) => new Promise((yes, no) => { timers.push(setTimeout(() => won ? no(new Error('late')) : once(way).then(yes, no), ms)); }), all = ONLY ? [once('relay')] : [once(''), later('wide', HEAD), later('relay', FAR)];
    try { return await Promise.any(all); } catch (e) { const why = (e.errors ?? []).map(q => q.message).filter(w => w !== 'none'); throw new Error(met ? 'far' : why.includes('code') ? 'code' : why.length && why.every(w => w === 'wall') ? 'wall' : 'far'); } finally { timers.forEach(clearTimeout); }
  } finally { place.close(); }
}

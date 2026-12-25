// In the iPhone app (ios/): the koto sounds from the app itself, engine/koto.c on the phone's real-time audio thread with a small buffer,
// so a tap is heard sooner and all resonances fit. This stands in for the AudioWorkletNode of sound.js: the same messages go to the app,
// and its answers come back as the node's would. The page's own audio (other sounds, the clock of the game) stays as it is; the app adds
// the room, the microphone tone and the trim of sound.js itself, so this hands those on too.
import { smallRoom, toneFilter } from './sound.js';
const app = globalThis.webkit?.messageHandlers?.koto;
const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
const LOOK = new Set(['spare', 'watch']);      // the live pictures of the 3D view do not come from the app

// c: the page's AudioContext, whose clock the game keeps (each message says where it stands, so that the app plays songs in step); o: what sound.js starts with; q: its sound
export function appNode(c, o, q) {
  const clock = () => [c.currentTime, c.outputLatency || c.baseLatency || 0], send = m => app.postMessage({ ...m, clock: clock() });
  const port = {
    onmessage: null,
    postMessage(m) { if (LOOK.has(m.type)) return; if (m.type === 'place') send({ type: 'place', data: m.buffer ? b64(new Uint8Array(m.buffer)) : null }); else if (m.type === 'quit') send({ type: 'silence' }); else send(m); },
  };
  globalThis.__koto = list => { for (const d of list) { if (d.level) { d.level = Float32Array.from(d.level); d.bend = Float32Array.from(d.bend); } port.onmessage?.({ data: d }); } };      // the app's answers
  const room = () => { const b = q.roomBuffer?.(c) ?? smallRoom(c); send({ type: 'room', l: b64(b.getChannelData(0)), r: b64(b.getChannelData(b.numberOfChannels > 1 ? 1 : 0)) }); };
  const tone = () => { const on = q.tone && Math.abs(q.tone[0]) + Math.abs(q.tone[1]) > 0.05; send({ type: 'tone', ir: on ? b64(toneFilter(c, q.tone).getChannelData(0)) : null }); };      // as route() in sound.js
  const wet = () => send({ type: 'wet', value: q.room }), trim = () => send({ type: 'trim', value: q.trim ?? 1 });
  if (!q.told) for (const [k, f] of [['setRoom', wet], ['setRoomShape', room], ['setTrim', trim], ['setTone', tone]]) { const was = q[k]; q[k] = v => { was(v); f(); }; } q.told = true;      /* once: the koto may be made again (use in sound.js) */
  send({ type: 'open', lengths: [...o.lengths], body: o.body }); room(); wet(); trim(); tone();
  // The second koto of a duet (second-koto.js), also from the app: its messages say who:1, and 'quit' takes it away.
  const second = (lengths, body) => { const tell = m => send({ ...m, who: 1 }); tell({ type: 'second', lengths: [...lengths], body });
    return { app: true, connect() {}, disconnect() {}, port: { onmessage: null, postMessage(m) { if (LOOK.has(m.type) || m.type === 'place') return; tell(m.type === 'quit' ? { type: 'second' } : m); } } }; };
  return { app: true, port, second, connect() {}, disconnect() {} };
}

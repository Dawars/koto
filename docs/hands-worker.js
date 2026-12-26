// The hands of the big screen, worked out beside the page, on a processor core of their own: where every finger goes (hands.js) is most of the work of a picture with many players, and it is nothing but calculation. The page only draws them (hands-view.js).
// The page asks in each picture for the hands of the next one, so they are there in time; only what nobody could know, a sudden pluck, is seen one picture later. It tells what has changed: the strings, the song, which blossoms are caught, every touch.
import { createHands, skeleton } from './hands.js';
export const HAND = 250, CORES = [4, 6];      // HAND: numbers that say how one hand is drawn: 16 bones with 3 rows of 4, how the wrist bends (4), 18 points for its place on the screen. CORES: from how many processor cores on there is one helper, and two
// One hand of hands.js in these numbers, from o on: every bone from the hand at rest to the koto.
export function packer(rig) {
  const zero = skeleton(rig).bones(new Array(21).fill(0)), back = zero.map(F => p => { const d = p.map((v, k) => v - F[0][k]); return [1, 2, 3].map(k => d[0] * F[k][0] + d[1] * F[k][1] + d[2] * F[k][2]); }), turn = (F, p) => [0, 1, 2].map(i => F[1][i] * p[0] + F[2][i] * p[1] + F[3][i] * p[2]), go = (F, p) => turn(F, p).map((v, i) => v + F[0][i]);
  return ({ W, bones, size, elbow: u }, f, o) => {
    bones.forEach((G, j) => { const put = p => go(W, go(G, back[j](p).map(v => v * size))), z = put([0, 0, 0]), c = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(e => put(e).map((v, i) => v - z[i])); for (let r = 0; r < 3; r++) f.set([c[0][r], c[1][r], c[2][r], z[r]], o + 12 * j + 4 * r); });
    const l = Math.hypot(u[1], u[2]) || 1; f.set([0, u[2] / l, -u[1] / l, Math.min(1.1, Math.acos(Math.max(-1, Math.min(1, -u[0]))))], o + 192); [u.map(v => .09 * v), u.map(v => .045 * v), ...bones.map(G => G[0])].forEach((p, i) => f.set(go(W, p), o + 196 + 3 * i));
  };
}
// ---- the helper's side ---- post(message, memory): back to the page. Returns what to do with its messages: first { rig, style, who }, then lists of what happened at the kotos, in order.
export function desk(post) {
  let own = null, pack = null; const seats = new Map(), seat = id => { let q = seats.get(id); if (!q) { seats.set(id, q = { L: null, marks: null, see: 9, calm: false, blossoms: [] }); q.hands = createHands(own.rig, { lengths: () => q.L, mark: s => q.marks[s], view: () => q.see, calm: () => q.calm, style: own.style, who: own.who }); } return q; };
  return m => {
    if (m.rig) { own = m; pack = packer(m.rig); return; } const t0 = performance.now(), asks = m.list.filter(e => e.ms !== undefined).length, f = new Float32Array(2 * HAND * asks), list = [];
    for (const e of m.list) {
      const q = seat(e.id); Object.assign(q, e.news); if (e.touch) { q.hands.touch(e.touch, e.at); continue; } if (e.sheet) q.blossoms = e.sheet; if (e.caught) for (const [i, state] of e.caught) q.blossoms[i].state = state;
      const two = q.hands.at(e.ms, e.song && { ...e.song, blossoms: q.blossoms }); two.forEach((h, i) => pack(h, f, HAND * (2 * list.length + i))); list.push({ id: e.id, ms: e.ms, dent: q.hands.dent(two[1]) });
    }
    if (asks) post({ list, f, took: performance.now() - t0 }, [f.buffer]);
  };
}
// ---- the page's side ---- make(): a new helper. Every koto has a seat at one of them: touch(e, ms) and next(ms, song), which asks for the hands of the picture after this one; got: the last that came, { f, dent, ms }. now(): { L, marks, see, calm } of that koto.
const only = (o, ...names) => o && Object.fromEntries(names.filter(n => o[n] !== undefined).map(n => [n, o[n]])), noteOf = n => ({ ...only(n, 's', 'tech', 'start', 'orn', 'gesture', 'court', 'busy'), ...n.run && { run: n.run.map(m => only(m, 'start', 'orn', 'gesture')) } }), sheetOf = blossoms => blossoms.map(b => ({ ...only(b, 't', 'lane', 'bell', 'bare', 'place', 'state', 'early', 'gesture'), notes: b.notes.map(noteOf), ...b.roll && { roll: only(b.roll, 'strings', 'end') }, ...b.slide && { slide: only(b.slide, 'dir', 'to', 'strings', 'at') }, ...b.rub && { rub: only(b.rub, 's', 'one') }, ...b.push && { push: only(b.push, 's', 'up', 'rise', 'end') }, ...b.pull && { pull: only(b.pull, 's', 'down', 'rise', 'end') } }));      // what hands.js, hand-figures.js and hand-motion.js read of a blossom. A field that is missing here is missing without an error: test/hands-worker.test.mjs compares
export function createCrew({ rig, style, who, count, make, onfail = () => {} }) {
  let ids = 0; const all = Array.from({ length: count }, () => { const w = { port: make(), busy: false, list: [], seats: new Map(), took: 0 }; w.port.onmessage = ({ data: m }) => { w.busy = false; w.took = m.took; m.list.forEach((e, i) => { const q = w.seats.get(e.id); if (q) q.got = { f: m.f.subarray(2 * HAND * i, 2 * HAND * (i + 1)), dent: e.dent, ms: e.ms }; }); }; w.port.onerror = e => onfail(e.message ?? 'no helper'); w.port.postMessage({ rig, style, who }); return w; });
  const tell = (w, e) => { if (!w.list.length) queueMicrotask(() => { const list = w.list; w.list = []; w.port.postMessage({ list }); }); w.list.push(e); };      // all kotos of one picture in one message
  return { all, seat(now) {
    const id = ids++, w = all[id % all.length], said = {}, q = { got: null, id }; let of = null, states = [], last = null, step = 1000 / 60, sent = -1e9; w.seats.set(id, q);
    const news = () => { const n = now(), out = {}; for (const k of ['L', 'marks']) if (!said[k] || n[k].some((v, i) => v !== said[k][i])) out[k] = said[k] = Array.from(n[k]); for (const k of ['see', 'calm']) if (n[k] !== said[k]) out[k] = said[k] = n[k]; return out; };
    q.touch = (e, ms) => tell(w, { id, news: news(), touch: e, at: ms });
    q.next = (ms, song) => {
      const d = last ? ms - last.ms : 0, dt = last && song ? song.t - last.t : 0, rate = d > 0 && dt >= 0 && dt < .004 * d ? dt / d : 0; if (d > 0 && d < 100) step += .2 * (d - step); last = { ms, t: song?.t ?? 0 }; if (w.busy && !w.list.some(e => e.ms !== undefined)) return;      // still at the last picture: that one is drawn again
      const e = { id, news: news(), ms: sent = Math.max(sent + .001, ms + step) }; if (song) { const { blossoms: B, ...more } = song; e.song = { ...more, t: song.t + rate * step }; if (of !== B || states.length !== B.length) { of = B; e.sheet = sheetOf(B); states = B.map(b => b.state); } else { let c = null; for (let i = 0; i < B.length; i++) if (B[i].state !== states[i]) (c ??= []).push([i, states[i] = B[i].state]); if (c) e.caught = c; } }
      w.busy = true; tell(w, e);
    }; return q;
  }, close() { for (const w of all) w.port.terminate?.(); } };
}
if (typeof WorkerGlobalScope !== 'undefined') { const work = desk((m, memory) => self.postMessage(m, memory)); self.onmessage = ({ data }) => work(data); }

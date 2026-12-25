// "Together": a big screen may stand in a bar for weeks without anybody touching it, so it looks for a new version by itself and loads it when nobody would notice.
// The version is the date of the page: every publish gives all files a new one, and the page builds the addresses of its scripts from it (the head of together.html). A server that sends no date (serve-lan.mjs) never brings a refresh.
// EVERY: ms between two looks. QUIET: ms for which nobody has been in the room and nobody has touched the screen. AGAIN: ms before the same version is tried once more, in case an old copy came instead.
export const EVERY = 10 * 60e3, QUIET = 2 * 60e3, AGAIN = 60 * 60e3, KEY = 'together-fresh';
// mine: the date of this page. ask(): resolves to the date of the newest one, NaN if unknown. idle(): may the page go now? store: { get(), set(text) }, kept over the refresh. go(): loads the page anew. tick(t) is called every few seconds.
export function createFresh({ mine, ask, idle, store, go }) {
  let looked = -Infinity, newest = mine, since = null, gone = false; const tried = () => { const [v, t] = String(store.get() ?? '').split(' ').map(Number); return { v, t }; };
  return {
    get waiting() { return newest > mine; },
    async tick(t) {
      if (gone || !(mine > 0)) return; if (!idle()) since = null; else since ??= t;
      if (t - looked >= EVERY) { looked = t; try { const v = await ask(); if (v > newest) newest = v; } catch { /* no connection: later */ } }
      if (gone || !(newest > mine) || since === null || t - since < QUIET || !idle()) return; const was = tried(); if (was.v === newest && t >= was.t && t - was.t < AGAIN) return;
      gone = true; let there = false; try { there = await ask() > mine; } catch { /* the line is down just now: a refresh would leave an empty screen */ } if (!there || !idle()) { gone = false; since = null; return; } store.set(`${newest} ${t}`); go();
    },
  };
}
// The date of the page as the server has it now; past every copy on the way. together.html itself is asked, as its date decides.
export const newestPage = async () => { const u = new URL(location.href); u.search = `?x=${Date.now()}`; u.hash = ''; const r = await fetch(u, { method: 'HEAD', cache: 'no-store' }); return r.ok ? Date.parse(r.headers.get('last-modified') ?? '') : NaN; };

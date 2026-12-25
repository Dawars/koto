// Notices that the phone's browser has killed the page (it then loads it again by itself), so that the game can start in a lighter way instead of failing again and again.
// While the game is on screen a note says what it is doing. Leaving, reloading or switching apps removes the note; a page that is killed cannot. If the note is still there at the next start, the last one was killed.
const NOTE = 'game-open', FELL = 'game-fell', STEPS = ['', 'stopped', 'stopped twice'];
export function watchAlive(store, page, on = true) {      // store: localStorage; page: the window
  const read = k => { try { return store.getItem(k) || ''; } catch { return ''; } }, write = (k, v) => { try { if (v) store.setItem(k, v); else store.removeItem(k); } catch { /* private window */ } };
  let [n, where] = read(FELL).split('|'); n = Math.min(2, +n || 0); if (!on) return { level: 0, why: '', where: '', at() {}, again() {} };
  const left = read(NOTE); if (left) { n = Math.min(2, n + 1); where = left; write(FELL, `${n}|${where}`); }
  let doing = 'loading', gone = false; const doc = page.document, note = () => write(NOTE, gone || doc.visibilityState === 'hidden' ? '' : doing); note();
  doc.addEventListener('visibilitychange', note); page.addEventListener('pagehide', () => { gone = true; note(); }); page.addEventListener('pageshow', () => { gone = false; note(); });
  return { level: n, why: STEPS[n], where: where || '', at(what) { if (what !== doing) { doing = what; note(); } }, again() { this.why = ''; write(FELL, ''); } };      // level 1: the light version; 2: also without the 3D koto
}

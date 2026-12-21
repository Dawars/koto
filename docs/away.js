// Phones: something covers the game, and nobody can play on, so it pauses. The iPhone's "iPhone Is Too Close" (Screen Distance) is such a cover, others are a call or the notification centre. Apple doesn't say what a page notices of it, and the page may still count as visible. So every sign counts that one of them could give; a hidden page and a sound that the phone takes away are handled in play.js.
// 1. The window is no longer the active one. 2. The system takes a finger away: its touch is cancelled instead of lifted. Swipes from the edge of the screen do so as well, so fingers that came down within EDGE points of it don't count. 3. No pictures are drawn any more although the page still runs: STILL checks in a row, each one on time.
export const EDGE = 44, EVERY = 300, STILL = 4;
// playing(): somebody plays now. shown(): when the last picture was drawn, in ms.
export function watchAway({ playing, pause, shown, page = window, size = () => [page.innerWidth, page.innerHeight], clock = () => performance.now(), every = setInterval }) {
  const down = new Map(), go = () => { down.clear(); if (playing()) pause(); }; let was = clock(), last = -1, still = 0;
  page.addEventListener('blur', go);
  page.addEventListener('pointerdown', e => { const [w, h] = size(); if (e.pointerType === 'touch') down.set(e.pointerId, Math.min(e.clientX, e.clientY, w - e.clientX, h - e.clientY) > EDGE); }, true);
  page.addEventListener('pointerup', e => down.delete(e.pointerId), true);
  page.addEventListener('pointercancel', e => { const inside = down.get(e.pointerId); down.delete(e.pointerId); if (inside) go(); }, true);
  every(() => { const t = clock(), late = t - was > 2 * EVERY, at = shown(); was = t; still = late || at !== last || !playing() ? 0 : still + 1; last = at; if (still >= STILL) { still = 0; go(); } }, EVERY);
}

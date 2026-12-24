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
// A phone sometimes takes a finger off the glass without telling the page, and its string stayed pushed. Every touch event brings the list of the fingers that are really there. Who is missing in it is lifted here, as if the news had come: each finger in the list belongs to the nearest one we know of, and what is left over is gone.
// NEW: ms for which a finger may still be missing in the list, as it has only just come down. A page that is hidden has no fingers on it.
export const NEW = 120;
export function watchFingers({ page = window, doc = document, clock = () => performance.now(), up = id => new PointerEvent('pointerup', { pointerId: id, pointerType: 'touch', bubbles: true }) } = {}) {
  const held = new Map(), lift = id => { const h = held.get(id); held.delete(id); h.target.dispatchEvent(up(id)); }, on = (k, f) => page.addEventListener(k, f, { capture: true, passive: true });
  on('pointerdown', e => { if (e.pointerType === 'touch') held.set(e.pointerId, { x: e.clientX, y: e.clientY, t: clock(), target: e.target }); }); on('pointermove', e => { const h = held.get(e.pointerId); if (h) { h.x = e.clientX; h.y = e.clientY; } }); for (const k of ['pointerup', 'pointercancel']) on(k, e => held.delete(e.pointerId));
  for (const k of ['touchstart', 'touchend', 'touchcancel']) on(k, e => {
    if (held.size <= e.touches.length) return; const pairs = [...e.touches].flatMap((f, i) => [...held].map(([id, h]) => ({ i, id, d: Math.hypot(f.clientX - h.x, f.clientY - h.y) }))).sort((a, b) => a.d - b.d), there = new Set(), used = new Set(); for (const { i, id } of pairs) if (!used.has(i) && !there.has(id)) { used.add(i); there.add(id); }
    for (const [id, h] of [...held]) if (!there.has(id) && clock() - h.t > NEW) lift(id);
  });
  doc.addEventListener('visibilitychange', () => { if (doc.hidden) [...held.keys()].forEach(lift); });
}

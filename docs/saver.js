// Is this device saving battery? A page may not ask for it, so the game looks at what it can see:
// - Safari shows 30 pictures a second instead of 60 while an iPhone, iPad or Mac is in Low Power Mode, and also when it gets very hot. Chrome's Energy Saver lowers the number too.
// - Chrome tells how full the battery is. GrapheneOS's Vanadium always says "full and charging", and there the switch in the settings is the only way.
export const LOW = .2;
// gap: milliseconds between two pictures of the browser; work: milliseconds the last one took. A steady 30 a second with little work means that the browser holds back, not that the device is slow.
// Each time it starts again by itself it must look for longer before it stops, so that it cannot jump to and fro.
export function watchRate({ WINDOW = 30, TIMES = 2 } = {}) {
  const gaps = [], works = []; let on = false, run = 0, need = TIMES;
  return {
    get on() { return on; },
    feed(gap, work) {                                                           // true when the answer changes
      if (!(gap > 0) || gap > 250) { gaps.length = works.length = run = 0; return false; } gaps.push(gap); works.push(work || 0); if (gaps.length < WINDOW) return false;
      const part = f => gaps.filter(f).length / gaps.length, busy = [...works].sort((a, b) => a - b)[works.length >> 1], held = part(g => g > 28 && g < 39) > .85 && busy < 28, free = part(g => g < 24) > .85; gaps.length = works.length = 0;
      if (!(on ? free : held)) { run = 0; return false; } if (++run < (on ? need : TIMES)) return false; if (on) need = Math.min(128, need * 4); on = !on; run = 0; return true;
    },
  };
}
export function watchSaver(changed, nav = navigator) {
  const rate = watchRate(); let low = false, plugged = false, was = false; const q = { get on() { return low || rate.on && !plugged; }, get why() { return low ? 'The battery is low.' : q.on ? 'This device shows only 30 pictures a second, as in battery saver mode.' : ''; }, feed(gap, work) { if (rate.feed(gap, work)) tell(); } }, tell = () => { if (q.on !== was) { was = q.on; changed(); } };
  try { nav.getBattery?.().then(b => { const look = () => { plugged = b.charging; low = !plugged && b.level <= LOW; tell(); }; look(); b.addEventListener('levelchange', look); b.addEventListener('chargingchange', look); }).catch(() => { /* not allowed here */ }); } catch { /* not allowed here */ }
  return q;
}

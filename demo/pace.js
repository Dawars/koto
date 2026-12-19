// Chooses how many pixels the 3D koto gets: as many as the screen has, fewer while pictures come too slowly because of them, and back up when there is room again.
// gap: milliseconds between two pictures; work: milliseconds until the graphics chip finished one. A phone that saves power shows 30 pictures a second with little work: fewer pixels would not help there, so nothing changes.
export const steps = top => [...new Set([top, ...[2.5, 2, 1.6, 1.3].filter(v => v < top - .15)])];
export function createPace(top, { WINDOW = 45, SLOW = 21, PATIENCE = 4 } = {}) {
  const list = steps(top), gaps = [], works = [], mid = a => [...a].sort((x, y) => x - y)[a.length >> 1]; let at = 0, good = 0, need = PATIENCE, fresh = false;
  return {
    get ratio() { return list[at]; }, get level() { return at; }, list, clear() { gaps.length = works.length = 0; },
    feed(gap, work) {                                                           // true when the number of pixels changes
      if (!(gap > 0) || gap > 250) return false; gaps.push(gap); if (work > 0) works.push(work); if (gaps.length < WINDOW) return false;
      const g = mid(gaps), w = works.length ? mid(works) : 0, was = at; gaps.length = works.length = 0;
      if (g > SLOW && w > .6 * g) { if (fresh) need = Math.min(64, need * 2); at = Math.min(list.length - 1, at + (w > 34 ? 2 : 1)); good = 0; fresh = false; }      // a step up that failed: wait twice as long before the next try
      else if (at && w && w * (list[at - 1] / list[at]) ** 2 < .8 * Math.max(g, 16)) { if (++good >= need) { at--; good = 0; fresh = true; } } else { good = 0; if (!at) fresh = false; }
      return at !== was;
    },
  };
}

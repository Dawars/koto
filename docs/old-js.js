// For the browsers of televisions from 2023 (Chrome 94), which never get newer: what the big screen uses and they lack. Loaded first by together.js; a browser that has it all is left as it is. Older than Chrome 89 cannot work, because there even the way the files are written is unknown.
const add = (on, name, f) => { if (on && !(name in on)) Object.defineProperty(on, name, { value: f, writable: true, configurable: true }); };
const back = (list, f, self) => { for (let i = list.length - 1; i >= 0; i--) if (f.call(self, list[i], i, list)) return i; return -1; }, copy = v => Array.isArray(v) ? v.map(copy) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, w]) => [k, copy(w)])) : v;
export function fill(g = globalThis) {
  const list = Object.getPrototypeOf(g.Uint8Array.prototype); for (const on of [g.Array.prototype, list, g.String.prototype]) add(on, 'at', function (i) { i = Math.trunc(i) || 0; return this[i < 0 ? this.length + i : i]; });      // 92
  for (const on of [g.Array.prototype, list]) { add(on, 'findLast', function (f, self) { return this[back(this, f, self)]; }); add(on, 'findLastIndex', function (f, self) { return back(this, f, self); }); }      // 97
  add(g.Object, 'hasOwn', (o, k) => Object.prototype.hasOwnProperty.call(o, k)); add(g, 'structuredClone', copy);      // 93, 98; the copy is only for plain lists and objects
  for (const C of [g.CanvasRenderingContext2D, g.Path2D]) add(C?.prototype, 'roundRect', function (x, y, w, h, r = 0) { r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2); const X = Math.sign(w) * r, X2 = x + w, Y2 = y + h; this.moveTo(x + X, y); this.arcTo(X2, y, X2, Y2, r); this.arcTo(X2, Y2, x, Y2, r); this.arcTo(x, Y2, x, y, r); this.arcTo(x, y, X2, y, r); this.closePath(); this.moveTo(x, y); });      // 99; one radius for all corners
}
fill();

// The real bridge outline for the flat pictures: string s runs through the groove at (0, 0), the bridge stands below it. tall = height of a normal bridge in pixels.
import { JI } from './ji.js'; import { jiCurve } from './ji-shape.js';
const kept = new Map();
export function jiPath(s, tall) {
  const kind = JI.kindOf[s], key = `${kind}${Math.round(tall * 4)}`; if (!kept.has(key)) { const p = new Path2D(), k = tall / JI.stand.normal[1], top = JI.stand[kind][1]; jiCurve(kind, 4).forEach(([u, w], i) => p[i ? 'lineTo' : 'moveTo'](u * k, (top - w) * k)); p.closePath(); kept.set(key, p); } return kept.get(key);
}

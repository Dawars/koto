// Bridges for the flat pictures. jiPath: the real outline; string s runs through the groove at (0, 0), the bridge stands below it. tall = height of a normal bridge in pixels.
import { JI } from './ji.js'; import { jiCurve, jiFaces } from './ji-shape.js';
const kept = new Map();
export function jiPath(s, tall) {
  const kind = JI.kindOf[s], key = `${kind}${Math.round(tall * 4)}`; if (!kept.has(key)) { const p = new Path2D(), k = tall / JI.stand.normal[1], top = JI.stand[kind][1]; jiCurve(kind, 4).forEach(([u, w], i) => p[i ? 'lineTo' : 'moveTo'](u * k, (top - w) * k)); p.closePath(); kept.set(key, p); } return kept.get(key);
}
// jiSolid: a solid bridge, drawn face by face on a flat canvas, for browsers that cannot or should not use 3D. project: a point of the room to [x, y] on the canvas; eye: the camera; rgb: its colour, and how much it shines; fine: many small faces. Light and colours as in body-view.js.
// Nothing lies in front of the flat side that faces you, so it comes last (darker towards the feet, straight across on the slanted picture); the other faces are drawn from far to near, and those turned away are left out.
const SUN = [-.4397, .342, .8305], foot = w => { const t = Math.min(1, Math.max(0, w / .022)); return .62 + .38 * t * t * (3 - 2 * t); };
export function jiSolid(g, kind, { x, place }, { project, eye, rgb, fine = false }) {
  const { at, sides, caps } = jiFaces(kind, fine), P = at.map(([u, w, b]) => [x + b, ...place(u, w)]), Q = P.map(project), front = f => { let a = 0; for (let i = 0, j = f.length - 1; i < f.length; j = i++) a += Q[f[j]][0] * Q[f[i]][1] - Q[f[i]][0] * Q[f[j]][1]; return a < 0; };
  const paint = (f, flat) => {
    let nx = 0, ny = 0, nz = 0, vx = 0, vy = 0, vz = 0, low = 1, high = 0; const m = f.length; for (let i = 0, j = m - 1; i < m; j = i++) { const a = P[f[j]], b = P[f[i]], w = at[f[i]][1]; nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]); vx += b[0] / m; vy += b[1] / m; vz += b[2] / m; low = Math.min(low, w); high = Math.max(high, w); }
    vx = eye[0] - vx; vy = eye[1] - vy; vz = eye[2] - vz; const n = Math.hypot(nx, ny, nz) || 1, v = Math.hypot(vx, vy, vz), toSun = (nx * SUN[0] + ny * SUN[1] + nz * SUN[2]) / n, toEye = (nx * vx + ny * vy + nz * vz) / n / v, half = Math.hypot(SUN[0] + vx / v, SUN[1] + vy / v, SUN[2] + vz / v), l = .34 + .75 * Math.max(toSun, 0) + .25 * Math.max(toEye, 0) ** 3, lit = l * .6 + .42, shine = rgb[3] * Math.max(0, (toSun + toEye) / half) ** 36;
    const tone = w => `rgb(${rgb.slice(0, 3).map(c => Math.round(255 * Math.min(1, c * foot(w) * lit + shine) ** (1 / 2.2)))})`; let c = tone((low + high) / 2); if (flat) { const X = P[f[0]][0], [a, b, e] = [[0, 0], [0, .022], [.01, 0]].map(([u, w]) => project([X, ...place(u, w)])), p = e[0] - a[0], q = e[1] - a[1], h = ((b[1] - a[1]) * p - (b[0] - a[0]) * q) / (p * p + q * q); c = g.createLinearGradient(a[0], a[1], a[0] - h * q, a[1] + h * p); for (const t of [0, .25, .5, .75, 1]) c.addColorStop(t, tone(t * .022)); }
    g.fillStyle = g.strokeStyle = c; g.beginPath(); f.forEach((i, k) => g[k ? 'lineTo' : 'moveTo'](Q[i][0], Q[i][1])); g.closePath(); g.fill(); g.stroke();      // the thin line closes the hairline gaps between neighbours
  };
  g.lineWidth = .6; g.lineJoin = 'round'; const far = f => f.reduce((t, i) => t + Math.hypot(P[i][0] - eye[0], P[i][1] - eye[1], P[i][2] - eye[2]), 0) / f.length; for (const [f] of sides.filter(front).map(f => [f, far(f)]).sort((a, b) => b[1] - a[1])) paint(f); for (const f of caps) if (front(f)) paint(f, true);
}

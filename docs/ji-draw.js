// Bridges for the flat pictures. jiPath: the real outline; string s runs through the groove at (0, 0), the bridge stands below it. tall = height of a normal bridge in pixels.
import { JI } from './ji.js'; import { jiCurve, jiFaces } from './ji-shape.js';
const kept = new Map();
export function jiPath(s, tall) {
  const kind = JI.kindOf[s], key = `${kind}${Math.round(tall * 4)}`; if (!kept.has(key)) { const p = new Path2D(), k = tall / JI.stand.normal[1], top = JI.stand[kind][1]; jiCurve(kind, 4).forEach(([u, w], i) => p[i ? 'lineTo' : 'moveTo'](u * k, (top - w) * k)); p.closePath(); kept.set(key, p); } return kept.get(key);
}
// ---- solid things on a flat canvas ---- face by face, for browsers that cannot or should not use 3D. Light and colours as in body-view.js and loose.js.
// faces: { f: corners, counter-clockwise from outside, c: colour, k: 0 polished plate, 1 leather, 2 bridge (shine: how much it shines) }. They are drawn from far to near, and those turned away are left out; a list of lists is drawn list after list. view: { project: a point of the room to [x, y] on the canvas, eye: the camera, lit: 0 to 1, keep: which faces to draw, when not all }.
const SUN = [-.4397, .342, .8305], foot = w => { const t = Math.min(1, Math.max(0, w / .022)); return .62 + .38 * t * t * (3 - 2 * t); };
export const facing = (Q, f) => { let a = 0; for (let i = 0, j = f.length - 1; i < f.length; j = i++) a += Q[f[j]][0] * Q[f[i]][1] - Q[f[i]][0] * Q[f[j]][1]; return a < 0; };
export function paintFaces(g, P, lists, { project, eye, lit = 0, keep }) {
  const Q = P.map(p => project(p)), far = f => f.reduce((t, i) => t + Math.hypot(P[i][0] - eye[0], P[i][1] - eye[1], P[i][2] - eye[2]), 0) / f.length; g.lineWidth = .6; g.lineJoin = 'round';
  for (const faces of lists) for (const [{ f, c, k, shine = 0, blend }] of faces.filter(q => facing(Q, q.f) && (!keep || keep(P, Q, q.f))).map(q => [q, far(q.f)]).sort((a, b) => b[1] - a[1])) {
    let nx = 0, ny = 0, nz = 0, vx = eye[0], vy = eye[1], vz = eye[2]; const m = f.length; for (let i = 0, j = m - 1; i < m; j = i++) { const a = P[f[j]], b = P[f[i]]; nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]); vx -= b[0] / m; vy -= b[1] / m; vz -= b[2] / m; }
    const n = Math.hypot(nx, ny, nz) || 1, v = Math.hypot(vx, vy, vz), toSun = (nx * SUN[0] + ny * SUN[1] + nz * SUN[2]) / n, toEye = Math.max(0, (nx * vx + ny * vy + nz * vz) / n / v), h = Math.max(0, (toSun + toEye) / Math.hypot(SUN[0] + vx / v, SUN[1] + vy / v, SUN[2] + vz / v)), l = .34 + .75 * Math.max(toSun, 0) + .25 * toEye ** 3, rim = (1 - toEye) ** 3;
    const [mul, add] = k === 2 ? [l * .6 + .42, shine * h ** 36] : k ? [l, .1 * h ** 14 + .05 * rim] : [l * .66 + .347, .42 * h ** 70 + .1 * h ** 9 + .16 * rim], tone = (q = 1, own = c) => `rgb(${own.map(v => Math.round(255 * Math.min(1, (v * q * mul + add) * (1 + .5 * lit)) ** (1 / 2.2)))})`;
    g.fillStyle = g.strokeStyle = blend ? blend(tone) : tone(); g.beginPath(); f.forEach((i, q) => g[q ? 'lineTo' : 'moveTo'](Q[i][0], Q[i][1])); g.closePath(); g.fill(); g.stroke();      // the thin line closes the hairline gaps between neighbours
  }
}
// jiSolid: a bridge, standing on its seat { x, place } or turned and moved { R, p }. rgb: its colour, and how much it shines; tip: the colour of its top, and from which height on; fine: many small faces. Nothing lies in front of the flat side that faces you, so it comes last, darker towards the feet.
export function jiSolid(g, kind, { x, place, R, p }, view) {
  const { rgb, tip, fine = false } = view, { at, sides, caps } = jiFaces(kind, fine), to = R ? (u, w, b) => [0, 1, 2].map(i => R[0][i] * b + R[1][i] * u + R[2][i] * w + p[i]) : (u, w, b) => [x + b, ...place(u, w)], c = rgb.slice(0, 3), high = f => f.reduce((t, i) => t + at[i][1], 0) / f.length, side = f => tip && high(f) > tip[3] ? tip.slice(0, 3) : c.map(v => v * foot(high(f))), E = tip ? tip[3] : .022;
  const blend = b => tone => { const [o, h, e] = [[0, 0], [0, E], [.01, 0]].map(([u, w]) => view.project(to(u, w, b))), X = e[0] - o[0], Y = e[1] - o[1], k = ((h[1] - o[1]) * X - (h[0] - o[0]) * Y) / (X * X + Y * Y || 1); const q = g.createLinearGradient(o[0], o[1], o[0] - k * Y, o[1] + k * X); for (const t of [0, .25, .5, .75, 1]) q.addColorStop(t, tone(foot(t * E))); if (tip) q.addColorStop(1, tone(1, tip.slice(0, 3))); return q; };
  paintFaces(g, at.map(([u, w, b]) => to(u, w, b)), [sides.map(f => ({ f, c: side(f), k: 2, shine: rgb[3] })), caps.map(f => ({ f, c, k: 2, shine: rgb[3], blend: blend(at[f[0]][2]) }))], view);
}

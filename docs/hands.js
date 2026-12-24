// The hands of a player on the big screen (together.html?hands=1, a trial): how they stand and move. hands-view.js draws them. Nothing here knows the screen, so it can be tested alone.
// The right hand waits at the string of the next blossom, and only the stroke waits for the touch. No touch ever waits for a hand: the hand hurries after it. The key poses were read from videos of koto lessons (reports/Hands on the big screen.md) and corrected by eye.
// Metres and radians, in the directions of the koto (body-view.js). In a hand: x to the fingertips, y towards the thumb, z out of its back; the left hand is the mirrored right one. 21 angles: thumb [bend, spread, twist, middle, end], then index, middle, ring and little finger [bend, spread, middle, end].
import { onString, seatOf, woodTop } from './body-view.js'; import { GEOM, STRING } from './koto-model.js'; import { PICKS, tsumeShape } from './tsume.js'; import { RING } from './game-stage.js'; import { createPosture } from './posture.js';
export const SIZE = .92, FINGERS = ['thumb', 'index', 'middle'];      // SIZE: of the hand, against the average one of the model.
// The picks as this hand wears them, measured on close pictures of a player: the plate as wide as the finger, its playing edge about 5.5 mm past the fingertip, the ring 6 mm long just behind the nail. The picks of the other scenes (tsume.js) are larger. edge: how far the playing edge is from the last joint.
export const WORN = { thumb: { W: .0180, L: .0250, T: .0018, R: .0094, edge: .0315 }, index: { W: .0143, L: .0215, T: .0016, R: .0074, edge: .0277 }, middle: { W: .0148, L: .0225, T: .0016, R: .0077, edge: .0293 } };
export function dressed(name, style) {      // the shape of tsume.js brought to these sizes: plate and ring each for themselves
  const s = tsumeShape(name, style), P = PICKS[name], Q = WORN[name], from = P.L / 2 - .0118, k = i => s.col[i][3] ? [6 / 11, Q.R / P.R, Q.R / P.R] : [Q.L / P.L, Q.W / P.W, Q.T / P.T];
  return { tri: s.tri, col: s.col, at: s.at.map(([x, y, z], i) => { const q = k(i); return s.col[i][3] ? [Q.L / 2 - .0068 + (x - from) * q[0], y * q[1], -Q.T / 2 + (z + P.T / 2) * q[2]] : [x * q[0], y * q[1], z * q[2]]; }), dir: s.dir.map((d, i) => unit(d.map((v, j) => v / k(i)[j]))) };
}
const rad = a => a.map(v => v * Math.PI / 180), add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- key poses ---- f: where the hand points, d: where its back looks, a: the angles in degrees.
const pose = (f, d, ...a) => ({ f, d, a: rad(a.flat()) });
// Where a pick meets the string [measured on twelve plucks with two cameras, and taught so]: the string lies in the plane of the plate, within 3 to 8 degrees, and the plate is turned to it, so that not the straight edge but its outer corner plucks. The first hand has 45 degrees, the large one what was measured on its player: 55 for the thumb, 60 to 65 for the fingers.
// Two strings together: the hand keeps its direction, and the finger bends more for a near one [seen in a lesson from three cameras: 23 degrees for three strings and for five].
// All poses for plucking hold to that. CORNER: on which side of the pick the leading corner is.
export const CORNER = [1, -1, -1];
// How far the fingers go to the side, [least, most] in radians: what 98 of 100 pictures of a real right hand show. index, middle, ring, little finger
export const ASIDE = [[-22, 14], [-18, 12], [-10, 20], [-24, 20]].map(rad);
export const POSES = {
  thumb: pose([.29, -.944, -.156], [-.4, -.268, .876], [33, 24, -33, 4, -40], [26, -7, 26, 15], [14, 1, 31, 17], [20, 1, 20, 11], [33, -6, 18, 11]),      // the thumb plucks, the little finger rests on the end bridge
  index: pose([.307, -.943, -.128], [-.508, -.276, .816], [9, 9, 2, 17, 8], [44, 8, 14, 9], [9, 11, 47, 28], [35, 5, 45, 25], [21, -5, 26, 15]),      // the index finger plucks towards the player
  middle: pose([.421, -.894, -.153], [-.449, -.352, .821], [11, 11, 3, 19, 9], [43, 11, 47, 28], [31, 11, 15, 10], [46, 3, 40, 22], [26, -15, 21, 12]),      // the middle finger
  near: pose([.318, -.938, -.137], [-.485, -.285, .827], [39, 14, -42, 6, -40], [34, 7, 26, 10], [0, 10, 48, 28], [20, 2, 19, 12], [33, -6, 18, 11]),      // thumb and index finger, on strings one or two apart
  far: pose([.322, -.935, -.152], [-.465, -.296, .835], [35, 16, -41, 3, -36], [26, 11, 21, 10], [-7, 11, 48, 28], [19, 3, 19, 12], [33, -6, 18, 11]),      // three apart
  open: pose([.321, -.934, -.155], [-.469, -.299, .831], [50, 22, -37, -14, -35], [47, 11, 48, 28], [26, 10, 24, 14], [20, 3, 19, 12], [33, -6, 18, 11]),      // thumb and middle finger, on strings four apart
  wide: pose([.418, -.894, -.164], [-.345, -.323, .881], [-12, 49, -4, 34, -40], [-13, 12, 48, 28], [7, 12, 21, 16], [20, 4, 19, 12], [28, -13, 19, 12]),      // nine apart
  roll: pose([.263, -.953, -.153], [-.596, -.285, .751], [26, 7, 4, 21, 1], [47, 12, 13, 9], [16, 4, 47, 27], [2, 5, 59, 31], [20, -4, 39, 21]),      // tremolo with the index finger, the thumb holds its pick from behind; the joints: the middle of 570 pictures from three cameras
  finger: pose([.862, -.221, -.455], [.481, .078, .873], [23, 11, 1, 29, 15], [36, 11, 26, 14], [37, 9, 25, 13], [46, 0, 39, 21], [48, -4, 35, 19]),      // scraping: the only stroke for which the plates stand across the strings; index and middle finger, each on one string, pulled along it to the left
  rest: pose([0.59, -0.8, -0.05], [-0.08, -0.13, 0.99], [14, 12, 3, 20, 9], [24, 0, 29, 14], [23, -1, 34, 14], [22, 0, 24, 6], [20, -4, 14, 7]),
  flat: pose([.44, -.89, -.08], [-.10, -.14, .98], [6, 20, 0, 8, 8], [16, 4, 14, 6], [16, 1, 16, 8], [18, -1, 16, 8], [20, -5, 14, 6]),      // the left hand lies on the strings
  press: pose([.72, -.65, -.28], [-.02, -.41, .91], [12, 1, 4, 3, -18], [40, -3, 27, 11], [33, 3, 24, 11], [19, 8, 20, 1], [-8, -1, 15, 8]),      // and presses, with index and middle finger: the middle of eight real ones
  pinch: pose([.295, -.945, .141], [.224, .212, .951], [17, 20, -4, 6, 5], [51, 4, 36, 20], [38, -1, 51, 28], [30, -1, 42, 23], [39, -1, 4, 2]),      // grips a string to pull it: the five fingertips in a row along it, thumb and little finger press from the player's side, the three others from the far side
  bare: pose([-.175, -.964, -.2], [-.054, -.194, .98], [11, 9, -1, 9, 9], [36, 6, 15, 8], [20, 0, 17, 9], [22, -2, 20, 11], [19, -4, 16, 9]),      // plucks with the pad of the index finger, without a pick
  graze: pose([.48, -.87, -.10], [.02, -.12, .99], [8, 18, 0, 8, 8], [24, 3, 12, 5], [20, 0, 18, 8], [22, -2, 20, 10], [24, -6, 18, 8]),      // touches a string for a harmonic
};
// The hands to choose from. size: against SIZE, with everything on the hand; poses: its own ways to play. The large one was measured on another player whom three cameras show at once, so no finger had to be guessed (reports/Hands on the big screen.md). It plucks with index and middle finger from flatter, straighter fingers, and presses with straight ones, square to the strings.
export const HANDS = { first: { size: 1, poses: POSES }, large: { size: .98 / SIZE, poses: { ...POSES,
  thumb: pose([.233, -.94, -.248], [-.266, -.307, .914], [51, 14, -40, -25, -40], [34, -9, 45, 25], [33, -10, 54, 30], [43, -1, 35, 20], [41, -7, 17, 10]),
  index: pose([.498, -.857, -.133], [-.295, -.312, .903], [10, -6, 3, 21, 10], [22, -5, 19, 10], [-10, -4, 46, 27], [16, 3, 11, 8], [20, -7, 10, 7]),
  middle: pose([.539, -.814, -.218], [-.254, -.403, .879], [11, -5, 4, 22, 11], [3, 6, 47, 28], [12, 5, 18, 11], [22, 13, 9, 7], [25, -6, 3, 3]),
  near: pose([.307, -.938, -.158], [-.397, -.277, .875], [46, 28, -41, -12, -28], [56, -10, 24, 13], [57, -11, 48, 28], [43, -1, 35, 20], [41, -7, 16, 10]),
  far: pose([.301, -.94, -.158], [-.384, -.271, .883], [44, 29, -40, -13, -29], [51, -3, 14, 10], [58, -5, 49, 28], [43, -1, 35, 20], [41, -7, 16, 10]),
  open: pose([.301, -.942, -.152], [-.364, -.26, .894], [47, 26, -40, -11, -37], [50, 9, 48, 28], [38, 8, 17, 10], [43, 0, 35, 20], [41, -7, 16, 10]),
  wide: pose([.404, -.898, -.175], [-.257, -.295, .92], [12, 49, -17, -11, -13], [1, 12, 48, 28], [19, 11, 14, 10], [20, 3, 19, 12], [28, -13, 19, 12]),
  roll: pose([.285, -.952, -.114], [-.482, -.245, .841], [25, 3, 4, 29, 7], [40, -6, 32, 14], [10, 4, 47, 27], [2, 5, 59, 31], [20, -4, 39, 21]),
  finger: pose([.859, -.241, -.452], [.478, .059, .876], [9, -17, 1, 19, 5], [16, 10, 25, 14], [18, 11, 24, 13], [18, 8, 11, 6], [20, 0, 18, 10]),
  pinch: pose([.24, -.971, .009], [.152, .046, .987], [17, 10, -1, 7, 1], [33, 6, 51, 28], [25, 4, 60, 33], [20, 4, 48, 26], [35, 3, 3, 2]),
  bare: pose([-.204, -.979, -.008], [-.014, -.005, 1], [12, 3, -1, 9, 10], [35, 3, 15, 8], [20, 0, 17, 9], [22, -2, 20, 11], [16, -2, 14, 8]),
  rest: pose([.48, -.86, -.19], [-.15, -.29, .94], [28, 2, 4, 27, 5], [22, -13, 42, 22], [20, -5, 40, 18], [26, 0, 30, 10], [29, 0, 33, 17]),
  flat: pose([.35, -.93, .15], [.26, .25, .93], [8, -5, 3, 9, 5], [12, 4, 18, 17], [5, 3, 15, 17], [5, 7, 12, 7], [13, 4, 10, 8]),
  press: pose([.13, -.97, -.19], [.08, -.18, .98], [4, -18, 17, 8, -17], [45, -17, -1, -3], [46, -11, -5, 0], [39, -2, -4, -2], [27, 2, 2, -2]),
} } };

// ---- how deep to press ---- [calculated from the string that sounds, koto-model.js] A pushed string goes round a longer way, so it is stretched, over its whole length, because it slides on its bridge. a: metres from the bridge to the first finger, b: from the last finger to the left end.
export const pressDepth = (semis, a, b) => semis > 0 ? Math.sqrt(2 * GEOM.total * STRING.tension * (2 ** (semis / 6) - 1) / (STRING.E * Math.PI * STRING.diameter ** 2 / 4) / (1 / a + 1 / b)) : 0;

// and with which force, in newtons: the tension of the stretched string on both sides of the fingers. About 37 for a half tone, 61 for a whole one, 87 for one and a half; HEAVY: 1 for posture.js
export const pressForce = (semis, a, b) => { const d = pressDepth(semis, a, b); return STRING.tension * 2 ** (semis / 6) * d * (1 / a + 1 / b); }, HEAVY = 61;

const solve = (A, b) => { const n = b.length, m = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) { const q = m[k][i] / m[i][i]; for (let j = i; j <= n; j++) m[k][j] -= q * m[i][j]; } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let v = m[i][n]; for (let j = i + 1; j < n; j++) v -= m[i][j] * x[j]; x[i] = v / m[i][i]; } return x; };      // the matrix is symmetric and never singular

// ---- the bones ---- rig: from hand.bin.gz. A frame is [origin, x, y, z].
const frame = (F, off, m) => { const at = p => add(add(add(F[0], F[1], p[0]), F[2], p[1]), F[3], p[2]), turn = c => [0, 1, 2].map(i => F[1][i] * c[0] + F[2][i] * c[1] + F[3][i] * c[2]); return [at(off), ...m.map(turn)]; };      // m: three columns
const mul = (A, B) => B.map(b => [0, 1, 2].map(i => A[0][i] * b[0] + A[1][i] * b[1] + A[2][i] * b[2]));
const Rx = a => { const c = Math.cos(a), s = Math.sin(a); return [[1, 0, 0], [0, c, s], [0, -s, c]]; }, Ry = a => { const c = Math.cos(a), s = Math.sin(a); return [[c, 0, -s], [0, 1, 0], [s, 0, c]]; }, Rz = a => { const c = Math.cos(a), s = Math.sin(a); return [[c, s, 0], [-s, c, 0], [0, 0, 1]]; };
const HOME = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]];
export function skeleton(rig, size = 1) {      // size: see HANDS
  const K = SIZE * size, off = rig.off.map(o => o.map(v => v * K)), rot = rig.rot.map(m => [0, 1, 2].map(j => m.map(r => r[j]))), tips = rig.tips.map(o => o.map(v => v * K)), worn = Object.fromEntries(FINGERS.map(n => [n, Object.fromEntries(Object.entries(WORN[n]).map(([k, v]) => [k, v * size]))]));
  const bend = (f, a) => f ? [mul(Rz(a[1]), Ry(a[0])), Ry(a[2]), Ry(a[3])] : [mul(mul(Rz(a[1]), Ry(a[0])), Rx(a[2])), Ry(a[3]), Ry(a[4])], own = f => f ? [1 + 4 * f, 5 + 4 * f] : [0, 5];
  const finger = (f, a) => { let F = HOME; return bend(f, a).map((m, k) => F = frame(F, off[1 + 3 * f + k], mul(rot[1 + 3 * f + k], m))); };
  // where a finger touches: the edge of its pick, or the pad of a bare finger
  const touch = (F, f, pick) => { const P = pick && worn[FINGERS[f]], p = P ? [P.edge - .0015, CORNER[f] * (P.W / 2 - .0015), -(P.R * .93 + P.T / 2)] : [tips[f][0] * .86, 0, -.0065 * K]; return add(add(add(F[0], F[1], p[0]), F[2], p[1]), F[3], p[2]); };
  const block = (F, c, h) => ({ c: add(add(add(F[0], F[1], c[0]), F[2], c[1]), F[3], c[2]), u: [F[1], F[2], F[3]], h }), solid = (f, a) => { const P = worn[FINGERS[f]], F = finger(f, a.slice(...own(f))).at(-1); return [block(F, [P.edge - P.L / 2, 0, -(P.T / 2 + P.R * .93)], [P.L / 2, P.W / 2, P.T / 2]), block(F, [.012 * size, 0, 0], [.013 * size, P.R, .9 * P.R])]; };      // the plate of its pick, and the end of the finger with the ring
  const S = { own, size, bones: a => [HOME, ...[0, 1, 2, 3, 4].flatMap(f => finger(f, a.slice(...own(f))))], tip: (a, f, pick) => touch(finger(f, a.slice(...own(f))).at(-1), f, pick),
    // Bends one finger so that it touches the point p of its hand; gives the angles. along: the direction of the string in the hand; then the finger also turns its pick so that the string lies in the plane of the plate, and keeps the angle to it.
    reach(a, f, p, pick, most = 14, along = null) {
      const [i0, i1] = own(f), start = a.slice(i0, i1), set = q => [...a.slice(0, i0), ...q, ...a.slice(i1)], tight = pick && along, free = f ? tight ? [0, 1, 2, 3] : [0, 1, 2] : tight ? [0, 1, 2, 3, 4] : [0, 1, 3], low = f ? [-.4, ASIDE[f - 1][0], 0, .1] : [-.45, -.55, -.75, -.5, -.75], high = f ? [1.25, ASIDE[f - 1][1], 1.35, .85] : [1.05, .85, .8, 1.05, .9];
      const full = q => { const w = [...q]; if (f && !tight) w[3] = start[3] + .5 * (w[2] - start[2]); return w; }, turn = tight ? dot(finger(f, start).at(-1)[1], along) : 0;
      const miss = q => { const F = finger(f, full(q)).at(-1), at = touch(F, f, pick), e = [at[0] - p[0], at[1] - p[1], at[2] - p[2]]; if (tight) e.push(.02 * dot(F[3], along), .006 * (dot(F[1], along) - turn)); if (tight && f) e.push(.004 * (q[3] - start[3] - .5 * (q[2] - start[2]))); return e; };
      let q = [...start]; const PULL = tight ? 4e-6 : 0, STIFF = tight ? 1e-5 : 6e-5; for (let n = 0; n < most; n++) {
        const e = miss(q); if (Math.hypot(e[0], e[1], e[2]) < 4e-4 && (!tight || n > 1 && Math.abs(e[3]) < .001)) break; const J = free.map(k => { const w = [...q]; w[k] += .01; return miss(w).map((v, i) => (v - e[i]) / .01); });
        const by = solve(J.map((r, i) => J.map((c, j) => r.reduce((s, v, k) => s + v * c[k], 0) + (i === j ? STIFF + PULL : 0))), J.map((r, i) => -r.reduce((s, v, k) => s + v * e[k], 0) - PULL * (q[free[i]] - start[free[i]]))); free.forEach((k, i) => { q[k] = clamp(q[k] + clamp(by[i], -.5, .5), Math.min(low[k], start[k]), Math.max(high[k], start[k])); });
      }
      return set(full(q));
    },
    // Picks do not pass through each other, nor through the other fingers. Bends fingers aside until there is a little air; plays: the fingers that touch a string, which give way least. gap(a): the least distance, below 0 inside each other.
    apart(a, plays = []) {
      const q = [...a], i = plays.includes(1), m = plays.includes(2), lack = -.02 - q[6] + q[10]; if (lack > 0) { q[6] += i === m ? lack / 2 : m ? lack : 0; q[10] -= i === m ? lack / 2 : i ? lack : 0; }      // index and middle finger lie side by side, like a fan, and never crossed
      const B = [0, 1, 2].map(f => solid(f, q)); for (let n = 0; n < 14; n++) {
        let worst = null; for (const [f, g] of [[0, 1], [0, 2], [1, 2]]) for (const [i, j, air] of [[0, 0, .0024], [0, 1, .0006], [1, 0, .0006]]) { const e = gap(B[f][i], B[g][j]) - air; if (e < -5e-5 && (!worst || e < worst.e)) worst = { e, f, g, i, j, air }; } if (!worst) break;
        const { e, f, g, i, j, air } = worst, J = []; for (const k of [f, g]) for (const m of k ? [0, 1, 2] : [0, 1, 3]) { const at = own(k)[0] + m, was = q[at]; q[at] += .01; const C = solid(k, q), d = ((k === f ? gap(C[i], B[g][j]) : gap(B[f][i], C[j])) - air - e) / .01; q[at] = was; J.push([at, d, (plays.includes(k) ? .08 : 1) * (f === 1 ? [.15, 2, .1][m] : m === 1 ? .7 : 1), k, m]); }
        const sum = J.reduce((s, [, d, w]) => s + w * d * d, 0); if (sum < 1e-9) break; for (const [at, d, w, k, m] of J) q[at] = clamp(q[at] + clamp(-1.1 * e * w * d / sum, -.12, .12), k ? [-.5, ASIDE[k - 1][0], 0][m] : [-.5, -.55, 0, -.5][m], k ? [1.4, ASIDE[k - 1][1], 1.4][m] : [1.1, .8, 0, 1][m]); B[f] = solid(f, q); B[g] = solid(g, q);
      } return q; },
    gap: a => { const B = [0, 1, 2].map(f => solid(f, a)); return Math.min(...[[0, 1], [0, 2], [1, 2]].flatMap(([f, g]) => [gap(B[f][0], B[g][0]), gap(B[f][0], B[g][1]), gap(B[f][1], B[g][0])])); } }; return S;
}
// Two boxes { c: middle, u: directions, h: half sizes }: how far they are apart, or how deep one is in the other (below 0).
const gap = (A, B) => { const d = add(B.c, A.c, -1); let most = -1; const look = n => { const l = Math.hypot(...n); if (l < 1e-3) return; let r = Math.abs(dot(d, n)); for (let k = 0; k < 3; k++) r -= Math.abs(dot(A.u[k], n)) * A.h[k] + Math.abs(dot(B.u[k], n)) * B.h[k]; if (r / l > most) most = r / l; }; A.u.forEach(look); B.u.forEach(look); for (const p of A.u) for (const q of B.u) look(cross(p, q)); return most; };

// ---- a hand on its way ---- 30 numbers: place of the wrist, pointing, back, angles. Each follows its goal without swinging over; w: how fast (1/s).
const pack = (T, f, d, a) => [...T, ...f, ...d, ...a];
export const placed = (v, left) => { const x = unit(v.slice(3, 6)), d = v.slice(6, 9), z = unit(add(d, x, -dot(d, x))), y = cross(z, x); return [v.slice(0, 3), x, left ? y.map(q => -q) : y, z]; };      // the frame of the wrist
// How fast a hand can be: metres per second, and per second squared. Measured in five videos of one player, 29 000 pictures (reports/Hands on the big screen.md): right hand hardly over 1 m/s, the left one up to 1.6 in leaps of 30 cm; 5 cm take at least .12 s, 10 cm .2 s. BEND: radians per second for a joint, TURN: for the whole hand.
export const FAST = { right: [1.0, 14], left: [1.5, 12] }, BEND = 13, TURN = 7;
export const least = (d, [V, A]) => d < V * V / A ? 2 * Math.sqrt(d / A) : d / V + V / A;      // the shortest time for a way of d metres
function follower(limit) {
  let x = null, v = null, last = 0; return { get now() { return x; }, step(goal, w, ms) {
    if (!x) { x = [...goal]; v = goal.map(() => 0); last = ms; return x; } const dt = clamp((ms - last) / 1000, 0, .1); if (!dt) return x; last = ms; const e = Math.exp(-w * dt); for (let i = limit ? 3 : 0; i < x.length; i++) { const d = x[i] - goal[i], k = (v[i] + w * d) * dt, was = x[i], most = limit ? (i < 9 ? TURN : BEND) * dt : 1e9; x[i] = goal[i] + (d + k) * e; v[i] = (v[i] - w * k) * e; if (Math.abs(x[i] - was) > most) { x[i] = was + Math.sign(x[i] - was) * most; v[i] = Math.sign(x[i] - was) * most / dt; } }
    // the wrist speeds up and slows down no faster than an arm can, and so sets out in time to stop at its goal
    if (limit && dt) { const [V, A] = limit, n = Math.ceil(dt / .003), h = dt / n; for (let i = 0; i < n; i++) { const to = [goal[0] - x[0], goal[1] - x[1], goal[2] - x[2]], d = Math.hypot(...to) || 1e-9, go = Math.min(V, Math.sqrt(1.5 * A * d), .6 * w * d) / d, by = to.map((q, k) => q * go - v[k]), much = Math.hypot(...by), k = Math.min(1, A * h / (much || 1), 4 * w * h); for (let j = 0; j < 3; j++) { v[j] += k * by[j]; x[j] += h * v[j]; } } }
    return x; } };
}

// ---- which finger ---- The cheapest way through all notes: a finger that already lies near the string, or the whole hand in the time there is. events: [{ t, ways: [{ cost, ... }] }], way(a, b): metres the hand has to go between two of them.
const EASY = d => d < .004 ? 0 : .05 + 3.3 * d;      // seconds in which players go d metres without hurry
export function fingering(events, way) {
  let last = null; const back = []; events.forEach(({ t, ways }, i) => { const from = ways.map(b => { let best = 0, least = 0; if (last) { least = 1e9; events[i - 1].ways.forEach((a, k) => { const c = last[k] + Math.min(40, (EASY(way(a, b)) / Math.max(.08, t - events[i - 1].t)) ** 2); if (c < least) { least = c; best = k; } }); } return [least + b.cost, best]; }); back.push(from.map(q => q[1])); last = from.map(q => q[0]); });
  const out = []; let k = last ? last.indexOf(Math.min(...last)) : 0; for (let i = events.length - 1; i >= 0; i--) { out[i] = events[i].ways[k]; k = back[i][k]; } return out;
}

// ---- where the little finger rests ---- Between any two strings on the end bridge there is a place for it: k = 0 between the 1st and the 2nd string, -1 outside the 1st. While single notes are plucked it stays there as long as the plucked string is not too far and not too near.
// LEAN: how many strings nearer to the player the plucking finger is, [least, best, most], measured in two lessons (reports/Hands on the big screen.md).
export const LEAN = [[1, 2.6, 4.2], [-.9, -.1, 1.4], [-2, -1.2, 0]], GAPS = Array.from({ length: 13 }, (_, i) => i - 1);
export const rested = k => { const x = GEOM.headX - .005, a = clamp(k, 0, 11), [p, q] = [a, a + 1].map(s => onString(s, .5, x)), u = k + .5 - a; return p.map((v, i) => v + u * (q[i] - v)); };
const lean = (items, k) => { let c = 0; for (const { s, f } of items) { const [lo, best, hi] = LEAN[f], d = s - k - .5; if (d < lo || d > hi) return 1e3; c += ((d - best) / 1.5) ** 2; } return c; };
// events: [{ t, items: [{ s, f }] or nothing where it cannot rest }]. Gives a place, or null, for each: the cheapest way through all of them; NO: the price of not resting, MOVE: of another place, more so in a hurry.
export function resting(events, NO = 3, MOVE = 2.5) {
  const all = [null, ...GAPS]; let last = null; const back = events.map(({ t, items }, i) => { const dt = i ? t - events[i - 1].t : 9, q = all.map(k => { const own = k === null ? NO : items ? lean(items, k) : 1e3; let best = 0, least = 0; if (last) { least = 1e9; last.forEach((c, m) => { const v = c + (all[m] === k ? 0 : (k === null ? .3 : MOVE) * (dt < .3 ? 2 : 1)); if (v < least) { least = v; best = m; } }); } return [own + least, best]; }); last = q.map(v => v[0]); return q.map(v => v[1]); });
  const out = []; let m = last ? last.indexOf(Math.min(...last)) : 0; for (let i = events.length - 1; i >= 0; i--) { out[i] = all[m]; m = back[i][m]; } return out;
}

// ---- when the hand floats ---- Measured on two players of a duet (reports/Hands on the big screen.md): the hand of a calm melody rests on the bridge nearly all the time; the hand of a lively part lands with a stroke, lifts again soon after it and floats to the next one.
// FLY: s that it needs between two notes, strings from which a leap lifts it, strings per second that make a passage lively. UP: how far it floats towards the left, how high it goes, and by what angle the fingers open; the palm stays level. OFF, DOWN: s after a stroke when it lifts, and before the next one when it comes down.
export const FLY = { least: .30, leap: 3, lively: 3.4 }, UP = [.028, .009, .17], OFF = .08, DOWN = .12;
// events: [{ t, k, y }]: when, the place of the little finger, and where the hand is, in strings; nothing for y: a movement of its own. Gives for each: how far it floats before it, 0 to 1.
export function flights(events) {
  const way = events.map((e, i) => { const l = events[i - 1]; return l && e.y != null && l.y != null ? Math.abs(e.y - l.y) : 0; }), busy = events.map(({ t }) => events.reduce((n, e, j) => n + (Math.abs(e.t - t) <= 2 ? way[j] : 0), 0) / 4);
  return events.map((e, i) => { const l = events[i - 1], gap = l ? e.t - l.t : 0; return !l || e.y == null || l.y == null || gap < FLY.least || gap > AHEAD || !(e.k !== l.k || e.k === null || way[i] >= FLY.leap || busy[i] > FLY.lively) ? 0 : clamp((gap - .15) / .35, .3, 1); });
}

// ---- the two hands of a player ----
// place: { lengths: L, mark: s => where a harmonic is touched }. Then: touch(e, ms) for every touch as phones report it ('p', 'b', 'r', 't', together.js), and at(ms, song) for the two hands now. song: { blossoms, t, speed } or nothing.
const AHEAD = 1.3, EVERY = 175, SAME = 60, STAY = 240, WAITS = .36, SWING = .01, IDLE = 2600, MID = 6;      // AHEAD: seconds before a blossom at which the hand sets out. EVERY: ms between touches of one movement (tremolo, slide). SAME: ms within which strings are plucked together. STAY: how long a pick rests on the next string after its stroke. WAITS: s between two notes below which another finger already waits at the second one; with more time the hand need not stretch for it. SWING: how far a finger goes aside after its stroke, in radians
// view: up to where the koto is in the picture, metres from its right end
export function createHands(rig, { lengths, mark = s => RING + lengths()[s] / 2, view = () => 9, calm = () => false, style = 'square', who = 'first' }) {
  const { size, poses: POSE } = HANDS[who] ?? HANDS.first, S = skeleton(rig, size), P = (s, x) => onString(s, lengths()[s], x), R = follower(FAST.right), L = follower(FAST.left), elbows = [follower(), follower()], weight = follower(), told = { ms: null, hands: null }, right = { group: null, fired: new Map(), t: -1e9, kind: 'rest', side: 1, every: 100, k: null }, left = { kind: 'rest', s: MID, t: -1e9, semis: 0 }, lying = { k: null, at: null, hold: 0, ms: 0 }, turns = new Map();
  // The whole hand so that its first finger touches a point, and the others theirs. touches: [finger, point]
  // Body: the player behind them. The hand turns about the point it touches until its wrist is at ease (posture.js).
  const Body = createPosture({ style }), wrists = [[.06, .01, .19], [.62, .12, .2]];
  // The palm hangs from the arm and lies along the strings below it: over the far strings, which fall away from the player, it goes down to the fingers, over the near ones hardly. Measured on two players: the slope of the strings under the middle of its fingers, and 9 degrees more.
  const HANG = 9 / 57.3, slope = y => { const at = clamp(MID + y / .0175, .5, 11.5), a = P(Math.floor(at - .5), RING), b = P(Math.floor(at - .5) + 1, RING), k = Math.floor(at - .5) + 1, c = P(Math.min(12, k + 1), RING), q = (a, b) => Math.atan2(b[2] - a[2], b[1] - a[1]), w = at - .5 - Math.floor(at - .5); return k < 12 ? q(a, b) + w * (q(b, c) - q(a, b)) : q(a, b); };
  const under = touches => touches.reduce((n, [f, q]) => n + q[1] + [-.050, .010, .020, 0, 0][f] * (touches.length > 1 ? .5 : 1), 0) / touches.length;      // where the middle of the three plucking fingertips is
  const ABOUT = [.5, 1.6, 1.6], along = (W, u) => [1, 2, 3].map(i => dot(u, W[i])), course = q => { const at = clamp(MID + q[1] / .0175, 0, 11.999), s = Math.floor(at), k = at - s, d = [s, s + 1].map(i => unit(add(P(i, RING + .03), P(i, RING - .03), -1))); return unit(d[0].map((v, i) => v + k * (d[1][i] - v))); };      // ABOUT: how unwillingly a hand with picks turns: about the string easily, else hardly, so that the picks keep their angle to it. course: the direction of the strings at a place; they rise to their bridges, by 4 to 14 degrees
  const strain = (W, left) => Body.over(Body.arm(left ? Body.trunk(wrists[0], W[0]) : Body.trunk(W[0], wrists[1]), W, !!left));      // how far a wrist is from easy
  const stand = (p, touches, pick, mirror, clear = mirror ? -.004 : .001, k = null) => {
    const u = pick ? course(touches[0][1]) : null; if (pick) { const by = cross([1, 0, 0], u); p = { ...p, f: Body.spin(p.f, by), d: Body.spin(p.d, by) }; if (p.a !== POSE.roll.a && p.a !== POSE.finger.a) { const h = u.map(v => v * (Math.max(-.03, slope(under(touches)) + HANG) - Math.atan2(-p.f[2], -p.f[1]))); p = { ...p, f: Body.spin(p.f, h), d: Body.spin(p.d, h) }; } }      // the hand goes along with the slope of the strings
    let a = p.a; const [f0, p0] = touches[0], out = S.tip(a, f0, pick), put = r => { const W = placed([0, 0, 0, ...Body.spin(p.f, r), ...Body.spin(p.d, r)], mirror); W[0] = add(add(add(p0, W[1], -out[0]), W[2], -out[1]), W[3], -out[2]); return W; }; let r = Body.ease(put, !!mirror, wrists[mirror ? 0 : 1], pick ? ABOUT : undefined), W = put(r), T = W[0];
    const into = q => { const d = add(q, T, -1); return [dot(d, W[1]), dot(d, W[2]), dot(d, W[3])]; }, world = q => add(add(add(T, W[1], q[0]), W[2], q[1]), W[3], q[2]);
    // a wide stretch: the hand turns about its first finger until the other one reaches its string
    let room = pick ? .75 : 3; const wide = touches[1] && (Math.hypot(...add(touches[1][1], p0, -1)) > (pick ? .11 : .05)); if (wide) for (let n = 0; n < 5; n++) { const [f, q] = touches[1], at = add(world(S.tip(pick ? p.a : S.reach(p.a, f, into(q), pick), f, pick)), p0, -1), to = add(q, p0, -1); if (Math.hypot(...add(unit(at), unit(to), -1)) < .03) break; let x = cross(unit(at), unit(to)); const l = Math.hypot(...x), much = Math.min(l, room); if (much < .01) break; room -= much; x = x.map(v => v * much / l); const turned = v => Body.spin(v, x); p = { ...p, f: turned(Body.spin(p.f, r)), d: turned(Body.spin(p.d, r)) }; r = [0, 0, 0]; W = put(r); T = W[0]; }
    // and then only about the line through both, as far as the wrist is easier so
    if (wide && strain(W, mirror) > .03) { const u = unit(add(touches[1][1], p0, -1)); let least = 1e9, best = W; for (let k = -6; k <= 6; k++) { const V = put(u.map((v, i) => r[i] + v * k * .1)), e = strain(V, mirror) + .012 * Math.abs(k); if (e < least) { least = e; best = V; } } W = best; T = W[0]; }
    // the hand turns a little about the string it plucks, until the little finger reaches its place on the end bridge; with two strings it also minds that the second finger stays at its own
    if (k !== null) { const rest = rested(k), key = `${touches.map(q => [q[0], ...q[1].map(v => Math.round(300 * v))])} ${k}`; if (!wide) { let u = turns.get(key); if (!u) { const cost = u => { const V = put(r.map((v, i) => v + u[i])), d = add(rest, V[0], -1), g = [1, 2, 3].map(i => dot(d, V[i])), e = Math.hypot(...add(S.tip(S.reach(a, 4, g, false, 4), 4), g, -1)); return Math.max(0, e - .001) / .005 + 4 * u[0] * u[0] + 40 * (u[1] * u[1] + u[2] * u[2]) + 12 * Math.max(0, strain(V, mirror) - .04) + touches.slice(1).reduce((s, [f, q]) => { const t = S.tip(a, f, pick); return s + Math.hypot(...[0, 1, 2].map(i => V[0][i] + V[1][i] * t[0] + V[2][i] * t[1] + V[3][i] * t[2] - q[i])) ** 2 / .012 ** 2; }, 0); }; u = [0, 0, 0]; let c = cost(u); for (let h = .2; h > .04; h /= 2) for (let n = 0, go = c > .02; go && n < 4; n++) { go = false; for (let i = 0; i < 3; i++) for (const q of [h, -h]) { const w = [...u]; w[i] += q; const e = cost(w); if (e < c - 1e-4) { c = e; u = w; go = true; } } } if (turns.size > 600) turns.clear(); turns.set(key, u); } W = put(r.map((v, i) => v + u[i])); T = W[0]; } a = S.reach(a, 4, into(rest)); }
    wrists[mirror ? 1 : 0] = T;
    for (const [f, q] of touches.slice(1)) a = S.reach(a, f, into(q), pick, 14, pick && p.a !== POSE.finger.a ? along(W, u) : null);
    // the other fingers lie on the strings, not in them
    for (let f = 0; f < 5; f++) if (!touches.some(q => q[0] === f) && !(f === 4 && k !== null)) { const q = S.tip(a, f, pick && f < 3), at = world(q), s = clamp(Math.round(MID + at[1] / .0175), 0, 12); if (Math.abs(at[1]) > .115 || at[0] < .02) continue; const h = P(s, at[0])[2] + clear - at[2]; if (h > 0) { a = [...a]; const m = S.own(f)[0]; for (let n = 0, up = h; n < 4 && up > 3e-4; n++) { a[m] = Math.max(-.5, a[m] - clamp(up / .075, 0, .3)); up = P(s, at[0])[2] + clear - world(S.tip(a, f, pick && f < 3))[2]; } } }
    return pack(T, W[1], W[3], pick ? S.apart(a, touches.map(q => q[0])) : a);
  };
  // A slow stroke of the thumb, measured on two players: the hand draws back a little before it and goes forward with it, over its fingertips, which stay where they lie.
  const BACK = .003, FORTH = .007, rocked = (v, { s }, way, thumb) => { const n = P(Math.max(0, s - 1), RING), o = P(Math.max(1, s), RING), u = unit(add(n, o, -1)), W = placed(v), V = placed([...add(v.slice(0, 3), u, way), ...v.slice(3)]); let a = v.slice(9); const go = (f, at, line) => { const d = add(at, V[0], -1); a = S.reach(a, f, [1, 2, 3].map(i => dot(d, V[i])), f < 3, 14, line); }; for (const f of [1, 2, 3]) { const q = S.tip(v.slice(9), f, f < 3); go(f, add(add(add(W[0], W[1], q[0]), W[2], q[1]), W[3], q[2]), null); } go(0, thumb, along(V, course(thumb))); return [...V[0], ...v.slice(3, 9), ...S.apart(a, [0])]; };
  const lifted = (v, h) => { const w = [...v]; w[2] += h; return w; };

  // Which finger plays which strings when they sound together: the thumb the nearest, for the others index or middle finger, whichever is closer by.
  const deal = strings => { const q = [...strings].sort((a, b) => b - a).slice(0, 3); return q.map((s, i) => ({ s, f: i === 0 ? 0 : q.length === 3 ? i : q[0] - s > 3 ? 2 : 1 })); };
  const shared = strings => { const [a, b] = [Math.min(...strings), Math.max(...strings)]; return b - a === 1 ? [{ s: b, f: 1, x: .006 }, { s: a, f: 2, x: -.006 }] : deal(strings); };      // a trill: on neighbouring strings thumb and index finger have no room for their picks, index and middle finger do. x: how far further left one strikes
  // The plan for a song, made once. Right hand: the thumb where it can, index or middle finger where the thumb would come too late. Left hand: the places of harmonics lie from near right to far left, as thumb, index, middle and ring finger do.
  const plain = b => !b.roll && !b.slide && !b.rub, NEAR = .0175, LIES = [[-.037, .056], [0, 0], [.023, -.005], [.040, .011]].map(q => q.map(v => v * size)), CAN = [.030, .012, .016, .016].map(v => v * size);      // LIES: where the fingers of the left hand lie, from its index finger; CAN: how far each reaches from there
  let plan = { of: null, right: new Map(), left: new Map() }; const planned = song => {
    const of = song.blossoms, key = lengths().join(); if (plan.of === of && plan.key === key && plan.n === of.length) return plan; plan = { of, key, n: of.length, right: new Map(), left: new Map() };
    const E = []; for (const b of of.filter(b => !b.bare)) { const l = E.at(-1); if (l && Math.abs(b.t - l.t) < .03 && plain(b) && plain(l.b[0])) l.b.push(b); else E.push({ t: b.t, b: [b] }); }
    for (const e of E) { const q = plain(e.b[0]) ? [...new Set(e.b.flatMap(b => b.notes.map(n => n.s)))] : [e.b[0].lane]; e.ways = q.length > 1 || !plain(e.b[0]) ? [{ cost: 0, items: deal(q), y: [Math.max(...q) * NEAR, Math.max(...q) * NEAR] }] : [0, 1, 2].map(f => ({ cost: [0, .5, .4][f], items: [{ s: q[0], f }], y: f ? [(q[0] + 3) * NEAR, (q[0] + 8) * NEAR] : [q[0] * NEAR, q[0] * NEAR] })); }      // y: where the thumb may be meanwhile
    fingering(E, (a, b) => Math.max(0, a.y[0] - b.y[1], b.y[0] - a.y[1])).forEach((w, i) => { const e = E[i]; for (const b of e.b) plan.right.set(b, { t: e.t, items: w.items, next: E[i + 1] }); e.items = w.items; e.free = plain(e.b[0]); });
    resting(E.map(e => ({ t: e.t / (song.speed || 1), items: e.free && e.items.length < 3 ? e.items : null }))).forEach((k, i) => { for (const b of E[i].b) plan.right.get(b).k = k; E[i].k = k; });
    flights(E.map(e => ({ t: e.t / (song.speed || 1), k: e.k, y: e.free ? e.items.reduce((n, { s, f }) => n + s + (f ? 5.5 : 0), 0) / e.items.length : null }))).forEach((u, i) => { for (const b of E[i].b) plan.right.get(b).up = u; });
    const B = of.filter(b => b.bell).map(b => ({ t: b.t / (song.speed || 1), b, ways: [0, 1, 2, 3].map(f => ({ cost: [.3, 0, .05, .25][f], f, s: b.lane, p: P(b.lane, mark(b.lane)) })) }));
    fingering(B, (a, b) => { const d = Math.hypot(b.p[0] - a.p[0] - LIES[b.f][0] + LIES[a.f][0], b.p[1] - a.p[1] - LIES[b.f][1] + LIES[a.f][1]); return Math.max(0, d - (a.f === b.f ? .004 : CAN[a.f] + CAN[b.f])); }).forEach((w, i) => { B[i].w = w; plan.left.set(B[i].b, { w, next: B[i + 1] }); }); return plan;
  };
  // What the right hand gets ready for: the next strings, and the ones after them if other fingers can wait there already.
  const aims = (b, song) => { const p = planned(song).right.get(b); if (!p) return deal([b.lane]); const m = p.next, q = [...p.items]; if (m?.free && (m.t - p.t) / (song.speed || 1) < WAITS && q.length + m.items.length < 4 && m.items.every(i => q.every(j => i.f !== j.f && (i.f < j.f ? i.s - j.s : j.s - i.s) >= (i.f && j.f ? 1 : 3) && Math.abs(i.s - j.s) < 10))) q.push(...m.items); return q.sort((i, j) => i.f - j.f); };
  const before = ({ s, f }) => add(P(s, RING), f ? [0, -.006, .002] : [0, .006, .003]), after = ({ s, f }) => f ? add(P(s, RING), [-.004, .012, .009]) : add(P(Math.max(0, s - 1), RING), [.004, s ? .004 : -.014, .001]);
  const mix = (p, q, k) => ({ f: p.f.map((v, i) => v + k * (q.f[i] - v)), d: p.d.map((v, i) => v + k * (q.d[i] - v)), a: p.a.map((v, i) => v + k * (q.a[i] - v)) }), opened = ([a, b], fired) => {      // the pose for these fingers: opened so far that thumb and finger lie as far apart as their strings. Then no finger has to curl up or stretch, and every pick keeps its angle
    if (!b || a.f) return POSE[FINGERS[a.f]]; const at = g => fired.has(g.s) ? after(g) : before(g), far = Math.hypot(...add(at(b), at(a), -1)), wide = q => Math.hypot(...add(S.tip(q.a, b.f, true), S.tip(q.a, a.f, true), -1)), [p, q] = b.f === 1 ? [POSE.near, POSE.far] : [POSE.open, POSE.wide];
    let lo = 0, hi = b.f === 1 ? 1.5 : 1.2; for (let n = 0; n < 7; n++) { const k = (lo + hi) / 2; if (wide(mix(p, q, k)) < far) lo = k; else hi = k; } return mix(p, q, lo);
  };
  const ready = (all, fired = new Map(), k = null, group = all.length > 2 ? [all[0], all.at(-1), ...all.slice(1, -1)] : all) => {
    const v = stand(opened(group, k === null ? fired : new Map()), group.map(g => [g.f, k === null && fired.has(g.s) ? after(g) : before(g)]), true, false, .001, k);
    if (k === null) return v; if (group.length === 1 && !group[0].f) { const g = group[0], on = fired.has(g.s); return rocked(v, g, on ? FORTH : -BACK, on ? after(g) : before(g)); } if (!fired.size) return v; const W = placed(v), used = group.map(g => g.f); let a = v.slice(9); for (const g of group) if (fired.has(g.s)) { const d = add(after(g), W[0], -1); a = S.reach(a, g.f, [1, 2, 3].map(i => dot(d, W[i])), true, 14, g.f ? null : along(W, course(after(g)))); if (g.f) { const m = S.own(g.f)[0] + 1; a[m] = clamp(a[m], v[9 + m] - SWING, v[9 + m] + SWING); } } return [...v.slice(0, 9), ...S.apart(a, used)];      // the hand rests on its little finger: only the finger that plucks moves on
  };
  // the hand in the air above its next string
  const floating = (v, u) => { const a = v.slice(9); for (const f of [1, 2, 3, 4]) { const m = S.own(f)[0]; a[m] = Math.max(Math.min(a[m], -.1), a[m] - UP[2] * u); } return [v[0] + UP[0] * u, v[1], v[2] + UP[1] * u, ...v.slice(3, 9), ...a]; };
  // the place for a note that no plan knew: the old one if it still does
  const settle = (items, old) => { const c = k => lean(items, k), best = GAPS.reduce((a, b) => c(b) < c(a) ? b : a); return old !== null && c(old) < 3 ? old : c(best) < 3 ? best : null; };
  // Tremolo, measured: the wrist hardly moves, 2 mm to each side, the knuckles 6 and the fingertip 8. So the whole hand turns about the wrist, to and fro, and passes the string at every touch.
  const SWAY = .0092, LEAD = 22, rolling = (s, y) => { const v = stand(POSE.roll, [[1, add(P(s, RING), [0, 0, .0005])]], true), T = v.slice(0, 3), u = add(P(s, RING), T, -1), n = cross(u, [0, 1, 0]), l = Math.hypot(...n), x = n.map(q => q / l * .76 * y / l * Math.hypot(...u) / Math.hypot(...u)); return pack(add(T, [0, .24 * y, 0]), Body.spin(v.slice(3, 6), x), Body.spin(v.slice(6, 9), x), v.slice(9)); };
  const swung = (g, age) => { const x = (age + LEAD) / g.every; return rolling(g.s, g.side * SWAY * Math.sin(Math.PI * Math.min(1.4, x))); };
  // Two strings in turn: the hand stays, and each finger goes round at its own string: through it with its touch, up, back above it, and down again on the other side. g.hits: when each string was touched last.
  // steady: where the hand stands so that both fingers get to their strings with ease; worked out once for each trill.
  const ROUND = .0045, HIGH = .006, going = (v, W, { s, f, x = 0 }, a, y, z) => { const d = add(add(P(s, RING + x), [0, y, z]), W[0], -1), to = [1, 2, 3].map(i => dot(d, W[i])), u = along(W, course(P(s, RING))); let aim = to; for (let n = 0; n < 3; n++) { a = S.reach(a, f, aim, true, 14, u); aim = add(aim, add(to, S.tip(a, f, true), -1)); } return [a, add(to, S.tip(a, f, true), -1)]; };
  let stood = {}; const steady = group => { const key = group.map(g => [g.s, g.f]).join() + lengths().join(); if (stood.key === key) return stood.v; let v = ready(group), best = null; for (let n = 0; n < 8; n++) { const W = placed(v); let a = v.slice(9), worst = 0; const by = [0, 0, 0]; for (const g of group) { const [b, e] = going(v, W, g, a, 0, HIGH / 2); a = b; worst = Math.max(worst, Math.hypot(...e)); for (const i of [0, 1, 2]) by[i] += .6 * (W[1][i] * e[0] + W[2][i] * e[1] + W[3][i] * e[2]); } if (!best || worst < best.worst) best = { worst, v }; if (worst < .0008) break; v = [...v.slice(0, 3).map((q, i) => q + by[i]), ...v.slice(3)]; } stood = { key, v: best.v }; return best.v; };
  const rocking = (g, ms) => { const v = steady(g.group), W = placed(v), T = 2 * g.every; let a = v.slice(9); for (const q of g.group) { const at = g.hits.get(q.s), x = at === undefined ? -.12 : Math.min(.88, (ms - at + LEAD) / T); a = going(v, W, q, a, (q.f ? 1 : -1) * ROUND * Math.sin(2 * Math.PI * x), HIGH / 2 * (1 - Math.cos(2 * Math.PI * x)) - .0005)[0]; } return [...v.slice(0, 9), ...S.apart(a, g.group.map(q => q.f))]; };
  const sweeping = (s, dir) => stand(dir > 0 ? POSE.index : POSE.thumb, [[dir > 0 ? 1 : 0, add(P(s, RING), [0, .003 * dir, .0015])]], true);
  const scraping = (s, u) => stand(POSE.finger, [[1, add(P(s, RING + .02 + .15 * u), [0, 0, .001])], [2, add(P(Math.max(0, s - 1), RING + .02 + .15 * u), [0, 0, .001])]], true);
  const loose = () => stand(POSE.rest, [[2, add(P(MID, RING), [.01, 0, .010])]], true);
  const over = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);      // on its way the hand passes above the strings

  const tsume = b => !b.bare, due = (song, need, far) => { if (!song) return null; const z = b => (b.t - song.t) / song.speed; for (const b of song.blossoms) { const d = z(b); if (d > far) return null; if (d > -.16 && !b.state && need(b)) return { b, wait: Math.max(0, d) }; } return null; };
  function goalR(ms, song) {
    const g = right, age = ms - g.t; g.k = null; if (calm()) { const m = due(song, tsume, AHEAD); return [lifted(ready(deal([m?.b.lane ?? g.s ?? MID])), .012), 5]; }
    const n = due(song, tsume, AHEAD); g.soon = n?.b; let to = null; if (n) { const { b } = n, items = plain(b) ? aims(b, song) : null, k = items ? planned(song).right.get(b)?.k ?? null : null, v = b.roll?.strings.length > 1 ? steady(shared(b.roll.strings)) : b.roll ? lifted(rolling(b.lane, .005), .004) : b.slide ? sweeping(b.lane, b.slide.dir) : b.rub ? lifted(scraping(b.lane + 1, 0), .004) : ready(items, undefined, k), d = R.now ? over(R.now, v) : 0; to = { b, items, v, d, k, wait: n.wait, up: items ? planned(song).right.get(b)?.up ?? 0 : 0 }; }
    const stay = (long, short) => age < short || age < long && !(to && to.wait < 1.25 * least(to.d, FAST.right) + .06);      // the hand leaves in time for the next note
    if (g.kind === 'roll' && stay(EVERY + 60, 110)) return [swung(g, age), 75]; if (g.kind === 'rock' && stay(EVERY + 60, 110)) return [rocking(g, ms), 90]; if (g.kind === 'sweep' && stay(EVERY, 90)) return [sweeping(g.s, g.dir), 70];
    if (g.kind === 'scrape' && stay(260, 120)) return [scraping(g.s, Math.min(1, age / 110)), 60]; if (g.kind === 'pluck' && stay(to?.up ? 1000 * OFF : STAY, 55)) { g.k = g.held; return [ready(g.group, g.fired, g.held), 80]; }
    g.next = g.items = null; if (to) { g.next = to.b; g.items = to.items; g.nextK = to.k; if (to.up && to.wait > DOWN) return [floating(to.v, to.up), clamp(7 / (to.wait - DOWN + .12), 14, 45)]; if (to.up) { g.k = to.k; return [to.v, clamp(7 / (to.wait + .02), 45, 70)]; } if (to.wait < .5 || to.k === g.held) g.k = to.k; return [lifted(to.v, to.wait > .05 && to.d > .012 ? Math.min(.02, .4 * to.d) : 0), clamp(7 / (to.wait + .03), 14, 70)]; }
    if (age < IDLE && g.s !== undefined) { const last = g.kind === 'pluck' || g.kind === 'rock' ? g.group : deal([g.s]); g.k = last.length < 3 ? settle(last, g.held ?? null) : null; return [lifted(ready(last, undefined, g.k), .010 + .0012 * Math.sin(ms / 700)), 14]; } return [lifted(loose(), .0015 * Math.sin(ms / 900)), 6];
  }
  // left of its bridge, where a string is pressed; a hand's breadth away, but never on the end of the koto
  const spot = (s, far = .13) => Math.min(1.42, seatOf(s, lengths()[s]).x + far);      // where the left hand presses, measured: 10 to 16 cm behind the bridge; it pulls 2 to 5 cm behind it
  // The idle left hand lies on the strings left of their bridges, every finger on one. Where the picture ends before that place, it lies nearer, or on strings whose bridges stand further right.
  const flat = s => { const most = view() - .05, near = q => seatOf(q, lengths()[q]).x + .06; while (near(s) > most && s < 10) s++; const x = Math.max(near(s), Math.min(spot(s) + .02, most)), v = stand(POSE.flat, [[2, P(s, x)]], false, true); let a = v.slice(9); const W = placed(v, true); for (const f of [1, 3, 4]) { const q = S.tip(a, f), at = [0, 1, 2].map(i => W[0][i] + W[1][i] * q[0] + W[2][i] * q[1] + W[3][i] * q[2]), n = clamp(Math.round(MID + at[1] / .0175), 0, 12), d = add(P(n, at[0]), W[0], -1); a = S.reach(a, f, [1, 2, 3].map(i => dot(d, W[i]))); } return [...v.slice(0, 9), ...a]; };
  const deepAt = (s, semis) => { const x = spot(s), [, y, z] = P(s, x); return Math.min(pressDepth(semis, x - seatOf(s, lengths()[s]).x, GEOM.headX + GEOM.total - x - .02), z - woodTop(x, y) - .004); };      // never into the wood
  // How heavily the player leans on the string; the hand's pose is worked out for the body that leans so.
  const loadOf = (s, semis) => { if (!(semis > 0)) return 0; const x = spot(s); return pressForce(semis, x - seatOf(s, lengths()[s]).x, GEOM.headX + GEOM.total - x - .02) / HEAVY; }, leaning = (load, f) => { const was = Body.load; Body.load = load; const v = f(); Body.load = was; return v; };
  const pressing = (s, deep) => stand(POSE.press, [[1, add(P(s, spot(s)), [0, .002, .003 - deep])], [2, add(P(s, spot(s) + .020), [0, -.001, .003 - deep])]], false, true);
  // A pull: all fingertips stand in a row along the string, so that it is held between thumb and little finger on the one side and the three others on the other. Then the hand pulls it towards the bridge. open: m between a fingertip and the string.
  const ROW = [-.024, 0, .018, .035, .054].map(v => v * size), pulling = (s, deep, open = .0015) => stand(POSE.pinch, [1, 2, 3, 0, 4].map(f => [f, add(P(s, spot(s, .055) - deep + ROW[f]), [0, f % 4 ? -open : open, -.002])]), false, true);
  // Plucking with bare fingers, between the right hand and the bridge: the index finger towards the player, the thumb, for a nearer string at the same time, away.
  const BARE = s => Math.min(.275, seatOf(s, lengths()[s]).x - .04), picking = (group, gone) => { const at = ({ s, f }, k) => add(P(s, BARE(group[0].s)), f ? k ? [0, .015, .011] : [0, -.002, -.001] : k ? [0, -.011, .008] : [0, .002, -.001]), v = stand(POSE.bare, group.map(g => [g.f, at(g, 0)]), false, true); if (!gone) return v; const W = placed(v, true); let a = v.slice(9); for (const g of group) { const d = add(at(g, 1), W[0], -1); a = S.reach(a, g.f, [1, 2, 3].map(i => dot(d, W[i]))); } return [...v.slice(0, 9), ...a]; }, bares = q => { const l = [...new Set(q)].sort((a, b) => a - b); return l.length > 1 && l.at(-1) - l[0] < 5 ? [{ s: l[0], f: 1 }, { s: l.at(-1), f: 0 }] : [{ s: l[0], f: 1 }]; };
  // A harmonic, touched by one finger; another finger may wait over the next one, or go as far towards it as the wrist allows.
  const graze = (s, up = .002) => add(P(s, mark(s)), [0, 0, up]), grazing = (s, f = 1, more = []) => stand(POSE.graze, [[f, graze(s)], ...more], false, true, .010);
  const bell = (b, song) => {
    const p = planned(song).left.get(b); if (!p) return grazing(b.lane); if (p.v) return p.v; const m = p.next, one = p.v = grazing(b.lane, p.w.f), gap = m ? m.t - b.t / (song.speed || 1) : 9; if (gap > .7 || m.w.f === p.w.f || m.w.s === b.lane) return one;
    const W = placed(one, true), q = S.tip(one.slice(9), m.w.f, false), from = [0, 1, 2].map(k => W[0][k] + W[1][k] * q[0] + W[2][k] * q[1] + W[3][k] * q[2]), to = graze(m.w.s, gap < .05 ? .002 : .008), much = Math.max(.2, strain(placed(one, true), true)); for (const k of [1, .8, .6, .4, .2]) { const v = grazing(b.lane, p.w.f, [[m.w.f, add(from, add(to, from, -1), k)]]); if (strain(placed(v, true), true) <= much) return p.v = v; } return one;
  };
  function goalL(ms, song) {
    const g = left, age = ms - g.t; if (!calm()) {
      if (g.kind === 'press') { if (g.semis) return [g.semis > 0 ? leaning(loadOf(g.s, g.semis), () => pressing(g.s, .0025 + deepAt(g.s, g.semis))) : pulling(g.s, .010 - .004 * g.semis), g.w]; if (age < 260) return [g.pulled ? pulling(g.s, 0, .005) : pressing(g.s, 0), 30]; }
      if (g.kind === 'graze') { if (age < 60) return [g.held ?? grazing(g.s), 60]; if (age < 420 && !(song && due(song, b => b.bell, .9))) return [lifted(g.held ?? grazing(g.s), .030), 24]; } if (g.kind === 'mute' && age < 500) return [flat(g.s), 40];
      const own = song?.blossoms.find(b => b.state === 'good' && (b.pull || b.push) && song.t >= b.t - .2 && song.t < b.t + (b.pull ?? b.push).rise + .25); if (own && g.kind !== 'press') { const q = own.pull ?? own.push; g.home = q.s; return [own.pull ? pulling(q.s, 0) : pressing(q.s, 0), 40]; }      // plucked: the push or pull that belongs to it comes now
      if (g.kind === 'pick' && age < 130) return [picking(g.group, true), 60];
      const n = due(song, b => b.push || b.pull || b.bell || b.bare, 1.6); if (n) { const s = n.b.push?.s ?? n.b.pull?.s ?? n.b.lane, group = n.b.bare ? bares(song.blossoms.filter(b => b.bare && Math.abs(b.t - n.b.t) < .03).flatMap(b => b.notes.map(q => q.s))) : null, v = group ? picking(group) : n.b.bell ? bell(n.b, song) : n.b.push ? pressing(s, 0) : pulling(s, 0, .006), d = L.now ? over(L.now, v) : 0; g.home = s; g.soon = group ? { group } : n.b.bell ? { s, v } : null; return [lifted(v, n.wait > .05 && d > .015 ? Math.min(.03, .4 * d) : 0), clamp(7 / (n.wait + .04), 10, 60)]; }
    }
    const v = flat(clamp(g.home ?? MID, 3, 9)), d = L.now ? over(L.now, v) : 0; return [lifted(v, d > .015 ? Math.min(.025, .4 * d) : 0), 6];
  }
  return { S, Body, pose: (s, f, k = null) => { const v = ready([{ s, f }], undefined, k); return { W: placed(v), a: v.slice(9) }; },
    touch([what, s, v, x], ms) {
      s = clamp(s, 0, 12); const g = right, d = ms - g.t; if (what === 'p') {
        const bare = left.soon?.group ?? (left.kind === 'pick' && ms - left.t < SAME ? left.group : null); if (bare?.some(q => q.s === s)) { Object.assign(left, { kind: 'pick', group: bare, s, t: ms }); return; }      // the left hand plucks it
        const n = g.next, known = g.kind !== 'roll' && g.soon && plain(g.soon) && g.soon.notes.some(q => q.s === s); if (x > 0) Object.assign(left, { kind: 'graze', s, t: ms, held: left.soon?.s === s ? left.soon.v : null });
        if (d < SAME && g.kind === 'pluck' && g.s !== s) { if (!g.group.some(q => q.s === s)) g.group = deal([...g.group.map(q => q.s), s]); g.fired.set(s, ms); g.s = s; }      // together with the last one
        else if (g.kind === 'rock' && d < 2 * EVERY && g.group.some(q => q.s === s) || n?.roll?.strings.length > 1 && n.roll.strings.includes(s)) Object.assign(g, { every: d < 240 && d > 40 ? d : 100, kind: 'rock', group: g.kind === 'rock' && g.group.some(q => q.s === s) ? g.group : shared(n.roll.strings), fired: new Map([[s, ms]]), hits: new Map([...(g.kind === 'rock' ? g.hits : []), [s, ms]]), s, t: ms });      // a trill on two strings: one finger for each
        else if (n?.roll?.strings.includes(s) || !known && d < EVERY && g.s === s) Object.assign(g, { side: g.kind === 'roll' ? -g.side : -1, every: d < 240 && d > 40 ? d : 100, kind: 'roll', s, t: ms });
        else if (n?.slide && n.lane === s || !known && d < EVERY && Math.abs(s - g.s) <= 3 && g.kind !== 'roll') Object.assign(g, { kind: 'sweep', dir: n?.slide?.dir ?? (Math.sign(s - g.s) || 1), s, t: ms });
        else { const own = g.items?.some(q => q.s === s), group = own ? g.items : deal([s]); Object.assign(g, { kind: 'pluck', group, held: own ? g.nextK : settle(group.filter(q => q.s === s), lying.k), fired: new Map([[s, ms]]), s, t: ms }); }
      } else if (what === 'r') { if (!(g.kind === 'scrape' && d < 200)) Object.assign(g, { kind: 'scrape', s: Math.max(1, s), t: ms }); } else if (what === 'b') { if (v || left.kind === 'press') Object.assign(left, { kind: 'press', s, semis: v, pulled: v ? v < 0 : left.pulled, home: s, t: ms, w: clamp(3 / Math.max(.05, x || .1), 14, 45) }); } else if (what === 't') Object.assign(left, { kind: 'mute', s, t: ms });
    },
    // The little finger on the end bridge: while the hand moves, it stays exactly at its place, and goes to another one in a small hop. lying.hold: 1 when it lies there.
    lie(W, a, ms) {
      const q = lying, dt = clamp((ms - q.ms) / 1000, 0, .1), k = right.k ?? null; q.ms = ms; if (k !== null) { const to = rested(k); if (!q.at || q.hold <= 0) q.at = to; const d = add(to, q.at, -1), l = Math.hypot(...d); q.at = l <= .7 * dt ? to : add(q.at, d, .7 * dt / l); q.k = k; q.way = l; } if (!q.at) return a;
      const e = add([q.at[0], q.at[1], q.at[2] + Math.min(.008, .5 * (q.way ?? 0)) + .006 * (1 - q.hold)], W[0], -1), g = [1, 2, 3].map(i => dot(e, W[i])), b = S.reach(a, 4, g), off = Math.hypot(...add(S.tip(b, 4), g, -1)); q.hold = clamp(q.hold + (k !== null && off < .0025 ? dt / .05 : -dt / .12), 0, 1); if (!q.hold) { q.k = null; return a; } return a.map((v, i) => v + q.hold * (b[i] - v));
    }, lying,
    // the string that the left hand pushes: its number and where the two fingers hold it down
    dent(h) { if (left.kind !== 'press' || left.pulled) return null; const s = left.s, at = [1, 2].map(f => { const q = S.tip(h.a, f), [x, , z] = [0, 1, 2].map(i => h.W[0][i] + h.W[1][i] * q[0] + h.W[2][i] * q[1] + h.W[3][i] * q[2]), p = P(s, x); return [x, p[1], Math.min(p[2], z)]; }).sort((a, b) => a[0] - b[0]); return at.some(p => P(s, p[0])[2] - p[2] > .001) ? { s, at } : null; },
    // elbow: where the arm comes from, in the directions of the hand; hands-view.js bends the wrist that way
    at(ms, song) {
      if (ms === told.ms) return told.hands; told.ms = ms;      // the same moment again: the same hands
      // the body is heavy: it starts to lean a moment before the push, and follows more slowly than the hand
      const soon = song && !calm() && left.kind !== 'press' ? due(song, b => b.push, .35) : null; Body.load = Math.max(0, weight.step([left.kind === 'press' ? loadOf(left.s, left.semis) : soon ? .25 * loadOf(soon.b.push.s, soon.b.push.up) : 0], 11, ms)[0]);
      const [a, wa] = goalR(ms, song), [b, wb] = goalL(ms, song), v = [R.step(a, wa, ms), L.step(b, wb, ms)], T = Body.trunk(v[0], v[1]); return told.hands = v.map((v, i) => { if (!i) S.apart(v.slice(9), (/pluck|rock/.test(right.kind) && ms - right.t < STAY ? right.group : right.items)?.map(q => q.f)).forEach((q, k) => { v[9 + k] = q; }); const W = placed(v, !!i); if (!i) { const a = this.lie(W, v.slice(9), ms); v = [...v.slice(0, 9), ...a]; } const d = add(elbows[i].step(Body.arm(T, W, !!i).elbow, 16, ms), W[0], -1); return { W, bones: S.bones(v.slice(9)), a: v.slice(9), left: !!i, size, elbow: unit([1, 2, 3].map(k => dot(d, W[k]))) }; }); },
  };
}

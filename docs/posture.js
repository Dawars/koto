// The player behind the hands (hands.js), who is never drawn: a body that kneels at the koto, so that a hand only takes a direction in which an arm could hold it. Measured on ten pictures from seven videos with SAM 3D Body (reports/Hands on the big screen.md).
// Metres and radians in the directions of the koto (body-view.js): x to its left end, y towards the player, z up. A hand is its frame [wrist, to the fingertips, to the thumb, out of the back].
const add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len = a => Math.hypot(...a), unit = a => { const l = len(a) || 1; return a.map(v => v / l); }, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), RAD = Math.PI / 180;
export const HIPS = [.28, .41, .044], CHEST = [.27, .39, .544], WIDE = .175, UPPER = .28, FORE = .255;      // the middle between the hips and between the shoulders, when nobody reaches for anything; half the shoulders; upper arm; forearm
export const FACES = { square: 28 * RAD, round: 6 * RAD };      // how far the player is turned to the koto's left end. With the square picks of the Ikuta school one sits aslant, with the round ones of the Yamada school nearly straight
// What the wrists of the players did, in radians: bent (+ towards the palm), leaning (+ towards the little finger), and the forearm turned (0: thumb up, + palm down). From 40 pictures: 19 of 20 lay within this.
export const EASY = { bent: [-45 * RAD, 20 * RAD], leans: [-22 * RAD, 12 * RAD], turned: [8 * RAD, 58 * RAD] };
const REACH = .97 * (UPPER + FORE), TRUNK = len(add(CHEST, HIPS, -1));
// Pushing a string down with the left hand. load: the force, 1 = what a whole tone needs (pressForce in hands.js). The push comes from the shoulder and the weight of the body, with a nearly straight arm, not from the elbow: that is how it is taught, because the other way hurts in the long run.
// LEAN [measured in nine pushes, three cameras]: at load 1 the chest comes this far towards the hand and the koto, and turns, while the elbow keeps its angle. STRAIGHT: from shoulder to wrist, about 150 degrees at the elbow and 165 for the strongest push; the player there held it at 120, so this part is from teaching, not measured. RISE: at most this much higher, up from the heels
const LEAN = [.010, -.020, .031], STRAIGHT = [.512, .530], RISE = .06;
export function createPosture({ style = 'square' } = {}) {
  let load = 0;
  // Chest and shoulders for two wrists: the body leans until both are within reach, and the left shoulder comes forward when its hand goes far to the left; for a long way the hips come along.
  const trunk = (right, left) => {
    let turn = FACES[style] + (left ? clamp(-.6 * (left[0] - .62), -.35, .1) : 0), side = [-Math.cos(turn), -Math.sin(turn), 0]; let chest = CHEST, hips = HIPS;
    for (let n = 0; n < 7; n++) { for (const [w, k] of [[right, 1], [left, -1]]) { if (!w) continue; const v = add(w, add(chest, side, k * WIDE), -1), d = len(v), much = d > REACH ? d - REACH : d < .34 ? d - .34 : 0; if (much) chest = add(chest, [v[0], .3 * v[1], 0], .9 * much / d); } hips = [HIPS[0] + clamp(.55 * (chest[0] - CHEST[0]), -.1, .3), HIPS[1], HIPS[2]]; const up = unit(add(chest, hips, -1)), flat = Math.hypot(up[0], up[1]), most = Math.min(1, .68 / (flat || 1)); chest = add(hips, unit([up[0] * most, up[1] * most, Math.max(.3, up[2])]), TRUNK); }
    if (load > 0 && left) {
      const k = Math.min(1.5, load); turn -= LEAN[2] * k; side = [-Math.cos(turn), -Math.sin(turn), 0]; chest = add(chest, [LEAN[0], LEAN[1], 0], k); const v = add(left, add(chest, side, -WIDE), -1), flat = Math.hypot(v[0], v[1]), want = STRAIGHT[0] + (STRAIGHT[1] - STRAIGHT[0]) * k / 1.5, on = Math.min(1, 2 * load);
      const up = on * clamp(Math.sqrt(Math.max(0, want * want - flat * flat)) + v[2], 0, RISE), rest = Math.sqrt(Math.max(0, want * want - (v[2] - up) ** 2)) - flat, back = on * clamp(rest, 0, .05) / (flat || 1); chest = add(chest, [-v[0] * back, -v[1] * back, up]); hips = add(hips, [0, 0, .8 * up]);
    }
    return { chest, hips, turn, right: add(chest, side, WIDE), left: add(chest, side, -WIDE), side };
  };
  // One arm: the elbow hangs down and a little outwards (wide: how much). Gives what the wrist has to do for this hand.
  const held = (body, W, isLeft, wide) => {
    const S = isLeft ? body.left : body.right, v = add(W[0], S, -1), d = len(v), u = unit(v), D = Math.min(d, .998 * (UPPER + FORE)), a = (UPPER * UPPER - FORE * FORE + D * D) / (2 * D), h = Math.sqrt(Math.max(0, UPPER * UPPER - a * a)), pole = add([0, 0, -1], body.side, isLeft ? -wide : wide), out = unit(add(pole, u, -dot(pole, u))), elbow = add(add(S, u, a), out, h);
    const f = unit(add(W[0], elbow, -1)), up = add(S, elbow, -1), t = unit(add(up, f, -dot(up, f))), over = isLeft ? cross(f, t) : cross(t, f); return { shoulder: S, elbow, bent: Math.atan2(dot(f, W[3]), dot(f, W[1])), leans: Math.asin(clamp(dot(f, W[2]), -1, 1)), turned: Math.atan2(dot(W[2], over), dot(W[2], t)), short: Math.max(0, d - UPPER - FORE) };
  };
  const spin = (v, r) => { const a = len(r); if (a < 1e-9) return v; const k = r.map(x => x / a), c = Math.cos(a), s = Math.sin(a), q = cross(k, v), d = dot(k, v) * (1 - c); return v.map((x, i) => x * c + q[i] * s + k[i] * d); };
  // two turns one after the other, as one: first b, then a
  const after = (a, b) => { const x = spin(spin([1, 0, 0], b), a), y = spin(spin([0, 1, 0], b), a), z = cross(x, y), c = clamp((x[0] + y[1] + z[2] - 1) / 2, -1, 1), t = Math.acos(c), k = t < 1e-6 ? 0 : t / (2 * Math.sin(t)); return [y[2] - z[1], z[0] - x[2], x[1] - y[0]].map(v => v * k); };
  const over = (v, [lo, hi]) => v > hi ? v - hi : v < lo ? v - lo : 0;
  const beyond = q => Math.max(...['bent', 'leans', 'turned'].map(k => Math.abs(over(q[k], EASY[k]))));
  // Where the wrist would have to bend too far, the elbow moves outwards instead.
  const arm = (body, W, isLeft) => { let best = null, least = 1e9; for (const wide of [.45, .8, 1.3, 2.2]) { const q = held(body, W, isLeft, wide), cost = beyond(q) + .06 * (wide - .45); if (cost < least) { least = cost; best = q; } if (!beyond(q)) break; } return best; };
  return { trunk, arm, after, over: beyond, get load() { return load; }, set load(v) { load = v; },
    // Turns a hand no further than its wrist needs. frame(r): the hand turned by r (axis times angle); stiff: how unwillingly about each axis; other: the other wrist. Gives r.
    ease(frame, isLeft, other, stiff = [.22, .22, .22]) {
      const miss = r => { const W = frame(r), q = arm(isLeft ? trunk(other, W[0]) : trunk(W[0], other), W, isLeft); return [...['bent', 'leans', 'turned'].map(k => over(q[k], EASY[k])), ...r.map((v, i) => stiff[i] * v)]; };
      let r = [0, 0, 0], e = miss(r); if (Math.max(...e.map(Math.abs)) < .01) return r;
      for (let n = 0; n < 4; n++) { const J = r.map((_, i) => { const q = [...r]; q[i] += .02; return miss(q).map((v, k) => (v - e[k]) / .02); }), A = J.map((p, i) => J.map((q, j) => p.reduce((s, v, k) => s + v * q[k], 0) + (i === j ? .02 : 0))), b = J.map(p => p.reduce((s, v, k) => s + v * e[k], 0)), d = cross(A[1], A[2]), det = dot(A[0], d) || 1e-9, inv = [d, cross(A[2], A[0]), cross(A[0], A[1])]; const by = [0, 1, 2].map(i => clamp(-(inv[0][i] * b[0] + inv[1][i] * b[1] + inv[2][i] * b[2]) / det, -.35, .35)); r = add(r, by); e = miss(r); }
      const a = len(r); return a > 1 ? r.map(v => v / a) : r;
    }, spin };
}

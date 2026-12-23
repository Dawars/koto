// The hands of a player on the big screen (together.html?hands=1, a trial): how they stand and move. hands-view.js draws them. Nothing here knows the screen, so it can be tested alone.
// The right hand waits at the string of the next blossom, and only the stroke waits for the touch. No touch ever waits for a hand: the hand hurries after it. The key poses were read from videos of koto lessons (reports/Hands on the big screen.md) and corrected by eye.
// Metres and radians, in the directions of the koto (body-view.js). In a hand: x to the fingertips, y towards the thumb, z out of its back; the left hand is the mirrored right one. 21 angles: thumb [bend, spread, twist, middle, end], then index, middle, ring and little finger [bend, spread, middle, end].
import { onString, seatOf } from './body-view.js'; import { PICKS } from './tsume.js'; import { RING } from './game-stage.js'; import { createPosture } from './posture.js';
export const SIZE = .92, REACH = .040, FINGERS = ['thumb', 'index', 'middle'];      // SIZE: of the hand, against the average one of the model. REACH: how far the playing edge of a pick is from the last joint
const rad = a => a.map(v => v * Math.PI / 180), add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- key poses ---- f: where the hand points, d: where its back looks, a: the angles in degrees.
const pose = (f, d, ...a) => ({ f, d, a: rad(a.flat()) });
export const POSES = {
  thumb: pose([0.54, -0.73, -0.42], [-0.21, -0.6, 0.77], [21, 17, 15, 19, -4], [27, -7, 16, 7], [23, -7, 26, 12], [27, -3, 22, 5], [30, -10, 31, 14]),      // the thumb plucks, the fingers lie loosely over the strings behind it
  struck: pose([0.66, -0.6, -0.45], [0.09, -0.53, 0.84], [26, 6, 1, 29, -11], [21, 1, 27, 13], [25, -4, 40, 17], [34, 1, 32, 11], [28, -9, 36, 20]),      // after the stroke: the whole hand has rolled with the thumb
  wide: pose([.79, -.61, -.10], [.08, -.07, .99], [-17, 21, 6, -6, -4], [16, -4, 18, 8], [13, -14, 17, 6], [20, -13, 20, 9], [28, -13, 20, 10]),      // open for two strings that lie nine apart
  finger: pose([.72, -.68, .02], [-.16, -.18, .97], [10, 16, 4, 10, 6], [44, 5, 34, 18], [44, 2, 38, 20], [46, 0, 40, 20], [48, -4, 36, 18]),      // index or middle finger pluck towards the player
  roll: pose([.62, -.70, .34], [-.30, .19, .93], [15, 7, 4, 36, 15], [47, -8, 43, 25], [20, -6, 76, 46], [8, -5, 80, 42], [-6, -9, 56, 38]),      // tremolo: thumb and index finger hold the pick between them
  rest: pose([.72, -.69, -.05], [-.06, -.14, .99], [10, 14, 4, 10, 8], [26, 5, 22, 10], [28, 2, 26, 12], [30, 0, 26, 12], [32, -4, 24, 10]),
  flat: pose([.44, -.89, -.08], [-.10, -.14, .98], [6, 20, 0, 8, 8], [16, 4, 14, 6], [16, 1, 16, 8], [18, -1, 16, 8], [20, -5, 14, 6]),      // the left hand lies on the strings
  press: pose([.46, -.86, -.20], [-.05, -.26, .96], [6, 4, 12, 11, -8], [40, -20, 13, 7], [46, -16, 3, 1], [30, -5, 2, 2], [8, 8, 9, 10]),      // and presses, with index and middle finger
  pinch: pose([.40, -.88, -.24], [-.08, -.30, .95], [13, 4, 9, 28, 0], [40, 3, 47, 21], [28, 6, 61, 33], [14, 8, 62, 28], [2, 0, 48, 32]),      // holds a string to pull it
  graze: pose([.48, -.87, -.10], [.02, -.12, .99], [8, 18, 0, 8, 8], [24, 3, 12, 5], [20, 0, 18, 8], [22, -2, 20, 10], [24, -6, 18, 8]),      // touches a string for a harmonic
};

// ---- the bones ---- rig: from hand.bin.gz. A frame is [origin, x, y, z].
const frame = (F, off, m) => { const at = p => add(add(add(F[0], F[1], p[0]), F[2], p[1]), F[3], p[2]), turn = c => [0, 1, 2].map(i => F[1][i] * c[0] + F[2][i] * c[1] + F[3][i] * c[2]); return [at(off), ...m.map(turn)]; };      // m: three columns
const mul = (A, B) => B.map(b => [0, 1, 2].map(i => A[0][i] * b[0] + A[1][i] * b[1] + A[2][i] * b[2]));
const Rx = a => { const c = Math.cos(a), s = Math.sin(a); return [[1, 0, 0], [0, c, s], [0, -s, c]]; }, Ry = a => { const c = Math.cos(a), s = Math.sin(a); return [[c, 0, -s], [0, 1, 0], [s, 0, c]]; }, Rz = a => { const c = Math.cos(a), s = Math.sin(a); return [[c, s, 0], [-s, c, 0], [0, 0, 1]]; };
const HOME = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]];
export function skeleton(rig) {
  const off = rig.off.map(o => o.map(v => v * SIZE)), rot = rig.rot.map(m => [0, 1, 2].map(j => m.map(r => r[j]))), tips = rig.tips.map(o => o.map(v => v * SIZE));
  const bend = (f, a) => f ? [mul(Rz(a[1]), Ry(a[0])), Ry(a[2]), Ry(a[3])] : [mul(mul(Rz(a[1]), Ry(a[0])), Rx(a[2])), Ry(a[3]), Ry(a[4])], own = f => f ? [1 + 4 * f, 5 + 4 * f] : [0, 5];
  const finger = (f, a) => { let F = HOME; return bend(f, a).map((m, k) => F = frame(F, off[1 + 3 * f + k], mul(rot[1 + 3 * f + k], m))); };
  // where a finger touches: the edge of its pick, or the pad of a bare finger
  const touch = (F, f, pick) => { const P = pick && PICKS[FINGERS[f]], p = P ? [REACH - .002, 0, -(P.R * .93 + P.T)] : [tips[f][0] * .86, 0, -.0065 * SIZE]; return add(add(add(F[0], F[1], p[0]), F[2], p[1]), F[3], p[2]); };
  const S = { own, bones: a => [HOME, ...[0, 1, 2, 3, 4].flatMap(f => finger(f, a.slice(...own(f))))], tip: (a, f, pick) => touch(finger(f, a.slice(...own(f))).at(-1), f, pick),
    // Bends one finger so that it touches the point p of its hand; gives the angles. least: how much each angle may change easily.
    reach(a, f, p, pick) {
      const [i0, i1] = own(f), mine = a.slice(i0, i1), start = [...mine], free = f ? [0, 1, 2] : [0, 1, 3], low = f ? [-.4, -.3, 0] : [-.3, -.3, -.2], high = f ? [1.4, .3, 1.6] : [1, .7, .9], set = q => { free.forEach((k, i) => { mine[k] = clamp(q[i], low[i], high[i]); }); if (f) mine[3] = start[3] + .5 * (mine[2] - start[2]); return S.tip([...a.slice(0, i0), ...mine, ...a.slice(i1)], f, pick); };
      let q = free.map(k => mine[k]); for (let n = 0; n < 9; n++) { const at = set(q), e = add(p, at, -1); if (Math.hypot(...e) < 4e-4) break; const J = q.map((v, i) => { const w = [...q]; w[i] += .01; return add(set(w), at, -1).map(x => x / .01); }), A = J.map((r, i) => J.map((c, j) => dot(r, c) + (i === j ? 6e-5 : 0))), b = J.map(r => dot(r, e)), d = cross(A[1], A[2]), det = dot(A[0], d) || 1e-12, inv = [d, cross(A[2], A[0]), cross(A[0], A[1])]; q = q.map((v, i) => clamp(v + clamp((inv[0][i] * b[0] + inv[1][i] * b[1] + inv[2][i] * b[2]) / det, -.5, .5), low[i], high[i])); }
      set(q); return [...a.slice(0, i0), ...mine, ...a.slice(i1)];
    } }; return S;
}

// ---- a hand on its way ---- 30 numbers: place of the wrist, pointing, back, angles. Each follows its goal without swinging over; w: how fast (1/s).
const pack = (T, f, d, a) => [...T, ...f, ...d, ...a];
export const placed = (v, left) => { const x = unit(v.slice(3, 6)), d = v.slice(6, 9), z = unit(add(d, x, -dot(d, x))), y = cross(z, x); return [v.slice(0, 3), x, left ? y.map(q => -q) : y, z]; };      // the frame of the wrist
function follower() {
  let x = null, v = null, last = 0; return { get now() { return x; }, step(goal, w, ms) {
    if (!x) { x = [...goal]; v = goal.map(() => 0); last = ms; return x; } const dt = clamp((ms - last) / 1000, 0, .1); last = ms; const e = Math.exp(-w * dt); for (let i = 0; i < x.length; i++) { const d = x[i] - goal[i], k = (v[i] + w * d) * dt; x[i] = goal[i] + (d + k) * e; v[i] = (v[i] - w * k) * e; } return x; } };
}

// ---- the two hands of a player ----
// place: { lengths: L, mark: s => where a harmonic is touched }. Then: touch(e, ms) for every touch as phones report it ('p', 'b', 'r', 't', together.js), and at(ms, song) for the two hands now. song: { blossoms, t, speed } or nothing.
const AHEAD = 1.3, EVERY = 175, SAME = 60, STAY = 190, IDLE = 2600, MID = 6;      // AHEAD: seconds before a blossom at which the hand sets out. EVERY: ms between touches of one movement (tremolo, slide). SAME: ms within which strings are plucked together. STAY: how long a pick rests on the next string after its stroke
export function createHands(rig, { lengths, mark = s => RING + lengths()[s] / 2, calm = () => false, style = 'square' }) {
  const S = skeleton(rig), P = (s, x) => onString(s, lengths()[s], x), R = follower(), L = follower(), elbows = [follower(), follower()], right = { group: null, fired: new Map(), t: -1e9, kind: 'rest', side: 1 }, left = { kind: 'rest', s: MID, t: -1e9, semis: 0 };
  // The whole hand so that its first finger touches a point, and the others theirs. touches: [finger, point]
  // Body: the player behind them. The hand turns about the point it touches until its wrist is at ease (posture.js).
  const Body = createPosture({ style }), wrists = [[.06, .01, .19], [.62, .12, .2]];
  const stand = (p, touches, pick, mirror) => {
    let a = p.a; const [f0, p0] = touches[0], out = S.tip(a, f0, pick), put = r => { const W = placed([0, 0, 0, ...Body.spin(p.f, r), ...Body.spin(p.d, r)], mirror); W[0] = add(add(add(p0, W[1], -out[0]), W[2], -out[1]), W[3], -out[2]); return W; }; let r = Body.ease(put, !!mirror, wrists[mirror ? 0 : 1]), W = put(r), T = W[0];
    const into = q => { const d = add(q, T, -1); return [dot(d, W[1]), dot(d, W[2]), dot(d, W[3])]; }, world = q => add(add(add(T, W[1], q[0]), W[2], q[1]), W[3], q[2]);
    // a wide stretch: the hand turns about its first finger until the other one reaches its string
    const wide = touches[1] && Math.hypot(...add(touches[1][1], p0, -1)) > .05; if (wide) for (let n = 0; n < 5; n++) { const [f, q] = touches[1], at = add(world(S.tip(S.reach(p.a, f, into(q), pick), f, pick)), p0, -1), to = add(q, p0, -1); if (Math.hypot(...add(at, to, -1)) < .003) break; const x = cross(unit(at), unit(to)), turned = v => Body.spin(v, x); p = { ...p, f: turned(Body.spin(p.f, r)), d: turned(Body.spin(p.d, r)) }; r = [0, 0, 0]; W = put(r); T = W[0]; }
    // and then only about the line through both, as far as the wrist is easier so
    if (wide && Body.over(Body.arm(Body.trunk(T, wrists[1]), W)) > .03) { const u = unit(add(touches[1][1], p0, -1)); let least = 1e9, best = W; for (let k = -6; k <= 6; k++) { const V = put(u.map(v => v * k * .1)), e = Body.over(Body.arm(Body.trunk(V[0], wrists[1]), V)) + .012 * Math.abs(k); if (e < least) { least = e; best = V; } } W = best; T = W[0]; }
    wrists[mirror ? 1 : 0] = T;
    for (const [f, q] of touches.slice(1)) a = S.reach(a, f, into(q), pick);
    // the other fingers lie on the strings, not in them
    for (let f = 0; f < 5; f++) if (!touches.some(q => q[0] === f)) { const q = S.tip(a, f, pick && f < 3), at = world(q), s = clamp(Math.round(MID + at[1] / .0175), 0, 12); if (Math.abs(at[1]) > .115 || at[0] < .02) continue; const h = P(s, at[0])[2] + (mirror ? -.004 : .001) - at[2]; if (h > 0) a = S.reach(a, f, into([at[0], at[1], at[2] + h]), pick && f < 3); }
    return pack(T, W[1], W[3], a);
  };
  const lifted = (v, h) => { const w = [...v]; w[2] += h; return w; };

  // Which finger plays which strings when they sound together: the thumb the nearest, for the others index or middle finger, whichever is closer by.
  const deal = strings => { const q = [...strings].sort((a, b) => b - a).slice(0, 3); return q.map((s, i) => ({ s, f: i === 0 ? 0 : q.length === 3 ? i : q[0] - s > 3 ? 2 : 1 })); };
  const before = ({ s, f }) => add(P(s, RING), f ? [0, -.006, .002] : [0, .006, .003]), after = ({ s, f }) => f ? add(P(s, RING), [-.004, .016, .013]) : add(P(Math.max(0, s - 1), RING), [.004, s ? .004 : -.014, .001]);
  const mix = (p, q, k) => ({ f: p.f.map((v, i) => v + k * (q.f[i] - v)), d: p.d.map((v, i) => v + k * (q.d[i] - v)), a: p.a.map((v, i) => v + k * (q.a[i] - v)) }), opened = (p, group) => group.length > 1 ? mix(p, POSES.wide, clamp((group[0].s - group.at(-1).s - 2) / 7, 0, 1)) : p;
  const ready = (group, fired = new Map()) => stand(opened(fired.has(group[0].s) && !group[0].f ? POSES.struck : group[0].f ? POSES.finger : POSES.thumb, group), group.map(g => [g.f, fired.has(g.s) ? after(g) : before(g)]), true);
  const rolling = (s, side) => stand(POSES.roll, [[1, add(P(s, RING), [0, .0055 * side, .0005])]], true);
  const sweeping = (s, dir) => stand(dir > 0 ? POSES.finger : POSES.thumb, [[dir > 0 ? 1 : 0, add(P(s, RING), [0, .003 * dir, .0015])]], true);
  const scraping = (s, u) => stand(POSES.finger, [[1, add(P(s, RING + .02 + .15 * u), [0, 0, .001])], [2, add(P(Math.max(0, s - 1), RING + .02 + .15 * u), [0, 0, .001])]], true);
  const resting = () => stand(POSES.rest, [[2, add(P(MID, RING), [.01, 0, .010])]], true);
  const over = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);      // on its way the hand passes above the strings

  const due = (song, need, far) => { if (!song) return null; const z = b => (b.t - song.t) / song.speed; for (const b of song.blossoms) { const d = z(b); if (d > far) return null; if (d > -.16 && !b.state && need(b)) return { b, wait: Math.max(0, d) }; } return null; };
  function goalR(ms, song) {
    const g = right, age = ms - g.t; if (calm()) { const m = due(song, () => true, AHEAD); return [lifted(ready(deal([m?.b.lane ?? g.s ?? MID])), .012), 5]; }
    const n = due(song, () => true, AHEAD), stay = (long, least) => age < (n && n.wait < .32 ? least : long);      // where the next note comes soon, the hand leaves at once
    if (g.kind === 'roll' && stay(EVERY + 60, 110)) return [rolling(g.s, g.side), 75]; if (g.kind === 'sweep' && stay(EVERY, 90)) return [sweeping(g.s, g.dir), 70];
    if (g.kind === 'scrape' && stay(260, 120)) return [scraping(g.s, Math.min(1, age / 110)), 60]; if (g.kind === 'pluck' && stay(STAY, 55)) return [ready(g.group, g.fired), 80];
    g.next = g.wait = null; if (n) {
      const { b, wait } = n; let v; if (b.roll) v = lifted(rolling(b.lane, 1), .004); else if (b.slide) v = sweeping(b.lane, b.slide.dir); else if (b.rub) v = lifted(scraping(b.lane + 1, 0), .004); else { g.wait = [...new Set(song.blossoms.filter(x => !x.state && !x.roll && !x.slide && !x.rub && Math.abs(x.t - b.t) < .03).flatMap(x => x.notes.map(q => q.s)))]; v = ready(deal(g.wait)); }
      g.next = b; const d = R.now ? over(R.now, v) : 0; return [lifted(v, wait > .05 && d > .012 ? Math.min(.02, .4 * d) : 0), clamp(5 / (wait + .03), 11, 70)];
    }
    if (age < IDLE && g.s !== undefined) return [lifted(ready(deal([g.s])), .010 + .0012 * Math.sin(ms / 700)), 14]; return [lifted(resting(), .0015 * Math.sin(ms / 900)), 6];
  }
  // left of its bridge, where a string is pressed; a hand's breadth away, but never on the end of the koto
  const spot = s => Math.min(1.42, seatOf(s, lengths()[s]).x + .13);
  const flat = s => stand(POSES.flat, [[2, add(P(s, spot(s) + .02), [0, 0, .003])]], false, true);
  const pressing = (s, deep) => stand(POSES.press, [[1, add(P(s, spot(s)), [0, .002, .003 - deep])], [2, add(P(s, spot(s) + .017), [0, -.001, .003 - deep])]], false, true);
  const pulling = (s, deep) => stand(POSES.pinch, [[1, add(P(s, spot(s) - deep), [.004, -.004, .001])], [0, add(P(s, spot(s) - deep), [-.006, .004, .001])]], false, true);
  const grazing = s => stand(POSES.graze, [[1, add(P(s, mark(s)), [0, 0, .002])]], false, true);
  function goalL(ms, song) {
    const g = left, age = ms - g.t; if (!calm()) {
      if (g.kind === 'press') { if (g.semis) return [g.semis > 0 ? pressing(g.s, .006 + .005 * g.semis) : pulling(g.s, .010 - .004 * g.semis), g.w]; if (age < 260) return [g.pulled ? pulling(g.s, 0) : pressing(g.s, 0), 30]; }
      if (g.kind === 'graze') { if (age < 70) return [grazing(g.s), 60]; if (age < 420) return [lifted(grazing(g.s), .030), 24]; } if (g.kind === 'mute' && age < 500) return [flat(g.s), 40];
      const n = due(song, b => b.push || b.pull || b.bell, 1.6); if (n) { const s = n.b.bell ? n.b.lane : n.b.push?.s ?? n.b.pull.s, v = n.b.bell ? grazing(s) : n.b.push ? pressing(s, 0) : pulling(s, 0), d = L.now ? over(L.now, v) : 0; g.home = s; return [lifted(v, n.wait > .05 && d > .015 ? Math.min(.03, .4 * d) : 0), clamp(5 / (n.wait + .05), 9, 45)]; }
    }
    const v = flat(clamp(g.home ?? MID, 3, 9)), d = L.now ? over(L.now, v) : 0; return [lifted(v, d > .015 ? Math.min(.025, .4 * d) : 0), 6];
  }
  return { S, Body,
    touch([what, s, v, x], ms) {
      s = clamp(s, 0, 12); const g = right, d = ms - g.t; if (what === 'p') {
        const n = g.next; if (x > 0) Object.assign(left, { kind: 'graze', s, t: ms });
        if (d < SAME && g.kind === 'pluck' && g.s !== s) { if (!g.group.some(q => q.s === s)) g.group = deal([...g.group.map(q => q.s), s]); g.fired.set(s, ms); g.s = s; }      // together with the last one
        else if (n?.roll?.strings.includes(s) || d < EVERY && g.s === s) Object.assign(g, { kind: 'roll', side: -g.side, s, t: ms });
        else if (n?.slide && n.lane === s || d < EVERY && Math.abs(s - g.s) <= 3 && g.kind !== 'roll') Object.assign(g, { kind: 'sweep', dir: n?.slide?.dir ?? (Math.sign(s - g.s) || 1), s, t: ms });
        else Object.assign(g, { kind: 'pluck', group: deal(g.wait?.includes(s) ? g.wait : [s]), fired: new Map([[s, ms]]), s, t: ms });
      } else if (what === 'r') { if (!(g.kind === 'scrape' && d < 200)) Object.assign(g, { kind: 'scrape', s: Math.max(1, s), t: ms }); } else if (what === 'b') { if (v || left.kind === 'press') Object.assign(left, { kind: 'press', s, semis: v, pulled: v ? v < 0 : left.pulled, home: s, t: ms, w: clamp(3 / Math.max(.05, x || .1), 14, 45) }); } else if (what === 't') Object.assign(left, { kind: 'mute', s, t: ms });
    },
    // elbow: where the arm comes from, in the directions of the hand; hands-view.js bends the wrist that way
    at(ms, song) { const [a, wa] = goalR(ms, song), [b, wb] = goalL(ms, song), v = [R.step(a, wa, ms), L.step(b, wb, ms)], T = Body.trunk(v[0], v[1]); return v.map((v, i) => { const W = placed(v, !!i), d = add(elbows[i].step(Body.arm(T, W, !!i).elbow, 16, ms), W[0], -1); return { W, bones: S.bones(v.slice(9)), a: v.slice(9), left: !!i, elbow: unit([1, 2, 3].map(k => dot(d, W[k]))) }; }); },
  };
}

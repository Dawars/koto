// Pure reach rules and their result on the actual rig, with no browser or footage.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { canPrepare, deal, trill, scrape, transition, thumbMotion, rollMotion, leftTransition } from '../hand-motion.js';
import { createHands, rightPlan } from '../hands.js';
import { unpack } from '../hands-view.js';
import { onString } from '../body-view.js';
import { tuningLengths } from '../koto-model.js';
import { RING } from '../strings.js';

const note = (t, lane, more = {}) => ({ t, lane, notes: [{ s: lane }], state: '', ...more });
const chord = (t, ...strings) => note(t, strings[0], { notes: strings.map(s => ({ s })) });
const motion = (a, b, speed = 1) => rightPlan([a, b], speed).right.get(a);
assert.deepEqual(deal([3, 3]), [{ s: 3, f: 0 }]);
assert.equal(deal([0, 5, 9]), null);
assert.equal(deal([-1, 0]), null);
assert.equal(deal([12, 13]), null);
assert.equal(scrape(13, false), null);
assert.equal(trill([3, 3]), null);
assert.equal(trill([0, 4, 6]), null);
assert.deepEqual(scrape(11, false), { s: 12, one: false });
assert.deepEqual(scrape(12, false), { s: 12, one: true });
assert.deepEqual(scrape(0, true), { s: 0, one: true });
for (let s = 0; s < 13; s++) {
  for (let n = 0; n < s; n++) {
    const d = s - n, pair = deal([n, s]), roll = trill([s, n]);
    assert.deepEqual(pair, deal([s, n]));
    if (d === 1) assert.deepEqual(pair, [{ s, f: 2, over: n }]);
    else if (d <= 9) assert.deepEqual(pair, [{ s, f: 0 }, { s: n, f: 2 }]);
    else assert.equal(pair, null);
    if (d <= 3) assert.deepEqual(roll.map(g => [g.s, g.f, g.across]), [[s, 1, true], [n, 2, true]]);
    else assert.deepEqual(roll, pair);
    const prep = (a, b) => canPrepare([{ s, f: a }], [{ s: n, f: b }], .2);
    assert.equal(prep(0, 2), d >= 3 && d <= 9);
    assert.equal(prep(0, 1), d >= 3 && d <= 5);
    assert.equal(prep(1, 2), d <= 3);
    assert.ok(!prep(2, 0) && !prep(1, 1));
  }
}
assert.ok(!canPrepare([{ s: 10, f: 0 }], [{ s: 2, f: 2, over: 1 }], .36));
assert.ok(!canPrepare([{ s: 10, f: 0 }], [{ s: 1, f: 2, over: 0 }], .2));
const seq = [note(1, 9), note(1.25, 6)];
assert.equal(motion(...seq, .5).items.length, 1);
assert.equal(motion(...seq, 1).items.length, 2);
assert.equal(motion(...seq, 1).change.kind, 'lift');
assert.equal(motion(note(1, 8), note(1.25, 8)).change.kind, 'quick');
assert.equal(motion(note(1, 8), note(2, 8)).change.kind, 'rest');
assert.equal(motion(note(1, 8, { place: .09 }), note(2, 8)).k, null);
assert.equal(motion(note(1, 8), note(2, 8, { roll: { strings: [8] } })).change.kind, 'turn');
const alternating = (t, gap) => note(t, 8, { roll: { strings: [8, 8 - gap] } });
assert.equal(motion(alternating(1, 3), alternating(2, 4)).change.kind, 'turn');
assert.equal(motion(alternating(1, 4), alternating(2, 3)).change.kind, 'turn');
assert.equal(motion(alternating(1, 4), alternating(2, 5)).kind, 'wideTrill');
assert.equal(motion(note(1, 9, { slide: { to: 5, dir: -1 } }), note(2, 4)).change.kind, 'continue');
assert.notEqual(motion(note(1, 9, { slide: { to: 5, dir: -1 } }), note(2, 6)).change.kind, 'continue');
assert.equal(transition('sweep', 'finger', .1, 1, 1, 1).kind, 'continue');
assert.notEqual(transition('sweep', 'finger', .1, 1, 1, 2).kind, 'continue');
assert.equal(motion(chord(1, 8, 4), chord(2, 9, 7)).change.kind, 'reopen');
assert.equal(leftTransition('press', 'press', 1).clearance < leftTransition('press', 'press', 3).clearance, true);
assert.ok(leftTransition('pull', 'press', 1).hold < leftTransition('press', 'press', 3).hold);
assert.ok(leftTransition('pick', 'press', 1).clearance > leftTransition('press', 'press', 1).clearance);
assert.ok(rollMotion(true).wrist < rollMotion(false).wrist);
const slow = transition('thumb', 'thumb', 1, 0), quick = transition('thumb', 'thumb', .2, 0);
assert.ok(thumbMotion(100, slow).pick > thumbMotion(100, quick).pick);
assert.ok(thumbMotion(100, slow, true).up > thumbMotion(100, slow, false).up);
assert.ok(thumbMotion(180, slow).hand > thumbMotion(50, slow).hand);
assert.ok(thumbMotion(400, slow).hand < thumbMotion(180, slow).hand);
const wide = chord(1, 0, 12);
for (const busy of [{ push: { s: 5, end: .8 } }, { pull: { s: 5, end: .8 } }, { bell: true }, { bare: true }]) {
  const song = [note(.8, 5, busy), wide], copy = structuredClone(song);
  assert.equal(rightPlan(song).split.size, 0);
  assert.deepEqual(song, copy);
}
assert.equal(rightPlan([wide], 1, [{ t: .6, end: .6 }]).split.size, 0);
assert.equal(rightPlan([wide], 1, [{ t: 2, end: .5 }]).split.size, 0);
assert.equal(rightPlan([wide], 1, [{ t: 3, end: .5 }]).split.size, 1);
assert.equal(rightPlan([wide], 1, null).split.size, 1);
assert.deepEqual(rightPlan([wide]).split.get(wide), [{ s: 0, f: 1 }]);
console.log('ok   String limits, finger order, grip changes, tempo, left-hand conflicts and stroke curves');

const bin = gunzipSync(readFileSync(new URL('../hand.bin.gz', import.meta.url)));
const { rig } = unpack(bin.buffer.slice(bin.byteOffset, bin.byteOffset + bin.byteLength));
const L = tuningLengths('hirajoshi');
const offset = (H, h, f, s) => {
  const q = H.S.tip(h.a, f, !h.left), [o, x, y, z] = h.W;
  const p = o.map((v, k) => v + q[0] * x[k] + q[1] * y[k] + q[2] * z[k]);
  const target = onString(s, L[s], h.left ? p[0] : RING);
  return p.map((v, k) => (v - target[k]) * 1000);
};
for (const who of ['first', 'large']) {
  const hands = () => createHands(rig, { lengths: () => L, who });
  let worst = 0;
  for (let s = 1; s < 13; s++) for (let n = 0; n < s; n++) {
    const H = hands(), b = chord(1, s, n), song = { blossoms: [b], t: .95, speed: 1 };
    const [r, l] = H.at(950, song), d = s - n;
    const contacts = [d > 9 ? offset(H, l, 1, n) : offset(H, r, 2, n)];
    if (d > 1) contacts.push(offset(H, r, 0, s));
    worst = Math.max(worst, ...contacts.map(v => Math.hypot(...v)));
    assert.ok(worst < 12, who + ' at ' + [s, n] + ' off by ' + worst.toFixed(1) + ' mm');
    // A pick may be close enough on the wrong side of a string. Check
    // the signed position of both contacts before and after the touches.
    // For neighbours the same middle finger must cross both strings.
    const across = (right, left) => [
      offset(H, right, d === 1 ? 2 : 0, s)[1] * (d === 1 ? 1 : -1),
      (d > 9 ? offset(H, left, 1, n) : offset(H, right, 2, n))[1]
    ];
    const crossed = [false, false];
    for (let ms = 950; ms <= 1190; ms += 10) {
      song.t = ms / 1000;
      const positions = across(...H.at(ms, song));
      if (ms <= 1000) assert.ok(positions.every(y => y < 0), who + ' prepared on wrong side at ' + [s, n]);
      if (ms === 1000) {
        b.state = 'good';
        for (const q of [s, n]) H.touch(['p', q, .5, 0], ms);
      }
      positions.forEach((y, i) => { if (y > 0) crossed[i] = true; });
    }
    assert.ok(crossed.every(Boolean), who + ' missed a stroke at ' + [s, n]);
  }
  // With simultaneous events, either touch may come first. Both hands
  // have to go through their own string, with no string 0/12 wraparound.
  for (const order of [[0, 12], [12, 0]]) {
    const H = hands(), b = chord(1, ...order), song = { blossoms: [b], speed: 1 };
    for (let ms = 0; ms <= 1100; ms += 10) {
      song.t = ms / 1000;
      const [r, l] = H.at(ms, song);
      if (ms === 1000) {
        b.state = 'good';
        for (const s of order) H.touch(['p', s, .5, 0], ms);
      }
      if (ms === 1100) {
        assert.ok(offset(H, r, 0, 12)[1] < -5);
        assert.ok(offset(H, l, 1, 0)[1] > 5);
      }
    }
  }
  // The left hand is needed at a bridge. A far touch reported first
  // must not pull the right thumb away from its playable string.
  {
    const H = hands(), control = hands(), b = chord(1, 0, 12), single = note(1, 12);
    const song = { blossoms: [b], speed: 1, moves: [{ s: 5, t: 1, end: .45 }] };
    for (let ms = 0; ms <= 1100; ms += 10) {
      song.t = ms / 1000;
      const [r] = H.at(ms, song);
      const [expected] = control.at(ms, { ...song, blossoms: [single] });
      if (ms === 1000) {
        single.state = b.state = 'good';
        control.touch(['p', 12, .5, 0], ms);
        for (const s of [0, 12]) H.touch(['p', s, .5, 0], ms);
      }
      if (ms === 1100) {
        assert.ok(offset(H, r, 0, 12)[1] < -5);
        assert.deepEqual(offset(H, r, 0, 12), offset(control, expected, 0, 12));
      }
    }
  }
  console.log('ok   ' + who + ' hand, all 78 pairs, worst waiting distance ' + worst.toFixed(1) + ' mm');
}

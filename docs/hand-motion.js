// Motion selection is independent of the mesh. Strings are 0 (far) to 12
// (near), distances count gaps. The measurements and their limits are in
// reports/Hands on the big screen.md. Rules between observations are policy.
import { NS } from './koto-model.js';
import { FIT } from './hand-fit.js';

const valid = s => Number.isInteger(s) && s >= 0 && s < NS;
const ordered = strings => [...new Set(strings.filter(valid))].sort((a, b) => b - a);
export const MAX_SPAN = 9, MAX_TRILL = 3;
export const covers = (item, s) => s !== undefined && (item.s === s || item.over === s);

// A pair of adjacent strings sounds with one stroke. For a pinch, keep
// thumb and middle in the same order even when the next pair is closer.
export function deal(strings) {
  if (!strings.every(valid)) return null;
  const q = ordered(strings);
  if (!q.length || q.length > 3 || q[0] - q.at(-1) > MAX_SPAN) return null;
  if (q.length === 2 && q[0] - q[1] === 1) return [{ s: q[0], f: 2, over: q[1] }];
  if (q.length === 3 && (q[1] - q[2] > MAX_TRILL || q[0] - q[1] > 5)) return null;
  return q.map((s, i) => ({ s, f: i && i === q.length - 1 ? 2 : i }));
}

// If a chord won't fit, try handing its far note to the unoccupied left
// hand. Otherwise keep a playable subset. Never change the sounding events.
export function chord(strings, leftFree) {
  const right = ordered(strings);
  let left = null;
  if (right.length && !deal(right) && leftFree) left = right.pop();
  while (right.length > 1 && !deal(right)) right.pop();
  return { right, left };
}

export function trill(strings) {
  if (!strings.every(valid)) return null;
  const q = ordered(strings);
  if (q.length !== 2) return null;
  const [near, far] = q, gap = near - far;
  if (gap > MAX_TRILL) return deal(q);
  return [{ s: near, f: 1, x: .0082, across: true }, { s: far, f: 2, x: -.0082, across: true }];
}

export function rollGroup(strings) {
  if (new Set(strings).size === 3) return deal(strings);
  return trill(strings);
}

export function scrape(s, one) {
  if (!valid(s)) return null;
  // A two-string scrape starts at the farther of two neighbours. At
  // string 13 there is no nearer neighbour. Keep the requested string.
  return one || s === NS - 1 ? { s, one: true } : { s: s + 1, one: false };
}

// The two picks of a waiting hand must face each other in anatomical
// order. Test ALL contacts, including a second string swept by one pick.
export function canPrepare(a, b, seconds) {
  if (!(seconds > 0 && seconds < .36) || a.length + b.length > 3) return false;
  return a.every(i => b.every(j => {
    if (i.f === j.f || i.f > 2 || j.f > 2) return false;
    const [near, far] = i.f < j.f ? [i, j] : [j, i];
    const min = (near.over ?? near.s) - far.s, max = near.s - (far.over ?? far.s);
    if (near.f) return min >= 1 && max <= MAX_TRILL;
    return min >= 3 && max <= (far.f === 1 ? 5 : MAX_SPAN);
  }));
}

export function technique(b, items) {
  if (b.roll) {
    const pair = rollGroup(b.roll.strings);
    if (!pair) return 'roll';
    return pair[0].across ? 'trill' : 'wideTrill';
  }
  if (b.slide) return 'sweep';
  if (b.rub) return 'scrape';
  if (b.bare) return 'bare';
  if (items.length > 1) return 'pair';
  if (items[0].over !== undefined) return 'double';
  return items[0].f ? 'finger' : 'thumb';
}

const across = kind => ['roll', 'trill', 'scrape'].includes(kind);
// A transition belongs to the outgoing gesture. 'lead' reserves time
// to change the grip even if both strokes are on exactly the same string.
export function transition(from, to, seconds, delta, direction, nextFinger) {
  // Only continue through the next string with the very same pick.
  const distance = Math.abs(delta);
  if (from === 'sweep' && delta === direction &&
      (direction === -1 && to === 'thumb' || direction === 1 && to === 'finger' && nextFinger === 1))
    return { kind: 'continue', lead: 0, hold: 45 };
  if (to && from !== to && (across(from) || across(to)))
    return { kind: 'turn', lead: .19, hold: 90 };
  if (from === 'thumb' && (to === 'finger' || to === 'double'))
    return { kind: 'lift', lead: .13, hold: 110 };
  if (to && distance >= 3) return { kind: 'leap', lead: .09, hold: 110 };
  if (from === 'thumb' && to === 'thumb' && seconds < .36)
    return { kind: 'quick', lead: .06, hold: 85 };
  if (from === 'pair' && to === 'pair') return { kind: 'reopen', lead: .1, hold: 180 };
  return { kind: 'rest', lead: .06, hold: from === 'thumb' ? 425 : 240 };
}

// Interpolate the measured, independent pick and hand tracks. Until a
// touch actually arrives, hold the preparation frame on the near side.
export function thumbMotion(ms, change, edge) {
  const slow = change?.kind === 'rest', track = slow ? FIT.thumb.solo : FIT.thumb.duet;
  const lift = edge || change?.kind === 'lift' || change?.kind === 'turn';
  const frame = ms < 0 ? Math.max(0, Math.min(5, 6 + .03 * ms)) : Math.min(19, 6 + .03 * (ms + 22));
  const i = Math.floor(frame), sample = a => a[i] + (frame - i) * (a[Math.min(i + 1, 19)] - a[i]);
  const pick = sample(track.pick), hand = sample(track.hand);
  // A quick change clears the strings. A returning pick must not pluck
  // backwards on its way to the next note.
  const up = lift ? .009 * pick : ms > 150 ? .01 * (1 - pick) : 0;
  return { pick: (lift || change?.kind === 'quick' ? .74 : 1) * pick, hand, up };
}

// The wrist contributes more to a free swing. The first interval comes
// from the video. As soon as real taps arrive their timing wins.
export const rollMotion = anchored => anchored
  ? { interval: FIT.tremolo.anchored, travel: .0092, wrist: .24 }
  : { interval: FIT.tremolo.free, travel: .011, wrist: .38 };

// A bridge crossing needs more clearance than a transfer to an adjacent
// press. Never release a held bend just because a new target is visible.
export function leftTransition(from, to, distance) {
  const behind = k => k === 'press' || k === 'pull' || k === 'rest' || k === 'bridge';
  if (behind(from) !== behind(to)) return { hold: 65, clearance: .065 };
  if (from === 'pull' && to === 'press') return { hold: FIT.press.up, clearance: .03 };
  if (behind(from) && distance <= 1) return { hold: FIT.press.up, clearance: .012 };
  return { hold: 110, clearance: .03 };
}

export const pressTime = FIT.press;

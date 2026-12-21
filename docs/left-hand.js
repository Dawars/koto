// The left hand in songs: it bends strings, up (押, push) or down (ヒ, pull). play.js passes on what keys, mouse, fingers and the bend wheel do, and the string a finger lies on.
// As in free play, a finger bends the string under it, whatever sounds there, and every note plucked on it meanwhile. A tail wants its own string: a finger on that string or right beside it is taken to the right string, and to the right kind of bend. Further off it bends the wrong string, and a word shows the right one.
// A key and the bend wheel have no place. They find the tail by themselves, wait for one that is in sight, and otherwise bend the string that sounded last.
// Pressed after the pluck, the note bends when the hand does. Already down when the string is plucked, the note is bent from its first moment. Held to the end of the tail it gives all the extra points, for a part of it a share of them, also when it came late or was let go and pressed anew (Game.loosen). One press gives them for one tail only; a hand that stays down still bends the next one, and is told to press anew.
import { toBend, bentInTime, asks } from './game-core.js'; import { t as tr } from './texts.js';
export const BESIDE = 1, SOON = 1, SIGHT = 2.5, OPEN = { push: 2, pull: -1 }, FIRST = 4, SWIPED = 80, SPARE = .35;      // BESIDE: strings a finger may be off. SOON, SIGHT: a tail comes so many seconds after now: a finger is taken to it, a key waits for it. OPEN: half tones without a tail. FIRST: strings 1 to 4 can't be pushed, and a finger has no room there; a key or the wheel pulls them all the same. SWIPED: ms in which a press may still become a swipe. SPARE: a hand that leaves its tail so many seconds late bends nothing more
export function bendingHand({ st, now, push, stage, score, free = () => false }) {      // free: strings may be bent without a tail; not in lessons
  const down = new Map();      // h: kind, own: the string under the finger (null: a key), b: the blossom it bends, s: the string it bends, on: it is bent now, d: how far, first: it was there in time, paid: this press has had its points, over: when its tail ended
  const sign = (h, b) => { h.told = b; h.up = performance.now(); };      // its sign floats up once for each tail (left-show.js)
  const next = () => st.game.c.blossoms.find(b => (b.push || b.pull) && (!b.state || A.due('push') === b || A.due('pull') === b)), partOf = b => b.push ?? b.pull, sure = (own, b, kind) => !!b?.[kind] && (own === null || Math.abs(b[kind].s - own) <= BESIDE), within = (b, sec) => !!b && (!!b.state || b.t - now() < sec * st.game.c.speed);
  // The tail a finger on string `own` is meant for: one that sounds, or one that is about to.
  const near = own => ['push', 'pull'].map(k => A.due(k)).find(b => b && Math.abs(partOf(b).s - own) <= BESIDE) ?? (b => within(b, SOON) && Math.abs(partOf(b).s - own) <= BESIDE ? b : null)(next());
  const loose = h => { if (h.on) push(h.s, 0, .12); h.on = false; };
  const held = h => { const b = h.b; clearTimeout(h.timer); stage.holding.delete(b); h.b = null; h.over = now(); if (h.paid) { stage.burst(h.s, 'good', tr('mark.pressAnew')); return; } h.paid = true; const g = st.game, more = h.first ? g.held(b) : g.loosen(b, now()); if (b.held) { stage.burst(h.s, 'good', tr(h.kind === 'push' ? 'mark.pushed' : 'mark.pulled')); st.lesson?.pushed?.(h.s); } else if (more) stage.gain(h.s, more); score(); };
  function take(h, b) {      // from here on the hand bends this blossom
    const g = st.game, p = b[h.kind], t = now(); clearTimeout(h.timer); Object.assign(h, { b, s: p.s, d: p.up ?? p.down, on: true, over: null, first: bentInTime(g.c, b, h.kind, t) && b.stay === undefined }); if (!h.paid) g.grip(b, t, h.first); stage.holding.add(b); if (h.told !== b) sign(h, b); if (!h.first && b.stay === undefined) stage.burst(h.s, 'good', tr('mark.pressSooner'));
    h.timer = setTimeout(() => { if (h.b === b && g === st.game) held(h); }, Math.max(0, (b.t + p.end - t) / g.c.speed - .12) * 1000);
  }
  function bend(h, s, d) { if (s < FIRST && (h.kind === 'push' || h.own !== null)) return; Object.assign(h, { s, d, on: true }); if (h.up === undefined) sign(h, null); push(s, d, .09); }      // without a tail
  const A = {
    due: kind => toBend(st.game.c, kind, now()),
    has: id => down.has(id),
    // The hand comes down, a finger on string `own`, a key without one.
    press(id, kind, own = null) {
      A.lift(id); const c = st.game.c, open = free(); if (!open && !asks(c, kind)) return; const h = { kind, own, b: null, s: -1, d: 0, on: false, paid: false, first: false, over: null, timer: 0 }; down.set(id, h);
      const b = own === null ? A.due(kind) : near(own); if (b?.state && b[kind]) { take(h, b); push(h.s, h.d); return; }
      if (own === null) { const n = next(); if (n?.[kind] && (!open || within(n, SIGHT))) { sign(h, n); return; } if (open && st.last !== undefined) bend(h, st.last, OPEN[kind]); return; }
      if (b) { if (b[kind]) { sign(h, b); bend(h, partOf(b).s, b[kind].up ?? b[kind].down); } return; }      // the tail wants the other kind: the finger waits for its swipe
      const lost = A.due(kind), g = st.game, n = next(); if (sure(own, n, kind) && within(n, SIGHT)) sign(h, n); if (lost && (g.lost ?? 0) < 3) { g.lost = (g.lost ?? 0) + 1; stage.burst(lost[kind].s, 'missed', tr('mark.thisString'), stage.alongAt(stage.W * .37)); /* no petals; right of the finger and its sign */ }
      if (kind === 'push') h.timer = setTimeout(() => bend(h, own, OPEN.push), SWIPED); else bend(h, own, OPEN.pull);
    },
    // A finger that has moved to the right: does it pull now? Not when it lies on a string that wants a push.
    swipes(id, own) { const h = down.get(id), b = h?.b ?? near(own); return b ? !!b.pull && !h?.b?.pull : free() || asks(st.game.c, 'pull'); },
    lift(id) { const h = down.get(id); if (!h) return false; down.delete(id); clearTimeout(h.timer); if (h.b) { stage.holding.delete(h.b); if (!h.paid) { const more = st.game?.loosen(h.b, now()); if (more && !st.lesson) stage.gain(h.s, more); else stage.burst(h.s, 'good', tr('mark.holdLonger')); if (more) score(); } } loose(h); return true; },
    clear() { [...down.keys()].forEach(A.lift); },
    // Blossom b has just been caught. How far its note is bent already, in half tones: 0 when no hand is there, or only one that lies further off.
    ready(b) {
      for (const h of down.values()) { if (!sure(h.own, b, h.kind)) continue; const p = b[h.kind]; if (h.b) held(h); if (h.s !== p.s) loose(h); take(h, b); stage.push[p.s] = Math.sign(h.d) * performance.now(); return h.d; } return 0;
    },
    // String s is plucked, and no tail asks for a bend. How far a hand that lies there bends it all the same. One that has only just finished its tail lets go of it.
    bent(s) { for (const h of down.values()) if (h.on && h.s === s) { if (h.over !== null && now() - h.over < SPARE * st.game.c.speed) { h.on = false; stage.push[s] = 0; continue; } return h.d; } return 0; },
    // What there is to see of each hand (left-show.js). pads: the fingers on the left, with their places. A hand that bends nothing yet shows what the next tail asks for; swipe: the finger is there, and the pull still needs its swipe; up: when its sign began to float up; ready: the hand is already down the way that tail wants, so its bar lights up before the pluck. b: the blossom it is for.
    seen(pads) {
      const n = next(), kind = n?.push ? 'push' : 'pull'; return [...new Set([...pads.keys(), ...down.keys()])].flatMap(id => {
        const h = down.get(id), p = pads.get(id), at = p && { x: p.x1, y: p.y1 }, mine = !!n && sure(h ? h.own : p?.s ?? null, n, kind); if (h?.on) return [{ ...at, id, up: h.up, kind: h.kind, s: h.s, b: h.b ?? (mine && h.kind === kind ? n : null), on: true }];
        return mine && (h?.kind === kind || p && within(n, SIGHT)) ? [{ ...at, id, up: h?.kind === kind ? h.up : undefined, kind, s: n[kind].s, b: n, on: false, swipe: kind === 'pull' && !!p && !p.pulled, ready: h?.kind === kind }] : [];
      });
    },
    bends: s => [...down.values()].some(h => h.on && h.s === s),
  };
  return A;
}

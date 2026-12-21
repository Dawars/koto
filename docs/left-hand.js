// The left hand in songs: it bends the note of a blossom with a tail, up (押, push) or down (ヒ, pull). play.js passes on what keys, mouse, fingers and the bend wheel do.
// Pressed after the pluck, the note bends when the hand does. Already down when the string is plucked, the note is bent from its first moment, however long the hand has been there. Until then the hand waits: it bends no other note, and plain blossoms in between sound normal.
// Held to the end of the tail it gives the extra points. One press gives them for one tail only; a hand that stays down still bends the next one, and is told to press anew.
import { toBend, bentInTime, asks } from './game-core.js'; import { t as tr } from './texts.js';
export function bendingHand({ st, now, push, stage, score }) {
  const down = new Map();      // h: kind, b: the blossom it bends, s: the string it bends, on: it is bent now, paid: this press has had its points
  const sign = (h, b) => { h.told = b; h.up = performance.now(); };      // its sign floats up once for each tail (left-show.js)
  const next = () => st.game.c.blossoms.find(b => (b.push || b.pull) && (!b.state || A.due('push') === b || A.due('pull') === b));
  const loose = h => { if (h.on) push(h.s, 0, .12); h.on = false; };
  const held = h => { const b = h.b; clearTimeout(h.timer); stage.holding.delete(b); h.b = null; if (!h.counts) return; if (h.paid) { stage.burst(h.s, 'good', tr('mark.pressAnew')); return; } h.paid = true; st.game.held(b); stage.burst(h.s, 'good', tr(h.kind === 'push' ? 'mark.pushed' : 'mark.pulled')); score(); st.lesson?.pushed?.(h.s); };
  function take(h, b) {      // from here on the hand bends this blossom
    const g = st.game, p = b[h.kind], t = now(); Object.assign(h, { b, s: p.s, on: true, counts: bentInTime(g.c, b, h.kind, t) }); stage.holding.add(b); if (h.told !== b) sign(h, b); if (!h.counts) stage.burst(h.s, 'good', tr('mark.pressSooner'));
    h.timer = setTimeout(() => { if (h.b === b && g === st.game) held(h); }, Math.max(0, (b.t + p.end - t) / g.c.speed - .12) * 1000);
  }
  const A = {
    due: kind => toBend(st.game.c, kind, now()),
    has: id => down.has(id), idle: id => !down.get(id)?.b,
    // The hand comes down. It bends the string that waits, wherever on the left the finger is. A technique that the song doesn't ask for at this level does nothing.
    press(id, kind) {
      A.lift(id); if (!asks(st.game.c, kind)) return; const b = A.due(kind), h = { kind, b: null, s: -1, on: false, paid: false, counts: false, timer: 0 }; down.set(id, h); if (!b) { const n = next(); if (n?.[kind]) sign(h, n); return; }
      take(h, b); push(h.s, kind === 'push' ? b.push.up : b.pull.down);
    },
    lift(id) { const h = down.get(id); if (!h) return false; down.delete(id); clearTimeout(h.timer); if (h.b) { stage.holding.delete(h.b); if (h.counts && !h.paid) stage.burst(h.s, 'good', tr('mark.holdLonger')); } loose(h); return true; },
    clear() { [...down.keys()].forEach(A.lift); },
    // Blossom b has just been caught. How far its note is bent already, in half tones: 0 when no hand is there.
    ready(b) {
      for (const h of down.values()) { const p = b[h.kind]; if (!p) continue; if (h.b) held(h); if (h.s !== p.s) loose(h); take(h, b); const d = p.up ?? p.down; stage.push[p.s] = Math.sign(d) * performance.now(); return d; } return 0;
    },
    // String s is plucked without a bend: a hand that still lay on it from the note before lets go of it.
    plain(s) { for (const h of down.values()) if (h.on && h.s === s) { h.on = false; stage.push[s] = 0; } },
    // What there is to see of each hand (left-show.js). pads: the fingers on the left, with their places. A hand that bends nothing yet shows what the next tail asks for; swipe: the finger is there, and the pull still needs its swipe; up: when its sign began to float up; ready: the hand is already down the way that tail wants, so its bar lights up before the pluck. b: the blossom it is for.
    seen(pads) {
      const n = next(); return [...new Set([...pads.keys(), ...down.keys()])].flatMap(id => {
        const h = down.get(id), p = pads.get(id), at = p && { x: p.x1, y: p.y1 }; if (h?.on) return [{ ...at, id, up: h.up, kind: h.kind, s: h.s, b: h.b, on: true }];
        if (!n) return []; const kind = n.push ? 'push' : 'pull'; return p || h.kind === kind ? [{ ...at, id, up: h?.kind === kind ? h.up : undefined, kind, s: n[kind].s, b: n, on: false, swipe: kind === 'pull' && !!p && !p.pulled, ready: h?.kind === kind }] : [];
      });
    },
    bends: s => [...down.values()].some(h => h.on && h.s === s),
  };
  return A;
}

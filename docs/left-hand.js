// The left hand, in songs and in free play: it bends strings, up (押, push) or down (ヒ, pull). play.js passes on what keys, mouse, fingers and the bend wheel do, and the string a finger lies on.
// As in free play, a finger bends the string under it, whatever sounds there, and every note plucked on it meanwhile. A tail wants its own string: a finger on that string or right beside it is taken to the right string, and to the right kind of bend. Further off it bends the wrong string, and a word shows the right one.
// In songs, where no tail asks for a bend, a finger beside a string that sounds is taken to that one, if its own is silent and not about to be plucked. The push goes as far as fits there: a half tone, a whole one or one and a half (stepUp in game-core.js).
// A key and the bend wheel have no place. They find the tail by themselves, wait for one that is in sight, and otherwise bend the string that sounded last.
// Pressed after the pluck, the note bends when the hand does. Already down when the string is plucked, the note is bent from its first moment. Held to the end of the tail it gives all the extra points, for a part of it a share of them, also when it came late or was let go and pressed anew (Game.loosen). One press gives them for one tail only; a hand that stays down still bends the next one, and is told to press anew.
import { toBend, bentInTime, asks, stepUp } from './game-core.js'; import { t as tr } from './texts.js';
export const BESIDE = 1, SOON = 1, SIGHT = 2.5, OPEN = { push: 2, pull: -1 }, FIRST = 4, SPARE = .35, RINGS = 2500;      // BESIDE: strings a finger may be off. SOON, SIGHT: a tail comes so many seconds after now: a finger is taken to it, a key waits for it. OPEN: half tones without a tail; a push then goes as far as fits the string. RINGS: milliseconds after its pluck a string counts as sounding. FIRST: strings 1 to 4 can't be pushed, and a finger has no room there; a key or the wheel pulls them all the same. SPARE: a hand that leaves its tail so many seconds late bends nothing more
// Vibrato (揺り色): whoever stays on a string after the pluck makes it sway, in free play and on the pink long notes. The string is pushed a little and let go, five times a second, after a moment of rest, first shallow and then deeper. A string that is pushed or pulled at the time does not sway as well.
// AFTER: seconds of rest, fewer on a pink note, whose tail may be short. TURN: seconds up, and as many down. DEEP: half tones. LONGEST: seconds, after them the string has faded and the hand rests.
export const SWAY = { AFTER: .35, TURN: .1, DEEP: .6, LONGEST: 7 };
export function swaying({ press, stage, bent = () => false, wake = () => {} }) {
  const on = new Map();      // id of the finger or key: { s, n: turns so far, up, timer }
  const rest = h => { clearTimeout(h.timer); if (![...on.values()].some(q => q !== h && q.s === h.s && q.n)) stage.sway[h.s] = 0; if (h.up && !bent(h.s)) press(h.s, 0, .05); h.up = false; wake(); };
  const turn = h => {
    if (h.n * SWAY.TURN > SWAY.LONGEST) { rest(h); return; } if (!h.n) { stage.sway[h.s] = performance.now(); wake(); }
    const free = !bent(h.s); if (h.up) { if (free) press(h.s, 0, .035); h.up = false; } else if (free) { press(h.s, SWAY.DEEP * Math.min(1, .5 + h.n / 8), .035); h.up = true; }
    h.n++; h.timer = setTimeout(turn, SWAY.TURN * 1000, h);
  };
  const A = {
    start(id, s, after = SWAY.AFTER) { A.stop(id); for (const [k, h] of on) if (h.s === s) A.stop(k); const h = { s, n: 0, up: false, timer: 0 }; on.set(id, h); h.timer = setTimeout(turn, after * 1000, h); },
    stop(id) { const h = on.get(id); if (!h) return; on.delete(id); rest(h); },
    clear() { [...on.keys()].forEach(A.stop); },
  };
  return A;
}
export function bendingHand({ st, now, push, stage, score, free = () => false, strings = () => undefined }) {      // strings: the tuning of free play. free: strings may be bent without a tail; not in lessons. Free play has no tails, so there a key bends the string plucked last
  const down = new Map();      // h: kind, own: the string under the finger (null: a key), b: the blossom it bends, s: the string it bends, on: it is bent now, d: how far, first: it was there in time, paid: this press has had its points, over: when its tail ended
  const sign = (h, b) => { h.told = b; h.up = performance.now(); };      // its sign floats up once for each tail (left-show.js)
  const song = () => st.mode === 'play', next = () => song() ? st.game.c.blossoms.find(b => (b.push || b.pull) && (!b.state || A.due('push') === b || A.due('pull') === b)) : null, partOf = b => b.push ?? b.pull, sure = (own, b, kind) => !!b?.[kind] && (own === null || Math.abs(b[kind].s - own) <= BESIDE), within = (b, sec) => !!b && (!!b.state || b.t - now() < sec * st.game.c.speed);
  // The tail a finger on string `own` is meant for: one that sounds, or one that is about to.
  const near = own => ['push', 'pull'].map(k => A.due(k)).find(b => b && Math.abs(partOf(b).s - own) <= BESIDE) ?? (b => within(b, SOON) && Math.abs(partOf(b).s - own) <= BESIDE ? b : null)(next());
  const far = (kind, s) => kind !== 'push' ? OPEN[kind] : song() ? stepUp(st.game.c.tuning?.strings, s, st.game.c, now()) : stepUp(strings(), s);
  const sounding = own => {      // the string a finger on `own` means, without a tail. In free play it is always its own
    if (!song()) return own; const age = s => performance.now() - (stage.shake?.[s] ?? -1e9), t = now(), c = st.game.c; if (own < FIRST || age(own) < RINGS || c.blossoms.some(b => !b.state && b.lane === own && b.t > t - .2 && b.t - t < SOON * c.speed)) return own;
    return [own - 1, own + 1].filter(s => s >= FIRST && s < 13 && age(s) < RINGS).sort((a, b) => age(a) - age(b))[0] ?? own;
  };
  const loose = h => { if (h.on) push(h.s, [...down.values()].find(q => q !== h && q.on && q.s === h.s)?.d ?? 0, .12); h.on = false; };      // another finger may still bend the same string
  const held = h => { const b = h.b; clearTimeout(h.timer); stage.holding.delete(b); h.b = null; h.over = now(); h.stay = b.push?.stay ? b.t + b.push.stay : 0; if (h.paid) { stage.burst(h.s, 'good', tr('mark.pressAnew')); return; } h.paid = true; const g = st.game, more = h.first ? g.held(b) : g.loosen(b, now()); if (b.held) { stage.burst(h.s, 'good', tr(h.kind === 'push' ? 'mark.pushed' : 'mark.pulled')); st.lesson?.pushed?.(h.s); } else if (more) stage.gain(h.s, more); score(); };
  function take(h, b) {      // from here on the hand bends this blossom
    const g = st.game, p = b[h.kind], t = now(); clearTimeout(h.timer); Object.assign(h, { b, s: p.s, d: p.up ?? p.down, on: true, over: null, first: bentInTime(g.c, b, h.kind, t) && b.stay === undefined }); if (!h.paid) g.grip(b, t, h.first); stage.holding.add(b); if (h.told !== b) sign(h, b); if (!h.first && b.stay === undefined) stage.burst(h.s, 'good', tr('mark.pressSooner'));
    h.timer = setTimeout(() => { if (h.b === b && g === st.game) held(h); }, Math.max(0, (b.t + p.end - t) / g.c.speed - .12) * 1000);
  }
  function bend(h, s, d, time = .09) { if (s < FIRST && (h.kind === 'push' || h.own !== null)) return; Object.assign(h, { s, d, on: true }); if (h.up === undefined) sign(h, null); push(s, d, time); }      // without a tail
  const A = {
    due: kind => song() ? toBend(st.game.c, kind, now()) : null,
    has: id => down.has(id),
    // The hand bends: a finger that has swiped on string `own` (down: push, right: pull), or a key, without one.
    press(id, kind, own = null) {
      A.lift(id); const open = free(); if (!open && !asks(st.game.c, kind)) return; const h = { kind, own, b: null, s: -1, d: 0, on: false, paid: false, first: false, over: null, timer: 0 }; down.set(id, h);
      const b = own === null ? A.due(kind) : near(own); if (b?.state && b[kind]) { take(h, b); push(h.s, h.d); return; }
      if (own === null) { const n = next(); if (n?.[kind] && (!open || within(n, SIGHT))) { sign(h, n); return; } if (open && st.last !== undefined) bend(h, st.last, far(kind, st.last)); return; }
      if (b) { if (b[kind]) { sign(h, b); bend(h, partOf(b).s, b[kind].up ?? b[kind].down); } else down.delete(id); return; }      // the tail wants the other kind: the finger still has to make that swipe
      const lost = A.due(kind), g = st.game, n = next(); if (sure(own, n, kind) && within(n, SIGHT)) sign(h, n); if (lost && (g.lost ?? 0) < 3) { g.lost = (g.lost ?? 0) + 1; stage.burst(lost[kind].s, 'missed', tr('mark.thisString'), stage.alongAt(stage.W * .37)); /* no petals; right of the finger and its sign */ }
      const s = sounding(own); bend(h, s, far(kind, s));
    },
    // Which bend the tail near string `own` asks for, or null: a slanted swipe counts as that one.
    wants(own) { const b = near(own); return b ? b.push ? 'push' : 'pull' : null; },
    lift(id) { const h = down.get(id); if (!h) return false; down.delete(id); clearTimeout(h.timer); if (h.b) { stage.holding.delete(h.b); if (!h.paid) { const more = st.game?.loosen(h.b, now()); if (more && !st.lesson) stage.gain(h.s, more); else stage.burst(h.s, 'good', tr('mark.holdLonger')); if (more) score(); } }
      const g = st.game, left = h.on && h.stay ? (h.stay - now()) / g.c.speed : 0; if (left > .05) { h.on = false; setTimeout(() => { if (st.game === g && ![...down.values()].some(q => q.on && q.s === h.s)) push(h.s, 0, .12); }, left * 1000); return true; }      /* a short push of the trial (roomy in lively.js): the koto holds the string for the rest of the note */
      loose(h); return true; },
    // Free play: string s is about to be plucked. A key, the wheel or a button that is down goes along to it, so the note is bent from its first moment (押し手, the push before the note).
    follow(s) { for (const h of down.values()) if (h.own === null && !(h.on && h.s === s)) { loose(h); h.up = undefined; bend(h, s, far(h.kind, s), .006); } },
    clear() { [...down.keys()].forEach(A.lift); },
    // Blossom b has just been caught. How far its note is bent already, in half tones: 0 when no hand is there, or only one that lies further off.
    ready(b) {
      for (const h of down.values()) { if (!sure(h.own, b, h.kind)) continue; const p = b[h.kind]; if (h.b) held(h); if (p.on) h.paid = false;      /* pressed first, and the same string again: the hand stays down, only deeper or less deep */ if (h.s !== p.s) loose(h); take(h, b); stage.push[p.s] = Math.sign(h.d) * performance.now(); return h.d; } return 0;
    },
    // String s is plucked, and no tail asks for a bend. How far a hand that lies there bends it all the same. One that has only just finished its tail lets go of it.
    bent(s) { for (const h of down.values()) if (h.on && h.s === s) { if (h.over !== null && now() - h.over < SPARE * st.game.c.speed) { h.on = false; stage.push[s] = 0; continue; } return h.d; } return 0; },
    // What there is to see of each hand (left-show.js). pads: the fingers on the left, with their places. A hand that bends nothing yet shows what the next tail asks for; swipe: the finger is there and still has to swipe, down or to the right; up: when its sign began to float up; ready: the hand is already down the way that tail wants, so its bar lights up before the pluck. b: the blossom it is for.
    seen(pads) {
      const n = next(), kind = n?.push ? 'push' : 'pull'; return [...new Set([...pads.keys(), ...down.keys()])].flatMap(id => {
        const h = down.get(id), p = pads.get(id), at = p && { x: p.x1, y: p.y1 }, mine = !!n && sure(h ? h.own : p?.s ?? null, n, kind); if (h?.on) return [{ ...at, id, up: h.up, kind: h.kind, s: h.s, b: h.b ?? (mine && h.kind === kind ? n : null), on: true }];
        return mine && (h?.kind === kind || p && within(n, SIGHT)) ? [{ ...at, id, up: h?.kind === kind ? h.up : undefined, kind, s: n[kind].s, b: n, on: false, swipe: !!p && !p.kind, ready: h?.kind === kind }] : [];
      });
    },
    bends: s => [...down.values()].some(h => h.on && h.s === s),
  };
  return A;
}

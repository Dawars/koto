import { crossed } from './strings.js'; import { forceAt, placeFor } from './koto-model.js'; import { slideNotes } from './note-events.js'; import { loudAt } from './game-core.js';
// Glissandi in songs where nobody asked for one: a finger that runs across the strings, or keys pressed one after the other. play.js makes the sound; here is what it costs.
// A tap that catches nothing is a wrong tap. The first strings of a glissando look just like one, so such a tap waits a moment: when the hand runs on, it was none. A glissando is free. A finger that slides onto a string sounds it, but catches no blossom there: only an orange ribbon asks for sliding, everything else for a touch of its own. Keys are touches, so they do catch: a run of keys over a blossom and further than the string beside it counts as one wrong tap.
export const SETTLE = 250, KEYS = 160, RUN = 3;      // ms a tap waits; ms from key to key; so many keys in a row are a glissando (a finger shows it by moving)
export function createGlide({ stray, back = () => {}, clock = () => performance.now() }) {      // stray(q): q is a wrong tap after all. back(q): it was none, the hand has started a tremolo
  const hands = new Map();      // h: s: its string, open: taps that wait, run: it is a glissando, hit: the blossom it has just run over, since: strings after that
  const settle = h => { clearTimeout(h.timer); const q = h.open.splice(0); if (q.length) h.paid = q; q.forEach(stray); }, wait = h => { clearTimeout(h.timer); h.timer = setTimeout(() => settle(h), SETTLE); };
  const over = (h, q, caught) => { if (caught) { h.hit = q; h.since = 0; } else if (h.hit && ++h.since > 1) { stray(h.hit); h.hit = null; } };
  const A = {
    // q: the string and the moment, kept for stray. caught: this tap has caught a blossom.
    down(id, q, caught) { A.up(id); const h = { s: q.s, open: caught ? [] : [q], run: false, hit: null, since: 0, dir: 0, n: 1, at: clock() }; hands.set(id, h); if (!caught) wait(h); return h; },
    runs(id) { const h = hands.get(id); if (h) { clearTimeout(h.timer); h.open = []; h.run = true; } },
    wait(id) { const h = hands.get(id); if (h?.open.length) wait(h); },      // the hand moves: a moment more to see what it does
    // A tremolo of the player's own has started: the tap before it was none, also when it was counted already. s: on this string only.
    free(id, s) { const h = hands.get(id); if (!h || s !== undefined && h.s !== s) return; clearTimeout(h.timer); h.open = []; h.paid?.forEach(back); h.paid = null; h.run = true; },
    key(q, caught) {
      const h = hands.get('keys'), way = h ? q.s - h.s : 0, ms = clock(); if (!h || ms - h.at > KEYS || Math.abs(way) !== 1 || h.dir && way !== h.dir) { A.down('keys', q, caught); return; }
      Object.assign(h, { s: q.s, dir: way, at: ms }); h.n++; if (!caught && !h.run) { h.open.push(q); wait(h); } if (!h.run && h.n >= RUN && h.open.length) A.runs('keys'); if (h.run) over(h, q, caught);
    },
    up(id) { const h = hands.get(id); if (!h) return; hands.delete(id); settle(h); },
    clear() { [...hands.keys()].forEach(A.up); },
  };
  return A;
}
// The silent glissando: a hand that touches the strings, left of where they are plucked, runs on across them and stops every string it meets, in songs and in free play. A finger that only rolls a little stays on its string.
// lay(id, s, x, all): the finger lies on string s and stops it. on(id, s, moved): it lies there now; play.js looks whether a white blossom waits there. gap(x): from string to string, in points.
export function wiping({ stage, lay, on, gap }) {
  const hands = new Map();      // y: where it was, s: its string, run: it is on its way
  return {
    down(id, s, y) { hands.set(id, { s, y, run: false }); },
    // True when this finger is one of these hands.
    to(id, x, y) {
      const h = hands.get(id); if (!h) return false; if (!h.run && Math.abs(y - h.y) < Math.max(14, .8 * gap(x))) return true;
      const hit = crossed(stage, x, h.y, y).filter(s => s !== h.s); if (!hit.length) { if (h.run) h.y = y; return true; }
      if (!h.run) { h.run = true; lay(id, h.s, x, true); } h.y = y; for (const s of hit) lay(id, s, x, true); h.s = hit.at(-1); on(id, h.s); return true;
    },
    up(id) { hands.delete(id); }, clear() { hands.clear(); },
  };
}
// ---- the slide (流し爪): across the strings ----
// On an orange blossom: touch its first string in time, then run over the strings along the ribbon. Every string sounds when the finger crosses it, so the hand sets the pace. Most of the strings give the extra points, and none of them is ever a wrong tap. On a keyboard: the keys of the strings one after the other.
// A short slide (a run of quick notes, glissandi in game-core.js) may also be tapped string by string, as it is written.
// Where the ribbon runs into the next blossom (slide.then), the finger stays down: it catches that one when it reaches its string, and goes on with whatever it asks for, a zigzag, a long press or a slide further on. A finger that is there too early waits, and the note sounds in its time.
// A slide goes one way only, away from the player or towards them. A finger that turns back has left it (turned) and needs a new touch for the next blossom: until it lifts, the strings under it sound, but it catches nothing (back in run).
// Any finger that plucks may also run on across the strings on its own, and what that costs stands at the top. Within one string of an orange blossom, in its time and direction, it is on that slide. Any other blossom it only passes: the string sounds, the blossom still waits for its touch.
export function sliding({ st, now, stage, strike, tap, takeUp, pickUp, hold, letGo, score, tr, gapAt, rubs, runs, holds, pressed, glide, zig }) {
  const spot = b => ({ b, far: 0, ripe: true }), over = b => now() > b.t + b.slide.end + 1.5 * st.game.c.speed;
  const S = {
    sound(b, s, force = 1, x) { const { along } = b.notes[0], pos = along ? placeFor(along / 100) : undefined; strike(s, forceAt(Math.min(.9, slideNotes(b.notes[0])[b.slide.strings.indexOf(s)].vel * force), pos), pos ? { pluckPos: pos } : undefined, undefined, x); },
    hit(r, s, force) {
      const b = r.b; if (!b.slide.strings.includes(s) || r.seen.has(s)) return; r.seen.add(s); S.sound(b, s, force, r.x);
      if (r.seen.size >= b.slide.need && stage.holding.has(b) && st.game.held(b)) { stage.burst(s, b.state, b.slide.run ? undefined : tr('mark.slide')); score(); st.lesson?.slid?.(b.slide.dir); }
    },
    to(id, r, x, y, ms) {
      const v = Math.abs(y - r.y) / Math.max(1, ms - r.t), hit = crossed(stage, x, r.y, y), was = { y: r.y, t: r.t }; if (hit.some(s => S.turned(r, s))) { letGo(id); rubs.delete(id); if (!st.lesson) { runs.set(id, { ...was, y0: r.y, first: -1, on: true, back: true }); S.run(id, x, y, ms); } return; } r.y = y; r.t = ms; r.x = x;
      hit.forEach(s => { if (s === r.hit && ms - r.hitAt < 150) return; r.hit = s; r.hitAt = ms; S.hit(r, s, Math.min(1.3, .75 + .35 * v)); });      // the strings are not quite level, so a finger can cross the same one twice
      { const s = stage.stringAt(x, y).s; S.land(id, r, s, undefined, hit.includes(s)); }
    },
    // Has the finger turned back? r.top: how far it has come, at most to the end of the ribbon, so one that shot past the end may come back to it. On the last string it may move by one string, or a zigzag that begins too early would count.
    turned(r, s) {
      const { dir, to, strings, then } = r.b.slide, end = Math.max(to * dir, then ? then.lane * dir : -99), at = s * dir; r.top ??= strings[0] * dir; if (r.seen.size > 1 && at < r.top - r.seen.has(to)) return true; r.top = Math.max(r.top, Math.min(at, end)); return false;
    },
    // The hand is on string s: does the next blossom wait there? code: the key that is down. over: the finger has crossed the string, so it sounds now if it may; a finger only near it plucks in the time of the note.
    land(id, r, s, code, over = true) {
      const b = r.b, n = b.slide.then, g = st.game; if (!n || !r.seen.has(b.slide.to)) return false; const on = n.roll?.strings ?? [n.lane]; r.there = on.includes(s); if (!r.there) return false;
      const go = () => {
        r.wait = 0; if (rubs.get(id) !== r || !r.there || st.game !== g || st.mode !== 'play' || code && !pressed.has(code)) return; if (n.state) { stage.holding.delete(b); if (n.state === 'missed') pickUp(code ?? id, n.lane, 0, false, r.x, r.y); return; } if (!g.due(n, now())) return;
        stage.holding.delete(b); rubs.delete(id); stage.down[n.lane] = performance.now(); if (tap(s, performance.now(), 0, spot(n)) && !takeUp(id, n, r.x, r.y, s)) hold(code ?? id, n.lane, n);
      };
      if (now() >= n.t || over && g.due(n, now()) && !on.includes(b.slide.to)) go(); else r.wait ||= setTimeout(go, (n.t - now()) / g.c.speed * 1000 + 4); return true;
    },
    // A finger that comes down on a string of a short slide that has begun goes on with it.
    join(id, s, x, y) {
      const b = [...stage.holding].find(b => b.slide?.run && b.state && !over(b) && b.slide.strings.includes(s) && !b.slide.seen?.has(s)); if (!b || st.game.c.blossoms.some(q => q.lane === s && !q.state && st.game.due(q, now()))) return false;
      takeUp(id, b, x, y); const r = rubs.get(id); S.hit(r, s, 1); return true;
    },
    run(id, x, y, ms) {
      const q = runs.get(id), g = st.game; if (zig?.song(id, q, x, y, ms)) return; if (!q.on) { const h = holds.get(id); if (Math.abs(y - q.y0) < Math.max(14, .8 * gapAt(x)) || h?.b && stage.holding.has(h.b)) return; }      // a finger that only rolls a little, or holds a long note, stays where it is
      const v = Math.abs(y - q.y) / Math.max(1, ms - q.t), dir = Math.sign(y - q.y), hit = crossed(stage, x, q.y, y).filter(s => s !== q.first && !(s === q.hit && ms - q.hitAt < 150));
      if (!q.on) { if (!hit.length) return; q.on = true; letGo(id); glide.runs(id); } Object.assign(q, { y, t: ms, first: -1 });
      for (const [i, s] of hit.entries()) {
        if (q.way && (s - q.top) * q.way < 0) q.back = true; else { q.way ??= dir; q.top = s; }
        const t = now(), slide = q.back ? null : g.c.blossoms.find(b => b.slide && !b.state && g.due(b, t) && b.slide.dir === dir && Math.abs(b.lane - s) <= 1); q.hit = s; q.hitAt = ms;
        if (slide) { tap(slide.lane, ms, 0, spot(slide)); takeUp(id, slide, x, y); runs.delete(id); glide.up(id); hit.slice(i).forEach(k => S.hit(rubs.get(id), k, 1)); return; }
        strike(s, loudAt(g.c, t, s) * Math.min(1, .7 + .3 * v), undefined, undefined, x); stage.down[s] = performance.now();
      }
    },
    key(l, code) {
      const r = rubs.get('keys'), b = r?.b; if (!b?.slide || over(b)) return false; const g = st.game, B = b.slide; if (B.run && !B.strings.includes(l) && (l - B.s) * (l - B.to) < 0 && !g.c.blossoms.some(q => q.lane === l && !q.state && g.due(q, now()))) return true;      /* between its strings: silent */
      if (!r.seen.has(l) && b.slide.strings.includes(l) && !g.c.blossoms.some(q => q.lane === l && !q.state && g.due(q, now()))) { S.hit(r, l); S.land('keys', r, l, code); return true; }
      return S.land('keys', r, l, code);
    },
  };
  return S;
}

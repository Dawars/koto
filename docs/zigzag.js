import { noteEvents } from './note-events.js'; import { roll, TWO } from './tremolo.js'; import { loudAt } from './game-core.js'; import { GEOM } from './koto-model.js'; import { placed } from './strings.js';
// ---- tremolo by hand: a zigzag with the right hand, along the string or across it ----
// The koto plays the fast strokes, and draws another variant every time (tremolo.js): swell, pace, colour, and whether the left hand sways. It goes on as long as the hand does.
// In a song a green blossom asks for it. It also works everywhere else, on any string:
// - A green blossom that was missed or let go can still be taken up until its band ends (late). What was played of it gives a part of the points, as with the tails of long notes.
// - A zigzag on a string that asks for none sounds in the loudness of its place in the song (loudAt) and costs nothing: the tap that began it is no wrong tap (free in glide.js).
// - One that began too early, or one string beside a green blossom, is on it as soon as its time has come (over).
// With ← and → the key of the string has to be down as well: on two strings both keys.
// A finger that has plucked in a song may also scrape (scratch): a quick way to the left along its string sounds as in free play and costs nothing. On a keyboard: ← while the key of the string is down.
// f, q: a finger, with where it was (y), where its stroke began (x0, y0) and its zigzag so far (z across, w along the string).
export const LAST = .3;      // s that have to be left of a band to take it up
export function zigzags({ st, now, stage, sound, pluck, press, tap, takeUp, swiped, scrape, rub, turn, letGo, score, tr, gapAt, rubs, runs, holds, fingers, pressed, glide, sways, wake, nearest, TURN }) {
  const inSong = () => st.mode === 'play' && !st.auto && !st.lesson, held = id => { const h = holds.get(id); return !!h?.b && stage.holding.has(h.b); };
  const isDown = s => [...pressed.values()].some(q => q.some(l => Math.abs(l - s) <= (st.mode === 'play' ? st.game?.V.reach ?? 0 : 0))), onString = r => (r.b?.roll.strings ?? [r.s]).every(isDown);
  function askString(b) { const g = st.game; if (b.asked || g.asked >= 3) return; b.asked = true; g.asked = (g.asked ?? 0) + 1; stage.burst(b.roll.s, 'missed', tr('mark.holdString')); }
  const WIDE = 2.2;
  const REST = 450, AHEAD = .12, sounds = r => r.strings ?? [r.s], allRoll = b => b.roll.strings.every(s => [...rubs.values()].some(q => q.b === b && q.live && sounds(q).includes(s)));
  // How much of its length has to sound for all the points; a late start does not make it shorter.
  const share = b => (b.sung ?? 0) / Math.min(b.roll.need, .6 * (b.room ?? b.roll.end));
  function over(id, r) {      // a zigzag of the player's own meets a green blossom
    const g = st.game, t = now(), near = id === 'keys' ? g.V.reach : 1, b = g.c.blossoms.find(b => b.roll && !b.state && t >= b.t && g.due(b, t) && b.roll.strings.some(s => Math.abs(s - r.s) <= near)); if (!b) return false;
    r.roll = null; rubs.delete(id); runs.delete(id); glide.up(id); if (tap(b.lane, performance.now(), 0, { b, far: 0, ripe: true }) !== b) return true;
    takeUp(id, b, r.x, r.y, r.s); const n = rubs.get(id); Object.assign(n, { dir: r.dir, up: r.up, ends: r.ends, arrows: r.arrows }); Z.start(id, n); return true;
  }
  function own(dir, s) {      // ← and → by turns in a song, on the string whose key is down
    if (s === undefined || !inSong() || [...holds.keys()].some(held)) return; const ms = performance.now(), r = rubs.get('keys'); if (!r || r.b || r.s !== s || !r.roll && ms - r.began > 600) { const q = rub('keys', s, null); turn(q, dir, ms); if (dir < 0) { scrape(q); glide.free('keys', s); } else glide.wait('keys'); return; }
    if (dir === r.dir) { if (dir < 0 && !r.roll) { r.began = ms; scrape(r); } return; } r.dir = dir; r.turned = ms; if (!r.roll) { r.arrows = true; Z.start('keys', r); glide.free('keys', s); }
  }
  const Z = {
    // The key of the string is pressed again during its tremolo: not a new pluck and not a wrong tap.
    again: l => { const b = rubs.get('keys')?.b, g = st.game; return !!b?.roll && b.roll.strings.length === 1 && stage.holding.has(b) && Math.abs(b.roll.s - l) <= g.V.reach && !g.c.blossoms.some(q => q.lane === l && !q.state && g.due(q, now())); },
    // On two strings at once each finger has its own string and its own zigzag: the first one catches the blossom, the next one joins it, and only the time counts in which all of them move. On a keyboard the keys of the two strings by turns are the two fingers.
    join(id, l, x = null, y = 0) {
      const b = [...stage.holding].find(b => b.roll?.strings.length > 1); if (!b || st.game.c.blossoms.some(q => q.lane === l && !q.state && st.game.due(q, now()))) return false;
      const keys = rubs.get('keys'), open = b.roll.strings.filter(s => Math.abs(s - l) <= (id === 'keys' ? 0 : 1) && (id === 'keys' || ![...rubs.values()].some(q => q.b === b && sounds(q).includes(s)))); if (!open.length) return false; const s = nearest(open, l);
      if (id !== 'keys' || !keys?.roll) pluck([{ ...b.notes[0], s, tech: 'plain' }], st.game.c.speed); if (id !== 'keys') { takeUp(id, b, x, y, s); return true; }
      const r = keys?.b === b ? keys : (takeUp('keys', b), rubs.get('keys')); r.turned = performance.now(); r.arrows = false; if (r.key === undefined) r.key = b.lane; if (s !== r.key && !r.roll) Z.start('keys', r); r.key = s; return true;
    },
    all: b => allRoll(b),
    start(id, r) {
      const b = r.b, g = st.game, speed = g?.c.speed ?? 1, left = b ? b.t + b.roll.end - now() : 8; r.turned = performance.now(); if (left < .25) return;
      const own = b?.notes[0].rubs, gone = own ? now() - b.t : 0, fresh = len => ({ ev: (own ? [{ ...b.notes[0], t: 0, rubs: own.filter(q => q[0] >= gone).map(([dt, ...q]) => [dt - gone, ...q]) }] : roll({ s: r.s, strings: r.strings, t: 0, len, vel: b && !r.strings?.[1] && b.roll.strings.length > 1 ? b.notes[0].vel * TWO : b?.notes[0].vel ?? (inSong() ? loudAt(g.c, now(), r.s) : undefined) })).flatMap(n => noteEvents(n, t => t / speed, 0)).sort((p, q) => p.t - q.t), i: 0, at: sound.ctx.currentTime + .02 }); r.roll = fresh(left); r.sung = b?.sung ?? 0; let was = performance.now(), quiet = false;
      const step = () => {
        const R = r.roll, ms = performance.now(), on = rubs.get(id) === r, alive = on && ms - r.turned < REST && (!r.arrows || onString(r)), t0 = sound.ctx.currentTime + .03, out = []; while (R.i < R.ev.length && R.at + R.ev[R.i].t < t0 + AHEAD) { const e = R.ev[R.i++]; if (alive) out.push({ ...e, ...(e.type === 'pluck' ? { opt: { ...e.opt, ...placed(stage, e.s, r.x) } } : {}), t: Math.max(0, R.at + e.t - t0) }); }
        r.live = alive; if (!alive && !quiet) for (const s of sounds(r)) press(s, 0, .03); quiet = !alive; if (out.length) { sound.later({ type: 'add', notes: out, at0: t0 }); sounds(r).forEach(s => { stage.shake[s] = ms; }); st.last = r.s; wake(); } if (alive && (!b || allRoll(b))) r.sung += (ms - was) / 1000 * speed; was = ms; if (b) b.sung = Math.max(b.sung ?? 0, r.sung); else if (on && alive && inSong() && over(id, r)) { clearInterval(timer); return; }
        if (b && r.sung >= Math.min(b.roll.need, .6 * (b.room ??= left)) && stage.holding.has(b) && g === st.game && g.held(b)) { stage.burst(b.roll.s, b.state, tr(b.state === 'perfect' ? own ? 'mark.perfectRub' : 'mark.perfectRoll' : own ? 'mark.goodRub' : 'mark.goodRoll')); score(); }
        if (!on || !b && !alive || b && R.i >= R.ev.length) { clearInterval(timer); r.roll = null; if (on) { rubs.delete(id); const f = fingers.get(id) ?? runs.get(id); if (f) Object.assign(f, { x0: f.px ?? f.x0, y0: f.y, t0: ms, z: null }); } } else if (R.i >= R.ev.length) r.roll = fresh(8);
      }, timer = setInterval(step, 40); step();
    },
    // On a green blossom any turn counts, along the string or across it.
    to(id, r, x, y) {
      const at = { dir: x, up: y }, far = r.ends ??= { dir: r.from, up: r.y }; for (const k of ['dir', 'up']) { const d = at[k] - far[k]; if (!r[k] || d * r[k] < 0 ? Math.abs(d) > TURN : true) { if (Math.sign(d) && Math.sign(d) !== r[k]) { r[k] = Math.sign(d); r.turned = performance.now(); if (!r.roll) Z.start(id, r); } far[k] = at[k]; } }
    },
    // Free play: left scrapes, and turning back at once makes a tremolo.
    rub(id, r, x, ms) {
      const was = r.x, dt = ms - r.t; if (!r.dir) { if (Math.abs(x - r.from) < TURN) return; r.x = r.far = x; r.t = ms; turn(r, Math.sign(x - r.from), ms); if (r.dir < 0) scrape(r, r.from, dt); return; }
      if ((x - r.far) * r.dir >= 0) { r.far = x; if (dt < 28 || x === r.x) return; r.x = x; r.t = ms; if (r.dir < 0) scrape(r, was, dt); } else if (Math.abs(x - r.far) > TURN) { const fast = ms - r.began < 600, far = r.far; r.far = r.x = x; r.t = ms; turn(r, -r.dir, ms); if (fast) Z.start(id, r); else if (r.dir < 0) scrape(r, far, dt); }
    },
    // Across the strings: a zigzag or a slide? The hand turns back twice, quickly, and each way covers at most about two strings: a zigzag, on the string in the middle of it. Anything wider is a slide, also one that goes up and down.
    across(id, f, x, y, ms) {
      const z = f.z ??= { dir: 0, y: f.y0, t: ms, far: f.y0, at: ms, n: 0 }, gap = gapAt(x); if (!z.dir) { if (Math.abs(y - z.y) > 4) { z.dir = Math.sign(y - z.y); z.far = y; z.at = ms; } return false; }
      if ((y - z.far) * z.dir >= 0) { z.far = y; z.at = ms; return false; } if (Math.abs(y - z.far) < 4) return false;
      const wide = Math.abs(z.far - z.y) / gap, quick = z.at - z.t < 320; z.n = quick && wide > .25 && wide < WIDE ? z.n + 1 : 0; const mid = (z.far + z.y) / 2; Object.assign(z, { y: z.far, t: z.at, dir: -z.dir, far: y, at: ms }); if (z.n < 2) return false;
      f.z = null; letGo(id); const r = rub(id, stage.stringAt(x, mid).s, null, x, y); r.mid = mid;
      Z.start(id, r); return true;
    },
    // A tremolo that nobody asked for goes on while the finger stays within two strings.
    keeps(id, r, f, x, y, ms) { if (!r?.roll || r.b || Math.abs(y - (r.mid ??= r.y || y)) >= WIDE * gapAt(x)) return false; Z.to(id, r, x, y); Object.assign(f, { y, px: x, t: ms }); return true; },
    // A finger in a song that has plucked and moves on: true when its movement is a zigzag. Along the string it has to turn back twice as well, so that a thumb that only rolls a little starts nothing.
    song(id, q, x, y, ms) {
      const r = rubs.get(id); if (Z.keeps(id, r, q, x, y, ms)) { Object.assign(q, { y0: y, on: false, first: r.s, z: null, w: null }); return true; } if (r?.roll) rubs.delete(id); if (held(id)) return false;
      if (Z.across(id, q, x, y, ms)) { glide.free(id); return true; }
      const w = q.w ??= { from: x, far: x, dir: 0, n: 0, at: ms }; if (!w.dir) { if (Math.abs(x - w.far) >= TURN) { Object.assign(w, { dir: Math.sign(x - w.far), far: x, at: ms }); glide.wait(id); } return Z.scratch(id, q, x, y, ms); }
      if ((x - w.far) * w.dir >= 0) { w.far = x; return Z.scratch(id, q, x, y, ms); } if (Math.abs(x - w.far) < TURN) return Z.scratch(id, q, x, y, ms); w.n = ms - w.at < 600 ? w.n + 1 : 0; Object.assign(w, { dir: -w.dir, far: x, at: ms }); if (w.n < 2) return Z.scratch(id, q, x, y, ms);
      q.w = null; letGo(id); const n = rub(id, stage.stringAt(x, y).s, null, x, y); n.mid = y; Z.start(id, n); glide.free(id); return true;
    },
    // Scraping in a song where nothing asks for it. k: where the way to the left began (x, y, t) on string s, and whether it sounds (on). A slow drift, as of a thumb that rolls, starts nothing. True while it sounds: then the finger is on no slide.
    scratch(id, q, x, y, ms) {
      const { s } = stage.stringAt(x, y), k = q.k ??= { x, y, t: ms, s, on: false }, anew = () => { Object.assign(k, { x, y, t: ms, s, on: false }); return false; };
      if (!k.on) { if (s !== k.s || x > k.x || ms - k.t > 400) return anew(); if (k.x - x < 14 || k.x - x < 2 * Math.abs(y - k.y)) return false; k.on = true; letGo(id); glide.free(id); }
      else if (x - k.x > TURN || s !== k.s && Math.abs(y - k.y) > 2 * Math.abs(x - k.x)) return anew();
      else if (ms - k.t < 28 || x >= k.x) { Object.assign(q, { y, y0: y, t: ms, first: s }); return true; }
      scrape({ s, x }, k.x, ms - k.t); Object.assign(k, { x, y, t: ms, s }); Object.assign(q, { y, y0: y, t: ms, first: s }); return true;
    },
    // Takes up a green blossom that was missed or let go. off: how many strings beside it the finger may be. Returns the blossom.
    late(id, lane, off, x = null, y = 0) {
      if (!inSong()) return null; const g = st.game, t = now(), b = g.c.blossoms.find(b => b.roll && b.state && !b.held && t > b.t && t < b.t + b.roll.end - LAST * g.c.speed && !stage.holding.has(b) && b.roll.strings.some(s => Math.abs(s - lane) <= off)); if (!b) return null;
      const s = nearest(b.roll.strings, lane); b.room ??= b.roll.end; pluck([{ ...b.notes[0], s, tech: 'plain' }], g.c.speed); stage.down[s] = performance.now(); takeUp(typeof id === 'string' ? 'keys' : id, b, x, y, s); return b;
    },
    // The hand has stopped, or the band is over: the points for the part that sounded stand in the picture. False: there are none.
    done(b) { if (!inSong() || b.held) return false; const n = st.game.share(b, share(b)); if (n) { stage.gain(b.roll.s, n); score(); } return n > 0; },
    // ← in a song: the swipe for the violet blossom whose string was pressed, or for the one that is due now. ← and → by turns: the zigzag
    key(dir) { sways.clear();
      if (st.mode === 'play' && !st.auto) {
        const g = st.game; if (!stage.holding.has(rubs.get('keys')?.b)) { const t = now(), due = g.c.blossoms.filter(b => !b.state && g.due(b, t)), b = due.find(b => b.rub && dir < 0 || b.roll?.strings.some(isDown)); if (b) { if (tap(b.lane) !== b) return; takeUp('keys', b); } else { const q = due.find(b => b.roll), on = [...pressed.values()].at(-1)?.[0]; if (q) { askString(q); return; } if (on === undefined || !Z.late('keys', on, 0)) { own(dir, on); return; } } }
        const r = rubs.get('keys'); if (r.b.rub) { if (dir < 0) swiped('keys'); } else if (r.b.roll && dir !== r.dir) { if (!onString(r)) { askString(r.b); return; } r.arrows = true; r.dir = dir; r.turned = performance.now(); if (!r.roll) Z.start('keys', r); } return;
      }
      const ms = performance.now(), on = [...pressed.values()].at(-1)?.[0]; let r = rubs.get('keys'); if (r && !r.roll && ms - r.began > 600) r = null; if (!r) { r = rub('keys', on ?? st.last, null); turn(r, dir, ms); if (dir < 0) scrape(r); return; } if (dir === r.dir) { if (!r.roll && dir < 0) { r.began = ms; scrape(r); } return; } r.dir = dir; if (on === undefined) { if (!r.roll && dir < 0) { r.began = ms; scrape(r); } return; } r.turned = ms; if (!r.roll) { [...pressed.keys()].filter(id => holds.has(id)).forEach(letGo); r.s = on; r.arrows = true; Z.start('keys', r); }
    },
  };
  return Z;
}

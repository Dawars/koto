// Mishaps, like on a real koto: a bridge that falls over while the player tunes, and a pick that flies off the finger. The pick is a reward, see the end of the file. Two rules come first. A mishap is never a random punishment, and playing fast is never a reason for one.
// So only one thing sets it off: pushing a bridge hard into its neighbour, twice within two seconds. The first hard knock is a warning: the neighbour wobbles and rattles. Sliding fast alone does nothing, and the arrow keys and the auto tuner never knock a bridge over.
// Only one bridge falls. A tap stands it up where it stood before the first knock, so a string that was right is right again and nothing is lost.
// Loaded when a tuning can have one (from the fourth scale on), drawn by loose.js; without WebGL as a flat picture.
import { GEOM } from './koto-model.js'; import { JI } from './ji.js'; import { IVORY } from './skins.js'; import { createLoose, jiPose, leanAt } from './loose.js'; import { loose as hidden, onString, stringAcross } from './body-view.js'; import { PICKS, falling, poseAt } from './tsume.js'; import { t as tr } from './texts.js';
export const FROM = 4, HARD = .3, SOON = 2000, APART = .004;      // the scale from which on a bridge can fall; m/s of the bridge, which moves at 0.4 of the hand's speed; ms between the two knocks; m the two must part before the next knock counts
export const mayFall = (scales, on = true) => on && scales >= FROM;
// The speed of a hand, evened out over 25 ms: single steps of a finger or a mouse jump too much.
export const speedOf = () => { let v = 0, t = 0; return (way, ms) => { const dt = Math.max(.004, (ms - t) / 1000); if (!t || dt > .2) v = 0; else v += (Math.abs(way) / dt - v) * (1 - Math.exp(-dt / .025)); t = ms; return v; }; };
// Tells hard knocks from everything else. feed: s is being slid, before and L are all lengths before and after this step. Gives null, or { j, kind: 'warn' | 'fall', home }.
export function knocks() {
  const met = new Map(), hit = new Map();      // met: bridges that s touches now, with the distance at which they met. hit: the last hard knock of each
  return { feed({ s, v, before, L, ms }) {
    for (const [j, d] of met) if (Math.abs(L[j] - L[s]) > d + APART) met.delete(j);
    const j = L.map((_, k) => k).filter(k => k !== s && L[k] !== before[k] && !met.has(k)).sort((a, b) => Math.abs(a - s) - Math.abs(b - s))[0]; L.forEach((x, k) => { if (k !== s && x !== before[k] && !met.has(k)) met.set(k, Math.abs(x - L[s])); });
    if (j === undefined || !(v >= HARD)) return null; const was = hit.get(j); if (was && ms - was.ms < SOON) { hit.delete(j); return { j, kind: 'fall', home: was.home }; } hit.set(j, { ms, home: before[j] }); return { j, kind: 'warn', home: before[j] };
  }, forget() { met.clear(); hit.clear(); } };
}
let layer = null; const loose3d = () => { if (!layer || layer.lost) { try { layer = createLoose(); } catch { layer = null; } } return layer; }, ease = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
// seen(what): true the first time this player meets it. stood(j, home): the bridge is on its feet again, put it there. late: ms from asking for a sound to hearing it, so that the picture waits for it.
export function bridges({ stage, sound, say, calm, touch, seen, stood, ring = () => {}, late = () => 0, view = loose3d }) {
  const gl = view(), feel = knocks(), due = new Set(); let down = null, shaky = null, spoke = -1e9; const later = (f, ms) => { const id = setTimeout(() => { due.delete(id); f(); }, ms); due.add(id); }, show = L => stage.lengths([...L]);
  function rattle(j, v) { const at = Math.max(.1, stage.L?.[j] - .02 || .4); sound.later({ type: 'add', notes: [0, .055, .12, .2].map((t, i) => ({ type: 'hit', s: j, speed: Math.min(.8, v) * .72 ** i, opt: { at }, t })) }); }
  function fall({ j, home }, v, dir, L) {
    const wait = late(); down = { j, home, dir, t0: performance.now() + wait, up: 0, L: [...L] }; shaky = null; if (gl) hidden.gone.add(j); show(L); stage.focus = GEOM.headX + L[j]; stage.show('tune'); /* the view goes to it, as it may lie outside the picture */ sound.later({ type: 'add', notes: [{ type: 'fall', s: j, vel: Math.min(.8, .35 + .5 * v), t: .02 }] });
    later(() => { if (!down || down.up) return; hidden.gone.add(j); hidden.down.add(j); show(L); stage.burst(j, 'missed', tr('mishap.boom'), GEOM.headX + L[j]); for (let s = 0; s < 13; s++) later(() => ring(s), 22 * Math.abs(s - j)); }, 40 + wait);      // the glow runs through the whole koto once
    const how = tr(touch ? 'mishap.up.touch' : 'mishap.up.mouse'); say(seen('fall') ? `${tr('mishap.first')}${tr('join.text')}${how}` : how);
  }
  const me = {
    get down() { return !!down; }, get speaks() { return performance.now() - spoke < 2600; }, get which() { return down?.j ?? null; },
    // true when a bridge has just fallen: the hand lets go of its own
    slide({ s, v, dir, before, L, ms = performance.now() }) {
      if (down) return true; const k = feel.feed({ s, v, before, L, ms }); if (!k) return false; if (k.kind === 'fall') { fall(k, v, dir, L); return true; }
      rattle(k.j, v); if (!calm && gl) { shaky = { j: k.j, t: performance.now() }; hidden.gone.add(k.j); show(L); } if (seen('wobble')) { spoke = performance.now(); say(tr('mishap.careful'), 2600); } return false;
    },
    // a tap: on the fallen bridge it stands up, elsewhere the words say again what to do
    tap(x, y) { if (!down || down.up) return; const { j, dir, L } = down, z = onString(j, L[j], GEOM.headX + L[j])[2] - .01, near = Math.min(...[0, .03, .055].map(d => { const [a, b] = stage.project([GEOM.headX + L[j] + dir * d, stringAcross(j), z]); return Math.hypot(a - x, b - y); })); if (near < (touch ? 56 : 42)) me.stand(); },
    stand() {
      if (!down || down.up) return; const { j, home } = down; down.up = performance.now(); hidden.down.delete(j); sound.later({ type: 'stand', s: j, L: home }); stood(j, home); feel.forget(); say(''); if (down) down.L = [...(stage.L ?? down.L)];
      later(() => { hidden.gone.delete(j); down = null; stage.lengths([...stage.L]); sound.later({ type: 'pluck', s: j, vel: .45, opt: {} }); ring(j); }, calm ? 0 : 280);
    },
    clear() { for (const id of due) clearTimeout(id); due.clear(); if (down && !down.up) sound.later({ type: 'stand', s: down.j, L: down.home }); const any = down || shaky; down = shaky = null; hidden.gone.clear(); hidden.down.clear(); feel.forget(); if (any && stage.L) stage.lengths([...stage.L]); },
    draw(o, A, ms) {
      const things = []; if (shaky) { const a = (ms - shaky.t) / 1000, k = Math.exp(-a * 6); if (k < .03) { hidden.gone.delete(shaky.j); shaky = null; stage.lengths([...A.L]); } else things.push({ s: shaky.j, shape: `ji ${JI.kindOf[shaky.j]}`, ...jiPose(shaky.j, A.L[shaky.j], .3 * k * Math.abs(Math.sin(ms * .035)), Math.sin(ms * .035) < 0 ? -1 : 1) }); }
      if (down) {
        const { j, dir, t0, up } = down, t = (ms - t0) / 1000, lean = up ? Math.PI / 2 * (1 - ease((ms - up) / 260)) : calm ? (t > 0 ? Math.PI / 2 : 0) : leanAt(t); if (gl && !gl.lost) things.push({ s: j, shape: `ji ${JI.kindOf[j]}`, lit: up ? 0 : calm ? .2 : .12 + .12 * Math.sin(ms / 250), ...jiPose(j, A.L[j], lean, dir) });
        else { const u = Math.sin(lean), x = GEOM.headX + A.L[j], y = stringAcross(j), z = onString(j, A.L[j], x)[2] - .02, [a, b, s] = A.project([x, y, z]), [c, d] = A.project([x + dir * .056 * u, y, z + .05 * (1 - u)]); o.lineCap = 'round'; o.strokeStyle = '#4a2a1a'; o.lineWidth = .03 * (s || A.look.s); o.beginPath(); o.moveTo(a, b); o.lineTo(c, d); o.stroke(); o.strokeStyle = `rgb(${(A.skin?.[0].ji ?? IVORY).slice(0, 3).map(v => Math.round(255 * Math.min(1, v) ** .45))})`; o.lineWidth -= 4; o.stroke(); }
        if (!up && t > .25) { const [a, b] = A.project([GEOM.headX + A.L[j] + dir * .03, stringAcross(j), onString(j, A.L[j], GEOM.headX + A.L[j])[2] - .012]), r = Math.max(24, A.look.s * .034) + (calm ? 0 : 3 * Math.sin(ms / 220)); for (const [c, w] of [['rgba(38,16,40,.75)', 6], ['#fff7ee', 3]]) { o.strokeStyle = c; o.lineWidth = w; o.beginPath(); o.arc(a, b, r, 0, 7); o.stroke(); } }      // a ring: here is where to tap
      }
      if (things.length && gl && !gl.lost) o.drawImage(gl.draw({ things, cam: A.camera(A.W, A.H), w: A.W, h: A.H, ratio: A.D, lengths: A.L }), 0, 0, A.W, A.H);
    },
  }; return me;
}
// ---- the pick that flies off ---- The reward for a song on "Every note" with 85% or more in bloom, every time: after the last note the pick flies off (when the song ends with a slide, halfway through it, or it would fly past the strings), tumbles over the strings, lies there for a moment and comes back, and then the result shows. A tap brings it back sooner. It never happens during a song, and no points change.
export const PLAYED_WELL = .85, earnsFlight = (bloom, level, on = true) => on && level === 'full' && bloom >= PLAYED_WELL;
const inSight = ({ end, path }) => end !== 'off the koto' && path.at(-1)[0] > .17 && path.at(-1)[0] < .4 && Math.abs(path.at(-1)[1]) < .12;
// Falls until one ends in sight. One in five or so leaves the koto: then another one is taken, so that it ends left of the rings, where no button covers it.
function* goodFall(L, rnd) { let drop; for (let i = 0; i < 12 && !(drop && inSight(drop)); i++) drop = yield* falling({ x: .23 + .05 * rnd(), y: stringAcross(6) + .05 * (rnd() - .5), up: .06, lengths: L, rnd }); return drop; }
// A fall takes 20 ms to calculate on a computer and up to a second on a phone whose browser does not compile JavaScript. So it is worked out during the song, 4 ms at a time, and is ready when the pick flies. drop: the fall, or null as long as it is not ready.
export function fallAhead(L, { rnd = Math.random, slice = 4, pause = 26 } = {}) { const g = goodFall([...L], rnd), me = { drop: null, stop() { clearTimeout(id); } }, work = () => { const t0 = performance.now(); let r; do r = g.next(); while (!r.done && performance.now() - t0 < slice); if (r.done) me.drop = r.value; else id = setTimeout(work, pause); }; let id = setTimeout(work, pause); return me; }
const UP = .26, REST = 2.6, BACK = .3, TOO_SOON = .6, blend = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u), spun = ([X, Y, Z], a) => { const c = Math.cos(a), s = Math.sin(a); return [X.map((v, i) => v * c + Z[i] * s), Y, Z.map((v, i) => v * c - X[i] * s)]; };
// flyAt: when it comes off, in seconds of the song c.
export const flyAt = c => { const b = c.blossoms.at(-1); return b?.slide && (b.state === 'perfect' || b.state === 'good') ? b.t + b.slide.end / 2 : c.seconds; };
// s: the string the hand is at, or from: the very place. drop: a fall worked out before (fallAhead); without it the picture waits. done: the pick is on again, or the player went on. Seconds: UP into the air, then the fall, REST on the strings, BACK to the hand.
export function flight({ stage, sound, say, calm, touch, seen, done, s = 6, from = null, ring = () => {}, late = () => 0, view = loose3d, rnd = Math.random, drop = null }) {
  const L = [...stage.L], gl = view(), due = new Set(), later = (f, sec) => { const id = setTimeout(() => { due.delete(id); f(); }, sec * 1000); due.add(id); }; if (!drop) { const g = goodFall(L, rnd); let r = g.next(); while (!r.done) r = g.next(); drop = r.value; }
  const start = performance.now(), wait = late() / 1000, t0 = start + wait * 1000, flies = calm ? 0 : UP + drop.t, home = from ?? onString(s, L[s], .145), hand = [home[0], home[1], home[2] + (from ? 0 : .03)]; let away = 0, over = false;
  const hits = calm ? drop.hits.slice(-1).map(([, ...h]) => [0, ...h]) : drop.hits; sound.later({ type: 'add', notes: hits.map(([t, k, v, x]) => ({ type: 'hit', s: k, speed: Math.min(1.5, v), opt: { at: Math.max(.012, x - GEOM.headX) }, t: (calm ? 0 : UP) + t })) }); for (const [t, k] of hits) if (k < 13) later(() => ring(k), wait + (calm ? 0 : UP) + t);
  say(tr('pick.flew') + (seen('pick') ? tr('join.text') + tr(touch ? 'pick.on.touch' : 'pick.on.mouse') : ''));
  const end = () => { if (over) return; over = true; say(''); done(); }, me = {
    drop, get lies() { return !away && !over && performance.now() > t0 + flies * 1000; },
    // a tap or a key: true when it was meant for the pick. Right after the last note a finger may still be playing
    tap() { if (over) return false; if (performance.now() - start > TOO_SOON * 1000) me.back(); return true; },
    back() { if (away || over) return; away = performance.now(); say(''); me.clear(); if (calm) end(); else later(end, BACK); },
    clear() { for (const id of due) clearTimeout(id); due.clear(); }, stop() { over = true; me.clear(); },
    at(ms) { const t = (ms - t0) / 1000, first = poseAt(drop, 0), now = t => t < UP && !calm ? (u => ({ p: blend(hand, first.p, u).map((v, i) => v + (i === 2 ? .03 * Math.sin(Math.PI * u) : 0)), R: spun(first.R, (1 - u) * 5) }))(Math.max(0, t / UP)) : poseAt(drop, calm ? 1e3 : t - UP); if (!away) return now(t); const q = now((away - t0) / 1000), u = ease((ms - away) / BACK / 1000); return { p: blend(q.p, hand, u).map((v, i) => v + (i === 2 ? .04 * Math.sin(Math.PI * u) : 0)), R: spun(q.R, u * 5) }; },
    draw(o, A, ms) {
      if (over) return; const { p, R } = me.at(ms), lit = me.lies ? calm ? .12 : .12 + .12 * Math.sin(ms / 250) : 0;
      if (gl && !gl.lost) o.drawImage(gl.draw({ things: [{ shape: 'tsume thumb square', p, R, lit }], cam: A.camera(A.W, A.H), w: A.W, h: A.H, ratio: A.D, lengths: A.L }), 0, 0, A.W, A.H);
      else { const P = PICKS.thumb, at = k => A.project(p.map((v, i) => v + R[0][i] * P.L * k)), [a, b] = at(-.5), [c, d] = at(.5), [e, f] = at(.1), w = P.W * .8 * A.look.s; o.lineCap = 'butt'; for (const [x, y, col, more] of [[a, b, '#4a2a1a', 4], [a, b, '#f4e6c6', 0], [e, f, '#8d1f2c', 0]]) { o.strokeStyle = col; o.lineWidth = w + more; o.beginPath(); o.moveTo(x, y); o.lineTo(c, d); o.stroke(); } }
    },
  }; later(() => me.back(), wait + flies + REST); return me;
}

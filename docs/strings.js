// What happens on a string, the same on every screen. A screen says what is played; how a string sounds and swings is here and nowhere else, and the light along it in left-show.js (strings.test.mjs looks for copies).
import { GEOM, stringY, evenly, USUAL, placeFor } from './koto-model.js'; import { JI } from './ji.js'; import { noteEvents, slideNotes } from './note-events.js';
// ---- the picture ----
// The part of a string that swings goes from its right end to the right edge of its bridge. freeEnd: that edge, for a string of length L.
export const freeEnd = L => GEOM.headX + L - JI.depth / 2;
// Left of the bridge the hand pushes (押) and makes a string sway: there it gives way under the finger. leftEnd: the left edge of the bridge, where that begins; pressAt: where the finger is.
// giveWay(L, x, semis): how far it has moved there, from 0 to 1, when it is bent by so many half tones. A pull (ヒ) moves it along itself, which nobody can see. TOWARDS, DOWN: the whole way in metres, across the koto and to the wood.
// Made up: a real push goes 2 to 3 cm straight down, about 15 cm from the bridge. Seen from above that is hardly more than the width of the string, and on a phone the place is often outside the picture.
export const leftEnd = L => GEOM.headX + L + JI.depth / 2, pressAt = L => leftEnd(L) + Math.min(.1, (GEOM.headX + GEOM.total - leftEnd(L)) / 2), TOWARDS = .0085 * Math.sign(stringY(0) - stringY(12)), DOWN = .012;
export const giveWay = (L, x, semis) => { if (!(semis > 0)) return 0; const a = leftEnd(L), m = pressAt(L), b = GEOM.headX + GEOM.total; return x <= a || x >= b ? 0 : (1 - Math.exp(-semis / .8)) * (x < m ? (x - a) / (m - a) : (b - x) / (b - m)); };
// How far the hand bends string s at this moment, for the picture: push, sway: since when it does (Stage.push, Stage.sway), or 0. A string that sways goes with the sound, five times a second (SWAY in left-hand.js); calm: it only stays a little lower.
export const handAt = (push, sway, ms, calm = false) => push > 0 ? 2 : push < 0 || !sway ? 0 : calm ? .3 : .3 - .3 * Math.cos((ms - sway) * Math.PI / 100);
// The strings a finger at x has crossed on its way from y0 to y1, in the order it met them.
export const crossed = (stage, x, y0, y1) => { const hit = stage.rows(Math.max(GEOM.headX + .01, stage.alongAt(x))).flatMap((r, s) => r !== y0 && (r - y0) * (r - y1) <= 0 ? [s] : []); return y1 < y0 ? hit.reverse() : hit; };
// Where a finger at screen x plucks string s: at the rings as always, left of them as much further, past the end bridge 6 mm from it. pluckPos: for the sound; place: metres from the end bridge as the picture has it, for the hand on the big screen (hands.js).
// along: how much further along the note itself asks for, cm (note-events.js): at the rings it sounds as it is written.
export const RING = GEOM.headX + USUAL, pluckAt = (stage, s, x, along = 0) => { if (x === undefined || x === null) return {}; let lo = GEOM.headX, hi = lo + stage.L[s]; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (stage.at(s, m)[0] > x) lo = m; else hi = m; } const on = lo + along / 100 - RING; return { pluckPos: Math.min(.46 * stage.L[s], placeFor(on)), place: Math.max(.01, on + USUAL) }; }, placed = (stage, s, x) => { const { place } = pluckAt(stage, s, x); return place === undefined ? {} : { place }; };
// ---- the sound ---- bent(s): how far a hand bends string s now, in half tones; lies(s): a fingertip lies on it
export function strings({ st, sound, stage, wake, bent = () => 0, lies = () => false }) {
  const H = {
    ring(s) { stage.shake[s] = performance.now(); st.last = s; wake(); },
    press(s, semis, time = .07) { sound.later({ type: 'press', s, semis, time }); },
    // One string is plucked by the player, or for them: bent as far as a hand holds it, a harmonic when a finger lies on it.
    strike(s, vel = .6, opt = lies(s) ? { touch: .5 } : {}, x, seen) { if (stage.cut === s) return; /* snap.js */ const at = pluckAt(stage, s, x); H.press(s, bent(s), .006); sound.later({ type: 'pluck', s, vel: vel * evenly(at.pluckPos), opt: { ...opt, ...at, ...placed(stage, s, seen) } }); H.ring(s); },      // seen: where the finger is, when the sound does not go by it
    // Notes with all that belongs to them: bends, slides, tremolos (note-events.js). x: as in strike.
    sing(notes, speed, x) { if (x !== undefined) notes = notes.map(n => { if (n.bare || /rub|slide|tremolo/.test(n.tech)) return { ...n, ...placed(stage, n.s, x) }; const at = pluckAt(stage, n.s, x, n.along); return { ...n, along: 0, vel: n.vel * evenly(at.pluckPos), play: { ...n.play, opt: { ...n.play?.opt, ...at } } }; }); sound.later({ type: 'add', notes: notes.flatMap(n => noteEvents(n, t => (t - n.t) / speed, 0)) }); notes.forEach(n => n.tech === 'slide' ? slideNotes(n).forEach(q => setTimeout(() => H.ring(q.s), (q.t - n.t) / speed * 1000)) : H.ring(n.s)); },
    // A hand pushes (up > 0) or pulls (up < 0) the string, or lets go (0): heard and seen.
    bend(s, up, time) { H.press(s, up, time); stage.push[s] = up ? Math.sign(up) * performance.now() : 0; wake(); },
    // A fingertip lands on it, firmly enough to be heard. mute: it stops the string. The sound lets go of the string soon, so notes of the koto itself are not muted by a hand that stays.
    touch(s, mute = false) { sound.later({ type: 'land', s, speed: 1, opt: { time: .3, mute } }); stage.touched[s] = performance.now(); wake(); },
  };
  return H;
}

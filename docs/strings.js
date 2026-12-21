// What happens on a string, the same on every screen. A screen says what is played; how a string sounds and swings is here and nowhere else, and the light along it in left-show.js (strings.test.mjs looks for copies).
import { GEOM } from './koto-model.js'; import { JI } from './ji.js'; import { noteEvents, slideNotes } from './note-events.js';
// ---- the picture ----
// The part of a string that swings goes from its right end to the right edge of its bridge. freeEnd: that edge, for a string of length L.
export const freeEnd = L => GEOM.headX + L - JI.depth / 2;
// The strings a finger at x has crossed on its way from y0 to y1, in the order it met them.
export const crossed = (stage, x, y0, y1) => { const hit = stage.rows(Math.max(GEOM.headX + .01, stage.alongAt(x))).flatMap((r, s) => r !== y0 && (r - y0) * (r - y1) <= 0 ? [s] : []); return y1 < y0 ? hit.reverse() : hit; };
// ---- the sound ---- bent(s): how far a hand bends string s now, in half tones; lies(s): a fingertip lies on it
export function strings({ st, sound, stage, wake, bent = () => 0, lies = () => false }) {
  const H = {
    ring(s) { stage.shake[s] = performance.now(); st.last = s; wake(); },
    press(s, semis, time = .07) { sound.later({ type: 'press', s, semis, time }); },
    // One string is plucked by the player, or for them: bent as far as a hand holds it, a harmonic when a finger lies on it.
    strike(s, vel = .6, opt = lies(s) ? { touch: .5 } : {}) { H.press(s, bent(s), .006); sound.later({ type: 'pluck', s, vel, opt }); H.ring(s); },
    // Notes with all that belongs to them: bends, slides, tremolos (note-events.js).
    sing(notes, speed) { sound.later({ type: 'add', notes: notes.flatMap(n => noteEvents(n, t => (t - n.t) / speed, 0)) }); notes.forEach(n => n.tech === 'slide' ? slideNotes(n).forEach(q => setTimeout(() => H.ring(q.s), (q.t - n.t) / speed * 1000)) : H.ring(n.s)); },
    // A hand pushes (up > 0) or pulls (up < 0) the string, or lets go (0): heard and seen.
    bend(s, up, time) { H.press(s, up, time); stage.push[s] = up ? Math.sign(up) * performance.now() : 0; wake(); },
    // A fingertip lands on it, firmly enough to be heard. mute: it stops the string. The sound lets go of the string soon, so notes of the koto itself are not muted by a hand that stays.
    touch(s, mute = false) { sound.later({ type: 'land', s, speed: 1, opt: { time: .3, mute } }); stage.touched[s] = performance.now(); wake(); },
  };
  return H;
}

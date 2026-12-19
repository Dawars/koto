// Before the first song with a new technique: a few blossoms that wait, in the tuning of that song. Nobody gets stuck: after the third round the song starts anyway.
import { rubNote } from './game-core.js';
export function warmUp({ st, both, trick, say, play, chart, strings, touch, done }) {
  const me = {}, after = (f, ms) => setTimeout(() => { if (st.lesson === me) f(); }, ms), rub = touch ? 'rub your finger left and right' : 'rub left and right with the mouse, or press ← and →'; let round = 0;
  const T = {
    bell: { notes: [[1.6, 7], [3.4, 9], [5.2, 5], [6.4, 8]].map(([t, s]) => ({ t, s, g: .5, tech: 'harmonic' })), seconds: 7, did: g => g.rung, enough: 1, text: both ? 'New: harmonics. When the ring has closed, touch the white blossom with the left thumb and tap the ring of that string with the right, together.' : `New: harmonics. ${touch ? 'Touch' : 'Click'} the white blossom in the middle of the string when its ring has closed${touch ? '' : ', or press its key'}.`, next: both ? 'Like a bell! That is how it is done on a real koto.' : 'Like a bell! On a real koto, the right hand plucks at the same moment.' },
    rub: { notes: [rubNote(1, 1, 1.4, 2), rubNote(4, 1, 2.2, 4)], seconds: 7, did: g => g.rubbed, enough: 1, text: `New: rubbing (すり爪). Catch the violet blossom, then ${rub}, one stroke for each line of the zigzag.`, again: `Once more: catch it, hold on, and ${rub}.` },
  }[trick];
  function go() { st.lesson = me; st.wait = true; st.auto = false; play(chart({ title: 'warm-up', tuning: { strings }, notes: T.notes.map(n => ({ ...n })), seconds: T.seconds }, 'easy', false, true, true), 1.6); say(round ? T.again : T.text); }
  Object.assign(me, {
    caught() { if (T.next) say(T.next); },
    ended(g) { if (T.did(g) >= T.enough || ++round > 2) { say('Ready. Here comes the song.'); after(done, 1200); } else go(); },
  }); go();
}

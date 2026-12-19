// Before the first song with a new technique: a few blossoms that wait, in the tuning of that song. Nobody gets stuck: after the third round the song starts anyway.
import { rubNote } from './game-core.js';
export function warmUp({ st, both, trick, say, play, chart, strings, touch, done }) {
  const me = {}, after = (f, ms) => setTimeout(() => { if (st.lesson === me) f(); }, ms), how = touch ? 'touch its string and swipe left' : 'press on its string and drag left, or just press ←', zig = touch ? 'touch its string and zigzag quickly' : 'press on its string and zigzag quickly, or press ← and → by turns'; let round = 0;
  const T = {
    long: { notes: [{ t: 1.4, s: 6, g: .5, beats: 2 }, { t: 4.2, s: 8, g: .5, beats: 2 }], seconds: 6.6, did: g => g.kept, enough: 1, text: `New: long notes. ${touch ? 'Tap' : 'Click'} the blossom and stay down until its tail ends.`, again: 'Once more: stay down until the tail ends. If you let go early, the string stops.', held: 'On a real koto you would count: one, two.' },
    bell: { notes: [[1.6, 7], [3.4, 9], [5.2, 5], [6.4, 8]].map(([t, s]) => ({ t, s, g: .5, tech: 'harmonic' })), seconds: 7, did: g => g.rung, enough: 1, text: both ? 'New: harmonics. When the ring has closed, touch the white blossom with the left thumb and tap the ring of that string with the right, together.' : `New: harmonics. ${touch ? 'Touch' : 'Click'} the white blossom in the middle of the string when its ring has closed${touch ? '' : ', or press its key'}.`, next: both ? 'Like a bell! That is how it is done on a real koto.' : 'Like a bell! On a real koto, the right hand plucks at the same moment.' },
    rub: { notes: [rubNote(1, 6), rubNote(4, 8)], seconds: 7, did: g => g.rubbed, enough: 1, text: `New: scraping (散らし爪), a short flick along the string. At the violet blossom, ${how}.`, again: `Once more: ${how}.` },
    roll: { notes: [{ t: 1, s: 7, g: .5, tech: 'tremolo', len: 1.8 }, { t: 4.4, s: 9, g: .5, tech: 'tremolo', len: 1.8 }], seconds: 7, did: g => g.rolled, enough: 1, text: `New: tremolo. At the green blossom, ${zig}. It lasts as long as your hand moves.`, again: `Once more: ${zig}, and keep going.` },
  }[trick];
  function go() { st.lesson = me; st.wait = true; st.auto = false; play(chart({ title: 'warm-up', tuning: { strings }, notes: T.notes.map(n => ({ ...n })), seconds: T.seconds }, 'easy', false, true, true, true), 1.6); say(round ? T.again : T.text); }
  Object.assign(me, {
    caught() { if (T.next) say(T.next); },
    kept() { if (T.held) say(T.held); },
    ended(g) { if (T.did(g) >= T.enough || ++round > 2) { say('Ready. Here comes the song.'); after(done, 1200); } else go(); },
  }); go();
}

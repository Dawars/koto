// Before the first song with a new technique: a few blossoms that wait at the ring, in the tuning of that song. Nobody gets stuck: after the third round the song starts anyway.
export function warmUp({ st, trick, say, play, chart, strings, touch, done }) {
  const me = {}, after = (f, ms) => setTimeout(() => { if (st.lesson === me) f(); }, ms), left = touch ? 'put a left finger on the tinted side' : 'hold Space'; let round = 0;
  const bell = t => ({ tech: 'harmonic', g: .5, ...t }), T = {
    bell: { notes: [[1, 7], [2.6, 8], [4.2, 9]].map(([t, s]) => bell({ t, s })), seconds: 5, did: g => g.rung, enough: 2, text: `New: harmonics. Touch the string lightly with the left hand, and it rings like a bell. ${left[0].toUpperCase() + left.slice(1)}, then pluck.`, again: `That was the plain note. First ${left}, then pluck while you touch.` },
  }[trick];
  function go() { st.lesson = me; st.wait = true; st.auto = false; play(chart({ title: 'warm-up', tuning: { strings }, notes: T.notes.map(n => ({ ...n })), seconds: T.seconds }, 'easy'), 1.6); say(round ? T.again : T.text); }
  Object.assign(me, {
    caught(b, high) { if (trick === 'bell') say(high ? 'A bell! Catch the next one the same way.' : T.again); },
    ended(g) { if (T.did(g) >= T.enough || ++round > 2) { say('Ready. Here comes the song.'); after(done, 1200); } else go(); },
  }); go();
}

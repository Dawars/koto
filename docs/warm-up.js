// Before the first song with a new technique: a few blossoms that wait, in the tuning of that song. Nobody gets stuck: after the third round the song starts anyway.
import { rubNote } from './game-core.js'; import { t as tr, tw as trw } from './texts.js';
const UP = [[0, 0], [.7, 0], [.76, 1.4], [.82, 2], [1.9, 2]], DOWN = [[0, 0], [.7, 0], [.8, -.7], [.86, -1], [1.9, -1], [2.05, 0]];      // a push of a whole tone and a pull of a half tone, each 0.7 s after the pluck
export function warmUp({ st, both, trick, say, play, chart, strings, touch, done }) {
  const me = {}, after = (f, ms) => setTimeout(() => { if (st.lesson === me) f(); }, ms); let round = 0;
  const T = {
    long: { notes: [{ t: 1.4, s: 6, g: .5, beats: 2 }, { t: 4.2, s: 8, g: .5, beats: 2 }], seconds: 6.6, did: g => g.kept, enough: 1, text: trw('warm.long', touch), again: tr('warm.long.again'), held: tr('warm.long.held') },
    bell: { notes: [[1.6, 7], [3.4, 9], [5.2, 5], [6.4, 8]].map(([t, s]) => ({ t, s, g: .5, tech: 'harmonic' })), seconds: 7, did: g => g.rung, enough: 1, text: both ? tr('warm.bell.both') : trw('warm.bell', touch), next: tr(both ? 'warm.bell.nextBoth' : 'warm.bell.next') },
    rub: { notes: [rubNote(1, 6), rubNote(4, 8)], seconds: 7, did: g => g.rubbed, enough: 1, text: trw('warm.rub', touch), again: trw('warm.rub.again', touch) },
    push: { left: true, notes: [{ t: 1.4, s: 6, g: .5, tech: 'push', curve: UP }, { t: 4.6, s: 8, g: .5, tech: 'push', curve: UP }], seconds: 7.2, did: g => g.pushed, enough: 1, text: trw('warm.push', touch), again: trw('warm.push.again', touch), pushed: tr('warm.push.done') },
    pull: { left: true, level: 'normal', notes: [{ t: 1.4, s: 6, g: .5, tech: 'pull', curve: DOWN }, { t: 4.6, s: 8, g: .5, tech: 'pull', curve: DOWN }], seconds: 7.2, did: g => g.pushed, enough: 1, text: trw('warm.pull', touch), again: trw('warm.pull.again', touch) },
    roll: { notes: [{ t: 1, s: 7, g: .5, tech: 'tremolo', len: 1.8 }, { t: 4.4, s: 9, g: .5, tech: 'tremolo', len: 1.8 }], seconds: 7, did: g => g.rolled, enough: 1, text: trw('warm.roll', touch), again: trw('warm.roll.again', touch) },
  }[trick];
  function go() { st.lesson = me; st.wait = true; st.auto = false; play(chart({ title: 'warm-up', tuning: { strings }, notes: T.notes.map(n => ({ ...n })), seconds: T.seconds }, T.level ?? 'easy', false, true, true, true, !!T.left), 1.6); say(round ? T.again : T.text); }
  Object.assign(me, {
    caught() { if (T.next) say(T.next); },
    kept() { if (T.held) say(T.held); }, pushed() { if (T.pushed) say(T.pushed); },
    ended(g) { if (T.did(g) >= T.enough || ++round > 2) { say(tr('warm.ready')); after(done, 1200); } else go(); },
  }); go();
}

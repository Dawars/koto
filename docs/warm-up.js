// Before the first song with a new technique: a few blossoms that wait, in the tuning of that song. Nobody gets stuck: after the third round the song starts anyway.
import { rubNote, slideNote } from './game-core.js'; import { t as tr, tw as trw } from './texts.js';
const UP = [[0, 0], [.7, 0], [.76, 1.4], [.82, 2], [1.9, 2]], DOWN = [[0, 0], [.7, 0], [.8, -.7], [.86, -1], [1.9, -1], [2.05, 0]];      // a push of a whole tone and a pull of a half tone, each 0.7 s after the pluck
const TOGETHER = 150;      // ms: two taps this close count as one moment
export function warmUp({ st, ring, both, trick, say, play, chart, strings, touch, done }) {
  const me = {}, after = (f, ms) => setTimeout(() => { if (st.lesson === me) f(); }, ms); let round = 0, together = 0, last = null;
  const T = {
    long: { notes: [{ t: 1.4, s: 6, g: .5, beats: 2 }, { t: 4.2, s: 8, g: .5, beats: 2 }], seconds: 6.6, did: g => g.kept, enough: 1, text: trw('warm.long', touch), again: tr('warm.long.again'), held: tr('warm.long.held') },
    bell: { notes: [[1.6, 7], [3.4, 9], [5.2, 5], [6.4, 8]].map(([t, s]) => ({ t, s, g: .5, tech: 'harmonic' })), seconds: 7, did: g => g.rung, enough: 1, text: trw(both ? 'warm.bell.both' : 'warm.bell', touch), again: trw(both ? 'warm.bell.both' : 'warm.bell', touch), next: tr(both ? 'warm.bell.nextBoth' : 'warm.bell.next') },
    rub: { notes: [rubNote(1, 6), rubNote(4, 8)], seconds: 7, did: g => g.rubbed, enough: 1, text: trw('warm.rub', touch), again: trw('warm.rub.again', touch) },
    slide: { notes: [slideNote(1.4, 12, 0), slideNote(5, 0, 12)], seconds: 8, did: g => g.slid, enough: 1, text: trw('warm.slide', touch), again: trw('warm.slide.again', touch) },
    two: { level: 'normal', notes: [[1.6, 9, 4], [3.8, 11, 6], [6, 10, 5]].flatMap(([t, ...two]) => two.map(s => ({ t, s, g: .45 }))), seconds: 7.4, did: () => together, enough: 2, text: trw('warm.two', touch), again: trw('warm.two.again', touch) },      // pairs an octave apart, as in most songs
    push: { left: true, notes: [{ t: 1.4, s: 6, g: .5, tech: 'push', curve: UP }, { t: 4.6, s: 8, g: .5, tech: 'push', curve: UP }], seconds: 7.2, did: g => g.pushed, enough: 1, text: trw('warm.push', touch), again: trw('warm.push.again', touch), pushed: tr('warm.push.done') },
    early: { left: true, level: 'normal', notes: [{ t: 2, s: 6, g: .5, tech: 'pushed', start: 2, press: 1.7 }, { t: 5.6, s: 8, g: .5, tech: 'pushed', start: 2, press: 1.7 }], seconds: 8.2, did: g => g.pushed, enough: 1, text: trw('warm.early', touch), again: trw('warm.early.again', touch), pushed: tr('warm.early.done') },
    pull: { left: true, level: 'normal', notes: [{ t: 1.4, s: 6, g: .5, tech: 'pull', curve: DOWN }, { t: 4.6, s: 8, g: .5, tech: 'pull', curve: DOWN }], seconds: 7.2, did: g => g.pushed, enough: 1, text: trw('warm.pull', touch), again: trw('warm.pull.again', touch) },
    roll: { notes: [{ t: 1, s: 7, g: .5, tech: 'tremolo', len: 1.8 }, { t: 4.4, s: 9, g: .5, tech: 'tremolo', len: 1.8 }], seconds: 7, did: g => g.rolled, enough: 1, text: trw('warm.roll', touch), again: trw('warm.roll.again', touch) },
    twin: { level: 'full', notes: [{ t: 1, s: 9, strings: [6, 9], g: .5, tech: 'tremolo', len: 2.4 }, { t: 5, s: 7, strings: [4, 7], g: .5, tech: 'tremolo', len: 2.4 }], seconds: 8.2, did: g => g.rolled, enough: 1, text: trw('warm.twin', touch), again: trw('warm.twin.again', touch) },
  }[trick];
  function go() { together = 0; last = null; st.lesson = me; st.wait = true; st.auto = false; play(chart({ title: 'warm-up', tuning: { strings }, notes: T.notes.map(n => ({ ...n })), seconds: T.seconds }, T.level ?? 'easy', false, true, true, true, !!T.left), 1.6); say(round ? T.again : T.text); }
  Object.assign(me, {
    caught(b) {
      if (T.next) say(T.next); if (trick !== 'two') return; const at = performance.now(); if (last?.t !== b.t) { last = { t: b.t, at }; return; }
      const one = at - last.at <= TOGETHER; if (one) together++; say(tr(one ? 'warm.two.yes' : 'warm.two.apart'));
    },
    slid(dir) { say(tr(dir < 0 ? 'warm.slide.away' : 'warm.slide.near')); },
    kept() { if (T.held) say(T.held); }, pushed() { if (T.pushed) say(T.pushed); },
    ended(g) { if (T.did(g) >= T.enough || ++round > 2) { say(tr('warm.ready')); after(done, 1200); } else go(); },
  });
  // Harmonics: one hand alone is not enough. The blossom waits, so there is time to say what is missing.
  const bells = trick === 'bell' && both; if (bells) { let due = 0; const { caught } = me; Object.assign(me, { caught(b) { clearTimeout(due); caught(b); }, rested() { clearTimeout(due); due = after(() => { if (st.mode === 'play') say(trw('warm.bell.pluck', touch)); }, 900); }, open() { say(trw('warm.bell.rest', touch)); } }); }
  // Which hand or finger goes where: a circle on each place of the next note, with its name. With two together on a computer the rings name the keys already.
  if (trick === 'two' || trick === 'twin' || bells) me.draw = (o, A, ms) => {
    const B = st.game?.c.blossoms ?? [], next = B.find(b => !b.state); if (!next || st.mode !== 'play') return; const pair = next.roll ? next.roll.strings.map(lane => ({ lane })) : B.filter(b => b.t === next.t), low = Math.max(...pair.map(b => b.lane)), R = A.phone() ? 25 : 36, r = R + 4 * (.5 + .5 * Math.sin(ms / 260));
    const spots = bells ? [[A.at(next.lane, A.mark(next.lane)), trw('warm.bell.left', touch)], [A.at(next.lane, ring), trw('warm.bell.right', touch)]] : pair.length < 2 ? [] : pair.map(b => [A.at(b.lane, ring), touch ? tr(trick === 'twin' ? b.lane === low ? 'warm.two.index' : 'warm.twin.middle' : b.lane === low ? 'warm.two.thumb' : 'warm.two.index') : '', b.state]);
    o.save(); o.textBaseline = 'middle'; o.textAlign = 'left'; o.font = '700 15px ui-rounded, "Hiragino Maru Gothic ProN", system-ui, sans-serif';
    for (const [[x, y], text, done] of spots) { o.globalAlpha = done ? .3 : .95; o.strokeStyle = '#ffd45e'; o.lineWidth = 4; if (!bells) { o.beginPath(); o.arc(x, y, r, 0, 7); o.stroke(); } if (!text) continue; const w = o.measureText(text).width + 22; o.fillStyle = '#1d1b3a'; o.beginPath(); o.roundRect(x + R + 11, y - 14, w, 28, 14); o.fill(); o.fillStyle = '#fff6e4'; o.fillText(text, x + R + 22, y + 1); } o.restore();
  };
  go();
}

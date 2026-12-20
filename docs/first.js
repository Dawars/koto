// The first minute of a new player: a string to tap at once, the start of Sakura, and only then one bridge that has slipped. Each step ends when the player has done it; nobody has to press "Next".
// Steps 1 to 5 can be skipped; the bridge cannot, everybody tunes once. After that the scale is theirs and the whole song waits.
import { t as tr, tw as trw } from './texts.js';
// The first phrase of a song as a little song of its own: the notes from `from` to `to` seconds, starting after `lead` seconds. No long notes yet: tails come with the whole song.
export const phrase = (p, from = 7.5, to = 22, lead = 1.2) => { const notes = p.notes.filter(n => n.t >= from && n.t < to).map(({ beats, ...n }) => ({ ...n })), t0 = Math.min(...notes.map(n => n.t)) - lead; for (const n of notes) n.t -= t0; return { title: 'first phrase', tuning: p.tuning, quarter: p.quarter, notes, seconds: Math.max(...notes.map(n => n.t)) + 1.2 }; };
// What to say after a tap that caught nothing. b: the blossom that is due, lane: the string that was tapped (13 is nearest to the player), w, late: how far off in time still counts, before and after its moment.
export const hintFor = (b, lane, t, w, late = w) => !b ? '' : Math.abs(b.lane - lane) > 1 ? lane < b.lane ? 'first.closer' : 'first.farther' : t < b.t - w ? 'first.later' : t > b.t + late ? 'first.earlier' : lane !== b.lane ? lane < b.lane ? 'first.closer' : 'first.farther' : '';
export function firstMinute({ st, say, play, chart, tune, song, touch, loose, bridge, buttons }) {
  const me = {}, strings = song.tuning.strings; let words = '', back = 0;
  const tell = text => { words = text; clearTimeout(back); say(text); }, after = (f, ms = 900) => setTimeout(() => { if (st.lesson === me) f(); }, ms);
  const step = (lesson, text) => { st.lesson = Object.assign(me, { draw: null, plucked: null, lifted: null, caught: null, ended: null, pushed: null, kept: null, stray: null, skip: six }, lesson); tell(text); buttons(); };
  const stray = (lane, t, g) => { const b = g.c.blossoms.find(b => !b.state), k = hintFor(b, lane, t, g.V.good * g.c.speed, g.V.late * g.c.speed); if (!k) return; say(tr(k)); clearTimeout(back); back = setTimeout(() => { if (st.lesson === me) say(words); }, 1600); };
  const lesson = (c, wait) => { st.lesson = me; st.wait = wait; st.auto = false; play(c, 1.6); };
  function one() { st.lesson = me; tune(strings); loose(); step({ draw: (o, A, ms) => A.showTap(ms, 6), plucked() { me.plucked = me.draw = null; after(two, 700); } }, trw('first.tap', touch)); }
  function two() { const seen = new Set(); loose(); step({ draw: (o, A, ms) => A.showSlide(ms, seen.size > 0), plucked(s) { seen.add(s); if (seen.size >= 7) { me.plucked = me.draw = null; after(three, 1100); } }, lifted() { seen.clear(); } }, trw('first.slide', touch)); }
  function three() { lesson(chart({ title: 'first blossoms', tuning: song.tuning, notes: [[1, 6], [2.6, 6], [4.2, 7]].map(([t, s]) => ({ t, s, g: .5 })), seconds: 5.2 }, 'easy'), true); step({ ended: () => four(false), stray }, trw('first.ring', touch)); }
  function four(slow) { const c = chart(phrase(song), 'easy'); if (slow) c.speed *= .75; lesson(c, false); step({ stray, ended(g) { if (!slow && g.caught * 2 < g.total) four(true); else five(); } }, tr(slow ? 'first.slower' : 'first.catch')); }
  function five() { step({}, tr('first.played', { title: tr(`song.${song.id}.title`) })); after(six, 2000); }
  // five: the finished phrase stays on screen, so the branch is still in bloom behind the words
  function six() { clearTimeout(back); st.lesson = null; st.wait = false; bridge(); }      // the page takes over: one bridge, then the seal and the whole song
  one();
}

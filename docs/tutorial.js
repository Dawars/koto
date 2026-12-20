// A one-minute lesson for people who have never touched a koto: free strings, sliding, catching a waiting blossom, catching in time, bent notes.
import { t as tr, tw as trw } from './texts.js';
export function tutorial({ st, say, el, play, chart, tune, strings, touch, loose, song, free, menu }) {
  const me = {}, board = (notes, seconds) => chart({ title: 'lesson', tuning: { strings }, notes: notes.map(([t, s, more]) => ({ t, s, g: .5, ...more })), seconds }, 'easy', st.one);
  const step = (lesson, text) => { st.lesson = Object.assign(me, { draw: null, plucked: null, lifted: null, caught: null, ended: null, pushed: null, kept: null }, lesson); say(text); }, after = (f, ms = 900) => setTimeout(() => { if (st.lesson === me) f(); }, ms);
  const lesson = (notes, seconds, wait) => { st.lesson = me; st.wait = wait; st.auto = false; play(board(notes, seconds), 1.6); };
  function one() { let n = 0; st.lesson = me; tune(strings); loose(); step({ draw: (o, A, ms) => !n && A.showTap(ms, 6), plucked() { if (++n === 4) { me.plucked = null; after(two); } } }, trw('learn.pluck', touch)); }
  function two() { const seen = new Set(); loose(); step({ draw: (o, A, ms) => A.showSlide(ms, seen.size > 0), plucked(s) { seen.add(s); if (seen.size >= 7) { me.plucked = me.draw = null; after(st.one ? press : three, 1300); } }, lifted() { seen.clear(); } }, trw('learn.slide', touch)); }
  // only with one hand: there a long press pushes
  function press() { loose(); step({ pushed() { me.pushed = null; after(three, 1800); } }, trw('learn.press', touch)); }
  function three() { lesson([[1, 4], [2.6, 6], [4.2, 9], [5.8, 12], [7.4, 1]], 8, true); let n = 0; step({ caught() { if (++n === 1) say(tr('learn.caught')); }, ended: four }, trw('learn.wait', touch)); }
  function four(again) { lesson([[1, 4], [2, 5], [3, 6], [4, 7], [5, 6], [6, 5], [7, 4], [8, 9]], 8.6, false); step({ ended(g) { if (g.perfect + g.good >= 5) five(); else four(true); } }, tr(again === true ? 'learn.again' : 'learn.time')); }
  function five() { const up = [[0, 0], [.6, 0], [.66, 1.4], [.72, 2], [1.6, 2]], low = [[0, 0], [.35, 0], [.45, -.7], [.5, -1], [1.1, -1], [1.25, 0]]; lesson([[1, 7, st.one ? { tech: 'push', curve: up } : { beats: 2 }], [4, 5, { tech: 'pull', curve: low }]], 5.6, true); step({ ended: six, kept() { say(tr('learn.count')); } }, tr(st.one ? 'learn.tailOne' : 'learn.tail')); }
  function six() { loose(); const d = el('div', tr('learn.ready')), go = el('div'), a = el('button', tr('learn.song')), b = el('button', tr('menu.free')); go.className = 'go'; a.className = 'main'; a.onclick = song; b.onclick = free; go.append(a, b); d.append(go); step({}, d); }
  one();
}

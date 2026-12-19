// An advanced lesson: chirashizume (散らし爪), the side of the pick slid along the string. Scrape freely, catch blossoms that wait, then in time.
import { rubNote } from './game-core.js'; import { t as tr, tw as trw } from './texts.js';
export function rubLesson({ st, say, el, play, chart, tune, strings, touch, loose, song, free }) {
  const me = {}, step = (lesson, text) => { st.lesson = Object.assign(me, { plucked: null, lifted: null, caught: null, ended: null, pushed: null, kept: null, rubbed: null }, lesson); say(text); }, after = (f, ms = 900) => setTimeout(() => { if (st.lesson === me) f(); }, ms);
  const lesson = (notes, seconds, wait) => { st.lesson = me; st.wait = wait; st.auto = false; play(chart({ title: 'scraping', tuning: { strings }, notes: notes.map(([t, s]) => rubNote(t, s)), seconds }, 'easy', false, true), 1.6); };
  const count = g => g.rubbed;
  function one() { let n = 0; st.lesson = me; st.wait = false; tune(strings); loose(); step({ rubbed(s, dir) { if (dir < 0 && ++n === 3) { me.rubbed = null; after(two, 1100); } } }, trw('rub.free', touch)); }
  function two() { lesson([[1, 6], [4, 9], [7, 7]], 9, true); step({ ended(g) { if (count(g) >= 2) three(); else { two(); say(trw('warm.rub.again', touch)); } } }, trw('rub.wait', touch)); }
  function three(again) { lesson([[1, 7], [2.6, 8], [4.2, 7], [5.8, 8]], 7.4, false); step({ ended(g) { if (count(g) >= 3) four(); else three(true); } }, tr(again === true ? 'rub.again' : 'rub.time')); }
  function four() { loose(); const d = el('div', tr('rub.ready')), go = el('div'), a = el('button', tr('rub.song')), b = el('button', tr('menu.free')); go.className = 'go'; a.className = 'main'; a.onclick = song; b.onclick = free; go.append(a, b); d.append(go); step({}, d); }
  one();
}

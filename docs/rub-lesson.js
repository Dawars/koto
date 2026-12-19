// An advanced lesson: chirashizume (散らし爪), the side of the pick slid along the string. Scrape freely, catch blossoms that wait, then in time.
import { rubNote } from './game-core.js';
export function rubLesson({ st, say, el, play, chart, tune, strings, touch, loose, song, free }) {
  const me = {}, step = (lesson, text) => { st.lesson = Object.assign(me, { plucked: null, lifted: null, caught: null, ended: null, pushed: null, kept: null, rubbed: null }, lesson); say(text); }, after = (f, ms = 900) => setTimeout(() => { if (st.lesson === me) f(); }, ms);
  const lesson = (notes, seconds, wait) => { st.lesson = me; st.wait = wait; st.auto = false; play(chart({ title: 'scraping', tuning: { strings }, notes: notes.map(([t, s]) => rubNote(t, s)), seconds }, 'easy', false, true), 1.6); };
  const count = g => g.rubbed, how = touch ? 'touch its string and swipe left' : 'press on its string and drag left, or just press ←';
  function one() { let n = 0; st.lesson = me; st.wait = false; tune(strings); loose(); step({ rubbed(s, dir) { if (dir < 0 && ++n === 3) { me.rubbed = null; after(two, 1100); } } }, `An advanced sound: the scrape (散らし爪, chirashizume). The string is twisted like a rope, and the side of a pick races over its ridges: shhh! The faster, the higher. ${touch ? 'Put a finger on a string and swipe left along it.' : 'Press on a string and drag left along it, or press the key ←.'}`); }
  function two() { lesson([[1, 6], [4, 9], [7, 7]], 9, true); step({ ended(g) { if (count(g) >= 2) three(); else { two(); say(`Once more: ${how}.`); } } }, `A violet blossom: ${how}. It waits for you.`); }
  function three(again) { lesson([[1, 7], [2.6, 8], [4.2, 7], [5.8, 8]], 7.4, false); step({ ended(g) { if (count(g) >= 3) four(); else three(true); } }, again === true ? 'Nearly! Once more, in time.' : 'Now in time. Each one is a short flick.'); }
  function four() { loose(); const d = el('div', 'You can scrape the strings! Tōryanse asks for it on the level “Every note”.'), go = el('div'), a = el('button', 'Play Tōryanse'), b = el('button', 'Free play'); go.className = 'go'; a.className = 'main'; a.onclick = song; b.onclick = free; go.append(a, b); d.append(go); step({}, d); }
  one();
}

// An advanced lesson: surizume (すり爪), the side of two picks rubbed along two strings. Rub freely, catch blossoms that wait, then in time.
import { rubNote } from './game-core.js';
export function rubLesson({ st, say, el, play, chart, tune, strings, touch, loose, song, free }) {
  const me = {}, step = (lesson, text) => { st.lesson = Object.assign(me, { plucked: null, lifted: null, caught: null, ended: null, pushed: null, rubbed: null }, lesson); say(text); }, after = (f, ms = 900) => setTimeout(() => { if (st.lesson === me) f(); }, ms);
  const lesson = (notes, seconds, wait) => { st.lesson = me; st.wait = wait; st.auto = false; play(chart({ title: 'rubbing', tuning: { strings }, notes: notes.map(([t, s, len, k]) => rubNote(t, s, len, k)), seconds }, 'easy', false, true), 1.6); };
  const count = g => g.rubbed, how = touch ? 'rub left and right along the string' : 'rub left and right with the button held, or press ← and →';
  function one() { let n = 0; st.lesson = me; st.wait = false; tune(strings); loose(); step({ rubbed() { if (++n === 6) { me.rubbed = null; after(two, 1100); } } }, touch ? 'An advanced sound: すり爪 (surizume). The sides of two picks rub along two strings. Put a finger on a string and rub it left and right.' : 'An advanced sound: すり爪 (surizume). The sides of two picks rub along two strings. Press on a string and rub left and right, or use the keys ← and →.'); }
  function two() { lesson([[1, 6, 1.2, 2], [4.4, 9, 1.2, 2], [7.8, 7, 1.8, 4]], 10.4, true); step({ ended(g) { if (count(g) >= 2) three(); else { two(); say(`Once more: catch the blossom, then ${how}, one stroke for each line of the zigzag.`); } } }, `A violet zigzag: catch its blossom, then ${how}, one stroke for each line. It waits for you.`); }
  function three(again) { lesson([[1, 7, .6, 2], [3, 8, .6, 2], [5, 7, .6, 2], [7, 8, 1.1, 4]], 8.8, false); step({ ended(g) { if (count(g) >= 3) four(); else three(true); } }, again === true ? 'Nearly! Once more, in time.' : 'Now in time: out and back, zuu-zu.'); }
  function four() { loose(); const d = el('div', 'You can rub the strings! Tōryanse asks for it on the level “Every note”.'), go = el('div'), a = el('button', 'Play Tōryanse'), b = el('button', 'Free play'); go.className = 'go'; a.className = 'main'; a.onclick = song; b.onclick = free; go.append(a, b); d.append(go); step({}, d); }
  one();
}

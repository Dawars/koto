// Checks of the words in the game. node test/words.test.mjs
import { readFileSync } from 'node:fs';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; }, read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
// the goal, a branch in bloom, is said before, in and after a song
{ const html = read('play.html'), play = read('play.js'), lesson = read('tutorial.js');
  ok(/class="lead">[^<]*helps your branch bloom/.test(html) && /id="bloomPct"/.test(html), 'start screen: catching blossoms makes the branch bloom, and "in bloom" stands beside the points');
  ok(/played < 3\b[^\n]*Make your branch bloom!/.test(play) && /You caught \$\{g\.caught\} of \$\{g\.total\} blossoms/.test(play), 'a song says the goal in the first three songs, and the result counts the blossoms');
  ok(/your branch blooms/.test(lesson) && /whole branch into bloom/.test(lesson), 'the lesson says it twice'); }
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exit(fails ? 1 : 0);

// The page "About this game": shows what this browser remembers of the game, with one button to copy the list and one to delete it all.
import { GROUPS, remembered, forget } from './saved.js';
const $ = i => document.getElementById(i), el = (n, t) => Object.assign(document.createElement(n), { textContent: t ?? '' });
function show() {
  let all = []; try { all = [...remembered(localStorage), ...remembered(sessionStorage)]; } catch { /* a private window without storage */ }      // sessionStorage: what is kept only until the tab is closed
  $('kept').replaceChildren(...GROUPS.filter(g => all.some(r => r[0] === g.id)).map(g => { const box = el('div'), list = el('dl'); box.append(el('h3', g.name), list); for (const [, k, v] of all.filter(r => r[0] === g.id)) list.append(el('dt', k), el('dd', v)); return box; }));
  $('none').hidden = all.length > 0; $('copy').hidden = $('forget').hidden = !all.length; return all;
}
$('copy').onclick = async () => { const text = show().map(([, k, v]) => `${k}: ${v}`).join('\n'); try { await navigator.clipboard.writeText(text); $('said').textContent = 'Copied.'; } catch { $('said').textContent = 'Copying did not work here.'; } };
$('forget').onclick = () => { if (!confirm('Delete everything the game has saved in this browser? Scales, best scores, settings and your own picture are gone then.')) return; try { forget(localStorage); forget(sessionStorage); } catch { /* nothing to delete */ } show(); $('said').textContent = 'Deleted. The game starts as if you had never been here.'; };
show();

// "Together": the high scores of this big screen. One list for each song, way of playing and level, kept in this browser alone (localStorage, 'together-best') and sent nowhere. Free style has no points and so no list.
// In a duel every player has a place of their own. Together the whole team has one: the average of its players plus what playing at the same moment brought, on the list of the easiest level among them, because the speed follows that one too.
// Names come from other people's phones: they only ever become text, never HTML.
import { t as tr, num } from './texts.js'; import { LEVELS } from './game-core.js'; import { MOST, nameOf } from './together-core.js';
export const KEY = 'together-best', KEEP = 100, SHOWN = 5;      // places a list has, and how many of them the result page shows before the players' own
const ways = ['together', 'duel'], levels = Object.keys(LEVELS), easiest = players => levels[Math.max(0, Math.min(...players.map(p => levels.indexOf(p.level)), levels.length - 1))], who = names => names.map(n => n.toLowerCase()).sort().join('\n');
const played = S => S.players.filter(p => p.seated && p.score.all > 0);
// The list a room's choice belongs to, or null. players: who counts for the level; in the open room those who are there.
export const listOf = (S, players = S.players.filter(p => p.here ?? p.on)) => !ways.includes(S.mode) ? null : `${S.song}/${S.mode}/${S.mode === 'duel' ? S.level : players.length ? easiest(players) : levels[0]}`;
// What a finished song brings to its list: [{ names, points }]. Nothing for who has caught nothing.
export function entriesOf(S) {
  if (!ways.includes(S.mode)) return []; const on = played(S), sum = on.reduce((a, p) => a + p.score.points, 0);
  return S.mode === 'duel' ? on.filter(p => p.score.points > 0).map(p => ({ names: [p.name], points: p.score.points + S.bonus })) : sum > 0 ? [{ names: on.map(p => p.name), points: Math.round(sum / on.length) + S.bonus }] : [];
}
// Puts entries into a list and returns the new one. The same names stand on it once, with their best; whoever was there first stays ahead of equal points.
export function enter(list, entries, at) {
  let out = [...list]; for (const e of entries) { const was = out.findIndex(o => who(o.names) === who(e.names)); if (was >= 0) { if (out[was].points >= e.points) continue; out.splice(was, 1); } const k = out.findIndex(o => o.points < e.points); out.splice(k < 0 ? out.length : k, 0, { ...e, at }); }
  return out.slice(0, KEEP);
}
// Reads what was saved. Anything that is not a list of ours is left out.
export function read(text) {
  let all; try { all = JSON.parse(text); } catch { /* not ours */ } const out = {}; if (!all || typeof all !== 'object') return out;
  for (const [key, list] of Object.entries(all)) { if (!/^[\w-]+\/(together|duel)\/[a-z]+$/.test(key) || !Array.isArray(list)) continue; const good = list.filter(e => e && Array.isArray(e.names) && Number.isSafeInteger(e.points) && e.points > 0).map(e => ({ names: e.names.slice(0, MOST).map(nameOf).filter(Boolean), points: e.points, at: Number.isFinite(e.at) ? e.at : 0 })).filter(e => e.names.length).sort((a, b) => b.points - a.points).slice(0, KEEP); if (good.length) out[key] = good; }
  return out;
}
// The lists of this page. store: { get() -> text or null, set(text) }, which may fail without a word (private window): then they last as long as the page.
export function createBest(store, now = Date.now) {
  let seen, all = {}, fresh = null, last = []; const load = () => { const text = store.get(); if (text !== seen) { seen = text; all = read(text); } return all; }, save = () => { store.set(JSON.stringify(all)); seen = store.get(); };      // seen: the text that `all` stands for, so that a window that cannot save goes on with what it has
  return {
    list: key => load()[key] ?? [], isNew: e => !!fresh && e.at === fresh,
    isMine: e => last.some(o => who(o.names) === who(e.names)), below: key => { const on = (load()[key] ?? []).map(e => who(e.names)); return last.filter(o => !on.includes(who(o.names))); },      // the players of the last performance: on the list, and those for whom even that was too short
    done(S) { const key = listOf(S, played(S)), entries = entriesOf(S); fresh = null; last = entries; if (!key || !entries.length) return; load(); fresh = now(); all = { ...all, [key]: enter(all[key] ?? [], entries, fresh) }; save(); },
    remove(key, e) { load(); last = last.filter(o => who(o.names) !== who(e.names)); const rest = (all[key] ?? []).filter(o => o !== e); all = { ...all, [key]: rest }; if (!rest.length) delete all[key]; save(); },
    clear() { all = {}; last = []; save(); }, get empty() { return !Object.keys(load()).length; },
  };
}

// ---- on the page ----
// changed(): the lists have changed by hand. home(): the name of the bar, if there is one, for the heading. Returns what together.js puts into its pages.
export function showBest(best, changed, home = () => '') {
  const el = (tag, text, more = {}) => Object.assign(document.createElement(tag), text === undefined ? {} : { textContent: text }, more), names = e => { try { return new Intl.ListFormat(document.documentElement.lang, { type: 'conjunction' }).format(e.names); } catch { return e.names.join(', '); } };
  const heading = () => [tr('together.best'), home()].filter(Boolean).join(' · ');
  const about = key => { const [song, mode, level] = key.split('/'); return `${tr(`song.${song}.title`)} · ${tr(`together.mode.${mode}`)} · ${tr(`level.${level}.name`)}`; };
  const rows = (key, some, more) => {
    const ol = el('ol', undefined, { className: 'best' }); let before = -1;
    const row = (e, i, place) => { if (i > before + 1 && before >= 0) { const gap = el('li', '⋯', { className: 'gap' }); gap.setAttribute('aria-hidden', 'true'); ol.append(gap); } before = i; const li = el('li', undefined, { className: best.isNew(e) ? 'fresh' : '' }); li.append(el('span', place, { className: 'place' }), el('b', names(e)), el('span', num(e.points))); if (best.isNew(e)) li.append(el('em', tr('together.best.new'))); if (more) li.append(more(e)); ol.append(li); };
    best.list(key).forEach((e, i) => { if (some(e, i)) row(e, i, `${i + 1}.`); }); if (!more) for (const e of best.below(key)) row(e, KEEP + 1, `${KEEP}+`); return ol;
  };
  const quiet = (text, onclick) => el('button', text, { type: 'button', className: 'quiet', onclick }); let box = null;
  const close = () => { box?.close(); };
  function open(key) {
    close(); const d = box = el('dialog', undefined, { className: 'sheet scores' }), title = el('h2', heading(), { id: 'bestTitle' }); d.setAttribute('aria-labelledby', 'bestTitle'); d.onclose = () => { d.remove(); if (box === d) box = null; };
    const fill = () => {
      let sure = false; const list = best.list(key), shut = el('button', tr('together.best.close'), { type: 'button', className: 'main', onclick: close }), wipe = quiet(tr('together.best.clear'), () => { if (!sure) { sure = true; wipe.textContent = tr('together.best.sure'); wipe.classList.add('why'); return; } best.clear(); fill(); changed(); }), go = el('div', undefined, { className: 'go' }); wipe.hidden = best.empty; go.append(shut, wipe);
      d.replaceChildren(title, el('p', about(key), { className: 'small' }), list.length ? rows(key, () => true, e => { const b = quiet(tr('together.best.remove'), () => { best.remove(key, e); fill(); changed(); }); b.setAttribute('aria-label', `${tr('together.best.remove')}: ${names(e)}`); return b; }) : el('p', tr('together.best.none')), ...key.includes('/together/') ? [el('p', tr('together.best.team'), { className: 'small' })] : [], go); shut.focus();
    };
    document.body.append(d); d.showModal(); fill();
  }
  return {
    open, close,
    line(key) { const e = key && best.list(key)[0]; return e ? tr('together.best.line', { points: num(e.points), names: names(e) }) : tr('together.best'); },      // one line for the open room
    // The result page with the list beside it: the first places, and further down everybody who has just played, each with their own place.
    beside(sheet, key) { if (!key || !best.list(key).length) return sheet; const a = el('div', undefined, { className: 'col' }), b = el('div', undefined, { className: 'col' }); a.append(...sheet.childNodes); b.append(el('h2', heading()), el('p', about(key), { className: 'small' }), rows(key, (e, i) => i < SHOWN || best.isMine(e)), quiet(tr('together.best.open'), () => open(key))); sheet.classList.add('two', 'result2'); sheet.append(a, b); return sheet; },
    first: (key, n) => best.list(key).slice(0, n).map(e => ({ names: names(e), points: num(e.points) })),
    after: S => listOf(S, played(S)),
  };
}

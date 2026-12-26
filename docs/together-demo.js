// A link to one song: together.html?song=lanchid. The big screen plays it by itself, without a mistake, as a small concert to send to somebody. No room is opened, so nothing is sent anywhere. ?song alone, or with a song that is not there, lists all of them with their links.
// Every link from the list also says from where the song is seen (&side=stage from the players, as in a concert; front: from the audience all along) and in which language its pages are (&lang=hu); both are chosen above the list. More for the address: &setting=alps, otherwise it is the backdrop of the song.
import { t as tr } from './texts.js'; import { SONGS, CREW, chart, slideOf, runAt } from './game-core.js'; import { shade } from './dynamics.js'; import { noteEvents } from './note-events.js'; import { LANGUAGES } from './language.js'; import { row as named, choice, press } from './together-setup.js'; import { songOf, partOf, SETTINGS, BY_SONG, SIDES, LEAD, TAIL, fpsOf } from './together-core.js';
const el = (tag, text, more = {}) => Object.assign(document.createElement(tag), text === undefined ? {} : { textContent: text }, more);
// &fps=30 to 240: at most so many pictures a second, for every page of the big screen (fpsOf in together-core.js). When the list has it, its links have it too.
// The song in the address: null when none is asked for, '' for the list.
export const asksSong = (search, at = songOf) => { const id = new URLSearchParams(search).get('song'); return id === null ? null : at(id) ? id : ''; };
export const linkTo = (id, page, { side, lang, fps } = {}) => { const u = new URL('together.html', page); u.searchParams.set('song', id); if (SIDES.includes(side)) u.searchParams.set('side', side); if (Object.hasOwn(LANGUAGES, lang)) u.searchParams.set('lang', lang); if (fps) u.searchParams.set('fps', fps); return u.href; };
// What the address of this page says about both; without a word it is the language the page is in, and the players' side.
export const saidBy = (search, lang) => { const q = new URLSearchParams(search), side = q.get('side'), fps = q.get('fps'); return { side: SIDES.includes(side) ? side : SIDES[0], lang, fps: fpsOf(fps) }; };
// All songs that have a link, in groups: the pieces for the stages, those for two kotos, those for one.
export const listed = () => { const all = [...new Set([...CREW, ...SONGS])].filter(p => !p.draft && !p.own); return [['shows', all.filter(p => p.show)], ['hungary', all.filter(p => p.road && !p.show)], ['duets', all.filter(p => !p.show && !p.road && p.second)], ['demo.solos', all.filter(p => !p.show && !p.second)]].filter(([, l]) => l.length); };
// The room as this screen would have it from a real one, with nobody in it. A song for one koto is played by one, whole; one for two by both. Every note a player can have, at the speed the piece was written for.
export const LEVEL = 'full';
export function stateOf(id, search, last = {}) {
  const q = new URLSearchParams(search), p = songOf(id), setting = q.get('setting'), side = q.get('side'); return { k: 'room', code: '', players: [], phase: 'lobby', mode: p.second ? 'together' : 'duel', song: id, scale: '', level: LEVEL, voice: 'screen', quiet: false, setting: SETTINGS.includes(setting) ? setting : BY_SONG, side: SIDES.includes(side) ? side : SIDES[0], lag: last.lag ?? 0, solo: null, run: 0, t0: 0, speed: 1, seconds: p.seconds, same: 0, bonus: 0, votes: 0, need: 1 };
}
// A song never starts before its koto can be heard: on a slow connection its body (1.9 MB) takes a while, and until then "Play" says that the game loads. PATIENT: after so many ms there is probably none to come. The second koto and the band get MORE ms after that; without them the song is not silent, and they join in when they are there.
export const PATIENT = 90000, MORE = 20000, within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]), audible = s => !!(s.silent || (s.node || s.light) && s.ctx?.state === 'running');      // silent: a browser without any sound shows the song all the same
export const startAt = now => Math.round(now + LEAD), isOver = (S, t) => t > S.seconds + TAIL + 1.2;
// ---- the player that makes no mistake ----
// Everything a koto plays in a song, as blossoms: also what on every level the koto adds by itself. So each sound has its petal and its finger.
export function wholeChart(id, part) {
  const p = partOf(id, part), c = chart({ ...p, notes: p.notes.map(n => ({ ...n, koto: undefined })) }, LEVEL, false, true, true, true, true, false /* a quick run is not one swipe here: every note has its finger */); shade(c); const more = c.auto.map(n => ({ t: n.on ?? n.t, lane: n.s, notes: [n], state: '', push: null, ...(n.tech === 'slide' ? { slide: slideOf(n) } : {}), bell: n.tech === 'harmonic', ...(n.bare ? { bare: n.bare } : {}) }));
  for (const m of more) { const b = c.blossoms.find(b => b.lane === m.lane && Math.abs(b.t - m.t) < .001 && !b.roll && !b.slide && !b.rub); if (b) b.notes.push(...m.notes); else c.blossoms.push(m); } c.auto = []; c.speed = 1; c.blossoms.sort((a, b) => a.t - b.t || a.lane - b.lane); c.blossoms.forEach((b, n) => { b.n = n; }); c.hands = scoreOf(c.blossoms); return c;
}
// The score of the hands: the same blossoms, whose state it shares, with what only a hand has to know beforehand: where along the string it plucks (place; null: where one usually does), and which string bends afterwards, also for a vibrato (push, pull). The petals stay as they are in the game.
const bendOf = (b, n) => { const ev = eventsOf(n).filter(e => e.type === 'press'), first = ev.find(e => Math.abs(e.semis) > .2), much = Math.max(...ev.map(e => Math.abs(e.semis))), up = first?.semis > 0; return first && { [up ? 'push' : 'pull']: { s: n.s, [up ? 'up' : 'down']: up ? much : -much, rise: Math.max(0, first.t - b.t - .03), end: Math.max(.15, ev.findLast(e => Math.abs(e.semis) > .2).t - b.t + .05) } }; };
export function scoreOf(blossoms) { const all = blossoms.map(b => { const n = b.notes[0], o = Object.create(b); if (!b.push && !b.pull && !b.slide && !b.roll && !b.rub) Object.assign(o, b.notes.map(n => bendOf(b, n)).find(Boolean)); o.place = eventsOf(n).find(e => e.type === 'pluck')?.opt?.place ?? null; return o; }); share(all); return all; }
// What the right hand cannot do in time goes to the left one, as with real players: it plucks with a bare fingertip (b.bare; the sound stays as it is written). The hand can stay where it is for any string from three to eight beyond the thumb's: index and middle finger have those (planned in hands.js). NEAR: metres between two strings. least: seconds for a way, as fast as the hands move (FAST in hands.js). FREE: seconds the left hand needs for itself before and after a push, a pull or a harmonic. SPAN: strings that thumb and middle finger reach at once.
const NEAR = .0175, FREE = .35, SPAN = 9, least = d => d < .071 ? 2 * Math.sqrt(d / 14) : d + .071; export function share(B) {
  const busy = B.filter(b => b.push || b.pull || b.bell).map(b => [b.t - FREE, b.t + ((b.push ?? b.pull)?.end ?? .2) + FREE]), free = t => !busy.some(([a, z]) => t > a && t < z), simple = b => !b.roll && !b.slide && !b.rub && !b.bell, ends = b => b.t + ((b.roll ?? b.slide ?? b.rub)?.end ?? 0), out = b => b.slide ? b.slide.strings.at(-1) : b.lane;
  const ways = g => g.length > 1 ? [[Math.max(...g.map(out)), Math.max(...g.map(out))]] : [[out(g[0]), out(g[0])], ...simple(g[0]) ? [[g[0].lane + 3, g[0].lane + 8]] : []], gap = ([a, b], [c, d]) => Math.max(0, a - d, c - b); let was = null, left = { t: -9, lane: 6 };
  for (let i = 0; i < B.length;) {
    let k = i; while (k < B.length && B[k].t - B[i].t < .03) k++; const g = B.slice(i, k); i = k; for (const b of g) if (b.bare && b.bare !== 'right') left = b; const mine = g.filter(b => !b.bare || b.bare === 'right'), can = b => simple(b) && !b.push && !b.pull && free(b.t) && b.t - left.t > .02 && least(NEAR * Math.max(0, Math.abs(b.lane - left.lane) - 2)) < b.t - left.t, give = b => { b.bare = 'left'; left = b; };
    while ((mine.length > 3 || mine.length > 1 && mine.at(-1).lane - mine[0].lane > SPAN) && can(mine[0])) give(mine.shift()); if (!mine.length) continue; const at = mine[0].t, all = ways(mine), to = was ? all.map(w => [w, Math.min(...was.ways.map(v => gap(v, w)))]).sort((a, b) => a[1] - b[1])[0] : [all[0], 0];
    if (was && mine.length === 1 && least(NEAR * to[1]) > at - was.until + .03 && can(mine[0])) { give(mine[0]); continue; } was = { ways: to[1] ? [to[0]] : all.filter(w => !was || was.ways.some(v => !gap(v, w))), until: Math.max(...mine.map(ends)) };
  }
}
// The same events for the ear and for the hands: a tremolo is drawn anew each time it is asked for, so every note is asked once. Times are those of the song.
const heard = new WeakMap(); export const eventsOf = n => { if (!heard.has(n)) heard.set(n, noteEvents(n, x => x)); return heard.get(n); };
// What a phone would tell of it (fingers in together.js): plucked, bent, scraped.
export const touchOf = e => e.type === 'pluck' ? ['p', e.s, e.vel, e.opt?.bare ? -1 : e.opt?.touch ?? 0, 0, ...e.opt?.place === undefined ? [] : [e.opt.place]] : e.type === 'press' ? ['b', e.s, e.semis, e.time ?? .07, 0] : e.type === 'rub' ? ['r', e.s, e.vel ?? 1, 0] : null;
// How long the tail of a blossom goes on, in seconds of the song; 0 without one.
export const tailOf = b => (b.long ?? b.push ?? b.pull ?? b.rub ?? b.roll ?? b.slide)?.end ?? 0;
// step(q, t, ms, notes): what koto q does up to the time t of the song: strings plucked and bent, blossoms caught, tails held. notes: all it plays. touch(q, e, ms): for the hands; bend(stage, s, semis, ms). praise(q, streak): after every blossom.
export function createSoloist({ touch, bend, praise }) {
  const of = new WeakMap(); return { step(q, t, ms, notes) {
    const G = q.game, A = q.stage; let o = of.get(G); if (!o) of.set(G, o = { ev: notes.flatMap(eventsOf).sort((a, b) => a.t - b.t), at: 0, next: 0, bent: new Array(13).fill(0) });
    for (; o.at < o.ev.length && o.ev[o.at].t <= t; o.at++) { const e = o.ev[o.at]; if (e.type === 'press') { if (o.bent[e.s] === e.semis) continue; o.bent[e.s] = e.semis; bend(A, e.s, e.semis, ms); } const m = touchOf(e); if (m && t - e.t < .2) touch(q, m, ms); }
    for (const all = G.c.blossoms; o.next < all.length && all[o.next].t <= t; o.next++) { const b = all[o.next]; if (b.state) continue; G.take(b, b.t); A.down[b.lane] = ms; A.burst(b.notes[0].s, 'perfect', '', b.bell ? A.mark(b.lane) : undefined); if (tailOf(b)) A.holding.add(b); praise(q, o.next + 1, ms); }
    for (const b of A.holding) if (t > b.t + tailOf(b)) { A.holding.delete(b); G.held(b); A.burst(b.slide?.to ?? b.notes[0].s, 'good', ''); }
  } };
}
export const heatOf = row => 1 + Math.min(3, Math.floor(row / 10)), cheersAt = row => runAt(row);
// ---- its pages ----
export function createPages({ sheet, start }) {
  const button = (key, f, main) => el('button', tr(key), { type: 'button', className: main ? 'main' : '', onclick: f }), link = (key, href, cls = 'quiet') => el('a', tr(key), { href, className: `button ${cls}` }), row = (...c) => { const d = el('div', undefined, { className: 'go' }); d.append(...c); return d; }, said = saidBy(location.search, document.documentElement.lang), more = `&side=${said.side}&lang=${said.lang}${said.fps ? `&fps=${said.fps}` : ''}`, sideways = () => el('p', tr('together.turn'), { className: 'small upright' });
  // start() says whether the song goes; if not, there is no sound, the page says so and the button can be pressed again
  const begins = (key, main) => { const why = el('p', '', { className: 'why', hidden: true }), b = button(key, async () => { b.disabled = true; b.textContent = tr('menu.loading'); why.hidden = true; if (await start()) return; b.disabled = false; b.textContent = tr(key); why.textContent = tr('play.soundFailed'); why.hidden = false; }, main); why.setAttribute('role', 'status'); return [b, why]; };
  return {
    first(id) { const [b, why] = begins('path.play', true); b.id = 'dPlay'; return sheet(el('h1', tr(`song.${id}.title`)), el('p', tr('together.demo.about'), { className: 'lead' }), sideways(), row(b, link('first.all', `?song${more}`)), why); },
    last(id) { const [b, why] = begins('own.once'); return sheet(el('h1', tr(`song.${id}.title`)), row(link('menu.title', `play.html?lang=${said.lang}`, 'main'), b, link('first.all', `?song${more}`)), why); },
    list(missing) {
      const all = [], news = () => { for (const f of all) f(); press(sides, said.side); }, sides = choice('together.side', SIDES, k => `together.side.${k}`, k => { said.side = k; news(); }), tongue = el('select', undefined, { id: 'dLang', onchange: () => { said.lang = tongue.value; news(); } }); tongue.setAttribute('aria-label', tr('set.language')); tongue.append(...Object.entries(LANGUAGES).map(([value, name]) => el('option', name, { value }))); tongue.value = said.lang; const how = el('div', undefined, { className: 'how2' }); how.append(named('together.side', sides), named('set.language', tongue));
      const parts = listed().map(([key, songs]) => { const d = el('section', undefined, { className: 'links' }), ul = el('ul'); for (const { id } of songs) { const li = el('li'), title = tr(`song.${id}.title`), copy = el('button', tr('send.copy'), { type: 'button', async onclick() { try { await navigator.clipboard.writeText(a.href); copy.textContent = tr('together.invite.copied'); setTimeout(() => { copy.textContent = tr('send.copy'); }, 2500); } catch { getSelection().selectAllChildren(a); } } }), a = el('a', title); all.push(() => { a.href = linkTo(id, location.href, said); }); copy.setAttribute('aria-label', `${tr('send.copy')}: ${title}`); li.append(a, copy); ul.append(li); } d.append(el('h2', tr(`together.${key}`)), ul); return d; }); news();
      return sheet(el('h1', tr('first.all')), el('p', tr(missing ? 'together.demo.none' : 'together.demo.list'), { className: missing ? 'why' : 'lead' }), how, ...parts, row(link('together.back', `play.html?lang=${said.lang}`)));
    },
  };
}

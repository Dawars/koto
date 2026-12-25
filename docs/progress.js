// What a player can reach beyond points: five petals for each song, and a path through the songs of each region that "Next" follows. Songs open one after the other along their path (isOpen), and nothing is ever lost again.
// The start is Round 1, a straight line of songs on Easy (ROUND), then Round 2 (ROUND2). After it the whole map is open: a path for each region, and they can be walked side by side, so whoever is stuck goes on somewhere else.
// A song stands on its path once. Its levels belong to it: the same song with more techniques and more notes, never another stop. So nobody meets Sakura in three places and wonders why.
// Where a song belongs: where it comes from or where its story plays (the game plan, section 3, names the sources). Music from abroad, and what Japan wrote after hearing it, lies across the sea. A region without songs is on the map already and waits for them.
// On a path the easier songs come first. scene: what stands behind the path (looks.js).
export const ORDER = ['easy', 'normal', 'full'];
export const REGIONS = [
  { id: 'japan', scene: 'sakura', songs: ['sakura', 'hotaru', 'usagi', 'sakura-long'] },
  { id: 'edo', scene: 'edo', songs: ['tetsudo', 'edo', 'toryanse', 'kagome'] },      // the train from Shinbashi; a shrine in Kawagoe; first written down in Noda
  { id: 'kansai', scene: 'kyoto', songs: ['zuizui'] },      // the tea that went from Uji to the shogun
  { id: 'centre', scene: 'alps', songs: ['furusato'] },      // its poet came from Nakano in Nagano
  { id: 'north', scene: 'snow', songs: ['soran'] },
  { id: 'kyushu', scene: 'castle', songs: ['kojo'] },      // its composer lived near the castle of Taketa as a child
  { id: 'sea', scene: 'ship', songs: ['ode', 'mushi'] },
  { id: 'okinawa', scene: 'coral', songs: [] },
];
export const PATH = REGIONS.flatMap(r => r.songs);
// Round 1: each song brings something new, and a teacher plays along on a second koto (round.js). It stands on the page "Your paths" like a region; its songs also have their place on the map.
// songs: in this order. One that the game does not have would keep the map closed for good. The last is the showcase, which uses what the others practise. sign: its picture (map.js).
export const ROUND = { id: 'round1', scene: 'sakura', sign: 'japan', songs: ['sakura', 'kagome', 'tetsudo', 'usagi', 'edo', 'wheel', 'sakura-duo'] };
// Round 2, an autumn night. It meets its showcase on Easy, practises what is new in it, and ends with it on Normal. So the same song comes twice, and a stop is a song on one level.
const S2 = [['kojo', 'easy'], ['edo', 'normal'], ['usagi', 'normal'], ['mushi', 'easy'], ['mushi', 'normal'], ['kojo', 'normal']];
export const ROUND2 = { id: 'round2', sign: 'moon', stops: S2, songs: [...new Set(S2.map(s => s[0]))] };
const was = (passed, s) => passed.includes(s.join(' '));
export const stopOf = (song, level) => S2.findIndex(s => s[0] === song && s[1] === level), stopsDone = passed => S2.filter(s => was(passed, s)).length, nightDone = passed => stopsDone(passed) === S2.length;
// What else opens songs for this player. The page sets it from what the browser keeps.
// before: they played before there were rounds, so everything also opens as it did then, and nothing they had is locked again. open: the map was open once, and stays so when a song joins the round later.
// ahead: they know music and want the harder versions at once. asks(song, level): the techniques of a version (techniques.js).
export const WAYS = { before: false, open: false, ahead: false, asks: () => [] };
// Where a technique is practised: the version of a song that has to be played before others that ask for it open early (ahead). A version never waits for the technique it is there for.
export const PRACTICE = { push: ['usagi', 'easy'], two: ['edo', 'normal'], bell: ['mushi', 'normal'], pull: ['sakura', 'normal'], roll: ['sakura-long', 'normal'], rub: ['soran', 'normal'] };
export const regionOf = song => REGIONS.find(r => r.songs.includes(song)) ?? REGIONS[0];
// played: the song was passed on some level. The level does not matter for the path.
export const played = (passed, song) => passed.some(x => x.split(' ')[0] === song), playedIn = (passed, region) => region.songs.filter(s => played(passed, s)).length;
export const regionDone = (passed, region) => region.songs.length > 0 && playedIn(passed, region) === region.songs.length;
// The map opens after Round 2. Before there were rounds it took three different songs (OPENS), and a path on which something was played was open anyway. The songs of the round open no path of their own.
export const OPENS = 3, roundPlayed = passed => ROUND.songs.filter(s => played(passed, s)).length, roundDone = passed => roundPlayed(passed) === ROUND.songs.length, mapOpen = passed => WAYS.open || roundDone(passed) && nightDone(passed) || WAYS.before && songsPassed(passed) >= OPENS;
export const regionOpen = (passed, region) => mapOpen(passed) || WAYS.before && (region === REGIONS[0] || playedIn(passed, region) > 0) || region.songs.some(s => !inRound(s) && played(passed, s));
export const inRound = song => ROUND.songs.includes(song) || ROUND2.songs.includes(song), lineNow = passed => roundDone(passed) ? { r: 2, n: stopsDone(passed), all: S2.length } : { r: 1, n: roundPlayed(passed), all: ROUND.songs.length };
// What is open: README, "Notes to the code". A song on no path (a test level) is open, and what was passed once stays open.
export function isOpen(passed, song, level) {
  if (!PATH.includes(song) || passed.includes(`${song} ${level}`)) return true; const l = ORDER.indexOf(level), n = stopOf(song, level); if (n >= 0 && roundDone(passed) && (!n || was(passed, S2[n - 1]))) return true; if (n === S2.length - 1 && !WAYS.before && !mapOpen(passed)) return early(passed, song);
  if (l > 0) return passed.includes(`${song} ${ORDER[l - 1]}`) || l === 1 && early(passed, song);
  const k = ROUND.songs.indexOf(song), home = regionOf(song), i = home.songs.indexOf(song);
  return played(passed, song) || k === 0 || k > 0 && (WAYS.ahead || played(passed, ROUND.songs[k - 1])) || regionOpen(passed, home) && (i < 1 || played(passed, home.songs[i - 1])) || early(passed, song);
}
// Normal without Easy before it (WAYS.ahead): for the songs of the round and the ones that practise a technique, as soon as the other techniques in it have been practised. missing: the versions that are still to be played for that.
const missing = (passed, song) => WAYS.asks(song, 'normal').map(k => PRACTICE[k]).filter(p => p && !(p[0] === song && p[1] === 'normal') && !passed.includes(p.join(' ')));
const early = (passed, song) => WAYS.ahead && (inRound(song) || Object.values(PRACTICE).some(p => p[0] === song)) && !missing(passed, song).length;
// What has to be passed first, as [song, level], or null when it is open. For a locked song that is the song before it, whichever level was asked for; on a path that is still closed, the next stop of the round.
export function waitsFor(passed, song, level) {
  if (isOpen(passed, song, level)) return null; const k = ROUND.songs.indexOf(song), { songs } = regionOf(song), night = roundDone(passed) && !mapOpen(passed) && S2.find(s => !was(passed, s));
  if (night && stopOf(song, level) > 0) return night;
  if (!isOpen(passed, song, 'easy')) return k < 1 && night && !regionOpen(passed, regionOf(song)) ? night : [k > 0 ? ROUND.songs[k - 1] : regionOpen(passed, regionOf(song)) ? songs[songs.indexOf(song) - 1] : ROUND.songs.find(id => !played(passed, id)), 'easy'];
  return WAYS.ahead && level === 'normal' && missing(passed, song)[0] || [song, ORDER[ORDER.indexOf(level) - 1]];
}
// The level to show when a song is chosen: the wanted one if it is open, or else the hardest open one below it, or the easiest open one. null: the whole song is locked.
export const levelFor = (passed, song, want) => { const open = ORDER.filter(l => isOpen(passed, song, l)); return open.includes(want) ? want : open.filter(l => ORDER.indexOf(l) < ORDER.indexOf(want)).at(-1) ?? open[0] ?? null; };
// The region whose last song was played for the first time between two lists, or null.
export const newlyDone = (before, after) => REGIONS.find(r => regionDone(after, r) && !regionDone(before, r)) ?? null;
// The five petals: the song played so that the tune comes through, 85% in bloom, its own technique done by the player, its scale tuned by ear, and played from the string numbers alone.
export const PETALS = ['end', 'bloom', 'skill', 'ear', 'read'], THROUGH = .5, FULL = .85, MOSTLY = .8;
// The technique a song is there for, among those the player does in this version of it: the rarest one it has. pair: two strings at once. A song without any asks for a run instead: half of its blossoms in a row.
const pairs = c => c.blossoms.filter((b, i) => c.blossoms[i + 1]?.t === b.t).map((b, i, all) => [b, c.blossoms[c.blossoms.indexOf(b) + 1]]);
export const skillOf = c => ['roll', 'rub', 'bell', 'long'].find(k => c.blossoms.some(b => b[k])) ?? (pairs(c).length ? 'pair' : 'run');
const got = b => b.state === 'perfect' || b.state === 'good', did = (g, k) => ({ roll: () => [g.rolled, g.toRoll], rub: () => [g.rubbed, g.toRub], bell: () => [g.rung, g.toRing], long: () => [g.kept, g.toHold], pair: () => { const P = pairs(g.c); return [P.filter(([a, b]) => got(a) && got(b)).length, P.length]; }, run: () => [g.longest >= Math.ceil(g.total / 2) ? 1 : 0, 1] })[k]();
// The petals one finished game earns. read: it was played from the numbers. ear: the scale of the song has been tuned by ear.
// A try under half in bloom fails. The song still plays to its end, and then nothing of it counts: no petal, no best score, no stop on the path, and "Next" is not offered.
export const through = bloom => bloom >= THROUGH;
// How many different songs have been passed, on any level. The left hand becomes the player's after three.
export const songsPassed = passed => new Set(passed.map(x => x.split(' ')[0]).filter(id => !id.startsWith('school-'))).size;      // the pieces of the koto school (school.js) stand beside the paths and open nothing on them
export function earned(g, { read = false, ear = false, lax = false } = {}) {      // lax: debug mode, where a try under half passes too
  if (!through(g.bloom) && !lax) return ear ? ['ear'] : [];
  const k = read ? null : skillOf(g.c), [n, all] = k ? did(g, k) : [0, 0], out = []; if (g.bloom >= THROUGH || lax) out.push(read ? 'read' : 'end'); if (g.bloom >= FULL) out.push('bloom'); if (k && all && n >= Math.ceil(all * MOSTLY)) out.push('skill'); if (ear) out.push('ear'); return out;
}
// Kept as one letter for each petal a song has, like { sakura: 'eb', usagi: 'e' }: e end, b bloom, s skill, a ear, r read.
const LETTER = { end: 'e', bloom: 'b', skill: 's', ear: 'a', read: 'r' };
export const has = (kept, song, petal) => (kept[song] ?? '').includes(LETTER[petal]);
export const add = (kept, song, petals) => { const now = PETALS.filter(p => has(kept, song, p) || petals.includes(p)).map(p => LETTER[p]).join(''); return { kept: { ...kept, [song]: now }, fresh: PETALS.filter(p => petals.includes(p) && !has(kept, song, p)) }; };
export const count = (kept, song) => PETALS.filter(p => has(kept, song, p)).length, total = (kept, songs) => songs.reduce((a, id) => a + count(kept, id), 0);
// The store: petals that were earned can be spent, and only those; nothing costs money. What a player buys stays theirs, and no song loses its petals: they are only counted as spent.
// kept: a text like 'tuner:10', each thing with the price that was paid, so that a new price never changes an old purse.
// tuner: the koto tunes itself before a song. A new scale is still tuned by hand once. The others are skins for "Your koto" (skins.js): kind and name. Everything together costs less than all songs can give, so nobody has to master every song to own it all.
export const GOODS = { tuner: { price: 10 }, ...Object.fromEntries(Object.entries({ 'wood-red': 4, 'wood-indigo': 4, 'wood-gold': 6, 'wood-musashino': 6, 'art-fuji': 4, 'art-wisteria': 4, 'art-cranes': 4, 'art-koi': 4, 'ji-black': 3, 'ji-red': 3, 'ji-gold': 4, 'cord-gold': 3, 'cord-rose': 2, 'cord-sky': 2 }).map(([id, price]) => [id, { price, skin: id.split('-') }])) };
// May this skin be worn? The ones without a price are free.
export const mayWear = (own, kind, name) => !GOODS[`${kind}-${name}`] || `${kind}-${name}` in own;
export const bought = kept => Object.fromEntries(String(kept ?? '').split(',').map(x => x.split(':')).filter(([k, p]) => (GOODS[k] || k === 'string' /* snap.js */) && /^\d+$/.test(p ?? '')).map(([k, p]) => [k, +p]));
export const purse = (earned, own) => Math.max(0, earned - Object.values(own).reduce((a, p) => a + p, 0));
// Returns the new text to keep, or null if it is theirs already or the petals are not enough.
export const buy = (kept, id, earned) => { const own = bought(kept); return !GOODS[id] || id in own || purse(earned, own) < GOODS[id].price ? null : Object.entries({ ...own, [id]: GOODS[id].price }).map(([k, p]) => `${k}:${p}`).join(','); };
// The result of a song shows up to three skins, as soon as the purse has four petals and then after every six more that were earned. Each is of another kind, can be paid at once and is not theirs yet. last: the petals earned when skins were shown last, or null.
export const SHOW = { from: 4, every: 6, most: 3 };
export function looksFor(earned, own, last = null) {
  const left = purse(earned, own); if (left < SHOW.from || last !== null && earned - last < SHOW.every) return []; const round = Math.floor(earned / SHOW.every), kinds = ['cord', 'ji', 'art', 'wood'];
  return kinds.map((_, i) => Object.keys(GOODS).filter(id => GOODS[id].skin?.[0] === kinds[(i + round) % kinds.length] && !(id in own) && GOODS[id].price <= left)).filter(l => l.length).slice(0, SHOW.most).map(l => l[round % l.length]);
}
// A stop of the path is passed when the song was played through on its level or a harder one. passed: a list like ['sakura easy', 'usagi normal'].
export const pass = (passed, song, level) => [...new Set([...passed, ...ORDER.slice(0, ORDER.indexOf(level) + 1).map(l => `${song} ${l}`)])];
// The next stop of Round 1, or null when there is none. Ahead: first what is new, so the songs on Normal, then the versions that practise a technique. Easy comes last there, for a song that would otherwise keep the map closed.
export function roundNext(passed, song = '', level = '') {
  const easy = ROUND.songs.filter(id => !played(passed, id)).map(id => [id, 'easy']), all = WAYS.ahead && played(passed, ROUND.songs[0]) ? [...ROUND.songs.map(id => [id, 'normal']), ...Object.values(PRACTICE), ...easy] : easy;
  const n = all.find(([id, l]) => !passed.includes(`${id} ${l}`) && isOpen(passed, id, l) && !(id === song && l === level) && !(WAYS.ahead && l === 'normal' && missing(passed, id).length)); return n ? { song: n[0], level: n[1] } : null;
}
// The next stop of Round 2. Whoever is ahead goes to the harder versions first.
export function nightNext(passed, song = '', level = '') { const free = S2.filter(s => !was(passed, s) && isOpen(passed, ...s) && !(s[0] === song && s[1] === level)), n = WAYS.ahead && free.find(s => s[1] !== 'easy') || free[0]; return n ? { song: n[0], level: n[1] } : null; }
// The next stop that is still open, other than the song just played: along the rounds, then on the map. With the map open, whoever walks Round 2 from its start stays in it. Full is always optional. Stop after Normal.
export const nextStop = (passed, song = '', level = '') => {
  const at = stopOf(song, level), n = !mapOpen(passed) ? roundNext(passed, song, level) ?? (roundDone(passed) ? nightNext(passed, song, level) : null) : at >= 0 && S2.slice(0, at + 1).every(s => was(passed, s)) ? nightNext(passed, song, level) : null; if (n) return n;
  const home = regionOf(song), start = REGIONS[0], out = home === start && mapOpen(passed) && !REGIONS.some(r => r !== start && playedIn(passed, r)), others = REGIONS.filter(r => r !== home), rows = out ? [...others, home] : [home, ...others], free = (r, l) => r.songs.find(id => !passed.includes(`${id} ${l}`) && isOpen(passed, id, l) && !(id === song && l === level));      /* out: the map has just opened, so "Next" leads out into it */
  for (const [r, l] of rows.flatMap(r => [[r, 'easy'], [r, 'normal']])) { const id = free(r, l); if (id) return { song: id, level: l }; } return null;
};

// A retry is still the next step. Do not exclude the song selected in the library.
export function homeStop(passed) {
  const next = nextStop(passed);
  const { song, level } = next ?? { song: ROUND.songs[0], level: 'easy' };
  // With early access to harder levels, a practice piece can be outside the round.
  const round = roundDone(passed) ? ROUND2 : ROUND;
  const inLine = round.stops ? stopOf(song, level) >= 0 : round.songs.includes(song);
  const path = !mapOpen(passed) && inLine ? round : regionOf(song);
  const items = path.stops ?? path.songs.map(id => [id, path === ROUND ? undefined : level]);
  const steps = items.map(([id, difficulty]) => ({
    id, difficulty,
    done: difficulty ? was(passed, [id, difficulty]) : played(passed, id),
    current: !!next && id === song && (!difficulty || difficulty === level),
  }));
  return { song, level, path: path.id, steps };
}

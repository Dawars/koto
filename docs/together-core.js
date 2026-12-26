// "Together": several people play one song, each on a phone, and a big screen shows all of them (together.html). What the big screen (together.js, with the room in together-room.js) and the phones (together-phone.js) have to agree on is here: who plays what, whose note it is, and one song clock. No drawing, no sound, no network, so node can test it.
import { SONGS, CREW, LEVELS, FLOORS, chart, opening, freeScales, mostOf } from './game-core.js'; import { feel } from './feel.js'; import { phrases } from './expression.js'; import { shade } from './dynamics.js';
// SPEAKS: which version of the messages between phone and big screen this is. One more whenever an older page would misunderstand something: a phone page from before free style would play a song in it (2), one from before `evened` would count other points (3), one from before the points for playing at the same moment would show fewer (4), and one from before playing alone would take somebody else's piece for the open room (5), and one from before the sound check went would wait for its result (9), and a big screen from before the plucks said where along the string they were would drop them (10), and a phone from before the show pieces and London would not know them (11), nor one from before the four songs of originals.js (12), and one from before the show pieces were written anew for two equal kotos would play other notes than the big screen (13), and one from before notes said where along the string they are plucked would tell the big screen another strength (14), and one from before the third version of the show pieces would have other strings than the big screen (15), and one from before the Hungarian songs would not know them (16), and one from before quick notes became taps again would count other blossoms (17).
export const SPEAKS = 18;
// The koto somebody has made under "Your koto": { wood, art, ji, cord }, names from skins.js. A picture of their own comes apart from it, in pieces of PIECE characters, all together at most PICTURE.
export const PIECE = 7000, PICTURE = 400000, skinOf = s => { const k = ['wood', 'art', 'ji', 'cord']; return s && typeof s === 'object' && k.every(k => typeof s[k] === 'string' && /^[a-z]{1,16}$/.test(s[k])) ? Object.fromEntries(k.map(k => [k, s[k]])) : null; };
export const isPicture = s => typeof s === 'string' && s.length <= PICTURE && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(s);
export const MOST = 10, NAME = 16, CODE = 6, LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ', LEAD = 6500, GRACE = 2, TAIL = 1.4, SILENT = 2500, MODES = ['together', 'duel', 'free'], SCALES = Object.keys(freeScales()), VOICES = ['both', 'screen', 'phones'], SETTINGS = ['hall', 'matsuri', 'garden', 'sakura', 'moon', 'castle', 'firefly', 'edo', 'alps', 'kyoto', 'snow', 'coral', 'ship', 'autumn', 'rain', 'stars', 'winter', 'newyear', 'dolls', 'carp', 'fireworks', 'playground', 'spirits', 'ryugu', 'kaguya', 'graves', 'wiesn', 'budapest', 'london'], BY_SONG = 'song', LAG = 800;      // SETTINGS: the concert hall, the festival and the garden, then the backgrounds of "Your koto" (looks.js). BY_SONG: the background that belongs to the song. VOICES: who sounds; the first is the usual one. 'both': every phone plays its whole part, the taps and the notes the koto keeps, and the big screen what nobody plays: a second koto, the band, the part of a player who is gone. 'screen': the big screen plays everything. 'phones': the big screen is silent, and one phone plays the accompaniment (leadOf). LAG: ms, the most the sound of the big screen can be moved
// How large the stage is: what the page has laid out (box), not innerWidth and innerHeight. An iPhone that is turned says its new width there and for a moment still the old height, and tells nobody when the height follows: the camera was then set up for a picture that is not there. changed() comes once the size has been the same for `wait` ms.
export function sizeOf({ box, changed, wait = 150, page = globalThis, observe = f => new ResizeObserver(f).observe(box) }) {
  let due = 0; const Z = { w: 0, h: 0, read() { const { w, h } = Z; Z.w = box.clientWidth || page.innerWidth; Z.h = box.clientHeight || page.innerHeight; return w !== Z.w || h !== Z.h; } }, soon = () => { Z.read(); clearTimeout(due); due = setTimeout(() => { Z.read(); changed(); }, wait); }; Z.read(); observe(() => { if (Z.read()) soon(); }); page.addEventListener('resize', soon); return Z;
}
// From where the big screen sees a song: from the players' side, or from the audience, as the open room always is.
export const SIDES = ['stage', 'front'];
// MOST: players in a room. LETTERS: no I and no O, which look like 1 and 0. LEAD: ms from "Start" to the song. GRACE: seconds a player who comes back has before the first blossom is theirs again. TAIL: seconds from the end of a song to its result (as in play.js). SILENT: ms without a word from a phone until the koto takes its part.
// Six letters are 191 million codes: phones from anywhere can ask for a room, so nobody should find one by trying.
const chance = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
export const room = (random = chance) => Array.from({ length: CODE }, () => LETTERS[Math.floor(random() * LETTERS.length)]).join('');
export const isRoom = s => typeof s === 'string' && s.length === CODE && [...s].every(c => LETTERS.includes(c));
// A name is plain text of one line. What cannot be seen, or turns the writing direction, goes.
export const nameOf = s => [...String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').replace(/\p{C}/gu, '').trim()].slice(0, NAME).join('').trim();

// ---- the parts ----
// A duet has two parts already: koto 1 and koto 2, each with its own tuning. Any other song is shared phrase by phrase: one koto plays the tune of a phrase and the other the notes below it, and with the next phrase they change places. So both have the tune half of the time.
// Both parts come from one song whose notes have their final times (expression.js, feel.js), so they keep one common map of time.
export const songOf = id => SONGS.find(p => p.id === id) ?? CREW.find(p => p.id === id);
const timed = p => p.played || p.notes.some(n => n.at != null) ? p.notes : (() => { const notes = p.notes.map(n => ({ ...n })); feel([notes], { id: p.id, quarter: p.quarter ?? .9, pitch: n => p.tuning.strings[n.s], floors: FLOORS }); return notes; })();
const written = n => n.was ?? n.at ?? n.t;
// Where the kotos change places: with each phrase, and also at the longest wait inside a phrase that lasts more than ALONE seconds and has no notes below its tune, or the other player would sit there for too long.
const ALONE = 6;
function turns(p, notes) {
  const at = n => n.at ?? n.t; return (p.phrases ?? phrases(p)).flatMap(q => { const cut = (a, b) => { const on = notes.filter(n => at(n) >= a - .02 && at(n) < b - .02), T = on.map(at); if (b - a <= ALONE || on.some(n => n.low)) return [a]; let k = -1; for (let i = 1; i < T.length; i++) if (T[i] - a > .3 * (b - a) && T[i] - a < .7 * (b - a) && (k < 0 || T[i] - T[i - 1] > T[k] - T[k - 1] + .02)) k = i; return k < 0 ? [a] : [...cut(a, T[k]), ...cut(T[k], b)]; }; return cut(q.a, q.b); });
}
// Koto 2 of a piece for two equal kotos (both, in duets.js) has levels of its own. Koto 2 of any other duet was written as an accompaniment that nobody plays, without levels. On Easy the player has only its notes on the beat, and none closer than EASY seconds to the last one; the koto plays the others.
export const EASY = .8;
function easier(p) {
  if (p.both) return p.second.notes.map(n => ({ ...n })); const starts = p.starts ?? [], notes = p.second.notes.map(n => ({ ...n })); let last = -9, chord = -9;
  for (const n of [...notes].sort((a, b) => written(a) - written(b))) {
    const t = written(n), S = starts.findLast(s => (s.written ?? s.t) <= t + .07), far = S ? (t - (S.written ?? S.t)) / S.beat : 0, at = S?.bar ? far - S.bar * Math.floor(far / S.bar + 1e-3) : far /* from the start of the bar: seven eighths are no whole number of beats */, on = Math.abs(at - Math.round(at)) < .05;
    if (Math.abs(t - chord) < .03) continue; if (on && t - last >= EASY - .01) { last = chord = t; continue; } if (!n.tech || n.tech === 'plain') n.koto = 'easy';
  } return notes;
}
// part: 0 or 1; null: the whole song for one koto, as in a duel.
const made = new Map();
export function partOf(id, part = null) {
  const key = `${id} ${part}`; if (made.has(key)) return made.get(key); const p = songOf(id); if (!p) return null; let q;
  if (part === null) q = { ...p, alone: undefined, second: undefined, notes: timed(p) };
  else if (p.second) q = part ? { ...p, alone: undefined, second: undefined, rub: false, tuning: p.second.tuning, notes: easier(p) } : { ...p, alone: undefined, second: undefined };
  else { const all = timed(p), T = turns(p, all), of = n => Math.max(0, T.findLastIndex(a => a <= (n.at ?? n.t) + .02)); q = { ...p, notes: all.filter(n => (of(n) + part) % 2 ? n.low : !n.low).map(n => ({ ...n, low: undefined })) }; }
  made.set(key, q); return q;
}
export const parts = (id, mode) => mode === 'together' ? [0, 1] : [null];
// The blossoms of one player. Everybody in the room follows one speed, that of the easiest level among them, so nobody has less time than their level gives.
// Every blossom has its number (n), by which phones and screen speak of it. The player's left hand pushes on every level, and from Normal on pulls and plays harmonics, as in the game for somebody who knows them; with one hand the chart leaves them to the koto.
export const speedOf = levels => Math.min(...levels.map(l => LEVELS[l].speed));
export function chartOf(id, part, { level = 'easy', one = false }, speed) {
  const c = chart(partOf(id, part), level, one, undefined, undefined, undefined, true); if (speed) c.speed = speed; shade(c); c.blossoms.forEach((b, n) => { b.n = n; }); return c;
}
// Together everybody can earn the same: a perfect performance is worth BEST points, whichever part and level it is. An easy blossom is worth more, as there are fewer of them. In a duel all play the same notes, so the points stay those of the game.
export const BEST = 100000, evened = c => { const most = mostOf(c); if (most) c.worth = BEST / most; return c; };
// ---- at the same moment ---- Players who catch a note within SAME ms of each other have played at the same moment. That brings extra points, the same for everybody on the stage, so it never favours a part and never decides a duel.
// Together all such moments of a song share GIFT points, but none brings more than DEAR; in a duel each brings FLAT. A third player who joins in belongs to the moment and brings nothing more.
export const SAME = 50, GIFT = 20000, DEAR = 500, FLAT = 50;
// hit: player id has caught note n at the time `at` (ms). Returns null, or the moment it belongs to, whose `who` lists [id, n] of everybody in it; `who.length` is 2 when it has just come about. The times may arrive a little out of order.
export function createSame() {
  let all = []; return { hit(id, n, at) {
    const c = { id, n, at, m: null }, far = q => Math.abs(q.at - at), with_ = all.filter(q => q.id !== id && far(q) <= SAME && (!q.m || Math.abs(q.m.at - at) <= SAME && q.m.who.every(([w]) => w !== id))).sort((a, b) => far(a) - far(b))[0]; all.push(c); if (all.length > 600) all = all.slice(-300); if (!with_) return null;
    if (!with_.m) with_.m = { at: with_.at, who: [[with_.id, with_.n]] }; c.m = with_.m; c.m.who.push([id, n]); return c.m;
  } };
}
// What one moment brings. charts: those of the players, whose own notes tell how many moments there can be.
export function worthOf(charts, mode) {
  const S = createSame(); let n = 0; for (const [b, i, c] of charts.flatMap((c, i) => c.blossoms.map(b => [b, i, c])).sort((a, b) => a[0].t - b[0].t)) if (S.hit(i, b.n, b.t / c.speed * 1000)?.who.length === 2) n++;
  return { most: n, worth: !n || mode === 'free' ? 0 : mode === 'duel' ? FLAT : Math.min(DEAR, Math.round(GIFT / n)) };
}
// ---- one player alone ---- (together-solo.js) What the big screen shows of them. Their blossoms come as text, as the first steps and exercises are made up on the phone; only numbers and short words are let in.
export const KINDS = ['learn', 'song', 'demo', 'tune', 'free', 'done']; const SKIP = new Set(['next', 'on', 'was', 'g', 'm', 'vel', 'nth', 'told', 'off', 'part', 'held', 'state', 'n', 'koto', 'busy']);
export const packChart = c => JSON.stringify({ level: c.level, speed: c.speed, seconds: c.seconds, quarter: c.quarter ?? .9, strings: c.tuning.strings, blossoms: c.blossoms }, (k, v) => SKIP.has(k) ? undefined : typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v).replaceAll('"', "'");      // with ' for ", as " takes two characters inside a message, and the room refuses long ones
export function chartFrom(text) {
  const no = () => { throw new Error('not a chart'); }, within = (v, a, b) => Number.isFinite(v) && v >= a && v <= b, string = v => Number.isInteger(v) && v >= 0 && v <= 12;
  const plain = (v, d = 0) => v === null || typeof v === 'boolean' ? v : typeof v === 'number' ? Math.abs(v) < 1e5 ? v : no() : typeof v === 'string' ? /^[\w-]{0,24}$/.test(v) ? v : no() : d > 10 ? no() : Array.isArray(v) ? v.length > 5000 ? no() : v.map(x => plain(x, d + 1)) : Object.fromEntries(Object.entries(v).map(([k, x]) => /^[a-z]\w{0,15}$/i.test(k) && (k !== 's' || string(x)) ? [k, plain(x, d + 1)] : no()));
  try { const { level, speed, seconds, quarter, strings, blossoms } = plain(JSON.parse(text.replaceAll("'", '"'))); if (!Object.hasOwn(LEVELS, level) || !within(speed, .1, 3) || !within(seconds, 0, 3600) || !within(quarter, .05, 9) || !Array.isArray(strings) || strings.length !== 13 || !strings.every(v => within(v, 20, 110)) || !Array.isArray(blossoms)) return null;
    let last = -99; for (const [n, b] of blossoms.entries()) { if (!b || !within(b.t, last - .001, 3700) || !string(b.lane) || !Array.isArray(b.notes) || !b.notes.length || !b.notes.every(q => q && string(q.s))) return null; last = b.t; b.n = n; b.state = ''; } return { id: '', level, speed, seconds, quarter, tuning: { strings }, blossoms, auto: [] };
  } catch { return null; }
}
// ---- free style ---- No song, no blossoms, no points and no end of its own: everybody plays what they like on a koto of their own, all in one scale. Who comes later plays at once.
export const freeChart = scale => ({ id: '', level: 'easy', speed: 1, quarter: .9, seconds: 0, blossoms: [], auto: [], tuning: { strings: freeScales()[scale] } });
// Choosing a scale plays it: once up all the strings, from the lowest note.
export function runOf(scale) { const strings = freeScales()[scale], up = strings.map((m, s) => [m, s]).sort((a, b) => a[0] - b[0] || a[1] - b[1]), step = .16, notes = up.map(([, s], i) => ({ t: i * step, s, tech: 'plain', vel: .55, curve: [], start: 0, next: i * step + 2.5 })); return { from: 0, voices: [{ part: null, strings, notes }] }; }
// How warm the audience is for one player in free style: it rises with every pluck and falls again in a few seconds. A sweep across the strings is one thing to hear, so plucks closer than GAP ms count once, and hammering brings no more than playing.
export const WARM = { gap: 110, fades: 6000, most: 24, steps: [4, 9, 15] };
export const cooled = (w, ms) => w ? w.v * Math.exp((w.t - ms) / WARM.fades) : 0, warmed = (w, ms) => w && ms - w.t < WARM.gap ? w : { v: Math.min(WARM.most, cooled(w, ms) + 1), t: ms }, stepOf = v => WARM.steps.filter(s => v >= s).length;
// All notes of a part, one by one, as loud as they sound in the song: what the koto plays where nobody does. nth: the number of a note in its part.
const whole = new Map();
export function allNotes(id, part) { const key = `${id} ${part}`; if (!whole.has(key)) { const c = shade(chart(partOf(id, part), 'full', false, true, true, true, false, false)); whole.set(key, { notes: [...c.auto, ...c.blossoms.flatMap(b => b.notes)].filter(n => !n.split).sort((a, b) => a.t - b.t), strings: c.tuning.strings }); } return whole.get(key); }
// The second koto beside somebody who plays the ordinary game alone. Usually it is koto 2 as it is written; in a song whose solo version differs (alone, hungary.js) it is that of this version on this level. null without one.
const beside = new Map(); export function besideOf(id, level) { const p = songOf(id), key = `${id} ${level}`; if (!p?.second) return null; if (!p.alone) return allNotes(id, 1); if (!beside.has(key)) { const q = p.alone(level, true), c = shade(chart({ ...q, second: undefined, sung: undefined, tuning: q.second.tuning, notes: q.second.notes }, 'full', false, true, true, true, false, false)); beside.set(key, { notes: [...c.auto, ...c.blossoms.flatMap(b => b.notes)].filter(n => !n.split).sort((a, b) => a.t - b.t), strings: c.tuning.strings }); } return beside.get(key); }
export const mineOf = c => new Map(c.blossoms.flatMap(b => b.notes.flatMap(n => (n.run ?? [n]).map(q => [q.nth, b]))));
// The notes the koto plays on one part now. hands: [{ chart, away(t) }], the players on it. A note is a player's when the blossom it belongs to is; of a tremolo with two strings the koto keeps the one that the player does not have.
export function kotoPlays(id, part, hands) {
  const { notes } = allNotes(id, part), own = hands.map(h => ({ ...h, mine: mineOf(h.chart) })), rest = new Map(); for (const h of hands) for (const n of h.chart.auto) if (n.split) rest.set(`${n.nth}`, n);
  return notes.flatMap(n => { const b = own.map(h => [h, h.mine.get(n.nth)]).filter(([h, b]) => b && !h.away(b.t)); return !b.length ? [n] : b.some(([, b]) => (b.roll?.strings.length ?? 2) > 1) || !rest.has(`${n.nth}`) ? [] : [rest.get(`${n.nth}`)]; });
}
// The line of a song that everybody knows (opening in game-core.js), on both kotos as the room will hear them: played when the song is chosen. from: where it starts, in song time.
export const voicesOf = (id, mode) => mode === 'free' ? [] : mode === 'duel' ? [null, ...songOf(id).second ? [1] : []] : [0, 1];
export function lineOf(id, mode) { const all = voicesOf(id, mode).map(part => { const { notes, strings } = allNotes(id, part); return { part, strings, ...opening({ id, auto: notes, blossoms: [] }) }; }); return { from: Math.min(...all.map(v => v.from)), voices: all.map(({ part, strings, notes }) => ({ part, strings, notes })) }; }
// ---- who sits where ----
// Together: two kotos. The first two players have one each; from the third on kotos are doubled, as in a koto orchestra (合奏), always the one with fewer players. So everybody plays the whole time. want: the koto a player asked for, given as long as it is not fuller than half of the players, rounded up.
export function seats(players, mode) {
  if (mode !== 'together') return players.map(() => null); const out = new Array(players.length).fill(-1), n = [0, 0], most = Math.ceil(players.length / 2);
  players.forEach((p, i) => { if ((p.want === 0 || p.want === 1) && n[p.want] < most) n[out[i] = p.want]++; }); players.forEach((p, i) => { if (out[i] < 0) n[out[i] = n[1] < n[0] ? 1 : 0]++; }); return out;
}
// ---- who sounds ----
// Whether a player's own phone plays their part in the room. Whoever is elsewhere hears their phone, but the room does not.
export const sounds = (S, p) => S.voice !== 'screen' && !p.away;
// The phone that plays the accompaniment when the big screen is silent: the first that can be heard. there: who is on a part, or on any (koto undefined).
export const there = (S, koto) => S.players.filter(p => p.seated && p.on && !p.away && (koto === undefined || p.koto === koto)), leadOf = S => S.voice === 'phones' ? (there(S).find(p => p.loud !== 'mute') ?? there(S)[0])?.id ?? null : null;
// What the big screen has to sound on one part, so that nothing is heard twice. hands: [{ chart, away(t), own }], own: their phone plays the whole part. Where nobody's phone does, it is what kotoPlays says.
export function screenPlays(id, part, hands) { const own = hands.filter(h => h.own); return kotoPlays(id, part, hands.filter(h => !h.own)).filter(n => !own.some(h => !h.away(n.t))); }
// Whether the big screen plays the koto's own notes along with the phones, softly: when they share the sound and it would have nothing else to play. heard: for each part what screenPlays has given.
export const playsAlong = (S, song, heard) => S.voice === 'both' && !song.band?.length && heard.every(h => !h.length);
// ---- whose blossom is it? ----
// gone: spans of song time in which a player was away, [from, to]; to is null while they are. The koto has the blossoms in them.
export const awayAt = (gone, t) => gone.some(([a, z]) => t >= a && (z === null || t < z));
// Takes the koto's blossoms out of a player's game, so that they count neither for nor against. What was caught before the connection broke stays.
// A time away that has not ended yet takes nothing: nobody knows how much it will be.
export function giveUp(game, spans) {
  const gone = spans.filter(([, z]) => z !== null);
  const all = game.c.blossoms, was = all.length; for (let i = all.length - 1; i >= 0; i--) if (!all[i].state && awayAt(gone, all[i].t)) { all.splice(i, 1); if (i < game.next) game.next--; game.where = game.where.map(w => w > i ? w - 1 : w); } if (all.length !== was) game.sum = null; return was - all.length;
}
// ---- what happened to a blossom, as five numbers ---- [n, state (0 none, 1 perfect, 2 good, 3 missed), off (steps of game-core.js), part of its tail, held and in the hand (1: held to the end, 2: in the hand now)]
const STATE = ['', 'perfect', 'good', 'missed'];
export const markOf = (b, holding = false) => [b.n, STATE.indexOf(b.state || ''), b.off ?? 0, b.part ?? 0, (b.held ? 1 : 0) + (holding ? 2 : 0)];
export const isMark = m => Array.isArray(m) && m.length === 5 && m.every(Number.isInteger) && m[0] >= 0 && m[0] < 5000 && m[1] >= 0 && m[1] <= 3 && Math.abs(m[2]) <= 99 && m[3] >= 0 && m[3] <= 9 && m[4] >= 0 && m[4] <= 3;
// Puts a mark into a game: for the big screen, and for a phone that starts again in the middle. Returns the blossom and what is new about it, or null.
export function mark(game, [n, state, off, part, how], find = game.byN ??= new Map(game.c.blossoms.map(b => [b.n, b]))) {
  const b = find.get(n), want = STATE[state]; if (!b) return null; const news = { b, state: '', held: false, more: 0 };
  if (want && b.state !== want) { if (b.state) game[b.state]--; if (b.bell && want !== 'missed' && (!b.state || b.state === 'missed')) game.rung++; b.state = want; if (want !== 'missed') b.off = off; game[want]++; news.state = want; } if (part > (b.part ?? 0)) { news.more = part; b.part = part; }
  if (how & 1 && !b.held) { news.held = true; b.held = true; game[b.rub ? 'rubbed' : b.roll ? 'rolled' : b.slide ? 'slid' : b.long ? 'kept' : 'pushed']++; } news.holding = !!(how & 2); game.sum = null; return news;
}
// ---- the clock ----
// The big screen's clock is the one of the room. A device asks for the time again and again: the answer s was written about half way between asking (c) and hearing (r). The quicker the round trip, the surer that is, so the quickest of the last KEEP ms counts. Its error is at most half that trip.
// A better answer moves the clock by a few ms a second, never with a jump that eyes or ears could notice, unless it was far off.
export const KEEP = 40000, SLEW = .02, FAR = 150;
// The volume from the settings of the game (settings.js), which keep it in percent, as text: 0 to 1; all of it where nobody has chosen. The sound multiplies by it, so a number that is taken as it stands makes everything a hundred times too strong.
export const volumeOf = v => { const n = parseFloat(v); return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) / 100 : 1; };
// Pictures a second on the big screen, at most: about 60, or what ?fps= in its address says (30 to 240). Fewer than 30 are not offered: the stage would take that for a slow computer and draw fewer dots (createPace, together-world.js).
// gapOf: ms that have to be over since the last picture. A screen shows a whole share of its own rate. Without ?fps= the rule is that of the phones (play.js): one with 75 or 90 keeps all of its pictures, one with 120 every other.
export const fpsOf = v => { const n = parseFloat(v); return Number.isFinite(n) ? Math.min(240, Math.max(30, n)) : null; }, gapOf = v => fpsOf(v) ? 760 / fpsOf(v) : 10;
// Whether an answer of the big screen is overdue. A phone asks once a second and is answered within a few hundredths; the oldest question without an answer says how long it has been waiting. SLOW: ms from which it shows that (a spinning circle).
export const SLOW = 800;
export function createWaiting() { const open = []; return { asked(t) { open.push(t); }, heard(t) { while (open.length && open[0] <= t) open.shift(); }, since: now => open.length ? now - open[0] : 0 }; }
export function createClock(now = () => performance.now()) {
  let all = [], off = null, at = 0; const best = () => all.reduce((a, b) => b.trip < a.trip ? b : a);
  const settle = t => { if (off === null || !all.length) return; const want = best().off, d = want - off, step = SLEW * Math.max(0, t - at); off = Math.abs(d) > FAR ? want : off + Math.max(-step, Math.min(step, d)); at = t; };
  return {
    heard(c, s, r = now()) { if (!(r >= c) || !Number.isFinite(s)) return; settle(r); all = all.filter(q => r - q.at < KEEP); all.push({ off: s - (c + r) / 2, trip: r - c, at: r }); if (off === null || all.length < 6) { off = best().off; at = r; } },
    get ready() { return all.length > 2; }, get trip() { return all.length ? best().trip : null; },
    room(t = now()) { settle(t); return t + (off ?? 0); }, here: s => s - (off ?? 0),      // room: what the room's clock shows now. here: when on this device's clock the room's clock shows s
  };
}
// ---- the bridges of somebody who tunes, on the big screen ---- The phone tells where they stand up to forty times a second, unevenly, as the Wi-Fi lets it. Shown as they come they would jerk, and their pitch with them.
// So the big screen runs a little behind and goes through every place in between. BEHIND: ms it is behind at least; more when the news took longer to come (late: how old the place before was when the next one came in, so there is always one to go to). If the news comes too late even for that, the bridge has waited at its last place and goes on from there. A bridge that stood still and moves again starts HOP ms before the news, not at the time it was last heard of.
export const BEHIND = 60, HOP = 45;
export function createBridges(n = 13) {
  const all = Array.from({ length: n }, () => []); let late = 0, shown = -1e12;
  return {
    clear() { for (const q of all) q.length = 0; late = 0; },
    // L: how much of string s sounds, at the time a; ms: now. Both on the clock of the room.
    put(s, L, a, ms) { const q = all[s], z = q.at(-1); if (!(Math.abs(ms - a) < 2000)) a = ms; if (!z) { q.push({ a: a - 1, L }, { a, L }); return; } a = Math.max(a, z.a + 1); const rest = a - z.a > 3 * HOP, from = rest ? a - HOP : z.a; late = Math.min(400, Math.max(ms - from, late * .99)); shown = Math.min(shown, from); if (rest) q.push({ a: a - HOP, L: z.L }); q.push({ a, L }); if (q.length > 80) q.splice(0, q.length - 80); },
    // Where all of them are at ms; null for one that nobody has told about. busy: some are still on their way.
    at(ms) {
      const t = shown = Math.max(shown, ms - Math.max(BEHIND, late)); let busy = false; const L = all.map(q => { if (!q.length) return null; while (q.length > 1 && q[1].a <= t) q.shift(); const [x, y] = q; if (!y || t <= x.a) { if (y) busy = true; return x.L; } busy = true; return x.L + (y.L - x.L) * (t - x.a) / (y.a - x.a); }); return { L, busy };
    },
  };
}
// Song time in seconds at the room's time s (ms). t0: when the song starts.
export const songTime = (s, t0, speed) => (s - t0) / 1000 * speed;
// ---- the result ----
// Together there is one number: how much of all blossoms was caught, whoever had them. In a duel the points say who won; equal points share a place.
export function result(players, mode) {
  const on = players.filter(p => p.all > 0), caught = on.reduce((a, p) => a + p.caught, 0), all = on.reduce((a, p) => a + p.all + p.extra, 0), bloom = all ? caught / all : 0, points = on.reduce((a, p) => a + p.points, 0);
  const list = mode === 'duel' ? [...on].sort((a, b) => b.points - a.points) : on; return { bloom, points, list: list.map(p => ({ ...p, place: mode === 'duel' ? 1 + on.filter(q => q.points > p.points).length : 0 })) };
}
// Which part of the big screen, counted from the left, cheers for each koto: xs says how far right each one lies. So the people, lanterns and fireworks are on the side of their koto also in two rows, and from the audience's side, where the kotos change sides.
export const slotsOf = xs => { const order = xs.map((_, i) => i).sort((a, b) => xs[a] - xs[b]); return xs.map((_, i) => order.indexOf(i)); };

// A whole performance in a link: "Can you beat me?" The friend's game reads it, plays against it, and can send an answer back. No server, no account: everything stands after the # of the address, the part a browser never sends anywhere.
// What a link holds, in letters of ABC (64 different ones, so each letter carries 6 bits):
//   format 1 (1: every long press was done or not, 2: some were held for a part) | song 1 | level and flags 1 (played with fingers, with one hand, with the left hand pushing) | fingerprint of the blossoms 3 | points 4 | in bloom 2 | tries 1 | rounds 2
//   blossoms 2 + one letter each (missed, or how early or late in steps of 8 ms) | long presses: format 1, done or not, 6 blossoms a letter; format 2, held for 0 to 5 fifths, 2 blossoms a letter | wrong taps 2 + 3 each (before which blossom, which string) | name 1 + its bytes, three in four letters
// Sakura on Easy needs 75 letters, the longest song about 290; a name adds up to 49.
import { Game, tally, MOST, PARTS, canHold } from './game-core.js';
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', WHOLE = 1, SHARED = 2, WRONG = 60, NAME = 12;      // WRONG: so many wrong taps are written down one by one; more are only counted
// The songs, in an order that never changes: a new song goes to the end.
export const IDS = ['sakura', 'usagi', 'kagome', 'edo', 'toryanse', 'zuizui', 'furusato', 'hotaru', 'mushi', 'tetsudo', 'soran', 'kojo', 'sakura-long', 'ode'], LEVEL = ['easy', 'normal', 'full'];
const put = (n, letters) => { let s = ''; for (let i = letters - 1; i >= 0; i--) s += ABC[Math.floor(n / 64 ** i) % 64]; return s; }, reader = text => { let i = 0; return { get(letters) { let n = 0; for (let k = 0; k < letters; k++) { const v = ABC.indexOf(text[i++]); if (v < 0) throw new Error('bad link'); n = n * 64 + v; } return n; }, get left() { return text.length - i; } }; };
// Three letters that change when the blossoms of a song change: then an old link no longer fits, and only the points are compared.
export const fingerprint = c => { let h = 2166136261; for (const b of c.blossoms) { h = Math.imul(h ^ (Math.round(b.t * 100) * 16 + b.lane + (b.long ? 4096 : 0) + (b.push || b.bent === 'push' ? 8192 : 0) + (b.pull || b.bent === 'pull' ? 16384 : 0) + (b.slide ? 32768 : 0) + (b.roll?.strings.length > 1 ? 65536 : 0)), 16777619) >>> 0; } return put(h % 64 ** 3, 3); };
const clean = name => [...String(name ?? '').replace(/[\u0000-\u001f<>]/g, '').trim()].slice(0, NAME).join('');      // a name is shown as plain text, at most 12 letters
// bytes as letters, three bytes in four
const letters = bytes => { let s = '', bits = 0, n = 0; for (const b of bytes) { bits = bits << 8 | b; n += 8; while (n >= 6) { n -= 6; s += ABC[bits >> n & 63]; } } return n ? s + ABC[bits << 6 - n & 63] : s; }, bytesOf = (q, count) => { const out = new Uint8Array(count); let bits = 0, n = 0; for (let i = 0; i < count; i++) { while (n < 8) { bits = (bits & 1023) << 6 | q.get(1); n += 6; } n -= 8; out[i] = bits >> n & 255; } return out; };
// What a finished game gives to a link. touch: played with fingers. tries: how often the song was started for it. rounds: [mine, theirs], games won so far in this exchange.
export const record = (g, { song, touch = false, one = false, tries = 1, rounds = [0, 0], name = '' } = {}) => ({ song, level: g.c.level, touch, one, left: !!g.c.left, print: fingerprint(g.c), points: g.points, bloom: Math.round(g.bloom * 100), tries: Math.min(63, tries), rounds: rounds.map(n => Math.min(63, n)),
  hits: g.c.blossoms.map(b => b.state === 'perfect' || b.state === 'good' ? b.off : null), held: g.c.blossoms.filter(canHold).map(b => b.part ?? 0), wrong: g.where.slice(0, WRONG).map((at, i) => [at, g.lanes?.[i] ?? 0]), wrongs: g.strays, name: clean(name) });
export function pack(r) {
  const flags = LEVEL.indexOf(r.level) + (r.touch ? 4 : 0) + (r.one ? 8 : 0) + (r.left ? 16 : 0), name = new TextEncoder().encode(r.name ?? ''); const shared = r.held.some(n => n > 0 && n < PARTS); let s = put(shared ? SHARED : WHOLE, 1) + put(IDS.indexOf(r.song), 1) + put(flags, 1) + r.print + put(Math.min(r.points, 64 ** 4 - 1), 4) + put(r.bloom, 2) + put(r.tries, 1) + put(r.rounds[0], 1) + put(r.rounds[1], 1) + put(r.hits.length, 2);
  for (const h of r.hits) s += ABC[h === null ? 0 : h + MOST + 1]; if (shared) for (let i = 0; i < r.held.length; i += 2) s += ABC[r.held[i] + 8 * (r.held[i + 1] ?? 0)]; else for (let i = 0; i < r.held.length; i += 6) s += ABC[r.held.slice(i, i + 6).reduce((a, on, k) => a + (on ? 1 << k : 0), 0)];
  s += put(Math.min(r.wrongs, 4095), 2) + put(r.wrong.length, 1); for (const [at, lane] of r.wrong) s += put(at, 2) + put(lane, 1); return s + put(name.length, 1) + letters(name);
}
// Reads a link back. holds: how many blossoms of the song have a long press (the list of those does not say it itself). Returns null for anything that is not a link of ours.
export function unpack(text, holds = null) {
  try {
    const q = reader(text); const format = q.get(1); if (format !== WHOLE && format !== SHARED) return null; const song = IDS[q.get(1)], flags = q.get(1), print = text.slice(3, 6); q.get(3); const points = q.get(4), bloom = q.get(2), tries = q.get(1), rounds = [q.get(1), q.get(1)], n = q.get(2), hits = [];
    for (let i = 0; i < n; i++) { const v = q.get(1); hits.push(v ? v - MOST - 1 : null); } const r = { format, song, level: LEVEL[flags & 3], touch: !!(flags & 4), one: !!(flags & 8), left: !!(flags & 16), print, points, bloom, tries, rounds, hits, rest: text.slice(text.length - q.left) }; if (!song || !r.level || bloom > 100 || hits.some(h => h !== null && Math.abs(h) > MOST)) return null;
    return holds === null ? r : finish(r, holds);
  } catch { return null; }
}
function finish(r, holds) {
  try { const q = reader(r.rest), held = []; if (r.format === SHARED) for (let i = 0; i < holds; i += 2) { const v = q.get(1); held.push(v & 7); if (i + 1 < holds) held.push(v >> 3); } else for (let i = 0; i < holds; i += 6) { const v = q.get(1); for (let k = 0; k < 6 && i + k < holds; k++) held.push(v >> k & 1 ? PARTS : 0); } const wrongs = q.get(2), wrong = Array.from({ length: q.get(1) }, () => [q.get(2), q.get(1)]), bytes = bytesOf(q, q.get(1)); if (q.left || held.some(n => n > PARTS)) return null;
    const { rest, ...all } = r; return { ...all, held, wrongs, wrong, name: clean(new TextDecoder().decode(bytes)) }; } catch { return null; }
}
// The friend's performance on this device's own copy of the song. fits: the blossoms are the same, so every catch can be shown and the points are counted again here. If not, only the numbers of the link count.
export function rival(text, chartOf) {
  const head = unpack(text); if (!head) return null; const c = chartOf(head), g = new Game(c), r = finish(head, c.blossoms.filter(canHold).length), fits = !!r && head.print === fingerprint(c) && head.hits.length === c.blossoms.length; if (!fits) return { ...head, name: r?.name ?? '', fits: false, game: null };
  const H = c.blossoms.filter(canHold); r.hits.forEach((h, i) => { const b = c.blossoms[i]; if (h === null) { b.state = 'missed'; g.missed++; } else g.set(b, h); }); H.forEach((b, i) => { if (r.held[i] === PARTS) g.held(b); else { if (b.bent) { b.held = false; b.part = 0; } if (r.held[i]) b.part = r.held[i]; } });      /* in a link from before, a push on a far string was the player's and may have been left out */ g.where = r.wrong.map(w => w[0]); g.strays = r.wrongs; g.next = g.total; g.sum = null;
  // counted again here; with more wrong taps than a link lists, the numbers of the link stand
  const exact = r.wrongs <= r.wrong.length; return { ...r, fits: true, game: g, points: exact ? g.points : r.points, bloom: exact ? Math.round(g.bloom * 100) : r.bloom, after: ahead(c.blossoms, r.wrong.map(w => w[0]), g.V.strict) };
}
// The points after each blossom, for "ahead by 300" while a song runs.
export const ahead = (blossoms, strays, strict) => blossoms.map((_, i) => tally(blossoms.slice(0, i + 1), strays.filter(at => at <= i), strict).points);
// A result to paste as text: one sign for each eighth of the song. 🌸 nearly all caught, 🌱 half, 🍂 less.
export const signs = blossoms => { const n = Math.min(8, blossoms.length); return Array.from({ length: n }, (_, k) => { const part = blossoms.slice(Math.floor(k * blossoms.length / n), Math.floor((k + 1) * blossoms.length / n)), got = part.filter(b => b.state === 'perfect' || b.state === 'good').length / (part.length || 1); return got >= .85 ? '🌸' : got >= .5 ? '🌱' : '🍂'; }).join(''); };
// The address of a challenge: a small page for each song, so that chat apps show a card with its name, and the performance after the #.
export const address = (base, song, text) => `${base}c/${song}/#c${text}`;
export const fromAddress = hash => /^#c[\w-]{20,}$/.test(hash ?? '') ? hash.slice(2) : null;

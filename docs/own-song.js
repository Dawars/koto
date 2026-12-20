// A song of the player's own, recorded in free play, in a link: which string, when, and whether it was a harmonic. No sound is stored: the koto of whoever opens the link plays it again.
// In letters of ABC (64 different ones): format 1 | tuning 1 | notes 2 | for each note the time since the one before, in steps of 10 ms (1 letter, or 3 for a pause of 0.6 s and more), and 1 letter for string and kind | name 1 + its bytes, three in four letters.
// About 2.5 letters a note. A link holds at most 1,500 letters, so that it fits into one chat message: about 700 notes.
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', FORMAT = 1, TICK = .01, LONG = 62, PAUSE = 40.95;
export const MOST = 1500, NAME = 24, TUNINGS = ['hirajoshi', 'kumoi', 'bright'], KINDS = ['plain', 'harmonic'];
const clean = name => [...String(name ?? '').replace(/[\u0000-\u001f<>]/g, '').trim()].slice(0, NAME).join('');
const letters = bytes => { let s = '', bits = 0, n = 0; for (const b of bytes) { bits = (bits & 63) << 8 | b; n += 8; while (n >= 6) { n -= 6; s += ABC[bits >> n & 63]; } } return n ? s + ABC[bits << 6 - n & 63] : s; };
// notes: [{ t seconds, s string 0-12, tech 'plain' or 'harmonic' }], in any order. Returns the letters, or null if there is nothing to send or it is too long.
export function packSong({ tuning, notes, name = '' }) {
  const list = notes.filter(n => n.s >= 0 && n.s < 13).slice().sort((a, b) => a.t - b.t), bytes = new TextEncoder().encode(clean(name)); if (!list.length || !TUNINGS.includes(tuning)) return null;
  let s = ABC[FORMAT] + ABC[TUNINGS.indexOf(tuning)] + ABC[list.length >> 6 & 63] + ABC[list.length & 63], at = list[0].t;      // the first pluck starts the song: no silence before it
  for (const n of list) { const d = Math.round(Math.min(PAUSE, Math.max(0, n.t - at)) / TICK); at += d * TICK; s += d < LONG ? ABC[d] : ABC[LONG] + ABC[d >> 6 & 63] + ABC[d & 63]; s += ABC[n.s + 13 * Math.max(0, KINDS.indexOf(n.tech))]; }
  s += ABC[bytes.length] + letters(bytes); return list.length > 4095 || s.length > MOST ? null : s;
}
export function unpackSong(text) {
  try { let i = 0; const get = () => { const v = ABC.indexOf(text[i++]); if (v < 0) throw 0; return v; }; if (get() !== FORMAT) return null; const tuning = TUNINGS[get()], count = get() * 64 + get(), notes = []; let t = 0; if (!tuning || !count || text.length > MOST) return null;
    for (let k = 0; k < count; k++) { let d = get(); if (d === LONG) d = get() * 64 + get(); else if (d > LONG) return null; t += d * TICK; const v = get(), s = v % 13, tech = KINDS[Math.floor(v / 13)]; if (!tech) return null; notes.push({ t: Math.round(t * 100) / 100, s, tech }); }
    const n = get(), bytes = new Uint8Array(n); let bits = 0, have = 0; for (let k = 0; k < n; k++) { while (have < 8) { bits = (bits & 1023) << 6 | get(); have += 6; } have -= 8; bytes[k] = bits >> have & 255; } if (i !== text.length) return null;
    return { tuning, notes, name: clean(new TextDecoder().decode(bytes)), seconds: t };
  } catch { return null; }
}
// The same song as the game's own songs are written, so that it can be played back and turned into blossoms: it starts after `lead` seconds, and strings: the notes of its tuning.
export const asSong = (song, strings, lead = .6) => ({ id: 'own', title: song.name, tuning: { strings }, quarter: .5, notes: song.notes.map(n => ({ t: n.t + lead, s: n.s, g: .55, tech: n.tech })), seconds: song.seconds + lead + 1.5 });
export const songAddress = (base, text) => `${base}c/song/#m${text}`, fromSongAddress = hash => /^#m[\w-]{6,}$/.test(hash ?? '') ? hash.slice(2) : null;

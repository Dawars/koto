// Playing the strings on an electronic keyboard (MIDI), in songs, lessons and free play. Two ways to lay out the 13 strings:
//   'note': each string lies on the piano key with its own note. Where two strings have the same note (string 一 always has a twin), the key stands for both.
//   'row': thirteen white keys side by side, from the C below middle C upwards; the lowest is string 一. Fits on a keyboard of 25 keys.
// The bend wheel is the left hand: up pushes, down pulls. How hard a key is hit sets how loud the pluck is, and gives no points.
// Chrome, Edge and Firefox on a computer and Chrome on Android can do this; Safari cannot, so no iPhone or iPad. The browser asks for permission, so the game only starts it from a button.
export const BASE = 48, WHEEL = .25;      // the lowest key of the row: C3. How far the wheel must turn, of its whole way, to count
const WHITE = [0, 2, 4, 5, 7, 9, 11];
// The string of a key in the row, 0 to 12, or -1 for a black key or one outside the thirteen.
export const rowString = (note, base = BASE) => { const k = WHITE.indexOf(((note % 12) + 12) % 12), b = WHITE.indexOf(base % 12); if (k < 0) return -1; const i = (Math.floor(note / 12) - Math.floor(base / 12)) * 7 + k - b; return i >= 0 && i < 13 ? i : -1; };
// The strings of a key by note: all that sound exactly this note. strings: the note of each string.
export const noteStrings = (note, strings) => strings.flatMap((m, s) => m === note ? [s] : []);
export const stringsOf = (note, layout, strings) => layout === 'row' ? [rowString(note)].filter(s => s >= 0) : noteStrings(note, strings);
// What stands on the rings while a keyboard is plugged in: the name of the piano key for each string, like 'D4' or 'B♭3' (middle C is C4). By note that is the note of the string, in the row the white key.
// One spelling for a whole tuning, flats or sharps: the one in which fewer letters mean two keys (D G A B♭ E♭, not D G A A♯ D♯). When both are as good: sharps.
const SHARP = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'], FLAT = ['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B'], pc = m => ((Math.round(m) % 12) + 12) % 12;
export const noteNames = strings => { const all = [...new Set(strings.map(pc))], twice = N => all.length - new Set(all.map(p => N[p][0])).size, N = twice(FLAT) < twice(SHARP) ? FLAT : SHARP; return strings.map(m => `${N[pc(m)]}${Math.floor(Math.round(m) / 12) - 1}`); };
export const rowNames = (base = BASE) => { const out = []; for (let n = base; out.length < 13; n++) if (WHITE.includes(pc(n))) out.push(`${SHARP[pc(n)]}${Math.floor(n / 12) - 1}`); return out; };
export const keyNames = (layout, strings) => layout === 'row' ? rowNames() : noteNames(strings);
export const supported = (nav = globalThis.navigator) => typeof nav?.requestMIDIAccess === 'function';
// Listens to every keyboard that is plugged in, also one that comes later. layout(): 'note' or 'row'. strings(): the notes of the strings now. down(strings, loudness 0-1, key), up(key), bend(1 push, -1 pull, 0 let go), changed(names).
export function listen(access, { layout, strings, down, up, bend, changed }) {
  let wheel = 0; const held = new Set();
  const hear = ({ data }) => { const [status, a = 0, b = 0] = data, kind = status & 0xf0;
    if (kind === 0x90 && b > 0) { const s = stringsOf(a, layout(), strings()); if (s.length) { held.add(a); down(s, b / 127, a); } } else if (kind === 0x80 || kind === 0x90) { if (held.delete(a)) up(a); }
    else if (kind === 0xe0) { const v = ((b << 7 | a) - 8192) / 8192, now = v > WHEEL ? 1 : v < -WHEEL ? -1 : 0; if (now !== wheel) { wheel = now; bend(now); } } };
  const wire = () => { const names = []; for (const input of access.inputs.values()) { input.onmidimessage = hear; names.push(input.name || 'MIDI'); } changed?.(names); }; access.onstatechange = wire; wire();
  return { stop() { access.onstatechange = null; for (const input of access.inputs.values()) input.onmidimessage = null; for (const k of held) up(k); held.clear(); if (wheel) bend(0); } };
}

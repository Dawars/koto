// The thirteen keys of the strings, and what is printed on them. Which key plays which string goes by its place on the keyboard (event.code), so it is the same everywhere: the number row and the three keys after it. What stands on the last four differs from country to country, and the labels follow:
// 1. what the browser says about the layout in use (navigator.keyboard, Chrome and Edge), 2. what a press of the key taught, remembered for the next visit, 3. a guess from the language of the browser, 4. the US keyboard.
export const CODES = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal', 'Backspace'];
export const US = [...'1234567890-=⌫'], HU = [...'ÖÜÓ'], FROM = 9;      // FROM: strings 10, 11 and 12 carry the labels that differ
const GUESS = { hu: 'ÖÜÓ', de: '0ß´', 'de-ch': "0'^", 'de-li': "0'^", fr: '0)=', 'fr-ca': '0-=', 'fr-ch': "0'^", 'fr-be': '0)-', 'nl-be': '0)-', es: "0'¡", 'es-419': "0'¿", 'es-mx': "0'¿", 'es-ar': "0'¿", it: "0'Ì", 'it-ch': "0'^", pt: "0'«", 'pt-br': '0-=', sv: '0+´', fi: '0+´', da: '0+´', nb: '0+\\', nn: '0+\\', no: '0+\\', cs: '0=´', sk: '0=´', hr: "0'+", sl: "0'+", bs: "0'+", ja: '0-^', tr: '0*-' };
export const guess = language => { const l = String(language ?? '').toLowerCase(); return [...(GUESS[l] ?? GUESS[l.split('-')[0]] ?? '0-=')]; };
const ACCENT = { '\u0300': '`', '\u0301': '´', '\u0302': '^', '\u0303': '~', '\u0308': '¨', '\u030c': 'ˇ' };
// The label of one key from the sign it types. Returns null if the sign says nothing. Where the number row types other signs (French à, Czech é), the numbers are printed on the keys all the same; only the Hungarian one has no 0 there.
export function cap(code, key, was) {
  if (code === 'Digit0') return key?.length !== 1 ? null : /^ö$/i.test(key) ? 'Ö' : '0';
  if (code !== 'Minus' && code !== 'Equal') return null;
  if (key === 'Dead') return was === US[CODES.indexOf(code)] ? '´' : null;      // a key that waits for the next letter does not say which accent it carries
  if (key?.length !== 1 || /\s/.test(key)) return null; const up = key.toUpperCase(); return ACCENT[key] ?? (up.length === 1 ? up : key);
}
// What one press teaches: [string, label] for every label that has to change.
export function taught(e, caps) {
  if (e.shiftKey || e.ctrlKey || e.altKey || e.metaKey || e.getModifierState?.('AltGraph')) return [];
  if (e.key === '0' && e.code !== 'Digit0' && !/^Numpad/.test(e.code)) return HU.map((c, i) => [FROM + i, c]).filter(([s, c]) => caps[s] !== c);      // the 0 sits somewhere else, left of the 1: a Hungarian keyboard
  const s = CODES.indexOf(e.code), c = s < FROM ? null : cap(e.code, e.key, caps[s]); return c && caps[s] !== c ? [[s, c]] : [];
}
// Keeps the labels in `caps` right, from the start and while the game runs. get, set: the browser's memory. changed(): called whenever a label changes later on.
export function watchKeys(caps, { get, set, changed, language = globalThis.navigator?.language, board = globalThis.navigator?.keyboard, on = globalThis }) {
  const known = [...get('game-keys', '')], put = list => { let n = 0; for (const [s, c] of list) if (c && caps[s] !== c) { caps[s] = c; n++; } if (n) changed(); };
  (known.length === 3 ? known : guess(language)).forEach((c, i) => { caps[FROM + i] = c; });
  const ask = async () => { try { const map = await board.getLayoutMap(); put([9, 10, 11].map(s => [s, cap(CODES[s], map.get(CODES[s]), caps[s])])); } catch { /* this browser does not tell: the first press does */ } };
  if (board?.getLayoutMap) { ask(); on.addEventListener('focus', ask); }
  on.addEventListener('keydown', e => { const list = taught(e, caps); if (!list.length) return; put(list); set('game-keys', caps.slice(FROM, FROM + 3).join('')); }, true);
}
// A key that is named by its letter, like "hold H": the letter counts, wherever it sits. With other alphabets (Russian, Greek) it is the key in the usual place.
export const isLetter = (e, letter) => /^[a-z]$/i.test(e.key) ? e.key.toLowerCase() === letter : e.code === `Key${letter.toUpperCase()}`;

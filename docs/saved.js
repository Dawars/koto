// What the game keeps in this browser, and how it survives updates. Everything is plain text under names that begin with "game-", "koto-" or "together-" (localStorage); nothing of it is sent anywhere.
// `game-data` holds the number of the format. A later version that stores something in another way adds one step to STEPS, which rewrites the old entries, and raises DATA by one. Data from a newer version than this code is left alone.
export const DATA = 4;
// In groups a person can read (about.html shows them). prefix: names that go on, like the best score of each song and level.
export const GROUPS = [
  { id: 'progress', name: 'What you have reached', keys: ['game-scales', 'game-ear', 'game-tricks', 'game-petals', 'game-bought', 'game-looks', 'game-path', 'game-daily', 'game-row', 'game-played', 'game-string', 'game-first', 'game-home', 'game-met', 'game-round', 'game-backing', 'game-night', 'game-music'], prefix: ['game-best13-'] },
  { id: 'choices', name: 'What you chose last', keys: ['game-song', 'game-level', 'game-read', 'game-name', 'game-tune'], prefix: [] },
  { id: 'levels', name: 'Levels you added', keys: ['game-levels'], prefix: [] },
  { id: 'settings', name: 'Settings', keys: ['game-lang', 'game-ahead', 'game-one', 'game-eyes', 'game-demo', 'game-mishaps', 'game-friends', 'game-figures', 'game-saver', 'game-save', 'game-calm', 'game-large', 'game-volume', 'game-lag', 'game-midi', 'game-keys', 'game-graphics', 'game-sound', 'game-details', 'game-open', 'game-data'], prefix: [] },
  { id: 'look', name: 'Your koto', keys: ['koto-wood', 'koto-art', 'koto-ji', 'koto-cord', 'koto-own', 'koto-scene', 'koto-turned'], prefix: [] },
  { id: 'songs', name: 'Songs from the editor', keys: ['koto-songs'], prefix: [] },
  { id: 'together', name: 'Play together', keys: [], prefix: ['together-'] },      // on a phone the name and the place in a room; on the big screen its choices, the sound delay and the high scores with their names
  { id: 'lab', name: 'Koto lab and room', keys: ['koto', 'ji', 'vib', 'room', 'room-own'], prefix: [] },
  { id: 'visit', name: 'Until this tab is closed', keys: ['game-result', 'game-tuned'], prefix: [] },      // not in localStorage but in sessionStorage: the last result page and the tuning of the koto, so that a refresh brings them back
];
export const groupOf = key => GROUPS.find(g => g.keys.includes(key) || g.prefix.some(p => key.startsWith(p)))?.id ?? null;
// STEPS[n] turns data of format n into format n + 1. Format 0 is everything saved before the number existed: nothing in it has to change.
// Format 1: tuning could be turned off for nothing. Since the auto tuner is in the store, whoever had turned it off gets the tuner as a present.
// Format 2: a harmonic took one press. Now it takes both hands, so its seal goes and its exercise comes once more.
// Format 3: three songs opened the map. Since Round 1 (progress.js) it is all of its songs. Whoever had played a song by then keeps the old rules beside the new ones, so nothing of theirs is locked again.
const STEPS = [() => {}, store => { if (store.get('game-tune') === 'no' && !store.get('game-bought')) store.set('game-bought', 'tuner:0'); }, store => { const had = store.get('game-tricks') ?? ''; if (/\bbell\b/.test(had)) store.set('game-tricks', had.split(',').filter(k => k !== 'bell').join(',')); }, store => { if (store.get('game-path')) store.set('game-round', 'before'); }];
// store: { get(key) -> text or null, set(key, text) }. Returns the format the data has afterwards.
export function migrate(store) { const was = parseInt(store.get('game-data') ?? '0', 10), v = Number.isFinite(was) && was >= 0 ? was : 0; if (v > DATA) return v; for (let n = v; n < DATA; n++) STEPS[n](store); if (v !== DATA || store.get('game-data') === null) store.set('game-data', String(DATA)); return DATA; }
// Everything of ours in a storage, as [group, key, text], long texts shortened. storage: localStorage or anything with length, key(i), getItem.
export function remembered(storage) { const out = []; for (let i = 0; i < storage.length; i++) { const k = storage.key(i), g = groupOf(k); if (g) { const v = String(storage.getItem(k)); out.push([g, k, v.length > 60 ? `${v.slice(0, 40)}… (${v.length.toLocaleString('en')} letters)` : v]); } } return out.sort((a, b) => GROUPS.findIndex(g => g.id === a[0]) - GROUPS.findIndex(g => g.id === b[0]) || a[1].localeCompare(b[1])); }
export function forget(storage) { const mine = []; for (let i = 0; i < storage.length; i++) if (groupOf(storage.key(i))) mine.push(storage.key(i)); mine.forEach(k => storage.removeItem(k)); return mine.length; }

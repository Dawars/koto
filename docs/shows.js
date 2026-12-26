// The songs that only "Play together" has: the fifteen show pieces, one for each stage (../scores/show/ has their scores, their stories and how they are written). Two kotos that people play; shakuhachi, shamisen and bass koto accompany (band.js).
// And four songs of our own (originals.js), and the four of the Hungarian Route (hungary.js), which a player alone has too. Only a room has them all: together.js and together-phone.js load this file. The show pieces are provisional since 25 December 2026: they are still being revised.
import { CREW } from './game-core.js'; import { EN } from './texts.js'; import { PIECES } from './show-pieces.js'; import { originals } from './originals.js'; import { hungarian } from './hungarian.js'; import { make, finish } from './show-tools.js'; import { pieces, wear } from './hungary.js';
export { speeds, phrased, flute, sangen, TOOLS, make } from './show-tools.js';
export const LANGS = ['en', 'de', 'es', 'fr', 'hu', 'ja'];
// In the order of the list in the room: through the year, then the old tales, then the journeys
export const WORDS = {
  hatsuhi: ['Hatsuhi (First Sunrise)', 'Hatsuhi (Der erste Sonnenaufgang)', 'Hatsuhi (El primer amanecer)', 'Hatsuhi (Le premier lever du soleil)', 'Hatsuhi (Az év első napkeltéje)', '初日'],
  yukimi: ['Yukimi (Looking at the Snow)', 'Yukimi (Den Schnee betrachten)', 'Yukimi (Contemplar la nieve)', 'Yukimi (Contempler la neige)', 'Yukimi (Hónézés)', '雪見'],
  'hina-no-yoru': ['Hina no yoru (Night of the Dolls)', 'Hina no yoru (Nacht der Puppen)', 'Hina no yoru (La noche de las muñecas)', 'Hina no yoru (La nuit des poupées)', 'Hina no yoru (A babák éjszakája)', '雛の夜'],
  'taki-nobori': ['Taki-nobori (Up the Waterfall)', 'Taki-nobori (Den Wasserfall hinauf)', 'Taki-nobori (Cascada arriba)', 'Taki-nobori (Remonter la cascade)', 'Taki-nobori (Fel a vízesésen)', '滝登り'],
  amadare: ['Amadare (Drops from the Eaves)', 'Amadare (Tropfen von der Traufe)', 'Amadare (Gotas del alero)', 'Amadare (Les gouttes du toit)', 'Amadare (Cseppek az ereszről)', '雨だれ'],
  hoshiai: ['Hoshiai (The Meeting of the Stars)', 'Hoshiai (Die Begegnung der Sterne)', 'Hoshiai (El encuentro de las estrellas)', 'Hoshiai (La rencontre des étoiles)', 'Hoshiai (A csillagok találkozása)', '星合'],
  hanabi: ['Hanabi (Fireworks)', 'Hanabi (Feuerwerk)', 'Hanabi (Fuegos artificiales)', 'Hanabi (Feux d’artifice)', 'Hanabi (Tűzijáték)', '花火'],
  'chiru-momiji': ['Chiru momiji (Falling Maple Leaves)', 'Chiru momiji (Fallendes Ahornlaub)', 'Chiru momiji (Hojas de arce que caen)', 'Chiru momiji (Feuilles d’érable qui tombent)', 'Chiru momiji (Hulló juharlevelek)', '散る紅葉'],
  ryugu: ['Ryūgū (The Palace under the Sea)', 'Ryūgū (Der Palast unter dem Meer)', 'Ryūgū (El palacio bajo el mar)', 'Ryūgū (Le palais sous la mer)', 'Ryūgū (A tenger alatti palota)', '竜宮'],
  taketori: ['Taketori (The Bamboo Cutter)', 'Taketori (Der Bambussammler)', 'Taketori (El cortador de bambú)', 'Taketori (Le coupeur de bambou)', 'Taketori (A bambuszvágó)', '竹取'],
  'hyakki-yagyo': ['Hyakki yagyō (Night Parade of a Hundred Spirits)', 'Hyakki yagyō (Nachtzug der hundert Geister)', 'Hyakki yagyō (Desfile nocturno de cien espíritus)', 'Hyakki yagyō (La parade nocturne des cent esprits)', 'Hyakki yagyō (Száz szellem éji menete)', '百鬼夜行'],
  'hyu-dorodoro': ['Hyū-dorodoro (What Ghosts Sound Like)', 'Hyū-dorodoro (Wie Gespenster klingen)', 'Hyū-dorodoro (Así suenan los fantasmas)', 'Hyū-dorodoro (Le son des fantômes)', 'Hyū-dorodoro (Ahogy a kísértetek szólnak)', 'ひゅーどろどろ'],
  buranko: ['Hitori buranko (Alone on the Swing)', 'Hitori buranko (Allein auf der Schaukel)', 'Hitori buranko (A solas en el columpio)', 'Hitori buranko (Seule sur la balançoire)', 'Hitori buranko (Egyedül a hintán)', 'ひとりぶらんこ'],
  zwiefacher: ['Zwiefacher (A Bavarian Dance)', 'Zwiefacher (Bayerischer Tanz)', 'Zwiefacher (Un baile bávaro)', 'Zwiefacher (Une danse bavaroise)', 'Zwiefacher (Bajor tánc)', 'ツヴィーファッハー'],
  lanchid: ['Lánchíd (The Chain Bridge at Dusk)', 'Lánchíd (Die Kettenbrücke in der Dämmerung)', 'Lánchíd (El Puente de las Cadenas al anochecer)', 'Lánchíd (Le pont des Chaînes au crépuscule)', 'Lánchíd alkonyatkor', '鎖橋'],
};
// The four songs: their names, and the background each of them brings
export const FOUR = {
  kitsunebi: ['Kitsunebi (Foxfire)', 'Kitsunebi (Fuchsfeuer)', 'Kitsunebi (Fuegos de zorro)', 'Kitsunebi (Feux de renard)', 'Kitsunebi (Rókatűz)', '狐火'],
  tako: ['Tako (The Kite)', 'Tako (Der Drachen)', 'Tako (La cometa)', 'Tako (Le cerf-volant)', 'Tako (A papírsárkány)', '凧'],
  'tobi-ishi': ['Tobi-ishi (Stepping Stones)', 'Tobi-ishi (Trittsteine)', 'Tobi-ishi (Piedras para cruzar)', 'Tobi-ishi (Pierres de gué)', 'Tobi-ishi (Lépőkövek)', '飛び石'],
  'yuki-no-eki': ['Yuki no eki (Station in the Snow)', 'Yuki no eki (Bahnhof im Schnee)', 'Yuki no eki (Estación en la nieve)', 'Yuki no eki (La gare sous la neige)', 'Yuki no eki (Állomás a hóban)', '雪の駅'],
}, BACK = { kitsunebi: 'firefly', tako: 'alps', 'tobi-ishi': 'kyoto', 'yuki-no-eki': 'snow' };
export const songs = steady => [...make(originals, steady), ...make(hungarian, steady)];      // for the scripts in ../scores
const road = pieces(), join = (p, scene, more) => CREW.push(finish(p, scene, { crew: true, ...more })); if (!CREW.length) { for (const id of Object.keys(WORDS)) { const p = road.find(p => p.id === id); if (p) { CREW.push(p); continue; } const q = make(PIECES[id]); join(q, q.scene, { show: true, equal: true }); } for (const p of make(originals)) join(p, BACK[p.id]); CREW.push(...road.filter(p => !CREW.includes(p))); }      // equal: a piece for two people, whose second koto is more than an accompaniment (dynamics.js). show: one of the fifteen
const worded = i => Object.fromEntries(Object.entries({ ...WORDS, ...FOUR }).map(([id, t]) => [`song.${id}.title`, t[i]])); Object.assign(EN, worded(0));
export async function wearTitles(lang = document.documentElement.lang) { const i = LANGS.indexOf(lang); await wear(lang); if (i > 0) Object.assign((await import(`./texts.${lang}.js`)).default, worded(i)); }

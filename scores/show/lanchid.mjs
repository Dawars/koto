// Lánchíd, the Chain Bridge at dusk. Task: a bridge between two musics that share five notes, D F G A C; the koto sings Hungarian without an accent.
// Four old Hungarian folk songs, all traditional, stand here note for note: VIDROCKI, CSILLAGOK, X Y Z X (Erdő, erdő) and CSITARI. Everything else is ours. lanchid.md has the story, and says who wrote the songs down and where.
// The songs are written in their own note values, and wide() stretches them, because a piece has one written speed for all its parts: a quarter note of the first song is 2 beats long, one of the second 1.5, one of the dance 1. So even Easy has the slow songs whole, all but one short note, and the speed is one curve.
export const hook = ['dance', 0, 8];
export default function ({ piece, bend, strings, flute, bars, rests }) {
  // Koto 1: the five notes, with D F G A C D on strings 5 to 10, where the left hand can sing, and one string outside them, the E of the stars. Koto 2: only the five, from the lowest D up.
  const ONE = strings('D3 G3 A3 C4 D4 F4 G4 A4 C5 D5 E5 F5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 F4 G4 A4 C5 D5 F5 A5');
  const wide = (k, text) => text.replace(/ ([\d.]+)/g, (_, d) => ` ${+(d * k).toFixed(4)}`);
  // pressed: the lament has an E and a B in passing that no string has. They are pressed up from D and A right after the pluck, and so briefly that the koto does it by itself: the tune is right whoever plays
  const pressed = text => text.replace(/\bE4 \.5/g, 'D4^2@.07 .5 .35').replace(/\bB4 \.5/g, 'A4^2@.07 .5 .35');

  // ---- the four songs ----
  const VIDROCKI = pressed('A4 .5,A4 .5,A4 .5,G4 .5,C5 .5,B4 .5|G4 1,A4 1,r 1|D5 .5,D5 .5,D5 .5,C5 .5,B4 .5,D5 .5|G4 2,G4 .5,r .5|A4 1.5,F4 .5,E4 .5,D4 .5|G4 .5,A4 .5,G4 1,F4 1|F4 .5,E4 .5,D4 .5,C4 .5,F4 .75,n:G4 .25|D4 2,D4 .5,r .5');
  const CSILLAGOK = ['D5 .5,D5 .5,E5 .5,D5 .5,A4 .5,F4 1.5|D5 1,C5 1,A4 .5,G4 1.5|D4 2,D4 2', 'F5 .5,E5 .5,D5 .5,E5 .5,C5 1,C5 1|D5 .5,E5 1.5,F5 .5,D5 1.5|A4 2,A4 2',
    'F5 .5,E5 .5,D5 .5,E5 .5,C5 .5,C5 1.5|D5 1.5,E5 .5,F5 1,D5 1|A4 2,F4 2', 'D5 .5,D5 .5,E5 .5,D5 .5,A4 1,F4 1|D5 1.5,C5 .5,A4 .5,G4 1.5|D4 2,D4 2'].join('|');
  const X = 'F4 .5,n:D4 .5,F4 .5,n:G4 .5,A4 .5,n:C5 .5,A4 .5,n:G4 .5|F4 .5,n:D4 1.5,D4 1,r 1', Y = 'D5 .5,n:C5 .5,A4 .5,n:G4 .5,C5 .5,n:C5 .5,D5 .5,n:D5 .5|C5 .5,n:A4 1.5,A4 1,r 1', Z = Y.replace('A4 1,r 1', 'G4 1,r 1');
  const same = '|-G5 .5,-F5 1.5,-E5 .5,-D5 1.5|-C5 1.5,-F5 .5,-E5 .5,-D5 1.5|-D5 .5,-A4 1.5,A4 1,r 1', CSITARI = [`A4 .5,-D5 1.5,-F5 1,-A5 1${same}`, `A4 1,-D5 1,-F5 1,-A5 1${same}`, 'A5 .5,A5 1.5,-A#5 .5,-A5 1.5|-D5 .5,D5 1.5,-G5 2|C6 .5,-A#5 1.5,-A5 .5,-F5 1.5|-E5 1,-D5 1,-A4 1,r 1', `A4 1,-D5 1,-F5 1,-A5 1${same}`].join('|');

  // ---- koto 2 under the dance ----
  // The bass climbs the tree with the tune, D F A C D, and comes down again, D C A G F; after each of its steps the soft note after the beat. In the hole at the end of a line it leads on: up to the next D, down to the next F, or two stamps of a foot.
  const up = ',A4 .5,C5 .5', down = ',A4 .5,G4 .5', stamp = ',D3! .5,D3! .5';
  const XT = 'D3 .5,A3_ .5,F3 .5,C4_ .5,A3 .5,F4_ .5,C4 .5,D4_ .5|D4 .5,A3_ .5,D3 .5,A3_ .5,D3 .5,A3_ .5', YT = 'D4 .5,A3_ .5,C4 .5,G3_ .5,A3 .5,C4_ .5,G3 .5,D4_ .5|F3 .5,C4_ .5,A3 .5,C4_ .5,F3 .5,C4_ .5', ZT = YT.replace(/F3 \.5,C4_ \.5$/, 'C4 .5,G3_ .5');

  // ---- two banks: A csitári hegyek alatt over Erdő, erdő ----
  // Koto 1 goes to and fro over the bridge. CROSS and PEAK are the singer's first and third line, an octave lower than the flute has them; between them it dances (Z X).
  const E = 'n:D4^2@.07 .5', CROSS = `n:A3 .5,D4 1.5,F4 1,A4 1|n:G4 .5,F4 1.5,${E},D4 1.5|C4 1.5,n:F4 .5,${E},D4 1.5|n:D4 .5,A3 1.5,A3 1,r 1`, PEAK = 'n:A4 .5,A4 1.5,n:A4^1@.07 .5,A4 1.5|n:D4 .5,D4 1.5,G4 2|n:C5 .5,A4^1@.25 1.5,n:A4 .5,F4 1.5|E5 1,D5 1,A4 1,r 1';
  // LOW: while koto 1 sings, koto 2 has the dance, lower and with fewer notes, so that it leaves the singer room. UNDER: while koto 1 dances, the bass falls D A F D and the flute climbs A D F A above it, as a tower stands in the water. HILL: under PEAK, the only new harmony of the dance, D G C F A.
  const LOW = `D4 1,A3 .5,G3 .5,C4 .5,C4 .5,D4 .5,D4 .5|C4 .5,A3 1.5,G3 1,A3 .5,G3 .5|F3 .5,D3 .5,F3 1,A3 1,A3 .5,G3 .5|F3 .5,D3 1.5,D3 1${stamp}`;
  const UNDER = `D4 .5,F4_ .5,A3 .5,D4_ .5,F3 .5,C4_ .5,D3 .5,A3_ .5|C4 .5,A3_ .5,F3 .5,A3_ .5,C4 .5,G3_ .5${down}|F3 .5,A3_ .5,F3 .5,C4_ .5,A3 .5,F4_ .5,D3 .5,D4_ .5|D3 .5,A3_ .5,D3 .5,A3_ .5,D3 .5,A3_ .5${stamp}`;
  const HILL = `D3 .5,A3_ .5,F3 .5,A3_ .5,G3 .5,D4_ .5,F3 .5,A3_ .5|G3 .5,D4_ .5,G3 .5,D4_ .5,C4 .5,G4_ .5,C4 .5,G4_ .5|F3 .5,D4_ .5,G3 .5,D4_ .5,F3 .5,C4_ .5,F3 .5,C4_ .5|A3 .5,C4_ .5,G3 .5,D4_ .5,A3 .5,C4_ .5${up}`;
  // what koto 1 adds below its own dance: few notes, or the tune once more an octave lower
  const FEW = ['n:D4_ 1,f:A3_ 1,n:C4_ 1,n:D4_ 1|r .5,f:A3_ 1.5,r 2', 'n:A3_ 1,f:A3_ 1,f:A3_ 2|r .5,f:D3_ 1.5,r 2'], OCTAVES = ['n:D4_ .5,f:C4_ .5,n:A3_ .5,f:G3_ .5,n:C4_ .5,f:C4_ .5,n:D4_ .5,f:D4_ .5|f:C4_ .5,n:A3_ 1.5,f:G3_ 2', 'n:A3_ 2,n:A3_ 1,n:A3_ .5,f:G3_ .5|r .5,f:D3_ 1.5,f:D3_ 2'], ROOT = 'n:D3_ 1,f:A3_ 1,f:A3_ 2|r .5,f:D3_ 1.5,r 2';

  return bend(piece({
    id: 'lanchid', title: 'Lánchíd', scene: 'budapest', even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [4, 0, 15.9], players: [flute(.85)],      // so loud because it has a whole song: it sings above the dance of both kotos
    rough: 9,      // two songs at once: four passing seconds and sevenths. The other five are no clashes, but pressed notes, which the script takes for their open strings
    sections: [
      // Dusk. The bell of the tram, the river; on the other bank somebody hums Erdő, erdő, half as fast as it will be danced, and an echo calls F D. The last note of the hum is the first one koto 2 plays under the lament
      { name: 'far', bpm: 124, bar: 7, mark: 'p', one: [wide(2, 'r 1,F4 .5,D4 .5,F4 .5,G4 .5,A4 .5|C5 .5,A4 .5,G4 .5,F4 .5,D4 1.5'), wide(2, 'r 2,n:A3_ 1,r .5|r 1,f:C4_ 1,n:A3_ 1.5')],
        two: [wide(2, 'A5_ .25,A5_ .25,r 3|r 2.5,F5_ .5,D5_ .5'), wide(2, 'D3 1,A3_ 1,D4_ 1,F3 .5|r .5,C4_ 1,A3_ .5,D3 .5,A3_ 1')], band: [rests(2, 7)] },
      // A Vidrócki híres nyája. The bass sinks with it, line by line, and reaches the lowest string only at the end. In the pauses somebody calls into the forest: F D
      { name: 'herd', bpm: 124, bar: 6, mark: 'mp', one: [wide(2, VIDROCKI), wide(2, 'n:A3_ 1,f:D4_ 1,r 1|n:G3_ 1,f:D4_ 1,r 1|n:D4_ 1,f:A3_ 1,r 1|n:D4_ 1,f:G3_ 1,r 1|n:C4_ 1,f:A3_ 1,r 1|n:G3_ 1,f:D4_ 1,f:A3_ 1|r 2,n:C4_ 1|n:A3_ 1,f:D3_ 1,r 1')],
        two: wide(2, 'D4 1,A3_ 1,G3_ 1|C4 1,A3_ 1,F5_ .5,D5_ .5|G3 1,D4_ 1,r .5,G3_ .5|G3 1,D4_ 1,C4_ 1|F3 1,C4_ 1,A3_ 1|C4 1,G3_ 1,F3_ 1|A3 1,G3_ 1,A3_ 1|D3 1,A3_ 1,F5_ .5,D5_ .5'), band: [rests(8, 6)] },
      // Csillagok, csillagok. The high A5 is a lamp that goes on, more of them in every line; under the long notes koto 2 climbs the chain to the F, or comes down from it. In the last bar the pulse of the dance begins, very soft
      { name: 'stars', bpm: 124, bar: 6, mark: 'mp', one: [wide(1.5, CSILLAGOK), wide(1.5, 'n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1,f:C4_ 1.5,f:G3_ 1.5|n:A3_ 1,f:D3_ 3|n:A3_ 2,n:G3_ 2|n:D4_ 2,n:A3_ 2|n:C4_ 1,f:F4_ 3|n:A3_ 1,f:D4_ 1,n:G3_ 2|n:D4_ 2,n:D4_ 1,f:A3_ 1|n:C4_ 1,f:F4_ 1,n:A3_ 2|n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1.5,f:C4_ 1,f:C4_ 1.5|n:A3_ 2,f:F4_ 2')],
        two: bars(wide(1.5, bars('D3 1,A3_ 1,F3 .5,C4_ .5,A5_ 1|G3 1,G4_ 1,C4 1,D5_ 1|D3 .5,A3_ .5,F4_ .5,G4_ .5,A4_ .5,C5_ .5,D5_ 1',
          'F3 1,A3_ 1,C4 .5,G4_ .5,C4_ .5,A5_ .5|G3 .5,G4_ .5,D4_ .5,G4_ .5,D4 .5,A4_ .5,F4_ .5,A5_ .5|F3 .5,A3_ .5,C4_ .5,D4_ .5,F4_ .5,G4_ .5,C5_ .5,D5_ .5',
          'F3 1,A3_ 1,C4 .5,G4_ .5,A5_ .5,G4_ .5|G3 .5,D4_ .5,A5_ .5,C4_ .5,A3 .5,D4_ .5,F4_ .5,A5_ .5|F3 .5,F5_ .5,D5_ .5,C5_ .5,A4_ .5,C4_ .5,D4_ .5,A3_ .5',
          'D3 1,A3_ 1,F3 .5,C4_ .5,A3_ .5,A5_ .5|G3 .5,D4_ .5,A5_ .5,G3_ .5,C4 .5,G3_ .5,D5_ .5,G3_ .5')), 'D3 .75,A3_ .75,D5_ .75,A5_ .75,D3_ 1,D3_ 1,D3_ 1'), band: [rests(12, 6)] },
      // The vizsla stands still, one paw up: one tone is held, a heart beats. Then a heel (F D D, the end of the dance's first line), its answer from the other side, the heel again, and a run into the hook
      { name: 'point', bpm: 124, mark: 'p', one: ['A4w 4|F4 .5,n:D4 1.5,D4 2|C5 .5,n:A4 1.5,A4 2|F4 .5,n:D4 1.5,D5 .5,n:C5 .5,A4 .5,n:G4 .5', 'r 4|r 1,f:D3_ 1,f:A3_ 1,f:D3_ 1|r 1,f:F4_ 1,n:C4_ 1,f:F4_ 1|n:D3_ 1,f:A3_ 1,f:G3_ 1,f:A3_ 1'],
        two: 'D3_ 1,D3_ 1,D3_ 1,D3_ 1|D3 1,A3_ 1,D3 1,A3_ 1|F3 .5,C4_ .5,F3 .5,C4_ .5,F3 .5,C4_ .5,F3 .5,C4_ .5|D3 .5,A3_ .5,D3 .5,A3_ .5,G3 .5,C4_ .5,A3 .5,C4_ .5', band: [rests(4, 4)] },
      // Erdő, erdő, de magas a teteje: the whole tune, plain
      { name: 'dance', bpm: 124, mark: 'mf', one: [bars(X, Y, Z, X), bars(ROOT, FEW[0], FEW[0], ROOT)], two: bars(XT + up, YT + up, ZT + down, XT + stamp), band: [rests(8, 4)] },
      // Two banks: the dance goes on, and from the other side another song comes across the water. Their lines end on the same rhythm, one on D, the other on A
      { name: 'banks', bpm: 124, one: [bars(CROSS, Z, X, PEAK, Z, X), bars('f:D3_ 2,f:C4_ 2|f:G3_ 2,r 2|f:F4_ 1.5,r 2.5|r 2,f:D3_ 2', FEW, 'n:D3_ 1,f:A3_ 1,n:G3_ 1,f:D3_ 1|n:G3_ 1,f:D4_ 1,n:C4_ 1,f:G3_ 1|r 1,f:D4_ 1,r 1,f:A3_ 1|n:A3_ 1,n:G3_ 1,n:A3_ 1,r 1', OCTAVES)],
        two: bars(LOW, UNDER, HILL, UNDER), band: [CSITARI] },
      // Everybody: one voice sings Erdő, erdő over the stamping feet, a second joins it a fifth below, half a bar later a third an octave above. Then all of them its first line, broad; a heel click that is also the old close A C D; the last chord
      { name: 'all', bpm: 124, mark: 'mf', one: [bars(Y, Z, 'F4 1,D4 1,F4 1,G4 1|A4 1,C5 1,A4 1,G4 1|F4 1,D4 3|D4 1,n:A4 .5,C5 1,n:A4 .5,>1-13 1|D5+n:D4+f:A4 4|r 4'), bars('r 4|r 4', OCTAVES[0], 'n:D3_ 1,f:D3_ 1,n:D3_ 1,n:G3_ 1|n:A3_ 1,n:C4_ 1,n:A3_ 1,n:G3_ 1|r 1,n:D3_ 3|n:D3_ 1,r 3|r 4|n:D5° 4')],
        two: ['D3! 1,D3_ 1,A3 1,D3_ 1|A3 1,D3_ 1,D3 1,A4 .5,C5 .5|G4 .5,F4 .5,D4 .5,C4 .5,F4 .5,F4 .5,G4 .5,G4 .5|F4 .5,D4 1.5,C4 1,A4 .5,G4 .5|D3! .5,A3 .5,F3! .5,A3 .5,A3! .5,D4 .5,C4! .5,G3 .5|D4! .5,A3 .5,C4! .5,G3 .5,A3! .5,D4 .5,G3! .5,D4 .5|F3! .5,C4 .5,D3! .5,A3 .5,D4! .5,A3 .5,G3! .5,A3 .5|D3! 1,A4 .5,C5 1,A4 .5,C5 1|D3+A3! 1,D4 .5,A4 .5,D5 .5,A5 1.5|A4° 4', bars('r 4|r 4|G3! 2,F3! 2|F3! 2,G3! 2', rests(6, 4))],
        band: ['r 4|r 4|r 2,C6 .5,C6 .5,D6 .5,D6 .5|C6 .5,-A5 1.5,-G5 1,r 1|F5 1,-D5 1,-F5 1,-G5 1|-A5 1,-C6 1,-A5 1,-G5 1|F5 1,-D5 3|D5 1,A5 .5,-C6 1,-A5 .5,-C6 1|D6 2,-A5w 2|-D5w> 3.5,r .5'] },
    ],
  // The speed: a quarter note of the song at 55, 58, 66 to 77 and back to 64, then the dance from 96 to 124, and at the end down to 72. The lament breathes a little with each of its lines.
  }), { far: [[0, 108], [14, 112]], herd: [[0, 112], [4, 121], [12, 112], [16, 122], [24, 113], [28, 121], [36, 113], [40, 118], [48, 104]], stars: [[0, 99], [54, 116], [60, 114], [72, 96]], point: [[0, 96], [16, 104]], dance: [[0, 104], [32, 118]], banks: [[0, 118], [32, 123], [64, 124]], all: [[0, 124], [16, 122], [24, 110], [28, 98], [32, 88], [36, 76], [40, 72]] },
    [['stars', 0], ['stars', 48, 'mf'], ['point', 0], ['point', 12, 'mf'], ['banks', 0], ['banks', 32, 'f'], ['banks', 48, 'mf'], ['all', 0], ['all', 16, 'f']]);
}

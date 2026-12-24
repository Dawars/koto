// Lánchíd, the Chain Bridge at dusk. Task: a bridge between two musics that share five notes, D F G A C; the koto sings Hungarian without an accent.
// Four old Hungarian folk songs, all traditional: the bare tunes only, note for note. Everything else is ours: the second voices, the basses, how one song grows out of the other, the ending. lanchid.md has the story and says who wrote the songs down.
// The songs stand here in their own note values. wide() stretches them, because the piece has one written speed for all its parts: in the slow songs a quarter note is 2 or 1.5 beats long, in the dance it is one.
export const hook = ['dance', 0, 8];
export default function ({ piece, bend, strings, flute, bars, rests }) {
  // Koto 1: the five notes, with D F G A C D on strings 5 to 10 where the left hand can sing, and one string outside them, the E of the stars. Koto 2: the five notes only, from the lowest D up.
  const ONE = strings('D3 G3 A3 C4 D4 F4 G4 A4 C5 D5 E5 F5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 F4 G4 A4 C5 D5 F5 A5');
  const wide = (k, text) => text.replace(/ ([\d.]+)/g, (_, d) => ` ${+(d * k).toFixed(4)}`), sung = text => text.replace(/\bE4 /g, 'D4^2@.07 ').replace(/\bB4 /g, 'A4^2@.07 ');      // sung: the two notes of the lament that no string has are pressed up from D and A

  // ---- the four songs ----
  const VIDROCKI = sung('A4 .5,A4 .5,A4 .5,G4 .5,C5 .5,B4 .5|G4 1,A4 1,r 1|D5 .5,D5 .5,D5 .5,C5 .5,B4 .5,D5 .5|G4 2,G4 .5,r .5|A4 1.5,F4 .5,E4 .5,D4 .5|G4 .5,A4 .5,G4 1,F4 1|F4 .5,E4 .5,D4 .5,C4 .5,F4 .75,n:G4 .25|D4 2,D4 .5,r .5');
  const CSILLAGOK = 'D5 .5,D5 .5,E5 .5,D5 .5,A4 .5,F4 1.5|D5 1,C5 1,A4 .5,G4 1.5|D4 2,D4 2'
    + '|F5 .5,E5 .5,D5 .5,E5 .5,C5 1,C5 1|D5 .5,E5 1.5,F5 .5,D5 1.5|A4 2,A4 2'
    + '|F5 .5,E5 .5,D5 .5,E5 .5,C5 .5,C5 1.5|D5 1.5,E5 .5,F5 1,D5 1|A4 2,F4 2'
    + '|D5 .5,D5 .5,E5 .5,D5 .5,A4 1,F4 1|D5 1.5,C5 .5,A4 .5,G4 1.5|D4 2,D4 2';
  const X = 'F4 .5,n:D4 .5,F4 .5,n:G4 .5,A4 .5,n:C5 .5,A4 .5,n:G4 .5|F4 .5,n:D4 1.5,D4 1,r 1', Y = 'D5 .5,n:C5 .5,A4 .5,n:G4 .5,C5 .5,n:C5 .5,D5 .5,n:D5 .5|C5 .5,n:A4 1.5,A4 1,r 1', Z = Y.replace('A4 1,r 1', 'G4 1,r 1');      // Erdő, erdő: X Y Z X
  const c1 = 'A4 .5,-D5 1.5,-F5 1,-A5 1', c2 = 'A4 1,-D5 1,-F5 1,-A5 1', c3 = '|-G5 .5,-F5 1.5,-E5 .5,-D5 1.5|-C5 1.5,-F5 .5,-E5 .5,-D5 1.5|-D5 .5,-A4 1.5,A4 1,r 1', CSITARI = [c1 + c3, c2 + c3, 'A5 .5,A5 1.5,-A#5 .5,-A5 1.5|-D5 .5,D5 1.5,-G5 2|C6 .5,-A#5 1.5,-A5 .5,-F5 1.5|-E5 1,-D5 1,-A4 1,r 1', c2 + c3].join('|');

  // ---- koto 2 ----
  const XT = 'D3 .5,A3_ .5,F3 .5,C4_ .5,A3 .5,F4_ .5,C4 .5,D4_ .5|D4 .5,A3_ .5,D3 .5,A3_ .5,D3 .5,A3_ .5', YT = 'D4 .5,A3_ .5,C4 .5,G3_ .5,A3 .5,C4_ .5,G3 .5,D4_ .5|F3 .5,C4_ .5,A3 .5,C4_ .5,F3 .5,C4_ .5', ZT = YT.replace(/F3 \.5,C4_ \.5$/, 'C4 .5,G3_ .5'), up = ',A4 .5,C5 .5', down = ',A4 .5,G4 .5', stamp = ',D3! .5,D3! .5';

  return bend(piece({
    id: 'lanchid', title: 'Lánchíd', scene: 'budapest', even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [4, 0, 15.9], rough: 20,
    players: [flute(.33)],
    sections: [
      // Dusk. The bell of the tram, the river; on the other bank somebody hums Erdő, erdő, half as fast as it will be danced
      { name: 'far', bpm: 124, bar: 6, mark: 'p', one: [wide(2, 'r 1,F4 .5,D4 .5,F4 .5,G4 .5|A4 .5,C5 .5,A4 .5,G4 .5,F4 .5,D4 .5|r 1,D4 1,r 1'), wide(2, 'r 3|r 1,f:A3_ 1,r 1|r 1,n:A3_ 1,r 1')],
        two: [wide(2, 'A5_ .25,A5_ .25,r 2.5|r 3|r 2,F5_ .5,D5_ .5'), wide(2, 'D3 1,A3_ 1,D4_ 1|F3 1,C4_ 1,A3_ 1|D3 1,A3_ 1,r 1')], band: [rests(3, 6)] },
      // A Vidrócki híres nyája. In its pauses somebody calls into the forest: F D
      { name: 'herd', bpm: 124, bar: 6, mark: 'mp', one: [wide(2, VIDROCKI), wide(2, 'n:A3_ 1,f:D3_ 1,r 1|n:G3_ 1,f:D4_ 1,r 1|n:D4_ 1,f:A3_ 1,r 1|n:D4_ 1,f:G3_ 1,r 1|n:C4_ 1,f:A3_ 1,r 1|n:C4_ 1,r 1,f:A3_ 1|n:D3_ 1,r 1,f:A3_ 1|n:A3_ 1,f:D3_ 1,r 1')],
        two: wide(2, 'D4 1,A3_ 1,G3_ 1|C4 1,A3_ 1,F5_ .5,D5_ .5|G3 1,D4_ 1,r .5,G3_ .5|G3 1,C4_ 1,C5_ .5,A4_ .5|F3 1,C4_ 1,A3_ 1|C4 1,G3_ 1,F3_ 1|A3 1,G3_ 1,A3_ 1|D3 1,A3_ 1,F5_ .5,D5_ .5'), band: [rests(8, 6)] },
      // Csillagok, csillagok. Star after star, lamp after lamp: under the long notes koto 2 climbs the chain
      { name: 'stars', bpm: 124, bar: 6, mark: 'mp', one: [wide(1.5, CSILLAGOK), wide(1.5, 'n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1,f:C4_ 1.5,f:G3_ 1.5|n:A3_ 2,r 2|n:A3_ 2,n:G3_ 2|n:D4_ 2,n:A3_ 2|n:C4_ 1,r 3|n:A3_ 1,f:D4_ 1,n:G3_ 2|n:D4_ 2,n:D4_ 1,f:A3_ 1|n:C4_ 2,n:A3_ 2|n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1.5,f:G3_ 1,f:C4_ 1.5|n:A3_ 2,r 2')],
        two: wide(1.5, 'D3 1,A3_ 1,F3 1,C4_ 1|G3 1,G4_ 1,C4 1,C5_ 1|D3 .5,A3_ .5,F4_ .5,G4_ .5,A4_ .5,C5_ .5,D5_ 1'
          + '|F3 1,A3_ 1,C4 .5,G4_ .5,C4_ .5,G4_ .5|G3 .5,G4_ .5,D4_ .5,G4_ .5,D4 .5,A4_ .5,F4_ .5,A4_ .5|F3 .5,A3_ .5,C4_ .5,D4_ .5,F4_ .5,G4_ .5,C5_ .5,D5_ .5'
          + '|F3 .5,C4_ .5,A3_ .5,C4_ .5,C4 .5,G4_ .5,C4_ .5,G4_ .5|G3 .5,D4_ .5,G4_ .5,C4_ .5,A3 .5,D4_ .5,F4_ .5,D4_ .5|F3 .5,F5_ .5,D5_ .5,C5_ .5,A4_ .5,C4_ .5,D4_ .5,A3_ .5'
          + '|D3 1,A3_ 1,F3 .5,C4_ .5,A3_ .5,C4_ .5|G3 .5,D4_ .5,G4_ .5,C4_ .5,C4 .5,G3_ .5,C4_ .5,G3_ .5') + '|D3 .75,A3_ .75,F4_ .75,A4_ .75,D3_ 1,D3_ 1,D3_ 1', band: [rests(12, 6)] },
      // The vizsla stands still, one paw up: one tone is held, a heart beats. Then a heel, its answer, and off
      { name: 'point', bpm: 124, mark: 'p', one: ['A4w 4|F4 .5,n:D4 1.5,D4 2|C5 .5,n:A4 1.5,A4 2|F4 .5,n:D4 1.5,D5 .5,n:C5 .5,A4 .5,n:G4 .5', 'r 4|r 4|r 2,f:C4_ 2|r 4'],
        two: 'D3_ 1,D3_ 1,D3_ 1,D3_ 1|D3 .5,A3_ .5,D3 .5,A3_ .5,D3 .5,A3_ .5,D3 .5,A3_ .5|F3 .5,C4_ .5,F3 .5,C4_ .5,F3 .5,C4_ .5,F3 .5,C4_ .5|D3 .5,A3_ .5,D3 .5,A3_ .5,G3 .5,C4_ .5,A3 .5,C4_ .5', band: [rests(4, 4)] },
      // Erdő, erdő, de magas a teteje: the whole tune, plain. The bass climbs the tree with it, D F A C D, and comes down again
      { name: 'dance', bpm: 124, mark: 'mf', one: [bars(X, Y, Z, X), 'n:D3_ 2,f:A3_ 2|r .5,f:D3_ 1.5,r 2|n:D4_ 2,n:C4_ 1,n:D4_ 1|r .5,f:A3_ 1.5,r 2|n:D4_ 2,n:C4_ 1,n:D4_ 1|r .5,f:A3_ 1.5,r 2|n:D3_ 2,f:A3_ 2|r .5,f:D3_ 1.5,r 2'],
        two: bars(XT + up, YT + up, ZT + down, XT + stamp), band: [rests(8, 4)] },
      // Two banks: over the dance another song comes across the water, A csitári hegyek alatt, and both fit. In its third line koto 1 sings along
      { name: 'banks', bpm: 124, one: [bars(Z, X, Z, X, 'A4 .5,n:A4 1.5,A4^1@.07 .5,n:A4 1.5|D4 .5,n:D4 1.5,G4 2|C5 .5,n:A4^1@.07 1.5,A4 .5,n:F4 1.5|E5 1,D5 1,A4 1,r 1', Z, X), 'n:D4_ 2,n:C4_ 1,n:D4_ 1|r .5,f:A3_ 1.5,r 2|n:D3_ 1.5,f:G3_ .5,n:A3_ .5,f:C4_ .5,f:A3_ .5,f:G3_ .5|r .5,f:D3_ 1.5,r 2|n:D4_ 2,n:C4_ 1,n:D4_ 1|r .5,f:A3_ 1.5,r 2|n:D3_ 1.5,f:G3_ .5,n:A3_ .5,f:C4_ .5,f:A3_ .5,f:G3_ .5|r .5,f:D3_ 1.5,r 2|n:D3_ 1,f:D4_ 1,f:D3_ 1,f:D4_ 1|n:G3_ 1,f:D4_ 1,n:D4_ 1,f:G3_ 1|r 1,f:C4_ 1,r 1,f:D3_ 1|n:A3_ 1,n:A3_ 1,n:A3_ 1,r 1|n:D4_ 2,n:C4_ 1,n:D4_ 1|r .5,f:A3_ 1.5,r 2|n:D3_ 1.5,f:G3_ .5,n:A3_ .5,f:C4_ .5,f:A3_ .5,f:G3_ .5|r .5,f:D3_ 1.5,r 2'],
        two: bars(ZT + down, XT + stamp, ZT + down, XT + stamp, 'D3 .5,A3_ .5,F3 .5,A3_ .5,D3 .5,A3_ .5,F3 .5,A3_ .5|G3 .5,D4_ .5,G3 .5,D4_ .5,G3 .5,D4_ .5,G3 .5,D4_ .5|F3 .5,D4_ .5,D3 .5,D4_ .5,F3 .5,D4_ .5,F3 .5,A3_ .5|A3 .5,C4_ .5,A3 .5,D4_ .5,A3 .5,C4_ .5,A4 .5,C5 .5', ZT + down, XT + stamp), band: [CSITARI] },
      // Everybody: one voice after the other joins Erdő, erdő, each with its own version; then its first line broad, a heel click that is also the old close A C D, the last chord
      { name: 'all', bpm: 124, mark: 'f', one: [bars(Y, Z, 'F4 1,D4 1,F4 1,G4 1|A4 1,C5 1,A4 1,G4 1|F4 1,D4 3|D4 1,n:A4 .5,C5 1,n:A4 .5,>1-13 1|D5+n:D4+f:A4 4|r 4'), 'r 4|r 4|n:D4_ .5,f:C4_ .5,f:A3_ .5,f:G3_ .5,n:C4_ .5,f:C4_ .5,n:D4_ .5,f:D4_ .5|f:C4_ .5,n:A3_ 1.5,f:G3_ 2|n:D3_ 1,f:D3_ 1,n:D3_ 1,n:G3_ 1|n:A3_ 1,n:C4_ 1,n:A3_ 1,n:G3_ 1|r 1,n:D3_ 3|n:D3_ 1,r 3|r 4|n:D5° 4'],
        two: ['G4 .5,F4 .5,D4 .5,C4 .5,F4 .5,F4 .5,G4 .5,G4 .5|F4 .5,D4 1.5,D4 1,A4 .5,C5 .5|' + bars(ZT + down, 'D3! .5,A3 .5,F3! .5,A3 .5,A3! .5,D4 .5,C4! .5,G3 .5|D4! .5,A3 .5,C4! .5,G3 .5,A3! .5,D4 .5,G3! .5,D4 .5|F3! .5,C4 .5,D3! .5,A3 .5,D4! .5,A3 .5,G3! .5,A3 .5|D3! 1,A4 .5,C5 1,A4 .5,C5 1|D3+A3! 1,D4 .5,A4 .5,D5 .5,A5 1.5|A4° 4'), 'G3! 2,F3! 2|F3! 2,D3! 2|' + rests(8, 4)],
        band: ['r 4|r 4|D6 .5,-C6 .5,-A5 .5,-G5 .5,C6 .5,C6 .5,D6 .5,D6 .5|C6 .5,-A5 1.5,-G5 1,r 1|F5 1,-D5 1,-F5 1,-G5 1|-A5 1,-C6 1,-A5 1,-G5 1|F5 1,-D5 3|D5 1,A5 .5,-C6 1,-A5 .5,-C6 1|D6 2,-A5w 2|-D5w> 3.5,r .5'] },
    ],
  }), { far: [[0, 108], [18, 112]], herd: [[0, 112], [6, 118], [22, 114], [24, 114], [32, 118], [48, 106]], stars: [[0, 99], [54, 116], [60, 114], [72, 96]], point: [[0, 96], [16, 104]], dance: [[0, 104], [32, 117]], banks: [[0, 117], [32, 123], [64, 124]], all: [[0, 124], [16, 122], [24, 110], [28, 98], [32, 88], [36, 76], [40, 72]] },
    [['stars', 0], ['stars', 48, 'mf'], ['point', 0], ['point', 12, 'mf']]);
}

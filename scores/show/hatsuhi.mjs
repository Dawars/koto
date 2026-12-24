// Hatsuhi, the first sunrise. From one low string to the whole sky, and then a ball game: a tune that is thrown back and forth.
// Everything comes out of a chain of fifths, D A E B F#. In the dark the tune has a hole where the F# belongs; the sun fills it.
export const hook = ['town', 0, 8];
export default function ({ piece, bend, strings, bars, rests }) {
  const ONE = strings('D3 A3 B3 D4 E4 F#4 A4 B4 D5 E5 F#5 A5 B5'), TWO = strings('D3 G3 A3 B3 D4 E4 F#4 A4 B4 D5 E5 F#5 A5');
  // The tune, eight bars: a a' b a''. Each a: two throws of a fifth, a tumble, two claps.
  const THROW = 'D4 .5,n:A4 1.5,E4 .5,n:B4 1.5', SUN = 'F#5 .5,n:E5 .5,D5 .5,n:B4 .5,A4+n:A3 1,A4+n:A3 1', HOME = 'E5 .5,n:D5 .5,B4 .5,n:A4 .5,D5+n:D4 1,D5+n:D4 1';
  const LIFT = 'A4 .5,n:E5 1.5,B4 .5,n:F#5 1.5', HALF = 'A5 .5,n:F#5 .5,E5 .5,n:D5 .5,E5+n:E4 1,E5+n:E4 1', CLOSE = 'F#5 .5,n:E5 .5,B4 .5,n:A4 .5,D5+n:D4 1,D5+n:D4 1';
  const FLY = 'r 1,f:D4_ .5,f:A3_ .5,r 1,f:E4_ .5,f:A3_ .5', FLY2 = 'r 1,f:A4_ .5,f:D4_ .5,r 1,f:B4_ .5,f:D4_ .5', STILL = 'r 4';      // under the throws, on Every note: the feathers
  // koto 2 under it: a low string on 1 and 3, two light strokes after each
  const T1 = 'G3! 1,D4_ .5,D4_ .5,A3! 1,E4_ .5,E4_ .5', T2 = 'B3! 1,F#4_ .5,D4_ .5,A3! 1,A3! 1', T4 = 'A3! 1,E4_ .5,A3_ .5,D3! 1,D3! 1', T5 = 'D3! 1,A3_ .5,A3_ .5,G3! 1,D4_ .5,D4_ .5', T6 = 'A3! 1,A3_ .5,F#4_ .5,A3! 1,A3! 1', T8 = 'B3! 1,G3! .5,D4_ .5,D3! 1,D3! 1';
  return bend(piece({
    id: 'hatsuhi', title: 'Hatsuhi', scene: 'newyear', even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [7, 0, 15.9],
    sections: [
      { name: 'night', bpm: 124, mark: 'mp',      // the tune at half its speed; on the first beat of its second bar nobody plays: the hole. Two soft strokes: two bows
        one: ['D3! 2,D3! .5,n:A3 1.5|D3! .5,n:A3 1.5,E4 .5,n:B4 1.5|r 1,D5 .5,n:B4 .5,A4 1,A4 1|D3 4', 'r 4|r 4|r 4|r 3,f:A4° 1'],
        two: 'r 4|r 4|r 2,D3 1,D3 1|r 1,D4 .5,B3 .5,A3 1,A3 1' },
      { name: 'edge', bpm: 124, mark: 'mp',      // from B up: a third, a fourth, a step more (pressed), and with the next bar line the fifth
        one: ['n:D4 .5,A4 1.5,n:E4 .5,B4 1.5|r 1,D5 .5,n:B4 .5,A4 1,B4 1|n:E4 .5,B4 1.5,n:B4 .5,D5 1.5|n:E4 .5,B4 1.5,n:B4 .5,E5 1.5|n:E4 .5,B4 .5,n:B4 .5,E5 .5,n:B4 .5,E5^1@.5 1.5', 'r 1,f:D3_ 1,r 1,f:A3_ 1|f:D3_ 1,r 3|r 1,f:A3_ .5,f:D3_ .5,r 1,f:A3_ .5,f:D3_ .5|r 1,f:A3_ .5,f:D3_ .5,r 1,f:A3_ .5,f:D3_ .5|r 4'],
        two: 'D3 1,A3_ 1,A3 1,E4_ 1|D3 1,D4_ 1,A3 1,E4_ 1|A3 .5,D3_ .5,A3_ .5,D3_ .5,B3 .5,D3_ .5,A3_ .5,D3_ .5|A3 .5,D3_ .5,A3_ .5,D3_ .5,E4 .5,A3_ .5,D4_ .5,A3_ .5|A3 .5,D3 .5,B3 .5,A3 .5,E4 .5,A3 .5,D4 .5,A4 .5' },
      { name: 'sun', bpm: 124, mark: 'f',      // the F# at last; then once more, with the G under it: now the ground can be seen. The tumble of the tune in long notes, and two claps
        one: ['D3/A3/E4/B4/F#5! 1,n:*F#5 3|D4/A4/F#5! 2,E5 1,D5 1|B4 2,A4+n:A3 1,A4+n:A3 1|B3/E4/E5! 3,D5 1|B4 1,A4 1,D5+n:D4 1,D5+n:D4 1', 'r 4|r 4|r 1,n:F#4_ .5,f:D4_ .5,r 2|r 1,n:B3_ .5,f:E4_ .5,n:A4_ .5,f:E4_ .5,r 1|r 4'],
        two: 'D3/A3/D4/D5! 1,D3 .5,A3 .5,D4 .5,E4 .5,A4 .5,D4 .5|G3/D4/B4! 1,G3 .5,D4 .5,A3 .5,E4 .5,B3 .5,D4 .5|B3! .5,F#4 .5,B3 .5,D4 .5,A3! 1,A3! 1|G3! .5,E4 .5,B4 .5,E4 .5,A3 .5,E4 .5,B3 .5,E4 .5|G3! .5,D4 .5,A3! .5,E4 .5,D3! 1,D3! 1' },
      { name: 'town', bpm: 124, mark: 'mf', one: [bars(THROW, SUN, THROW, HOME, LIFT, HALF, THROW, CLOSE), bars(FLY, STILL, FLY, STILL, FLY2, STILL, FLY, STILL)], two: bars(T1, T2, T1, T4, T5, T6, T1, T8) },
      { name: 'game', bpm: 124,      // the throws get shorter: two beats each, then one, then half a beat; and one flies up out of sight
        one: ['D4! .5,n:A4 1.5,r 2|F#5! .5,n:E5 .5,D5 .5,n:B4 .5,r 2|r 2,E4! .5,n:B4 1.5|r 2,r .5,n:D5 .5,D5!+n:D4 1|F#5! .5,n:E5 .5,r 1,A4! 1,r 1|D5! .5,n:B4 .5,r 1,E4! 1,r 1|D4!+n:D3 1,E4!+n:A3 1,A4!+n:A3 1,B4!+n:B3 1|n:D5! .5,A5 3.5',
          'r 2,f:A3_ 1,f:A3_ 1|r 2,n:A3_ 1,r 1|n:D3_ 1,f:D3_ 1,r 2|n:A3_ 1,f:E4_ 1,n:D3_ 1,r 1|r 1,n:B3_ .5,f:F#4_ .5,r 1,n:A3_ .5,f:E4_ .5|r 1,n:D3_ .5,f:A3_ .5,r 1,n:A3_ .5,f:B3_ .5|r 4|r 4'],
        two: ['r 2,E4! .5,B4! 1.5|r 2,r .5,A4! .5,A4! 1|D4! .5,A4! 1.5,r 2|E5! .5,D5! .5,B4! .5,A4! .5,r 2|r 1,D5! .5,B4! .5,r 1,A4! 1|r 1,A4! .5,F#4! .5,r 1,E4! 1|r .5,A4! .5,r .5,B4! .5,r .5,E5! .5,r .5,F#5! .5|D3! .5,A3_ .5,D4_ .5,A3_ .5,D3 .5,A3_ .5,D4_ .5,A3_ .5',
          'G3! 1,D4_ .5,D4_ .5,A3! 1,r 1|B3! 1,F#4_ .5,D4_ .5,A3! 1,A3! 1|G3! 1,r 1,A3! 1,E4_ .5,E4_ .5|A3! 1,r 1,D3! 1,A3 1|B3! 1,r 1,A3! 1,r 1|G3! 1,r 1,A3! 1,r 1|G3! 2,D3! 2|r 4'] },
      { name: 'kites', bpm: 124, mark: 'mp',      // it flies so high that everybody looks up, and there are the kites; nobody thinks of the shuttlecock until it falls
        one: ['A5 1.5,E5 1.5,F#5 1|B4 3,D5 1|A4 1.5,B4 1.5,D5 1|E5 3,F#5 1|A5 1.5,E5 1.5,F#5 1|B4 2,>13-1 2|D3 1,r 1,F#5 .5,n:F#5 .5,r 1|E5 .5,n:E5 .5,r 1,A4+n:A3 1,A4+n:A3 1',
          'r 2,n:D4_ .5,f:A3_ .5,r 1|r .5,n:F#4_ .5,f:D4_ .5,n:B3_ .5,f:D4_ .5,f:F#4_ .5,r 1|r 2,n:D4_ .5,f:B3_ .5,r 1|r .5,n:A4_ .5,f:E4_ .5,n:A3_ .5,f:E4_ .5,f:A4_ .5,r 1|r 2,n:D4_ .5,f:A3_ .5,r 1|r .5,n:D4_ .5,f:B3_ .5,r .5,r 2|r 4|r 4'],
        two: 'D3! .5,A3_ .5,D4_ .5,A3 .5,D4_ .5,A3_ .5,D4 .5,A3_ .5|B3! .5,F#4_ .5,D4_ .5,B3 .5,F#4_ .5,D4_ .5,F#4 .5,D4_ .5|G3/D4 .5,B3_ .5,D4_ .5,G3 .5,D4_ .5,B3_ .5,D4 .5,B3_ .5|A3! .5,E4_ .5,B3_ .5,A3 .5,E4_ .5,A3_ .5,A4 .5,E4_ .5|D3! .5,A3_ .5,D4_ .5,A3 .5,D4_ .5,A3_ .5,D4 .5,A3_ .5|G3! .5,D4_ .5,B3_ .5,D4_ .5,A3 1,A3_ 1|D3 1,A3_ 1,D3 1,D5 .5,D5 .5|A3 1,B4 .5,B4 .5,A3 1,A3 1' },
      { name: 'once more', bpm: 124, mark: 'mp',      // two shuttlecocks: koto 2 throws while koto 1 catches; and this time one throw more
        one: [bars(THROW, SUN, LIFT, HALF, 'r .5,A4 .5,r .5,B4 .5,r .5,E5 .5,r .5,F#5 .5', 'r .5,A5 .5,r .5,B5 2.5'), bars(FLY, STILL, STILL, STILL, 'n:D3_ 1,f:A3_ 1,n:A3_ 1,f:B3_ 1', 'n:D3_ 1,f:A3_ 1,r 2')],
        two: ['r 4|D4! .5,A4! 1.5,E4! .5,B4! 1.5|F#5! .5,E5! .5,B4! .5,A4! .5,D5! 1,D5! 1|D4! .5,A4! 1.5,E4! .5,B4! 1.5|D4! 1,E4! 1,A4! 1,B4! 1|D5! 1,E5! 1,r 2',
          'G3! 1,D4_ .5,D4_ .5,A3! 1,E4_ .5,E4_ .5|B3! 1,r 1,A3! 1,r 1|D3! 1,r 1,G3! 1,G3 1|A3! 1,r 1,A3! 1,r 1|G3! 1,r 1,D3! 1,r 1|D3! 1,A3 1,A3 .5,D4 .5,E4 .5,A4 .5'] },
      { name: 'all', bpm: 124, mark: 'f',      // everybody has the tune; koto 1 an octave higher at first
        one: ['D5+n:D4 .5,n:A5 1.5,E5+n:E4 .5,n:B5 1.5|F#5+n:F#4 .5,n:E5 .5,D5+n:D4 .5,n:B4 .5,A4+n:A3 1,A4+n:A3 1|D3/A3/D4 .5,n:A4 1.5,A3/E4 .5,n:B4 1.5|' + HOME, bars(STILL, STILL, FLY, STILL)],
        two: ['D4! .5,A4 1.5,E4! .5,B4 1.5|F#4! .5,E4 .5,D4 .5,B3 .5,A3 1,A3 1|D4! .5,A4 1.5,E4! .5,B4 1.5|A3! 1,E4 1,D3! 1,D3! 1', 'G3! 1,D4 .5,D4 .5,A3! 1,E4 .5,E4 .5|B3! 1,r 3|G3! 1,D4 .5,D4 .5,A3! 1,E4 .5,E4 .5|r 4'] },
      { name: 'bow', bpm: 124, mark: 'f',      // broader and broader; two claps, a bow, and the chord of the sunrise
        one: [bars(LIFT, HALF, 'D3/A3/D4 .5,n:A4 1.5,A3/E4 .5,n:B4 1.5', 'F#5+n:F#4 1,E5+n:E4 1,B4+n:B3 1,A4+n:A3 1', 'D5+n:D4 1,D5+n:D4 1,>13-1 2', 'D3/A3/E4/B4/F#5 4', 'r 4'), bars(FLY2, STILL, FLY, STILL, STILL, STILL, 'n:D5° 4')],
        two: bars(T5, T6, T1, 'B3! .5,D4 .5,A3! .5,A3 .5,G3! .5,D4 .5,A3! .5,E4 .5', 'D3! 1,D3! 1,A3 2', 'D3/A3/D4/D5 1,D3 .5,A3 .5,E4 .5,B4 .5,F#5 1', 'A4° 4') },
    ],
  }), { night: [[0, 60], [16, 64]], edge: [[0, 64], [20, 84]], sun: [[0, 85], [20, 96]], town: [[0, 96], [32, 108]], game: [[0, 108], [32, 117]], kites: [[0, 117], [32, 118]], 'once more': [[0, 118], [24, 124]], all: [[0, 124], [16, 122]], bow: [[0, 121], [4, 117], [8, 109], [12, 99], [16, 88], [20, 77], [24, 69], [28, 66]] },
  [['edge', 0], ['edge', 18, 'mf'], ['sun', 12], ['game', 28], ['once more', 8]]);
}

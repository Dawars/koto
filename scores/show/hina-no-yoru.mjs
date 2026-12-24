// Hina no yoru 雛の夜, the night of the dolls. Task: a small tune climbs the steps of the doll stand, each time it begins one string higher, and at the top sit emperor and empress.
// The tune is one move of the hand: a hop onto the step (with a hole while both feet are in the air), then two steps and a bow. hop(4) begins on string 4, hop(5) one string higher; the bow ends on the string where the next hop begins. A hop down ends a verse.
export const hook = ['first steps', 0, 4];
export default function ({ piece, bend, strings, flute, sangen, bass, bars, times, rests, up, soft, plain }) {
  const ONE = strings('E3 B3 C4 E4 F#4 G4 B4 C5 E5 F#5 G5 B5 D6'), TWO = strings('D3 E3 G3 A3 B3 C4 D4 E4 F#4 G4 B4 D5 E5');
  const hop = s => `s${s} 1,s${s + 3} .5,n:s${s + 2} .5,r .5,s${s + 4} .5,r 1`, bow = s => `s${s + 3} 1,s${s + 3} 1,r .5,n:s${s + 2} .5,s${s + 1} 1`, down = s => `s${s + 3} 1,s${s + 2} .5,n:s${s + 1} .5,r .5,s${s} .5,r 1`;
  // the same with small quick steps before the hop, and one step struck again, upwards
  const HOP = s => `s${s} .5,f:s${s + 1}_ .25,f:s${s + 2}_ .25,s${s + 3} .5,n:s${s + 2} .5,r .5,s${s + 4} .5,r 1`, BOW = s => `s${s + 3} 1,s${s + 3} .5,f:s${s + 3}- .5,r .5,n:s${s + 2} .5,s${s + 1} 1`;
  const CLOCK = 'E5p 1,B4p 1,E5p 1,B4p 1', drum = (a, b, c, d, e = d) => `${a}! 1,${b}_ 1,${c}_ 1,${d}_ .5,${e}_ .5`, pon = (a, b, c, d, e = d) => `${a}! 1,${b} 1,${c}! 1,${d} .5,${e} .5`;      // koto 2: the clock; a toy drum, four quarters, the last one twice as quick; and the same with a stroke into the hole of the tune
  const sway = (a, b, c, d, e, f, g, h) => `${a}! .5,${b}_ .5,${c}_ .5,${d}! .5,${e}_ .5,${f}_ .5,${g}! .5,${h}_ .5`;      // three and three and two, as the fans go
  return bend(piece({
    id: 'hina-no-yoru', title: 'Hina no yoru', scene: 'dolls', even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 14.9],
    sections: [
      { name: 'lamps', bpm: 104, mark: 'p', one: 'r 4|E3 2,E3 2|r .5,C5 .5,r 1.5,C5 .5,n:C5 .5,r .5', two: bars(times(2, CLOCK), 'E5p 1,B4p 1,E5p 1,E4p 1') },
      { name: 'first steps', bpm: 104, mark: 'mp',
        one: [bars(hop(4), bow(4), hop(5), bow(5), hop(6), bow(6), down(5), 'E4 2,>1-12 2'), 'r 3,f:B3_ .5,f:E3_ .5|r 4|r 3,f:B3_ .5,f:C4_ .5|r 4|r 3,f:C4_ .5,f:E4_ .5|r 4|r 3.5,f:B3_ .5|r 4'],
        two: bars(drum('E3', 'B3', 'E4', 'B3'), drum('E3', 'G3', 'E4', 'B3'), drum('D3', 'C4', 'F#4', 'D4', 'A3'), drum('G3', 'C4', 'D4', 'B3', 'D4'), drum('C4', 'G4', 'E4', 'G4', 'C4'), drum('B3', 'E4', 'G4', 'E4', 'B3'), drum('A3', 'B3', 'F#4', 'B3'), drum('E3', 'B3', 'E4', 'B3')) },
      { name: 'company', bpm: 104, mark: 'mf',
        one: [bars(HOP(5), BOW(5), HOP(6), BOW(6), HOP(7), down(7)), 'n:B3_ 1,r 3|r 4|n:C4_ 1,r 3|r 4|n:E3_ 1,r 3|r 3.5,f:B3_ .5'],
        two: bars(drum('D3', 'C4', 'F#4', 'D4', 'A3'), drum('G3', 'C4', 'D4', 'B3', 'D4'), drum('C4', 'G4', 'E4', 'G4', 'C4'), drum('B3', 'E4', 'G4', 'E4', 'B3'), drum('E3', 'B3', 'E4', 'B3'), drum('A3', 'B3', 'F#4', 'B3')) },
      { name: 'fans', bpm: 104, mark: 'mp',
        one: ['E5 1.5,F#5 1.5,B4 1|C5^2~ 4|B4 1.5,C5 1.5,G4 1|F#4w 3,B4 1|E5+n:E4 1.5,F#5+n:F#4 1.5,G5+n:G4 1|F#5+n:F#4 1.5,C5^2~ 2.5|B4+n:B3 1.5,G4 1.5,F#4 1|E4 4',
          'r 1,f:B4_ .5,r 2.5|r 2.5,n:G4_ .5,f:E4_ .5,f:G4_ .5|r 1,f:G4_ .5,r 2.5|r 2.5,n:B3_ .5,f:E4_ .5,f:B3_ .5|r 1,f:C5_ .5,r 2.5|r 2.5,f:F#4_ .5,r 1|r 1,f:E4_ .5,r 2.5|r 4'],
        two: bars(sway('E3', 'B3', 'G4', 'B3', 'E4', 'G4', 'E4', 'B3'), sway('C4', 'G4', 'E4', 'G3', 'E4', 'G4', 'C4', 'E4'), sway('G3', 'D4', 'B3', 'G4', 'D4', 'B3', 'G3', 'D4'), sway('D3', 'A3', 'D4', 'A3', 'D4', 'F#4', 'B3', 'D4'),
          sway('C4', 'G4', 'E4', 'B3', 'E4', 'G4', 'C4', 'E4'), sway('D3', 'A3', 'F#4', 'A3', 'F#4', 'A3', 'D4', 'F#4'), sway('B3', 'E4', 'G4', 'E4', 'B3', 'E4', 'B3', 'D4'), drum('E3', 'B3', 'E4', 'B3')) },
      { name: 'corridor', bpm: 104,
        one: bars(HOP(6), bow(6), 's7 1,s10 .5,n:s9 .5,r 2', 'E3 2,B3 2', 'E3 2,B3 2', 'r 2.5,s11 .5,r 1'),
        two: bars(drum('C4', 'G4', 'E4', 'G4', 'C4'), 'B3! 1,E4_ 1,E3 1,B3_ 1', 'E3 1,B3_ 1,E5p+E3 1,B4p 1', times(3, CLOCK)) },
      { name: 'up', bpm: 104, mark: 'mf', one: bars(BOW(7), HOP(8), BOW(8)), two: bars(drum('D3', 'F#4', 'A3', 'C4'), drum('A3', 'E4', 'C4', 'E4'), drum('B3', 'E4', 'G4', 'B3')) },
      { name: 'top', bpm: 104, mark: 'f',
        one: [bars(HOP(9), BOW(9), HOP(9), down(9), 'E5+n:E4 1.5,F#5+n:F#4 1.5,G5+n:G4 1', 'F#5+n:F#4 1.5,F#5/B5/D6 2.5', 'B5+n:B4 1.5,G5+n:G4 1.5,F#5+n:F#4 1', 'E5+n:E4 2,E3! 2'), 'n:E4_ 1,r 3|n:B3_ 1,r 3|n:E4_ 1,r 3|n:B3_ 1,r 3|r 1,f:C5_ .5,r 2.5|r 2.5,f:F#4_ .5,f:B4_ .5,f:F#4_ .5|r 1,f:F#4_ .5,r 2.5|r 4'],
        two: bars(pon('C4', 'G4', 'E4', 'C4', 'G4'), pon('D3', 'D4', 'A3', 'D4', 'F#4'), pon('G3', 'D4', 'B3', 'D4', 'G4'), pon('E3', 'B3', 'E4', 'G4', 'B3'), sway('C4', 'G4', 'E4', 'B3', 'E4', 'G4', 'C4', 'E4'), sway('D3', 'A3', 'F#4', 'A3', 'D4', 'F#4', 'D4', 'A3'), sway('B3', 'D4', 'F#4', 'B3', 'D4', 'F#4', 'B3', 'D4'), drum('E3', 'B3', 'E4', 'B3')) },
      { name: 'first light', bpm: 104, mark: 'mf', one: bars('E5 1,B5 .5,n:G5 .5,C5 1,G5 .5,n:F#5 .5', 'B4 1,F#5 .5,n:E5 .5,G4 1,E5 .5,n:C5 .5', hop(5)),
        two: 'E3! .5,B3_ .5,E4_ .5,B3_ .5,C4! .5,G4_ .5,E4_ .5,B3_ .5|B3! .5,F#4_ .5,D4_ .5,B3_ .5,C4! .5,G4_ .5,E4_ .5,G4_ .5|D3! 1,C4_ 1,F#4_ 1,D4_ .5,D4_ .5' },
      { name: 'places', bpm: 104, mark: 'mp', one: ['E4 1,B4 .5,n:G4 .5,C5 2|B4 1,B4 1,G4 1,F#4 1|C5 1,B4 .5,n:G4 .5,F#4w 2|E3/B3/E4 4|r 4', 'n:E3_ 1,r 3|r 2,n:B3_ 1,r 1|r 2,n:B3_ 2|r 4|n:E4° 4'],
        two: bars(drum('E3', 'B3', 'E4', 'B3'), drum('E3', 'G3', 'E4', 'B3'), 'A3! 1,E4_ 1,B3! 1,F#4_ 1', 'E3+B3! 1,E4 1,B4p 1,E5p 1', 'B4° 4') },
    ],
  }), { lamps: [[0, 96]], 'first steps': [[0, 96], [32, 100]], company: [[0, 100], [24, 102]], fans: [[0, 102], [16, 98], [32, 98]], corridor: [[0, 98], [8, 96]], up: [[0, 96], [12, 103]], top: [[0, 103], [8, 104]], 'first light': [[0, 104], [12, 100]], places: [[0, 98], [4, 92], [8, 82], [12, 68], [16, 62], [20, 62]] },
  [['corridor', 2], ['corridor', 8, 'p'], ['corridor', 21, 'p'], ['up', 0], ['first light', 4], ['places', 8, 'mp'], ['places', 12, 'mf']]);
}

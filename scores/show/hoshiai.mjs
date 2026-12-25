// Hoshiai 星合, the meeting of the stars. Two kotos, one tune: they share it across the river of heaven and never strike together, until they meet in the middle.
export const hook = ['across', 0, 6];
export default function ({ piece, bend, strings, bars }) {
  const ONE = strings('G3 A3 B3 D4 E4 G4 A4 B4 D5 E5 G5 A5 B5'), TWO = strings('D3 E3 G3 A3 B3 C4 D4 E4 G4 A4 B4 D5 E5');
  // The tune has the form of a poem on a strip of paper: lines of 5, 7, 5, 7 and 7 notes, one bar each. Koto 1 has the fives and koto 2 the sevens. The last line is the first one with its hole closed, and it goes home to G. It is not heard before the meeting.
  // The rhythm of the fives, 2 2 3 2 3 eighths, is the tuning G A B D E read as time (2 2 3 2 3 half steps). It can follow itself half a bar or one eighth later and no two strokes fall together: the magpies.
  return bend(piece({
    id: 'hoshiai', title: 'Hoshiai', scene: 'stars', even: true, expressed: true, strings: ONE, second: TWO, bar: 6, taste: [4, 0, 17.9],
    sections: [
      { name: 'dusk', bpm: 156, mark: 'mp',
        one: 'r .5,D5 1,B4 1.5,r 3|r .5,G5 1,E5 1.5,r 3',
        two: 'D3 .5,r 2.5,D3 .5,D4! 1,B3! 1.5|A3 .5,r 2.5,A3 .5,G4! 1,E4! 1.5' },
      { name: 'across', bpm: 156, mark: 'mf',      // koto 2 answers an octave lower, from the far bank, and the second time from as high as the question
        one: bars(
          'B4+n:E4 1,A4 1,E4 1.5,D5 1,B4 1.5', 'r .5,f:B4_ 1,n:D5_ 1,f:B4_ 2.5,n:G4_ .5,f:A4_ .5',
          'B4+n:E4 1,A4 1,E4 1.5,G5 1,E5 1.5', 'r .5,f:B4_ 1,n:D5_ 1,f:G5_ 2.5,n:G4_ .5,f:A4_ .5',
          'B4+n:E4 1,A4 1,E4 1.5,D5 1,B4 1.5', 'r .5,f:D4_ 1,n:B3_ 1,f:D4_ 2.5,n:B3_ .5,f:D4_ .5',
          'E5+n:A4 1,D5 1,A4 1.5,G5 1,E5 1.5', 'r .5,f:E4_ 1,n:G3_ 1,f:E4_ 3.5'),
        two: bars(
          'r 1.5,E3_ 1.5,G3!+C4! 2.5,D3_ .5', 'G3! 1,A3! 1,D4! 1,B3! .5,A3 .5,G3 .5,E3! 1.5',
          'r 1.5,C4_ 1.5,E3!+A3! 2.5,D3_ .5', 'G3! 1,A3! 1,D4! 1,E4! .5,D4 .5,B3 .5,A3! 1.5',
          'r 1.5,E3_ 1.5,G3!+C4! 2.5,D4_ .5', 'G4!+B3 1,A4! 1,D5! 1,B4!+E3 .5,A4 .5,G4 .5,E4! 1.5',
          'r 1.5,C4_ 1.5,E3!+A3! 2.5,D4_ .5', 'G4!+C4 1,A4! 1,D5! 1,E5!+D3 .5,D5 .5,B4 .5,D5! .5,A3 .5,E4_ .5') },
      { name: 'river', bpm: 156, mark: 'mp',      // the second tune: long notes, each the crest of a wave that koto 2 rolls in just before it. Its F sharp is on no string: it has to be pressed for
        one: bars(
          'E5^2@3+n:E4 4.5,D5+n:D4 1.5', 'B4 3,n:E4_ .5,f:G4_ .5,f:A4_ .5,n:G4_ 1.5', 'D5^2@3+n:D4 4.5,B4+n:G4 1.5', 'A4 3,n:D4_ .5,f:E4_ .5,f:G4_ .5,n:E4_ 1.5',
          'E5^2@1.5+n:E4 3,A5+n:A4 3', 'G5+n:G4 3,D5+n:D4 3', 'E5+n:E4 1.5,D5 1.5,B4 1.5,D5 1.5', 'A4 3,n:D4_ .5,f:E4_ .5,f:G4_ .5,n:E4_ 1.5'),
        two: bars(
          'r .5,E4_ .5,A4_ .5,B4_ .5,A4_ .5,E4_ .5,A3 .5,E4_ .5,A4_ .5,r .5,E3 .5,B3_ .5', 'r .5,E4_ .5,G4_ .5,A4_ .5,G4_ .5,E4_ .5,r 2,C4 .5,G4_ .5',
          'r .5,E4_ .5,G4_ .5,A4_ .5,G4_ .5,E4_ .5,C4 .5,E4_ .5,G4_ .5,r .5,D3 .5,A3_ .5', 'r .5,D4_ .5,E4_ .5,G4_ .5,E4_ .5,D4_ .5,r 2,A3 .5,E4_ .5',
          'r .5,A4_ .5,E4_ .5,A4_ .5,A3 .5,E4_ .5,r .5,E4_ .5,A4_ .5,E4_ .5,B3 .5,D4_ .5', 'r .5,G4_ .5,D4_ .5,G4_ .5,B3 .5,D4_ .5,r .5,B3_ .5,D4_ .5,G4_ .5,C4 .5,G4_ .5',
          'r .5,E4_ .5,G4_ .5,r .5,C4 .5,E4_ .5,r .5,C4_ .5,E4_ .5,r .5,D3 .5,A3_ .5', 'r .5,D4_ .5,E4_ .5,G4_ .5,E4_ .5,D4_ .5,r 2,D3 .5,A3_ .5') },
      { name: 'magpies', bpm: 156, mark: 'p',      // the hook climbs, each time from the last two notes of the time before; koto 2 follows half a bar behind, then one eighth
        one: bars(
          'A4 1,G4 1,D4 1.5,B4 1,A4 1.5', 'B4 1,A4 1,E4 1.5,D5 1,B4 1.5', 'D5 1,B4 1,G4 1.5,E5 1,D5 1.5', 'E5 1,D5 1,A4 1.5,G5 1,E5 1.5',
          'E5+f:E4 1,D5+f:D4 1,A4+f:A3 1.5,G5+f:G4 1,E5+f:E4 1.5', 'G5+n:G4 1,E5+f:E4 1,B4+f:B3 1.5,A5+n:A4 1,G5+f:G4 1.5', 'A4+n:A3 1,D5+f:D4 1,B4+n:B3 1,E5+f:E4 1,D5+n:D4 1,G5+f:G4 1', 'A5+n:A4 3,>1-13 3'),
        two: bars(
          'r 3,A3 1,G3 1,D3 1', 'r .5,B3 1,A3 1.5,B3 1,A3 1,E3 1', 'r .5,D4 1,B3 1.5,D4 1,B3 1,G3 1', 'r .5,E4 1,D4 1.5,E4 1,D4 1,A3 1',
          'r .5,E4 1,D4 1,A3 .5,D3 1,G4 1,E4 .5,D3 .5', 'r .5,G4 1,E4 1,B3 .5,D3 1,A4 1,G4 .5,D3 .5', 'r .5,A3 1,D4 1,B3 1,E4 1,D4 1,G4 .5', 'r .5,>13-1 5.5') },
      { name: 'meeting', bpm: 156, mark: 'f',
        one: bars(
          'B4+n:B3 1,A4+n:A3 1,E4 1.5,D5+n:D4 1,B4+n:B3 1.5', 'G4+n:G3 1,A4+n:A3 1,D5+n:D4 1,B4+n:B3 .5,f:A4 .5,f:G4 .5,E4 1.5',
          'B4+n:B3 1,A4+n:A3 1,E4 1.5,G5+n:G4 1,E5+n:E4 1.5', 'G4+n:G3 1,A4+n:A3 1,D5+n:D4 1,E5+n:E4 .5,f:D5 .5,f:B4 .5,A4+n:A3 1.5',
          'B4+n:B3 1,A4+n:A3 1,E4 1,D5+n:D4 1,B4+n:B3 1,A4+n:A3 1', 'G4+n:G3 3,>1-13 3'),
        two: bars(
          'D3/G3/B3+B4! 1,A3+A4! 1,E3+E4! 1,D3+G3! .5,D4+D5! 1,B3+B4! 1.5', 'G3+G4! 1,A3+A4! 1,D4+D5! 1,B3+B4! .5,A4 .5,G4 .5,E3+E4! 1.5',
          'B3+B4! 1,A3+A4! 1,E3+E4! 1,G3+C4! .5,G4! 1,E4+E5! 1.5', 'G3+G4! 1,A3+A4! 1,D4+D5! 1,E4+E5! .5,D5 .5,B4 .5,A3+A4! 1.5',
          'B3+B4! 1,A3+A4! 1,E3+E4! 1,D4+D5! 1,B3+B4! 1,A3+A4! 1', 'D3+G3! 1,D4 .5,G4 .5,B4 .5,D5 .5,*D4+G4 3') },
      { name: 'sky', bpm: 156, mark: 'f',      // the river tune over the hook, and at the end the highest string
        one: bars(
          'E5^2@3+n:E4 1.5 4.5,f:A5_ .5,f:G5_ .5,f:A5_ 2,D5+n:D4 1.5', 'B4+n:B3 6', 'D5^2@3+n:D4 1.5 4.5,f:G5_ .5,f:B4_ .5,f:G5_ 2,B4+n:B3 1.5', 'A4+n:A3 6',
          'E5^2@1.5+n:E4 1.5 3,f:A4_ .5,f:D5_ .5,f:A4_ .5,A5+n:A4 3', 'G5+n:G4 1.5,f:B4_ .5,f:D5_ .5,f:G5_ .5,D5+n:D4 3', 'B4+n:B3 1,A4+n:A3 1,E4 1,D5+n:D4 1,G5+n:G4 1,A5+n:A4 1', 'B5+n:B4 3,>13-1 3'),
        two: bars(
          'C4! .5,G4 .5,E4 .5,A4 .5,E4 .5,C4 .5,A3! .5,E4 .5,B4 .5,A4 .5,E4 .5,C4 .5', 'B3+B4! 1,A4! 1,E4! 1,E3+B3 .5,D5! 1,B4! 1.5',
          'G3! .5,D4 .5,B3 .5,G4 .5,D4 .5,B3 .5,C4! .5,E4 .5,A4 .5,G4 .5,E4 .5,C4 .5', 'D3+A4! 1,A4! 1,D5! 1,D3+E5! .5,D5 .5,B4 .5,A4! 1.5',
          'A3! .5,E4 .5,A4 .5,D4! .5,A4 .5,D4 .5,D3! .5,A3 .5,D4 .5,A4 .5,D4 .5,A3 .5', 'B3! .5,D4 .5,G4 .5,B4 .5,G4 .5,D4 .5,G3! .5,B3 .5,D4 .5,G4 .5,D4 .5,B3 .5',
          'B3+B4! 1,A3+A4! 1,E3+E4! 1,D4+D5! 1,G4! 1,A4! 1', 'D3/G3/D4/B4! 3,D5 .5,B4 .5,A4 .5,G4 .5,E4 .5,D4 .5') },
      { name: 'parting', bpm: 156, mark: 'mf',      // each has the other's song now: koto 2 asks and koto 1 answers. Then the last line torn in two: one has its beginning, the other its end
        one: bars('r 1.5,n:D4_ 1.5,n:G3_ 2.5,f:B3_ .5', 'G4 1,A4 1,D5 1,B4 .5,f:A4 .5,f:G4 .5,E4 1.5', 'r 1.5,n:D4_ 1.5,n:A3_ 2.5,f:D4_ .5', 'G4 1,A4 1,D5 1,E5 .5,f:D5 .5,f:B4 .5,A4 1.5', 'r 3,n:D4_ 1.5,n:A4_ 1.5', 'D5 1,B4 1,A4 4'),
        two: bars('B3! 1,A3! 1,E3! 1.5,D4! 1,B3! 1.5', 'r 1.5,D4_ 1,B3_ 2.5,D4_ 1', 'B3! 1,A3! 1,E3! 1.5,G4! 1,E4! 1.5', 'r 1.5,G3_ 1,D4_ 2.5,D3_ 1', 'B3! 1,A3! 1,E3! 4', 'r 3,D3_ 1.5,A3_ 1.5') },
      { name: 'next year', bpm: 156, mark: 'mf',      // and whole, together. The pressed F sharp, which always fell back, leads home at last
        one: bars('B4+n:B3 1,A4+n:A3 1,E4 1,D5+n:D4 1,B4+n:B3 1,A4+n:A3 1', 'G4+n:G3 3,E5^2@1.5 3', 'G4/B4/D5/G5 6', 'r 6'),
        two: bars('B3 1,A3 1,E3 1,D4 1,B3 1,A3 1', 'D3+G3 1.5,D4 1.5,C4 1.5,D4 1.5', 'D3/G3/D4/G4 6', 'D5° 6') },
    ],
  }), { dusk: [[0, 132]], across: [[0, 138], [48, 144]], river: [[0, 144]], magpies: [[0, 140], [48, 156]], meeting: [[0, 156]], sky: [[0, 156], [42, 156]], parting: [[0, 150], [24, 132], [36, 117]], 'next year': [[0, 114], [6, 102], [12, 90], [24, 78]] },
    [['magpies', 0, 'f'], ['parting', 0], ['parting', 30, 'mp']]);
}

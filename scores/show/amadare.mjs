// Amadare, drops from the eaves. Drops fall in threes over a beat in fours, and a calm tune walks between them.
export const hook = ['drops', 0, 8];
export default function ({ piece, bend, strings, flute, bars, rests, up }) {
  // Both kotos have F and E. As long as it rains koto 1 leaves four strings alone: 5 (E) and 11 to 13 (E G A). Koto 2: the bass on six strings below, the drops on six above.
  const ONE = strings('G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 E5 G5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 G4 E5 F5 G5 A5 C6 D6');
  // The count: two drops and a hole, four times, then four in a row (hi-to-tsu, fu-ta-tsu, mit-tsu, yot-tsu, a-ma-da-re: 3 3 3 3 4). Three pairs step down, the fourth jumps back up and falls a fifth. In the rain it stops on F and hangs there; in the sun it stands a fifth higher and comes home to C.
  const COUNT = ['D5 .5,n:A4 .5,r .5,C5 .5,n:G4 .5,r .5,A4 .5,n:F4 .5', 'r .5,D5 .5,n:G4 .5,r .5,C5 .5,n:A4 .5,G4 .5,n:F4 .5'];
  const OCTAVES = ['f:D4_ .5,r 1,f:C4_ .5,r 1,f:A3_ .5,r .5', 'r .5,f:D4_ .5,r 1,f:C4_ .5,r 1.5'];
  // The tune: that fall of a fifth, slowly, two steps up again, early for the next bar, so that its first beat stays open as in the count, and two notes down. In the sun it lies one string higher.
  const line = (a, b, c, d, e, f) => `${a} 1.5,${b} 1.5,n:${c} .5,${d} .5|r 1.5,${e} 1,${f} 1.5`, high = (a, b, c, d, e) => `${a} 1.5,${b} 1.5,n:${c} .5,${d} .5|r 1.5,${e} 2.5`, slow = (a, b, c, d) => `${a} 1,${b} 1,${c} 1,${d} 1`;
  const RAIN = [line('D5', 'G4', 'A4', 'C5', 'A4', 'G4'), line('C5', 'F4', 'G4', 'A4', 'G4', 'F4'), high('D5', 'G4', 'A4', 'C5', 'D5'), slow('C5', 'A4', 'G4', 'F4')];
  const SUN = [line('E5+n:E4', 'A4', 'C5', 'D5', 'C5', 'A4'), line('D5', 'G4', 'A4', 'C5', 'A4', 'G4'), high('E5', 'A4', 'C5', 'D5', 'G5'), slow('D5', 'C5', 'A4', 'G4')];
  // what the player adds in the holes from Normal on: in the first and in the second bar of a line
  const holes = (a, b) => `r 1,n:${a}_ 1.5,f:${b}_ 1.5`, open = (a, b) => `n:${a}_ 1,f:${b}_ 3`;
  // Koto 2: rings in the holes of the count; under the tune the drops themselves, as pairs and as four in a row
  const RINGS = ['r 1,D6_ 1.5,C6_ 1.5', 'A5_ 1.5,D6_ 2.5'], put = (s, how = '_') => s.split(' ').map(x => x === '.' ? 'r .5' : `${x}${how} .5`).join(','), low = (a, b, c = 'A3') => `${a} 2,${b}_ 1,${c}_ 1`;
  const F1 = [put('D6 A5 . C6 G5 . A5 F5', 'p_'), put('. D6 G5 . D6 C6 A5 G5', 'p_')], F2 = [put('C6 A5 . A5 F5 . G5 F5', 'p_'), put('. A5 F5 . D6 C6 A5 G5', 'p_')], F4 = [put('C6 A5 . C6 G5 . A5 F5', 'p_'), put('. A5 F5 . D6 A5 G5 F5', 'p_')];      // falling, for the rain, with the bare finger
  const S1 = [put('G5 C6 . A5 D6 . G5 D6', 'p_'), put('. A5 D6 . G5 A5 C6 D6')], S2 = [put('A5 D6 . G5 C6 . E5 A5', 'p_'), put('. G5 C6 . E5 G5 A5 C6')], S4 = [put('A5 D6 . G5 C6 . G5 D6', 'p_'), put('. G5 C6 . E5 G5 A5 C6')];      // rising, for the sun; the four in a row with the pick, where the tune holds still
  const DOUBLE = 'r .5,A5_ .5,F5_ .5,r .5,D6_ .25,A5_ .25,C6_ .25,G5_ .25,A5_ .25,F5_ .25,G5_ .25,F5_ .25';      // it begins to pour: four in a row, each struck twice as often
  // The downpour: whoever walked now runs. The tune in the rhythm of the count, 3 3 3 3 4 in one bar; between its notes the string it knocks at. Then the knocking alone, then the count itself, twice as fast.
  const run = (heads, knock, last) => heads.split(' ').map((h, i) => `${h} .25,f:${i ? knock : 'A4'} .25,r .25`).join(',') + ',' + last.split(' ').map((x, i) => `${['', 'f:', 'n:', 'f:'][i]}${x} .25`).join(',');
  const RUN = [run('D5 G4 A4 C5', 'D5', 'D5 C5 A4 G4'), run('C5 F4 G4 A4', 'C5', 'C5 A4 G4 F4'), run('D5 G4 A4 C5', 'D5', 'D5 C5 A4 C5')], KNOCK = 'D5 .25,f:A4 .25,r .25,D5 .25,f:A4 .25,r .25,D5 .25,f:G4 .25,r .25,D5 .25,f:G4 .25,r .25,D5 .25,f:C5 .25,n:A4 .25,f:C5 .25';
  const POUR = 'D5 .25,f:A4 .25,r .25,C5 .25,f:G4 .25,r .25,A4 .25,f:F4 .25,r .25,D5 .25,f:G4 .25,r .25,C5 .25,f:A4 .25,n:G4 .25,f:F4 .25';
  const fill = (a, b, c, d) => `r .5,${a}_ .75,${b}_ .75,${c}_ .75,${d}_ 1.25`;
  return bend(piece({
    id: 'amadare', title: 'Amadare', scene: 'rain', even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 8], players: [flute(.33)],
    sections: [
      { name: 'eaves', bpm: 96, mark: 'mp', one: bars('D5 3.5,C5 .5', 'r 2,A4 2', COUNT),
        two: [bars('r 1,D6_ 3', 'r .5,C6_ 2.5,A5_ 1', RINGS), bars(rests(2, 4), 'D3_ 4', 'G3_ 4')], band: [rests(4, 4)] },
      { name: 'drops', bpm: 96, mark: 'mf', one: [bars(COUNT, RAIN[0], COUNT, line('C5', 'F4', 'G4', 'A4', 'G4', 'D4')), bars(OCTAVES, holes('C4', 'A3'), open('C4', 'D4'), OCTAVES, holes('C4', 'A3'), open('D4', 'A3'))],
        two: [bars(RINGS, F1, RINGS, F2[0], put('. A5 F5 . C6 A5 G5 F5', 'p_')), bars(low('D3', 'D4'), low('G3', 'C4', 'G3'), low('F3', 'C4'), low('A3', 'D4'), low('D3', 'D4'), low('G3', 'C4', 'G3'), low('F3', 'C4', 'G3'), low('D3', 'A3', 'D3'))], band: [rests(8, 4)] },
      { name: 'between', bpm: 96, one: [bars(RAIN, 'r 1.5,A4 1.5,>10-6 1'), bars(holes('D4', 'G3'), open('C4', 'D4'), holes('C4', 'A3'), open('D4', 'A3'), holes('D4', 'G3'), open('D4', 'G3'), rests(2, 4))],
        two: [bars(F1, F2, F1, F4[0], DOUBLE), bars(low('G3', 'D4', 'D4'), low('A3', 'C4'), low('F3', 'C4', 'C4'), low('D3', 'A3', 'D4'), low('G3', 'D4', 'D4'), low('D3', 'A3', 'D4'), low('F3', 'C4'), low('A3', 'C4'))], band: [rests(8, 4)] },
      { name: 'downpour', bpm: 96, mark: 'mf', one: [bars(COUNT, RUN, KNOCK, POUR, COUNT[0]), bars(OCTAVES, rests(6, 4))],
        two: [bars('r 1,D6_ .25,A5_ .25,r 1,C6_ .25,G5_ .25,r 1', 'A5_ .25,F5_ .25,r 1,D6_ .25,G5_ .25,r 2', fill('D6', 'G5', 'A5', 'C6'), fill('C6', 'F5', 'G5', 'A5'), fill('D6', 'G5', 'A5', 'C6'), fill('D6', 'D6', 'D6', 'D6'), fill('D6', 'C6', 'A5', 'D6'), RINGS[0]),
          bars('D3 1,A3_ 1,D4_ 1,A3_ 1', 'G3 1,D4_ 1,C4_ 1,G3_ 1', 'F3 1,D4_ 1,F3 1,A3_ 1', 'A3 1,C4_ 1,A3 1,C4_ 1', 'G3 1,D4_ 1,G3 1,D4_ 1', 'A3 1,C4 1,D4 1,G4 1', 'D3! 1,D4 1,A3 1,C4 1', 'G3 2,D4_ 1,A3_ 1')], band: [rests(8, 4)] },
      { name: 'one drop', bpm: 96, mark: 'mp', one: bars(RAIN[3], 'r 1,F4 3', 'F4 4'), two: bars('F3_ 2,C4_ 2', 'D3_ 2,A3_ 2', 'C4_ 2,G3_ 2'), band: [rests(3, 4)] },
      { name: 'sun', bpm: 96, mark: 'mp', one: [bars(SUN, 'C5 3,>7-13 1'), bars(holes('C4', 'G3'), open('C4', 'A3'), holes('D4', 'G3'), open('G3', 'C4'), holes('C4', 'A3'), open('D4', 'G3'), 'n:D4_ 1,f:C4_ 1,n:A3_ 1,f:G3_ 1', 'n:C4_ 4')],
        two: [bars(S1, S2, S1, S4), bars(low('G3/C4', 'G4', 'C4'), low('F3', 'C4'), low('G3', 'D4', 'D4'), low('C4', 'G4', 'C4'), low('A3', 'C4', 'A3'), low('G3', 'D4', 'G3'), 'F3 2,A3_ 1,G3 1', low('C4', 'G3', 'C4'))], band: [rests(8, 4)] },
      { name: 'last drops', bpm: 96, mark: 'mf', one: [bars(up(bars(COUNT), 7), up(bars(COUNT), -5), 'G4 1,E4 1,D4 2', 'G3/C4/E4/G4/C5 4', 'r 2,E5p 2'), bars(up(bars(OCTAVES), 7), rests(5, 4))],
        two: [bars('r 1,A5_ 1.5,G5_ 1.5', 'E5_ 1.5,A5_ 2.5', 'r 1,A5_ 1.5,G5_ 1.5', 'E5_ 1.5,A5_ 2.5', 'r .5,G5_ 1,E5_ 1.5,D6_ 1', 'r 1,G4_ 1,E5_ 1,G5_ 1', 'C6_ 4'), bars(low('F3', 'A3', 'C4'), low('C4', 'G3', 'G3'), low('F3', 'A3', 'C4'), low('C4', 'C4', 'A3'), 'D3 2,G3 2', 'G3+C4! 4', 'r 4')], band: [rests(7, 4)] },
    ],
  }), { eaves: [[0, 80], [16, 86]], drops: [[0, 86], [32, 88]], between: [[0, 88], [32, 92]], downpour: [[0, 92], [16, 96], [24, 95], [32, 86]], 'one drop': [[0, 86], [12, 74]], sun: [[0, 74], [16, 86], [28, 88], [32, 86]], 'last drops': [[0, 86], [8, 78], [16, 66], [20, 58], [28, 54]] },
    [['downpour', 12], ['downpour', 20, 'f'], ['downpour', 25], ['sun', 0], ['sun', 16, 'f'], ['sun', 28], ['last drops', 8], ['last drops', 17, 'mp'], ['last drops', 20, 'f']]);
}

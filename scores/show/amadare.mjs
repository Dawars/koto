// Amadare, drops from the eaves. Drops fall in threes over a beat in fours, and calm tunes walk between them.
export const hook = ['drops', 0, 8];
export const about = {
  title: 'Amadare 雨だれ, drops from the eaves', by: 'Our own piece for two kotos and shakuhachi, written on 25 December 2026',
  about: 'Rain at a pond in June, and a hundred people under the eaves who count the drops: hi-to-tsu, fu-ta-tsu, mit-tsu, yot-tsu, a-ma-da-re. The drops fall in threes over a beat in fours, and calm tunes walk between them. In the rain there is no half step. When the clouds open an F becomes an E, and everything stands higher.',
  parts: {
    eaves: ['The eaves', 'Three single drops, each with its ring on the pond, and then the count for the first time.'],
    drops: ['One, two, three, four', 'The count, a tune in the gaps between the drops, the count from another string, and the answer, with the shakuhachi.'],
    between: ['Between the drops', 'The shakuhachi sings in long notes. The two kotos share the drops under it; then koto 1 joins the song.'],
    downpour: ['The downpour', 'Umbrellas up, heads down. The count is heard from under the umbrella, the tune runs, and it knocks at the clouds.'],
    'one drop': ['One drop', 'Only one is left, on F, and nobody breathes.'],
    sun: ['The sun', 'The E. The tune one string higher, with the shakuhachi an octave above. The umbrellas are closed.'],
    'last drops': ['The last drops', 'Everybody counts once more, then koto 2 alone, then all very slowly, and somebody sings over it to the end.'],
  },
};
export default function ({ piece, bend, strings, flute, bars, rests }) {
  // Both kotos have the same notes in the middle, so that they can share a figure, and both have F and E. As long as it rains nobody touches an E; koto 1 also leaves its three highest strings alone, so the high D is a ceiling.
  const ONE = strings('G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 E5 G5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 E5');
  // A row of notes in half beats (or quarters), a dot is a hole; how: a sign for all of them
  const on = (text, how = '', unit = .5) => text.split('|').map(b => b.trim().split(/\s+/).map(x => x === '.' ? `r ${unit}` : `${x}${how} ${unit}`).join(',')).join('|');
  // The count: two drops and a hole, four times, then four in a row (hi-to-tsu, fu-ta-tsu, mit-tsu, yot-tsu, a-ma-da-re: 3 3 3 3 4). Three pairs step down, the fourth jumps back up. Each time it comes from another string, another hand or at another speed.
  const COUNT = on('D5 n:A4 . C5 n:G4 . A4 n:F4 | . D5 n:G4 . C5 n:A4 G4 n:F4'), AGAIN = on('D5t3 n:A4 . C5t2 n:G4 . A4t3 n:F4 | . D5t3 n:G4 . C5t2 n:A4 G4 n:F4'), FROM_C = on('C5t2 n:G4 . A4t3 n:F4 . G4t2 n:D4 | . C5t2 n:F4 . A4t3 n:G4 F4 n:D4');
  // Its rings: the same string a moment later as a harmonic, an octave higher. LOW_COUNT: how koto 2 counts at the end, first along with koto 1, then alone
  const RINGS = 'r 1,D5°_ 1.5,C5°_ 1.5|A4°_ 1.5,D5°_ 2.5', RINGS_C = 'r 1,C5°_ 1.5,A4°_ 1.5|G4°_ 1.5,C5°_ 2.5', LOW_COUNT = how => on('A4 E4 . G4 D4 . E4 C4 | . A4 D4 . G4 E4 D4 C4', how);
  // The first tune takes the fall of a fifth out of the count, goes two steps up again, early for the next bar, and two notes down. Under it the rain falls only into its gaps
  const TUNE = 'D5 1.5,G4t2 1.5,n:A4 .5,C5 .5|r 1.5,A4 1,G4w 1.5', ANSWER = 'C5 1.5,F4t2 1.5,n:G4 .5,A4 .5|r 1.5,G4t2 1,D4 1.5';
  const SUN = 'E5+n:E4 1.5,A4t3 1.5,n:C5 .5,D5 .5|r 1.5,C5t2 1,A4w 1.5|D5t2 1.5,G4t2 1.5,n:A4 .5,C5 .5|r 1.5,A4t3 1,G4w 1.5|E5 1.5,A4t3 1.5,n:C5 .5,D5 .5|r 1.5,G5!+n:G4 2.5|D5t2 1,n:C5v1 1,A4 1,G4t2 1|C5w 3,>13-7 1';
  // The second tune climbs where the first falls: two fifths up, then down in steps and fourths. At the end it comes back a fifth higher.
  const SONG = 'F4^< 2,-C5 2|-G5w 3.5,r .5|D5 2,-F5 2|-C5w< 3.5,r .5|G4^< 2,-D5< 2|-A5w 3.5,r .5|F5< 3,-G5 1|-D5w 3,r 1', SONG_LOW = 'G3! 2,D4! 2|A4w! 4|F4t2! 3,G4t2! 1|D4! 3,>6-10 1';
  return bend(piece({
    id: 'amadare', title: 'Amadare', scene: 'rain', even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 8], players: [flute(.5)],
    sections: [
      { name: 'eaves', bpm: 96, mark: 'mp', one: bars('D5 3.5,C5 .5', 'r 2,A4w 2', COUNT),
        two: [bars('r 1,D5°_ 3', 'r .5,C5°_ 2.5,A4°_ 1', RINGS), 'r 4|r 4|D3_ 4|G3_ 4'], band: ['r 4|r 4|A4_^ 4|-C5_ 4'] },
      { name: 'drops', bpm: 96, mark: 'mf',
        one: [bars(AGAIN, TUNE, FROM_C, ANSWER),
          bars(on('f:D4 . . f:C4 . . f:A3 . | . f:D4 . . f:C4 . . .', '_'), on('. . n:A3 . . f:C4 . . | . n:D4 . . . . . f:G3', '_'), on('f:C4 . . f:A3 . . f:G3 . | . f:C4 . . f:A3 . . .', '_'), on('. . n:A3 . . f:G3 . . | . n:C4 . . . . . f:A3', '_'))],
        two: [bars(RINGS, on('. C4 . . D4 . . . | F4 . C4 . D4 . A3 .', 'p_'), RINGS_C, on('. C4 . . C4 . . . | F4 . A3 . C4 . G3 .', 'p_')), 'D3 2,D4_ 1,A3_ 1|G3 2,C4_ 1,G3_ 1|F3_ 4|A3_ 4|G3 2,C4_ 1,G3_ 1|A3 2,D4_ 1,A3_ 1|F3_ 4|D3_ 4'],
        band: ['-D5_> 3,r 1|r 4|r 4|r 1,C5_ 1,-D5_ 1.5,r .5|r 4|r 4|C6_ 1.5,-F5_ 1.5,-G5_ .5,-A5_ .5|=A5_ 1.5,-G5_ 1,-D5_ 1,r .5'] },
      { name: 'between', bpm: 96, mark: 'mp',
        one: [bars(on('A4 . n:C4 G4 . f:A3 F4 . | f:D4 A4 . n:C4 G4 . D4 . | A4 . n:D4 G4 . f:A3 F4 . | f:C4 A4 . n:C4 G4 . D4 .', 'p_').replace(/(^|[|,])([A-G]#?\d)p_/g, '$1$2p') /* the first drop of each three is for Easy, too */, SONG_LOW), bars(rests(4, 4), 'r 1,n:C4_ 1.5,f:A3_ 1.5|r 1.5,n:D4_ 1.5,f:C4_ 1|r 1,n:C4_ 1.5,f:A3_ 1.5|r 1.5,n:A3_ 2.5')],
        two: [on('. C4 . . C4 . . C4 | . . D4 . . F4 . C4 | . F4 . . D4 . . C4 | . . D4 . . F4 . C4 | D5 A4 . C5 G4 . A4 F4 | . D5 G4 . C5 A4 G4 F4 | C5 G4 . A4 F4 . G4 D4 | . C5 F4 . A4 G4 F4 D4', 'p_'), 'F3 2,F3_ 2|G3 2,G3_ 2|D3 2,A3_ 2|A3 2,C4_ 2|G3 2,G3_ 2|F3 2,C4_ 2|A3 2,A3_ 2|D3 4'],
        band: [SONG] },
      { name: 'downpour', bpm: 96, mark: 'mp',
        one: [bars(on('D4 . . C4 . . A3 . | . D4 . . C4 . G3 .', 'p'), on('D5 f:A4 . G4 f:D5 . A4 f:D5 . C5 f:D5 . D5 f:C5 n:A4 f:G4 | C5 f:A4 . F4 f:C5 . G4 f:C5 . A4 f:C5 . C5 f:A4 n:G4 f:F4 | D5 f:A4 . G4 f:D5 . A4 f:D5 . C5 f:D5 . D5 f:C5 n:A4 f:C5', '', .25), on('D5 f:A4 . D5 f:A4 . D5 f:G4 . D5 f:G4 .', '', .25) + ',D5^1~ 1', on('D5 f:A4 . C5 f:G4 . A4 f:F4 . D5 f:G4 . C5 f:A4 n:G4 f:F4', '', .25), 'D5^2~ 1.5,C5 1.5,A4 1'),
          bars('r 1,n:D5_ .25,f:A4_ .25,r 1,n:C5_ .25,f:G4_ .25,r 1|n:D5_ .25,f:G4_ .25,r 1,n:D5_ .25,f:A4_ .25,r 2', rests(3, 4), 'r 3.25,f:C5_ .25,n:A4_ .25,f:C5_ .25', rests(1, 4), 'r .5,n:A4 1.5,n:G4 1.5,n:F4 .5')],
        two: [bars(on('. A3 . . G3 . . F3 | . . G3 . . A3 . F3', 'p'), '*F3+C4 2,*F3+C4 2|*A3+D4 2,*A3+D4 2|*G3+D4 2,*G3+D4 2|*A3+D4 1,*C4+F4 1,*D4+G4 1,*F4+A4 1|*D3+A3 2,*D3+A3 2|*G3+D4 1.5,r .5,C5°_ 2'), 'D3 4|G3 4|r 4|r 4|r 4|r 4|r 4|r 4'],
        band: ['r 4|r 4|F5_< 4|-A5_< 3.5,r .5|r 2,C6_< 2|-D6_w 3.5,r .5|D6_< 2,-C6_ 1,-A5 1|-G5> 3,r 1'] },
      { name: 'one drop', bpm: 96, mark: 'p', one: 'C5 1,A4t3 1,G4 1,F4 1|r 1,F4w 3', two: ['r .5,C5°_ 1,A4°_ 1,G4°_ 1,F4°_ .5|r 2,F4°_ 2', 'F3_ 4|G3_ 4'], band: ['C5_< 4|=C5_ 4'] },
      { name: 'sun', bpm: 96, mark: 'mf', one: [SUN, 'r 4|n:C4_ 4|r 4|n:G3_ 4|r 4|n:D4_ 4|n:D4_ 1,f:C4_ 1,n:A3_ 1,f:G3_ 1|n:C4_ 4'],
        two: ['G3/C4/G4 2,G4°_ 2|r 3,C5°_ .5,A4°_ .5|r 4|r 3,A4°_ .5,G4°_ .5|r 4|r 2,G4°_ 2|r 4|r 1.5,C5°_ 2.5', 'r 4|F3 2,C4_ 2|G3 2,D4_ 2|C4 2,G4_ 2|A3 2,C4_ 2|G3 2,D4_ 2|F3 2,A3_ 1,G3 1|C4 2,G4_ 2'],
        band: ['=C5_ 2,r 2|r 4|D6_ 1.5,-G5_ 1.5,-A5_ .5,-C6_ .5|=C6_ 1.5,-A5_ 1,-G5_ 1,r .5|E6_ 1.5,-A5_ 1.5,-C6_ .5,-D6_ .5|=D6_ 3.5,r .5|D6_ 1,-C6_ 1,-A5_ 1,-G5_ 1|-C6_w 3,r 1'] },
      { name: 'last drops', bpm: 96, mark: 'mp',
        one: [bars(on('A5 n:E5 . G5! n:D5 . E5 n:C5 | . A5 n:D5 . G5! n:E5 D5 n:C5'), 'A4w 3,C5t2 1|G4w 4', 'G4t2 1,E4 1,D4 2', 'G3/C4/E4/G4/C5 4', 'r 2,E5p 2')],
        two: [bars(LOW_COUNT('p_'), LOW_COUNT(''), 'r .5,G4°_ 1,E5p_ 1.5,D5p_ 1', 'G3+C4! 1,G4_ 1,C5_ 1,E5_ 1', 'G4°_ 2.5,E5°_ 1.5'), 'F3 4|G3 2,G3_ 2|A3 4|C4 2,C4_ 1,A3_ 1|D3 2,G3 2|r 4|r 4'],
        band: ['C5_ 2,-G5_ 2|-D6_> 2,r 2|A5_ 3,-C6_ 1|-G5_w 3.5,r .5|r 1,E5_ 1,-D5_ 1.5,r .5|G5w> 4|-C5_w 3.5,r .5'] },
    ],
  }), { eaves: [[0, 80], [16, 86]], drops: [[0, 86], [32, 88]], between: [[0, 88], [24, 90], [32, 90]], downpour: [[0, 90], [16, 96], [26, 96], [32, 86]], 'one drop': [[0, 85], [8, 76]], sun: [[0, 76], [12, 84], [24, 88], [32, 85]], 'last drops': [[0, 85], [8, 78], [16, 66], [20, 58], [28, 54]] },
    [['eaves', 8], ['drops', 4], ['drops', 12, 'f'], ['drops', 16], ['drops', 25, 'mp'], ['between', 0, 'p'], ['between', 18, 'mf'], ['between', 25], ['between', 30, 'p'], ['downpour', 6], ['downpour', 20, 'mf'], ['downpour', 22], ['one drop', 4], ['sun', 0, 'mp'], ['sun', 4, 'f'], ['sun', 8, 'mf'], ['sun', 18, 'f'], ['sun', 27], ['last drops', 18], ['last drops', 20, 'mf'], ['last drops', 22], ['last drops', 26, 'mp']]);
}

// Taketori, the bamboo cutter. Task: a tune that grows like the child, three notes and each time one more, until it is whole; then it rises out of reach.
export const hook = ['stalk', 12, 16];      // with five notes it is a tune already
export const about = {
  title: 'Taketori 竹取, the bamboo cutter', by: 'Our own piece for two kotos and shakuhachi, written on 25 December 2026',
  about: 'An old man cuts bamboo at night, and one stalk shines. The tune in it has three notes, then four, then five, until it is whole, like the child that grows in three months. Then she looks at the moon more and more often, they come down for her, and the tune rises out of reach.',
  parts: {
    stalk: ['The stalk', 'Two strokes of an axe and their echo. Then three notes, a half step down and a leap up: Ka-gu-ya. In each bar one note more, and the low string that answers goes up with them.'],
    child: ['The child', 'The whole tune. She is called three times, twice, and then the line walks up to the high A and home to D. Koto 2 grows with her, from two notes in a bar to eight; the shakuhachi comes with the first bright E.'],
    moon: ['The moon', 'She walks towards it, each time one string further, and he calls her name from below. The first time her D still bends down to his E flat, the second time it rises to E. The soft taps are the rabbit in the moon, pounding rice.'],
    cloud: ['The cloud', 'They come for her, and nothing has weight any more: no low string, a trembling A, harmonics. Her figure is upside down, a half step up and a leap down. Nobody can lift an arm.'],
    farewell: ['The farewell', 'Koto 2, the old man, has the first tune on the lowest strings, koto 1 already has the tune of the moon. Then both play the same nine notes, and only the last one is different: he falls back to A, she reaches the last string.'],
    lights: ['The lights', 'The axe, and only its echo. Her three notes, low and alone. Then everybody: the first tune in octaves, the tune of the moon above it, home to D, and lights that go up over all the strings.'],
  },
};
export default function ({ piece, bend, strings, flute, bars, rests }) {
  // Her name is one small figure: a half step down, then a leap. E♭ D and up to A, the earth; a fifth higher B♭ A and up to E, the moon; again a fifth higher F E, and back down to A. Only in the farewell the last leap goes up instead, to the last string.
  // So koto 1 is hirajōshi on D below (with E♭) and the same a fifth higher above (with E and F), and its strings end where the tune ends.
  const ONE = strings('D3 D#3 A3 D4 D#4 G4 A4 A#4 D5 E5 F5 A5 D6'), TWO = strings('D3 D#3 F3 G3 A3 A#3 C4 D4 E4 F4 G4 A4 D5');
  // The first tune: she is called three times, twice, and then the line walks, up to A and home by step ("child"). The second tune, the moon's ("moon"): the same way from A, but walked, and each time one string further, to D, to E, to F and A. It fits over the first one, bar by bar.
  // Under both there are bare fifths, nearly no thirds: it is not a sweet story. The high strings die away within a second, so their long notes are struck once more, softly, or the flute takes them over.
  // The first tune as the old man has it, an octave lower:
  const CALL = 'D#3! .5,D3! .5,A3w! 1.5,A#3! .5,A3! .5,E4! .5|r 1,F4! .5,E4! .5,A3w! 2', HIS = `${CALL}|D#3! .5,D3! .5,A3w! 1.5,A#3! .5,A3! .5,F4! .5|r 1,E4! 1,D4! 1,E4! 1|F4! 2,A4! 2|r 1,F4! 1,E4w! 2|${CALL}`, AXE = 'D3! .5,A3_ .5,r 1,D3! .5,A3_ .5,r 1';
  return bend(piece({
    id: 'taketori', title: 'Taketori', scene: 'kaguya', even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [1, 0, 7.9], players: [flute(.29)],
    sections: [
      // the axe and its echo; then a stalk shines. Three notes, four, five, and the string that answers goes up with them: D, E♭, F
      { name: 'stalk', bpm: 76, mark: 'mp', one: ['r 4|D#4 .5,D4 .5,A4w 3|D#4t1 .5,D4 .5,A4 1.5,A#4 1.5|D#4t1 .5,D4 .5,A4w 1.5,A#4 .5,A4 1', 'r 4|r 3,n:D4° 1|r 4|r 4'],
        two: bars(AXE, 'r 2,D3 .5,A3_ .5,r 1|r 2,D#3 .5,A#3_ .5,r 1|r 2,F3 1,C4_ 1'), band: [rests(4, 4)] },
      // she grows, and koto 2 with her: two notes in a bar, three, four, eight. The flute comes with the first bright E, up from the E♭
      { name: 'child', bpm: 76, mark: 'mp', one: ['D#4t1 .5,D4 .5,A4w 1.5,A#4 .5,A4 .5,E5 .5|r 1,F5 .5,E5 .5,A4^1~@.5 2 1.5|D#4t1 .5,D4 .5,A4 1.25,f:A4- .25,A#4t2 .5,A4 .5,F5 .5|r 1,E5 1,D5 1,E5t1 1|F5+n:A#4 1.5,n:F5- .5,A5+n:D5 1.5,n:A5- .5|r 1,F5 1,E5^1~@.3+n:A4 2 1.3|D5^1~@.3 2 1.3,A#4 1,A4v1 1|D#4+n:D#3 1.5,D4+n:D3 2.5',
        'r 4|r 3,f:D4_ 1|r 1.5,n:A3_ .5,r 2|r 1.5,n:A4_ .5,r .5,f:A4_ .5,r .5,f:A4_ .5|r 1,f:A4_ .5,r 1.5,f:D5_ .5,r .5|r 3,f:A4_ .5,f:E5- .5|r 2.5,f:G4_ .5,r .5,f:G4_ .5|r 4'],
        two: 'G3 2,D4 2|A3 2,E4 1,A3_ 1|A#3 1,F4_ 1,A#3_ 1,F4_ 1|A3 .5,E4_ .5,A3_ .5,E4_ .5,A3 1,E4_ .5,A3_ .5|F3 .5,C4_ .5,F4_ .5,C4_ .5,F3 .5,C4_ .5,F4_ .5,C4_ .5|G3 .5,D4_ .5,D4_ .5,G3_ .5,A3 1,E4_ .5,A3_ .5|G3 1,D4_ .5,G3_ .5,D#3 .5,A#3_ .5,F4_ .5,A#3_ .5|D#3 1.5,D3 .5,A3_ .5,D4_ .5,D3p .5,D3p_ .5',
        band: ['r 4|E5^_ 3.5,r .5|r 4|r 4|r .5,F5_ 1.5,-A5_ 2|r 2,E5_ 1.5,r .5|r 4|r 4'] },
      // autumn: the moon stands there from the first bar (the flute), and the rabbit in it pounds rice (koto 2, bare finger). She walks towards it; he calls her name from below. The first time her D still bends down to his E♭, the second time it rises to E
      { name: 'moon', bpm: 76, mark: 'mp', one: ['r 1,A4+n:D4 1,A#4 2|D5^1~@.25 4 .95|r 1,A4+n:D4 1,A#4 1,D5^2@.35 1 3|r 2,E5w 2|A4+n:D4 1,A#4 1,D5+n:G4 1,E5+n:A4 1|F5+n:D5 2,A5+n:A4 1.5,n:A5- .5', 'r 4|r 2.5,f:D4_ .5,f:A4_ 1|r 4|r 4|r 4|r 1,f:D5_ 1,r 2'],
        two: 'D3p .5,D3p_ .5,r 1,D3p_ .5,D3p .5,r 1|r 1,D#3! .5,D3! .5,A3w! 1,D3p_ .5,D3p .5|D3p_ .5,D3p .5,r 1,D3p .5,D3p_ .5,r 1|r 1,D#3! .5,D3! .5,A3w! 1,D3p_ .5,D3p .5|F3p .5,F3p_ .5,r 1,G3p_ .5,G3p .5,r 1|r 1,A#3! .5,A3! .5,E4w! 2',
        band: ['A5_> 4|r 4|r 4|E5 3,r 1|r 2,D5 1,-E5 1|-F5 1.5,r .5,A5> 2'] },
      // they come, and nothing has weight any more: no low string, a trembling A, harmonics, one tone of the flute. The figure is upside down: a half step up, and a leap down. Nobody can lift an arm. In the last bar his heart begins to beat again
      { name: 'cloud', bpm: 76, mark: 'p', one: ['>12-5 2,r 1,E5 1|F5 1,A#4 2,A4 1|A#4 1,D#4 2,D4 1|D#4 1,A4w 3', 'r 2,n:A4° 1,r 1|r 2,n:D4° 1,r 1|r 2,n:A3° 1,r 1|r 4'],
        two: '*A4 4|*A4 4|*A4 4|r 2,D3_ 1,D3 1', band: ['=A5 4|=A5 2,r 2|r 4|r 1,A5_> 2.5,r .5'] },
      // the farewell: he has the first tune on the lowest strings, she already the moon's. Then both have the same notes together, and only the last one is different
      { name: 'farewell', bpm: 76, mark: 'mf', one: ['r 1,A4- 1,A#4- 2|D5-+n:A4 4|r 1,A4- 1,A#4- 1,D5- 1|E5-+n:A4 4|A4- 1,A#4- 1,D5- 1,E5-+n:A4 1|F5- 2,A5-+n:A4 2|D#4t1 .5,D4 .5,A4 1.5,A#4 .5,A4 .5,E5 .5|r 1,F5 .5,E5 .5,D6!+n:D5! 2', 'r 4|r 3,f:D4_ 1|r 4|r 4|r 4|r 1,f:D5_ 1,r 2|r 2,f:A3_ 2|f:A3_ 1,r 3'],
        two: HIS.replace(/A3w! 2$/, 'A3^1~@.5! 2 1.5'), band: ['r 4|r 1,D5_ 3|r 4|E5_ 3,r 1|r 2,D5 1,-E5 1|-F5 2,-A5< 1.5,r .5|r 4|r 2.5,D6_> 1.5'] },
      // the axe again, and only its echo. Her three notes on the lowest strings, alone. Then everybody: the first tune in octaves, the moon's above it (the flute); home, and the lights go up over all the strings. The last thing is the rabbit, far away
      { name: 'lights', bpm: 76, mark: 'p', one: ['r 4|D#3! .5,D3! .5,A3! 3|D#4t1+n:D#3 .5,D4+n:D3 .5,A4w+n:A3+f:D4 1.5,A#4 .5,A4 .5,F5+n:D5 .5|r 1,E5+n:A4 .75,f:E5- .25,D5+n:D4 .75,f:D5- .25,E5t1+n:A4 .75,f:E5- .25|F5+n:D5 1.5,n:F5- .5,A5+n:D5+f:A4 1.5,n:A5- .5|r 1,F5+n:D5 .75,f:F5- .25,E5^1~@.3+n:A4 2 1.3|D5^1~@.3+n:D4 2 1.3,A#4+n:D#4 1,A4v1+n:A3 1|D#4+n:D#3 1.5,D4+n:D3 1,f:D3 .25,f:A3 .25,f:D4 .25,f:A4 .25,f:E5 .25,f:A5 .25|D6 4|r 4',
        'r 4|r 4|r 4|r 4|r 1,f:D5_ .5,r 2.5|r 3,f:A4_ .5,f:E5- .5|r 2.5,f:G4_ .5,r .5,f:G4_ .5|r 4|r 2,n:D4°! 1,r 1|n:D5°! 4'],
        two: bars(AXE, 'r 2,D3_ .5,A3_ .5,r 1', 'A#3! .5,F3 .5,F4 .5,F3 .5,A#3! .5,F3 .5,F4 .5,A#3 .5|A3! .5,E4 .5,A4 .5,E4 .5,A3! .5,E4 .5,A4 .5,E4 .5|F3! .5,C4 .5,F4 .5,C4 .5,F3! .5,C4 .5,F4 .5,C4 .5|G3! .5,D4 .5,D4 .5,G3 .5,A3! .5,E4 .5,A4 .5,A3 .5|G3! .5,D4 .5,G4 .5,D4 .5,D#3! .5,A#3 .5,F4 .5,A#3 .5|D#3! 1.5,D3+A3! 2.5|D3+D4! 1,A3°! 1,r 1,A4°! 1|r 1,D3p_ .5,D3p_ .5,r 2'),
        band: ['=D6 4|r 4|r 1,A5 1,-A#5 2|-D6w 4|A5 1,-A#5 1,-D6 2|-D6 1.5,r .5,E6_w 2|-D6 2,-A#5 1,-A5 1|r 4|A5w> 3,/D5_> 1|=D5 3,r 1'] },
    ],
  }), { stalk: [[0, 68], [16, 71]], child: [[0, 71], [16, 74], [24, 74], [32, 70]], moon: [[0, 70], [16, 73], [24, 72]], cloud: [[0, 72], [16, 71]], farewell: [[0, 72], [16, 76], [22, 75], [28, 68], [32, 63]], lights: [[0, 62], [8, 64], [16, 68], [22, 67], [28, 61], [32, 53], [36, 48]] },
  [['child', 12], ['child', 16, 'mf'], ['child', 24], ['moon', 8], ['moon', 20, 'mf'], ['cloud', 10], ['farewell', 0, 'mf'], ['farewell', 16, 'f'], ['farewell', 24], ['farewell', 28, 'f'], ['lights', 4, 'mf'], ['lights', 8, 'mp'], ['lights', 16, 'f'], ['lights', 24], ['lights', 32, 'mf'], ['lights', 36, 'mf'], ['lights', 36.5, 'p']]);
}

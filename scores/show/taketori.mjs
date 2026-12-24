// Taketori, the bamboo cutter. Task: a tune that grows like the child, three notes and each time one more, until it is whole; then it rises out of reach.
export const hook = ['stalk', 12, 16];      // with five notes it is a tune already; the whole has nine (P1)
export default function ({ piece, bend, strings, flute, bars, rests }) {
  // One small figure makes the tune: a half step down, then a leap. E♭ D and up to A, the earth; a fifth higher B♭ A and up to E, the moon; again a fifth higher F E, and back down to A. Only in the farewell the last leap goes up instead, to the last string.
  // So koto 1 is hirajōshi on D below (with E♭) and the same a fifth higher above (with E and F), and its strings end where the tune ends.
  const ONE = strings('D3 D#3 A3 D4 D#4 G4 A4 A#4 D5 E5 F5 A5 D6'), TWO = strings('D3 D#3 F3 G3 A3 A#3 C4 D4 E4 F4 G4 A4 D5');
  // the tune, four phrases of two bars: open, open, highest, home. The old man has it an octave lower (low). back: the long note once more with the back of the pick, just before the next one
  const P1 = 'D#4 .5,D4 .5,A4 1.5,A#4 .5,A4 .5,E5 .5|r 1,F5 .5,E5 .5,A4 2', P2 = 'D#4 .5,D4 .5,A4 1.5,A#4 .5,A4 .5,F5 .5|r 1,E5 .5,D5 .5,E5+n:A4 2', P3 = 'A#4 .5,A4 .5,E5 1.5,D5 .5,F5 .5,A5+n:A4 .5|r 1,F5 .5,E5 .5,A4 2', P4 = 'D#4 .5,D4 .5,A4 1.5,G4 .5,D#4 1|D4 4';
  const low = text => text.replace(/\+n:\S+/g, '').replace(/([A-G]#?)(\d)/g, (_, a, o) => `${a}${o - 1}!`), back = text => text.replace(/([A-G]\d)((?:\+\S+)?) 1\.5/, '$1$2 1.25,f:$1- .25');
  // the same with everybody: octaves, and a third string on the long notes
  const ALL = ['D#4+n:D#3 .5,D4+n:D3 .5,A4+n:A3+f:D4 1.5,A#4 .5,A4 .5,E5+n:A4 .5|r 1,F5 .5,E5 .5,A4+n:A3 2', 'A#4 .5,A4 .5,E5+n:A4 1.5,D5+n:D4 .5,F5 .5,A5+n:A4+f:D5 .5|r 1,F5 .5,E5 .5,A4+n:A3 2', 'D#4+n:D#3 .5,D4+n:D3 .5,A4+n:A3+f:G4 1.5,G4 .5,D#4+n:D#3 1|D4+n:D3 1,>1-13 2,r 1'].map(back);
  // the moon's tune: from the same string up, each time one string higher, and by step to where it rests. It fits over the first one, bar by bar
  // The high strings die away within a second, so their long notes have a fifth or a third under them; in "moon" they are struck twice as well (twice)
  const LOOK = 'A#4 1,E5+n:A4 2,D5 1|A4+n:D4 4|A#4 1,F5+n:D5 2,E5+n:A4 1|A4+n:D4 4', twice = text => text.replace(/([A-G]\d)(\+\S+) 2(?=,)/g, '$1$2 1.5,f:$1- .5');
  // koto 2 under the tune: the lowest string of each bar goes from G to C and then down by step, B♭ A G F E♭ D, while the tune climbs; on the third beat a second line a third above it
  const UNDER = ['G3 2,D4 2', 'C4 .5,G4_ .5,r 1,E4 .5,G4_ .5,C4_ 1', 'A#3 2,D4 2', 'A3 .5,E4_ .5,r 1,C4 .5,E4_ .5,A3_ 1', 'G3 2,A#3 2', 'F3 .5,C4_ .5,r 1,A3 .5,C4_ .5,F3_ 1', 'D#3 2,G3 1,A#3_ .5,D#3_ .5', 'D3 .5,A3_ .5,D4_ .5,E4_ .5,F4_ .5,A4_ .5,D5_ .5,A4_ .5'];
  const light = 'A#3 .5,F4_ .5,A4_ .5,F4_ .5,D4_ .5,F4_ .5,A4_ .5,F4_ .5', LIGHT = 'A#3 .5,F4_ .5,A4_ .5,D4_ .5,F4_ .5,A4_ .5,F4_ .5,D4_ .5', call = 'A3_ 1,D#3! .5,D3! .5,A3! 2', AXE = 'D3 .5,A3_ .5,r 1,D3 .5,A3_ .5,r 1';      // call: her name, from below
  return bend(piece({
    id: 'taketori', title: 'Taketori', scene: 'kaguya', even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [1, 0, 7.9], players: [flute(.33)],
    sections: [
      // two strokes of the axe and their echo; then a stalk shines. Three notes, four, five, and the string that answers goes up with them: D, E♭, F
      { name: 'stalk', bpm: 76, mark: 'mp', one: ['r 4|D#4 .5,D4 .5,A4 3|D#4 .5,D4 .5,A4 1.5,A#4 1.5|D#4 .5,D4 .5,A4 1.5,A#4 .5,A4 1', 'r 4|r 3,n:A4° 1|r 4|r 4'],
        two: bars(AXE.replace(/D3/g, 'D3!'), 'r 2,D3 .5,A3_ .5,r 1|r 2,D#3 .5,A#3_ .5,r 1|r 2,F3 1,C4_ 1'), band: [rests(4, 4)] },
      // she is grown: the whole tune. Each phrase leaps one string higher, to E, to F, to A
      { name: 'child', bpm: 76, mark: 'mf', one: [bars(P1, back(P2), back(P3), back(P4)), 'r 1.5,n:A3_ .5,r 2|r 3,n:G4_ .5,f:D4_ .5|r 1.5,n:A3_ .5,r 2|r 3,n:A4_ .5,f:G4_ .5|r 1.5,n:A4_ .5,r 2|r 3,n:A3_ .5,f:D4_ .5|r 1.5,n:A3_ .5,r 2|n:D3_ 4'],
        two: bars(UNDER), band: [rests(8, 4)] },
      // autumn: she looks up at the moon, he calls her from below; at the end she looks four times in two bars
      { name: 'moon', bpm: 76, mark: 'mp', one: [`${twice(LOOK)}|A#4 1,A5+n:D5 1.5,f:A5- 1,F5 .5|E5+n:A4 4|A#4 1,E5+n:A4 1,A#4 1,F5+n:D5 1|A#4 1,A5+n:D5 3`, 'r 4|r 2.5,f:D4_ .5,f:A4_ .5,f:D5_ .5|r 4|r 2.5,f:D4_ .5,f:A4_ .5,f:D5_ .5|r 4|r 2.5,n:A4_ .5,n:D5_ .5,f:A4_ .5|r 4|r 2,n:A4_ .5,n:D5_ .5,f:E5_ .5,f:F5_ .5'],
        two: bars(LIGHT, call, light, call, light, 'C4_ 1,A#3! .5,A3! .5,E4! 2', 'D3 .5,F4_ .5,A4_ .5,F4_ .5,D4 .5,F4_ .5,A4_ .5,F4_ .5', 'G3 1.5,D#3! .5,D3! .5,A3! 1.5'), band: [rests(8, 4)] },
      // the cloud comes down, and with it her figure upside down: a half step up, and a leap down, three times, each a fifth lower. Nobody can lift an arm
      { name: 'cloud', bpm: 76, mark: 'p', one: ['>12-1 2,r 1,E5 1|F5 1,A#4 2,A4 1|A#4 1,D#4 2,D4 1|D#4 1,A3 2,A4 1', 'r 4|r 2,n:D4_ .5,f:D5_ .5,r 1|r 2,n:D#3_ .5,f:G4_ .5,r 1|r 2,n:D3_ .5,f:D4_ .5,r 1'],
        two: 'D3 1,A3_ 1,D3 1,A3_ 1|A#3 1,F4_ 1,A#3 1,F4_ 1|D#3 1,A#3_ 1,G3 1,A#3_ 1|G3 1,D4_ 1,A3 1,D3 1', band: [rests(4, 4)] },
      // the farewell: he has the first tune in the lowest strings, she the moon's in the highest. Then both have the same notes together, and only the last one is different
      { name: 'farewell', bpm: 76, mark: 'mf', one: [`${LOOK}|A#4 1,A5+n:A4+f:E5 2.5,F5 .5|E5+n:A4 4|D#4 .5,D4 .5,A4 1.5,A#4 .5,A4 .5,E5 .5|r 1,F5 .5,E5 .5,D6+n:D5 2`, 'r 1.5,n:D4_ .5,f:A4_ .5,r 1.5|r 3,n:D4_ .5,f:G4_ .5|r 1.5,n:A4_ .5,f:D4_ .5,r 1.5|r 3,n:A4_ .5,f:G4_ .5|r 1.5,n:D5_ .5,f:A4_ .5,r 1.5|r 3,n:D5_ .5,f:A4_ .5|r 2,f:A3_ 2|f:A3_ 1,r 3'],
        two: low(bars(P1, P2, P3, P1)), band: [rests(8, 4)] },
      // the axe again. He plays her three notes, five, and then everybody plays the whole; the lights go up over all the strings
      { name: 'lights', bpm: 76, mark: 'p', one: [bars('r 4|D#3 .5,D3 .5,A3 3|D#4+n:D#3 .5,D4+n:D3 .5,A4+n:A3 1.5,A#4 .5,A4 1', ALL, 'D3/A3/D4/A4/E5/A5/D6 4|r 4'), 'r 4|r 4|r 4|r 1.5,f:D4_ .5,r 2|r 3,n:G4_ .5,f:D4_ .5|r 1.5,f:A4_ .5,r 2|r 3,n:A3_ .5,f:D4_ .5|r 1.5,f:D4_ .5,r 2|r 4|r 4|n:D5° 4'],
        two: bars(AXE, 'r 2,D3 .5,A3_ .5,r 1|r 2,F3 1,C4_ 1', UNDER.slice(0, 2), UNDER.slice(4, 7), 'D3+A3! 4|D3+A3! 1,D4 .5,A4 .5,D5 2|A4° 4'), band: [rests(11, 4)] },
    ],
  }), { stalk: [[0, 68], [16, 71]], child: [[0, 71], [24, 74], [32, 71]], moon: [[0, 70], [24, 73], [32, 73]], cloud: [[0, 71], [16, 73]], farewell: [[0, 73], [16, 76], [20, 75], [28, 68], [32, 62]], lights: [[0, 62], [12, 66], [20, 68], [28, 66], [36, 54], [40, 50]] },
  [['cloud', 8], ['farewell', 0, 'mf'], ['farewell', 16, 'f'], ['farewell', 28, 'mf'], ['lights', 4], ['lights', 12, 'mf'], ['lights', 20, 'f'], ['lights', 32]]);
}

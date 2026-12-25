// Chiru momiji, falling maple leaves. Task: a falling tune that the second koto catches a little later: a bar, then half a bar, then half a beat, and at the end the two play one leaf.
// A leaf has two sides. In koto 1 it lands on A, the bright one; when koto 2 catches it, it has turned over and lands on A flat.
export const hook = ['leaf', 0, 6];
export default function ({ piece, bend, strings, bars }) {
  const ONE = strings('D3 G3 G#3 C4 D4 D#4 G4 A4 C5 D5 D#5 G5 A5'), TWO = strings('D3 D#3 F3 G3 G#3 A3 C4 D4 D#4 G4 C5 D5 G5');
  // The tune line by line, two bars each: a lift of two notes after the beat, a fall, a landing. LEAF is the hook. A verse has five, seven and five notes: LEAF TURNS FALLS. HELD is the hook again, but a breath of air holds it up before it lands
  const LEAF = 'r .5,D5 .5,G5 1,D#5 .5,C5 .5|A4w 3', TURNS = 'r .5,C5 .5,D#5 1,D5 .5,C5 .5|A4 .5,C5 1,D5w 1.5', HELD = 'r .5,D5 .5,G5 1,D#5 .5,C5 .5|D5 1,C5 .5,A4w 1.5', FALLS = 'r .5,A4 .5,D5 1,C5 .5,A4 .5|G4w 3';
  const wide = s => s.replace(/G5 1/g, 'G5+n:G4 1').replace(/A4w 3/, 'A4w+n:C4 3').replace(/G4w 3/, 'G4w+n:D4 3');      // on Normal the top of the lift and the landings are two strings
  // Under the tune, softly: the beat before it lets go; and on Every note a string on the way up into the lift, and the last string before the landing struck once more
  const low = (first, last, way) => `n:${first}_ ${way ? `.25,f:${way}_ .25` : '.5'},r ${last ? 2.25 : 2.5}${last ? `,f:${last}_ .25` : ''}`, LOW = bars(low('D4'), 'r 3', low('C4', 'C5'), 'n:D4_ .5,r 2.5', low('D4', 'A4'), 'r 3'), LOW2 = bars(low('D4', 'C5', 'G4'), 'r 3', low('C4', 'C5', 'G4'), 'n:D4_ .5,r 2.5', low('D#4', 'C5', 'G4'), 'r 3', low('D4', 'A4', 'G4'), 'r 3');
  // Koto 2 under the verse: the bass falls G F E flat D; where the tune rests it repeats the line before, an octave lower
  const T1 = 'G3 1,D4_ 1,G4_ 1', T2 = 'F3 .5,D4 .5,G4 1,D#4 .5,C4 .5', T3 = 'D#3+G#3 1,C4_ 1,G4_ 1', T4 = 'D3 .5,C4 .5,D#4 1,D4 .5,C4 .5', T5 = 'F3+A3 .5,C4 1,D4 1.5', T6 = 'G3 .5,A3 .5,D4 1,C4 .5,G#3 .5';
  return bend(piece({
    id: 'chiru-momiji', title: 'Chiru momiji', scene: 'autumn', even: true, expressed: true, bar: 3, strings: ONE, second: TWO, taste: [1, 0, 11.2], sections: [
      // The listeners tap the closed fan into the palm, twice: they are ready
      { name: 'fans', bpm: 82, mark: 'mp', one: ['r 3|r 3', 'r 3|r 2,n:D4° 1'], two: 'G3+G4 1,G4 1,r 1|G3+G4 1,G4 1,r 1' },
      // One leaf lets go, and another after it
      { name: 'leaf', bpm: 82, one: [bars(LEAF, TURNS, FALLS), LOW], two: bars(T1, T2, T3, T4, T5, T6) },
      { name: 'after leaf', bpm: 82, mark: 'mf', one: [wide(bars(LEAF, TURNS, HELD, FALLS)), LOW2], two: bars(T1, T2, T3, T4, 'G#3 1,D#4_ 1,C4_ 1', T2, 'D3+D4 1.5,A3 1.5', 'G3 .5,A3 .5,D4 1,C4 .5,A3 .5') },
      // Light through the crown: long notes on the beat, and two even knocks at the end of each line. The other koto knocks in the bars between
      { name: 'light', bpm: 82, one: ['A4w 2,C5 1|D5+n:G4 1,D5+n:G4 1,r 1|D#5 2,C5 1|G5+n:C5 1,G5+n:C5 1,r 1|C5w 2,D5 1|D#5+n:C5 1,D#5+n:C5 1,r 1|D5 3|>13-1 2,r 1', 'r 3|r 2,n:C5_ .5,f:A4_ .5|r 3|r 2,n:D#5_ .5,f:D5_ .5|r 3|r 2,n:C5_ .5,f:G4_ .5|n:*D5 3|r 3'],
        two: 'F3 1,D4_ 1,C4_ 1|G3 1,D4_ 1,G4_ 1|C4+G4 1,G4 1,D#4_ 1|D#3 1,C4_ 1,G4_ 1|F3+G4 1,G4 1,D4_ 1|G#3 1,D#4_ 1,C4_ 1|G3+G4 1,G4 1,D4_ 1|G3+G4 1,G4 1,r 1' },
      // Evening. Far away somebody beats cloth on a block. The same tune an octave lower, on its dark side, over the same bass; it lands late
      { name: 'cloth', bpm: 82, mark: 'p', one: ['r .5,D4 .5,G4 1,D#4 .5,C4 .5|r .5,G#3 2.5|r .5,C4 .5,D#4 1,D4 .5,C4 .5|r .5,G#3 1,C4 .5,D4w 1|r .5,D4 .5,G4w 2|r .5,G4 .5,C5w 2', 'r 3|r 2,n:G4° 1|r 3|r 3|r 2,f:C4_ .5,f:D4_ .5|r 2,n:D#4_ .5,f:G4_ .5'],
        two: 'G3+G4 1,G4_ 1,r 1|F3+G4 1,G4_ 1,r 1|D#3+G4 1,G4_ 1,r 1|D3+G4 1,G4_ 1,r 1|G3+G4 1,G4_ 1,r 1|G#3 1,G4_ 1,r 1' },
      // The gust: only the lift of the hook, again and again, higher and higher
      { name: 'gust', bpm: 82, mark: 'mf', one: ['D4 .5,G4 .5,D#4 .5,A4 .5,G4 .5,C5 .5|A4 .5,D5 .5,C5 .5,D#5 .5,D5 .5,G5 .5|>1-13 1.5,r 1.5', 'r .25,f:G4_ .25,r .25,f:D4_ .25,r .25,f:A4_ .25,r .25,f:D#4_ .25,r .25,f:C5_ .25,r .25,f:G4_ .25|r .25,f:D5_ .25,r .25,f:A4_ .25,r .25,f:D#5_ .25,r .25,f:C5_ .25,r .25,f:G5_ .25,r .25,f:D5_ .25|r 3'], two: 'G3 1,C4 1,D4 1|C4 1,D#4 1,G4 1|D4 1.5,>1-13 1.5' },
      // The top, held for a bar. Then everything falls for two octaves, a leaf from each koto, the second half a bar behind the first
      { name: 'float', bpm: 82, mark: 'f', one: ['A5+n:A4 3|G5+n:G4 .5,D#5 1,D5+n:D4 .5,C5 1|A4 .5,G4 1,D#4 .5,D4 1|C4 .5,G#3 1,G3 1.5|r 3', 'r 3|r 1,f:C5_ .5,r 1,f:G4_ .5|r 1,f:D#4_ .5,r 1,f:C4_ .5|r 3|r 2,n:G4° 1'], two: 'F3 .5,C5_ .5,G4_ .5,D#4_ .5,C4_ .5,A3_ .5|D#3 1.5,G4 .5,D#4 1|D4 .5,C4 1,G#3 .5,G3 1|D#3 1.5,D3 1,D4_ .5|G3+G4 1,G4 1,r 1' },
      // The tune once more, and the other koto only half a beat behind: all the leaves at once, all on their bright side
      { name: 'all the leaves', bpm: 82, mark: 'mf', one: [wide(bars(LEAF, TURNS, HELD, FALLS)), LOW2], two: 'G3 1,D4 .5,G4 1,D#4 .5|C4 .5,A3 .5,G4 1,G4 1|F3 1,C4 .5,D#4 1,G4 .5|D3 .5,A3 1,D4 .5,G4 1|D#3 1,D4 .5,G4 1,D#4 .5|F3 1,G4 .5,C4 .5,D4 1|D3 1,A3 .5,D4 1,C4 .5|G3 1,G4 1,G4 1' },
      // One leaf, swinging from koto to koto, lower each time, until it touches the water
      { name: 'water', bpm: 82, mark: 'mp', one: ['r .5,D5 .5,G5 1,D#5 .5,C5 .5|A4 3|D4 .5,C4 2.5|G3/D4/G4 3|r 3', 'n:D4_ .5,r 2.5|r 3|r 3|r 3|r 2,n:A4° 1'], two: 'G3 1,D4_ 1,G4_ 1|F3 1,D4_ .5,G4 .5,D#4 1|D3 1,F3_ .5,G#3 .5,G3 1|G3+D4 3|G4 .5,D5 .5,G5 2' },
    ],
  }), { fans: [[0, 68], [6, 71]], leaf: [[0, 71], [9, 75], [18, 76]], light: [[0, 77], [24, 75]], cloth: [[0, 73], [12, 72], [18, 76]], gust: [[0, 77], [9, 82]], float: [[0, 80], [15, 73]], 'all the leaves': [[0, 75], [12, 76], [24, 68]], water: [[0, 66], [6, 58], [9, 52], [15, 50]] }, [['cloth', 12], ['gust', 0], ['float', 3, 'mf']]);
}

// Chiru momiji, falling maple leaves. Task: a falling tune that the second koto catches a little later, and turned over: the leaf lands on A in the light, and on A flat when it shows its back.
export const hook = ['leaf', 0, 6];
export default function ({ piece, bend, strings, bars, times, rests, up, soft }) {
  const ONE = strings('D3 G3 G#3 C4 D4 D#4 G4 A4 C5 D5 D#5 G5 A5'), TWO = strings('D3 D#3 F3 G3 G#3 A3 C4 D4 D#4 G4 C5 D5 G5');
  // the lines of the tune, two bars each: a lift of two notes after the beat, a fall, a landing
  const LEAF = 'r .5,D5 .5,G5 1,D#5 .5,C5 .5|A4w 3', TURNS = 'r .5,C5 .5,D#5 1,D5 .5,C5 .5|A4 .5,C5 1,D5w 1.5', FALLS = 'r .5,A4 .5,D5 1,C5 .5,A4 .5|G4w 3', LOWER = 'r .5,G4 .5,C5 1,A4 .5,G4 .5|D4w 3', PEAK = 'r .5,D5 .5,G5 1,D#5 .5,D5 .5|C5 .5,D5 1,A4w 1.5';
  const TWO_1 = 'G3 1,D4_ 1,G4_ 1|F3 .5,D4 .5,G4 1,D#4 .5,C4 .5|D#3+G#3 1,C4_ 1,G4_ 1|D3 .5,C4 .5,D#4 1,D4 .5,C4 .5|F3+A3 .5,C4 1,D4 1.5|G3 .5,A3 .5,D4 1,C4 .5,G#3 .5|D#3+G3 1,C4_ 1,D4_ 1|D3 .5,G3 .5,C4 1,G#3 .5,G3 .5';
  const TWO_2 = 'G3 1,D4_ 1,G4_ 1|F3 .5,D4 .5,G4 1,D#4 .5,C4 .5|D#3+G#3 1,C4_ 1,G4_ 1|D3 .5,C4 .5,D#4 1,D4 .5,C4 .5|G#3 1,D#4_ 1,C4_ 1|F3 .5,D4 .5,G4 1,D#4 .5,D4 .5|D3+C4 .5,D4 1,A3 1.5|G3 .5,A3 .5,D4 1,C4 .5,G#3 .5';
  return bend(piece({
    id: 'chiru-momiji', title: 'Chiru momiji', scene: 'autumn', even: true, expressed: true, bar: 3, strings: ONE, second: TWO, taste: [1, 0, 11.9], sections: [
      { name: 'twig', bpm: 82, mark: 'mp', one: 'r .5,D5 .5,G5 2|r 3', two: 'G3_ 3|G3_ .5,D4 .5,G4 2' },
      { name: 'leaf', bpm: 82, one: bars(LEAF, TURNS, FALLS, LOWER), two: TWO_1 },
      { name: 'after leaf', bpm: 82, mark: 'mf', one: bars(LEAF, TURNS, PEAK, FALLS), two: TWO_2 },
      { name: 'light', bpm: 82, one: 'D5 2,C5 1|G5 3|D#5 2,D5 1|A4w 3|C5 2,D5 1|D#5 1.5,D5 .5,C5 1|D5w 3|>13-1 2,r 1', two: 'G3 1,G4_ 1,D4_ 1|D#3 1,G4_ 1,C4_ 1|C4 1,G4_ 1,D4_ 1|F3 1,D4_ 1,C4_ 1|F3 1,C4_ 1,A3_ 1|D#3 1,C4_ 1,G3_ 1|G3 1,G4_ 1,D4_ 1|D3 1,A3_ 1,D4_ 1' },
      { name: 'cloth', bpm: 82, mark: 'p', one: 'r .5,D4 .5,G4 1,D#4 .5,C4 .5|G#3 3|r .5,C4 .5,D#4 1,D4 .5,C4 .5|G#3 .5,C4 1,D4w 1.5|r .5,D4 .5,G4 2|r .5,G4 .5,C5 2', two: 'G3 1,G4_ 1,G4_ 1|D#3 1,G4_ 1,G4_ 1|C4 1,G4_ 1,G4_ 1|F3 1,G4_ 1,G4_ 1|G3 1,G4_ 1,G4_ 1|G#3 1,G4_ 1,G4_ 1' },
      { name: 'gust', bpm: 82, mark: 'mf', one: 'r .5,A4 .5,D5 1,D5 .5,G5 .5|D4 .5,D#4 .5,G4 .5,A4 .5,C5 .5,D5 .5|>1-13 2.5,r .5', two: 'A3 1,D4 1,G4 1|C4 1,G4 1,C5 1|D4 1,G4 1,D5 1' },
      { name: 'fall', bpm: 82, mark: 'f', one: 'A5 1.5,G5 .5,D#5 1|D5 1.5,C5 .5,A4 1|G4 1.5,D#4 .5,D4 1|C4 1.5,G#3 .5,G3 1', two: 'F3 1,C5 1,G4 1|D#3 1,C5 1,G4 1|D3 1,G4 1,D4 1|C4 1,G3 1,D3 1' },
      { name: 'all the leaves', bpm: 82, one: bars(LEAF, TURNS, PEAK, FALLS), two: TWO_2 },
      { name: 'water', bpm: 82, mark: 'mf', one: 'C5 .5,A4 1,r 1.5|D4 .5,C4 1,r 1.5|G3/D4/G4/D5 3|r 3', two: 'G3 1.5,G4 .5,D#4 1|r 1.5,G#3 .5,G3 1|D3+G3 3|G4 .5,A3 .5,D5 2' },
    ],
  }), { twig: [[0, 66], [6, 72]], leaf: [[0, 74], [24, 76]], light: [[0, 77], [24, 76]], cloth: [[0, 73], [12, 72], [18, 76]], gust: [[0, 77], [9, 82]], fall: [[0, 80], [12, 74]], 'all the leaves': [[0, 76], [12, 76], [24, 66]], water: [[0, 64], [6, 52], [12, 50]] }, [['cloth', 12], ['gust', 0]]);
}

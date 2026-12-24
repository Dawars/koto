// Hyakki yagyō, the night parade of a hundred spirits. Task: a march for somebody with one leg. Everything is said twice, and the second time it is one beat too short: three and two.
// The hook is the title itself, a half beat for each of its sounds: hya-k-ki-ya-gyo-o, (a hole), ya-gyo-o. Ten sounds, five beats: hyak ki-YA-gyō · ya-gyō!
// The night has two dark half steps, A flat to G and E flat to D. At first light the left hand pushes both strings up: A flat becomes A, E flat becomes E. The highest string is an A and is not touched before that.
export const hook = ['march', 0, 5];
export default function ({ piece, bend, strings, bars, plain }) {
  const ONE = strings('D3 G3 G#3 C4 D4 D#4 G4 G#4 C5 D5 D#5 G5 A5'), TWO = strings('D3 G3 G#3 A3 C4 D4 D#4 E4 G4 G#4 A4 C5 D5');
  // ---- the march: a call of three beats, its echo in two. The first half tumbles and bounces up again (open, on G), the second comes home ----
  const a1 = 'D4 1,D4 .5,n:G#4 .5,G4 1,r .5,n:G#4 .5,G4 1', a2 = 'C4 1,C4 .5,n:D#4 .5,D4 1,r .5,n:D#4 .5,D4 1', a3 = 'G4 1,G4 .5,n:D5 .5,C5 1,r .5,n:D5 .5,C5 1', a4 = 'G#4 1,G4 .5,n:D#4 .5,C4 1,G4 2';
  const a5 = 'D4 1,D4 .5,n:G#4 .5,G4 1,r .5,n:G#3 .5,G3 1', a6 = 'C4 1,C4 .5,n:D#4 .5,D4 1,r .5,n:D#5 .5,D5 1';      // the same calls, but somebody very big answers, and then somebody very small
  const a7 = 'C5 1,C5 .5,n:D#5 .5,D5 1,r .5,n:D#5 .5,D5 1', a8 = 'C5 1,G#4 .5,n:G4 .5,D#4 1,D4 2';
  const low = (a, b) => `r 2.5,f:${a}_ .5,r 1.5,f:${b}_ .5`, A_LOW = [low('G3', 'G3'), low('G3', 'D4'), low('G3', 'C4'), 'r 2.5,f:G#3_ .5,r .5,f:G3_ .5,r .5,f:G3_ .5'];
  // koto 2: the heavy step on 1, the short one on 4, and the echo in fourths with the tune
  const k1 = 'D3! 2,G3_ .5,D4_ .5,G#3! .5,D#4 .5,D4 .5,G3_ .5', k2 = 'G3! 2,G3_ .5,D4_ .5,C4! .5,G#3 .5,G3 .5,D4_ .5', k3 = 'C4! 2,G4_ .5,D#4_ .5,G3! .5,G4 .5,G#4 .5,C4_ .5', k4 = 'G#3! 2,G#3_ .5,D#4_ .5,C4! .5,G3_ .5,D#4_ .5,G3_ .5';
  const k6 = 'G3! 2,G3_ .5,D4_ .5,C4! .5,G#4 .5,G4 .5,D4_ .5', k7 = 'C4! 2,G3_ .5,G4_ .5,G#3! .5,G#4 .5,G4 .5,D4_ .5', k8 = 'G#3! 2,G3_ .5,C4_ .5,D3! .5,G3_ .5,D4_ .5,G3_ .5';
  // ---- the ladies without feet: they do not step, they glide. This tune fits on top of the march. b4 stays open on E flat, b8 comes home ----
  const b1 = 'D5w 3,C5 .5,n:D#5 .5,D5 1', b2 = 'C5w 3,C5 .5,n:G#4 .5,G4 1', b3 = 'D#5 3,D5 1,C5 1', b4 = 'G#4 1,C5 2,D#5 2', b7 = 'G5 3,D#5 .5,n:D5 .5,C5 1', b8 = 'G#4 1,C5 2,D5w 2';
  const B_LOW = ['n:G4_ 2,f:D4_ .5,f:G4_ .5,r 2', 'n:G4_ 2,f:D4_ .5,f:G4_ .5,r 2', 'n:G4_ 2,f:C4_ .5,f:G4_ .5,r .5,n:G4_ .5,r 1', 'r .5,f:D#4_ .5,r .5,n:G#3_ .5,f:C4_ .5,f:D#4_ .5,r .5,f:G3_ .5,n:G4_ 1'], B_END = 'r .5,f:D#4_ .5,r .5,n:G#3_ .5,f:C4_ .5,f:D#4_ .5,r .5,f:G3_ .5,n:D4_ 1';
  const LADIES_TWO = ['D3 .5,G3_ .5,D4_ .5,G4_ .5,D4_ .5,G3_ .5,G#3 .5,C4_ .5,D4_ .5,G3_ .5', 'G3 .5,D4_ .5,G4_ .5,D4_ .5,G3_ .5,D4_ .5,C4 .5,G#3_ .5,G3_ .5,D4_ .5', 'C4 .5,D#4_ .5,G4_ .5,D#4_ .5,C4_ .5,D#4_ .5,G3 .5,D4_ .5,G3_ .5,D#4_ .5', 'G#3 .5,D#4_ .5,C4_ .5,D#4_ .5,G#4_ .5,D#4_ .5,C4 .5,D#4_ .5,G4_ .5,D#4_ .5'];
  // under the gate koto 2 has the whole march, always below the long tune
  const m1 = 'D3+D4! 1,D4 .5,G#4 .5,G4 .5,G3_ .5,G#3! .5,G#4 .5,G4 1', m2 = 'G3+C4! 1,C4 .5,D#4 .5,D4 .5,G3_ .5,C4! .5,D#4 .5,D4 1', m3 = 'G3+C4! 1,G3 .5,D4 .5,C4 .5,D#4_ .5,G3! .5,D4 .5,C4 1', m4 = 'G#3+G#4! 1,G4 .5,D#4 .5,C4 .5,G#3_ .5,C4! .5,G3_ .5,G4 1', m8 = 'G#3+G#4! 1,G4 .5,D#4 .5,C4 .5,G#3_ .5,D3! .5,G3_ .5,D4 1';
  const both = (bar, first, last) => bar.replace(/^(\S+)/, `$1+n:${first}`).replace(/,(\S+) (\d)$/, (_, q, d) => `,${q}${last ? `+n:${last}` : ''} ${d}`);      // octaves and fifths below the first and the last note of a bar, from Normal on
  const LOUD = [both(a1, 'D3', 'G3'), both(a2, 'G3'), both(a3, 'C4', 'C4'), both(a4, 'G#3', 'C4')], LOUD2 = [LOUD[0], LOUD[1], both(a7, 'C4', 'D4'), both(a8, 'C4', 'D3')];
  return bend(piece({
    id: 'hyakki-yagyo', title: 'Hyakki yagyō', scene: 'spirits', even: true, expressed: true, strings: ONE, second: TWO, bar: 5, taste: [1, 0, 14.9],
    sections: [
      { name: 'far', bpm: 124, mark: 'mp',
        one: bars('D3 3,r .5,n:G#3 .5,G3 1', 'D3 3,r .5,n:G#4 .5,G4 1', 'D3 1,D3 .5,n:G#3 .5,G3 1,r .5,n:G#3 .5,G3 1', 'G3 1,G3 .5,n:D4 .5,C4 1,r .5,n:D4 .5,C4 1'),
        two: bars('r 3,G#3_ 2', 'D3_ 2.5,G3_ .5,G#3 2', 'D3 2.5,G3_ .5,G#3 1.5,G3_ .5', 'C4 2.5,D#4_ .5,G3 1.5,C4_ .5') },
      { name: 'march', bpm: 124, mark: 'mf', one: [bars(a1, a2, a3, a4, a5, a6, a7, a8), bars(A_LOW, low('G3', 'D4'), low('G3', 'G4'), low('G4', 'G4'), A_LOW[3])], two: bars(k1, k2, k3, k4, k1, k6, k7, k8) },
      // the umbrella jumps (the left hand pushes the string up and lets go) and lands on its one leg; the lantern's jaw drops, and shuts
      { name: 'one by one', bpm: 124,
        one: [bars('G4^1~@.5 2,D4+n:D3 1,r .5,n:G4 .5,D4 1', 'C5^2~@.5 2,G4+n:G3 1,r .5,n:C5 .5,G4 1', '>10-1 3,r .5,n:G#3 .5,G3 1', '>1-10 3,r .5,n:D#5 .5,D5 1'), bars('r 2.5,f:G3_ .5,r 1.5,f:G3_ .5', 'r 2.5,f:C4_ .5,r 1.5,f:C4_ .5', 'r 4.5,f:D3_ .5', 'r 4.5,f:D4_ .5')],
        two: bars('G3! 1,D4_ 1,G3_ .5,D4_ .5,G#3! .5,D#4 .5,D4 .5,G3_ .5', 'C4! 1,G4_ 1,C4_ .5,G4_ .5,G3! .5,G#4 .5,G4 .5,D#4_ .5', 'D3! 1,D4_ 1,D4_ .5,G3_ .5,G#3! .5,D#4 .5,D4 .5,G3_ .5', 'G3! 1,D4_ 1,D4_ .5,G3_ .5,G#3! .5,G#4 .5,G4 .5,D4_ .5') },
      { name: 'ladies', bpm: 124, mark: 'mp', one: [bars(b1, b2, b3, b4), bars(B_LOW)], two: bars(LADIES_TWO) },
      // the kappa drips between the steps, three drops and two; the tanuki drums on its belly: pon poko pon, poko pon
      { name: 'drips and drums', bpm: 124, mark: 'mf',
        one: [bars('C5 .5,n:G#4° 1,n:D#4° 1,n:C4° .5,C5 .5,n:G#4° 1,n:D#4° .5', 'C5 .5,n:G4° 1,n:D#4° 1,n:C4° .5,D5 .5,n:G4° 1,n:D4° .5', 'D3 1,G3 .5,n:G3 .5,D3 1,G#3 .5,n:G#3 .5,G3 1', 'D3 1,G3 .5,n:G3 .5,D3 1,>1-12 2'), bars('r 5', 'r 5', 'r .5,f:D4_ .5,r 1.5,f:D4_ .5,r 1.5,f:D4_ .5', 'r .5,f:D4_ .5,r 1.5,f:D4_ .5,r 2')],
        two: bars('G#3! 1,D#4_ 1,C4_ .5,D#4_ .5,G#3! .5,D#4 .5,D4 1', 'G3! 1,D#4_ 1,C4_ .5,G3_ .5,G3! .5,D#4 .5,D4 1', 'D3! 1,D4_ .5,D4_ .5,D3 1,C4 .5,C4 .5,D4 1', 'D3! 1,D4_ .5,D4_ .5,D3 1,D4 .5,G4 .5,D4 .5,G4 .5') },
      { name: 'gate', bpm: 124, mark: 'f', one: [bars(LOUD), bars(A_LOW)], two: bars([k1, k2, k3, k4].map(plain)) },
      { name: 'dance', bpm: 124, one: [bars(b1, b2, b3, b4, b1, b2, b7, b8), bars(B_LOW, B_LOW.slice(0, 3), B_END)], two: bars(m1, m2, m3, m4, m1, m2, m3, m8) },
      { name: 'all', bpm: 124, one: [bars(LOUD2), bars(A_LOW[0], A_LOW[1], low('G4', 'G4'), A_LOW[3])], two: bars([k1, k2, k7, k8].map(plain)) },
      // the echo does not fall any more: the left hand lifts it
      { name: 'first light', bpm: 124, mark: 'mf', one: [bars('D4 1,D4 .5,n:G#4 .5,G4 1,r .5,G#4^1@.5 1.5', 'C4 1,C4 .5,n:D#4 .5,D4 1,r .5,D#4^1@.5 1.5'), bars('r 2.5,f:G3_ .5,r 2', 'r 2.5,f:G3_ .5,r 2')],
        two: bars('D3 2,G3_ .5,D4_ .5,G#3 1,A3+E4 1', 'G3 2,G3_ .5,D4_ .5,C4 1,G3+E4 1') },
      // six beats: the echo is whole at last, and nobody limps. The same tune in daylight, then the end of the ladies' tune, and three broad steps: A, C, D
      { name: 'whole', bpm: 124, bar: 6, one: [bars('D5 1,D5 .5,n:A5 .5,G5 1,D5 1,A5 1,G5 1', 'C4 1,C4 .5,n:D#4^1@.2 .5,D4 1,C5 1,C5 1,D5 1', 'G5 3,D5 1,C5 2', 'G#4^1@1 3,C5 3', 'D3/D4/D5 6'), bars('r .5,f:G4_ .5,r 1.5,f:D4_ .5,r 3', 'r 2.5,f:G4_ .5,r 3', 'r 6', 'r 6', 'r 6')],
        two: bars('D3 1,A3 1,D4 .5,A3 .5,D3+D4! 1,D4 .5,A4 .5,G4 1', 'G3 2,G3 .5,D4 .5,G3+C4! 1,C4 .5,E4 .5,D4 1', 'C4 1,G4 1,E4 1,G3 1,C4 1,G4 1', 'E4 1,A3 1,E4 1,C4 1,G4 1,E4 1', 'D3/A3/D4/A4! 2,E4 1,A4 1,D5 2') },
      { name: 'day', bpm: 124, bar: 3, one: ['r 3', 'n:D5° 3'], two: 'A4_ 3' },
    ],
  }), { far: [[0, 104], [20, 108]], march: [[0, 108], [40, 114]], 'one by one': [[0, 114], [20, 116]], ladies: [[0, 116], [20, 114]], 'drips and drums': [[0, 114], [20, 120]], gate: [[0, 120], [20, 122]], dance: [[0, 122], [40, 124]], all: [[0, 124], [18, 124], [20, 120]], 'first light': [[0, 118], [10, 110]], whole: [[0, 110], [12, 102], [18, 90], [24, 76], [30, 66]], day: [[0, 64]] },
  [['far', 0], ['drips and drums', 10], ['all', 10], ['first light', 0], ['whole', 18, 'f']]);
}

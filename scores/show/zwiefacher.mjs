// Zwiefacher, for the Oktoberfest. A dance that changes between three and two, and still everybody can dance to it.
// How it helps the dancers: three strings down and a leap (one too low!), clap, clap; two strings down and the same leap (there!), clap. The holes belong to the listeners.
// First stage: the whole tune with a plain second koto. zwiefacher.md has the story and the plan.
export const hook = ['dance', 0, 10];
export default function ({ piece, bend, strings, bars }) {
  const ONE = strings('D4 E4 F#4 G4 A4 B4 C5 D5 E5 F#5 G5 A5 B5'), TWO = strings('D3 E3 F#3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4');      // seven notes, G major: koto 1 sings, koto 2 lies an octave below it
  // ---- the dance: the figure; a step higher; a step higher again, but there the last leap is missing (null); and all three steps in one bar each, home ----
  // up: a leap with its chord, on Normal one string more, on Every note two
  const up = ([a, b, c], d) => `${a}+n:${b}+f:${c} ${d}`, step = (count, one, two) => { const [x, y, z] = count.split(' '); return `${x} 1,${y} 1,${z} 1,${up(one.split(' '), 3)},${x} 1,${y} 1,${two ? up(two.split(' '), 2) : 'r 2'}`; }, RUN = 'D5 1,C5 1,B4 1,E5 1,D5 1,C5 1,F#5 1,E5 1,G5+n:D5+f:B4 2';
  const D1 = step('D5 C5 B4', 'F#5t1 D5 A4', 'G5 D5 B4'), D2 = step('E5 D5 C5', 'G5 E5 B4', 'A5 F#5 D5'), D3 = step('F#5 E5 D5', 'A5 F#5 D5', null), D3_THERE = step('F#5 E5 D5', 'A5 F#5 D5', 'B5 G5 D5');      // over TUBA
  const E1 = step('D5 C5 B4', 'F#5t1 D5 A4', 'G5 E5 C5'), E2 = step('E5 D5 C5', 'G5 D5 B4', 'A5 F#5 D5'), E3 = step('F#5 E5 D5', 'A5 E5 C5', 'B5 G5 E5');      // over CLIMB
  // the same in thirds (over CLIMB), and a string that rings between the steps
  const T1 = 'D5+n:B4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+n:D5 3,D5+n:B4 1,C5+n:A4 1,G5+n:E5 2', T2 = 'E5+n:C5 1,D5+n:B4 1,C5+n:A4 1,G5+n:D5 3,E5+n:C5 1,D5+n:B4 1,A5+n:F#5 2', T4 = 'D5+n:B4 1,C5+n:A4 1,B4+n:G4 1,E5+n:C5 1,D5+n:B4 1,C5+n:A4 1,F#5+n:D5 1,E5+n:C5 1,G5+n:B4 2';
  const BELLS = 'r .5,f:G4_ .5,r .5,f:G4_ .5,r .5,f:A4_ .5,r 3,r .5,f:G4_ .5,r .5,f:G4_ .5,r 2|r .5,f:A4_ .5,r .5,f:A4_ .5,r .5,f:B4_ .5,r 3,r .5,f:A4_ .5,r .5,f:A4_ .5,r 2|r .5,f:G4_ .5,r .5,f:G4_ .5,r .5,f:A4_ .5,r .5,f:A4_ .5,r .5,f:A4_ .5,r 5';
  // ---- the song: a long note, a dip of a fourth and up again. It moves where the listeners clapped, on the holes of the dance. Under it, on Every note, the three strings of the dance ----
  const SONG = bars('G5+n:B4 4,D5+n:F#4 1,F#5+n:A4 1,G5+n:B4 3,E5+n:G4 1', 'E5+n:C5 4,B4+n:G4 1,D5+n:B4 1,E5+n:C5 3,D5+n:A4 1', 'D5+n:B4 4,A4+n:E4 1,E5+n:C5 1,A5+n:F#5 4', 'G5+n:B4 4,D5+n:G4 1,E5+n:C5 1,D5+n:F#4 2,G4+n:D4 2');
  const UNDER = 'r 1,f:C5_ 1,f:B4_ 1,r 4,f:C5_ 1,r 2|r 1,f:D5_ 1,f:C5_ 1,r 4,f:D5_ 1,r 2|r 1,f:C5_ 1,f:B4_ 1,r 4,f:E5_ 1,f:B4_ 1,f:G4_ 1|r 1,f:C5_ 1,f:B4_ 1,r 7';
  // ---- koto 2: one low note to a bar, and what is left of the bar above it, soft; the plain ones are the claps ----
  const soft = c => c.split('+').map(x => `${x}_`).join('+'), oom = (low, chords) => { const b = low.split(' '), c = chords.split(' '); return `${b[0]}! 1,${soft(c[0])} 1,${soft(c[1])} 1,${b[1]}! 1,${c[2]} 1,${c[3]} 1,${b[2]}! 1,${soft(c[4])} 1,${b[3]}! 1,${c[5]} 1`; };
  const HOME = oom('G3 C4 D3 G3', 'C4+E4 B3+D4 D4+G4 C4+E4 A3+C4 B3+D4');
  // TUBA: roots and fifths, so that the first leap falls on the dominant, one too low, and the second one home
  const TUBA = bars(oom('G3 D3 F#3 G3', 'C4+E4 B3+D4 A3+F#4 A3+F#4 A3+C4 B3+D4'), oom('A3 E3 A3 D3', 'B3+D4 C4+E4 B3+E4 B3+E4 B3+D4 A3+F#4'), oom('B3 F#3 B3 E3', 'C4+E4 D4+F#4 A3+D4 A3+D4 C4+E4 G3+B3'), HOME);
  // CLIMB: the low notes go up a step with every bar: G A B C, A B C D, B C D E, and home
  const C1 = oom('G3 A3 B3 C4', 'C4+E4 B3+D4 D4+F#4 D4+F#4 C4+E4 E4+G4'), C2 = oom('A3 B3 C4 D4', 'B3+D4 C4+E4 D4+G4 D4+G4 D4+G4 F#4+A4'), C3 = oom('B3 C4 D4 E3', 'C4+E4 D4+F#4 E4+A4 E4+A4 E4+A4 G3+B3');
  // ---- the Ferris wheel: six half beats to a bar, up over the strings and down again, on the low notes of CLIMB ----
  const turn = q => q.split(' ').map((x, i) => `${x}${i ? '_' : ''} .5`).join(','), WHEEL_UP = ['G3 C4 E4 G4 D4 B3', 'A3 D4 F#4 D4 A4 F#4', 'B3 D4 G4 B4 E4 D4', 'C4 E4 G4 E4 B4 G4', 'A3 E4 G4 A4 E4 C4', 'B3 D4 G4 D4 B4 G4', 'C4 E4 G4 B4 G4 E4', 'D4 F#4 A4 F#4 B4 A4', 'B3 F#4 A4 B4 F#4 D4', 'C4 E4 A4 E4 B4 A4', 'D4 F#4 A4 B4 A4 F#4'].map(turn);
  const WHEEL_DOWN = ['G3 D4 G4 B4 G4 D4', 'A3 D4 F#4 A4 F#4 D4', 'B3 D4 G4 B4 G4 D4', 'C4 E4 G4 B4 G4 E4', 'A3 E4 A4 B4 A4 E4', 'B3 D4 G4 B4 G4 D4', 'C4 E4 G4 B4 G4 E4', 'D4 F#4 A4 B4 A4 F#4'].map(turn);
  return bend(piece({
    id: 'zwiefacher', title: 'Zwiefacher', scene: 'wiesn', even: true, expressed: true, strings: ONE, second: TWO, bar: 10, taste: [1, 0, 19.9],
    sections: [
      { name: 'barrel', bpm: 166, mark: 'f', one: 'D4 3,E4 3,F#4 2,G4 2|>1-13 3,r 7', two: 'D3! 3,E3! 3,F#3! 2,G3! 2|r 3,A3! 1,C4_+E4_ 1,C4_+E4_ 1,D3! 1,A3_+F#4_ 1,F#3! 1,A3_+D4_ 1' },
      { name: 'dance', bpm: 166, one: bars(D1, D2, D3, RUN), two: TUBA },
      { name: 'song', bpm: 166, mark: 'mf', one: [SONG, UNDER], two: bars(C1, C2, C3, HOME) },
      { name: 'again', bpm: 166, mark: 'f', one: [bars(T1, T2, T4), BELLS], two: bars(C1, C2, HOME) },
      { name: 'wheel', bpm: 166, bar: 3, mark: 'p',      // up: the dance, all its bars in three. Nobody claps up here, so the holes are closed: every leap walks down into the next bar. The leap that is missing is a far harmonic, and the view. Down: the song
        one: [bars('D5+n:B4 1,C5+n:A4 1,B4+n:G4 1', 'F#5^1~+n:D5 2,E5+n:C5 1', 'D5+n:B4 2,C5+n:A4 1', 'G5+n:E5 2,F#5+n:D5 1', 'E5+n:C5 1,D5+n:B4 1,C5+n:A4 1', 'G5+n:B4 2,F#5+n:D5 1', 'E5+n:C5 2,D5+n:B4 1', 'A5+n:F#5 2,G5+n:E5 1', 'F#5+n:D5 1,E5+n:C5 1,D5+n:B4 1', 'A5+n:C5 2,G5+n:E5 1', 'F#5+n:D5 2,E5+n:C5 1', 'n:B4° 3', 'n:A4° 3',
          'G5+n:B4 3', 'r 1,D5+n:F#4 1,F#5+n:A4 1', 'G5+n:B4 3', 'r 2,E5+n:G4 1', 'E5w+n:C5 3', 'r 1,B4+n:G4 1,D5+n:B4 1', 'E5w+n:C5 3', 'r 2,D5+n:A4 1'),
          bars('r 3', 'r 1,f:A4_ 1,r 1', 'r 1,f:G4_ 1,r 1', 'r 1,f:C5_ 1,r 1', 'r 3', 'r 1,f:D5_ 1,r 1', 'r 1,f:G4_ 1,r 1', 'r 1,f:D5_ 1,r 1', 'r 3', 'r 1,f:E5_ 1,r 1', 'r 1,f:A4_ 1,r 1', 'r 3', 'r 3', 'r 1,f:D5_ 1,f:B4_ 1', 'r 3', 'r 1,f:D5_ 1,f:B4_ 1', 'r 3', 'r 1,f:C5_ 1,f:A4_ 1', 'r 3', 'r 1,f:C5_ 1,f:G4_ 1', 'r 3')],
        two: bars(WHEEL_UP, 'E3 1,G4_ 1,B3_ 1', 'D3 1,F#4_ 1,A3_ 1', WHEEL_DOWN) },
      { name: 'mugs', bpm: 166, mark: 'f', one: bars(D1, D2, D3_THERE, 'n:*B5 3,>13-1 3,F#4 2,A4 1,C5 1'),      // everybody the same, and the third time the leap is there, on the last string of the koto. It is held, then all drink, and the mugs come down on the table
        two: bars('D4! 1,C4! 1,B3! 1,D3+F#4! 1,D4+A4 1,D4+A4 1,D4! 1,C4! 1,G3+G4! 1,D4+B4 1', 'E4! 1,D4! 1,C4! 1,E3+G4! 1,E4+B4 1,E4+B4 1,E4! 1,D4! 1,D3+A4! 1,D4+F#4 1', 'F#4! 1,E4! 1,D4! 1,F#3+A4! 1,D4+A4 1,D4+A4 1,F#4! 1,E4! 1,G3+B4! 1,D4+G4 1', 'G3 1,D4 1,G4 1,E3! 1,B3 1,E4 1,F#3! 2,D3! 2') },
      { name: 'everybody', bpm: 166, one: bars(E1, E2, E3, RUN),      // both tunes at once: koto 2 has the low notes and the song
        two: bars('G3+G4! 1,C4_+E4_ 1,B3_+D4_ 1,A3! 1,D4 1,F#4 1,B3+G4! 1,C4_+E4_ 1,C4! 1,E4 1', 'A3+E4! 1,B3_+D4_ 1,C4_+E4_ 1,B3! 1,B3 1,D4 1,C4+E4! 1,D4_+G4_ 1,D4! 1,D4 1', 'B3+D4! 1,C4_+E4_ 1,D4_+F#4_ 1,C4! 1,A3 1,E4 1,D4+A4! 1,E4_ 1,E3+B4! 1,G3+B3 1', 'G3+G4! 1,C4_+E4_ 1,B3_+D4_ 1,C4! 1,D4 1,E4 1,D3+D4! 1,A3_+C4_ 1,G3! 1,B3+D4 1') },
      { name: 'home', bpm: 166, one: bars(T4, 'G4/B4/D5 3,A4/C5/E5 3,A4/C5/F#5 2,B4/D5/G5 2'), two: bars(HOME, 'G3! 1,B3+D4 1,B3+D4 1,C4! 1,E4+A4 1,E4+A4 1,D3! 1,A3+F#4 1,G3+D4! 1,G4 .5,B4 .5') },      // the run once more, and the four blows of the beginning as chords; the low notes and the claps go on under them, slower and slower
      { name: 'ring', bpm: 166, bar: 4, one: 'r 1,n:G4° 1,n:B4° 2', two: 'D4° 4' },      // three mugs, far away: D, G, and the leap that was missing
    ],
  }), { barrel: [[0, 150], [20, 162]], dance: [[0, 163]], again: [[0, 164], [8, 162], [30, 126]], wheel: [[0, 120], [24, 112], [36, 102], [42, 106], [63, 136]], mugs: [[0, 139], [30, 142], [40, 158]], everybody: [[0, 160], [8, 166], [25, 165], [40, 148]], home: [[0, 147], [10, 122], [20, 90]], ring: [[0, 84]] },
  [['again', 12], ['wheel', 42]]);
}

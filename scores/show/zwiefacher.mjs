// Zwiefacher, for the Oktoberfest. A dance that changes between three and two, and still everybody can dance to it.
// How it helps the dancers: three strings down and a leap (one too low!), clap, clap; two strings down and the same leap (there!), clap. The holes belong to the listeners.
// First stage: the whole tune with a plain second koto. zwiefacher.md has the story and the plan.
export const hook = ['dance', 0, 10];
export default function ({ piece, bend, strings, bars }) {
  const ONE = strings('D4 E4 F#4 G4 A4 B4 C5 D5 E5 F#5 G5 A5 B5'), TWO = strings('D3 E3 F#3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4');      // seven notes, G major: koto 1 sings, koto 2 lies an octave below it
  // ---- the dance: the figure; a step higher; a step higher again, but there the last leap is missing (r 2); and all three steps in one bar each, home ----
  const D1 = 'D5 1,C5 1,B4 1,F#5t1+n:D5+f:A4 3,D5 1,C5 1,G5+n:E5+f:C5 2', D2 = 'E5 1,D5 1,C5 1,G5+n:D5+f:B4 3,E5 1,D5 1,A5+n:F#5+f:D5 2', D3 = 'F#5 1,E5 1,D5 1,A5+n:E5+f:C5 3,F#5 1,E5 1,r 2', D4 = 'D5 1,C5 1,B4 1,E5 1,D5 1,C5 1,F#5 1,E5 1,G5+n:D5+f:B4 2';
  const THERE = D3.replace('r 2', 'B5+n:G5+f:E5 2');      // the third time, with the leap that was missing: from the mugs on
  // the same in thirds, and a string that rings between the steps
  const T1 = 'D5+n:B4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+n:D5 3,D5+n:B4 1,C5+n:A4 1,G5+n:E5 2', T2 = 'E5+n:C5 1,D5+n:B4 1,C5+n:A4 1,G5+n:D5 3,E5+n:C5 1,D5+n:B4 1,A5+n:F#5 2', T4 = 'D5+n:B4 1,C5+n:A4 1,B4+n:G4 1,E5+n:C5 1,D5+n:B4 1,C5+n:A4 1,F#5+n:D5 1,E5+n:C5 1,G5+n:B4 2';
  const BELL1 = 'r .5,f:G4_ .5,r .5,f:G4_ .5,r .5,f:A4_ .5,r 3,r .5,f:G4_ .5,r .5,f:G4_ .5,r 2', BELL2 = 'r .5,f:A4_ .5,r .5,f:A4_ .5,r .5,f:B4_ .5,r 3,r .5,f:A4_ .5,r .5,f:A4_ .5,r 2', BELL4 = 'r .5,f:G4_ .5,r .5,f:G4_ .5,r .5,f:A4_ .5,r .5,f:A4_ .5,r .5,f:A4_ .5,r 1,r 4';
  // ---- the song: a long note, a dip of a fourth and up again. It moves where the listeners clapped, on the holes of the dance. Under it, on Every note, the three strings of the dance ----
  const S1 = 'G5+n:B4 4,D5+n:F#4 1,F#5+n:A4 1,G5+n:B4 3,E5+n:G4 1', S2 = 'E5+n:C5 4,B4+n:G4 1,D5+n:B4 1,E5+n:C5 3,D5+n:A4 1', S3 = 'D5+n:B4 4,A4+n:E4 1,E5+n:C5 1,A5+n:F#5 4', S4 = 'G5+n:B4 4,D5+n:G4 1,E5+n:C5 1,D5+n:F#4 2,G4+n:D4 2';
  const UNDER = 'r 1,f:C5_ 1,f:B4_ 1,r 4,f:C5_ 1,r 2|r 1,f:D5_ 1,f:C5_ 1,r 4,f:D5_ 1,r 2|r 1,f:C5_ 1,f:B4_ 1,r 4,f:E5_ 1,f:B4_ 1,f:G4_ 1|r 1,f:C5_ 1,f:B4_ 1,r 7';
  // ---- koto 2: one low note to a bar, and what is left of the bar above it. The low notes climb: G A B C, A B C D, B C D E, and home ----
  const soft = c => c.split('+').map(x => `${x}_`).join('+'), oom = (b, c) => `${b[0]}! 1,${soft(c[0])} 1,${soft(c[1])} 1,${b[1]}! 1,${c[2]} 1,${c[3]} 1,${b[2]}! 1,${soft(c[4])} 1,${b[3]}! 1,${c[5]} 1`;
  const P1 = oom(['G3', 'A3', 'B3', 'C4'], ['C4+E4', 'B3+D4', 'D4+F#4', 'D4+F#4', 'C4+E4', 'E4+G4']), P2 = oom(['A3', 'B3', 'C4', 'D4'], ['B3+D4', 'C4+E4', 'D4+G4', 'D4+G4', 'D4+G4', 'F#4+A4']);
  const P3 = oom(['B3', 'C4', 'D4', 'E3'], ['C4+E4', 'D4+F#4', 'E4+A4', 'E4+A4', 'E4+A4', 'G3+B3']), P4 = oom(['G3', 'C4', 'D3', 'G3'], ['C4+E4', 'B3+D4', 'D4+G4', 'C4+E4', 'A3+C4', 'B3+D4']);
  const turn = (a, b, c, d) => `${a} .5,${b}_ .5,${c}_ .5,${d}_ .5,${c}_ .5,${b}_ .5`;      // the Ferris wheel: up over four strings and down again
  return bend(piece({
    id: 'zwiefacher', title: 'Zwiefacher', scene: 'wiesn', even: true, expressed: true, strings: ONE, second: TWO, bar: 10, taste: [1, 0, 19.9],
    sections: [
      { name: 'barrel', bpm: 166, mark: 'f', one: 'D4 3,E4 3,F#4 2,G4 2|>1-13 3,r 7', two: 'D3! 3,E3! 3,F#3! 2,G3! 2|r 3,A3! 1,C4_+E4_ 1,C4_+E4_ 1,D3! 1,A3_+F#4_ 1,F#3! 1,A3_+D4_ 1' },
      { name: 'dance', bpm: 166, one: bars(D1, D2, D3, D4), two: bars(P1, P2, P3, P4) },
      { name: 'song', bpm: 166, one: [bars(S1, S2, S3, S4), UNDER], two: bars(P1, P2, P3, P4) },
      { name: 'again', bpm: 166, one: [bars(T1, T2, T4), bars(BELL1, BELL2, BELL4)], two: bars(P1, P2, P4) },
      { name: 'wheel', bpm: 166, bar: 3, mark: 'p',
        one: bars('D5 1,C5 1,B4 1', 'F#5^1~+n:D5 3', 'D5 2,C5 1', 'G5+n:E5 3', 'E5 1,D5 1,C5 1', 'G5+n:D5 3', 'E5 2,D5 1', 'A5+n:F#5 3', 'F#5 1,E5 1,D5 1', 'A5+n:E5 3', 'F#5 2,E5 1', 'n:B4° 3',
          'G5+n:B4 3', 'r 1,D5+n:F#4 1,F#5+n:A4 1', 'G5+n:B4 3', 'r 2,E5+n:G4 1', 'E5+n:C5 3', 'r 1,B4+n:G4 1,D5+n:B4 1', 'E5+n:C5 3', 'r 2,D5+n:A4 1'),
        two: bars(turn('G3', 'D4', 'G4', 'B4'), turn('A3', 'D4', 'F#4', 'A4'), turn('B3', 'D4', 'G4', 'B4'), turn('C4', 'E4', 'G4', 'B4'), turn('A3', 'E4', 'A4', 'B4'), turn('B3', 'D4', 'G4', 'B4'), turn('C4', 'E4', 'G4', 'B4'), turn('D4', 'F#4', 'A4', 'B4'), turn('B3', 'F#4', 'B4', 'A4'), turn('C4', 'E4', 'A4', 'B4'), turn('D4', 'F#4', 'A4', 'B4'), 'E3 1,G4_ 1,B3_ 1',
          turn('G3', 'D4', 'G4', 'B4'), turn('A3', 'D4', 'F#4', 'A4'), turn('B3', 'D4', 'G4', 'B4'), turn('C4', 'E4', 'G4', 'B4'), turn('A3', 'E4', 'A4', 'B4'), turn('B3', 'D4', 'G4', 'B4'), turn('C4', 'E4', 'G4', 'B4'), turn('D4', 'F#4', 'A4', 'B4')) },
      { name: 'mugs', bpm: 166, mark: 'f', one: bars(D1, D2, THERE, '>13-1 3,E4 3,F#4 2,A4 1,C5 1'),
        two: bars('D4! 1,C4 1,B3 1,A3+F#4! 1,D4+A4 1,D4+A4 1,D4! 1,C4 1,C4+G4! 1,E4+G4 1', 'E4! 1,D4 1,C4 1,B3+G4! 1,D4+G4 1,D4+G4 1,E4! 1,D4 1,D4+A4! 1,F#4+A4 1', 'F#4! 1,E4 1,D4 1,C4+A4! 1,E4+A4 1,E4+A4 1,F#4! 1,E4 1,E3+B4! 1,G4+B4 1', 'D3! 3,E3! 3,F#3! 2,D3! 2') },
      { name: 'everybody', bpm: 166, one: bars(D1, D2, THERE, D4),      // both tunes at once: koto 2 has the song
        two: bars('G3+G4! 1,C4_+E4_ 1,B3_+D4_ 1,A3! 1,D4 1,F#4 1,B3+G4! 1,C4_+E4_ 1,C4! 1,E4 1', 'A3+E4! 1,B3_+D4_ 1,C4_+E4_ 1,B3! 1,B3 1,D4 1,C4+E4! 1,D4_+G4_ 1,D4! 1,D4 1', 'B3+D4! 1,C4_+E4_ 1,D4_+F#4_ 1,C4! 1,A3 1,E4 1,D4+A4! 1,E4_ 1,E3+B4! 1,G3+B3 1', 'G3+G4! 1,C4_+E4_ 1,B3_+D4_ 1,C4! 1,D4 1,E4 1,D3+D4! 1,A3_+C4_ 1,G3! 1,B3+D4 1') },
      { name: 'home', bpm: 166, one: bars(T4, 'G4/B4/D5 3,A4/C5/E5 3,A4/C5/F#5 2,B4/D5/G5 2'), two: bars(P4, 'G3+D4! 3,C4+E4! 3,D3+A3! 2,G3+D4! 1,G4 .5,B4 .5') },
      { name: 'ring', bpm: 166, bar: 6, one: 'n:G4° 6', two: 'G4_ 6' },
    ],
  }), { barrel: [[0, 150], [20, 162]], dance: [[0, 163]], again: [[0, 164], [8, 162], [30, 124]], wheel: [[0, 118], [24, 110], [34, 102], [39, 106], [60, 142]], mugs: [[0, 146], [30, 150], [40, 163]], everybody: [[0, 166], [25, 165], [40, 150]], home: [[0, 149], [10, 124], [20, 82]], ring: [[0, 78]] }, []);
}

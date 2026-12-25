// Yukimi, looking at the snow. Task: silence has weight. The first beat of every bar belongs to the snow, a soft even beat that never stops, and nobody else plays on it. In the middle of the sentence the tune stops and waits: one note hangs in the air while the ground under it sinks.
// The hook sings yuki ga ... furu, snow is falling: up, a long note, a short one that hangs over the empty beat; then quickly the rest, down to a cold note beside home (F). Later the same tune says hana ga ... saku, a flower blooms: there the F becomes F sharp.
// Twice something falls into the empty beat: a load of snow from a pine, and at the end the home note, with everybody. String 6 of koto 1 is the F sharp. Nobody plays it before the snow has slid off it.
export const hook = ['snow', 0, 8];
export default function ({ piece, bend, strings, bars, bass }) {
  const ONE = strings('E3 A3 B3 E4 F4 F#4 A4 B4 C5 E5 F5 A5 B5'), TWO = strings('D3 E3 F3 A3 B3 C4 E4 F4 F#4 A4 B4 C5 E5'), O = 'r 4';
  // the beat: the bare finger on a low string, stopped after half a beat; the first one of a bar rings. The strings are not equally loud, so some have ! or _. up: the first one with its octave
  const dm = (a, b = a, c = a, d = a, up) => [a, b, c, d].map((q, i) => { const [, note, mark] = /^(\w+)([!_]?)$/.exec(q); return i ? `${note}px${mark} .5,r .5` : up ? `${note}p${mark}+${note[0]}${+note[1] + 1}p${mark} 1` : `${note}p${mark} 1`; }).join(',');
  const E = 'E2', D = 'D2!', C = 'C2!', A = 'A2_', F = 'F2', G = 'G2';
  const fall = (a, b, c) => `${a}p .5,${b}p .5,${c}p .5`;      // three neighbours down, half a beat each, three against the beat, with the bare finger
  return bend(piece({
    id: 'yukimi', title: 'Yukimi', scene: 'winter', even: true, expressed: true, strings: ONE, second: TWO, taste: [5, 0, 8], rough: 2, players: [bass(.5)],
    sections: [
      { name: 'first', bpm: 66, mark: 'p', one: O, two: 'E3_ 1.5,B3_ 1.5,B4° 1', band: [dm(E, E, E, E, true)] },
      { name: 'snow', bpm: 66, mark: 'p',
        one: bars('r 1,B4 1,E5w 1.5,C5t2 .5', 'r 1.5,B4 .5,F4w 2', 'r 1,C5 .5,B4 .5,C5 1,E5w 1', 'r 1,F5 .5,E5 .5,C5v1 1,B4 1', 'r 1,C5 .5,B4 .5,A4 .5,B4 .5,A4 1', 'r 1,F4 .5,A4 .5,B4t1 2', 'r 1,B4 1,E5^1~@.5+n:E4 1.5,C5 .5', 'r 1.5,B4 .5,E4+n:E3 2'),
        two: bars(O, 'r 3,B3 .5,E4 .5', 'r 2.5,A3_ 1,E4_ .5', 'r 2.5,F3_ 1,A4° .5', 'r 1.5,E4_ 2,A4° .5', 'r 2.5,F3 .5,A3 .5,B3 .5', 'r 1.5,B3_ 1,E3_ 1,B4° .5', 'r 3.5,B4° .5'),
        band: [bars(dm(E), dm(D), dm(A), dm(F, F, F, D), dm(C), dm(D), dm(E), dm(E))] },
      { name: 'thicker', bpm: 66, mark: 'p',
        one: [bars(`r 2.5,${fall('F5', 'E5', 'C5')}`, `r 2.5,${fall('C5', 'B4', 'A4')}`, `r 2.5,${fall('E5', 'C5', 'B4')}`, `r 2.5,${fall('C5', 'B4', 'A4')}`, `r 1,${fall('F5', 'E5', 'C5')},${fall('B5', 'A5', 'F5')}`, `r 1,A5p .5,F5p .5,r .5,${fall('B5', 'A5', 'F5')}`, 'r 1,B5p .5,A5p .5,B5p .5,A5p .5,>13-1 1', 'E3! 1,r 3'),
          bars(O, O, 'r 1,n:F5p_ .5,n:E5p_ .5,n:C5p_ .5,r 1.5', 'r 1,n:F5p_ .5,n:E5p_ .5,n:C5p_ .5,r 1.5', O, O, O, O)],
        two: bars('r 1,B3! 1,E4w! 1.5,C4! .5', 'r 1.5,B3! .5,F3! 2', 'r 1,C4! .5,B3! .5,C4! 1,E4w! 1', 'r 1,F4! .5,E4! .5,C4v1! 1,B3! 1', 'r 1,C4! .5,B3! .5,A3! .5,B3! .5,A3! 1', 'r 1,F3! .5,A3! .5,B3t1! 2', 'r 1,B3! 1,E4! 1.5,C4! .5', 'E3! 1,r 3'),
        band: [bars(dm(E, E, E, E, true), dm(D), dm(A), dm(F, F, F, D), dm(C), dm(D), dm(E, E, E, E, true), 'E2+F2 1,E2px_ .5,r .5,E2px_ .5,r .5,E2px_ .5,r .5')] },
      { name: 'hush', bpm: 66, mark: 'pp', one: 'r 1,B4 1,E5w 2', two: O, band: ['E2p_ 1,E2px_ .5,r .5,E2px_ .5,r .5,E2px_ .5,r .5'] },
      { name: 'camellia', bpm: 66, mark: 'mp',
        one: bars('r 1,B4+n:B3 1,E5w+n:E4 1.5,C5t2 .5', 'r 1.5,B4 .5,F4^1@.5 2 3', 'r 1,F#4 .5,A4 .5,C5v1 1.5,B4 .5', 'r 1.5,A4 .5,B4w+n:B3 2', 'r 3,B4 .5,E5 .5', 'r 3,B4 .5,F#4 .5', 'r 1,C5 .5,B4 .5,A4 .5,B4 .5,A4 1', 'r 1,F#4 .5,A4 .5,B4w 2'),
        two: bars('r 1.5,E3_ 1,B3_ 1.5', 'r 3,D3/A3/F#4 1', 'r 2.5,D3_ .5,A3_ .5,F#4_ .5', 'r 2.5,B3 .5,E4^2@.25 1', 'r 1,C4! .5,B3! .5,C4! 1,E4w! 1', 'r 1,F#4! .5,E4! .5,C4v1! 1,B3! 1', 'r 1,E4 .5,r .5,C4 .5,E4 .5,C4 1', 'r 1,D3/A3 .5,r .5,F#4 1,>1-13 1'),
        band: [bars(dm(E), dm(D), dm(D, D, A, D), dm(G), dm(C, C, C, G), dm(D, D, A, D), dm(A), dm(D))] },
      { name: 'lamp', bpm: 66, mark: 'mf',
        one: bars('r 1,B4+n:B3 1,E5w+n:E4 1.5,C5t2 .5', 'r 1.5,B4+f:B3 .5,F4w+n:A3 2', 'r 1,E5+f:E4 .5,C5 .5,E5+n:E4 1,F5+n:F4 1', 'r 1,A5+n:A4 .5,F5+f:F4 .5,E5+n:E4 1,C5v1 1', 'r 1,B4+n:B3 1,E5^1~@.5+n:E4 1.5,C5 .5', 'r 1,B4+n:B3 1,F4v1+n:A3 2', 'E3/B3/E4 4', 'r 1.5,n:F#4° 2.5'),
        two: bars('r .5,E3 .5,B3 .5,E4 .5,B3 .5,E3 .5,B3 .5,E4 .5', 'r .5,D3 .5,A3 .5,B3 .5,F4 .5,A3 .5,D3 .5,A3 .5', 'r .5,E3 .5,C4 .5,A3 .5,E4 .5,C4 .5,A3 .5,C4 .5', 'r .5,F3 .5,C4 .5,F4 .5,E4 .5,A3 .5,C4 .5,E4 .5', 'r .5,E3 .5,B3 1,E4 .5,B3 .5,E4 1', 'r .5,D3 .5,B3 1,F4 1,>1-13 1', 'E3+B3 1,E4 1,B4 2', O),
        band: [bars(dm(E, E, E, E, true), dm(D), dm(C), dm(F, F, A, F), dm(E, E, E, E, true), dm(D), 'E2p+E3p 2,E2px .5,r .5,E2px .5,r .5', 'E2px_ .5,r .5,E2px_ .5,r .5,E2px_ .5,r .5,E2px_ .5,r .5')] },
    ],
  }), { first: [[0, 61], [4, 63]], snow: [[0, 63], [32, 64]], thicker: [[0, 64], [28, 66], [32, 60]], hush: [[0, 60]], camellia: [[0, 60], [32, 63]], lamp: [[0, 63], [12, 62], [16, 59], [20, 54], [24, 45]] },
    [['thicker', 0], ['thicker', 28, 'f'], ['thicker', 29, 'pp']]);
}

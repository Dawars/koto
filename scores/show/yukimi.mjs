// Yukimi, looking at the snow. Task: silence has weight. The first beat of every bar belongs to the snow, a soft even beat that never stops, and nobody else plays on it. In the middle of the sentence the tune stops and waits: one note hangs in the air while the ground under it sinks.
// The hook sings yuki ga ... furu, snow is falling: up, a long note, a short one that hangs over the empty beat; then quickly the rest, down to a cold note beside home (F). Later the same tune says hana ga ... saku, a flower blooms: there the F becomes F sharp.
// Twice something falls into the empty beat: a load of snow from a pine, and at the end the home note, with everybody. String 6 of koto 1 is the F sharp. Nobody plays it before the snow has slid off it, and it is the last sound of all.
export const hook = ['snow', 0, 8];
export const about = {
  title: 'Yukimi 雪見, looking at the snow', by: 'Our own piece for two kotos, with shamisen and bass koto, written on 25 December 2026',
  about: 'A garden at dusk, made for looking at the snow. The first beat of every bar belongs to the snow, and everybody leaves it empty: silence has weight. Only two things ever fall into it, a load of snow from a pine and, at the very end, the home note.',
  parts: {
    first: ['Snow begins', 'It makes no sound, and one hears that: a soft beat, and the first flakes, near and far.'],
    snow: ['Snow is falling', 'The tune says yuki ga, waits, and says furu. The second koto answers in the pauses; somebody has cold teeth.'],
    thicker: ['Thicker', 'The low koto has the tune, and flakes come down over it, three against the beat, until the branch cannot hold them.'],
    hush: ['Nobody moves', 'Two notes, and somebody breathes out.'],
    camellia: ['The camellia', 'Where the snow was there is a flower. The left hand presses F up to F sharp, and one after the other sees it.'],
    lamp: ['The lamp is lit', 'Everybody has the tune, slower and slower, and lands on the first beat together. Under the snow the flower is still there.'],
  },
};
export default function ({ piece, bend, strings, bars, bass, sangen }) {
  const ONE = strings('E3 A3 B3 E4 F4 F#4 A4 B4 C5 E5 F5 A5 B5'), TWO = strings('D3 E3 F3 A3 B3 C4 E4 F4 F#4 A4 B4 C5 E5'), O = 'r 4';
  // the beat: the bare finger on a low string, stopped after half a beat; the first one of a bar rings, and now and then it is an octave. The strings are not equally loud, so some have ! or _ or their octave
  const how = (q, x) => q.split('+').map(n => n.replace(/^(\w+)/, `$1p${x}`)).join('+'), dm = (a, b = a, c = b, d = b) => `${how(a, '')} 1,${[b, c, d].map(q => `${how(q, 'x')} .5,r .5`).join(',')}`;
  const E = 'E2', EE = 'E2+E3_', E8 = 'E2+E3', D = 'D2!+D3_', DD = 'D2!+D3', C = 'C2!', CC = 'C2!+C3_', A = 'A2_', F = 'F2', G = 'G2', far = 'E2px_ .5,r .5', shiver = Array(6).fill('E4x_ .125').join(',');
  // hirari: three neighbours down, half a beat each, three against the beat, with the bare finger. more: as many before them, softer (on: from which level)
  const fall = (a, b, c, low) => `${a}p${low ? `+f:${low}p` : ''} .5,${b}p .5,${c}p .5`, more = (on, ...n) => `r 1,${n.map(q => `${on}:${q}p_ .5`).join(',')},r ${3 - n.length / 2}`;
  return bend(piece({
    id: 'yukimi', title: 'Yukimi', scene: 'winter', even: true, expressed: true, strings: ONE, second: TWO, taste: [5, 0, 8], rough: 3, players: [sangen(.8, strings('E3 B3 E4')), bass(.42)],
    sections: [
      { name: 'first', bpm: 66, mark: 'p', one: O, two: 'E3_ 1.5,B3_ 1.5,B4° 1', band: [O, dm(E)] },
      { name: 'snow', bpm: 66, mark: 'p',
        one: bars('r 1,B4 1,E5w 1.5,C5t2 .5', 'r 1.5,B4 .5,F4w 2', 'r 1,C5 .5,B4 .5,C5 1,E5w 1', 'r 1,F5 .5,E5 .5,C5v1 1,B4+n:B3 1', 'r 1,C5 .5,B4 .5,A4 .5,B4 .5,A4+n:A3 1', 'r 1,F4 .5,A4 .5,B4t1+n:B3 2', 'r 1,B4 1,E5^1~@.5+n:E4 1.5,C5 .5', 'r 1.5,B4 .5,E4+n:E3 2'),
        two: bars(O, 'r 3,B3 .5,E4 .5', 'r 2.5,A3_ 1,E4_ .5', 'r 2.5,F3_ 1,A4° .5', 'r 1.5,E4_ 2,A4° .5', 'r 2.5,F3 .5,A3 .5,B3 .5', 'r 1.5,B3_ 1,E3_ 1,E4_ .5', 'r 2.5,B4° 1.5'),
        band: [bars(O, O, O, `r 3.125,${shiver},r .125`, 'r .5,E4h .5,r 2.5,C4h_ .5', 'r .5,A3h .5,r 3', 'r .5,E4h .5,r 2,B3h_ .5,r .5', `r .5,B3h .5,r 2,${shiver},r .25`), bars(dm(EE, E), dm(D), dm(A), dm(F, F, F, D), dm(C), dm(D), dm(EE, E), dm(E))] },
      // the low koto has the whole tune, and the shamisen walks with it; it is cut off in its last breath
      { name: 'thicker', bpm: 66, mark: 'p',
        one: [bars(`r 2.5,${fall('F5', 'E5', 'C5')}`, `r 2.5,${fall('C5', 'B4', 'A4')}`, `r 2.5,${fall('E5', 'C5', 'B4')}`, `r 2.5,${fall('C5', 'B4', 'A4')}`, `r 1,${fall('F5', 'E5', 'C5', 'F4')},${fall('B5', 'A5', 'F5', 'B4')}`, `r 1,A5p+f:A4p .5,F5p .5,r .5,${fall('B5', 'A5', 'F5', 'B4')}`, 'r 1,B5p+f:B4p .5,A5p+f:A4p .5,B5p+f:B4p .5,A5p+f:A4p .5,>13-1 1', 'E3! 1,r 3'),
          bars(more('f', 'E5', 'C5', 'B4'), more('f', 'F5', 'E5'), more('n', 'F5', 'E5', 'C5'), more('n', 'F5', 'E5', 'C5'), O, O, O, O)],
        two: bars('r 1,B3! 1,E4w! 1.5,C4! .5', 'r 1.5,B3! .5,F3! 2', 'r 1,C4! .5,B3! .5,C4! 1,E4w! 1', 'r 1,F4! .5,E4! .5,C4v1! 1,B3! 1', 'r 1,C4! .5,B3! .5,A3! .5,B3! .5,A3! 1', 'r 1,F3! .5,A3! .5,B3t1! 2', 'r 1,B3! 1,E4! 1.5,C4! .5', 'E3! 1,r 3'),
        band: [bars('r .5,E3h_ .5,B3 .5,E3u_ .5,E4 1,E4u_ .5,C4 .5', 'r .5,A3h_ .5,r .5,B3 .5,F3 .5,F3u_ .5,B3h_ .5,A3h_ .5', 'r .5,E3h_ .5,C4 .5,B3 .5,C4 .5,C4u_ .5,E4 .5,E4h_ .5', 'r .5,F3h_ .5,F4 .5,E4 .5,C4 .5,C4u_ .5,B3 .5,A3h_ .5', 'r .5,C4h_ .5,C4! .5,B3! .5,A3! .5,B3! .5,A3! .5,A3u_ .5', 'r .5,A3h_ .5,F3! .5,A3! .5,B3! .5,B3u_ .5,A3h_ .5,A3u_ .5', 'r .5,E3h_ .5,B3! .5,E3u_ .5,E4! .5,E4u .5,E4 .25,E4u .25,C4! .5', 'E3x! 1,r 3'),
          bars(dm(EE, E), dm(D), dm(A), dm(F, F, F, D), dm(C), dm(D), dm(E8), `E2+F2 1,${far},${far},${far}`)] },
      { name: 'hush', bpm: 66, mark: 'pp', one: 'r 1,B4 1,E5w 2', two: O, band: ['r 2.5,F3_ .5,/E3 1', `E2p_ 1,${far},${far},${far}`] },
      // the flower. Then the others see it, one after the other: from E up to F sharp
      { name: 'camellia', bpm: 66, mark: 'mp',
        one: bars('r 1,B4+n:B3 1,E5w+n:E4 1.5,C5t2 .5', 'r 1.5,B4 .5,F4^1@.5 2 3', 'r 1,F#4 .5,A4+f:A3 .5,C5v1+n:E4 1.5,B4+f:B3 .5', 'r 1.5,A4+f:A3 .5,B4w+n:B3 2', 'r 3,B4p .5,E5p .5', 'r 3,B4p .5,F#4p .5', 'r 1,C5+n:E4 .5,B4+f:B3 .5,A4+n:A3 .5,B4+f:B3 .5,A4+f:A3 1', 'r 1,F#4 .5,A4+f:A3 .5,B4w+n:B3 2'),
        two: bars('r 1.5,E3_ 1,B3_ 1.5', 'r 3,D3/A3/F#4 1', 'r 2.5,D3_ .5,A3_ .5,F#4_ .5', 'r 2.5,B3 .5,E4^2@.25 1', 'r 1,C4! .5,B3! .5,C4! 1,E4w! 1', 'r 1,F#4! .5,E4! .5,C4v1! 1,B3! 1', 'r 1,E4 .5,r .5,C4 .5,E4 .5,C4 1', 'r 1,D3/A3 .5,r .5,F#4 1,>1-13 1'),
        band: [bars(O, 'r 3.5,E4 .25,/F#4 .25', 'r .5,A3h_ .5,r 3', 'r 3.5,A3 .25,/B3 .25', 'r .5,G3h_ .5,C4 .5,B3 .5,C4 .5,C4u_ .5,E4 .5,G3h_ .5', 'r .5,A3h_ .5,F#4 .5,E4 .5,C4 .5,C4u_ .5,B3 .5,F#3h_ .5', 'r .5,E3h .5,r .5,E4h_ .5,r 1.5,A3h_ .5', 'r .5,A3h_ .5,r .5,A3 .5,B3 .5,B3u .5,F#4 .5,F#4u .5'),
          bars(dm(E), dm(D), dm(D, D, A, D), dm(G), dm(C, C, C, G), dm(D, D, A, D), dm(A), dm(D))] },
      { name: 'lamp', bpm: 66, mark: 'mf',
        one: bars('r 1,B4+n:B3 1,E5w+n:E4 1.5,C5t2 .5', 'r 1.5,B4+f:B3 .5,F4w+n:A3 2', 'r 1,E5+f:E4 .5,C5+f:A3 .5,E5+n:E4+f:A4 1,F5+n:F4+f:A4 1', 'r 1,A5+n:A4+f:F4 .5,F5+f:F4 .5,E5+n:E4+f:A4 1,C5v1+f:F4 1', 'r 1,B4+n:B3 1,E5^1~@.5+n:E4+f:B4 1.5,C5 .5', 'r 1,B4+n:B3 1,F4v1+n:A3 2', 'E3/B3/E4 4', 'r 1.5,n:F#4° 2.5'),
        two: bars('r .5,E3 .5,B3 .5,E4 .5,B3 .5,E3 .5,B3 .5,E4 .5', 'r .5,D3 .5,A3 .5,B3 .5,F4 .5,A3 .5,D3 .5,A3 .5', 'r .5,E3 .5,C4 .5,A3 .5,E4 .5,C4 .5,A3 .5,C4 .5', 'r .5,F3 .5,C4 .5,F4 .5,E4 .5,A3 .5,C4 .5,E4 .5', 'r .5,E3 .5,B3 1,E4 .5,B3 .5,E4 1', 'r .5,D3 .5,B3 1,F4 1,>1-13 1', 'E3+B3 1,E4 1,B4 1,E5 1', 'r 1,E3/B3 3'),
        band: [bars('r .5,E3h_ .5,B3 .5,B3u_ .5,E4 .5,E4u_ .5,E4h_ .5,C4 .5', 'r .5,A3h_ .5,r .5,B3 .5,F4 .5,F4u_ .5,A3h_ .5,A3u_ .5', 'r .5,C4h_ .5,E4 .5,C4 .5,E4 .5,E4u_ .5,F4 .5,F4u_ .5', 'r .5,F3h_ .5,A4 .5,F4 .5,E4 .5,E4u_ .5,C4 .5,C4u_ .5', 'r .5,E3h_ .5,B3 1,E4 1,E4u_ .5,C4 .5', 'r .5,A3h_ .5,B3 1,F4 1,F4u_ .5,F4u_ .5', 'E3+B3x! 1,r 3', O),
          bars(dm(E8), dm(DD), dm(CC), dm('F2!', 'F2!', 'A2', 'F2!'), dm(E8), dm(DD), `${how(E8, '')} 1,E2px .5,r .5,E2px .5,r .5,${far}`, `${far},${far},${far},${far}`)] },
    ],
  }), { first: [[0, 61], [4, 63]], snow: [[0, 63], [32, 64]], thicker: [[0, 64], [28, 66], [32, 60]], hush: [[0, 60]], camellia: [[0, 60], [32, 63]], lamp: [[0, 63], [12, 62], [16, 59], [20, 54], [24, 45]] },
    [['thicker', 16], ['thicker', 27, 'mp'], ['thicker', 28, 'f'], ['thicker', 29, 'pp'], ['lamp', 25], ['lamp', 28, 'pp']]);
}

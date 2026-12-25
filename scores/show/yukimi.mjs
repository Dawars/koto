// Yukimi, looking at the snow. Task: silence has weight. The first beat of every bar belongs to the snow, a soft even beat of the bass koto, and nobody else plays on it. In the middle of the sentence the tune stops and waits: one note hangs in the air while the ground under it sinks.
// The hook sings yuki ga ... furu, snow is falling: up, a long note, a short one that hangs over the empty beat; then quickly the rest, down to a cold note beside home (F). One koto says yuki ga and the other says furu, so the silence lies between two people. Later the same tune says hana ga ... saku, a flower blooms: there the two have changed places, and the F becomes F sharp.
// Twice something falls into the empty beat: a load of snow from a pine, and at the end the home note, with everybody. Once something rises in it: the F of koto 2, plucked before the beat and pressed up to F sharp on it. The open F sharp is string 6 of koto 1 and string 9 of koto 2. Nobody plucks it before the snow has slid off, and it is the last sound of all.
export const hook = ['lamp', 1, 7];      // where koto 1 has the whole of it; before that the two share it, and in "thicker" koto 2 has it
export const about = {
  title: 'Yukimi 雪見, looking at the snow', by: 'Our own piece for two kotos, with shamisen and bass koto, written on 25 December 2026',
  about: 'A garden at dusk, made for looking at the snow. The first beat of every bar belongs to the snow, and everybody leaves it empty: silence has weight. One koto begins the sentence, the other ends it, and the silence lies between them. Only two things ever fall into it, a load of snow from a pine and, at the very end, the home note.',
  parts: {
    first: ['Snow begins', 'It makes no sound, and one hears that: a soft beat, and the first flakes, two near and one far.'],
    snow: ['Snow is falling', 'Koto 1 says yuki ga and waits, koto 2 says furu. The tune goes to and fro over the empty beats, and whoever listens answers softly. Somebody has cold teeth.'],
    thicker: ['Thicker', 'Koto 2 has the whole tune, low. Over it koto 1 lets flakes come down, three against the beat, higher and higher, until the branch cannot hold them.'],
    hush: ['Nobody moves', 'Two notes, and somebody breathes out. For two beats even the snow is silent.'],
    camellia: ['The camellia', 'Where the snow was there is a flower. Now koto 2 begins the sentence and koto 1 ends it: the left hand presses F up to F sharp, and a moment later koto 2 sees it too. Then one has the long line and the other the first tune, slowly, and they change.'],
    lamp: ['The lamp is lit', 'Both kotos have the tune, an octave apart, slower and slower, and everybody lands on the first beat together. Under the snow the flower is still there.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, bars, bass, sangen }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '11/9': 5, '10/8': 3, '10/9': 4 }, { '4/2': 7, '2/3': 8, '7/5': 11, '7/6': 12 }],
    sway: [4.05, 14],
    arcs: { snow: [.4, -.55, .35, -.6, .5, -.45, .65, -.8], thicker: [-.45, .1, .45, .8, .3, .95, 1.3, .1], hush: [-.9], camellia: [.55, -.25, .65, -.4, .55, -.1, 1, -.45], lamp: [.1, .5, .2, -.2, .35, -.55, -1.05, -1.8] },
    under: { 'snow 2': -.9, 'snow 4': -.9, 'thicker 8': -.8, 'camellia 2': -.8 }, trim: { shamisen: 1.3, bass: 1.25 }, balance: { bass: { 'snow 2': -1.7, 'thicker 8': -1.8, 'camellia 2': -1.4 }, shamisen: { 'snow 4': -1.8 } }, shape: (part, k, beat, along) => part === 'camellia' && k && along<.25 ? .85 : 0,
  });
  // Koto 1 lies higher: all notes of the hook are on strings 5 to 10, where the left hand can sway and press them, and above them are F, A and B for the flakes. Koto 2 has the same tune an octave lower, down to D, and at koto 1's height too, but there its E, C and B stay plain
  const ONE = strings('E3 A3 B3 E4 F4 F#4 A4 B4 C5 E5 F5 A5 B5'), TWO = strings('D3 E3 F3 A3 B3 C4 E4 F4 F#4 A4 B4 C5 E5'), O = 'r 4';
  // The beat of the snow: the bare finger on a low string, stopped at once, four times in a bar. It is felt more than heard, about nine decibels under the kotos. The strings are not equally loud, so each has its own marks: first the soft forms, then stronger ones for the flower and the lamp
  const beat = q => q.split('+').map(n => n.replace(/^(\w+)/, '$1px')).join('+'), dm = (a, b = a, c = b, d = b) => [a, b, c, d].map(q => `${beat(q)} .3,r .7`).join(',');
  const E = 'E2', EE = 'E2+E3_', D = 'D2!+D3_', A = 'A2_', F = 'F2', C = 'C2!', CE = 'C2!+E3_', E1 = 'E2+E3', D1 = 'D2!+D3', C1 = 'C2!+E3', A1 = 'A2', G1 = 'G2!', E2 = 'E2!+E3!', D2 = 'D2!+D3!', C2 = 'C2!+C3_', F2 = 'F2!+F3!', far = 'E2px_ .3,r .7';
  return bend(piece({
    id: 'yukimi', title: 'Yukimi', scene: 'winter', both: true, even: true, expressed: true, strings: ONE, second: TWO, taste: [5, 0, 8],
    rough: 3,      // the load of snow: E and F at once
    players: [sangen(1.05, strings('E3 B3 E4')), bass(.255)],
    sections: [
      // The first flakes fall every one and a half beats, against the beat of the snow: two near (koto 2), one far (koto 1). The fourth is the first note of the tune
      { name: 'first', bpm: 66, mark: 'p', lead: '-', place: ['1.5', '.7'], one: 'r 3.5,B5- .5', two: 'r .5,E3- 1.5,B3- 2', band: [O, dm(E)] },
      // Yuki ga ... furu. Then the long line, a bar each, over the same empty beat but upwards: from E to F, from B to C. In the last two bars the hook again, home this time. Whoever listens has the first two notes back, or slow single notes after the beat, a push that is let go again, a bell. The last answer is already the first fall of flakes
      { name: 'snow', place: ['.4 1 1 .35 .95 .25 .2 .95', '1 .4 .35 1 .3 .95 .95 .2'], bpm: 66, mark: 'p', lead: '1 2 2 1 2 1 1 2',
        one: bars('r 1,B4! 1,E5w! 1.5,C5t2! .5', 'r 3,B3- .5,E4- .5', 'r 1.5,E3- 1,A3- 1,E4- .5', 'r 1,F5!+f:F4 .5,E5! .5,C5v1! 1,B4!+n:B3 1', 'r .5,A3- 1,E4^1~@.5- 1.5 1.3,A3- .5,n:A4° .5', 'r 1,F4! .5,A4! .5,B4t1!+n:B3 2', 'r 1,B4!+f:B3 1,E5^1~@.5!+n:E4 1.5,C5! .5', 'r 2.5,F5p- .5,E5p- .5,C5p- .5'),
        two: [bars('r 2.5,B3- .5,E4w- 1', 'r 1.5,B4 .5,F4w 2', 'r 1,C5 .5,B4 .5,C5 1,E5 1', 'r 1.5,A3- 1,F3- .5,D3- .5,f:A4° .5', 'r 1,C5 .5,B4 .5,A4 .5,B4 .5,A4t2+n:E4 1', 'r 2.5,F3- .5,A3- .5,B3t1- .5', 'r .5,E3- 1,B3- 1,E4- 1.5', 'r 1.5,B4+f:B3 .5,E4w+n:E3 2'), bars(O, O, O, O, O, 'r .5,n:D3_ 3.5', O, O)],
        band: [bars(O, O, O, 'r 3.25,E4x_ .125,E4ux_ .125,E4x_ .125,E4ux_ .125,r .25' /* cold teeth */, 'r .5,E4h .5,r 2.5,C4h .5', 'r .5,A3h .5,r 3', 'r .5,E4h .5,r 3', O), bars(dm(EE, E), dm(D), dm(A), dm(F, F, F, D), dm(C), dm(D), dm(EE, E), dm(E))] },
      // Koto 2 has the whole tune, an octave lower. Over it koto 1 has falls of three neighbours, half a beat each, two in a bar; their first notes make a line of their own: E F, F C, C E, F C, F B, A B. From the fifth bar on they begin to flutter. The shamisen holds the long notes of the tune by striking them again. Then the branch cracks (shamisen), the load slides (koto 1) and lands on the first beat (both); the tune is cut off in its last breath
      { name: 'thicker', bpm: 66, mark: 'p', lead: '2 2 2 12 2 2 12 12',
        one: bars('r 1,E5p .5,n:C5p .5,B4p .5,F5p .5,E5p .5,C5p .5', 'r 1,F5p .5,E5p .5,r .5,C5p .5,B4p .5,A4p .5', 'r 1,C5p .5,n:B4p .5,A4p .5,E5p .5,C5p .5,B4p .5', 'r 1,F5p .5,E5p .5,C5p .5,C5p .5,B4p .5,A4p .5',
          'r 1,F5p+n:C5p .5,E5p .5,C5p .5,B5p+n:B4p .25,f:B5p_ .25,A5p .25,f:A5p_ .25,F5p .25,f:F5p_ .25', 'r 1,A5p+n:A4p .5,F5p .5,r .5,B5p+n:B4p .25,f:B5p_ .25,A5p .25,f:A5p_ .25,F5p .25,f:F5p_ .25', 'r 1,B5p+n:B4p .25,f:B5p_ .25,A5p+n:A4p .25,f:A5p_ .25,B5p+n:B4p .25,f:B5p_ .25,A5p+n:A4p .25,f:A5p_ .25,>13-1 1', 'E3! 1,r 3'),
        two: [bars('r 1,B3! 1,E4w!+n:E3 1.5,C4! .5', 'r 1.5,B3! .5,F3! 2', 'r 1,C4! .5,B3! .5,C4! 1,E4w!+n:A3 1', 'r 1,F4! .5,E4! .5,C4v1! 1,B3!+n:D3 1', 'r 1,C4! .5,B3! .5,A3! .5,B3! .5,A3t2!+n:E3 1', 'r 1,F3! .5,A3! .5,B3t1!+n:D3 2', 'r 1,B3! 1,E4^1~@.5!+n:E3 1.5,C4! .5', 'E3!+n:F3! 1,r 3'),
          bars('r .5,n:E3_ 2.5,f:E3_ 1', 'r .5,n:D3_ 2,n:A3_ 1,f:D3_ .5', 'r .5,n:A3_ 2,f:E3_ 1,f:E3_ .5', 'r .5,n:F3_ 2,f:F3_ 1,f:D3_ .5', 'r .5,n:E3_ 3,f:F3_ .5', 'r .5,n:D3_ 2.5,f:F3_ .5,f:D3_ .5', 'r .5,n:E3_ 2.5,f:E3_ 1', O)],
        band: [bars('r .5,E3h .5,r 1,E4_ 1,E4u_ .5,r .5', 'r .5,A3h .5,r 1,F3_ 1,B3h .5,A3h .5', 'r .5,E3h .5,r 1,C4_ .5,C4u_ .5,E4_ .5,E4h .5', 'r .5,F3h .5,r 1,C4_ .5,C4u_ .5,B3_ .5,A3h .5', 'r .5,C4h .5,r 1,A3_ 1,A3_ .5,A3u_ .5', 'r .5,A3h .5,r 1,B3_ .5,B3u_ .5,A3h .5,A3u_ .5', 'r .5,E3h .5,B3_ .5,E3u_ .5,E4 .5,E4u .5,E4x! .5,r .5', O),
          bars(dm(EE, E, EE, E), dm(D, D, F, D), dm(A), dm(F, F, F, D), dm(CE, C, CE), dm(D1), dm(E1), `E2p!+E3p! 1,${far},${far},${far}`)] },
      // Koto 1 begins the sentence and does not go on. The beat of the snow stops halfway. In the silence koto 2 breathes out: E, pressed up to F at once and let go
      { name: 'hush', bpm: 66, mark: 'pp', lead: '12', place: ['1', '1.6'], one: 'r 1,B4! 1,E5w 2', two: 'r 2.5,E4^1~@.1 1.5 1', band: [O, `${far},${far},r 2`] },
      // Hana ga ... saku, with the kotos the other way round. The F is pressed up to F sharp, first in koto 1, then in koto 2, where it rises on the empty first beat. From here on both have it on an open string. What falls in threes was snow; now three notes rise under the tune. In the fourth bar one after the other says "ah": koto 2 slides from E up to F sharp, then the shamisen. Then the long line in the warm colour with the hook over it, a beat to each note; then the same with the hook under it
      { name: 'camellia', place: ['.9 .4 .2 .35 .85 .85 .2 0', '.2 .4 .9 .35 .2 0 .85 .85'], bpm: 66, mark: 'mp', lead: '2 12 1 12 2 2 1 1',
        one: bars('r 1.5,E3- .5,B3- .5,E4w- 1.5', 'r 1.5,B4 .5,F4^1@.5 2 3', 'r 1,F#4 .5,A4+f:A3 .5,C5v1+n:E4 1.5,B4+f:B3 .5', 'r 1.5,A4+f:A3 .5,B4w+n:B3 2', 'r 1.5,B4-+f:E4 1,E5-+n:B4 1,C5- .5', 'r 2.5,B4- 1,F#4-+n:A3 .5', 'r .5,A3- .5,C5+n:E4 .5,B4+f:E4 .5,A4+n:A3 .5,B4+f:E4 .5,A4+n:E4 1', 'r 1,F#4 .5,A4+f:A3 .5,B4w+n:B3 2'),
        two: [bars('r 1,B4+n:B3 1,E5+n:E4 1.5,C5+f:C4 .5', 'r 2.5,D3- .5,A3- .5,F4^1@.5! .5 3', 'r 2.5,E3- .5,A3- .5,F#4-+f:D3_ .5', 'r .5,D3- 2,B3-+n:D3_ .5,E4^2@.25 1', 'r 1,C4+n:E3_ .5,B3 .5,C4+f:E3_ 1,E4w+n:B3_ 1', 'r 1,F#4+n:D3_ .5,E4+f:A3_ .5,C4v1+f:E3_ 1,B3+n:D3_ 1', 'r 1.5,B3- 1,E4w-+f:B3_ 1,C4- .5', 'r 1,B3- 1,F#4- 1,>1-13 1'), bars(O, O, O, O, O, O, 'r .5,n:E3_ 1.5,f:E3_ 1,f:A3_ 1', 'r .5,n:D3_ 2,f:D3_ 1.5')],
        band: [bars(O, O, 'r .5,A3h! .5,r 3', 'r 3.5,A3_ .25,/B3_ .25', 'r .5,G3h! .5,r 2.5,G3h! .5', 'r .5,A3h! .5,r 2.5,F#3h! .5', 'r .5,E3h! .5,r .5,E4h! .5,r 1.5,A3h! .5', 'r .5,A3h! .5,r .5,A3_ .5,B3_ .5,B3u_ .5,F#4 .5,F#4u .5'),
          bars(dm(E1), dm(D1), dm(D1, D1, A1, D1), dm(G1), dm(C1, C1, C1, G1), dm(D1, D1, A1, D1), dm(A1), dm(D1))] },
      // Everybody. The tune in both kotos, an octave apart; koto 2 also has the flicker of the lamp between its notes. The line climbs to the highest A. The hook once more, slower and slower, and its last word lands on the first beat. Then furu, a note from each koto, and the flower under the snow: E and B in koto 2, F sharp in koto 1. Under it the beat of the snow is half as fast
      { name: 'lamp', bpm: 66, mark: 'mf', lead: '12 12 12 12 12 12 12 12', place: [null, '0 0 0 0 0 0 0 1'],
        one: [bars('r 1,B4!+n:E4 1,E5w!+n:B4 1.5,C5t2!+f:E4 .5', 'r 1.5,B4!+f:B3 .5,F4w!+n:A3 1.5,C5- .5', 'r 1,E5!+f:C5 .5,C5!+f:E4 .5,E5!+n:A4 .5,A3- .5,F5!+n:A4 1', 'r 1,A5!+n:C5 .5,F5!+f:A4 .5,E5!+n:A4 .5,A3- .5,C5v1!+n:F4 1', 'r 1,B4!+n:E4 1,E5^1~@.5!+n:B4 1.5,C5!+f:E4 .5', 'r 1,B4!+n:B3 1,F4v1!+f:A3 2', 'E3/B3/E4 1.5,B4-+f:E4 2.5', 'r 1.5,n:F#4° 2.5'), bars('r 1.5,f:E3_ 1.5,f:B3_ 1', O, O, O, 'r 1.5,f:E3_ 2.5', O, O, O)],
        two: [bars('r .5,E3- .5,B3 1,E4 .5,B3- 1,C4t2 .5', 'r .5,D3- 1,B3 .5,F3 1,A3- .5,C4- .5', 'r .5,E3- .5,E4 .5,C4 .5,E4+n:C4 1,F4+n:A3 .5,C4- .5', 'r .5,F3- .5,A4+f:C4 .5,F4+f:A3 .5,E4+n:C4 1,C4+n:F3 .5,A3- .5', 'r .5,E3- .5,B3 1,E4 .5,B3- 1,C4 .5', 'r .5,D3- .5,B3 1,A3w+n:D3 1,>1-13 1', 'E3+n:B3 2,E4w-+f:B3_ 2', 'r 1,E3/B3- 3'),
          bars('r 3,f:E3_ 1', 'r 1,n:A3_ 1.5,f:D3_ 1.5', 'r 2.5,f:E3_ 1.5', 'r 2.5,f:E3_ 1.5', 'r 3,f:E3_ 1', 'r 1.5,f:D3_ 2.5', O, O)],
        band: [bars('r .5,E3h! .5,B3 .5,B3u .5,E4! .5,E4u .5,E4h .5,C4 .5', 'r .5,A3h! .5,r .5,B3 .5,F4! .5,F4u .5,A3h .5,A3u .5', 'r .5,C4h! .5,E4 .5,C4 .5,E4! .5,E4u .5,F4! .5,F4u .5', 'r .5,F3h! .5,A4! .5,F4 .5,E4! .5,E4u .5,C4! .5,C4u .5', 'r .5,E3h! .5,B3 1,E4! 1,E4u .5,C4 .5', 'r .5,A3h! .5,B3 1,F4! 1,F4u .5,F4u .5', 'E3+B3! 4', O),
          bars(dm(E2), dm(D2), dm(C2), dm(F2, F2, A1, F2), dm(E2), dm(D2), `E2p!+E3p! 1,${beat(E)} .3,r .7,${beat(E)} .3,r .7,${far}`, 'E2px_ .3,r 1.7,E2px_ .3,r 1.7')] },
    ],
  }), { first: [[0, 61], [4, 63]], snow: [[0, 63], [32, 64]], thicker: [[0, 64], [28, 66], [32, 60]], hush: [[0, 60]], camellia: [[0, 60], [32, 63]], lamp: [[0, 63], [12, 62], [16, 59], [20, 54], [24, 45]] },
    [['thicker', 16], ['thicker', 27, 'mp'], ['thicker', 28, 'f'], ['thicker', 29, 'pp'], ['lamp', 25], ['lamp', 28, 'p']]);
}

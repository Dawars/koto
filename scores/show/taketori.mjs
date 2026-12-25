// Taketori, the bamboo cutter. Task: a tune that grows like the child, three notes and each time one more, until it is whole; then it rises out of reach.
export const hook = ['stalk', 12, 16];      // with five notes it is a tune already
export const about = {
  title: 'Taketori 竹取, the bamboo cutter', by: 'Our own piece for two kotos and shakuhachi, written on 25 December 2026',
  about: 'An old man cuts bamboo at night, and one stalk shines. The tune in it has three notes, then four, then five: each koto says what the other has just played and adds one, until it is whole, like the child that grows in three months. Then she looks at the moon more and more often, they come down for her, and the tune rises out of reach.',
  parts: {
    stalk: ['The stalk', 'Two strokes of an axe on koto 2, and their echo on koto 1. Then three notes, a half step down and a leap up: Ka-gu-ya. Koto 2 says them again and adds a fourth, koto 1 adds a fifth, and when koto 2 says the five, koto 1 is quicker and adds the sixth. Whoever listens answers with one string, and it is a higher one in each bar.'],
    child: ['The child', 'The whole tune. The kotos sing it by turns, and the turns get shorter: two bars, one bar, half a bar. Koto 1 walks up to the high A, koto 2 brings the tune home. At the end both come to rest together, he on D, she on A.'],
    moon: ['The moon', 'Koto 1 walks towards the moon, each time one string further. Koto 2 calls her name from below, the second time a fifth higher; the third time he does not get beyond two notes. First her D only touches his E♭ and sinks back, then it rises to E. The soft taps are the rabbit in the moon, pounding rice, and the long tone of the shakuhachi is the moon.'],
    cloud: ['The cloud', 'They come for her, and nothing has weight any more: no low string, harmonics, a trembling A. Her tune is upside down, a half step up and a leap down, and each koto has only every second note of it. Neither can play it alone, and nobody can lift an arm.'],
    farewell: ['The farewell', 'Koto 2, the old man, has the first tune on the lowest strings, koto 1 already has the tune of the moon. Then both play the same nine notes, and only the last one is different: he falls back to A, she reaches the last string.'],
    lights: ['The lights', 'The axe and its echo. Her name, three notes from koto 1 and two from koto 2. Then everybody: the two tunes change places, and both kotos come home with the same line, she a fifth above him. Lights go up from his strings to hers. At the very end the axe strikes twice more, far away. The first stroke still has its echo.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, flute, bars, rests }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '11/9': 4, '7/7': 3, '9/9': 4, '9/7': 3, '10/10': 7 }, { '8/8': 13, '7/5': 10, '5/7': 1 }],
    sway: [4.25, 18], breath: [240, 32],
    arcs: { stalk: [-1, -.5, .3, .85, -.7], child: [-.4, .1, .2, .4, .65, 1, 1.35, 1.7], moon: [0, .6, 1.25, .3, .7, -.8], cloud: [.25, .8, 1.3, -.35], farewell: [.5, .7, 1, .5, .1, -.2, -.6, -1.1], lights: [.2, -.2, .25, -.6, .1, -.8, -1.2, -1.6, -2, -2.4] },
    under: { 'moon 2': -.8, 'cloud 4': -1 }, shape: (part, k, beat, along) => part === 'farewell' ? (k ? 1 : -1) * (along-.5) * 4.4 : 0, quicker: part => part === 'lights' ? -.4 : 0,
  });
  // Her name is one small figure: a half step down, then a leap. E♭ D and up to A, the earth; a fifth higher B♭ A and up to E, the moon; again a fifth higher F E, and back down to A. Only in the farewell the last leap goes up instead, to the last string.
  // So koto 1 is hirajōshi on D below (with E♭) and the same a fifth higher above (with E and F), and its strings end where the tune ends. Koto 2 has the same two scales an octave lower, so it can sing both tunes too; it ends on the bright E.
  const ONE = strings('D3 D#3 A3 D4 D#4 G4 A4 A#4 D5 E5 F5 A5 D6'), TWO = strings('D3 D#3 F3 G3 A3 A#3 D4 E4 F4 A4 A#4 D5 E5');
  // The first tune: she is called three times, twice, and then the line walks, up to A and home by step ("child"). The second tune, the moon's ("moon"): the same way from A, but walked, and each time one string further, to D, to E, to F and A. It fits over the first one, bar by bar.
  // Under both there are bare fifths, nearly no thirds: it is not a sweet story. The shakuhachi is the moon: long tones and nothing else, and it stops when she arrives at its A.
  const AXE = 'D3! 2,D3! 2', ECHO = 'r .5,A3- 1.5,r .5,A3- 1.5';
  const p = piece({
    id: 'taketori', title: 'Taketori', scene: 'kaguya', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [1, 0, 7.9], players: [flute(.33)],
    sections: [
      // the axe (koto 2) and its echo (koto 1); then a stalk shines. A game: three notes, and each koto adds one to what the other has just played; the sixth, the bright E, she adds before he has finished. The string that answers goes up with them, D, E♭, F, G
      { name: 'stalk', bpm: 76, mark: 'mp', lead: '12 1 2 1 12', place: ['1 0', '-1 0'],
        one: [bars(ECHO, 'D#4 .5,D4 .5,A4w 3', 'r 2,D#4-+n:D#3 2', 'D#4t1 .5,D4 .5,A4w 1.25,f:A4_ .25,A#4 .5,A4 1', 'r 2,G4-+n:D5 1.5,E5! .5'), bars('r 4', 'r 3,n:D4° 1', rests(3, 4))],
        two: [bars(AXE, 'r 2,D3- .5,A3- 1.5', 'D#3 .5,D3 .5,A3w 1.5,A#3 1.5', 'r 2,F3-+n:F4 2', 'D#3 .5,D3 .5,A3w 1.25,f:A3_ .25,A#3t1 .5,A3 1'), bars(rests(2, 4), 'r 3,n:D4° 1', rests(2, 4))], band: [rests(5, 4)] },
      // she is grown: the whole tune, two bars, two bars, one, one, a half and a half. Whoever does not sing has open fifths, and in the middle he has a wave that falls while she climbs. At the end he comes home to D, and she stays on A, where the moon's tune begins
      { name: 'child', place: ['.6 .5 1 1 .3 .9 .15/.8 0', '1 1 .6 .5 .9 .3 .8/.15 0'], bpm: 76, mark: 'mp', lead: '1 1 2 2 1 2 1/2 12',
        one: [bars('D#4t1 .5,D4 .5,A4w+n:D4 1.25,f:A4_ .25,A#4 .5,A4 .5,E5 .5', 'r 1,F5 .5,E5 .5,A4^1~@.5 2 1.28', 'G4- 1.5,D4- .5,D5-+n:G4 1.5,A4- .5', 'A4- 1,f:A4_ .5,A4- .5,n:A4_ .5,A#4- .5,n:A4_ .5,D5- .5',
          'F5+f:D5 1.5,n:F5- .25,f:F5_ .25,A5+f:D5 1.5,n:A5- .25,f:A5_ .25', 'G4- .5,n:D4- .5,D5- .5,n:G4- .5,A4- .5,n:D4- .5,E5- .5,n:A4- .5', 'D5^1~@.3+f:G4 2 1.3,r 2', 'A#4+n:D#4 1.5,A4w+f:D4 2.5')],
        two: [bars('G3- 1.5,D3- .5,D4-+n:G3 1.5,A3- .5', 'A3-+f:D3 .5,D4- 2.5,D3-+n:A3 1', 'D#3 .5,D3 .5,A3w+n:D3 1.25,f:A3_ .25,A#3t1 .5,A3 .5,F4 .5', 'n:A3- 1,E4 .75,f:E4_ .25,D4 .75,f:D4_ .25,E4t1 1',
          'A4-+f:D4 .5,n:F4- .5,D4- .5,n:A3- .5,F3-+f:D4 .5,n:A3- .5,D4- .5,n:F4- .5', 'n:G3-+f:D3 1,F4 .75,f:F4_ .25,E4^1~@.3+n:A3 2 1.3', 'n:G3-+f:D3 1,D4t1 1,A#3 1,A3v1 1', 'D#3 1.5,D3 1.5,D3p- .5,D3p- .5')],
        band: [bars(rests(2, 4), 'r 2,G5^_ 2', '=G5 3,r 1', 'D5 4', '=D5 2,r 2', 'r 4', 'r 2,A5^_ 2')] },
      // autumn: the moon stands there, and the rabbit in it pounds rice (koto 2, bare finger), but only around her first line; then the tunes go on alone. She walks, he calls: the five notes of her name, then the same a fifth higher, then only two. In the holes of his call she answers with an open fifth
      { name: 'moon', bpm: 76, mark: 'mp', lead: '1 12 12 12 1 12', place: [null, '.5 .5 .8 .8 1'],
        one: [bars('r 1,A4+f:D4 1,A#4w 2', 'D5^1~@.25 2.5 .95,D4- .5,A4- 1', 'r 1,A4 .5,D4- .5,A#4t1 .5,D4- .5,D5^2@.35 1 3', 'r 2.5,A4- .5,E5- 1', 'A4 .5,D4- .5,A#4 .5,D4- .5,D5t1+f:D4 .5,G4- .5,E5 .5,A4- .5', 'F5+f:D5 1.5,n:F5- .5,A5+f:A4 1,A5- 1'), bars('r 1.5,n:D4_ .5,r .5,n:D4_ .5,r 1', rests(5, 4))],
        two: [bars('D3p- 3,D3p- .5,D3p- .5', 'r 1,D#3 .5,D3 .5,A3w+n:D3 1.25,f:A3_ .25,A#3 .5', 'A3w+f:D3 2,G3- 2', 'A3- 1,A#3 .5,A3 .5,E4w+n:A3 1.25,f:E4_ .25,F4 .5', 'E4+f:A3 2,A3-+n:D3 .5,f:D4_ .5,G3- .5,f:D4_ .5', 'F3- 1,F4 1,E4 2'), bars(rests(5, 4), 'r 2,n:*E4 2')],
        band: [bars('=A5_> 2,r 2', 'r 2,A5_ 2', '=A5_> 2,r 1,A5_ 1', '=A5_> 1,r 3', 'r 2,A5_ 2', '=A5_ 2,r 2')] },
      // they come, and nothing has weight any more. The first line of the tune upside down, half a bar too late, and note by note in turn: E F B♭, A B♭ E♭, D E♭ A. Then the players change places, and where the third D should be his heart begins to beat again
      { name: 'cloud', bpm: 76, mark: 'mp', lead: '12 12 12 12', place: ['1', '1'],
        one: [bars('>12-5 2,E5 1,A#4 1', 'r 1,A#4 2,D4 1', 'A4 2.5,F5 1.5', 'r .5,A4 1,D#4 2.5'), bars('r 4', 'r 4', 'n:*A4 2,r 2', 'r 4')],
        two: bars('~A3 2 2,r .5,n:F4° 1.5', 'r .5,A4 1,n:D#3° 2,n:D#3° .5', '>5-12 2,E5 1,A#4 1', 'r 1,A#4 2,D3 1'), band: [bars('A5_ 2,/G5_ 2', '=G5_> 4', 'r 2,G5_ 2', '-A5_> 1.5,r 2.5')] },
      // the farewell: he has the first tune on the lowest strings, she already the moon's, and where one holds a note the other moves. Then both have the same notes together, and only the last one is different
      { name: 'farewell', place: ['.15 .2 .3 .45 .6 .75 .9 1.1', '1.1 .9 .75 .6 .45 .3 .2 .15'], bpm: 76, mark: 'mf', lead: '12 12 12 12 12 12 12 12',
        one: [bars('r 1,A4!+f:D4 1,A#4w! 2', 'D5 2.5,A#4 .5,A4+f:D4 1', 'r 1,A4!+f:D4 1,A#4t1! 1,D5w!+f:A4 1', 'E5 2.5,F5 1,E5t1 .5', 'A4 .5,n:D4- .5,A#4 .5,n:D4- .5,D5t1 .5,n:A3- .5,E5 .5,n:A3- .5', 'F5+f:D5 1.5,n:F5- .25,f:F5_ .25,A5 2',
          'D#4t1 .5,D4 .5,A4w+n:D4 1.25,f:A4_ .25,A#4 .5,A4 .5,E5+n:A4 .5', 'r 1,F5 .5,E5 .5,D6!+f:D5 2'), bars('r 1.5,n:D4_ .5,r .5,n:D4_ .5,r 1', 'n:*D5 2,r 2', 'r 1.5,n:D4_ .5,r .5,n:D4_ .5,r 1', 'n:*E5 2,r 2', 'r 4', 'r 2,n:*A4 2', rests(2, 4))],
        two: [bars('D#3 .5,D3 .5,A3w 1.5,A#3 .5,A3 .5,E4+n:A3 .5', 'r 1,F4 .5,E4 .5,A3w+f:D3 2', 'D#3 .5,D3 .5,A3w+n:D3 1.5,A#3t1 .5,A3 .5,F4 .5', 'n:A3- 1,E4 .75,f:E4_ .25,D4 .75,f:D4_ .25,E4t1+f:A3 1', 'F4+n:F3 1,n:D4_ .5,n:F4- .5,A4t1+n:D4 1,n:E4_ .5,n:A4- .5', 'n:D3-+f:A3 1,F4 .75,f:F4_ .25,E4w+n:A3 1,f:D4- .25,f:A#3- .25,f:A3- .25,f:G3- .25',
          'D#3! .5,D3! .5,A3w!+n:D3 1.25,f:A3_ .25,A#3! .5,A3! .5,E4!+n:A3 .5', 'r 1,F4! .5,E4!+f:A3 .5,A3^1~@.5! 2 1.5')],
        band: [bars('r 2,G5 2', '=G5 2,r 2', 'r 4', 'A5 4', '=A5w 4', '=A5 2,r 2', rests(2, 4))] },
      // the axe and its echo; her name, shared by both. Then everybody: the first tune in koto 1 and the moon's in koto 2, after two bars the other way round. Both come home with the same line, he on D and she a fifth higher, and the lights go up from his strings to hers. After the last chord the axe, far away: one stroke with its echo, one without
      { name: 'lights', bpm: 76, mark: 'p', lead: '12 1/2 12 12 12 12 12 12 12 12', place: ['1 0 0 0 0 0 0 0 0/1 0', '-1 0 0 0 0 0 0 0 0/-1 -1'],
        one: [bars(ECHO, 'D#3 .5,D3 .5,A3 3', 'D#4t1 .5,D4 .5,A4w+n:D4 1.25,f:A4_ .25,A#4 .5,A4 .5,F5+n:D5 .5', 'r 1,E5+n:A4 .75,f:E5_ .25,D5+f:A4 .75,f:D5_ .25,E5t1+n:A4 .75,f:E5_ .25', 'A4+f:D4 .5,D4- .5,A#4 .5,D4- .5,D5t1 .5,A3- .5,E5 .5,A3- .5', 'F5+f:D5 1.5,n:F5- .25,f:F5_ .25,A5+n:A4 1,f:A4- .25,f:D5- .25,f:E5- .25,f:F5- .25',
          'A5+f:D5 1,n:A4- .5,n:D5- .5,F5+n:A#4 1,E5+n:A4 1', 'A#4+n:D#4 1.5,A4w+f:D4 1.5,A4 .25,f:E5 .25,A5 .5', 'D6!+f:D5 3,r .5,A3- .5', 'r 4'), bars(rests(8, 4), 'r 1,n:*D5+D6 1.5,r 1.5', 'r 4')],
        two: [bars(AXE, 'r 2.5,A#3 .5,A3w 1', 'G3 1,A3!+f:D3 .5,n:D4_ .5,A#3!+f:D3 .5,n:F4_ .5,D4!+f:A3 .5,n:A4_ .5', 'E4!+n:A3 1,f:A3_ .5,A3- .5,n:A3_ .5,A#3- .5,n:A3_ .5,D4- .5', 'F4!+n:F3 1,n:D4_ .5,n:F4- .5,A4t1!+n:D4 1,n:E4_ .5,n:A4- .5', 'n:D3- .5,n:A3- .5,F4! .75,f:F4_ .25,E4w!+n:A3 1,n:A3- .5,n:E4- .5',
          'D4^1~@.5!+n:D3 2 1.5,A#3! .5,n:D#3- .5,A3! .5,n:D3- .5', 'D#3! 1.5,D3! .5,A3 .5,D4 .25,f:E4 1.25', 'D3!+f:D4 3,D3 1', 'r 2,D3 2'), bars(rests(8, 4), 'r 1,n:*A3+D4 1.5,r 1.5', 'r 4')],
        band: [bars(rests(2, 4), 'r 2,G5 2', '=G5 3,r 1', 'A5 4', '=A5w 2,r 2', 'D5 4', 'r 4', 'A5_> 2,r 2', 'r 4')] },
    ],
  });
  // Plucked alike, the strings of a koto are not equally loud. The fingers even that out, as a player's do: more for the strings that sound soft (in koto 1 D, B♭ and the high A, the top of the tune), less for those that ring out. Harmonics carry half of the tune in "cloud", so they are plucked harder too
  const HAND = [[1, 1, 1, 1.3, 1, .85, .95, 1.35, 1, .85, .85, 1.4, 1.1], [1, 1, 1, 1, 1, 1, 1.1, 1.05, .9, .85, 1, 1, .8]];
  for (const [k, N] of [p.notes, p.second.notes].entries()) for (const n of N) { const own = n.v ?? .62 * ((n.g ?? .5) / .5) ** .5, by = HAND[k][n.s]; if (n.tech === 'tremolo') n.v = n.strings && !k && n.s === 11 ? .7 : .38; else if (n.tech === 'harmonic') n.v = Math.min(1, 1.4 * own); else if (n.tech !== 'slide' && n.tech !== 'rub' && (by < 1 || (n.g ?? .5) >= .5)) n.v = Math.min(1, by * own); }
  return bend(p, { stalk: [[0, 68], [20, 71]], child: [[0, 71], [16, 74], [24, 74], [32, 70]], moon: [[0, 70], [16, 73], [24, 72]], cloud: [[0, 72], [16, 71]], farewell: [[0, 72], [16, 76], [22, 75], [28, 68], [32, 63]], lights: [[0, 62], [8, 64], [16, 68], [22, 67], [28, 61], [32, 53], [36, 48]] },
  [['child', 12], ['child', 16, 'mf'], ['child', 24], ['moon', 8], ['moon', 20, 'mf'], ['cloud', 10], ['farewell', 0, 'mf'], ['farewell', 16, 'f'], ['farewell', 30, 'f'], ['lights', 4], ['lights', 8, 'mp'], ['lights', 16, 'f'], ['lights', 24, 'f'], ['lights', 28, 'mf'], ['lights', 32, 'f'], ['lights', 34.5, 'mp']]);
}

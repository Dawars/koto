// Hatsuhi, the first sunrise. From one low string to the whole sky, and then a ball game: a tune that is thrown back and forth.
// Everything comes out of a chain of fifths, D A E B F#. The tune flies up through it and comes home through it backwards: F# B E A D. In the dark it has a hole where the F# belongs; the sun fills it.
// The two claps at the end of each line are the crowd's: koto 2 rolls a chord, the bass koto is stopped at once, the shamisen strikes dry. Left sit koto 1 and the bass koto, right koto 2 and the shamisen: in the game each side plays only while it has the shuttlecock.
// The two tunings were chosen by measuring: each string of the calculated koto sounds a little more to one side, and with these the throws of koto 1 come from the left and those of koto 2 from the right. Only the bass koto and the shamisen have a G.
export const hook = ['town', 0, 8];
export const about = {
  title: 'Hatsuhi 初日, the first sunrise', by: 'Our own piece for two kotos, shakuhachi, shamisen and bass koto, written on 25 December 2026',
  about: 'The first morning of the year. People have come in the dark to see the sun rise beside Mount Fuji; then the children play battledore, and a tune flies from koto to koto. It climbs a chain of fifths, D A E B F sharp, and comes home through it backwards. At the end of each line everybody claps twice.',
  parts: {
    night: ['Before dawn', 'One low string, its fifth in koto 1, the next fifth in koto 2. The shakuhachi holds the horizon. The tune has a hole: on one beat nobody plays. Cold hands are clapped together, twice.'],
    edge: ['The edge', 'The tune reaches up from B three times, each time a little higher and each time from the other side. The last time a pressed string leans to the dark side.'],
    sun: ['The sun', 'The F sharp fills the hole. Then once more, with a G under it: now the ground can be seen. The light runs over the strings of koto 2, then of koto 1, and the crowd claps twice.'],
    town: ['Roofs and gates', 'The whole tune, for the first time, two bars for each koto. Whoever does not have it sends each throw back downwards. The last line belongs to both, koto 2 with a second voice below.'],
    game: ['Battledore', 'Left koto 1 and the bass koto, right koto 2 and the shamisen. Each side plays only while it has the shuttlecock: two beats, then one, then half a beat. One flies up out of sight.'],
    kites: ['The kites', 'Everybody looks up. The first tune leaps up and steps down, this one leaps down and steps up. Koto 1 flies first and koto 2 throws on softly; halfway they change.'],
    missed: ['Missed', 'The shuttlecock comes down behind their backs, and the children laugh.'],
    'once more': ['Once more', 'Now each throw is thrown back as it came. This time there is one throw more, up to the highest note of the piece.'],
    all: ['The whole town', 'Everybody has the tune, koto 1 an octave higher at first.'],
    bow: ['Two claps, one bow', 'Broader and broader, down the chain of fifths in long notes. Two claps, a bow over all the strings, and the chord of the sunrise. Koto 2 ends on the bright F sharp, and koto 1 has the last word, high up.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, rests }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '6/5': 9, '3/4': 8 }, { '6/4': 9, '4/2': 11, '3/1': 8, '3/5': 10, '2/4': 9 }],
    sway: [4.8, 17], breath: [150, 22],
    arcs: { night: [0, .6, 1.1], edge: [-.9, .2, 1.1, 1.5], sun: [-1, -.3, .7, 1.5, 1.9], game: [.6, -.3, .7, 1.75, .4, -.3, 1.35, -1], kites: [0, .7, 1.2, 1.6, 0, .7, 1.3, 1.8], missed: [-1.4, -2], 'once more': [1.4, 1, .6, 0, .8, 1.7], bow: [.8, .4, -.3, .4, -.8, -1.3, -2] },
    under: { 'night 1': -1.3, 'night 2': -1.5, 'edge 1': -1, 'sun 2': -1.2, 'game 4': -2.2, 'kites 2': -1.5, 'once more 1': -1.5 }, solo: { 'game 4': 1 }, balance: { shakuhachi: { 'night 1': -1.4, 'night 2': -.7, 'game 4': -1 }, bass: { 'night 3': -.7, 'edge 1': -2, 'sun 2': -2.8, 'kites 2': -1.7, 'bow 4': -1.9, 'bow 6': -2.7 }, shamisen: { 'kites 6': -1 } },
  });
  const ONE = strings('D3 A3 B3 D4 E4 A4 B4 D5 E5 F#5 A5 B5 D6'), TWO = strings('D3 A3 D4 E4 F#4 A4 B4 D5 E5 F#5 A5 B5 D6'), GREAT = strings('D2 E2 F#2 G2 A2 B2 D3 E3 F#3 G3 A3 B3 D4 E4 F#4 A4 B4');
  const _ = 'r 4', q = (...n) => n.map((x, i) => `${i % 4 ? i % 2 ? 'f:' : 'n:' : ''}${x}${i % 4 ? '_' : '-'} .25`).join(',');      // q: quarters of a beat, the first of each four a little stronger; on Easy only those
  // the claps, for everybody
  const A = 'A4!+f:E4 1,A4!+f:E4 1', D = 'D5!+f:D4 1,D5!+f:D4 1', E = 'E5!+f:E4 1,E5!+f:E4 1', ROLL_A = 'A3/E4/A4! 1,A3/E4/A4! 1', ROLL_D = 'D3/A3/F#4! 1,D3/A3/F#4! 1', DRY_A = 'A3x! 1,A3x! 1', DRY_D = 'D3+A3x! 1,D3+A3x! 1', STOP_A = 'A2x! .5,r .5,A2x! .5,r .5', STOP_D = 'D2x! .5,r .5,D2x! .5,r .5';
  // The tune, eight bars: a a' b a''. Two throws of a fifth, a tumble, two claps; home: the chain backwards. OVER_: the same lines as koto 2 has them, with its own claps
  const THROW = 'D4 .5,n:A4w 1.5,E4 .5,n:B4w 1.5', TUMBLE = 'F#5 .5,n:E5 .5,D5 .5,n:B4 .5', DOWN = 'F#5 .5,n:B4 .5,E5 .5,n:A4 .5', SUN = `${TUMBLE},${A}`, HOME = `${DOWN},${D}`, LIFT = 'A4 .5,n:E5w 1.5,B4 .5,n:F#5w 1.5', HALF = `A5 .5,n:F#5 .5,E5t2 .5,n:D5 .5,${E}`, OVER_SUN = `${TUMBLE},${ROLL_A}`, OVER_HOME = `${DOWN},${ROLL_D}`;
  // whoever does not throw sends each throw back downwards, a beat later, and claps along; in b the other goes with the tune, below it
  const BACK = 'r 1,A4- .5,n:D4_ .5,r 1,B4- .5,n:E4_ .5', UNDER = 'r 1,A4- .5,n:D4_ .5', HOMEWARD = 'r 1,A3- .5,n:E4_ .5', WITH = 'F#4 .5,n:A4 1.5,D4 .5,n:D5 1.5', BELOW = `D5 .5,n:B4 .5,A4 .5,n:D4 .5,${A}`;
  const walk = (x, y, a = 'D4') => { const up = z => z.replace('!', ''); return `${x} .5,${a}h_ .5,${up(x)}u_ .5,${a}h_ .5,${y} .5,D4h_ .5,${up(y)}u_ .5,D4h_ .5`; };
  return bend(piece({
    id: 'hatsuhi', title: 'Hatsuhi', scene: 'newyear', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [8, 0, 15.9], rough: 1,      // the G under the second F# of the sunrise
    players: [flute(.55, { lowest: 64 }), { ...sangen(1.6), pan: .55 }, { ...bass(.09, GREAT), pan: -.55 }],
    sections: [
      { name: 'night', bpm: 124, mark: 'mp', lead: '1 1/2 12', place: ['1', '1'],      // the tune at half its speed, thrown over once; where its F# belongs nobody plucks: the hole. Two claps of cold hands
        one: ['D3! 2,D3! .5,n:A3 1.5|D3! .5,A3 1.5,r 2|r 1,D5 .5,B4 .5,A4 1,A4 1'],
        two: ['r 2,A3- 2|r 2,E4! .5,B4w 1.5|r 2,A4!+n:E4 1,A4!+n:E4 1'],
        band: ['r 2,A4_< 2|=A4 4|=A4_> 2,r 2', rests(3, 4), 'D2_ 4|D2_ 4|r 2,A2x .5,r .5,A2x .5,r .5'] },
      { name: 'edge', bpm: 124, mark: 'mp', lead: '1/2 12 1/2 1/2', place: ['1>.75 .75>.5 .5>.25 .25>0', '1>.75 .75>.5 .5>.25 .25>0'],      // from B up, by turns: a third, a fourth, a step more (pressed), and with the next bar line the fifth
        one: ['D4 .5,A4w 1.5,A3- 1,n:E4_ 1|r 1,D5t2 .5,B4 .5,A4+n:E4 1,A4+n:E4 1|E4 .5,B4w 1.5,B3- 2|B4 .5,E5w 1.5,E4- .5,n:A4_ .5,A3- .5,n:A4_ .5', 'r 4|r 4|r 2,n:D4_ 1,f:B3_ 1|r 4'],
        two: ['D3- 1,n:A3_ 1,E4 .5,B4w 1.5|r 2,A4!+n:E4 1,A4!+n:E4 1|A3- 2,B4 .5,D5w 1.5|E4- .5,n:A4_ .5,E4- .5,n:A4_ .5,B4 .5,E5^1@.5 1.5', 'r 4|r 4|r 1,n:E4_ 1,r 2|r 4'],
        band: ['r 4|r 2,A4_ 2|=A4_ 2,-D5_ 2|-E5_ 3,/F5_ 1', rests(4, 4), 'D2 2,A2_ 2|D2_ 2,A2x .5,r .5,A2x .5,r .5|A2_ 4|B2_ 2,E2_ 2'] },
      { name: 'sun', bpm: 124, mark: 'ff', lead: '1 1 12 2 12',      // the F# at last, then once more with the G under it: now the ground can be seen. Tumble, claps and close in long notes; the light runs up over the strings, that is koto 2
        one: [`D3/A3/E4/B4/F#5w! 2,n:*F#5 2|D4/A4/F#5w! 2,E5t2 1,D5 1|B4w 2,${A}|${q('B3', 'D4', 'B4', 'D4', 'B3', 'D4', 'B4', 'D4', 'A3', 'E4', 'A4', 'E4', 'A3', 'A4', 'E4', 'A4')}|${D},>1-10 2`],
        two: `D3/A3/D4/D5! 1,${q('A3', 'D4', 'E4', 'A4', 'D4', 'A4', 'E4', 'A4', 'A3', 'D4', 'E4', 'A4')}|A3/D4/B4! .5,n:D4_ .25,f:A4_ .25,${q('D4', 'A4', 'B4', 'A4', 'E4', 'D4', 'A3', 'D4', 'F#4', 'D4', 'A3', 'D4')}|${q('D4', 'F#4', 'D4', 'A3', 'D4', 'F#4', 'A3', 'D4')},${ROLL_A}|F#5+f:F#4 1,B4+n:D4 1,E5t2+f:E4 1,A4+f:A3 1|${ROLL_D},>13-3 2`,
        band: ['F#5_ 2,-A5_ 2|-B5_ 1,-D6_w 3|=D6 2,r 2|B5_ 2,-A5_ 2|r 4', 'r 4|r 4|r 4|r 4|r 3,A3_ .5,A3u_ .5', `D2! .5,A2! .5,E3! .5,B3! .5,F#4! 2|G2! .5,D3! .5,A3! .5,E4! .5,B4! 2|B2! 2,${STOP_A}|B2 2,E3 1,A2 1|${STOP_D},D2_ 2`] },
      { name: 'town', bpm: 124, mark: 'mf', lead: '1 1 2 2 1 2 12 12', one: [bars(THROW, SUN, BACK, `${HOMEWARD},${D}`, LIFT, BELOW, THROW, HOME)], two: bars(BACK, `${UNDER},${ROLL_A}`, THROW, OVER_HOME, WITH, HALF, 'D3 .5,n:A3 1.5,A3 .5,n:E4 1.5', `D4 .5,n:F#4 .5,A3 .5,n:E4 .5,${ROLL_D}`),
        band: [`r 4|r 4|r 4|r 4|A5_ 2,-B5_ 2|-D6_ 2,r 2|r 4|r 2,D6_. 1,D6_. 1`, bars('G3 1,D4h 1,A3 1,D4h 1', `B3 1,D4h 1,${DRY_A}`, 'G3 1,D4h .5,G3u .5,A3 1,D4h .5,A3u .5', `B3 1,A3 1,${DRY_D}`, walk('D3', 'G3', 'A3'), `A3 .5,D4h_ .5,A3u_ .5,D4h_ .5,${DRY_A}`, 'G3 .5,D4h_ .5,G3u_ .5,D4h_ .5,A3 .5,E4h_ .5,A3u_ .5,E4h_ .5', `B3 .5,D4h_ .5,A3 .5,A3u_ .5,${DRY_D}`),
          `G2 2,A2 2|B2 2,${STOP_A}|G2 2,A2 2|B2 1,A2 1,${STOP_D}|D2 2,G2 2|F#2 2,${STOP_A}|G2 2,A2 2|B2 1,E2 .5,A2 .5,${STOP_D}`] },
      { name: 'game', place: ['0/.75 0/.75 .75/0 .75/0 .25 .2 0 0', '.75/0 .75/0 0/.75 0/.75 .25 .2 0 .75'], bpm: 124, lead: '1/2 1/2 2/1 2/1 12 12 12 1',      // left and right. Each side throws a stack of fifths: the kotos the tune, bass koto and shamisen a fifth under it. Throws of two beats, of one, of half a beat; and one flies up out of sight
        one: [`D4!+n:D3 .5,n:A4+f:A3 1.5,r 2|${TUMBLE.replace('F#5', 'F#5!+n:B4').replace('D5', 'D5!+n:D4')},${A}|r 2,E4!+n:A3 .5,n:B4+f:B3 1.5|r 2,${D}|F#5!+n:B4 .5,n:E5 .5,r 1,A4!+n:A3 1,r 1|D5!+n:D4 .5,n:B4 .5,r 1,E4!+n:A3 1,r 1|D4!+n:D3 1,E4!+n:A3 1,A4!+n:A3 1,B4!+n:B3 1|n:D5!+f:D4 .5,A5+n:A4 3.5`],
        two: [`r 2,E4!+n:A3 .5,n:B4+f:E4 1.5|r 2,${ROLL_A}|D4!+n:D3 .5,n:A4+f:A3 1.5,r 2|F#5!+n:F#4 .5,n:B4 .5,E5!+n:E4 .5,n:A4+f:A3 .5,${ROLL_D}|r 1,D5!+n:D4 .5,n:B4 .5,r 1,A4!+n:A3 1|r 1,A4!+n:A3 .5,n:F#4 .5,r 1,E4!+n:A3 1|r .5,A4!+n:A3 .5,r .5,B4!+n:E4 .5,r .5,E5!+n:E4 .5,r .5,F#5!+n:F#4 .5|r 2,D3- .5,n:A3_ 1.5`],
        band: [`r 4|r 2,A5_'. 1,A5_'. 1|r 4|r 2,D6_'. 1,D6_'. 1|r 4|r 4|D5_ 4|/A5_ 3,r 1`, `r 2,A3 .5,E4 1.5|r 2,${DRY_A}|G3 .5,D4 1.5,r 2|B3 .5,B3u_ .5,A3_ .5,A3u_ .5,D3x_ 1,A3x_ 1|r 1,D4 .5,B3 .5,r 1,A3x 1|r 1,A3 .5,F#3 .5,r 1,A3x 1|r .5,D4 .5,r .5,E4 .5,r .5,A4 .5,r .5,B4 .5|D3_ 1,A3h .5,A3h_ .5,D3_ 1,A3h .5,A3h_ .5`,
          `G2 .5,D3 1.5,r 2|B2 1,F#3 1,${STOP_A}|r 2,A2 .5,E3 1.5|r 2,${STOP_D}|B2 1,r 1,A2x .5,r 1.5|G2 1,r 1,A2x .5,r 1.5|G2 1,A2 1,D3 1,E3 1|D2 4`] },
      { name: 'kites', place: ['0>.4 .4 .35 .15 .8 .8 .8 .8', '.8 .8 .8 .8 0>.4 .4 .35 .15'], bpm: 124, mark: 'mf', lead: '1 1 1 1 2 2 2 2',      // everybody looks up, and there are the kites. The first tune leaps up and steps down; this one leaps down and steps up. One koto flies, the other throws on, softly; halfway they change
        one: ['A5 1.5,E5t2 1.5,F#5 1|B4w 3,D5 1|A4 1.5,B4t2 1.5,D5 1|E5^2~ 3,F#5 1|D4- .5,n:A4_ 1.5,A4- .5,n:E5_ 1.5|D4- .5,n:A4_ 1.5,A4- .5,n:D5_ 1.5|A3- .5,n:E4_ 1.5,E4- .5,n:A4_ 1.5|D4- .5,n:A4_ 1.5,A4- .5,n:D5_ 1.5',
          'r 4|r 1,f:A4_ .5,f:D4_ .5,n:B3_ 1,r 1|r 4|r 1,f:A4_ .5,f:E4_ .5,n:A3_ 1,r 1|r 1.5,f:E5_ .5,r 1.5,f:A5_ .5|r 1.5,f:F#5_ .5,r 2|r 1.5,f:B4_ .5,r 2|r 1.5,f:D5_ .5,r 1.5,f:F#5_ .5'],
        two: ['D3- .5,n:A3_ 1.5,A3- .5,n:E4_ 1.5|D4- .5,n:F#4_ 1.5,D4- .5,n:F#4_ 1.5|A3- .5,n:E4_ 1.5,A3- .5,n:E4_ 1.5|A3- .5,n:E4_ 1.5,A3- .5,n:E4_ 1.5|A5 1.5,E5t2 1.5,F#5 1|B4w 3,D5 1|A4 1.5,B4t2 1.5,E5 1|D5w 4',
          'r 1.5,f:E4_ .5,r 1.5,f:A4_ .5|r 1,f:A4_ .5,f:D4_ .5,r 1.5,f:B4_ .5|r 1.5,f:E4_ .5,r 1.5,f:B4_ .5|r 1.5,f:A4_ .5,r 1.5,f:A4_ .5|n:D4_ 1.5,f:A3_ 1.5,r 1|r 1,f:D4_ .5,f:A3_ .5,n:D4_ 1,r 1|n:A3_ 1.5,f:E4_ 1.5,r 1|r 1,f:F#4_ .5,f:D4_ .5,n:A3_ .5,f:D4_ .5,r 1'],
        band: ['r 4|r 1,F#5_ 2,r 1|A5_ 2,r 2|r 1,A5_ 3|r 4|r 1,F#5_ 2,r 1|A5_ 2,r 2|r 4', ['A3 A3', 'D4 D4', 'E4 D4', 'A3 A3', 'A3 A3', 'D4 D4', 'E4 A3', 'A3 A3'].map(x => x.split(' ').map(n => `r 1,${n} .5,${n}h .5`).join(',')).join('|'), 'D2 4|B2 4|E2 4|A2 4|F#2 4|G2 4|E2 2,A2 2|D2 4'] },
      { name: 'missed', bpm: 124, mark: 'mf', lead: '1 12',      // the shuttlecock comes down behind everybody's back
        one: [`>13-1 2,D3! 1,r 1|F#5t2 .5,n:F#5 .5,r 1,${A}`], two: `A3- 1,n:A3_ 1,D3! 1,r 1|r 1,D5 .5,n:D5 .5,${ROLL_A}`,
        band: ["r 3,D6_'. .25,B5_. .25,A5_. .25,F#5_. .25|D6_'. .25,B5_. .25,A5_. .25,F#5_. .25,r 3", `D3_ 1,A3h_ 1,D3x! 1,r 1|D3 .5,D3u .5,D4h .5,D4h .5,${DRY_A}`, `r 2,D2x! .5,r 1.5|D2 1,A2 1,${STOP_A}`] },
      { name: 'once more', bpm: 124, mark: 'mp', lead: '1/2 1/2 1/2 1/2 12 12',      // now everything is thrown back as it came; and this time one throw more
        one: [`D4!+n:D3 .5,n:A4+f:A3 1.5,r 2|E4!+n:A3 .5,n:B4+f:B3 1.5,r 2|F#5!+n:B4 .5,n:E5 .5,D5!+n:D4 .5,n:B4+f:B3 .5,r 2|${A},r 2|r .5,A4!+n:A3 .5,r .5,B4!+n:B3 .5,r .5,E5!+n:E4 .5,r .5,F#5!+n:B4 .5|r .5,A5!+n:A4 .5,r .5,B5!+n:B4 2.5`],
        two: [`r 2,D4!+n:D3 .5,n:A4+f:A3 1.5|r 2,E4!+n:A3 .5,n:B4+f:E4 1.5|r 2,F#5!+n:F#4 .5,n:E5+f:E4 .5,D5!+n:D4 .5,n:B4 .5|r 2,${ROLL_A}|D4!+n:D3 1,E4!+n:A3 1,A4!+n:A3 1,B4!+n:E4 1|D5!+n:D4 1,E5!+n:E4 1,A3 .5,n:D4 .5,E4 .5,n:A4 .5`],
        band: [`r 4|r 4|r 4|r 2,A5_'. 1,A5_'. 1|D5_< 2,/F#5_< 2|/B5_< 2,/D6_ 2`, `r 2,G3 .5,D4 1.5|r 2,A3 .5,E4 1.5|r 2,B3 .5,B3u .5,D4 .5,D4u .5|${DRY_A},${DRY_A}|G3 1,A3 1,D4 1,E4 1|G4 1,A4 1,A3 .5,A3u .5,A3 .5,A3u .5`,
          `G2 .5,D3 1.5,r 2|A2 .5,E3 1.5,r 2|B2 1,F#3 1,r 2|${STOP_A},${STOP_A}|r .5,D3 .5,r .5,E3 .5,r .5,A3 .5,r .5,B3 .5|r .5,D4 .5,r .5,E4 .5,*A2 2`] },
      { name: 'all', bpm: 124, mark: 'ff', lead: '12 12 12 12',      // everybody has the tune; koto 1 an octave higher at first
        one: [`D5!+n:D4 .5,n:A5+f:A4 1.5,E5!+n:E4 .5,n:B5+f:B4 1.5|F#5!+n:B4 .5,n:E5 .5,D5+n:D4 .5,n:B4 .5,${A}|D3/A3/D4! .5,n:A4w 1.5,A3/E4! .5,n:B4w 1.5|${HOME}`],
        two: `D4!+n:D3 .5,n:A4+f:A3 1.5,E4!+n:A3 .5,n:B4+f:D4 1.5|F#5!+n:F#4 .5,n:E5 .5,D5!+n:D4 .5,n:B4 .5,${ROLL_A}|D4!+n:D3 .5,n:A4+f:A3 1.5,E4!+n:A3 .5,n:B4+f:D4 1.5|F#5!+n:F#4 .5,n:B4 .5,E5!+n:E4 .5,n:A4 .5,${ROLL_D}`,
        band: [`r 4|r 2,A5_'. 1,A5_'. 1|D5_ 2,-E5_ 2|-D6_ 2,D6_'. 1,D6_'. 1`, bars(walk('G3!', 'A3!'), `B3! .5,B3u .5,D4h .5,D4h .5,${DRY_A}`, walk('G3!', 'A3!'), `B3! .5,D4h .5,A3! .5,A3u .5,${DRY_D}`), `G2! 2,A2! 2|B2! 2,${STOP_A}|G2! 2,A2! 2|B2! 1,A2! 1,${STOP_D}`] },
      { name: 'bow', bpm: 124, mark: 'f', lead: '1 2 1/2 12 12 12 12',      // broader and broader: the chain once more down in long notes, two claps, a bow, and the chord of the sunrise. Koto 2 ends on the bright F#, and koto 1 has the last word, high up
        one: [bars('A3/E4/A4! .5,n:E5w 1.5,B3/E4/B4! .5,n:F#5w 1.5', BELOW, 'D3/A3/D4! .5,n:A4w 1.5,A3- 2', 'F#5w+f:B4 1,B4+f:B3 1,E5t2+f:E4 1,A4+f:A3 1', `${D},>13-1 2`, 'D3/A3/E4/B4/F#5w! 4', 'r 2,D6+n:D5 2'), bars(rests(2, 4), 'r 2.5,n:E4_ 1.5', rests(4, 4))],
        two: [bars(WITH, HALF, 'D3- 2,E4! .5,n:B4w 1.5', 'D4!+n:F#4 1,D4 1,A3!+n:E4 1,A3 1', `${ROLL_D},A3- 2`, 'D3/A3/D4/D5! 1,D3 1,A3 1,E4 1', 'B4 1,F#5w! 3'), bars(rests(2, 4), 'r 1,n:A3_ 1,n:A3_ 2', 'r .5,f:A4_ 1,f:F#4_ 1,f:D4_ 1,f:E4_ .5', rests(3, 4))],
        band: ['A5_ 2,-B5_ 2|-D6_ 2,r 2|r 4|F#5_ 1,-B5_ 1,-A5_ 2|r 2,A5_ 2|A5_w 4|=A5_> 1.5,r 2.5', bars(walk('D3!', 'G3!', 'A3'), `A3! .5,D4h .5,A3u .5,D4h .5,${DRY_A}`, 'G3! .5,D4h .5,D4h .5,G3u .5,A3! .5,E4h .5,E4h .5,A3u .5', 'B3! 1,B3u 1,A3! 1,A3u 1', `${DRY_D},D3 1,A3 1`, 'D3+A3! 4', _), `D2! 2,G2! 2|F#2! 2,${STOP_A}|G2! 2,A2! 2|B2! 2,E2! 1,A2! 1|${STOP_D},*A2 2|D2!+A2! 4|r 4`] },
    ],
  }), { night: [[0, 60], [12, 64]], edge: [[0, 64], [16, 84]], sun: [[0, 85], [20, 96]], town: [[0, 96], [32, 108]], game: [[0, 108], [32, 117]], kites: [[0, 117], [12, 114], [32, 117]], missed: [[0, 117], [8, 118]], 'once more': [[0, 118], [24, 124]], all: [[0, 124], [16, 122]], bow: [[0, 121], [4, 117], [8, 109], [12, 99], [16, 88], [20, 77], [24, 69], [28, 66]] },
  [['edge', 0], ['edge', 15.2, 'mp'], ['sun', 12], ['game', 28], ['once more', 8]]);
}

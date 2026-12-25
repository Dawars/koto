// Hina no yoru 雛の夜, the night of the dolls. Task: a small tune climbs the seven steps of the doll stand, each time it begins one string higher, and at the top sit emperor and empress.
// Two players climb by turns, like two children: koto 1 takes the steps 1, 3, 5 and 7, koto 2 the steps 2, 4 and 6. Whoever stands still lands for the other, is the clock or the shoulder drum, or hums a second voice.
// The tune is one move of the hand: a hop onto the step (with a hole while both feet are in the air), then two steps and a bow. hop(3) begins on string 3, hop(4) one string higher; the bow ends on the string where the next hop begins.
// The second tune does the opposite: each phrase begins one string lower. It drops at its end, except the last time; and at the top it leaps up every time. The empress (koto 1) sings it high, the emperor (koto 2) an octave lower.
// Shakuhachi, shamisen and bass koto never have the tune: a second voice in slow notes (its A is on neither koto), a small drum, and a line that walks.
export const hook = ['first steps', 0, 8];
export const about = {
  title: 'Hina no yoru 雛の夜, the night of the dolls', by: 'Our own piece for two kotos, shakuhachi 1.6, shamisen and bass koto, written on 25 December 2026',
  about: 'At night the five musicians on the doll stand wake up and climb its seven steps to play for emperor and empress, the two kotos in front, by turns like two children. The tune is one move of the hand that begins one string higher on every step. In the morning everybody sits in place again, with a perfectly straight face.',
  parts: {
    lamps: ['The lamps are out', 'The clock swings from koto to koto, high and low, and strikes two. One of the dolls blinks, another one blinks back.'],
    'first steps': ['The first step', 'Koto 1 hops onto it: a landing half a beat late, two steps, a bow. Koto 2 is the clock, and in the gap the shoulder drum.'],
    company: ['Company', 'Step two belongs to koto 2. It runs up three times, and each time koto 1 lands for it. They bow together. Then koto 1 takes step three and koto 2 step four, and the others hop up behind.'],
    fans: ['The fans', 'The tune of the two at the top, long, sinking and a little vain: each phrase begins one string lower and drops at its end, only the last one tosses its head. The empress sings on koto 1, the emperor answers on koto 2, and in between the listeners open their fans, right and left.'],
    corridor: ['Somebody in the corridor', 'Step five stops in the air. The small drum was late. Even the clock holds its breath, while footsteps come nearer and go away: whoever walks there has the tune in their feet. One leg trembles.'],
    tiptoe: ['On tiptoe', 'Step five once more, with bare fingers, one doll behind the other.'],
    up: ['Up', 'Step six, bolder than before, and a run to the top.'],
    top: ['The top step', 'Step seven, with all five. Then both tunes at once: koto 1 sings and koto 2 hops, and halfway they change places. Where the tune of the two at the top always dropped it leaps up.'],
    'first light': ['First light', 'A rooster (the shakuhachi), and they run down, step by step and by turns, two steps to a bar.'],
    places: ['In their places', 'The first step again, all in perfect order: the late landing is exactly on the beat, as if nothing had happened. A long bow, and the clock goes on, high and low.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, times, rests }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '1/2': 7, '8/6': 11, '9/9': 4, '13/12': 7, '11/9': 4 }, { '10/9': 4, '8/7': 2, '6/6': 11 }],
    sway: [4.5, 15], breath: [175, 26],
    arcs: { lamps: [-1, 1, -1], company: [.5, -.4, 1.1, -.4, .8, -.4, 1.6, -.6], corridor: [-1, .3, 1, -1.7], tiptoe: [-1, 1.2], up: [0, 1.5], top: [0, .4, 1, .1, 1.5, 0, .7, 1.7, 1, -.8], places: [.6, -.3, -1.3, -1.9, -2.6] },
    under: { 'fans 4': -1.6, 'top 2': -1, 'top 8': -1 }, shape: (part, k, beat, along) => part === 'tiptoe' ? (along-.5) * 1.7 : 0,
  });
  // Nearly the same strings, because both climb. Koto 1 has the D of the top step, koto 2 a low G for the voice of the emperor
  const ONE = strings('E3 B3 C4 E4 F#4 G4 B4 C5 E5 F#5 G5 B5 D6'), TWO = strings('E3 G3 B3 C4 E4 F#4 G4 B4 C5 E5 F#5 G5 B5'), one = step => step + 2, two = step => step + 3;      // the string on which a step begins, on each koto
  const hop = (s, on = '') => `s${s} 1,s${s + 3} .5,n:s${s + 2} .5,r .5,s${s + 4}${on} .5,r 1`, bow = (s, on = '') => `s${s + 3} 1,s${s + 3}${on} 1,r .5,n:s${s + 2} .5,s${s + 1} 1`;      // on: what the left hand does on the landing, and on the second step
  // the same with small quick steps before the hop, and one step struck again, upwards
  const HOP = (s, on = '') => `s${s} .5,f:s${s + 1}_ .25,f:s${s + 2}_ .25,s${s + 3} .5,n:s${s + 2} .5,r .5,s${s + 4}${on} .5,r 1`, BOW = (s, on = '', low = '') => `s${s + 3}${low} 1,s${s + 3}${on} .5,f:s${s + 3}- .5,r .5,n:s${s + 2} .5,s${s + 1} 1`;
  const DOWN = (s, on = '') => `s${s} .25,f:s${s + 1}_ .25,f:s${s + 2}_ .5,s${s + 3}${on} .5,n:s${s + 2} .5`;      // half a bar: the hop without its landing. No time for that, and the feet trip
  const RUN = 'E4 .5,f:F#4_ .25,f:G4_ .25,B4 .5,n:G4 .5,r 1', PON = 'E4^2~@.2';      // the run-up to step two; the shoulder drum, whose tone slides up after the stroke
  const second = low => `${PON}- 1,G4- .5,n:F#4- .5|E4t1- 1,f:${low}_ .5,f:E4_ .5,C4- 1,B3- 1`;      // what whoever stands still hums: it comes in through the hole, with the drum
  const p = piece({
    id: 'hina-no-yoru', title: 'Hina no yoru', scene: 'dolls', both: true, even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 7.9],
    rough: 1,      // on the top step: the high D of the hop over a passing C of the other tune
    players: [flute(.85, { lowest: 64 }), sangen(1.4, strings('E3 B3 E4')), bass(.1, strings('C2 D2 E2 F#2 G2 A2 B2 C3 D3 E3 F#3 G3 A3 B3 C4 D4 E4'))],
    sections: [
      // The clock: its high tick is koto 2, its low one koto 1 with the bare finger. It strikes two. Then one doll blinks on the left, another on the right
      { name: 'lamps', bpm: 104, mark: 'mf', lead: '12 12 1/2', one: 'r 1,B4p 1,r 1,B4p 1|E3+f:B3 1,B4p 1,E3+f:B3 1,B4p 1|r .5,C5pt2 .5,n:B4p 1,r 1,E4p 1', two: 'E5\' 1,r 1,E5\' 1,r 1|E5\' 1,r 1,E5\' 1,r 1|E5\' 1,r 1,n:E5 .5,C5pt2 .5,r 1', band: [rests(3, 4), rests(3, 4), rests(3, 4)] },
      { name: 'first steps', bpm: 104, mark: 'mp', lead: '1 1', one: bars(hop(one(1), 't1'), bow(one(1), 't2')), two: `E5\' 1,B4p 1,E5\' 1,B4p 1|E5\' 1,C5p 1,${PON} 1,B3 .5,n:C4 .5`, band: [rests(2, 4), rests(2, 4), rests(2, 4)] },
      // Step two: koto 2 backs off and runs up three times, koto 1 lands: with one foot, with one after the other, with three. They bow in fourths, as at court. Then by turns, and the others come behind
      { name: 'company', bpm: 104, mark: 'mf', lead: '2/1 2/1 2/1 12 1 1 2 2',
        one: bars('E3-+f:B3 1,r 1.5,C5t1! .5,r 1', 'E3-+f:B3 1,r 1.5,C5! .5,r .5,E5t1 .5', 'n:E3-+f:B3 1,r 1.5,C5t2! .5,n:E5 .5,f:F#5 .5', 'E5+f:E4 1,E5t2 .5,f:E5- .5,r .5,n:C5 .5,B4 1', HOP(one(3), 't2'), BOW(one(3), 't2', '+f:G4'), `C4- 1,r .5,f:G4_ .5,${second('B3')}`),
        two: [bars(`${RUN},B3 .5,n:C4 .5`, `${RUN},B3 .5,n:C4 .5`, `${RUN},r 1`, 'B4+f:B3 1,B4t1 .5,f:B4- .5,r .5,n:G4 .5,F#4 1', `B3- 1,r .5,f:G3_ .5,${second('G3')}`, HOP(two(4)), BOW(two(4), 't1', '+f:C5')), bars(rests(3, 4), `r 2,${PON} 1,r 1`, rests(4, 4))],
        band: [bars(rests(4, 4), 'r 1,A4^_ 3', '-G4> 3,r 1', 'r 1,A4^_ 3', '-E5_ 3,r 1'), bars('r 1,E4x_ 1,r 1,E4x_ 1', 'r 1,E4x 1,r 1,E4x_ 1', 'r 1,E4x_ 1,r 2', 'r 1,E4x 1,r 1,B3x .5,B3xu_ .5', 'r .5,E4xu .5,E4x 1,r 1,B3x .5,B3xu .5', 'r .5,E4xu .5,E4x 1,r 1,E4x .5,E4xu .5', 'r .5,E4xu .5,E4x 1,r 1,B3x .5,B3xu .5', 'r .5,E4xu .5,E4x 1,r 1,E4x .5,E4xu .5'), bars(rests(4, 4), 'D2 2,A2 2', 'G2 2,E2 2', 'C2 2,G2 2', 'A2 2,G2 2')] },
      // She sings high, he an octave lower. His fan opens when she has bowed, hers when he has; then his closes. He tosses his head (a push), and she answers with a curtsy that ends on the string where step five begins
      { name: 'fans', bpm: 104, mark: 'mf', lead: '1 1/2 2 2/1 1 1/2 2 2/1', place: [null, '.6 0 .8 .8 .6 0 .8'],
        one: bars('C4/E4/G4/G5 2,F#5 .5,n:G5 .5,C5t2 1', 'B4^1~@.5 2,r 2', 'r 1,E5- .5,n:B4° .5,r .5,f:B5_ .5,F#5- 1', 'G5- 1,E5- 1,>1-12 1.5,r .5', 'C4/G4/E5w 2,C5 .5,n:E5 .5,G4t2 1', 'F#4w 4', 'r 1,G5- .5,n:E4° .5,r .5,f:E5_ .5,B4- 1', 'r 1,G5 .5,n:E5 .5,C5t2 1,B4 1'),
        two: bars('E3- 1,G3- .5,n:C4- .5,r .5,f:G3_ .5,E4- 1', 'G4- 1,E4- 1,>1-13 1.5,r .5', 'E3/B3/F#4w 2,E4 .5,n:F#4 .5,B3 1', 'G3! 4', 'E3- 1,G3- .5,n:B3- .5,r .5,f:G3_ .5,C4- 1', 'B3- 1,E4- 1,>13-1 1.5,r .5', 'E3/G3/C4w! 2,B3! .5,n:C4 .5,F#4t1! 1', 'E4^2~@.25! 1.5,r 2.5'),
        band: [bars('r 3,E5^_ 1', '=E5w_> 3,r 1', 'r 1,A4^_ 3', '-B4w_> 3,r 1', 'r 2,E5^_ 2', '=E5w_> 3,r 1', 'r 2.5,A4^_ 1.5', '-G4w> 3,r 1'), bars('r 1,E4x 1,r 1,E4x 1', 'r 1,E4x_ 1,r 1,E4x 1', 'r 1,E4x 1,r 1,B3x 1', 'r 1,E4x_ 1,r 1,E4x 1', 'r 1,E4x 1,r 1,E4x 1', 'r 1,E4x_ 1,r 1,E4x 1', 'r 1,E4x 1,r 1,B3x 1', 'r 1,E4x 1,r 2'), 'C3_ 4|B2p 4|A2 4|G2 4|E2 4|D2 4|A2 2,B2p 2|E2 4'] },
      // Step five stops in the air; tick, the small drum is late, tock. Then even the clock holds its breath. Whoever walks there has the tune in their feet, straight, one step to a beat; one floorboard creaks. The leg in the air trembles. The steps go, the clock goes on
      { name: 'corridor', place: ['0>.7 1.1 1.1 .65>.15', '.75 .25 .45 .9'], bpm: 104, lead: '1 2 2 1', one: ['B4 1,F#5 .5,n:E5 .5,r 2|r 4|E5- 4|G4v1 2,E4w 2', 'r 4|r 4|n:*E5 3.5,r .5|r 4'], two: 'G3- 2,E5\' 1,B4p 1|E3 1,B3 1,G3 1,C4^2~@.2 1|B3 1,B3 1,G3 1,E3 1|E5\' 1,B4p 1,E5\' 1,B4p 1',
        band: [rests(4, 4), 'r 2.5,E4x_ .5,r 1|r 4|r 4|r 4', rests(4, 4)] },
      { name: 'tiptoe', place: ['1.1>.75 .75>.4', '1.1>.75 .75>.4'], bpm: 104, mark: 'p', lead: '12 12', one: 'B4p 1,F#5p .5,n:E5p .5,r .5,G5p .5,r 1|F#5p 1,F#5pt1 1,r .5,n:E5p .5,C5p 1', two: 'r 1,B3p 1,F#4p .5,n:E4p .5,r .5,G4p .5|r 1,F#4p 1,F#4pt1 1,r .5,n:E4p .5', band: [rests(2, 4), rests(2, 4), rests(2, 4)] },
      { name: 'up', bpm: 104, mark: 'mf', lead: '2 2', one: `E4- 1,r .5,f:B3_ .5,${PON}- 1,G4- .5,n:F#4- .5|E4t1- 1,r 1,>1-12 2`, two: bars(HOP(two(6)).replace(/^s9/, 'C5+n:C4'), BOW(two(6), '', '+f:G4')),
        band: ['r 2,B4_ 2|=B4_< 2,r 2', 'r .5,E4xu .5,E4x 1,r 1,B3x .5,B3xu .5|B3x .5,B3xu .5,B3x .5,B3xu .5,r 2', 'A2_ 2,G2_ 2|B2p 2,r 2'] },
      // Step seven, in octaves. Then she sings and he hops, steps one and three; then he sings, low, and she hops above him, steps five and seven: one tune sinks while the other climbs. The turn of the head in the second phrase goes up a third now, so that both fit
      { name: 'top', place: ['.4 .35 .3 .2 .1 0 .75', '.4 .35 .3 .2 .1 0 .15'], bpm: 104, mark: 'ff', lead: '12 12 12 12 12 12 2 2 2 2',
        one: bars('E4/B4/E5! .5,f:F#5_ .25,f:G5_ .25,B5!+n:B4 .5,n:G5 .5,r .5,D6!+n:B5 .5,r 1', 'B5+n:B4 1,B5+f:B4 .5,f:B5- .5,r .5,n:G5 .5,F#5t1 1', 'G5!+f:E5 2,F#5 .5,n:G5 .5,D6!+f:B5 1', 'B5!+n:B4 2,G5 .5,n:B5 .5,G5+f:B4 1', 'F#5w! 2,E5 .5,n:G5 .5,B5!+n:B4 1', 'G5! 1,f:E5_ .5,f:C5_ .5,>1-12 1.5,r .5', HOP(one(5)), BOW(one(5), 't2', '+f:B4'), HOP(one(7)), BOW(one(7), '', '+f:B4')),
        two: [bars('E4!+f:E3 .5,f:F#4_ .25,f:G4_ .25,B4 .5,n:G4 .5,r .5,B4!+n:G4 .5,r 1', 'B4 1,B4t1 .5,f:B4- .5,r .5,n:G4 .5,F#4 1', HOP(two(1), 't1'), BOW(two(1), 't2'), HOP(two(3), 't1'), BOW(two(3), 't2'), 'E3/B3/E4w! 2,C4! .5,n:E4 .5,G4t1!+n:G3 1', 'F#4! 4', 'E3/G3/C4w!+n:C5 2,B3!+n:B4 .5,n:C4 .5,F#4t1!+n:F#5 1', 'E4!+n:E3 1,f:B3_ .5,f:E4_ .5,>1-13 1.5,r .5'), bars(rests(7, 4), 'n:*F#4 3,f:E4_ .5,f:G4_ .5', rests(2, 4))],
        band: [bars('B4 4', '=B4> 2,-A4 1.5,r .5', 'E5 4', '=E5> 3,r 1', 'D5> 4', '-C5 2,r 2', 'B4 2,-A4 2', '=A4 3,r 1', 'A4 2,-B4 2', '-E5 2.5,r 1.5'),
          bars('E4x 2,B3x 1,E4x .5,E4xu .5', 'B3x 2,E4x 1,B3x .5,B3xu .5', 'E4x 2,A3x 1,B3x .5,B3xu .5', 'B3x 2,E4x 1,E4x .5,E4xu .5', 'B3x 2,E4x 1,B3x .5,B3xu .5', 'E4x 2,B3x 1,E4x .5,E4xu .5', 'E4x 2,E4x 1,B3x .5,B3xu .5', 'B3x 2,E4x 1,E4x .5,E4xu .5', 'E4x 2,E4x 1,B3x .5,B3xu .5', 'E4x 2,E4x 1,B3x .5,B3xu .5'),
          'E2! 2,B2p 2|D2! 2,A2! 2|C2! 2,A2! 2|G2! 2,G2 2|D2! 2,A2! 2|C2! 2,G2! 2|E2! 2,A2! 2|D2! 2,A2! 2|A2 2,B2p 2|E2! 2,E2 2'] },
      // Down by turns, half a bar for each step; whoever has just run keeps the beat
      { name: 'first light', bpm: 104, mark: 'mf', lead: '1/2 1/2 1/2',
        one: bars(`${DOWN(one(7))},C4- .5,n:F#4_ .5,E4- .5,n:B3_ .5`, `${DOWN(one(5), 't1')},B3- .5,n:E4_ .5,C4- .5,n:E4_ .5`, `${DOWN(one(3), 't1')},E3- .5,n:B3_ .5,E4- .5,n:B3_ .5`),
        two: bars(`E3- .5,n:B3_ .5,E4- .5,n:B3_ .5,${DOWN(two(6))}`, `G3- .5,n:E4_ .5,B3- .5,n:E4_ .5,${DOWN(two(4), 't1')}`, `B3- .5,n:E4_ .5,G3- .5,n:E4_ .5,${DOWN(two(2), 't1')}`),
        band: ['B4_. .25,B4_. .25,E5_ .5,/B4_> 1,r 2|r 4|r 2,E5_ 2', bars('E4x .5,E4xu_ .5,E4x .5,E4xu_ .5,E4x .5,B3xu_ .5,E4x .5,B3xu_ .5', 'E4x .5,E4xu_ .5,B3x .5,B3xu_ .5,E4x .5,E4xu_ .5,E4x .5,E4xu_ .5', 'B3x .5,B3xu_ .5,E4x .5,E4xu_ .5,E4x .5,E4xu_ .5,E4x .5,E4xu_ .5'), 'E2 2,C3_ 2|B2p 2,G2 2|F#2 2,E2 2'] },
      // Nobody has moved. The tune comes home to the tone that the shakuhachi holds; a bow (both let their strings sink); one chord; and the clock of the beginning, high and low
      { name: 'places', bpm: 104, mark: 'mf', lead: '12 12 12 12 12', one: 'C5 1,G5 .5,n:F#5 .5,B5+n:B4 2|G5 1,G5 1,F#5 1,E5 1|G4v1 2,F#4w 2|E3/B3/E4 2,B4p 2|B4p 4',
        two: 'C4 1,G4 .5,n:F#4 .5,B4 2|G4 1,G4t1 1,F#4 1,E4 1|E4v1 2,B3 2|B3/E4/B4 1,E5\' 1,r 1,E5\' 1|r 4',
        band: ['=E5_> 4|=E5_ 4|r 4|E4_> 2.5,r 1.5|r 4', 'E4x 1,E4x_ 1,E4x 1,E4x_ 1|E4x 1,E4x_ 1,B3x 1,E4x_ 1|E4x_ 1,E4x_ 1,B3x_ 1,B3x_ 1|E3+B3 4|r 4', 'C2 2,G2 2|E2 2,B2p 1,E2 1|C2_ 2,B2p 2|E2 4|r 4'] },
    ],
  });
  for (const [N, v] of [[p.notes, .15], [p.second.notes, .32]]) for (const n of N) if (n.tech === 'tremolo') n.v = v;      // a leg that trembles is hardly heard, and at the top the long tones of koto 2 leave room for the hop: the notation has no sign for that
  return bend(p, { lamps: [[0, 96]], 'first steps': [[0, 96], [8, 97]], company: [[0, 97], [32, 101]], fans: [[0, 101], [8, 98], [32, 97]], corridor: [[0, 97], [4, 96], [16, 96]], tiptoe: [[0, 96]], up: [[0, 97], [8, 103]], top: [[0, 103], [8, 104], [36, 104], [40, 103]], 'first light': [[0, 104], [8, 104], [12, 100]], places: [[0, 98], [4, 93], [8, 84], [12, 70], [16, 64], [20, 64]] },
    [['first steps', 0], ['fans', 28], ['corridor', 0, 'mp'], ['corridor', 4, 'p'], ['corridor', 8, 'mf'], ['corridor', 15, 'p'], ['up', 0], ['up', 7.5, 'f'], ['top', 0], ['top', 8, 'f'], ['top', 32, 'ff'], ['top', 39, 'f'], ['first light', 4]]);
}

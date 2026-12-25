// Ryūgū 竜宮, the palace under the sea. Task: everything floats. Long notes that the left hand bends like seaweed, over waves that never stop.
// The hook is a name, called through the water: U-ra-shi-maaa, a wave, Ta-ro-ooo. Ta-ro is always C A, as people call a name everywhere, and only its last vowel tells what happens: C asks, F answers, the high F cries out, E misses home by half a step.
// One note tells the story: E, half a step below home. In the hook it falls away. After three years it stands where home should be. At the box it sinks to E flat. The turtle, which is the left hand, lifts it up again, and only this push is not let go.
// The tuning of koto 1 is the sea: from string 6 up eight strings of light (E F A B flat C E F A), below them five of the deep (F A flat B flat C E flat). A flat and E flat are not touched before the box is opened. The bass koto has the same two in the deep, and D flat, the floor of the old time.
// Who is who: koto 2 the waves (four bars to a big one, with a soft rolled chord, the fans, where it breaks), the shakuhachi the shadow that bends with every bent note, the bass koto the turtle, one slow step after the other. Harmonics are bubbles.
export const hook = ['gate', 0, 6];
export const about = {
  title: 'Ryūgū 竜宮, the palace under the sea', by: 'Our own piece for two kotos, shakuhachi and bass koto, written on 25 December 2026',
  about: 'Urashima Tarō rides down on a turtle, and the folk of the sea call his name. Everything floats: long notes that the left hand bends like seaweed, over waves that never stop. Then he opens the box, and the same call is suddenly old.',
  parts: {
    down: ['Down', 'A slide falls through the light and stops on E, half a step short of home. Somebody calls a name, the other koto answers.'],
    gate: ['The gate', 'The call four times: a question, an answer, a cry, and home. The wave breaks in the hole of every second bar.'],
    lamps: ['The lamps', 'Jellyfish: up in two quick steps, then a long glide. The second time koto 2 swims after it, a bar later and a fifth lower.'],
    'eight arms': ['Eight arms', 'The dance: the name in a skipping step, and two claps. Then the octopus lifts its arms through both kotos, one after the other, and lowers them again, while the shakuhachi dances.'],
    'three years': ['Three years', 'They went by like an afternoon. Koto 2 calls from the shore, koto 1 answers, and the last answer misses home by half a step.'],
    box: ['The box', 'The light goes out: E sinks to E flat over one deep note, and the slide falls to the bottom.'],
    old: ['Old', 'The same call an octave lower, alone with the shakuhachi, over D flat and A flat. Then the left hand presses E flat up to E and holds it.'],
    sea: ['The sea', 'It calls three times, each time from higher up; the third call swims through to the highest note.'],
    sand: ['The sand', 'The question, the answer, and C, E, F: home. The last wave runs up the sand and back, and the low F of the turtle remains.'],
  },
};
export default function ({ piece, bend, strings, bars, times, flute, bass }) {
  const ONE = strings('F3 G#3 A#3 C4 D#4 E4 F4 A4 A#4 C5 E5 F5 A5'), TWO = strings('F3 A3 A#3 C4 E4 F4 A4 A#4 C5 E5 F5 A5 C6'), TURTLE = strings('C2 C#2 D2 E2 F2 G#2 A2 A#2 C3 C#3 D3 D#3 E3 F3 G#3 A3 C4');
  // ---- the call: the name, and what can come after it. The left hand bends a long note soon after the pluck, while the string is still strong, and lets it go again before the wave is over ----
  const NAME = 'A4 1,E5 .5,C5 .5,A#4^2~@.35 1 1.35', LOWER = 'F4 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45', HIGHER = 'A#4 1,F5+n:F4 .5,E5 .5,C5^2~@.35 1 1.35', DOWN = 'E5 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45';
  const ASKS = 'r .5,C5 .5,A4 .5,C5^2~@.35 1.5 1.35', SAYS = 'r .5,C5 .5,A4 .5,F4w 1.5', CRIES = 'r .5,C5 .5,A4 .5,F5+n:F4 1.5', HOPES = 'r .5,C5 .5,A4 .5,E5+n:E4 1.5', MISSES = 'r .5,C5 .5,A4 .5,E4^1~@.4 1.5', HOME = 'r .5,C4 .5,E4 .5,F4w 1.5';
  // the shadow in the water: the shakuhachi begins with the bent note, slides up with it and down with it
  const s1 = 'r 2,A#4_ .35,/C5_ .65', s2 = '/A#4_ .5,r 1,C5_ .35,/D5_ .65,/C5_ .5', s3 = 'r 2,A4_ .4,/A#4_ .6';
  const wave = (...n) => n.map(x => `${x}_ .5`).join(','), surge = (...n) => n.map(x => `${x} .5`).join(','), step = (a, b) => `${a}p! 1.5,${b}p! 1.5`, BUBBLES = 'F4° .25,A4° .25,C5° .5', REST = 'r 3';
  // ---- down ----
  const down = { one: bars('>13-6 2,r 1', REST, NAME, REST), low: bars(REST, 'r 1.5,f:F4° .25,f:A4° .25,n:C5° 1', REST, REST),
    two: [bars('r 1.5,F3_ .5,C4_ .5,E4_ .5', wave('F3', 'C4', 'E4', 'A4', 'E4', 'C4'), wave('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'F3_ .5,C5 .5,A4 .5,C5^2~@.35 1.5 1.35'), bars(REST, REST, REST, 'r 2.5,E4_ .5')],
    flute: bars(REST, REST, s1, s2), bass: times(4, step('F2', 'C3')) };
  // ---- the gate: two big waves, each breaks in the hole of its second bar ----
  const gate = { one: bars(NAME.replace('A4 1', 'C4/F4/A4 1'), ASKS, LOWER, SAYS, NAME.replace('A4 1', 'A4t1 1'), CRIES, DOWN, HOME),
    low: bars('r 2.5,f:F4_ .5', 'r 2,f:C4_ .5,n:E4_ .5', 'n:F3_ .5,f:A#3_ .5,r 1.5,f:C4_ .5', 'r 2,n:C4_ .5,f:F3_ .5', 'n:F4_ .5,r .5,n:E4_ .5,r 1,f:F4_ .5', 'n:A#3_ .5,r 1.5,f:C4_ .5,n:A4_ .5', 'n:C4_ .5,r 2,f:C4_ .5', 'n:F3_ .5,r 1.5,f:C4_ .5,n:A4_ .5'),
    two: bars(wave('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'A3/C4/F4_ 1.5,E4_ .5,C4_ .5,A3_ .5', wave('A#3', 'F3', 'C4', 'F4', 'C4', 'F3'), `A3_ 2,${BUBBLES}`, surge('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'F3/A#3/C4/F4 1.5,A4 .5,C5 .5,A4 .5', 'C4 .5,E4 .5,C4 .5,A#3_ .5,C4_ .5,E4_ .5', wave('F3', 'A4', 'C5', 'A4', 'C5', 'F5')),
    flute: bars(s1, s2, s3, '/A4_ .5,r 1,F4^w 1.5', 'r 2,A#4 .35,/C5 .65', '/A#4 .5,r 1,F5w 1.5', s3, '/A4_ .5,-C5_ 1,-F5_< 1.5'),
    bass: bars(step('F2', 'C3'), step('F2', 'C3'), step('A#2', 'F2'), step('D2', 'A2'), step('F2', 'C3'), step('A#2', 'F2'), step('C3', 'A#2'), step('F2', 'C3')) };
  // ---- the lamps: up in two quick steps, as a jellyfish swims, and then it glides ----
  const GLIDE = 'C5 .5,F5 .5,E5+n:E4 2';
  const lamps = { one: bars(GLIDE, 'C5 1.5,A4w 1.5', 'A4 .5,E5 .5,C5^2~@.35 2 1.6', 'A#4 1.5,F4w 1.5', GLIDE, 'C5 1.5,F5+n:F4 1.5', 'E5 1,C5 1,A#4 1', 'C5^2~@.35 3 1.6'),
    low: bars('r 2,n:C4_ .5,f:E4_ .5', 'n:F3_ .5,r .5,f:C4_ .5,r .5,f:C4_ .5,n:E4_ .5', 'r 1.5,f:F4_ .5,n:C4_ .5,f:E4_ .5', 'n:A#3_ .5,r .5,f:C4_ .5,r 1.5', 'r 1.5,f:A4_ .5,n:C4_ .5,f:E4_ .5', 'n:F3_ .5,r 1.5,f:C4_ .5,n:C4_ .5', 'n:C4_ .5,f:E4_ .5,r .5,f:E4_ .5,r .5,f:C4_ .5', 'r .75,f:E4_ .75,n:C4_ .75,n:E4_ .75'),
    two: bars('A3/C4/A4_ 1.5,C5_ .5,A4_ .5,E4_ .5', wave('F3', 'C4', 'F4', 'C5', 'F4', 'C4'), wave('A3', 'C4', 'F4', 'A4', 'F4', 'C4'), `A#3_ .5,F4_ .5,C5_ .5,r .5,${BUBBLES}`, 'A3/C4/E4/A4 1.5,C5_ .5,A4_ .5,E4_ .5', 'F4 .5,A#4 .5,A4 .5,A#3_ .5,F4_ .5,A4_ .5', wave('C4', 'E4', 'C4', 'E4', 'A#3', 'E4'), 'r .75,C4+E4_ .75,r .75,C4+E4 .75'),
    flute: bars('=F5 1,/E5w 2', '-C5 2,r 1', 'r 1,C5_ .35,/D5_ .9,/C5_ .75', '-D5 1.5,-C5 1,r .5', 'r 1,E5w 2', '-C5 1.5,-F5 1.5', REST, 'C5_ .35,/D5_ .9,/C5< 1.75'),
    bass: bars(step('A2', 'E3'), step('F2', 'C3'), step('D2', 'A2'), step('A#2', 'F2'), step('A2', 'C3'), step('F2', 'A#2'), 'C3p! 1,A2p! 1,A#2p! 1', 'C3 1.125,C2x .375,C3 1.125,C2x .375') };
  // ---- the dance: the same pulse, four steps to a bar. The name in a skipping step (long, short, long, short), Ta-ro-ooo, two claps. Then the octopus: eight arms go up through both kotos, one after the other, and down again, and the flute has the tune ----
  const UP2 = 'F3 .375,A3 .375,C4 .375,E4 .375,r 1.5', DOWN2 = 'r 1.5,F4 .375,C4 .375,A3 .375,F3 .375', DOWN1 = 'F5 .375,n:E5_ .375,C5 .375,n:A4_ .375,r 1.5', CLAPS = 'F4+C5! .75,F4+C5! .75', WHISTLE = "r 1.5,F5'. .75,F5'. .75", HOP = 'F2 .75,C3x .75,F2x! .75,F2x! .75';
  const arms = { one: bars('A4t1 1.125,n:E5 .375,C5 1.125,n:A#4 .375', 'C5 .375,n:A4 .375,C5t2 .75,r 1.5', 'r 1.5,F4 .375,n:A#4_ .375,C5 .375,n:F5_ .375', DOWN1, 'F4t2 1.125,n:C5 .375,A#4 1.125,n:A4 .375', 'C5 .375,n:A4 .375,F4 .75,r 1.5', 'r 1.5,A#4 .375,n:C5_ .375,E5 .375,n:F5_ .375', DOWN1),
    low: bars('n:F4_ 1.5,n:C4_ 1.5', 'f:C4_ .75,n:C4_ 2.25', REST, REST, 'n:F3_ 1.5,n:A#3_ 1.5', 'f:C4_ .75,n:F3_ 2.25', REST, REST),
    two: bars('r .75,C4+F4 .75,r .75,C4+F4 .75', `r .75,C4+F4 .75,${CLAPS}`, UP2, DOWN2, 'r .75,A3+C4 .75,r .75,A#3+F4 .75', `r .75,A3+C4 .75,${CLAPS}`, 'A3 .375,C4 .375,E4 .375,F4 .375,r 1.5', DOWN2),
    flute: bars(REST, WHISTLE, "A4! 1.125,-E5! .375,-C5! 1.125,-A#4! .375", '-C5! .375,-A4! .375,-F5w! 1.5,r .75', REST, WHISTLE, "E5! 1.125,-C5! .375,-A#4! 1.125,-A4! .375", '-C5 .375,-E5 .375,-F5w> 2.25'),
    bass: bars('F2 1.125,C3x .375,F2 1.125,F3x .375', HOP, 'F2 1.125,C3x .375,A2 1.125,F3x .375', HOP, 'D2 1.125,A2x .375,A#2 1.125,F3x .375', HOP, 'C3 1.125,C2x .375,A#2 1.125,C3x .375', 'F2 .75,C3x .75,F2x .75,F2x_ .75') };
  // ---- three years: koto 2 calls from the shore, koto 1 answers. Koto 1 is silent meanwhile, for the game always keeps koto 2 below it. The waves get smaller before the box ----
  const years = { one: bars(REST, ASKS, REST, MISSES), low: bars(REST, 'r 2.5,n:E4_ .5', REST, REST),
    two: [bars('C4/F4/A4! 1,E5! .5,C5! .5,A#4^2~@.35! 1 1.35', 'r 1.5,E4_ .5,C4_ .5,A3_ .5', 'F4! 1,C5! .5,A#4! .5,A4^1~@.4! 1 1.45', wave('A3', 'C4', 'A3', 'C4', 'A3', 'C4')), bars('F3_ .5,C4_ 1.5,F3_ .5,C4_ .5', REST, 'A#3_ .5,C4_ 1.5,F3_ .5,C4_ .5', REST)], flute: bars('-C5> 1.5,r .5,A#4_ .35,/C5_ .65', s2, REST, 'r 1.5,E5_ 1.5'), bass: bars('F2_ 1.5,C3p! 1.5', step('F2', 'C3'), step('A#2', 'F2'), step('C3', 'A2')) };
  // ---- the box: nothing stops, only the light goes out ----
  const box = { one: 'F3/G#3/C4/D#4 3|>13-1 3', two: bars('r .5,C4_ .5,F4_ .5,C4_ .5,F4_ .5,C4_ .5', wave('F3', 'C4', 'F4', 'C4', 'F4', 'C4')), flute: bars('/D#5> 2.5,r .5', REST), bass: bars('C#2 3', REST) };
  // ---- old: the same call an octave lower, first alone with the flute; at its end E flat is lifted to E, and C minor turns into C major ----
  const old = { one: bars('G#3 1,D#4 .5,C4 .5,A#3 1', 'r .5,C4 .5,G#3 .5,C4 1.5', 'F3 1,C4 .5,A#3 .5,G#3 1', 'r .5,C4 .5,G#3 .5,F3 1.5', 'D#4^2~@.35 1,C4 .5,A#3 .5,G#3 1', 'r .5,C4 .5,D#4^1@.75 2 3.5', 'F4 .75,>6-13 2.25'),
    low: bars(REST, REST, 'r 2,f:F4_ .5,n:C5_ .5', 'n:F4_ .5,r 1.5,f:F4_ .5,n:C5_ .5', 'r 2,f:C5_ .5,f:F4_ .5', 'n:F4_ .5,r 2.5', REST),
    two: bars(REST, 'r 2,F4_ .5,C5_ .5', 'r 1.5,F4_ .5,C5_ .5,F4_ .5', 'r 1.5,F4_ .5,C5_ .5,F5_ .5', 'r 1,F4_ .5,A#4_ .5,C5_ .5,A#4_ .5', 'C4_ 2,E4_ .5,C5_ .5', surge('F3', 'C4', 'F4', 'A4', 'C5', 'F5')),
    flute: bars('G#4_ 1,/D#5_ .5,-C5_ .5,/A#4_ 1', 'r .5,C5_ .5,-G#4_ .5,/C5w_ 1.5', 'F4 1,/G#4w 2', '-C5_ 1.5,/A#4_ 1,r .5', 'D#5_ .35,/F5_ .4,/D#5_ .25,r 2', 'r 1,D#5_ .75,/E5 1.25', '/F5w< 3'),
    bass: bars('C#2_ 1.5,G#2p! 1.5', 'G#2_ 1.5,D#3p! 1.5', 'C#2_ 1.5,F2p! 1.5', 'G#2_ 1.5,F2p! 1.5', 'G#2_ 1.5,C#2_ 1.5', 'C2_ 1.5,C3p! 1.5', 'F2 1.5,C3 1.5') };
  // ---- the sea: it calls three times, each time from higher up. The first two calls end on C and on E; the third has no hole: it begins like the jellyfish, swims through to the highest note and lands on F. The floor climbs under it, E F A B flat C ----
  const sea = { one: bars('C4/F4/A4t1 1,E5+n:E4 .5,C5 .5,A#4^2~@.35 1 1.35', ASKS, HIGHER, HOPES, 'C5 .5,F5+n:F4 .5,E5+n:E4 .5,A4/C5/A5 1.5', 'F5+n:F4 .5,C5 .5,E5+n:E4 .5,F5+n:F4 1.5', DOWN, HOME),
    low: bars('r 2.5,f:F4_ .5', 'n:F3_ .5,r 1.5,f:E4_ .5,n:C4_ .5', 'n:A#3_ .5,f:F4_ .5,r 1.5,f:F4_ .5', 'n:C4_ .5,r 1.5,f:C4_ .5,n:A4_ .5', 'n:C4_ .5,r 1.5,n:C4_ .5,f:F4_ .5', 'r 2,f:C4_ .5,n:A4_ .5', 'n:C4_ .5,f:E4_ .5,r 1.5,f:C4_ .5', 'n:F3_ .5,r 1.5,f:C4_ .5,f:F3_ .5'),
    two: bars(surge('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'F3/A3/C4/F4 1.5,A4 .5,E4 .5,C4 .5', surge('A#3', 'F4', 'C5', 'A4', 'F4', 'C4'), 'C4/E4/A4/C5 1.5,A4 .5,E4 .5,C4 .5', surge('C4', 'F4', 'A4', 'C5', 'F5', 'A5'), surge('C6', 'A5', 'C5', 'F4', 'C5', 'A4'), surge('C4', 'E4', 'C4', 'A#3', 'C4', 'E4'), wave('C5', 'A4', 'C5', 'A4', 'F4', 'A4')),
    flute: bars('r 2,A#4 .35,/C5 .65', '/A#4 .5,r 1,C5 .35,/D5 .65,/C5 .5', 'r 2,C5 .35,/D5 .65', '/C5 .5,r 1,E5w< 1.5', '-C5 .5,-F5 .5,-E5 .5,-A5w< 1.5', '-F5 .5,-C5 .5,-E5 .5,-F5w 1.5', 'r 2,A4 .4,/A#4 .6', '/A4 .5,-C5 1,-D5w 1.5'),
    bass: bars('F2 1.5,C3 1.5', 'F2 1.5,A2 1.5', 'A#2 1.5,C3 1.5', 'C2 1.5,C3 1.5', 'E2 1.5,F2+C3! 1.5', 'A2 1.5,A#2 1.5', 'C3 1.5,A#2 1.5', 'C3 1.5,D2 1.5') };
  // ---- the sand: the question, the answer, C, E and home, all together. Then the last wave runs up the sand and back, and the turtle's low F is what remains ----
  const sand = { one: bars(NAME, ASKS, SAYS, 'r .5,C4 .5,E4w 2', 'F3/C4/F4 3', '>13-7 2,r 1', REST), low: bars('n:F3_ .5,f:C4_ .5,r 1.5,f:F4_ .5', 'r 2,f:E4_ .5,n:C4_ .5', 'n:A#3_ .5,r 1.5,f:C4_ .5,n:F3_ .5', REST, REST, REST, REST),
    two: bars(surge('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), 'A3/C4/F4_ 1.5,E4_ .5,C4_ .5,A3_ .5', 'A#3_ .5,F4_ .5,C5_ .5,A4_ .5,C5_ .5,A4_ .5', wave('C4', 'A4', 'C5', 'A4', 'C5', 'E5'), 'A3+F4 1,A4 .5,C5 .5,F5 .5,A5_ .5', 'C6_ 3', 'F4°! 3'),
    flute: bars('r 2,A#4 .35,/C5 .65', s2, 'r 1.5,F4^w 1.5', 'r 1.5,C5_< 1.5', 'C5w 3', '=C5 1,/F4w 2', REST),
    bass: bars('F2 1.5,C3 1.5', 'F2p 1.5,A2p 1.5', step('A#2', 'F2'), step('C3', 'C2'), 'F2+C3 3', REST, 'F2p! 3') };
  const part = (name, mark, p) => ({ name, bpm: 84, ...(mark ? { mark } : {}), one: p.low ? [p.one, p.low] : p.one, two: p.two, band: [p.flute, p.bass] });
  return bend(piece({
    id: 'ryugu', title: 'Ryūgū', scene: 'ryugu', even: true, expressed: true, strings: ONE, second: TWO, bar: 3, taste: [1, 0, 11.9], rough: 2, players: [flute(.52), bass(.145, TURTLE)],
    sections: [part('down', 'mp', down), part('gate', '', gate), part('lamps', 'mf', lamps), part('eight arms', '', arms), part('three years', 'mp', years), part('box', 'mp', box), part('old', 'p', old), part('sea', 'mf', sea), part('sand', 'mf', sand)],
  }), { down: [[0, 78], [12, 82]], lamps: [[0, 82], [12, 84]], 'eight arms': [[0, 84], [18, 84], [24, 81]], 'three years': [[0, 79], [12, 68]], box: [[0, 66], [6, 63]], old: [[0, 64], [12, 66], [21, 74]], sea: [[0, 77], [9, 83], [18, 83], [24, 81]], sand: [[0, 79], [3, 76], [6, 72], [9, 66], [12, 59], [18, 52]] },
  [['eight arms', 18], ['three years', 3], ['three years', 11.5, 'p'], ['old', 15], ['sea', 6], ['sea', 12, 'f'], ['sea', 18], ['sand', 6], ['sand', 12, 'mp'], ['sand', 15, 'p']]);
}

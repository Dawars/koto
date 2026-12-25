// Ryūgū 竜宮, the palace under the sea. Task: everything floats. Long notes that the left hand bends like seaweed, over waves that never stop.
// The hook is a name, called through the water: U-ra-shi-maaa, a wave, Ta-ro-ooo. It takes two: one koto calls Urashima, the other answers Tarō, and whoever has answered calls next. Ta-ro is always C A, as people call a name everywhere, and only its last vowel tells what happens: C asks, F answers, the high F cries out, E misses home by half a step.
// One note tells the story: E, half a step below home. In the hook it falls away. After three years it stands where home should be. At the box it sinks to E flat. The turtle, which is the left hand, lifts it up again, first E flat to E and at the very end E to F, and only these two long notes are not let go.
// How far apart the two kotos are tells it, too: a bar in the gate and among the lamps, half a bar and at last a single note in the dance. Then they call each other from far away, and then nobody answers. In the sea the echo comes back, after half a bar, after a beat, and together.
// Two kotos, two depths. Koto 1 is the light: A to the high C, the scale of the southern islands F A B flat C E, and hidden in it one E flat. Koto 2 is the deep: F to F, two octaves, with an A flat and an E flat. These three strings are not touched before the box is opened; the slides stop above them. Both can sing the call at the same height, koto 2 also an octave lower.
// Who does what: whoever has called lets the wave break in the hole that follows, and leads with it into the next call of the other. The bass koto is the turtle, one slow step after the other. The shakuhachi is the light from above: long single tones, nearly all D or G, for which no koto has a string. It goes out with the box and comes back when E flat is lifted. Harmonics are bubbles.
export const hook = ['down', 6, 9];
export const about = {
  title: 'Ryūgū 竜宮, the palace under the sea', by: 'Our own piece for two kotos, shakuhachi and bass koto, written on 25 December 2026',
  about: 'Urashima Tarō rides down on a turtle, and the folk of the sea call his name. Everything floats: long notes that the left hand bends like seaweed, over waves that never stop. Then he opens the box, and the same call is suddenly old.',
  parts: {
    down: ['Down', 'A slide falls through the light and stops on E, half a step short of home. Somebody calls a name, the other koto answers from the deep.'],
    gate: ['The gate', 'The call four times: a question, an answer, a cry, and home. One koto calls, the other answers and calls next. In between the wave breaks.'],
    lamps: ['The lamps', 'Jellyfish: up in two quick steps, then a long glide. Koto 2 swims after koto 1, a bar later and a fifth lower, and then the other way round.'],
    'eight arms': ['Eight arms', 'The dance: the name in a skipping step, half a bar each, and two claps. Then the octopus lifts its arms, left, right, left, right: every second note belongs to the other koto.'],
    'three years': ['Three years', 'They went by like an afternoon. Koto 2 calls from the shore, koto 1 answers from below, and the last answer misses home by half a step.'],
    box: ['The box', 'The light goes out: E sinks to E flat over one deep note, and a slide falls to the bottom.'],
    old: ['Old', 'The same call an octave lower. Koto 2 calls and has to answer itself. Far away koto 1 is the sea, two notes, then three. Then it takes up the call, and the left hand presses E flat up to E and holds it.'],
    sea: ['The sea', 'It calls three times, each time from higher up, and the echo comes closer: after half a bar, after a beat, and the third time both sing together, up to the highest note.'],
    sand: ['The sand', 'Both call, koto 1 asks, koto 2 answers, and both left hands lift E to F: home. The last wave runs up the sand in koto 2 and comes back in koto 1, down to the low F, and its reflection follows.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, bars, up, flute, bass }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '7/6': 11, '11/9': 3, '5/3': 9, '7/5': 10, '9/7': 12, '8/6': 11, '10/9': 3, '12/12': 7, '7/9': 3 }, { '5/3': 9, '10/8': 13, '12/11': 5, '7/5': 11, '9/8': 13, '11/9': 3, '3/1': 8 }],
    sway: [3.85, 21], breath: [235, 38],
    arcs: { down: [-.6, .6, 1, -.7], gate: [.1, .8, 1, -.5, 0, .65, 1.15, -.35], 'eight arms': [.4, 1, .3, -.6, .4, 1.25, .25, -.7], 'three years': [.5, -.4, .6, -.8], box: [1.1, -1.1], old: [.8, .25, -.2, .2, -.8, .4, -1.4], sea: [-.6, .3, 1, -.5, .25, .9, 1.25, -.6], sand: [.2, -.6, .1, -.9, -1.2, -1.7, -2.2] },
    under: { 'gate 2': -1.6, 'gate 6': -1.3, 'gate 7': -1.5, 'box 1': -2.9, 'old 3': -1, 'old 6': -2.8 }, trim: { shakuhachi: 1.38, bass: 1.2 }, balance: { shakuhachi: { 'gate 2': -1.6, 'gate 6': -1.2, 'gate 7': -1.6, 'three years 3': -1.7, 'three years 4': -5.3, 'old 6': -5.3, 'old 7': -1.6 }, bass: { 'box 1': -2.1, 'old 3': -1.8, 'old 7': -2.6, 'sea 8': -2.3, 'three years 4': -3.1 } }, shape: (part, k, beat, along) => part === 'sea' || part === 'eight arms' ? (k ? 1 : -1) * .92 * Math.sin(2 * Math.PI * beat) : 0, quicker: part => part === 'old' ? -.75 : 0,
  });
  const ONE = strings('A3 A#3 C4 D#4 E4 F4 A4 A#4 C5 E5 F5 A5 C6'), TWO = strings('F3 G#3 A3 A#3 C4 D#4 E4 F4 A4 A#4 C5 E5 F5'), TURTLE = strings('C2 C#2 D2 E2 F2 G#2 A2 A#2 C3 C#3 D3 D#3 E3 F3 G#3 A3 C4');
  // ---- the call: the name, and what can come after it. The left hand bends a long note soon after the pluck, while the string is still strong, and lets it go again before the wave is over ----
  const NAME = 'A4 1,E5 .5,C5 .5,A#4^2~@.35 1 1.35', LOWER = 'F4 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45', HIGHER = 'A#4 1,F5 .5,E5 .5,C5^2~@.35 1 1.35', DOWN = 'E5 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45', UNDER = 'C5 1,A4 .5,F4 .5,E4^1~@.4 1 1.45';
  const ASKS = 'r .5,C5 .5,A4 .5,C5^2~@.35 1.5 1.35', SAYS = 'r .5,C5 .5,A4 .5,F4w+n:A3 1.5', CRIES = 'r .5,C5 .5,A4 .5,F5+n:F4 1.5', HOPES = 'r .5,C5 .5,A4 .5,E5^1~@.4 1.5', MISSES = 'r .5,C4 .5,A3 .5,E4^1~@.4 1.5', HIGH_HOME = 'r .5,C5 .5,E5 .5,F5+n:A4 1.5';
  const AGAIN = NAME.replace('A4', 'A4t1'), deep = text => up(text, -12), ring = text => text.replace('C5^2~@.35', 'C5^2~@.35+n:C4');      // the call once more, with a touch of the left hand; an octave lower; with an open string under the bent note
  const REST = 'r 3', step = (a, b) => `${a}p! 1.5,${b}p! 1.5`, BUBBLES = 'f:F4° .25,f:A4° .25,n:C5° .5';
  // ---- down: the slide, one long wave, the first call and its answer from the deep ----
  const down = { lead: '1 2 1 2', place: ['0>.3 .3>.6 .6>.9 .9', '0>.3 .3>.6 .6>.9 .9'],
    one: [bars('>13-5 2,r 1', REST, NAME, 'A3/C4/F4- 2,E4- .5,F4- .5'), bars(REST, `r 2,${BUBBLES}`, 'r .5,n:F4_ .5,r 2', 'r 1,f:C4_ .5,r 1.5')],
    two: [bars('r 1.5,F3 .5,C4 .5,E4 .5', 'A4w 1.5,E4 1,C4 .5', 'F3- 1.5,C4- 1,E4- .5', deep(ASKS)), bars(REST, 'r .5,f:C4_ .5,n:E4_ .5,r .5,f:A3_ .5,r .5', 'r 1,n:C4_ .5,r 1.5', 'n:F3_ .5,r 2,f:F3_ .5')],
    flute: bars('D5_> 3', REST, REST, REST), bass: bars(step('F2', 'C3'), step('F2', 'C3'), step('F2', 'C3'), step('F2', 'C3')) };
  // ---- the gate: call, answer, call: whoever has answered calls next ----
  const gate = { lead: '2 1 1 2 2 1 12 12', place: [null, '.7'],
    one: [bars('A3- 2,F4- .5,E4- .5', ring(ASKS), LOWER, 'A3/C4/F4- 2,C4- .5,E4- .5', 'A3- .5,F4- 1.5,F4- .5,E4- .5', CRIES, DOWN, HIGH_HOME),
      bars('r 1,n:C4_ .5,f:E4_ .5,r 1', 'r 2.5,f:C4_ .5', 'f:A#3_ .5,n:C4_ .5,r 2', 'r 1,n:A3_ .5,r 1.5', 'r 1,f:C4_ .5,n:E4_ .5,r 1', 'r 2,f:C4_ .5,r .5', 'r .5,n:E4_ .5,r 2', 'r 2.5,f:C5_ .5')],
    two: [bars(`F3/F4/${NAME}`, 'A3/C4/F4- 1.5,E4- .5,C4- .5,A3- .5', 'A#3- 1,F4- 1,C4- 1', SAYS, `F3/C4/F4/${AGAIN}`, 'F3/A#3/F4- 2,A4- .5,A#4- .5', UNDER, 'F3- .5,C4 .5,E4 .5,F4w 1.5'),
      bars('r .5,n:C4_ .5,r 2', 'r 1,f:C4_ .5,r 1.5', 'r 1.5,f:F3_ .5,r .5,f:F4_ .5', 'r 2.5,f:A3_ .5', 'r .5,n:C4_ .5,r 2', 'r 1,n:C4_ .5,f:F3_ .5,r 1', 'n:C4_ .5,r 2,f:C4_ .5', 'r 2,f:C4_ .5,n:A3_ .5')],
    flute: bars(REST, 'r 1.5,G4_< 1.5', '=G4 .5,r 1,D5_< 1.5', '=D5> 1.5,r 1.5', REST, 'r 1.5,D5_< 1.5', '=D5 .5,-G4_< 2,r .5', 'r 1.75,D5_> 1.25'),
    bass: bars(step('F2', 'C3'), step('F2', 'C3'), step('A#2', 'F2'), step('D2', 'A2'), step('F2', 'C3'), step('A#2', 'F2'), step('C3', 'A#2'), step('F2', 'C3')) };
  // ---- the lamps: up in two quick steps, as a jellyfish swims, and then it glides. While one glides, the other jumps. First koto 1 swims ahead, then koto 2 ----
  const lamps = { lead: '1 2 1 2 2 1 12 1', place: [null, '.7'],
    one: [bars('C5 .5,F5 .5,E5w+n:A4 2', 'C5- 2,F5- .5,C5- .5', 'A4 .5,E5 .5,C5^2~@.35 2 1.6', 'F5- 1.5,A#4- 1.5', 'A3- 1.5,C4- 1,E4- .5', 'F4 .5,A#4 .5,A4w 2', 'C4 1,E4 1,F4 1', 'C5^2~@.35 3 1.6'),
      bars('r 2.5,f:C5_ .5', 'r 1,n:F4_ .5,f:C4_ .5,r 1', 'r 2,n:F4_ .5,f:C4_ .5', `r 2,${BUBBLES}`, 'r .5,f:C4_ .5,n:E4_ .5,r 1.5', 'r 2,n:C4_ .5,f:E4_ .5', 'r 1.5,f:C4_ .5,r .5,n:C4_ .5', 'r .75,n:E4_ .75,r .75,n:E4_ .75')],
    two: [bars('A3- 1.5,C4- 1,E4- .5', 'F4 .5,A#4 .5,A4w 2', 'F4- 2,A#4- .5,F4- .5', 'C4^2@.1 .5 .4,A4 .5,F4w 2', 'C5 .5,F5 .5,E5+n:A4 2', 'C5- 1.5,F5- 1.5', 'E5 1,C5 1,A#4 1', 'r .75,C4- .75,r .75,C4- .75'),
      bars('r .5,f:C4_ .5,n:E4_ .5,r 1.5', 'r 2,n:F3_ .5,f:C4_ .5', 'r .5,n:A3_ .5,f:C4_ .5,r 1.5', 'r 2,f:A#3_ .5,f:C4_ .5', 'r 2,f:A4° .25,f:C5° .25,n:E5° .5', 'r 1,n:C4_ .5,f:F4_ .5,r 1', 'r .5,n:C4_ .5,r .5,n:E4_ .5,r .5,f:F4_ .5', 'r .75,n:A3_ .75,r .75,n:A3_ .75')],
    flute: bars(REST, 'r 1,D5_< 2', '=D5> 2,r 1', 'r 1,D5_< 2', '=D5> 1,r 2', 'r 1.5,D5_> 1.5', REST, 'G4_< 2.5,r .5'),
    bass: bars(step('A2', 'E3'), step('F2', 'C3'), step('D2', 'A2'), step('A#2', 'F2'), step('A2', 'C3'), step('F2', 'A#2'), 'C3p! 1,A2p! 1,A#2p! 1', 'C3p! 3') };
  // ---- the dance: the same pulse, four steps to a bar, and nothing in it belongs to one koto alone. The name in a skipping step, half a bar each, the other one stamps after the beat; Ta-ro-ooo note by note; two claps by both. Then the arms: every second note is the other's ----
  const arms = { place: ['0/.7 .15 .35 .5 .7/0 .35 .15 0', '.7/0 .5 .35 .15 0/.7 .15 .35 0'], lead: '1/2 12 12 12 2/1 12 12 12',
    one: [bars('A4t1!+n:F4 1.125,E5 .375,r .75,F4-+n:C4 .75', 'C5 .75,C5t2 .75,F5!+f:C5 .75,F5!+f:C5 .75', 'A3 .75,E4+f:C4 .75,A4 .75,C5 .75', 'F5+n:A4 .75,C5 .75,F5!+f:C5 .75,F5!+f:C5 .75', 'r .75,C4-+n:F4 .75,A#4!+n:F4 1.125,A4 .375', 'r .375,A4 1.125,F5!+f:A4 .75,F5!+f:A4 .75', 'r .375,C4 .75,F4 .75,A#4 .75,E5 .375', 'r .375,E5 .75,A4 .75,E4 .75,A3 .375'),
      bars(REST, REST, 'r 1.5,f:E4_ .75,n:A4_ .75', REST, REST, REST, 'r 1.125,f:C4_ .75,n:F4_ .75,f:C5_ .375', 'r .375,f:C5_ 1.5,f:C4_ 1.125')],
    two: [bars('r .75,C4-+n:F4 .75,C5!+n:C4 1.125,A#4+f:F4 .375', 'r .375,A4 1.125,F4!+n:C4 .75,F4!+n:C4 .75', 'r .375,C4 .75,F4 .75,A#4 .75,E5 .375', 'r .375,E5 .75,n:A4 .375,F4!+n:C4 .75,F4!+n:C4 .75', 'F4t2!+n:A3 1.125,C5 .375,r .75,F4-+n:C4 .75', 'C5 .75,F4t2 .75,C5!+n:F4 .75,C5!+n:F4 .75', 'A3 .75,E4+f:C4 .75,A4 .75,C5 .75', 'F5+n:A4 .75,C5 .75,F4 .75,C4 .75'),
      bars(REST, REST, 'r 1.125,f:C4_ .75,n:F4_ .75,f:C5_ .375', REST, REST, REST, 'r 1.5,f:F4_ .75,n:A4_ .75', 'r 1.5,f:C4_ 1.5')],
    flute: bars('r .375,D5_< 2.625', '=D5> 1.5,r 1.5', 'r 1.875,D5_ 1.125', '=D5> 1.125,r 1.875', 'D5_ 3', '=D5> .75,r 2.25', 'r 1.5,D5_ 1.5', '=D5> 2,r 1'), bass: bars('F2p! 3', 'F2p! 3', 'F2p! 1.5,A2p! 1.5', 'F2p! 3', 'D2p! 1.5,A#2p! 1.5', 'F2p! 3', 'C3p! 1.5,A2p! 1.5', 'A2p! 1.5,F2p! 1.5') };
  // ---- three years: koto 2 calls from the shore, koto 1 answers from below. The waves get smaller before the box ----
  const years = { place: ['.95 .15 .95 .45', '.15 .95 .45 .95'], lead: '2 1 2 1',
    one: [bars('r 2,F4- .5,E4- .5', 'r .5,C4 .5,A3 .5,C4 1.5', 'A#3- 1,F4- 1,C4- 1', MISSES), bars('r 1,n:C4_ .5,f:E4_ .5,r 1', 'r 2,n:F4_ .5,f:A3_ .5', 'r 1.5,f:A#3_ .5,r 1', 'r 2,f:C4_ 1')],
    two: [bars(`C4/F4/${AGAIN}`, 'C4/F4/A4- 2,C5- .5,A4- .5', LOWER, 'E4- 1.5,C4- 1.5'), bars('r .5,n:C4_ .5,r 2', 'r 1.5,n:F4_ .5,r 1', 'n:A#3_ .5,r .5,f:F4_ .5,r 1,f:C4_ .5', 'r 2.5,f:A3_ .5')],
    flute: bars('r 1.75,D5_< 1.25', '=D5> .75,r 2.25', 'D5_> 2,r 1', 'r 1.75,G4_> 1.25'), bass: bars(step('F2', 'C3'), step('F2', 'C3'), step('A#2', 'F2'), step('C3', 'A2')) };
  // ---- the box: nothing stops, only the light goes out. E sinks to E flat, and the line of koto 1 falls on, C, B flat, into the A flat with which koto 2 is old ----
  const box = { lead: '1 2', place: ['1', '0'], one: [bars('D#4w! 3', 'C4- 1.5,A#3- 1.5'), bars(REST, 'r 1,n:F4_ .5,r 1,f:F4_ .5')], two: [bars('F3/G#3- 3', '>13-1 3'), bars('r 1,n:F4_ .5,f:C4_ .5,r .5,f:F4_ .5', REST)], flute: bars(REST, REST), bass: bars('C#2_ 3', REST) };
  // ---- old: koto 2 has the same call an octave lower. Nobody answers, so it answers itself. In the holes the sea, far away: two notes, then three, at the end all eight strings of light. Koto 1 takes up the call (koto 2 has its last note), and E flat is lifted to E while koto 2 is still. Only then a G: C minor has turned into C major ----
  const old = { lead: '2 2 2 2 1 1 12', place: ['1', '1.3 1.3 1.2 1 .8 .5 .2'],
    one: [bars(REST, 'r 2,F4- .5,C5- .5', REST, 'r 1.5,F4- .5,C5- .5,F5- .5', 'D#4^2~@.35! 1,C4! .5,A#3! .5,r 1', 'r .5,C4! .5,D#4^1@.75! 2 3.5', 'F4 .75,>6-13 2.25')],
    two: [bars('G#3! 1,D#4! .5,C4! .5,A#3^2~@.35! 1 1.35', 'r .5,C4! .5,G#3! .5,C4w! 1.5', 'F3! 1,C4t1! .5,A#3! .5,G#3! 1', 'r .5,C4! .5,G#3! .5,F3! 1.5', 'r 2,G#3 1', REST, 'F3 1.5,C4 .5,F4 .5,C4 .5'),
      bars(REST, REST, REST, REST, REST, REST, 'r 1,n:C4_ .5,r 1.5')],
    flute: bars(REST, REST, REST, REST, REST, 'r 2,G4_ 1', '-A4_< 3'), bass: bars('C#2_ 1.5,G#2p! 1.5', 'G#2_ 1.5,D#3p! 1.5', 'C#2_ 1.5,F2p! 1.5', 'G#2_ 1.5,F2p! 1.5', 'G#2p! 1.5,C#2p! 1.5', 'C2_ 1.5,C3p_ 1.5', 'F2 1.5,C3p! 1.5') };
  // ---- the sea: three calls, each from higher up, and the echo comes closer: half a bar later, one beat later, and after a wave of koto 2 both at once. The third call has no hole: it begins like the jellyfish, swims through to the highest note and lands on F. The floor climbs under it, E F A B flat C ----
  const sea = { lead: '12 12 12 12 12 12 12 12', place: ['0', '1 1 .8 .6 .4 .2 0'],
    one: [bars(`C4/F4/${AGAIN.replace('E5', 'E5+n:E4')}`, ring(ASKS), HIGHER.replace('F5', 'F5+n:F4'), HOPES, 'C5 .5,F5+n:A4 .5,E5 .5,A4/C5/A5 1.5', 'F5+n:A4 .5,C5 .5,E5+n:A4 .5,F5+n:F4 1.5', UNDER, 'A3- .5,C4 .5,E4 .5,F4w 1.5'),
      bars('r 2.5,f:F4_ .5', 'n:F4_ .5,r 2,f:F4_ .5', 'n:F4_ .5,r 2,f:A4_ .5', 'n:F4_ .5,r 2.5', 'r 1.5,n:*A5 1.5', 'r 2,f:A4_ .5,n:C5_ .5', 'n:E4_ .5,f:C4_ .5,r 1.5,n:C4_ .5', 'r 2,n:C4_ .5,f:A3_ .5')],
    two: [bars('F3/A3/C4 1.5,F3! 1,C4! .5', 'A#3! .5,A3! 1.5,C4 .5,A3 .5', 'F3 1,A3! 1,E4! .5,C4! .5', 'A#3^2~@.35! 1.5 1.35,C4 .5,>7-13 1', 'C4 .5,F4+f:A3 .5,E4 .5,A4w+f:F4 1.5', 'F4+n:A3 .5,C4+f:F3 .5,E4 .5,F4w+n:F3 1.5', DOWN, HIGH_HOME),
      bars('r .5,f:A3_ .5,r 2', 'r 1,f:F4_ .5,r 1.5', 'r .5,n:F4_ .5,r .5,f:C4_ .5,r 1', 'r 1,n:F4_ .5,r 1.5', 'r 2,f:C4_ .5,f:F4_ .5', 'r 2,f:C4_ .5,r .5', 'n:C4_ .5,r 1,n:F4_ .5,r .5,f:C4_ .5', 'n:F3_ .5,r 2,f:F4_ .5')],
    flute: bars(REST, 'r 1.75,G4_< 1.25', 'D5_< 3', '=D5> 2,r 1', 'C5_< 3', '=C5> 2,r 1', REST, 'r 1.5,D5_> 1.5'),
    bass: bars('F2 1.5,C3 1.5', 'F2 1.5,A2 1.5', 'A#2 1.5,C3 1.5', 'F2 1.5,C3 1.5', 'E2 1.5,F2+C3! 1.5', 'A2 1.5,A#2 1.5', 'C3 1.5,A#2 1.5', 'C3 1.5,D2 1.5') };
  // ---- the sand: both call, koto 1 asks, koto 2 answers. The last way up is the whole scale, A B flat C E, and both left hands lift E to F. The last wave runs up the sand in koto 2, one string after the other, and comes back from the highest string of koto 1. It lands on the low F of everybody, and there is F once more, as a reflection in the water ----
  const sand = { lead: '12 1 2 12 12 12 12', place: ['0 0 0 0 0 .5 1', '0 0 0 0 0 .5 1'],
    one: [bars(NAME, ring(ASKS), 'A#3/C4/F4- 2,A4- .5,A#4- .5', 'r .5,C5 .5,E5^1@.5 2', 'A4/C5/F5! 3', 'r 1,>13-6 2', 'A4+f:C5 3'), bars('r .5,n:F4_ .5,r 1.5,f:F4_ .5', 'r 2.5,f:C4_ .5', 'r 1,n:F4_ .5,f:C4_ .5,r 1', 'n:C4_ .5,r 2.5', REST, REST, 'r 1.5,n:F4° 1.5')],
    two: [bars(deep(NAME), 'A3/C4/F4- 1.5,E4- .5,C4- .5,A3- .5', SAYS, 'r .5,C4 .5,E4^1@.5 2', 'F3!+n:C4 1,C4 .5,F4 .5,A4 .5,C5 .5', 'F5+f:A4 3', 'F3+n:C4 3'), bars('f:F3_ .5,n:C4_ .5,r 1.5,f:F3_ .5', 'r 1,n:C4_ .5,r 1.5', 'n:F3_ .5,r 1.5,f:C4_ .5,n:F3_ .5', 'r 2,f:A#3_ .5,n:C4_ .5', REST, REST, REST)],
    flute: bars(REST, 'r 1.75,G4_< 1.25', '-D5_ 2,r 1', 'G4_< 2.5,r .5', 'C5_> 3', REST, 'F4w_> 3'),
    bass: bars('F2 1.5,C3 1.5', 'F2p 1.5,A2p 1.5', step('A#2', 'F2'), step('C3', 'C2'), 'F2+C3p! 3', 'C2p! 3', 'F2p! 3') };
  const part = (name, mark, p) => ({ name, bpm: 84, ...(mark ? { mark } : {}), lead: p.lead, one: p.one, two: p.two, band: [p.flute, p.bass] });
  return bend(piece({
    id: 'ryugu', title: 'Ryūgū', scene: 'ryugu', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 3, taste: [1, 0, 11.9], rough: 2, players: [flute(.8), bass(.1, TURTLE)],
    sections: [part('down', 'mp', down), part('gate', '', gate), part('lamps', 'mf', lamps), part('eight arms', '', arms), part('three years', 'mp', years), part('box', 'mp', box), part('old', 'p', old), part('sea', 'mf', sea), part('sand', 'mf', sand)],
  }), { down: [[0, 78], [12, 82]], lamps: [[0, 82], [12, 84]], 'eight arms': [[0, 84], [18, 84], [24, 81]], 'three years': [[0, 79], [12, 68]], box: [[0, 66], [6, 63]], old: [[0, 64], [12, 66], [21, 74]], sea: [[0, 77], [9, 83], [18, 83], [24, 81]], sand: [[0, 79], [3, 76], [6, 72], [9, 66], [12, 59], [18, 52]] },
  [['eight arms', 18], ['three years', 3], ['three years', 11.5, 'p'], ['old', 18], ['sea', 6], ['sea', 12, 'f'], ['sea', 18], ['sand', 13], ['sand', 18, 'mp']]);
}

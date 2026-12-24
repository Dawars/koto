// Ryūgū 竜宮, the palace under the sea. Task: everything floats. Long notes that the left hand bends like seaweed, over waves that never stop.
// Slides fall through the strings of light and stop on E; at the box one falls to the bottom; the last wave stops on F, and that is home.
// The hook is a name, called through the water: U-ra-shi-maaa, a wave, Ta-ro-ooo. Ta-ro is always C A, as people call a name everywhere, and only its last vowel tells what happens: C asks, F answers, the high F cries out, E misses home by half a step.
// The tuning of koto 1 is the sea: from string 6 up eight strings of light (E F A B flat C E F A), below them five of the deep (F A flat B flat C E flat). A flat and E flat are not touched before the box is opened.
// One note tells the story: E, half a step below home. In the hook it falls away. After three years it stands where home should be. At the box it sinks to E flat. The turtle, which is the left hand, lifts it up again, and only this push is not let go.
export const hook = ['gate', 0, 6];
export default function ({ piece, bend, strings, bars }) {
  const ONE = strings('F3 G#3 A#3 C4 D#4 E4 F4 A4 A#4 C5 E5 F5 A5'), TWO = strings('D3 E3 F3 A3 A#3 C4 E4 F4 A4 A#4 C5 E5 F5');
  // ---- the call: the name, and what can come after it. The left hand bends a long note soon after the pluck, while the string is still strong, and lets it go again before the wave is over ----
  const NAME = 'A4 1,E5 .5,C5 .5,A#4^2~@.35 1 1.35', LOWER = 'F4 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45', HIGHER = 'A#4 1,F5+n:F4 .5,E5 .5,C5^2~@.35 1 1.35', HIGHEST = 'C5 1,A5+n:A4 .5,F5+n:F4 .5,E5+n:E4 1', DOWN = 'E5 1,C5 .5,A#4 .5,A4^1~@.4 1 1.45';
  const ASKS = 'r .5,C5 .5,A4 .5,C5^2~@.35 1.5 1.35', SAYS = 'r .5,C5 .5,A4 .5,F4w 1.5', CRIES = 'r .5,C5 .5,A4 .5,F5+n:F4 1.5', HOPES = 'r .5,C5 .5,A4 .5,E5+n:E4 1.5', MISSES = 'r .5,C5 .5,A4 .5,E4^1~@.4 1.5', HOME = 'r .5,C4 .5,E4 .5,F4w 1.5';
  // ---- koto 2: a wave in every bar, six eighths; the first note is the bass, and with a second bass in the middle it is `turn`. No half step rings against a long note of the tune: under U-ra-shi-ma the wave turns to B flat ----
  const wave = (...n) => n.map((x, i) => `${x}${i ? '_' : ''} .5`).join(','), turn = (...n) => n.map((x, i) => `${x}${i % 3 ? '_' : ''} .5`).join(',');
  const W1 = wave('F3', 'C4', 'E4', 'C4', 'A#3', 'F4'), W2 = wave('E3', 'C4', 'E4', 'A4', 'E4', 'C4'), W3 = wave('D3', 'A3', 'C4', 'F4', 'C4', 'A3'), W4 = wave('A#3', 'F4', 'C5', 'A4', 'C5', 'A4'), W5 = turn('F3', 'C4', 'F4', 'A3', 'E4', 'C4');
  // ---- the gate: the bass sinks with him, F E D ----
  const GATE = bars(NAME, ASKS, LOWER, SAYS, NAME, CRIES, DOWN, HOME);
  const GATE_LOW = bars('n:F3_ .5,r 2,f:F4_ .5', 'n:C4_ .5,r 1.5,f:C4_ .5,n:E4_ .5', 'n:F3_ .5,r 2,f:C4_ .5', 'n:A#3_ .5,r 1.5,n:C4_ .5,f:F3_ .5', 'n:F3_ .5,r 2,f:F4_ .5', 'n:A#3_ .5,r 1.5,f:C4_ .5,n:A4_ .5', 'n:C4_ .5,r 2,f:E4_ .5', 'n:F3_ .5,r 1.5,f:C4_ .5,n:A4_ .5');
  const GATE_TWO = bars(W1, W2, W3, W4, wave('A3', 'C4', 'E4', 'C4', 'F4', 'C4'), wave('A#3', 'F4', 'A4', 'C5', 'A4', 'F4'), wave('C4', 'E4', 'C4', 'A#3', 'C4', 'E4'), wave('F3', 'A4', 'C5', 'A4', 'C5', 'F5'));
  // ---- the lamps: up in two quick steps, as a jellyfish swims, and then it glides. The bass sinks in thirds, A F D B flat ----
  const GLIDE = 'C5 .5,F5 .5,E5+n:E4 2', LAMPS = bars(GLIDE, 'C5 1.5,A4w 1.5', 'A4 .5,E5 .5,C5^2~@.35 2 1.6', 'A#4 1.5,F4w 1.5', GLIDE, 'C5 1.5,F5 1.5', 'E5 1,C5 1,A#4 1', 'C5^2~@.35 3 1.6');
  const LAMPS_LOW = bars('r 1.5,f:A4_ .5,n:C4_ .5,f:E4_ .5', 'n:F3_ .5,r .5,f:C4_ .5,r .5,f:C4_ .5,n:E4_ .5', 'r 1.5,f:F4_ .5,n:C4_ .5,f:E4_ .5', 'n:A#3_ .5,r .5,f:C4_ .5,r .5,f:A#3_ .5,n:C4_ .5', 'r 1.5,f:A4_ .5,n:C4_ .5,f:E4_ .5', 'n:F3_ .5,r .5,f:C4_ .5,n:A#3_ .5,f:F4_ .5,n:A4_ .5', 'n:C4_ .5,f:E4_ .5,r .5,f:E4_ .5,r .5,f:C4_ .5', 'r .75,f:E4_ .75,n:C4_ .75,n:E4_ .75');
  const LAMPS_TWO = bars(wave('A3', 'C4', 'E4', 'A4', 'C5', 'A4'), wave('F3', 'C4', 'F4', 'C5', 'F4', 'C4'), wave('D3', 'A3', 'F4', 'A4', 'F4', 'C4'), wave('A#3', 'F4', 'C5', 'A4', 'F5', 'C5'), wave('A3', 'C4', 'E4', 'A4', 'C5', 'A4'), turn('F3', 'C4', 'A4', 'A#3', 'F4', 'A4'), wave('C4', 'E4', 'C4', 'E4', 'A#3', 'E4'), 'C4 .75,E4+A4_ .75,C4 .75,E4+A4_ .75');
  // ---- the dance: the same pulse, four steps to a bar. It is the name again, U-ra | shi-ma-Ta-ro | ooo: two arms, four arms, and the last note runs through all eight. In the hole after it everybody claps twice ----
  const ARMS = bars('A4+n:F4 1.5,E5+n:E4 1.5', 'C5+n:C4 .75,A#4+n:A#3 .75,C5+n:C4 .75,A4 .75', 'C5 .5,f:E5 .25,F5+n:F4 .5,f:E5 .25,C5 .5,f:A#4 .25,A4 .5,f:A#4 .25', 'C5+n:C4 .75,r 1.5,A4+n:F4 .75', 'F4+n:F3 1.5,C5+n:C4 1.5', 'A#4+n:A#3 .75,A4 .75,C5+n:C4 .75,A4 .75', 'F4 .5,f:A4 .25,A#4 .5,f:C5 .25,E5+n:E4 .5,f:C5 .25,A#4 .5,f:A4 .25', 'F4+n:F3 1.5,r 1.5');
  const step = (a, b, c, d, e = b) => `${a} .5,${c}_ .25,${b} .5,${c}_ .25,${d} .5,${c}_ .25,${e} .5,${c}_ .25`, CLAP = 'C4+F4! .75,C4+F4! .75';
  const ARMS_TWO = bars(step('F3', 'F4+A4', 'C4', 'A3'), step('F3', 'A#3+F4', 'C4', 'A3', 'E4+A4'), 'E3 .5,C4_ .25,A3+F4 .5,C4_ .25,C4 .5,F4_ .25,E4+A4 .5,F4_ .25', `F3 .75,${CLAP},A3 .75`, step('D3', 'F4+A4', 'A3', 'F3'), 'A#3 .5,F4_ .25,F4+A4 .5,F4_ .25,A3 .5,F4_ .25,C4+A4 .5,F4_ .25', 'C4 .5,F4_ .25,F4+A#4 .5,F4_ .25,C4 .5,E4_ .25,F4+A#4 .5,C4_ .25', `F3 .75,${CLAP.replace(/75$/, '5')},A4_ .5,C5_ .5`);
  // ---- the deep: the same call an octave lower, in the old colour; at its end E flat is lifted to E ----
  const OLD = bars('G#3 1,D#4 .5,C4 .5,A#3 1', 'r .5,C4 .5,G#3 .5,C4 1.5', 'F3 1,C4 .5,A#3 .5,G#3 1', 'r .5,C4 .5,G#3 .5,F3 1.5', 'D#4^2~@.35 1,C4 .5,A#3 .5,G#3 1', 'r .5,C4 .5,D#4^1@.75 2 3.5', 'F4 .75,>6-13 2.25');
  const OLD_LOW = bars('r 2.5,n:C5_ .5', 'n:F4_ .5,r 1.5,n:F4_ .5,f:C5_ .5', 'n:C5_ .5,r 2,f:C5_ .5', 'n:F4_ .5,r 1.5,f:F4_ .5,n:C5_ .5', 'n:C5_ .5,r 2,f:F4_ .5', 'n:F4_ .5,r 2.5', 'r 3');
  const OLD_TWO = bars('F3 .5,C5_ 1,F4_ .5,F5_ .5,C5_ .5', 'F3 2,F5_ .5,C5_ .5', 'F4 .5,C5_ 1,F4_ .5,F5_ .5,C5_ .5', 'F3 2,C5_ .5,F5_ .5', 'C4 .5,A#4_ 1,F4_ .5,F5_ .5,C5_ .5', 'C4 1,A#3_ 1,E4_ .5,A4_ .5', wave('F3', 'C4', 'F4', 'A4', 'C5', 'F5'));
  // ---- the sea: it calls three times, each time from a step higher, and they end on C, on E, on F: that is the way home, C E F, over six bars. The bass rises, F A B flat C ----
  const SEA = bars(NAME.replace('A4 1,E5 .5', 'A4+n:F4 1,E5+n:E4 .5'), ASKS, HIGHER, HOPES, HIGHEST, CRIES, DOWN, HOME);
  const SEA_LOW = bars('f:F3_ .5,f:C4_ .5,r 1.5,f:F4_ .5', 'n:F3_ .5,r 1.5,f:E4_ .5,n:C4_ .5', 'n:A#3_ .5,f:F4_ .5,r 1.5,f:F4_ .5', 'n:C4_ .5,r 1.5,f:C4_ .5,n:A4_ .5', 'n:C4_ .5,f:E4_ .5,r 1.5,f:C4_ .5', 'n:A#3_ .5,r 1.5,f:C4_ .5,n:A4_ .5', 'n:C4_ .5,f:E4_ .5,r 1.5,f:E4_ .5', 'n:F3_ .5,r 1.5,f:C4_ .5,r .5');
  const SEA_TWO = bars(W1, W5, wave('A#3', 'F4', 'C5', 'A4', 'F4', 'C4'), wave('C4', 'E4', 'A4', 'C5', 'A4', 'E4'), turn('A3', 'C4', 'F4', 'D3', 'A3', 'C4'), wave('A#3', 'F4', 'A4', 'C5', 'A4', 'F4'), wave('C4', 'E4', 'C4', 'A#3', 'C4', 'E4'), turn('C4', 'A4', 'C5', 'D3', 'A3', 'C4'));
  return bend(piece({
    id: 'ryugu', title: 'Ryūgū', scene: 'ryugu', even: true, expressed: true, strings: ONE, second: TWO,
    bar: 3, taste: [1, 0, 11.9],
    sections: [
      { name: 'down', bpm: 84, mark: 'mp', one: bars('>13-6 2,r 1', 'r 3', NAME, 'r 3'), two: bars('F3 1.5,C4_ 1.5', wave('F3', 'C4', 'E4', 'A4', 'E4', 'C4'), W1, 'E3 .5,C5 .5,A4 .5,C5 .5,E4_ .5,C4_ .5') },
      { name: 'gate', bpm: 84, one: [GATE, GATE_LOW], two: GATE_TWO },
      { name: 'lamps', bpm: 84, mark: 'mf', one: [LAMPS, LAMPS_LOW], two: LAMPS_TWO },
      { name: 'eight arms', bpm: 84, one: ARMS, two: ARMS_TWO },
      { name: 'three years', bpm: 84, mark: 'mp', one: [bars(NAME, ASKS, LOWER, MISSES), bars('n:F3_ .5,r 2.5', 'n:C4_ .5,r 2.5', 'n:F3_ .5,r 2.5', 'n:C4_ .5,r 2.5')], two: bars(W1, W2, W3, turn('C4', 'A3', 'C4', 'A3', 'E4', 'C4')) },
      { name: 'box', bpm: 84, mark: 'mf', one: 'F3/G#3/C4/D#4 3|>13-1 3', two: `C4+C5! 1.5,F4_ .5,C5_ .5,F4_ .5|${wave('F3', 'C4', 'F4', 'C5', 'F4', 'C4')}` },
      { name: 'old', bpm: 84, mark: 'mp', one: [OLD, OLD_LOW], two: OLD_TWO },
      { name: 'sea', bpm: 84, mark: 'mf', one: [SEA, SEA_LOW], two: SEA_TWO },
      { name: 'sand', bpm: 84, mark: 'mf', one: [bars(NAME, ASKS, SAYS, 'r .5,C4 .5,E4w 2', 'F3/C4/F4 3', '>13-7 2,r 1'), bars('n:F3_ .5,r 2,f:F4_ .5', 'n:F3_ .5,r 2,n:C4_ .5', 'n:A#3_ .5,r 2,n:C4_ .5', 'r 3', 'r 3', 'r 3')], two: bars(W1, W5, W4, wave('C4', 'A4', 'C5', 'A4', 'C5', 'E5'), 'F3+C4 .5,F4 .5,A4 .5,C5 .5,F5 1', 'r 2,F4° 1') },
    ],
  }), { down: [[0, 78], [12, 82]], lamps: [[0, 82], [12, 84]], 'eight arms': [[0, 84], [18, 84], [24, 81]], 'three years': [[0, 79], [12, 68]], box: [[0, 66], [6, 63]], old: [[0, 64], [12, 66], [21, 74]], sea: [[0, 77], [9, 83], [18, 83], [24, 81]], sand: [[0, 79], [3, 76], [6, 72], [9, 66], [12, 59], [18, 52]] },
  [['three years', 3], ['three years', 11.5, 'p'], ['old', 15], ['sea', 6], ['sea', 12, 'f'], ['sand', 6], ['sand', 12, 'mp'], ['sand', 15, 'p']]);
}

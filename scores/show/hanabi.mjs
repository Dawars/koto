// Hanabi, fireworks over the river. Task: every phrase shoots up, waits, and bursts; the crowd answers with two short calls and a long falling one.
// The shell overshoots a little, sinks back to B flat and hangs there in the dark (G C B flat). A moment of nothing. Then it bursts at the same height, one half tone brighter, on B, just before the beat, and the boom follows on the beat: that is the hook.
// Its way up is two strings on and one back. The sparks come down the same way, two strings back and one on, and the second tune is made of the same chain, only slower.
// Swung 4/4: a bar is 6, a beat 1.5, a pair of quavers 1 and .5. The drum of the summer dance goes through under everything: DON, doko DON.
export const hook = ['shells', 0, 6];
export default function ({ piece, bend, strings, bars, rests }) {
  const ONE = strings('D3 G3 C4 D4 F4 G4 A#4 B4 C5 D5 F5 G5 B5'), TWO = strings('D3 D#3 F3 G3 A#3 B3 C4 D4 F4 G4 B4 D5 G5');      // the dark B flat and the bright B lie side by side; the last string of koto 1, the high B, is kept for the last and largest shell
  const don = (low, high, on = high, end = low) => `${low}! 1.5,${high}_ 1.5,${on} 1,${on}_ .5,${end} 1.5`;      // the drum on the bass of the bar: low long, soft, high high low
  // The tune: three shells, each from a lower string, so that the leap grows (a fourth, a fifth, an octave), and three calls, each from a higher one (D, F, G). After the third the sparks come down over a whole octave.
  const BURST = 'G3/D4/B4!+n:G4 .5', shell = from => `${from} 1,f:C5 .5,A#4 1.5,r 2.5,${BURST}`, call = (high, low, h2, l2) => `r 1.5,${high}+n:${h2} 1,f:${high} .5,${low}+n:${l2} 3`;
  const SPARKS = 'G5+n:G4 1,f:D5 .5,F5+n:F4 1,f:C5 .5,D5+n:D4 1,f:A#4 .5,C5+n:C4 1,f:G4 .5', THREE = bars(shell('G4'), call('D5', 'B4', 'D4', 'G4'), shell('F4'), call('F5', 'D5', 'F4', 'D4'), shell('C4'), call('G5', 'F5', 'G4', 'F4'), SPARKS), THREE_LOW = bars('r 6', 'f:G3_ 3,r 3', 'r 6', 'f:G3_ 3,r 3', 'r 6', 'f:G3_ 3,r 3', 'r 6');
  const RISE = ['D3! 1.5,B3_ 1.5,D4 1,D4_ .5,D3 1.5', 'D#3! 1.5,A#3_ 1.5,F3 1,F4_ .5,F3 1.5'];      // the bass climbs under the tune: G G B flat B C D, E flat F, and home
  // The second tune: the chain of sparks slowly, link by link, the long note always just before the drum. Twice the same; the first time it comes to rest on B flat, the second time on B, and there the crowd calls.
  const LINKS = ['G5+n:G4 1.5,D5 1,F5+n:F4 3.5', 'F5+n:F4 1.5,C5 1,D5+n:D4 3.5'], LAST = to => `D5+n:D4 1.5,A#4 1,C5+n:C4 2,G4 1,${to} .5`, CHAIN = bars(LINKS, LAST('A#4'), call('D5', 'A#4', 'D4', 'G4'), LINKS, LAST('G3/D4/B4+n:G4'), call('D5', 'B4', 'D4', 'G4'));
  const CHAIN_LOW = bars('r 4.5,n:A#4_ 1.5', 'r 4.5,n:F4_ 1.5', 'r 6', 'f:G3_ 6', 'r 4.5,n:A#4_ 1.5', 'r 4.5,n:F4_ 1.5', 'r 6', 'f:G3_ 6');
  const CHAIN_TWO = bars('D#3! 1.5,A#3_ 1.5,D4 1,A#3_ .5,G3 1.5', 'F3! 1.5,C4_ 1.5,F4 1,C4_ .5,A#3 1.5', 'D3! 1.5,A#3_ 1.5,F3 1,C4_ .5,G3 1.5', don('G3', 'D4'), 'D#3! 1.5,A#3_ 1.5,D4 1,A#3_ .5,G3 1.5', 'F3! 1.5,C4_ 1.5,F4 1,C4_ .5,A#3 1.5', 'A#3! 1.5,F4_ 1.5,C4 1,G4_ .5,G3 1.5', don('G3', 'D4', 'B3'));
  // The quick series: a shell to a bar, two shells, two in one bar, and a burst with its sparks; koto 2 calls after every burst while the next shell is already on its way. Then the crowd alone: the three calls of the tune without a pause, one koto across the other, higher and higher, and the last one all together, turned upwards.
  const VOLLEY = 'G4 1,f:C5 .5,A#4 2.5,B4!+n:G4 2|F4 1,f:D5 .5,C5 2.5,D5!+n:D4 2|C5 1,f:D5 .5,F5+n:F4 1.5,D5 1,f:F5 .5,G5+n:G4 1.5', VOLLEY_TWO = 'G3! 1.5,D4_ 1.5,G3 1.5,F4 1,F4 .5|A#3+D4! 1.5,F4_ 1.5,A#3 1.5,G4 1,G4 .5|C4+F4! 1.5,F4_ 1.5,A#3! 1.5,D4_ 1.5';
  return bend(piece({
    id: 'hanabi', title: 'Hanabi', scene: 'fireworks', even: true, expressed: true, strings: ONE, second: TWO, bar: 6, taste: [1, 24, 47.9],
    sections: [
      { name: 'dusk', bpm: 168, mark: 'mp', one: ['>1-7 3,r 2.5,B4 .5|r 6|>1-7 3,r 2.5,G3/D4/B4 .5|r 1.5,D5 1,f:D5 .5,B4 3', 'r 6|r 4.5,n:D4_ 1.5|r 6|f:G3_ 6'], two: bars('G3_ 6', don('G3', 'D4'), don('G3', 'D4'), don('G3', 'D4', 'B3')) },
      { name: 'shells', bpm: 168, mark: 'mf', one: [`${THREE}|A#4 1,f:F4 .5,G4+n:G3 3,D5+n:D4 1,f:F5 .5`, `${THREE_LOW}|r 6`], two: bars(don('G3', 'D4'), don('G3', 'D4', 'B3'), don('A#3', 'F4', 'F4', 'D4'), don('B3', 'D4'), don('C4', 'G4', 'G4', 'G3'), RISE, don('G3', 'D4', 'B3')) },
      { name: 'river', bpm: 168, mark: 'mp', one: [CHAIN, CHAIN_LOW], two: CHAIN_TWO },
      { name: 'makers', bpm: 168, mark: 'mf', one: [THREE, THREE_LOW], two: bars('G3! 1.5,D4_ 1.5,G3 1,C4 .5,A#3^1@1 1.5', don('G3', 'D4', 'B3'), 'A#3! 1.5,F4_ 1.5,F3 1,C4 .5,A#3^1@1 1.5', don('B3', 'D4'), 'C4! 1.5,G4_ 1.5,G3 1,C4 .5,A#3^1@1 1.5', RISE) },
      { name: 'series', bpm: 168, mark: 'mf', one: [`${VOLLEY}|G3/D4/G5!+n:G4 1.5,F5+n:F4 1,f:C5 .5,D5+n:D4 1,f:A#4 .5,C5+n:C4 1,f:G4 .5|D5+n:D4 1,f:D5 .5,B4+n:G4 4.5|F5+n:F4 1,f:F5 .5,D5+n:D4 4.5|G5+n:G4 1,f:G5 .5,F5+n:F4 1.5,F5+n:F4 1,f:F5 .5,G5+n:G4 1.5|G3/D4/G5!+n:G4 1.5,G5!+n:G4 1.5,>1-12 3`, rests(8, 6)],
        two: bars(VOLLEY_TWO, 'D3+B3! 1.5,D4_ 1.5,A#3 1,F4_ .5,F3 1.5', 'G3! 1.5,G4_ 1.5,F4! 1,F4 .5,D4 1.5', 'A#3! 1.5,F4_ 1.5,G4! 1,G4 .5,F4 1.5', 'C4! 1.5,F4_ 1.5,F4! 1,F4 .5,G4 1.5', 'D3+B3! 1.5,D3+B3! 1.5,D3! 1,D4 .5,D3! 1,D4 .5') },
      { name: 'lanterns', bpm: 168, mark: 'f', one: [CHAIN, CHAIN_LOW], two: CHAIN_TWO },
      { name: 'last', bpm: 168, mark: 'mp', one: ['G4 2,C5 1,A#4 3|r 6', rests(2, 6)], two: bars(don('G3', 'D4'), don('G3', 'D4')) },      // the hook once more, at half speed, and the longest wait of all
      { name: 'willow', bpm: 168, mark: 'ff', one: ['G3/D4/G4/B4/D5/G5/B5! 6|G5 1.5,D5 1.5,F5 3|F5 1.5,C5 1.5,D5 3|D5 1.5,A#4 1.5,C5 1.5,G4 1.5|A#4 1.5,F4 1.5,G4 3|G3/D4/G4/A#4^1@1.5 6|r 6', rests(7, 6)],
        two: bars('G3+D4! 1.5,G4 1,B4 .5,D5 1,G5 .5,D5 1,B4 .5', 'D#3! 1.5,A#3 1.5,D4 1,A#3 .5,G3 1.5', 'F3! 1.5,C4 1.5,F4 1,C4 .5,A#3 1.5', 'G3! 1.5,D4 1.5,C4 1.5,G3 1.5', 'D#3! 1.5,F3 1.5,G3 1.5,D4 1.5', 'G3+D4! 1.5,G4 1.5,B4 1.5,D5 1.5', 'G4° 6') },
    ],
  }), { dusk: [[0, 150]], shells: [[0, 156]], river: [[0, 153]], makers: [[0, 159]], series: [[0, 159], [42, 168]], lanterns: [[0, 165], [36, 165], [48, 150]], last: [[0, 146], [12, 132]], willow: [[0, 130], [36, 84]] },
  [['dusk', 12], ['river', 36], ['series', 24], ['lanterns', 36], ['willow', 6], ['willow', 36, 'mf']]);
}

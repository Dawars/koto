// Yukimi, looking at the snow. Task: silence has weight. The tune leaves the first beat of every bar to the snow, a soft even beat that never stops. In the middle of the sentence it stops and waits: one note hangs in the air while the ground under it sinks.
// The hook sings yuki ga ... furu, snow is falling: up, a long note, a short one that hangs over the empty beat; then quickly the rest, down to a cold note beside home (F). Later the same tune says hana ga ... saku, a flower blooms: there the F becomes F sharp.
// Twice something falls into the empty beat: a load of snow from a pine, and at the end the home note, with everybody. String 6 of koto 1 is the F sharp. Nobody plays it before the snow has slid off it, and then in one place only.
export const hook = ['snow', 0, 8];
export default function ({ piece, bend, strings, bars }) {
  const ONE = strings('E3 A3 B3 E4 F4 F#4 A4 B4 C5 E5 F5 A5 B5'), TWO = strings('D3 E3 F3 A3 B3 C4 E4 F4 F#4 A4 B4 C5 E5');
  // The tune, two bars to a line: snow is ... falling · the same one string lower, at home · looking up into it · home from B · looking up, one string higher, where the lamp is lit
  const YUKI = 'r 1,B4 1,E5w 1.5,C5 .5', FURU = 'r 1.5,B4 .5,F4w 2', AGAIN = 'r 1,A4 1,C5w 1.5,B4 .5', HOME = 'r 1.5,A4 .5,E4 2', LOOK = 'r 1,A4 .5,C5 .5,F5 .5,E5 .5,F5 1|r 1,E5 1,C5 .5,B4 .5,A4 1', DOWN = 'r 1.5,B4 .5,E4 2', HIGH = 'r 1,C5 .5,E5 .5,A5 .5,F5 .5,A5 1|r 1,F5 1,E5 .5,C5 .5,B4 1';
  // under: a low string with every long note from Normal on; and with quick, 'f:', an octave with the short ones on Every note
  const LOWER = { B5: 'B4', A5: 'A4', F5: 'F4', E5: 'E4', C5: 'A3', B4: 'B3', A4: 'A3', F4: 'A3', E4: 'E3' }, under = (text, quick) => text.replace(/([A-G]\d)(w?) ([\d.]+)/g, (word, q, w, d) => +d >= 1 ? `${q}${w}+n:${LOWER[q]} ${d}` : quick && q !== 'C5' ? `${q}+${quick}${LOWER[q]} ${d}` : word);
  const beat = (...n) => n.map(x => x === 'r' ? 'r 1' : `${x}p 1`).join(','), four = n => beat(n, n, n, n), O = 'r 4';      // the muffled beat; an empty bar
  const fall = (a, b, c) => `${a} .5,${b} .5,${c} .5`, more = (a, b, c) => `r 1,f:${a}_ .5,f:${b}_ .5,f:${c}_ .5,r 1.5`;      // flakes: three neighbours down, half a beat each, three against the beat; more: as many again before them, softly
  return bend(piece({
    id: 'yukimi', title: 'Yukimi', scene: 'winter', even: true, expressed: true, strings: ONE, second: TWO, taste: [5, 0, 8],
    sections: [
      { name: 'first', bpm: 66, mark: 'p', one: O, two: 'E3/B3/E4 1,E3p 1,E3p 1,E3p 1' },
      { name: 'snow', bpm: 66, mark: 'mp', one: [bars(YUKI, FURU, ...[AGAIN, HOME, LOOK, YUKI, DOWN].map(b => under(b))), bars(O, O, O, 'r 3,n:B4° 1', O, O, O, 'r 3,n:B4° 1')],
        two: bars(four('E3'), four('D3'), four('F3'), beat('A3', 'A3', 'E3', 'E3'), four('F3'), beat('C4', 'C4', 'A3', 'A3'), four('B3'), four('E3')) },
      // the low koto has the tune; it is cut off in its last breath
      { name: 'thicker', bpm: 66, mark: 'mp', one: [bars(`r 2.5,${fall('F5', 'E5', 'C5')}`, `r 2.5,${fall('C5', 'B4', 'A4')}`, `r 2.5,${fall('E5', 'C5', 'B4')}`, `r 2.5,${fall('B4', 'A4', 'F4')}`, `r 1,${fall('F5+f:F4', 'E5', 'C5')},${fall('A5+f:A4', 'F5', 'E5')}`, `r 1,${fall('A5+f:A4', 'F5', 'E5')},${fall('B5+f:B4', 'A5', 'F5')}`, `r 1,${under('B5 .5,A5 .5,B5 .5,A5 .5', 'f:')},>13-1 1`, 'E3! 1,r 3'),
          bars(O, more('F5', 'E5', 'C5'), more('F5', 'E5', 'C5'), more('E5', 'C5', 'B4'), O, O, O, O)],
        two: [bars('r 1,B3 1,E4 1.5,C4 .5', 'r 1.5,B3 .5,F3 2', 'r 1,A3 1,C4 1.5,B3 .5', 'r 1.5,A3 .5,E3 2', 'r 1,A3 .5,C4 .5,F4 .5,E4 .5,F4 1', 'r 1,E4 1,C4 .5,B3 .5,A3 1', 'r 1,B3 1,E4 1.5,C4 .5', 'E3! 1,r 3'),
          bars(four('E3'), beat('D3', 'D3', 'r', 'D3'), four('F3'), beat('E3', 'E3', 'r', 'E3'), four('F3'), beat('A3', 'A3', 'A3', 'r'), four('E3'), 'r 1,E3p_ 1,E3p_ 1,E3p_ 1')] },
      { name: 'hush', bpm: 66, mark: 'p', one: 'r 1,B4 1,E5 2', two: four('E3') },
      { name: 'camellia', bpm: 66, mark: 'mp', one: bars(under(YUKI), 'r 1.5,B4 .5,F4^1@.5 2 3', under('r 1,F#4 .5,A4 .5,C5w 1.5,B4 .5'), under('r 1.5,A4 .5,B4 2')), two: bars(four('E3'), 'D3p 1,D3p 1,D3p 1,D3/A3/F#4 1', beat('D3', 'D3', 'A3', 'D3'), beat('D3', 'D3', 'B3', 'B3')) },
      { name: 'lamp', bpm: 66, mark: 'f', one: [bars(...[YUKI, FURU, HIGH, YUKI, 'r 1,B4 1,F4w 2'].map(b => under(b, 'f:')), 'E3/B3/E4 4', 'r 1,n:E4° 3'), bars(O, 'r 3,n:A4° 1', 'r 3,f:C5_ 1', O, O, O, O, O)],
        two: bars(four('E3'), four('D3'), four('F3'), beat('C4', 'C4', 'C4', 'B3'), four('E3'), four('D3'), 'E3+B3 1,E4 1,B4 1,E5 1', four('E3')) },
    ],
  }), { first: [[0, 61], [4, 63]], snow: [[0, 63], [32, 65]], thicker: [[0, 65], [28, 66], [32, 60]], hush: [[0, 60]], camellia: [[0, 60], [16, 62]], lamp: [[0, 63], [8, 63], [12, 61], [16, 58], [20, 53], [24, 45]] },
    [['thicker', 8], ['thicker', 28, 'f'], ['thicker', 29, 'p']]);
}

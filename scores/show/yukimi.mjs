// Yukimi, looking at the snow. Task: silence has weight. The tune leaves the first beat of every bar to the snow, a soft even beat that never stops. In the middle of the word it stops and waits, and one note hangs in the air while the ground under it sinks.
// The hook sings yuki ga ... furu, snow is falling: up, a long note, and a short one that hangs over the empty beat; then the rest of the word, down to a cold note beside home (F). Later the same tune says hana ga ... saku, a flower blooms: there the F becomes F sharp.
// Twice something falls into the empty beat: a load of snow from a pine, and at the end the home note, with everybody. String 6 of koto 1 is the F sharp. It is silent through the whole piece and is played in one place only.
export const hook = ['snow', 0, 8];
export default function ({ piece, bend, strings, bars }) {
  const ONE = strings('E3 A3 B3 E4 F4 F#4 A4 B4 C5 E5 F5 A5 B5'), TWO = strings('D3 E3 F3 A3 B3 C4 E4 F4 F#4 A4 B4 C5 E5');
  const YUKI = 'r 1,B4 1,E5+n:E4 1.5,C5 .5', FURU = 'r 1,B4 1,F4 2', AGAIN = 'r 1,A4 1,C5 1.5,B4 .5', HOME = 'r 1,A4 1,E4 2';      // snow is ... falling; the same one string lower
  const LOOK = 'r 1,A4 .5,C5 .5,F5+n:F4 1,E5 .5,C5 .5|r 1,E5+n:E4 1,C5 .5,B4 .5,A4 1', HIGH = 'r 1,C5 .5,E5 .5,A5+n:A4 1,F5 .5,E5 .5|r 1,F5+n:F4 1,E5+f:E4 .5,C5 .5,B4+f:B3 1';      // looking up into it; one string higher, where the lamp is lit
  const beat = (...n) => n.map(x => x === 'r' ? 'r 1' : `${x}p 1`).join(','), four = n => beat(n, n, n, n), O = 'r 4';      // the muffled beat
  const LOW = ['r 1,B3 1,E4 1.5,C4 .5', 'r 1,B3 1,F3 2', 'r 1,A3 1,C4 1.5,B3 .5', 'r 1,A3 1,E3 2', 'r 1,A3 .5,C4 .5,F4 1,E4 .5,C4 .5', 'r 1,E4 1,C4 .5,B3 .5,A3 1', 'r 1,B3 1,E4 1.5,C4 .5'];      // the tune in the low koto
  return bend(piece({
    id: 'yukimi', title: 'Yukimi', scene: 'winter', even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 8],
    sections: [
      { name: 'first', bpm: 66, mark: 'p', one: 'r 4|r 1,B4 1,E5 2', two: bars('E3/B3/E4 1,E3p 1,E3p 1,E3p 1', four('E3')) },
      { name: 'snow', bpm: 66, mark: 'mp', one: [bars(YUKI, FURU, AGAIN, HOME, LOOK, YUKI, 'r 1,B4 1,E4 2'), bars(O, O, O, O, O, O, O, O)],
        two: bars(four('E3'), four('D3'), four('F3'), beat('A3', 'A3', 'E3', 'E3'), beat('F3', 'F3', 'F3', 'A3'), beat('C4', 'C4', 'A3', 'A3'), four('B3'), four('E3')) },
      { name: 'thicker', bpm: 66, mark: 'mp', one: bars('r 3,E5 .5,C5 .5', 'r 3,F5 .5,E5 .5', 'r 2,E5 .5,C5 .5,C5 .5,B4 .5', 'r 2,B4 .5,A4 .5,E5 .5,C5 .5', 'r 1,F5 .5,E5 .5,A5 .5,F5 .5,E5 .5,C5 .5', 'r 1,E5 .5,C5 .5,F5 .5,E5 .5,A5 .5,F5 .5', 'r 1,F5 .5,E5 .5,A5 .5,F5 .5,>13-1 1', 'E3! 1,r 3'),
        two: [bars(...LOW, 'E3! 1,r 3'), bars(four('E3'), four('D3'), four('F3'), beat('E3', 'E3', 'r', 'E3'), beat('F3', 'F3', 'F3', 'A3'), beat('A3', 'A3', 'A3', 'r'), four('E3'), beat('r', 'r', 'E3', 'E3'))] },
      { name: 'hush', bpm: 66, mark: 'p', one: 'r 1,B4 1,E5 2', two: four('E3') },
      { name: 'camellia', bpm: 66, mark: 'mp', one: bars(YUKI, 'r 1,B4 1,F4^1@1 2', 'r 1,F#4 .5,A4 .5,C5 1.5,B4 .5', 'r 1,A4 1,B4 2'), two: bars(four('E3'), beat('D3', 'D3', 'D3', 'D3'), beat('D3', 'D3', 'A3', 'D3'), beat('D3', 'D3', 'B3', 'B3')) },
      { name: 'lamp', bpm: 66, mark: 'f', one: bars(YUKI, FURU, AGAIN, HOME, HIGH, YUKI, FURU, 'E3/B3/E4 4', 'r 1,n:E4° 3'),
        two: bars(four('E3'), four('D3'), four('F3'), four('C4'), four('A3'), beat('C4', 'C4', 'C4', 'B3'), four('E3'), four('D3'), 'E3+B3 1,E4 1,B4 1,E5 1', four('E3')) },
    ],
  }), { first: [[0, 60], [8, 63]], snow: [[0, 63], [32, 64]], thicker: [[0, 64], [28, 66], [32, 60]], hush: [[0, 60]], camellia: [[0, 59], [16, 61]], lamp: [[0, 62], [20, 61], [24, 58], [28, 53], [32, 45]] },
    [['thicker', 8], ['thicker', 28, 'f'], ['thicker', 29, 'p']]);
}

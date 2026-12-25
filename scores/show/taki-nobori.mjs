// Taki-nobori, up the waterfall. Three runs up the same waterfall: each gets higher, and the third goes over.
export const hook = ['nobore', -.5, 4.1];
export default function ({ piece, bend, strings, bars, up }) {
  // Below the edge A C D E G, with A as home. B and F sharp are the air above it: they sound for one bar when the carp looks over the edge, and for good when it is up there. Koto 2 has F below and F sharp above.
  const ONE = strings('A3 D4 E4 G4 A4 B4 C5 D5 E5 G5 A5 B5 D6'), TWO = strings('D3 E3 F3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4');
  // ---- The tune ---- Three leaps from the same stone, E, each one higher, and each slips back; after the third one more, to the E above, and that one stays. Three notes, three notes, seven notes, as people clap to cheer somebody on. The claps fall into the holes.
  const Q1 = 'A4 .5,n:G4 .5,r .5,n:E4 .5,C5 .5,n:A4 .5,r .5,n:E4 .5', Q2 = 'D5 .5,n:C5 .5,n:A4 .5,D5 .5,n:C5 .5,E5 1,n:E4 .5';      // open
  const A2 = lead => `D5 .5,n:C5 .5,n:E4 .5,A4 .5,n:G4 .5,A4 1,n:${lead} .5`;      // home: the leaps get smaller. lead: the stone of the bar that follows
  const G1 = 'C5 .5,n:A4 .5,r .5,n:G4 .5,D5 .5,n:C5 .5,r .5,n:G4 .5', G2 = 'E5 .5,n:D5 .5,n:C5 .5,E5 .5,n:D5 .5,G5 1,n:E4 .5';      // from the next stone, G
  const D1 = 'E4 .5,n:D4 .5,r .5,n:A3 .5,G4 .5,n:E4 .5,r .5,n:A3 .5', D2 = 'A4 .5,n:G4 .5,n:E4 .5,A4 .5,n:G4 .5,C5 1,n:E4 .5';      // from the lowest string
  // ---- The waterfall ---- One bar for each ledge: the same leaps without the holes. In every three notes the water falls, from bar to bar the carp climbs. The stone is one string higher each time: A D E G A C D
  const LEDGE = {
    A3: 'E4 .5,n:D4 .5,n:A3 .5,G4 .5,n:E4 .5,n:A3 .5,A4 .5,n:D4 .5', D4: 'G4 .5,n:E4 .5,n:D4 .5,A4 .5,n:G4 .5,n:D4 .5,C5 .5,n:E4 .5',
    E4: 'A4+f:A3 .5,n:G4 .5,n:E4 .5,C5 .5,n:A4 .5,n:E4 .5,D5+f:D4 .5,n:G4 .5', G4: 'C5 .5,n:A4 .5,n:G4 .5,D5+f:D4 .5,n:C5 .5,n:G4 .5,E5+f:E4 .5,n:A4 .5',
    A4: 'D5+f:D4 .5,n:C5 .5,n:A4 .5,E5+f:E4 .5,n:D5 .5,n:A4 .5,G5+f:G4 .5,n:C5 .5', C5: 'E5+f:E4 .5,n:D5 .5,n:C5 .5,G5+f:G4 .5,n:E5 .5,n:C5 .5,A5+f:A4 .5,n:D5 .5', D5: 'G5+f:G4 .5,n:E5 .5,n:D5 .5,A5+f:A4 .5,n:G5 .5,n:D5 .5,B5+f:B4 .5,n:D5 .5',
  };
  // the second time with more force: in each bar one string further, and back
  const FORCE = ['C5 .5,n:A4 .5,n:G4 .5,E5+f:E4 .5,n:C5 .5,n:G4 .5,D5+f:D4 .5,n:A4 .5', 'D5+f:D4 .5,n:C5 .5,n:A4 .5,G5+f:G4 .5,n:D5 .5,n:A4 .5,E5+f:E4 .5,n:C5 .5', 'E5+f:E4 .5,n:D5 .5,n:C5 .5,A5+f:A4 .5,n:E5 .5,n:C5 .5,G5+f:G4 1'];
  const holes = 'r 1,f:A3_ .5,r 1.5,f:A3_ .5,r .5', last = 'r 3,f:A3_ .5,r .5', none = 'r 4';
  // ---- Koto 2 ---- under the tune a low note, a clap and one that leads on; on the ledges the bass climbs too: F G A C, and D
  const step = (low, clap, lead) => `${low}! 1,${clap}! .5,${lead}_ .5`, am = `${step('A3', 'E4+A4', 'A3')},${step('A3', 'E4+A4', 'A3')}`, fa = `${step('F3', 'C4+A4', 'A3')},${step('F3', 'C4+A4', 'A3')}`;
  const gc = 'G3! 1,D4_ .5,G3! 1,C4! .5,E4+G4! .5,C4_ .5', gea = lead => `G3! 1,E3_ .5,E3! 1,A3! .5,E4+A4! .5,${lead}_ .5`;
  const rise = (root, over, two = root, three = root) => `${root}! 1,${over}_ .5,${two}! 1,${over}_ .5,${three}! .5,${over}_ .5`, e = rise('E3', 'A3'), f = rise('F3', 'C4'), g = rise('G3', 'D4'), a = rise('A3', 'E4', 'A3', 'C4'), c = rise('C4', 'G4'), d = rise('D4', 'A4');
  const ground = { C: 'C4! .5,G4 .5,B4 .5,G4 .5,C4! .5,E4 .5,G4 .5,E4 .5', E: 'E3! .5,B3 .5,E4 .5,G4 .5,E4! .5,B3 .5,E3 .5,B3 .5' };
  return bend(piece({
    id: 'taki-nobori', title: 'Taki-nobori', scene: 'carp', even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 15.9],
    sections: [
      // Wind. Three calls, each higher; the second koto answers an octave below
      { name: 'flags', bpm: 124, mark: 'mf', one: bars('r 3.5,n:E4 .5', 'A4 .5,n:G4 .5,r 2.5,n:E4 .5', 'C5 .5,n:A4 .5,r 2.5,n:E4 .5', 'D5 .5,n:C5 .5,r 2.5,n:E4 .5'),
        two: bars('A3! .5,E4_ .5,A4_ .5,A3! .5,E4_ .5,A4_ .5,A3! .5,E4_ .5', 'A3! 1,E4+A4! .5,E3 .5,A3! .5,G3 .5,E4+A4! .5,A3_ .5', 'F3! 1,C4+A4! .5,E3 .5,C4! .5,A3 .5,C4+A4! .5,A3_ .5', 'G3! 1,D4+G4! .5,E3 .5,D4! .5,C4 .5,D4+G4! .5,E3_ .5') },
      { name: 'nobore', bpm: 124, one: [bars(Q1, Q2, Q1, A2('G4'), G1, G2, Q1, A2('E4')), bars(holes, none, holes, last, 'r 1,f:E4_ .5,r 1.5,f:D4_ .5,r .5', none, holes, last)],
        two: bars(am, gc, fa, gea('G3'), `${step('C4', 'E4+G4', 'C4')},${step('G3', 'D4+G4', 'G3')}`, 'C4! 1,G3_ .5,C4! 1,E3! .5,E4+G4! .5,E3_ .5', fa, gea('A3')) },
      // Three ledges, and thrown back
      { name: 'first', bpm: 124, one: bars(LEDGE.E4, LEDGE.G4, LEDGE.A4.replace(/G4 .*$/, 'G4 1'), '>10-1 1.5,r 2,n:A3 .5'), two: bars(f, g, a, 'E3! 1,E4_ .5,E3! .5,A3! 1,E4+A4! .5,A3_ .5') },
      // From the lowest string; then the tune with its reflection in the water: koto 2 has it upside down
      { name: 'again', bpm: 124, one: [bars(D1, D2, Q1, A2('G4')), bars(none, none, holes, last)],
        two: bars(`${step('A3', 'E4+A4', 'A3')},${step('E3', 'D4+G4', 'E3')}`, 'D3! 1,G3_ .5,A3! 1,C4! .5,E4+G4! .5,C4_ .5', 'C4! .5,D4 .5,E4+A4! .5,E4_ .5,A3! .5,C4 .5,E4+A4! .5,E4_ .5', 'G3! .5,A3 .5,E4 .5,C4! .5,D4 .5,C4! .5,E4+A4! .5,G3_ .5') },
      // Three ledges with force, a look over the edge, and all the way down
      { name: 'second', bpm: 124, one: bars(...FORCE, 'r 1,B5+f:B4 1,n:*B5 2', '>13-1 2,r 1,E4 1', 'D4 1,A3 2,E5 1'),
        two: bars(g, rise('A3', 'E4', 'C4'), c, 'D3! .5,A3_ .5,F#4! .5,D4_ .5,D3! .5,A3_ .5,F#4! .5,D4_ .5', 'E3! .5,E4_ .5,E3 .5,E4_ .5,A3! .5,E4_ .5,A3 .5,C4_ .5', 'A3 .5,E4_ .5,A3_ .5,E4_ .5,A3_ .5,E4_ .5,E3_ .5,E4_ .5') },
      // The pool: koto 1 has the tune upside down and sinks, koto 2 has it as it is and rises. They meet on the same E; from there the tune climbs, and its reflection sinks
      { name: 'pool', bpm: 124, mark: 'mp', one: [bars('C5 1,D5w 2,E5 1', 'A4 1,C5w 2,E5 1', 'G4 1,A4 1,C5 1,G4 1', 'A4 1,E4w 2,E4 1', 'A4 1,G4 2,E4 1', 'C5 1,A4w 2,E4 1', 'D5 1,C5 1,A4 1,D5 1', 'C5 1,E5w 2.5,n:A3 .5'), bars('r 2,n:G4_ 1,r 1', 'r 2,n:E4_ 1,r 1', none, none, 'r 2,n:D4_ 1,r 1', 'r 2,n:A3_ 1,r 1', none, 'r 2,n:G4_ 1,r 1')],
        two: [bars('A3 1,G3 2,E3 1', 'C4 1,A3 2,E3 1', 'D4 1,C4 1,A3 1,D4 1', 'C4 1,E4 2,E4 1', 'C4 1,D4 2,E4 1', 'A3 1,C4 2,E4 1', 'G3 1,A3 1,C4 1,G3 1', 'A3 1,E3 1,E3 1,E3 1'),
          bars('r .5,E4_ .5,r .5,D4_ .5,r .5,D4_ .5,r .5,G4_ .5', 'r .5,E4_ .5,r .5,E4_ .5,r .5,E4_ .5,r .5,G4_ .5', 'r .5,G4_ .5,r .5,E4_ .5,r .5,E4_ .5,r .5,E4_ .5', 'r .5,G4_ .5,r .5,A3_ .5,r .5,A3_ .5,r .5,A3_ .5', 'r .5,A3_ .5,r .5,G3_ .5,r .5,G3_ .5,r .5,A3_ .5', 'r .5,E3_ .5,r .5,A3_ .5,r .5,A3_ .5,r .5,A3_ .5', 'r .5,D4_ .5,r .5,E4_ .5,r .5,E4_ .5,r .5,D4_ .5', 'r .5,E4_ .5,r .5,E4_ .5,r .5,E4_ .5,r .5,E4_ .5')] },
      // Seven ledges, from the lowest string; at the edge the cheer, three, three, seven, by everybody; and over
      { name: 'third', bpm: 124, mark: 'mp', one: bars(...Object.values(LEDGE), 'D5 .5,n:E5 .5,G5 .5,r .5,D5 .5,n:E5 .5,A5 .5,r .5', 'D5 .5,n:E5 .5,G5 .5,n:A5 .5,B5 .5,n:A5 .5,B5 .5,r .5', '>1-13 2,r 1,B4 1'),
        two: bars(e, e, f, g, a, c, d, 'D3+F#4! .5,G4 .5,B4! .5,D3 .5,D3+F#4! .5,G4 .5,A4! .5,D3 .5', 'D3+F#4! .5,G4 .5,B4! .5,A4 .5,B4! .5,A4 .5,B4! .5,D3 .5', 'D3! .5,A3 .5,D4 .5,F#4 .5,A4! .5,F#4 .5,D4 1') },
      // Over the edge: the tune a fifth higher, broad, floating over the beat. Nothing firm under it at first (C, D, E); the new home, G, comes with the highest note of the line, and for good at its end
      { name: 'over', bpm: 124, mark: 'f', one: [bars('E5+n:E4 1.5,D5+n:D4 1.5,B4 1', 'G5+n:G4 1.5,E5+n:E4 1.5,B4 1', 'A5+n:A4 1.5,G5+n:G4 1.5,E5+n:E4 1', 'A5+n:A4 1,n:G5 .5,B5+n:B4 1.5,B4 1', 'E5+n:E4 1.5,D5+n:D4 1.5,B4 1', 'G5+n:G4 1.5,E5+n:E4 1.5,G5+n:G4 1', 'B5+n:B4 1.5,A5+n:A4 1.5,G5+n:G4 1', 'E5+n:E4 .5,n:D5 .5,G5+n:G4 2.5,n:B5 .5'),
        bars('r .5,f:G4_ .5,f:B4_ .5,r .5,f:G4_ .5,f:A4_ .5,r 1', 'r .5,f:D4_ .5,f:A4_ .5,r .5,f:B4_ .5,f:A4_ .5,r 1', 'r .5,f:E4_ .5,f:B4_ .5,r .5,f:B4_ .5,f:D4_ .5,r 1', 'r .5,f:D4_ .5,r 1,f:D4_ .5,f:G4_ .5,r 1', 'r .5,f:G4_ .5,f:B4_ .5,r .5,f:G4_ .5,f:A4_ .5,r 1', 'r .5,f:D4_ .5,f:B4_ .5,r .5,f:G4_ .5,f:A4_ .5,r 1', 'r .5,f:E4_ .5,f:G4_ .5,r .5,f:D4_ .5,f:A4_ .5,r 1', 'r 1.5,f:D4_ .5,f:G4_ .5,f:B4_ .5,r 1')],
        two: bars(ground.C, 'D3! .5,A3 .5,D4 .5,A4 .5,D4! .5,F#4 .5,D4 .5,A3 .5', ground.E, 'D3! .5,F#4 .5,D4 .5,G3! .5,D4 .5,G4 .5,G3 .5,D4 .5', ground.C, 'B3! .5,D4 .5,G4 .5,B4 .5,B3! .5,D4 .5,G4 .5,D4 .5', 'E3! .5,B3 .5,E4 .5,D3! .5,A3 .5,F#4 .5,C4! .5,E4 .5', 'A3! .5,D3+F#4! .5,G3! .5,D4 .5,G4 .5,B4 .5,G4 .5,B3 .5') },
      // Wind: koto 2 has the quick tune and rises, koto 1 has it upside down and sinks, until both are on the same B; then the other way round
      { name: 'wind', bpm: 124, one: bars('G5 .5,n:A5 .5,r .5,n:B5 .5,E5 .5,n:G5 .5,r .5,n:B5 .5', 'D5 .5,n:E5 .5,n:G5 .5,D5 .5,n:E5 .5,B4 1,n:B4 .5', up(Q1, 7), 'A5 .5,n:G5 .5,n:D5 .5,E5 .5,n:D5 .5,G5 .5,n:B4 1'),
        two: bars('G3+E4! .5,D4 .5,G3! .5,B3 .5,E3+G4! .5,E4 .5,E3! .5,B3 .5', 'D3+A4! .5,G4 .5,E4 .5,A4! .5,G4 .5,G3+B4! .5,D3! .5,B4_ .5', 'G3+G4! .5,A4 .5,G3! .5,B4 .5,E3+E4! .5,G4 .5,E3! .5,B4 .5', 'D3+D4! .5,E4 .5,A4 .5,C4+G4! .5,D3+A4! .5,G3+E4! .5,D4 1') },
      // The end: the tune once more, broad, with the claps; it comes home. Then three short runs, the third to the highest string, and it holds
      { name: 'fly', bpm: 124, one: bars('E5+n:E4 1,D5+n:D4 1,r 1,B4 1', 'G5+n:G4 1,E5+n:E4 1,r 1,B4 1', 'A5+n:A4 1,G5+n:G4 1,D5+n:D4 1,E5 .5,n:D5 .5', 'G5+n:G4 2,G4 .5,n:A4 .5,B4 .5,r .5', 'D5 .5,n:E5 .5,G5 .5,r .5,G5 .5,n:A5 .5,B5 .5,r .5', 'G4/D5/G5/D6! 1,n:*G5+D6 3', 'D4/G4/D5/G5! 4'),
        two: bars(ground.C, 'D3! .5,A3 .5,A4 .5,D4 .5,D4! .5,F#4 .5,D4 .5,A3 .5', 'E3! .5,B3 .5,C4! .5,E4 .5,D3! .5,A3 .5,A3! .5,D3+F#4! .5', 'G3! .5,D4 .5,G4 .5,D4 .5,E3! .5,E4 .5,G4 .5,E4 .5', 'A3! .5,E4 .5,C4 .5,E4 .5,D3! .5,A3 .5,D4 .5,F#4 .5', 'G3+D4! .5,G4 .5,B4! .5,D4 .5,G4 .5,B4 .5,A4 .5,F#4 .5', 'D3+G3! .5,D4 .5,G4 .5,B4 2.5') },
    ],
  }), { flags: [[0, 116], [16, 120]], second: [[0, 121], [12, 124], [16, 122], [24, 108]], pool: [[0, 106], [16, 104], [32, 108]], third: [[0, 109], [28, 124]], over: [[0, 122]], fly: [[0, 121], [8, 111], [12, 102], [16, 93], [20, 83], [24, 74]] }, [['second', 0], ['second', 12, 'f'], ['third', 0]]);
}

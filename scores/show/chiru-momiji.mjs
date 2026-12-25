// Chiru momiji, falling maple leaves. Task: one koto lets a leaf go and the other catches it a little later: a bar, half a bar, a beat, half a beat, and at last both at once.
// A leaf has two sides. In koto 1 it lands on A, the bright one; in koto 2 it has turned over and lands on A flat. The bass under both is the same F, so the chord itself turns from bright to dark.
// There are two tunes, and both kotos have both: the leaf (koto 1 first) and the light through the crown (koto 2 first). Among all the leaves they sound at the same time, and then the kotos change places. The shakuhachi never has a tune: it is the slowest leaf, and the wind.
export const hook = ['leaf', 0, 6];
export const about = {
  title: 'Chiru momiji 散る紅葉, falling maple leaves', by: 'Our own piece for two kotos and shakuhachi, written on 25 December 2026',
  about: 'Maples in November. One koto lets a leaf go, the other catches it a little later, and it has turned over: bright on one side, dark on the other. The distance between the two gets shorter and shorter, until both play a single leaf that lands on the water.',
  parts: {
    fans: ['The fans', 'The listeners tap the closed fan into the palm, twice, first one and then the other: they are ready.'], leaf: ['One leaf', 'Koto 1 lets it go after the beat; koto 2 catches it a bar later and turns it over. Then koto 2 lets go first, and koto 1 has to catch.'],
    'after leaf': ['Leaf after leaf', 'One falls past its place, down to the lowest string. A breath of wind, and koto 1 carries it up again. Then the two are only half a bar apart. The shakuhachi is the slowest leaf.'], light: ['Light through the crown', 'A second tune, of long notes, goes line by line from koto 2 to koto 1 and back. Whoever rests taps the fans and lets a few leaves fall.'],
    cloth: ['Cloth on the block', 'Evening. Koto 2 has the first tune on its dark side, and koto 1 beats cloth, now here, now there on the block. Then they change.'], gust: ['The gust', 'Only the lift of the tune, higher and higher, thrown from koto to koto: half a bar each, a beat, half a beat, and then a sweep from each.'],
    float: ['Everything falls', 'The wind stops. The highest note stands still, and koto 2 climbs up to it. Then the two kotos fall two octaves, one note each.'], 'all the leaves': ['All the leaves', 'Both tunes at once: the light in koto 1 and the leaf in koto 2, and then the other way round.'],
    water: ['On the water', 'One last leaf, let go by both together. It swings down from koto to koto on its dark side, turns, comes down once more from the top on its bright side, and both land it.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, bars, rests, up, flute }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '7/5': 10, '11/9': 4, '7/6': 1, '12/10': 5, '13/13': 8 }, { '4/2': 8, '3/1': 7 }],
    sway: [3.95, 15], breath: [195, 21],
    arcs: { leaf: [.3, .8, .2, -.6, .4, 1.1, -1.2], 'after leaf': [-.6, .6, 1, .15, -.6, .9, .1, 1.25, -.9], cloth: [.5, -.2, .9, -.4, 1.2, -1.1], gust: [-.2, 1.8, .1], float: [.5, -.4, .6, -.7, .35, -.8, -1.4], 'all the leaves': [0, .5, 1, .35, 1.2, .8, 1.5, .2], water: [.2, -.6, -1, -1.4, -2.3] },
    trim: { shakuhachi: 1.4 }, shape: (part, k, beat, along) => part === 'float' || part === 'leaf' ? (k ? -.65 : .25) : 0, quicker: part => part === 'gust' ? .85 : 0,
  });
  // Koto 1 lies higher: the whole leaf above, and its low octave for the evening. Koto 2 has its leaf where the left hand can press, A flat and A side by side, D F G for the bass, and above them A C D G, so that in the big fall the two can take turns note by note
  const ONE = strings('D#3 G3 G#3 C4 D4 D#4 G4 A4 C5 D5 D#5 G5 A5'), TWO = strings('D3 F3 G3 G#3 A3 C4 D4 D#4 G4 A4 C5 D5 G5');

  // ---- the leaf ---- a lift of two notes after the beat and a fall; it lands on the next bar. TURNS and FALLS answer it (five, seven, five notes, as in a poem). low: the same for koto 2, an octave lower, with a bass note where the tune waits.
  // LOW is the leaf of koto 2: a quick touch before it lands, and under its top a C and not a G, which would rub against the A flat of the landing
  const LEAF = 'r .5,D5 .5,G5+n:G4 1,D#5 .5,C5 .5', TURNS = 'r .5,C5 .5,D#5+n:G4 1,D5 .5,C5 .5', FALLS = 'r .5,A4 .5,D5t1+n:G4 1,C5 .5,A4 .5';
  const low = (line, bass) => up(line, -12).replace(/^r \.5/, bass ? `n:${bass}_ .5` : 'r .5'), LOW = bass => low(LEAF, bass).replace('G4+n:G3', 'G4+n:C4').replace('C4 .5', 'C4t2 .5');
  // ---- small leaves ---- three quick notes in a hole of the other tune (small: the middle one is for Easy, too), or four from the second beat on. stir: the top note once more, just before the leaf falls on
  const drop = (a, b, c, at = 1.25) => `r ${at},f:${a}_ .25,n:${b}_ .25,f:${c}_ .25${at < 2.25 ? `,r ${2.25 - at}` : ''}`, small = (...x) => drop(...x).replace(/n:(\S+)_/, '$1-'), four = (a, b, c, d) => `r 1,n:${a}_ .25,f:${b}_ .25,n:${c}_ .25,f:${d}_ .25,r 1`;
  const stir = line => line.replace(/(([A-G]#?\d)\S*) 1,/, '$1 .75,f:$2_ .25,');

  const p = piece({
    id: 'chiru-momiji', title: 'Chiru momiji', scene: 'autumn', both: true, even: true, expressed: true, bar: 3, strings: ONE, second: TWO, taste: [7, 12, 23.9], players: [flute(.7)], sections: [
      // Two taps of a fan from koto 2, two from koto 1; after each pair the other one's leaf trembles
      { name: 'fans', bpm: 82, mark: 'p', lead: '2 1', one: ['r 3|D5+n:G4 1,D5 1,r 1', 'r 2,n:D4° 1|r 3'], two: ['G4+n:G3 1,G4 1,r 1|r 3', 'r 3|r 2,n:G4° 1'], band: ['r 3|r 3'] },
      // Koto 1 lets go, koto 2 catches a bar later and lands on A flat; for one beat it presses it up to A, and koto 1 adds the C: the bright side. Then koto 2 goes first, and koto 1 is a bar behind
      { name: 'leaf', bpm: 82, mark: 'mp', lead: '1 2 2 2 12 12 1', place: [null, '1'],
        one: [bars(LEAF, 'A4w+n:C4 3', 'r 1,C5- 1,n:D#5_ .5,f:C5_ .5', 'G4-+n:D#3 3', TURNS, 'A4+n:D4 .5,C5 1,D5w 1.5', FALLS), bars(rests(3, 3), small('D#5', 'C5', 'G4'), rests(3, 3))],
        two: [bars('G3- 1,D4_ 1,G4_ .5,f:C4_ .5', LOW('F3'), 'G#3^1~@1!+n:F3 3 2.3', low(TURNS), 'A3+n:D3 .5,C4 1,D4w 1.5', low(FALLS, 'F3'), 'G3 3'), bars(rests(6, 3), small('G4', 'D4', 'C4'))],
        band: ['r 3|r 3|r 3|r 3|F4_ 3|=F4_ 2.5,r .5|G4_ 2.5,r .5'] },
      // Koto 2 first. Its second leaf falls past the landing, down to the lowest string; the shakuhachi, until now the slowest leaf, breathes in, and koto 1 carries the leaf up again. The last line half a bar apart, and two taps
      { name: 'after leaf', bpm: 82, mark: 'mf', lead: '2 1 2 2 1 1 12 12 1', place: [null, '1'],
        one: [bars('G4w+n:D4 3', LEAF, 'A4w+n:C4 3', 'r 3', 'r .5,D4 .5,G4 1,C5^2@.5 1', 'D#5+n:C5 1.5,D5t1 .5,C5w 1', 'r 2,A4 .5,D5 .5', 'r .5,C5 .5,A4 .5,G4w 1.5', 'D5+n:G4 1,D5 1,r 1'), bars(small('D5', 'C5', 'A4'), 'r 3', small('G5', 'D#5', 'C5'), 'r 3', 'r 1.5,f:A4_ .5,r 1', rests(4, 3))],
        two: [bars(LOW('G3'), 'G#3w!+n:F3 3', LOW('F3').replace(/C4t2 .5$/, 'D4 .5'), 'C4 .5,A3 .5,G3 .5,D3! 1.5', 'G3- 1,D4- 1,G4- .5,f:D4_ .5', 'G#3- .5,f:C4_ .5,D#4- 1,C4- 1', low(FALLS, 'F3'), 'G3 1,f:D4_ 1,D3- 1', 'G3- 2,n:D4_ .5,f:C4_ .5'), bars('r 3', small('D#4', 'C4', 'G#3'), rests(7, 3))],
        band: ['r .5,D5_ 2.5|-C5_ 3|=C5_ 3|-A4_ 1.5,r .5,D5^_ 1|=D5 3|r 3|r 3|r 3|r 3'] },
      // The second tune, A C D, C A G, A D C: koto 2 low, koto 1 high, koto 2 low; each line ends on a sigh of the left hand. The last line is one note, struck by both in turn, quicker and quicker. After each line the other one's fan, two taps. The F of the shakuhachi is the light: neither tune has it
      { name: 'light', place: ['.85 .85 .1 .2 .85 .85 .2 .4', '.1 .2 .85 .85 .1 .2 .2 .4'], bpm: 82, mark: 'mf', lead: '2 2 1 1 2 2 12 12',
        one: [bars('r 1,D5- .5,C5- .5,A4- 1', 'G4+n:G5 1,G4 1,n:G5_ .25,f:D#5_ .25,n:D5_ .5', 'C5w!+n:C4 2,A4! 1', 'G4^1~@1!+n:D#4 3 2.3', 'r 1,G5- .5,D5- .5,A4- 1', 'G4+n:D#5 1,G4 1,n:A4_ .5,f:C5_ .5', 'D5t1+n:G4 2,D5 1', 'D5 .5,D5 .5,>13-7 1.5,r .5'), bars(rests(3, 3), 'r 2,f:G3_ 1', rests(4, 3))],
        two: [bars('A3w!+n:F3 2,C4 1', 'D4^1~@1!+n:G3 3 2.3', 'F3- 1,D#4- .5,D4- .5,C4- 1', 'C5+n:C4 1,C5 1,n:D#4_ .25,f:D4_ .25,n:C4_ .5', 'A3w!+n:F3 2,D4 1', 'C4^2~@1! 3 2.3', 'G3- 1,D5 1.5,D5 .5', 'r .25,n:D5 .5,f:D5 .25,G4+n:G3 1,G4 1'), bars('r 3', 'r 2,f:D3_ 1', rests(3, 3), 'r 2,f:F3_ 1', rests(2, 3))],
        band: ['F5_ 3|=F5_ 2,r 1|F4_ 3|r 3|F5_ 3|=F5_ 2,r 1|G4_< 3|=G4_ 1,r 2'] },
      // Evening: the leaf low and dark. Whoever does not have it beats cloth with the bare finger, always on the first beat; the other strokes and the strings change, and the quick stroke before a strong one is the way back. No wind
      { name: 'cloth', place: ['1 .95 .3 .45 1 .3', '.3 .45 1 .95 .3 1'], bpm: 82, mark: 'p', lead: '2 2 1 1 2 1',
        one: ['C5p- 1.25,f:C5p- .25,C5p- 1.5|C5p- .75,f:D#5p- .25,D#5p- .75,f:C5p- .25,C5p- 1|n:D#3_ .5,C4 .5,D#4+n:G3 1,D4t1 .5,C4 .5|r .5,G#3 1,C4 .5,D4w 1|C5p- 1.25,f:D5p- .25,D5p- 1,n:C5p_ .5|r .5,G4 .5,C5w 2', bars(rests(5, 3), 'r 2,n:D#4_ .5,f:G4_ .5')],
        two: [bars(LOW('G3'), 'n:F3_ .5,G#3w 2.5', 'G4p- 1.25,f:G4p- .25,G4p- 1.5', 'G4p-+n:D3 .75,f:C5p- .25,C5p- 2', 'n:G3_ .5,D4 .5,G4w 2', 'G#3- 3'), bars(rests(5, 3), 'n:*D#4 3')], band: [rests(6, 3)] },
      // One rising line, thrown to and fro: three notes each, two, one, and a sweep from each. Whoever does not have it strikes the ground note, and on Hard scrapes the wind on the strings beside it
      { name: 'gust', bpm: 82, mark: 'mf', lead: '2/1 12 2/1',
        one: ['G3- .5,~G#3 1 2,A4 .5,G4 .5,C5 .5|D4- .5,~G#3 .5 1,C5 .5,D#5+n:G4 .5,r .5,G5+n:D5 .5|r 1.5,>4-12 1.5', 'r 1.75,f:D#4_ .25,r .25,f:C5_ .25,r .25,f:G4_ .25|r 1.25,f:D#5_ .25,r .25,f:C5_ .25,r 1|r 3'],
        two: ['D4 .5,G4 .5,D#4+n:G3 .5,D3- .5,~G3 1 2|A4 .5,D5 .5,F3- .5,~G3 .5 1,D5+n:G4 1|>1-13 1.5,r 1.5', 'r .25,f:G4_ .25,r .25,f:D4_ .25,r .25,f:A4_ .25,r 1.5|r .25,f:D5_ .25,r .25,f:A4_ .25,r 2|r 3'], band: ['G4^_< 3|=G4_ 3|r 3'] },
      // The wind stops. The highest note stands still in koto 1, koto 2 keeps the beat and climbs up to it; then two octaves down, one note each in turn, and fewer small leaves towards the ground. The leaf trembles again as in the beginning, and both fans tap together
      { name: 'float', bpm: 82, mark: 'f', lead: '12 12 12 12 12 2 12',
        one: ['A5! 3|A5- 3|D#5 1,r 1,C5t2 1|r 1,G4t1 1,r 1|D4t1 1,r 1,G#3 1|r 1,n:D4° 1,n:G4° 1|D5+n:G4 1,D5 1,n:D5_ .5,n:C5_ .5', 'n:*A5 3|n:*A5 2,r 1|r .25,f:C5_ .25,n:A4_ .25,f:G4_ .25,r 1.25,f:A4_ .25,n:G4_ .25,f:D#4_ .25|r 1.25,f:D#4_ .25,n:D4_ .25,f:C4_ .25,r 1|r .5,n:C4_ .5,r 2|r 3|r 3'],
        two: ['F3/C4/D4/A4! 1,C4- .5,f:A3_ .5,D4- .5,f:C4_ .5|A4- .5,f:D4_ .5,D5- .5,f:A4_ .5,G5 1|r 1,D5 1,r 1|A4t1 1,r 1,D#4t2 1|r 1,C4t2 1,r 1|G3 1,D3- 1,D4- 1|G4+n:G3 1,G4 1,r 1', 'r 3|r 3|r 1.25,f:A4_ .25,n:G4_ .25,f:D#4_ .25,r 1|r .25,f:G4_ .25,n:D#4_ .25,f:D4_ .25,r 1.25,f:D4_ .25,n:C4_ .25,f:A3_ .25|r 1.5,n:A3_ .5,r 1|r 3|r 3'],
        band: ['r 3|r 3|r 1,G5_ 2|/F5_ 3|/D5_> 1.5,r 1.5|r 3|r 3'] },
      // Both tunes at once, each heard alone before. Koto 1 has the light above and koto 2 the leaf below. With A and C koto 1 climbs into the D of the leaf, and the kotos change places: now the leaf is above. Where both hold a note, small leaves run from one koto into the other
      { name: 'all the leaves', bpm: 82, mark: 'mf', lead: '12 12 12 12 12 12 12 12', place: [null, '1 1 1 1 0'],
        one: [bars('A4w!+n:D4 1.5,A4- .5,C5 1', 'D5^1~@1! 3 2.3', 'C5w!+n:D#3 1.5,C5- .5,A4 1', 'D4- .5,G4! 1,A4- .5,C5- 1', stir(LEAF), 'A4w! 3', stir(FALLS), 'G4w!+n:D4 3'), bars('r 3', drop('G5', 'D#5', 'D5', 2.25), rests(3, 3), four('G5', 'D#5', 'C5', 'G4'), rests(2, 3))],
        two: [bars(stir(LOW('D3')), 'A3w+n:F3 3', stir(low(TURNS)), 'A3+n:D3 .5,C4 1,D4w 1.5', 'A3w!+n:D3 1.5,A3- .5,C4 1', 'D4^1~@1!+n:F3 3 2.3', 'C4w!+n:D3 1.5,C4- .5,A3 1', 'G3! 1,G4- 1,G4- 1'), bars('r 3', four('G4', 'D#4', 'C4', 'G3'), rests(3, 3), drop('A4', 'G4', 'D4', 2.25), rests(2, 3))],
        band: ['F5_ 3|=F5_ 2.5,r .5|G5_ 3|=G5_ 2.5,r .5|A5_ 3|=A5_ 3|=A5_ 2.5,r .5|r 3'] },
      // The leaf once more, both together. Koto 1 lands on A and lets it sink to the dark side for a moment; then it swings down, two notes from koto 2, two from koto 1, and koto 2 lands on A flat and presses it up to A. The highest A answers, and the leaf swings down once more, now without a dark note, and both land on G
      { name: 'water', bpm: 82, mark: 'mf', lead: '12 12 2 12 12', place: [null, '1 1 1 1 0'],
        one: [bars(LEAF, 'A4v1+n:D4 2,D4 .5,C4 .5', 'r 2,C5- 1', 'A5 2,C5 .5,A4 .5', 'G3/D4/G4! 3')], two: [bars(low(LEAF, 'G3'), 'n:F3_ 1,G4 .5,D#4 1.5', 'A3 1,G#3^1@1!+n:F3 2 2.9', 'r 1,G5 .5,D5 .5,r 1', 'G3!+n:D3 3')], band: ['G4_ 2.5,r .5|F4_ 2.5,r .5|r 3|r 3|G4w_> 3'] },
    ],
  });
  // Three things the notation has no sign for. Tremolos and scrapes lie under the tune. The A flat on which koto 2 lands is its weakest string, so it is plucked harder. And the shakuhachi does not know the marks of the kotos: it is told how strongly to blow, so that it stays about ten decibels behind them everywhere (its low tones need more breath than the high ones, and where few play it blows less)
  for (const n of [...p.notes, ...p.second.notes]) if (n.tech === 'tremolo') n.v = n.s > 10 ? .3 : .22; else if (n.tech === 'rub') n.v = .5;
  for (const n of p.second.notes) if (n.s === 3 && n.g > .7) n.v = 1;
  const THIN = { light: .7, float: .67, water: .85 }; for (const n of p.band[0].notes) n.v = Math.max(.28, .58 - .055 * (n.p - 65)) * (n.swell < 1 ? .8 : 1) * (THIN[p.starts.findLast(s => s.t <= n.t + .01).name] ?? 1);
  return bend(p, { fans: [[0, 68], [6, 71]], leaf: [[0, 71], [9, 74], [21, 75]], 'after leaf': [[0, 75], [27, 77]], light: [[0, 77], [24, 75]], cloth: [[0, 73], [12, 72], [18, 76]], gust: [[0, 77], [9, 82]], float: [[0, 80], [6, 78], [15, 73], [21, 74]], 'all the leaves': [[0, 75], [15, 77], [24, 69]], water: [[0, 67], [6, 60], [12, 52], [15, 50]] },
    [['leaf', 0], ['cloth', 12], ['gust', 0], ['float', 0], ['float', 6, 'mf'], ['float', 15, 'mp'], ['float', 18, 'p'], ['all the leaves', 0], ['all the leaves', 12, 'f'], ['all the leaves', 18, 'f'], ['water', 3], ['water', 7, 'mp'], ['water', 12, 'mf']]);
}

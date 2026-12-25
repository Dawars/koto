// Amadare, drops from the eaves. Drops fall in threes over a beat in fours, and calm tunes walk between them.
// The count of the drops is a game for two: one drop left, one drop right, and it is only whole when both play.
export const hook = ['drops', 0, 8];
export const about = {
  title: 'Amadare 雨だれ, drops from the eaves', by: 'Our own piece for two kotos and shakuhachi, written on 25 December 2026',
  about: 'Rain at a pond in June, and a hundred people under the eaves who count the drops: hi-to-tsu, fu-ta-tsu, mit-tsu, yot-tsu, a-ma-da-re. The drops fall in threes over a beat in fours, one from the left koto, one from the right, and calm tunes walk between them. In the rain there is no half step. When the clouds open an F becomes an E, and everything stands higher.',
  parts: {
    eaves: ['The eaves', 'Three single drops, left, right, left, each with its ring on the pond. Then the count for the first time, and it takes both kotos: one drop here, one drop there.'],
    drops: ['One, two, three, four', 'Koto 1 has the whole count, and koto 2 adds the third syllable. Then koto 2 has a calm tune, and the rain falls only into its gaps. They change places: koto 2 counts from another string, and koto 1 answers the tune.'],
    between: ['Between the drops', 'A song in long notes goes line by line from koto to koto. Whoever does not sing counts the drops. The last line reaches the high D, and the umbrellas go up.'],
    downpour: ['The downpour', 'Heads down. The count is heard from under the umbrella. The tune runs, first in koto 1, then in koto 2, and the drops fall closer and closer. Koto 1 knocks at the clouds, koto 2 is the wind. The count once more, twice as fast, then it breaks up.'],
    'one drop': ['One drop', 'Left, right, left, right, slowly. Only one is left, on F, and nobody breathes.'],
    sun: ['The sun', 'The E. The tune one string higher, in both kotos, in two voices. Koto 2 sweeps up to the high G, and koto 1 catches it. The umbrellas are closed.'],
    'last drops': ['The last drops', 'The count and the song at the same time, and halfway through the kotos change places. Then very slowly a, ma, da, one here, one there, and re is a chord of everybody. While it rings three single drops fall, left, right, left.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, flute, bars, rests }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '3/1': 7, '4/2': 8, '10/8': 13, '11/9': 3, '9/7': 12 }, { '5/3': 9, '6/4': 10, '10/8': 2 }],
    sway: [4.4, 13], breath: [210, 18],
    arcs: { eaves: [-1, .3, .8, -1.3], drops: [.4, -.4, 1, -.8, .7, -.2, 1.25, -.6], between: [.4, .7, -.2, -.8, .4, 1.8, .6, -1.2], downpour: [0, .2, .6, .85, 1.2, 1.6, 1.9, -.5], 'one drop': [1.1, -.5], sun: [-.2, .3, 1, 1.4, .6, .1, 1.25, -.8], 'last drops': [.35, -.3, .15, -.6, -1, -1.7, -2.4] },
    under: { 'between 1': -.9, 'between 2': -.9, 'between 6': -2.3, 'one drop 1': -2.6, 'one drop 2': -.8, 'last drops 4': -1 }, solo: { 'between 6': 2 }, balance: { shakuhachi: { 'one drop 1': -1, 'last drops 3': -1.8, 'last drops 4': -2.2 } },
    tone(n, at) { if (at === 'one drop 1') n.v *= .85; if (at === 'last drops 3') n.swell = .75; },      // the last single drops hang in the air
  });
  // Both kotos have the same notes in the middle, so that they can share a figure, and both have F and E. As long as it rains nobody touches an E; koto 1 also leaves its three highest strings alone, so the high D is a ceiling.
  const ONE = strings('G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 E5 G5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 E4 F4 G4 A4 C5 D5 E5');
  // A row of notes in half beats (or quarters), a dot is a hole; how: a sign for all of them
  const on = (text, how = '', unit = .5) => text.split('|').map(b => b.trim().split(/\s+/).map(x => x === '.' ? `r ${unit}` : `${x}${how} ${unit}`).join(',')).join('|');

  // ---- the count ----
  // Two drops and a hole, four times, then four in a row (hi-to-tsu, fu-ta-tsu, mit-tsu, yot-tsu, a-ma-da-re: 3 3 3 3 4). Three pairs step down, the fourth jumps back up. Shared, one koto has HI, the first drop of each pair, and the other TO, the second
  const HI = 'D5 . . C5 . . A4 . | . D5 . . C5 . G4 .', TO = '. A4 . . G4 . . F4 | . . G4 . . A4 . F4';
  // Whole, in one koto and under a song: from D, from C, from A and, low, from C again. With the bare finger, which is rounder than the pick of the song, and the second drop of each pair a little softer. Easy has the first ones
  const under = text => on(text.split(' ').map(x => /[A-G]/.test(x) ? x + (x.startsWith('n:') ? 'p_' : 'p-') : x).join(' '));
  const FROM_D = under('D5 n:A4 . C5 n:G4 . A4 n:F4 | . D5 n:G4 . C5 n:A4 G4 n:F4'), FROM_C = under('C5 n:G4 . A4 n:F4 . G4 n:D4 | . C5 n:F4 . A4 n:G4 F4 n:D4'), FROM_A = under('A4 n:F4 . G4 n:D4 . F4 n:C4 | . A4 n:D4 . G4 n:F4 D4 n:C4'), LOW = on('C4p n:G3p . A3p n:F3p . G3p n:D3p | . C4p n:F3p . A3p n:G3p F3p .');

  const p = piece({
    id: 'amadare', title: 'Amadare', scene: 'rain', both: true, even: true, expressed: true, strings: ONE, second: TWO, taste: [1, 0, 8], players: [flute(.68)],
    sections: [
      // Three single drops, left, right, left; the other koto has the ring, the same string a moment later as a harmonic. Then the count, drop by drop from koto to koto
      { name: 'eaves', bpm: 96, mark: 'mp', lead: '1/2 1 12 12', place: ['0', '1'], one: bars('D5 3.5,r .5', 'r .5,n:C5°_ 1.5,A4w 2', on(HI)),
        two: [bars('r 1,n:D5°_ 2.5,C5 .5', 'r 3,n:A4°_ 1', on(TO)), 'r 4|r 4|n:D3_ 4|n:G3_ 4'], band: ['r 4|r 4|A4_^< 4|=A4_> 3,r 1'] },
      // Whoever does not count drops the third syllable, tsu, into the holes, low, and these make a line that walks down. The first tune takes the fall of a fifth out of the count, goes two steps up again, early for the next bar, and two notes down. Under it the rain falls only into its gaps
      { name: 'drops', bpm: 96, mark: 'mf', lead: '1 1 2 2 2 2 1 1',
        one: bars(on('D5t3 n:A4 . C5t2 n:G4 . A4t3 n:F4 | . D5t3 n:G4 . C5t2 n:A4 G4 n:F4'), on('. C4- n:A3- . D4- f:C4- . . | F4- n:D4- C4- . D4- . A3- f:G3-'), on('G3 . C4+f:G3 . . A3 . . | G3 . . C4+f:G3 . . . .'), 'C5+f:C4 1.5,F4t2 1.5,n:G4 .5,A4+f:A3 .5|r 1.5,G4t2!+f:G3 1,D4w! 1.5'),
        two: [bars(on('n:D3 . D4 . . C4 . . | A3 . . G3 . . . .'), 'D5+f:D4 1.5,G4t2+f:G3 1.5,n:A4 .5,C5 .5|r 1.5,A4t3+f:A3 1,G4w+f:G3 1.5', on('C5 n:G4 . A4t3 n:F4 . G4t2 n:D4 | . C5 n:F4 . A4t3 n:G4 F4 n:D4'), on('. C4- n:A3- . C4- f:G3- . . | F4- n:C4- A3- . C4- . G3- .')), bars(rests(2, 4), 'r 4|n:A3_ 4', rests(2, 4), 'n:F3_ 4|f:D3_ 4')],
        band: ['r 4|r 2,A4_^ 2|=A4_ 2,-G4_ 2|r 4|r 2,C5_^ 2|=C5_ 2,-A4_ 1.5,r .5|r 1,D5_^< 3|=D5_> 2,-A4_ 1.5,r .5'] },
      // The second tune climbs where the first falls, two fifths up, in halves and whole notes: it holds the four while the count has the threes. Koto 2 sings from below the drops, koto 1 answers from above them. Each line ends on a long note, and each long note is helped in another way: pushed up and let go, swayed, rolled, and at the end the high D with the slide of the umbrellas
      { name: 'between', place: ['.85 .8 .25 .15 .85 .8 .25 0', '.25 .15 .85 .8 .25 .15 .85 .8'], bpm: 96, mark: 'mp', lead: '2 2 1 1 2 2 1 1',
        one: bars(FROM_D, 'D4!+f:A3 2,F4^2~@.5! 2|C5w!+n:F4 2,C4! 2', FROM_C, 'F4t2!+f:A3 3,G4t2!+f:D4 1|D5w!+n:A4 3,>6-10 1'),
        two: [bars('F3! 2,C4t2!+f:G3 2|G4^2~@.5!+n:D4 2,G3! 2', FROM_A, 'G3! 2,D4t3!+f:A3 2|A4! 4', LOW), bars(rests(2, 4), 'n:D4_ 4|n:A3_ 4', 'r 4|n:*A3 3.5,r .5', rests(2, 4))],
        band: ['r 2,C5_^ 2|=C5_ 2.5,-D5_ 1,r .5|r 2,A4_^< 2|=A4_ 2,-G4_ 1.5,r .5|r 2,D5_^ 2|=D5_ 1,-C5_< 3|=C5_> 2,r 2|r 1,A4_^ 3'] },
      // Under the umbrella the count lies an octave lower, plucked with the bare finger, and quick drops fall into its holes. Then the first tune runs, twice as fast and in the rhythm of the count, a bar in koto 1 and a bar in koto 2, and the other koto walks down the strings in the holes. Then drop by drop in turn, as close as it gets: koto 1 has the half beats, koto 2 the quarters between them.
      // Three knocks on the high D, and the fourth pushes against it; koto 2 has the wind, gusts of three lengths, each from a beat. The count twice as fast, and koto 2 has the first drops now. It breaks up: half of the count at its old speed, and the high D is pushed up to the E that is coming
      { name: 'downpour', bpm: 96, mark: 'mp', lead: '12 12 1 2 12 12 12 12', place: ['0 0 0 .6 -1 0', null],
        one: [bars(on('D4 . . C4 . . A3 . | . D4 . . C4 . G3 .', 'p'), on('D5 f:A4 . G4 f:D5 . A4 f:D5 . C5 f:D5 . D5 f:C5 n:A4 f:G4', '', .25), on('. . D4 . . C4 . . A3 . . G3 . . n:C4 .', '-', .25), on('D5 . n:D4 . D5 . n:A4 . A3 . n:D5 . D5 . n:A4 .', '', .25), on('D5 f:A4 . D5 f:A4 . D5 f:G4 .', '', .25) + ',D5^1~@.5 1.75', on('. A4 . . G4 . . F4 . . G4 . . A4 . f:F4', '', .25), 'D5^2~@.5 1.5,C5 1.5,A4 1'),
          bars('r 1,n:D5_ .25,f:A4_ .25,r 2.5', 'n:D5_ .25,f:G4_ .25,r 3.5', rests(3, 4), 'r 2.5,f:G4_ .25,r .5,f:C5_ .25,f:A4_ .25,f:C5_ .25', rests(2, 4))],
        two: [bars(on('. A3 . . G3 . . F3 | . . G3 . . A3 . F3', 'p'), on('. . F4 . . C4 . . A3 . . G3 . . n:F3 .', '-', .25), on('C5 f:A4 . F4 f:C5 . G4 f:C5 . A4 f:C5 . C5 f:A4 n:G4 f:F4', '', .25), on('. n:A4 . G4 . n:C4 . D5 . n:C5 . G3 . n:C5 . f:C5', '', .25), 'D4 2,F4 1,A4 1', on('D5+f:D4 . . C5+f:C4 . . A4+f:A3 . . D5+f:D4 . . C5+f:C4 . n:G4 .', '', .25), 'r .5,A4t3 1.5,G4t2 1.5,F4 .5'),
          bars('n:D3_ 2.5,n:C5_ .25,f:G4_ .25,r 1', 'f:G3_ 1.5,n:D5_ .25,f:A4_ .25,r 2', rests(3, 4), 'n:*A3 1.5,r .5,n:*C4 .75,r .25,n:*F4 1', 'r 2,f:G3_ 2', 'n:G3_ 4')],
        band: ['r 4|r 4|A4_< 4|-C5_< 4|-D5_ 1,-A5_< 3|=A5_> 1.5,r 2.5|r 4|r 4'] },
      // The last four drops of the count, half as fast as at the beginning, in turn, each with its ring from the other koto. The F sinks for a moment to the E that is coming; its ring is a high F, and the next thing is the sun
      { name: 'one drop', bpm: 96, mark: 'p', lead: '12 2', place: ['1', '1'], one: ['C5 1,r .5,n:A4°_ .5,G4 1,r .5,n:F4°_ .5|r 3,n:F4°_ 1'], two: ['r .5,n:C5°_ .5,A4t3 1,r .5,n:G4°_ .5,F4 1|r 1,F4v1 3', 'n:F3_ 4|r 4'], band: ['C5_ 4|=C5_> 3,r 1'] },
      // The first tune one string higher; only the leap to the high G is new. Koto 2 has a second voice, mostly a fourth lower, then the tune alone, and koto 1 lets the last drops fall into its gaps. Then both in octaves; koto 2 throws the line up, and koto 1 catches it on the high G and rolls it. At the end the bass climbs while the tune comes down, and a slide closes the umbrellas
      { name: 'sun', place: ['.6>.3 .25 .8 .8 .25 .2 .1 0', '.6>.3 .25 .25 0 .25 .2 .1 0'], bpm: 96, mark: 'mf', lead: '12 12 2 2 12 12 12 12',
        one: [bars('E5!+n:E4 1.5,A4t3+f:A3 1.5,n:C5 .5,D5 .5|r 1.5,C5t2+f:C4 1,A4w 1.5', on('. D4- n:C4- . E4- f:D4- . . | E5- n:D5- C5- . E4- . D4- f:C4-'), 'E5!+n:C5 1.5,A4t3 1.5,n:C5 .5,D5 .5|r 1.5,G5! 2.5', 'D5t2+f:D4 1,C5v1 1,A4+f:A3 1,G4t2 1|C5w+n:G4 4'), bars(rests(5, 4), 'r 1.5,n:*G4 2.5', rests(2, 4))],
        two: [bars('G3/C4/G4! 1.5,E4t3+f:A3 1.5,n:G4 .5,A4 .5|r 1.5,G4t2+f:C4 1,E4w 1.5', 'D5 1.5,G4t2 1.5,n:A4 .5,C5 .5|r 1.5,A4t3+f:A3 1,G4^2~@.5+f:G3 1.5', 'E4! 1.5,A3 .5,f:G3_ 1,C4 .5,n:D4 .5|>9-13 1,r 1,C4- 1,A3- 1', 'D3+n:A3 1,F3+f:C4 1,A3+f:E4 1,G3+n:D4 1|C4t2+f:G3 1,G4- 1,E4- 1,>13-9 1'), bars('r 2,f:C4_ 2|n:A3_ 2,f:A3_ 2', 'n:G4_ 4|n:C4_ 4', rests(4, 4))],
        band: ['r 2,C5_^< 2|=C5_> 1.5,r 2.5|r 1.5,D5_^ 2.5|-E5_ 3,r 1|r 1,C5_^< 3|=C5_ 1.5,-E5_ 2.5|r 4|E5_> 3,r 1'] },
      // The count and the song at the same time, both a fifth higher than in the rain; then the kotos change places, and koto 1's A is the first drop of the count and the first note of the song. Then a, ma, da, one here, one there, and re is a chord of everybody. The shakuhachi lets go early. Three single drops are left, in threes, and as at the beginning left, right, left: two rings and a bare finger
      { name: 'last drops', bpm: 96, mark: 'mf', lead: '12 12 12 12 12 12 12', place: ['0 0 0 0 .5 .8 1', '0 0 0 0 .5 .8 1'],
        one: bars(on('A5-+f:A4 n:E5- . G5 n:D5- . E5- n:C5- | . A5-+f:A4 n:D5- . G5 n:E5- D5- n:C5-'), 'A4w!+n:A3 3,C5t2!+f:G4 1|G4^2~@.5!+n:D4 2,G3! 2', 'G4t2 2,D4w+f:A3 2', 'G3/C4/E4/G4/C5! 3,n:C5°_ 1', 'r 2,E5p 2'),
        two: bars('C4! 2,G4t2!+f:D4 2|D5!+f:G4 2,D4w!+f:G3 2', under('. n:E4 . G4 n:D4 . E4 n:C4 | . A4 n:D4 . G4 n:E4 D4 n:C4'), 'r 1,E4t3 2,G3 1', 'C4!+n:G3 4', 'r .5,n:G4°_ 3.5'),
        band: ['r 1.5,C5_^ 2.5|=C5_ 1,-D5_ 3|r 1,E5_^ 3|=E5_ 2,-D5_ 1.5,r .5|r 4|G4_> 3,r 1|r 4'] },
    ],
  });
  // Loudness where the signs do not say enough: a roll and a slide are louder than a pluck and would cover the tune, and the count under a song stays under it
  const last = p.starts.at(-1).t - .02, song = p.starts.find(s => s.name === 'between').t - .02, pour = p.starts.find(s => s.name === 'downpour').t - .02;
  for (const n of [...p.notes, ...p.second.notes]) { if (n.tech === 'tremolo') n.v = n.t < pour ? .42 : .36; if (n.tech === 'slide') n.v = .34; if (n.bare && n.g < .4 && (n.t > last || n.t > song && n.t < pour)) n.v = (n.low ? .26 : .3) * (n.t > last ? 1.4 : 1); }
  return bend(p, { eaves: [[0, 80], [16, 86]], drops: [[0, 86], [32, 88]], between: [[0, 88], [24, 90], [32, 90]], downpour: [[0, 90], [16, 96], [26, 96], [32, 86]], 'one drop': [[0, 85], [8, 76]], sun: [[0, 76], [12, 84], [24, 88], [32, 85]], 'last drops': [[0, 85], [8, 78], [16, 66], [20, 58], [28, 54]] },
    [['eaves', 8], ['drops', 4], ['drops', 12, 'f'], ['drops', 16], ['drops', 25, 'mp'], ['between', 0, 'p'], ['between', 18, 'mf'], ['between', 25], ['between', 30, 'p'], ['downpour', 6], ['downpour', 16, 'mf'], ['downpour', 22, 'f'], ['downpour', 27], ['one drop', 4], ['sun', 0, 'mp'], ['sun', 4, 'f'], ['sun', 8, 'mf'], ['sun', 18, 'f'], ['sun', 27], ['last drops', 8], ['last drops', 16, 'mp'], ['last drops', 18], ['last drops', 20, 'mf'], ['last drops', 22], ['last drops', 26, 'mp']]);
}

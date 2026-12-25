// Zwiefacher, for the Oktoberfest. Task: a dance that changes between three and two, and still everybody can dance to it.
// The figure: one string up, one back, and a leap over four strings. It lands on F sharp, one too low! Clap, clap. One string up and the same leap, for this bar has no time to step back: G, there! Clap. The holes belong to the listeners.
// It comes three times, each time from the next string. The third time the last leap is missing, and the tune takes the stairs. It would be the last string of the koto, B, and it comes with the third toast.
export const hook = ['dance', 0, 9];
export const about = {
  title: 'Zwiefacher, a Bavarian dance in two and three', by: 'Our own piece for two kotos, shakuhachi, shamisen and bass koto, written on 25 December 2026',
  about: 'The Oktoberfest in Munich, played by a koto band. The dance changes between bars of three and bars of two, and visitors always clap in the wrong place. The tune helps them: one string up, one back, and a leap, which lands one too low. In the shorter bar there is no time to step back, and the same leap is right.',
  parts: {
    barrel: ['The first barrel', 'Four blows of the hammer, long, long, short, short, and the crowd counts them. That is already the rhythm of the dance. Foam.'],
    dance: ['The dance', 'The figure three times, each time from the next string, with a hole for two claps and a hole for one. The third time the last leap is missing. One visitor claps all the same.'],
    song: ['Arm in arm', 'A second tune. It moves exactly where the listeners clapped before. At its end the bass koto has something to say.'],
    again: ['The bass has the tune', 'Bass koto and koto 2 dance, koto 1 plays the off-beats and claps. Then it grows quiet: two of them have climbed into the Ferris wheel.'],
    wheel: ['On the Ferris wheel', 'The dance slowly, all its bars in three. At the top it stands still. The leap that is missing is only a far harmonic, and a yodel comes back from the mountains.'],
    mugs: ['All mugs up', 'Three times everybody on one chord, each a little higher and longer. The third is the leap that was missing.'],
    everybody: ['The last dance', 'Both tunes at once: the dance in koto 1, the song in shakuhachi and koto 2. Now everybody claps in the right place.'],
    home: ['Once more', 'The figure, the stairs, broader and broader, and the four blows of the beginning as chords. The last two are short.'],
    ring: ['Far away', 'Three mugs touch.'],
  },
};
export default function ({ piece, bend, strings, flute, sangen, bass, bars }) {
  const ONE = strings('D4 E4 F#4 G4 A4 B4 C5 D5 E5 F#5 G5 A5 B5'), TWO = strings('D3 E3 F#3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4'), DEEP = strings('C2 D2 E2 F#2 G2 A2 B2 C3 D3 E3 F#3 G3 A3 B3 C4 D4 E4');      // seven notes, G major: neighbours have to be neighbours, or the same leap would not land a step higher
  // ---- koto 1: the dance. After each leap an upbeat, on Every note; under the steps thirds, from Normal on ----
  const D1 = 'B4 1,C5 1,B4 1,F#5t1+n:D5+f:A4 2.5,f:D5 .5,B4 1,C5 1,G5+n:D5+f:B4 1.5,f:E5 .5', D2 = 'C5t2+n:A4 1,D5+n:B4 1,C5+n:A4 1,G5+n:D5+f:B4 2.5,f:E5 .5,C5+n:A4 1,D5+n:B4 1,A5+n:F#5+f:D5 1.5,f:F#5 .5', D3 = 'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,A5+n:F#5+f:D5 2.5,f:F#5 .5,D5+n:B4 1,E5+n:C5 1,r 2';
  const STAIRS = 'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,E5t2+n:C5 1,F#5+n:D5 1,E5+n:C5 1,F#5t1+n:D5 1,A5+n:C5 1,G5+n:D5+f:B4 2';      // so la so, la ti la, ti re, do: on the first beats D E F sharp G, as the blows of the hammer
  // the last dance: every step struck twice on Every note, down and up, and the leap that was missing
  const twice = s => s.replace(/([A-G]#?\d)(t\d)?\+n:([A-G]#?\d) 1(?=,|$)/g, '$1$2+n:$3 .5,f:$1- .5'), L1 = 'B4t1+n:G4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+n:D5+f:A4 2.5,f:D5 .5,B4+n:G4 1,C5+n:A4 1,G5+n:E5+f:C5 1.5,f:E5 .5', L3 = 'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,A5+n:E5+f:C5 2.5,f:E5 .5,D5+n:A4 1,E5+n:C5 1,B5+n:G5+f:E5 2';
  // ---- koto 1: the song. A long note, a dip of a fourth and up again. Under it, on Every note, the steps of the dance ----
  const SONG = bars('G5+n:B4 4,D5+n:F#4 1,F#5t1+n:A4 1,G5+n:B4 3,E5+n:G4 1', 'E5w+n:C5 4,B4+n:G4 1,D5+n:B4 1,E5w+n:C5 3,D5+n:A4 1', 'D5w+n:B4 4,A4+n:E4 1,E5+n:C5 1,A5+n:F#5 4', 'G5+n:B4 4,D5+n:G4 1,E5t2+n:C5 1,D5w+n:F#4 2,G4+n:D4 2');
  const UNDER = 'r 1,f:C5_ 1,f:B4_ 1,r 4,f:C5_ 1,r 2|r 1,f:D5_ 1,f:C5_ 1,r 4,f:D5_ 1,r 2|r 1,f:C5_ 1,f:B4_ 1,r 4,f:E5_ 1,f:B4_ 1,f:G4_ 1|r 1,f:C5_ 1,f:B4_ 1,r 7';
  const run = q => q.split(' ').map((x, i) => `${x}${i ? '_' : ''} .5`).join(','), beats = (...list) => list.join(',');      // run: half beats, the first one plain
  // ---- koto 2 in the dance: low note, chord, chord; the holes a little stronger than the rest, and quite empty where the leap is missing ----
  const DANCE_TWO = bars('G3! 1,C4_+E4_ 1,B3_+D4_ 1,A3! 1,D4+F#4 1,D4+F#4 1,D3! 1,A3_+C4_ 1,G3! 1,B3+D4 1', 'C4! 1,D4_+G4_ 1,C4_+E4_ 1,G3! 1,B3+D4 1,B3+D4 1,A3! 1,D4_+G4_ 1,D4! 1,F#4+A4 1', 'B3! 1,C4_+E4_ 1,D4_+G4_ 1,A3! 1,D4+F#4 1,D4+F#4 1,D3! 1,A3_+C4_ 1,G3! 1,r 1', 'B3! 1,C4_+E4_ 1,D4_+G4_ 1,C4! 1,A3_+D4_ 1,C4_+E4_ 1,D3! 1,A3_+C4_ 1,G3! 1,B3+D4 1');
  const SONG_TWO = bars(beats(run('G3 B3 E4 C4 D4 B3'), run('A3 D4 F#4 A4 D4 F#4'), run('B3 D4 G4 D4'), run('C4 E4 G4 E4')), beats(run('A3 C4 G4 E4 C4 E4'), run('B3 D4 G4 D4 B3 D4'), run('C4 E4 G4 E4'), run('D4 F#4 A4 F#4')), beats(run('B3 D4 E4 D4 F#4 D4'), run('C4 E4 A4 C4 E4 A4'), run('D4 F#4 A4 F#4'), run('E4 G4 B3 G4')), beats(run('G3 B3 E4 C4 D4 B3'), run('C4 E4 G4 C4 E4 G4'), run('D4 A3 C4 A3'), 'G3 1,r 1'));
  const LAST_TWO = bars('B3+G4! 1,C4_+E4_ 1,B3_+D4_ 1,A3 1,D4! 1,F#4! 1,B3+G4! 1,C4_+E4_ 1,C4 1,E4! 1', 'C4+E4! 1,D4_+G4_ 1,C4_+E4_ 1,B3 1,B3! 1,D4! 1,C4+E4! 1,D4_+G4_ 1,A3 1,D4! 1', 'B3+D4! 1,C4_+E4_ 1,D4_+F#4_ 1,C4 1,A3! 1,E4! 1,D4+A4! 1,E4_+A4_ 1,E4+B4! 1,G3+B3 1', 'D4+G4! 1,C4_+E4_ 1,B3_+D4_ 1,C4 1,D4! 1,E4! 1,A3+D4! 1,A3_+C4_ 1,G3! 1,B3+D4 1');      // the song an octave lower, and the chords between
  // ---- the Ferris wheel: up over the strings and down again ----
  const WHEEL_TWO = bars(run('G3 C4 E4 G4 D4 B3'), run('A3 D4 F#4 A4 F#4 D4'), run('B3 D4 G4 B4 E4 D4'), run('C4 E4 G4 B4 G4 E4'), run('A3 E4 G4 A4 E4 C4'), run('B3 D4 G4 B4 G4 D4'), run('C4 E4 A4 B4 G4 E4'), run('D4 F#4 A4 B4 A4 F#4'), run('D4 F#4 A4 B4 A4 F#4'), 'G3 1,D4_ 2', 'r 3', run('G3 D4 G4 B4 G4 D4'), run('A3 D4 F#4 A4 F#4 D4'), run('B3 D4 G4 B4 G4 D4'), run('C4 E4 G4 B4 G4 E4'), run('A3 E4 G4 A4 E4 C4'));
  return bend(piece({
    id: 'zwiefacher', title: 'Zwiefacher', scene: 'wiesn', even: true, expressed: true, strings: ONE, second: TWO, bar: 10, taste: [1, 0, 19.4],
    players: [flute(.52, { lowest: 64 }), sangen(.95, strings('D3 G3 D4')), bass(.18, DEEP)],
    sections: [
      // Four blows: a stopped stroke of the bass koto and a rolled chord. The crowd counts, one, two, three, four
      { name: 'barrel', bpm: 166, mark: 'f', one: 'D4 3,E4 3,F#4 2,G4 2|>1-13 3,r 6.5,f:D5 .5', two: 'D3/A3/D4! 3,E3/B3/E4! 3,F#3/D4/F#4! 2,G3/D4/G4! 2|r 3,A3! 1,C4+E4 1,C4+E4 1,D3! 1,A3+F#4 1,F#3! 1,A3+D4 1',
        band: ["r 1,D5'. 1,r 2,E5'. 1,r 2,F#5'. 1,r 1,G5'. 1|D5< 3,r 7", 'D3x! 1,r 2,E3x! 1,r 2,F#3x! 1,r 1,G3x! 1,r 1|r 4,G3h 1,G3h 1,r 1,D4h 1,r 1,D4h 1', 'D2x! .5,r 2.5,E2x! .5,r 2.5,F#2x! .5,r 1.5,G2x! .5,r 1.5|r 3,A2x! 1,r 2,D3x! 1,r 1,F#2x! 1,r 1'] },
      { name: 'dance', bpm: 166, mark: 'mf', one: bars(D1, D2, D3, STAIRS), two: DANCE_TWO,
        band: ['r 10|r 8,A5 .5,-D5 .5,-A5 .5,-D5 .5|r 10|D5 3,-E5 3,-F#5 2,-G5 1,-D5 .5,-G5 .5',
          'r 1,G3h_ 1,G3h_ 1,r 1,D3+D4x! 1,D3+D4x! 1,r 1,A3h_ 1,r 1,G3+D4x! 1|r 1,G3h_ 1,A3h_ 1,r 1,G3+D4x! 1,G3+D4x! 1,r 1,G3h_ 1,r 1,D3+D4x! 1|r 1,G3h_ 1,G3h_ 1,r 1,D3+D4x! 1,D3+D4x! 1,r 1,A3h_ 1,r 1,D4x 1|r 1,G3h_ 1,G3h_ 1,r 1,D4h_ 1,G3h_ 1,r 1,A3h_ 1,r 1,G3+D4x! 1',
          'G2x 1,r 2,A2x 1,r 2,D2x 1,r 1,G2x 1,r 1|C3x 1,r 2,G2x 1,r 2,A2x 1,r 1,D3x 1,r 1|B2x_ 1,r 2,A2x 1,r 2,D2x 1,r 1,G2x 1,r 1|B2x_ 1,r 2,C3x 1,r 2,D3x 1,r 1,G2x 1,r 1'] },
      { name: 'song', bpm: 166, mark: 'mf', one: [SONG, UNDER], two: SONG_TWO,      // the shakuhachi sings along; in the last beat the tuba player has a run
        band: ['r 10|E5 4,-B4 1,-D5 1,-E5w 3,-D5 .7,r .3|D5w 4,-A4 1,-E5 1,-A5w< 3.6,r .4|G5w 4,-D5 1,-E5 1,-D5 2,-G4 1.5,r .5',
          'G3 1,G3h 1,G3h 1,D3 1,D4h 1,D4h 1,G3 1,G3h 1,G3 1,G3h 1|A3 1,G3h 1,G3h 1,G3 1,G3h 1,G3h 1,G3 1,G3h 1,D3 1,D4h 1|D3 1,G3h 1,D4h 1,G3 1,A3h 1,A3h 1,D3 1,A3h 1,G3 1,G3h 1|G3 1,G3h 1,G3h 1,G3 1,G3h 1,G3h 1,D3 1,A3h 1,G3 1,r 1',
          'G2_ 3,A2_ 3,B2p 2,C3_ 2|A2_ 3,B2p 3,C3_ 2,D3_ 2|B2p 3,C3_ 3,D3_ 2,E3_ 2|G2_ 3,C3_ 3,D3_ 2,G2x .5,D3x .5,C3x .5,A2x .5'] },
      { name: 'again', bpm: 166, mark: 'mf',      // bass koto and koto 2 have the tune, koto 1 the off-beats and the claps
        one: bars('r 1,E5+n:C5 1,D5+n:B4 1,r 1,F#5+n:D5 1,F#5+n:D5 1,r 1,E5+n:C5 1,r 1,D5+n:B4 1', 'r 1,G5+n:B4 1,E5+n:C5 1,r 1,G5+n:D5 1,G5+n:D5 1,r 1,F#5+n:D5 1,r 1,F#5+n:D5 1', 'r 1,E5+n:C5 1,D5+n:B4 1,r 1,F#5+n:D5 1,E5+n:C5 1,r 1,D5+n:A4 1,r 1,D5+n:B4 1'),
        two: bars('B3! 1,C4! 1,B3! 1,F#4! 2.5,D4 .5,B3! 1,C4! 1,G4! 1.5,E4 .5', 'C4! 1,D4! 1,C4! 1,G4! 2.5,E4 .5,C4! 1,D4! 1,A4! 1.5,F#4 .5', 'D4! 1,E4 1,D4 1,E4 1,F#4 1,E4 1,F#4 1,A4 1,G4 1,D4 .5,B3 .5'),
        band: ['r 8,G5 .5,-B4 .5,-G5 .5,-E5 .5|r 8,A5 .5,-D5 .5,-A5 .5,-D5 .5|D5_ 3,-E5_ 3,-F#5_ 2,-G5_ 2',
          'G3! 1,G3h 1,G3h 1,D3! 1,D3+D4x! 1,D3+D4x! 1,G3! 1,G3h 1,G3! 1,G3+D4x! 1|G3! 1,G3h 1,G3h 1,G3! 1,G3+D4x! 1,G3+D4x! 1,G3! 1,D4h 1,D3! 1,D3+D4x! 1|G3 1,G3h_ 1,G3h_ 1,G3_ 1,D4h_ 1,G3h_ 1,D3_ 1,D4h_ 1,G3_ 1,D4h_ 1',
          'B2p 1,C3 1,B2p 1,F#3 3,B2p 1,C3 1,G3 2|C3 1,D3 1,C3 1,G3 3,C3 1,D3 1,A3 2|D3_ 1,E3_ 1,D3_ 1,E3_ 1,F#3_ 1,E3_ 1,F#3_ 1,A3_ 1,G3_ 2'] },
      { name: 'wheel', bpm: 166, bar: 3, mark: 'p',      // up; it stands still; down
        one: [bars('B4+n:G4 1,C5+n:A4 1,B4+n:G4 1', 'F#5^1~+n:D5 2,D5+n:A4 1', 'B4w+n:G4 2,C5+n:A4 1', 'G5+n:E5 2,E5+n:C5 1', 'C5t2+n:A4 1,D5+n:B4 1,C5+n:A4 1', 'G5+n:D5 2,E5t2+n:G4 1', 'C5w+n:A4 2,D5+n:B4 1', 'A5+n:F#5 2,F#5t1+n:D5 1', 'D5w+n:B4 2,E5+n:C5 1', 'n:B4° 3', 'r 3', 'G5+n:B4 3', 'r 1,D5+n:F#4 1,F#5t1+n:A4 1', 'G5+n:B4 3', 'r 2,E5t2+n:G4 1', 'E5+n:C5 1,D5v1+n:B4 1,C5+n:A4 1'),
          bars('r 3', 'r 1,f:A4_ 1,r 1', 'r 1,f:D5_ 1,r 1', 'r 1,f:C5_ 1,r 1', 'r 3', 'r 1,f:B4_ 1,r 1', 'r 1,f:E5_ 1,r 1', 'r 1,f:D5_ 1,r 1', 'r 1,f:A4_ 1,r 1', 'r 3', 'r 3', 'r 1,f:D5_ 1,f:B4_ 1', 'r 3', 'r 1,f:D5_ 1,f:B4_ 1', 'r 3', 'r 3')],
        two: WHEEL_TWO,
        band: ['=G5_ 2.5,r .5|r 3|r 3|r 3|r 3|D5_ 3|-E5_ 3|-F#5_ 3|-D5_ 2.5,r .5|G5 .5,-B4 .5,-G5 .5,-D5 1.5|r .5,G5_ .5,-B4_ .5,-G5_ .5,-D5_ 1|=D5_ 3|=D5_ 1.5,r 1.5|D5 3|-E5 3|=E5 2.5,r .5',
          'r 1,A3h 1,G3h 1|r 1,D4h 1,D4h_ 1|r 1,G3h 1,A3h_ 1|r 1,G3h_ 1,G3h_ 1|r 1,G3h_ 1,A3h_ 1|r 1,G3h_ 1,G3h_ 1|r 3|r 3|r 3|r 3|r 3|r 1,G3h_ 1,G3h_ 1|r 1,D4h_ 1,D4h_ 1|r 1,G3h 1,G3h 1|r 1,G3h 1,G3h 1|r 1,G3h 1,A3h 1',
          'G2p 3|A2p 3|B2p_ 3|C3p 3|A2p 3|B2p_ 3|C3p_ 3|D3p_ 3|D3p_ 3|G2p 3|r 3|G2p 3|A2p 3|B2p 3|C3_ 3|A2_ 3'] },
      { name: 'mugs', bpm: 166, mark: 'mf',      // two steps, all together, and up: one chord. Three times, each a little higher and longer; then all drink, and the mugs come down on the table
        one: 'B4+n:G4 1,C5+n:A4 1,G5+n:D5+f:B4 3,C5+n:A4 1,D5+n:B4 1,A5+n:F#5+f:D5 3|D5+n:B4 1,E5+n:C5 1,B5+n:G5+f:D5 2,n:*B5 2,>13-1 2,r 1.5,f:D5 .5',
        two: 'B3! 1,C4! 1,G3+D4+G4! 3,C4! 1,D4! 1,D4+F#4+A4! 3|D4! 1,E4! 1,G3+D4+B4! 4,r 4',
        band: ['r 2,G5 3,r 2,A5< 3|r 2,B5! 2,-D6 .5,-B5 .5,-D6 1,r 4', 'B3 1,C4 1,D3+G3+D4 1,G3+D4x 1,G3+D4x 1,C4! 1,D4! 1,D3+A3+D4 1,D3+D4x 1,D3+D4x 1|D4! 1,E4! 1,D3+G3+D4! 1,G3+D4x 1,G3+D4x 1,G3+D4x 1,r 1,D3x! 1,E3x! 1,F#3x! 1',
          'B2p 1,C3_ 1,G2_+D3_ 3,C3 1,D3 1,D2+A2_ 3|D3! 1,E3! 1,G2!+D3! 4,r 1,D2x! 1,E2x! 1,F#2x! 1'] },
      { name: 'everybody', bpm: 166, mark: 'f', one: bars(twice(L1), twice(D2), twice(L3), STAIRS), two: LAST_TWO,
        band: ['G5< 4,-D5 1,-F#5 1,-G5< 3,-E5 .7,r .3|E5< 4,-B4 1,-D5 1,-E5< 3,-D5 .7,r .3|D5< 4,-A4 1,-E5 1,-A5< 2,-B5< 2|-G5< 4,-D5 1,-E5 1,-D5 2,G5< 2',
          'G3! 1,A3h 1,G3h 1,D3! 1,D3+D4x! 1,D3+D4x! 1,G3! 1,A3h 1,G3! 1,G3x! 1|A3! 1,G3h 1,A3h 1,G3! 1,G3+D4x! 1,G3+D4x! 1,A3! 1,G3h 1,D3! 1,D3+D4x! 1|D3! 1,G3h 1,D4h 1,A3! 1,A3x! 1,A3x! 1,D3! 1,A3h 1,G3! 1,G3x! 1|G3! 1,G3h 1,G3h 1,G3! 1,D4h 1,G3h 1,D3! 1,A3h 1,G3! 1,G3+D4x! 1',
          'G2x 1,r 2,A2x 1,r 2,B2x_ 1,r 1,C3x 1,r 1|A2x 1,r 2,B2x_ 1,r 2,C3x 1,r 1,D3x 1,r 1|B2x_ 1,r 2,C3x 1,r 2,D3x 1,r 1,E3x 1,r 1|G2x 1,r 2,C3x 1,r 2,D3x 1,r 1,G2x 1,r 1'] },
      { name: 'home', bpm: 166,      // the figure and the stairs, broader and broader; the blows as chords, the last two short
        one: bars('B4t1+n:G4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+n:D5+f:A4 2.5,f:D5 .5,B4+n:G4 1,C5+n:A4 1,G5+n:D5+f:B4 2', STAIRS, 'G4/B4/D5 3,A4/C5/E5 3,F#5+n:D5+f:A4 2,G5+n:D5+f:B4 2'),
        two: bars('G3! 1,C4+E4 1,B3+D4 1,A3! 1,D4+F#4 1,D4+F#4 1,D3! 1,A3+C4 1,G3! 1,B3+D4 1', 'B3! 1,C4+E4 1,D4+G4 1,C4! 1,A3+D4 1,C4+E4 1,D3! 1,A3+C4 1,G3! 1,B3+D4 1', 'G3+D4! 1,B3+D4 1,B3+D4 1,C4+E4! 1,C4+E4 1,C4+E4 1,D4+A4! 2,D4+G4! 2'),
        band: ['r 3,D5 3,-D5 2,-G5 1.5,r .5|D5 3,-E5 3,-F#5 2,-G5 1.5,r .5|D5 3,-E5 2.5,r .5,F#5!. 2,G5!. 2',
          'G3! 1,A3h 1,G3h 1,D3! 1,D3+D4x! 1,D3+D4x! 1,D3! 1,A3h 1,G3! 1,G3+D4x! 1|G3! 1,G3h 1,G3h 1,G3! 1,D4h 1,G3h 1,D3! 1,A3h 1,G3! 1,G3+D4x! 1|G3+D4! 1,G3+D4x 1,G3+D4x 1,G3! 1,G3x 1,G3x 1,D3+A3+D4x! 2,D3+G3+D4x! 2',
          'G2 3,A2 3,D2 2,G2 2|B2_ 3,C3 3,D3 2,G2 2|G2! 3,C3! 3,D2x! .5,r 1.5,G2x! .5,r 1.5'] },
      { name: 'ring', bpm: 166, bar: 5, one: 'r 1,n:G4° 1,n:A4° 1,n:B4° 2', two: 'r 5', band: ['r 5', 'r 5', 'r 5'] },
    ],
  }), { barrel: [[0, 150], [20, 162]], dance: [[0, 163]], again: [[0, 163], [10, 160], [30, 124]], wheel: [[0, 116], [12, 108], [24, 100], [30, 94], [33, 96], [48, 134]], mugs: [[0, 140], [10, 134], [15, 136], [20, 150]], everybody: [[0, 153], [8, 164], [34, 164], [40, 159]], home: [[0, 158], [10, 142], [20, 124], [30, 106]], ring: [[0, 88]] },
  [['again', 14], ['wheel', 33, 'p'], ['mugs', 0], ['mugs', 10, 'ff']]);
}

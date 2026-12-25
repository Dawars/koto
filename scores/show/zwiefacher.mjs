// Zwiefacher, for the Oktoberfest. Task: a dance that changes between three and two, and still everybody can dance to it.
// The figure: one string up, one back, and a leap over four strings. It lands on F sharp, one too low! Clap, clap. One string up and the same leap, for this bar has no time to step back: G, there! Clap. The holes belong to whoever listens, and that is always the other koto.
// It comes three times, each time from the next string: koto 1, koto 2, koto 1. The third time the last leap is missing, and both take the stairs. It would be the last string of the koto, B, and it comes with the third toast. Before that nobody plucks the last string, on either koto; only on top of the Ferris wheel it rings as a far harmonic.
export const hook = ['dance', 0, 9];
export const about = {
  title: 'Zwiefacher, a Bavarian dance in two and three', by: 'Our own piece for two kotos, shakuhachi, shamisen and bass koto, written on 25 December 2026',
  about: 'The Oktoberfest in Munich, played by a koto band. The dance changes between bars of three and bars of two, and visitors always clap in the wrong place. The tune helps them: one string up, one back, and a leap, which lands one too low. In the shorter bar there is no time to step back, and the same leap is right. Two people dance it, and whoever does not have the tune stamps and claps for the other.',
  parts: {
    barrel: ['The first barrel', 'Koto 2 swings the hammer, four blows, long, long, short, short, and koto 1 counts them. That is already the rhythm of the dance. Foam, and the band strikes up.'],
    dance: ['The dance', 'The figure three times, each time from the next string: koto 1, koto 2, koto 1. Whoever does not have it stamps and claps in its holes. The third time the last leap is missing, koto 2 claps all the same, and then both take the stairs.'],
    song: ['Arm in arm', 'A second tune. It moves exactly where the listeners clapped before. One line koto 1, one line koto 2, then both in two voices. At the end the tuba player, koto 2, has a run.'],
    again: ['The tuba has the tune', 'Koto 2 plays the tuba, and bends the wrong note up to where it belongs. Koto 1 plays after the beat, claps and laughs. Then they climb the stairs hand over hand, and it grows quiet: the two of them are getting into the Ferris wheel.'],
    wheel: ['On the Ferris wheel', 'The dance slowly, all its bars in three. Koto 1 sings and koto 2 turns the wheel, then the other way round. At the top it stands still. The missing leap is only a far harmonic; koto 1 calls, and from the mountains koto 2 answers. Down again, both together.'],
    mugs: ['All mugs up', 'Three times everybody on one chord, each a little higher and longer. One koto leads to it, the other claps after it. The third is the leap that was missing. Then both drink, and three mugs come down on the table.'],
    everybody: ['The last dance', 'Both tunes at once: koto 1 dances and koto 2 sings, and halfway they change places. Now everybody claps in the right place.'],
    home: ['Once more', 'The figure and the stairs in octaves, broader and broader, and the four blows of the beginning as chords. The last two are short.'],
    ring: ['Far away', 'Three mugs touch: koto 1, koto 2, koto 1.'],
  },
};
export default function ({ piece: build, phrased, bend, strings, flute, sangen, bass, bars, rests, up }) {
  // two fingers that a phone can hold, and how the lines are shaped (phrased in ../../docs/shows.js); the values are Codex's
  const piece = score => phrased(build(score), {
    grips: [{ '9/7': 2, '10/8': 3, '8/6': 13, '12/10': 5, '6/4': 11, '7/5': 12, '11/9': 4, '13/11': 6, '2/4': 9, '3/1': 8 }, { '9/7': 2, '8/6': 13, '8/10': 3, '7/5': 12, '12/10': 5, '6/4': 11, '10/8': 3, '11/9': 4, '11/13': 6, '13/11': 6 }],
    sway: [5.05, 13], breath: [145, 16],
    arcs: { barrel: [.6, 1.3], dance: [.4, .8, 1.3, -.35], song: [.4, .9, .35, -.6], wheel: [0, .6, 1, -.35, .25, .8, 1.25, -.25, .5, 1, .65, 1.25, .4, 1, .3, 1.6], mugs: [.45, 1.35], home: [.3, .9, 1.45], ring: [-.7] },
    under: { 'song 2': -.8, 'wheel 6': -1.5, 'wheel 7': -1, 'wheel 8': -1.5 }, balance: { shakuhachi: { 'wheel 6': -1, 'wheel 7': -.9, 'wheel 8': -1.6 } },
  });
  // Seven notes, G major: neighbours have to be neighbours, or the same leap would not land a step higher. Koto 2 has the same row an octave lower, so every line lies on the same strings for both, and they can hand it to each other
  const ONE = strings('D4 E4 F#4 G4 A4 B4 C5 D5 E5 F#5 G5 A5 B5'), TWO = strings('D3 E3 F#3 G3 A3 B3 C4 D4 E4 F#4 G4 A4 B4'), DEEP = strings('C2 D2 E2 F#2 G2 A2 B2 C3 D3 E3 F#3 G3 A3 B3 C4 D4 E4');
  // low: the same for koto 2. half: half beats, one after the other. twice: every step struck twice on Hard, down and up
  const low = text => up(text, -12), half = q => q.split(' ').map(x => `${x} .5`).join(','), twice = text => text.replace(/([A-G]#?\d)(t\d)?(!?)\+n:([A-G]#?\d) 1(?=,|$)/g, '$1$2$3+n:$4 .5,f:$1- .5');
  // Strings 8 and 12 (D and A) are the soft ones of both kotos, so a tune is stressed there (!)
  // boots: for koto 2 when it has no tune in the dance. A stamp on the first beat of every bar, 3 3 2 2, the chord after it, clap, clap; clap. All claps are on one string, D
  const boots = (first, after, end) => `${first}! 1,E4_+C4_ 1,${after} 1,A3! 1,D4+f:F#4 1,D4+n:F#4 .5,f:A3_ .5,D3! 1,C4_+A3_ .5,f:F#3_ .5,G3! 1,${end}`;
  return bend(piece({
    id: 'zwiefacher', title: 'Zwiefacher', scene: 'wiesn', both: true, even: true, expressed: true, strings: ONE, second: TWO, bar: 10, taste: [1, 0, 19.4],
    players: [flute(.78, { lowest: 64 }), sangen(1.45, strings('D3 G3 D4')), bass(.15, DEEP)],
    sections: [
      // Four blows of the hammer, koto 2, and koto 1 counts: one, two, three, four. Foam, up to the last string but one; the band strikes up, and koto 1 claps
      { name: 'barrel', bpm: 166, mark: 'f', lead: '12 12', place: ['-1', '-1'],
        one: bars('r 1,D5+n:D4 2,r 1,E5+n:E4 2,r 1,F#5+n:F#4 1,r 1,G5+n:G4 1', '>1-12 3,r 1,E5+n:C5 1,E5+n:C5 1,r 3,D5+n:A4 .5,f:D5- .5'),
        two: bars('D3/A3/D4! 3,E3/B3/E4! 3,F#3/D4/F#4! 2,G3/D4/G4! 2', 'r 3,A3! 1,E4+n:C4 1,E4+n:C4 1,D3! 1,F#4+n:A3 1,F#3! 1,D4+n:A3 .5,f:F#3_ .5'),
        band: [bars('r 10', 'r 3,A4< 6.5,r .5'),
          bars('r 10', 'r 3,A3! 1,E4 1,E4 1,D3! 1,D4 1,D3! 1,D4 1'),
          bars('D2x! .5,r 2.5,E2x! .5,r 2.5,F#2x! .5,r 1.5,G2x! .5,r 1.5', 'r 3,A2x 1,r 2,D3x 1,r 1,F#2x 1,r 1')] },
      // The figure from B (koto 1), from C (koto 2), from D (koto 1), where the last leap is missing and koto 2 claps into the hole all the same. Then the stairs in two voices, a tenth apart: so la so, la ti la, ti re, do. On the first beats D E F sharp G, as the blows of the hammer; the shakuhachi holds them
      { name: 'dance', bpm: 166, mark: 'mf', lead: '1 2 1 12', place: ['0 -1 0', '-1 0 -1 0'],
        one: bars('B4 1,C5 1,B4 1,F#5t1+f:D5 2.5,f:D5 .5,B4 1,C5 1,G5+f:D5 2',
          'r 1,G5-+n:D5_ 1,E5-+n:C5_ 1,r 1,D5+n:B4 1,D5+n:B4 1,r 1,F#5-+n:D5_ 1,r 1,D5+n:A4 .5,f:F#5 .5',
          'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,A5+f:F#5 2.5,f:F#5 .5,D5+n:B4 1,E5+n:C5 1,r 2',
          'D5t2+n:D4 1,E5+n:E4 1,D5+n:D4 1,E5t2+n:E4 1,F#5+n:F#4 1,E5+n:E4 1,F#5t1+n:F#4 1,A5+n:A4 1,G5+f:G4 2'),
        two: bars(boots('G3', 'D4_+B3_', 'D4+n:B3 .5,f:E4 .5'),
          low('C5t2+n:A4 1,D5!+n:B4 1,C5+n:A4 1,G5+f:D5 2.5,f:E5 .5,C5+n:A4 1,D5!+n:B4 1,A5!+f:F#5 2'),
          boots('B3', 'G4_+D4_', 'D4+n:B3 1'),
          'B3t1+n:G3 1,C4 1,B3 1,C4t2+n:G3 1,D4!+n:A3 1,C4 1,D4t2!+n:D3 1,F#4+n:A3 1,G4+f:B3 1,D4+n:B3 1'),
        band: [bars(rests(3, 10), 'D5_ 3,-E5_ 3,-F#5_ 2,-G5_ 1.5,r .5'),
          bars('G3! 1,G3h_ 1,G3h_ 1,D3! 1,r 2,D3! 1,A3h_ 1,G3! 1,r 1', 'A3 1,G3h_ 1,A3h_ 1,G3! 1,r 2,A3 1,D4h_ 1,D3! 1,r 1', 'G3! 1,G3h_ 1,G3h_ 1,D3! 1,r 2,D3! 1,A3h_ 1,G3! 1,r 1', 'G3! 1,G3h_ 1,G3h_ 1,G3! 1,D4h_ 1,G3h_ 1,D3! 1,A3h_ 1,G3! 1,r 1'),
          bars('G2x 1,r 2,A2x 1,r 2,D2x 1,r 1,G2x 1,r 1', 'C3x_ 1,r 2,G2x 1,r 2,A2x 1,r 1,D3x 1,r 1', 'B2x_ 1,r 2,A2x 1,r 2,D2x 1,r 1,G2x 1,r 1', 'B2x_ 1,r 2,C3x_ 1,r 2,D3x 1,r 1,G2x 1,r 1')] },
      // The second tune: a long note, a dip of a fourth and up again. Koto 1 a line, koto 2 a line, each beginning on the tone where the other stopped (E, then D); then both, arm in arm. Whoever listens fills the long notes with a broken chord, on Easy one note to a beat. In the last two beats the tuba runs down to the next tune
      // The low notes climb, G A B C, A B C D, B C D E, and the shakuhachi climbs with them: a second voice in slow notes
      { name: 'song', place: ['.15>.45 .85 .45>.1 0', '.85 .15>.45 .45>.1 0'], bpm: 166, mark: 'mf', lead: '1 2 12 12',
        one: [bars('G5+f:B4 4,D5!+f:F#4 1,F#5t1+f:A4 1,G5+f:B4 3,E5+f:G4 1',
          `r .5,${half('f:A4_ C5- f:E5_ A4- f:C5_ B4- f:D5_ n:G5_ f:D5_ n:B4_ f:D5_ n:C5_ f:E5_ G4- f:C5_ A4- f:D5_ n:F#4_ f:A4_')}`,
          'D5w!+n:B4 4,A4+n:E4 1,E5t2+n:C5 1,A5!+n:F#5 4',
          `G5+n:B4 1,${half('D5- f:G4_ B4- f:D5_ G4- f:C5_')},D5!+n:A4 1,E5t2+n:C5 1,D5w!+n:F#4 2,G4+n:D4 2`),
          bars(rests(2, 10), 'r 1,f:G4_ 1,f:B4_ 1,r 4,f:E5_ 1,f:B4_ 1,f:G4_ 1', 'r 10')],
        two: bars(half('G3- f:D4_ B3- f:G4_ D4- f:B3_ A3- f:D4_ n:F#4_ f:D4_ n:A4_ f:F#4_ B3- f:G4_ D4- f:B3_ C4- f:G4_ n:E4_ f:G4_'),
          low('E5w+f:C5 4,B4+f:G4 1,D5!+f:B4 1,E5w+f:C5 3,D5!+f:A4 1'),
          `${half('B3-+n:G3 f:G4_ D4- f:B3_ G4- f:D4_ E4- f:G4_')},C4t2+n:A3 1,G4+n:C4 1,F#4w+n:D4 2,E4t2+n:B3 1,G4+n:E4 1`,
          `G4!+n:G3 4,F#4+n:D4 1,G4+n:C4 1,F#4w+n:D4 2,${half('G3! f:D4 C4! f:A3')}`),
        band: [bars('G4_ 3,-A4_ 3,-B4_ 2,-C5_ 2', '-A4_ 3,-B4_ 3,-C5_ 2,-D5_ 1.5,r .5', 'B4_ 3,-C5_ 3,-D5_ 2,-E5_ 2', '-D5_ 3,-C5_ 3,-A4_ 2,-B4_ 1.5,r .5'),
          bars('G3! 1,D4 1,D4 1,D3! 1,D4 1,D4 1,G3! 1,D4 1,G3! 1,G3 1', 'A3! 1,A3 1,A3 1,G3! 1,D4 1,D4 1,G3! 1,G3 1,D3! 1,D4 1', 'D3! 1,G3 1,G3 1,G3! 1,A3 1,G3 1,D3! 1,A3 1,G3! 1,G3 1', 'G3! 1,D4 1,D4 1,G3! 1,A3 1,G3 1,D3! 1,A3 1,G3! 1,r 1'),
          bars('G2 3,A2 3,B2_ 2,C3_ 2', 'A2_ 3,B2_ 3,C3_ 2,D3 2', 'B2_ 3,C3_ 3,D3 2,E3 2', 'G2 3,C3_ 3,D3 2,G2x 1,r 1')] },
      // Koto 2 is the tuba. Its left hand bends the F sharp up to G, where it belongs, and lets it fall back. Koto 1 plays after the beat, claps, and laughs in the last hole: the yodel of the wheel, only quicker. Then the stairs hand over hand, softer and slower
      { name: 'again', bpm: 166, mark: 'mf', lead: '2 2 12', place: ['-1 -1 0', '1 1 0'],
        one: bars('r 1,E5-+n:C5_ 1,D5-+n:B4_ 1,r 1,D5+n:A4 1,D5+n:A4 1,r 1,E5-+n:C5_ 1,G5 .5,f:B4- .5,G5+n:D5 1',
          'r 1,G5-+n:D5_ 1,E5-+n:C5_ 1,r 1,D5+n:B4 1,D5+n:B4 1,r 1,F#5-+n:D5_ 1,A5 .5,f:D5- .5,A5+n:F#5 1',
          'r 1,n:G4_ 1,n:B4_ 1,E5t2+n:C5 1,F#5+n:D5 1,E5+n:C5 1,r 1,n:D5_ 1,G5+n:B4 2'),
        two: bars('B3t1+n:G3 1,C4+n:A3 1,B3+n:G3 1,F#4^1~+n:D4 2.5,f:D4 .5,B3+n:G3 1,C4+n:A3 1,G4+n:G3 1.5,f:E4 .5',
          'C4t2+n:A3 1,D4!+n:B3 1,C4+n:A3 1,G4+n:G3 2.5,f:E4 .5,C4+n:A3 1,D4!+n:B3 1,A4!+n:A3 1.5,f:F#4 .5',
          'D4t2+n:B3 1,E4+n:C4 1,D4+n:B3 1,C4- 1,r 2,F#4t1+n:D4 1,A4+n:F#4 1,G3- 1,D4- .5,f:B3_ .5'),
        band: [bars(rests(2, 10), 'D5_> 2.8,r .2,E5_> 2.6,r 4.4'),
          bars('G3 1,A3h 1,G3h 1,D3! 1,r 2,G3 1,A3h 1,G3! 1,r 1', 'A3 1,G3h 1,A3h 1,G3! 1,r 2,A3 1,D4h 1,D3! 1,r 1', 'G3 1,G3 1,G3 1,G3 1,D4 1,G3 1,D3_ 1,D4_ 1,G3_ 1,D4_ 1'),
          bars('G2x 1,r 2,D3x 1,r 2,G2x 1,r 1,G2x 1,r 1', 'C3x_ 1,r 2,G2x 1,r 2,A2x 1,r 1,D3x 1,r 1', 'G2_ 3,C3_ 3,D3_ 2,G2_ 2')] },
      // The Ferris wheel, all bars in three. Up: four bars koto 1 sings the figure from B and koto 2 turns the wheel, a string higher in every bar; four bars from C the other way round. Both take the two steps; the wheel stands still, and the leap is a far harmonic of koto 2, whose low notes are the dance down in the tent
      // Then koto 1 calls, G B G D, and a bar later the mountains answer: koto 2, lower and softer, while koto 1 keeps the beat. Down: the second tune, koto 2 a sixth below it, and the turning goes from one to the other
      { name: 'wheel', bpm: 166, bar: 3, mark: 'mp', lead: '1 1 1 1 2 2 2 2 12 12 2 12 12 12 12 12', place: [null, '.6 .6 .6 .6 0 0 0 0 0 .6 1.5 0'],
        one: [bars('B4+n:G4 1,C5+n:A4 1,B4+n:G4 1', 'F#5^1~+n:D5 2,D5+n:A4 1', 'B4w+n:G4 2,C5+n:A4 1', 'G5+n:E5 2,E5+n:C5 1',
          half('A4- f:C5_ D5- n:G5_ C5- f:A4_'), half('B4- f:D5_ G5- n:D5_ B4- f:G4_'), half('C5- f:E5_ A5- n:E5_ D5- f:B4_'), half('D5- f:F#5_ A5- n:F#5_ D5- f:A4_'),
          'D5w+n:B4 2,E5+n:C5 1', 'r 1,G5 .5,n:B4 .5,G5 1', 'D5w 3',
          'G5+n:B4 3', 'F#4- 1,D5+n:A4 1,F#5t1+n:D5 1', half('G5 f:B4_ D5- n:G4_ B4- f:D5_'), 'G4- 1,C5- 1,E5t2+n:C5 1', 'E5+n:C5 1,D5v1+n:B4 1,C5+n:A4 1'),
          bars('r 3', 'r 1,f:A4_ 1,r 1', 'r 1,f:D5_ 1,r 1', 'r 1,f:C5_ 1,r 1', rests(4, 3), 'r 1,f:A4_ 1,r 1', 'r 3', 'r 1,D4- 1,D4- 1', 'r 1,f:D5_ 1,f:B4_ 1', rests(4, 3))],
        two: [bars(half('G3- f:C4_ E4- n:G4_ D4- f:B3_'), half('A3- f:D4_ F#4- n:A4_ D4- f:F#4_'), half('B3- f:D4_ G4- n:D4_ E4- f:G4_'), half('C4- f:E4_ G4- n:A4_ E4- f:G4_'),
          low('C5t2+n:A4 1,D5!+n:B4 1,C5+n:A4 1'), low('G5+n:D5 2,E5t2+n:G4 1'), low('C5w+n:A4 2,D5!+n:B4 1'), low('A5!+n:F#5 2,F#5t1+n:D5 1'),
          half('D4-+n:D3 f:F#3_ A3- n:D4_ E4-+n:C4 f:A3_'), 'G4- 1,D4- 1,D4- 1', 'G3- 1,G4 .5,n:B3 .5,G4 1',
          half('D4-+n:G3_ f:B3_ G4- n:D4_ B3- f:D4_'), half('A3- f:D4_ F#4t1 n:D4_ A4 f:F#4_'), 'G4+n:B3 3', half('C4- f:G4_ E4- f:C4_ G4 f:E4_'), 'G4+n:C4 1,F#4+n:B3 1,E4+n:A3 1'),
          bars(rests(9, 3), 'n:B4°! 3', rests(3, 3), 'r 1,f:D4_ 1,f:B3_ 1', rests(2, 3))],
        band: [bars('r 3', 'A4_^ 3', '-D5_ 3', '-E5_ 2.5,r .5', 'r 3', 'D5_^ 3', '-E5_ 3', '-F#5_ 2.5,r .5', rests(4, 3), 'A4_^ 3', '-B4_ 2.5,r .5', 'E5_ 3', '=E5_ 2.5,r .5'),
          bars('G3 1,A3_ 1,G3_ 1', 'D3 1,D4_ 1,D4_ 1', 'G3 1,G3_ 1,A3_ 1', 'G3 1,G3_ 1,G3_ 1', 'A3_ 1,G3_ 1,A3_ 1', 'G3_ 1,G3_ 1,G3_ 1', 'A3_ 1,A3_ 1,G3_ 1', 'D3_ 1,D4_ 1,D4_ 1', 'D3 1,D4_ 1,r 1', rests(2, 3), 'G3_ 1,G3_ 1,G3_ 1', 'D3 1,D4_ 1,D4_ 1', 'G3 1,G3_ 1,G3_ 1', 'G3 1,G3 1,G3 1', 'G3! 1,D4 1,A3 1'),
          'G2_ 3|A2_ 3|B2p 3|C3p 3|A2p 3|B2p 3|C3p 3|D3_ 3|D3_ 3|G2_ 3|r 3|G2_ 3|A2_ 3|B2p 3|C3_ 3|C3_ 2,A2 1'] },
      // Three toasts: koto 1 leads up to the first and koto 2 claps after it, then the other way round, then both. The third is the leap that was missing, the last string of both kotos. Koto 2 drinks while koto 1 still rolls it, then koto 1; three mugs on the table, D E F sharp, and the last dance begins on G: the hammer again
      { name: 'mugs', place: ['-.25/.55 .25>-.3', '.55/-.25 .25>-.3'], bpm: 166, mark: 'mf', lead: '12 12',
        one: bars('B4t1+n:G4 1,C5+n:A4 1,G5!+f:D5! 3,r 2,A5!+f:F#5! 1,D5-+n:A4_ 1,D5-+n:A4_ 1', 'D5t2+n:B4 1,E5+n:C5 1,B5!+f:G5! 2,n:*B5 2,>13-1 2,r 1,D5+n:A4 .5,f:D5- .5'),
        two: bars('r 2,G4!+f:D4! 1,D4-+n:B3_ 1,D4-+n:B3_ 1,C4+n:A3 1,D4+n:B3 1,A4!+f:F#4! 3', 'D4t2+n:B3 1,E4+n:C4 1,B4!+f:G4! 2,>13-1 2,r 1,D3! 1,E3! 1,F#3! 1'),
        band: [bars('r 2,G5_< 3,r 2,A5_< 3', 'r 2,B5_ 4,r 4'),
          bars('G3 1,A3 1,D3+G3+D4! 1,r 2,A3 1,G3 1,D3+A3+D4! 1,r 2', 'G3 1,G3 1,D3+G3+D4! 1,G3+D4x 1,G3+D4x 1,G3+D4x 1,G3+D4x 1,r 3'),
          bars('r 2,G2+D3 3,r 2,D2+A2 3', 'r 2,G2+D3! 4,r 1,D2x! 1,E2x! 1,F#2x! 1')] },
      // Both tunes at once. Two bars koto 1 dances, now with every step struck twice, and koto 2 sings; then they change places, and koto 2 has the leap to the last string, too. The shamisen claps for the crowd; the shakuhachi holds the steps of the stairs, D E F sharp G
      { name: 'everybody', bpm: 166, mark: 'f', lead: '12 12 12 12',
        one: bars(twice('B4t1+n:G4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+f:D5 2.5,f:D5 .5,B4+n:G4 1,C5+n:A4 1,G5+f:E5 1.5,f:E5 .5'),
          twice('C5t2+n:A4 1,D5+n:B4 1,C5+n:A4 1,G5+f:D5 2.5,f:E5 .5,C5+n:A4 1,D5+n:B4 1,A5+f:F#5 2'),
          'D5!+n:B4 1,C5_+G4_ 1,B4_+G4_ 1,E4-+n:A4_ 1,A4+n:E4 1,E5t2+n:C5 1,A5!+n:F#5 1,C5_+E4_ 1,B5!+f:G5 2',
          'G5!+n:B4 1,C5_+G4_ 1,B4_+G4_ 1,E4-+n:G4_ 1,D5!+n:A4 1,E5t2+n:C5 1,D5!+n:A4 1,F#4_+D4_ 1,G5!+f:B4 2'),
        two: bars('G4!+n:B3 1,E4_+C4_ 1,D4_+B3_ 1,A3- 1,D4!+n:F#3 1,F#4t1+n:A3 1,G4!+n:B3 1,E4_+C4_ 1,C4- 1,E4+n:G3 1',
          'E4t2!+n:C4 1,G4_+D4_ 1,E4_+C4_ 1,G3- 1,B3+n:G3 1,D4!+n:B3 1,E4!+n:C4 1,G4_+D4_ 1,A3- 1,D4!+n:F#4 .5,f:F#4 .5',
          low(twice('D5t2!+n:B4 1,E5+n:C5 1,D5!+n:B4 1,A5!+f:E5 2.5,f:E5 .5,D5!+n:A4 1,E5+n:C5 1,B5!+f:G5 2')),
          low('D5t2!+n:B4 1,E5+n:C5 1,D5!+n:B4 1,E5t2+n:C5 1,F#5+n:D5 1,E5+n:C5 1,F#5t1+n:D5 1,A5!+n:D5 1,G5+f:D5 1,D5+n:B4 1')),
        band: [bars('D5 5.5,r .5,D5 2,-E5 1.6,r .4', 'E5 3,-D5 3,-E5 2,-D5 1.6,r .4', 'D5 3,-E5 3,-F#5 2,-G5 1.6,r .4', 'D5 3,-E5 3,-F#5 2,-G5 1.6,r .4'),
          bars('G3+D4! 1,A3 1,G3 1,D3+D4! 1,A3x 1,A3x 1,G3+D4 1,A3 1,G3! 1,G3x 1', 'A3+E4 1,G3 1,A3 1,G3+D4! 1,G3x 1,G3x 1,A3+E4 1,G3 1,D3+D4! 1,A3x 1', 'G3+D4! 1,G3 1,G3 1,A3+E4 1,A3x 1,A3x 1,D3+D4 1,A3 1,G3! 1,G3x 1', 'G3+D4! 1,G3 1,G3 1,G3! 1,D4 1,G3 1,D3+D4! 1,D4 1,G3+D4! 1,G3x 1'),
          bars('G2x! 1,r 2,A2x! 1,r 2,B2x 1,r 1,C3x 1,r 1', 'A2x! 1,r 2,B2x 1,r 2,C3x 1,r 1,D3x! 1,r 1', 'B2x 1,r 2,C3x 1,r 2,D3x! 1,r 1,E3x! 1,r 1', 'G2x! 1,r 2,C3x 1,r 2,D3x! 1,r 1,G2x! 1,r 1')] },
      // The figure and the stairs, both kotos in octaves, broader and broader; koto 2 claps. The four blows as chords: both strike, and koto 1 and koto 2 take the beats after it in turn. The last two are short in the band and ring in the kotos
      { name: 'home', bpm: 166, lead: '12 12 12',
        one: bars('B4t1+n:G4 1,C5+n:A4 1,B4+n:G4 1,F#5t1+f:D5 2.5,f:D5 .5,B4+n:G4 1,C5+n:A4 1,G5+f:D5 2',
          'D5t2+n:B4 1,E5+n:C5 1,D5+n:B4 1,E5t2+n:C5 1,F#5+n:D5 1,E5+n:C5 1,F#5t1+n:D5 1,A5+n:C5 1,G5+f:D5 2',
          'D5!+f:B4! 1,D4-+n:G4_ 1,r 1,E5!+f:C5! 1,E4-+n:A4_ 1,r 1,F#5!+f:D5! 2,G5!+f:D5! 2'),
        two: bars('B3t1+n:G3 1,C4+n:A3 1,B3+n:G3 1,F#4t1+n:A3 1,D4+f:A3 1,D4+n:A3 1,B3+n:D3 1,C4+n:A3 1,G4+f:G3 1,D4+n:B3 1',
          'D4t2!+n:G3 1,E4+n:C4 1,D4!+n:B3 1,E4t2+f:C4 1,F#4+n:D4 1,E4+n:C4 1,F#4t1+f:D4 1,A4!+n:C4 1,G4+f:G3 1,D4+n:B3 1',
          'D4!+f:G3! 1,r 1,D4-+n:B3_ 1,E4!+f:A3! 1,r 1,E4-+n:C4_ 1,F#4!+f:D4! 2,G4!+f:G3! 2'),
        band: [bars('r 3,D5 3,-D5 2,-G5 1.5,r .5', 'D5 3,-E5 3,-F#5 2,-G5 1.5,r .5', 'D5 3,-E5 2.5,r .5,F#5. 2,G5. 2'),
          bars('G3+D4! 1,A3 1,G3 1,D3+D4 1,r 2,G3+D4 1,A3 1,G3+D4! 1,r 1', 'G3+D4! 1,G3 1,G3 1,G3! 1,D4 1,G3 1,D3+D4! 1,A3 1,G3+D4! 1,r 1', 'G3+D4! 1,G3 1,G3 1,A3+E4! 1,A3 1,A3 1,D3+A3+D4x! 2,D3+G3+D4x! 2'),
          bars('G2! 3,A2! 3,D2! 2,G2! 2', 'B2_ 3,C3_ 3,D3! 2,G2! 2', 'G2! 3,C3_ 3,D2x! .5,r 1.5,G2x! .5,r 1.5')] },
      // Three mugs, far away: a toast of two. The last sound is the B that was missing
      { name: 'ring', place: ['-.3>.6', '-.15'], bpm: 166, bar: 5, lead: '12', one: 'r 1,n:G4° 1,r 1,n:B4° 2', two: 'r 2,n:A4° 1,r 2', band: ['r 5', 'r 5', 'r 5'] },
    ],
  }), { barrel: [[0, 150], [20, 162]], dance: [[0, 163]], again: [[0, 163], [10, 160], [30, 124]], wheel: [[0, 116], [12, 108], [24, 100], [30, 94], [33, 96], [48, 134]], mugs: [[0, 140], [10, 134], [15, 136], [20, 150]], everybody: [[0, 153], [8, 164], [34, 164], [40, 159]], home: [[0, 158], [10, 142], [20, 124], [30, 106]], ring: [[0, 88]] },
  [['again', 14], ['wheel', 30, 'p'], ['wheel', 33, 'mp'], ['mugs', 0], ['mugs', 10, 'ff']]);
}

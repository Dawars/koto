// Lánchíd, the Chain Bridge at dusk. Task: a bridge between two musics that share five notes, D F G A C; the koto sings Hungarian without an accent.
// Four old Hungarian folk songs, all traditional, stand here note for note: VIDROCKI, CSILLAGOK, X Y Z X (Erdő, erdő) and CSITARI. Everything else is ours. lanchid.md has the story, and says who wrote the songs down and where.
// The songs are written in their own note values, and wide() stretches them, because a piece has one written speed for all its parts: a quarter note of the first song is 2 beats long, one of the second 1.5, one of the dance 1. So even Easy has the slow songs whole, all but one short note, and the speed is one curve.
export const hook = ['dance', 0, 8];
export const about = {
  title: 'Lánchíd 鎖橋, the Chain Bridge at dusk', by: 'Four old Hungarian folk songs (traditional), set by us for two kotos, shakuhachi, shamisen and bass koto, written on 25 December 2026',
  about: 'Budapest at dusk: the lamps go on along the bridge, and on the quay somebody begins to dance. A bridge between two musics that share five notes. The tunes were written down by Zoltán Kodály, Béla Bartók and Vilmos Seemayer between 1906 and 1935 and stand here note for note; everything else is ours.',
  parts: {
    far: ['From the other bank', 'The bell of the tram, the river; somebody hums Erdő, erdő, and the shakuhachi calls its first two notes back.'], herd: ['The lost herd', 'A Vidrócki híres nyája, a lament over the tremolo of a cimbalom; in its pauses the bells of the herd.'],
    stars: ['Lamp after lamp', 'Csillagok, csillagok: two lamps at the end of the first line, then four, six, and the whole chain.'], point: ['The vizsla points', 'One tone is held, a heart beats. Then a heel, two stamps, and off.'], dance: ['The dance', 'Erdő, erdő, de magas a teteje, plain.'],
    banks: ['Two banks', 'A csitári hegyek alatt comes across the water, first alone; then the dance joins, and both fit.'], all: ['Everybody', 'A toast, and for two bars the city sways. One voice after the other joins; the first line broad and quick at once, a click of the heels, and all the lamps burn.'],
  },
};
export default function ({ piece, bend, strings, flute, sangen, bass, bars, rests }) {
  // Koto 1: the five notes, with D F G A C D on strings 5 to 10, where the left hand can sing, and one string outside them, the E of the stars. Koto 2: only the five, from the lowest D up.
  const ONE = strings('D3 G3 A3 C4 D4 F4 G4 A4 C5 D5 E5 F5 A5'), TWO = strings('D3 F3 G3 A3 C4 D4 F4 G4 A4 C5 D5 F5 A5'), DEEP = strings('C2 D2 E2 F2 G2 A2 A#2 C3 D3 E3 F3 G3 A3 A#3 C4 D4 F4');      // the bass koto has the B flat that the kotos do not have
  const wide = (k, text) => text.replace(/ ([\d.]+)/g, (_, d) => ` ${+(d * k).toFixed(4)}`);
  // pressed: the lament has an E and a B in passing that no string has. They are pressed up from D and A right after the pluck, and so briefly that the koto does it by itself: the tune is right whoever plays. A little late, as old singers slide into such notes
  const pressed = text => text.replace(/\bE4 \.5/g, 'D4^2@.25 .5 .35').replace(/\bB4 \.5/g, 'A4^2@.25 .5 .35');

  // ---- the four songs ----
  const VIDROCKI = pressed('A4 .5,A4 .5,A4 .5,G4 .5,C5 .5,B4 .5|A4/G4 1,A4t2 1,r 1|D5 .5,D5 .5,D5 .5,C5 .5,B4 .5,D5 .5|A4/G4w 2,G4t2 .5,r .5|A4w 1.5,F4 .5,E4 .5,D4 .5|G4 .5,A4 .5,G4t2 1,G4/F4w 1|F4 .5,E4 .5,D4 .5,C4 .5,F4 .75,n:G4 .25|F4/D4w 2,D4 .5,r .5');
  const CSILLAGOK = ['D5 .5,D5 .5,E5 .5,D5 .5,A4 .5,F4w 1.5|D5 1,C5 1,A4 .5,G4w 1.5|D4w 2,D4 2', 'F5 .5,E5 .5,D5 .5,E5 .5,C5 1,C5t2 1|D5 .5,E5 1.5,F5 .5,D5w 1.5|A4w 2,A4 2',
    'F5 .5,E5 .5,D5 .5,E5 .5,C5 .5,C5w 1.5|D5w 1.5,E5 .5,F5 1,D5t2 1|A4w 2,G4/F4w 2', 'D5 .5,D5 .5,E5 .5,D5 .5,A4t2 1,F4 1|D5w 1.5,C5 .5,A4 .5,G4w 1.5|D4w 2,D4 2'].join('|');
  const X = 'F4 .5,n:D4 .5,F4 .5,n:G4 .5,A4 .5,n:C5 .5,A4 .5,n:G4 .5|F4 .5,n:D4w 1.5,D4 1,r 1', Y = 'D5t2 .5,n:C5 .5,A4 .5,n:G4 .5,C5 .5,n:C5 .5,D5 .5,n:D5 .5|C5 .5,n:A4w 1.5,A4 1,r 1', Z = Y.replace('A4 1,r 1', 'G4t2 1,r 1');
  const same = '|-G5 .5,-F5 1.5,-E5 .5,-D5 1.5|-C5 1.5,-F5 .5,-E5 .5,-D5 1.5|-D5 .5,-A4 1.5,A4 1,r 1', CSITARI = [`A4 .5,-D5 1.5,-F5 1,-A5 1${same}`, `A4 1,-D5 1,-F5 1,-A5 1${same}`, 'A5 .5,A5 1.5,-A#5 .5,-A5 1.5|-D5 .5,D5 1.5,-G5 2|C6 .5,-A#5 1.5,-A5 .5,-F5 1.5|-E5 1,-D5 1,-A4 1,r 1', `A4 1,-D5 1,-F5 1,-A5 1${same}`].join('|');

  // ---- the band under the dance ----
  // The double bass walks on the beat, root and fifth, first in D, then over G, C and F, and the second time over B flat; koto 2 has the chord after the beat, and in the hole at the end of a line a quick broken chord that leads up to the next D or down to the next F; the shamisen keeps the off-beats and claps at the end.
  const after = (...chords) => chords.map(c => `r .5,${c} .5`).join(','), up = ',r 1,D4_ .25,F4_ .25,A4_ .25,C5_ .25', down = ',r 1,D5_ .25,C5_ .25,A4_ .25,G4_ .25', claps = 'D4x! .5,D4x! .5';
  const DM = 'A3+D4_', GD = 'G3+D4_', GC = 'G3+C4_', AC = 'A3+C4_', AF = 'A3+F4_', quick = (...chords) => chords.map(c => `r .5,${c.replace(/_$/, '')} .25,${c} .25`).join(',');      // quick: the chord after the beat struck twice, down and up

  // ---- two banks: A csitári hegyek alatt over Erdő, erdő ----
  // The second half of Erdő (Z X) fits under every line of Csitári: where one is busy the other rests, and both end together. While the flute sings alone, koto 1 only calls into its pauses: F D, the hook's first notes, and at last a run up into the dance.
  const CALLS = 'r 4|r 3,F4 .5,n:D4 .5|r 4|r 2,F4 .5,n:D4 .5,F4 .5,n:G4 .5|A4t2 1,r 3|r 3,F4 .5,n:D4 .5|r 4|r 2,D4 .5,n:F4 .5,A4 .5,n:C5 .5';
  // Then the dress of a zither player: the tune with its lower octave, and the long notes at the ends of the lines filled with runs
  const RUNS = ['D5t2 .5,n:C5 .5,A4 .5,n:G4 .5,C5 .5,n:C5 .5,D5 .5,n:D5 .5|C5 .5,n:A4 .5,f:C5 .5,f:A4 .5,G4 .5,n:D5 .5,C5 .5,n:A4 .5', 'F4 .5,n:D4 .5,F4 .5,n:G4 .5,A4 .5,n:C5 .5,A4 .5,n:G4 .5|F4 .5,n:D4 .5,f:F4 .5,f:D4 .5,D4 .5,n:F4 .5,A4 .5,n:C5 .5'];
  const OCTAVES = 'n:D4_ .5,f:C4_ .5,n:A3_ .5,f:G3_ .5,n:C4_ .5,f:C4_ .5,n:D4_ .5,f:D4_ .5|f:C4_ .5,n:A3_ 1.5,n:G3_ 2', LOWER = 'n:A3_ 2,n:A3_ 1,n:A3_ .5,f:G3_ .5|r .5,f:D3_ 1.5,n:D3_ 2';
  // what koto 1 adds below the plain dance: few notes
  const FEW = 'n:D4_ 1,f:A3_ 1,n:C4_ 1,n:D4_ 1|r .5,f:A3_ 1.5,r 2', ROOT = 'n:D3_ 1,f:A3_ 1,f:A3_ 2|r .5,f:D3_ 1.5,r 2';

  // the gardon, the struck cello of the mountains: a deep stroke and a dry one after it, twice in a bar of the star song
  const GARDON = (a, b, c, d) => `${a} 1.5,${b}x_ .25,r 1.25,${c} 1.5,${d}x_ .25,r 1.25`;

  const p = piece({
    id: 'lanchid', title: 'Lánchíd', scene: 'budapest', even: true, expressed: true, strings: ONE, second: TWO, bar: 4, taste: [4, 0, 15.9], players: [flute(.85), sangen(1.3), bass(.12, DEEP)],      // the flute so loud because it has a whole song; everything else it plays is written soft
    rough: 5,      // where the two songs cross: five passing notes, a second, a seventh, once a half step
    sections: [
      // Dusk. The bell of the tram, the river; on the other bank somebody hums Erdő, erdő, half as fast as it will be danced, and the flute calls its first two notes back, F D. The last note of the hum is the first one koto 2 plays under the lament
      { name: 'far', bpm: 124, bar: 14, mark: 'p', one: [wide(2, 'r 1,F4 .5,D4 .5,F4 .5,G4 .5,A4 .5,C5 .5,A4 .5,G4 .5,F4 .5,D4 1.5'), wide(2, 'r 2,n:A3_ 1,r 1.5,f:C4_ 1,n:A3_ 1.5')],
        two: [wide(2, 'A5 .25,A5 .25,r 6.5'), wide(2, 'D3_ 1,A3_ 1,D4_ 1,F3_ 1,C4_ 1,A3_ .5,D3_ .5,A3_ 1')], band: [wide(2, 'r .5,D5^_w> 5,r .5,F5_ .5,-D5_ .5'), rests(1, 14), wide(2, 'D2_ 3.5,F2_ 2,D2_ 1.5')] },
      // A Vidrócki híres nyája, over the tremolo of a cimbalom. The gardon: a deep stroke and a dry one after it; its deep notes sink with the song and reach the lowest string only at the end. In the pauses the herd: bells, not quite together, and something that rattles and grumbles. Far away somebody answers (bar 4) and calls, F D (bar 8)
      { name: 'herd', bpm: 124, bar: 6, mark: 'mp', one: [wide(2, VIDROCKI), wide(2, bars('n:A3_ 1,f:D4_ 1,r 1', 'n:G3_ 1,r 1.125,n:D3°_ .5,n:A3°_ .375', 'n:D4_ 1,f:A3_ 1,r 1', 'n:D4_ 1,f:G3_ 1,r .625,n:D3°_ .375', 'n:C4_ 1,f:A3_ 1,r 1', 'n:G3_ 1,f:D4_ 1,f:A3_ 1', 'r 2,n:C4_ 1', 'n:A3_ 1,r .125,n:G3°_ .5,r 1,n:A3°_ .375'))],
        two: wide(2, bars('*A3+D4 3', '*G3+C4 2,G3°_ .375,C4°_ .625', '*G3+D4 3', '*G3+D4 2.5,A3°_ .5', '*F3+C4 3', '*G3+C4 2,*F3+C4 1', '*A3+D4 3', '*A3+D4 1,D3°_ .5,G3°_ 1,A3°_ .5')),
        band: [wide(2, bars(rests(3, 3), 'r .5,D5^_ .5,-C5_ .5,-A4_ .5,-G4_ .5,r .5', rests(3, 3), 'r 2,F5_ .5,-D5_ .5')), rests(8, 6),
          wide(2, bars('D3_ 1.5,D3x_ .125,r 1.375', 'C3_ 2,G2x_ .125,r .25,A2x_ .125,r .125,D2x_ .125,r .25', 'G2_ 1.5,G2x_ .125,r 1.375', 'G2_ 1.5,D3x_ .125,r .875,D2x_ .125,r .125,A2x_ .125,r .125', 'F2_ 1.5,F2x_ .125,r 1.375', 'C3_ 1.5,C3x_ .125,r .375,F2_ 1', 'A2_ 1.5,A2x_ .125,r 1.375', 'D2 2,D2x_ .125,r .25,A2x_ .125,r .5'))] },
      // Csillagok, csillagok. The lamps are the harmonics of koto 2: two at the end of the first line, four, six, and at the end of the last line the whole chain at once, up to the top of the tower. The flute lays long tones over the joins and climbs where the song sinks. In the last bar a heart begins to beat, and the flute holds one tone
      { name: 'stars', bpm: 124, bar: 6, mark: 'mp', one: [wide(1.5, CSILLAGOK), wide(1.5, 'n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1,f:C4_ 1.5,f:G3_ 1.5|n:A3_ 1,f:D3_ 3|n:A3_ 2,n:G3_ 2|n:D4_ 2,n:D4_ 2|n:C4_ 3,f:C4_ 1|n:A3_ 1,f:D4_ 1,n:G3_ 2|n:D4_ 2,n:D4_ 1,f:F4_ 1|n:C4_ 1,f:F4_ 1,n:D4_ 2|n:D4_ 2,n:C4_ 1,f:A3_ 1|n:D4_ 1.5,f:C4_ 1,f:C4_ 1.5|n:A3_ 2,f:F4_ 2')],
        two: bars('*A3+D4 3,*A3+C4 3', '*G3+D4 3,*G3+C4 3', 'D3_ .5,A3_ .5,F4_ .5,A4° 1.5,A3_ .5,F4_ .5,A4_ .5,C5° .75,A4_ .25,C5_ .25,D5_ .25',
          '*A3+C4 3,C4_ .5,G4_ .5,A4_ .5,G4_ .5,C4_ .5,G3_ .5', 'G3_ 1,D4_ .5,G4_ .5,A4_ .5,G4_ .5,D4_ .5,F4_ .5,G4_ .5,F4_ .5,D4_ .5,F4_ .5', 'F3_ .5,C4_ .5,F4_ .5,G4° .75,A4° .75,C5° .75,D5° .75,A4_ .5,C5_ .5,D5_ .5',
          '*A3+C4 3,C4_ .5,G4_ .25,A4_ .25,D5_ .25,A4_ .25,G4_ .25,C4_ .25,G4_ .25,A4_ .25,G4_ .25,C4_ .25', 'A3_ .5,D4_ .25,F4_ .25,A4_ .25,F4_ .25,D4_ .25,F4_ .25,A4_ .25,A3_ .75,D4_ .5,F4_ .25,G4_ .25,F4_ .25,D4_ .25,F4_ .25,G4_ .25,F4_ .25,D4_ .25,F4_ .25,G4_ .25', 'F3_ .5,F4° .5,G4° .5,A4° .75,C5° .75,D5° .75,F5° .75,C5_ .5,A4_ .5,F4_ .5',
          '*A3+D4 3,*A3+C4 3', '*D4+F4 3,*C4+G4 3', 'D3_ .5,D4_ .25,F4_ .25,G4_ .25,A4_ .25,C5_ .25,D5_ .25,F5_ .25,A5_ .75,*D4+A4 3'),
        band: [bars('r 6', 'r 4,D5^_ 2', '=D5w 4.5,r 1.5', rests(2, 6), 'r 3,A5^_> 3', '=A5 2,r 4', 'r 6', 'r 3,D5^_ 1.5,-F5_ 1.5', '-A5_> 3,r 3', 'r 6', 'r 3,A4^_< 3'), rests(12, 6),
          bars(GARDON('D2_', 'A2', 'F2_', 'C3'), GARDON('G2_', 'G2', 'C3_', 'G2'), GARDON('D3_', 'A2', 'A2_', 'A2'), GARDON('F2_', 'F2', 'C3_', 'C3'), GARDON('G2_', 'G2', 'A#2_', 'F2'), GARDON('F2_', 'C3', 'A2_', 'A2'), GARDON('F2', 'F2', 'C3', 'C3'), GARDON('D3', 'D3', 'A#2', 'A#2'), GARDON('F2', 'F2', 'A#2', 'F2'), GARDON('D2_', 'A2', 'F2_', 'F2'), GARDON('A#2_', 'A#2', 'C3_', 'C3'), 'D2_ 3,D2_ 1,D2_ 1,D2_ 1')] },
      // The vizsla stands still, one paw up: the flute goes on holding its one tone, a heart beats, the cimbalom trembles. Then a heel (F D D, the end of the dance's first line) and two stamps of a boot, its answer from the other side, the heel again, and a run into the hook
      { name: 'point', bpm: 124, mark: 'p', one: ['A4w 4|F4 .5,n:D4w 1.5,D4 2|C5 .5,n:A4w 1.5,A4 2|F4 .5,n:D4 1.5,D5 .5,n:C5 .5,A4 .5,n:G4 .5', 'r 4|r 1,f:D3_ 1,f:A3_ 1,f:D3_ 1|r 1,f:F4_ 1,n:C4_ 1,f:F4_ 1|n:D3_ 1,f:A3_ 1,f:G3_ 1,f:A3_ 1'],
        two: bars('*D4+A4 4', `r 1,${DM} 1,r 1,${DM} 1`, after('C4+F4_', 'C4+F4_', 'C4+F4_', 'C4+F4_'), after(DM, DM, 'C4+F4', 'G3+D4')),
        band: ['=A4w 4|r 4|r 4|r 4', `r 4|r 4|r 3,A3x .5,A3x .5|r 2,D3 .5,A3u .5,A3! .5,D4u .5`, 'D2_ 1,D2_ 1,D2_ 1,D2_ 1|D2 1,D2_ 1,D2 1,D2x! .25,r .25,D2x! .25,r .25|F2 1,F2_ 1,F2 1,F2x! .25,r .25,F2x! .25,r .25|D2 1,D2 1,G2 1,A2 1'] },
      // Erdő, erdő, de magas a teteje: the whole tune, plain
      { name: 'dance', bpm: 124, mark: 'mf', one: [bars(X, Y, Z, X), bars(ROOT, FEW, FEW, ROOT)],
        two: bars(after(DM, GD, AF, GD), after(DM, DM) + up, after(GC, GD, GC, GD), after(AC, AC) + up, after('F3+C4_', GD, GC, GD), after(AC, AC) + down, after(DM, GD, AF, GD), `${after(DM, DM)},D3+A3_ 1,r 1`),
        band: ['r 4|r 2,F5_ .5,-D5_ .5,r 1|r 4|r 2,A5^_ 2|=A5w 4|r 4|r 4|r 2,F5_ .5,-D5_ .5,r 1', bars(after('A3+D4u', 'D4u', 'A3u', 'D4u'), after('A3+D4', 'A3+D4u', 'A3+D4', 'A3u'), after('G3u', 'D4u', 'G3u', 'D4u'), after('A3', 'C4u', 'A3', 'A3u'), after('A3u', 'D4u', 'G3u', 'D4u'), after('A3', 'C4u', 'G3', 'A3u'), after('A3+D4u', 'D4u', 'A3u', 'D4u'), `${after('A3+D4u', 'A3+D4u')},D3+A3! 1,${claps}`),
          'D2 1,A2 1,D2 1,A2 1|D2 1,A2 1,D2 1,A2 1|G2 1,D3 1,C3 1,G2 1|F2 1,C3 1,F2 1,A2 1|A#2 1,F2 1,C3 1,G2 1|F2 1,C3 1,C3 1,G2 1|D2 1,A2 1,F2 1,A2 1|A#2 1,A2 1,D2 2'] },
      // Two banks: from the other side another song comes across the water, A csitári hegyek alatt. Everybody steps back for it; under it a bass line it brings with it, D B♭ G F C. From its third line on the whole dance joins, and both fit
      { name: 'banks', bpm: 124, mark: 'mp', one: [bars(CALLS, RUNS, RUNS[0], X), bars(rests(8, 4), OCTAVES.replace('n:C4_ .5,f:C4_', 'r .5,f:C4_').replace('|f:C4_', '|r'), LOWER, OCTAVES, 'n:A3_ 2,n:A3_ 1,n:A3_ .5,f:G3_ .5|r .5,n:D3_ 1.5,n:D3_ .56,n:D5°! 1.44')],
        two: bars('r 1,D4_ .25,F4_ .25,A4_ .5,r 2', 'r 1,F3_ .25,D4_ .25,F4_ .5,r 2', 'r .5,F3_ .25,A3_ .25,C4_ .5,r 2.5', 'r 1,A3_ .25,D4_ .25,A4_ .5,r 2', 'A3+D4_ 2,C4+F4_ 2', 'r 1,F3_ .25,D4_ .25,F4_ .5,r 2', 'r .5,F3_ .25,A3_ .25,C4_ .5,r 2.5', 'r 1,A3_ .25,D4_ .25,A4_ .5,r 2',
          after(AC, GD, AC, DM), after(DM, DM, GD, AC), after('D4+F4_', GD, 'C4+F4_', GC), after(DM, DM, AF, AC), quick(AC, GD, 'C4+F4_', DM), quick(AC, AC, GD, DM), quick(DM, 'C4_', AF, GD), `${quick(DM, DM)},D3+A3 .5,A5°! 1.5`),
        band: [CSITARI, bars(after('D4_u', 'D4_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'D4_u', 'D4_u'), after('A3_u', 'A3_u', 'G3_u', 'G3_u'), after('D4_u', 'D4_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'G3_u', 'G3_u'), after('A3_u', 'A3_u', 'A3_u', 'D4_u'), after('D4_u', 'D4_u', 'A3u', 'A3'),
            after('A3', 'D4', 'A3', 'D4'), after('D4', 'D4', 'D4', 'A3'), after('D4', 'D4', 'A3', 'G3'), `${after('D4', 'D4', 'A3')},A3x! .5,A3x! .5`, after('A3', 'D4', 'A3', 'D4'), after('A3', 'C4', 'D4', 'A3'), after('D4', 'C4', 'A3', 'D4'), `${after('A3+D4', 'A3+D4')},D3+A3! 1,${claps}`),
          bars('D2_ 2,A2_ 2|A#2_ 2,G2_ 2|F2_ 2,C3_ 2|D2_ 2,A2_ 2|D2_ 2,F2_ 2|A#2_ 2,C3_ 2|F2_ 2,A2_ 2|D2_ 2,D2 1,A2 1', 'D2 1,A2 1,G2 1,D3 1|G2 1,G2 1,C3 1,G2 1|F2 1,A#2 1,F2 1,C3 1|A2 1,D3 1,A2 1,A2 1', 'D3 1,A2 1,F2 1,D2 1|C3 1,F2 1,C3 1,G2 1|F2 1,A2 1,A2 1,D2 1|A#2 1,A2 1,D2 1,D2x! .25,r .25,D2x! .25,r .25')] },
      // Everybody. The toast: two glasses, not quite together (the last bar of banks), and the boots; then for two bars the city drifts out of focus: the claps come a hair late, the flute slides up after the beat, a string of koto 2 goes a little too high. Only the boots and koto 1 stand firm, who sings Erdő, erdő alone. In bar 3 everybody is back as if nothing had happened; now one more joins at a time with a version of its own: koto 2 a fifth below, the bass koto with the tune's main notes, the flute an octave above. Then its first line broad (koto 1, flute) and quick at the same time (koto 2, shamisen); a heel click that is also the old close A C D; the last chord, and all the lamps, one above the other
      { name: 'all', bpm: 124, mark: 'f', one: [bars(Y, Z, 'F4+n:A3+f:D4 1,D4+n:D3 1,F4+n:C4+f:A3 1,G4+n:C4 1|A4+n:C4+f:F4 1,C5+n:C4+f:G4 1,A4+n:D4+f:A3 1,G4+n:C4+f:G3 1|F4+n:D4 1,D4+n:A3+f:D3 3|D4+n:D3 1,n:A4 .5,C5 1,n:A4 .5,>1-13 1|D5+n:D4+f:A4 4|r 4'), bars('r 4|r 4', OCTAVES, rests(5, 4), 'n:D5° 4')],
        two: bars('r 4', 'F4 .5,D4^1~@.6 1.5,D4 1,r 1', 'G4 .5,F4 .5,D4 .5,C4 .5,F4 .5,F4 .5,G4 .5,G4 .5', 'F4 .5,D4 1.5,C4 1,D5 .25,C5 .25,A4 .25,G4 .25', 'F3! .5,D3 .5,F3 .5,G3 .5,A3! .5,C4 1,G3 .5', 'F3! .5,D3 1.5,D3 1,C4 .5,G3 .5', 'F3! .5,D3 .5,F3 .5,G3 .5,A3! .5,C4 .5,A3 .5,G3 .5', 'D3+A3! 1,F4+A4 .5,A4+C5! 1,F4+A4 .5,A4+C5! 1', 'D3+A3! 1,D4° .5,F4° .5,G4° .5,A4° .5,C5° .5,D5° .5', 'F5° .5,A5° 3.5'),
        band: ['r 2,F5_ 1.2,/A5_ .8|r 4|r 4|C6 .5,-A5 1.5,-G5 1,r 1|F5 1,-D5 1,-F5 1,-G5 1|-A5 1,-C6 1,-A5 1,-G5 1|F5 1,-D5 3|D5 1,A5 .5,-C6 1,-A5 .5,-C6 1|A5w 4|-D5w> 3.5,r .5',
          bars('r .55,A3x! .45,r .57,D4x! .43,r .58,A3x! .42,r .58,D4x! .42', 'r .58,A3x! .42,r .57,A3x! .43,r .55,A3x! .45,r .5,A3u .5', after('A3', 'G3', 'A3', 'D4'), after('A3', 'A3', 'G3', 'A3'), 'F3! .5,D3 .5,F3 .5,G3u .5,A3! .5,C4u 1,G3u .5', 'F3! .5,D3 1,A3u .5,D3 .5,D4u .5,C4 .5,G3u .5', 'F3! .5,D3 .5,F3 .5,G3u .5,A3! .5,C4u .5,A3 .5,G3u .5', 'D3+A3! 1,A3! .5,C4! 1,A3! .5,C4! 1', 'D3+A3! 4', 'r 4'),
          'D2x! .25,r .75,D2x .25,r .75,A2x! .25,r .75,D2x .25,r .75|A2x! .25,r .75,D2x .25,r .75,D2x! .25,r .75,D2x .25,r .75|D3 1,A2 1,C3 1,D3 1|C3 .5,A2 1.5,G2 2|D2! 1,A#2! 1,F2! 1,C3! 1|F2! 1,C3! 1,D3! 1,C3! 1|A#2! 1,A2! 1,D2! 2|D2! 1,A2! .5,C3! 1,A2! .5,C3! 1|D2! 4|r 4'] },
    ],
  });
  // the cimbalom lies far under the two slow songs, its tremolos softest of all; only the bells and the lamps ring out. The notation has no sign for that
  const [, herd, , point] = p.starts; for (const n of p.second.notes) if (n.tech === 'tremolo') n.v = .2; else if (n.t > herd.t - .01 && n.t < point.t - .01 && n.tech !== 'harmonic') n.v = .36;
  // The speed: a quarter note of the song at 57, 51 to 62, 74 to 83 and back to 65, then the dance from 98 to 124, and at the end down to 72. Each line of the lament leans forward and holds back.
  return bend(p, { far: [[0, 113], [14, 116]], herd: [[0, 112], [2, 119], [5, 124], [9, 113], [12, 113], [15, 122], [18, 124], [22, 112], [24, 114], [27, 122], [30, 123], [35, 112], [37, 116], [40, 122], [48, 102]], stars: [[0, 111], [18, 122], [36, 124], [54, 124], [64, 112], [72, 98]], point: [[0, 101], [16, 111]], dance: [[0, 111], [32, 122]], banks: [[0, 122], [24, 124], [64, 124]], all: [[0, 124], [16, 123], [20, 120], [24, 112], [28, 103], [32, 94], [36, 85], [40, 80]] },
    [['stars', 0], ['stars', 48, 'mf'], ['point', 0], ['point', 12, 'mf'], ['banks', 24], ['banks', 32, 'mf'], ['banks', 56, 'mf']]);
}

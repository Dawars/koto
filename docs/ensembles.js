// Songs of the game for an ensemble: koto 1 (the player, at three levels), koto 2 (as in a duet), shakuhachi and shamisen (always accompaniment, band.js; nobody plays them).
// Written as duets.js and band-score.js say. duets.js loads this file and puts the pieces into the game. The tunes are the ones game-core.js has; everything else was written here, and no arrangement, score or recording of anyone else was used.
// How they are laid out (../scores/ensembles.md has the reasons): each instrument has a part in the picture of the song and a register of its own: shamisen low, koto 1 in the middle, koto 2 low while the shamisen is silent and above it when it plays, the flute high. A new player fills what the others leave open, instead of making the music faster. All follow one tune, but not in step: the flute comes late, slides and turns the other way. The life of koto 1 is in the left hand: pulls and touches where the scale has its half steps.
// A mark (mark: 'p') holds until the next one, also over the parts that have none.
export function ensembles(piece) {
// gain: how loud each is, set for each piece by measuring (node ../scores/band.mjs edo-ensemble out.wav only=shakuhachi loud): a little under koto 1, and level with it where it leads. The seats in docs/band.js would be too loud here: they are set so that all are as loud as koto 2 on average, but a high flute tone carries, and a stroke of the plectrum is a drum beat.
const flute = (gain, more) => ({ kind: 'shakuhachi', gain, ...more }), sangen = (gain, tuning) => ({ kind: 'shamisen', tuning, gain });      // lowest: 64: the flute in E (1.6 shaku); without it the usual one in D
const soft = part => part.replace(/([A-G]#?\d)(?!_)/g, '$1_');      // a whole part of the flute, softly
// ---- Edo Lullaby (江戸子守唄) ----
// The picture is in the old words: the nursemaid has gone over the mountain to her village, and brings back a toy drum and a flute. So the shamisen is the drum (den-den-daiko: two quick taps and one), and the shakuhachi the flute.
// Dusk: koto 1 rocks, the flute far away · the tune, plain, over a cradle of koto 2; the shamisen joins softly in the second line · over the mountain: koto 1 climbs and comes down, the flute above it, the shamisen silent · the toys: the tune again, its second line an octave higher, with drum and flute · asleep: one after the other falls silent, the flute has the last breath.
// Koto 1 keeps the tuning of the song. Koto 2 goes lower: E3 F3 A3 B3 C4 E4 F4 A4 B4 C5 E5 F5 A5. Shamisen in honchōshi on B: B2 E3 B3. The flute is the one in E: its notes F and C are the lowered ones that lean on E and B.
const EDO1 = [64, 55, 57, 59, 60, 64, 65, 69, 71, 72, 76, 77, 81], EDO2 = [52, 53, 57, 59, 60, 64, 65, 69, 71, 72, 76, 77, 81];
const EDO = piece({ id: 'edo-ensemble', title: 'Edo Lullaby, for four', even: true, strings: EDO1, second: EDO2, taste: [1, 0, 7.9], players: [flute(.36, { lowest: 64 }), sangen(.9, [47, 52, 59])], sections: [
  { name: 'dusk', bpm: 58, mark: 'p',
    one: ['E4 2,B3 2|E4 2,B3 2|A3 2,C4 1,B3 1|B3/E4 3,r 1', 'r 3,n:B4° 1|r 1,n:s1° 1,r 2|r 1,n:A4° 1,r 2|r 2,n:B4° 1,r 1'],
    two: 'r 4|r 4|r 4|r 2,E3 1,B3 1',
    band: ['r 2,B4_ 2|-C5 1,-B4w 2,r 1|r 1,E5_ 1.5,-F5 .5,-E5 1|-B4w> 3,r 1', 'r 4|r 4|r 4|r 4'] },
  { name: 'tune', bpm: 62, mark: 'mf',
    one: ['F4v1 1.5,F4 .5,F4 .75,f:F4- .25,E4 1|r .5,F4 .5,A4t2 .75,f:A4- .25,F4 .75,f:F4- .25,E4w 1|r .5,C4t1 .5,E4 .5,F4 .5,A4t2 .75,f:A4- .25,F4 .5,A4 .5|B3/E4w 3,r 1'
      + '|A3+n:A4 1.25,f:A3- .25,A3 .5,B3+n:B4 .75,f:B3- .25,A3 .5,B3 .5|r .5,C4 .5,E4t1 .75,f:E4- .25,F4v1 1,E4 1|r .5,A3 .5,B3 .75,f:B3- .25,C4 .75,f:C4- .25,A3 1|B3 3,r 1',
      'n:A3_ 1,f:C4_ 1,n:A3_ 1,f:B3_ 1|n:A3_ 2,n:A3_ 1,f:B3_ 1|n:A3_ 2,n:A3_ 2|r 2,n:B3° 1,n:s1° 1|r 4|n:A3_ 1,r 1,n:A3_ 1,n:B3_ 1|n:E4_ 1,r 1,f:E4_ 1,r 1|r 1,n:*E4 3'],
    two: 'F3 1.5,C4 .5,A3 1,E3 .5,B3 .5|A3 1.5,C4 .5,A3 1,E3 .5,B3 .5|A3 1.5,C4 .5,F3 1,A3 .5,E4 .5|E3 1,E4 .5,F4 .5,E4 .5,C4 .5,B3 1'
      + '|E4 1.5,A4 .5,E4 1,C5 .5,E4 .5|A3 1,A4 1,C5 1,B4 .5,E4 .5|E3 1,E4 1,A4 1,F3 .5,C4 .5|E3 4',
    band: ['r 4|r 4|r 4|r 4|r 4|r 4|r 4|r 2,B4 1,-E5 1', 'r 4|r 4|r 4|r 2,E3 1,B2 1|A3 1.5,A3u .5,B3 1,A3 1|r 1,E3 1,F3 1,E3 1|r 1,B3 1,C4 1,A3 1|B3 1,E3 1,B2 2'] },
  { name: 'mountain', bpm: 60,
    one: ['A3 .5,B3 .5,C4 .5,E4 .5,F4 .5,A4 .5,B4 .75,f:B4- .25|C5 .5,B4 .5,A4 .5,B4 .5,C5 .5,E5 .5,F5 .75,f:F5- .25|E5 1.25,f:E5- .25,C5 .5,B4t1 2|A4t2 .5,F4 .5,E4 .5,F4 .5,A4 .5,F4 .5,E4 .75,f:E4- .25|C4 .5,E4 .5,F4 .5,A4 .5,B4^1~ 2|E4+n:B3 2,>13-1 2',
      'r 4|r 4|r 3,n:s1° 1|n:A3_ 2,n:A3_ 1,n:B3_ 1|n:A3_ 2,r 2|r 4'],
    two: 'E3 2,r 1,B4° 1|A3 2,r 1,A4° 1|E3 1,B3 1,E4 1,B3 1|A3 2,A3 1,E3 1|A3 2,E3 2|E3 4',
    band: ['E5^w 4|A5 2,-C6 1,-A5 1|B5w> 3,r 1|A5 1.5,-F5 .5,-E5w 2|C5 2,-B4w 2|-E5w> 2.5,r 1.5', 'r 4|r 4|r 4|r 4|r 4|r 4'] },
  { name: 'toys', bpm: 66,
    one: ['A3/C4/F4v1 1.5,F4 .5,F4 .75,f:F4- .25,E4 1|r .5,F4 .5,A4t2 .75,f:A4- .25,F4 .75,f:F4- .25,E4w 1|r .5,C4t1 .5,E4 .5,F4 .5,A4t2 .75,f:A4- .25,F4 .5,A4 .5|B3/E4w 3,r 1'
      + '|A4t2+n:A3 1.25,f:A4- .25,A4 .5,B4+n:B3 .75,f:B4- .25,A4 .5,B4 .5|r .5,C5+n:C4 .5,E5+n:E4 .75,f:E5- .25,F5+n:F4 .75,f:F5- .25,E5+n:E4 1|r .5,A4+n:A3 .5,B4t1+n:B3 .75,f:B4- .25,C5+n:C4 .75,f:C5- .25,A4+n:A3 1|B4^1~+n:B3 3,r 1',
      'r 2,n:A3_ 1,n:B3_ 1|n:A3_ 1,n:C4_ 1,n:A3_ 1,n:B3_ 1|n:A3_ 2,n:A3_ 1,n:C4_ 1|r 3,n:s1° 1|r 4|f:A3_ 4|f:E4_ 4|r 2,f:B4° 1,n:s1° 1'],
    two: 'F3 .5,C4 .5,A4 .5,C4 .5,A3 .5,C4 .5,E3 .5,B3 .5|A3 .5,C4 .5,E4 .5,C4 .5,A3 .5,C4 .5,E3 .5,B3 .5|A3 .5,E3 .5,A3 .5,C4 .5,F3 .5,C4 .5,A3 .5,E4 .5|E3 .5,B3 .5,E4 .5,B3 .5,E4 1,B3 1'
      + '|A3 .5,E4 .5,C4 .5,E4 .5,E3 .5,B3 .5,A3 .5,E4 .5|A3 .5,E4 .5,A4 .5,E4 .5,F3 .5,C4 .5,A3 .5,E4 .5|A3 .5,E4 .5,E3 .5,B3 .5,A3 .5,C4 .5,F3 .5,C4 .5|E3 .5,B3 .5,E4 .5,F4 .5,E4 2',
    band: ['r 1,A5_ .5,-C6_ .5,r 2|r 3,E5_ .5,-B5_ .5|r 4|r 1,E5_ .5,-B5_ .5,-C6_ .5,-B5_ 1.5|E5w 3,-A5_ 1|C6_ 2,-A5_ 1,-E5 1|E5 2,-E5 1,-C5 1|-B4w> 3,r 1',
      'r 1,A3 .25,A3u .25,A3 .5,r 1,E3 .25,E3u .25,E3 .5|r 1,A3 .25,A3u .25,A3 .5,r 2|r 1,A3 .25,A3u .25,A3 .5,A3 .25,A3u .25,E3h .5,r 1|r 1,E3 .25,E3u .25,r 1.5,B3 .25,B3u .25,B3 .5'
      + '|r 1,A3 .25,A3u .25,A3 .5,r 1,E3 .25,E3u .25,E3 .5|r 1,A3 1,/C4 .5,A3h .5,r 1|r 1,E3 .25,E3u .25,E3 .5,r 1,A3 .25,A3u .25,A3 .5|r 1,E3 .25,E3u .25,r .5,B2 2'] },
  { name: 'asleep', bpm: 54, mark: 'p',
    one: ['r .5,A3 .5,B3 1,C4 1,A3 1|B3 4|E4 1.5,F4 .5,E4t1 2|B3 4|B3/E4/B4w 4', 'f:E4_ 4|r 2,n:E4° 1,n:B4° 1|r 4|r 1,f:B3° 1,n:E4° 2|r 4'],
    two: 'E3 1,E4 1,A4 1,F3 1|E3 4|A3 1.5,A3 .5,E3 2|E3 4|E3 4',
    band: ['r 4|r 4|r 4|r 2,B4_ 2|-E5_w> 3,r 1', 'r 4|r 1,E3_ .5,E3u_ .5,B2_ 2|r 4|r 4|r 4'] },
] });
// ---- Tōryanse (通りゃんせ) ----
// A gate at a shrine, at dusk. In the words of the game a mother asks to pass with her child of seven, a guard answers, and the speaker changes every two bars. Going is easy, they say, coming back is frightening. So the shakuhachi speaks for the mother (bars 3-4, 7-8, 11-14 of the tune), the shamisen for the guard (5-6, 9-10), each with the tune in their own way; koto 1 has all of it, and all four play the last five bars, when the gate opens.
// The gate: knocks that get faster, a sweep · the talk: the whole tune · the path: light steps upwards; then half steps, low and slow, and a bar that is nearly silent · the way back: the second half of the tune, all together and driven · the gate shuts: the call once more, a sweep, the last knock.
// The knocks are strokes of the shamisen that are stopped at once (keshi). Koto 1 keeps the tuning of the song, koto 2 has its first string an octave lower. Shamisen in ni-agari: D3 A3 D4.
const GATE1 = [62, 55, 57, 58, 62, 64, 65, 67, 69, 70, 74, 76, 81], GATE2 = [50, ...GATE1.slice(1)];
const TORYANSE = piece({ id: 'toryanse-ensemble', title: 'Tōryanse, for four', even: true, strings: GATE1, second: GATE2, taste: [1, 0, 7.9], players: [flute(.55), sangen(1.45, [50, 57, 62])], sections: [
  { name: 'gate', bpm: 80, mark: 'mf',
    one: ['A3/D4/A4 4|A3/D4/A4 2,G4 1,E4 1|A4 1,A4- 1,A4 .5,A4- .5,A4 .5,f:A4 .25,f:A4- .25|>1-13 2,r 2', 'r 2,n:D5° 1,n:A4° 1|r 4|r 4|r 4'],
    two: 'D3 4|D3 2,G3 1,A3 1|D3 4|r 4',
    band: ['r 4|r 2,D5_ 2|-D5> 3,r 1|r 4', 'r 2,D3x 1,D3x 1|r 4|D3x 1,r 1,D3x 1,r 1|r 2,D3+A3 2'] },
  { name: 'talk', bpm: 100,
    one: ['A3/D4/A4t1 2,A4 .75,f:A4- .25,G4 1|A4 .75,f:A4- .25,A4 .5,n:G4 .5,E4t1 1,r 1|A#4v1 1,A#4 .5,n:A#4- .5,D5 .75,f:D5- .25,A#4 .5,n:A4 .5|A#4 .5,n:A4 .5,G4 .5,n:G4- .5,A4t1 1,r 1'
      + '|A#4 .75,f:A#4- .25,A#4v1 1.5,D5 .5,n:A#4 .5,n:A4 .5|A#4 .5,n:A4 .5,G4 .5,n:G4- .5,A4t1 1,r 1|F4v1 1.5,n:F4- .5,A4t1 .75,f:A4- .25,F4 .5,n:E4 .5|F4 .5,n:E4 .5,D4 .5,n:D4- .5,E4t1 1,r 1'
      + '|F4 .5,n:F4- 1,n:F4 .5,A4 .5,n:A4- .5,F4 .5,n:E4 .5|F4 .5,n:E4 .5,D4 .5,n:D4- .5,E4t1 1,r 1|A#4 .5,n:A#4- .5,A#4 .5,n:A#4- .5,D5 .5,n:D5- .5,A#4 .5,n:A4 .5|A#4 .5,n:A4 .5,G4 .5,n:G4- .5,A4^1~ 1.5,r .5'
      + '|F4 .5,n:F4- .5,F4 .5,n:F4- .5,F4 .5,n:A4 .5,F4 .5,n:E4 .5|F4 .5,n:E4 .5,D4 .5,n:D4- .5,E4^1~ 2|r .5,n:A4 .5,A4 .5,n:A4- .5,A4 .5,n:A4- .5,A4 .5,n:G4 .5|A4 .5,n:A4- .5,A4 .5,n:G4 .5,D4 .5,n:D4- .5,E4t1 .75,f:E4- .25'
      + '|r .5,n:D4 .5,E4 .5,n:F4 .5,G4 .5,n:A4 .5,A#4 .5,n:A4 .5|A#4 .75,f:A#4- .25,D5 .75,f:D5- .25,E5 .5,n:D5 .5,A#4 .75,f:A#4- .25|A4t1 1,A4 .5,n:G4 .5,A4w 2',
      'r 2,n:D4_ 1,r 1|n:A3_ 1,r 2,~G3 1 1|n:G3_ 2,n:D4_ 1,r 1|n:G3_ 1,r 3|n:G3_ 2,r 2|n:G3_ 1,r 2,~G3 1 1|n:D4_ 2,f:A3_ 2|n:D4_ 1,r 2,~A3 1 1|n:D4_ 2,f:A3_ 2|n:D4_ 1,r 2,~G3 1 1'
      + '|n:G3_ 2,f:D4_ 2|n:G3_ 2,r 2|n:D4_ 2,f:D4_ 2|n:D4_ 1,n:A#3_ 1,r 2|n:D4_ 1,f:A3_ 1,f:D4_ 1,f:D4_ 1|n:D4_ 1,f:A3_ 1,f:A3_ 1,n:A3_ 1|f:A3_ 1,f:A3_ 1,n:G3_ 1,f:G3_ 1|n:G3_ 1,f:D4_ 1,n:A3_ 1,f:G3_ 1|n:D4_ 1,f:A3_ 1,n:A3_ 2'],
    two: 'D3 1,A3 1,D4 1,G3 1|D3 1,A3 1,A3 1,D4 .5,A3 .5|D4 1,G4 1,A#4 1,G4 1|D4 1,A#3 1,D4 2|r .5,D5 .5,r .5,G4 .5,r .5,G4 .5,D4 1|r 1,D4 1,D4 .5,F4 .5,A4 1|D4 1,A4 1,F4 1,D4 1|A#3 1,D4 1,A3 2|r .5,A4 .5,D4 .5,A4 .5,r .5,D5 .5,A4 1|A4 1,D4 .5,A4 .5,A4 1,D4 1'
      + '|D4 1,G4 1,A#4 1,G4 1|D4 1,A#3 1,D4 1,A3 .5,D4 .5|D4 1,A4 1,D4 1,A4 1|A#3 1,D4 1,A3 2|D4 .5,F4 .5,D5 .5,F4 .5,D4 .5,F4 .5,D5 1|F4 .5,D5 .5,F4 1,A4 1,A4 1|D5 1,A4 1,D5 1,D4 1|G4 1,A#4 1,A4 1,G4 1|F4 1,D4 1,D3 2',
    band: ['r 4|r 4|r .5,A#4^ 1,-D5 1.5,-A#4 .5,-A4 .5|-A#4 1,/G4 1,-A4w> 2|r 4|r 4|r .5,F4^ 1,-A4 1.5,-F4 1|-D4 1,-F4 1,-E4w> 2|r 4|r 4|A#5^ 2,-D6 1,-A#5 .5,-A5 .5|-A#5 .5,-A5 .5,-G5 1,/A5w> 2|r .5,F5 2,-A5 1.5|-D5 1,-F5 1,/E5w> 2|r 2,D5_ 2|-D5w> 3,r 1|r 4|D5 1,-G5 1,-A5 1,-G5 1|-A5w> 4',
      'D3+A3 2,r 2|r 3,D3x .5,D3x .5|r 4|r 4|A#3 1,A#3 1,A#3u .5,D4 .5,A#3 .5,A3h .5|A#3 .5,A3h .5,G3 1,/A3 1,D3 .5,D3x .5|r 4|r 3,D3x .5,D3x .5|F3 1,F3u .5,F3 .5,A3 .5,A3u .5,F3 .5,E3h .5|F3 .5,E3h .5,D3 1,E3 1,D3 .5,D3x .5|r 4|r 4|r 4|r 2,A3_ .5,A3u_ .5,A3_ 1'
      + '|D3+A3 1,A3 .5,A3u .5,D3+A3 1,D4 .5,D4u .5|D3+A3 1,A3 .5,D4u .5,D3 .5,D3u .5,A3 1|A3 1,A3 1,G3 1,A#3 1|A#3 1,D4 1,A3 1,A#3 1|A3 1,A3 1,D3+A3 2'] },
  { name: 'path', bpm: 116,
    one: ['D4 .5,n:E4 .5,F4 .5,n:G4 .5,A4 .5,n:G4 .5,F4 .5,n:E4 .5|D4 .5,n:F4 .5,A4 .5,n:A#4 .5,A4t1 1,G4 1|F4 .5,n:G4 .5,A4 .5,n:A#4 .5,D5 .5,n:A#4 .5,A4 .5,n:G4 .5|A4 .5,n:D5 .5,E5 1,D5 2|A#4v1 2,A4w 2|F4v1 2,E4w 2|A#3 1,A3 1,A#3 1,A3 1|A3 1,r 3',
      'n:A3_ 2,f:A3_ 2|n:A3_ 1,f:D4_ 1,n:D4_ 1,f:G3_ 1|n:A3_ 1,f:D4_ 1,n:D4_ 1,f:D4_ 1|n:A3_ 1,f:A3_ 1,n:*A5 2|n:G3_ 2,n:D4_ 2|n:D4_ 2,n:A3_ 2|r 4|r 4'],
    two: 'F4 .5,G4 .5,A4 .5,A#4 .5,D5 .5,A#4 .5,A4 .5,G4 .5|F4 .5,A4 .5,F4 1,F4 1,D4 1|A3 .5,D4 .5,F4 .5,G4 .5,A#4 .5,G4 .5,F4 .5,D4 .5|D4 1,A4 1,D4 .5,A4 .5,D5 1|G3 2,D3 2|A#3 2,A3 2|G3 1,D3 1,G3 1,D3 1|D3 1,r 3',
    band: ['r 4|r 4|r 4|r 4|D5^ 2,/A4w 2|F5_ 2,/E5w> 2|r 4|r 4', 'D3 1,D4 .5,D4u .5,D3 1,A3 1|D3 1,D4 .5,D4u .5,D3 1,G3 1|D3 1,D4 .5,D4u .5,D4 .5,D4u .5,D4 1|D3+A3 1,A3 1,D3+A3 2|r 4|r 4|r 4|r 2,D3x 2'] },
  { name: 'back', bpm: 108,
    one: ['A#4+n:A#3+f:D4 .5,n:A#4- .5,A#4 .5,n:A#4- .5,D5+n:D4 .5,n:D5- .5,A#4 .5,n:A4 .5|A#4+n:A#3+f:D4 .5,n:A4 .5,G4+n:G3 .5,n:G4- .5,A4t1+n:A3+f:D4 1.5,r .5|F4+n:A3 .5,n:F4- .5,F4 .5,n:F4- .5,F4+n:A3 .5,n:A4 .5,F4 .5,n:E4 .5|F4+n:A3 .5,n:E4 .5,D4 .5,n:D4- .5,E4^1~ 2'
      + '|r .5,n:A4 .5,A4 .5,n:A4- .5,A4 .5,n:A4- .5,A4 .5,n:G4 .5|A4 .5,n:A4- .5,A4 .5,n:G4 .5,D4 .5,n:D4- .5,E4t1 1|r .5,n:D4 .5,E4 .5,n:F4 .5,G4 .5,n:A4 .5,A#4 .5,n:A4 .5|A#4+n:A#3+f:D4 1,D5+n:D4 1,E5+n:E4+f:A4 .5,n:D5 .5,A#4+n:A#3+f:D4 1|A4t1+n:A3+f:D4 1,A4 .5,n:G4 .5,A3/D4/A4w 2',
      'r 4|r 4|r 1,f:A3_ 1,r 1,f:A3_ 1|r 1,f:A#3_ 1,r 2|n:D4_ 1,f:A3_ 1,f:D4_ 1,f:D4_ 1|n:D4_ 1,f:A3_ 1,f:A3_ 1,n:A3_ 1|f:A3_ 1,f:A3_ 1,n:G3_ 1,f:G3_ 1|r 4|r 1,f:A3_ 1,r 2'],
    two: 'G4 .5,D5 .5,G4 .5,D5 .5,G4 .5,A#4 .5,G4 .5,D4 .5|G4 .5,D4 .5,D4 .5,A#4 .5,F4 .5,D5 .5,A4 1|A4 .5,D5 .5,A4 .5,D5 .5,A4 .5,D4 .5,D5 .5,A4 .5|A4 1,F4 .5,A4 .5,A4 .5,E5 .5,A4 1'
      + '|D4 .5,F4 .5,D5 .5,F4 .5,D4 .5,F4 .5,D5 1|F4 .5,D5 .5,F4 1,A4 1,A4 1|D5 1,A4 1,D5 1,D4 1|G4 .5,D5 .5,A#4 1,A4 1,G4 1|F4 1,D4 1,D3 2',
    band: [soft('G5 2,-A#5 1.5,-A5 .5|-G5 1,-A#5 1,/A5w 2|r 1,A5 2,-F5 .5,-E5 .5|-D5 2,/E5w> 2') + '|r 4|r 4|r 2,G5< 1,-A#5 .5,-A5 .5|-A#5 1,-D6_ 2,-A#5 1|-A5w 4',
      'G3 .5,G3u .5,A#3 .5,A#3u .5,D4 .5,D4u .5,A#3 .5,A3h .5|A#3 .5,A3h .5,G3 .5,G3u .5,D3+A3 .5,A3u .5,D3 1|D3 .5,D3u .5,F3 .5,F3u .5,F3 .5,A3 .5,F3 .5,E3h .5|F3 .5,E3h .5,D3 .5,D3u .5,A3 .5,A3u .5,A3 1'
      + '|D3+A3 1,A3 .5,A3u .5,D3+A3 1,D4 .5,D4u .5|D3+A3 1,A3 .5,D4u .5,D3 .5,D3u .5,A3 1|A3 1,A3 1,G3 1,A#3 1|A#3 1,D4 1,A3 1,A#3 1|A3 1,A3 1,D3+A3! 2'] },
  { name: 'shut', bpm: 72, mark: 'p',
    one: ['A4w 2,A4 1,G4 1|A4t1 1,A4 .5,G4 .5,E4^1~ 2|>13-1 2,r 2|A3/D4/A4 4', 'r 2,n:D4_ 1,r 1|n:A3_ 1,f:D4_ 1,n:A3_ 2|r 4|r 4'],
    two: 'D3 2,D4 1,G3 1|D3 1,A3 1,A3 2|r 2,D3 2|D3 4',
    band: ['r 4|r 2,A4_ 2|-A4_> 2,r 2|r 4', 'r 4|r 4|r 2,D3x_ 1,D3x_ 1|r 2,D3x_ 2'] },
] });
// ---- Sōran Bushi (ソーラン節) ----
// Fishers of Hokkaidō scoop the herring out of the net with big hand nets (okiage): one sings, the crew answers in the gaps and lifts. So koto 1 is the one who sings, and in the four beats after each line the crew answers: shamisen and koto 2 with the same two-bar figure (CREW, HEAVE), which koto 1 may join. The shakuhachi is the wind over the sea, and sings the refrain with everybody at the end.
// The sea: two waves, wind · the first load: the song, plain, the flute silent · the work: a figure of koto 1 that climbs, one player joining after the other; then a wave, and a bar of silence · the second load, faster: the song in octaves, everybody on the refrain · the catch.
// Koto 1 keeps the tuning of the song. Koto 2: D3 E3 G3 A3 C4 D4 E4 G4 A4 C5 D5 E5 G5. Shamisen in ni-agari: D3 A3 D4. Bars of two beats, as in the game's Sōran Bushi.
const SORAN1 = [60, 55, 57, 60, 62, 64, 67, 69, 71, 72, 74, 76, 79], SORAN2 = [50, 52, 55, 57, 60, 62, 64, 67, 69, 72, 74, 76, 79];
const CREW = 'D3+A3! 1,A3 .5,A3u .5|D4 .5,D4u .5,A3! 1', HEAVE = 'D4+A4 1,A4 .5,A4 .5|A4 .5,A4 .5,D4+A4 1', JOIN = 'D4+n:A3+f:A4 1,D4 .5,n:D4- .5|A3/D4/A4 1,r 1', REST = n => Array(n).fill('r 2').join('|');
const LOW = 'A3 .5,D4 .5,A3 .5,E4 .5|D3 .5,A3 .5,A3 .5,E4 .5|D3 .5,A3 .5,A3 .5,E4 .5|D3 .5,D4 .5,C4 .5,A3 .5|A3 .5,A3 .5,G3 .5,C4 .5|G3 .5,D4 .5,D3 .5,G3 .5|C4 1,D4 .5,A3 .5|C4 .5,G3 .5,A3 .5,C4 .5', LAST = 'D3 .5,A3 .5,G3 .5,C4 .5|A3 .5,C4 .5,A3 .5,E4 .5|A3 .5,E4 .5,A3 .5,C4 .5|G3 .5,C4 .5,E4 .5,G3 .5', SWELL = 'D3 .5,A3 .5,A4 .5,D5 .5|E5 .5,D5 .5,A4 .5,E4 .5', END = 'D5 .5,E4 .5,D5 .5,E4 .5|D5 .5,E4 .5,D3+A3 1|D3 .5,A4 .5,D5 .5,A4 .5|D4+A4 1,r 1';
// koto 2 the second time, when the shamisen has the low tune: above it, in thirds, fourths and sixths with koto 1
const CALL = 'E4 .5,C5 .5,E4 .5,G4 .5|A4 .5,C5 .5,A4 .5,E4 .5|A4 .5,C5 .5,G4 .5,E4 .5|G4 .5,A4 .5,E4 .5,C5 .5|E4 .5,C5 .5,E4 .5,C5 .5', HIGH = 'A4 .5,G4 .5,A4 1|A4 .5,E4 .5,A4 .5,E4 .5|A4 .5,E4 .5,C5 .5,A4 .5|A4 .5,G4 .5,E4 .5,E4 .5|C5 .5,A4 .5,C5 1|E4 .5,D4 .5,G4 .5,E4 .5|G4 .5,C5 .5,A4 .5,C5 .5|E4 .5,D4 .5,E4 .5,D4 .5', LINE = 'E4 .5,C5 .5,E4 .5,C5 .5|E4 .5,G4 .5,A4 .5,C5 .5|A4 .5,C5 .5,A4 .5,C5 .5|G4 .5,E4 .5,G4 .5,C5 .5';
const SORAN = piece({ id: 'soran-ensemble', title: 'Sōran Bushi, for four', even: true, strings: SORAN1, second: SORAN2, bar: 2, taste: [3, 4, 13.9], players: [flute(.34), sangen(1.1, [50, 57, 62])], sections: [
  { name: 'sea', bpm: 80,
    one: ['A3/D4/A4w 2|r 2|>13-1 2|r 2|G3/D4/G4^2~ 2|r 2|>13-1 2|r 2|A4t2 1,A4- 1|A4 .5,A4- .5,A4 .5,A4- .5', 'r 2|r 1,n:D5° 1|r 2|r 2|r 2|r 1,n:G4° 1|r 2|r 1,n:D5° 1|n:D4_ 1,r 1|n:D4_ 1,n:D4_ 1'],
    two: 'D3 2|r 2|r 1,A3 1|A3 2|G3 2|r 2|r 1,D4 1|D3 2|A3 1,D4 1|A3 .5,D4 .5,A3 .5,D4 .5',
    band: ['r 2|A4^! 2|-C5 .5,-D5 1.5|-E5w 2|-E5> 1,r 1|D5! 1,-E5 .5,-G5 .5|-A5 2|-G5 .5,-E5 .5,-D5 1|-A4w> 2|r 2', `${REST(8)}|D3_ 1,D3u_ 1|D3 .5,D3u .5,D3 .5,D3u .5`] },
  { name: 'haul', bpm: 96,
    one: ['r 2|A3/D4/A4 1,r 1|G4t2 1,A4 .5,n:C5 .5|E5 1,D5 .5,n:C5 .5|E5 1,D5 .5,n:C5 .5|D5 1,C5t2 .5,n:G4 .5|A4t2 1,C5 .5,n:G4 .5|A3 2|r 2|r 2|A3/D4/A4 1,r 1'
      + '|r .5,n:D5 .5,E5 .5,n:E5- .5|D5 .5,n:E5 .5,E5 .5,n:E5- .5|D5 .5,n:E5 .5,E5 .5,n:E5- .5|D5 .5,n:D5- .5,C5t2 .5,n:A4 .5|r .5,n:E4 .5,G4t2 .5,n:E4 .5|G4 .5,n:A4 .5,D5 .5,n:C5^2~@.5 .5 1.5|r 1,D5 .5,n:E5 .5|C5 .5,f:D5 .25,f:C5 .25,A4t2 .5,n:G4 .5|r 2|A3/D4/A4 1,r 1'
      + '|A4t2 1,G4 .5,n:G4- .5|A4 .5,n:C5 .5,E5 1|E5 1.5,n:G5 .5|D5 .5,n:C5^2~ 1,n:G4 .5|A3 2|r 2|r 2|A3/D4/A4 1,r 1|A4 .5,n:A4- .5,A4t2 .75,f:A4- .25|A4 .5,n:A4- .5,A3/D4/A4 1|A3 2|r 2',
      '~G3 2 2|r 2|n:C4_ 1,f:A3_ 1|n:A3_ 1,f:D4_ 1|n:A3_ 1,f:D4_ 1|n:G3_ 1,f:C4_ 1|n:A3_ 1,f:C4_ 1|n:*A4 2|r 2|~G3 2 2|r 2'
      + '|n:A3_ 1,f:E4_ 1|n:D4_ 1,f:E4_ 1|n:D4_ 1,f:E4_ 1|n:D4_ 1,f:C4_ 1|n:A3_ 1,f:G3_ 1|n:G3_ 1,f:D4_ 1|n:C4_ 1,f:D4_ 1|n:C4_ 1,f:A3_ 1|~G3 2 2|r 2'
      + '|n:A3_ 1,f:G3_ 1|n:A3_ 1,f:E4_ 1|n:A3_ 1,f:E4_ 1|n:D4_ 1,f:C4_ 1|n:*A4 2|r 2|~G3 2 2|r 2|n:D4_ 1,f:D4_ 1|n:A3_ 1,r 1|f:*D4+A4 2|r 2'],
    two: `${HEAVE}|C4 1,A3 .5,E4 .5|A3 1,D3 .5,A3 .5|A3 1,D3 .5,A3 .5|G3 1,C4 .5,G3 .5|A3 1,C4 .5,G3 .5|${SWELL}|${HEAVE}|${LOW}|${HEAVE}|${LAST}|${SWELL}|${HEAVE}|${END}`,
    band: [`${REST(25)}|A5 2|-A5w> 2|${REST(6)}`, `${CREW}|${REST(5)}|r 1,D4 .5,D4u .5|A3 1,A3 .5,A3u .5|${CREW}|${REST(6)}|A3 .5,A3u .5,r 1|r 2|${CREW}|${REST(4)}|r 1,D4 .5,D4u .5|A3 1,A3 .5,A3u .5|${CREW}|r 2|r 1,D3+A3 1|D3+A3 .5,A3u .5,D4 .5,A3 .5|D3+A3! 1,r 1`] },
  { name: 'pull', bpm: 100,
    one: 'A3 .5,n:A3- .25,f:A3- .25,C4 .5,n:D4 .5|E4 .5,n:D4 .5,C4 .5,n:A3 .5|A3 .5,n:A3- .25,f:A3- .25,C4 .5,n:D4 .5|E4 .5,n:D4 .5,C4 .5,n:A3 .5|D4 .5,n:D4- .25,f:D4- .25,E4 .5,n:G4 .5|A4t2 .5,n:G4 .5,E4 .5,n:D4 .5'
      + '|G4t2 .5,n:G4- .25,f:G4- .25,A4 .5,n:C5 .5|D5 .5,n:C5 .5,A4 .5,n:G4 .5|A4+f:D4 .5,n:C5 .5,D5 .5,n:E5 .5|G5+f:C5 1,E5+n:A4 1|>13-1 2|r 2',
    two: `${REST(2)}|A4 .5,D4 .5,E4 .5,A4 .5|A4 .5,D4 .5,G4 .5,D4 .5|G4 .5,A4 .5,A4 .5,C5 .5|D5 .5,C5 .5,A4 .5,G4 .5|C5 .5,D5 .5,D5 .5,E5 .5|G5 .5,E5 .5,D5 .5,C5 .5|D5 .5,E5 .5,G5 .5,C5 .5|C5 1,A4 1|r 2|r 2`,
    band: [`${REST(6)}|G5_< 2|-G5 2|-A5 2|-C6 1,-A5 1|-A5> 1,r 1|r 2`,
      'D3+A3 .5,A3u .5,A3 .5,D4 .5|A3 .5,A3u .5,A3 .5,D3 .5|D3+A3 .5,A3u .5,A3 .5,D4 .5|A3 .5,A3u .5,E3 .5,D3 .5|D3 .5,D3u .5,A3 .5,G3 .5|D3+A3 .5,G3 .5,A3 .5,D3 .5|G3 .5,G3u .5,A3 .5,A3u .5|D4 .5,C4 .5,A3h .5,G3 .5|D4 .5,C4 .5,D4 .5,E4 .5|G4 .5,G4u .5,E4h .5,E4u .5|r 2|r 2'] },
  { name: 'all', bpm: 104,
    one: [`${JOIN}|G4+n:C4 1,A4+n:A3 .5,n:C5 .5|E5+n:E4 1,D5+n:D4 .5,n:C5 .5|E5+n:E4 .75,f:E5- .25,D5+n:D4 .5,n:C5 .5|D5+n:D4 1,C5t2+n:C4 .5,n:G4 .5|A4t2+n:A3 1,C5+n:C4 .5,n:G4 .5|A3 2|r 2|${JOIN}`
      + '|r .5,n:D5 .5,E5+f:E4 .5,n:E5- .5|D5+f:D4 .5,n:E5 .5,E5+f:E4 .5,n:E5- .5|D5+f:D4 .5,n:E5 .5,E5+f:E4 .5,n:E5- .5|D5+f:D4 .5,n:D5- .5,C5t2+f:C4 .5,n:A4 .5|r .5,n:E4 .5,G4t2+f:G3 .5,n:E4 .5|G4+f:G3 .5,n:A4 .5,D5+f:D4 .5,n:C5^2~@.5 .5 1.5|r 1,D5+n:D4 .5,n:E5 .5|C5+n:C4 .5,f:D5 .25,f:C5 .25,A4t2+n:A3 .5,n:G4 .5'
      + `|${JOIN}|A4t2+n:A3 1,G4+n:G3 .5,n:G4- .5|A4+n:A3 .5,n:C5 .5,E5+n:E4 1|E5+n:E4 1.5,n:G5 .5|D5+n:D4 .5,n:C5^2~ 1,n:G4 .5|A3 2|r 2|${JOIN}|A4+n:A3 .5,n:A4- .5,A4t2+n:A3 .75,f:A4- .25|A4+n:A3 .5,n:A4- .5,A3/D4/A4 1|A3 2|r 2`,
      `${REST(7)}|n:*A4 2|${REST(3)}|n:A3_ 1,n:A3_ 1|n:A3_ 1,n:A3_ 1|n:A3_ 1,n:A3_ 1|n:A3_ 1,f:A3_ 1|n:A3_ 1,n:C4_ 1|n:C4_ 1,n:G3_ 1|n:C4_ 1,r 1|${REST(7)}|n:*A4 2|${REST(5)}|f:*D4+A4 2|r 2`],
    two: `${HEAVE}|${CALL}|${SWELL}|${HEAVE}|${HIGH}|${HEAVE}|${LINE}|${SWELL}|${HEAVE}|${END}`,
    band: [`r 2|r 2|r .5,G5^ .5,-A5 1|-C6 1,-A5 1|-E5 1,-G5 1|G5 1,-E5 1|-E5 1,-G5 1|/A5w 2|-A5> 1,r 1|r 2|r 2|A5_ 2|-A5_ 2|-A5_> 2|r 2|E5^ 1,-G5 1|-G5 2|-E5 1,-A5 1|/G5w> 2|r 2|r 2|r 1,E5^ 1|-A5 1,-C6 1|-A5 1.5,-C6 .5|-G5 1,-E5 1|/A5w 2|-A5> 1,r 1|r 2|r 2|A5 2|-A5 2|-A5w 2|-A5> 1,r 1`,
      `${CREW}|G3 .5,G3u .5,A3 .5,C4 .5|E4 .5,E4u .5,D4h .5,C4 .5|E4 .5,E4u .5,D4h .5,C4 .5|D4 .5,D4u .5,C4 .5,G3 .5|A3 .5,A3u .5,C4 .5,G3 .5|r 1,D4 .5,D4u .5|A3 .5,A3u .5,A3 .5,A3u .5|${CREW}|A3 1,A3 .5,A3u .5|D3 .5,A3 .5,A3 .5,A3u .5|D3 .5,A3 .5,A3 .5,A3u .5|D3 .5,D3u .5,A3 .5,A3u .5|A3 .5,A3u .5,G3 .5,G3u .5|G3 .5,D3 .5,D4 .5,C4 .5|C4 .5,C4u .5,D4 .5,E4 .5|C4 .5,G3 .5,A3 .5,G3 .5`
      + `|${CREW}|A3 .5,A3u .5,G3 .5,G3u .5|A3 .5,C4 .5,E4 .5,E4u .5|E4 .5,E4u .5,E4 .5,G4 .5|D4 .5,C4 .5,C4u .5,G3 .5|r 1,D4 .5,D4u .5|A3 .5,A3u .5,A3 .5,A3u .5|${CREW}|A3 .5,A3u .5,A3 .5,A3u .5|A3 .5,A3u .5,D3+A3 1|D3+A3 .5,A3u .5,D4 .5,A3 .5|D3+A3! 1,r 1`] },
  { name: 'catch', bpm: 100,
    one: ['>1-13 2|r 2|A3/D4/A4 1,r 1|A3/D4/A4 1,r 1|>13-1 2|r 2|A3/D4/A4w 2|r 2', 'r 2|r 2|r 1,n:D4 .5,n:D4- .5|r 1,n:D4 .5,n:D4- .5|r 2|r 2|r 2|r 2'],
    two: `r 2|D4+A4 1,A4 .5,A4 .5|D4+A4 1,A4 .5,A4 .5|D4+A4 1,A4 .5,A4 .5|r 2|r 2|D3+A3 2|r 2`,
    band: ['r 2|r 2|r 2|r 2|A5_ 2|-A5_w 2|-A5_> 2|r 2', 'r 2|D3+A3 1,A3 .5,A3u .5|D4 .5,D4u .5,A3! 1|D4 .5,D4u .5,A3! 1|r 2|r 1,A3 .5,A3u .5|D3+A3! 2|r 2'] },
] });
return [EDO, TORYANSE, SORAN];
}

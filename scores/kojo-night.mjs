// Kōjō no Tsuki, a night at the ruin: a second piece for two kotos on Taki's tune, written for this project. It follows the pictures of the poem; kojo-night.md tells the story and where its ideas come from.
import { piece } from './notation.mjs';
// The tune: Rentarō Taki, 1901, in its first print with the E sharp (the one in docs/game-core.js). Everything else is ours.
// Koto 1 keeps the tuning of the game's Kōjō no Tsuki. Koto 2 has a whole low octave and five high strings for its harmonics: D3 E3 F#3 G3 A3 B3 C#4 D4 F#4 A4 B4 C#5 D5.
// The tune has four lines of two bars. All of it is heard in one piece only at the end. Before that: its first notes as a question, its first half shared between harmonics and the plain voice, the same half in a warm major colour (the banquet), its second half over a hammering second koto (the camp), and pieces of it in the wind.
const CASTLE = [59, 54, 55, 59, 61, 62, 64, 65, 66, 67, 71, 73, 74], MOON = [50, 52, 54, 55, 57, 59, 61, 62, 66, 69, 71, 73, 74];
export default piece({ id: 'kojo-night', title: 'Kōjō no Tsuki, a night at the ruin', by: 'Tune: Rentarō Taki, 1901. Piece for two kotos written for this project.', about: 'Night falls, the moon rises, and the stones remember: a banquet in spring, a camp in autumn. Then only wind and vines, and the same moon as ever. The whole tune comes at the end.', strings: CASTLE, second: MOON, taste: [8, 0, 7], tuneIn: 'moon', sections: [
  { name: 'night', title: 'Night falls on the stones', about: 'One low note, and silence. Koto 2 puts a D under the F♯, so that nobody knows yet whether this is sad or not. Wind (a scrape). The first notes of the tune, slowly, as a question that stops on C♯.', bpm: 48,
    one: ['F#3 4|B3 2,r 2|F#4 1,F#4 1,B4 2|C#5 2,r 2', 'r 4|r 2,~G3 2 1|r 4|r 2,n:F#4° 1,n:B4° 1'],
    two: 'r 2,D3_ 2|r 1,F#3_ 1,D3_ 2|B3_ 1,r 1,D4_ 1,F#4° 1|F#3_ 2,C#4_ 1,r 1' },
  { name: 'moonrise', title: 'The moon rises', about: 'The moon is koto 2: it begins each line of the tune in harmonics, over a tremolo of koto 1 like light on the stones. Koto 1 finishes each line in its plain voice, the first with the push from E♯ up to F♯. Then harmonics climb, and a slide opens the memory.', bpm: 54,
    one: ['B3 4|G4 .5,G4 .5,F#4 .5,F4^1@.5 1.5,r 1|F#3 4|G4 .5,E4 .5,F#4 .75,n:F#4 .25,B3+n:s1 2|B3 2,D4 2|>1-13 2,r 2', 'n:*F#4 4|r 4|n:*B4 4|r 4|n:F#4°+f:B4° 2,n:B4°+f:D5° 2|r 4'],
    two: 'F#4° .5,F#4° .5,B4° .5,C#5° .5,D5° .5,C#5° .5,B4° 1|G3_ 1,r 1,F#3_ 1,C#4_ 1|F#4° .5,F#4° .5,B4° .5,C#5° .5,D5° .5,C#5° .5,B4° 1|E3_ 1,F#3_ 1,B3_ 2|D3_ 1,A3_ 1,F#4° 1,A4° 1|A3 1,C#4 1,A4 2' },
  { name: 'spring', title: 'Spring, long ago: the banquet', about: 'The same half of the tune, but remembered: in thirds and sixths over major chords, with koto 2 skipping like a dance. The harmonics after the first line are the moon in a cup. The last note falls back to B minor.', bpm: 72,
    one: ['F#4+n:D4 .5,F#4 .5,B4+n:G4 .5,C#5 .5,D5+n:F#4 .5,C#5 .5,B4+n:G4 1|G4+n:B3 .5,G4 .5,F#4+n:D4 .5,F4 .5,F#4+n:D4 1,n:F#4° .5,n:B4° .5|F#4+n:D4 .5,F#4 .5,B4+n:G4 .5,C#5 .5,D5+n:F#4 .5,C#5 .5,B4+n:G4 1|G4+n:B3 .5,E4 .5,F#4+n:D4 .75,f:F#4 .25,B3+n:s1 2',
      'r .75,f:D4_ .25,r .75,f:D4_ .25,r .75,f:D4_ .25,r 1|r .75,f:D4_ .25,r 3|r .75,f:D4_ .25,r .75,f:D4_ .25,r .75,f:D4_ .25,r 1|r .75,f:B3_ .25,r 3'],
    two: 'D3 .75,A3 .25,G3 .75,B3 .25,F#3 .75,A3 .25,G3 .75,D4 .25|G3 .75,D4 .25,F#3 .75,D4 .25,D3 .75,A3 .25,F#4_ .5,D4_ .5|D3 .75,A3 .25,G3 .75,B3 .25,F#3 .75,D4 .25,G3 .75,B3 .25|G3 .75,B3 .25,A3 .75,C#4 .25,B3 1,F#3 1' },
  { name: 'cups', title: 'The cups go round', about: 'A little faster. The kotos hand the tune to each other bar by bar: koto 2 has a bar, firmly, and koto 1 keeps the dance going under it; koto 1 answers; koto 2 again, softly this time; koto 1 ends it.', bpm: 80,
    one: ['D4 .5,n:F#4_ .5,G3 .5,n:F#4_ .5,F#3 .5,n:F#4_ .5,G3 .5,n:D4_ .5|G4+n:B3 .5,G4 .5,F#4+n:D4 .5,F4 .5,F#4+n:D4 1,r 1|D4 .5,n:F#4_ .5,G3 .5,n:F#4_ .5,F#3 .5,n:F#4_ .5,G3 .5,n:B3_ .5|G4+n:B3 .5,E4 .5,F#4+n:D4 .75,f:F#4 .25,B3+n:s1 2',
      'r .75,f:B3_ .25,r .75,f:D4_ .25,r .75,f:B3_ .25,r 1|r 4|r .75,f:B3_ .25,r .75,f:D4_ .25,r .75,f:B3_ .25,r 1|r 4'],
    two: 'F#4! .5,F#4! .5,B4! .5,C#5! .5,D5! .5,C#5! .5,B4! 1|G3 .75,D4 .25,F#3 .75,D4 .25,D3 .75,A3 .25,D4_ .5,F#4_ .5|F#4_ .5,F#4_ .5,B4_ .5,C#5_ .5,D5_ .5,C#5_ .5,B4_ 1|G3 .75,B3 .25,A3 .75,C#4 .25,B3 1,F#3 1' },
  { name: 'frost', title: 'Autumn: frost on the camp', about: 'Cold. Koto 2 only knocks on two notes, B and F♯. Over it the wild geese call, each call a falling third: one, then two. Frost crackles (scrapes).', bpm: 76,
    one: ['r 2,D5+n:D4 .5,B4 1.5|D5+n:D4 .5,B4 .5,r 1,B4+n:B3 .5,F#4 1.5', '~G3 2 2,r 2|r 4'],
    two: 'B3 .5,F#4 .5,B3 .5,F#4 .5,B3 .5,F#4 .5,B3 .5,F#4 .5|B3 .5,F#4 .5,B3 .5,F#4 .5,B3 .5,F#4 .5,B3 .5,F#4 .5' },
  { name: 'camp', title: 'The camp', about: 'Faster. Koto 1 drums on single strings: the sigh of the tune, F♯ G F♯ E♯, pressed into a march, then climbing. Then the third line of the tune in octaves, while koto 2 hammers on.', bpm: 88,
    one: ['F#4 .25,f:F#4 .25,n:F#4 .25,f:F#4 .25,G4 .25,f:G4 .25,n:G4 .25,f:G4 .25,F#4 .25,f:F#4 .25,n:F#4 .25,f:F#4 .25,F4 .25,f:F4 .25,n:F4 .25,f:F4 .25|F#4 .25,f:F#4 .25,n:F#4 .25,f:F#4 .25,G4 .25,f:G4 .25,n:G4 .25,f:G4 .25,B4 .25,f:B4 .25,n:B4 .25,f:B4 .25,D5 .25,f:D5 .25,n:D5 .25,f:D5 .25|D4+n:D5 .5,n:D4 .5,C#4+n:C#5 .5,n:B3 .5,G4+n:G3 .75,f:G4 .25,F#4+n:F#3 1|E4 .5,n:F#4 .5,G4+n:G3 .75,f:G4 .25,F#4+n:F#3 1,r 1',
      'r 4|r 4|r 4|r 3,~G3 1 1'],
    two: 'B3 .5,F#4 .5,B3 .5,D4 .5,B3 .5,F#4 .5,C#4 .5,C#4 .5|B3 .5,F#4 .5,B3 .5,D4 .5,G3 .5,D4 .5,B3 .5,F#4 .5|B3 .5,F#4 .5,F#3 .5,F#4 .5,G3 .5,D4 .5,F#3 .5,C#4 .5|E3 .5,B3 .5,G3 .5,B3 .5,F#3 .5,C#4 .5,F#3 .5,C#4 .5' },
  { name: 'swords', title: 'Swords in the moonlight', about: 'Faster still: the last line in octaves and chords. It breaks off on the low B, and a slide over all strings asks where that light has gone.', bpm: 100,
    one: 'F#4+n:F#3+f:B3 .5,n:F#4 .5,B4+n:B3 .5,n:C#5 .5,D5+n:D4+f:F#4 .5,n:C#5 .5,B4+n:B3 1|G4+n:G3 .5,n:E4 .5,F#4+n:F#3 .75,f:F#4 .25,B3+n:s1 1,>1-13 1',
    two: 'B3! .5,F#4 .5,B3 .5,F#4 .5,B3! .5,F#4 .5,B3 .5,F#4 .5|E3 .5,B3 .5,F#3 .5,C#4 .5,B3! 1,r 1' },
  { name: 'ruin', title: 'Now: vines on the wall, wind in the pines', about: 'Very slow. Nothing answers. Wind (scrapes), the sigh G F♯, the E♯ pushed up once more, a tremolo on two strings like the storm in the pines while koto 2 steps down like stones; E F♯ G, and the G sinks (a pull).', bpm: 50,
    one: ['r 2,G4 1,F#4 1|F4^1 3,r 1|B3 4|E4 1,F#4 1,G4v1 2|F#4 2,r 2', '~G3 2 2,r 2|r 4|n:*F#4+B4 3,r 1|r 4|r 2,~G3 2 1'],
    two: 'D3_ 2,r 2|C#4_ 1,r 1,F#3_ 2|B3 1,A3 1,G3 1,F#3 1|E3_ 1,r 1,G3_ 1,B3_ 1|F#3_ 1,C#4_ 1,r 2' },
  { name: 'moon', title: 'The moon is the same', about: 'Now the whole tune, once, plain and quiet, in koto 1. Normal adds a slow bass that moves against the tune, Every note fills it in. Koto 2 is the moon again: harmonics on every beat, a low note under each bar.', bpm: 56,
    one: ['F#4 .5,F#4 .5,B4 .5,C#5 .5,D5 .5,C#5 .5,B4 1|G4 .5,G4 .5,F#4 .5,F4^1@.5 1.5,r 1|F#4 .5,F#4 .5,B4 .5,C#5 .5,D5 .5,C#5 .5,B4 1|G4 .5,E4 .5,F#4 .75,n:F#4 .25,B3+n:s1 1,r 1|D4 .5,D4 .5,C#4 .5,B3 .5,G4 .75,n:G4 .25,F#4 1|E4 .5,F#4 .5,G4 .75,n:G4 .25,F#4 1,n:F#4°+f:B4° 1|F#4+n:F#3 .5,F#4 .5,B4+n:B3 .5,C#5 .5,D5+n:D4 .5,C#5 .5,B4+n:B3 1|G4 .5,E4 .5,F#4 .75,n:F#4 .25,B3+n:s1 2',
      'n:D4_ 1,f:G3_ 1,n:F#3_ 1,f:B3_ 1|n:G3_ 1,f:D4_ 1,n:C#4_ 1,f:F#3_ 1|n:B3_ 1,f:G3_ 1,n:D4_ 1,f:B3_ 1|n:G3_ 1,n:F#3_ 1,r 2|n:B3_ 1,f:F#3_ 1,n:G3_ 1,f:B3_ 1|n:G3_ 1,f:B3_ 1,n:F#3_ 1,r 1|r 4|n:G3_ 1,n:F#3_ 1,r 2'],
    two: 'B3_ 1,D5° 1,F#4° 1,D5° 1|G3_ 1,B4° 1,C#4_ 1,F#4° .5,C#5° .5|D3_ 1,B4° 1,D5° 1,F#4° 1|E3_ 1,C#4_ 1,B3_ 1,F#4° .5,B4° .5|D3_ 1,A3_ 1,B4° 1,D5° 1|E3_ 1,B3_ 1,F#3_ 1,D5° 1|B3 .5,F#4 .5,D4 .5,F#4 .5,B3 .5,F#4 .5,D4 .5,B4° .5|E3_ 1,F#3_ 1,B3_ 1,F#4° 1' },
  { name: 'end', title: 'The last light', about: 'Harmonics climb once more over two low notes. Koto 2 puts its D under them, as at the beginning. One low chord, and a single high harmonic stays.', bpm: 48,
    one: ['F#3 2,B3 2|B3+n:F#3 4', 'n:F#4°+f:B4° 2,n:B4°+f:D5° 2|r 4'],
    two: 'r 2,D3_ 2|r 2,F#4° 2' },
] });

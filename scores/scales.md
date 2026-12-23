# Japanese scales, and the one note that modern pieces raise

Notes for composing. Short version: the old koto tunings have two half steps in every octave and sound dark. A plain pentatonic minor has none and sounds open. Many modern pieces sit between the two: they keep one half step and open the other. That is the "a bit brighter, more fun, still melancholic" sound.

## 1. The building block: three notes inside a fourth

Fumio Koizumi describes Japanese melody not by octaves but by pairs of fixed notes a fourth apart ("nuclear tones"), with one movable note between them. There are four kinds, named after the music they are typical of. Steps are counted in half tones, going up.

| Kind | Steps | On A | Where it lives |
|---|---|---|---|
| Miyako-bushi | 1 + 4 | A B♭ D | City music of the Edo period: koto and shamisen |
| Ritsu | 2 + 3 | A B D | Court music; the oldest layer |
| Min'yō | 3 + 2 | A C D | Folk song |
| Ryūkyū | 4 + 1 | A C♯ D | Okinawa |

A study that counted these in folk songs adds that the miyako-bushi kind grew out of the ritsu kind: the middle note sank from a whole step above the lower note to a half step. Raising it again is going back, not something foreign.

## 2. A scale is two of them

Put one on A to D and one on E to A, and there is a five-note scale.

| Lower + upper | Notes | Half steps | Known as |
|---|---|---|---|
| Miyako + miyako | A B♭ D E F | 2 | The in scale. Hirajōshi and kumoijōshi are tunings of it |
| Min'yō + min'yō | A C D E G | 0 | The min'yō scale: pentatonic minor |
| Ritsu + ritsu | A B D E F♯ | 0 | The ritsu scale |
| Miyako + min'yō | A B♭ D E G | 1 | Mixed (in Western lists "in-sen") |
| Min'yō + miyako | A C D E F | 1 | Mixed: pentatonic minor with its top note a whole tone lower |
| Ritsu + miyako | A B D E F | 1 | Mixed |

The three mixed rows are the sound in question. Seen from the old tuning, one note went up, by a half tone (B♭ to B) or a whole tone (B♭ to C, F to G). Seen from pentatonic minor, one note went down. Either way exactly one half step is left: enough for the ache, with the rest of the scale open.

The mix is old, too. The in scale is usually given with two extra notes, a whole tone below each fixed note, which melodies take on the way up and leave on the way down. A tuning cannot do both at once, so a modern piece that wants the higher note tunes a string to it.

## 3. What the pieces at hand do

From the tunings printed on the sheets that were worked with in this project (the pieces themselves are not in this repository):

- The traditional pieces and the pieces for learners are plain hirajōshi: two half steps in every octave.
- One well-known modern solo is hirajōshi with a single string raised a whole tone, B♭ to C, in the low octave only. Down there the three notes A C D are the folk kind; higher up the half step stays.
- One modern duet is tuned C D F G A♭ throughout: G A♭ C is the city kind, D F G the folk kind. That is the row "miyako + min'yō" above.
- Arrangements of Western-style tunes use all seven notes of a minor scale, or for major tunes nogijōshi, which has no half step at all.

## 4. The scales of the game, in these words

| Scale in `docs/scales.js` | What it is |
|---|---|
| Hirajōshi, Miyako-bushi | Miyako + miyako: two half steps |
| Miyako-bushi from A (Tōryanse) | The same, and a sixth string to the octave: the G a whole tone below the A, the extra note of section 2 |
| Nogijōshi, Skip four and seven | No half step (the same five notes as pentatonic minor, started elsewhere) |
| Light and shade (Zui Zui Zukkorobashi) | Has both forms of two notes, F and F♯, C and C♯: the song itself mixes the kinds |
| Castle minor (Kōjō no Tsuki) | Seven strings to the octave for a Western tune |

Taki's tune in these words: its lower half moves on B C♯ D E, plain minor. Its upper half is F♯ G B and never touches A, which is the city kind, half step and gap. So the sadness of the tune sits in the G.

## 5. What follows for our pieces

- The tune fixes the G while it sings. The freedom is around it: in koto 2, between the lines, in introductions. There an A in place of the G (F♯ A B, the folk kind) is the brighter sound, and going back to G is the shadow.
- `kojo-night` already does a little of this: koto 2 has both G and A in its low octave and only A above, and the banquet scene leans on the A. It was done by ear for the major colour, not by this rule.
- A piece of our own that is not tied to a seven-note tune can take a mixed tuning from the table in section 2. `ameagari` is that piece: Hirajōshi with B♭ raised to C, which is the row "miyako + min'yō" with D E♭ G and A C D. Its pushes bring back what the tuning left out: A pushed up to B♭ is the old dark note, now only touched, and E♭ pushed up to F opens the second half step for a moment.

## Hearing it

A recording made for these notes plays the same fingering five times on five tunings: hirajōshi; with B♭ raised to C; with E♭ raised to E; with both raised (pentatonic minor on D); nogijōshi. It is not in the repository; `scores/render.mjs` shows how such a file is made.

## Sources

- Koizumi's nuclear tones: Liam Hynes-Tawa's translation in Music Theory Online 30.4, mtosmt.org/issues/mto.24.30.4/mto.24.30.4.hynestawa.html
- The four kinds with their steps, and miyako-bushi growing out of ritsu: "Regional Classification of Traditional Japanese Folk Songs from Southwest Regions", dh-abstracts.library.virginia.edu/works/3837, and the related study on cambridge.org
- The in scale with its two extra notes: en.wikipedia.org/wiki/In_scale
- Hirajōshi as a tuning, not a scale: en.wikipedia.org/wiki/Hirajōshi_scale

Read on 2026-12-21. The table in section 2 and the reading of Taki's tune are our own working-out from these.

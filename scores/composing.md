# How a piece is built here: the tune first, then one kind of thing at a time

Notes on method, and Ameagari as the worked example. Ameagari was first written in one go, tune and ornaments together. For these notes it was taken apart into the stages below, each stage was checked against its rule, and what failed was changed. The next piece is to be written this way from its first note. Each stage can be heard by itself:

```
node scores/render.mjs ameagari out.wav stage=1      (1 to 5; add two numbers for a stretch in seconds)
```

## 1. What was read

**How a tune is built (Western teaching, which fits any tune that is meant to be remembered).**
- The smallest idea is a motif, a few notes with a rhythm of their own. A tune states it, repeats it, changes it.
- A phrase ends in a resting place, like a comma or a full stop.
- Two common shapes of eight bars. A *sentence*: an idea of two bars, the idea again (changed or moved), then four bars that break it up and drive to the close. A *period*: two phrases that begin alike; the first ends open, like a question, the second ends closed, like its answer.
- The line has a shape. Small steps are smooth, leaps stand out. A tune usually has one highest note, and it comes late, not at the start.
- Moving a motif to another pitch keeps its shape and builds tension.

**How Japanese music shapes time.**
- Jo-ha-kyū: begin slowly, break into movement, end quickly. It holds for a whole programme, a piece, a part, a phrase, even a single note. In court music the opening has no fixed beat and the later parts have one.
- Ma: the pause is part of the music, and the space between two events deserves as much care as the events.
- Where a melody rests: on the fixed notes a fourth apart (see `scales.md`), not on a keynote with a chord under it.

Sources are at the end. None of them is about ornaments in koto music; where to put those comes from what the user said about how players shape these pieces, and from our own rules below.

## 2. The five stages

Each stage adds one kind of thing and is checked before the next begins. A later stage may not repair an earlier one: if the tune does not hold by itself, more ornaments will not save it.

| Stage | What is added | The rule | The check |
|---|---|---|---|
| 1. The tune | Koto 1, one note at a time, no ornaments | A motif; eight bars as a sentence or a period; phrases end on the fixed notes of the tuning; one highest note, after the middle; a breath at each phrase end | Sing it. Is the second half an answer to the first? Is every bar needed? |
| 2. The second koto | Koto 2 | Its low notes are the fixed notes at the starts and ends of phrases. It moves when the tune holds and holds when the tune moves. Where the tune bends a note, koto 2 has the bent pitch as a plain note | No bar where both rest or both run. No second or seventh struck together (`check.mjs`) |
| 3. The right hand | Rolled chords, back-strokes, runs and fills, octaves | A rolled chord opens a phrase or marks the highest note, nowhere else. A back-stroke repeats a note just before the next beat. Runs go over neighbouring strings | The tune must still be heard at once. Count: about one such thing in every bar, not more |
| 4. The left hand | Pushes, pulls, quick touches, sways | A push for a note the tuning does not have, on a note that matters. A pull only where the piece is slow. A touch on a note that comes twice. A sway on the long note that ends a phrase. Never on strings 11 to 13 | A second and a half between two things the player's left hand has to do. The koto does touches and sways itself |
| 5. Colour | Harmonics, tremolos, slides, a bass in koto 1 | Harmonics answer in the rests. A tremolo is a long note that must not die. A slide joins two parts | Does the piece still breathe? Take out what fills a pause that was good |

Loudness is not a stage. Players read these pieces from sheets that give hardly any, so the notes of a tune are equally strong and only back-strokes, tremolos and slides are a little softer.

The levels of the game come out of the stages nearly by themselves: Easy is stage 1 with the slides, Normal adds the octaves, harmonics and tremolos, Every note the back-strokes and runs.

## 3. Ameagari, stage 1: its tune

Eight bars, a period. Fixed notes of the tuning: G, D and A; between them the open step A C D and the half step D E♭ G.

| Bars | Notes | What it is |
|---|---|---|
| 1 to 2 | D C A G, then A C D E♭ D | The motif: a fall through the open notes, then a climb that ends with the half step above D. Rests on D |
| 3 to 4 | G A G D, then E♭ D | The answer in the low octave, slower. Its A and its E♭ are the two notes that will be pushed in stage 4. Ends on D: open, a question |
| 5 to 6 | D C A C, then D E♭ G E♭ D | The motif again, but now it climbs past the E♭ to the high G, the one highest note, in bar 6 of 8 |
| 7 to 8 | C A G A G, then D E♭ G | The answer again, and this time it closes on G: rising through the half step, which is why the end sounds like clearing and not like falling asleep |

Checked against the rules: two phrases that begin alike, the first ending on D and the second on G; the highest note once, three quarters of the way. Inside a phrase the line moves over neighbouring strings, except the fourth down to D in bars 3 and 7 and the jump to the high G, and after each of these it turns back. Nothing was changed after this check. The hopping tune of the fast part is the motif's four notes turned into an arch, G A C D C A G.

## 4. Ameagari, stages 2 to 5

- **Stage 2.** Koto 2 rolls chords in eighths under the long notes of the tune, with a low G at the start of bars 1, 5 and 6. In bar 3 it plays B♭ at the moment the tune's A is pushed up to B♭, and in bar 4 an F under the pushed E♭. **Changed after the check:** in bars 2, 6 and 7 the tune itself runs in eighths at the start of the bar, and koto 2 ran with it. It now holds one long note there.
- **Stage 3.** Rolled chords on bars 1 and 5, where the two phrases begin, and on the high G in bar 6. Four back-strokes, each on the last quarter of a beat before the line moves on. In the fast part the right hand gets its runs of three neighbouring strings.
- **Stage 4.** Three pushes: A up to B♭ in bars 3 and 7, let go again, and E♭ up to F in bar 4, held. Five touches, three of them on a note that a back-stroke then repeats. Sways on the notes that end bars 3, 5, 6 and 8. The pulls are only in the slow parts before and after.
- **Stage 5.** Two harmonics at the end of bar 4, in the breath of the tune. A bass in koto 1 for Normal. In the last part the final G becomes a tremolo.

In numbers, for the tune's eight bars: 34 plucks at stage 1, 97 with koto 2, 111 with the right hand's ornaments, the same 111 with the left hand's (they add no plucks, only movement), 124 at the end.

## 5. For the next piece

Write stage 1 for the whole piece and listen to it alone before anything else is added. The pieces written before these notes were not made this way: their ornaments came together with their notes, and the first three have few.

## Sources

Read on 2026-12-21.
- Motif, phrase, sentence, period: milnepublishing.geneseo.edu/fundamentals-function-form/chapter/35-sentences-and-periods; jan.ucc.nau.edu/krr2/formsegments.html; courses.lumenlearning.com/music-app-rford/chapter/phrase-period
- Contour, steps and leaps, the highest note: nerd.wwnorton.com (The Structure of Melody); courses.lumenlearning.com/music-app-rford/chapter/melody-an-overview
- Moving a motif: dummies.com, "Building melodies using motifs and phrases"
- Jo-ha-kyū: en.wikipedia.org/wiki/Jo-ha-kyū; gagaku.stanford.edu/en/theory/form; noh.stanford.edu/form
- Ma: Esipova, "Jo-ha-kyū and ma", journal-otmroo.ru (abstract); asianstudies.org

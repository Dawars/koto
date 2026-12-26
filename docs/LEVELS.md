# Make your own level

A level is one file. Four kinds work in the game:

- **A song from the [song editor](editor.html)** (`.koto.json`): the easiest way. Draw the notes, press "Save as a file", and give that file to the game or to a friend. It plays just as with "Try it in the game" there.
- **MIDI** (`.mid`) and **MusicXML** (`.musicxml`, `.xml`, `.mxl`), as music programs export them. The game chooses a koto tuning and puts each note on a string. Notes that do not fit are left out, and the game says how many.
- **A file written by hand** (`.json`), below, for example by a script of your own. Like the editor, it lets you choose the tuning and use every technique.

**On a computer:** drag the file onto the game. **On a phone or tablet:** save the file on the device, then press "Add a level" beside the list of songs and choose it.

The level stays in that browser and is sent nowhere. It has all three difficulties and a best score, but gives no petals. To change it, edit the file and add it again: the same `title` and `by` replace the older one.

Only share music you may share: your own, or tunes that are old enough to be free.

## Example

```json
{
  "title": "Small example",
  "by": "Your name",
  "about": "One of every technique.",
  "bpm": 80,
  "scene": "moon",
  "tuning": { "strings": [62, 55, 57, 58, 62, 63, 67, 69, 70, 74, 75, 79, 81] },
  "notes": [
    { "t": 0.5, "s": 7 },
    { "t": 1.25, "s": 7 },
    { "t": 2.0, "s": 8, "beats": 2 },
    { "t": 2.0, "s": 1, "low": true },
    { "t": 3.5, "s": 6, "tech": "push" },
    { "t": 5.0, "s": 7, "tech": "pull" },
    { "t": 6.5, "s": 9, "tech": "harmonic" },
    { "t": 8.0, "s": 9, "tech": "tremolo", "len": 1.8 },
    { "t": 10.5, "s": 12, "to": 0, "tech": "slide", "len": 1 },
    { "t": 12.5, "s": 1, "tech": "rub" },
    { "t": 13.5, "s": 4, "beats": 4 }
  ]
}
```

## The level

| Field | Meaning |
|---|---|
| `title`, `by`, `about` | Shown in the list of songs. Up to 60, 80 and 160 letters |
| `bpm` | Quarter notes in a minute. It decides which notes count as long or quick |
| `tuning.strings` | The 13 strings as MIDI numbers (62 is the D above middle C), string 1 first. Each from 50 to 87 |
| `notes` | At most 5,000, within 15 minutes |
| `scene` | Optional background: a name from `SCENES` in `looks.js`, such as `sakura`, `moon`, `castle`, `snow` |
| `tune` | Optional: `[from, to]` in seconds, what sounds when the level is chosen |
| `parts` | Optional: `[0, 30, 62]`, the seconds where parts I, II and III start |
| `dynamics` | Optional: `[[0, "mp"], [20, "f"]]`, how loud from when on, `pp` to `ff`. With `true` as a third value it changes evenly until the next mark |
| `second` | Optional second koto that plays by itself: `{ "tuning": …, "notes": … }` |

## A note

| Field | Meaning |
|---|---|
| `t` | When, in seconds |
| `s` | Which string, from **0** (string 1, farthest away) to **12** (string 13, nearest) |
| `g` | How strong, 0 to 1. Left out: 0.5 |
| `beats` | How long, in quarter notes. Long notes are held. Left out: until the next note |
| `low` | `true` for accompaniment. On Easy the koto plays it |
| `koto` | Levels on which the koto plays this note by itself, such as `"easynormal"` |
| `tech` | See below. Left out: a plain pluck |
| `bare` | Only for a plain pluck: `"left"` or `"right"`, the hand that plucks with a bare finger instead of a pick. It sounds softer and rounder. The player taps it like any other note |
| `along` | How many centimetres further along the string than usual it is plucked, towards the bridge: 10 is round and soft, 20 dark and hollow (short, high strings need half of that); -4 is close to the end bridge, hard and bright. From -5 to 40, not for a scrape. The player taps the ring like for any other note, and the sound comes by itself |

| `tech` | Meaning | Its own fields |
|---|---|---|
| `push` | Pluck, then push the string: the note rises | `depth` in half tones (2), or `curve` as `[[seconds, half tones], …]` |
| `pull` | Pluck, then pull: the note sinks and comes back | `depth` (1), or `curve` |
| `pushed` | Already pushed when it is plucked | `start` in half tones (2) |
| `harmonic` | Touched in the middle, sounds an octave higher | |
| `tremolo` | Quick strokes | `len` in seconds; `strings` for two at once, such as `[6, 9]` |
| `slide` | Over all strings from `s` to `to` | `to`, and `len` in seconds (1) |
| `rub` | A short scrape on this string and the next | |

If something is wrong, the game names the note and the field.

## Hand movements on the big screen

`gesture` is an optional direction for the animated player. Keep all the usual notes, times, strings, bends and rolls. The direction adds no sound or extra tap. The file uses string numbers 0 through 12.

| On the note | What to write |
|---|---|
| A single stroke | `thumb`, `index`, `middle` or `plain`. The last keeps the ordinary planner and breaks an inferred group. |
| Three neighbouring strings, near to far | Put `kororin` on the first to include a deliberate, evenly spaced practice figure. Quick, bouncing and linked triples are recognized by their timing and neighbours. |
| A return on the same string | Put `sukui` on the second note. A preceding thumb stroke or the thumb of a pinch must fit. |
| Two notes sounded together | `pinch` requests thumb and index on close pairs. `kakizume` requests one middle pick across neighbours. `namigaeshi` brushes them with an opening hand. |
| Alternating or broken chords | `split` starts a separated pinch. `three` starts a three-finger arpeggio. `toteIndex` requests the index variant on alternating octave figures. |
| Directed sweeps | Start with `hikiren` or `nagashizume` when a written sweep skips strings. `uchizume` taps and rebounds. |
| A note with `tech` set to `rub` | `chirashizume` shows one pick. `waren` uses the pair. `surizume` travels out and returns within the written `busy` time, with a minimum of half a second at normal speed. |
| Left hand | `keshizume` touches the string beside the bridge. `damp` stops it at the midpoint. Use `snap` with `bare` set to `left` for a stronger release. |

For a court phrase set `court` on each participating note to `shizugaki`, `hayagaki` or `musubute`. This frames the phrase with *keisoku*. Write its actual rhythm and strokes. Use `kozume`, `kaeshizume`, `sawaru`, `ren` or `nijuren` on the relevant strokes. Mark both runs of a double ren. For Okinawan techniques and the exact shape and timing rules see [Checking the hand gestures](../reports/Checking%20the%20hand%20gestures.md).

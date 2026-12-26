# The Hungarian Route

Four old Hungarian folk songs, each a piece of its own for two kotos, and *Lánchíd* (`show/lanchid.md`), in which all four meet. Written by Codex on 26 December 2026, with the user; taken into the game on the same day. The notes are in `../docs/hungarian.js`, the way they are played alone in `../docs/singing.js`, the words in `../docs/lyrics.js`, and the route itself in `../docs/hungary.js`.

They are Hungarian tunes laid out by the rules of our Japanese pieces, not copies of anything that is played in Japan. Written by rule and calculation; nobody has played them on instruments yet.

## The songs

| Stop | Song | Written down by | Length | What it is about, musically |
|---|---|---|---|---|
| 1 | *Csillagok, csillagok* | Béla Bartók, Keszthely, 1906 | 1:23 | wide harmonics, answers of three bars |
| 2 | *A Vidrócki híres nyája* | Zoltán Kodály, Szuha, 1923 | 1:07 | three beats, bent calls, rests |
| 3 | *A csitári hegyek alatt* | Zoltán Kodály, Alsócsitár, 1914 | 1:39 | long lines, answered an octave away |
| 4 | *Erdő, erdő* | Vilmos Seemayer, Berzence, 1935 | 0:55 | short strokes of a dance against the shamisen |
| 5 | *Lánchíd* | all four | 2:29 | the showpiece |

Tunes and words are traditional. The tunes are those of `show/lanchid.mjs`, compared once more, note for note, with the written versions in the articles about the songs in Hungarian Wikipedia (26 December 2026). The words are from the same articles, with the syllables as they stand under the notes there. *Erdő, erdő* begins "de magas a teteje" here, as the user knows it; the written version has the dialect form "magos". Anything new, a second verse for instance, has to be checked against a written source in the same way: the user knows these songs by heart.

## How each is built
An opening · the song, its lines given from koto to koto · four bars for the instruments · the song again with the parts exchanged (*Csillagok* and *Csitári*: its second half) · an ending. Both kotos have the same thirteen strings, so nothing is tuned in between: D F G A C, the five notes of many old songs of both countries, and an E. Notes without a string (B, B flat) are pressed. Flute or shamisen only accompany.

## Alone
In a room the two kotos trade the tune. A player alone keeps it, and the second koto has everything around it. The rules are the user's, from trying *Csillagok*:

- **Easy** is the plain tune, every sung note, without ornaments; **Normal** adds a few, **Hard** more.
- A long note is held because it is sung long. It does not sway.
- A short syllable before a long one is a light tap, and the weight comes on the long one.
- Of two equal long notes at the end of a line the first is held, and the second rings.
- What the player does not have the koto plays, so the rhythm of the song is always complete.

*Csillagok* is exactly the version the user tried with Codex. In the other three the tune, the holds and the plain Easy follow the same rules; pushes and pulls for the player on Normal and Hard (`swell` in `singing.js`) have only been written for *Csillagok*.

*Erdő, erdő* is so quick that on Easy the koto keeps every second note of its running lines.

| Notes to play alone | Easy | Normal | Hard |
|---|---|---|---|
| Csillagok, csillagok | 91 | 102 | 122 |
| A Vidrócki híres nyája | 79 | 88 | 108 |
| A csitári hegyek alatt | 111 | 122 | 156 |
| Erdő, erdő | 56 | 83 | 121 |

## The words on the big screen
Where a line is sung, `lyrics.js` shows it, and each syllable turns red with its note. The second time round *Vidrócki* and *Erdő* have their second verse, and *Csillagok* and *Csitári* their last two lines again. In *Lánchíd* the words come with each of the four songs, and twice more with *Erdő* near the end; its last bars have no words, as the tune is broken up there.

## Checked
`../docs/test/hungary.test.mjs`: that every syllable stands on its note, that each hand needs at most two fingers, three to eight strings apart, on every level, and that the solo version of *Csillagok* is what the user tried.

**Bent notes and koto 2 (26 December 2026).** Played alone, koto 2 never holds the string of a note that the left hand is bending: beside the bent note its old pitch is a half or a whole tone away. A note plucked together with it is left out where another one keeps the beat, and a note plucked during the bend moves to the string of the tone the tune has reached (`clear` in `docs/singing.js`). Before that, the push 14 seconds before the end of *Csillagok* on Hard (D to E) sounded against a D of koto 2.

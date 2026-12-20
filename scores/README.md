# Pieces for two kotos

Our own arrangements of old tunes, written for the koto game as later, harder levels. Koto 1 is the player's part, at three levels. Koto 2 is a second instrument that accompanies. **Nothing here is in the game yet:** this folder holds the scores only, and the site does not load it.

| Piece | Length | Tune | Why the tune is free to use (our reading, not legal advice) |
|---|---|---|---|
| `kojo-duo.mjs` Kōjō no Tsuki, duet | 2:34 | Rentarō Taki, 1901, in its first print with the E sharp | Taki died in 1903. The later version by Kōsaku Yamada is not used. |
| `kojo-night.mjs` Kōjō no Tsuki, a night at the ruin | 2:44 | The same tune | As above. It follows the pictures of the song; `kojo-night.md` has the story, and what was read about Sawai, Miyagi and newer koto music before it was written. |
| `furusato-duo.mjs` Furusato, duet | 1:41 | Teiichi Okano, school songbook of 1914 | Okano died in 1941, so his rights ended in Japan in 1991 and in countries with 70 years in 2011; printed before 1929 for the USA. The words are not used. |

Both tunes are the ones `docs/game-core.js` already has. Every other note was written here from the bare tune. No arrangement, recording or sheet music of anyone else was looked at or used.

## Reading, hearing and checking a piece
- **Read:** `kojo-duo.html`, `kojo-night.html` and `furusato-duo.html` show both parts bar by bar in string numbers, with koto 1 in three colours for the three levels. `node scores/sheet.mjs kojo-duo` writes the page again after a change.
- **Hear:** `node scores/render.mjs kojo-duo out.wav` plays both parts on two calculated kotos (the engine of `docs/`) and writes a WAV file; about half a minute of work for each minute of music. Add `one` or `two` for a single koto, or two numbers for a stretch in seconds.
- **Check:** `node scores/check.mjs` reads every piece of this folder and says whether both kotos can play what is written, whether each level is playable under the game's rules, and whether the two parts fit.

How a part is written is explained at the top of `notation.mjs`. In short: `F#4 .5` is a note of half a beat, `n:` before a note gives it to the player from Normal on, `f:` only on Every note, and what a level leaves out the koto plays by itself.

## The levels
- **Easy:** the tune and little else, one string at a time, never faster than the game allows on Easy. Long notes, slides and pushes.
- **Normal:** adds a bass or a note between the notes of the tune, octaves (two strings at once), harmonics, pulls and tremolos.
- **Every note:** adds the quick notes: fills in sixteenths, runs, chords of three, scrapes and the tremolo on two strings.

A level always contains the level below it. The one exception is on purpose: where the player rolls a tremolo from Normal on, the single low note that Easy has at that moment goes to the koto.

## What the game would still need
- Notes carry `koto: 'easy'` or `'easynormal'`: the levels on which the koto plays them. `chart` in `docs/game-core.js` does not know this mark yet.
- Each piece has `second`: the tuning and notes of koto 2. The game has no second koto while a song is played; the piece player has one (`docs/second-koto.js`).
- The pieces are long. They should load after the menu works, because the first page is at its size limit.

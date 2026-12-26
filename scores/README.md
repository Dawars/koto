# Pieces for two kotos

Our own arrangements of old tunes, as later, harder levels of the koto game. Koto 1 is the player's part, at three levels. Koto 2 is a second instrument that accompanies. The pieces themselves are in `docs/duets.js`, where the game loads them; this folder has what helps to write, read and hear them, and the site does not load it.

| Piece | Length | Tune | Why the tune is free to use (our reading, not legal advice) |
|---|---|---|---|
| `kojo-duo` Kōjō no Tsuki, duet | 2:34 | Rentarō Taki, 1901, in its first print with the E sharp | Taki died in 1903. The later version by Kōsaku Yamada is not used. |
| `kojo-night` Kōjō no Tsuki, at night (a night at the ruin) | 2:44 | The same tune | As above. It follows the pictures of the song; `kojo-night.md` has the story, and what was read about Sawai, Miyagi and newer koto music before it was written. |
| `ameagari` Ameagari (after the rain) | 2:15 | Our own | Nothing of anyone else is in it. Written in a mixed tuning (`scales.md`), with even loudness and many ornaments, as players shape such pieces. |
| `furusato-duo` Furusato, duet | 1:41 | Teiichi Okano, school songbook of 1914 | Okano died in 1941, so his rights ended in Japan in 1991 and in countries with 70 years in 2011; printed before 1929 for the USA. The words are not used. |
| `wheel` The wheel | 1:39 | Our own | Nothing of anyone else is in it. Written for round 1 of the game, where real lessons have a modern piece about a spinning wheel that is protected; that piece, its sheet and recordings of it were not opened while this one was written, and nothing was taken from it. |
| `sakura-duo` Sakura for two | 2:04 | Sakura, traditional | An old song with no known author. The tune is the one the game's first Sakura has; the second voice and everything around the tune are ours. |

The tunes of Taki and Okano are the ones `docs/game-core.js` already has. Every other note was written here, from the bare tune or from nothing. No arrangement, recording or sheet music of anyone else was looked at or used.

## For an ensemble
Three songs of the game for koto 1 (the player), koto 2 (a second player, or the accompaniment), shakuhachi and shamisen (always accompaniment). They are in the game, in `docs/ensembles.js`. `ensembles.md` says how they are laid out and why.

| Piece | Length | Tune | Picture |
|---|---|---|---|
| `edo-ensemble` Edo Lullaby, for four | 2:08 | Traditional | The nursemaid brings back a toy drum (shamisen) and a flute (shakuhachi) |
| `toryanse-ensemble` Tōryanse, for four | 1:52 | Traditional | A mother (shakuhachi) and a guard (shamisen) talk at a gate |
| `soran-ensemble` Sōran Bushi, for four | 2:02 | Folk song of Hokkaidō. See the note on its rights in `ensembles.md` | One sings, the crew (shamisen, koto 2) answers |

`node scores/band.mjs edo-ensemble out.wav` plays one into a file, `only=koto1,koto2` leaves players out, and `loud` says how loud each player is in each part.

## The Hungarian Route
Four old folk songs for two kotos, written by Codex, and *Lánchíd*: `hungarian.md`. The notes are in `../docs/hungarian.js`.

## Four new songs
Our own from the first note, made to be remembered: `kitsunebi`, `tako`, `tobi-ishi`, `yuki-no-eki`. In "Play together" only. The notes are in `../docs/originals.js`; `songs.md` has the pictures, the rules and how they were checked for likeness to other pieces. They are played by `band.mjs`, checked by `check.mjs` and printed by `sheet.mjs` like the others. `hooks.mjs` counts how often each hook comes back, `alike.mjs` compares the tunes with the pieces that are here.

## Fifteen show pieces
One for each stage of "Play together" that came with the backdrops of "Your koto": the seasons, old tales, a graveyard, the Oktoberfest, Budapest. They are in `show/`, a file and a page for each; `show/README.md` has the table, how they are written and why. They are in the game, in rooms only, and still being revised: after a change run `node scores/bundle.mjs`. `node scores/try.mjs <id> sound` checks one and plays it into a file, `hooks.mjs` counts how often its hook comes back, `alike.mjs` compares its tune with the pieces that are here.

## Reading, hearing and checking a piece
- **Read:** `kojo-duo.html`, `kojo-night.html`, `furusato-duo.html`, `ameagari.html`, `wheel.html` and `sakura-duo.html` show both parts bar by bar in string numbers, with koto 1 in three colours for the three levels. `node scores/sheet.mjs kojo-duo` writes the page again after a change.
- **Hear:** `node scores/render.mjs kojo-duo out.wav` plays both parts on two calculated kotos (the engine of `docs/`) and writes a WAV file; about half a minute of work for each minute of music. Add `one` or `two` for a single koto, or two numbers for a stretch in seconds. `kagome`, `usagi` and `edo` work too: songs of the first list that have a second voice in `docs/duets.js`.
- **Hear how it grew:** add `stage=1` to `stage=5` to the same command for the tune alone, then with koto 2, the right hand's ornaments, the left hand's, and everything. `composing.md` says what each stage is for and how a piece is to be written stage by stage.
- **Hear a band:** `node scores/band.mjs all out.wav` plays the trial tune of `docs/band-tries.js` with shakuhachi, shamisen, bass koto and two kotos. Other line-ups: `kinuta`, `suisha`, `seoto`, `otozure`, `kotori`, `yorokobi`, `ochiba`, `fubuki`, `karaginuta`.
- **Check:** `node scores/check.mjs` reads every piece (or only those whose ids follow) and says whether both kotos can play what is written, whether each level is playable under the game's rules, and whether the two parts fit.

How a part is written is explained at the top of `docs/duets.js`. What the pages say about each piece and its parts is in `about.mjs`. In short: `F#4 .5` is a note of half a beat, `n:` before a note gives it to the player from Normal on, `f:` only on Hard, and what a level leaves out the koto plays by itself.

## The levels
- **Easy:** the tune and little else, one string at a time, never faster than the game allows on Easy. Long notes, slides and pushes.
- **Normal:** adds a bass or a note between the notes of the tune, octaves (two strings at once), harmonics, pulls and tremolos.
- **Hard:** adds the quick notes: fills in sixteenths, runs, scrapes and the tremolo on two strings.

A level always contains the level below it. The one exception is on purpose: where the player rolls a tremolo from Normal on, the single low note that Easy has at that moment goes to the koto.

## In the game
`docs/README.md` has the row for `duets.js`: how the pieces are loaded, where they stand on the map, and how the second koto sounds. `docs/test/duets.test.mjs` checks them inside the game.

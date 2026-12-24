# Songs of the game for an ensemble

Written on 24 December 2026. The notes are in `ensembles.mjs`, the pages to read are `edo-ensemble.html`, `toryanse-ensemble.html` and `soran-ensemble.html`. First drafts: nobody has judged them by ear yet.

## Who plays
- **Koto 1** is the player, on Easy, Normal and Every note. It has the whole tune, on the tuning of the game's own version (`check.mjs` compares them note for note).
- **Koto 2** can be a second player in a room, or the accompaniment.
- **Shakuhachi and shamisen** are always accompaniment. Together with the koto they are the classical trio, *sankyoku*. Their parts are played by the calculated instruments of `docs/shakuhachi.js` and `docs/shamisen.js`.

## How an ensemble is laid out
Measured on two series of videos in which one more part joins each time, *Ryūseigun* with one to six parts and *Tenkyū* (video index of the koto knowledge base, KM72 to KM86). Both are modern and protected: only the number of plucks a second and the share of low and high sound were counted, no notes were read.

| Seen there (*Ryūseigun*) | What we do |
|---|---|
| Six parts have hardly more plucks a second than one: about 7 instead of 6 in the busy places. New plucks mostly fall together with others | A new player does not make the music faster |
| Where the first part is thin, the others fill: 2 a second become 5 | New notes go into rests and under long notes |
| The last part widens the sound downwards: the share between 260 and 520 Hz grows from about 10 % to 43 % | Each player has a register: shamisen low, koto 2 low to middle, koto 1 middle, flute middle to high |
| Once, for about a minute, nearly everybody is silent | Each piece has a part where only one or two play |

The counting cannot tell two plucks at the same moment apart, so "hardly more" means moments, not notes.

And from what we know of *sankyoku*: all follow one tune, not in step. The shamisen has the tune an octave lower with its own rhythm, the flute ties together what the koto repeats.

## The three pieces

**Edo Lullaby.** The nursemaid has gone to her village and brings back presents, a toy drum and a flute in the old words. Shamisen: the drum, two quick strokes and one. Shakuhachi: the flute. The mountain in the middle is a climb over the strings. At the end one player after the other falls silent. In the verse "The toys" the tune's second line moves up an octave.

**Tōryanse.** The song is a talk between a mother and the guard of a shrine ([Wikipedia](https://en.wikipedia.org/wiki/T%C5%8Dryanse), [Uncanny Japan](https://uncannyjapan.com/podcast/toryanse/)). The flute goes with the mother's lines, the shamisen with the guard's, koto 1 has both. Which bars belong to whom follows from the words as we know them; no source with bar numbers was found. The knocks are shamisen strokes that are stopped at once.

**Sōran Bushi.** Sung while herring was scooped out of the net with big hand nets ([ソーラン節](https://ja.wikid.org/%E3%82%BD%E3%83%BC%E3%83%A9%E3%83%B3%E7%AF%80)). One sings, the crew answers: in the four beats after each line shamisen and koto 2 have a two-bar figure that never changes, so the player learns to wait for it.

**Rights of Sōran Bushi:** the work song has no known author, but it got its shamisen and its present form from the singer Imai 今井篁山 in 1935 ([paper that quotes 日本民謡大観](https://core.ac.uk/download/385941015.pdf), read as a search result). Our accompaniment is our own and was written without hearing or reading Imai's. Whether the *tune* the game already uses is the older song or Imai's form of it was not checked.

## Rules the parts keep (`node scores/check.mjs`)
- No two players start a second, a seventh or a tritone together. Against a tone the flute holds, a few plucks are a half tone away, all in passing.
- The flute has a breath at least every seven seconds, and no tone below its lowest one.
- The shamisen stays within an octave on each string and never leaps far in less than 0.4 s.
- The player is never without company for more than 3.5 seconds.
- The left hand of koto 1 presses only strings 5 to 10.

## Loudness
Set by measuring, for each piece: shamisen and flute 2 to 5 dB under koto 1, and the flute about level with it where it leads. The seats in `docs/band.js` alone would have put the flute 14 dB above koto 1 in the lullaby. `node scores/band.mjs edo-ensemble out.wav only=shakuhachi loud` shows it.

## Into the game
Not done. A piece can move to `docs/duets.js` as it is (`piece` there reads `players` and `band`). It then needs a place, a number for links, its words in six languages and a card, like the others. "Play together" and the iPhone app do not know the band yet, so there shakuhachi and shamisen would be missing.

# Four new songs that are meant to stick

Written on 24 December 2026. The notes are in `songs.mjs`, the pages to read are `kitsunebi.html`, `tako.html`, `tobi-ishi.html` and `yuki-no-eki.html`. They are not in the game. They were made by calculation and by rule, and nobody has played them on a koto.

| Song | Length | Task, in one sentence | Hook | Tuning of koto 1 | With |
|---|---|---|---|---|---|
| **Kitsunebi** 狐火, foxfire | 2:05 | Two barks and a hole | A A · D · B♭ A G | Hirajōshi on D, but the high E♭ is E, and string 1 is a low D | koto 2, shakuhachi 1.8, shamisen D A D |
| **Tako** 凧, the kite | 1:32 | One leap: thrown up, dropped, caught | D D′ A B, E B G A, in six eighths | Nogijōshi on D, string 1 low | koto 2, shakuhachi 1.6 |
| **Tobi-ishi** 飛び石, stepping stones | 1:34 | Seven steps to a bar, and one stone is missing | D A G A C A, G F G D, stop | D G A C D F G A C D F G A | koto 2, shakuhachi 1.8, shamisen D A D |
| **Yuki no eki** 雪の駅, the station in the snow | 2:03 | One falling line over four chords that go round | F E D A, E D B♭ A | G A B♭ C D E F A B♭ D E F A | koto 2, shakuhachi 1.8 |

Koto 1 is the player, on three levels. Koto 2 can be a second player or accompaniment. Flute and shamisen only accompany, and each song is written to hold without them.

## What the rules were
From the notes on composing in the knowledge base (`composing_step_by_step.md` and the report behind it) and one study of tunes that stick in the head.

| Rule | Where it comes from | What we did with it |
|---|---|---|
| One task for each piece, written down first | Sawai Tadao's notes on his works | The column "Task" above |
| Pick the tuning first, few notes, the main note and its fifth often | Takahashi, Yoshihara, Sawai | Five notes in each octave. Kitsunebi has one note that differs between the low and the high octave |
| Tunes fall by step and rise by leap | Deguchi and Shirai's count of koto songs | Kitsunebi: of all moves 45 % are small falls and 21 % small rises, but leaps go up three times as often as down. Tako breaks this rule on purpose: its leap is the idea |
| B♭ A G, A G E♭ D and the others are the commonest turns | The same count | The second half of the Kitsunebi hook |
| Rest on D or A; stop elsewhere if it is to go on | Burnett | Each hook comes in pairs, one open, one closed |
| A plan with the ending decided first | The Senzoku class on Sōran Bushi | Each song has a middle that is different, and an ending of its own: the lanterns go out, the string breaks, you fall in, only tracks are left |
| Tunes that stick are a little faster, have a common overall shape and something unusual in their steps | Jakubowski and others 2017 ([abstract](https://research.gold.ac.uk/19405)). It was about Western pop songs | One odd thing in each hook: a hole, an octave, a missing beat, a fall of a fourth |
| A second koto shifts and answers; when it is busy, the first is not | Gutzwiller on the second part of Rokudan | It answers in the holes. In Tako's "Far away" the flute follows the koto one bar later |
| Match the open notes of the flute | The table in the report | Tako has the flute in E and Tobi-ishi the one in D: all five notes are open there. In the other two the flute has to shade some notes |
| Many ornaments of the left hand, on the notes that matter | The user, on how players shape such pieces | On 14 to 22 % of the tune's notes, only on strings 5 to 10 |

## How they were written
1. **Eleven hooks**, one or two bars each, for four pictures. Six were thrown away. One had the same first notes as Kōjō no Tsuki; one was a climb through five notes that very many tunes have.
2. **The whole tune alone.** Two changes: the first kite hook moved like the first notes of *Take Me Out to the Ball Game*, so the throw now drops further and bounces back; one bar of the snow song was close to Kōjō no Tsuki.
3. **Koto 2, flute, shamisen.** Seconds, sevenths and tritones that start together were taken out, about sixty.
4. **Ornaments** of both hands, and the three levels.
5. **Measuring.** The first drafts of two songs were too soft because of a mark that also holds backwards; koto 2 was too faint; the shamisen too loud. In Kitsunebi koto 2 had filled the hole after the barks. Now everybody stops there.

## After the first listening
The user liked the songs overall and named five places. What was behind them, and what changed:

| Heard | Cause | Now |
|---|---|---|
| Kitsunebi stumbles before the chorus (0:43) | Everybody paused for half a beat before it, the flute barked half a beat late, a rolled chord blurred the first note, and the stresses changed from 3 + 3 + 2 to 2 + 2 + 2 + 2 | The pulse goes through, the tune steps up into the chorus, and the chorus keeps the stresses of the hook |
| The break comes from nowhere (1:00) | Full sound, then nothing | Two bars get softer and slower into it, the flute holds one tone across, and a low string keeps the time |
| The speed-up is odd (1:27) | Doubled strokes at uneven places, and the speed jumped by four beats a minute twice | Doubled strokes at the same place in every bar. The speed grows only while the barks come closer, then stays |
| The end slows down all at once (1:46) | From 120 to 96 on one note, and three players gone | It slows over seven bars, 116 to 60, and the players leave one after the other |
| Tobi-ishi: the shamisen goes away at the start | It rested for 44 seconds | It walks from the second bar and grows: four strokes to a bar, six, then all |

Rules from this for the next song: nobody may stop the pulse except where the song means it; a change of speed is a curve, never a step (`bend` in `songs.mjs`); a player who has begun stays, softer if need be.

`node scores/hooks.mjs` counts how often each hook comes back:

| | Kitsunebi | Tako | Tobi-ishi | Yuki no eki |
|---|---|---|---|---|
| The hook, at any height | 16 times | 9 | 10 | 6 |
| With one step changed | 2 | 5 | 4 | – |
| First heard after | 9 s | 6 s | 7 s | at once |

## Are they too much like something else?
- **Written from nothing.** No song, score or recording was opened for them. Tunings, chord rounds, scales, metres and three-note turns belong to nobody; the tunes built on them are ours.
- **Compared by a script** (`alike.mjs`) with 82 pieces on this computer, the songs of the game and pieces that are still protected. It prints only how long the longest shared stretch is, so nobody read those pieces. Longest stretch with the same steps in the same rhythm: 5 notes. One of these runs through the start of the Tobi-ishi hook (D A G A); the hook goes on differently.
- **Not compared with the songs of the world.** Two sites that search for tunes refuse scripts. Whoever wants to be surer can play the recordings to a phone app that recognises a hummed tune. That is a good test before anything is published.

This is not legal advice.

## Still open
- No koto player has tried them. The second version of Kitsunebi and Tobi-ishi has not been heard by anybody yet.
- Tako and Yuki no eki still change speed in steps between their parts.
- In the game expression.js would add its own slowing at the ends of phrases on top of the curve in Kitsunebi, and that would disturb the pulse. Mark the song as `expressed`, or let that file leave the time alone.
- "Play together" and the iPhone app do not have the flute and the shamisen yet.
- In the game they would need words in six languages, a place on the paths, and cards.

# Checking the hand gestures

26 December 2026 · [Movement fit and reach](Hands%20on%20the%20big%20screen.md) · [Score directions](../docs/LEVELS.md#hand-movements-on-the-big-screen)

The three kororin demonstrations pass a check against the local recording. The time limits were taken from these same demonstrations. In five other videos, 12 of 15 bouncing kororin fall inside them. The game recognizes the five deliberately labelled figures in Sakura at each difficulty. On concert footage the evidence is weaker. We could compare an individual projected string with a tuning estimate on 97 of the 938 recordings in performance sections. A nearby string is often plausible too. Keep explicit directions where the notes alone leave a choice.

Run `node docs/serve.mjs` and open [the silent studies](http://127.0.0.1:8123/test/hands.html?do=kororin,figures&near=1&slow=4). The caption names the active pick and string. Click **kororin** or **figures** to loop just one study.

## What was checked

The technique tables, right-hand explanations, left-hand explanations and hand positions guide these choices. They belong to the koto knowledge base, which has a repository of its own. I reviewed selected frames for each linked technique row in the right-hand, left-hand, court and Okinawa tables, with closer sequences for selected gestures. Some frames show explanation or an obscured hand. I did not watch every video from beginning to end.

The automated pass includes every one of the 168 lesson IDs, all 95 videos cited on the right-hand page, all 46 on the left-hand page and all 1,302 IDs in the video index. Those lists overlap. It covers the whole local collection, including unindexed recordings. The animation uses the chart and actual touches. The video analysis runs separately and never modifies a performance, score or sound.

## One push across three strings

[Hasegawa's lesson](https://www.youtube.com/watch?v=WfY49XZMpoQ) contrasts separate plucks with one continuing thumb movement. The long note needs a slower follow-through. A linked group needs a brief lift to return across the previous string. The animation moves only when each touch arrives.

| Example | Measured timing | Selection and exit |
|---|---|---|
| [Fast, 1:23](https://www.youtube.com/watch?v=WfY49XZMpoQ&t=83s) | 100 and 140 ms between attacks | Both intervals at most 300 ms, longest at most 2.2 times shortest. Go through in one direction. |
| [Bouncing, 1:29](https://www.youtube.com/watch?v=WfY49XZMpoQ&t=89s) | 1,110 and 135 ms | First interval 310–2,200 ms and at least 2.1 times the second, second at most 250 ms. Cross the first string promptly, stay in the gap and keep moving. |
| [Linked, 1:37](https://www.youtube.com/watch?v=WfY49XZMpoQ&t=97s) | Four groups starting 530, 455 and 500 ms apart | Each group starts one string farther away than the preceding start. Allow up to 680 ms from the last stroke to the next start. Lift and reset between groups. |

**Recording check.** [The lesson check](../calibration/check_kororin.py) takes only the three labelled time ranges and the hirajōshi tuning family. It detects high-frequency attack energy at 24 kHz and fits the key across all examples. The animation matcher receives the inferred strings and times. It correctly groups all 18 detected attacks into 1 fast, 1 bouncing and 4 linked triples, including the three resets. This is a focused check with a tuning prior. The general 8 kHz scan of this same talking-and-playing video detected only one candidate triple. Keep the two results separate.

**Other lessons (added 26 December 2026).** The limits were chosen from this one lesson, so we timed bouncing kororin in five other videos, reading strings from the sound and checking doubtful ones by hand. 12 of 15 clear examples fall inside the limits. A deliberately wrong example is left out.

| Video | Inside | Gaps between attacks |
|---|---:|---|
| [*Rokudan* lesson](https://www.youtube.com/watch?v=ST3O_2sxy1Q) | 7 of 7 | 359–454 and 65–120 ms |
| [Ono](https://www.youtube.com/watch?v=M0oWfFbSeNE) | 2 of 3 | 1,300–1,585 and 209–284 ms |
| [Chūbu High](https://www.youtube.com/watch?v=GUbPTV3j6VQ) | 2 of 2 | 745–794 and 105–134 ms |
| [Archive clip](https://www.youtube.com/watch?v=IxrK2VCYY6A) | 1 of 1 | 1,555 and 190 ms |
| [Hitori-goto](https://www.youtube.com/watch?v=cd8R8VnaA1s), slow | 0 of 2 | 2,250–2,354 and 320–344 ms |

The three misses are slow demonstrations whose second gap is over 250 ms. The fast and linked limits still rest on the first lesson alone.

**Guardrails.** All three strings must be consecutive, near to far. Longer continuous runs keep their own gesture. A quick upward follow or reaching string 1 calls for a lift. An even slower triple needs a written indication, a slide or a linked pattern. These cutoffs are animation choices in elapsed seconds at playback speed. Teachers differ on loudness, so the recorded dynamics remain in charge.

## Other right-hand decisions

Numbers here run from 1, farthest, to 13, nearest. The file format subtracts one. Intervals count gaps. The [matcher](../docs/hand-figures.js) expands slides using their actual onset times. It leaves out failed matches and never consumes the same stroke twice. An unrelated roll, scrape, harmonic, bare right-hand attack or press interrupts the pattern. A pull can accompany the last stroke.

| Technique and lesson | Rule on the 13-string instrument |
|---|---|
| [Ten, ten-ton](https://www.youtube.com/watch?v=KbnT_R_6W64), [ton, toton](https://www.youtube.com/watch?v=8-ufbigUX_8) | Ordinary strokes use the reach planner. Explicit thumb, middle or index overrides resolve ambiguous repeats. Thumb pushes away, index and middle draw toward the player. |
| [Tsuru, tsuru-tere](https://www.youtube.com/watch?v=i2TmmUxMaYQ) | A marked return within 1.25 s of a thumb on that string, including the near note of a pinch. Add support above 420 ms. Two written pairs give the extended figure. A repeated pitch alone is insufficient. |
| [Shan and split awasezume](https://www.youtube.com/watch?v=m95cMsPFUbI) | Simultaneous thumb and middle at 2–9 gaps. Mark a split version within 800 ms. A close thumb-index pinch requires a mark. Use a free left hand beyond the right hand's reach. |
| [Tote-tote, reverse order](https://www.youtube.com/watch?v=5n4lf2pI8rc) | At least four alternating strokes, gaps of five or the special 1–5 pair, up to 450 ms per step. Keep the other pick ready. Below 170 ms flick the thumb up. Index substitution requires a mark. |
| [Kakizume and shatten](https://www.youtube.com/watch?v=BMnSnJ7O_U4) | One middle pick across neighbours with a marked stop or spring according to time and edge. A pair followed by the closing thumb within 460 ms gives shatten. |
| [Warizume or shashaten](https://www.youtube.com/watch?v=gg584kPVH7E) | Exactly the same adjacent pair twice, index then middle, then thumb five gaps above the far member, four from string 1. Both intervals at most 460 ms and within a factor of two. |
| [Kakezume](https://www.youtube.com/watch?v=vMbnLpPvExo) | Full and fast use two index strokes, three middle strokes and the closing thumb. Half omits the second index stroke. Use the transposable outline in the teacher's score. Allow 480 ms per step. Fast starts below 160 ms. A following thumb jump gets a compact lifted exit. |
| [Hikiren](https://www.youtube.com/watch?v=9w0DmAKYp6A) and [nagashizume](https://www.youtube.com/watch?v=zSu1nfeK5O0) | Middle toward the player or thumb away. Four or more neighbours in a slide or quick run, first gap below 160 ms and later gaps at most 240 ms for separate notes. Support the opening and closing pairs, a partial run and the two outer pairs alone. For arbitrary omitted strings mark the sweep and lift across the gap. A closing pinch is still its own event. |
| [Uraren](https://www.youtube.com/watch?v=75PBl2Qd_Vk) | Single-string tremolo on 13, descending run of at least five starting on 12 or 13 within −160 to +360 ms of the end. Use the backs of middle and index alternately and finish with three thumb strokes. |
| [Waren](https://www.youtube.com/watch?v=SwjPDCsPRk0), [chirashizume](https://www.youtube.com/watch?v=AaYubl1zu8A) and [surizume](https://www.youtube.com/watch?v=6VwtCnouYnc) | The archive and the teachers use differing names for the one- and two-pick scrapes. Support both physical forms. The marked two-string rub goes out for two thirds of its duration and comes back faster. At 13 use one string. |
| [Namigaeshi](https://www.youtube.com/watch?v=S6x-SRq4Yas&t=672s) and [uchizume](https://www.youtube.com/watch?v=P6dQ2FD22eQ&t=568s) | Mark the opening brush on a pair or the down-and-up tap. Ordinary short notes are insufficient. |
| [Tremolo](https://www.youtube.com/watch?v=_5sZQF2DUxk), [glissando](https://www.youtube.com/watch?v=q2zIlFByHaI) and [arpeggio](https://www.youtube.com/watch?v=ywrgPnq4ykE) | The base fit handles supported and free oscillation. Two-string trills change grip after three gaps. A three-string roll supplied to the rig must fit the three-pick span. The four-stroke right-hand arpeggio uses middle, index twice and thumb within 180 ms per step. A separate three-finger mark requires the normal reach limits. |

## Left hand, court and Okinawa

| Technique and lesson | Status and limits |
|---|---|
| [Weak, strong and deeper presses](https://www.youtube.com/watch?v=5pSHnN_XpQU&t=200s), oshi-awase, [kake-oshi](https://www.youtube.com/watch?v=5pSHnN_XpQU&t=322s) | Follow the actual bend amount, including pressure before the pluck. For two neighbouring held presses put index and middle on the lower string and thumb on the higher one. Show both string deflections. Releasing one keeps the other active. |
| [Ato-oshi](https://www.youtube.com/watch?v=gpNwYdFh-kQ), [oshi-hanashi](https://www.youtube.com/watch?v=BEp-bebcY7w), [tsukiiro](https://www.youtube.com/watch?v=LEqUWC3gb0k) | Use the written onset and bend curve for press, release, repeated press or quick poke in automatic demonstrations. Live bend messages still drive the player's hand. |
| [Hikiiro](https://www.youtube.com/watch?v=NZZhL8vJ6HY) and [yuriiro](https://www.youtube.com/watch?v=cMh7Cyc6Ezk) | Keep a written shallow pull distinct from a tiny open-string sway. A held press can ease and deepen again. |
| [Keshizume](https://www.youtube.com/watch?v=EyQgIR1ivUM), [harmonics](https://www.youtube.com/watch?v=vFrz1kzGH8o), [staccato](https://www.youtube.com/watch?v=Yo5l0NwbbCg) | Mark the light index contact by the bridge or the delayed midpoint stop. A harmonic touches the midpoint at the attack and lifts. The generic mute still uses its own safe stopping position. |
| [Pizzicato](https://www.youtube.com/watch?v=kjNSM7BJ1G8) | Bare left fingers close and release. A marked snap lifts farther. Bare right strokes use the ring finger. |
| Court techniques | Written shizugaki, hayagaki and musubute phrases prepare and return to an approximate keisoku. Kozume and kaeshizume use an underhand thumb. Sawaru uses a light outward stroke. Write both runs of nijūren. Timing and the strokes inside a multi-bar pattern must come from the score. |
| Okinawan techniques | Mark kakijimi for the back of the thumb, kachijimi for index then middle on one string, houchijimi for two neighbouring pairs, chichinuwa or nadebyoshi for a thumb or open-hand arc and tibyoshi for a silent left-hand beat aligned with a right-hand event. Tsichijiru, yuijiru and tsimijiru use the existing poke, sway and pre-press. |
| Incomplete evidence | Tamijiru has no linked clip. Its thumb-index pose follows the text. U'uijiru has no detailed fingering explanation. The `uuijiru` mark follows the written small positive bend. These poses, the five-finger arc and court boundaries are approximations. The engine does not infer a school, synthesize missing beats or change the timbre for a visual mark. |

## Whole-library audit

A table with one row per video file, `hand-gesture-audit.csv`, stays on the computer that has the videos. `validate_gestures.py` writes it. The 2,123 files have 2,102 distinct IDs and about 171.4 hours of video. The 92 other media containers had audio only. File totals include alternate encodes, excerpts and duplicates. They are unsuitable as counts of independent performances. Sixteen videos without sound were paired to another local stream by recording ID and duration within 0.5 seconds. Only `MITKZbzt_yE` had no matching soundtrack.

**Scope.** The performance subset takes the named performance sections in the video index and links in Performances. It contains solos, duets and larger ensembles. The remaining files include additional performances, lessons, interviews, talk and material without koto. All files received the same scan. Every performance in the named subset has both audio and sampled frames.

| Evidence | Performance subset | Whole collection |
|---|---:|---:|
| Video files with sampled frames | 938 | 2,123 |
| Short video windows | 2,937 | 6,365 |
| Files with a sufficiently large, trackable hand | 579 | 1,201 |
| Files allowing a timing comparison | 484 | 1,018 |
| Files allowing a string-position comparison | 97 | 168 |
| Individual attacks with string estimates | 452 | 659 |
| Exact string agreement | 136 | 213 |
| Agreement within one string, including exact | 294 | 421 |
| Multi-pluck attacks within one string | 109 of 164 | 141 of 214 |
| Multi-pluck attacks within one string with a pick-like appearance | 37 of 48 | 47 of 66 |

**How much does timing add?** Of 336 performance attacks that also had valid earlier and later positions, 228 (67.9%) were within one string at the attack. At ±200 ms, 420 of 672 controls (62.5%) were within one string. A nearby hand often stays close enough to give a match even at the wrong time. The apparent improvement is small. A guess without any video says the same: the middle one of the neighbouring notes in the window is within one string for 58.6% of the 452 performance attacks, the video for 65.0%. For the exact string the guess is better, 33.8% against 30.1%. A second check compared the amount of movement at each onset with nearby movement. Only 320 of 811 multi-pluck attacks had more movement at the onset. Motion peaks alone are a poor guide to contact. A pick can already be resting on the string, or the whole hand can move together.

**What to take from these numbers.** Treat the estimates as aids to review. The corpus has no frame-by-frame labels for correct fingers, strings or technique names. These numbers cannot establish the fraction of gestures correctly identified. In particular, a descending triple in an ensemble may come from several instruments. The blind scan does not identify a hidden scoop, a school, a roll lead-in or a specific bend. No timing threshold or playable span was expanded on the strength of the corpus scan.

### Candidate figures in the performance subset

These counts refer to groups inferred from the audio over the full files. The spatial and motion checks above use individual attacks in much shorter windows. A linked kororin counts once per triple.

**These counts cannot show how common a figure is.** The scan misses most figures even in the lessons that teach them. It finds kororin in 1 of 6 such lessons, tote-tote in 1 of 7, warizume in 0 of 8, kakezume in 0 of 4, hikiren in 0 of 4 and nagashizume in 1 of 4. A low count here means that the scan did not see the figure, not that players rarely use it.

| Shape | Candidates |
|---|---:|
| Fast, bouncing and linked kororin | 2,162 / 243 / 34 |
| Kakizume with thumb ending | 451 |
| Warizume | 3 |
| Kakezume | 5 |
| Tote-tote | 275 |
| Hikiren | 179 |
| Nagashizume | 288 |
| Right-hand arpeggio | 28 |

**Visual cross-checks.** I also inspected sampled frames from eight performance recordings with both high and low agreement. For example, [a sweep at 6:56](https://www.youtube.com/watch?v=jxtq-7Fprcw&t=416s) shows the picking hand travelling across the strings. [The view at 2:27](https://www.youtube.com/watch?v=NA-zaEX1Uqk&t=147s) mostly shows the pressing hand even though the pitches and projected positions look plausible. [The split view at 2:57](https://www.youtube.com/watch?v=GzmjWFe05z8&t=177s) shows how a second part can confuse the assignment. Other sampled IDs were `3yIB7ZSK6T8`, `YcdR_lib0Po`, `BMviRd1JiYs`, `_BLPVYdAM6o` and `_2z3I3zsyAA`.

### Reading the audit

1. **Audio and tuning.** Decode the complete available stream in 90-second blocks at 8 kHz. Find spectral increases and score fundamental and overtone energy. Fit the game's tuning model over up to four minutes at a time. Require open-string matches. Prefer the normal string when string 1 duplicates it. Require a second distinct peak at 65% strength for a pair. Unassigned attacks break runs. `onsets`, `assigned`, `pairs` and the final technique columns are counts of candidates. Short attacks, reverb, retuning, speech, bends and other instruments can all cause errors.
2. **Hand timing.** Inspect windows of about 1.7 seconds at lesson cues, a dense passage where available, a second point and up to two predicted figures. Apple Vision seeds fingertip locations. OpenCV tracks forward and backward with a 1.6-pixel consistency check. Require 15 pixels across the hand and confidence of at least 40/100 on all three picks. Prefer the largest usable hand. `compared` counts usable attacks, `more_motion` compares the interval from 40 ms before to 90 ms after each attack with the average of both displaced controls. `figure_strokes` and `figure_more_motion` restrict this to matched figures. `finger_more` compares the expected finger relative to its palm. `dominant` counts when it moves more than either other pick.
3. **Hidden strings.** Detect bright line segments on the exposed wood, fit a local grid of 13 strings across the hand and allow their projected spacing to change along the instrument. Require at least nine supported lines. For each tested attack, estimate orientation and offset from the other attacks only, with at least two reference strings separated by two or more gaps. Reject ambiguous fits. Compare the projected fingertip with the tuning-based choice. `grids` counts usable views. `projected`, `same` and `within_one` count eligible attacks and agreements. `figure_` restricts these measures to grouped gestures. `paired_positions` requires both displaced frames, with two trials per attack in `shifted_within_one`.
4. **Pick visibility.** `pick_checked` and `pick_figure` require bright compact patches beside dark bands at two or more fingertips. This rejects some pressing hands. Bright strings, reflections, small hands and light pick bands still cause mistakes. A zero denominator means insufficient evidence. Neither a missing measurement nor a missed figure establishes that the player used a different technique.

## Joining it with the big screen (26 December 2026)

- **The helper beside the page.** The big screen works the hands out in `hands-worker.js`, which gets only part of each note. The directions, the strings of a slide and the bends before a pluck are now passed on as well. Without them the hands were up to 9 cm from where they belong, without an error. `test/hands-worker.test.mjs` compares both ways for all 37 directions and for groups of plucks.
- **Reach.** Ten parts of songs were played exactly in time with both versions. 40 of 1,794 plucked notes were more than 2 cm from the pick, 35 with the hands before. The worst follow a sweep over all strings that ends on the other side a tenth of a second earlier. No hand is fast enough for that.
- **Picks.** With the large hand one pick stood 0.3 mm in the base of another for one picture. There is now 1 mm of air between a pick and the finger parts of another, before 0.6.

## Repeating the checks

Use the original videos under the ignored `reference/` folder. The analysis uses FFmpeg, FFprobe, NumPy, SciPy, OpenCV, Node and Swift with Apple's Vision framework on macOS. Intermediate measurements stay in `reference/gesture_checks/`. Start with a fresh cache when changing video encodes, the tracker or window selection. The CSV contains aggregate counts only.

```sh
python calibration/measure_gestures.py --jobs 5
python calibration/validate_gestures.py --prepare
swiftc -O calibration/gesture_hands.swift -o /tmp/gesture-hands
python calibration/track_gestures.py /tmp/gesture-hands
python calibration/track_gestures.py /tmp/gesture-hands --figures
python calibration/track_gestures.py /tmp/gesture-hands --geometry
python calibration/pick_evidence.py
python calibration/validate_gestures.py
python calibration/check_kororin.py
python calibration/test_string_projection.py
node docs/test/hand-motion.test.mjs
node docs/test/hand-figures.test.mjs
node docs/test/hands.test.mjs
node docs/test/hands-large.test.mjs
```

The projection tests include mirrored views, two hidden strings, deliberately wrong assignments and ambiguous views. The rig tests include all 78 pairs on both sizes, positive and negative gesture examples, finger crossings, the long pause, separate releases, rub reversal and pose checks. A finite rendered pose is a basic implementation check. It cannot certify exact school-specific fingering.

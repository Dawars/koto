# Koto game design

19 December 2026. A plan, nothing here is built yet.

How to read the marks: **[S]** has a source, linked. **[C]** was checked in the code, or by running the game's rules without the picture. **[J]** is my own judgement. Sizes: small = about one file and its test, medium = several files, large = a new part of the game. All game files named here are in `docs/`, the folder GitHub Pages serves.

## 1. Summary

**Core loop:** play a short song, watch your branch bloom, learn one new thing the koto can do, and send the result to a friend who tries to beat it.

**Five decisions**

1. **Let a newcomer play first and tune second.** The first visit starts with a string to tap, not a menu. Tuning comes after the first phrase, with one bridge instead of three. Every later scale keeps its card and mandatory tuning.
2. **Collect scales and techniques, at most one or two new things per song.** Until a technique is taught, the koto plays it by itself. The left half of the phone screen (keys on a PC) becomes the left hand.
3. **Compete by link, not by leaderboard.** The link holds the whole performance. The friend plays against its ghost and sends a link back. No server, no accounts.
4. **Make the score honest before anyone competes.** Today, tapping everywhere gives a branch in full bloom.
5. **Bring people back with mastery and a daily phrase, not with guilt.** Each song has five petals to earn. Days in a row are counted, but a missed day takes nothing else away and is never mentioned.

**Build order**

| Step | What it adds | Files | Size |
|---|---|---|---|
| 1. Repairs | Say that the goal is a branch in full bloom (section 3). Stray taps count. Sound on an iPhone set to silent. Preview cards in chat apps | `game-core.js`, `sound.js`, `index.html`, `play.html`, tests | small |
| 2. First minute | Play at once, then tune one string. Less visual help from the second scale on. All texts in one list, ready for translation | `play.html/.js`, `tutorial.js`, `tuning.js`, new `texts.js` | medium |
| Test | Five friends, own phones (section 10) | none | small |
| 3. Challenge link | Replay in the link, ghost, results side by side, text result, send back | new `replay.js`, `game-core.js`, `game-stage.js`, `play.js`, new pages in `docs/c/` | large |
| 3b. Your own song | Record in free play, play it back, name it, send it as a link. The friend can listen or play it (section 7) | `replay.js` from step 3, `play.js`, `game-core.js` | medium |
| 4. Petals, song order, tuning by ear | Five marks per song, songs ask only for what was taught. Tuning with two strings and no blossoms (section 5) | `game-core.js`, `play.js`, `play.css`, `tuning.js` | medium |
| 5. Long notes, push and pull | Seals, cards and exercises for techniques. Long notes have a tail and are held. The left half of the phone screen, or the key ↓, pushes. Swiping right there pulls | `play.js`, `game-core.js`, `game-stage.js`, `tutorial.js`, `koto-engine.js`, `light-sound.js` | medium |
| 6. Slides and pairs | Two techniques for the right hand. Slides in both Sakura versions and Kagome Kagome | same as step 5, note lists | medium |
| 7. Duets | A second koto plays the other part (section 8) | `game-core.js`, `light-sound.js`, `game-stage.js`, `play.js`, new note lists | medium |
| 8. Advanced techniques | Pushing before the pluck, harmonics, exact depth, scrape, tremolo, vibrato last | same as step 5, new note lists | large |
| 8b. Sakura, storm | One very hard song that is fun to watch and to film (section 7). Needs slides, scrape and tremolo, and the replay from step 3 | new note list, `game-core.js`, `game-stage.js`, `play.js` | medium |
| 9. Hearing check | Two plucks, which is higher? Saved and repeated after some weeks | `play.js` | small |
| 10. Daily phrase | Same 20 to 30 seconds for everybody each day | `play.js`, new `daily.js` | small |
| 11. Later | Seasons, class page, short video, MIDI keyboards (end of section 4) | `game-stage.js`, new files | small, medium, large |

**The first ten things a player meets**

| # | Thing | New idea |
|---|---|---|
| 1 | Tap a string | It sounds at once |
| 2 | Slide across the strings | 13 strings, low to high |
| 3 | Three waiting blossoms, 七 七 八 | String and ring belong together |
| 4 | First phrase of Sakura, moving | Timing |
| 5 | One slipped bridge | Bridges set the notes |
| 6 | Seal 平, whole Sakura on Easy, with long notes and one big slide at the end | Scales can be collected. A tail shows how long a note is |
| 7 | "Can a friend beat this?" | Challenge link |
| 8 | Kagome Kagome: new scale, and a slide the other way | A scale without half steps |
| 9 | Hotaru no Hikari: pairs | Two strings, one sound |
| 10 | Usagi: new scale and the push 押 | The left hand bends notes |

## 2. What stands in the way today

- **Tuning before the very first song is wrong for a stranger.** Start leads to a card of about 40 words, then three bridges that can knock each other out of tune, then the song [C]. Tuning is a good mini game, but only for someone who already cares about the instrument [J]. Textbooks do show bridges and tuning before playing [S, section 4]. One Australian koto school, however, lets the teacher tune for early tests, and the student does it only at Grade 8 ([syllabus](https://satsukikoto.com.au/?p=171); I saw only a search excerpt, the page did not open) [S].
- **Mashing wins.** I simulated taps all over the strings ten times a second, on Sakura, Usagi and Ode to Joy, at all levels, with touch rules. The branch reached 100% every time. Points were about half the maximum on Easy and about a fifth on the other levels [C]. Wrong taps cost nothing on Easy and only break the streak elsewhere.
- **A silent iPhone probably plays a silent game.** Safari mutes this kind of sound when the ring switch is off, unless the page asks for "playback" ([WebKit bug](https://bugs.webkit.org/show_bug.cgi?id=237322)) [S]. The code does not ask [C]. Not tried on a phone.
- **Nobody says what the goal is.** The start screen, the lesson and the first seconds of a song never mention the branch. It comes up for the first time on the result page: "Your branch is 72% in bloom". On a phone it can hardly be seen while playing either [C].
- **Links look bare.** Neither `index.html` nor `play.html` has a preview picture or preview tags [C].
- **The lesson sits behind a button** next to three other buttons. In a study of three games with over 45,000 players, a help button made people play 15% less in one simple game. Tutorials helped only in the most complex one, up to 29% more play time, and worked better when shown at the moment of need ([Andersen and others, 2012](https://grail.cs.washington.edu/projects/game-abtesting/chi2012/chi2012.pdf)) [S].

## 3. The first minute and the first three sessions

Plants vs. Zombies blended its tutorial into play, let people do things instead of reading, and aimed for at most eight words on screen ([George Fan's ten tips](https://gamedeveloper.com/design/gdc-2012-10-tutorial-tips-from-i-plants-vs-zombies-i-creator-george-fan)) [S]. The plan below follows that. The times are targets.

| Second | What happens |
|---|---|
| 0 | The koto, one button: **Play**. Small link: "All songs" |
| 5 | Tap a string, then slide across them all |
| 15 | Three waiting blossoms: 七 七 八, the start of the Sakura tune |
| 25 | The same phrase, moving. About 15 seconds, 14 blossoms [C] |
| 45 | The branch blooms. "You played the start of Sakura." |
| 50 | One string has slipped. Slide its bridge |

The short Sakura opens with about nine seconds of slow introduction [C], so the first phrase should start after it.

**Cut from the first screen:** song list, levels, tuning checkbox, seals, Your koto, Free play. All return after the first phrase. A visitor who comes by a challenge link sees the friend's song and score instead, with the same short warm-up.

- **Session 1, about five minutes:** the first minute, one bridge, whole Sakura on Easy, challenge button.
- **Session 2:** one question from last time ("Tap string 七"), then Kagome Kagome with a new scale and one slide towards you. Afterwards Tetsudō Shōka in the same scale, a quick march.
- **Session 3:** Hotaru no Hikari with the first pushes, then Usagi in a new scale. Then Sakura again, where the player now does the push the koto did alone before. Seeing an old song open up is the best proof of progress [J].
- **After that:** the first duet, as soon as a song goes well on Normal (section 8).

**Say the goal: make the branch bloom.** This goes into the present game at once, with the repairs of step 1. It does not wait for the new first minute.

| Where | Text |
|---|---|
| Start screen, under the title | Tap each blossom as it reaches its ring. Every one you catch helps your branch bloom. |
| While the first blossoms glide in, in a player's first three songs | Make your branch bloom! |
| "Learn how", when the blossoms keep moving | Catch them in time, and your branch blooms. |
| "Learn how", last step | You are ready to play. Can you bring the whole branch into bloom? |
| Result page, after "Your branch is 72% in bloom" | You caught 30 of 41 blossoms. |

- The first bud that opens in a song glows for a second, so that the eye finds the branch. With "less motion" it only gets a light edge.
- On a phone the branch is cut off. Until the small branch at the right end of the koto is there (section 6), "in bloom" stands next to the points as a percentage.
- A text must not promise one bud for each blossom. The branch has a fixed number of buds, and they open by percentage [C].
- The other looks of section 6 need their own word for the goal, for example "Light all the lanterns" on the moon night.

**Learning with a teacher.** Decided on 24 December 2026: the tutorial stays Sakura, played alone. After it the player learns together with a teacher, who plays a second koto, so that practising is fun from the first tune on. In later rounds the player comes back to the same tunes with more notes and more techniques. The details are my proposal [J].

*How koto teachers do it* (from our koto notes and the sources named there):

- **Playing together is the lesson.** Teacher and pupil start the first piece together, facing each other. The teacher exaggerates accents, plays a hard spot louder or simpler, and calls out the next string without stopping. There are no separate exercises in that tradition. Once the pupil knows the part, the teacher adds a second koto ([Halliwell, 1994](https://doi.org/10.7202/1014309ar), pages 31 and 32) [S].
- **They come back.** First a basic version of a piece, later the same piece with finer touches (page 43) [S].
- **Books for this exist:** duets "for pupil and teacher" by Yoshizaki Katsuhiko, a first volume with [half-step pushes](https://onlineshop.mother-earth-publishing.com/items/99889100) and a second with [whole-step pushes](https://onlineshop.mother-earth-publishing.com/items/99889099) [S]. They are protected; we only take the method.
- **The first tunes lie on neighbouring strings.** A school lesson plan starts with Sakura because it begins on string 7 and goes on [from neighbour to neighbour](https://ses.yamaha.com/download/lesson_models/k02_jugyou_model.pdf) [S].

*The order in beginner books* [S]:

| Book | Order |
|---|---|
| [Koto Nyūmon](https://shop.zen-on.co.jp/item/detail/798002/) for schools, 31 pieces | Eleven children's rhymes first, among them Tako tako agare, Kagome Kagome, Hotaru koi, Hiraita hiraita. Then school songs such as Tulip, Mushi no Koe, Edo Lullaby and Haru no Ogawa. Only then Sakura, Usagi, Sakura again, Kōjō no Tsuki, Sōran Bushi |
| [Yasashii Koto Nyūmon](https://wagakkiya.ocnk.net/product/3010), 46 pieces | Three children's games, then Sakura, Edo Lullaby, Usagi, a counting song, Tōryanse, Kōjō no Tsuki. Then Usagi, Sakura and the counting song **a second time**. Then school and folk songs, Furusato near the end, Rokudan as the last piece |
| [Hajimete no Koto](https://www.suzuki-music.co.jp/products/60141/) | Tulip, Sakura, Kōjō no Tsuki |
| [Miyagi's small pieces](https://shamisen.info/instrument/michiomiyagi-list/), book 1 | Five exercises, then pieces and exercises by turns |
| [Obata's easy songs](https://www.kotoschool.com/merch.html), order not shown | Kagome, Hotaru koi, Usagi, Sakura, counting song, Edo Nihonbashi, Furusato, Kōjō no Tsuki and others |

So: tunes of a few neighbouring notes, then Sakura and the half-step scales, then Kōjō no Tsuki, with Rokudan as the gate to the classical music. Ten of our twenty songs are in these books [C].

*Our first tunes, measured* [C]. Easy versions, by how many strings the tune needs:

| Tune | Strings | Steps to the same or the next string | Length |
|---|---|---|---|
| Kagome Kagome | 3, side by side | 100% | 27 s |
| Tetsudō Shōka | 5 | 77% | 53 s |
| Usagi | 6 | 94% | 34 s |
| Edo Lullaby | 6 | 75% | 62 s |
| Sakura | 8 | 80% | 68 s |
| Hotaru no Hikari | 8 | 57% | 50 s |

Kagome Kagome is the easiest tune we have, and it stands late today.

*How adults are taught* (24 December 2026). The books above were mostly made for schools. An adult's first months look different: a few real pieces instead of many small tunes. One adult pupil's first four months, from the user. This pupil had played another instrument for years, so it is a fast pace:

| Order | Piece | What it is | What it asks for |
|---|---|---|---|
| 1 | Sakura | The first tune | Neighbouring strings |
| 2 | Itoguruma, the spinning wheel | Duet by Satō Yoshihisa | An even flow. See the numbers below |
| 3 | Hanaikada, a raft of flowers | Duet by Sawai Tadao, 1968 | Back-strokes (スクイ爪) again and again. A koto blog gives both parts [two of five stars](https://ameblo.jp/kotonohawave/entry-12627906487.html) [S, from a search summary] |
| 4 | Sakura for solo koto | Arrangement by Ōhira Terumi | Nearly everything the koto can do |

Other sources agree in part [S]:

- **An online course for beginners** goes [from Sakura to Sakura](https://kinkodo-lesson.com/koto01): the tune in step 3, then index and middle finger, pushes, pairs and back-strokes, and in step 7 "Sakura, the difficult version", which uses all of it.
- **Together from the first day:** a teacher writes that most people play Sakura [in the first 30 minutes](https://lesson.mayukoto.com/faq/). In a 45-minute school visit the class plays it at the end while the teacher [adds a second koto](https://ameblo.jp/hagata47104/entry-12836979469.html).
- **Why adults stop:** in studies of grown-up amateurs, music that was too hard and music that was too easy [were equally a problem](https://eprints.whiterose.ac.uk/id/eprint/101249) [S, from a search summary].

*Kotomen's lessons, checked on 24 December 2026.* "Teach me, Kotomen!" (教えて！コトメン先生) by Ōkawa Yoshiaki is a [series of eight lessons](https://www.youtube.com/playlist?list=PLUr-_1dOcyOGRMs98eTJnD11C9wxbPmVi) from April to June 2022, made because school koto clubs asked how to teach their new members. From lesson 3 on each has a new little piece, written for that one technique. Read: the automatic captions and the first page view of all six scores; nobody listened to them [S].

| Lesson | Teaches | Its piece | Where it would stand with us |
|---|---|---|---|
| [1](https://www.youtube.com/watch?v=zqXXQZ2Ac3E) | Picks, how to sit, letting go after each pluck | None | Only on a real koto |
| [2](https://www.youtube.com/watch?v=CuP0efxUlDU) | A good tone, on 13 and 17 strings | None | Only on a real koto |
| [3](https://www.youtube.com/watch?v=wc1WikyJv_A) | Right thumb and left middle finger together | Sumire no kaori, 9 bars | Round 2, pairs |
| [4](https://www.youtube.com/watch?v=CjXu-znQSPQ) | All three picks | Nemophila, about 8 bars, 90 beats a minute | Round 2, pairs |
| [5](https://www.youtube.com/watch?v=Tyd89C1-5Hg) | Pushes: before, with and after the pluck | Lupinus no shiori, up to 12 bars, 80 | Round 1 for the push after, later for the push before |
| [6](https://www.youtube.com/watch?v=KPme2QoG1yY) | Plucking with the bare little fingers | Kalmia o hanatsu, 8 bars, 60 | Only the sound: the player taps as always |
| [7](https://www.youtube.com/watch?v=obF91hwo17g) | Tremolo on one string | Blue Rose, about 8 bars, 78 | Round 3 |
| [8](https://www.youtube.com/watch?v=1cEmpwb6Bls) | Tremolo on two strings, louder and softer | Suzuran no sasayaki, up to 12 bars, 65 | Round 5 |

- **As a method: very suitable.** One technique, one tiny piece of 20 to 45 seconds [calculated], first explained, then slowly together, then in tempo. **At the end Kotomen plays a rich version of the same piece.** That is our "taste of later", and it supports the user's idea.
- **As music for round 1: no.** Five of the six need two strings at once from the first bars on, or a technique of a later round. Most have a tuning of their own with seven different notes, so nearly every piece would ask for a new tuning.
- **May we use the pieces? Yes, while the game is free** (the user, 24 December 2026: in the videos Kotomen allows free, non-commercial use). They are by Ōkawa, 2022, and stay protected. What I read myself: the first score says "may be distributed and printed", and in the lessons Kotomen invites viewers to arrange the pieces, pass them on and post their playing [S]. I did not find a sentence about games. Conditions we set: the name at every song, a link to its lesson, no money. The store in the game takes only petals. **If anything in the game is ever sold, a Miyagi route for example, these songs come out first, or we ask.**
- **The order differs from ours:** pairs come before pushes. The online course above has it the other way round. So no reason to change ours [J].
- **What we take over** [J]: where a technique has no song that fits, we write a little piece of our own of 8 to 12 bars. The back-stroke and the push before the pluck need one. And the card of a technique may link to the lesson, "See it on a real koto": 5 for the push, 4 for pairs, 7 and 8 for the tremolo.

*Why the spinning wheel works,* counted from the sheet, without copying a note [C]:

| | Pupil's koto | Second koto | Our duets on Easy |
|---|---|---|---|
| Notes a second | 2.1 | 3.9 | 0.8 to 0.9 |
| To the same or the next string | 89% | 53% | |
| Patterns that come back | 42% | 55% | |
| Pushes | 1 | 0 | 2 to 8 |

The pupil plays something simple that keeps moving, over all 13 strings. The other koto plays nearly twice as many notes. Together it sounds like a real concert piece, in the second month. Our Easy versions do the opposite: few notes with long gaps. That is easy too, but it does not sound like much.

*Is that the normal pace?* Probably not.

- **Hanaikada** is grade 1 of 10 at a [koto school in Australia](https://satsukikoto.com.au/the-koto-music-institute-of-australia/grade-test-en/) (read as a search extract, the page was down again). The blog above calls both parts something between beginner and intermediate, and the back-strokes the hard spot [S]. So it belongs to the first or second year, not to the first months [J].
- **Itoguruma:** no source gives its level. From the sheet, the pupil's part is simple and the speed (132 beats a minute) is what makes it hard [C]. Slowly it fits the first months [J].
- **Neither stands in the lists of the classical teachers** we found. They belong to the modern repertoire, which schools and clubs choose themselves.

*What comes in which year?* No source we found gives years for the beginning. What there is:

| Stage | Koto pieces in a [Tokyo teacher's list](https://shamisen.info/instrument/practice-list/), "for reference" [S] | Of these by Miyagi |
|---|---|---|
| First lessons | Himematsu, Shiki no hana, Kadomatsu, Sakura | The small pieces |
| First diploma | **Rokudan**, Chidori no Kyoku | |
| Second | **Hachidan, Midare** | Three Games, Kinuta, Sakura Variations, Haru no otozure, Fūrin and Senkō hanabi |
| Third | Mostly pieces with song | Karaginuta, Isuzugawa, Matsuri no taiko |
| Fourth | | Haru no Umi, Seoto, Tegoto, Sarashi-fū Tegoto, London, Counting-song Variations |
| Hardest | **Godan Ginuta**, Akikaze no Kyoku | |

- **After the diplomas there are times.** The [exams of the Tōdō association](https://todo-ongakukai.jp/wp/wp-content/uploads/77d38e805937367d084842e70700d38c.pdf) come after the third diploma. They ask for Rokudan, half a year later at the earliest Hachidan, half a year later Midare, and then at least a year for each step. Godan Ginuta belongs to the last one [S].
- **One teacher writes** that after one to two years pupils have the basics and simple pieces [S, from a search summary, the page is gone].

**Rounds with a showcase.** Decided on 24 December 2026 (the user):

- **One after the other.** Round 1 is a straight line: the basic songs open on Easy, one by one.
- **Every round ends with a showcase piece.** The songs and exercises before it introduce and practise its techniques.
- **The next round has another showcase.** It starts with the easy version of it and builds up to the final form, technique by technique. The practice songs match it by theme or by scale.
- **A taste of later.** For a few seconds the player hears how the showcase of the round will sound in its final form: before the round, never after a song (the user, 24 December 2026).
- **The map opens later,** when there is enough music that belongs to each region.

The rest of this part is my proposal [J].

| Round | Theme | Showcase | New techniques | Practice pieces |
|---|---|---|---|---|
| **1** | Spring | Sakura for two | Tap, long note, slide, push | Kagome, Tetsudō Shōka, Usagi, Edo Lullaby, the wheel |
| **2** | Autumn night | Kōjō no Tsuki, Normal, with the teacher | Two strings together, harmonic | Edo Lullaby, Usagi and Mushi no Koe on Normal |
| **3** | After the rain | Ameagari, Normal | Pull, tremolo, and the back-stroke | Sakura and "Sakura, long" on Normal |
| **4** | The sea | Haru no Umi, once we have it. Until then Sōran Bushi | Scrape | Tetsudō Shōka, Tōryanse and Sōran Bushi on Normal |
| **5** | Your choice | Kōjō no Tsuki at night, "Sakura, storm" later | Tremolo with two fingers | Everything on Every note |

Checked in the game's files: each version needs only techniques from its own round or an earlier one [C].

*Round 1, next to real lessons* (to be built, the user on 24 December 2026):

| | In real lessons | Piece there | May we? | In our round 1, on Easy | What the teacher plays | Ready? |
|---|---|---|---|---|---|---|
| 1 | Thumb, first tune | Sakura | Yes | **Sakura,** alone (the tutorial) | Nothing | Yes |
| 2 | Tunes of a few neighbouring notes | Tulip, children's rhymes | Tulip no | **Kagome Kagome:** three strings side by side | The tune along, then a low answer | Tune yes |
| 3 | An even flow | Itoguruma | No | **Tetsudō Shōka,** the railway song | The wheels of the train: the 126 notes that the koto plays by itself today | Tune yes |
| 4 | The first push | Tulip | No | **Usagi** | Holds the low note under it | Tune yes |
| 5 | Pushes and long notes | Edo Lullaby | Yes | **Edo Lullaby** | Answers in the rests | Tune yes |
| 6 | Flow over the whole koto | Itoguruma | No | **The wheel,** our own | Twice as many notes, never stops | To be composed |
| **7** | Playing for two, "Sakura, the difficult version" | Hanaikada, solo Sakura | No | **Showcase: Sakura for two** | A second voice of its own | Second voice missing |

- **About five minutes of music,** six and a half with the wheel. Three tunings: Hirajōshi, Nogijōshi, Miyako-bushi, and back to Hirajōshi for the end.
- **Hanaikada's place is round 3,** as Ameagari. The solo Sakura's place is "Sakura, long", and one day Miyagi's Sakura Variations.
- **The taste of later:** after the tutorial eight seconds of "Sakura for two". After each practice piece there were five seconds of the same song in its last form; they looked like a mistake and were taken out (the user, 24 December 2026). The game can do that already: `opening` plays the line everybody knows of any song at any level [C].

*How a song with a teacher goes* (the user, 24 December 2026): the first time slowly, at 60 % of the speed, and the teacher plays the tune along; nothing counts. The second time at full speed, and the teacher plays the second koto. This holds for every song of both rounds with a teacher, until it has been passed on that level. "Skip" goes straight to the second time. The slow time stops at a breath of the tune after 75 seconds at the most (decided by the user on the same day; `SLOW_MOST` in `round.js`), because Sakura for two would take four minutes at that speed. What it leaves out: the second half of the wheel, of Sakura for two and of Kōjō no Tsuki, which brings new things, is never played slowly with the teacher. "Practice slowly" has the whole piece.

**A livelier start.** The user, 24 December 2026: the main problem is still the beginning. Many notes of the same length on strings side by side are monotone and boring. Long presses are a problem too, when the hand has to stay down the whole time and a new note starts somewhere else at once, and so are pushes. Colours for the length of a note would not change much. And the rhythms that belong to the koto and to Japan have to be introduced and taught.

*Measured in round 1 on Easy* [C]:

| | Notes equally far apart | Steps to the same string or the next one | Gestures of the player |
|---|---|---|---|
| Sakura | 60% | 79% | 44 taps, 7 long, 1 push, 1 slide |
| Kagome Kagome | 69% | 97% | 30 taps, 2 pushes, 4 slides |
| Tetsudō Shōka | 75% | 77% | 54 taps, nothing else |
| Usagi | 76% | 94% | 46 taps, 2 long, 4 pushes |
| Edo Lullaby | 37% | 75% | 42 taps, 4 long, 6 pushes |
| The wheel | 63% | 96% | 180 taps, 4 long, 1 slide |
| Sakura for two | 29% | 90% | 80 taps, 25 long, 1 push, 1 slide |

- **88% of everything the player does in round 1 is a plain tap** (476 of 539).
- **The levels cut the rhythm out.** Easy gives the player no two notes closer than 0.42 seconds, Normal none closer than 0.24. The koto plays the short ones. So the 46 skips of Tetsudō Shōka (long, short, long, short) reach the player only on Every note. In rounds 1 and 2 the player does not play a single one.
- **Pushes leave no time.** In both rounds 36 of 38 pushes end less than 0.25 seconds before the next note, most of them 0.14. The tail is drawn until just before the next note.
- **Long presses** leave about a second in round 1. They are tight in Sōran Bushi (2 of 2), Kōjō no Tsuki on Normal (2 of 4) and Tetsudō Shōka on Every note (4 of 5). With one hand, where the long press is the push, nearly all are tight.

*The way out* is my proposal [J]. Four rules:

1. **A figure is tapped, string by string, in its own rhythm.** The user, 24 December 2026: played as a slide コロリン would be too boring, and there is the risk that everything turns into slides. This replaces my first idea, one flick for three notes. What makes it lively is its three rhythms: even, long first, and two close together before a gap. Slides stay rare: the big one over all strings.
2. **Question and answer.** The teacher plays a line, the player answers with a figure, then they swap. Nobody plays an even tune from start to end. Passing patterns to and fro is real practice: shamisen and koto do it in the long instrumental parts of old pieces (掛け合い, [手事](https://ja.wikipedia.org/wiki/%E6%89%8B%E4%BA%8B)) [S].
3. **Every stop has a rhythm of its own.** One new one at a time, and only one that its song really has. After Usagi no stop of round 1 brings anything new today [C]; now each does.
4. **A hand is only held where it has time.** After a long press or a push the player's next note comes 0.6 seconds later or more. Otherwise the note is a tap, or the teacher takes the next one. On Easy a push is short: press until the note is up, then the koto holds it. Letting go exactly with the next note, as real players do, comes on Normal. Pink notes stand only at the end of a phrase, where a player lets the note sway (decided on 21 December 2026).

| Stop | Rhythm | The player | The teacher |
|---|---|---|---|
| Sakura | | Stays as it is | |
| **Kagome Kagome** | コロリン, all three rhythms | Ends each line with コロリン and plays low strings between. Then swapped. Then an echo: the same three strings and the same rhythm as the teacher just played | Asks with the tune, then answers |
| **Tetsudō Shōka** | ピョンコ, the skip | First verse: the wheels, low and high in turn, with wide jumps. Second verse: the tune, skipping | First the skipping tune, then the wheels |
| **Usagi** | The hop, ツル: the same string twice | The rabbit hops: tap, tap. The push stays, as a jump | Holds the low note |
| **Edo Lullaby** | 間, the breath | Waits, and comes in after the beat. It has twelve such places on Easy [C] | Plays in the rests |
| **The wheel** | ツルテレ: twice on one string, twice on the next | The thread in turns with the teacher instead of 180 taps in a row, first even, then with the double taps it has already | Twice as many notes |
| **Sakura for two** | All of them | At most six long presses instead of 25 | A voice of its own |

- **The order with the teacher stays:** first slowly, both with the tune, then at full speed with the second koto. Question and answer belongs to the second time.
- **The skip as people sing it.** It is written 3 to 1, but one author hears it [nearer to a triplet](https://www.12kai.com/cartoon/pyonko.html), 2 to 1; nobody measured it there [S]. That would also be easier: on Easy the short note lasts 0.24 seconds instead of 0.18. To be decided by ear. In 28 of the 46 skips both notes are on one string [C].
- **A test for every song of round 1,** so that it does not creep back: at most half of the notes equally far apart, at most three quarters of the steps to the same string or the next one, no note within 0.6 seconds after a hold. Many plain taps are no fault as long as they have a rhythm.
- **The other songs have such slides too** [C]: since 22 December 2026 three quick notes on neighbouring strings become a short slide. On Easy that is 24 of all 47 slides, ten of them in Tōryanse and seven in the duet of Kōjō no Tsuki; on Normal 32 of 66. To be decided: do they become taps again where they are slow enough?
- **First one song as a trial:** Kagome Kagome, the first one after the tutorial, beside the old version, so that both can be compared. The others follow only if it is more fun. Old challenge links must keep the old version.

*The trial, built on 24 December 2026* (`docs/lively.js`, `#/path/lively`), not online yet:

| | Old | New |
|---|---|---|
| Notes equally far apart | 71% | 43% |
| Steps to the same string or the next one | 97% | 67% |
| Least time after a push or long press | 0.14 s | 1 s |
| Slides | 4 | 2, the big one with its two last strings plucked |
| Length on Easy | 31 s | 72 s |

- **Six lines asked by the teacher** and ended by the player, the big slide for "who stands behind you?", five lines swapped, then the echo: four figures, each repeated by the player two beats later.
- **The exercise** before the first time takes 15 seconds and runs in time: always the same three strings, in three rhythms.
- **The words ko, ro, rin stand beside the strings,** right of the rings, in the exercise and in the song. The user likes them there. Cream is the teacher, yellow the player, and a long one has a line: kō.
- **Pale rings** show on the strings what the teacher plays.
- **A push only has to arrive.** Then the koto holds the string for the rest of the note.
- **To find out by playing:** is 72 seconds too long for the second song? Is the wait while the teacher asks right? Does the echo work by ear, or do the blossoms give it away?

*Round 2, the autumn night.* Its showcase, Kōjō no Tsuki, is decided (the user, 24 December 2026). Moon, insects, a ruined castle.

| | Piece | New | Length |
|---|---|---|---|
| 1 | Ten seconds of Kōjō no Tsuki as it will be | | |
| 2 | **Kōjō no Tsuki,** Easy: the bare tune | The largest tuning: all 13 strings | 92 s |
| 3 | Exercise, then Edo Lullaby and Usagi on Normal | Two strings together | 52 and 29 s |
| 4 | Exercise, then Mushi no Koe on Easy and on Normal, full of bells | Harmonic | 64 and 55 s |
| **5** | **Showcase: Kōjō no Tsuki,** Normal, with the teacher's second koto | Everything together | 80 s |

- **It fits exactly:** on Normal this piece needs pairs and harmonics and nothing else that is new [C].
- **The same piece can grow in between.** The game can switch harmonics, tremolos and scrapes on one at a time (`chart` in `game-core.js`) [C]. So after step 3 the player could already hear it with pairs.
- **The other route goes by scale:** round 3 stays in Hirajōshi. Ameagari is only two strings away from Sakura [C].

*Round 2 as it is now*, and what was counted for it on 24 December 2026 [C].

Built on 24 December 2026 and online since the same day (the user's decision):

- **The line** `#/path/round2` has the six stops of the table above. It opens after round 1. The showcase opens last. After it the map opens, no longer after round 1; whoever had the map open keeps it.
- **A teacher at every stop.** New second voices for Kōjō no Tsuki and Mushi no Koe; Edo Lullaby and Usagi use the ones from round 1. In Kōjō no Tsuki the teacher plays the target note at the moment each of the seven pushes should arrive, so the player hears whether the push went far enough.
- **Before the first stop** seven seconds of the showcase, once.
- **Scenes:** Mushi no Koe has the autumn moon, Edo Lullaby the old city at night. Both existed already.
- **Not heard by anybody yet:** the two new voices. Nobody has tried the round on a real phone.

- **Its pushes are all of one kind:** pluck, then press half a beat later. Five go up a whole tone, two a half tone. None comes before or with the pluck. The other songs of ours have none either; only the koto itself plays some in Rokudan (6), Maritsuki (8) and "Sakura, long" (1) [C].
- **A koto player would play it differently** [J]: in plain Hirajōshi, without moving 13 bridges, and pressing the four notes that are missing, before the pluck. That version exists now as the last piece of the koto school below.
- **My proposal:** round 2 ends with the version we have. The pressed one becomes the song's last form, in round 3 or later, once "press first" has proved itself in the school. Otherwise round 2 would bring three new techniques.

**Two trial routes** (the user, 24 December 2026): our own koto school, and beside it Kotomen's school with Kotomen's songs. They do not mix, and "Next" never leads from one to the other.

**Kotomen's school**, `#/path/kotomen`: the six songs of lessons 3 to 8, in that order, each with its own tuning, the name of its composer and a link to its lesson. Built on 24 December 2026 (`docs/kotomen.js`) and online since the same day, as a trial (the user's decision).

- **The notes** come from the free scores. Each song has two versions, staff notation and string numbers. A script compared every note with both: no difference [C].
- **Two places where the versions differ:** Blue Rose has the speed 78 with string numbers and 65 in the staff version; we took 78. In the last two bars of Suzuran no Sasayaki the tremolo goes on while the left hand plucks below it; the staff version ends it earlier. We took the version with string numbers.
- **Sumire no Kaori has no speed on the sheet.** Ours is 80, a guess.
- **Levels:** all on Normal, only Suzuran on Every note, because of its tremolos on two strings. There too it sounds at the speed on the sheet.
- **What the koto plays by itself:** the low strings under a tremolo, since one hand cannot do both, and the middle note where three sound together.
- **To check by ear, against the videos:** the speeds, the sound of the bare fingers in Kalmia, and whether the quick pushes in Lupinus no Shiori can be played on a phone (three of them come 0.4 seconds after the note before).

**The koto school** (asked for by the user on 24 December 2026, built and put online the same day). A path of its own beside the numbered rounds, `#/path/school`, with nine small pieces after the order of Kotomen's lessons:

| | Piece | After lesson | Teaches |
|---|---|---|---|
| 1 | Down and up again | 2 | Every string once, letting notes ring |
| 2 | Two hands | 3 | Two strings together |
| 3 | Three picks | 4 | Pairs in quick succession |
| 4 | **Press, then pluck** | 5 | Press first (先, 押し手): **new in the game** |
| 5 | **Pluck, then press** | 5 | The push we have, a beat later and right after the pluck |
| 6 | **Three ways to press** | 5 | All of them in one piece |
| 7 | A long breath | 7 | Tremolo on one string |
| 8 | Two at once | 8 | Tremolo on two strings |
| 9 | **Kōjō no Tsuki, pressed** | | The tune by Taki in Hirajōshi, 13 pressed notes |

- **The music is ours,** 24 to 45 seconds each. Each stop links to its lesson. Lesson 6, plucking with the bare little fingers, and lesson 1, picks and sitting, have no piece.
- **One tuning for all,** Hirajōshi. The pieces in the lessons have a tuning each.
- **Press first, how it works:** the golden bar runs 0.7 seconds ahead of its blossom. The hand goes down when the bar reaches the ring, and the bar turns green. Whoever is late hears the open string. "With the pluck" counts as well, up to 0.15 seconds after it. On the same string the hand may stay down and only goes deeper or less deep.
- **It counts for nothing else:** open from the start, no petals, nothing opens on the map. The points of all other songs are unchanged.
- **To find out by playing:** is 0.7 seconds the right lead? Is it clear that the hand comes first? Are the pieces worth playing twice?

**After the tutorial, one question about music.** Decided on 24 December 2026 (the user): the game asks whether the player has played an instrument, and whether the harder parts should open at once. Whoever says yes still has to finish the technique pieces with their exercises. My proposal [J]:

| Question | Answers |
|---|---|
| Have you played an instrument before? | No, this is new. A little. Yes, for years |
| Only after "Yes": Open the harder versions now? Every technique still starts with its own short lesson | Open them now. One step at a time |

- **What opens:** every song on Normal, and the wheel right after the tutorial. A version that needs a technique opens once that technique is learned.
- **What stays:** one exercise and one practice piece for each technique: Usagi for the push, Edo Lullaby on Normal for pairs, Mushi no Koe for the harmonic, Sakura on Normal for the pull, "Sakura, long" for the tremolo, Sōran Bushi for the scrape.
- **What can be skipped:** the Easy versions.
- **"A little"** starts like "No". When all of round 1 went well, the game offers the faster way.
- **It can be changed** later in the settings. Nobody is asked for their age.

*Who wrote the three protected pieces?*

| Piece | By | Protected |
|---|---|---|
| Itoguruma | Satō Yoshihisa, [born in 1949](https://www.youtube.com/watch?v=POAz-jlieZ4) [S, from a search summary], runs a video channel | Until 70 years after death: not before the end of 2096 |
| Hanaikada | Sawai Tadao, 1937 to 1997 | Until the end of 2067 in Japan and the EU |
| Sakura for solo koto | The tune is old and free. The arrangement is by Ōhira Terumi, who [still publishes](https://onlineshop.mother-earth-publishing.com/items/156018570) | The arrangement: not before the end of 2096 |

We take what they teach, not a single note.

**Instead of Itoguruma: is there something ready?** Not quite [C].

| Way | For | Against |
|---|---|---|
| **Tetsudō Shōka with the train as second koto** | In the game now. 76% of the steps are small, 38% of the patterns come back, and the koto's own 126 notes make 2.4 a second | Five strings, 53 seconds, one note a second: calmer |
| **A wheel of our own** | Exactly what is needed. Silk spinners really sang at work: there are [reeling songs from Okaya](https://note.com/cute_auk833/n/nd79b6543b77f) in the Alps and [from Amami](https://kudadon.amamin.jp/e182231.html) in the south, and one of these tunes could be its heart | Has to be composed, and the tune checked |
| **Miyagi's Tanima no suisha,** the water wheel in the valley | Allowed since the decision below | For koto and shakuhachi. We have no notes and do not know how hard it is |

Decided on 24 December 2026: our own wheel gets composed. Tetsudō Shōka comes before it as the first step towards an even flow.

*The wheel, what it needs* (being composed since 24 December 2026) [J]:

1. About 90 seconds, in Hirajōshi, the scale of Sakura.
2. The player: about two notes a second at full speed, nine of ten steps to the next string, no push, one string at a time.
3. Three parts: a pattern on three strings; the same pattern wandering up and down the whole koto; both together, a little faster.
4. The teacher: a running pattern of about four notes a second that never stops, soft and low.
5. Never the tune, the rhythm or the pattern of Itoguruma. Whoever writes it should not have its sheet open.

*Inside one tune:*

1. **The teacher plays one phrase,** the player listens. Once, about five seconds, and a tap skips it.
2. **First time through and second time through:** once both play the tune, once the teacher plays the second part. Kagome played twice is still under a minute. **Which one first is to be decided** (the user). Real lessons begin together: the teacher plays the pupil's part along, and the second koto comes when the pupil knows the tune (Halliwell, page 32) [S]. In the school visit above the pupils first played alone, and the second koto came at the end. My choice is the tune together first, but it should be heard: build both for Kagome Kagome and compare.
3. **The teacher is a little softer** and gives the beat.
4. **When the player gets lost,** after three missed blossoms, the teacher joins the tune again until three are caught. No word of blame, no points lost beyond the missed ones.

*What changes from round to round:*

| Round | The player | The teacher |
|---|---|---|
| 1 | The bare tune | Plays the tune along, then a simple second part. Helps when needed |
| 2 | Adds the second string to the tune, taken over from the teacher, and the first harmonics | Goes straight to the second part |
| 3 and 4 | Adds pulls, tremolos and scrapes | Plays a richer part, no longer helps |
| 5 | Has every note | Rests: the tune alone, or "Swap parts" and the player accompanies |

**Built on 24 December 2026 with the five songs that exist** [C]: the line, the teacher, two times through, the taste of later and the question about music (`docs/round.js`). The wheel, Sakura for two and the second voices join when they are composed. Until then the teacher in Edo Lullaby has only 10 notes in 66 seconds, so there the second voice matters most [C]. Not built: the teacher playing one phrase first, and offering the harder versions to those who answered "A little".

*How to build it, smallest step first* [J]:

1. **The round as a line.** Sakura, Kagome, Tetsudō Shōka, Usagi, Edo Lullaby, the wheel, Sakura for two, one after the other on Easy. Until round 2 is built, the map opens after round 1 as it does today. What somebody has opened already stays open.
2. **Tetsudō Shōka gets its train.** The 126 notes that the koto plays by itself on Easy come from the second koto. No new music needed.
3. **Two times through** in the small tunes. Only the second time counts, and it is the song as it is today. So best scores, petals and challenge links stay valid. Kagome in both orders, to compare.
4. **The taste of later,** and the question about music after the tutorial.
5. **The new music:** the wheel, Sakura for two, and second voices for Kagome, Usagi and Edo Lullaby. Edo Lullaby keeps its four pushes on string 3.

On phones the second koto comes from stored notes already [C], so it costs hardly any computing.

*Songs for this, and may we use them?* The tune only, never a printed arrangement. The words are not needed. Japan protects 70 years after death, but whoever died before 1968 is free there already, because the old limit was 50 years. The EU counts 70 years, but probably lets go of a foreign work when its own country does [S]. This is no legal advice.

| Flag | Tune | Who, and when they died | Books | Good for |
|---|---|---|---|---|
| **In the game** | Sakura, Kagome, Usagi, Edo Lullaby, Tōryanse, Mushi no Koe, Sōran Bushi, Kōjō no Tsuki, Furusato, Rokudan | Old tunes; Taki 1903; Okano 1941 | 1 to 4 each | |
| **Yes** | **Hotaru koi** | Children's rhyme | 2 | Echo with the teacher, round 1 |
| **Yes** | **Counting song** (Kazoe-uta) | Old | 2, and a first piece at a [music school](https://www.shimamura.co.jp/lesson/course/koto/index.php) | Round 1 or 2, half-step scale |
| **Yes** | Tako tako agare, Hiraita hiraita | Children's rhymes | 1 | The very first notes |
| **Yes** | Edo Nihonbashi | Old song from Edo | 2 | Tokyo path, round 2 |
| **Yes** | **Haru no Ogawa**, Oborozukiyo, **Momiji** | Okano Teiichi, [1941](https://ja.wikipedia.org/wiki/岡野貞一) | 2, 1, 1 | Round 2. Schools sing Momiji in two parts, as far as I know |
| **Yes** | **Hana**, Oshōgatsu, Hato poppo | Taki Rentarō, [1903](https://ja.wikipedia.org/wiki/滝廉太郎) | 1, 0, 0 | Hana was written for two voices, as far as I know |
| **Yes** | Yūyake koyake | Kusakawa Shin, [1948](https://ja.wikipedia.org/wiki/草川信) | 2 | Round 2 |
| **Yes** | Akai kutsu, Nanatsu no ko | Motoori Nagayo, [1945](https://ja.wikipedia.org/wiki/本居長世) | 1, 0 | Rounds 2 and 3 |
| **Yes** | Teru teru bōzu, Koganemushi, Shōjōji | Nakayama Shimpei, [1952](https://ja.wikipedia.org/wiki/中山晋平), free in the EU since 2023 | 1 each | Funny tunes for round 2 |
| **Yes** | Hama chidori | Hirota Ryūtarō, [1952](https://ja.wikipedia.org/wiki/弘田龍太郎), the same | 1 | Round 3 |
| **Yes** | Twinkle Twinkle, Chōchō | Old European tunes | 1, 2 | Everybody knows them |
| **Check first** | The frogs' round (Kaeru no gasshō) | German tune, no composer found. The Japanese words are protected | 0 | A round with the teacher |
| **Yes** | Etenraku Imayō, for koto and shakuhachi | Old court tune, nobody is named as its author; the arrangement is our own | Finished, not online yet (24 December 2026) | First stop of the classical route below; until that exists, last on the path of Kyoto. Its number in challenge links is 48; the next new song takes 49 |
| **Check first** | Chatsumi | School song without a named author | 1 | Later |
| **Check first** | Takeda and Itsuki lullabies | Folk songs with a painful history; the known versions may be arrangements | 1 each | Later, with care |
| **Yes** | Ureshii hinamatsuri | Kawamura Kōyō, [1946](https://ja.wikipedia.org/wiki/河村光陽), from 1936. Free in Japan and the EU, in the USA probably from 2032 [calculated] | 1 | Later |
| **Yes** | Tanabata-sama | Shimofusa Kan'ichi, [1962](https://ja.wikipedia.org/wiki/下総皖一): free in Japan, so by the EU's rule there too, and without any doubt from 2033 | 1 | Round 1 or 2 |
| **Yes** | Aka tombo | Yamada Kōsaku, [1965](https://ja.wikipedia.org/wiki/山田耕筰): the same, without any doubt from 2036 | 1 | Round 2, an autumn evening |
| **Yes** | **Maritsuki** | Miyagi Michio, written in [1943](https://hishidakoto.com/1834/): free in Japan and the EU, in the USA not before 2039. See "Miyagi's works" below | | In the game since 21 December 2026 |
| **No** | Tulip, Umi | Inoue Takeshi, 1974 | 2, 1 | |
| **Yes, while the game is free** | Kotomen's six little pieces (above) | Ōkawa Yoshiaki, 2022. Protected; the user relies on the permission given in the videos for free, non-commercial use | | A route of their own, Kotomen's school |
| **No** | Itoguruma, Hanaikada, the solo Sakura, Sandan no Shirabe, Tsuchi Ningyō, the teacher's duets by Yoshizaki, pop, film and anime | Modern. Sawai Tadao died in 1997: until the end of 2067 | | Models for our own pieces |

"Books" counts the four song books above. Where no source is linked, "old" and "children's rhyme" are common knowledge and still need a source before a tune goes in, and so does its first print. The years of the songs by Kusakawa, Nakayama, Hirota and Motoori matter for the USA: anything printed before 1931 is free there. Nanatsu no ko is from 1921 and [Akai kutsu from 1922](https://www.asahi-net.or.jp/~cp7t-mrt/music/syouka05/akaikutu.html) [S]; the others were not found.

**Three routes for later** (ideas of the user, 24 December 2026; what follows is my evaluation [J]).

*1. The classical route, with Rokudan.* Yes: there is a real ladder, all of it is free everywhere, and it needs no singing.

| Stop | Piece | Why here |
|---|---|---|
| 0 | **Etenraku Imayō** for koto and shakuhachi | Decided by the user on 24 December 2026. In temples of Kyūshū, words were sung to this melody of the court, and the first koto songs grew out of that (our history notes) [S]. So the road begins here. In the game since the same day, on the path of Kyoto until the route exists |
| 1 | Himematsu | The first piece of the [koto book of 1888](https://www.ndl.go.jp/kaleido/entry/24/3.html), which was used by beginners [S] |
| 2 | Rokudan, first section, then all six | First exam piece. Each section is a little faster |
| 3 | Hachidan | Second exam piece |
| 4 | Midare | Third exam piece, the free one |
| 5 | Akikaze no Kyoku, only the prelude | Six sections that fit those of Rokudan: two players at once |
| 6 | Chidori no Kyoku, only the parts without song | Waves and plovers, 1855 |
| 7 | Godan Ginuta | Two equal kotos, quotes Rokudan, near the top of every list |

- **On the map** it is a trail of its own, the road the music really took: northern Kyūshū, where temple and samurai koto began; Edo, where Yatsuhashi learned it; Kyoto, with Rokudan, Hachidan, Midare, Akikaze and Godan Ginuta; Nagoya, home of Chidori no Kyoku. Okinawa could join, because it has an old Rokudan of its own (our history notes) [S].
- **Where the notes come from:** the book of 1888 has Rokudan in staff notation and is [digitised by Japan's National Library](https://dl.ndl.go.jp/info:ndljp/pid/857651) [S]. That is the clean, free source we were missing. The others need an old print too.
- **When:** the first section stands in the game. The trail opens after round 3, when pushes, pairs and pulls are known.

*2. A Miyagi route.* A good route of its own: one name, a life story and pieces for every level. The order follows the teacher's list above.

| Stop | Piece | For |
|---|---|---|
| 1 | Three Games: Maritsuki, Kakurenbo, Kisha gokko | Solo |
| 2 | Fūrin (wind chimes) and Senkō hanabi (sparklers) | Solo |
| 3 | Haru no otozure | Koto and flute, or two kotos |
| 4 | Kinuta | Two kotos |
| 5 | Sakura Variations | Two kotos and bass koto |
| 6 | Matsuri no taiko | Solo |
| 7 | Haru no Umi | Koto and flute, or two kotos |
| 8 | Tegoto, Sarashi-fū Tegoto or Seoto | Solo or duet, very hard |

- **On the map:** the stations of a life. Kobe, where Miyagi was born; Tokyo; the Inland Sea, whose voyage in 1917 led to Haru no Umi (our history notes) [S].
- **Later: yes.** We have the notes of one page only, Maritsuki. Eight pieces from old prints or by ear are months of work for people.
- **Paid: possible, but not decided by us alone.** Free music may be sold, and what we would sell is our own work: the levels, the second koto, the teaching. Three things stand against it today: there is no way to pay, a public repository cannot hold paid content, and in the USA stops 1, 2, 6 and most of 8 are still protected, so there it could not be sold.
- **My advice:** build Haru no Umi and Kinuta for everybody first, as showcases. Decide about paying when the route exists. Before selling anything under this name, write to the [Miyagi association](https://miyagikai.gr.jp/).

*3. Pieces for three and more kotos.* As a performance only in "Play together". In solo a player can practise koto 1, 2, 3 and so on, and the others play along.

- **Why it is good:** nobody has to learn a part in front of friends, and a part learned alone is a reason to meet. Practising alone gives petals for the part, the showcase itself only happens together.
- **What it needs:** today "Play together" knows two parts; from the third player on they are doubled [C]. A piece needs a list of parts instead. On a phone the other kotos should come from stored notes, so that three kotos do not have to be calculated.
- **The first piece can be Rokudan.** Its sections two to six have the same length, and players have always [played different ones at the same time](https://www.ndl.go.jp/kaleido/entry/24/1.html) [S]. That makes a piece for up to five from one piece.
- **After that:** Miyagi's Fubuki no hana for four kotos, the Sakura Variations for two kotos and bass koto, and our own songs set for three.

**First choice** [J]: Haru no Ogawa, Momiji and the counting song for round 2, Hana for round 3. Hotaru koi, as an echo with the teacher, is a small extra.

**Miyagi's works: what is free, and where** (24 December 2026, no legal advice). Miyagi Michio died on 25 June 1956.

| Where | Rule | Since when |
|---|---|---|
| Japan | 50 years after death at that time. The longer term is only for people who [died in 1968 or later](https://www.bunka.go.jp/seisaku/chosakuken/hokaisei/kantaiheiyo_chosakuken/1411890.html) [S] | 1 January 2007, everything |
| EU | Protection of a foreign work ends when it [ends in its own country](https://www.legislation.gov.uk/eudr/2006/116/article/7) [S]. Some countries may have older exceptions | Probably 1 January 2007, surely **1 January 2027**, everything |
| USA | 95 years after the first print, whatever the year of death. Everything [printed before 1931](https://guides.library.cornell.edu/copyright/publicdomain) is free [S] | **1 January 2027** also what was first printed in 1931 |

**Decided on 24 December 2026 (the user): music that is free in Japan and in the EU may be used, Miyagi's included.** So Maritsuki stays, and every piece in the three lists below is open to us.

**What remains is the USA:** the site and the repository lie with GitHub. If somebody complains there about a piece from the third list, it could be taken down. The year of the first print decides; a record is not a print there, as far as I know.

*Free everywhere from 1 January 2027* [S]. Both were in print by September 1931, according to our own notes:

| Piece | Year | For | In the game [J] |
|---|---|---|---|
| **Haru no Umi**, the sea in spring | 1929 | Koto and shakuhachi | The great goal of the Inland Sea. The second koto takes the flute's part |
| **Sakura Variations** | 1923 | Two kotos and a bass koto | The last form of "from Sakura to Sakura" |

*Very probably free too, once a first print from 1931 or earlier is found.* All without song:

| Piece | Year | For | In the game [J] |
|---|---|---|---|
| **Kinuta**, the fulling block | 1928 or 1929 [from the order of a complete edition] | **Two kotos** | The first real Miyagi duet |
| **Tanima no suisha**, the water wheel in the valley | about 1923 [the same] | Koto and shakuhachi | Could stand next to our own "wheel", or in its place |
| **Seoto**, sound of the rapids | [1923](https://www.youtube.com/watch?v=uioySaeXQf4) | Koto and bass koto | A showpiece, hard |
| Haru no otozure, spring comes | 1924 | Koto and shakuhachi | Calm duet |
| Kotori no uta, song of the little birds | [1928](https://www.kotosangen.com/kotosangen/xiao_niaono_ge.html) | Koto and two shakuhachi | |
| Kyō no yorokobi, joy of today | by 1929 | Koto and bass koto | |
| Ochiba no odori, dance of the leaves | 1921 | Koto, shamisen, bass koto | The piece for muting |
| Fubuki no hana, flowers in the snowstorm | 1919 | Four kotos | "Play together" |
| Karaginuta | [1913](https://ja.wikipedia.org/wiki/唐砧) | Two kotos, two shamisen | |

*Free in Japan and the EU, not in the USA.* The years are the earliest possible:

| Piece | Written | Free in the USA from |
|---|---|---|
| Counting-song Variations, solo | [1940](https://www.kotosangen.com/kotosangen/shue_bei_bian_zou_qu.html) | 2036 |
| Three Games: **Maritsuki**, Kakurenbo, Kisha gokko, solo | 1943 | 2039 |
| Tegoto, solo | [1946](https://komuso.com/pieces/pieces.pl?piece=2620) | 2042 |
| Sarashi-fū Tegoto, two kotos | [1952](https://ja.wikipedia.org/wiki/さらし風手事) | 2048 |
| Fūrin and Senkō hanabi, Mushi no uta; Isuzugawa, Matsuri no taiko, Nakazora ginuta, London no yoru no ame, solos | After 1940, the last four after 1946 | 2036 or later, 2042 or later |

*Left out:* songs and children's songs, because the game has no singing and the poets have rights of their own. Etenraku Variations, because others wrote the orchestra part.

- **How the years in brackets were found:** a [complete edition on record](https://s.jtcf.jp/item.php?id=vzcg-8302) puts the works of each kind in the order in which they were written. Kinuta stands between Kyō no yorokobi (played in November 1929) and Haru no Umi (end of 1929), Tanima no suisha between the Sakura Variations and Seoto, both of 1923.
- **What would settle it:** the [catalogue of Miyagi's works](https://rnavi.ndl.go.jp/mokuji_html/025932453.html) with its list of years, and the first prints in Japan's National Diet Library.
- **Buying a score does not give any rights,** and it does not have to: the music is free. A bought score is a clean source to read the notes from. We write them down in our own form and keep the pages private: no scan, no photo, no copied layout.
  - *Allowed to take:* what Miyagi wrote, that is strings, rhythm, tuning, techniques and both koto parts.
  - *Not to take:* what somebody added later, such as an extra part, a new ending, fingerings, foreword or notes. Japanese law has [no right of the publisher in the printed page as such](https://www.kottolaw.com/column/231127.html), but creative additions can be protected. The EU lets its countries protect scholarly editions for [up to 30 years](https://www.legislation.gov.uk/eudr/2006/116/article/5); in Germany it is 25 [S].
  - *Buy paper, not downloads.* Downloads often come with terms of their own.
  - *Avoid these, although they carry a Miyagi title:* "編曲砧" and "編曲さらし風手事" (arranged) and "春の海幻想" (fantasy). The shop names Makino Yutaka as the composer of all three [S].
- **Which ones to buy** (plain editions, collection 宮城道雄作曲集 of the publisher 大日本家庭音楽会, prices of 24 December 2026 in the [shop of the Miyagi association](https://miyagikai.gr.jp/product-category/score/)) [S]:

  | Score | Yen | For |
  |---|---|---|
  | [砧 Kinuta](https://miyagikai.gr.jp/product/砧/) | 1,045 | First duet for two kotos |
  | [春の海 Haru no Umi](https://miyagikai.gr.jp/product/春の海/) | 1,210 | Showcase of round 4. Look for an edition with the score in staff notation: the flute part is sold separately otherwise |
  | 雲のあなたに・赤い牛の子・**谷間の水車** Tanima no suisha | 990 | A look at the water wheel |
  | 独奏曲集: Counting-song Variations, Summer Pieces, **Three Games** | 1,265 | The missing rest of Maritsuki |
  | さくら変奏曲 Sakura Variations | 1,210 | From Sakura to Sakura |
  | Later: 春の訪れ・比良; 吹雪の花; 瀬音 | 1,155; 1,155; 1,210 | Miyagi route, four kotos, showpiece |

  The shop is closed until 6 January 2027. The Miyagi museum in Tokyo is being rebuilt until spring 2027. The National Diet Library in Tokyo is open from 5 January, except 10 and 11 January; there one can look for first prints and their years.
- **Never from somebody's recording.** The violin version of Haru no Umi is by Renée Chemet and has rights of its own.

**The path: collect scales and techniques.** This is the progression of the whole game. Scales are unlocked today, with a seal, a card and a tuning. Techniques get the same: a seal, a card with one sentence and the Japanese name, and an exercise of about ten seconds in place of the tuning. Then the song starts and uses it at once.

**One path for each region of Japan.** Decided on 20 December 2026: the regions are separate paths, and inside a region each song is harder than the one before. This replaced the one long path in six groups by technique. Built the same day: the map is in the game [C].

1. **The start** is the same for everybody. Today: Sakura, Hotaru no Hikari and Usagi, all on Easy (from 24 December 2026 on it is to become "Learning with a teacher", above). They bring the first three scales, long notes, the slide and the push. After them the left hand belongs to the player.
2. **Then the map opens** (today; since 24 December 2026 the plan is a straight line of rounds, and the map opens later). All regions are open at once, and the player picks one. Inside a region a stop opens when the one before it was played. Whoever is stuck goes on in another region.
3. **"Next" stays in the region.** At its end it offers the region with the easiest open stop of this round.

**Rounds: the whole map, again and again.** (Replaced on 24 December 2026 by "Rounds with a showcase" above; kept because the rules below still help.) Decided on 20 December 2026: the player goes through all regions once with a small set of techniques. When every open song in every region is played, the next techniques unlock, and the player goes through the regions again with them. The player's words: complete "all songs across all regions that are unlocked", then "goes through all regions again to play with more techniques". The map stays as it is; the rounds change what opens when. Until this is built, a harder level opens as soon as the one below it was passed [C].

Each version of a song belongs to the first round that has all its techniques. Sorted that way, the 42 versions in the game on 20 December 2026 gave this [C]. There are 20 songs now; since 24 December 2026 "Rounds with a showcase" (above) replaces this order:

| Round | New techniques | Songs | Music, in minutes | Songs to play |
|---|---|---|---|---|
| **1** | Tap, long note, slide, push | 14 | 13 | Every song on Easy. All eight scales |
| **2** | Two strings together | 7 | 4 | On Normal: Edo Lullaby, Kagome, Furusato, Usagi, Zui Zui, Ode to Joy, Hotaru |
| **3** | Scrape, harmonic | 4 | 4 | On Normal: Tetsudō Shōka, Tōryanse (scrape), Mushi no Koe, Kōjō no Tsuki (harmonic) |
| **4** | Pull, tremolo | 3 | 4 | On Normal: Sakura (pull), Sōran Bushi (tremolo), "Sakura, long" (both) |
| **5** | Tremolo with two fingers, and all the notes | 14 | 10 | Every song on "Every note". It unlocks nothing, so nobody has to finish it |

Later techniques, such as the push before the pluck and vibrato, become rounds of their own after the fourth.

**Touching the strings opens with its technique** (from the user, 21 December 2026, not built). Until harmonics are unlocked, the player sees nothing of them and can't set one off: no white rings in free play, no circles in songs, and no harmonic from a string that is touched while it is plucked. Today free play shows the white rings from the start, and the touch works by level, not by what was unlocked: always on Normal and Every note, on Easy as soon as the left hand is the player's [C].

**Muting as a technique of its own, right after the slide** (idea from the user, 21 December 2026). It is very simple: put a finger on the string, and the sound stops. That would place it in round 1, long before the harmonic in round 3. Then the touch opens in two steps: first it only stops a string, later it also gives harmonics [J]. **Checked on 24 December 2026.** The answer speaks against a technique of its own:

- **It is young, like the harmonic.** Our koto notes know it as スタッカート (staccato): touch the string halfway between the bridge and the right end, and it stops. Miyagi Michio brought it into koto music from Western music around 1920; the first dated piece is Ochiba no odori, 1921 [S]. Classical pieces and folk songs let the strings ring.
- **It is the same touch as the harmonic,** at the same place. Before the pluck it gives the harmonic, after the pluck it stops the string [S].
- **None of our songs asks for it** [C].
- **Decided on 24 December 2026 (the user): muting is added only when a song uses it.** Until then it has no seal, no card, no exercise and no sign in a song. What free play has stays: a touch left of the rings stops the string there.
- **My proposal for the rest:** no seal and no round for it. The touch opens with the harmonic in round 2, and the card for the harmonic gets one sentence: "Touch a ringing string there, and it stops." It becomes a technique once a piece from the 1920s or later needs it [J].

The questions as they stood:

- **Is muting needed anywhere?** Look for it in the songs we have, in the pieces planned in section 8, and in lessons and sheet music for the koto. Does a rest ask for silence, or does the string usually ring on? No song in the game asks for it today [C]. If none needs it, it needs a song or a short passage where the silence is worth hearing, or it stays a free extra.
- **Before or after the harmonic?** See which of the two comes first where koto is taught, and where the first piece that needs muting stands.
- **What it is called.** 消し爪 (keshizume) in the table in section 4 is something else: a finger at the bridge that makes the string buzz. Muting needs its proper name for the seal and the card.
- **How it would be shown** in a song: when to touch, which string, and how that differs at first glance from a white blossom.
- **What a pluck does on a touched string** before harmonics are unlocked. My proposal: it sounds like any other pluck [J].

**Rules for the rounds.** The idea is the user's, these details are a proposal [J]:

- **Played through is enough.** A song counts when half of it is in bloom, as today. Nobody needs a high score or a perfect technique to go on. Petals stay for those who want more.
- **One song must not stop everything.** This is the risk of the rule: before, whoever was stuck went on in another region. So after three failed tries of the same song the game offers "Practice slowly", which exists already. A slow try then counts for the round, but brings no petals. Today it counts for nothing [C].
- **"Let the koto do it" counts too.** Whoever cannot do a technique can still finish the round.
- **Inside a region** the songs of a round open one after the other, from easy to hard.
- **A region with nothing new** in a round shows as finished for this round, not as locked.
- **The map shows the round:** "Round 2: two strings together, 3 of 7". A region that still has songs in this round shows closed buds; they open as the songs are played.
- **The end of a round is a big moment.** The whole map blooms, the seals of the next techniques appear with their exercises, and the buds close again for the new round.
- **What is open stays open.** A round that was opened once is remembered. A song that we add to round 1 later is offered, but closes nothing. Songs that somebody has passed already stay open too.
- **A friend's challenge** can be played even when its song is still locked, as today.
- **No region waits for songs that do not exist.** Okinawa does not count until it has some.

**Songs in groups by scale** (from the user, 21 December 2026, not built). The player should practise one scale in several songs before the next one comes, instead of meeting a new scale all the time. Today it is the other way round [C]: each of the first three songs brings a new scale (Sakura, Hotaru no Hikari, Usagi), and the Tokyo and Kantō path has three scales in four songs. All eight come in round 1.

The songs in the game, by scale [C]:

| Scale | Songs |
|---|---|
| Hirajōshi | Sakura; "Sakura, long" |
| Nogijōshi | Hotaru no Hikari, Kagome Kagome, Tetsudō Shōka |
| Miyako-bushi | Usagi, Edo Lullaby |
| Skip four and seven | Mushi no Koe, Sōran Bushi |
| Do re mi | Furusato, Ode to Joy |
| Miyako-bushi from A | Only Tōryanse |
| Light and shade | Only Zui Zui Zukkorobashi |
| Castle minor | Only Kōjō no Tsuki, with its duets |

- **Three scales have one song each.** They need a second one, or they come last. When new songs are chosen, a scale that is short of songs counts as much as a region that is.
- **The map stays, and the player jumps around on it** (decided by the user, 21 December 2026). The scale decides which songs are next, the region where they stand: a new scale lights up its songs on the map, wherever they are, and the next scale opens when they are played [J]. "Next" then follows the scale and travels to another region, instead of staying in one as today. The price: fewer paths are open side by side.
- **Small changes to a famous scale belong to that scale** (the user, 21 December 2026). Example: Hirajōshi for the solo Sakura, with one string tuned to C, as far as the user knows. Our Hirajōshi on D has no C [C]; the nearest strings are the B flats and the Ds, each a whole step away [calculated]. Which string it is has to be checked in a source before the piece is built. Such a variant stands in the group of the main scale and shares its seal. Before the song the player moves only the strings that differ, and a line says which [J]. My proposal for the limit: one or two strings; with more it is a scale of its own [J].
- **It is string 4,** raised from B flat to C, in the arrangement by Ōhira Terumi (looked up on 24 December 2026) [S].
- **"Clearing sky" is such a variant too** [C]. The scale of our own piece Ameagari is Hirajōshi with strings 4 and 9 raised to C. It has a seal of its own today, because it is older than this rule. **Decided on 24 December 2026 (the user): it is Hirajōshi.** So it shares that seal, and before Ameagari only the two strings are tuned, with a line that says which. Whoever has the seal 晴 already keeps everything they have played; it becomes the seal of Hirajōshi.
- **None of the first eight scales is such a variant** [calculated]. Compared string by string with Hirajōshi, moved up or down to fit best, Nogijōshi is the closest with 4 strings different; the others differ in 7 to 10. So the rule counts for new pieces, and the three scales with one song each stay on their own.
- **Techniques fill the gap.** Inside a group the scale stays the same, so something else may be new: a technique, a second string, a faster tune.
- **Less tuning in between.** The koto is already in the right scale for the next song of the group, so the big tuning belongs to the start of a group.
- **What else moves with it:** the shared start, the rounds above, and the steps of tuning in section 5, which count scales.

**What this changes** (24 December 2026). Three decisions stood side by side: a path for each region, techniques in rounds, and songs grouped by scale. With "Rounds with a showcase" above, each gets a single job [J]:

- **The round** brings at most two new techniques and ends with its showcase.
- **Scale or theme** chooses the songs of the round.
- **The region** is only the place on the map. It opens as a path of its own later, when it has at least three songs that really belong there. Today that is true for Tokyo [C]. What somebody has opened already stays open.
- **Tuning help follows the round,** not the number of scales: everything in round 1, everything with the octave in round 2, only blossoms in round 3, by ear from round 4 on. These are the four stages the game has already (`HELP` in `tuning.js`).
- **Bridges can fall** from round 2 on, as today from the fourth scale. Crowded bridges come in round 4.
- **White rings, harmonic circles and the touch** open in round 2, with the harmonic.

The five rounds above in this section, sorted by technique, are replaced by this. The passage below on thin rounds stays as a list of regions that lack songs.

**Where the rounds are still thin.** "All regions again" is only true for rounds 1 and 5 today [C]. Round 2 has nothing in the North and in Kyūshū. Round 3 reaches only Tokyo and Kantō, Kyūshū and the Inland Sea, round 4 only "All of Japan" and the North. The new songs can fill this [J]:

| Round | New songs that would help most |
|---|---|
| 2 | Saitarō Bushi (North), Kuroda Bushi (Kyūshū) |
| 3 | Kokiriko Bushi with a scrape (Centre), Aizu Bandaisan with a scrape (North), Maritsuki with harmonics (all of Japan) |
| 4 | Rokudan, first section, with pulls (Kyoto), Itsuki Lullaby with pulls (Kyūshū), Konpira Fune Fune with a tremolo (Inland Sea) |
| 5 | The classical pieces as the last stop of their region |

Every new folk song also gets an Easy version for round 1. That makes round 1 longer each time. At about 20 songs it should be split in two [J].

**How hard a song is.** One number for each song and level, counted from our own files with the same formula: notes per second, the fastest passages, how far the hand jumps, how many pairs, which techniques, and the length [C]. The weights are my choice [J]. The result goes from 3 to 15 and is shown as 1 to 6 blossoms: up to 4.5 is one, 7 two, 9 three, 11 four, 13 five, more is six. For songs that do not exist yet the blossoms are a guess [J]. For the old koto pieces they follow the schools (section 4), so they cannot be compared exactly with our short songs.

| Region | Why these songs | Path, from easy to hard (blossoms) | Still to make |
|---|---|---|---|
| **All of Japan** | Songs that belong to no single place | Start: Sakura Easy, Hotaru no Hikari Easy, Usagi Easy. Later: Usagi Normal (3), Sakura Normal (3), Hotaru Normal (3), Sakura, long Normal (4), Sakura, long Every note (6) | Maritsuki; Sakura Variations as the last one |
| **Tokyo and Kantō** | Edo Lullaby names the old Tokyo. The railway song starts at Shinbashi station. Tōryanse is said to come from [a shrine in Kawagoe](https://www.city.kawagoe.saitama.jp/kanko/k-spots/1011572/1011580.html). Kagome was [written down in Noda](https://eternalcollegest.com/entry/kagome-kagome) [S] | Tetsudō Shōka Easy (1), Edo Lullaby Easy (1), Tōryanse Easy (2), Kagome Easy (2), Edo Normal (2), Tetsudō Normal (2), Kagome Normal (3), Kagome Every note (4), Tōryanse Normal (5), Tetsudō Every note (6) | Seoto, [about the Tone river](https://www.epochtimes.com/gb/4/9/28/n673400.htm) (6) |
| **Kyoto** | The classical koto: [Yatsuhashi Kengyō](https://en.wikipedia.org/wiki/Yatsuhashi_Kengyo) worked here. Zui Zui Zukkorobashi is said to mock [the tea transports from Uji](https://tabi-mag.jp/unknownjp42/) [S] | Zui Zui Easy (2), Zui Zui Normal (3) | **Rokudan, first section** (3), Rokudan with its second part (4), Hachidan (4), Midare (5), Godan Ginuta (6) |
| **The North: Hokkaidō and Tōhoku** | Sea and snow. Sōran Bushi is a herring fishers' song from Hokkaidō | Sōran Easy (1), Sōran Normal (4), Sōran Every note (5) | Aizu Bandaisan, Fukushima (2); [Saitarō Bushi, Miyagi](https://www.ragnet.co.jp/miyagi-folk-songs) (3) |
| **The Centre: Alps and Nagoya** | The words of Furusato are by a poet [from Nakano in Nagano](https://www.city.nakano.nagano.jp/docs/2014060300077/file_contents/060203.pdf). Chidori no Kyoku is by [Yoshizawa Kengyō](https://ja.wikipedia.org/wiki/%E5%8D%83%E9%B3%A5%E3%81%AE%E6%9B%B2), who was active in Nagoya and Kyoto [S] | Furusato Easy (2), Furusato Normal (3) | [Kokiriko Bushi, Toyama](https://ja.wikipedia.org/wiki/%E3%81%93%E3%81%8D%E3%82%8A%E3%81%93%E7%AF%80) (2); **Chidori no Kyoku**, only its parts without song (4) |
| **The Inland Sea: Shikoku and Chūgoku** | Beethoven's Ninth was first played in Asia [in Naruto, in 1918](https://www.tfm.co.jp/tokushimadaiku/), by German prisoners of war. Mushi no Koe was written after Japan had heard music from abroad, so the game puts it here [C]. Haru no Umi is said to show [the sea at Tomonoura](https://www.westjr.co.jp/company/info/issue/bsignal/21_vol_192/issue/01.html) [S] | Mushi no Koe Easy (1), Ode to Joy Easy (1), Ode Normal (3), Ode Every note (3), Mushi Normal (4) | [Konpira Fune Fune, Kagawa](https://www.shikoku-np.co.jp/feature/nokoshitai/bu/9/) (2); **Haru no Umi** (6), if the rights allow it |
| **Kyūshū** | The composer of Kōjō no Tsuki spent part of his childhood near [Oka castle in Taketa](https://kiboriguma.hatenadiary.jp/entry/Ruined_Castle); other castles claim the song too [S] | Kōjō no Tsuki Easy (2), Kōjō Normal (4), Kōjō Every note (6) | [Kuroda Bushi, Fukuoka](https://kotobank.jp/word/%E9%BB%92%E7%94%B0%E7%AF%80-57984) (2); [Itsuki Lullaby, Kumamoto](https://en.wikipedia.org/wiki/Itsuki_Lullaby) (3) |
| **Okinawa** | A koto tradition of its own, with its own tunings | Nothing yet: the region is on the map, but closed | [Tinsagu nu Hana](https://www.pref.okinawa.jp/kensei/kengaiyo/1014898.html) (1), Asadoya Yunta (2), [Takiotoshi Sugagachi](https://www.youtube.com/watch?v=DMZjUVGzVKc) (3), the first piece many students there learn |

The table shows the order by difficulty alone; the rounds above decide when a stop opens. About 20 songs are still to be made.

**Rules for a region**

- In each round, each stop of a region is at least as hard as the one before [C].
- At most two new techniques at one stop. The exercise for a technique comes the first time the player meets it, in whichever region that is. So each seal is earned once, and all regions fill the same page of seals.
- A song returns in a later round with a new technique or more notes, and never twice in one round.
- The classical pieces are the goal of a region, not its start.
- Each region can get its own scene behind the koto [J]: snow and waves in the North, the castle in Kyūshū, the gate in Kyoto.
- A finished region gets its own moment.

**Weak spots today** [C]

- **The North has one song.** Sōran Bushi goes from one blossom on Easy to four on Normal. With the rounds its Normal version comes in round 4, when scrape and pairs are known, so only the tremolo is new. Until then the North has nothing to play in rounds 2 and 3.
- **Kyoto and the Centre have two stops each.** The first section of Rokudan and Kokiriko Bushi matter most.
- **Kyoto has no one-blossom song** to begin with.
- **The first stop of all is not the easiest.** Sakura Easy is a little harder than Hotaru Easy. It stays first, because the first minute already teaches its beginning.
- **Pulls and tremolos are rare:** only the two Sakuras have pulls, and only Sōran Bushi and "Sakura, long" have tremolos.

**Researched pieces without a region.** London no Yoru no Ame is about London. Tegoto and Sarashi-fū Tegoto name no place we know of. Sandan no Shirabe, Hiyaku, Hanaikada, Tsuchi Ningyō, Taka and OKOTO are modern and protected, so they stay out anyway.

**No singing.** Decided on 20 December 2026: the game has no singing. For folk and children's songs the koto plays the tune, as it does today. Old pieces made of koto and song are left out: Kurokami, Yachiyo Jishi, Haru no Kyoku and Aki no Kyoku. Chidori no Kyoku can stay with its [prelude and interlude](https://ja.wikipedia.org/wiki/%E5%8D%83%E9%B3%A5%E3%81%AE%E6%9B%B2), which are played without song [S]. Rokudan, Hachidan, Midare and Godan Ginuta have no song at all. The syllables players use for learning, such as "kororin", may still appear as words on screen.

**Before a new song goes in:** only the old tune, never a modern arrangement. For Asadoya Yunta that matters most: [the version of 1934](https://ja.wikisource.org/wiki/%E5%AE%89%E9%87%8C%E5%B1%8B%E3%83%A6%E3%83%B3%E3%82%BF) has a known author, the old one does not [S].

That makes 8 scales and 9 techniques, and 12 with the three not built yet, so 20 seals, plus a scale for Okinawa. The store of passed songs stays as it is, because it keeps "song and level". Nobody loses a stop.

- **One page shows everything:** red square seals for scales, round blue ones for techniques. Missing ones show "?". A tap on a seal you have opens its card, with the sound and the exercise.
- **Songs open step by step, seals are never lost.** Since 20 December 2026 a stop opens when the one before it was played [C]. The next techniques open when a round is finished (see above). What was played once stays open. A scale or technique is "unlocked" when the player met it and tried it.
- **Time to find the string.** Somebody who looks for the right string is late, not early. So a blossom waits on its ring after its moment and slowly turns pale: 0.4 seconds on Easy, 0.24 on Normal, 0.13 on Every note [C]. Before, it was 0.2, 0.15 and 0.13. On Easy and Normal the wait ends before the next blossom is due, the shortest steps are 0.42 and 0.27 seconds [C]. "Perfect" is as exact as before, so being on time still pays. Whether it is enough is for players to say.
- **Easy stays easy.** It asks for taps, long notes, slides and pushes. All other techniques start on Normal. On Easy the koto plays them.
- **Scale and technique in one song:** first the scale with its tuning, then the exercise. The second one is short, so that the music starts soon.
- **"Let the koto do it"** is a button in every exercise, for hands or devices that cannot do it. The song then plays that technique by itself, and the seal stays open.
- **Free play grows too:** the left half of the screen becomes the left hand there once 押 is yours.

The open map gives a choice, and the path in a region shows progress. A sense of choice, of getting better and of contact with others each predicted enjoyment and wish to play on ([Ryan, Rigby and Przybylski, 2006](https://www.doi.org/10.1007/S11031-006-9051-8)) [S].

## 4. Techniques

**What real students learn first.** A Hiroshima comparison of Japanese school textbooks lists the order: parts, bridges, picks, tuning, posture, plucking with the thumb. In one book, exercises and Sakura come next, then pushing (押し手), then "Kōjō no Tsuki" ([list 1](https://www.pref.hiroshima.lg.jp/uploaded/attachment/395150.pdf)). Another list continues with pushing, two strings together (合せ爪), the back of the pick (スクイ爪) and pizzicato ([list 2](https://www.pref.hiroshima.lg.jp/uploaded/attachment/34691.pdf)) [S]. Harmonics, pull and vibrato are not named in those lists, so their place below is my judgement.

**Right hand plucks, left hand bends.** This is the rule on a real koto, and it becomes the rule of the game. The phone lies sideways and the rings are on the right. From the song that first needs it, the left half of the screen stops plucking and becomes the left hand. Its lower corner, where the thumb rests, has a faint tint. On a PC it is a key, so somebody with a mouse plucks with the right hand and pushes with the left. The player does not have to find the right string there: the song knows which one is meant, and in free play it is the string plucked last.

| Left thumb | What happens | PC |
|---|---|---|
| Swipe down and hold | Push: the note rises and stays up until you let go. A finger that only lies there does nothing (since 21 December 2026) | ↓ |
| Swipe to the right and hold | Pull: the note sinks, and comes back when you let go | ↑ |
| Slide up or down while holding | Deeper or lighter push, only in its own exercise | To be decided |

**One set of keys, in songs and in free play.** Decided on 20 December 2026: a key does the same everywhere. Built the same day.

| Key | Technique |
|---|---|
| The key of a string | Pluck |
| Space held, and the key of a string | Harmonic |
| ↓ held | Push |
| ↑ held | Pull |
| ← | Scrape |
| The key of a string held, and ← → ← → | Tremolo (since 21 December 2026 the arrows alone are not enough) |
| The keys of the strings in a row | Slide |

- **Space stays down.** One press is enough for any number of harmonics in a row, however early it comes. Before, space pressed too early caught none.
- **In a song** the blossom decides: while space is held, white blossoms are harmonics and pink ones sound normal, as today [C]. In free play every string plucked while space is held is a harmonic.
- **The slide has no key of its own.** It is the keys of the strings one after the other, like running a finger across the koto: from 1 to ⌫ or back, the way the ribbon points. That works today [C]. The big slides cross 13 strings; 10 of them are enough for the bonus, and there are about 2.4 to 2.7 seconds for it [C]. ↑ and ↓ do not play it: they are only the left hand.
- **H** may keep working, but the texts name only the space bar [J].

- **Every pluck sounds, right or wrong.** Decided on 20 December 2026: a tap on the wrong string, too early or too late plays the string that was touched, as loud as the notes of the tune. Built the same day: it is as loud as the nearest note of the tune, before that it had about a third of the strength [C]. The judging stays the same: it is still a wrong tap. A harmonic touched beside its mark stays dull, but not quieter.
- **The left hand may be there first.** Decided on 20 December 2026: if it already pushes or pulls when the string is plucked, the note is bent from its first moment, however long the hand has been waiting. Built the same day [C]. The details were my proposal [J]:
  - A hand that comes down early waits for the next blossom with a tail. Plain notes in between sound normal.
  - Held to the end of the tail, it gives the bonus. One press counts for one tail, so holding the key through the whole song does not collect them all.
  - In our tunes the rise is the second note. Whoever pushes early hears the high note at once and misses the low one. The exercise therefore still teaches: pluck, then push.
- **You make the second note.** In Usagi the pushed note is part of the tune. With the left hand it sounds when you press, so its timing is yours. Press any time from the pluck until shortly after the tail rises, and hold it to its end for the bonus (until 20 December 2026 a press right after the pluck raised the note but did not count). Without a push that note is missing, as now.
- **A thumb that presses always drifts a little.** So a push is a swipe down and a pull a swipe to the right, in songs and in free play (the user, 21 December 2026: a press could not be told from the start of a pull). Near a tail a slanted swipe counts as the one it asks for.
- **The long press of the right hand no longer pushes** once this is built. Two gestures for one sound would confuse people. It now stands for the length of a note, see below.
- **For one hand:** a setting "Play with one hand" keeps the long press as the push, on blossoms with a golden tail and in free play.
- **Which strings get pushed.** On a real koto, pushing the high strings is very hard (from the user, no source found yet, ask the teacher). Today our songs push only strings 3 to 10 [C], and it stays like that: no pushes on strings 11 to 13 in our own songs. Old pieces do have them: our note list of Rokudan has 20 [C], though it comes from recordings and may contain errors. There they count as the hard part. The card for 押 says: "On a real koto, the high strings are the hardest to push."

| Order, technique | Phone | PC | Blossom | Words | Judged | First song |
|---|---|---|---|---|---|---|
| 1. Pluck | Tap | Number row or click | Pink | Tap when it fills the ring. | Time and string | Sakura |
| 1b. Long note | Tap and stay down | Hold the key or the mouse button | Pink tail, as long as the note | Long tail? Hold until it ends. | Bonus for holding to the end | Sakura (13 on Easy) |
| 2. Slide, 流し爪 / 引き連 | Swipe across the strings | Drag, or roll along the keys | Orange ribbon across the strings | Sweep across, along the ribbon. | Start in time, then bonus for 70% of the strings | Built: at the end of Sakura and of Kagome Kagome, three in "Sakura, long" |
| 3. Two together, 合せ爪 | Thumb and index finger of the right hand | Two keys | Two blossoms, one bar | Two strings, one sound. | Both in the window. One alone still counts as one | The first song on Normal. Built |
| 4. Push after, 後押し | Right thumb taps, then left thumb swipes down | Key, then ↓ | Golden tail | Pluck, then swipe down with the left. Hear it rise. | Bonus for pressing in time and holding | Usagi (4 pushes) |
| 5. Pull, 引き色 | Right thumb taps, then left thumb swipes right | Key, then ↑ | Blue tail that dips | Pluck, then swipe right with the left. It sinks. | Bonus | Sakura, Normal (4 pulls) |
| 6. Push before, 押し手 | Left thumb swipes down and holds, right thumb taps | Hold ↓, then key | Golden bar that runs ahead of its blossom | Left hand first. Then pluck. | Held at the moment of the pluck, and to the end | Built in the koto school, a trial (section 3). Later Tōryanse |
| 7. Half or whole tone | Left thumb holds and slides up or down to set the depth | To be decided | Short or tall tail | Push until the blossoms stand still. | In its own exercise only | Edo Lullaby (2 half, 4 whole) |
| 8. Harmonic | The left hand rests in the middle of the string, the right one taps its ring | Space bar and the string's key | White, waits at the middle of the string while a ring closes on it | Touch the middle of the string. Like a bell. | Time and string of the right hand, place of the left | Mushi no Koe, from Normal on. Then Kōjō no Tsuki and Sakura, long |
| 9. Vibrato, 揺り色 | Left thumb holds and moves in a zigzag | Tap ↓ again and again | Zigzag tail | Hold, and let it tremble. | Bonus for any clear wobble. Never needed for the tune | Edo Lullaby, Every note |
| 10. Low notes against the tune | Both thumbs | Both hands | Darker pink | Low string left, tune right. | As pairs | Furusato, Normal |
| 11. Scrape, 散爪 / 擦爪 | Right thumb swipes left along the string | Drag left, or ← | Violet, with a short tail to the left | Flick left along the string. | Starts in time, goes left. Length and speed are free | Tetsudō Shōka and Sōran Bushi, from Normal on. Tōryanse and Kōjō no Tsuki on Every note |
| 12. Tremolo, トレモロ | Right thumb zigzags on the string, along it or across it | The string's key held, ← and → by turns | Green, with a zigzag tail | Zigzag, and keep it going. | Bonus for at least 60% of its length | Sōran Bushi, from Normal on (3 places) |
| 12b. Tremolo with two fingers | Index and middle finger, each on its own string, both zigzag | The keys of both strings by turns, or both held and ← → | Two green blossoms joined by a line, each with a zigzag tail | One finger on each, and zigzag with both. | Bonus for the time in which both move | Built: the end of Sōran Bushi and of "Sakura, long", on Every note only |

**Two together in more detail.** Every song on Normal and Every note has pairs, from 4 to 54 of them, and no song on Easy does [C]. So the exercise comes with the first song a player starts on Normal, whichever it is.

- **The phone lies down.** Holding a phone with both hands leaves only the thumbs, and the left one is needed for pushing. So the card says: lay the phone or tablet down flat. Then thumb and index finger of the right hand take the pair, and the left hand stays free.
- **The exercise** has three pairs an octave apart. Circles on the rings show where the fingers go next, with "index finger" and "thumb" beside them. The blossoms wait. Two taps within 0.15 seconds count as together; two such pairs, or three rounds, and the song starts [C].
- **On a real koto** thumb and middle finger do it, and the two strings should sound as one. The card says so. This comes from the summary of a search; I could not open the teaching page itself, so a koto teacher should confirm it.
- **With a mouse** it cannot be done in time, so the card points to the keyboard. "Play with one hand" has no pairs and never shows the exercise.

In row 10 the low note is tapped at its ring, not in the tinted half.

**The left hand on its own string** (from the user, 21 December 2026, built).

- **The right string** (built). A push or pull counts on the string of the blossom and on the one to either side: the finger is taken to the right string and to the right kind of bend. Further off it bends the string under it, and "Press this string" shows the right one. The keys ↓ and ↑ have no place, so there the game goes on finding the string.
- **The whole tail.** Whoever lets go early hears the note sink back while it still sounds. The points follow the share of the tail that was held (see "Long notes" below).
- **Any string can be bent** (built). As in free play, the left hand pushes or pulls whatever string it lies on, also when nobody asks for it. If a plain blossom is plucked on a string that is bent already, its note starts bent and is Good at best: 50 points instead of 100 [J]. Bent after the pluck, it costs nothing.
- **Glissando anywhere** (from the user, 21 December 2026, built). In songs a finger may run on across the strings at any time, and so may the keys. Near an orange blossom it is taken to that slide. It costs nothing. Sliding onto the string of any other blossom sounds the string but does not catch the blossom: without an orange ribbon a note needs its own touch (from the user, 22 December 2026). A run of keys does catch, because every key is a touch; running over a blossom and further than the next string is then one wrong tap [J].
- **Muting and harmonics** (built). The part of the string between the border and the place of the blossoms belongs to the left hand too. A touch there stops a string that sounds, with the soft tap of a fingertip. If the string is plucked while it is touched, it gives a harmonic, whether a white blossom is coming or not. It starts where the left hand is the player's: on Normal and Every note, on Easy from Usagi on or after three songs. Before that a touch still plucks, so nobody's first song goes silent [J]. A blossom touched on its way gets the words "Tap it at its ring". Still to try on a phone: thumbs that pluck far from the rings. Planned: the touch opens with its technique, and muting may come right after the slide (section 3).
- **The border between the hands** (built; its upper end moves right later, see "Which strings") is a smooth curve from the upper left corner to the bridge of string 13, swung out to the right so that strings 5 to 8 have more room for a push. Strings 1 to 4 can't be pushed, so they need no room there (the user, 21 December 2026). On a koto pushing happens left of the bridge and plucking right of it; where the bridges lie outside the picture, the line gives strings 5 to 12 a place on both sides. The white marks all lie right of it, so the special rule for the lower corner is gone. Free play has the same border.
- **Own tunings** (planned, the user, 21 December 2026). Free play offers three tunings today. A menu saves the way the 13 bridges stand under a name of the player's own, and loads, renames and deletes it. To decide: whether the player moves the bridges by hand, as when tuning before a song, or starts from one of the scales they have; whether it needs a scale or petals first; and whether a recording of one's own remembers its tuning [J].
- **Which strings: all of them.** Decided on 24 December 2026 (the user): pushes are possible everywhere, and that is why the border now runs over the whole width of the screen. This replaces the limit below and the proposal "5 to 10". Two things follow, for later: the limit on strings 1 to 4 goes (`FIRST` in `left-hand.js`), and the border no longer ends in the upper left corner but further right, so that a thumb has room to push there. Measured at 740 × 360 points [C]: at the height of string 2 the left hand has 21 to 47 points, at string 3 34 to 65, at string 5 67 to 116. **What stands in the way** are the marks for harmonics on strings 2 and 3, at 37 and 61 to 93 points: they have to move right with the border. The rule that squeezes them together can do that, its left limit only has to follow the border.
- **Until 24 December 2026:** Strings 1 to 4 can't be pushed. The key ↑ pulls them (since 21 December 2026; before, it did nothing there). Beyond string 6 or 7, pushing and pulling is rare and difficult. The user looks into it. **Looked up on 24 December 2026:** in the sheet music we counted, 85% of the pushes are on strings 5 to 11, and nine of ten are half steps [S]. Pulls belong to the middle strings: weak on high ones, hard on low ones (Miki's book on composing for the koto, page 138) [S]. In our songs on Normal 64 of the 73 bends are on strings 6 to 10 [C]. My proposal [J]: we ask for pushes on strings 5 to 10 and for pulls on 6 to 10. **That leaves one contradiction to repair:** six pushes are on string 3, four in Edo Lullaby and one each in Rokudan and Ameagari [C], although strings 1 to 4 can't be pushed. On a phone 740 points wide the left hand has only 78 points there, at the very edge [C]. The koto should play these six itself. "Sakura, long" also has a pull on string 4 and one on string 11. If instead 7 becomes the limit, pushes or pulls on strings 8 to 11 have to move in both versions of Sakura, in Usagi, Kagome Kagome, Tōryanse, Zui Zui Zukkorobashi, Furusato, Kōjō no Tsuki, Ode to Joy and the three duets: one to four notes in each [C].

**Long notes.** The length of a note shows on its blossom. A quarter note or anything shorter is a single tap, with no tail. A longer note has a pink tail, drawn like the tail of the push today. Tap when the blossom reaches the ring, stay down while the tail runs through, let go at its end. The tail covers only the first part of the note (55% of it, between 0.45 and 1.5 seconds); then the string rings on and the hand is free for the next one.

| Written note | In the game | In Sakura on Easy [C] |
|---|---|---|
| Eighth, quarter | Tap | Quarter: 1.1 seconds |
| Dotted quarter | Tap on Easy, short tail on the other levels | None |
| Half | Tail | The note 2.1 seconds, the tail 1.2 |
| Dotted half, whole | Longer tail | Only where a song has them |

- **What you hear.** A koto tone fades by itself. On recordings it is about 20 dB quieter after 1 second and 30 after 2 [C]. So holding cannot make it longer. Letting go early does not stop it either: the string always rings out, and only the bonus is lost. Until 20 December 2026 an early release stopped the string; that sounded cut off, and in recordings only 18 of 409 long tones end suddenly [C].
- **Points.** The tap alone counts for the bloom. Holding gives a bonus of 50 points, in steps of 10 by the share of the tail that was held (the user, 21 December 2026, built). Starting late counts for the rest, also when the blossom was missed, and a tail that was let go can be taken up again. The same holds for pushes and pulls. The result still counts only the notes held to the end: "Held: 9 of 13".
- **One tail, one hand.** Pink means the right hand holds. Golden means the left hand pushes, and then the right thumb may lift.
- **Too tight today** (the user, 24 December 2026): the next note often starts somewhere else at once, above all after a push. Proposal: 0.6 seconds of room after every hold, short pushes on Easy, pink notes only at the end of a phrase (section 3, "A livelier start").
- **Low notes** come while a long note is held. They have no tail, and the other thumb taps them.
- **Nothing stops a string** but the next note on it or a hand in its middle.
- **The first phrase has no tails yet,** although its third note is a half note. They start with the whole of Sakura, after a ten-second exercise.
- **Not like a real koto:** there the finger leaves the string at once, and the length is counted, not held. The game uses the hold to teach counting. The lesson should say so.

**Harmonics in more detail.** The player presses the string where the left hand would touch it, exactly halfway between the bridge and the right end ([koto school](https://ameblo.jp/kotoyuinokai/entry-12732650922.html)) [S]. Since 20 December 2026 both hands are needed: the left one rests there, and the right one taps the ring of that string. The left hand alone makes only the dull sound of a fingertip. The right hand alone plucks the open string. One professional player writes that harmonics are easy [once the place is marked](https://fujisaki.office-isana.jp/blog/20181018watasinari/) [S]. Our blossom is that mark.

- **It does not glide.** The middle is often far to the left, where a gliding blossom would come into sight too late. So it opens at its place about two seconds before, and a white ring closes on it. The same ring closes where the right hand taps. It turns yellow exactly while a tap counts, because its size alone is easy to miss, and from 0.3 seconds before the note, so that there is time to react (both from the user, 23 December 2026). A tap counts from the first yellow moment.
- **The place is different on every string,** because every bridge stands somewhere else. On a computer, people learn this by playing: short strings to the right, long ones to the left.
- **All 13 places fit on every screen.** A phone shows only about the right 50 cm of the strings, so the real middle of string 2 would lie outside and those of strings 3 and 4 at the very edge [C]. So the places are squeezed together evenly. The nearest one, on the shortest string, stays where it really is. The farthest one moves to just inside the left edge, and the others keep their order in between. In numbers: shown = nearest + (real − nearest) × factor, where the factor is what makes the farthest one fit, at most 1.

  | Screen | Factor | Largest shift [C, without perspective] |
  |---|---|---|
  | Computer, 1400 × 800 | 1 | None, real places |
  | Phone, 915 × 412 | 0.79 | 7 cm |
  | Phone, 844 × 390 | 0.76 | 9 cm |
  | Small phone, 667 × 375 | 0.57 | 16 cm |

  The marks stay at least about 70 points away from the normal rings. The sound is always the true harmonic, and a press is judged by the place shown.
- **Only when the song needs it.** No marks on the strings otherwise: not in songs without harmonics, not in the menu, not in free play. In a song with harmonics, each mark appears with its blossom and goes away with it.
- **An advanced technique.** On Easy the koto plays harmonics by itself. The player gets them on Normal and Every note, after the short exercise.
- **No clash with the push.** The marks of the far strings, at the top of the screen, lie in the left half, where the left hand pushes. So the two get separate places: **marks at the top, push in the lower left corner.** The marks run from the upper left to the lower right. Beside the four nearest strings (10 to 13), the left 40% of the screen stays free of marks in every song [C, without perspective]. The left thumb rests there anyway when you hold a phone sideways [J]. While a song has no white mark on the screen, the whole left half still pushes. As soon as one shows, only the corner does.
- **Never both at once.** In our songs, a harmonic and a push or pull stay at least 1.5 seconds apart. In both Sakura versions the closest pair is 1.8 seconds apart [C]. A test should check this for every new song.
- **Beside the mark:** a little off still counts. Further off, the note sounds dull, as on a real string. The engine can touch a string at any place [C].
- **Built and in the game:** one press, marks squeezed to fit, from Normal on, with four waiting blossoms before the first song [C]. One difference: a press too far beside the mark does not count there, instead of sounding dull.
- **Say it once:** "On a real koto, the right hand plucks at the same moment."
- **Both hands, the rules** [J], built and tried with simulated fingers and keys [C]:
  - The left hand may come early, but it has to be down when the right hand plucks (the user, 21 December 2026, built). Lifted, it counts no more, and the string sounds open. Only landing together is allowed for: the left finger may come 0.05 seconds after the right one. The moment of the right hand is judged.
  - A resting finger also covers the strings beside it. In Mushi no Koe harmonics come every 0.34 seconds and jump between neighbouring strings [C], too fast for a finger to hop.
  - A right hand without the left one is not a wrong tap. The note can still be caught until its time is over.
  - On a computer the space bar is the left hand that touches; ↓ and ↑ push and pull. With the mouse: click the mark, then the string on the right within two seconds. On a piano keyboard the bend wheel is the left hand.
  - "Play with one hand" keeps the single press.
  - Whoever learned harmonics with one press sees the new exercise once, before the next song with them.
  - To try on a real phone: do the hands hide too much, and is Mushi no Koe still playable?

**The scrape in more detail.** The side of a pick rubs along the string and makes a rushing sound. Koto players know two kinds ([notation guide](https://jonkara.com/wagaku_manual/instrument/koto/)) [S]: 散爪, one quick rub on one string, usually from right to left, and 擦爪, slower, on two neighbouring strings, to the left and then back.

- **Always short.** The sound lasts about a tenth of a second, because it only exists while the pick races over the ridges of the twisted string. So every violet blossom is one quick swipe to the left and one flick. A song that wants more has more blossoms: the steam engine in Tetsudō Shōka puffs on every beat.
- **Five movements for the right hand, all different:** tap, hold, swipe across the strings (slide), swipe along a string to the left (scrape), zigzag on one string (tremolo). The left hand has swipe down (push), swipe right (pull) and, much later, its own zigzag (vibrato).
- **Built** with the swipe to the left, in four songs and with a lesson [C].

**Zigzag: tremolo with the right hand.** The right hand moves back and forth, and the koto plays the fast strokes. They sound as long as the hand keeps moving. Every time the koto draws another variant (how it swells, its pace and colour), so no two tremolos are alike. Built and in the game, with three places in Sōran Bushi and a short exercise. On Easy the koto plays them [C].

- **Telling it apart.** In songs a green blossom asks for it. On any other string a clear zigzag, with two quick turns, is a tremolo as well: free, without points [C]. In free play, one way to the left is a scrape, and turning back within 0.6 seconds starts a tremolo. Across the strings, two quick turns over at most about two strings are a tremolo, anything wider is a slide [C].
- **On a keyboard** ← → by turns, with the string's key held, is the tremolo and ← alone the scrape, see the key table above.

**Tremolo on two strings: two fingers, not one.** One finger cannot play a tremolo across several strings, so every string gets its own finger [decided]. A printed solo arrangement for koto shows how far this goes in real life [S]:

- The index finger takes the nearer string and the middle finger the farther one. A tremolo on one string is different: there thumb and index finger touch each other.
- The two strings are 1 to 3 strings apart, never more. The game uses 3, because two fingertips need that much room on a phone [J].
- It is already extreme there. So only Every note asks for it. On Normal, and with one hand, the player rolls one string and the koto the other.
- The arrangement goes further: one finger moves to a new string while the other keeps going, and both climb over the strings while they roll. That is for "Sakura, storm", if at all [J].

**Zigzag with the left hand: vibrato, as decoration.** The same movement on the other side bends the note instead of plucking it, which fits the rule "right hand plucks, left hand bends". Letting go and pushing again quickly after the pluck is [揺り色](https://mm5musics.com/koto/) [S]. It is very advanced, for the ear and for the fingers. So it comes last, on Every note only, gives a bonus and never costs anything. More free decoration could follow in free play.

**Vibrato and the pink long notes** (from the user, 21 December 2026). The pink notes that are held stand for vibrato. So a new level puts one where a player would let the note sway, not simply where a note is long. Today the game makes them from the length alone: 13 in Hotaru no Hikari, 8 in Edo Lullaby, 7 in Ode to Joy, none in Zui Zui Zukkorobashi and Mushi no Koe (Normal) [C]. Decided the same day: the long press is the vibrato, in songs and in free play (built). The finger that plucked stays down, and the string sways about five times a second, up to 60 cents upwards. On a real koto the left hand makes the vibrato, and the card of the long note says so. This takes the place of the zigzag for the left hand and of technique 9 [J].

**The slide in more detail.** Many strings sound one after the other in one movement. Built and in the game, with five slides in three songs and an exercise [C].

| Kind | Direction | Where we use it |
|---|---|---|
| [流し爪](https://ameblo.jp/hagata47104/entry-12713659246.html), thumb [S] | From you to the far side, high to low | One slide over all strings at the end of Sakura. The player has already done this movement in the first minute |
| [引き連](https://ameblo.jp/hagata47104/entry-12722478689.html), middle finger [S] | From the far side to you, low to high | Kagome Kagome, at the end |
| Short slide over four or five strings | Both | Before a long note, in "Sakura, long". Not built yet; the game can already play it |
| Back and forth over the whole koto | Both | The finale of "Sakura, long", as a showpiece |

- **How a slide ends** (the user, 24 December 2026): traditionally it stops just before the last one or two strings, and those are plucked separately, in one go. Our notes say the same of all three old slides: カーラリン and サーラリン end with two strings together, シャーンレン on the two highest (table below) [S]. **In our songs none does:** all 17 written slides run to the very last string [C]. In the game, built in the trial of Kagome Kagome: the ribbon stops at string 11, the finger lifts, and a blossom of its own comes on the beat. One tap sounds both strings, as one stroke does on a real koto. If it feels right, the other 17 get such an end too, those going down with an octave pair, as カーラリン has it [J].
- The speed of the finger is the speed of the slide. The ribbon shows how fast, and a slower or faster slide still counts [J].
- As players do it, the first and last two or three strings sound louder and the ones between softer (both pages above) [S]. The game does this by itself.
- A good slide gets "Good slide", not a sung word. カーラリン and シャーンレン are figures with their own rhythm (table below).
- Strings touched during a slide are never stray taps.
- All slides are our own additions to the songs. The teacher should hear them.

**The sung words are rhythms, not names of movements.** Koto players sing what they play (唱歌, shōga). Each word stands for a small figure with its own fingers, strings and rhythm. So a word may only appear in the game when the player has played that figure. Sources: [Tokyo University of the Arts, right hand](https://www.geidai.ac.jp/labs/koizumi/asia/jp/japan/so/000277.html) and [left hand](https://www.geidai.ac.jp/labs/koizumi/asia/jp/japan/so/000482.html), each with a short video, and the pages linked in the table [S]. The videos were not listened to: what is said about rhythm comes from written descriptions.

| Sung | Technique | What is played | In the game |
|---|---|---|---|
| テン, トン | Single pluck | テン with the thumb, トン with the middle finger | Yes |
| ツル, ツルテレ | スクイ爪 | Thumb forward, then back with the rear of the pick, on the same string | No. Fits a quick double tap |
| コロリン | Three strings next to each other, going down, thumb | Three rhythms ([a publisher of koto scores](http://www7b.biglobe.ne.jp/~andomasateru/gakufu.html)): コーロリン bounces, long first; コロリン is even; コロッリン has the first two nearly together, a gap, then the third | Notes yes, the word and the bounce no |
| シャン | 合わせ爪 | Thumb and middle finger together, often an octave | Yes, "two together" |
| シャン (on two neighbours) | 掻き爪, 掻き手 | The middle finger pulls over two neighbouring strings | No |
| シャシャテン | 割り爪 | Index finger over two neighbouring strings, middle finger over the same two, then the thumb on another, often an octave up | No |
| シャッテン | 掻き爪 and thumb | Middle finger over two strings, then the thumb on another | No |
| トンカラテン, カラカラテン | [かけ爪](http://harmonyis.o.oo7.jp/newpage1.hougakuiroiropart2.html) | Five notes, strong, weak, strong, weak, strong: index finger two strings, middle finger two strings, thumb one. Without the weak ones it is 半かけ爪 | No |
| カーラリン | 流し爪 | Thumb from near to far over the strings. The first two or three are strong, the middle is light, and it ends with two strings together | The movement yes, the figure no |
| シャーンレン (also シャーリン) | 引き連 | The middle finger takes the two lowest strings together, glides lightly over the rest, and ends on the two highest, nearly together | The movement yes, the figure no |
| サーラリン | 裏連 | A tremolo on one high string, then down over the strings with the backs of index and middle pick, and two strings together at the end | No |
| シュー, シュッ | 輪連, 散らし爪 | A quick rub over the strings with the side or the tips of the picks, right to left | No |
| ズーズー | すり爪 | Two picks rub along two strings, left and back | Yes, the scrape |
| リャン | 押し合わせ爪 | The lower of two neighbours is pushed until both sound the same, and the thumb plays both | No |
| チリチリ | トレモロ | Index finger back and forth, the thumb supports it. [Two and three strings](https://www.youtube.com/watch?v=lAFnZv1Fa0M): one finger for each | Yes |
| ツーン | 後押し | Push after the pluck | Yes |
| | 押し手 | Push before the pluck, half or whole tone | Planned |
| | 突き色, 引き色, 揺り色 | Quick push and release; pull to the right; wobble | Pull yes, wobble planned |
| | 消し爪 | A left finger touches the string at the bridge, so that it buzzes | No |
| | アルペジオ, ピチカート, 打ち爪 | Broken chord; pluck with a bare finger; hit the strings with the picks | No |

- **What this changes.** The first version praised every slide with "Kārarin!" or "Shārin!". That was wrong, because the player sets the pace and there is no such figure. It now says "Good slide" [C].
- **Schools differ.** Ikuta and Yamada have other picks, words and fingerings for some of these [S]. The table follows Ikuta where they differ.
- **Now in the rounds** (the user, 24 December 2026: rhythms that belong to the koto and to Japan have to be introduced and taught). Where each one comes first [J]:

| Rhythm | In plain words | Comes first in | Where our songs have it [C] |
|---|---|---|---|
| コロリン, even | Three strings down, all equal | Round 1, Kagome Kagome | The wheel 32, Usagi 6, the new Kagome Kagome 6 |
| ピョンコ, the skip | Long, short, long, short. The rhythm of the [school and military songs from about 1887 on](https://ja.wikipedia.org/wiki/%E3%83%94%E3%83%A7%E3%83%B3%E3%82%B3%E7%AF%80) [S] | Round 1, Tetsudō Shōka, slowly. At full speed in round 4 | Tetsudō Shōka 46, Zui Zui Zukkorobashi 16 |
| 間, the breath | Wait, then come in after the beat. Players tell the first and the second half of a beat apart, [表間 and 裏間](https://kotobank.jp/word/%E9%96%93) [S] | Round 1, Edo Lullaby | Edo Lullaby 12 |
| コーロリン | Long, short, short | Round 1, the echo in Kagome Kagome, then the wheel | Sakura on Normal 2, "Sakura, long" 3, Mushi no Koe 2, the new Kagome Kagome 3 |
| コロッリン | Two close together, a gap, then the third | Round 1, the echo in Kagome Kagome | The new Kagome Kagome 1. Real players take the first two almost together; on Easy they are 0.44 seconds apart |
| 砧, the fulling block | Down and up, with the weak beats dragging: relaxed and bouncy (Miki's book, page 148) [S]. Beating cloth is a [picture of autumn](https://kotobank.jp/word/%E7%A0%A7), and old pieces have a part named after it [S] | Round 2, the autumn night: the teacher plays it, the player hears it | None yet, to be composed |
| ツルテレ | Down and back on one string, then on the next | Round 3, with the back-stroke | To be written |
| カーラリン | Strong start, light run, two strings on the beat | Round 3, the end of Sakura | Needs its timing from a recording or a teacher |
| シャッテン, シャシャテン | Two strings with one finger, then the thumb. シャシャテン is short, short, long | Classical route, Rokudan | シャッテン within one beat: Rokudan 2, Sōran Bushi 2. シャシャテン: Rokudan 1 |
| 序破急 | Slow, moving, fast, and slow at the very end | Classical route, all of Rokudan | The wheel only a little: 69, 76, 60 beats a minute |
| 閑掻, 早掻 | Two patterns of the court koto. One [starts on the second beat, the other on the first](https://gagaku.stanford.edu/en/strings/koto/) [S] | Classical route, if Etenraku Imayō gets one | None yet |

- **Which figures do our songs really have?** Asked by the user on 24 December 2026. Counted in all 23 songs of the map, with the notes the koto plays by itself [C]. What to do with them is my proposal [J].

| Figure | Times | Songs | Most of it in | How it could be played |
|---|---|---|---|---|
| Two strings an octave apart together (シャン) | 365 | 22 | The wheel 67, Sakura for two 14 | A strong beat to land on after a run or a breath |
| The same string twice, quickly (ツル) | 183 | 16 | The wheel 32, Mushi no Koe 20, Usagi 6 | A double tap, later down and back with the pick. The rabbit hops, the insects chirp |
| The skip, long and short (ピョンコ) | 152 | 11 | Tetsudō Shōka 47, Sakura for two 24 | The train: one koto the wheels, the other the skipping tune |
| Long, short, short | 152 | 20 | Ameagari 20, Mushi no Koe 10 | The echo, as in Kagome Kagome |
| Short, short, long | 128 | 19 | Ameagari 17, Kōjō no Tsuki 8 | The echo, as an answer to the one before |
| Coming in on the half beat after a rest (間) | 70 | 19 | Rokudan 12, Ameagari 7, Edo Lullaby 4 | The teacher plays the beat, the player answers between |
| Short, long, short | 66 | 14 | Ameagari 13, Mushi no Koe 8 | A stumble in the echo that surprises |
| Three in the time of two (triplet) | 19 | 3 | Maritsuki 9, Ameagari 4 | The bouncing ball, the drops after the rain |

- **What stands in the way:** the skip and the double tap are quicker than Easy and Normal allow the player, so there the koto plays the short note. Either the song is written slower for them, or both notes are one blossom with two dots: tap, tap. The second way needs no new speed limit.
- **Left out until a song has them:** the five notes of かけ爪, and 三三七拍子, the clapping of three, three and seven. That one is known all over Japan but not old: [a cheer leader invented it in 1921](https://ja.wikipedia.org/wiki/%E4%B8%89%E4%B8%89%E4%B8%83%E6%8B%8D%E5%AD%90) [S].
- **How a rhythm is taught** [J], about 15 seconds before the song:
  1. The teacher plays it twice. The syllables stand on the blossoms, close together or far apart as they sound: ko · ro · rin. Nobody sings, the koto says it.
  2. The player answers on the same strings.
  3. The strings stay the same, only the rhythm changes, so the hand has nothing to look for.
  4. In the song the teacher asks and the player answers. The syllables stand beside the strings there too.
- **This exercise has to run in time.** The exercises we have wait for the player [C], and nobody can learn a rhythm from a clock that stops. After the third round the song starts anyway, as in all exercises.
- **What counts:** the usual time around each blossom, 0.2 seconds early to 0.4 late on Easy. Judging the player's own rhythm instead of the clock is an idea for later.
- **No new mark** but the syllables.

**Each technique goes through three stages:** alone (a ten-second exercise before the song), in a song (a few times), then mixed (a later song asks for two or more). An analysis of Super Mario 3D World finds a similar order: introduce an idea where nobody can fail, develop it, twist it, drop it ([report](https://www.engadget.com/2015/03/17/super-mario-3d-world-design/)) [S]. Zui Zui Zukkorobashi is the fast mixed test. Rokudan has 28 pushes after and 43 before the pluck in our file [C], and is the far goal, one section at a time.

**Two ideas worth the effort** [J]

- **Tōryanse without its G string.** Our scale card calls G a guest. In a second version the guest string is gone, and the player gets that note by pushing F. This shows why koto players push: the missing notes live between the strings.
- **Push until the blossoms stand still.** Row 7 reuses the strobe tuner. Finding the exact depth is the real skill in pushing.

**Songs that koto players really learn.** Searched on 20 December 2026. No school publishes how many people play a piece, so popularity is only an estimate: views of up to 30 YouTube results for each title, added up. Famous artists and television push some numbers up. Sources for the order: the [grade test of a koto school in Australia](https://satsukikoto.com.au/the-koto-music-institute-of-australia/grade-test-en/) (grades 1 to 10), a [teacher in Tokyo](https://shamisen.info/instrument/practice-list/) who sorts old pieces by diploma, a [player's own list](http://harmonyis.o.oo7.jp/newpage3.nanidobetulist.html) in four levels, and the [exam of the Tōdō association](https://todo-ongakukai.jp/wp/wp-content/uploads/77d38e805937367d084842e70700d38c.pdf) [S]. Where they disagree I chose [J].

| Level | Piece | Where the sources put it | Views | Main techniques [J] | May we use it? |
|---|---|---|---|---|---|
| 1 | Sakura Sakura | First lessons | 0.6 million | Neighbouring strings | Yes, in the game |
| 1 | Children's songs: Kagome, Furusato, Usagi | Lesson books | 0.03 to 0.2 million | Thumb, two together | Yes, in the game |
| 1 | Sandan no Shirabe, two kotos | Before grade 1 | 0.15 million | No pushes | No |
| 2 | Hanaikada, two kotos | Grade 1 | 0.08 million | Parts that answer each other | No |
| 2 | Maritsuki, two kotos | Grade 2 | few | Tune and second part | Yes, see section 3. First page is in the piece player and in the game |
| 2 | Tsuchi Ningyō, two kotos | Grade 2 | 0.15 million | Modern rhythm | No |
| 3 | **Rokudan no Shirabe** | Grade 3, first diploma, and again in grade 8 | 2.3 million | Push after, pull, シャシャテン, コーロリン | Yes |
| 3 | Kurokami, Yachiyo Jishi | First lessons to first diploma | 0.2 and 0.1 million | With singing and shamisen | Free, but left out: no singing |
| 3 | Hiyaku, two kotos | Easy, "a little hard" | 0.3 million | Fast, modern | No |
| 4 | Chidori no Kyoku | First diploma, middle level | 1.0 million | Waves and wind with the picks, often with shakuhachi | Yes, the parts without song |
| 4 | Taka, two kotos | Grade 4 | few counted | Fast answers between the two | No |
| 4 | Hachidan, Midare | Second diploma, middle level | 0.07 and 0.3 million | Like Rokudan, longer; Midare is freer | Yes |
| 5 | OKOTO, two kotos | Grade 5 | 0.14 million | Rock rhythm | No |
| 5 | Haru no Kyoku, Aki no Kyoku | Upper middle | 0.06 and 0.04 million | Long, with singing | Free, but left out: no singing |
| 5 | Sakura Variations (Miyagi) | Second diploma | 1.4 million | Slides, harmonics, arpeggios | Yes, from 1 January 2027 |
| 5 | Sarashi-fū Tegoto, two kotos | Grade 6, fourth diploma | 0.2 million | Fast dialogue | Yes, see section 3 |
| 6 | Godan Ginuta, two kotos | Among the hardest | 0.1 million | Two equal parts | Yes |
| 6 | **Haru no Umi**, koto and shakuhachi | Fourth diploma, advanced | 3.3 million | Everything; the New Year piece | Yes, from 1 January 2027 |
| 6 | Tegoto, Seoto, London no Yoru no Ame | Fourth diploma | 1.8, 0.7 and 0.1 million | Showpieces | Yes, see section 3 |

- **School clubs play something else:** modern pieces for three or more players with a bass koto. At the national festival from 2015 to 2023 one piece was played [23 times](https://www.youtube.com/watch?v=jFIwa8KOk1o), according to a video that counted the programmes [S]. The most watched koto piece of all comes from the manga and anime "Kono Oto Tomare!": [Tenkyū](https://www.youtube.com/watch?v=u5LDoMHlqHw), 18 million views [S]. All are protected.
- **Pop songs** such as Senbonzakura and Lemon are watched by millions on the koto [S]. Protected too.
- **"Yes" means the old tune is free.** The notes must come from an old source, our own ears, or a bought edition without the additions of its editor (section 3, "Miyagi's works").
- **What this means for the game** [J]: the first section of Rokudan is the most important new song, as the goal of the Kyoto path, because every player learns it and it is free. Then Chidori no Kyoku, for the Centre. Both need a clean note list first.

**Where the game differs from a real koto.** The lesson should say the first one out loud, and that long notes are counted, not held.

- The player does not choose where to push. On a koto the left hand pushes [about 15 cm left of the bridge](https://kawai-samisen-koto-en.blogspot.com/2024/02/blog-post.html), on the right string, and it takes real force [S].
- We teach the push after the pluck before the push before it, because the rise is easy to hear. The same teacher's blog calls it advanced [S].
- The pull is easier here. The left hand [pinches the string and slides it to the right](https://kawai-samisen-koto-en.blogspot.com/2024/05/koto-tips-techniquesukui-zume-and-hiki.html), and modern slippery strings make it hard [S]. Our direction is the same.
- A harmonic is a light touch that sounds [an octave higher](https://kawai-samisen-koto-en.blogspot.com/2023/12/koto-tips-techniqueshow-many-sounds.html) [S]. Our place is the real one on a computer and a little closer on a phone. The koto plucks by itself.
- Picks, hand shape, posture and the back of the pick are missing.
- Low notes with the left hand are a newer style as far as I know. A teacher should check rows 6 to 12.

**Mishaps, like on a real koto.** Things go wrong on a real koto, and that is part of the fun. The biggest one is a bridge that falls over with a loud boom (from the user; I found no written source, so ask the teacher).

*Why it booms* [calculated]: the string pushes its bridge down with about 11 to 17 N on a long string and up to 32 N on the shortest, the weight of one to three litres of water. When the bridge falls, this push is gone at once, and the bridge knocks on the board. That knock is most of the sound. The string is then free from end to end, 1.65 m, and less stretched. It sounds at 103 to 111 Hz, nine to ten half steps below the lowest string of our songs.

**Two rules come first.** Decided on 20 December 2026: a mishap is never a random punishment, and playing fast is a feature of the late game, never a reason to punish.

So no mishap is ever set off by speed, by many quick taps or by wrong notes. The game cannot tell fast and good from fast and wild [J]. That also rules out mishaps inside a song, which were planned here before.

| Mishap | Where | What sets it off | What the player does |
|---|---|---|---|
| **The bridge falls** | Tuning, from the fourth scale on, so after the shared start (section 3). On every level | Pushing one bridge hard into its neighbour, twice | Tap it: it stands up again |
| **A pick flies off** | After the last note of a great performance | See below | Tap it: it is on again |

*The bridge, step by step* [J]:

1. **Sliding fast is fine.** Only running into a neighbour counts. Today bridges push each other along; that stays so when it happens slowly.
2. **The first hard knock is a warning:** the neighbour wobbles and rattles. The first time with the words: "Careful, it can fall over."
3. **A second hard knock within about two seconds** tips the neighbour over, with the boom. Only one bridge falls, no row of dominoes.
4. **A tap stands it up where it stood before.** A string that was right is right again. So it costs two seconds and a fright, no new tuning. No petal, no point and no gold rim is lost.
5. **The first time, a small card:** "Your first fallen bridge. It happens to every koto player."

How hard is "hard" must be tried with a finger and with a mouse. The test scene uses 0.4 m/s, set by feel [C]. The arrow keys and the auto tuner never knock a bridge over.

Rules for both [J]:

- **The picture:** the bridge tips over, the string drops onto the board, and the glow runs through the whole koto once. The koto body itself does not move, as decided.
- **Loud, but not a shock.** At most about twice as loud as a strong pluck, and quieter with headphones if the browser can tell. With "Less motion" nothing shakes.
- **A switch "Mishaps"** in the settings turns both off. It is on at first.

**The sound is built** for the full and the light version, and merged into `main` [C]. The user listened and likes it. "Test scenes" in the menu shows it, with a 3D bridge that falls; the songs and the tuning do not use it yet. It is all calculated: no recording was found to compare it with. One guessed value decides between a dull boom and a hard clack. The boom comes about 18 ms after the bridge starts to tip, so the picture starts first. Until the bridge stands again, a pluck gives the deep string.

**Dropping a pick (爪, tsume).** This really happens: shops sell [glue for the fingers so that picks stay on](https://item.rakuten.co.jp/kawaikoto/c/0000000416/) [S].

*Explain the picks first.* The playing page never shows or names them today [C], so nobody would know what fell. Before the first slide, one card shows three picks on thumb, index and middle finger: "You play with three picks. They are called tsume."

*Where it fits: as a reward, not as a punishment.* Decided on 20 December 2026. The limits are my proposal [J].

- **After a great performance.** When the last note of a song on "Every note" has sounded and at least 85% is in bloom, the pick flies off the thumb, tumbles over the strings and lies there. "You played so well that your pick flew off!" It comes once for each song, the first time this is reached, so it is a small prize and no chance. Nothing is at stake any more: the song is over and the points are counted.
- **In free play, only an idea so far.** There are no points there. Very wild slides back and forth could shake the pick off, just for fun. Until it is tapped, the strings sound soft, as with the bare thumb.

- **Never during a song or a lesson.** It would punish fast playing, and it would hide notes.
- **The tap that puts it back** can lead to "Your koto" once the picks come in different colours.
- **No swinging the phone** as a trigger. It needs a permission on iPhones, and the phone could fall too.
- If the koto is drawn without 3D, a flat picture falls. With "Less motion" the pick simply lies there.

*The physics.* I let a pick fall 160 times in a small simulation: a plate of 22 × 36 mm with a leather ring, 3 g, onto our 13 strings and the curved board [C; size, weight and bounce are guesses]:

- 40% stay on top of the strings, 36% slip down between two strings, 24% fall off the koto.
- It lies still after about 0.65 s, at most 1.6 s. On the way it usually touches three strings, five hits in all.
- So the strings should sound where it hits them: a few small clicks and soft tones.
- **Each fall is calculated anew** in about 20 ms [C, from the code notes], so no stored falls are needed, as I had first proposed. Not measured on a phone.
- A pick between the strings is the funny case: the player has to slide it out to the right.
- **The sounds are built** for the full and the light version, and merged into `main` [C]: the pick touching a string or the wood, faster is louder, and the pluck with the bare thumb. They are calculated with guessed sizes. The user listened and likes them. The 3D pick is there too, in "Test scenes"; the songs do not use it yet.

**Playing with a MIDI keyboard.** An electronic piano or a small keyboard, plugged into the computer, plays the strings in songs, lessons and free play.

- **Two ways to lay out the strings.** *By note:* each string sits on the piano key with the same note. This suits people who play the piano. *In a row:* 13 white keys side by side, the lowest key for string 一.
- **Size.** Our songs span 21 to 27 piano keys, black ones included [C]. So "by note" needs a keyboard with 37 keys or more. "In a row" fits on 25 keys.
- **Two strings, one note.** In every song, string 一 sounds the same as one other string [C]. "By note" accepts that key for both.
- **Left hand.** The wheel for bending pushes and pulls the string. How hard a key is hit sets how loud the pluck is, but gives no points.
- **Where it works:** Chrome and Edge, also on Android, and Firefox on a computer. Safari cannot do it, so no iPhone or iPad ([browser table](https://developer.mozilla.org/docs/Web/API/MIDIAccess)) [S]. There the setting explains why instead of doing nothing.
- **Asking first.** The browser asks for permission, so the game only starts this from a button "Connect a keyboard" in the settings.
- **Challenge links** say "with a MIDI keyboard", as they do for phone and computer.

### The rule book: who plays what, where and when

One page that every screen and every new song follows. Where the game does something else, one of the two is wrong. Numbers from `LEVELS` in `game-core.js` [C]. The look has its own page, `docs/STYLE.md`.

**What each level asks for**

| | Easy | Normal | Every note |
|---|---|---|---|
| Speed | 85% | 100% | 110% |
| Notes at the same moment | 1 | 2 | 3 |
| Shortest step between two moments | 0.42 s | 0.24 s | 0.05 s |
| How long a blossom waits | 0.4 s | 0.24 s | 0.13 s |
| String beside the right one | Counts | Does not count | Does not count |
| Techniques | Tap, long note, slide, push | Also two together, harmonic, scrape, pull, tremolo | Also tremolo with two fingers |
| The koto plays by itself | Everything that is left out | What is too fast, and techniques the level does not ask for | Almost nothing |

**Where the hands go**

| Place, from right to left | Hand | What happens |
|---|---|---|
| Rings, and right of them | Right | Pluck. Only here a blossom can be caught |
| Between the rings and the border | Left | Touch: a ringing string stops, a string plucked now gives a harmonic |
| Left of the border | Left | Swipe down: push. Swipe right: pull. A finger that only lies there does nothing |

**What the picture may show**

1. **Only what this song asks for.** No sign for a technique that is not in the song or not unlocked.
2. **One movement, one sign.** The colour says the technique, the shape of the tail says the movement, and both always go together.
3. **A sign that closes in means "now".** A ring that shrinks, a tail that runs out. What may be done early keeps its size. The harmonic still breaks this rule [C]: the ring around the white blossom shrinks too, although the left hand may lie there long before. It should stay the same size and turn gold when the finger is there; only the ring of the right hand closes. (From the to-do list.)
4. **The left hand is gold, a mistake is never red,** and nothing covers a blossom, a ring or a number.

**What the koto plays in the background**

1. Every note the player does not get, so the tune is always complete.
2. Always softer than the blossoms: at least 4 dB below those around it [C].
3. In round 1 and in duets it comes from the teacher's or partner's koto, otherwise from the player's own strings. In a duet the player's koto never plays by itself.
4. A missed blossom stays silent on the player's koto. Only the teacher in round 1 helps, on their own koto, after three missed blossoms.

**The same string twice: which way does the hand go?** (From the to-do list; the signs are a proposal [J].) A koto player has three ways, and they look and sound different [S]:

| Sung | Movement | Sound | Sign on the second blossom |
|---|---|---|---|
| トトン | The same stroke twice | Equal | None |
| ツル (スクイ爪) | Thumb away from the player, then back up with the back of the pick | The way back is 2 to 6 dB softer in lessons, with a slight scrape | **V**, the sign that koto sheet music uses |
| シャシャテン (割り爪) | Two strings with the index finger, the same two with the middle finger, both towards the player, then the thumb | Short, short, long: 1, 1, 2 | A small arrow towards the player on both pairs |

The tap stays the same for all three: a phone cannot tell the direction of so short a movement. The sign teaches, and the sound follows it. The back of the pick exists already as a sound in the test scenes and in the duets; the V is missing in songs. シャシャテン waits for a piece that has it, best Rokudan.

## 5. Learning without lectures

**Words players already learn by playing.** Koto teaching has sung syllables for its sounds. A [college teacher's chart](https://senzoku.repo.nii.ac.jp/records/2221) lists コロリン for three neighbouring strings going down, シャン for two together, カーラリン for a run away from you and ツゥ for a push after the pluck [S]. Each is a rhythm too (table in section 4). Show "Kororin!" only when a player has played the notes in that rhythm. The short Sakura has eight of them [C]. It is praise and vocabulary in one word [J].

**Ask back.** Recalling something helps memory more than reading it again ([Roediger and Karpicke, 2006](https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf)) [S]. So each result shows one fact, and the next visit opens with one playable question: "Tap string 斗", "Which of these two scales has the sigh?", "Which is in tune, first or second?" A wrong answer just shows the right one.

**The tuner now trains the eyes.** Standing blossoms, arrows and, on Easy, a target ring all show the answer [C]. To train ears, the help fades.

**Seven signs give the answer away now** [C]: the drifting blossoms, the arrow at the bridge, the "too low, too high" bar, the gold colour, the target ring on Easy, the red dots on wrong bridges, and the game itself, which ends the string as soon as it is right. With the last one nobody has to listen: slide slowly until it says "In tune".

| Stage | What the player sees | What the player hears |
|---|---|---|
| Scales 1 and 2 | Everything: a gold ring where the bridge belongs, drifting blossoms, arrow, bar. The game says when it is right | The string, again and again |
| Scales 3 and 4 | The same without the ring, which stays on Easy | Two strings together: a right one, mostly an octave away, and the one to tune. When the blossoms stand still, both sound once more: "Listen: no more wobble" |
| Scale 5 | Blossoms only. No arrow, bar, gold or red dots. The player decides: "That's it" | Two strings together |
| From scale 6 on, also when going back to an earlier scale | Nothing but the koto | Two strings together |
| After "That's it" | The blossoms appear and show how close it was | Both strings again |

- **Slower since 20 December 2026.** The first version took the arrow and the bar away at the second scale and everything at the third, and only then did the second string start. The user found that too fast. Now ears and eyes work together for two scales, so the player learns what a wobble means while the blossoms still show the answer. Built [C]. Where each stage begins is my proposal [J].
- **The two strings are the key.** Nobody can judge a single string without something to compare it with. Real players match [string 七 with 二, 八 with 三 and so on, in octaves](https://yuyu-koto.hatenablog.com/entry/2019/12/12/012323) [S]. So the game plucks a string that is already right together with the one to tune. In all our songs, every string has a partner an octave, a fifth or a fourth away, and 10 to 13 of the 13 have an octave [C]. A slightly wrong octave wobbles: at the note A4, 10 cents off gives about 2.5 wobbles a second, 5 cents about 1.3 [calculated]. Words on screen: "Slide until the wobble stops."
- **If it is wrong:** the first time only "Still too low" or "Still too high". The second time the blossoms stay on for this string. Nobody gets stuck, also because a new scale's tuning cannot be skipped.
- **Bumped bridges** still flash when they are pushed, but no red dot stays behind. The player has to remember them, or run a finger across the strings at the end and hear which one is wrong.
- **How exact:** today 10, 7 or 5 cents [C]. By ear that is probably too strict. Start with 20, 15 and 10, then adjust in the test with friends [J]. After "That's it" the bridge snaps to the exact place, so the song sounds right. From scale 5 on it may stay where it is (see below).
- **Setting "Tune with blossoms"** stays for people who hear badly or play without sound. Only petal 4 asks for tuning by ear.

**A new skill with every scale.** In the game today, tuning does not get harder as you go on. Only the level changes it: 3, 4 or 6 strings, and 10, 7 or 5 cents [C]. The stages above take the help away, but they end at the third scale, and there are eight. So each later scale adds one skill that a koto player really uses [J]:

| Scale, song | New skill | What the player does |
|---|---|---|
| 1. Hirajōshi, Sakura | Moving a bridge | One slipped string |
| 2. Nogijōshi, Kagome Kagome | Changing the scale | From the Sakura tuning only four strings change, 4, 6, 9 and 11, each up by one half step [C]. The player moves exactly these four |
| 3. Miyako-bushi, Usagi | Listening to two strings | Four strings with their octave, while the blossoms still help |
| 4. Miyako-bushi from A, Tōryanse | Finding the mistake | Three strings are wrong. Nobody says which. Run a finger across and listen |
| 5. Do re mi, Furusato | Tuning from string to string | Only one string is right. Each string you tune helps with the next one, so a mistake travels on |
| 6. Skip four and seven, Mushi no Koe | Changing the scale by ear | Three strings change. Hear the new scale once, then find them |
| 7. Light and shade, Zui Zui Zukkorobashi | Economy | Four strings with as few plucks as you can. No clock |
| 8. Castle minor, Kōjō no Tsuki | The whole koto | One tone to start from. The player tunes six strings, the koto does the other seven |

**Crowded bridges, late in the game** (from the user, 21 December 2026, not built). Later tunings start with the bridges standing so close that one has to push another to get to its place. Knocks become likely, and so does a bridge that falls over. That makes tuning harder and more fun. What exists: slow bridges already push each other along, and two hard knocks within two seconds tip one over, from the fourth scale on (section 4) [C]. Details to try [J]:

- **The start is laid out on purpose:** two or three groups of bridges close together, and at least one string whose place lies behind its neighbour's. Today a few strings are only put out of tune by 60 to 150 cents, on Easy rather where there is room [C].
- **The order becomes a puzzle.** Pushing a neighbour puts its string out of tune too, so it pays to think which bridge goes first.
- **Fair:** whoever pushes slowly never tips one over. It must always be possible to solve it without a fall, and a fallen bridge still costs only a tap.
- **When:** not before the player has seen a bridge fall once, and not on Easy. With "Mishaps" off, the crowd stays but nothing falls.
- **To decide:** from which scale or round on, and whether a falling bridge may take its neighbour along here. Until now the rule is one bridge only, no dominoes.

**How skill counts, without locking anybody out**

- **The seal shows it.** Everybody who finishes gets the seal. Tuned by ear, with no help coming back, it gets a gold rim. It can be earned later too. This is the same as petal 4.
- **You hear what you did** (from scale 5 on, a proposal). The bridge stays where the player put it and does not snap to the exact place. A string that is a little off then wobbles softly in the song. The pause menu has "Tune it exactly". Songs in a challenge link always use the exact tuning, so that duels stay fair.
- **A result to beat:** "6 cents off on average, 14 plucks. Your best: 4 cents." Explain cents as "hundredths of a half step".
- **Help comes back after the second miss,** as above. Nobody gets stuck.
- **Coming back to a known scale** takes two strings, at the stage the player has reached.

**Octaves first.** "Slide until the wobble stops" is only true for octaves and for two strings with the same note. Our tunings make all half steps equal, so a fifth never stands quite still: at A3 and E4 about 0.75 wobbles a second remain, and 10 cents off gives 3.8 [calculated]. So use octave partners, which 10 to 13 strings have in every song. For the few others say: "Slide until the wobble is slowest."

| Transfers to a real koto [J] | Does not |
|---|---|
| String names 一 to 巾 and their order | Pick angle, tone, loudness |
| Bridges set the notes, and how tuning sounds | Finger strength, sore fingertips |
| Pushing raises a note by a half or a whole tone | Finding the right place to push by feel |
| Recognising scales and pieces | Which finger plays which string |
| Reading string numbers from a page | Posture, playing for a teacher |

Evidence on music games is thin. A nine-month study linked Rock Band play with music knowledge, but better musicians may simply have played more ([Peppler and others, 2011](https://scholarworks.iu.edu/dspace/bitstream/handle/2022/14637/2011_Peppler_Nirvana_Effect.pdf?sequence=1)) [S]. We should promise "you will know the koto", not "you will play the koto".

**How to check that somebody learned something**

- **Ear:** two plucks, which is higher? The gap shrinks until the player guesses. Save the result, repeat after some weeks, show both. People without training start far behind musicians and improve with practice ([Micheyl and others, 2006](https://experts.umn.edu/en/publications/influence-of-musical-and-psychoacoustical-training-on-pitch-discr/)) [S].
- **Names:** tap five strings called by name, no labels. Labels on a PC are only keys today [C]; show the kanji next to them.
- **Reading:** play a phrase from a line of string numbers with no blossoms. Then say: "You just read koto notation." This is the proudest moment the game can offer [J].

## 6. Keeping people

**Five petals per song** [J]: (1) play it to the end, (2) 85% in bloom, (3) do its special technique yourself, (4) tune it by ear, (5) play it from the string numbers. Five petals make one blossom. All songs together make a tree. Nothing is lost again.

| Span | Goal |
|---|---|
| A session | One petal, or one answer to a friend |
| A week | One new song or technique, a few daily phrases |
| Long run | All 19 seals (8 scales, 11 techniques), the tree, a section of Rokudan |

**Showing a run inside a song.** A run is the number of blossoms caught in a row. It multiplies the points: ×2 from 10, ×3 from 20, ×4 from 30.

What the game shows now [C, seen in the running game]:

- Every hit throws a handful of petals, 14 for "Perfect" and 8 for "Good". They are the same in a run of 2 and a run of 40.
- The run itself is only a number and small text, "in a row, points ×3". Reaching ×2 or losing the run shows nothing else.
- The branch opens one bud after another. It shows the whole song, not the run. **On a phone the koto fills the screen, so almost all of the branch is cut off.** Phone players miss the game's main reward.
- On a computer, the text with the multiplier lies on top of the branch.

Since then the main session has built a celebration at 10, 20, 30, 50 and then every 25 notes: light runs along the strings, petals fly and the number shows [C, from the code notes, not watched yet]. What flies must follow the look.

First proposal, for comparison [J]: **the wind rises while you play well.** In Japanese a storm of cherry petals is 花吹雪 (hanafubuki).

| Run | What you see |
|---|---|
| 0 to 9 | Calm, as now |
| 10, ×2 | A few petals drift across behind the strings. The rings get a thin pale edge (gold until the petal colours of section 6 are built) |
| 20, ×3 | More petals, a bit faster. The blossoms get a pale ring in the centre |
| 30, ×4 | Petal storm in the background, and the evening light turns golden |

- **The step up** is a short moment: a wave of light runs along the 13 strings, and "×2" shows large for one second, away from the rings.
- **Losing a run is gentle.** The wind drops and the petals sink down. No red, no shaking, no sound.
- **How far to the next step:** ten small petals around the number fill one by one.
- **On a phone** the right end of the koto is the free place. A small branch grows there, next to points and run, and shows the bloom of the song.
- **Never in the way:** petals pass behind strings, blossoms and rings, and are paler. With "less motion" only the edges and the number change. On slow phones there are fewer petals.

**Figures that cheer along, and more wind.** Decided on 20 December 2026: to be built, with more wind and clouds for long runs. The details are my proposal [J]. A player asked for Japanese things that join in and get excited while the combo grows, as in Taiko no Tatsujin. There, the faces and the number of the characters [change with the gauge and the combo](https://www.bandainamcoent.co.jp/corporate/bnours/nours/vol33/pdf/33_25.pdf), and a voice calls out [at 50 and 100](https://wikiwiki.jp/taiko-fumen/%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0/AC%E3%81%AE%E6%AD%B4%E5%8F%B2/AC1%EF%BD%9EAC14) [S, from search summaries]. We take the idea, not their characters.

| Run | Who comes | What they call | Wind and clouds |
|---|---|---|---|
| 10, ×2 | A daruma looks over the far edge of the koto and rocks in time | よっ！ (Yo!) | A breeze: pale petals, one gust drawn as a line with a curl |
| 20, ×3 | A lucky cat and a rabbit join in | いいぞ！ (Nice!) | A gust full of petals blows over. Small clouds come up behind the koto |
| 30, ×4 | A kokeshi doll and a raccoon dog too. They hop and wave fans | お見事！ (Splendid!) | A dense petal storm with a whirl, again about every 9 seconds. Big clouds with curls, as on old prints, from both sides |
| 50, then every 25 | All jump once, together with the light on the strings that exists already | 日本一！ (Best in Japan!) | **The tempest:** thousands of petals, nearly solid, swirl across the whole koto once. Behind it the clouds open for a moment |

- **On a computer** they stand behind the koto, between its far edge and the hills, where nothing has to be read or tapped.
- **On a phone** the koto fills the screen. There, two small ones stand on top of the points box at the right.
- **In time with the song,** so they also show the beat.
- **Losing a run:** the wind drops, the clouds fade and the figures duck behind the koto. No sad faces. They come back with the next run.
- **Gusts for single moments too** [J], not built yet: a slide played well sends one along its direction. A song that ends with 85% in bloom blows the clouds away.
- **Each scene has its own wind:** petals, snow, leaves, sparks or spray, in the pale colour that stands for a long run. The clouds take the colour of the sky.
- **Easy to read all the same.** Clouds and figures stay behind the koto. Only petals and gusts cross the wood.
- **The storm comes in waves** (decided on 20 December 2026). A petal storm, 桜吹雪 (sakura fubuki), is dense and solid while it blows over and swirls around, and about five seconds later the view is clear again. Between two waves only a few petals fly.
  - Blossoms, rings and the numbers are always drawn on top of the petals.
  - It blows from the upper right to the lower left, against the way the blossoms glide, so nobody takes a petal for a note.
  - **Built** on 20 December 2026: 160 petals at 10 in a row, 900 at 20, 2,600 for a wave from 30 on, 5,200 for the tempest. Phones get about a third, and larger ones. A picture took 1 to 3 milliseconds on a fast computer, painting by the graphics chip not included [C]. Tried on a phone-sized screen, but not yet on a phone.
- **Test scenes** (built, "Long runs") show each step alone: 10, 20, 30, 50 and the end of a run.
- **On a phone** there is no sky, so the gusts cross the wood faintly, and one small cloud carries the two figures.
- **Light for slow phones:** clouds and figures are painted once and then only moved. When the game saves power there are fewer petals and no gusts. With "Less motion" nothing drifts.
- **No voices and no drums** at first, only words in bubbles: the koto should be heard alone.
- **Special sounds at the points of highest tension** (from the user, 21 December 2026, not built). Certain songs get a sound of their own, for example a roar, where the tension is greatest. The rule above, no voices and no drums, then holds for the cheering, not for these moments. Proposals [J]: one or two places in a song, chosen by hand; never over a quiet passage or a note that has to be heard; together with the wind or the scene, so that eye and ear get the same moment; quieter than the koto, and with a switch in the settings. Which songs, which sounds and where they come from is open. A roar has to be made or recorded by us, or be free to use.
- **Switch "Cheering figures"** in the settings, on at first. With "Less motion" they stand still.
- **Later, each scene its own:** rabbits for Usagi, crickets for Mushi no Koe, fishers for Sōran Bushi.

A sketch over real game pictures exists.

**Keep practicing: a daily phrase and the days in a row.** One phrase of 20 to 30 seconds, chosen from the date, the same for everybody. Three tries, best one counts. Wordle asked for [three minutes a day and that's it](https://www.gamedeveloper.com/marketing/josh-wardle-reflects-on-the-the-unconventional-road-to-wordle-s-success), and its author found that this gave people something to talk about [S]. A calendar marks days played and leaves the others blank, without comment.

The days in a row are counted since 20 December 2026, under the name "Keep practicing". I had first advised against a count, because Duolingo users describe pressure and compulsion from such mechanics ([interviews and forum study](https://arxiv.org/pdf/2203.16175.pdf)) [S]. So this one is kept gentle. Built [C], the rules are my proposal [J]:

- **A day counts** when its phrase was played to the end with anything caught. Coming back matters, not the result.
- **A missed day** starts the count again. The game says nothing about it, and the longest row stays.
- **Where it shows:** on the menu button, on the result and in the shared text. Petals rain at 7, 30 and every 100 days.
- **No reminders,** and nothing to buy that would save a row.

**Every day has its own phrase.** Before, there were only 28 phrases, and the first one came back after 14 days [C]. Now each day plays a variation (変奏) on its part of a song: a note more on the way, a repeated note moved to a neighbour or its octave, a few soft octaves from the koto. It uses only steps that the song itself takes. The beat of the tune stays. Ten years of days were calculated and no two are alike [C]. Nobody has listened to them yet.

**A look for everybody.** The game is pink from edge to edge today, with petals everywhere. That can tell people that it is not meant for them. The history does not ask for it either: in the Edo period koto music was composed, played and taught [mostly by blind men](https://www.ndl.go.jp/kaleido/e/entry/24/2.html), in [a guild that took only men](https://en.wikipedia.org/wiki/T%C5%8Dd%C5%8Dza). Lessons were popular with women too [S].

I tried four other looks in a private copy of the game, on a computer and in phone size [C]:

| Look | Scenery | Notes | What opens on the branch | What flies off |
|---|---|---|---|---|
| A. Indigo print | Blue like old woodblock prints, red sun, wave pattern on the koto | Indigo crest | Pine needles | Drops |
| B. Ink on paper | Cream paper, grey hills, red sun, plain wood | Black crest | Bamboo leaves | Ink spots |
| C. Moon night | Dark blue, stars, full moon, pampas grass on the koto | Red crest | Lanterns light up | Sparks |
| D. Autumn | Teal sky, green hills, maple on the koto | Rust crest | Maple leaves | Leaves |

What I learned:

- **The notes matter most.** On a phone the koto covers almost all scenery. There the look is the notes, the buttons and the picture on the koto.
- **A round crest works as a note.** It is a disc with three swirls, like on old drums and family crests. The number is easy to read. A maple leaf does not work: the number covers it.
- **Technique colours stay the same in every look:** gold, violet, white and green. In C and D the red notes and the green tremolo could be hard to tell apart for colour-blind players. The zigzag tail helps, but this is not tested.

**Decided:** the cherry blossom look of Sakura stays the normal one. Some songs get their own scene, like the moon night with its lanterns, which the user likes.

**A scene for a song.** A scene has five parts: sky and hills, one thing that tells the story of the song, what opens on the branch, what flies off, and the colour of the notes. I tried seven in a private copy of the game [C]:

| Song | Scene | What opens on the branch | What flies off |
|---|---|---|---|
| Sakura, and every song without its own scene | Cherry blossoms, as now | Blossoms | Petals |
| Usagi | Full moon, stars, pampas grass | Lanterns | Sparks |
| Kōjō no Tsuki | A ruined Japanese castle in front of a low moon, an autumn evening, wild geese | Leaves of a vine in autumn colours | Leaves |
| Hotaru no Hikari | Reeds at a dark river | Fireflies | Small lights |
| Sōran Bushi | Sea with two fishing boats | Glass net floats | Spray |
| Tetsudō Shōka | Steam train at dusk | Signal lamps | Steam |
| Tōryanse | Shrine gate between lamps | Lanterns | Paper strips |
| Ode to Joy | Village in the snow | Snow | Snowflakes |

- **On a computer a scene works very well. On a phone it can hardly be seen,** because the koto fills the screen. There only the notes, what flies off and the edge change. So the scene fills the whole screen for two or three seconds before the song starts, and again behind the result (decided). A tap skips it, and "Play again" goes straight to the song.
- **Built so far** (20 December 2026) [C]: cherry blossoms, the moon night, the castle ruin and the fireflies. Each has its own sky, its own thing that opens and its own words.
- **Kōjō no Tsuki** is about a ruined castle, and its text has vines on the walls. At first its scene used the sky, moon and lanterns of Usagi, and the two looked the same. Now it is evening, the walls are broken, and a vine grows.
- **The castle has to look Japanese.** Decided on 20 December 2026: the top of the ruin is only a few jagged points today and could stand anywhere. What makes it a Japanese castle: a keep of three storeys, each smaller than the one below; wide tiled roofs whose corners turn up; a pointed gable; white walls with dark boards; golden fish on the ridge; a steep stone base; a small corner tower. It stays a ruin: one side of the top roof is gone and shows its beams, the lower roofs have holes, and the wall has a gap. Built the same day from the sketch, a little smaller and with darker fish, because golden ones were lost against the moon.
- **The branch overlaps the number of the run,** as today. The fix in "On a phone" above is needed for computers too.
**Petal colours.** Decided on 20 December 2026. No new colours for the notes: there are six already, and with red-green blindness pink and green, or gold and orange, are hard to tell apart [calculated]. Instead each colour gets one meaning.

*While playing*, gold belongs to the left hand:

| Colour | Meaning |
|---|---|
| Pink (or the colour of the scene) | A plain note |
| Gold | The left hand pushes, or rests on a harmonic |
| Blue | The left hand pulls: the blossom as well as its tail. Today the blossom is gold |
| White with a blue heart, violet, green, orange | Harmonic, scrape, tremolo, slide, as before |
| Pale, nearly white | A long run: the petals that fly, the edges of the rings and the centres of the blossoms. Today they are gold |

Hotaru has blue plain notes, so a pull there would need another look. It has none today [C].

*After a song*, the five petals show what they were earned for. Today all are pink. Each keeps its place in the flower and its words, so colour is never the only sign:

| Petal | Colour |
|---|---|
| Played through, 85% in bloom | Pink |
| Its technique | Blue, like the technique seals |
| Tuned by ear | Gold, like the rim of the seal |
| Played from the numbers | Dark, like ink |

- **Technique colours stay the same in every scene:** gold, blue, violet, white, green and orange. Hotaru has blue notes, because green is the colour of the tremolo.
- **Every scene can be chosen** for any song in "Your koto", from the start. Scenes are named after places and seasons, never after who they are for.
- **Words:** "note" instead of "blossom" in the rules, because not every scene has flowers.
- **People:** where the game shows or names players, it shows women and men.

**The glow on the wood.** The koto shows its vibration as colour: five colours for five ranges from low to high tones. Today they are red, orange, pink, violet and pale yellow, in no order, and the violet patches look foreign on wood [J]. I compared other sets at the same loud moment, on the Sakura look and the moon night [C]:

| Set | Low to high | Result |
|---|---|---|
| Embers, on trial from 19 to 24 December 2026 | `#c8321e` `#ee5a26` `#ff8a3c` `#ffbe66` `#ffeec4` | The wood itself seems to glow. Fits every scene, and pink notes stand out |
| Rose | `#b3243f` `#e0506e` `#ff8096` `#ffb3b8` `#ffeae4` | Fits Sakura, but pink notes on pink wood stand out less |
| Peach | `#c8321e` `#ee5a3c` `#ff8a70` `#ffb79a` `#ffeed6` | Between the two |
| Dusk | `#5a3fc0` `#b8439a` `#f0604e` `#ffa64a` `#ffedb8` | Lively, but very red |
| Moonlight | blues | Turns the wood grey |
| Gold | browns and yellows | Hardly visible |

**Decided on 24 December 2026 (the user): the old colours stay,** red, orange, pink, violet and pale yellow, because purple and pink also fit the cherry blossoms. They are back in the live koto and in the stored picture for kotos without WebGPU [C]. In all of the new sets low tones are dark and high tones are light, so the colour says something about the sound, also to colour-blind players.

**Earned looks.** Woods and pictures that are free now stay free. New ones are earned by petals: bridge and string colours, picks, a lacquer picture for each scale. There is a small store where petals are spent (below), but no real money, no chance boxes, no countdowns, no notifications. In one class study, badges and a leaderboard lowered motivation over a semester (71 students, [Hanus and Fox, 2015](https://www.smhp.psych.ucla.edu/pdfdocs/gamil.pdf)) [S]. So marks should describe skill and stay optional.

**The store.** Petals can be spent there. The first thing to buy is an auto tuner, so that players who want to play more and tune less can skip the tuning. Decided on 20 December 2026 and built [C]. The rules are my proposal [J]:

- **Price: 10 petals, once.** That is about five songs. There are 70 petals in all.
- **Songs keep their petals.** Spending only lowers the number "to spend".
- **What it does:** the koto tunes itself before a song. A new scale is still tuned by hand once, as decided before this plan.
- **Skipping is no longer free.** The button "Skip tuning" is gone, or nobody would need the auto tuner. Whoever had turned tuning off before gets the tuner as a present.
- **It can be turned off** in the settings ("Tune by hand before a song"). Then the button "Auto tuner" shows while tuning, and all bridges slide home by themselves.
- **Never real money.** Petals come only from playing.
- **Skins for the koto** since 20 December 2026, built [C]: three woods, four pictures, three bridge and three string colours, 2 to 6 petals each. They can be tried on before buying. Prices and designs are a proposal [J]. All free woods and pictures stay free, and everything in the store together costs 57 of the 70 petals.
- **A skin that belongs to a song** (from the user, 21 December 2026, not built). While the song plays, its koto replaces the one the player chose; afterwards the player's own koto is back. Songs already bring their own scene in this way (`SONG_SCENE` in `looks.js`). Perhaps this is how custom skins are introduced: first seen in a song, then for the player's own koto. Open: can the player keep it, for petals or for playing the song well, and does Settings get a switch "Always my own koto"?
- **The game shows the skins by itself** since 20 December 2026, built [C]. Without this, only players who open the store would find them. The numbers are a proposal [J]:
  - The first time is the result page where the player has 4 petals to spend. That is after about two songs. Then again after every 6 more petals earned.
  - It shows up to three skins of different kinds. All can be paid at once, and none is owned already.
  - A tap puts the skin on the koto. Buying is a second step. "Done" leads back to the result, so "Next" is still there.
  - It never opens by itself and never blocks "Next". It stays away after a failed try, slow practice, the daily phrase and a challenge.
- **Later** it could also sell picks and a lacquer picture for each scale.

**Seasons** follow the calendar and change sky and branch, with the same scenes as above. All can be chosen at any time, so nobody misses out. The songs are already here:

| Time | Scene | Song |
|---|---|---|
| March, April | Cherry blossoms | Sakura |
| June | Fireflies | Hotaru no Hikari ("light of fireflies") |
| September (moon viewing is on [15 September 2027](https://bestcalendar.jp/2027/09/moon)) | Full moon | Usagi, the rabbit looking at the moon |
| November | Maple | Furusato. "Momiji" by the same composer could be added after a rights check |
| December | Snow | Ode to Joy |

## 7. Competing and sharing without a server

**The duel.** You finish a song and press "Challenge a friend". The friend taps the link, hears your first notes, and plays. Your ghost is a second, smaller branch beside theirs. A pale petal at the ring shows each note you caught. After every phrase one line appears: "+300" or "−150". Mario Kart uses the same idea: a [see-through recording](https://www.mariowiki.com/Ghost_(Mario_Kart_series)) that never gets in the way [S]. At the end both branches stand side by side, and the button says "Send it back".

**Best of three.** The answer link carries the points of earlier rounds plus the newest full replay, so no server has to remember anything. It also says how many tries it took. Self-reported, which is fine between friends.

**What goes in the link,** all after the `#`, the part that browsers [do not send to the server](https://en.wikipedia.org/wiki/URI_fragment) [S]:

| Part | Size |
|---|---|
| Format version, song, level, touch or keys, techniques used | 4 characters |
| Fingerprint of the note list | 3 |
| Points and bloom, in case the song changes | 4 |
| One character per blossom: missed, or how early or late | 38 to 160 |
| Pushes: when and how long. Long notes: let go early or not. Stray taps: when and which string | a few each |
| Nickname, optional, at most 12 letters | 0 to 16 |
| Earlier rounds | 0 to 6 |

I counted this layout for all songs, without nickname and earlier rounds. Sakura on Easy needs 66 characters, or 78 with one stray tap per ten blossoms. The longest, Sakura long on Every note, needs 173 or 210 [C].

**Fair**

- Same song, level and set of techniques, taken from the link. The friend need not have unlocked them; the warm-up teaches what is missing.
- Round each tap to the link's time steps before judging it. Then both phones compute exactly the same score.
- If we later change a song, the fingerprint no longer fits. The page then compares points only and says so.
- Tuning does not count. It uses chance today [C]. A "tuning duel" could come later with a shared starting number.
- Touch forgives a neighbouring string and the keyboard does not, on Normal and Every note [C]. Show "on a phone" or "on a computer" next to the score.
- Bluetooth headphones lag by [roughly 200 ms](https://engadget.com/2240120/bluetooth-headset-skip-for-better-gaming-experience) [S]. If the browser reports a long delay, say: "Bluetooth lags. Try the speaker."

**The stray-tap rule** [J]: bloom = caught ÷ (blossoms + strays). One stray per ten blossoms is free. Best scores need a new storage name, because old ones used softer rules.

**Cheating.** Anybody can write a fake link or a perfect robot. Between friends it does not matter, and a replay can be watched, so a false claim looks odd. It would matter on a public board. That is one more reason not to have one.

**Classes.** First "Pass the phone": two to four names on one device, same song. Then a class link: the teacher's own performance is the ghost, pupils paste their answer links into a page that makes a table in the teacher's browser. Japanese schools already use Sakura on the koto, and one lesson plan has pupils [compose an introduction to it](https://www.center.ibk.ed.jp/wysiwyg/file/download/1/2421) [S]. Your own song as a link (below) fits that.

**Only a server could add:** a world ranking, "better than 70% today", live duels, short links, and a preview card with the real score. The cheapest is one Cloudflare Worker with a small database. Its free plan allows [100,000 requests](https://developers.cloudflare.com/workers/platform/pricing/index.md) and [100,000 written rows](https://developers.cloudflare.com/d1/platform/pricing/) a day [S]. It could replay each link with `game-core.js`, which has no picture or sound. It would also need name checks and a privacy text. Not now.

**What people want to show** [J]

1. **A text result.** Wordle's grid came from a player who typed it by hand, and it [tells the story of a try](https://www.gamedeveloper.com/marketing/josh-wardle-reflects-on-the-the-unconventional-road-to-wordle-s-success) without giving the answer away [S]. Ours has one sign for each eighth of the song, plus the link:

   ```
   Koto · Sakura, easy
   🌸🌸🌱🌸🌸🌸🍂🌸  92% in bloom
   Can you beat me? dawars.me/koto/c/sakura/#1…
   ```
2. **The picture** of your own koto. Exists already.
3. **A 10 to 15 second video** made from the replay. iPhones can record in the browser [since iOS 14.3](https://webkit.org/blog/11353/mediarecorder-api/) [S], but mixing our picture layers is a large job. Later.

**Sakura, storm: one song to show off.** A very hard version of Sakura that people want to watch, film and try. Everybody knows the tune, so everybody can see how far it is from the easy version. The notes are our own arrangement.

How fast is hard? I counted the blossoms on "Every note" [C]. The limit for the storm is my guess and needs a test on a phone:

| Song | On average | Busiest five seconds |
|---|---|---|
| Sakura | 1.3 a second | 1.8 a second |
| Zui Zui Zukkorobashi, the fastest today | 5.0 a second | 6.2 a second |
| Sakura, storm [J] | about 4 a second | about 8 a second |

It takes about 75 seconds [J]:

| Part | Seconds | What happens |
|---|---|---|
| 1. Calm | 10 | The tune as everybody knows it, one string at a time |
| 2. Wind | 15 | Low notes join in, with pushes and pairs |
| 3. Gusts | 20 | Faster. Slides across all strings between the lines of the tune |
| 4. Still | 8 | Nearly silent: three harmonics and one long note |
| 5. Storm | 17 | Fast runs, tremolo, scrapes, slides both ways |
| 6. Last petal | 5 | One big slide, then the last note of the tune alone |

- **Big sound from few movements.** One slide sounds up to 13 strings and one tremolo a whole swarm of notes. So it looks and sounds wilder than it is, and two thumbs can do it.
- **The picture follows the playing.** The longer the run, the more petals blow across the screen. A miss calms the wind. Nothing flashes, and people who have asked their device for less motion get less of it.
- **Made for filming.** A replay without buttons or numbers, from the same link as the challenge. People record their screen. Our own video export stays a later step.
- **Open to everybody,** like all songs, with "Watch" beside "Play". It has one level only, and no seal depends on it.
- **Practise one part** at a slower speed, or nobody gets past the gusts.
- **Rule before release:** somebody has played it to the end on a phone, at full speed, with at least 85% in bloom. If nobody can, it gets easier.

**Preview cards.** Chat apps read the page, not the part after `#`, so the card cannot show a score. Make one tiny page per song (`docs/c/sakura/index.html`) with its own title and picture, which then opens the game, as `index.html` does today. The score goes in the message text. WhatsApp asks for [title, description and address tags, and a picture under 600 KB](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/) [S]. Keep it under 300 KB, since [larger ones reportedly vanish](https://phabricator.wikimedia.org/T295521) [S].

**Where it could spread** [J]: koto teachers (a link to send before a first lesson), school music lessons, Japanese culture groups and the organisers already in `concerts.json`, cherry blossom festivals. Have the challenge link ready by early March. Show concerts after a finished song, when interest is highest, not only below the game.

**Your own song.** The player records something in free play and sends it. The whole song is in the link, so there is no server and no account.

1. **Record.** Free play gets a round red button. Recording starts with the first pluck, so there is no silence at the start. Press again to stop.
2. **Check.** "Play it back", "Again", "Keep". Kept songs stay in this browser under "My songs".
3. **Send.** Give it a name if you like, then share. The message says: "I made a song on the koto."
4. **The friend** sees the name and one button: **Listen**. Then "Play it yourself", which makes a level out of it, and "Answer with your own".

**It fits.** The link stores which string, when (in steps of 10 ms), and for bends, slides and other techniques how long and how far. It stores no sound: the koto plays it again on the other side. I wrote a test packer and ran it on all 14 songs of the game, with uneven timing like a hand and a technique on every seventh note [C]:

| What | Characters |
|---|---|
| One note | about 2.2 |
| Sakura, 50 seconds | 149 |
| Kōjō no Tsuki, 71 seconds, 251 notes | 537 |
| One minute of steady playing (150 notes) | about 390 |
| Three minutes | about 1,100 |
| Own tuning of all 13 strings | 16 |

Unpacking gave back exactly the same notes every time. Chat apps set the limit, not browsers: a Discord message holds [2,000 characters](https://support.discord.com/hc/en-us/articles/33694251638295) [S]. So the limit is **1,500 characters, about four minutes**. A thin line shows how much room is left, only near the end.

- **As a level:** the rules that thin out our own songs for Easy and Normal work on a recording too, because both are lists of notes. Not tried yet.
- **Tremolo** is drawn anew each time. One extra character keeps the same variant, so the friend hears what you heard.
- **With a beat:** later, a soft click and "tidy up the timing" for people who want it.
- **Second part:** later, the friend adds a second koto on top and sends it back. This uses the duets of section 8.
- **Names are shown as plain text,** at most 24 letters, so a link cannot smuggle anything into the page.
- **Preview card:** one general card, "Somebody made a koto song for you". Chat apps cannot see the name in the link.
- **A code to scan** (QR) for short songs, for a class or a concert table.
- **Rights:** people can record a tune that is protected. We store and list nothing, so there is no public song list without somebody who looks after it.

## 8. Dual play: a second koto

You play one part, and a second koto plays the other in the background. When duets open is decided (section 12), the rest is a proposal. **Built since 21 December 2026** [C]: Kōjō no Tsuki as a duet and at night, Furusato as a duet, and our own Ameagari. They are songs of their own, each after the plain song on its path, with three levels, and do not wait for 85% on Normal as decided on 19 December. Playing together with friends on a big screen is built too. Still missing: "Swap parts", the echo, and the second voices for Sakura and Edo Lullaby. Koto music has its own words for this: the main part is 本手 (honte), and a second part written to go with it is 替手 ([kaede](https://kotobank.jp/word/%E6%9B%BF%E6%89%8B-43206)) [S].

**How it differs from today.** On Easy the koto already plays the low notes you leave out. They come from your own strings, so they feel like your own left hand [J].

| | Today | Duet |
|---|---|---|
| Who plays the rest | Your koto, by itself | Another koto, beside you |
| What it plays | Notes left out of your part | A part of its own, with its own tune |
| Harder level | It plays less, on Every note nothing | It always plays its whole part |
| Same string in both parts | One note cuts off the other | Both ring |
| What you learn | Your notes | Keeping your part while somebody plays another |

One rule keeps this clear: **in a duet, your own koto never plays by itself.** Every sound from it is yours.

**Changed on 24 December 2026:** playing with a second koto starts right after the tutorial, with the teacher (section 3, "Learning with a teacher"). The paragraph below stays for the harder duets.

**When it comes.** Duet is a fourth choice next to Easy, Normal and Every note. It opens for a song once you have 85% in bloom on Normal, so you know your part before somebody joins. The songs themselves stay open for everybody. "Watch" plays any duet from the start, so people can hear what waits for them. A duet link from a friend also opens it. Timing is judged as on Normal.

**Three kinds, from easy to hard**

1. **Echo.** Both play the same tune, one a little later. Nothing new to learn. First you lead, then you follow, which is harder.
2. **Tune and second voice.** You have the tune, the other koto weaves around it. Then you swap.
3. **Two sections at once.** The sections of old pieces like Rokudan have the same length, so players could [combine different ones](https://www.ndl.go.jp/kaleido/entry/24/1.html). The word is 段合せ [S].

**First songs**

| Order | Song | Why | Work |
|---|---|---|---|
| 1 | Hotaru no Hikari, echo | No half steps in its scale. With the second koto two bars (5.5 seconds) later, 2 of 53 moments have neighbouring notes together, none a half step apart [C]. Not listened to yet | Small, the same notes again |
| 2 | Sakura, second voice | Everybody's first song comes back as something new. Japanese textbooks have it [for two kotos](https://www.pref.hiroshima.lg.jp/uploaded/attachment/34691.pdf) [S] | New second voice, written by us |
| 3 | Edo Lullaby, answers | Its tune rests three times for over three seconds [C]. The second koto answers there | A few new phrases |
| 4 | Furusato, second voice | Slow, and its scale has all seven notes, so there is room for a real second tune [J] | New second voice, written by us |
| Far goal | Rokudan, two sections at once | The real tradition | A clean note list. Ours comes from recordings and has gaps |

**Real pieces for two kotos, later in the game.** Each has two full parts, so switching makes sense: first you play one part and the computer the other, then the other way round. Levels and sources are in the table in section 4.

| Order | Piece | Why | What is missing |
|---|---|---|---|
| 1 | Maritsuki | Grade 2, short, a real duet | The rest of the notes and the second part |
| 2 | Rokudan with its old second part, [Kumoi Rokudan](https://ja.wikipedia.org/wiki/%E5%85%AD%E6%AE%B5%E3%81%AE%E8%AA%BF) | Everybody learns Rokudan, and the second part is old too [S] | A clean note list of both |
| 3 | Godan Ginuta | The classical koto duet, both parts equal. Very hard | Both parts |

The second part of Rokudan has more pushes and plays off the beat, so it is [harder than the first](https://ameblo.jp/koto-shamiman/entry-12697999085.html) [S]. It opens after the first part. Most modern duets that students play are protected: Sandan no Shirabe, Hiyaku, Hanaikada, Taka, OKOTO. They would need permission.

Only free tunes. Second voices are old ones or written by ourselves. A teacher should hear them before release.

**Sound.** The player's koto stays in the middle. The second sits to one side, at about half the loudness, a little darker and with more room sound, as if a few steps away. One setting: soft, equal, off. On a phone speaker the two sides hardly differ, so loudness and tone must do the work [J].

**Picture.** A second, dimmer koto lies behind yours, at the top edge. Its strings glow when they are plucked, and a few pale petals drift off. No blossoms, rings or numbers on it, so nothing there looks like something to tap. If a phone has no room, the second koto becomes a thin strip with 13 lines. The koto bodies stay still, as decided.

**When the player misses**

- The second koto plays on. It does not wait, get quieter or sound annoyed. The gap is audible, and that is the lesson.
- After four misses in a row it plays the next bar a little louder, and one blossom shines: "Come back in here."
- Points and bloom count as in every song. One extra line shows the ensemble: "Together: 18 of 24", the moments where both kotos play and your tap was perfect.

**Before the first duet,** about ten seconds: the second koto plays three notes, you play them back, and it waits for you. Words: "Listen." "Now you." "Now both."

**Swapping.** In a Japanese lesson plan, pairs play Sakura together and [swap tune and second voice halfway](https://www.zen-on.co.jp/pdf/bkc0201.pdf) [S]. Koto players also swap sections and play again, called [段返し](https://kotobank.jp/word/%E6%AE%B5%E8%BF%94%E3%81%97-94899) [S]. So the result page offers "Swap parts". The best version [J]: the second koto then plays **your own first take**, with its small delays. You play a duet with yourself. Whoever has played both parts gets two birds on that song's branch.

**With a friend.** The challenge link already holds every tap. Add one character for the part, and the friend's koto becomes the second koto. The button says "Play with me" instead of "Beat me". Your friend hears you, missed notes included, plays the other part and sends it back. Then both of you can listen to the whole duet. Competing stays possible: same part, same second koto, compare points. Playing at the same moment over the internet would need a server and suffers from delay, so no.

**Cost on phones.** I ran Hotaru no Hikari through the sound engine on a computer, with all resonances. Only the ratio matters.

| Way | Work for the sound | Good | Bad |
|---|---|---|---|
| Second simulated koto, as in the piece player | 61% instead of 31% of one processor core, so double [C] | Best sound | Too much for many phones |
| **Stored notes** (`light-sound.js`) | Hardly any [J] | Exists already, with pushes. Same on every device. Can play a friend's part | 0.4 MB more to load, only for a duet. Strings do not ring along, and the tone does not change with strength |
| Second part on the same koto | None, 31% [C] | Nothing to load | Sounds like one koto. In the echo, both parts meet on one string within 1.2 seconds in 15 of 53 moments and cut each other off [C] |
| One finished sound file per song | Hardly any | Simple | One file per song and speed, and no friend's part |

My choice is **stored notes everywhere, computers included.** One way to build and test, and what is missing is hard to hear in a quiet koto in the background [J, needs a listening test]. A simulated second koto can come later as an extra for fast computers.

**Build.** Step 7 needs the 85% mark from step 4. It comes before the rest of the left hand, because step 8 should wait for a teacher and this one does not. First part: Hotaru no Hikari as an echo, with sound and picture. Second part: Sakura with swapping. Third: a friend's part, which needs the link from step 3.

**Check with players:** can they hear which koto is theirs? Do they lose their part when the second koto enters? Do they ask to play it again?

## 9. The tutorial, word for word

The present lesson has up to about 25 words per step [C]. This one aims for eight. Each step ends when the player has done it. Nobody has to press "Next". "Skip" is there for steps 1 to 5 and jumps to the bridge (steps 6 and 7), which everybody does once.

| Step | On screen | Goes on when |
|---|---|---|
| 1 | Tap a string. | One pluck |
| 2 | Now slide across them all. | Seven strings |
| 3 | Tap when the blossom fills the ring. | Three caught, they wait |
| 4 | Catch them, and your branch blooms. | The phrase ends |
| 4b, if half were missed | Once more, slower. | The phrase ends |
| 5 | You played the start of Sakura! | Two seconds |
| 6 | Oh! One string slipped. Slide its bridge. | The bridge moves |
| 7 | Stop when the blossoms stand still. | In tune |
| 8 | Hirajōshi is yours. 1 of 8 scales. | Button: **Play all of Sakura** |

On a PC, step 1 says "Click a string, or press a number key." Step 2 says "Hold the mouse button and slide across."

Hints appear only for a player who needs them: "A little later." "A little earlier." "Try one string closer to you."

**Before the song that needs it,** about ten seconds each, with the words from the table in section 4. Four need an extra line:

- **Harmonic:** "Rest a left finger on the white blossom. When the ring on the right turns yellow, tap it." One hand alone gets a hint about the other: "That is only the touch" or "That was the open string".
- **Long note:** "Long tail? Hold until it ends." Then "On a real koto you would count: one, two."
- **Push after:** "The left side is your left hand." Then "Pluck, then push with the left. Hear it rise."
- **Push before:** "This time, left hand first. Then pluck."

## 10. What to measure, and tests with five friends

**No tracking.** The browser keeps a small local list: steps finished, songs played, petals, ear results. A page "What this browser remembers" shows it, with "Copy" and "Delete". Friends who want to help paste it into a message.

**Test after step 2.** Five people, one at a time, own phone, phone as it is (maybe silent). Say only: "Someone sent you this link." Then be quiet. Five people are good for finding problems, [not for measuring](https://www.nngroup.com/articles/5-test-users-qual-quant/) [S]. The targets are my own starting points.

| Watch | Target |
|---|---|
| Makes a sound without help | 5 of 5 |
| Reaches the end of the first phrase | 4 of 5 |
| Tunes the slipped string without a question | 4 of 5 |
| Starts the whole song unasked | 3 of 5 |
| Thumbs hide the rings, or the phone is held upright | Note each case |

Ask at the end: "What does the white thing under the string do?" and "What was the tune called?"

**After step 3:** each friend sends one challenge to somebody you do not know. Count the links that come back. **A week later:** ask for string 七, and which of two recordings is Hirajōshi.

## 11. Ideas rejected, and why

- **World leaderboard.** Needs a server, invites cheating, and tells most people that they are bad.
- **Lives, energy, reminders.** They work through fear of loss. A daily streak was on this list too. It came in on 20 December 2026 in a gentle form (section 6).
- **Failing out of a song.** A half-bloomed branch says enough. Rock Band 2 added a [no-fail option](https://www.engadget.com/2008-07-16-rock-band-2-features-no-fail-option.html) too [S].
- **Locked songs.** People come for a tune they know.
- **Judging pluck strength.** Phones do not measure it well.
- **Judging push depth in songs.** Too much to do at once on a small screen. It has its own exercise.
- **Tilting the phone to bend notes.** The game already lies sideways, and it needs a permission on iPhones.
- **Listening through the microphone to a real koto.** Different audience. The player page already reads recordings.
- **Modern pieces.** Rights.
- **Anything physical,** like the plastic guitar of Guitar Hero. Not in the budget, and times have changed since then. The phone or computer people already have is the instrument.

## 12. Decisions and open questions

**Decided**

| Date | Decision |
|---|---|
| Before this plan | The koto lies horizontally, and the game runs sideways on a phone. All 13 strings can be played. Mainly Japanese songs. Every new scale has a mandatory tuning. The koto body does not move in the game, only a glow |
| 19 December 2026 | The game gets dual play: a second koto plays in the background while the player plays their own part. Probably in later levels |
| 19 December 2026 | Duets open song by song: a song's duet opens once the player has 85% in bloom on Normal. Not one late chapter for all duets |
| 19 December 2026 | Play first, tune second: a new player plays the first phrase of Sakura, then puts one slipped bridge back. This step cannot be skipped. All other scales keep their card and full mandatory tuning |
| 19 December 2026 | Tuning gets harder, with less visual feedback, in the stages of section 5: blossoms and arrow for the first bridge, blossoms only for the second scale, by ear from the third scale on. How exact it must be is settled in the test with friends |
| 19 December 2026 | Languages after English: Hungarian first, then Japanese before version 1.0, once a fluent speaker has checked it. From step 2 on, all texts stand in one separate list. Japanese names of strings, scales and techniques stay in every language |
| 19 December 2026 | The left hand pushes: left half of the phone screen, space bar on a PC. It moves forward to step 5. The pull is a swipe to the right with the left hand |
| 19 December 2026 | Slides, where many strings sound one after the other, are part of the techniques, in Sakura too |
| 19 December 2026 | The long press of the right hand stands for the length of a note. A quarter note is a single tap, longer notes are held, and a tail shows how long, like the push has today |
| 19 December 2026 | Harmonics: one press at the place where the left hand touches the string. No second press at the rings, because fingers would hide the screen |
| 19 December 2026 | Harmonics with both hands stay possible. To be tested on a phone against the single press |
| 19 December 2026 | Pushing high strings is very hard on a real koto, so our own songs do not ask for it. Proposed limit: strings 11 to 13 |
| 19 December 2026 | Harmonic marks are interpolated between their real places and the screen, so that all fit. They only show when the song needs them, as an advanced technique |
| 19 December 2026 | Harmonic marks and the push must not clash. Proposed: marks keep their places, the push moves to the lower left corner while a mark is on the screen |
| 19 December 2026 | Progression: scales and techniques are both unlocked. The order in section 3 is a proposal |
| 19 December 2026 | The scrape is one swipe to the left, not a zigzag. A zigzag is only for decoration with the left hand, as a very advanced technique |
| 19 December 2026 | A zigzag with the right hand plays a tremolo, and the koto picks a random variant each time (decided in the main session). The left-hand zigzag stays the very advanced decoration |
| 19 December 2026 | The look should be inclusive, not pink and petals everywhere. Which look: see the later row |
| 19 December 2026 | Players can record their own song and share it, if possible inside the link. It fits, see section 7 |
| 19 December 2026 | The game says early that the goal is to make the branch bloom. The wording in section 3 is a proposal |
| 19 December 2026 | Tuning should get harder as the game goes on and ask for skill. The eight skills in section 5 are a proposal |
| 19 December 2026 | Real mishaps belong in the game: a bridge that falls over with a big boom, and dropping a pick. The sounds are simulated in the sound session. The rules in section 4 have changed: see 20 December 2026 |
| 19 December 2026 | Nothing physical is made for the game: no budget for it, and times have changed since Guitar Hero |
| 19 December 2026 | One very hard version of Sakura comes into the game, to show off and to film, some time after the challenge links. The parts and speeds in section 7 are a proposal |
| 19 December 2026 | The cherry blossom look stays the default. Some songs get their own background and particles, like the moon night with lanterns. The list of scenes is a proposal |
| 19 December 2026 | The glow on the koto body gets the "embers" colours on trial. Switching back stays possible |
| 19 December 2026 | The scene of a song fills the screen for two or three seconds before the song, and shows again behind the result |
| 20 December 2026 | A long note is not held for its whole length: the hold is shorter, so that there is time to reach the next string and it feels more natural |
| 20 December 2026 | Tuning gets harder more slowly than decided the day before: the targets stay for a while, and the octave already sounds while they are still there. The stages in section 5 are a proposal |
| 20 December 2026 | A store where petals are spent. First it sells an auto tuner that skips the tuning. This replaces "no shop". Price and rules in section 6 are a proposal |
| 20 December 2026 | Days in a row are counted, under the name "Keep practicing". Each day has its own phrase that no other day has. This replaces "no streak count" |
| 20 December 2026 | Skins for "Your koto" are unlocked in the store with petals |
| 20 December 2026 | Skins are part of the progress: once enough petals are collected, the result of a song offers some. From 4 petals, then after every 6 more, is a proposal |
| 20 December 2026 | "Practice slowly": any song at a slower speed, built at 60%. It counts for nothing and cannot fail |
| 20 December 2026 | The separate lesson for the scrape is removed; the warm-up before its first song teaches it |
| 20 December 2026 | The easier levels give more time to find the right string. The times in section 3 are a proposal |
| 20 December 2026 | Hotaru no Hikari gets its fireflies, and the castle ruin gets a look of its own |
| 20 December 2026 | Harmonics need both hands: the left one only touches, the right one plucks. This replaces the single press, which stays for "Play with one hand" |
| 20 December 2026 | Two notes at the same time get an exercise before the first song that needs it. The phone lies down, and thumb and index finger of the right hand play them |
| 20 December 2026 | Slides across the strings are in the songs, on every level |
| 20 December 2026 | The game has no singing. Pieces that need a singer are left out, or only their instrumental parts are used |
| 20 December 2026 | Songs are grouped by region and difficulty. Regions are separate paths, and inside a region the difficulty builds up step by step. This replaces the groups by technique and scale of the same day. Which song belongs where, the shared start and the open map were a proposal (section 3), and the user said: build it |
| 20 December 2026 | Japanese figures cheer along when a run grows, as a player asked, and wind and clouds grow with it, up to a dense petal tempest that blows over. It gets a test scene (section 6) |
| 20 December 2026 | The keys are the same in songs and in free play: space with a string is a harmonic, ↓ pushes, ↑ pulls, ← scrapes, ← → by turns is a tremolo, the string keys in a row are a slide. Space can stay down for several harmonics (section 4). The space bar no longer pushes |
| 20 December 2026 | The castle ruin behind Kōjō no Tsuki must look like a Japanese castle (section 6) |
| 20 December 2026 | Wrong and badly timed taps sound as loud as right ones. A push or pull that is already held bends the note from the pluck on (section 4) |
| 20 December 2026 | Techniques unlock in rounds: all open songs in all regions have to be played, then the next techniques open and the player goes through the regions again with them. The sorting into five rounds and the rules, such as help after three failed tries, are a proposal (section 3) |
| 20 December 2026 | Each petal colour gets one meaning: while playing, gold is only the left hand; after a song the five petals show what they were earned for. To be built |
| 20 December 2026 | A bridge can fall while tuning in later levels. A mishap is never a random punishment, and playing fast is never punished. Details in section 4 are a proposal |
| 20 December 2026 | The pick flies off as a reward after a great performance, when the song is over. Never during a song |
| 20 December 2026 | Later in the game come real pieces for two kotos. The computer plays the other part, and the player can switch parts. The same works with a friend later. The pieces in section 8 are a proposal |
| 20 December 2026 | A sung word such as "Kārarin" stands for a rhythm. The game no longer uses it for a plain slide |
| 20 December 2026 | A tremolo on several strings needs several fingers, one on each string: index and middle finger, at most three strings apart. Only on Every note, because it is extreme already |
| 21 December 2026 | The left hand has to be on the right string, or on the one beside it, for the whole tail. A bent string bends plain notes too, which then are Good at best. This replaces "the hand waits and bends no other note". Built, see section 4 |
| 21 December 2026 | On a touch screen and with a mouse the push is a swipe down, not a press, so that it cannot be mistaken for the start of a pull. Built |
| 21 December 2026 | On a keyboard a tremolo needs the key of its string held, besides ← and → by turns. Escape no longer leaves a tutorial or an exercise; its button does. Built |
| 21 December 2026 | Long presses give points by the share that was held, also when started late or taken up again. This replaces "all or nothing". Built, see section 4 |
| 21 December 2026 | A harmonic needs the left hand on the string, or the space bar held, at the moment of the pluck. This replaces "a finger that came early and has gone again still counts". Built, see section 4 |
| 21 December 2026 | Glissandi, pushes and pulls work everywhere in songs, as in free play. Close to a blossom that asks for one (one string), the hand is taken to it. Built, see section 4 |
| 21 December 2026 | Right of the border, a touch left of the blossoms' place mutes the string or makes a harmonic. The border runs from the bridge of string 13 to the upper left corner, because strings 1 to 4 can't be pushed. Built, see section 4 |
| 21 December 2026 | The border is a curve that follows the bridges, with more room to push the upper strings. A slide along the middle mutes every string it crosses. Built |
| 21 December 2026 | The notes of the koto, wrong taps and free notes follow the tune and its p and f, and are never louder than the blossoms. Built; only "Sakura, long" has marks so far |
| 21 December 2026 | Every screen plays and draws strings with the same code. The game pauses when the iPhone covers it with "iPhone Is Too Close". Built, the pause not yet confirmed on a phone |
| 21 December 2026 | Songs are grouped by scale first, so that one scale is practised several times before the next one comes. The map of regions stays, and the player jumps around on it. Small changes to a famous scale, such as Hirajōshi for the solo Sakura, count as that scale. Planned, see section 3 |
| 21 December 2026 | Late in the game, tuning starts with crowded bridges that have to push each other, so that one falls over more easily. Planned, see section 5 |
| 21 December 2026 | White rings, harmonic circles and the touch that makes a harmonic show and work only after harmonics are unlocked. Planned, see section 3 |
| 21 December 2026 | Muting may become a technique of its own, right after the slide. First to check: whether any piece needs it, and whether it belongs before or after the harmonic (section 3) |
| 21 December 2026 | Certain songs get special sounds, such as a roar, at their points of highest tension. Planned, see section 6 |
| 21 December 2026 | Vibrato is the long press, on pink notes and on any string in free play. It replaces the zigzag of the left hand |
| 21 December 2026 | In free play a string is plucked only right of the harmonic circles. On them and left of them a touch mutes, for short notes (staccato) |
| 21 December 2026 | The pink long notes stand for vibrato, and new levels are designed that way. This replaces "the long press stands for the length of a note" |
| 21 December 2026 | Songs can bring their own skin, which replaces the player's while they play. Planned, see section 6 |
| 21 December 2026 | Songs with parts that differ show I, II, III on the time bar, so that a slow start promises more. Built |
| 22 December 2026 | Quick notes on neighbouring strings are played as a short slide, also four quick notes that skip strings. The finger stays down into the tremolo or long note that follows. Built for all songs |
| 22 December 2026 | A tremolo sounds on any string in a song, also where none is asked for, and costs nothing. A green blossom that was missed can still be taken up while its band runs, for a share of the points. Built |
| 22 December 2026 | A glissando is only for notes too quick to tap: at most 0.32 s apart. Slower ones, far apart in the picture, are single taps. Quick grace notes of the accompaniment are glissandi too. Built |
| 22 December 2026 | A slide goes one way only, away from the player or towards them. When the direction changes, the finger lifts and touches again. Built |
| 22 December 2026 | Without an orange ribbon a note needs its own touch: sliding onto its string sounds it, but does not count as playing it. Built |
| 24 December 2026 | The tutorial stays Sakura, alone. After it the player learns together with a teacher on a second koto, and comes back to the tunes in later rounds with more notes and techniques. Taught as adults are: a few real pieces, with small tunes between them (a proposal after the user's own lessons). For these tunes this replaces "a duet opens at 85% on Normal" of 19 December. Order and details in section 3 are a proposal |
| 24 December 2026 | Music that is free in Japan and in the EU may be used, Miyagi's included. The USA is not a condition (section 3) |
| 24 December 2026 | Rounds are a straight line and end with a showcase piece. The songs before it practise its techniques. The next round has another showcase, starts with its easy version and builds it up; its songs match by theme or scale. A few seconds let the player hear how a piece will sound later. This replaces "all songs in all regions" as the way through the game. Which pieces: a proposal in section 3 |
| 24 December 2026 | A song with a teacher goes slowly first, with the tune together, then at full speed with the second koto. The slow time takes 75 seconds at the most (section 3) |
| 24 December 2026 | Kotomen's songs may be in the game while it is free, on the permission given in the videos. They get a route of their own; our koto school stays beside it (section 3) |
| 24 December 2026 | Pushes before, with and after the pluck are taught, first in a trial route after Kotomen's lessons, outside the numbered rounds (section 3) |
| 24 December 2026 | Pushes are possible on every string. This replaces "strings 1 to 4 can't be pushed" of 21 December. Later the border between the hands starts further right at the top, to leave room for it (section 4) |
| 24 December 2026 | Muting is added only when a song uses it. This settles the question of 21 December |
| 24 December 2026 | "Clearing sky" is Hirajōshi and shares its seal |
| 24 December 2026 | The glow on the wood goes back to its old colours. Purple and pink also fit the cherry blossoms. This ends the trial of "embers" |
| 24 December 2026 | Round 1 is built now, with our own wheel composed for it. The showcase of round 2 is Kōjō no Tsuki |
| 24 December 2026 | The paths of the map open later, when a region has enough music that belongs there |
| 24 December 2026 | After the tutorial the game asks about experience with music. Who has it may open the harder versions at once, but still finishes the exercise and the practice piece of every technique |
| 24 December 2026 | Rhythms that belong to the koto and to Japan are introduced and taught. The main problem of the game is still its beginning: too many equal notes on neighbouring strings, and holds that run into the next note. Colours for the length of a note are not the answer (section 3, "A livelier start") |
| 24 December 2026 | A big slide stops before the last two strings, and these are plucked together on the beat, as players do it (section 4) |
| 24 December 2026 | コロリン is tapped string by string in its rhythm, never slid: as a slide it is boring, and everything would turn into slides. Its words stand beside the strings |
| 24 December 2026 | Planned for later: a classical route with Rokudan, a Miyagi route (free or paid is open), and pieces for three and more kotos in "Play together", whose parts can be practised alone (section 3) |
| 22 December 2026 | "Practice slowly" is in the pause menu too, and starts the song from the beginning. Polished kotos mirror the petals of the wind. Built |

**Open**

**Does the teacher first play the tune along, or first the second koto?** My choice: the tune along first, as in real lessons. Best decided by listening to both in Kagome Kagome (section 3, "Inside one tune").

**Is question and answer with short figures more fun than playing the tune?** The trial with Kagome Kagome stands beside the old version (section 3, "A livelier start").

**Do the short slides over three strings in the other songs become taps again?** On Easy 24 of 47 slides are such figures (section 3, "A livelier start").

Is the Miyagi route free or paid? My advice: decide when it exists (section 3, "Three routes for later").

From the fifth scale on: should the song sound the way the player tuned it, small mistakes included? My proposal is yes, with "Tune it exactly" in the pause menu.

Do you know a koto teacher or player who could check the technique table and the new Tōryanse version before we build step 8?

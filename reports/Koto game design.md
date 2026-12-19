# Koto game design

19 December 2026. A plan, nothing here is built yet.

How to read the marks: **[S]** has a source, linked. **[C]** was checked in the code, or by running the game's rules without the picture. **[J]** is my own judgement. Sizes: small = about one file and its test, medium = several files, large = a new part of the game. All game files named here are in `docs/`, the folder GitHub Pages serves.

## 1. Summary

**Core loop:** play a short song, watch your branch bloom, learn one new thing the koto can do, and send the result to a friend who tries to beat it.

**Five decisions**

1. **Let a newcomer play first and tune second.** The first visit starts with a string to tap, not a menu. Tuning comes after the first phrase, with one bridge instead of three. Every later scale keeps its card and mandatory tuning.
2. **One new technique per song.** Until a technique is taught, the koto plays it by itself. The left half of the phone screen (the space bar on a PC) becomes the left hand.
3. **Compete by link, not by leaderboard.** The link holds the whole performance. The friend plays against its ghost and sends a link back. No server, no accounts.
4. **Make the score honest before anyone competes.** Today, tapping everywhere gives a branch in full bloom.
5. **Bring people back with mastery and a daily phrase, not with guilt.** Each song has five petals to earn. Missing a day costs nothing.

**Build order**

| Step | What it adds | Files | Size |
|---|---|---|---|
| 1. Repairs | Stray taps count. Sound on an iPhone set to silent. Preview cards in chat apps | `game-core.js`, `sound.js`, `index.html`, `play.html`, tests | small |
| 2. First minute | Play at once, then tune one string | `play.html/.js`, `tutorial.js`, `tuning.js` | medium |
| Test | Five friends, own phones (section 9) | none | small |
| 3. Challenge link | Replay in the link, ghost, results side by side, text result, send back | new `replay.js`, `game-core.js`, `game-stage.js`, `play.js`, new pages in `docs/c/` | large |
| 4. Petals and song order | Five marks per song, songs ask only for what was taught | `game-core.js`, `play.js`, `play.css` | medium |
| 5. Slides and pairs | First two new techniques | `game-core.js`, `game-stage.js`, `play.js`, `tutorial.js` | medium |
| 6. Left hand | Pushing before the pluck, harmonics | same as step 5, new note lists | large |
| 7. Pull and vibrato | The remaining left-hand sounds | same as step 5 | medium |
| 8. By ear | Tuning with the blossoms hidden, hearing check | `tuning.js`, `play.js` | medium |
| 9. Daily phrase | Same 20 to 30 seconds for everybody each day | `play.js`, new `daily.js` | small |
| 10. Later | Seasons, class page, short video | `game-stage.js`, new files | small, medium, large |

**The first ten things a player meets**

| # | Thing | New idea |
|---|---|---|
| 1 | Tap a string | It sounds at once |
| 2 | Slide across the strings | 13 strings, low to high |
| 3 | Three waiting blossoms, 七 七 八 | String and ring belong together |
| 4 | First phrase of Sakura, moving | Timing |
| 5 | One slipped bridge | Bridges set the notes |
| 6 | Seal 平, whole Sakura on Easy | Scales can be collected |
| 7 | "Can a friend beat this?" | Challenge link |
| 8 | Kagome Kagome: new scale and one long slide | A scale without half steps |
| 9 | Hotaru no Hikari: pairs | Two strings, one sound |
| 10 | Usagi: new scale and the long press 押 | The left hand bends notes |

## 2. What stands in the way today

- **Tuning before the very first song is wrong for a stranger.** Start leads to a card of about 40 words, then three bridges that can knock each other out of tune, then the song [C]. Tuning is a good mini game, but only for someone who already cares about the instrument [J]. Textbooks do show bridges and tuning before playing [S, section 4]. One Australian koto school, however, lets the teacher tune for early tests, and the student does it only at Grade 8 ([syllabus](https://satsukikoto.com.au/?p=171); I saw only a search excerpt, the page did not open) [S].
- **Mashing wins.** I simulated taps all over the strings ten times a second, on Sakura, Usagi and Ode to Joy, at all levels, with touch rules. The branch reached 100% every time. Points were about half the maximum on Easy and about a fifth on the other levels [C]. Wrong taps cost nothing on Easy and only break the streak elsewhere.
- **A silent iPhone probably plays a silent game.** Safari mutes this kind of sound when the ring switch is off, unless the page asks for "playback" ([WebKit bug](https://bugs.webkit.org/show_bug.cgi?id=237322)) [S]. The code does not ask [C]. Not tried on a phone.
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
- **Session 2:** one question from last time ("Tap string 七"), then Kagome Kagome with a new scale and one slide. Afterwards Hotaru no Hikari in the same scale, with pairs.
- **Session 3:** Usagi, a new scale and the push. Then Sakura again, where the player now does the push the koto did alone before. Seeing an old song open up is the best proof of progress [J].

Songs stay open from the start, as now. "Next" only suggests an order. A sense of choice, of getting better and of contact with others each predicted enjoyment and wish to play on ([Ryan, Rigby and Przybylski, 2006](https://www.doi.org/10.1007/S11031-006-9051-8)) [S].

## 4. Techniques

**What real students learn first.** A Hiroshima comparison of Japanese school textbooks lists the order: parts, bridges, picks, tuning, posture, plucking with the thumb. In one book, exercises and Sakura come next, then pushing (押し手), then "Kōjō no Tsuki" ([list 1](https://www.pref.hiroshima.lg.jp/uploaded/attachment/395150.pdf)). Another list continues with pushing, two strings together (合せ爪), the back of the pick (スクイ爪) and pizzicato ([list 2](https://www.pref.hiroshima.lg.jp/uploaded/attachment/34691.pdf)) [S]. Harmonics, pull and vibrato are not named in those lists, so their place below is my judgement.

**One rule for the left hand.** The phone lies sideways and the rings are on the right. From the song that first needs it, the left half of the screen stops plucking and becomes the left hand, with a faint tint. On a PC it is the space bar. The player does not have to find the right string there: the song knows which one is meant. Tap and long press keep their meaning.

| Order, technique | Phone | PC | Blossom | Words | Judged | First song |
|---|---|---|---|---|---|---|
| 1. Pluck | Tap | Number row or click | Pink | Tap when it fills the ring. | Time and string | Sakura |
| 2. Slide, 流し爪 / 引連 | Swipe across the strings | Drag, or roll along the keys | Ribbon across the strings | Sweep across, along the ribbon. | Right direction, most strings touched | Kagome Kagome, one added at the end |
| 3. Two together, 合せ爪 | Two fingers or thumbs | Two keys | Two blossoms, one bar | Two strings, one sound. | Both in the window. One alone still counts as one | Hotaru no Hikari, Normal |
| 4. Push after, 後押し | Hold after the tap | Hold the key | Golden tail | Tap, hold, and hear it rise. | Bonus for holding | Usagi (4 pushes) |
| 5. Pull, 引き色 | Tap, then drag right | Hold the key, press ↓ | Blue tail that dips | Tap, then drag right. It sinks. | Bonus | Sakura again (4 pulls) |
| 6. Push before, 押し手 | Left thumb holds, right thumb taps | Hold space, then key | Tail in front, mark 押 | Left hand first. Then pluck. | Held at the moment of the pluck | Tōryanse, new note list |
| 7. Half or whole tone | Hold and slide to set the depth | Same with ← → | Short or tall tail | Push until the blossoms stand still. | In its own exercise only | Edo Lullaby (2 half, 4 whole) |
| 8. Harmonic | Left thumb touches as the right taps | Space together with the key | White with a ring | Touch lightly with the left. Like a bell. | Both within the window, left lets go at once | Sakura, long (17) |
| 9. Vibrato, ゆり色 | Hold and wiggle | Hold and tap space | Wavy tail | Hold, and let it tremble. | Bonus for any clear wobble | Edo Lullaby, long notes |
| 10. Low notes against the tune | Both thumbs | Both hands | Darker pink | Low string left, tune right. | As pairs | Furusato, Normal |

In row 10 the low note is tapped at its ring, not in the tinted half.

**Each technique goes through three stages:** alone (a ten-second exercise before the song), in a song (a few times), then mixed (a later song asks for two or more). An analysis of Super Mario 3D World finds a similar order: introduce an idea where nobody can fail, develop it, twist it, drop it ([report](https://www.engadget.com/2015/03/17/super-mario-3d-world-design/)) [S]. Zui Zui Zukkorobashi is the fast mixed test. Rokudan has 28 pushes after and 43 before the pluck in our file [C], and is the far goal, one section at a time.

**Two ideas worth the effort** [J]

- **Tōryanse without its G string.** Our scale card calls G a guest. In a second version the guest string is gone, and the player gets that note by pushing F. This shows why koto players push: the missing notes live between the strings.
- **Push until the blossoms stand still.** Row 7 reuses the strobe tuner. Finding the exact depth is the real skill in pushing.

**Where the game differs from a real koto.** The lesson should say the first two out loud.

- The finger that plucks also holds. On a koto the left hand pushes, [about 15 cm left of the bridge](https://kawai-samisen-koto-en.blogspot.com/2024/02/blog-post.html), and it takes real force [S].
- We teach the push after the pluck before the push before it, because one finger can do it and the rise is easy to hear. The same teacher's blog calls it advanced [S].
- The pull is easier here. The left hand [pinches the string and slides it to the right](https://kawai-samisen-koto-en.blogspot.com/2024/05/koto-tips-techniquesukui-zume-and-hiki.html), and modern slippery strings make it hard [S]. Our direction is the same.
- A harmonic is a light touch that sounds [an octave higher](https://kawai-samisen-koto-en.blogspot.com/2023/12/koto-tips-techniqueshow-many-sounds.html) [S]. We ignore the exact place.
- Picks, hand shape, posture and the back of the pick are missing.
- Low notes with the left hand are a newer style as far as I know. A teacher should check rows 6 to 10.

## 5. Learning without lectures

**Words players already learn by playing.** Koto teaching has sung syllables for its sounds. A [college teacher's chart](https://senzoku.repo.nii.ac.jp/records/2221) lists コロリン for three neighbouring strings going down, シャン for two together, カーラリン for a slide away from you and ツゥ for a push after the pluck [S]. Show "Kororin!" when a player does exactly that. The short Sakura has eight of them [C]. It is praise and vocabulary in one word [J].

**Ask back.** Recalling something helps memory more than reading it again ([Roediger and Karpicke, 2006](https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf)) [S]. So each result shows one fact, and the next visit opens with one playable question: "Tap string 斗", "Which of these two scales has the sigh?", "Which is in tune, first or second?" A wrong answer just shows the right one.

**The tuner now trains the eyes.** Standing blossoms, arrows and, on Easy, a target ring all show the answer [C]. To train ears, let the blossoms fade after the first scales, and show them only when the player says "That's it" [J].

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

**Five petals per song** [J]: (1) play it to the end, (2) 85% in bloom, (3) do its special technique yourself, (4) tune it by ear, (5) play it from the string numbers. Five petals make one blossom. Ten songs make a tree. Nothing is lost again.

| Span | Goal |
|---|---|
| A session | One petal, or one answer to a friend |
| A week | One new song or technique, a few daily phrases |
| Long run | Six scales, all techniques, the tree, a section of Rokudan |

**Daily phrase.** One phrase of 20 to 30 seconds, chosen from the date, the same for everybody. Three tries, best one counts. Wordle asked for [three minutes a day and that's it](https://www.gamedeveloper.com/marketing/josh-wardle-reflects-on-the-the-unconventional-road-to-wordle-s-success), and its author found that this gave people something to talk about [S]. A calendar marks days played and leaves the others blank, without comment. No streak count. Duolingo users themselves describe pressure and compulsion from such mechanics ([interviews and forum study](https://arxiv.org/pdf/2203.16175.pdf)) [S].

**Earned looks.** Woods and pictures that are free now stay free. New ones are earned by petals: bridge and string colours, picks, a lacquer picture for each scale. No shop, no chance boxes, no countdowns, no notifications. In one class study, badges and a leaderboard lowered motivation over a semester (71 students, [Hanus and Fox, 2015](https://www.smhp.psych.ucla.edu/pdfdocs/gamil.pdf)) [S]. So marks should describe skill and stay optional.

**Seasons** follow the calendar and change sky and branch. All can be chosen at any time, so nobody misses out. The songs are already here:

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
| Pushes: how long held. Stray taps: when and which string | a few each |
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

**Classes.** First "Pass the phone": two to four names on one device, same song. Then a class link: the teacher's own performance is the ghost, pupils paste their answer links into a page that makes a table in the teacher's browser. Japanese schools already use Sakura on the koto, and one lesson plan has pupils [compose an introduction to it](https://www.center.ibk.ed.jp/wysiwyg/file/download/1/2421) [S]. Free play that can be sent as a link would fit that.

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

**Preview cards.** Chat apps read the page, not the part after `#`, so the card cannot show a score. Make one tiny page per song (`docs/c/sakura/index.html`) with its own title and picture, which then opens the game, as `index.html` does today. The score goes in the message text. WhatsApp asks for [title, description and address tags, and a picture under 600 KB](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/) [S]. Keep it under 300 KB, since [larger ones reportedly vanish](https://phabricator.wikimedia.org/T295521) [S].

**Where it could spread** [J]: koto teachers (a link to send before a first lesson), school music lessons, Japanese culture groups and the organisers already in `concerts.json`, cherry blossom festivals. Have the challenge link ready by early March. Show concerts after a finished song, when interest is highest, not only below the game.

## 8. The tutorial, word for word

The present lesson has up to about 25 words per step [C]. This one aims for eight. Each step ends when the player has done it. Nobody has to press "Next", and "Skip" is always there.

| Step | On screen | Goes on when |
|---|---|---|
| 1 | Tap a string. | One pluck |
| 2 | Now slide across them all. | Seven strings |
| 3 | Tap when the blossom fills the ring. | Three caught, they wait |
| 4 | Now they keep moving. | The phrase ends |
| 4b, if half were missed | Once more, slower. | The phrase ends |
| 5 | You played the start of Sakura! | Two seconds |
| 6 | Oh! One string slipped. Slide its bridge. | The bridge moves |
| 7 | Stop when the blossoms stand still. | In tune |
| 8 | Hirajōshi is yours. 1 of 6 scales. | Button: **Play all of Sakura** |

On a PC, step 1 says "Click a string, or press a number key." Step 2 says "Hold the mouse button and slide across."

Hints appear only for a player who needs them: "A little later." "A little earlier." "Try one string closer to you."

**Before the song that needs it,** about ten seconds each, with the words from the table in section 4. Two need an extra line:

- **Push after:** "Tap, hold, and hear it rise." Then "On a real koto, your left hand does this."
- **Push before:** "This side is your left hand." Then "Left hand first. Then pluck."

## 9. What to measure, and tests with five friends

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

## 10. Ideas rejected, and why

- **World leaderboard.** Needs a server, invites cheating, and tells most people that they are bad.
- **Daily streaks, lives, energy, reminders.** They work through fear of loss.
- **Failing out of a song.** A half-bloomed branch says enough. Rock Band 2 added a [no-fail option](https://www.engadget.com/2008-07-16-rock-band-2-features-no-fail-option.html) too [S].
- **Locked songs.** People come for a tune they know.
- **Judging pluck strength.** Phones do not measure it well.
- **Judging push depth in songs.** Too much to do at once on a small screen. It has its own exercise.
- **Tilting the phone to bend notes.** The game already lies sideways, and it needs a permission on iPhones.
- **Listening through the microphone to a real koto.** Different audience. The player page already reads recordings.
- **Modern pieces.** Rights.

## 11. Questions for you

1. May the very first tuning move from before Sakura to after its first phrase, with one bridge? All later scales would stay mandatory, as you asked.
2. Do you know a koto teacher or player who could check the technique table and the new Tōryanse version before we build steps 6 and 7?
3. Which languages after English: Hungarian, Japanese, both, or none? Short on-screen words make this cheap now and dearer later.

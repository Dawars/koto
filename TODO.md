# To do

The order follows `reports/Koto game design.md`, which has the reasons and details. Finished items move out of this list.

## 1. Repairs first
- [x] "Have you played an instrument before?" (the user, 24 December 2026: broken and unpolished) comes only at the end of the first tutorial, as a card with a bud, an opening and an open blossom, and goes on to the song without tuning again. Before, it also came at the first "Play" of a player who already knew a tuning, on an empty lesson screen, and led to the tuning (`meet` in `docs/round.js`)
- [ ] Try the sound on a real iPhone with the ring switch set to silent. The game asks for it already (`navigator.audioSession` in `sound.js`); nobody has heard it yet

## 2. Game
- [ ] Words test: somebody who plays no music and no games reads the screens and says what each word means. The word rules stand at the top of `docs/texts.js`
- [ ] Ask the koto teacher: the game calls the quick flick along the string 散らし爪 (chirashizume) and uses 擦 on its marks; this list once said すり爪, the slow kind
- [ ] Test with five friends on their own phones
- [ ] Challenge links, to try with a friend: does the card show in a real chat app, does the link survive being pasted, is the pale ring of the friend visible enough on a phone? Built: the whole performance in the link, the friend's catches as pale rings, "300 ahead", both results, "Send it back" with the games won
- [ ] Challenge links, later: the friend's own small branch beside yours, one line after every phrase, "Pass the phone" for two to four players, a hint when Bluetooth lags (plan, section 7)
- [ ] Levels made by players, the rest (built: drop a file on the game, or "Add a level"; `docs/LEVELS.md`): try choosing a file on a real iPhone and Android phone; a way from the menu to the song editor and the guide; maybe "Share to" the installed game on Android, and a level inside a link
- [ ] Your own song, the rest: keep several under "My songs" in the browser, record pushes, pulls, scrapes and tremolos too (today only plucks and harmonics), a code to scan, and a second part on top once duets exist (plan, section 7). Built: record in free play, play it back, name it, send it in a link; the friend listens, plays it as a level and answers with a song of their own (`docs/own-song.js`)
- [ ] "Sakura, storm": one very hard song to show off and film, after the challenge links. First test on a phone whether about 8 blossoms a second can be played (plan, section 7)
- [ ] More scenes for single songs: boats (Sōran Bushi), train (Tetsudō Shōka), shrine gate (Tōryanse), snow (Ode to Joy). Built: the moon night with lanterns for Usagi, the castle ruin with a vine for Kōjō no Tsuki and the fireflies for Hotaru no Hikari, shown full screen before the song and behind the result (`docs/looks.js`; plan, section 6)
- [ ] Look at the scenes with their own notes on a real phone: is each one recognised at once, are the red ones easy to tell from the green tremolo for colour-blind players, and are the lanterns bright enough?
- [ ] Technique seals, the rest: a button "Let the koto do it" in every exercise, for hands or devices that cannot do it, and seals for the three techniques that are not built yet (先 push before the pluck, 低 low notes, 揺 vibrato). Built: round blue seals for the nine techniques of the game, each with a card and its exercise (`docs/techniques.js`)
- [ ] Try "Play from the numbers" on a phone: can the line be read fast enough, and should the strings lose their labels there? The five petals per song are built
- [ ] Tuning asks for a new skill with each scale: change four bridges, find the wrong string, tune from string to string, few plucks (plan, section 5). The three stages of help and the gold rim for a scale tuned by ear are built
- [ ] Late in the game, tuning starts with crowded bridges that have to push each other, so that one falls over more easily: harder and more fun (plan, section 5)
- [ ] Try the slower steps of tuning on a phone: is the second string a help while the blossoms are still there, and do two scales with everything feel right? Built: all help for scales 1 and 2, with the octave for 3 and 4, only blossoms for 5, by ear from 6 (plan, section 5)
- [ ] Listen to some daily phrases ("Keep practicing"): do the calculated variations sound like koto music, and is the tune still easy to recognise? (`vary` in `docs/daily.js`; plan, section 6)
- [ ] On a phone, the small twig beside the numbers still shows blossoms in the other scenes; it should show lanterns, vine leaves or fireflies
- [ ] Two together (合) on a real phone lying flat: are the rings far enough apart for thumb and index finger, is 0.15 s the right limit, and does the picture stay upright when the phone lies down? (`docs/warm-up.js`)
- [ ] Try the longer wait of the blossoms with beginners: 0.4 s on Easy, 0.24 s on Normal (`late` in `docs/game-core.js`)
- [ ] The store sells the auto tuner (10 petals) and 13 skins for the koto (2 to 6 petals). Are the prices right, do the skins look good on a real phone, and what comes next: picks, a picture for each scale? (plan, section 6)
- [ ] The "Red" bridges look pale pink on the koto, because their shine is strong (`BRIDGES` in `docs/skins.js`). Compare with the small picture in the store
- [ ] Skins on the result page: is the first time (4 petals) right, and is every 6 petals too often? (`SHOW` in `docs/progress.js`)
- [ ] Listen to the tuning by ear: is the wobble of two strings clear enough on a phone speaker, and are 20, 15 and 10 cents the right limits? To be settled in the test with friends
- [ ] Try the left hand on a real phone: is the left half of the screen the right place for the thumb, is the lower corner large enough while a harmonic waits, and is 0.15 seconds after the rise of the tail fair for all the points? A later press gets a share Is the swipe down for a push quick enough, and is it told apart from the swipe right? Built for fingers, mouse and keys (↓ pushes, ↑ pulls)
- [ ] Try on a real phone: the slide across the strings (is 70% of them the right limit, does string 13 at the lower edge start it?) and the tremolo with two fingers (is there room for index and middle finger three strings apart?). Listen to both. Built: slides in Sakura, Kagome Kagome and "Sakura, long", two-finger tremolos in Sōran Bushi and "Sakura, long"
- [ ] Learning with a teacher, the rest (plan, section 3; built with five songs on 24 December 2026): the teacher plays one phrase first, and players who answered "A little" are offered the harder versions when round 1 went well
- [x] Decided on 24 December 2026: a song with a teacher goes slowly first with the tune together, 75 seconds at the most, then at full speed with the second koto
- [x] Round 1 has its music: the wheel and Sakura for two (`docs/duets.js`) close the line, the taste after the tutorial is Sakura for two, and Kagome, Usagi and Edo Lullaby have written second voices (`teacher`)
- [ ] **The start is still monotone, the main problem** (measured in the plan, section 3). The trial of 24 December 2026 did not come into the game: it added little and complicated things. The next idea should make what is there better, not add more
- [ ] Decide: do the short slides over three strings in the other songs become taps again? 24 on Easy, 32 on Normal, most in Tōryanse and Kōjō no Tsuki for two (`glissandi` in `docs/game-core.js`)
- [ ] Pushes leave no time: 36 of the 38 in rounds 1 and 2 end less than 0.25 seconds before the next note. End a push as soon as the note is up, so that the hand is free (`pushOf` in `docs/game-core.js`; old challenge links must stay right)
- [x] Strings break: the first in the hundredth song, at a random moment while it is played, then now and then with at least ten safe songs in between. A new one costs 2 petals, in a window at the next menu or start, or in the store (`docs/snap.js`)
- [ ] Strings that break, on a real phone: listen to the snap, and is the chance for each song (5%, so about 30 songs between two breaks) right?
- [ ] Round 1: listen to the wheel and Sakura for two inside the game. The wheel takes about two minutes on Easy: right for a beginner's sixth song?
- [ ] New tunes to play with the teacher, own arrangements: Haru no Ogawa, Momiji, the counting song, Hana, Hotaru koi. All free; find an old print of each first (table in the plan, section 3)
- [ ] Round 1 on a real phone: is the teacher loud enough, does the second koto start in time, and are the stored notes good enough for it? If not, the live koto can work out each part of the teacher once and store it as a sound file, with the strings ringing along
- [ ] Round 2, the autumn night, is online: listen to the teacher in Kōjō no Tsuki and Mushi no Koe, and try it on a phone (plan, section 3)
- [ ] The koto school (`docs/school.js`, `#/path/school`), online as a trial: try it on a phone and decide: does "press first" come into the rounds? Its words are only in English so far (plan, section 3)
- [ ] Kotomen's school (`docs/kotomen.js`, `#/path/kotomen`), online as a trial: the six songs are in and agree with both versions of the scores. Compare each with its video by ear, above all the speeds, and try the quick pushes of Lupinus on a phone. The songs come out again if anything in the game is ever sold (plan, section 3)
- [ ] A little piece of our own for the back-stroke, 8 to 12 bars, like those of the koto school
- [ ] To decide: a link "See it on a real koto" on the cards of the techniques, to Kotomen's lessons (plan, section 3)
- [x] The first time through with the teacher shows no points, no run and no bloom
- [ ] Notes for Miyagi's Haru no Umi and Kinuta (two kotos), from bought scores: only what Miyagi wrote, and the pages stay private (shopping list and rules: plan, section 3). Allowed since 24 December 2026: whatever is free in Japan and the EU
- [ ] Open the paths of the map again once a region has at least three songs that belong there. Today only Tokyo has (plan, section 3)
- [ ] Classical route, a trail of its own on the map: Etenraku Imayō (in the game, on the path of Kyoto until the route exists), Himematsu, Rokudan, Hachidan, Midare, the prelude of Akikaze, Chidori no Kyoku, Godan Ginuta (plan, section 3)
- [ ] Miyagi route, later; free or paid is open (plan, section 3)
- [ ] "Play together": pieces for three and more kotos, with a list of parts instead of two. Each part can be practised alone, with the other kotos playing along. First Rokudan with several sections at once, then Fubuki no hana for four kotos (plan, section 3)
- [ ] Small changes to a famous scale belong to its group and share its seal: "Clearing sky" of Ameagari becomes Hirajōshi with strings 4 and 9 raised to C (the user, 24 December 2026), and the solo Sakura is Hirajōshi with string 4 raised to C. Only the changed strings are tuned (plan, section 3)
- [ ] New folk songs to fill the regions, own arrangements of the old tunes: Saitarō Bushi and Aizu Bandaisan (North), Kokiriko Bushi (Centre), Konpira Fune Fune (Inland Sea), Kuroda Bushi and Itsuki Lullaby (Kyūshū), Tinsagu nu Hana and Asadoya Yunta with an Okinawan tuning
- [ ] More songs with pulls and tremolos, so that each is in three songs (plan, section 3)
- [ ] A clean note list of Rokudan, all six sections, from the [koto book of 1888](https://dl.ndl.go.jp/info:ndljp/pid/857651), the first in staff notation. The first section is in the game, read from recordings (plan, section 3)
- [ ] Rhythms of the koto and of Japan: how to introduce them without complicating things (what there is: plan, section 4)
- [ ] A short slide over four or five strings before a long note, in "Sakura, long" (plan, section 4)
- [ ] Try on a phone: does a zigzag of one's own start when it is meant, and never by a thumb that only rolls on a string?
- [ ] Try the new start screen and room on a real phone: does everything fit above the browser's bars, and is "All songs" found?
- [ ] Is 0.32 s the right limit? Just above it lie Mushi no Koe (0.34 s), Furusato (0.36 s), Usagi (0.42 s) and Edo Lullaby (0.43 s), now taps
- [ ] Try on a phone: is a short slide of two or three strings easy to hit, and does the finger stay down into the next note? A glissando into a tremolo: tried in the browser in the solo Sakura of the test levels, where it comes twice (2 to 12, then 13, and 10-11-12, then 13); no song of the game itself has one yet
- [ ] Duets, the rest: "Swap parts" on the result page, Hotaru no Hikari as an echo, second voices for Sakura and Edo Lullaby (plan, section 8). Built: Kōjō no Tsuki twice, Furusato and Ameagari, and playing together on a big screen
- [ ] More techniques, one at a time: exact depth. Pushing before the pluck is built in the koto school, vibrato as the long press
- [ ] **Listen to the band** (`docs/band.html`): shakuhachi, shamisen and bass koto are calculated live and play behind the koto, so far mostly by numbers. The flute has been heard and chosen (the first one, not the one fitted to 13 players); the shamisen is fitted to 8 players on YouTube, and nobody has judged it yet. Which one sounds wrong, and what? In the game: "Sakura with everybody" and four more trial songs, only on this computer
- [x] Etenraku Imayō, the first song with a shakuhachi. The user listened to two versions of the flute and chose the first one (24 December 2026), so `docs/shakuhachi.js` stays as it is unless the user says otherwise
- [ ] Etenraku Imayō on a real phone: does the flute come through, and are two and a half minutes on Easy right?
- [ ] The band in "Play together" sounds from the big screen (25 December 2026). Next: show its players on the stage. Listen in a real room: are shakuhachi, shamisen and bass koto loud enough beside eight kotos, and not too loud beside two?
- [ ] The flute ticks when it changes fingers inside one breath, heard once as "a jump" at 0:51 in Kitsunebi (`scores/songs.md`). The user decided on 24 December 2026 to leave it for now. Cause: in `docs/shakuhachi.js` `hands()` sets the strength of the jet (`full`), `grow` and `aimed` at once for the new fingering, and `process()` turns that step into a push of one sample. Tried on a copy: leading the three over sample by sample, by .01 as `w`, `g` and `a` are, starting from 0. In four songs 34 of 157 finger changes stood out of the tone before, 3 after, and held tones kept their loudness (within 0.04 dB). Before it goes in: the user's yes, `test/band.test.mjs`, and a listen to Etenraku Imayō
- [ ] The player's colour at the right end of the koto, on the big screen: the user meant the artwork on the side, not the one on top (24 December 2026; left as it is for now, and put online like that on 25 December 2026, by the user's decision). Today the picture on top is coloured and runs down the two long sides, and the upright face at the right end is only a frame of hardwood round a dark opening (`parts` in `still-view.js`, also in `body-view.js`), without any artwork. Real kotos have a decorated panel there. So: draw one, in the player's colour, and give the picture on top its own colours back (`docs/dye.js`). Show the user a picture first, to be sure it is that face. The cloth at the head is right as it is
- [ ] The four new songs in "Play together" (`docs/originals.js`): try them with friends. Is koto 2 on Normal, which has every note, right for them? And should they come to the game alone as well?
- [ ] The fifteen show pieces (`scores/show/`) are in "Play together" as provisional ones, by the user's wish (25 December 2026). After listening to eight of them the user wants two changed: *Hina no yoru*, a single deep bass note at 0:17 is out of place; *Lánchíd*, stumbles at 0:13 and 0:19 and a change of rhythm that sounds like stumbling (the lamps, the dance and the way into the two banks are good). The other seven have no verdict yet
- [ ] Koto 2 of three show pieces has nothing to pluck on Easy for long, because there it has only tremolos and harmonics: *Lánchíd* 38 s, *Amadare* 19 s, *Taketori* 17 s (`WAITS` in `together.test.mjs`). Write something for that player
- [ ] The coast of Okinawa (`coral`) and London have no piece of their own yet
- [ ] Notes for the nine pieces by Miyagi (1913 to 1928): no score can be read online. Ask the Miyagi Michio Memorial Museum for the years of the first prints (they decide for the USA), then notes from an old print, or by ear for the four pieces with old open recordings (Tanima no suisha, Seoto, Haru no otozure, Kotori no uta)
- [ ] Try pushes, pulls and glissandi of one's own on a phone: is one string of help enough for a thumb, does the finger that plucks start a glissando by mistake, and is Good for a note bent without need fair?
- [ ] White rings, harmonic circles and the touch that makes a harmonic show and work only after harmonics are unlocked, also in free play. Today the touch goes by level (plan, section 3, "Touching the strings opens with its technique")
- [ ] Harmonics: the ring around the white blossom, for the left hand, should not shrink, because the finger may lie there early. Only the ring of the right hand closes (plan, section 4, rule book)
- [ ] The same string twice: a V on the second blossom when the pick comes back up (スクイ爪), and the softer sound of its back. An arrow towards the player for シャシャテン once a piece has it (plan, section 4, rule book)
- [ ] Go through the game with the rule book in the plan (section 4): what each level asks for, where the hands go, what the picture shows, what the koto plays
- [ ] Muting: only when a song uses it (the user, 24 December 2026). Then it needs a seal, a card, an exercise and a sign (plan, section 3)
- [ ] Try the muting on a phone: do thumbs that pluck far from the rings now mute by mistake? On Easy it starts only when the left hand is the player's (from Usagi on, or after three songs)
- [ ] p and f for more songs. Only "Sakura, long" has marks; all others are mf throughout. Kōjō no Tsuki first
- [ ] Listen on a phone: are the blossoms clearly in front of the koto's own notes now, and are p and f in "Sakura, long" strong enough?
- [ ] Try on an iPhone with Screen Distance on: does "iPhone Is Too Close" pause the song (`docs/away.js`)? Built from the signs a page may get, not confirmed
- [ ] Try the curved border on a phone: enough room to push strings 5 to 8, and no harmonic or mute caught by mistake?
- [x] Pushes on every string (the user, 24 December 2026): strings 1 to 4 too, the border between the hands ends further right at the top, and on phones the koto is seen straight from above, so string 13 has room below it for a swipe. With a high string 1 (some Hirajōshi have it an octave higher) the border follows its bridge
- [ ] Try on a real phone: the new view of the koto. Are the gaps between the strings, 23 to 25 points, wide enough for tapping, and do strings 1 and 13 answer at the edge of the screen?
- [ ] Check the performance on weaker Android phones: the sound tends to come late there (the user, 25 December 2026). First find out which it is: every note late by the same amount (the phone's own sound delay; "Find my delay" measures it), or later and later, or with gaps, when the phone is busy. To compare on the phone itself: Settings, "Show graphics and sound details", then pause a song and change Sound (Live or Stored) and Graphics (High, Light, No 3D), one at a time
- [ ] Does free play sound better than songs on a phone? The user thought so, then doubted it (21 December 2026). Measured on the computer: same engine, same commands, the same ten notes of Sakura at most 1.6 dB apart. A busy phone calculates fewer resonances until the page is loaded again: under 1 dB in every band even at the fewest (60), the last seconds of the ringing up to 2.5 dB softer. Below that it changes to stored notes, where strings no longer ring along. If it comes up again: settings, "Show graphics and sound details", and compare the sound line in a song and in free play. Also to try: a finger left of the rings mutes the string, and in songs that area is wider
- [ ] Listen to the vibrato: is it deep enough (60 cents), is five times a second right, and may it start after 0.35 s (0.2 s on pink notes)?
- [ ] Vibrato: the pink long notes of the right hand are the places for it. New levels put them where a player would let the note sway, not on every note that is long; the songs we have are checked for that too
- [ ] Own tunings in free play: a menu to save the way the 13 bridges stand under a name, load it again, rename and delete it (plan, section 4)
- [ ] Skins that belong to a song: while it plays, its koto replaces the one the player chose. Perhaps this is how custom skins are introduced (plan, section 6)
- [ ] Try on a phone: harmonics with both hands (left rests on the white blossom, right taps the ring). Do the hands hide too much, and is Mushi no Koe with 36 harmonics still playable? (`rest` and `rightHand` in `docs/play.js`)
- [ ] Listen to the four new songs, the scrape and the drawn tremolos, and test the swipe and the zigzag on a phone
- [ ] Sound of a loose pick: a little rattle on every pluck
- [ ] Try the petal storm and the cheering figures on a real phone: does it run smoothly, and do the figures have room above the points? Both are built
- [x] "Play together": replace the 3D people in the audience, who looked too much like the figures of a well-known game maker. They are now flat figures in the manner of woodblock prints (`docs/together-crowd.js`)
- [x] "Play together", one player alone: the bridges on the big screen moved in jerks while tuning. They now glide through every place between two messages (`createBridges`). The glow on the wood no longer flashes with every message: a moving bridge counted as a pluck (24 December 2026)
- [x] The glow on the wood flashed up to 7 times a second over most of the koto, which can be dangerous for people with photosensitive epilepsy. It now has a speed limit, and a test counts the flashes in every song (25 December 2026; README, "Light that does not flash")
- [ ] Check the other large effects for flashing in the same way: the wind of petals, the friends who cheer, the big screen of "Play together" (its lanterns, fans and fireworks)
- [ ] "Play together": try the new connection with real phones on a busy Wi-Fi. Rebuilt and tried with several players in one browser, with gaps of 5 s, dead lines and a closed room, but not with real devices (24 December 2026)
- [ ] First visit on a real iPhone: does the page scroll at once now? The standstill was measured and fixed with WebKit on a Mac, up to 4.8 s before and 0.19 s after. To try it again as a first visit, delete the website's data in Safari's settings
- [ ] "Play together" from outside the Wi-Fi: built and tried with a relay of our own on one computer (24 December 2026). Still to do by the owner of the Cloudflare account: create the TURN key and publish the program, five steps in `relay/README.md`. Then try it with a phone on mobile data. Until then nothing of it shows
- [ ] The small cheering friends behind the koto (`docs/cheers.js`; no longer on the big screen of "Play together", but on the phones and when playing alone): check whether they too look like the figures of a well-known game maker
- [ ] "Play together", while one player is on the big screen alone (solo): whoever opens the room's link then can play along on their own phone. They first get the page of the joined room with its settings, as now, and press Start. That drops them into the same song at the position where the player on the big screen is. It stays on their phone only: without sound, and not shown on the big screen
- [ ] Idea, "Play together" with paid content (no payments, paid songs or bar trial exist yet): what one has bought, the whole room can play. If the bar or at least one player in the room has bought a song or other paid content, everybody there can play it for as long as the buyer is in the room. So a bar whose trial has run out can still play the songs its guests have bought
  - Open: what happens when the buyer leaves or loses the connection in the middle of a song (finish the song?), and how a phone proves a purchase to the room, as the big screen is the host and there is no server of ours
- [ ] Special sounds in certain songs at their points of highest tension, for example a roar (plan, section 6)
- [ ] A gust along a slide that was played well, and a gust that blows the clouds away after a song with 85% in bloom (plan, section 6)
- [ ] Explain the three picks (tsume) to players: which finger, which shape. Built: the 3D model, the falls, the sounds, and the pick that flies off after a great performance
- [ ] Try a real MIDI keyboard (Chrome, Edge or Firefox on a computer): Settings, "Connect a keyboard". Built and tried with a pretend keyboard only: keys by note or 13 white keys in a row, the bend wheel pushes and pulls, and the rings show note names (`docs/midi.js`). Challenge links do not say "with a MIDI keyboard" yet. Best scores stay shared by computer keyboard, touch screen and MIDI keyboard, though the three are not equally hard (decided 2026-12-20)
- [ ] Seasons, class page, short video of a performance
- [ ] "Play together": let the number of different phones help to tell a bar from friends, so that "You play here often!" comes at the right time (`docs/together-where.js`). Today only evenings count: 8 within 31 days.
  - **What is missing:** a phone gets a new number (`token`) in every room, so the big screen cannot tell today whether it has seen a phone on another evening. A phone needs a random number for each big screen that it keeps and sends when it joins. One for each screen, so that nobody can follow a phone from place to place. The screen needs a random number of its own for that.
  - **What the screen keeps:** for each phone that number and the last evening, for 31 days, at most 200, in its own browser. No names, no addresses, nothing sent.
  - **When it asks** (first guess, to be tried): from the 3rd evening on, if at least 15 different phones came within 31 days and more than half of them on one evening only. The same few friends are then not asked, however often they play. The 8 evenings stay as the second way, but only with at least 10 different phones. After "Just us friends" it rests for 90 days, as now.
  - **Must not happen:** one big party (many phones, one evening) or a weekly evening among friends brings up the question. Both belong into `test/where.test.mjs`.
  - **Said openly:** the sentence under the question (`where.kept`) and the About page name the phones too, and the form where one joins says that this screen recognises the phone again.
  - The version of the messages (`SPEAKS`) goes up only if an older phone would misunderstand something; a phone without a number simply does not count.
- [ ] "Play together": keep track of free trials agreed with bars, cafés and event places. Needs the server for joining rooms first; until then a private table does.
  - **For each place:** name, town, contact, when we first wrote, what was agreed and when, first day, length, last day, number of screens, notes. State: contacted, agreed, running, ending soon, ended, going on, declined.
  - **How a trial starts:** the place gets a code and enters it once on each big screen. The days count from the first evening with a room, not from the day of the agreement, so nobody loses days before they begin.
  - **Overview for us only, behind a login:** what runs, how many days are left, evenings and songs played for each place, and what needs an answer. A trial can be made longer, paused or ended by hand.
  - **Reminders:** to us 7 days before the last day; on the big screen a friendly note in the open room in the last week. Never during a song, and nothing changes in the middle of an evening: a trial ends at six in the morning after its last evening.
  - **After the end the number of songs is limited:** three songs can still be chosen (first guess, Sakura among them), as often as one likes and with all eight players. The others stay in the list with a lock, and one line says how the place can go on. Name and high scores stay. The limit begins with the next evening, never during one, and going on opens all songs at once.
  - **Who is not limited:** screens for friends, and places whose trial still runs. If the server cannot be reached, the last answer counts for 14 days, and a screen that never entered a code has all songs.
  - **Privacy:** the place is told what is counted (evenings, songs, screens; no guests, no names of players) before it enters the code, and the page and the About page say so. Contacts of places that declined are deleted after 6 months (first guess).
  - **Not in this repository, which is public:** the list itself, contacts, agreements, codes and the overview. They belong in a private one. Here only the part of the big screen that takes a code.
  - Tests: end of a month, change of the clocks, longer and paused trials, a screen without internet, two screens with one code.
- [ ] One set of core mechanics for songs, free play, listening and practice, so that they look and sound the same. Built: strings and the left hand (`docs/strings.js`, `docs/left-show.js`), loudness (`docs/dynamics.js`). Still to check: what else each screen does in its own way
- [ ] A page that explains the sound engine and the song format: what can a song express, and what not yet? A start is `docs/LEVELS.md`
- [ ] Make songs feel as alive as real playing: listen again. Measured and built: timing, expression, loudness, vibrato (`docs/README.md`, "Timing in real playing" and after)

## 3. Final polish

**One look everywhere**
- [ ] One shared style file. The lab, player, 3D body and room pages still look like a different product than the game. The look to bring them to is written down in `docs/STYLE.md`

**Graphics**
- [ ] When an iPhone takes back its graphics memory during a song (tried in the simulator on 24 December 2026 by ending WebKit's graphics process), the sky, the petals and the string labels are gone and the koto can turn black, until the page is loaded again. No event tells the page. Notice it and paint the kept pictures and the koto again
- [ ] In the version without WebGPU the glow also lies over the bridges and the painted blossoms, so after a slide across all strings the bridges burn out to plain white (seen on 24 December 2026 with `?light=1`; the same with the "embers" colours before). The glow belongs on the wood only (`rim` in `docs/glow-bake.js`)
- [ ] Better light and shadow on the wood, bridges and strings, and contact shadows under the bridges
- [ ] Scenery with more depth, and a scene per season
- [ ] Better petals, hit effects and end of song
- [ ] Simple picture without WebGPU that still looks good

**Other features**
- [x] Settings: one page for the menu and a pause. Graphics and sound quality change in the middle of a song, without a fresh start, also while a big screen shows it; what makes the notes, the tuning or the points is locked until the song is over (the user, 25 December 2026)
- [ ] Try on a phone: change graphics and sound quality in the middle of a song. How long does it take, and does the sound come back cleanly?
- [ ] Settings: a left-handed layout
- [ ] Into the text list too: the details view (`quality.js`), the test scenes, and the lab, player and room pages
- [ ] Languages: Hungarian first, then Japanese, checked by a fluent speaker before version 1.0

## 4. Ready to ship
- [ ] Try it on real phones and in Safari, Firefox, Chrome and Edge
- [ ] With a real screen reader (VoiceOver, TalkBack): go through the menu, one song and the result. And a colour-blind check of the technique colours by somebody who sees that way, or with a simulator. Contrast, names of all controls and keys for everything are checked by `test/access.test.mjs`
- [ ] First load on a slow connection: time it on a real phone with a throttled network. Measured here: the menu shows at once, because it stands in the page itself, and works after 178 kB (packed) in 38 scripts that are all asked for at once; the 3D body (1.7 MB) and the glow (0.36 MB) come while the menu is already there
- [ ] On a real phone: install the game from the browser's menu, then start it in flight mode. Built and tried on a computer with the server stopped: the menu and a whole song come from the kept copy (`sw.js`, `manifest.webmanifest`)
- [ ] A test that clicks through the real page. It needs a browser driver such as Playwright, which would be the project's first package. The other tests now run on every push (`.github/workflows/test.yml`); look at the first run on GitHub
- [ ] Choose a licence. Without one nobody may reuse the code. List credits and sources
- [ ] Read the About page (`docs/about.html`): are the claims about the sound and the songs the ones you want to make? It names no licence and no author yet
- [ ] A koto teacher checks the techniques, names and texts
- [ ] Rights check of every song and text
- [ ] Version 1.0: changelog, screenshots, short trailer, release before cherry blossom season (early March)

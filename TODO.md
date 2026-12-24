# To do

The order follows `reports/Koto game design.md`, which has the reasons and details. Finished items move out of this list.

## 1. Repairs first
- [ ] Try the sound on a real iPhone with the ring switch set to silent. The game asks for it already (`navigator.audioSession` in `sound.js`); nobody has heard it yet

## 2. Game
- [ ] Words test: somebody who plays no music and no games reads the screens and says what each word means. The word rules stand at the top of `docs/texts.js`
- [ ] Ask the koto teacher: the game calls the quick flick along the string 散らし爪 (chirashizume) and uses 擦 on its marks; this list once said すり爪, the slow kind
- [ ] Test with five friends on their own phones
- [ ] Challenge links, to try with a friend: does the card show in a real chat app, does the link survive being pasted, is the pale ring of the friend visible enough on a phone? Built: the whole performance in the link, the friend's catches as pale rings, "300 ahead", both results, "Send it back" with the games won
- [ ] Challenge links, later: the friend's own small branch beside yours, one line after every phrase, "Pass the phone" for two to four players, a hint when Bluetooth lags (plan, section 7)
- [ ] Levels made by players, the rest (built: drop a file on the game, or "Add a level"; `docs/LEVELS.md`): try choosing a file on a real iPhone and Android phone, and in the iPhone app; a way from the menu to the song editor and the guide; maybe "Share to" the installed game on Android, and a level inside a link
- [ ] Your own song, the rest: keep several under "My songs" in the browser, record pushes, pulls, scrapes and tremolos too (today only plucks and harmonics), a code to scan, and a second part on top once duets exist (plan, section 7). Built: record in free play, play it back, name it, send it in a link; the friend listens, plays it as a level and answers with a song of their own (`docs/own-song.js`)
- [ ] "Sakura, storm": one very hard song to show off and film, after the challenge links. First test on a phone whether about 8 blossoms a second can be played (plan, section 7)
- [ ] More scenes for single songs: boats (Sōran Bushi), train (Tetsudō Shōka), shrine gate (Tōryanse), snow (Ode to Joy). Built: the moon night with lanterns for Usagi, the castle ruin with a vine for Kōjō no Tsuki and the fireflies for Hotaru no Hikari, shown full screen before the song and behind the result (`docs/looks.js`; plan, section 6)
- [x] The castle ruin gets a Japanese keep with tiered, curved roofs, partly broken (plan, section 6). Built; look at it on a phone
- [ ] Look at the moon night on a real phone: are the red crests easy to tell from the green tremolo for colour-blind players, and are the lanterns bright enough?
- [ ] Glow on the koto body: keep "embers" or switch back to the old colours? On trial since 19 December 2026 (plan, section 6)
- [ ] Technique seals, the rest: a button "Let the koto do it" in every exercise, for hands or devices that cannot do it, and seals for the three techniques that are not built yet (先 push before the pluck, 低 low notes, 揺 vibrato). Built: round blue seals for the nine techniques of the game, each with a card and its exercise (`docs/techniques.js`)
- [ ] Try "Play from the numbers" on a phone: can the line be read fast enough, and should the strings lose their labels there? The five petals per song are built
- [ ] Tuning asks for a new skill with each scale: change four bridges, find the wrong string, tune from string to string, few plucks (plan, section 5). The three stages of help and the gold rim for a scale tuned by ear are built
- [ ] Late in the game, tuning starts with crowded bridges that have to push each other, so that one falls over more easily: harder and more fun (plan, section 5)
- [ ] Try the slower steps of tuning on a phone: is the second string a help while the blossoms are still there, and do two scales with everything feel right? Built: all help for scales 1 and 2, with the octave for 3 and 4, only blossoms for 5, by ear from 6 (plan, section 5)
- [ ] Listen to some daily phrases ("Keep practicing"): do the calculated variations sound like koto music, and is the tune still easy to recognise? (`vary` in `docs/daily.js`; plan, section 6)
- [x] While tuning on a phone, the bridge in hand is always in the picture, below the tuner bar and above the words, also after it was pushed far away (`framing` in `docs/tuning.js`)
- [ ] On a phone, the small twig beside the numbers still shows blossoms in the other scenes; it should show lanterns, vine leaves or fireflies
- [ ] Two together (合) on a real phone lying flat: are the rings far enough apart for thumb and index finger, is 0.15 s the right limit, and does the picture stay upright when the phone lies down? (`docs/warm-up.js`)
- [ ] On a phone, "points" sticks out of its box from 10,000 points on
- [ ] Try the longer wait of the blossoms with beginners: 0.4 s on Easy, 0.24 s on Normal (`late` in `docs/game-core.js`)
- [ ] The store sells the auto tuner (10 petals) and 13 skins for the koto (2 to 6 petals). Are the prices right, do the skins look good on a real phone, and what comes next: picks, a picture for each scale? (plan, section 6)
- [ ] The "Red" bridges look pale pink on the koto, because their shine is strong (`BRIDGES` in `docs/skins.js`). Compare with the small picture in the store
- [ ] Skins on the result page: is the first time (4 petals) right, and is every 6 petals too often? (`SHOW` in `docs/progress.js`)
- [ ] Listen to the tuning by ear: is the wobble of two strings clear enough on a phone speaker, and are 20, 15 and 10 cents the right limits? To be settled in the test with friends
- [ ] Try the left hand on a real phone: is the left half of the screen the right place for the thumb, is the lower corner large enough while a harmonic waits, and is 0.15 seconds after the rise of the tail fair for all the points? A later press gets a share Is the swipe down for a push quick enough, and is it told apart from the swipe right? Built for fingers, mouse and keys (↓ pushes, ↑ pulls)
- [ ] Try on a real phone: the slide across the strings (is 70% of them the right limit, does string 13 at the lower edge start it?) and the tremolo with two fingers (is there room for index and middle finger three strings apart?). Listen to both. Built: slides in Sakura, Kagome Kagome and "Sakura, long", two-finger tremolos in Sōran Bushi and "Sakura, long"
- [ ] Round 1 (`docs/round.js`): hear Kagome Kagome both ways and decide which comes first, the tune together or the second part: `play.html?teacher=tune#/song/kagome/easy` and `play.html?teacher=voice#/song/kagome/easy`
- [x] Round 1 has its music: the wheel and Sakura for two (`docs/duets.js`) close the line, the taste after the tutorial is Sakura for two, and Kagome, Usagi and Edo Lullaby have written second voices (`teacher`)
- [ ] Round 1: listen to the wheel and Sakura for two inside the game. The wheel takes about two minutes on Easy: right for a beginner's sixth song?
- [ ] Round 1 on a real phone: is the teacher loud enough, does the second koto start in time, and are the stored notes good enough for it? If not, the live koto can work out each part of the teacher once and store it as a sound file, with the strings ringing along
- [ ] Round 1: who answered "A little" could be offered the harder versions when the whole round went well (plan, section 3)
- [ ] Rounds (plan, section 3): all open songs in all regions unlock the next techniques, then the player goes through the regions again with them. Five rounds from the songs we have. Built: the map with a path for each region
- [ ] Group the songs by scale first: practise one scale in several songs before a new one comes. Today the first three songs bring three scales. Needs a second song for Miyako-bushi from A, Light and shade and Castle minor. The map stays: a scale lights up its songs across the regions, and "Next" jumps between them. Small changes to a famous scale belong to its group, such as Hirajōshi with one string at C for the solo Sakura; check which string (plan, section 3)
- [ ] New folk songs to fill the regions, own arrangements of the old tunes: Saitarō Bushi and Aizu Bandaisan (North), Kokiriko Bushi (Centre), Konpira Fune Fune (Inland Sea), Kuroda Bushi and Itsuki Lullaby (Kyūshū), Tinsagu nu Hana and Asadoya Yunta with an Okinawan tuning
- [ ] More songs with pulls and tremolos, so that each is in three songs (plan, section 3)
- [ ] A clean note list of the first section of Rokudan, then of both parts (plan, sections 4 and 8)
- [ ] Real koto figures with their own rhythm and sung word (table in the plan, section 4): カーラリン at the end of Sakura, the three rhythms of コロリン, シャシャテン. Needs the timing of カーラリン from someone who can hear it
- [ ] A short slide over four or five strings before a long note, in "Sakura, long" (plan, section 4)
- [x] Quick notes on neighbouring strings are short slides, and a slide runs on into a tremolo, a long note or another slide without lifting the finger. For all songs, also the solo Sakura and 織姫 when they come
- [x] A tremolo works anywhere in a song, and on a green blossom that was missed or let go, for a share of the points
- [ ] Try on a phone: does a zigzag of one's own start when it is meant, and never by a thumb that only rolls on a string?
- [x] Only really quick notes are glissandi (at most 0.32 s apart); slow eighths, as in Kōjō no Tsuki and Sakura, are taps again. The grace notes of 織姫's Sakura (1-2-3-4, 2-3-4-5) are slides now
- [x] A slide goes one way only. Where the direction changes, the ribbon ends and the next note or slide needs a new touch
- [x] Start screen and "Play together" on a phone tidied up: one card and eight tiles, the songs and the room's settings on pages of their own, one red button each
- [ ] Try the new start screen and room on a real phone: does everything fit above the browser's bars, and is "All songs" found?
- [x] Without an orange ribbon, a finger that slides onto a string sounds it but does not catch the blossom there
- [ ] Is 0.32 s the right limit? Just above it lie Mushi no Koe (0.34 s), Furusato (0.36 s), Usagi (0.42 s) and Edo Lullaby (0.43 s), now taps
- [ ] Try on a phone: is a short slide of two or three strings easy to hit, and does the finger stay down into the next note? A glissando into a tremolo: tried in the browser in the solo Sakura of the test levels, where it comes twice (2 to 12, then 13, and 10-11-12, then 13); no song of the game itself has one yet
- [x] "Practice slowly" in the pause menu starts the song from the beginning, not from where the player stopped (decided 22 December 2026)
- [ ] Dual play: a second koto plays the other part, from stored notes. Opens per song at 85% in bloom on Normal. First Hotaru no Hikari as an echo, then Sakura with swapped parts, then a friend's part by link
- [x] The same keys in songs and in free play: space for harmonics only, ↓ push, ↑ pull, ← scrape, ← → tremolo, the string keys in a row for the slide (no more ↑ ↓ for it). Space may be held from any time on (key table in the plan, section 4)
- [x] Wrong, early and late taps sound as loud as the tune, on the string that was touched (plan, section 4)
- [x] A push or pull held before the pluck bends the note from its first moment (plan, section 4)
- [ ] More techniques, one at a time: pushing before the pluck, exact depth, and vibrato on the pink long notes (see "Vibrato" below)
- [ ] Try pushes, pulls and glissandi of one's own on a phone: is one string of help enough for a thumb, does the finger that plucks start a glissando by mistake, and is Good for a note bent without need fair?
- [x] Touching a string on the right side, but left of where the blossoms are tapped, mutes it, with the sound of the fingertip. Plucked while touched, it sounds as a harmonic, also when no white blossom is coming
- [ ] White rings, harmonic circles and the touch that makes a harmonic show and work only after harmonics are unlocked, also in free play. Today the touch goes by level (plan, section 3, "Touching the strings opens with its technique")
- [ ] Check whether muting is needed anywhere: in our songs, the planned pieces, koto lessons and sheet music. Does it come before or after the harmonic there, and what is it called?
- [ ] If so, muting becomes a technique of its own near the start, right after the slide: seal, card, exercise and a place in a song (plan, section 3)
- [x] In free play a string is plucked only right of its white ring; on the ring and left of it a touch mutes it, for short notes (staccato). In songs a touch plucks only near the rings, as before
- [ ] Try the muting on a phone: do thumbs that pluck far from the rings now mute by mistake? On Easy it starts only when the left hand is the player's (from Usagi on, or after three songs)
- [x] The border between the two hands: no longer the middle of the screen, but a smooth curve from the upper left corner to the bridge of string 13, with more room to push strings 5 to 8. Strings 1 to 4 are not pushed, so they need no room there
- [x] One way to play, bend and draw a string on every screen (`docs/strings.js`, `docs/left-show.js`)
- [x] A slide along the places for harmonics and muting stops every string it crosses
- [x] Loudness: the notes of the koto, wrong taps and free notes follow the tune and its p and f (`docs/dynamics.js`)
- [ ] p and f for more songs. Only "Sakura, long" has marks; all others are mf throughout. Kōjō no Tsuki first
- [ ] Listen on a phone: are the blossoms clearly in front of the koto's own notes now, and are p and f in "Sakura, long" strong enough?
- [ ] Try on an iPhone with Screen Distance on: does "iPhone Is Too Close" pause the song (`docs/away.js`)? Built from the signs a page may get, not confirmed
- [ ] Try the curved border on a phone: enough room to push strings 5 to 8, and no harmonic or mute caught by mistake?
- [ ] Which strings may be pushed and pulled? Not 1 to 4 (the user, 21 December 2026). Beyond string 6 or 7 it is rare and difficult on a real koto. The user looks into it. Today pushes go up to string 10 (`HARD` in `docs/game-core.js`), and "Sakura, long" has one pull on string 11
- [ ] Does free play sound better than songs on a phone? The user thought so, then doubted it (21 December 2026). Measured on the computer: same engine, same commands, the same ten notes of Sakura at most 1.6 dB apart. A busy phone calculates fewer resonances until the page is loaded again: under 1 dB in every band even at the fewest (60), the last seconds of the ringing up to 2.5 dB softer. Below that it changes to stored notes, where strings no longer ring along. If it comes up again: settings, "Show graphics and sound details", and compare the sound line in a song and in free play. Also to try: a finger left of the rings mutes the string, and in songs that area is wider
- [x] A long press sways (vibrato), on the pink notes and in free play on any string (`swaying` in `docs/left-hand.js`)
- [ ] Listen to the vibrato: is it deep enough (60 cents), is five times a second right, and may it start after 0.35 s (0.2 s on pink notes)?
- [ ] Vibrato: the pink long notes of the right hand are the places for it. New levels put them where a player would let the note sway, not on every note that is long; the songs we have are checked for that too
- [ ] Own tunings in free play: a menu to save the way the 13 bridges stand under a name, load it again, rename and delete it (plan, section 4)
- [ ] Skins that belong to a song: while it plays, its koto replaces the one the player chose. Perhaps this is how custom skins are introduced (plan, section 6)
- [ ] Try on a phone: harmonics with both hands (left rests on the white blossom, right taps the ring). Do the hands hide too much, and is Mushi no Koe with 36 harmonics still playable? (`rest` and `rightHand` in `docs/play.js`)
- [ ] Listen to the four new songs, the scrape and the drawn tremolos, and test the swipe and the zigzag on a phone
- [x] Listen to the falling bridge and the dropped pick: liked, and merged with the 3D pick and the test scenes (README, "Test scenes and the 3D pick")
- [ ] Sound of a loose pick: a little rattle on every pluck
- [ ] A bridge can fall while tuning, from the fourth scale on: only after two hard knocks into the neighbour, and one tap stands it up where it was. Never in songs (plan, section 4)
- [ ] Player feedback: Japanese figures that cheer along as the run grows, like in Taiko no Tatsujin, with clouds (plan, section 6). The petal storm is built, with its test scenes "Long runs"; it still has to be tried on a phone
- [x] "Play together": replace the 3D people in the audience, who looked too much like the figures of a well-known game maker. They are now flat figures in the manner of woodblock prints (`docs/together-crowd.js`)
- [x] "Play together", one player alone: the bridges on the big screen moved in jerks while tuning. They now glide through every place between two messages (`createBridges`). Still to see on a real television: whether the glow on the wood flashes
- [ ] "Play together": try the new connection with real phones on a busy Wi-Fi. Rebuilt and tried with several players in one browser, with gaps of 5 s, dead lines and a closed room, but not with real devices (24 December 2026)
- [ ] First visit on a real iPhone: does the page scroll at once now? The standstill was measured and fixed with WebKit on a Mac, up to 4.8 s before and 0.19 s after. To try it again as a first visit, delete the website's data in Safari's settings
- [ ] "Play together" from outside the Wi-Fi: built and tried with a relay of our own on one computer (24 December 2026). Still to do by the owner of the Cloudflare account: create the TURN key and publish the program, five steps in `relay/README.md`. Then try it with a phone on mobile data. Until then nothing of it shows
- [ ] The small cheering friends behind the koto (`docs/cheers.js`; no longer on the big screen of "Play together", but on the phones and when playing alone): check whether they too look like the figures of a well-known game maker
- [ ] "Play together", while one player is on the big screen alone (solo): whoever opens the room's link then can play along on their own phone. They first get the page of the joined room with its settings, as now, and press Start. That drops them into the same song at the position where the player on the big screen is. It stays on their phone only: without sound, and not shown on the big screen
- [ ] Idea, "Play together" with paid content (no payments, paid songs or bar trial exist yet): what one has bought, the whole room can play. If the bar or at least one player in the room has bought a song or other paid content, everybody there can play it for as long as the buyer is in the room. So a bar whose trial has run out can still play the songs its guests have bought
  - Open: what happens when the buyer leaves or loses the connection in the middle of a song (finish the song?), and how a phone proves a purchase to the room, as the big screen is the host and there is no server of ours
- [ ] Special sounds in certain songs at their points of highest tension, for example a roar (plan, section 6)
- [ ] A gust along a slide that was played well, and a gust that blows the clouds away after a song with 85% in bloom (plan, section 6)
- [ ] Petal colours with one meaning each, while playing and in the flower after a song (plan, section 6)
- [ ] Show and explain the three picks (tsume). The pick flies off as a small prize after a great performance on "Every note", once for each song, never during a song (plan, section 4). The 3D model, the falls and the sounds are there (`tsume.js`, `loose.js`)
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

## 3. Final polish

**One look everywhere**
- [ ] One shared style file. The lab, player, 3D body and room pages still look like a different product than the game. The look to bring them to is written down in `docs/STYLE.md`

**Graphics**
- [ ] When an iPhone takes back its graphics memory during a song (tried in the simulator on 24 December 2026 by ending WebKit's graphics process), the sky, the petals and the string labels are gone and the koto can turn black, until the page is loaded again. No event tells the page. Notice it and paint the kept pictures and the koto again
- [ ] Better light and shadow on the wood, bridges and strings, and contact shadows under the bridges
- [ ] Scenery with more depth, and a scene per season
- [ ] Better petals, hit effects and end of song
- [ ] Simple picture without WebGPU that still looks good

**Other features**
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

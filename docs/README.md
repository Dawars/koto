# Koto simulator

Run `node docs/serve.mjs` from the project folder, open http://localhost:8123. Physics checks: `cd docs && npm test` (both bodies).

| File | What it does |
|---|---|
| `koto-model.js` | Every parameter with an evidence tag: published [P], borrowed [B], assumed [A], fitted [F] |
| `koto-engine.js` | 13 strings x 2 directions x 2 segments, string stiffness, pick noise, exact two-way bridge solution |
| `kernel/`, `modal-kernel.js` | Body resonances in WebAssembly SIMD (`node docs/kernel/build.mjs`, needs Apple clang) |
| `body-mesh.bin` | Precomputed 3-D body: 691 resonances, bridge motion at 62 positions per string, sound to two ears |
| `koto-processor.js`, `sound.js`, `app.js`, `lab.html`, `style.css` | Audio thread, shared sound path (koto, microphone tone, room, soft limit) and main page |
| `play.html/.js/.css`, `game-core.js`, `game-stage.js`, `tutorial.js` | The game for everyone: page and modes, rules and songs, picture, lesson |
| `texts.js` | Every word of the game in one list, ready for translation: about 300 entries with a key each (`menu.start`, `song.usagi.about`), `{name}` for what the game fills in, and endings `.touch` and `.mouse` where fingers and mouse need other words. `play.html` carries the English text and the key (`data-t`), the code asks with `t('key')`. A translation is a second list given to `language('hu', list)`; keys it leaves out stay English, and `fill(document)` puts it into the page. The word rules stand at the top of the file: one word for each thing (harmonic, scrape, tremolo, push, pull, scale, bridge, seal, in a row, wrong tap), explained where a player first meets it, with the Japanese name beside it. `test/words.test.mjs` checks that page, code and list agree, that no sentence is left in the code, and that no entry is unused. Not in the list yet: the details view, the test scenes, the concerts panel (its own two languages) and the other pages |
| `first.js` | The first minute of a new player: tap a string, slide across all, three blossoms that wait (七 七 八), the first phrase of Sakura (14 blossoms, once more and slower if half were missed), then one slipped bridge. At most eight words a step, and each step ends when it is done. "Skip" jumps to the bridge, which everybody tunes once |
| `skins.js` | "Your koto": woods, pictures for the right end, drawn in code. A player's own picture stays in their browser |
| `tuning.js` | Tuning before a song: slide the bridges until a row of blossoms stands still |
| `scales.js` | The six scales a player collects, with their texts and songs |
| `players.js` | Visits, songs played and "3 others are playing now", from the small counter in [`../counter`](../counter/README.md). Only on dawars.me, or on localhost with `?counter`; elsewhere nothing is sent and nothing shows |
| `concerts.json/.js/.css` | Koto concerts in Hungary: a panel in the game, opened from one line under a good result (50% or more, once per visit). Only for players in Hungary, guessed from the time zone in the browser; the guess is not sent or stored. On localhost the line always shows, `?concerts=no` hides it. Edit `concerts.json` by hand; its `contact` is where tips go |
| `ji.js`, `ji-shape.js`, `ji-draw.js` | Real bridge (ji): outline, weight, springs (`body_fem/ji.py`), smooth curve, flat drawing |
| `note-events.js` | What the hands do for one note, shared by the player and the game |
| `rub-lesson.js`, `rub-sound.js` | Scraping the strings (散らし爪): the advanced lesson, and the sound for the light version |
| `tremolo.js` | Fast repeated strokes and left-hand plucks, in the player and the game: uneven like a hand, another variant every time |
| `second-koto.js` | The other part of a duet in the player: a piece names its partner with `"with": "<piece id>"` and itself with `"part"`. Two kotos need about twice the computing power |
| `binary.js`, `tools/pack.mjs` | Pages load `NAME.bin.gz`. Run `node tools/pack.mjs` after a `.bin` file changed |
| `quick.js`, `light-sound.js`, `still-view.js` | The light version of the game, for browsers that cannot calculate the koto live: the check, stored notes, the koto as a still picture (WebGL) |
| `notes.mp3`, `notes-map.json`, `order.json` | Stored notes (`tools/make_notes.mjs`, needs ffmpeg); resonances in the order they are heard (`tools/order_modes.mjs`). Rerun both when the sound model changes |
| `fall.mp3` | Stored falling bridges and touches of a dropped pick for the light version (`tools/make_fall.mjs`, needs ffmpeg). Rerun when the sound model changes |
| `<script>` at the top of each page | Cloudflare and browsers keep scripts for 4 hours. Each page therefore adds its own time of publishing to the address of every module, style and data file, so old and new files never mix. A new module must be added to the list in all four pages (`light.test.mjs` says so). Files of the audio thread keep their plain address, so they can be up to 4 hours old |
| `share.jpg`, the `og:` tags in `index.html` and `play.html` | The preview card that chat apps show for a link: title, one sentence and a picture of 1200 × 630 (110 kB; WhatsApp wants less than 600, and larger ones reportedly vanish above 300). The picture is the game itself: Sakura while the koto plays it, on a window of 1200 × 630, sky, koto and blossoms put together and saved as JPEG. `test/share.test.mjs` checks tags, size and weight. Not seen in a real chat app yet |
| `settings.js` | The settings panel, from the menu or a pause: one hand, perfect-score demo, volume, sound delay, text size, graphics and sound quality, battery, motion |
| `alive.js` | Notices that a phone's browser killed the page while it was on screen; the next start is the light version, after a second time also without 3D. The menu says so and offers the full version again |
| `quality.js` | "Show graphics and sound details" in the settings, or `?debug=1`: high quality or optimized, why, pictures a second, how busy the sound is |
| `saver.js` | Notices that the device saves battery: 30 pictures a second with little work (Low Power Mode in Safari), or a battery below 20% where the browser tells. The game then draws 30 pictures a second, 1.5 instead of 2 dots per point, keeps the menu still and, on phones, calculates 180 instead of 284 resonances. The switch in the settings overrules it; on GrapheneOS it is the only way |
| `pace.js` | Fewer pixels while the graphics chip is too slow, all of them again later |
| `tools/publish_copy.py` | Copy for hosts without binary files |
| `body-inside.js` | Looking inside in the live 3D view: koto cut open, bricks, air, single resonances |
| `body-view.js`, `body-worker.js`, `body-motion.bin` | Live 3D view on both playing pages: wood, bridges and strings in slow motion (WebGPU). Shapes: `body_fem/export_motion.py` (17 MB, all 691 resonances; the game uses `body-glow`, the 117 strongest and only the sides that are seen, 0.36 MB packed) |
| `player.html/.js`, `score.js`, `transcribe.js`, `transcribe-worker.js`, `koto-partials.js` | Plays pieces and shows plucks, pushes, pulls and harmonics. Opens recordings (note detector), MIDI, MusicXML, typed tablature. Own pieces stay in the browser (IndexedDB) |
| `pieces/` | Built in: Sakura (folk tune, own arrangement, `tools/make_sakura.mjs`), Rokudan (17th century, from three recordings, `tools/agree.mjs`), Maritsuki (Michio Miyagi, died 1956: free in Japan since 2007, elsewhere 70 years after death from 2027; first page only) |
| `kotos.json`, `kotos.js` | Fitted kotos, one per video. Rebuild: `calibration/export_kotos.py`, then `docs/tools/even_loudness.mjs` |
| `room.html/.js`, `room-sound.js` | Tatami room read from a video picture, echoes by mirror images |

## Two bodies
1. **3D koto** (`body_fem/`): solid orthotropic paulownia, shell + back + braces + end wood, air cavity, two soundholes, coupled; sound by boundary elements over a floor.
   - `koto_fem.py` solver and dimensions, `radiate.py` CPU sound solver, `radiate_mps.py` Metal version, `export.py` full run (~2.5 min), `pack.py` writes `body-mesh.bin`.
   - Checked: solid bar ~0.1%, air box 0.05%, pulsating and shaking sphere within 0.6%, two koto meshes agree to 0.1-4% (one faint mode 7%), Metal = CPU to 1.2e-4.
   - Metal vs 8 CPU processes: 10.3 s vs 17.8 s for 99 modes. Live audio stays on the CPU: no GPU access from the audio thread.
   - Set by hand to meet 85 Hz (air) and ~100 Hz (wood): soundhole position, brace opening (50%), extra hole length, share of fittings' weight at the ends (20%). Result 82 and 100 Hz.
   - NOT reproduced: the published 132 Hz mode has no partner (next ones are 169, 196, 214, 238 Hz). Frequencies in the hundreds of Hz are plausible, not verified.
   - Not set by hand, and plausible: admittance 5-8e-4 m/s/N (plate theory 6e-4), loudness about 75 dB at 1.5 m before fitting (published 65-80 dB(A)).
2. **Simple guess**: 8 published frequencies with guessed shapes + 56 invented.

## Calibration (2026-12-19), `calibration/`
Recording: youtube.com/shorts/hLRsKmGXdaA, kept only in `reference/`, do not redistribute. One koto, one player, phone-style stereo sound, unknown microphone.
- `string_loss.py`: 29 clean partials, loss factor ~0.0010-0.0016 at 700-9000 Hz. Gives steady loss 0.0006 + bending tan delta 0.0095 on top of air.
- Stiffness: partial 16 of string 1 is +24 cents; E = 10 GPa predicts about the same. Not fitted.
- `fit.py` (pluck, body mobility, joint loss, room): mismatch over 14 bands x 13 moments x 26 notes. First version 10.1 dB, simple body 6.75, 3D body 6.54.
  The real koto's two plucks of the same string differ by 7.2 dB on a similar measure, so this clip cannot rank models much more finely. The 0.2 dB lead of the 3D body is not evidence that it is better; the fit was also done on the 3D body.
- Settings trade off against each other; mobility 1.48 hints that the real shell is thinner or softer than modelled.

## Second calibration: several recordings
- Fitted to four recordings, tested on three held out: 10.29 -> 9.52 dB fitted, 9.99 -> 9.36 held out (one of the three got worse in decay and partials). Added: bridge mass on a damped spring.
- Real koto against real koto on the same measure: 10.57; simulator against real: 9.62. The simulator is an average, so this does not mean it is better than a real one.
- Remaining faults: too much bass on low strings (about 11 dB at 110-220 Hz), high shimmer after 0.2 s dies too fast.
- One koto per video: gains of only 0.1-0.8 dB over the average. Fewer than 12 clean notes = marked "rough". Their true loudness is unknown, so it is evened out.

## Third calibration: the real bridge
- The made-up bridge (free weight, two free resonances) is replaced by the traced shape: plastic 25 g or ivory about 30 g, two feet on springy wood (`body_fem/ji.py`). Only the springiness under the feet and the damping are fitted.
- Four fitted recordings: 10.18 before the refit, 9.56 after (9.52 with the made-up bridge). Three held out: 9.89 -> 9.43. So the real shape fits as well as the free one, not better.
- The fitted foot springiness (1.05e7 N/m) is above the range computed from the wood (2.4-5e6). The fit probably uses it to make up for something else.
- Simplification: one weight on one spring per direction. Up and down within 0.6 dB of the full shape to 2 kHz, 4.8 dB off at 5 kHz; sideways 10-15 dB off around 2-4 kHz.
- Single-koto refits changed by at most 0.2 in either direction.

## Tremolo and left-hand plucks
Measured on seven recordings: six solo versions of Sakura and the koto version of "Sadness and Sorrow" from Naruto. Counted are 22 runs with about 900 strokes by five players; 18 runs (all of one recording) were left out because single strokes could not be followed. Check: on made-up strokes the finder reads the unevenness within about 2%. Where there is no tremolo it still reads 10-11%, so only runs with a clear pulse count (strength 0.40 or more; silence and slow picking give at most 0.23).

| Tremolo | Recordings (middle of each player) | Before | Now | How sure |
|---|---|---|---|---|
| Time between strokes | 80-85 ms in four players, single runs 68-99 ms | 85 ms, always | 85 ms on average (the notes decide) | good; the fifth reads 131 ms, perhaps every second stroke was missed |
| Change of pace within a run | 24% (9-69%) | 2% | 24% (6-32%) | fair |
| Unevenness from stroke to stroke | 6, 7, 9, 10, 12% | 0 | 5-10%, another value in every run | fair: clear, even runs are easier to find and 10% is also what nothing gives |
| Every second stroke stands out by (2.5-9 kHz) | 1 dB (0-8 dB) | 1 dB | 1 dB (0.4-3 dB) | fair |
| Swell or fading over a run | 14 dB (2-29 dB) | 3 dB | 15 dB (11-22 dB) | good, but other notes are in it |
| Loudest moment | anywhere from the first to the last stroke | near the start | anywhere | good |
| Slow change of colour within a run (2.5-9 kHz against 0.2-2 kHz) | 8 dB (3-13 dB) | 2 dB | 7 dB (4-16 dB) | good, but other notes are in it |
| Pick lies on the string | about 20-30 ms | 4 ms | 17-29 ms | fair, read from the noise |
| Overtones 2-3 move within a stroke by | 1-6 dB | 8 dB | 4 dB | good |
| Noise between overtones 7-10 at the touch, against the tone | -22 to -47 dB | -44 dB | -29 dB | poor: room, microphone and distance are in it |
| Pattern of one stroke, 8 bands x 21 moments: distance from the middle player | 1.5-13 dB | 12.3 dB | 4.0 dB | fair |
| Loudness against picked passages | -5, -1, +3 dB (three players) | +4 | -3 to +2 | poor |

- Tremolo is a matter of taste, and the recordings differ from run to run more than from player to player. So nothing is set to the average: every long tone gets its own manner (how far it swells and where it is loudest, pace, unevenness, how much every second stroke stands out, softness, and how the hand wanders along the string). Neighbours always differ clearly, and tones longer than about 5 s change on the way. The same seed always gives the same tremolo; the player and the game draw a new seed every time something is played. Where the hand plucks was not measured directly; its wandering is set so that the colour changes as much as in the recordings.
- Back strokes have 4-6 dB more pick noise than strokes towards the player (20 marked notes, three recordings of one arrangement, +-1 dB); their overtones are the same within about 3 dB.
- Left hand on a tremolo (yuri): one player pushes the string 4-6 times a second by 80-100 cents, after 0.4-1.2 s of rest, in two of three recordings. The other four keep the tone still (within about 10-30 cents). So this too is a matter of taste: in about 3 of 5 tones the hand sways, each time by another amount (35-100 cents), in the others it rests. `shape(piece, { shake: false })` leaves it out. It is only used on tremolos marked in the notes, longer than 1.5 s, with nothing else to play.
- Left-hand plucks against picked notes of the same pitch (37-51 notes per recording, +-2-3 dB): first overtone +5 dB, second to eighth -4 to -9 dB, hiss -8 to -13 dB, loudness of the passage about the same, no clear difference in decay. A soft finger 3.5-6 cm from the end of the string gives +5, 0 to -11 and -11 dB.
- Runs without marks (at least 4 strokes less than 0.16 s apart) get the same touch. Where a piece has its own timing and force, as Rokudan does, those stay. Single plucks, the game and the built-in Sakura are unchanged, sample for sample.
- Not measured: tremolo on the lowest strings, tremolo on two strings at once, the angle of the back stroke.

## A bridge that falls over
Only calculated: no recording and no written description of the sound was found (searched in English and Japanese, 19 December 2026). Messages: `{ type: 'fall', s, vel }` (vel 0-1: how hard it is knocked, changes little) and `{ type: 'stand', s, L }` (back under the string, at L if given). Both can wait in a list with a time `t`.

- What happens: the string pushes the bridge over in about 18 ms, its top knocks on the board and rattles under the string for a moment, the string snaps 3-4 cm down, slaps, and then rings from end to end until the bridge stands again. Plucking and pushing work on the free string too. The other strings ring along.
- From the published tension (147 N) and the bridge's real shape: it carries 11-17 N on the long strings, up to 32 N on the shortest (rough first guess: 13-22 N). Without it the string is 5-17% less stretched, so it sounds at 103-111 Hz instead of 113 Hz (depends on the assumed stiffness of the string).
- Most of the sound is the knock on the board. As calculated, the fall is 13-20 dB(A) louder than a strong pluck. It is turned down by 10 dB, which leaves 3-9 dB(A): clearly louder, less than twice as loud, and 9-14 dB more energy, most of it low. The limiter in the audio thread rounds off the first 3-9 ms.
- Assumed, not measured: how long the bridge presses on the wood when it knocks (1.5 ms; 0.3 ms gives a hard clack, 2 ms a dull boom, so this decides the character), how it bounces, how high the string runs above the board (16 mm) and how far it can swing before it slaps (3 mm). If the string came to rest on the fallen bridge, it would buzz and stop sooner.
- Left out: the bridge's own ring, hitting a neighbour string, falling sideways, and the sound of putting it back.
- Light version: three stored falls (strings 2, 7 and 12), the nearest one is played. The free string is a stored note played slower.
- Without a fall the koto sounds the same as before, sample for sample.

## A dropped pick, and the bare thumb
Only calculated; sizes and weights are guesses. Message: `{ type: 'hit', s, speed, t }`, one for each touch of a fall: string 0-12 or 13 for the wood, speed in m/s.

- On a string: a small weight (1.5 g, because a pick of 3 g mostly lands on an edge) on a stiff spring. It stays for 2-3 ms, until the waves coming back from the near end throw it off. At 1 m/s the string gets a soft note, about 4 dB below a normal pluck; at 0.1 m/s 29 dB below.
- On the wood: one push of 0.5 ms, about 6 dB below a pluck at 1 m/s.
- Slow touches are made a little louder than calculated (speed to the power of 0.75), or they would hardly be heard.
- Left out: the pick's own click, the leather ring, and a pick that comes to rest on a string and mutes it.
- Bare thumb: `{ type: 'pluck', s, vel, opt: THUMB }` (`tremolo.js`). It is the soft finger measured for left-hand plucks, but 2.5 cm from the end of the string; that place is a guess. 4-7 dB softer than the pick, overtones 3 to 10 mostly 5-15 dB weaker. The light version filters the stored note instead, within about 4 dB of that.

## Test scenes and the 3D pick
"Test scenes" in the game's menu shows each thing by itself: a bridge that falls over, a pick that falls off, the three picks up close, and 15 techniques of the right and the left hand. Each scene plays itself once, then it is your turn; "Play all" shows everything in about two minutes. The button is there on your own computer (localhost) and with `?scenes` in the address; `?scenes=bridge` starts with that scene (`bridge tsume model pluck slide two rake back tremolo scrape thumb harmonic push before dip pull sway lefty`). It works with the mouse, keys 1 to ⌫ and fingers, on phones and in the light version.
- **Bridge** (`scenes.js`): below 0.45 m/s it glides, above that it wobbles, above 0.95 m/s it falls the way it was pushed; one that rams its neighbours faster than 0.4 m/s knocks them down, and so does one that lands on them, like dominoes. These limits are chosen by feel, not measured. Tap a fallen bridge to stand it up. The tuning in the game itself is unchanged.
- **Pick** (`tsume.js`): ivory plate and leather ring for thumb, index and middle finger, square (Ikuta) or pointed (Yamada). Shops give no exact sizes, so the measures (thumb 22 × 36 × 2.2 mm, the pointed one 6 mm longer) are guesses that fit the whole lengths shops give. Every fall is calculated (about 20 ms) with the strings, the wood and friction, and gives the sounds of each touch.
- **Drawing** (`loose.js`): a small WebGL layer over the koto for what moves, with shadows, hidden behind the strings and the wood where it should be. `loose` in `body-view.js` says which bridges are missing from the still koto and which strings hang down.

## Game
- All 13 strings in every level. Easy: tune only, slower, the neighbouring string counts. Normal: up to two notes. Every note: 10% faster. Touch accepts a neighbouring string, because strings are about 4 mm apart on a phone.
- Play first, tune second: whoever has no scale yet, has played no song and has not pressed "All songs" sees only the koto, one button "Play" and that link. Starting a song in Hirajōshi without having that scale runs the first minute (`first.js`) in place of the card and the full tuning: after the first phrase one bridge has slipped (string 七, with the help of Easy), then the seal is theirs and a button starts the whole song. A tap beside a blossom gets a hint there: a little later or earlier, one string closer or farther. Every other scale keeps its card and its full tuning. Kept in `game-first` (`menu` after "All songs", `done` after the bridge).
- The goal is said early: the start screen, the first seconds of a player's first three songs ("Make your branch bloom!", counted in `game-played`), the lesson and the result ("You caught 30 of 41 blossoms"). "In bloom" stands beside the points as a percentage, because a phone shows little of the branch. The first bud of a song glows for a second; with less motion it gets a light edge instead.
- A run you can see (`wind` in `game-stage.js`, `windFor` and `stepsOf` in `game-core.js`): from 10 in a row the rings get a gold edge and a few pale petals drift across under the blossoms; from 20 there are more, a bit faster, and the blossoms get a gold centre; from 30 it is a storm of 26 petals and the light turns golden. When the run ends the petals sink and fade within about a second: no red, nothing shakes. With less motion nothing drifts; to save battery and in the light version half as many. Ten small petals under the number of the run show how far the next step is. The numbers stand on pale plates, so they can be read over the branch. On a phone, where the koto hides the branch, a twig with ten buds blooms in the "in bloom" plate (not below 350 points of height: there is no room).
- Wrong taps count (`strays` in `game-core.js`): a tap that catches nothing is free once for every ten blossoms of the song, each further one counts like a missed blossom: in bloom = caught / (blossoms + wrong taps beyond the free ones). Tapping every string ten times a second gives at most 3% in bloom (before: 100%). The game then writes "Wrong tap" at the string, and the result lists them. Points are unchanged, and on Easy a wrong tap still does not end a run.
- Songs: Sakura (own arrangement), Usagi, Kagome Kagome, Edo Lullaby, Toryanse, Zui Zui Zukkorobashi, Furusato (Okano, 1914), Hotaru no Hikari, Mushi no Koe (school songbook, 1910), Tetsudō Shōka (Ōno, 1900), Sōran Bushi, Kōjō no Tsuki (Taki, 1901), Ode to Joy. Melodies after the notations in Japanese Wikipedia, bass lines and added notes our own. Kōjō no Tsuki uses Taki's melody of 1901 with the raised fourth (Yamada Kōsaku's later version leaves it out) and our own intro, interlude, running notes and ending; modern koto arrangements of it are protected, so none was used. Composers died before 1956 or are unknown.
- Tuning: 3, 4 or 6 bridges of the song start 60-150 cents wrong. The blossoms work like a strobe tuner; in tune means within 10, 7 or 5 cents. The bridge then snaps to the exact place. It is skipped when the koto is already in that tuning, and can be turned off.
- Tuning helps less as the player goes on (`helpAt` in `tuning.js`, by the number of scales found): the first scale has the drifting blossoms, an arrow, the bar from too low to too high, gold when right, and the game says when the string is in tune. The second has only the blossoms, and the player presses "That's it" (Enter). From the third on there is nothing but the koto: a string that is right sounds together with the one to tune, an octave away where the scale has one (10 to 13 strings of 13; then the wobble stops, otherwise it only gets slow), and the blossoms show how close it was after "That's it". Without the tuner a string counts within 20, 15 or 10 cents, then snaps to the exact place. A wrong "That's it" says too low or too high; the second one gives this string the help of the stage before. A bumped bridge then only flashes. Coming back to a scale takes two strings. A scale tuned by ear with no help gets a gold rim on its seal (`game-ear`). "Tune with blossoms" in the settings keeps the full tuner, for playing without sound. Only calculated: nobody has listened to the wobble yet.
- New scales: the first song in a scale opens a card about it, and its tuning cannot be skipped. Finished scales are kept in the browser (`game-scales`). Hirajōshi and Nogijōshi are standard tunings. The others were set for these songs, and their names describe the notes, they are not traditional names of tunings. Background: NDL, japanese-music.com, Koizumi in MTO 30.4. No source was found for how Nogijōshi got its name, so the card says nothing about it.
- Bridges collide while tuning. One is 17 mm deep with feet 49 mm apart, strings are 17.5 mm apart, so it meets the bridges up to two strings away (where two correct places are closer than 17 mm, the limit is 90% of that gap). A pushed bridge slides along, goes out of tune and has to be tuned again. Simplified to boxes: real feet can interlock a little.
- Long press = long note. A note longer than a quarter (on Easy from a half note on) has a pink tail: hold it until the tail ends (50 extra points). Letting go early stops the string, as a hand would (`still` in `koto-engine.js`: that string falls by 8-35 dB in 0.12 s, the others ring on); a short tap never does. There is one tail at a time, only on the tune, at least 0.6 s long and with at most two low notes meanwhile. A mouse may leave early for the next blossom. A real koto player lets go at once and counts.
- Push (押): about every six seconds where the tune climbs by one or two half tones, the second note is not plucked but pushed from the first. The koto does that by itself (golden blossoms). With "Play with one hand" there are no long notes; instead a long press pushes: a golden tail shows how long to hold, and in free play holding a string for 0.3 s raises it a whole tone.
- A line along the top edge shows how much of the song is over, and the number beside the points the time left (`timeLeft` in `game-core.js`), also while the koto plays by itself. Lessons and free play have neither.
- Free play, three places on each string: plucked on the right, a harmonic on the white ring in its middle (or hold H and press its key), and left of the rings the left hand. Holding there pushes the string plucked last up a whole tone (space or ↑), swiping right pulls it a half tone down (↓). A string plucked meanwhile is already pushed (押し手). Left of its own bridge, a string that still sounds is the one that is bent. As in songs, the rings are squeezed together where the picture does not reach the real middles.
- Harmonics: a touch in the middle of the string, sounding an octave higher. White blossoms that do not glide: each opens in the middle of its string 1.9 s ahead and a ring closes on it. One press there (or the string's key), and the koto plucks by itself; a press more than 32 px (40 on touch screens) beside it does not count. Where the picture does not reach the real middles, all of them are squeezed together evenly between the nearest one and the left edge. The player gets them from Normal on, at least 1.5 s from any long press; on Easy the koto plays them. Before the first song with them come four waiting blossoms. To compare on a phone: `play.html?bells=both` asks for both thumbs, the left one on the blossom and the right one on the ring.
- Songs made for a technique: Mushi no Koe (harmonics), Tetsudō Shōka (scraping), Sōran Bushi (scraping and tremolo), Kōjō no Tsuki (both). Our own songs ask for no push on strings 11 to 13, which are very hard to push on a real koto.
- Tremolo: a zigzag with the right hand on a green blossom, along the string or across it, at least two turns a second (on a keyboard ← and → by turns). The koto plays the strokes and draws another variant every time. It sounds as long as the hand moves; 60% of its length gives 50 extra points. Three in Sōran Bushi, on the shouts, our own addition; on Easy the koto plays them.
- Free play tells the movements apart: one way to the left along a string scrapes, turning back within 0.6 s starts a tremolo. Across the strings, two quick turns that each cover at most 2.2 strings are a tremolo on the string in the middle; anything wider is a slide, also when it goes up and down. Moving more than 2.2 strings away ends the tremolo.
- Scraping = chirashizume (散らし爪, "shu!"): the side of a pick flicks along the string, about 0.09 s, then the string rings on. It is always that short, also in slow songs. In the game it is one swipe to the left per blossom, violet with a short tail (50 extra points); length and speed are free, the koto plays the sound. On a keyboard ← alone is enough. In free play the finger makes the sound itself, with its speed along the string, times 1.6 because a thumb on a screen is slower than a hand at a koto. The slower kind, surizume (すり爪, "zuu"), can be made there too, but no song asks for it. Own lesson in the menu. In Tetsudō Shōka and Sōran Bushi the player does it from Normal on; in Tōryanse and Kōjō no Tsuki only on "Every note". Otherwise the koto does it. All of it is our own addition to the tunes.
- Why it sounds like that (`rub` in `koto-engine.js`): the string is a rope of four strands with a ridge every 1.2 string widths, about 1.2 mm (measured in [this close-up](https://ameblo.jp/kotoyuinokai/entry-12690334216.html), assuming a 1 mm string). The pick clicks over every ridge, so the whoosh has a pitch: speed / 1.2 mm, 830 Hz at 1 m/s. In a filmed slow rub the pitch rises and falls with the hand's speed. Faster is also louder. The sound ends when the hand stops, and meanwhile the pick holds the string still, so the bass is missing until it leaves.
- What it was fitted to: four flicks and four slow rubs in two teaching videos of 教育芸術社, compared with plucks in the same video. Flicks have the brightness of plucks but 12 dB less at 250 to 500 Hz. Ours is within 1 dB at 500 Hz, 4 dB weaker at 1 kHz, but 8 to 12 dB too strong from 4 kHz up and at 250 Hz. Loudness is a choice: about 6 dB below a pluck (the teacher's are as loud as plucks, those in a concert 16 dB softer). One player, one koto; the hand's speed is estimated from the pitch.
- Touch screens: the game lies sideways. The first try on a Pixel 8a with GrapheneOS stuttered without sound; the fix below is not confirmed on a real phone yet.
- Download: about 2.2 MB for the game (0.5 MB in the light version), 13.6 MB for the lab or the piece player (full vibration data).

## The game on phones
- While playing, the koto is seen almost from above and fills the phone's height, so the strings are 24 to 30 points apart on a 375-point screen (before: 15 to 24). Buttons and points stand at the right end, beyond the plucking place. Larger screens keep the old view.
- The koto stands still, so it is drawn once and kept. Each picture adds only the glow, the strings and the blossoms; nothing is drawn while nothing changes. At most 60 pictures a second on touch screens. The picture equals the old one (under 0.2% of the pixels differ clearly).
- Phones calculate the 284 resonances heard most (98% of the heard energy, loudness 0.4 dB off) instead of 691. The audio thread measures its own load, drops more when needed and at last changes to the stored notes.
- Light version: chosen by itself when the browser has no WebAssembly (SIMD), no audio thread, or runs JavaScript without its compiler (more than 20 ns per simple step). GrapheneOS's Vanadium switches the compiler off unless the user allows it for a site, and the iPhone's Lockdown Mode also blocks sound and 3D. `?light=1` and `?light=0` force the choice. The details view (menu, or `?debug=1`) says which way is in use and why.
- Light sound: 14 stored notes, the nearest one played a little faster or slower. Within about 2.3 dB per third-octave of the live koto. Missing: strings ringing along with each other, and the tone changing with the strength of the pluck. The glow on the wood is simplified too.
- `still-view.js` repeats the wood and light of `body-view.js` in another shader language: change both together.

## Note detector
- Simulated music: 93-100% of notes found, 97-100% of the written ones real. Real Sakura recording against a printed score (section B only): 83% of written notes heard, 88% of detected ones in the score. Weak at doubled low octaves, at recordings with talking, and at guessing the tuning there (the page lets you set it).
- Copyrighted pieces from the linked videos are not included as note data; the player can open the user's own files instead. On localhost it also lists `pieces/private/`, which must stay out of git.

## Live 3D view
- The audio thread records 21 ms bursts of the real speed of all 691 resonances, 23 times a second, plus the waves stored on each string. A worker splits them by the frequency actually present (not the resonance's own: a 4600 Hz resonance is also pushed along at 800 Hz). Cost about 1-2% of real time, nothing while folded.
- Wood moves 10-100 nm (low) to below 1 nm (high) for one pluck, strings about 0.2 mm. Five ranges, each with its own enlargement and slow-down (shown on the page). Timing between resonances driven by the same overtone is kept. "True proportions" uses one enlargement for all.
- Strings: sum of the two stored travelling waves; both can be shown. After a pluck the shape is copied exactly, then runs on in slow motion while its size follows the sound.
- The view tips only around the koto's long axis. The grain is computed: growth rings of a log whose centre lies below the koto, cut by the real surface.
- Not shown: above 5 kHz, air movement, the inside. Frequency steps are 47 Hz, so neighbouring ranges blur slightly, most in the lowest one.
- Checks (`test/view.test.mjs`): movement 1.06 x the engine's, peaks on string overtones, string swing 0.17 mm against 0.26 mm for an ideal sharp pluck, harmonics lose overtones 1 and 3. `export_motion.py` matches signs with `modes.npz` (331 of 691 needed flipping; match 0.994 or better).

## Room (`room/`)
- `background.py`, `camera.py`: camera, corner and koto from one fixed picture of qSYQPFxqDBw (wall lines 0.4 px, bridges 3.9 px). Scale from known string lengths and an assumed string height of 0.27 m +- 0.04, so distances are good to about 5-10%.
- `ism.py` echoes, `validate.py` and `position.py` checks against 14 notes: no room 8.4 dB, 6 mats and larger about 7.9, 4.5 mats no clear gain. Koto and camera moved to the middle: 0.39 dB worse (0.12-0.66).
- Room size NOT determined: 6-12 mats are equal within the 0.1-0.7 dB change from merely swapping echo signs. 2.7 x 3.6 m is a guess. Surface softness is textbook, with a factor 1.5 chosen so echoes are not slower than heard.
- `echo.py` (steepest falls) is mostly limited by the strings, so it only gives an upper limit for the echo time.

## Known gaps
- Loss filter is up to ~35% too weak at middle partials. No string slap, no nonlinear pitch glide on hard plucks.
- iPhone and iPad: the game doesn't use the browser's full screen, because Safari takes quick taps there for typing and warns. The first press of a start button shows how to open the game from the Home Screen, which has no bars (`#toHome` in play.html).
- Press changes wave speed only, not impedance. Safari's engine (on a Mac) runs the game; not tested on a real iPhone or in Firefox.

Next: ear test; step 4 of the report (live wood) could re-run `body_fem` with other wood and thickness, about 2.5 min per body.

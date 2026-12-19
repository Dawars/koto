# To do

The order follows `reports/Koto game design.md`, which has the reasons and details. Finished items move out of this list.

## 1. Repairs first
- [ ] Wrong taps must count. Tapping every string all the time gives a branch in full bloom today.
- [ ] Sound on iPhones with the ring switch set to silent (`navigator.audioSession`), then try it on a real phone
- [ ] Title, text and picture for shared links (preview cards in chat apps)

## 2. Game
- [ ] Say the goal, "make your branch bloom": start screen, first seconds of a song, lesson, result page. On a phone show the bloom next to the points (texts in the plan, section 3)
- [ ] First minute: play at once, tune one string after the first phrase
- [ ] Clear up the words, so that people who know neither music nor games understand them. Do it together with the separate text list:
  - One word for each thing, the same everywhere. Today "bells" and "harmonics" are the same thing
  - Music and koto words: harmonics or bells, scrape (すり爪), tremolo, push (押), scale, tuning, bridge. Explain each in a few words the first time, and keep the Japanese name next to it
  - Game words: "in a row, points ×3", "in bloom", "Perfect" and "Good", "Every note", seals, rings
  - Example: "The koto does the bells" becomes "The koto plays the high bell notes (harmonics) for you. From Normal on, you play them"
  - Test: somebody who plays no music and no games reads the screens and says what each word means
- [ ] All texts in one separate list, ready for translation
- [ ] Harder tuning: from the second scale on only the drifting blossoms, and the player says when it is right
- [ ] Test with five friends on their own phones
- [ ] "Can you beat me?" link with the whole performance, the friend's ghost, and a link back
- [ ] Record your own song in free play and send it inside the link: listen, play it as a level, answer (plan, section 7)
- [ ] "Sakura, storm": one very hard song to show off and film, after the challenge links. First test on a phone whether about 8 blossoms a second can be played (plan, section 7)
- [ ] Scenes for single songs, cherry blossoms stay the default: moon night with lanterns first, then castle, fireflies, boats, train, shrine gate, snow. Show the scene full screen for two or three seconds before the song and again behind the result (plan, section 6)
- [ ] Glow on the koto body: keep "embers" or switch back to the old colours? On trial since 19 December 2026 (plan, section 6)
- [ ] Progression: collect techniques like scales (seal, card, ten-second exercise), one page with all 19 seals, and a suggested order of songs
- [ ] Five petals to earn per song
- [ ] Tuning asks for a new skill with each scale: change four bridges, find the wrong string, tune from string to string, few plucks. Gold rim on the seal when done by ear (plan, section 5)
- [ ] Tuning by ear from the third scale on: two strings together, no blossoms until the player says "That's it"
- [ ] Long notes: a tail shows the length. A quarter note is a tap, longer notes are held, letting go early stops the string
- [ ] Left hand: the left half of the phone screen (space bar on a PC) pushes, swiping right there pulls. While a harmonic mark shows, only the lower left corner pushes. The right-hand long press no longer pushes, except in a setting for one hand
- [ ] Slides across many strings inside songs, in Sakura first (our own additions), and two strings together
- [ ] Dual play: a second koto plays the other part, from stored notes. Opens per song at 85% in bloom on Normal. First Hotaru no Hikari as an echo, then Sakura with swapped parts, then a friend's part by link
- [ ] More techniques, one at a time: pushing before the pluck, exact depth, and last vibrato as a zigzag of the left hand
- [ ] Test on a phone: harmonics with one press, or with both hands (left touches the middle, right taps the ring): `play.html?bells=both`
- [ ] Listen to the four new songs, the scrape and the drawn tremolos, and test the swipe and the zigzag on a phone
- [x] Listen to the falling bridge and the dropped pick: liked. Still to do: merge them from `claude/tremolo-sound-2e86a0`, with the 3D pick and the test scenes (README, "Test scenes and the 3D pick")
- [ ] Sound of a loose pick: a little rattle on every pluck
- [ ] Mishaps in the game: a bridge falls when it is rammed or pushed far too hard, and the player stands it up again (plan, section 4)
- [ ] Show and explain the three picks (tsume), then let one fall off after wild playing: the 3D model, the falls and the sounds are there (`tsume.js`, `loose.js`); the game itself does not use them yet (plan, section 4)
- [ ] MIDI keyboard support: play the strings on an electronic keyboard, by note or on 13 white keys in a row, with the bend wheel for push and pull. Not possible on iPhones (plan, end of section 4)
- [ ] Daily phrase, the same for everybody
- [ ] Seasons, class page, short video of a performance

## 3. Final polish

**One look everywhere**
- [ ] Write down the visual language: colours, type, spacing, corners, buttons, icons, motion, wording
- [ ] One shared style file. The lab, player, 3D body and room pages still look like a different product than the game
- [ ] Favicon and home screen icon, from the red seal or a blossom on strings
- [ ] Menu: one clear main button, the rest quieter

**Graphics**
- [ ] Merge the phone work (sharper picture, steadier speed) from its own branch
- [ ] Better light and shadow on the wood, bridges and strings, and contact shadows under the bridges
- [ ] Scenery with more depth, and a scene per season
- [ ] Better petals, hit effects and end of song
- [ ] Runs you can see: petals and light grow at ×2, ×3 and ×4, and calm down gently when the run ends
- [ ] Phone: show the blooming branch while playing. The koto covers it today
- [ ] Computer: the text "in a row, points ×3" lies on top of the branch
- [ ] Simple picture without WebGPU that still looks good

**Other features**
- [ ] Full screen, and a hint to turn the phone
- [ ] Settings: a left-handed layout
- [ ] Languages: Hungarian first, then Japanese, checked by a fluent speaker before version 1.0

## 4. Ready to ship
- [ ] Try it on real phones and in Safari, Firefox, Chrome and Edge
- [ ] Keyboard only, screen reader, colour contrast, colour-blind check
- [ ] Faster first load: show the menu before the 3D data, load the rest later, measure on a slow connection
- [ ] Works offline after the first visit, and can be installed (manifest, service worker with a clear way to update)
- [ ] Friendly messages when sound, 3D or loading fails, and a 404 page
- [ ] New versions must not mix with old files in the browser's cache
- [ ] Saved scores and scales survive updates (version number in the saved data)
- [ ] Tests run on every push, and one that clicks through the real page
- [ ] Choose a licence. Without one nobody may reuse the code. List credits and sources
- [ ] About page: what is simulated, what is simplified, and that nothing is tracked
- [ ] A koto teacher checks the techniques, names and texts
- [ ] Rights check of every song and text
- [ ] Version 1.0: changelog, screenshots, short trailer, release before cherry blossom season (early March)

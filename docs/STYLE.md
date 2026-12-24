# Visual language of the koto game

How the game looks and speaks, written down from `play.css`, `game-stage.js`, `looks.js` and `texts.js` as they are on 20 December 2026. New screens follow this page; where the code and this page disagree, one of them has to change.

It covers the game (`play.html`), "About this game" and the 404 page. The koto lab, the piece player and the room page still use `style.css`, which is an older look.

## Colours

| Name | Value | Used for |
|---|---|---|
| Ink | `#1d1b3a` | Text, outlines of buttons, a chosen level, the dark band below the game |
| Soft | `#4b4468` | Smaller or less important text |
| Pale | `#fdebe6` | Menus, boxes, plates behind numbers (93% solid over the picture) |
| Sky | `#f6cdd2` | The page behind everything |
| Red | `#bf2f2a` | The one main button of a screen, scale seals, the line of progress, "New scale found!" |
| White | `#ffffff` | A chosen song, text on red and on ink |
| Blue | `#2c5a86` | Technique seals, the harmonic, the petal for a technique |
| Gold | `#ffd45e`, `#e0a92e` | The left hand, "in tune", the rim and the petal of a scale tuned by ear |
| Pale light | `#fffbe8` | A long run: edges of the rings, centres of the blossoms, what flies off a catch |

- Text on its ground keeps a contrast of 4.5 or more (`test/access.test.mjs` measures 17 pairs).
- **Techniques have one colour each, in every scene:** plain note pink (red crest at night), pushed by the left hand gold, pulled by it blue (blossom, tail and hand), harmonic white with a blue heart, scrape violet, tremolo green. Each also has its own shape of tail, so colour is never the only sign.
- The glow on the wood is colourful, from low to high tones: red, orange, pink, violet, pale yellow. Pink and violet belong to the cherry blossoms. (Decided on 24 December 2026, after a trial of five days with "embers", dark red to pale yellow.)
- A scene brings its own sky, but never changes the colours of menus, plates or techniques.

## Type

- One family: `ui-rounded`, then "Hiragino Maru Gothic ProN", "Arial Rounded MT Bold", "Nunito", `system-ui`. No font is loaded from anywhere.
- 17 points with a line height of 1.5. "Larger text" in the settings makes it 20.
- Headings are large and tight: `h1` 2 to 2.9 rem, `h2` 1.5 to 2 rem, both balanced over their lines. Small text is 0.9 rem, never below 0.8 rem.
- Numbers that change (points, time) use figures of equal width.
- Seals use a serif for Japanese ("Hiragino Mincho ProN" and others), bold, so they look stamped.

## Space and corners

- Gaps come from a short list: 2, 6, 8, 10, 14, 16 and 26 points. A box has 26 points of padding, 14 to 18 on a short screen.
- Anything to press is at least 44 points high; buttons are 46, the main button of the first screen 56.
- Corners: boxes 22, buttons fully round (23), plates and chosen rows 14, seals 12, technique seals round.
- On a phone the game lies sideways. Buttons and numbers stand in one column at the right end, beyond the plucking place, and nothing covers the rings.

## Buttons

- **One red button on a screen**: what most people should do next. Everything else has an ink outline on a clear ground.
- **Order:** the red button first, then the other ways on, and the way back last and quietest (underlined). On a page that is opened to change something, "Done" is the red one, at the top right.
- **The start screen** has one card, the chosen song with its level and "Start", and below it eight equal tiles without an outline for everything else. What few people need is behind "More options". On a phone held sideways this fits without scrolling, and the songs are a page of their own ("All songs").
- **One of a few** (levels, together or duel, the view) is one row without gaps on a pink ground, the chosen one in ink. Buttons with an outline do something; they are never a choice.
- A choice that leads away quietly ("All songs") is underlined text in the soft colour.
- Buttons over the picture (Pause, Sound) are pale plates without an outline.
- A button says what it does in one to three words. No icon stands alone, except the four corners for full screen, which has a label for screen readers.

## The result of a song

- It fits a phone held sideways without scrolling (390 points high, and 360 with tighter gaps), also after a song with every technique.
- Numbers come in three groups, never as one long row: the petals as a flower, with how many are new in large red figures, what each was for, and how many this song and all songs have now; the points with one bar for perfect, good and missed; and a technique seal with a ring that fills for each technique the song asked for.
- A number stands before its word, the number in ink, the word in the soft colour: "29 wrong taps".
- New petals have a red rim in the flower. They stand in place of the usual praise, and everything about petals is in that one box.
- Two rows of buttons: what to do next, then underlined words for everything else. At most one offer at a time: new skins or a concert, not both. In a window under 386 points the skins wait for the next result, and under 440 points also while there are new petals to show.

## Lessons

- A movement is shown, not only said: the orange ribbon with a fingertip running along it for a slide, a beating ring for a tap (`showSlide`, `showTap` in `game-stage.js`). The picture stands beside the rings, so that their numbers stay readable, and the fingertip goes as soon as the player's own hand is on the strings.

## Your paths

- First a map, then the songs of a region. On a wide screen Japan lies as on Japanese picture maps for visitors, with Kyushu at the lower left, Hokkaido at the upper right and Okinawa in a corner of its own at the upper left; the user chose that layout. It is pulled wide and leans by 20 degrees, a bit wider still on a phone. North stays up everywhere.
- A region is one tap: a round plate with its emblem, a ring that fills as its songs are played, its name and "2 of 6". The next one has a red ring. Until the map opens, after three songs, the other regions are pale and say "locked". A region without songs is pale and dashed and says so. Land that no path has come to yet is plain paper.
- Songs from abroad, and those Japan wrote in the Western way, are a ship on the ocean, never a place in Japan.
- Each region has its own scene behind its songs, and the map its own emblem for it. Emblems have an ink outline, at most four colours, and must be told apart at 24 points.
- **A song stands on its path once.** Its harder versions hang below it as strips of paper, and each strip has the seals of the techniques it adds. The panel says it in words: "The same song, now with more to do". Never list a version as if it were another song.
- A song is a round plate with its flower, each petal filled once it is collected. The colour says what it was earned for, and each keeps its place in the flower and in the row of dots: played through and 85% in bloom pink, its technique blue, tuned by ear gold, played from the numbers ink. Played: an ink outline and a tick. Next: a red ring. Open: a dashed outline. Locked: a small padlock in place of the flower.
- What is locked can still be chosen and heard. It says in one sentence what opens it, and the main button is grey and reads "Locked".
- Tapping a song or a version only chooses it. The panel below says what it is, or which petals are missing, and has the one red button.

## Icons and pictures

- Almost none. Where one helps, it is a line drawing in the ink colour, 2 to 2.4 points thick, with round ends.
- Kanji do the work of icons: the seal of a scale (平), of a technique (押), the numbers of the strings (一 to 巾).
- The koto, the sky and everything on them are drawn in code. There are no photographs.

## Motion

- Motion means something: a blossom glides because time passes, a bud opens because one was caught, the wind rises because a run grows.
- It starts fast and ends gently, and most of it is over in 0.2 to 0.6 seconds. The camera takes about half a second.
- Nothing flashes, nothing shakes, and a mistake never turns the screen red. When a run ends, the petals sink.
- "Less motion" in the settings, or the same wish in the device, stops everything that only decorates: what flies off a catch, the wind, turning blossoms, the camera's glide. What carries meaning stays, without the movement: the number of a run, pale edges, an edge of light on the first bud.
- To save battery the game draws half as often and half as many petals.

## Words

- The rules stand at the top of `texts.js`: one word for each thing, explained in a few words where a player first meets it, with the Japanese name beside it. The translations (`texts.de.js` and so on) have the same rules and a glossary of their own; they say "du", "tú", "tu" and "te", and a friendly polite form in Japanese.
- Short sentences, in the order things happen. A step of the first minute has at most eight words.
- The game speaks to "you" and says what to do, not what went wrong: "A little later", not "Too early".
- No blame and no pressure: no lives, no countdown, no count of days in a row.
- An exclamation mark only for real news: a new scale, a full branch, the start of Sakura.

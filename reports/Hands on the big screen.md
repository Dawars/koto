# Hands on the big screen

Written 23 December 2026. A rough proof of concept: the big screen of "Play together" shows each player's hands with picks, moved by the touches on the phones.

**To see it:** `node docs/serve.mjs`, then

- `together.html` for the big screen (from the players' side), with `?near=1` or `?near=2` for a closer look when one player plays alone. With several players every koto shows its player's hands, and `&near` comes as close as all kotos fit;
- `&hand=large` on both pages for the hands of a larger player;
- `/test/hands.html` for every movement by itself. "slow" slows it down, "view" comes closer, "body" shows the hidden player as lines.

The hands are there by default since 23 December 2026. With `?hands=0` nothing of them is loaded.

## Choosing a movement (26 December 2026)

For the three kororin rhythms, grouped plucks and the comparison with the downloaded videos, see [Checking the hand gestures](Checking%20the%20hand%20gestures.md). The silent studies are at `/test/hands.html?do=kororin,figures&near=1&slow=4`.

Open `/test/hands.html?do=spans,transitions&near=1&slow=4` on the local server. **Spans** shows the grip for each distance, including the handoff to the left hand. **Transitions** shows the same thumb at different speeds, a change of finger, a tremolo and a leap. Add `&hand=large` for the other player.

Strings run from **1** on the far side to **13** nearest the player. Count gaps, so strings 3 and 8 are five apart. In the code the same two strings are 2 and 7. The following limits are choices for these two rigs. The recordings cover only some of the combinations.

| Gesture | Where it fits | How the hands move |
|---|---|---|
| Single pluck | Any of the 13 strings | Prefer the thumb. Switch to a finger if moving the whole hand would take too long. Lift on leaving string 1. |
| Two notes at once | 1 gap | One pick goes through both strings. The planner can use the middle finger or thumb. |
| Two notes at once | 2–5 gaps | Thumb near, middle finger far. Bend the middle finger more on close pairs. |
| Two notes at once | 6–9 gaps | Keep the same fingers and let the hand turn. At nine gaps, reduce the starting offsets to 1 mm for the thumb and 4 mm for the middle pick. |
| Two notes at once | 10–12 gaps | Let the bare left index take the far string when available. |
| Three right-hand picks | Thumb to index at most 5 gaps, index to middle at most 3 | Keep the fingers in that order from near to far. |
| Alternating two strings | 1–3 gaps, then 4–9 | Index and middle with separate crossing poses for 1, 2 and 3 gaps. For wider intervals use thumb and middle. Beyond 9 follow the touches with a moving hand. |
| Tremolo on one string | 1–4 free, 5–13 with optional support | Plant the little finger two strings farther away if it reaches. Otherwise use the larger free swing. |
| Scrape | One string anywhere or a pair starting on 1–12 | The second string is the nearer neighbour. A scrape starting on 13 stays on 13. |

A left-hand press, pull, harmonic, bare pluck or bridge move takes priority over a handoff. If there are still too many notes, the animation shows the playable subset. The notes and their sound never change. The nine-gap limit is a reach limit for the model. In particular, a hand travelling between opposite ends cannot keep up with a fast alternation.

**Between notes.** The planner uses actual elapsed time at the chosen playback speed. Below 360 ms it can shorten a thumb stroke or prepare the next pick while the first plays. Preparation requires distinct fingers in order, 3–5 gaps for thumb and index, 3–9 for thumb and middle or 1–3 for index and middle. Both strings of a double stroke must fit. A thumb lifts to hand over to a finger. A sweep can continue directly only one string farther in the same direction with the same pick. Changing into or out of the turned grip for tremolo, close trills or scrapes reserves 190 ms. This includes switching between a three-gap trill and a four-gap one. Wrist travel time is added separately. The left hand can move lower between adjacent presses than when crossing the bridges.

**New timing measurements.** On 25 December 2026 we tracked points in local video frames using optical flow. Each thumb trace covers six frames before to thirteen after the annotated onset. The curves are normalized median displacements. The second view of the duet supplies a check on the knuckle and is aligned by its peak. These measurements give timing in the camera projections. The existing fitted joints and the strings of the 3D instrument still determine position and reach.

| Local recording ID | Sample | Result used by the animation |
|---|---|---|
| `TgMC-AKTXLQ` | 8 strokes from overhead and end views, 79–86 s | Quicker stroke. The pick peaks 4 frames after onset, the knuckle 5. |
| `b8fw8vsMQxM` | 12 strokes in the slow single-view Sakura clip, 8–21 s | Rest stroke. The pick peaks after 5 frames, the knuckle 6. Both clips run at about 30 frames/s. |
| `obF91hwo17g` | Overhead and end views, 423–425 s and 444–446 s | The two views agree on roughly 12 strokes/s supported and 13 free. Start at 84 or 77 ms per stroke, then follow the taps. |
| `s7KPGm94ezg` | Front view of 6 press and release cycles, 686–739 s | Median 10–90% travel takes 83 ms down and 58 ms up. An explicit bend duration takes precedence. |

To reproduce the measurements with the original local encodes, run `python calibration/fit_hands.py --write` with NumPy and OpenCV. Without `--write` it prints the module for comparison. [hand-fit.js](../docs/hand-fit.js) contains the resulting curves and times, [hand-motion.js](../docs/hand-motion.js) the rules, and [hands.js](../docs/hands.js) the planner and joint solver.

Run `node docs/test/hand-motion.test.mjs` without any video files. On 26 December 2026, across all 78 isolated two-string combinations in hirajōshi, the largest waiting distance was 9.5 mm for the first hand and 8.5 mm for the large one. This measures the approach 50 ms before the note, including the deliberate offset beside the string. For neighbours the distance is to the first string of the sweep. A separate check follows both strings of every pair at 10 ms intervals. In all 156 trials both picks or fingertips started on the correct side and crossed their strings laterally within 190 ms of the touch. This check also covers a single pick going through two neighbours. It does not measure string contact force or guarantee a clean approach after a fast leap. Further tests cover each order of arrival for strings 1 and 13 and the case where the left hand is occupied.

## How it works

1. **Shape.** One right hand with a short wrist, cut out of Meta's body model MHR: 2,637 corners, 5,246 triangles, 16 joints. The left hand is its mirror image. The wrist fades out. The picks are those of `docs/tsume.js`, brought to the size a real hand wears.
2. **Key poses.** For the right hand: thumb, index and middle finger plucking, thumb and a finger together on near and on far strings, tremolo, scraping, rest; for the left hand lying, pressing, pulling and touching a harmonic. In all plucking poses the picks stand to the string as measured ("The angle of the picks").
3. **Movement.** A pose is placed so that the leading corner of the playing pick lies exactly on its string. It follows the slope of the string, and the hand turns easily only about the string itself, which keeps the angle of the pick; the other fingers are bent to theirs or laid on the strings. The hand glides from one goal to the next. It sets out before the tap, because the song says what comes; only the stroke waits for the touch. No touch waits for a hand.
4. **Which finger.** For each song the cheapest fingering is worked out once: a finger that already lies near the next string, or the whole hand if there is time. The right hand uses its thumb where it can, and index or middle finger where the thumb would come too late. The left hand shares quick harmonics between thumb, index and middle finger. While one finger plays, the other already waits at the next string.
5. **No pick passes through another.** Index and middle finger lie side by side, the one that does not play curled up, thumb and fingers open exactly as far as their strings are apart, and what still touches is bent aside. This holds for the picks and for the fingertips of the right hand.
6. **No hand is faster than a real one.** Speed and acceleration of both wrists are limited to what was measured, and the hand sets out early enough to arrive. If a touch comes unexpectedly, the sound is there at once and the hand follows.
7. **The little finger rests on the end bridge.** Between any two strings there is a fixed place on that bridge. While single notes are plucked, the little finger lies on one of them and only the plucking finger moves. For each song the cheapest way through these places is worked out once: not resting costs something, moving costs something, and a place too near to or too far from the plucked string is not allowed (`resting`, `LEAN` in `hands.js`).
8. **A pushed string goes as deep as it must to sound right** (`pressDepth`), and it is drawn bent under the fingers. The push comes from the shoulder: the force follows from the same string (`pressForce`), and the more is needed, the more the hidden player leans over the hand, with a nearly straight arm.
9. **The idle left hand** lies on the strings left of their bridges, every finger on one, always where the picture still shows it.
10. **The player behind the hands** (`docs/posture.js`). A simple skeleton of hips, chest, shoulders, elbows and forearms sits at the koto, turned 28° towards its left end (6° with round picks). It leans when a hand goes far. Each hand is turned about the string it touches until its wrist is at ease, and the drawn wrist bends towards the elbow.

## What was measured

Everything was measured on this Mac, on lesson and concert videos we already had. No video, picture or crop is in the repository, only the fitted poses, curves and timings.

| What | From | Used for |
|---|---|---|
| Thumb stroke | One lesson clip, 2.4 to 6 s | Both thumb poses. The whole hand rolls about 25 to 30° with the stroke |
| Tremolo | One dark, blurred clip | Finger shapes only. The direction of the hand came out wrong and is set by eye |
| Right hand of a second player | 380 of 397 pictures of the same clip, where that hand is only about 95 pixels large | Direction and finger bend, half way between this player and the first |
| Ring finger, little finger and thumb joints of the right hand | 233 pictures of four clips from the right end | Finger bends |
| Pressing | Eight pushes in one clip with a still camera, 40 pictures | The whole pose, the place on the string and the depth |
| Pulling | One pull in the same clip, 11 pictures | The whole pose and the place on the string |
| Size of the hand | Nine pushes in the same clip, 48 pictures | A check of our hand's size |
| Sitting | 10 pictures from 7 videos | Hips, chest, shoulders, arm lengths, facing |
| Wrists | 40 pictures from the same videos | The limits below |

**Sitting.** Most players face 15 to 45° towards the left end of the koto, in the middle about 26°. The chest leans forward by up to 30° and to the left when the left hand reaches far.

**Where the camera stood.** In that clip all 13 strings, their ends and their bridges can be seen. A camera was fitted to them; the drawn strings then lie on the real ones, on average within one pixel of the clip (720 wide). One thing the picture does not tell: a longer lens from farther away looks nearly the same. So everything below was also calculated for lenses from 1.25 to 1.65 picture widths, the range of ordinary phones.

**Pressing.** Index and middle finger press together, 10 to 16 cm behind the bridge (middle 13) and about 2 cm apart. The fingertips sink about 2 to 2.5 cm. The hand points along the strings and away from the player, with its back up, the thumb out to the side, ring and little finger raised. The eight pushes differ by only a few degrees. Our hand had been 18 to 21° off on the far strings and is now 9 to 13° off, because the hidden arm turns it back a little; on the eighth string it went from 11 to 15°.

**Pulling.** Thumb and fingers close around the string 2 to 5 cm behind its bridge. Ours had gripped it 13 cm behind.

**The right hand of a second player.** They hold it more across the strings than the player of the first clip: about 70° to the strings, the first one about 54°. The wrist is higher. Ours now lies between the two, which also makes its wrist easier. The ring finger often rests beside the end bridge; ours does not do that yet.

**Size of the hand on the koto.** A pressed string goes straight down, so the fingertip lies in the upright plane through its string. That fixes how far the hand is from the camera, and with it its size. Nine pushes gave 81 to 89% of the average hand of the model, in the middle 86%: about 15 cm from the wrist joint to the tip of the middle finger. Lens and spread together leave about ±1 cm. This assumes the usual 17.5 mm between the strings. A second player, filmed from above, has a clearly larger hand (knuckles about 7 cm across instead of 5.6; rougher, because the height of the hand is not known there). Ours has 92%, 16.2 cm, and lies between the two, so it stays. It is one number, `SIZE` in `hands.js`.

**Fingers that hide each other.** In that clip the hand hides its own thumb joint, ring and little finger. Four other clips of the same channel are filmed from the right end of the koto, where these can be seen; 233 of 277 pictures were clear enough (the 3D hand lies on the separately detected points within 12% of its size). The guess for the hidden fingers had been wrong: ring and little finger are held much straighter (first joint about 19 and 18°, not 36 and 35°; middle joint of the little finger 10°, not 28°), and the end joint of the thumb is bent by 13°, not 2°. Our poses for plucking and resting went about half way to three quarters of the way to these values, because the first player holds the fingers differently. The scatter is large (10 to 19° at the first joints), as the hand is always moving.

**Skin.** Light and shade mark the knuckles on the back of the hand and the sinews behind them; the finger joints show only by a soft change of light. They come from a calculated relief of up to about 3 mm that only changes the light, not the outline, and from a little less light in the hollows between the knuckles and around the joints. The folds over the finger joints are only a trace, because they hardly show in the videos either. There is a touch of red at the joints. All of it is calculated from the place of the joints; no photograph is used. To judge their strength, the skin of a real hand was collected from 64 sharp pictures of four clips and laid on the same 3D hand, only for a comparison on this computer; it is not part of the game or of this repository. It covers the back of the hand and the fingers, about half of the upper side; the thumb and the inside are missing. On the real fingers the joints are at most about 8% redder than the skin beside them and the creases 1 to 7% darker (one finger 17%, probably a seam between two pictures; the true creases may be a little darker, as small shifts blur them). The big knuckles show by light and a trace of pink, hardly by lines. An earlier version of ours drew the joints with red and dark lines and looked too strong beside it; the relief comes closer. This was judged by eye.

**Nails.** Every finger has its own nail: a thin curved plate that is laid over the fingertip when the page starts, with the pale half-moon, the light free edge and a soft shine. Their sizes (8 to 12.6 mm wide) are chosen by eye for this hand, not measured.

**Size of the picks.** Ours were too big. In a close clip, filmed from the right end of the koto, index and middle finger lie flat enough to measure: the plate is as wide as the finger (98% of its width), its playing edge lies 0.4 finger widths past the fingertip, and the ring is 0.4 finger widths long. On our hand that makes plates of 14 to 15 mm for the fingers and an edge 5.5 mm past the fingertip. Before, they were 19 to 20 mm wide and stuck out about 16 mm. The thumb's pick is only seen at a slant; its 18 mm (before 22) follow the same rule. These sizes are `WORN` in `hands.js`. The loose picks in the other scenes of the game are unchanged.

**The first bridge.** On that koto the bridge of the 1st string stands at the edge of the wood, and its string runs about 5 cm lower than on our koto. Nothing was changed for this.

**The angle of the picks.** A square pick plucks with a corner, not with its straight edge. The lessons teach it: the outside corner for the thumb and for index and middle finger, the hand turning from string to string so that the pick keeps its angle, and the last joint of the index finger rounded, never bent back. The first versions had measured only the joints, not the picks. All picks met the string with the middle of their edge, and the thumb's stood 64 to 80° out of line. So the corners of the picks were now read by hand from pictures just before 12 plucks of the three-camera lesson and placed in space with two cameras each:

| Pick | Plucks | String to the plane of the plate (0° = parallel) | Long side to the string | Straight edge to the string | Leading corner lower by |
|---|---|---|---|---|---|
| Thumb | 4 | 2° | 58° | 32° | 4 to 5 mm |
| Index finger | 5 | 1° | 73° | 29° | 3 to 7 mm |
| Middle finger | 3 | 5° | 65° | 32° | 5 to 6 mm |

- Middle values, for strings that rise to their bridges by 5°, which is a guess; with level strings they are 7, 4 and 3°, and the long side 56, 70 and 61°. One plate is known to about 5 to 10°. The thumb is less certain: its corners were found in only one camera, their heights by comparison with the second.
- So the rule is confirmed: the pick is parallel to the string, and the outside corner leads. The turn is less than the taught 45° with this player: 30° for the edge instead of 45. This is one player, 12 plucks.
- In the game the first hand follows the rule of 45° (thumb 41, index finger 57, middle finger 48), the large hand its player (50, 67 and 55°). `CORNER` in `hands.js` names the leading corners.
- The detector had placed the tip of the thumb wrongly, straight down, probably because of the black ring. The thumb poses built on it are replaced; the thumb now lies flatter and points to the left and to the player, with its last joint bent back, as the pictures show.

**The fingers that do not play.** When the middle finger plucked, the index finger of our hand stayed stretched out beside it, and after a stroke the little finger could point back at the player. Both came from the way the poses were fitted, not from a measurement. So the bends of all fingers were read from 10,660 clear pictures of the right hand in the three-camera lesson, and ours were kept inside them:

| Right hand | Real hand, 98 of 100 pictures | Ours before | Ours now |
|---|---|---|---|
| Index and middle finger apart sideways | -14 to 11° | up to 23° | up to 8° |
| Middle and ring finger apart sideways | -18 to 9° | up to 32° | up to 11° |
| Index finger to the side | -22 to 14° | up to 30° | up to 14° |

- While the middle finger plucks, the index finger now curls up beside it, and the other way round (middle joint bent by 47°). This was the user's wish. The lesson's player does it less: in 14 clear plucks of the middle finger the index finger is lifted 2 to 3 cm off the strings, its middle joint bent by only 26 to 31°. 47° is well within what that hand does at other moments (up to 62° in 95 of 100 pictures).
- After its stroke a finger bends a little further by itself, and when nothing follows, the hand stays where it was instead of taking a new pose.
- `hands.test.mjs` checks both in every song: the curled index finger, and that no finger sticks out sideways.

**A second, larger hand.** A lesson of the Global Koto Music Network ("Basic techniques for the koto") shows the same player from three fixed cameras at once: from above, from the front and from the right end. So a finger that hides in one picture is seen in another, and nothing has to be guessed. The three cameras were fitted to the strings, the bridges and the hands together; two of them were moved at 506.8 s, so there are two sets. The hands were found with macOS's detector in all three views, and the 3D joints lie 1 to 3 pixels from what each camera shows. About 15,000 pictures per hand, 13,300 (left) and 11,900 (right) of them clear enough. Finger bones measured in different pictures agree within about 1 mm.

- *Size:* 98% of the average hand of the model, 17.3 cm from the wrist joint to the tip of the middle finger (middle half of the pictures: left 97 to 100%, right 97 to 102%), again with 17.5 mm between the strings. The body of that koto comes out 5% narrower than ours, so the true hand may be larger: by 5%, or by about 12% (some 19 cm) if that koto's strings are 19.6 mm apart, as a later comparison of the bridges suggests. The outline of our hand at this size lies on the real one within a few millimetres in all three views, fingers included, so it is only larger, not thicker. The wrist of the model is a little too wide. Picks and nails grow with the hand; the real index pick is about 15.5 mm wide, ours 15.2.
- *Thumb:* 17 slow strokes. The thumb goes through one string and stays on the next. Index and middle finger meanwhile stay on strings about 3 and 5 cm farther away. The direction is close to that of the first player, measured on another clip: about 5° for where the hand points. (The thumb itself was corrected later, see "The angle of the picks".)
- *Index and middle finger:* 32 strokes. The hand lies almost square to the strings and level, and the fingers are much straighter than ours were (first joint about 12° instead of 44°).
- *Pressing:* index and middle finger almost straight, square to the strings, not along them as the first player holds them. 13.5 cm behind the bridge, 18 mm apart. The string goes down 16 mm for half a tone and 26 mm for a whole one. How deep depends on how tight that koto's strings are, so the game does not use these numbers (see below).
- *A check:* the hidden player behind the hands, measured on other videos, turns these poses by at most 1°, so they are poses an arm holds easily. The first hand's pressing is turned by 9 to 31°, which suggests that its direction, seen by one camera only, is not quite right.
- *Not in this lesson, so taken from the first hand:* pulling, harmonics, and two strings nine apart. The ring finger of the right hand is often hidden in the thumb strokes even here.

**How deep to press.** Not taken from a video but calculated from the string that makes the sound in the game (`koto-model.js`: 147 N, 1.50 m between the end bridges). Pushed down, the string takes a longer way, is stretched and sounds higher. 13 cm behind the bridge that needs 24 to 26 mm for a half tone and 35 to 37 mm for a whole one, a little different for every string. The real koto in the lesson needed 16 and 26 mm: its strings differ in tension and stiffness. The wood is 39 to 50 mm below the string there; for one and a half tones the finger stops just above it.

**Arm and body while pushing.** Players are taught to push with a straight arm, from the shoulder and with the weight of the body, because pushing from the elbow hurts in the long run. This is what the game's player should do. It was told to us by the user, and the teacher in the measured lesson says the same: not with the hand alone, but with the whole arm from the shoulder down (video, 11:54).

The first versions had measured only the hand and the depth, not the arm. So nine pushes of the three-camera lesson were measured again, with shoulder and elbow found by SAM 3D Body in both front views and placed in space with the cameras. From just before the push to its deepest point:

| | Half tone (3 pushes) | Whole tone (6 pushes) |
|---|---|---|
| Fingertip down | 11 mm | 26 mm |
| Wrist down | 15 mm | 28 mm |
| Elbow down | 9 mm | 16 mm |
| Left shoulder towards the koto | 2 ± 4 mm | 26 ± 4 mm |
| Angle at the elbow changes by | 1° | 0 ± 2° |
| Forearm steeper by | 1.5° | 3.2° |

So that player also pushes with shoulder and body, and the elbow does not work. But their arm is not straight: it keeps about 120° at the elbow, and it is one player on one string in the middle. In 40 pictures of other videos, not chosen for pushes, the left elbow is mostly between 110° and 150°. One and a half tones were not in the lesson. The hand's shape hardly differs between a half and a whole tone (up to 8° at the thumb, up to 5° at the fingers).

| In the game | Half tone | Whole tone | One and a half |
|---|---|---|---|
| Force, calculated | 37 N | 61 N | 87 N |
| Depth, calculated | 25 mm | 37 mm | 46 mm, or just above the wood |
| Angle at the elbow | 148 to 152° | 150 to 158° | 148 to 164° |

The leaning is the measured one, growing with the force. The straight arm follows the teaching: the player rises by up to 6 cm or sits back up to 5 cm until the arm is nearly straight. The body starts to lean a third of a second before the push. The arm itself is not drawn, so on the big screen this shows only in how the wrist comes down; "body" on the test page shows all of it.

**The resting finger.** Yes, it can be seen in both three-camera lessons. Where the little finger is visible while the hand plays, it is down at the end bridge in 93% of the pictures of the second lesson, and lies still in over 80%. In the first lesson it is 68% for thumb strokes, 95% for two strings together, and 35% for index and middle finger. It lies 4 to 11 mm behind the bridge, a few millimetres below the strings. The ring finger often rests too, on the strings 1 to 3 cm in front of the bridge.

| The plucked string, counted from the little finger towards the player | Middle of the pictures | Allowed in the game |
|---|---|---|
| Thumb | 1.8 to 3.5 strings, now and then 4 and more | 1 to 4.2, best 2.6 |
| Index finger | about 0 | −0.9 to 1.4 |
| Middle finger | about −1.2 | −2 to 0 |

One rest lasts 0.6 to 1.5 s, sometimes 3, while the plucked strings change by one or so. The fingers are often hidden, so these shares count only pictures that show them. Only the little finger rests on the bridge in the game.

**Landing and floating.** Measured in a duet for two kotos, 49 s, each seen by two cameras. The hand of the calm melody is at the bridge about 90% of the time. The hand of the livelier second part is there only about 28% of the time: it lands with a stroke, lifts again after about 0.1 s and floats to the next one, 3 cm further in front of the bridge and with the fingertips 2 cm above the strings.

The game decides this when a song is planned. The hand floats between two notes if there are at least 0.3 s between them and one of these is true:

- the little finger needs another place on the bridge, or has none,
- the hand leaps three strings or more,
- the passage is lively: the hand travels more than 3.4 strings a second.

Everything else stays at the bridge as before. The hand is always back 0.12 s before the next note, and it floats above the string that comes next.

| | Real, calm part | Real, lively part | Game, 10 parts |
|---|---|---|---|
| Hand at the bridge | 90% of the time | 28% | 66 to 94% |
| A typical rest | 0.4 s | 0.17 s | 0.3 to 0.55 s in eight parts |
| Ring finger in the air: in front of the bridge | | 53 mm | 31 to 38 mm |
| Ring finger in the air: above the strings | | 20 mm | 5 to 18 mm |

The game's hand rests more than the real one. One reason: it always plucks 5.5 cm in front of the bridge, where the real hand was down at 65% of its notes too. The real player also played farther away, and there the hand hardly ever touched the bridge.

**The palm follows the strings.** A teacher's advice, passed on by the user: the right palm hangs from the arm and stays parallel to the strings below it. Two players do that. Where the strings go down by 22° towards the far side, their palms go down by 26 and 32°; where the strings rise by 5 or 20°, by 6 and -6°. The rule in the game is the slope of the strings plus 9°. The hand only turns about the string it plucks, so the pick keeps its angle. Before, the palm of index and middle finger stayed at 5 to 7° on most strings.

**The slow stroke of the thumb.** In 40 slow strokes of one player the tip of the thumb goes 14 to 16 mm forward, the knuckles 5 to 6 and the wrist 2, while the tips of ring and little finger stay within 1 to 2 mm. In 21 strokes of another one the knuckles go about 10 mm and the wrist 7. The game's hand draws back 3 mm before the stroke and goes 7 mm beyond its place with it, over fingertips that stay. Before, only the thumb moved.

**Two strings together.** In the lesson with three cameras, thumb and middle finger pluck strings about 3.5 and 5 apart. The hand points in the same direction for both (23°). For the nearer string the finger bends more: 22 instead of 14° at the knuckle, 31 instead of 16° at the middle joint. The hand leans 5° less per string, and the knuckles stay at the same height. These are 24 pictures of 12 strokes, none of them with strings only two apart.

The game turned its hand to reach the second string. Now it keeps its direction and opens or closes the fingers. From six gaps on it can turn for a wider reach. The test uses three pairs, five, two and five gaps apart.

| | Turned before | Turned now | Leaned before | Leans now |
|---|---|---|---|---|
| First hand | 16° | 12° | 22° | 7° |
| Large hand | 13° | 9° | 21° | 7° |

A finger also no longer stretches for the next note early if there are more than 0.36 s to it. That had turned the hand in leaps.


**What stands before a hand hides it.** Bridges, wood and strings are drawn into the depth of the hands' small canvas first, without a colour, so a finger behind a bridge or below a string is covered by it. The shadow had made the hands float: it lay on a flat plane inside the wood, too far from the hand. It now lies on the arched wood itself. The faded end of the arm is filled, so nothing shows through it.

**Sizes on the koto, not on the screen.** Close up a blossom is 4 cm wide, like a real cherry blossom (before: about 7 cm), and flying petals are 1.6 cm long in every view with hands. The view of the whole stage keeps its larger blossoms, or one could not see them.

**Trill, pull, scrape, bare fingers.** These four follow a description by a koto player, checked against clips where they show enough.

- **Trill** (two strings in turn; a *roll* in the game is a tremolo, one string repeated with the index pick): the hand stays and each finger goes round at its own string. Index and middle finger play it, up to three strings apart, the index finger on the nearer string, as printed in a Sakura sheet with finger numbers. Every pick passes through its string with its touch. The plates stand about half way between along and across (55 to 75° off square): more is not possible with the fingers in this order unless they cross.
- **Tremolo, corrected on 25 December 2026**: for one player alone the big screen dropped about 34 of 35 strokes, because it took everything announced more than 0.1 s ahead for a note of the koto itself. Now the phone says whose note it is, and every stroke reaches the hand (tried with a simulated phone: 16 of 16 and 19 of 19 on wrong strings, 27 of 27 on a green blossom). A tremolo just before a note on the same string, and one on two strings, were not shown either.
- **Pull**: the five fingertips stand in a row along the string, the thumb nearest to the bridge. That row can be seen in two clips. Thumb and little finger press from the player's side and the three others from the far side, so that the string is held; then the hand pulls it 14 mm towards the bridge. It starts farther from the bridge than at first: no finger comes nearer than 14 mm to the middle of any bridge, its own or the next string's. Which finger presses from which side comes from the description: the clips are too small (320 × 240) to show it.
- **Scrape** (*shu*): the plates stand across the string and look to the left end of the koto; ring and little finger are closed. On one string the side of the middle finger's pick rubs (at most 12° off square), on two the middle finger has the nearer and the index finger the farther string (at most 33° off). The first version had the arm turned the wrong way round. The hands were looked for by computer under these conditions and the limits of the wrist, for a far, a middle and a near string, not measured. In a lesson filmed by several cameras it is the other way round: the teacher puts the index finger on the 2nd and the middle finger on the 1st string. The player who advises us confirmed the middle finger on the nearer string, so the game keeps that. (Correction: an earlier version of this report took a clip of *surizume*, a slow rub on two strings, for this scrape.)
- **Two strings together** use thumb and middle finger at two to nine gaps. Two neighbouring strings are one stroke of one finger, as in the printed music.
- **Bare fingers**: measured in a solo performance, 6 seconds with seven plucks of the left hand. The hand hangs from a wrist 10 to 11 cm above the fingertips and points down by about 20°. For the pluck the middle joint closes by about 30° and the end joint by about 15°, the knuckle by only 10°, and the hand springs up at once. The camera's angle was estimated, so directions are good to about 10°. In the game the fingertip hooks 5 mm behind the string and closes in the same way; in quick turn index and middle finger share the notes. The ring finger of the right hand (`bare: 'right'`) plucks with the same hand mirrored, the fingers with picks closed; that is a wish, not a measurement. No song uses bare plucks yet: they are on the test page.
- **Vibrato** (yuri): looked at in a close clip of a player's left hand (bX328Un5prE). Nobody pushes there: thumb and fingertips hold the string right beside its bridge, as for a pull, and shake it. Followed from picture to picture, the thumb moves by about 2 mm along the string and the knuckles by 3 to 4, about three times a second. Before, our whole hand bobbed up and down by 14 mm, with the thumb pressing into the strings. A stronger vibrato, by pushing, exists too: one player in the recordings sways by 80 to 100 cents.
- **The thumb in a push**: on the teacher with three cameras (Tyd89C1-5Hg) it is spread towards the bridges and lies lightly on the strings, while index and middle finger go down by 22 or 33 mm. Ours does the same now.

- **Nobody plays**: when two notes have gone by and nothing was touched for 1.2 s, the hands get ready for nothing more and stay where they are. In a busy song they moved up to 38 cm every two seconds before, now nothing. At the next touch the hand goes to that string as fast as real hands move, its stroke comes up to 0.3 s after the sound, and from then on it gets ready again.
- **Harmonics and stopped strings**: the left hand now goes to the real middle of the string for a harmonic. Before, it could stand where the phone shows the place, which is squeezed together so that it fits the small picture. It stops a string right of its bridge, 7.5 cm or more from it where there is room; Miki Minoru's *Composing for Japanese Instruments* (page 139) puts it there as well, for a staccato. Before, it lay down left of the bridge. For the far strings the wrist goes up, so that hand and arm pass over the bridges of the nearer ones (chosen, not measured).
- **Moving a bridge**: the left thumb is on the right side of the bridge, index and middle finger beside each other on its left side, low. Measured on a teacher filmed by several cameras: after leaving the strings the fingers are beside the bridge in 0.3 s and closed in 0.6 s; a whole tone is one slide of 0.4 to 0.7 s and a last push of about a millimetre (`slid`). The hand stays on the bridge between two slides. In the game it comes from above, goes down, closes, and leaves upwards again. The hands themselves were looked for by computer, one for each string: with an easy wrist, no finger crossed with another one, and nothing of the hand in a string or in a neighbouring bridge, in all nine tunings of the game (there a thumb still touches the next bridge by up to 4 mm where two stand close together). In the first version index and middle finger were crossed by 40°, because the search did not look at the fingers among themselves.
- **Tuning**: when somebody who plays alone tunes before a song, the big screen shows it. The left hand waits at the bridge of the string that sounds and goes with it; when it pushes other bridges along, it stays at its own. The right hand plucks when the string sounds. When the player goes on to another string, the hand cannot know that before it sounds, so its first stroke there comes up to 0.4 s after the tone. With a new tuning, all bridges at once, no hand moves one.
- **No finger through a string**: palm and fingers were checked against all strings in every movement of the test page. A held bridge and a pushed string are now clear of the other strings: the middle of a finger stays at least about 5 mm away, with a bridge and in a push of a half tone or a whole one (1 mm for a thumb in the deepest push on the 3rd string), and a finger is about 7 mm thick to each side, so in places the skin still touches a string. The fingers that push are therefore bent a little more than measured, about 40° at the middle joint instead of 27°. On the way from one place to another a finger can still cross a string for a picture or two. The fingers of one hand were checked against each other as well: from middle to middle they keep 16 mm in all these poses. When the ring finger plucked without a pick, the thumb used to stand in the index finger; that is gone too.

**From any side.** With the free camera, strings that ran behind the eyes were drawn upside down into the sky. They are now cut where they pass the eyes.

**The idle left hand** lies in the lap in these lessons, or moves while its player speaks. Resting it on the strings is a wish, not a measurement.

**The pick in the tremolo (25 December 2026).** Until now the pose kept the pick parallel to the string, as for a pluck (1 to 14°), which looked wrong. A second teacher's lesson with three cameras shows the hand held still, so it could be measured without blur (middle of three moments; the plate from its corners in one calibrated camera, so good to about 10°):

| | Teacher | Ours before | Ours now |
|---|---|---|---|
| Index finger's plate against the string (90° is square) | 45 to 55° | 1 to 14° | 40 to 51° |
| Its back looks | to the left and away from the player | away | to the left and away |
| The hand points | about 40° further to the left than for a pluck | as for a pluck | as the teacher's |
| Thumb | presses against the index finger's pick, its own plate along the string | beside it | the same, 4 to 17° off |
| Little finger | stands on a string about two further away | in the air | on that string, from the 5th string on; where it does not reach, the hand is free |

Both teachers say "almost square, with a corner". On the farther strings the hand follows the arch and turns back to the arm a little; that was not measured. The swing goes a little along the string too, as in the lesson. The newer timings for supported and free strokes are above.

**Tremolo.** From 22 s of the second lesson: about 5 swings, so 10 strokes a second. The wrist moves only about 2 mm to each side, the knuckles 5 to 7, the tip of the index finger 7 to 9 (up to 15 when loud). So the hand rocks about a nearly still wrist. Thumb and index finger hold the pick between them. The pose is the middle of about 570 pictures; the ring and little finger differ most between them. Both hands use it.

**Speed.** Measured on one player with macOS's hand detector: lessons filmed from straight above (20 pieces of 12 s) and a full performance of Rokudan (23 pieces of 11 s), all at 60 pictures a second, about 29,000 pictures. The scale comes from the distance between the strings, and in the performance from the player's own hand.

| | Right hand | Left hand |
|---|---|---|
| Faster than this in only 1 of 100 pictures | 0.4 to 0.7 m/s | 0.5 to 0.9 m/s |
| Faster than this in only 2 of 1,000 pictures | 0.6 to 1.0 m/s | 0.6 to 1.3 m/s |
| Quickest leap | 10 cm in 0.18 s, 13 cm in 0.25 s | 30 cm in 0.52 s, up to 1.6 m/s |
| Limit in the game | 1.0 m/s, 14 m/s² | 1.5 m/s, 12 m/s² |

The range is over the camera views. The detector loses hands that are very blurred, so the very fastest movements may be missing. Before, our hands reached 4.5 m/s.

**Fingers for harmonics.** The few lesson videos we looked through show no harmonics with the left hand, and two short web searches found nothing about it for the koto. For the guzheng, a related Chinese instrument, one [site](https://guzhengalive.squarespace.com/special/2021/8/19/fnyn-?format=amp) names the middle or ring finger. So sharing them between fingers follows from the shape of the hand: the places to touch run from near right to far left, just as thumb, index and middle finger lie. **A koto player should check this.**

**Wrists.** Estimated twice for each picture: from the whole body, and by a second pass that looks at the hand alone.

| Middle of all pictures | Right, body | Right, hand | Left, body | Left, hand |
|---|---|---|---|---|
| Bent (minus: back) | −15° | −12° | −26° | −39° |
| Leaning (plus: to the little finger) | 1° | −9° | 4° | 6° |
| Forearm turned (0: thumb up, 90: palm down) | 23° | 32° | 26° | 33° |

The two estimates differ by 5 to 35° where the hand is large in the picture and by up to 90° in a few small or blurred ones; those above 35° are left out of the "hand" columns. So read these as "about", not as exact. From them we took as easy: bent −45 to 8°, leaning −22 to 12°, turned 8 to 58°. Most of the pictures show ordinary playing, so the true limits are wider.

A good sign: the thumb pose, measured on another clip, lies within these limits without any correction.

## Models and licences

| What | Licence | Used how |
|---|---|---|
| MHR, Momentum Human Rig (Meta), package `mhr` 1.2.2 and its model files | Apache 2.0 | The hand's shape and joints are shipped. The licence text is in `docs/hand.LICENSE.md` |
| SAM 3D Body, DINOv3 variant (Meta) | SAM License: commercial use is not excluded; military use is, and publications have to name it. Its image part, DINOv3, has its own licence | Only on this Mac, to read angles from the videos. No weights and no code are shipped |
| Apple Vision hand detector | Part of macOS | Only on this Mac, to find the hands in the pictures |
| MANO, HaMeR, WiLoR | MANO is not for commercial use | Not used at all |

This is our reading, not legal advice. Before the game earns money, somebody should check two things: the SAM License for numbers read with the model, and measuring from videos of other people.

## Numbers from the earlier build

MacBook Pro M1 Max, window of 1400 × 800 points at double sharpness, Chromium.

| What | Result |
|---|---|
| Extra download, not with `?hands=0` | About 67 kB packed: shape 27, `hands.js` 20, `tsume.js` 6, `hands-view.js` 11, `posture.js` 3 |
| First load of the game | 249 kB as before (limit 250) |
| Drawing both hands of one koto, graphics chip included | 2.7 ms with the whole koto in view, 4.8 ms close up; 19 of 20 pictures under 8 ms |
| Pictures per second on the big screen, one player | The same with and without hands (about 30 in the test window) |
| Distance from the nearest pick to its string when it is plucked in time | 7 to 8 mm in nine of ten notes, in ten song parts (that is the pick waiting beside the string). More than 2 cm in 23 of 1,808 notes (31 before the picks were turned), mostly strings eleven apart and leaps after a slide over the whole koto |
| Harmonics: distance of the nearest left finger | At most 2 mm for all 95 in these parts; before up to 8 cm |
| Pictures in which picks pass through each other | None; before about 60 of 100, by up to 11 mm |
| String out of the plane of the plucking pick | 0 to 2° at half of the notes, at most 8° at nine of ten, for single notes and chords in six song parts with both hands; before 64 to 80° for the thumb and up to 35° for the fingers |
| Little finger on the end bridge when a single note is plucked | 42 to 91% of these notes with the first hand, 36 to 84% with the large one, by song; at most 3 mm from its place |
| Calculating both hands, without drawing | 0.3 to 0.5 ms per picture; 1 in 100 takes 1 to 5 ms, single ones up to about 25 ms, when a new way to rest is worked out |
| Wrist beyond "easy" | At most 6° in nine of ten pictures, 17° in the worst hundredth, in six song parts with both hands |

The drawing times are from the version before fingering, picks and speed limits; the drawing itself has not changed since.

Two and four players at once were tried with simulated phones, all inside one page: every koto shows its hands. That test page ran at only 1.7 pictures a second, with hands and without, so it says nothing about the speed on a real screen. Also not measured: a television and a weak computer. "Less motion" makes the hands glide slowly; that was only read in the code, not watched.

## What looks right

- The thumb's stroke, two strings together and the slide: the picks lie on the strings and the hand moves like one piece.
- The left hand comes from where the player sits and lies on the strings.
- Hands cover blossoms, tails and petals, so they look as if they were really above the koto.

## What looks wrong or is missing

- **Pressing**: the hand itself hides most of the bent string. How strong a push is shows mostly in the hidden player, since only a short wrist is drawn.
- **The resting finger** is often hidden behind the hand, because the picture is seen from the player's side.
- **Strings plucked near the bridge**: without a finger's place (keys, demos) the game plucks 5.5 cm in front of it, the lesson's tremolo is at 7.5 to 9 cm.
- **Second player's speeds** were not measured: in that clip the hands are often lifted high, where the simple method overestimates.
- **Hands cover the next blossoms** in the near view, most of all the left hand. This was asked for, but it costs readability.
- **Pairs on the nearest strings**: the wrist is bent back by up to 46°, just over what is easy (45°), because the palm follows the strings there.
- **Far reaches** (the left hand on the farthest strings while the right hand plays) still ask up to about 20° too much of the right wrist.
- **Along the arm**: when the left hand is far to the left, the camera looks straight along the arm, and the fading stump looks odd for a moment.
- **Blossoms, tails and rings** have no depth: the hands always cover them, as asked for, even where a blossom would lie nearer.
- There are two hands to choose from, but everybody at the screen has the same one, and one skin colour.
- **Two strings together**: the forearm still swings visibly between the first and the second pair (by up to about 28°), because the hidden elbow finds another easy place.
- With WebGL 1 there are no hands.
- **Fingering** is calculated, not learned from players; a teacher would choose differently here and there.
- The hands share the work on wide chords. They can still come very close during harmonics on the shortest strings.
- Fingers do not touch each other correctly: in the tremolo the picks of thumb and index finger meet at their edges, not flat.
- The first hand's picks follow the taught 45°; they were not measured on its own player.
- No koto player has looked at this yet.

## What a proper version needs

1. The other lessons of the same series have the same three views. Slides, pulling and more of the left hand could be measured there the same way.
2. A filmed session with a koto player who agrees to it: two or three cameras, short clips per technique, good light. That solves the directions, the tremolo and the question of rights at once.
3. Measure more strokes at different loudness levels, particularly the index and middle fingers.
4. The hands drawn in the scene itself, with its light, and with depth against bridges and strings.
5. A choice of skin colours and perhaps sleeves, which would also give the wrist a natural end.
6. A decision whether hands belong to every song or only to a close view of one player, where they are large enough to be worth it.

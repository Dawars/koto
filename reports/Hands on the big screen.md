# Hands on the big screen

Written 23 December 2026. A rough proof of concept: the big screen of "Play together" shows each player's hands with picks, moved by the touches on the phones.

**To see it:** `node docs/serve.mjs`, then

- `together.html?hands=1` for the big screen, with `&near=1` or `&near=2` for a closer look when one player plays alone;
- `/test/hands.html` for every movement by itself. "slow" slows it down, "view" comes closer, "body" shows the hidden player as lines.

Without `?hands=1` nothing changes and nothing more is loaded.

## How it works

1. **Shape.** One right hand with a short wrist, cut out of Meta's body model MHR: 2,637 corners, 5,246 triangles, 16 joints. The left hand is its mirror image. The wrist fades out. The picks are those of `docs/tsume.js`.
2. **Key poses.** Ten of them: before and after the thumb's stroke, two strings together, index finger, tremolo, rest, and for the left hand lying, pressing, pulling and touching a harmonic.
3. **Movement.** A pose is placed so that the playing pick lies exactly on its string; the other fingers are bent to theirs or laid on the strings. The hand glides from one goal to the next. It sets out before the tap, because the song says what comes; only the stroke waits for the touch. No touch waits for a hand.
4. **Which finger.** For each song the cheapest fingering is worked out once: a finger that already lies near the next string, or the whole hand if there is time. The right hand uses its thumb where it can, and index or middle finger where the thumb would come too late. The left hand shares quick harmonics between thumb, index and middle finger. While one finger plays, the other already waits at the next string.
5. **No pick passes through another.** Index and middle finger are fanned out, thumb and fingers open exactly as far as their strings are apart, and what still touches is bent aside. This holds for the picks and for the fingertips of the right hand.
6. **No hand is faster than a real one.** Speed and acceleration of both wrists are limited to what was measured, and the hand sets out early enough to arrive. If a touch comes unexpectedly, the sound is there at once and the hand follows.
7. **The player behind the hands** (`docs/posture.js`). A simple skeleton of hips, chest, shoulders, elbows and forearms sits at the koto, turned 28° towards its left end (6° with round picks). It leans when a hand goes far. Each hand is turned about the string it touches until its wrist is at ease, and the drawn wrist bends towards the elbow.

## What was measured

Everything was measured on this Mac, on lesson and concert videos we already had. No video, picture or crop is in the repository, only the resulting angles.

| What | From | Used for |
|---|---|---|
| Thumb stroke | One lesson clip, 2.4 to 6 s | Both thumb poses. The whole hand rolls about 25 to 30° with the stroke |
| Tremolo | One dark, blurred clip | Finger shapes only. The direction of the hand came out wrong and is set by eye |
| Pressing | One clip | Finger shapes; the direction by eye, near the measured one |
| Pulling | One close clip, camera position unknown | Finger shapes only |
| Sitting | 10 pictures from 7 videos | Hips, chest, shoulders, arm lengths, facing |
| Wrists | 40 pictures from the same videos | The limits below |

**Sitting.** Most players face 15 to 45° towards the left end of the koto, in the middle about 26°. The chest leans forward by up to 30° and to the left when the left hand reaches far.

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

## Numbers

MacBook Pro M1 Max, window of 1400 × 800 points at double sharpness, Chromium.

| What | Result |
|---|---|
| Extra download, only with `?hands=1` | About 52 kB packed: shape 27, `hands.js` 11, `tsume.js` 6, `hands-view.js` 6, `posture.js` 3 |
| First load of the game | 249 kB as before (limit 250) |
| Drawing both hands of one koto, graphics chip included | 2.7 ms with the whole koto in view, 4.8 ms close up; 19 of 20 pictures under 8 ms |
| Pictures per second on the big screen, one player | The same with and without hands (about 30 in the test window) |
| Distance from the nearest pick to its string when it is plucked in time | 7 to 8 mm in nine of ten notes, in ten song parts (that is the pick waiting beside the string). More than 2 cm in 21 of 1,808 notes, mostly strings eleven apart and leaps after a slide over the whole koto |
| Harmonics: distance of the nearest left finger | At most 2 mm for all 95 in these parts; before up to 8 cm |
| Pictures in which picks pass through each other | None; before about 60 of 100, by up to 11 mm |
| Calculating both hands, without drawing | 0.2 to 0.5 ms per picture |
| Wrist beyond "easy" | At most 3° in nine of ten pictures, 18° in the worst hundredth, in the same parts |

The drawing times are from the version before fingering, picks and speed limits; the drawing itself has not changed since.

Not measured: several kotos with hands at once, a television, and a weak computer. "Less motion" makes the hands glide slowly; that was only read in the code, not watched.

## What looks right

- The thumb's stroke, two strings together and the slide: the picks lie on the strings and the hand moves like one piece.
- The left hand comes from where the player sits and lies on the strings.
- Hands cover blossoms, tails and petals, so they look as if they were really above the koto.

## What looks wrong or is missing

- **Tremolo**: the wrist does not shake loosely; the whole hand moves by a small step.
- **Pressing**: the string does not visibly give way under the fingers, and the hand hardly shows effort.
- **Hands cover the next blossoms** in the near view, most of all the left hand. This was asked for, but it costs readability.
- **Far reaches** (the left hand on the farthest strings while the right hand plays) still ask up to about 20° too much of the right wrist.
- **Along the arm**: when the left hand is far to the left, the camera looks straight along the arm, and the fading stump looks odd for a moment.
- **Depth**: hands are drawn over everything, so a finger never goes behind a bridge.
- Everybody has the same hand and the same skin colour.
- With WebGL 1 there are no hands.
- **Fingering** is calculated, not learned from players; a teacher would choose differently here and there.
- The two hands do not know of each other: with harmonics on the shortest strings they could come very close.
- Fingers do not touch each other correctly: in the tremolo thumb and index finger only nearly meet at the pick.
- No koto player has looked at this yet.

## What a proper version needs

1. A filmed session with a koto player who agrees to it: two or three cameras, short clips per technique, good light. That solves the directions, the tremolo and the question of rights at once.
2. Several strokes per technique instead of one pose each, chosen by loudness and speed.
3. The hands drawn in the scene itself, with its light, and with depth against bridges and strings.
4. A choice of skin colours and perhaps sleeves, which would also give the wrist a natural end.
5. A decision whether hands belong to every song or only to a close view of one player, where they are large enough to be worth it.

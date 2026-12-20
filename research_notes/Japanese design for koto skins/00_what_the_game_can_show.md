# What the game can show (read from the code on 20 December 2026)

From `docs/skins.js`, `docs/lacquer.js`, `docs/looks.js`, `docs/koto-model.js`, `docs/body-view.js` and `docs/STYLE.md` on this branch. Colours in the code for wood and bridges are linear light (0 to 1), not sRGB; string colours and pictures are sRGB.

## The view

The koto lies across the screen, 1.82 m by 0.25 m, so about 7 to 1. The player sits on the near long side. The right end is the head (竜頭), where one plucks. Thirteen light strings run the whole length between two dark end bridges. Thirteen bridges (ji) stand in a slanting row and are moved to tune: in the usual hirajōshi tuning about 21 cm (nearest string) to 96 cm (second string) from the right end bridge.

On a computer screen 1200 points wide the koto is about 1100 points long and 130 high. The picture at the right end is then only about **50 by 125 points**. On a phone it is smaller.

## Parts that can change

| Part | What exists | Limits |
|---|---|---|
| Wood | `kind` (flat cut, straight grain, swirling), one colour, strength of grain, shine | One colour for the whole body, top and sides |
| Lacquer | `coat`: a clear coat that mirrors the sky of the scene. Black, red, indigo | Same for the whole body |
| Gold dust | `dust`: strewn flakes in clouds under the coat, four sizes, they glitter as the light sways | Always over the whole body, always gold. Flakes do not form a picture |
| Picture | 378 x 1024 pixels, drawn with canvas code, may have clear parts so that the wood shows | Only on the last 8.7 cm at the right end, between the end bridge and the edge. It runs over the long edges down the sides. Left edge of the picture = at the end bridge; bottom = toward the player |
| Cloth | A picture drawn as a rough weave, without polish | Same place as the picture. Exists: hemp leaf, arrow feathers, gold brocade |
| Ji (bridges) | One colour with a shine | Same for all 13. Made lighter by the code when too close to the wood (contrast at least 2) |
| Strings | One colour: cream, gold, rose, sky blue | Always light, so that they stand out on every wood |
| End bridges, tail, sides, cords, feet | Fixed look | Cannot change today |

## Pictures that exist

Blossoms, waves (seigaiha), moon with grasses, maple, mountain (Fuji), wisteria, cranes, koi; cloths: hemp leaf, arrow feathers, gold brocade with linked rings (shippō) and chrysanthemums; and the player's own picture.

## What each new wish would cost

| Wish | Cost |
|---|---|
| New picture or cloth at the right end | Easy: one `draw` function |
| New wood, lacquer, ji or string colour | Very easy: one line |
| Ji in two colours (hardwood with an ivory tip) | Medium: the bridge's shader needs a second colour |
| Dust only in places (for example mist along one edge), or silver | Medium: the shader's `cloud` and `gilt` functions |
| Colour of the end bridges or the tail, a rim along the sides | Medium: the shader must know these parts |
| Picture along the whole body | *Later: built for the skin Musashino (`board`, `makie.js`), so no longer hard.* At the time of this note: hard, a second, long picture in both the WebGPU and the WebGL view, about 5:1 to 7:1, under the strings and bridges |
| Mother-of-pearl that changes colour with the angle | Hard: new light code |

## What must stay true

- Strings and bridges must be easy to see on every skin: players tune and play by looking at them.
- The notes (blossoms, crests) and the colours of the techniques (pink, gold, blue, white, violet, green) move over the koto. A busy body would hide them.
- Everything is drawn in code. No photographs, no tracing.

# The outer bridges of the koto

*23 December 2026. Why the bridges (ji) of the 1st and the 13th string stand where they do in the game.*

## In short

- On real kotos the bridge of the 1st string does not stand on top of the koto. It is hooked over the far edge: one foot on the wood, the other against the side. It leans out by about 50 to 57 degrees, and its string runs outside the koto.
- The 13th hangs on the near edge with its hook and leans out by about 34 degrees.
- In the game the 1st stood about 4 cm too high and 4 cm too far in. The 13th was about 2 cm too far in and hardly too high. Both are corrected in the picture. The sound model is unchanged.
- Since 24 December 2026 phones show all bridges on the wood and closer together, because the strings then have more room there. Computers and the big screen keep the measured ones.

## What was measured

Cameras were fitted to the strings and bridges in local videos. Where the string sits in the groove, in millimetres (across from the middle of the koto, up from its underside), with the hirajoshi lengths of the game:

| | 1st: across | 1st: up | 1st: lean | 13th: across | 13th: up | 13th: lean |
|---|---|---|---|---|---|---|
| Koto C, three fixed cameras at once, error 1 to 3 pixels | 160 | 99 | 52° | 145 | 109 | 34° |
| Koto A, one camera, error 3 to 4 pixels | 139 to 165 | 93 to 109 | 50 to 51° | | | |
| Game before | 117 | 136 | 25° | 127 | 115 | 26° |
| Game now | 159 | 98 | 57° | 143 | 103 | 36° |

- The first hint came from another clip, during the trial with hands ([report](Hands%20on%20the%20big%20screen.md)): there the 1st was about 5 cm lower than in the game.
- Pictures of at least four different kotos show the 1st bridge hooked over the edge in the same way.
- The other bridges were taken to stand as in the game, give or take a few millimetres, and the pictures fit that well. They were left alone.

## What changed in the game

- `feet` in `docs/body-view.js` places the two outer bridges; everything that draws or touches a string asks there.
- The strings now reach further out, so the playing views step back a little: on a phone neighbouring strings are 23 points apart instead of 26, on a computer the koto is drawn up to 6% smaller.
- A fallen outer bridge lies flat on the wood, as before.

## Limits

- Two kotos were measured, one of them only for the 1st bridge. Other shapes of bridges may stand differently.
- The scale comes from the koto of the game, because nothing in the videos has a known size.
- On koto C the strings are about 19.6 mm apart at the end bridge, in the game 17.5 mm. That was not changed, because the sound model uses the same number.

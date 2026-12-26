// The hands of a player on the big screen (together.html?hands=1, a trial): how they stand and move. hands-view.js draws them. Nothing here knows the screen, so it can be tested alone.
// The right hand waits at the string of the next blossom, and only the stroke waits for the touch. No touch ever waits for a hand: the hand hurries after it. The key poses were read from videos of koto lessons (reports/Hands on the big screen.md) and corrected by eye.
// Metres and radians, in the directions of the koto (body-view.js). In a hand: x to the fingertips, y towards the thumb, z out of its back; the left hand is the mirrored right one. 21 angles: thumb [bend, spread, twist, middle, end], then index, middle, ring and little finger [bend, spread, middle, end].
import { onString, seatOf, woodTop } from './body-view.js'; import { GEOM, STRING } from './koto-model.js'; import { PICKS, tsumeShape } from './tsume.js'; import { RING } from './strings.js'; import { createPosture } from './posture.js'; import { JI } from './ji.js';
import { MAX_SPAN, deal, chord, covers as mine, rollGroup, scrape, canPrepare, technique, transition, thumbMotion, rollMotion, leftTransition, pressTime } from './hand-motion.js';
import { COURT, handMark, matchFigures, strokes } from './hand-figures.js';
export const SIZE = .92, FINGERS = ['thumb', 'index', 'middle'];      // SIZE: of the hand, against the average one of the model.
// The picks as this hand wears them, measured on close pictures of a player: the plate as wide as the finger, its playing edge about 5.5 mm past the fingertip, the ring 6 mm long just behind the nail. The picks of the other scenes (tsume.js) are larger. edge: how far the playing edge is from the last joint.
export const WORN = { thumb: { W: .0180, L: .0250, T: .0018, R: .0094, edge: .0315 }, index: { W: .0143, L: .0215, T: .0016, R: .0074, edge: .0277 }, middle: { W: .0148, L: .0225, T: .0016, R: .0077, edge: .0293 } };
export function dressed(name, style) {      // the shape of tsume.js brought to these sizes: plate and ring each for themselves
  const s = tsumeShape(name, style), P = PICKS[name], Q = WORN[name], from = P.L / 2 - .0118, k = i => s.col[i][3] ? [6 / 11, Q.R / P.R, Q.R / P.R] : [Q.L / P.L, Q.W / P.W, Q.T / P.T];
  return { tri: s.tri, col: s.col, at: s.at.map(([x, y, z], i) => { const q = k(i); return s.col[i][3] ? [Q.L / 2 - .0068 + (x - from) * q[0], y * q[1], -Q.T / 2 + (z + P.T / 2) * q[2]] : [x * q[0], y * q[1], z * q[2]]; }), dir: s.dir.map((d, i) => unit(d.map((v, j) => v / k(i)[j]))) };
}
const rad = a => a.map(v => v * Math.PI / 180), add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---- key poses ---- f: where the hand points, d: where its back looks, a: the angles in degrees.
const pose = (f, d, ...a) => ({ f, d, a: rad(a.flat()) }), across = p => ({ ...p, across: true }), pinched = p => ({ ...across(p), pinch: true });      // pinch: thumb and index finger press their picks together, so nothing holds them apart
// Where a pick meets the string [measured on twelve plucks with two cameras, and taught so]: the string lies in the plane of the plate, within 3 to 8 degrees, and the plate is turned to it, so that not the straight edge but its outer corner plucks. The first hand has 45 degrees, the large one what was measured on its player: 55 for the thumb, 60 to 65 for the fingers.
// Two strings together: the hand keeps its direction, and the finger bends more for a near one [seen in a lesson from three cameras: 23 degrees for three strings and for five].
// All poses for plucking hold to that. CORNER: on which side of the pick the leading corner is.
export const CORNER = [1, -1, -1];
// How far the fingers go to the side, [least, most] in radians: what 98 of 100 pictures of a real right hand show. index, middle, ring, little finger
export const ASIDE = [[-22, 14], [-18, 12], [-10, 20], [-24, 20]].map(rad);
export const POSES = {
  thumb: pose([.29, -.944, -.156], [-.4, -.268, .876], [33, 24, -33, 4, -40], [26, -7, 26, 15], [14, 1, 31, 17], [20, 1, 20, 11], [33, -6, 18, 11]),      // the thumb plucks, the little finger rests on the end bridge
  index: pose([.307, -.943, -.128], [-.508, -.276, .816], [9, 9, 2, 17, 8], [44, 8, 14, 9], [9, 11, 47, 28], [35, 5, 45, 25], [21, -5, 26, 15]),      // the index finger plucks towards the player
  middle: pose([.421, -.894, -.153], [-.449, -.352, .821], [11, 11, 3, 19, 9], [43, 11, 47, 28], [31, 11, 15, 10], [46, 3, 40, 22], [26, -15, 21, 12]),      // the middle finger
  near: pose([.318, -.938, -.137], [-.485, -.285, .827], [39, 14, -42, 6, -40], [34, 7, 26, 10], [0, 10, 48, 28], [20, 2, 19, 12], [33, -6, 18, 11]),      // thumb and index finger, on strings one or two apart
  far: pose([.322, -.935, -.152], [-.465, -.296, .835], [35, 16, -41, 3, -36], [26, 11, 21, 10], [-7, 11, 48, 28], [19, 3, 19, 12], [33, -6, 18, 11]),      // three apart
  open: pose([.321, -.934, -.155], [-.469, -.299, .831], [50, 22, -37, -14, -35], [47, 11, 48, 28], [26, 10, 24, 14], [20, 3, 19, 12], [33, -6, 18, 11]),      // thumb and middle finger, on strings four apart
  wide: pose([.418, -.894, -.164], [-.345, -.323, .881], [-12, 49, -4, 34, -40], [-13, 12, 48, 28], [7, 12, 21, 16], [20, 4, 19, 12], [28, -13, 19, 12]),      // nine apart
  roll: pinched(pose([.62, -.784, -.024], [-.371, -.32, .872], [12, 24, -45, 53, -29], [29, 14, 44, 32], [-10, 5, 43, 24], [-3, 5, 33, 19], [-1, 3, 44, 25])),      // tremolo [a teacher's hand held still, three cameras]: the hand points to the left end, so that the index finger hangs down with its plate across the string [measured 45 to 55 degrees, 90 is square; its back looks to the left and away from the player] and its far corner plucks; the thumb presses against it, its own plate along the string
  // The strokes for which the plates don't lie along the strings; the palm looks to the left end of the koto. Trill: the index finger has the nearer string, the middle finger the farther one [so in the printed music], and the plates stand as square to the strings as wrist and uncrossed fingers allow, which is about half way. Scrape: ring and little finger are closed and the plates stand square, 10 to 30 degrees off [as a player asked for; looked for, not measured].
  cross: across(pose([.289, -.956, -.046], [-.595, -.218, .773], [12, 12, 0, 14, 8], [28, 7, 0, -1], [5, 6, 18, 10], [45, 0, 55, 30], [50, -4, 50, 28])),      // a trill, or a scrape on two strings: neighbours
  cross2: across(pose([.441, -.865, -.239], [-.577, -.477, .663], [12, 12, 0, 14, 8], [34, 11, 0, -1], [15, 11, 0, 0], [45, 0, 55, 30], [50, -4, 50, 28])),      // two apart
  cross3: across(pose([.45, -.845, -.29], [-.663, -.534, .525], [12, 12, 0, 14, 8], [49, 13, -1, -1], [14, 12, 3, 0], [45, 0, 55, 30], [50, -4, 50, 28])),      // three apart
  side: [pose([.011, -.953, -.302], [-.98, -.071, .187], [12, 14, 0, 14, 8], [-6, -18, 14, 5], [-6, -18, 14, 5], [78, -8, 92, 48], [80, -10, 88, 46]), pose([.092, -.95, -.298], [-.979, -.142, .148], [12, 14, 0, 14, 8], [-6, -18, 12, 3], [-6, -18, 12, 2], [78, -8, 92, 48], [80, -10, 88, 46]), pose([.241, -.813, -.53], [-.952, -.304, .034], [12, 14, 0, 14, 8], [-6, -7, 7, 0], [-6, -18, 8, 0], [78, -8, 92, 48], [80, -10, 88, 46])],      // a scrape on one string, with the side of the middle finger's pick, for the strings 3, 8 and 13 [SPOTS]
  rub: [pose([-.47, -.787, -.399], [-.582, -.063, .811], [12, 14, 0, 14, 8], [11, -20, 28, 11], [-7, -23, 44, 46], [78, -8, 92, 48], [80, -10, 88, 46]), pose([-.261, -.765, -.589], [-.799, -.172, .577], [12, 14, 0, 14, 8], [10, -19, 21, 4], [-7, -22, 36, 35], [78, -8, 92, 48], [80, -10, 88, 46]), pose([-.088, -.628, -.773], [-.893, -.294, .34], [12, 14, 0, 14, 8], [9, -18, 14, 0], [-7, -20, 28, 22], [78, -8, 92, 48], [80, -10, 88, 46])],      // a scrape on two strings: here the middle finger has the nearer one, so that the picks can stand square to them
  ring: pose([.44, -.82, -.38], [-.31, -.50, .81], [15, 13, -8, 13, 9], [52, 5, 64, 31], [45, -4, 55, 27], [15, -2, 30, 10], [16, -6, 30, 16]),      // the ring finger, which wears no pick: the same hanging hand, the fingers with picks closed
  rest: pose([0.59, -0.8, -0.05], [-0.08, -0.13, 0.99], [14, 12, 3, 20, 9], [24, 0, 29, 14], [23, -1, 34, 14], [22, 0, 24, 6], [20, -4, 14, 7]),
  flat: pose([.44, -.89, -.08], [-.10, -.14, .98], [6, 20, 0, 8, 8], [16, 4, 14, 6], [16, 1, 16, 8], [18, -1, 16, 8], [20, -5, 14, 6]),      // the left hand lies on the strings
  // Presses, with index and middle finger, again one hand for each string: like the middle of eight real ones, but bent a little more [middle joint about 40 degrees instead of 27], so that at every depth down to 4 cm no finger cuts through the strings beside it
  press: [pose([.167, -.603, -.78], [-.314, -.782, .538], [25, 24, -8, 13, 8], [37, 6, 41, 28], [39, 2, 39, 22], [33, -4, 40, 21], [23, -9, 28, 14]),
    pose([.276, -.779, -.563], [-.029, -.593, .805], [24, 26, -8, 8, 1], [38, 1, 38, 15], [34, -2, 37, 24], [34, -4, 40, 17], [21, -11, 28, 11]),
    pose([.234, -.963, -.131], [.185, -.089, .979], [21, -12, -8, 10, 6], [49, -2, 38, 15], [37, -4, 48, 26], [10, -6, 15, 21], [14, -9, 27, 13]),
    pose([.196, -.952, -.237], [-.099, -.26, .961], [20, -8, -8, 11, 6], [46, 1, 35, 22], [42, -2, 36, 22], [7, -4, 35, 19], [15, -8, 27, 12]),
    pose([.373, -.889, -.265], [.032, -.273, .962], [19, 3, -10, 12, 1], [49, 1, 34, 20], [39, -2, 39, 25], [28, -5, 37, 15], [26, -11, 26, 16]),
    pose([.094, -.972, -.215], [-.14, -.226, .964], [25, -4, -9, -5, 5], [41, 5, 41, 19], [40, -2, 39, 23], [10, -4, 30, 17], [21, -11, 29, 12]),
    pose([.443, -.845, -.3], [.131, -.269, .954], [23, 12, -8, 13, 7], [45, -1, 40, 14], [33, -1, 43, 28], [34, -5, 40, 21], [11, -8, 28, 13]),
    pose([.319, -.908, -.273], [.143, -.239, .961], [19, 5, -9, 12, 5], [43, 3, 39, 13], [32, -1, 44, 27], [30, -3, 41, 19], [12, -10, 28, 11]),
    pose([.306, -.943, -.129], [-.028, -.145, .989], [21, 4, -9, 12, 7], [48, 3, 40, 15], [41, -1, 38, 26], [21, -5, 38, 21], [15, -9, 27, 14]),
    pose([.389, -.919, -.057], [.125, -.008, .992], [20, 8, -8, 11, 8], [49, -2, 45, 17], [36, -4, 48, 31], [21, -6, 38, 21], [6, -9, 27, 15]),
    pose([-.031, -.998, -.046], [.009, -.047, .999], [24, 21, -9, 13, 7], [36, 4, 33, 12], [30, -1, 41, 22], [30, -4, 41, 18], [22, -10, 28, 12]),
    pose([.258, -.965, -.044], [.285, .033, .958], [23, 7, -9, 12, 7], [39, -1, 43, 20], [24, -3, 58, 27], [21, -5, 39, 21], [5, -10, 27, 14]),
    pose([.149, -.982, .116], [.112, .133, .985], [24, 25, -8, 12, 5], [35, 6, 43, 21], [27, 1, 49, 30], [34, -3, 42, 19], [24, -10, 28, 15])],
  pinch: pose([.295, -.945, .141], [.224, .212, .951], [17, 20, -4, 6, 5], [51, 4, 36, 20], [38, -1, 51, 28], [30, -1, 42, 23], [39, -1, 4, 2]),      // grips a string to pull it: the five fingertips in a row along it, thumb and little finger press from the player's side, the three others from the far side
  bare: pose([-.44, -.82, -.38], [.31, -.50, .81], [15, 7, 4, 24, 5], [11, -4, 24, 14], [23, -6, 26, 12], [17, -2, 30, 10], [-4, -3, 28, 16]),      // plucks with the fingertip, without a pick: the hand hangs from a high wrist [measured: the middle of seven plucks of one player]
  // Holds a bridge to move it, one hand for each string, from the far one to the near one. Low, the thumb on the right side, index and middle finger beside each other on the left [seen from three cameras, and taught]. The fingers go down through the gaps between the strings. HOLDS: where the fingertips are at the bridge. Looked for by computer: an easy wrist, no finger crossed with or in another one, nothing of hand and forearm in a string or a bridge, in all tunings of the game
  grip: [pose([.401, -.604, -.689], [-.259, -.796, .547], [2, 22, -13, 41, 16], [36, 1, 37, 11], [30, -1, 57, 40], [34, -4, 40, 20], [24, -10, 28, 14]),
    pose([.546, -.511, -.664], [.03, -.78, .625], [15, 19, -1, 26, 9], [28, -1, 43, 28], [32, -2, 56, 28], [35, -5, 40, 20], [29, -17, 30, 15]),
    pose([.337, -.629, -.701], [-.12, -.767, .631], [18, 10, -12, 13, 16], [38, 1, 37, 15], [45, -1, 46, 32], [27, -3, 36, 19], [24, -10, 28, 14]),
    pose([.318, -.698, -.641], [.053, -.662, .747], [18, 11, -13, 13, 16], [40, 0, 32, 13], [42, -2, 49, 30], [25, -4, 34, 20], [24, -10, 29, 14]),
    pose([.334, -.724, -.603], [.008, -.638, .77], [18, 11, -12, 14, 16], [39, 0, 34, 14], [42, -2, 50, 26], [25, -3, 36, 19], [24, -10, 28, 14]),
    pose([.275, -.854, -.442], [.094, -.434, .896], [17, 12, -11, 12, 15], [43, 2, 29, 14], [43, 0, 51, 34], [27, -2, 36, 20], [24, -10, 28, 14]),
    pose([.311, -.849, -.427], [.043, -.437, .899], [18, 10, -9, 13, 16], [39, 0, 35, 12], [43, -2, 48, 30], [25, -4, 36, 20], [23, -10, 28, 14]),
    pose([.279, -.824, -.493], [.302, -.413, .86], [17, 9, -3, 16, 4], [43, -5, 34, 18], [34, -6, 48, 30], [29, -8, 40, 20], [27, -17, 29, 14]),
    pose([.246, -.886, -.392], [.387, -.281, .878], [18, 11, -9, 12, 2], [40, 1, 39, 17], [32, -1, 52, 34], [29, -2, 40, 20], [25, -12, 28, 14]),
    pose([.151, -.947, -.284], [.472, -.184, .862], [16, 7, -11, 12, 5], [35, -2, 44, 16], [51, -5, 21, 15], [33, -8, 40, 20], [24, -11, 28, 14]),
    pose([.133, -.978, -.164], [.354, -.107, .929], [14, 9, -10, 19, 1], [41, -4, 40, 15], [34, -6, 54, 28], [36, -8, 40, 20], [14, -10, 28, 14]),
    pose([.121, -.991, -.059], [.416, -.003, .909], [13, 11, -10, 18, 1], [43, -1, 40, 17], [35, -3, 57, 27], [35, -5, 40, 20], [24, -10, 28, 14]),
    pose([.148, -.986, -.077], [.524, .012, .852], [17, 14, -9, 14, 6], [32, 1, 47, 25], [36, -1, 49, 22], [34, -4, 40, 20], [24, -10, 28, 14])],
  graze: pose([.48, -.87, -.10], [.02, -.12, .99], [8, 18, 0, 8, 8], [24, 3, 12, 5], [20, 0, 18, 8], [22, -2, 20, 10], [24, -6, 18, 8]),      // touches a string for a harmonic
};
// In millimetres from the middle of the bridge's foot, for each string: thumb [towards the player, up], index finger [towards the player, up], middle finger [to the left, towards the player, up].
export const HOLDS = [[11, 18.3, -12, 25.7, 17.2, 5.1, 33.3], [11, 23.3, -10.2, 25, 18.3, 7.1, 29.5], [2.3, 34.9, -3.3, 28.1, 18.4, 14.8, 37.1], [2.8, 40, -3.5, 29.3, 18.3, 14.7, 37], [2.8, 38.5, -3.4, 29, 18.3, 14.8, 37.1], [2.5, 40.4, -5, 29.2, 18.9, 14.3, 38], [2.9, 40.4, -3.5, 29.6, 18.6, 15, 36.8], [8.8, 38.8, 12, 26, 24.9, 18.4, 26.5], [11, 41.7, 12, 28.9, 25.1, 18.2, 29.2], [10.7, 46, 12, 27.7, 20.4, 24, 12.2], [11, 41.1, 12, 26.3, 24.5, 18.7, 25.9], [11, 41.2, 12, 26.9, 24.4, 18.8, 25.8], [10.4, 38, 5.6, 26, 21, 17.9, 17.9]].map(r => r.map(v => v / 1000));
// The hands to choose from. size: against SIZE, with everything on the hand; poses: its own ways to play. The large one was measured on another player whom three cameras show at once, so no finger had to be guessed (reports/Hands on the big screen.md). It plucks with index and middle finger from flatter, straighter fingers, and presses with straight ones, square to the strings.
export const HANDS = { first: { size: 1, poses: POSES }, large: { size: .98 / SIZE, poses: { ...POSES,
  thumb: pose([.233, -.94, -.248], [-.266, -.307, .914], [51, 14, -40, -25, -40], [34, -9, 45, 25], [33, -10, 54, 30], [43, -1, 35, 20], [41, -7, 17, 10]),
  index: pose([.498, -.857, -.133], [-.295, -.312, .903], [10, -6, 3, 21, 10], [22, -5, 19, 10], [-10, -4, 46, 27], [16, 3, 11, 8], [20, -7, 10, 7]),
  middle: pose([.539, -.814, -.218], [-.254, -.403, .879], [11, -5, 4, 22, 11], [3, 6, 47, 28], [12, 5, 18, 11], [22, 13, 9, 7], [25, -6, 3, 3]),
  near: pose([.307, -.938, -.158], [-.397, -.277, .875], [46, 28, -41, -12, -28], [56, -10, 24, 13], [57, -11, 48, 28], [43, -1, 35, 20], [41, -7, 16, 10]),
  far: pose([.301, -.94, -.158], [-.384, -.271, .883], [44, 29, -40, -13, -29], [51, -3, 14, 10], [58, -5, 49, 28], [43, -1, 35, 20], [41, -7, 16, 10]),
  open: pose([.301, -.942, -.152], [-.364, -.26, .894], [47, 26, -40, -11, -37], [50, 9, 48, 28], [38, 8, 17, 10], [43, 0, 35, 20], [41, -7, 16, 10]),
  wide: pose([.404, -.898, -.175], [-.257, -.295, .92], [12, 49, -17, -11, -13], [1, 12, 48, 28], [19, 11, 14, 10], [20, 3, 19, 12], [28, -13, 19, 12]),
  roll: pinched(pose([.619, -.785, -.022], [-.374, -.319, .871], [11, 25, -45, 54, -29], [29, 14, 44, 32], [-10, 4, 44, 25], [-2, 4, 33, 19], [-1, 3, 47, 27])),
  cross: across(pose([.145, -.984, -.105], [-.563, -.169, .809], [12, 12, 0, 14, 8], [38, 14, -1, -1], [21, 14, 10, 5], [45, 0, 55, 30], [50, -4, 50, 28])),
  cross2: across(pose([.307, -.944, -.123], [-.682, -.308, .663], [12, 12, 0, 14, 8], [46, 13, 0, -1], [27, 12, 0, 0], [45, 0, 55, 30], [50, -4, 50, 28])),
  cross3: across(pose([.424, -.875, -.234], [-.652, -.474, .592], [12, 12, 0, 14, 8], [45, 9, 9, -1], [20, 9, 0, -1], [45, 0, 55, 30], [50, -4, 50, 28])),
  side: [pose([.022, -.955, -.295], [-.981, -.078, .176], [12, 14, 0, 14, 8], [-6, -18, 13, 5], [-6, -18, 14, 4], [78, -8, 92, 48], [80, -10, 88, 46]), pose([.106, -.944, -.313], [-.978, -.155, .139], [12, 14, 0, 14, 8], [-6, -18, 12, 3], [-6, -18, 12, 2], [78, -8, 92, 48], [80, -10, 88, 46]), pose([.188, -.776, -.602], [-.959, -.277, .058], [12, 14, 0, 14, 8], [-6, -7, 9, 0], [-5, -19, 10, 0], [78, -8, 92, 48], [80, -10, 88, 46])],
  rub: [pose([-.45, -.807, -.383], [-.586, -.058, .809], [12, 14, 0, 14, 8], [12, -21, 29, 11], [-7, -23, 46, 45], [78, -8, 92, 48], [80, -10, 88, 46]), pose([-.25, -.778, -.576], [-.798, -.172, .578], [12, 14, 0, 14, 8], [11, -20, 21, 4], [-7, -22, 38, 35], [78, -8, 92, 48], [80, -10, 88, 46]), pose([-.085, -.637, -.766], [-.89, -.297, .346], [12, 14, 0, 14, 8], [9, -19, 14, 0], [-7, -20, 28, 24], [78, -8, 92, 48], [80, -10, 88, 46])],
  pinch: pose([.24, -.971, .009], [.152, .046, .987], [17, 10, -1, 7, 1], [33, 6, 51, 28], [25, 4, 60, 33], [20, 4, 48, 26], [35, 3, 3, 2]),
  rest: pose([.48, -.86, -.19], [-.15, -.29, .94], [28, 2, 4, 27, 5], [22, -13, 42, 22], [20, -5, 40, 18], [26, 0, 30, 10], [29, 0, 33, 17]),
  flat: pose([.35, -.93, .15], [.26, .25, .93], [8, -5, 3, 9, 5], [12, 4, 18, 17], [5, 3, 15, 17], [5, 7, 12, 7], [13, 4, 10, 8]),
} } };

// ---- how deep to press ---- [calculated from the string that sounds, koto-model.js] A pushed string goes round a longer way, so it is stretched, over its whole length, because it slides on its bridge. a: metres from the bridge to the first finger, b: from the last finger to the left end.
export const pressDepth = (semis, a, b) => semis > 0 ? Math.sqrt(2 * GEOM.total * STRING.tension * (2 ** (semis / 6) - 1) / (STRING.E * Math.PI * STRING.diameter ** 2 / 4) / (1 / a + 1 / b)) : 0;

// and with which force, in newtons: the tension of the stretched string on both sides of the fingers. About 37 for a half tone, 61 for a whole one, 87 for one and a half; HEAVY: 1 for posture.js
export const pressForce = (semis, a, b) => { const d = pressDepth(semis, a, b); return STRING.tension * 2 ** (semis / 6) * d * (1 / a + 1 / b); }, HEAVY = 61;

const solve = (A, b) => { const n = b.length, m = A.map((r, i) => [...r, b[i]]); for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) { const q = m[k][i] / m[i][i]; for (let j = i; j <= n; j++) m[k][j] -= q * m[i][j]; } const x = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let v = m[i][n]; for (let j = i + 1; j < n; j++) v -= m[i][j] * x[j]; x[i] = v / m[i][i]; } return x; };      // the matrix is symmetric and never singular

// ---- the bones ---- rig: from hand.bin.gz. A frame is [origin, x, y, z].
const frame = (F, off, m) => { const at = p => add(add(add(F[0], F[1], p[0]), F[2], p[1]), F[3], p[2]), turn = c => [0, 1, 2].map(i => F[1][i] * c[0] + F[2][i] * c[1] + F[3][i] * c[2]); return [at(off), ...m.map(turn)]; };      // m: three columns
const mul = (A, B) => B.map(b => [0, 1, 2].map(i => A[0][i] * b[0] + A[1][i] * b[1] + A[2][i] * b[2]));
const Rx = a => { const c = Math.cos(a), s = Math.sin(a); return [[1, 0, 0], [0, c, s], [0, -s, c]]; }, Ry = a => { const c = Math.cos(a), s = Math.sin(a); return [[c, 0, -s], [0, 1, 0], [s, 0, c]]; }, Rz = a => { const c = Math.cos(a), s = Math.sin(a); return [[c, s, 0], [-s, c, 0], [0, 0, 1]]; };
const HOME = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1]];
export function skeleton(rig, size = 1) {      // size: see HANDS
  const K = SIZE * size, off = rig.off.map(o => o.map(v => v * K)), rot = rig.rot.map(m => [0, 1, 2].map(j => m.map(r => r[j]))), tips = rig.tips.map(o => o.map(v => v * K)), worn = Object.fromEntries(FINGERS.map(n => [n, Object.fromEntries(Object.entries(WORN[n]).map(([k, v]) => [k, v * size]))]));
  const bend = (f, a) => f ? [mul(Rz(a[1]), Ry(a[0])), Ry(a[2]), Ry(a[3])] : [mul(mul(Rz(a[1]), Ry(a[0])), Rx(a[2])), Ry(a[3]), Ry(a[4])], own = f => f ? [1 + 4 * f, 5 + 4 * f] : [0, 5];
  const finger = (f, a) => { let F = HOME; return bend(f, a).map((m, k) => F = frame(F, off[1 + 3 * f + k], mul(rot[1 + 3 * f + k], m))); };
  // where a finger touches: the edge of its pick, or the pad of a bare finger
  const touch = (F, f, pick) => { const P = pick && worn[FINGERS[f]], p = P ? [P.edge - .0015, CORNER[f] * (P.W / 2 - .0015), -(P.R * .93 + P.T / 2)] : [tips[f][0] * .86, 0, -.0065 * K]; return add(add(add(F[0], F[1], p[0]), F[2], p[1]), F[3], p[2]); };
  const block = (F, c, h) => ({ c: add(add(add(F[0], F[1], c[0]), F[2], c[1]), F[3], c[2]), u: [F[1], F[2], F[3]], h }), solid = (f, a) => { const P = worn[FINGERS[f]], F = finger(f, a.slice(...own(f))).at(-1); return [block(F, [P.edge - P.L / 2, 0, -(P.T / 2 + P.R * .93)], [P.L / 2, P.W / 2, P.T / 2]), block(F, [.012 * size, 0, 0], [.013 * size, P.R, .9 * P.R])]; };      // the plate of its pick, and the end of the finger with the ring
  const S = { own, size, bones: a => [HOME, ...[0, 1, 2, 3, 4].flatMap(f => finger(f, a.slice(...own(f))))], tip: (a, f, pick) => touch(finger(f, a.slice(...own(f))).at(-1), f, pick),
    // Bends one finger so that it touches the point p of its hand; gives the angles. along: the direction of the string in the hand; then the finger also turns its pick so that the string lies in the plane of the plate, and keeps the angle to it.
    reach(a, f, p, pick, most = 14, along = null) {
      const [i0, i1] = own(f), start = a.slice(i0, i1), set = q => [...a.slice(0, i0), ...q, ...a.slice(i1)], tight = pick && along, free = f ? tight ? [0, 1, 2, 3] : [0, 1, 2] : tight ? [0, 1, 2, 3, 4] : [0, 1, 3], low = f ? [-.4, ASIDE[f - 1][0], 0, .1] : [-.45, -.55, -.75, -.5, -.75], high = f ? [1.25, ASIDE[f - 1][1], 1.35, .85] : [1.05, .85, .8, 1.05, .9];
      const full = q => { const w = [...q]; if (f && !tight) w[3] = start[3] + .5 * (w[2] - start[2]); return w; }, turn = tight ? dot(finger(f, start).at(-1)[1], along) : 0;
      const miss = q => { const F = finger(f, full(q)).at(-1), at = touch(F, f, pick), e = [at[0] - p[0], at[1] - p[1], at[2] - p[2]]; if (tight) e.push(.02 * dot(F[3], along), .006 * (dot(F[1], along) - turn)); if (tight && f) e.push(.004 * (q[3] - start[3] - .5 * (q[2] - start[2]))); return e; };
      let q = [...start]; const PULL = tight ? 4e-6 : 0, STIFF = tight ? 1e-5 : 6e-5; for (let n = 0; n < most; n++) {
        const e = miss(q); if (Math.hypot(e[0], e[1], e[2]) < 4e-4 && (!tight || n > 1 && Math.abs(e[3]) < .001)) break; const J = free.map(k => { const w = [...q]; w[k] += .01; return miss(w).map((v, i) => (v - e[i]) / .01); });
        const by = solve(J.map((r, i) => J.map((c, j) => r.reduce((s, v, k) => s + v * c[k], 0) + (i === j ? STIFF + PULL : 0))), J.map((r, i) => -r.reduce((s, v, k) => s + v * e[k], 0) - PULL * (q[free[i]] - start[free[i]]))); free.forEach((k, i) => { q[k] = clamp(q[k] + clamp(by[i], -.5, .5), Math.min(low[k], start[k]), Math.max(high[k], start[k])); });
      }
      return set(full(q));
    },
    // Picks do not pass through each other, nor through the other fingers. Bends fingers aside until there is a little air; plays: the fingers that touch a string, which give way least. gap(a): the least distance, below 0 inside each other.
    apart(a, plays = []) {
      const q = [...a], i = plays.includes(1), m = plays.includes(2), lack = -.02 - q[6] + q[10]; if (lack > 0) { q[6] += i === m ? lack / 2 : m ? lack : 0; q[10] -= i === m ? lack / 2 : i ? lack : 0; }      // index and middle finger lie side by side, like a fan, and never crossed
      const B = [0, 1, 2].map(f => solid(f, q)); for (let n = 0; n < 14; n++) {
        let worst = null; for (const [f, g] of [[0, 1], [0, 2], [1, 2]]) for (const [i, j, air] of [[0, 0, .0024], [0, 1, .001], [1, 0, .001]]) { const e = gap(B[f][i], B[g][j]) - air; if (e < -5e-5 && (!worst || e < worst.e)) worst = { e, f, g, i, j, air }; } if (!worst) break;
        const { e, f, g, i, j, air } = worst, J = []; for (const k of [f, g]) for (const m of k ? [0, 1, 2] : [0, 1, 3]) { const at = own(k)[0] + m, was = q[at]; q[at] += .01; const C = solid(k, q), d = ((k === f ? gap(C[i], B[g][j]) : gap(B[f][i], C[j])) - air - e) / .01; q[at] = was; J.push([at, d, (plays.includes(k) ? .08 : 1) * (f === 1 ? [.15, 2, .1][m] : m === 1 ? .7 : 1), k, m]); }
        const sum = J.reduce((s, [, d, w]) => s + w * d * d, 0); if (sum < 1e-9) break; for (const [at, d, w, k, m] of J) q[at] = clamp(q[at] + clamp(-1.1 * e * w * d / sum, -.12, .12), k ? [-.5, ASIDE[k - 1][0], 0][m] : [-.5, -.55, 0, -.5][m], k ? [1.4, ASIDE[k - 1][1], 1.4][m] : [1.1, .8, 0, 1][m]); B[f] = solid(f, q); B[g] = solid(g, q);
      } return q; },
    gap: a => { const B = [0, 1, 2].map(f => solid(f, a)); return Math.min(...[[0, 1], [0, 2], [1, 2]].flatMap(([f, g]) => [gap(B[f][0], B[g][0]), gap(B[f][0], B[g][1]), gap(B[f][1], B[g][0])])); } }; return S;
}
// Two boxes { c: middle, u: directions, h: half sizes }: how far they are apart, or how deep one is in the other (below 0).
const gap = (A, B) => { const d = add(B.c, A.c, -1); let most = -1; const look = n => { const l = Math.hypot(...n); if (l < 1e-3) return; let r = Math.abs(dot(d, n)); for (let k = 0; k < 3; k++) r -= Math.abs(dot(A.u[k], n)) * A.h[k] + Math.abs(dot(B.u[k], n)) * B.h[k]; if (r / l > most) most = r / l; }; A.u.forEach(look); B.u.forEach(look); for (const p of A.u) for (const q of B.u) look(cross(p, q)); return most; };

// ---- a hand on its way ---- 30 numbers: place of the wrist, pointing, back, angles. Each follows its goal without swinging over; w: how fast (1/s).
const pack = (T, f, d, a) => [...T, ...f, ...d, ...a];
export const placed = (v, left) => { const x = unit(v.slice(3, 6)), d = v.slice(6, 9), z = unit(add(d, x, -dot(d, x))), y = cross(z, x); return [v.slice(0, 3), x, left ? y.map(q => -q) : y, z]; };      // the frame of the wrist
// How fast a hand can be: metres per second, and per second squared. Measured in five videos of one player, 29 000 pictures (reports/Hands on the big screen.md): right hand hardly over 1 m/s, the left one up to 1.6 in leaps of 30 cm; 5 cm take at least .12 s, 10 cm .2 s. BEND: radians per second for a joint, TURN: for the whole hand.
export const FAST = { right: [1.0, 14], left: [1.5, 12] }, BEND = 13, TURN = 7;
export const least = (d, [V, A]) => d < V * V / A ? 2 * Math.sqrt(d / A) : d / V + V / A;      // the shortest time for a way of d metres
function follower(limit) {
  let x = null, v = null, last = 0; return { get now() { return x; }, step(goal, w, ms) {
    if (!x) { x = [...goal]; v = goal.map(() => 0); last = ms; return x; } const dt = clamp((ms - last) / 1000, 0, .1); if (!dt) return x; last = ms; const e = Math.exp(-w * dt); for (let i = limit ? 3 : 0; i < x.length; i++) { const d = x[i] - goal[i], k = (v[i] + w * d) * dt, was = x[i], most = limit ? (i < 9 ? TURN : BEND) * dt : 1e9; x[i] = goal[i] + (d + k) * e; v[i] = (v[i] - w * k) * e; if (Math.abs(x[i] - was) > most) { x[i] = was + Math.sign(x[i] - was) * most; v[i] = Math.sign(x[i] - was) * most / dt; } }
    // the wrist speeds up and slows down no faster than an arm can, and so sets out in time to stop at its goal
    if (limit && dt) { const [V, A] = limit, n = Math.ceil(dt / .003), h = dt / n; for (let i = 0; i < n; i++) { const to = [goal[0] - x[0], goal[1] - x[1], goal[2] - x[2]], d = Math.hypot(...to) || 1e-9, go = Math.min(V, Math.sqrt(1.5 * A * d), .6 * w * d) / d, by = to.map((q, k) => q * go - v[k]), much = Math.hypot(...by), k = Math.min(1, A * h / (much || 1), 4 * w * h); for (let j = 0; j < 3; j++) { v[j] += k * by[j]; x[j] += h * v[j]; } } }
    return x; } };
}

// ---- which finger ---- The cheapest way through all notes: a finger that already lies near the string, or the whole hand in the time there is. events: [{ t, ways: [{ cost, ... }] }], way(a, b): metres the hand has to go between two of them.
const EASY = d => d < .004 ? 0 : .05 + 3.3 * d;      // seconds in which players go d metres without hurry
export function fingering(events, way) {
  let last = null; const back = []; events.forEach(({ t, ways }, i) => { const from = ways.map(b => { let best = 0, least = 0; if (last) { least = 1e9; events[i - 1].ways.forEach((a, k) => { const c = last[k] + Math.min(40, (EASY(way(a, b)) / Math.max(.08, t - events[i - 1].t)) ** 2); if (c < least) { least = c; best = k; } }); } return [least + b.cost, best]; }); back.push(from.map(q => q[1])); last = from.map(q => q[0]); });
  const out = []; let k = last ? last.indexOf(Math.min(...last)) : 0; for (let i = events.length - 1; i >= 0; i--) { out[i] = events[i].ways[k]; k = back[i][k]; } return out;
}

// ---- where the little finger rests ---- Between any two strings on the end bridge there is a place for it: k = 0 between the 1st and the 2nd string, -1 outside the 1st. While single notes are plucked it stays there as long as the plucked string is not too far and not too near.
// LEAN: how many strings nearer to the player the plucking finger is, [least, best, most], measured in two lessons (reports/Hands on the big screen.md).
export const LEAN = [[1, 2.6, 4.2], [-.9, -.1, 1.4], [-2, -1.2, 0]], GAPS = Array.from({ length: 13 }, (_, i) => i - 1);
export const rested = k => { const x = GEOM.headX - .005, a = clamp(k, 0, 11), [p, q] = [a, a + 1].map(s => onString(s, .5, x)), u = k + .5 - a; return p.map((v, i) => v + u * (q[i] - v)); };
const lean = (items, k) => { let c = 0; for (const { s, f } of items) { if (!LEAN[f]) return 1e3; const [lo, best, hi] = LEAN[f], d = s - k - .5; if (d < lo || d > hi) return 1e3; c += ((d - best) / 1.5) ** 2; } return c; };
// events: [{ t, items: [{ s, f }] or nothing where it cannot rest }]. Gives a place, or null, for each: the cheapest way through all of them; NO: the price of not resting, MOVE: of another place, more so in a hurry.
export function resting(events, NO = 3, MOVE = 2.5) {
  const all = [null, ...GAPS]; let last = null; const back = events.map(({ t, items }, i) => { const dt = i ? t - events[i - 1].t : 9, q = all.map(k => { const own = k === null ? NO : items ? lean(items, k) : 1e3; let best = 0, least = 0; if (last) { least = 1e9; last.forEach((c, m) => { const v = c + (all[m] === k ? 0 : (k === null ? .3 : MOVE) * (dt < .3 ? 2 : 1)); if (v < least) { least = v; best = m; } }); } return [own + least, best]; }); last = q.map(v => v[0]); return q.map(v => v[1]); });
  const out = []; let m = last ? last.indexOf(Math.min(...last)) : 0; for (let i = events.length - 1; i >= 0; i--) { out[i] = all[m]; m = back[i][m]; } return out;
}

// ---- when the hand floats ---- Measured on two players of a duet (reports/Hands on the big screen.md): the hand of a calm melody rests on the bridge nearly all the time; the hand of a lively part lands with a stroke, lifts again soon after it and floats to the next one.
// FLY: s that it needs between two notes, strings from which a leap lifts it, strings per second that make a passage lively. UP: how far it floats towards the left, how high it goes, and by what angle the fingers open; the palm stays level. OFF, DOWN: s after a stroke when it lifts, and before the next one when it comes down.
export const FLY = { least: .30, leap: 3, lively: 3.4 }, UP = [.028, .009, .17], OFF = .08, DOWN = .12;
// events: [{ t, k, y }]: when, the place of the little finger, and where the hand is, in strings; nothing for y: a movement of its own. Gives for each: how far it floats before it, 0 to 1.
export function flights(events) {
  const way = events.map((e, i) => { const l = events[i - 1]; return l && e.y != null && l.y != null ? Math.abs(e.y - l.y) : 0; }), busy = events.map(({ t }) => events.reduce((n, e, j) => n + (Math.abs(e.t - t) <= 2 ? way[j] : 0), 0) / 4);
  return events.map((e, i) => { const l = events[i - 1], gap = l ? e.t - l.t : 0; return !l || e.y == null || l.y == null || gap < FLY.least || gap > AHEAD || !(e.k !== l.k || e.k === null || way[i] >= FLY.leap || busy[i] > FLY.lively) ? 0 : clamp((gap - .15) / .35, .3, 1); });
}

// Plan with wall-clock intervals, including at changed playback speeds.
// The two hands share a plan, never the state of a blossom or a note.
const plain = b => !b.roll && !b.slide && !b.rub, left_ = b => b.bare && b.bare !== 'right';
const NEAR = GEOM.stringPitch;
const atBridge = (m, t) => t > m.t - 1.6 && t < m.t + m.end + .4;
export function rightPlan(of, speed = 1, moves = []) {
  const events = [], right = new Map(), split = new Map();
  const busy = of.filter(b => b.push || b.pull || b.bell || left_(b));
  let lastSplit = -Infinity;
  for (const b of of) {
    if (left_(b)) continue;
    const t = b.t / speed, prev = events.at(-1);
    if (prev && Math.abs(t - prev.t) < .03 && plain(b) && plain(prev.b[0]) && !!b.bare === !!prev.b[0].bare)
      prev.b.push(b);
    else events.push({ t, b: [b] });
  }
  for (const e of events) {
    const b = e.b[0];
    e.free = plain(b) && !b.bare;
    const court = b.notes[0]?.court;
    if (COURT.has(court)) e.court = court;
    const notes = e.free ? e.b.flatMap(q => q.notes.map(n => n.s)) : [b.lane];
    e.strings = [...new Set(notes)].sort((a,b) => a-b);
    const canSplit = e.free && !deal(notes) && e.t - lastSplit > .35 && !moves?.some(m => atBridge(m, b.t)) && !busy.some(q => {
      const dt = e.t - q.t / speed, bend = q.push ?? q.pull;
      return dt > -.5 && dt < .5 + (bend?.end ?? q.end ?? 0) / speed;
    });
    const { right: strings, left } = chord(notes.length ? notes : [b.lane], canSplit);
    if (left != null) {
      lastSplit = e.t;
      for (const q of e.b) split.set(q, [{ s: left, f: 1 }]);
    }
    const items = deal(strings) ?? deal([b.lane]), first = items[0], s = first.s;
    e.omitted = notes.filter(s => !items.some(q => mine(q, s)));
    // Range of thumb positions while a finger plays. A sweep finishes
    // at its last string, so use that exit when costing the next reach.
    const way = (f, cost) => ({ cost, items: [{ ...first, f }], y: f ? [s + 3, s + 8] : [s, s] });
    if (e.strings.length === 2 && e.strings[1]-e.strings[0] <= 2 && e.b.some(x => x.notes.some(n => n.gesture === 'pinch'))) {
      e.ways = [{cost: 0, items: [{s,f:0},{s:e.strings[0],f:1}], y:[s,s]}];
    } else if (b.bare) e.ways = [way(3, 0)];
    else if (!e.free || items.length > 1) {
      const end = b.slide?.to ?? s;
      e.ways = [{ cost: 0, items, y: [s, s], exit: [end, end] }];
    } else if (first.over !== undefined) e.ways = [way(2, 0), way(0, .3)];
    else e.ways = [way(0, 0), way(1, .5), way(2, .4)];
  }
  const sequence = strokes(events, speed), figures = matchFigures(sequence);
  const timed = [];
  figures.forEach((step, i) => {
    if (!step) return;
    const { e } = sequence[i], s = step.strings.at(-1), f = step.f;
    step.item = step.strings.length === 2 ? { s, f, over: step.strings[0] } : { s, f };
    step.next = step.exit === 'through' ? figures[i+1] : null;
    step.end = figures[i+step.length-1-step.index].strings.at(-1);
    step.start = figures[i-step.index].strings[0];
    if (step.length > 1) {
      step.other = figures[i-step.index+1].strings[0];
      step.partner = Math.max(figures[i-step.index].f, figures[i-step.index+1].f);
    }
    sequence[i].step = step;
    timed.push(step);
    (e.steps ??= []).push(step);
    if (e.steps.length === 1 && e.free) {
      e.ways = [{cost: 0, items: [step.item], y: f ? [s+3,s+8] : [s,s]}];
    }
  });
  const choices = fingering(events, (a, b) => {
    const y = a.exit ?? a.y;
    return NEAR * Math.max(0, y[0] - b.y[1], b.y[0] - y[1]);
  });
  events.forEach((e, i) => {
    e.items = choices[i].items;
    e.kind = technique(e.b[0], e.items);
  });
  // In a quick run across the strings the hand travels, tapped or slid: the little finger has no place to rest.
  const still = e => e.free && !e.steps?.some(q => q.length > 3 && (q.name === 'hikiren' || q.name === 'nagashizume'));
  const rests = resting(events.map(e => ({ t: e.t, items: still(e) && e.items.length < 3 && !(e.b[0].place >= .075) ? e.items : null })));
  const ups = flights(events.map((e, i) => ({ t: e.t, k: rests[i],
    y: still(e) ? e.items.reduce((n, { s, f }) => n + s + (f ? 5.5 : 0), 0) / e.items.length : null })));
  events.forEach((e, i) => {
    const next = events[i + 1], dt = next ? next.t - e.t : Infinity;
    const exit = e.b[0].slide?.to ?? e.items[0].s;
    const delta = next ? next.items[0].s - exit : 0;
    const change = transition(e.kind, next?.kind, dt, delta, e.b[0].slide?.dir, next?.items[0].f);
    const prepare = e.free && next?.free && canPrepare(e.items, next.items, dt);
    const items = prepare ? [...e.items, ...next.items].sort((a, b) => a.f - b.f) : e.items;
    const courtStart = !!e.court && e.court !== events[i-1]?.court;
    const courtEnd = !!e.court && e.court !== next?.court;
    if (courtEnd && e.steps) e.steps.at(-1).courtEnd = true;
    const motion = { items, steps: e.steps, courtStart, courtEnd, k: rests[i], up: ups[i], change, kind: e.kind, omitted: e.omitted,
      strings: e.items.flatMap(q => q.over === undefined ? [q.s] : [q.s, q.over]) };
    for (const b of e.b) right.set(b, motion);
  });
  return { right, split, timed, sequence };
}

// The score can be long. Search only the narrow matching window,
// breaking ties in favour of the nearest actual onset.
function scheduled(steps, time, s) {
  let lo=0, hi=steps.length;
  while (lo < hi) {
    const mid = (lo+hi) >> 1;
    if (steps[mid].t < time-.115) lo=mid+1; else hi=mid;
  }
  let best = null;
  for (let i=lo; i<steps.length && steps[i].t<=time+.115; i++) {
    const q = steps[i];
    if ((q.strings.includes(s) || !q.strings.length && q.e.strings.includes(s)) && (!best || Math.abs(q.t-time)<Math.abs(best.t-time))) best=q;
  }
  return best?.step;
}

// ---- the two hands of a player ----
// place: { lengths: L, mark: s => where a harmonic is touched }. Then: touch(e, ms) for every touch as phones report it ('p', 'b', 'r', 't', together.js), and at(ms, song) for the two hands now. song: { blossoms, t, speed } or nothing.
const AHEAD = 1.3, EVERY = 175, SAME = 60, STAY = 240, SWING = .01, IDLE = 2600, MID = 6, MISSED = 2, QUIET = 1.2, HELD = 900, QUICK = 130, EACH = 85, ODD = [320, 480];      // AHEAD: seconds before a blossom at which the hand sets out. EVERY: ms between touches of one movement (tremolo, slide). SAME: ms within which strings are plucked together. STAY: how long a pick rests on the next string after its stroke. SWING: how far a finger goes aside after its stroke, in radians. MISSED, QUIET: a player who has let so many notes go by and has touched nothing for so many seconds is away. HELD: ms for which the hand waits at the string of a green blossom for the strokes to begin or go on. QUICK: ms between two touches of one string below which they are a tremolo, even if the next note of the song is on that string too. EACH: ms between the strokes of a tremolo [tremolo.js]. ODD: ms for which the hand stays at a string that the song did not ask for, as a tremolo may begin there, whose strokes come about .25 s after the tap; at least, and at most when no note is due.
// view: up to where the koto is in the picture, metres from its right end
// Moving a bridge [measured on a teacher's left hand, three cameras]: a whole tone is one slide of .4 to .7 s and at the end a last push of a millimetre. at: seconds since it began, long: of the slide; gives how much of the way is done.
export const slid = (at, long = .5) => { const e = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u); return .95 * e(at / long) + .05 * e((at - long - .25) / .13); };
export function createHands(rig, { lengths, mark = s => GEOM.headX + lengths()[s] / 2, view = () => 9, calm = () => false, style = 'square', who = 'first' }) {
  const { size, poses: POSE } = HANDS[who] ?? HANDS.first, S = skeleton(rig, size), P = (s, x) => onString(s, lengths()[s], x), R = follower(FAST.right), L = follower(FAST.left), elbows = [follower(), follower()], weight = follower(), told = { ms: null, hands: null }, right = { group: null, fired: new Map(), t: -1e9, kind: 'rest', side: 1, every: 100, k: null }, left = { kind: 'rest', s: MID, t: -1e9, semis: 0 }, tuner = { on: false, all: new Map(), s: null }, lying = { k: null, at: null, hold: 0, ms: 0 }, turns = new Map();
  // The whole hand so that its first finger touches a point, and the others theirs. touches: [finger, point]
  // Body: the player behind them. The hand turns about the point it touches until its wrist is at ease (posture.js).
  const Body = createPosture({ style }), wrists = [[.06, .01, .19], [.62, .12, .2]];
  // The palm hangs from the arm and lies along the strings below it: over the far strings, which fall away from the player, it goes down to the fingers, over the near ones hardly. Measured on two players: the slope of the strings under the middle of its fingers, and 9 degrees more.
  // Where along the strings the right hand plucks, metres: at the rings, or wherever the player's finger last touched a string on the phone. The little finger only reaches the end bridge near the rings; further left the hand floats [measured: from about 7.5 cm on].
  let AT = RING; const near = () => AT < RING + .02, reached = (s, place) => place === undefined ? RING : clamp(GEOM.headX + place, GEOM.headX + .02, Math.max(RING, Math.min(seatOf(s, lengths()[s]).x - .035, GEOM.headX + .75)));
  const HANG = 9 / 57.3, slope = y => { const at = clamp(MID + y / .0175, .5, 11.5), a = P(Math.floor(at - .5), AT), b = P(Math.floor(at - .5) + 1, AT), k = Math.floor(at - .5) + 1, c = P(Math.min(12, k + 1), AT), q = (a, b) => Math.atan2(b[2] - a[2], b[1] - a[1]), w = at - .5 - Math.floor(at - .5); return k < 12 ? q(a, b) + w * (q(b, c) - q(a, b)) : q(a, b); };
  const under = touches => touches.reduce((n, [f, q]) => n + q[1] + [-.050, .010, .020, 0, 0][f] * (touches.length > 1 ? .5 : 1), 0) / touches.length;      // where the middle of the three plucking fingertips is
  const ABOUT = [.5, 1.6, 1.6], along = (W, u) => [1, 2, 3].map(i => dot(u, W[i])), course = q => { const at = clamp(MID + q[1] / .0175, 0, 11.999), s = Math.floor(at), k = at - s, d = [s, s + 1].map(i => unit(add(P(i, AT + .03), P(i, AT - .03), -1))); return unit(d[0].map((v, i) => v + k * (d[1][i] - v))); };      // ABOUT: how unwillingly a hand with picks turns: about the string easily, else hardly, so that the picks keep their angle to it. course: the direction of the strings at a place; they rise to their bridges, by 4 to 14 degrees
  const strain = (W, left) => Body.over(Body.arm(left ? Body.trunk(wrists[0], W[0]) : Body.trunk(W[0], wrists[1]), W, !!left));      // how far a wrist is from easy
  const stand = (p, touches, pick, mirror, clear = mirror ? -.004 : .001, k = null) => {
    const u = pick ? course(touches[0][1]) : null; if (pick) { const by = cross([1, 0, 0], u); if (!p.across) p = { ...p, f: Body.spin(p.f, by), d: Body.spin(p.d, by) }; if (!p.across) { const h = u.map(v => v * (Math.max(-.03, slope(under(touches)) + HANG) - Math.atan2(-p.f[2], -p.f[1]))); p = { ...p, f: Body.spin(p.f, h), d: Body.spin(p.d, h) }; } }      // the hand goes along with the slope of the strings
    let a = p.a; const [f0, p0] = touches[0], out = S.tip(a, f0, pick), put = r => { const W = placed([0, 0, 0, ...Body.spin(p.f, r), ...Body.spin(p.d, r)], mirror); W[0] = add(add(add(p0, W[1], -out[0]), W[2], -out[1]), W[3], -out[2]); return W; }; let r = p.turn ?? (p.across && strain(put([0, 0, 0])) < .45 ? [0, 0, 0] : Body.ease(put, !!mirror, wrists[mirror ? 0 : 1], pick ? ABOUT : undefined)); let W = put(r), T = W[0];
    const into = q => { const d = add(q, T, -1); return [dot(d, W[1]), dot(d, W[2]), dot(d, W[3])]; }, world = q => add(add(add(T, W[1], q[0]), W[2], q[1]), W[3], q[2]);
    // a wide stretch: the hand turns about its first finger until the other one reaches its string
    let room = pick ? .75 : 3; const wide = touches[1] && (p.stretch ?? (Math.hypot(...add(touches[1][1], p0, -1)) > (pick ? .125 : .05))); if (wide) for (let n = 0; n < 5; n++) { const [f, q] = touches[1], at = add(world(S.tip(pick ? p.a : S.reach(p.a, f, into(q), pick), f, pick)), p0, -1), to = add(q, p0, -1); if (Math.hypot(...add(unit(at), unit(to), -1)) < .03) break; let x = cross(unit(at), unit(to)); const l = Math.hypot(...x), much = Math.min(l, room); if (much < .01) break; room -= much; x = x.map(v => v * much / l); const turned = v => Body.spin(v, x); p = { ...p, f: turned(Body.spin(p.f, r)), d: turned(Body.spin(p.d, r)) }; r = [0, 0, 0]; W = put(r); T = W[0]; }
    // and then only about the line through both, as far as the wrist is easier so
    if (wide && strain(W, mirror) > .03) { const u = unit(add(touches[1][1], p0, -1)); let least = 1e9, best = W; for (let k = -6; k <= 6; k++) { const V = put(u.map((v, i) => r[i] + v * k * .1)), e = strain(V, mirror) + .012 * Math.abs(k); if (e < least) { least = e; best = V; } } W = best; T = W[0]; }
    // Two strings with one hand: it leans to the little finger's side by much the same angle for every distance, so that from one pair to the next only the fingers open and close; not on the farthest strings, where the arm is stretched [measured: 27 degrees for strings 3.5 apart, 34 for 5, and 23 degrees across the koto for both]
    if (pick && touches[1] && !wide && !p.across && p0[1] > -.045) { const d = add(touches[1][1], p0, -1), u = unit(d), want = -(30 + 2 * (Math.hypot(...d) / .0175 - 3.5)) / 57.3, turned = k => put(Body.after(u.map(v => v * k), r)); let best = W, least = 1e9, by = 0; for (let k = -8; k <= 8; k++) { const V = turned(.08 * k), e = Math.abs(Math.atan2(V[3][0], V[3][2]) - want) + .7 * Math.abs(Math.atan2(V[1][0], -V[1][1]) - .4) + 1.5 * strain(V, mirror); if (e < least) { least = e; best = V; by = .08 * k; } } W = best; T = W[0]; r = Body.after(u.map(v => v * by), r); }
    // the hand turns a little about the string it plucks, until the little finger reaches its place on the end bridge; with two strings it also minds that the second finger stays at its own
    if (k !== null) { const rest = rested(k), key = `${touches.map(q => [q[0], ...q[1].map(v => Math.round(300 * v))])} ${k}`; if (!wide) { let u = turns.get(key); if (!u) { const cost = u => { const V = put(r.map((v, i) => v + u[i])), d = add(rest, V[0], -1), g = [1, 2, 3].map(i => dot(d, V[i])), e = Math.hypot(...add(S.tip(S.reach(a, 4, g, false, 4), 4), g, -1)); return Math.max(0, e - .001) / .005 + 4 * u[0] * u[0] + 120 * (u[1] * u[1] + u[2] * u[2]) + 12 * Math.max(0, strain(V, mirror) - .04) + touches.slice(1).reduce((s, [f, q]) => { const t = S.tip(a, f, pick); return s + Math.hypot(...[0, 1, 2].map(i => V[0][i] + V[1][i] * t[0] + V[2][i] * t[1] + V[3][i] * t[2] - q[i])) ** 2 / .012 ** 2; }, 0); }; u = [0, 0, 0]; let c = cost(u); for (let h = .2; h > .04; h /= 2) for (let n = 0, go = c > .02; go && n < 4; n++) { go = false; for (let i = 0; i < 3; i++) for (const q of [h, -h]) { const w = [...u]; w[i] += q; const e = cost(w); if (e < c - 1e-4) { c = e; u = w; go = true; } } } if (turns.size > 600) turns.clear(); turns.set(key, u); } W = put(r.map((v, i) => v + u[i])); T = W[0]; } a = S.reach(a, 4, into(rest)); }
    wrists[mirror ? 1 : 0] = T;
    for (const [f, q] of touches.slice(1)) a = S.reach(a, f, into(q), pick, 14, pick && !p.across ? along(W, u) : null);
    // the other fingers lie on the strings, not in them
    // how much too low a finger is: its tip, and the middle of its last segment, which is 6 mm thick to each side
    const sunk = (a, f) => { const q = S.tip(a, f, pick && f < 3), end = S.bones(a)[3 * f + 3][0]; let most = -1; for (const [c, air] of [[q, clear], [end.map((v, i) => .5 * (v + q[i])), .006], [end, .007]]) { const at = world(c); if (Math.abs(at[1]) > .115 || at[0] < .02) continue; const y = MID + at[1] / .0175; for (const s of new Set([Math.floor(y), Math.ceil(y)])) if (s >= 0 && s < 13 && Math.abs(y - s) < .7) most = Math.max(most, P(s, at[0])[2] + air - at[2]); } return most; };
    for (let f = 0; f < 5; f++) if (!(p.own && f) && !touches.some(q => q[0] === f) && !(f === 4 && k !== null)) { let up = sunk(a, f); if (up <= 0) continue; a = [...a]; const m = S.own(f)[0]; for (let n = 0; n < 5 && up > 3e-4; n++) { a[m] = Math.max(-.5, a[m] - clamp(up / .075, 0, .3)); up = sunk(a, f); } }
    return pack(T, W[1], W[3], pick && !p.pinch ? S.apart(a, touches.map(q => q[0])) : a);
  };
  // A slow stroke of the thumb, measured on two players: the hand draws back a little before it and goes forward with it, over its fingertips, which stay where they lie.
  const BACK = .003, FORTH = .007, rocked = (v, { s }, way, thumb) => { const n = P(Math.max(0, s - 1), AT), o = P(Math.max(1, s), AT), u = unit(add(n, o, -1)), W = placed(v), V = placed([...add(v.slice(0, 3), u, way), ...v.slice(3)]); let a = v.slice(9); const go = (f, at, line) => { const d = add(at, V[0], -1); a = S.reach(a, f, [1, 2, 3].map(i => dot(d, V[i])), f < 3, 14, line); }; for (const f of [1, 2, 3]) { const q = S.tip(v.slice(9), f, f < 3); go(f, add(add(add(W[0], W[1], q[0]), W[2], q[1]), W[3], q[2]), null); } go(0, thumb, along(V, course(thumb))); return [...V[0], ...v.slice(3, 9), ...S.apart(a, [0])]; };
  const lifted = (v, h) => { const w = [...v]; w[2] += h; return w; };

  const hit = (g, fired) => fired.has(g.s) || g.over !== undefined && fired.has(g.over);
  const LIES = [[-.037, .056], [0, 0], [.023, -.005], [.040, .011]].map(q => q.map(v => v * size)), CAN = [.030, .012, .016, .016].map(v => v * size);      // LIES: where the fingers of the left hand lie, from its index finger; CAN: how far each reaches from there
  let plan = {};
  const planned = song => {
    const of = song.blossoms, key = lengths().join(), speed = song.speed || 1;
    // A caller can wrap the same blossom objects in a fresh array on
    // every frame. Keep the same strokes and active presses in that case.
    if (plan.key === key && plan.n === of.length && plan.speed === speed && plan.moves === song.moves &&
        (plan.of === of || of.every((b,i)=>b===plan.of[i]))) return plan;
    const { right, split, timed, sequence } = rightPlan(of, speed, song.moves);
    plan = { of, key, speed, moves: song.moves, n: of.length, right, timed, sequence, left: new Map(), bare: split };
    // bare fingers of the left hand: the index finger, and in quick turn the middle finger as well, which already waits at the next string
    const U = []; for (const b of of.filter(left_)) { const l = U.at(-1), s = b.notes.map(n => n.s); if (l && Math.abs(b.t - l.at) / speed < .03) { l.b.push(b); l.s.push(...s); } else U.push({ at: b.t, t: b.t / (song.speed || 1), b: [b], s }); } for (const u of U) { const q = [...new Set(u.s)].sort((a, b) => a - b), [a, z] = [q[0], q.at(-1)]; u.ways = q.length > 1 ? [{ cost: 0, y: a, g: [{ s: a, f: z - a > 2 ? 2 : 1 }, { s: z, f: 0 }] }] : [1, 2].map(f => ({ cost: f === 2 ? .1 : 0, y: a, g: [{ s: a, f }] })); }
    fingering(U, (a, b) => Math.max(0, NEAR * Math.abs(a.y - b.y) - (a.g[0].f === b.g[0].f ? 0 : .025))).forEach((w, i) => { for (const b of U[i].b) plan.bare.set(b, w.g); });
    const B = of.filter(b => b.bell).map(b => ({ t: b.t / (song.speed || 1), b, ways: [0, 1, 2, 3].map(f => ({ cost: [.3, 0, .05, .25][f], f, s: b.lane, p: P(b.lane, mark(b.lane)) })) }));
    fingering(B, (a, b) => { const d = Math.hypot(b.p[0] - a.p[0] - LIES[b.f][0] + LIES[a.f][0], b.p[1] - a.p[1] - LIES[b.f][1] + LIES[a.f][1]); return Math.max(0, d - (a.f === b.f ? .004 : CAN[a.f] + CAN[b.f])); }).forEach((w, i) => { B[i].w = w; plan.left.set(B[i].b, { w, next: B[i + 1] }); }); return plan;
  };
  const before = ({ s, f, over }, room = .006) => add(P(f ? over ?? s : s, AT), f ? [0, -room, .002] : [0, room, .003]), after = ({ s, f, over }) => f ? add(P(s, AT), [-.004, .012, .009]) : add(P(Math.max(0, (over ?? s) - 1), AT), [.004, (over ?? s) ? .004 : -.014, .001]);
  const mix = (p, q, k) => ({ f: p.f.map((v, i) => v + k * (q.f[i] - v)), d: p.d.map((v, i) => v + k * (q.d[i] - v)), a: p.a.map((v, i) => v + k * (q.a[i] - v)) }), opened = ([a, b], fired, start) => {      // the pose for these fingers: opened so far that thumb and finger lie as far apart as their strings. Then no finger has to curl up or stretch, and every pick keeps its angle
    if (!b || a.f) return POSE[FINGERS[a.f] ?? 'ring']; const at = g => hit(g, fired) ? after(g) : start(g), far = Math.hypot(...add(at(b), at(a), -1)), wide = q => Math.hypot(...add(S.tip(q.a, b.f, true), S.tip(q.a, a.f, true), -1)), [p, q] = b.f === 1 ? [POSE.near, POSE.far] : [POSE.open, POSE.wide];
    let lo = 0, hi = b.f === 1 ? 1.5 : 1.2; for (let n = 0; n < 8; n++) { const k = (lo + hi) / 2; if (wide(mix(p, q, k)) < far) lo = k; else hi = k; }
    const pose = mix(p, q, lo);
    if (b.f === 2) {
      // Thumb and middle. Start IK a little closer to the filmed bends
      // at 3.5 and 5 gaps (MCP 22/14, PIP 31/16 degrees). Keep each
      // hand's own proportions and let the actual contact take priority.
      const span = a.s - b.s, t = clamp((span - 3.5) / 1.5, 0, 1);
      pose.stretch = span >= 6;
      if (!pose.stretch) {
        pose.a[9] += .35 * ((22 - 8 * t) / 57.3 - pose.a[9]);
        pose.a[11] += .35 * ((31 - 15 * t) / 57.3 - pose.a[11]);
      }
    }
    return pose;
  };
  const HOOK = [0, -.001, -.005], CLOSE = [.14, 0, .52, .28], AWAY = .016, closed = (a, f) => { const m = S.own(f)[0]; return a.map((v, i) => v + (CLOSE[i - m] ?? 0)); };
  const ready = (all, fired = new Map(), k = null, stroke = null, group = all.length > 2 ? [all[0], all.at(-1), ...all.slice(1, -1)] : all) => {
    if (!near()) k = null;
    if (group[0].f === 3) { const v = stand(POSE.ring, [[3, add(P(group[0].s, AT), HOOK)]], true, false, .001, k); return hit(group[0], fired) ? lifted([...v.slice(0, 9), ...closed(v.slice(9), 3)], AWAY) : v; }
    if (stroke && group.length === 1 && !group[0].f && group[0].over === undefined) {
      const g = group[0], { pick, hand, up } = thumbMotion(stroke.ms, stroke.change, g.s === 0);
      const start = before(g), point = add(start, add(after(g), start, -1), pick);
      point[2] += up;
      if (k === null) return stand(POSE.thumb, [[0, point]], true);
      const v = stand(POSE.thumb, [[0, start]], true, false, .001, k);
      return rocked(v, g, (BACK + FORTH) * hand - BACK, point);
    }
    // At full reach, leave less air on both sides. Otherwise the middle
    // finger can be fully extended before it gets past the far string.
    const outer = group[1], span = outer ? group[0].s - (outer.over ?? outer.s) : 0;
    const start = g => before(g, span === MAX_SPAN ? (g.f ? .004 : .001) : .006);
    // A prepared second pick stays at its string. Only the thumb that
    // fired should lift when handing over to that finger.
    const finish = g => {
      if (g.f || g.over !== undefined || stroke?.change?.kind !== 'lift') return after(g);
      const { pick, up } = thumbMotion(stroke.ms, stroke.change, g.s === 0);
      const p = start(g), end = add(p, add(after(g), p, -1), pick);
      end[2] += up;
      return end;
    };
    const v = stand(opened(group, k === null ? fired : new Map(), start), group.map(g => [g.f, k === null && hit(g, fired) ? finish(g) : start(g)]), true, false, .001, k);
    if (k === null) return v; if (group.length === 1 && !group[0].f) { const g = group[0], on = hit(g, fired); return rocked(v, g, on ? FORTH : -BACK, on ? after(g) : before(g)); } if (!fired.size) return v; const W = placed(v), used = group.map(g => g.f); let a = v.slice(9); for (const g of group) if (hit(g, fired)) { const d = add(finish(g), W[0], -1); a = S.reach(a, g.f, [1, 2, 3].map(i => dot(d, W[i])), true, 14, g.f ? null : along(W, course(after(g)))); if (g.f) { const m = S.own(g.f)[0] + 1; a[m] = clamp(a[m], v[9 + m] - SWING, v[9 + m] + SWING); } } return [...v.slice(0, 9), ...S.apart(a, used)];      // the hand rests on its little finger: only the finger that plucks moves on
  };
  // the hand in the air above its next string
  const floating = (v, u) => { const a = v.slice(9); for (const f of [1, 2, 3, 4]) { const m = S.own(f)[0]; a[m] = Math.max(Math.min(a[m], -.1), a[m] - UP[2] * u); } return [v[0] + UP[0] * u, v[1], v[2] + UP[1] * u, ...v.slice(3, 9), ...a]; };
  // the place for a note that no plan knew: the old one if it still does
  const settle = (items, old) => { const c = k => lean(items, k), best = GAPS.reduce((a, b) => c(b) < c(a) ? b : a); return old !== null && c(old) < 3 ? old : c(best) < 3 ? best : null; };
  // Tremolo, measured on two players: the wrist hardly moves, 2 mm to each side, the knuckles 6 and the fingertip 8 (up to 15), across the string and a little along it. So the hand rocks about the wrist, over its little finger, which stands on a string two further away, and the corner of the pick passes the string at every touch. The hand tips with the arch of the strings.
  const LEAD = 22, ALONG = .3, FIT = 9, TIP = [1.1, .3], BACK_IN = .024; let held = {}; const still = s => {      // FIT: the string for which the pose was fitted. TIP: how much the hand follows the arch, on farther strings a little more, so that the plate clears the next one, on nearer ones less, for the wrist. BACK_IN: radians by which it turns back to the arm for each string beyond the 8th [neither measured]
    const key = [s, AT, lengths().join()].join(); if (held.key === key) return held; const h = [(slope((s - MID) * .0175) - slope((FIT - MID) * .0175)) * (s < FIT ? TIP[0] : TIP[1]), 0, 0], z = [0, 0, -BACK_IN * Math.max(0, 7 - s)], turned = q => Body.spin(Body.spin(q, h), z), v = stand({ ...POSE.roll, f: turned(POSE.roll.f), d: turned(POSE.roll.d) }, [[1, add(P(s, AT), [0, 0, .0005])]], true); let foot = null;
    if (s >= 4) { const W = placed(v), q = S.tip(v.slice(9), 4), x = W[0][0] + W[1][0] * q[0] + W[2][0] * q[1] + W[3][0] * q[2]; foot = add(P(s - 2, x), [0, 0, .001]); const d = add(foot, W[0], -1), g = [1, 2, 3].map(i => dot(d, W[i])); if (Math.hypot(...add(S.tip(S.reach(v.slice(9), 4, g), 4), g, -1)) > .002) foot = null; } return held = { key, v, foot };      // where the little finger does not reach that string the hand is free
  }, rolling = (s, y) => {
    const { v, foot } = still(s), { wrist } = rollMotion(!!foot), T = v.slice(0, 3), u = add(P(s, AT), T, -1), n = cross(u, [ALONG, 1, 0]), l = Math.hypot(...n), x = n.map(q => q / l * (1 - wrist) * y / Math.hypot(...u)), W = pack(add(T, [0, wrist * y, 0]), Body.spin(v.slice(3, 6), x), Body.spin(v.slice(6, 9), x), v.slice(9)); if (!foot) return W;
    const F = placed(W), d = add(foot, F[0], -1); return [...W.slice(0, 9), ...S.reach(W.slice(9), 4, [1, 2, 3].map(i => dot(d, F[i])))];
  };
  const swung = (g, age) => { const { travel, interval } = rollMotion(!!still(g.s).foot), x = (age + LEAD) / (g.every ?? interval); return rolling(g.s, g.side * travel * Math.sin(Math.PI * Math.min(1.4, x))); };
  // Two strings in turn: the hand stays, and each finger goes round at its own string: through it with its touch, up, back above it, and down again on the other side. g.hits: when each string was touched last.
  // steady: where the hand stands so that both fingers get to their strings with ease; worked out once for each trill.
  const crossing = (n, touches) => stand([POSE.cross, POSE.cross2, POSE.cross3][clamp(n, 1, 3) - 1], touches, true);
  const ROUND = .0045, HIGH = .006, going = (v, W, { s, f, x = 0, across }, a, y, z) => { const d = add(add(P(s, AT + x + (across ? .47 * y : 0)), [0, y, z]), W[0], -1), to = [1, 2, 3].map(i => dot(d, W[i])), u = across ? null : along(W, course(P(s, AT))); let aim = to; for (let n = 0; n < 3; n++) { a = S.reach(a, f, aim, true, 14, u); aim = add(aim, add(to, S.tip(a, f, true), -1)); } return [a, add(to, S.tip(a, f, true), -1)]; };
  let stood = {}; const steady = group => { const key = group.map(g => [g.s, g.f]).join() + lengths().join() + AT; if (stood.key === key) return stood.v; let v = group[0].across ? crossing(group[0].s - group[1].s, group.map(g => [g.f, add(P(g.s, AT + g.x), [0, 0, HIGH / 2])])) : ready(group), best = null; for (let n = 0; n < 8; n++) { const W = placed(v); let a = v.slice(9), worst = 0; const by = [0, 0, 0]; for (const g of group) for (const y of g.across ? [-ROUND, 0, ROUND] : [0]) { const [b, e] = going(v, W, g, v.slice(9), y, HIGH / 2); a = b; worst = Math.max(worst, Math.hypot(...e)); for (const i of [0, 1, 2]) by[i] += (g.across ? .3 : .6) * (W[1][i] * e[0] + W[2][i] * e[1] + W[3][i] * e[2]); } if (!best || worst < best.worst) best = { worst, v }; if (worst < .0008) break; v = [...v.slice(0, 3).map((q, i) => q + by[i]), ...v.slice(3)]; } stood = { key, v: best.v }; return best.v; };
  const rocking = (g, ms) => { const v = steady(g.group), W = placed(v), T = 2 * g.every; let a = v.slice(9); for (const q of g.group) { const at = g.hits.get(q.s), x = at === undefined ? -.12 : Math.min(.88, (ms - at + LEAD) / T); a = going(v, W, q, a, (q.f ? 1 : -1) * ROUND * Math.sin(2 * Math.PI * x), HIGH / 2 * (1 - Math.cos(2 * Math.PI * x)) - .0005)[0]; } return [...v.slice(0, 9), ...S.apart(a, g.group.map(q => q.f))]; };
  const sweeping = (s, dir) => stand(dir > 0 ? POSE.middle : POSE.thumb, [[dir > 0 ? 2 : 0, add(P(s, AT), [0, .003 * dir, .0015])]], true);
  // Keisoku frames a marked court phrase. The score determines its
  // metre and individual strokes. Keep the two outside fingers extended.
  const keisoku = s => {
    const v = lifted(ready(deal([s])),.043), a = v.slice(9);
    const tip = S.tip(a,0,true);
    let angles = a;
    for (const f of [1,2]) angles = S.reach(angles,f,add(tip,[0,(f===1?1:-1)*.008,.003]),true);
    for (const f of [3,4]) {
      const [start,end] = S.own(f);
      for (let k=start;k<end;k++) angles[k]*=.18;
    }
    return [...v.slice(0,9),...angles];
  };
  // One pick stays on the correct side of the next string until its
  // touch arrives, including the long first interval of a bouncing ko.
  const gesture = (step, age) => {
    const { name, variant, item, f, next, exit } = step, s = item.s;
    const played = age >= 0, u = played ? clamp((age + 18) / 55, 0, 1) : 0;
    const line = (a,b) => add(a, add(b,a,-1), u);
    if (variant === 'under' || variant === 'soft') {
      const back = variant === 'under';
      const p = add(P(s, AT), [0,(back ? -1 : 1)*(.005-.011*u),back ? -.001+.014*u*u : .002+.005*u]);
      return stand(POSE.thumb, [[0,p]], true);
    }
    if (variant === 'arc') {
      const at = played ? clamp(age/185,0,1) : 0;
      const p = add(P(s,AT), [.035*Math.sin(at*Math.PI), .009-.055*at, .002+.014*at*at]);
      const v = stand(POSE.thumb,[[0,p]],true);
      if (name === 'nadebyoshi') {
        for (const finger of [1,2,3,4]) {
          const [start,end] = S.own(finger);
          for (let k=start;k<end;k++) v[9+k] *= .35;
        }
      }
      return v;
    }
    if (name === 'sukuizume') {
      const back = step.index === 1 || variant === 'afterPinch';
      const p = add(P(s, AT), [0, (back ? -1 : 1)*(.006-.013*u), .001+(back ? .009*u : 0)]);
      const v = stand(POSE.thumb, [[0,p]], true);
      if (variant === 'supported') {
        const a = v.slice(9), target = add(S.tip(a,0,true), [-.014,-.006,.014]);
        return [...v.slice(0,9), ...S.apart(S.reach(a,1,target,true),[0])];
      }
      return v;
    }
    if (name === 'uchizume') {
      const z = played ? -.002 + .025*clamp((age-22)/75,0,1) : .016;
      return stand(POSE.thumb, [[0,add(P(s,AT),[0,0,z])]], true);
    }
    if (name === 'namigaeshi') {
      const v = scraping(s, .25*u, false);
      for (const finger of [1,2,3,4]) {
        const m = 9+S.own(finger)[0];
        v[m] += .2*(1-u); v[m+2] += .36*(1-u);
      }
      return lifted(v, .008*(1-u)+.008*u*u);
    }
    if (name === 'uraren' && f) {
      const center = clamp(s+(f === 2 ? 1 : 0),1,12);
      const fingers = s===12 && f===2 || s===0 && f===1 ? [f] : [1,2];
      const points = fingers.map(k => [k,add(P(k===f ? s : center+1-k,
        AT+(k===1 ? .008 : -.008)),[0,.005-.011*u,.002])]);
      return stand(POSE.cross,points,true);
    }
    if (['kororin','nagashizume','hikiren','ren','nijuren'].includes(name)) {
      const a = before(item), b = next ? before(next.item) : after(item);
      // A linked group returns one string above the last contact. Lift
      // before returning so the back of the pick can't sound it again.
      const gap = step.gap*1000;
      const skip = next && Math.abs(next.item.s-s)>1;
      const slow = next && !skip && gap>300;
      // Cross the sounding string promptly. The remainder of a long
      // stroke travels slowly to the near side of the next string.
      const progress = played ? clamp(age/gap,0,1) : 0;
      const push = played ? clamp((age+15)/Math.min(52,gap),0,1) : 0;
      const t = skip ? progress : slow ? .68*push+.32*progress : push;
      const p = add(a,add(b,a,-1),t);
      if (skip) p[2] += .027*Math.sin(Math.PI*t);
      if (exit === 'reset' || exit === 'lift') {
        if (!f && item.over == null) p[1] = a[1] - .014*t;
        p[2] += .012*t*t;
      }
      return stand(POSE[FINGERS[f]], [[f,p]], true);
    }
    // Alternating octaves and the two shasha strokes keep the thumb in
    // place. The closing stroke can then play without moving the wrist.
    if (name === 'totetote' || name === 'awasezume') {
      const group = deal([step.start,step.other]);
      if (group?.length === 2) {
        group[1].f = step.partner;
        if (variant==='flick') {
          const [thumb,other]=group;
          const p=add(P(thumb.s,AT),[0,-.004+(f ? 0 : .011*u),.001+(f ? 0 : .012*u)]);
          const q=f ? line(before(other),after(other)) : before(other);
          return stand(opened(group,new Map(),before),[[0,p],[other.f,q]],true);
        }
        return ready(group, played ? new Map([[s,age]]) : new Map());
      }
    }
    const a = before(item), b = next && next.f === f ? before(next.item) : after(item);
    const point = line(a,b);
    if (exit === 'lift') point[2] += .009*u;
    if (exit === 'jump') {
      point[1] = a[1]-.010*u;
      point[2] += .016*u;
    }
    if (name === 'kakizume' && exit === 'rest' && f && s < 12)
      return stand(POSE.middle, [[2,line(a,add(P(s+1,AT),[0,-.004,.003]))]],true);
    if (f && step.end-s >= 2 && step.end-s <= (f === 1 ? 5 : 9)) {
      const thumb = {s:step.end,f:0}, group = [thumb,item];
      return stand(opened(group,new Map(),before),[[0,before(thumb)],[f,point]],true);
    }
    return stand(POSE[FINGERS[f]], [[f,point]], true);
  };
  // A scrape, along the string to the left, with picks that stand across it. On two strings [s the nearer]: the tips of middle and index finger; on one: the side of the middle finger's pick, which meets the string SIDE above its corner. SPOTS: the strings for which the hands were looked for; between them it lies between.
  const SIDE = .005, SPOTS = [2, 7, 12], spread = (list, s) => { const i = s < SPOTS[1] ? 0 : 1; return { ...mix(list[i], list[i + 1], clamp((s - SPOTS[i]) / 5, 0, 1)), across: true, turn: [0, 0, 0] }; }, scraping = (s, u, one) => { const x = AT + .02 + .15 * u; if (!one) return stand(spread(POSE.rub, s), [[2, add(P(s, x - .0065), [0, 0, -.001])], [1, add(P(Math.max(0, s - 1), x + .0065), [0, 0, -.001])]], true); const v = stand(spread(POSE.side, s), [[2, P(s, x)]], true), W = placed(v), F = S.bones(v.slice(9))[9][1]; return [...add(v.slice(0, 3), [0, 1, 2].map(i => W[1][i] * F[0] + W[2][i] * F[1] + W[3][i] * F[2]), SIDE), ...v.slice(3)]; };
  const loose = () => stand(POSE.rest, [[2, add(P(MID, AT), [.01, 0, .010])]], true);
  const SMALL = .6;      // half tones: a bend up to here is a vibrato (yuri). Nothing is pushed then: the hand holds the string beside its bridge, as for a pull, and shakes it a few millimetres along [seen on a player, close]
  const over = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);      // on its way the hand passes above the strings

  const tsume = b => !left_(b), due = (song, need, far) => { if (!song) return null; const z = b => (b.t - song.t) / (song.speed || 1); for (const b of song.blossoms) { const d = z(b); if (d > far) return null; if (d > -.16 && !b.state && need(b)) return { b, wait: Math.max(0, d) }; } return null; };
  // Is somebody playing? Whoever lets a few notes go by without touching anything is away. Then the hands get ready for nothing more and stay still, until the next touch. since: the song's time at the last touch.
  let since = null, heard = null; const away = ({ blossoms, t, speed = 1 }) => {
    if (right.woke || since === null || t < since - 1 || heard !== blossoms) { if (!right.woke && heard !== blossoms || t < since - 1) { right.away = false; right.parked = null; } since = t; heard = blossoms; right.woke = false; return right.away; }
    if (right.away || t - since < QUIET * speed) return !!right.away; let n = 0, last = -9; for (const b of blossoms) { if (b.t > t - .35 * speed) break; if (b.t > since + .25 * speed && (!b.state || b.state === 'missed') && b.t - last > .03) { n++; last = b.t; } } return right.away = n >= MISSED;
  };
  const rubGrip = b => scrape(b.lane, b.rub.one || handMark(b)==='chirashizume');
  function goalR(ms, song) {
    const g = right, age = ms - g.t; g.k = null;
    const prev = g.score;
    const score = song?.blossoms.length && !calm() && !tuner.on ? planned(song) : null;
    const t = score && song.t/score.speed;
    const reset = prev?.plan !== score || score && t < prev.t-.04;
    if (reset) {
      if (g.kind === 'figure') g.kind = 'rest';
      g.courtEnd = false;
      if (prev && (!score || song.t < prev.t*prev.plan.speed-.04)) {
        presses.clear();
        if (left.kind==='press') left.kind='rest';
      }
    }
    g.score = score ? { plan:score, t, ms, used:reset ? new Set() : prev.used } : null;
    // While somebody tunes, the right hand stays at the string whose bridge is moved, and plucks it whenever it sounds. If the hand is still on its way to another string, its stroke comes a moment later than the sound.
    if (tuner.on && !calm() && (tuner.s !== null || g.kind === 'pluck')) { const own = g.kind === 'pluck' && (tuner.s === null || g.group.some(q => mine(q, tuner.s))), group = own ? g.group : deal([tuner.s]); if (own && age >= 0 && age < STAY) { g.k = g.held; return [ready(group, g.fired, g.held), 80]; } if (g.kind === 'pluck' || own || tuner.s !== null) { g.k = group.length < 3 ? settle(group, g.held ?? null) : null; const v = ready(group, undefined, g.k), d = R.now ? over(R.now, v) : 0; return [lifted(v, d > .012 ? Math.min(.02, .4 * d) : 0), age < 0 ? 45 : 20]; } }
 if (g.away && !(song?.tune)) return [g.parked ??= lifted(ready(deal([g.next?.lane ?? g.s ?? MID])), .010), 8];      // nobody plays: it stays where it is
    if (calm()) { const m = due(song, tsume, AHEAD); return [lifted(ready(deal([m?.b.lane ?? g.s ?? MID])), .012), 5]; }
    const n = due(song, tsume, AHEAD);
    g.soon = n?.b; g.wait = n?.wait;
    g.trem = song?.blossoms.find(b => b.roll && b.state && b.state !== 'missed' && song.t > b.t - .3 && song.t < b.t + b.roll.end) ?? null;
    let to = null;
    if (n) {
      const { b, wait } = n, motion = planned(song).right.get(b);
      const items = plain(b) ? motion.items : null, k = motion.k;
      const here = AT;
      if (b.place !== undefined) AT = reached(b.lane, b.place ?? undefined);
      const pair = b.roll && rollGroup(b.roll.strings), rub = b.rub && rubGrip(b);
      const v = motion.courtStart && wait>.21 ? keisoku(b.lane)
        : motion.steps?.[0] ? gesture(motion.steps[0], -1)
        : pair ? steady(pair) : b.roll ? lifted(rolling(b.lane, .005), .004)
        : b.slide ? sweeping(b.lane, b.slide.dir)
        : rub ? lifted(scraping(rub.s, 0, rub.one), .006)
        : ready(items, undefined, k, { change: motion.change, ms: -Math.max(1, wait * 1000) });
      to = { b, items, v, d: R.now ? over(R.now, v) : 0, k, wait, up: motion.up, motion, at: AT };
      AT = here;
    }
    if (g.courtEnd && age>155 && age<720 && (!to || to.wait>.22)) return [keisoku(g.s),23];
    if (g.kind === 'figure') {
      const step = g.step, next = step.next, wait = step.gap * 1000 - age;
      if (next && age < step.gap*1000 + 100) {
        // Keep pressure through the pause. Change fingers only near the
        // next touch. A missed note can never fire the next stroke.
        const prepare = next.f !== step.f && wait < 145 && age > Math.min(60, step.gap*400);
        return [prepare ? gesture(next,-1) : gesture(step,age), 85];
      }
      if (age < Math.min(step.exit === 'reset' ? 65 : 165, step.gap*550))
        return [gesture(step,age),85];
    }
    const change = g.change;
    const stay = (long, short) => age < short || age < long && !(to && to.wait < 1.25 * least(to.d, FAST.right) + (change?.lead ?? .06));
    // A turn is needed just before playing, not for the entire rest.
    // Wait with the picks released until there is time only for the turn
    // and the journey. A fresh touch can interrupt this at any point.
    if (g.kind === 'pluck' && !g.odd && change?.kind === 'turn' && age > change.hold && g.next !== to?.b &&
        to && to.wait > .35 + least(to.d, FAST.right)) {
      return [lifted(ready(g.group), .009), 20];
    }
    const goes = !!g.trem?.roll.strings.includes(g.s) && age < HELD;
    if (g.kind === 'roll' && (goes || stay(EVERY + 60, 110))) return [swung(g, age), 75];
    if (g.kind === 'rock' && (goes || stay(EVERY + 60, 110))) return [rocking(g, ms), 90];
    if (g.kind === 'sweep' && stay(change?.kind === 'continue' ? change.hold : EVERY, 40)) return [sweeping(g.s, g.dir), 70];
    if (g.kind === 'pluck' && age < 0) { g.k = g.held; return [ready(g.group, undefined, g.held), 60]; }
    if (g.kind === 'scrape' && g.rubTime && age < g.rubTime) {
      const u = age/g.rubTime;
      return [scraping(g.s, u<.66 ? u/.66 : (1-u)/.34, false), 64];
    }
    if (g.kind === 'scrape' && !g.rubTime && stay(260, 120)) return [scraping(g.s, Math.min(1, age / 110), g.one), 60];
    if (g.kind === 'pluck' && (goes || (g.odd ? stay(ODD[1], ODD[0]) : stay(to?.up ? 1000 * OFF : change?.hold ?? STAY, 55)))) {
      g.k = g.held;
      return [ready(g.group, g.fired, g.held, { change, ms: age }), 80];
    }
    g.next = g.items = g.motion = null;
    if (to) {
      AT = to.at;
      g.next = to.b; g.items = to.items; g.nextK = to.k; g.motion = to.motion;
      if (to.up && to.wait > DOWN) return [floating(to.v, to.up), clamp(7 / (to.wait - DOWN + .12), 14, 45)];
      if (to.up) { g.k = to.k; return [to.v, clamp(7 / (to.wait + .02), 45, 70)]; }
      if (to.wait < .5 || to.k === g.held) g.k = to.k;
      const lift = change?.kind === 'continue' ? 0 : to.wait > .05 && to.d > .012 ? Math.min(.02, .4 * to.d) : 0;
      return [lifted(to.v, lift), clamp(7 / (to.wait + .03), 14, 70)];
    }
    if (age < IDLE && g.s !== undefined) { const last = g.kind === 'pluck' || g.kind === 'rock' ? g.group : deal([g.s]); g.k = last.length < 3 ? settle(last, g.held ?? null) : null; return [lifted(ready(last, undefined, g.k), .010 + .0012 * Math.sin(ms / 700)), 14]; } return [lifted(loose(), .0015 * Math.sin(ms / 900)), 6];
  }
  // left of its bridge, where a string is pressed; a hand's breadth away, but never on the end of the koto
  // between: the place nearest to that where no finger meets the bridge of the next string away from the player. taken: where the fingers are, from the first one; that bridge may only stand outside of these. least: how near to its own bridge the hand may come. low: the same for the foot of the bridge after that one, which deep fingertips can meet.
  const between = (s, far, least, taken, low = []) => { const L = lengths(), own = seatOf(s, L[s]).x, n = s ? s - 1 : 1, other = seatOf(n, L[n]).x, next = s > 1 && low.length ? seatOf(s - 2, L[s - 2]).x : 9, free = x => taken.every(([a, b]) => other - x < a || other - x > b) ; for (const both of [true, false]) for (let d = 0; d < .14; d += .002) for (const x of [own + far - d, own + far + d]) if (x >= own + least && x <= 1.42 && free(x) && (!both || low.every(([a, b]) => next - x < a || next - x > b))) return x; return Math.min(1.42, own + far); };
  const spot = s => between(s, .13, .095, [[-.108, -.034], [-.019, .072]], [[-.018, .038]]);      // where the left hand presses, measured: 10 to 16 cm behind the bridge; it pulls 2 to 5 cm behind it
  // The idle left hand lies on the strings left of their bridges, every finger on one. Where the picture ends before that place, it lies nearer, or on strings whose bridges stand further right.
  const flat = s => { const most = view() - .05, near = q => seatOf(q, lengths()[q]).x + .06; while (near(s) > most && s < 10) s++; const x = Math.max(near(s), Math.min(spot(s) + .02, most)), v = stand(POSE.flat, [[2, P(s, x)]], false, true); let a = v.slice(9); const W = placed(v, true); for (const f of [1, 3, 4]) { const q = S.tip(a, f), at = [0, 1, 2].map(i => W[0][i] + W[1][i] * q[0] + W[2][i] * q[1] + W[3][i] * q[2]), n = clamp(Math.round(MID + at[1] / .0175), 0, 12), d = add(P(n, at[0]), W[0], -1); a = S.reach(a, f, [1, 2, 3].map(i => dot(d, W[i]))); } return [...v.slice(0, 9), ...a]; };
  const deepAt = (s, semis) => { const x = spot(s), [, y, z] = P(s, x); return Math.min(pressDepth(semis, x - seatOf(s, lengths()[s]).x, GEOM.headX + GEOM.total - x - .02), z - woodTop(x, y) - .004); };      // never into the wood
  // How heavily the player leans on the string; the hand's pose is worked out for the body that leans so.
  const loadOf = (s, semis) => { if (!(semis > 0)) return 0; const x = spot(s); return pressForce(semis, x - seatOf(s, lengths()[s]).x, GEOM.headX + GEOM.total - x - .02) / HEAVY; }, leaning = (load, f) => { const was = Body.load; Body.load = load; const v = f(); Body.load = was; return v; };
  // The thumb is spread towards the bridges and rests lightly on top of the strings: it is wider than a gap between two of them, so it stays up there while index and middle finger go down [seen and measured on a teacher with three cameras].
  const pushed = (s, deep) => stand({ ...POSE.press[s], turn: [0, 0, 0], own: true }, [[1, add(P(s, spot(s)), [0, .002, .003 - deep])], [2, add(P(s, spot(s) + .020), [0, -.001, .003 - deep])]], false, true), top = (x, y) => { const q = clamp(MID + y / .0175, 0, 11.999), n = Math.floor(q), a = P(n, x), b = P(n + 1, x); return a[2] + (b[2] - a[2]) * (q - n) + ([n, n + 1].some(k => Math.abs(seatOf(k, lengths()[k]).x - x) < .024) ? .011 : .004); }, pressing = (s, deep) => {
    const v = pushed(s, deep), W = placed(v, true); let a = v.slice(9); for (let n = 0; n < 5; n++) { const q = S.tip(a, 0), at = [0, 1, 2].map(i => W[0][i] + W[1][i] * q[0] + W[2][i] * q[1] + W[3][i] * q[2]), up = top(at[0], at[1]) - at[2]; if (up < .0005 && n || up < 0 && up > -.004) break; a = S.reach(a, 0, q.map((v, i) => v + up * W[i + 1][2])); }      // straight up, and wherever it gets to that way
    return [...v.slice(0, 9), ...a];
  };
  // A pull: all fingertips stand in a row along the string, so that it is held between thumb and little finger on the one side and the three others on the other. Then the hand pulls it towards the bridge. open: m between a fingertip and the string.
  const hold = s => between(s, .078, .078, [[-.057, .056]]), ROW = [-.024, 0, .018, .035, .054].map(v => v * size), pulling = (s, deep, open = .0015) => stand(POSE.pinch, [1, 2, 3, 0, 4].map(f => [f, add(P(s, hold(s) - deep + ROW[f]), [0, f % 4 ? -open : open, -.002])]), false, true);
  // Plucking with bare fingers, between the right hand and the bridge: index or middle finger towards the player, the thumb, for a nearer string at the same time, away. The last segment hooks a little behind the string and closes [HOOK, CLOSE: measured, mostly the two outer joints], and the hand springs up at once [AWAY], so that it clears the next string.
  let aside = null; const BARE = s => aside ?? Math.min(.275, seatOf(s, lengths()[s]).x - .04), picking = (group, gone, up = 0) => { const at = ({ s, f }, k) => add(P(s, BARE(group[0].s)), f ? HOOK : k ? [0, -.011, .008] : [0, .002, -.001]), v = stand(POSE.bare, group.map(g => [g.f, at(g, 0)]), false, true); if (!gone) return v; const W = placed(v, true); let a = v.slice(9); for (const g of group) if (g.f) a = closed(a, g.f); else { const d = add(at(g, 1), W[0], -1); a = S.reach(a, g.f, [1, 2, 3].map(i => dot(d, W[i]))); } return lifted([...v.slice(0, 9), ...a], AWAY + up); };
  // The hand at a bridge. on: a point of the bridge, b metres left of its middle, u towards the player, w up. open: 0 holds it, 1 is about to
  const on = (s, b, u, w) => { const q = seatOf(s, lengths()[s]), [y, z] = q.place(u, w); return [q.x + b, y, z]; }, gripping = (s, open = 0) => { const k = JI.kindOf[s] === 'small' ? .85 : 1, o = .016 * open, [tu, tw, iu, iw, mb, mu, mw] = HOLDS[s]; return stand({ ...POSE.grip[s], turn: [0, 0, 0], own: true }, [[1, on(s, .0095 + o, iu, iw * k)], [2, on(s, mb + o, mu, mw * k)], [0, on(s, -.0100 - o, tu, tw * k)]], false, true); };
  // A harmonic, touched by one finger; another finger may wait over the next one, or go as far towards it as the wrist allows.
  const graze = (s, up = .002) => add(P(s, mark(s)), [0, 0, up]), above = touches => {      // the bridges of the nearer strings stand under this hand: its wrist goes up until palm and forearm pass over them
    let v; for (let up = 0; up < 1; up += .1) { const x = [up, 0, 0]; v = stand({ ...POSE.graze, f: Body.spin(POSE.graze.f, x), d: Body.spin(POSE.graze.d, x) }, touches, false, true, .010); if (clearOf(v) > .012) break; } return v;
  }, clearOf = v => { const W = placed(v, true), e = add(Body.arm(Body.trunk(wrists[0], W[0]), W, true).elbow, W[0], -1), k = 1 / Math.hypot(...e), L = lengths(), knuckle = S.bones(v.slice(9))[3][0], pts = [0, .5, .8].map(u => [0, 1, 2].map(i => W[0][i] + u * (W[1][i] * knuckle[0] + W[2][i] * knuckle[1] + W[3][i] * knuckle[2]))); for (const l of [.04, .08, .12]) pts.push(W[0].map((v, i) => v + l * k * e[i])); let least = 1; for (let q = 0; q < 13; q++) { const x = seatOf(q, L[q]).x, [, y, z] = P(q, x); for (const p of pts) if (Math.abs(p[0] - x) < .055 && Math.abs(p[1] - y) < .03) least = Math.min(least, p[2] - z - .020); } return least; },      // clearOf: how far the hand is above the bridges, m; it is 2 cm thick to each side
  grazing = (s, f = 1, more = []) => above([[f, graze(s)], ...more]);
  const bell = (b, song) => {
    const p = planned(song).left.get(b); if (!p) return grazing(b.lane); if (p.v) return p.v; const m = p.next, one = p.v = grazing(b.lane, p.w.f), gap = m ? m.t - b.t / (song.speed || 1) : 9; if (gap > .7 || m.w.f === p.w.f || m.w.s === b.lane) return one;
    const W = placed(one, true), q = S.tip(one.slice(9), m.w.f, false), from = [0, 1, 2].map(k => W[0][k] + W[1][k] * q[0] + W[2][k] * q[1] + W[3][k] * q[2]), to = graze(m.w.s, gap < .05 ? .002 : .008), much = Math.max(.2, strain(placed(one, true), true)); for (const k of [1, .8, .6, .4, .2]) { const v = grazing(b.lane, p.w.f, [[m.w.f, add(from, add(to, from, -1), k)]]); if (strain(placed(v, true), true) <= much) return p.v = v; } return one;
  };
  // Where the left hand stops a string: right of its bridge, as near to it as the other fingers, which lie towards it, and the bridges of the strings beside it leave room.
  const stops = s => { const L = lengths(), at = q => seatOf(q, L[q]).x, near = [s - 1, s + 1, s + 2].filter(q => q >= 0 && q < 13).map(at), from = at(s); for (let d = .075; d < .5 * L[s]; d += .005) if (near.every(x => Math.abs(from - d - x) > .032)) return from - d; return mark(s); }, stopping = s => above([[1, add(P(s, stops(s)), [0, 0, .0005])]]);
  const high = v => { const d = L.now ? over(L.now, v) : 0; return lifted(v, d > .012 ? Math.min(.06, .6 * d) : 0); };      // over the bridges on its way, and down only at its string
  const HIGH_UP = .075, presses = new Map();
  const doublePress = () => {
    const [far, near] = [...presses.keys()].sort((a,b)=>a-b);
    if (presses.size!==2 || near!==far+1) return null;
    // Keep the index and middle on the lower string while the thumb
    // applies the second pressure behind the higher string's bridge.
    const x = spot(far), y = Math.max(seatOf(near,lengths()[near]).x+.05,x-.047);
    if (Math.abs(y-x)>.083) return null;
    const target = (s,p) => add(P(s,p),[0,0,.0005-deepAt(s,presses.get(s))]);
    return stand({ ...POSE.press[far], turn:[0,0,0], own:true },
      [[1,target(far,x)], [0,target(near,y)], [2,target(far,x+.02)]],false,true);
  };
  const accent = b => ['keshizume','damp','tibyoshi'].includes(handMark(b)) && !b.push && !b.pull && !b.bell;
  const accentPose = (s,kind) => kind==='keshizume'
    ? above([[1,add(P(s,stops(s)),[0,0,-.001])]])
    : kind==='tibyoshi' ? flat(s) : above([[1,graze(s,0)]]);

  function goalL(ms, song) {
    const g = left, age = ms - g.t;
    g.soon = null;
    if (!calm()) {
      const bare = song?.blossoms.length ? planned(song).bare : null;
      const needsLeft = b => b.push || b.pull || b.bell || bare?.has(b) || accent(b) || b.notes.some(n=>n.orn || n.start);
      const transfer = b => leftTransition(g.kind === 'press' && g.pulled ? 'pull' : g.kind,
        b.push ? 'press' : b.pull ? 'pull' : b.bell ? 'graze' : 'pick',
        Math.abs(g.s - (b.push?.s ?? b.pull?.s ?? b.lane)));
      // A bridge: the open hand comes from above, goes down beside it, closes, and then stays there and goes with it, also between two slides [measured: .3 s until the fingers are under it, .3 s to close].
      const m = song?.moves?.find(m => atBridge(m, song.t)), s = m ? m.s : g.kind === 'bridge' && (tuner.on || age < 1500) ? g.s : tuner.on ? tuner.s : null;
      // Its fingers stand between the strings. So it first goes straight up, then over the strings to the next place, and there straight down again.
      if (g.deep !== undefined && g.deep !== s) { const up = lifted(gripping(g.deep, 1), HIGH_UP); if (L.now && L.now[2] < up[2] - .015) return [up, 40]; g.deep = undefined; }
      if (s !== null) { const v = gripping(s, 1), d = L.now ? over(L.now, v) : 0, wait = m ? m.t - song.t : 0; g.home = s; if (!L.now || d < .012 && L.now[2] - v[2] < .02) g.deep = s; if (g.deep === s && !(wait > .1 && !(g.kind === 'bridge' && g.s === s))) return [gripping(s), g.kind === 'bridge' && age < 400 || m ? 90 : 45]; const above = g.deep === s ? 0 : HIGH_UP * clamp((d - .008) / .02, 0, 1); return [lifted(v, above), above ? 24 : 45]; }
      if (g.kind === 'accent' && age<g.duration) {
        const rise = g.accent==='keshizume' ? 0 : g.accent==='damp' ? 85 : 20;
        return [lifted(g.held, age<rise ? .025 : age>g.duration-85 ? .035 : 0), 55];
      }
      if (g.kind === 'sway' && age < 420) return [pulling(g.s, -.0025 * clamp(g.semis / .5, -1.3, 1.3)), 40];
      if (g.kind === 'press') {
        if (g.semis>0 && g.pressMark==='tamijiru') {
          const x = spot(g.s), d = deepAt(g.s,g.semis);
          return [stand(POSE.press[g.s],[[1,add(P(g.s,x),[0,0,-d])],
            [0,add(P(g.s,x-.028),[0,0,-d])]],false,true),g.w];
        }
        if (g.semis>0 && presses.size===2) {
          const both = doublePress();
          if (both) return [both,g.w];
        }
        if (g.semis) return [g.semis > 0 ? leaning(loadOf(g.s, g.semis), () => pressing(g.s, .0025 + deepAt(g.s, g.semis))) : pulling(g.s, .010 - .004 * g.semis), g.w];
        if (age < 260) {
          const n = due(song, needsLeft, .7);
          const hold = n ? transfer(n.b).hold : 260;
          if (age < hold) return [g.pulled ? pulling(g.s, 0, .005) : pressing(g.s, 0), g.pulled ? 30 : g.w];
        }
      }
      if (g.kind === 'graze') { if (age < 60) return [g.held ?? grazing(g.s), 60]; if (age < 420 && !(song && due(song, b => b.bell, .9))) return [lifted(g.held ?? grazing(g.s), .030), 24]; } if (g.kind === 'mute' && age < g.way + 500) return [age < g.way + 300 ? high(g.held) : lifted(g.held, .03), 60];
      if (g.kind === 'lie' && age < g.way + 1500 && !(song && due(song, b => b.bell && b.lane !== g.s, .5))) return [high(g.held), 60];      // the finger lies at the middle of the string and waits for the pluck
      const own = song?.blossoms.find(b => b.state && b.state !== 'missed' && (b.pull || b.push) && song.t >= b.t - .2 && song.t < b.t + (b.pull ?? b.push).rise + .25); if (own && g.kind !== 'press') { const q = own.pull ?? own.push; g.home = q.s; return [own.pull ? pulling(q.s, 0) : pressing(q.s, 0), 40]; }      // plucked: the push or pull that belongs to it comes now
      if (g.kind === 'pick' && age < 130) return [picking(g.group, true, g.snap ? .022 : 0), g.snap ? 90 : 60]; if (g.kind === 'pick' && age < 420 && !(song && due(song, needsLeft, .4))) return [picking(g.group, true, .035), 18];
      const n = due(song, needsLeft, 1.6);
      if (n) {
        const { b, wait } = n, group = bare?.get(b), s = group?.[0].s ?? b.push?.s ?? b.pull?.s ?? b.lane;
        const pre = b.notes[0]?.start;
        const v = group ? picking(group) : b.bell ? bell(b, song)
          : accent(b) ? lifted(accentPose(s,handMark(b)),handMark(b)==='keshizume' ? .002 : .025)
          : pre>0 && wait<.12 ? pressing(s,deepAt(s,pre))
          : b.push || pre>0 || b.notes[0]?.orn==='touch' ? pressing(s,0) : pulling(s,0,.006);
        const d = L.now ? over(L.now, v) : 0;
        if (!group) g.home = s; /* after a pluck between the right hand and the bridges it goes back to where it lay, or it would stay far out at that string and draw the body along */ g.soon = group ? { group, wait, snap:handMark(b)==='snap' } : b.bell ? { s, v } : accent(b) ? {s, accent:handMark(b),wait} : null;
        return [lifted(v, wait > .05 && d > .015 ? Math.min(transfer(b).clearance, .4 * d) : 0), clamp(7 / (wait + .04), 10, 60)];
      }
    }
    const v = flat(clamp(g.home ?? MID, 3, 9)), d = L.now ? over(L.now, v) : 0; return [lifted(v, d > .015 ? Math.min(.025, .4 * d) : 0), 6];
  }
  return { S, Body, pose: (s, f, k = null) => { const v = ready([{ s, f }], undefined, k); return { W: placed(v), a: v.slice(9) }; },
    touch([what, s, v, x, wait, place], ms) {
      if (what === 'm') {      // a bridge moves, v: its new length. Many at once are a new tuning, which no hand does. One that is pushed into others takes them along: the hand is at the hindmost
        const way = Math.sign(v - lengths()[s]), all = tuner.all; for (const [k, t] of all) if (ms - t > 60) all.delete(k); all.set(s, ms); if (all.size > 5) { if (left.kind === 'bridge') left.kind = 'rest'; tuner.s = null; return; } if (!way) return;
        if (left.kind === 'bridge' && left.s !== s && ms - left.t < 250 && !(ms - left.first < 40 && way * (v - left.to) < 0)) return; if (left.kind !== 'bridge' || left.s !== s) left.first = ms; Object.assign(left, { kind: 'bridge', s, to: v, t: ms }); tuner.s = s; return;
      }
      const back = right.away; if (what !== 'b') { right.woke = true; right.away = false; right.parked = null; }
      s = clamp(s, 0, 12); const g = right, d = ms - (g.tap ?? -1e9), was = AT; if (what === 'r' && !(g.kind === 'scrape' && d < 200)) AT = Math.max(RING, Math.min(reached(s, wait), seatOf(s, lengths()[s]).x - .2)); if (what === 'p') {
        if (tuner.on) { if (v < .25) return; /* a bridge knocked against another */ if (v > .4 && !(left.kind === 'bridge' && ms - left.t < 400)) tuner.s = s; if (!(g.kind === 'pluck' && Math.abs(d) < SAME) && Math.abs(d) > EVERY) { const group = deal([s]), far = R.now ? over(R.now, ready(group)) : 0; g.tap = ms; Object.assign(g, { kind: 'pluck', group, held: settle(group, lying.k), fired: new Map([[s, ms]]), s, t: ms + (far > .03 ? Math.min(400, 1100 * least(far, FAST.right)) : 0) }); return; } }
        const bare = left.soon?.wait < .2 ? left.soon.group : left.kind === 'pick' && ms - left.t < SAME ? left.group : null; if (bare?.some(q => q.s === s)) { aside = place === undefined ? null : reached(s, place); Object.assign(left, { kind: 'pick', group: bare, snap:left.soon?.snap, s, t: ms }); return; }      // the left hand plucks it
        if (left.soon?.s===s && left.soon.accent && left.soon.wait<.18) {
          const kind = left.soon.accent;
          Object.assign(left,{kind:'accent',accent:kind,s,t:ms,held:accentPose(s,kind),duration:kind==='keshizume'?520:310});
        }
        // A chord can arrive far note first. If neither hand can take it,
        // leave the right hand where the remaining notes are about to sound.
        if (g.wait < .16 && g.motion?.omitted.includes(s)) return;
        g.courtEnd = g.wait<.18 && g.motion?.courtEnd && g.motion.strings.includes(s);
        const rolls = g.kind === 'roll' || g.kind === 'rock', to = reached(s, place); if (!(rolls && d < EVERY && Math.abs(to - was) < .05)) AT = to;      // in a tremolo the finger on the phone runs to and fro, but the wrist stays where it is
        g.tap = ms; const late = Math.abs(AT - was) > .03 ? Math.min(250, 1000 * least(Math.abs(AT - was), FAST.right)) : 0;      // late: the finger came down somewhere else than last time, which the hand cannot know before, so its stroke comes as soon as it is there
        // Look up each actual tap, including the interior of a slide
        // whose blossom disappeared on the very first touch.
        if (g.score && !calm() && !x && !g.trem?.roll.strings.includes(s)) {
          const time = g.score.t + (ms-g.score.ms)/1000;
          const step = scheduled(g.score.plan.sequence, time, s);
          if (step && g.step === step && g.kind === 'figure' && d < SAME && step.strings.length === 2) return;
          if (step && !g.score.used.has(step)) {
            g.score.used.add(step);
            Object.assign(g, { kind:'figure', step, s, t:ms, courtEnd:step.courtEnd, change:null, held:null, group:[step.item], next:null, motion:null, items:[step.item] });
            return;
          }
        }
        const n = g.next, trem = [n, g.trem].find(b => b?.roll?.strings.includes(s))?.roll.strings;
        const pair = trem && rollGroup(trem), known = g.kind !== 'roll' && g.soon && plain(g.soon) && g.soon.notes.some(q => q.s === s);
        // Keep a rapid written repeat distinct from a live tremolo that
        // happens to precede a later note on this string.
        const written = known && g.wait < .045 && g.motion?.strings.includes(s);
        if (x > 0) Object.assign(left, { kind: 'graze', s, t: ms, held: left.soon?.s === s ? left.soon.v : null });
        if (n && (n.lane === s || trem || g.motion?.strings.includes(s))) g.change = g.motion?.change;
        else if (d >= EVERY) g.change = undefined;
        if (d < SAME && g.kind === 'pluck' && g.s !== s && !trem && !n?.slide && (!known || g.group.some(q => mine(q, s)))) {
          if (!g.group.some(q => mine(q, s))) {
            const expanded = deal([...g.group.flatMap(q => q.over === undefined ? [q.s] : [q.s, q.over]), s]);
            if (expanded) { g.group = expanded; g.held = settle(expanded, g.held); }
          }
          g.fired.set(s, ms); g.s = s;
        }      // together with the last one
        else if (g.kind === 'rock' && d < 2 * EVERY && g.group.some(q => q.s === s) && !trem && !known || pair) { const own = ms - (g.kind === 'rock' && g.hits.get(s) || -1e9); Object.assign(g, { every: own > 50 && own < 480 ? own / 2 : own < 1000 ? g.every : EACH / 2, kind: 'rock', group: pair || g.group, fired: new Map([[s, ms]]), hits: new Map([...(g.kind === 'rock' ? g.hits : []), [s, ms]]), s, t: ms }); }      // a trill on two strings: one finger for each, which goes round between two touches of its own string (every: half of that time)
        else if (trem || g.s === s && d < (known ? QUICK : EVERY) && !written) Object.assign(g, { side: g.kind === 'roll' ? -g.side : -1, every: rolls && d < 240 && d > 40 ? d : null, kind: 'roll', s, t: ms });
        else if (n?.slide && n.lane === s || !known && d < EVERY && Math.abs(s - g.s) <= 3 && g.kind !== 'roll') Object.assign(g, { kind: 'sweep', dir: n?.slide?.dir ?? (Math.sign(s - g.s) || 1), s, t: ms });
        else { const own = g.motion?.strings.includes(s) && g.items, group = own ? g.items : deal([s]); Object.assign(g, { kind: 'pluck', odd: !own && !g.soon?.notes.some(q => q.s === s), group, held: own ? g.nextK : settle(group.filter(q => mine(q, s)), lying.k), fired: new Map([[s, ms]]), s, t: ms + late }); if (back && R.now) { const far = over(R.now, ready(group, undefined, g.held)); if (far > .03) g.t = ms + Math.max(late, Math.min(300, 1000 * least(far, FAST.right))); } }
      } else if (what === 'r') {
        const n = g.next?.rub ? g.next : null;
        g.tap = ms;
        if (!(g.kind === 'scrape' && d < 200)) {
          const rub = n ? rubGrip(n) : scrape(s,true);
          const back = n && !rub.one && handMark(n)==='surizume';
          const rubTime = back ? 1000*Math.max(.5,n.notes[0].busy ?? .75)/(g.score?.plan.speed || 1) : 0;
          Object.assign(g, {kind:'scrape',...rub, single:!!n && rub.one, rubTime, change:n && g.motion?.change,t:ms});
        } else if (!g.single && g.one && d < SAME && Math.abs(s-g.s)===1) Object.assign(g,{one:false,s:Math.max(s,g.s)});
      } else if (what === 'b') {
        const writtenPull = v<0 && (g.soon?.pull?.s===s || g.score?.plan.of.some(b =>
          b.pull?.s===s && g.score.t*g.score.plan.speed>=b.t-.15 && g.score.t*g.score.plan.speed<=b.t+b.pull.end+.15));
        const bendNote = v>0 && g.score?.plan.of.find(b=>b.lane===s && b.t<=g.score.t*g.score.plan.speed+.08 &&
          b.t>=g.score.t*g.score.plan.speed-1.6 && ['tamijiru','uuijiru'].includes(handMark(b)));
        const sway = !bendNote && !writtenPull && Math.abs(v)<=SMALL && !presses.has(s) &&
          !(left.kind==='press' && left.s===s && left.semis && ms-left.t<400);
        if (sway && (v || left.kind==='sway' && left.s===s)) {
          Object.assign(left,{kind:'sway',s,semis:v,home:s,t:ms});
          return;
        }
        if (v>0) presses.set(s,v); else presses.delete(s);
        if (!v && presses.size) {
          s = [...presses.keys()].at(-1);
          v = presses.get(s);
        } else if (!v && (left.kind!=='press' || left.s!==s)) return;
        Object.assign(left,{kind:'press',s,semis:v,pressMark:bendNote && handMark(bendNote),pulled:v ? v<0 : left.pulled,home:s,t:ms,
          w:clamp(3/Math.max(.05,x || (v ? pressTime.down : pressTime.up)/1000),14,52)});
      } else if (what === 't') { const soon = left.soon?.s === s ? left.soon.v : null; Object.assign(left, v ? { kind: 'mute', held: stopping(s) } : { kind: 'lie', held: soon ?? grazing(s) }, { s, t: ms, home: s }); left.way = L.now ? Math.min(700, 1000 * least(over(L.now, left.held), FAST.left)) : 0; /* ms until it is there: nobody can know before which string will be touched */ }
    },
    // The little finger on the end bridge: while the hand moves, it stays exactly at its place, and goes to another one in a small hop. lying.hold: 1 when it lies there.
    lie(W, a, ms) {
      const q = lying, dt = clamp((ms - q.ms) / 1000, 0, .1), k = near() ? right.k ?? null : null; q.ms = ms; if (k !== null) { const to = rested(k); if (!q.at || q.hold <= 0) q.at = to; const d = add(to, q.at, -1), l = Math.hypot(...d); q.at = l <= .7 * dt ? to : add(q.at, d, .7 * dt / l); q.k = k; q.way = l; } if (!q.at) return a;
      const e = add([q.at[0], q.at[1], q.at[2] + Math.min(.008, .5 * (q.way ?? 0)) + .006 * (1 - q.hold)], W[0], -1), g = [1, 2, 3].map(i => dot(e, W[i])), b = S.reach(a, 4, g), off = Math.hypot(...add(S.tip(b, 4), g, -1)); q.hold = clamp(q.hold + (k !== null && off < .0025 ? dt / .05 : -dt / .12), 0, 1); if (!q.hold) { q.k = null; return a; } return a.map((v, i) => v + q.hold * (b[i] - v));
    }, lying,
    // the string that the left hand pushes: its number and where the two fingers hold it down
    dent(h) {
      if (left.kind !== 'press' || left.pulled) return null;
      const one = (s, fingers) => {
        const at = fingers.map(f => {
          const q = S.tip(h.a,f);
          const [x,,z] = [0,1,2].map(i=>h.W[0][i]+h.W[1][i]*q[0]+h.W[2][i]*q[1]+h.W[3][i]*q[2]);
          const p = P(s,x);
          return [x,p[1],Math.min(p[2],z)];
        }).sort((a,b)=>a[0]-b[0]);
        return at.some(p=>P(s,p[0])[2]-p[2]>.001) ? {s,at} : null;
      };
      if (presses.size===2 && Math.max(...presses.keys())-Math.min(...presses.keys())===1) {
        const a = one(Math.min(...presses.keys()),[1,2]), b = one(Math.max(...presses.keys()),[0]);
        return a && b ? {...a,second:b} : a ?? b;
      }
      return one(left.s,[1,2]);
    },
    // elbow: where the arm comes from, in the directions of the hand; hands-view.js bends the wrist that way
    at(ms, song) {
      if (ms === told.ms) return told.hands; told.ms = ms; tuner.on = !!song?.tune;      // the same moment again: the same hands
      if (song && !song.tune && away(song)) song = { ...song, blossoms: [] };
      // the body is heavy: it starts to lean a moment before the push, and follows more slowly than the hand
      const soon = song && !calm() && left.kind !== 'press' ? due(song, b => b.push, .35) : null; Body.load = Math.max(0, weight.step([left.kind === 'press' ? loadOf(left.s, left.semis) : soon ? .25 * loadOf(soon.b.push.s, soon.b.push.up) : 0], 11, ms)[0]);
      const [a, wa] = goalR(ms, song), [b, wb] = goalL(ms, song), v = [R.step(a, wa, ms), L.step(b, wb, ms)], T = Body.trunk(v[0], v[1]); return told.hands = v.map((v, i) => { if (!i) S.apart(v.slice(9), (/pluck|rock/.test(right.kind) && ms - right.t < STAY ? right.group : right.items)?.map(q => q.f)).forEach((q, k) => { v[9 + k] = q; }); const W = placed(v, !!i); if (!i) { const a = this.lie(W, v.slice(9), ms); v = [...v.slice(0, 9), ...a]; } const d = add(elbows[i].step(Body.arm(T, W, !!i).elbow, 16, ms), W[0], -1); return { W, bones: S.bones(v.slice(9)), a: v.slice(9), left: !!i, size, elbow: unit([1, 2, 3].map(k => dot(d, W[k]))) }; }); },
  };
}

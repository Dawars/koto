// The gold of a koto with gold dust, seen from as far away as on the big screen. In the game every flake is drawn in the picture of the koto (lacquer.js); from here they are smaller than a dot of the screen, and the koto is a still picture.
// So the few flakes that throw the light into the eye just now are drawn as small stars on top of it. As in the game each lies at its own random angle, the light sways slowly, and a string that is plucked shakes the flakes near it. together-world.js draws them, for WebGL 2 only.
// Everything in metres on the koto: x from its right end, y towards the player, z up.
import { sway } from './lacquer.js'; import { TOPY, woodTop, stringAcross } from './body-view.js'; import { cutBack } from './tail.js'; import { GEOM, SHAPE } from './koto-model.js';
const COUNT = 1250, LONG = GEOM.length, SHARP = 230, SEEN = .05, STRINGS = 13, half = x => .125 * TOPY(x), fract = v => v - Math.floor(v), dice = s => () => (s = s * 48271 % 2147483647) / 2147483647;
// The same clouds of gold as in lacquer.js, so the stars light up where the picture has its gold.
const rnd = (x, y) => { const a = fract(x * .1031 + .07), b = fract(y * .1130 + .07), d = a * (b + 33.33) + b * (a + 33.33); return fract((a + b + 2 * d) * (a + d)); }, step = (a, b, v) => { const f = Math.max(0, Math.min(1, (v - a) / (b - a))); return f * f * (3 - 2 * f); };
const soft = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = step(0, 1, x - i), v = step(0, 1, y - j), row = k => rnd(i, k) * (1 - u) + rnd(i + 1, k) * u; return row(j) * (1 - v) + row(j + 1) * v; };
export const cloud = (x, y) => step(.40, .80, .70 * soft(5 * x + 21.6 * y, 13 * y + 30) + .30 * soft(15 * x + 71, 34 * y + 71));
export const lineOf = stringAcross;      // how far across the koto a string lies
let all = null;      // { at, n: which way it faces, lean: how it lies, big, own: its own number }
export function flakes() {
  if (all) return all; const roll = dice(41); all = []; while (all.length < COUNT) {
    const x = LONG * roll(), w = half(x), v = roll(), side = v < .6 ? 0 : 1 /* the long side towards the player; the other one is not in the picture of the koto */, y = side ? w : w * (2 * roll() - 1), low = SHAPE.low(x), z = side ? low + (woodTop(x, y) - low) * roll() : woodTop(x, y); if (roll() > .18 + .82 * cloud(x, y + z)) continue;
    const far = .24 * Math.sqrt(-2 * Math.log(1 - .96 * roll())), a = 2 * Math.PI * roll(); all.push({ at: [cutBack(x, y), y, z], n: side ? [0, side, 0] : [0, 0, 1], lean: [far * Math.cos(a), far * Math.sin(a)], big: roll() ** 2, own: roll() });
  } return all;
}
// The flakes that shine at this moment, each with how bright (0 to 1). t: seconds; dust: how much gold; from: where the gold begins on the upper side (the picture at the right end covers it) and cloth: on all sides; hits: how much each string rings, 0 to 1.
export function shining({ t, dust = 1, picture = 0, cloth = 0, hits = null }) {
  const [, , X, Y] = sway(1.5 * t), out = []; if (!(dust > 0)) return out; for (const f of flakes()) {
    const [x, y] = f.at; if (f.own > dust || x < cloth || x < picture && f.n[2]) continue; let ring = 0; if (hits) { const s = (y - stringAcross(0)) / (stringAcross(1) - stringAcross(0)), i = Math.floor(s), k = s - i; ring = (hits[i] ?? 0) * (1 - k) + (hits[i + 1] ?? 0) * k; }
    const a = f.lean[0] + X + ring * .11 * Math.sin(21 * t + 90 * f.own), b = f.lean[1] + Y + ring * .11 * Math.sin(17 * t + 230 * f.own), light = Math.exp(-SHARP * (a * a + b * b)) * (1 + .6 * ring); if (light > SEEN) out.push({ f, light: Math.min(1, light) });
  } return out;
}
// How much each string of a koto still rings; shake: when each was plucked, ms.
export const ringing = (shake, ms) => Array.from({ length: STRINGS }, (_, s) => { const t = (ms - (shake?.[s] ?? -1e9)) / 1000; return t >= 0 && t < 3 ? Math.exp(-1.7 * t) : 0; });

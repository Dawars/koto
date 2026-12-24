// Checks of the left end of the koto: everything lies on the wood, the end is cut round, and the ridge is where the sound has it. node test/tail.test.mjs
import { tail, cutBack, ridges, TONES } from '../tail.js'; import { woodTop, TOPY, onString } from '../body-view.js'; import { GEOM, NS, tuningLengths } from '../koto-model.js';
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const { at, idx, tone, parts } = tail(), half = x => TOPY(x) / 8, ridge = GEOM.headX + GEOM.total;
ok(at.flat().every(Number.isFinite) && idx.every(i => i < at.length) && tone.length === at.length && tone.every(t => TONES[t]), `${idx.length / 3} triangles with known colours`);
ok(parts.every(([t, a, b], i) => b > a && a === (parts[i - 1]?.[2] ?? 0) && idx.slice(a, b).every(k => tone[k] === t)) && parts.at(-1)[2] === idx.length, 'the parts follow each other without a gap');
{ const [, , n] = parts[0], rest = [...new Set(idx.slice(n))].map(i => at[i]); ok(rest.every(([x, y, z]) => Math.abs(y) > half(x) - 1e-6 || z > woodTop(x, y) + .001 && z < woodTop(x, y) + .025), 'all of it lies just above the wood'); ok(rest.every(([x, y]) => x > ridge - .02 && x < cutBack(GEOM.length, y) + .002), 'nothing sticks out over the end'); }
ok(cutBack(GEOM.length, 0) === GEOM.length && Math.abs(GEOM.length - cutBack(GEOM.length, half(GEOM.length)) - .03) < 1e-9 && [0, .5, 1.2, 1.6].every(x => cutBack(x, .12) === x), 'the corners are cut back 3 cm, the rest stays as it is');
ok(Math.abs(GEOM.length - ridge - .25) < .005 /* real ones 22 to 23 cm: the 2 cm that are missing at the player's end, see headX in koto-model.js */ && ridges()[1][0] === ridge && ridges().every(([x, w]) => w > half(x)), `the left ridge stands ${(100 * (GEOM.length - ridge)).toFixed(1)} cm from the end and reaches both edges`);
{ const L = tuningLengths('hirajoshi'); ok(L.every((l, s) => Math.abs(onString(s, l, ridge)[2] - woodTop(ridge, onString(s, l, ridge)[1]) - .016) < 1e-6) && GEOM.headX + GEOM.maxL < ridge - .1 && L.length === NS, 'the strings meet the ridge, and no bridge can reach it'); }
console.log(fails ? `${fails} FAILED` : 'all checks passed'); process.exit(fails ? 1 : 0);

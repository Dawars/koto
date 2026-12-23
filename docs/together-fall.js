// A bridge that falls over while somebody tunes, on the big screen of "Together" (on the phone: mishaps.js). It tips, lies there with its string straight from end to end, and stands up again when the player has put it back.
import { GEOM } from './koto-model.js'; import { JI } from './ji.js'; import { createLoose, jiPose, leanAt } from './loose.js'; import { loose as hidden, onString, stringAcross } from './body-view.js'; import { t as tr } from './texts.js';
const RISE = 260, ease = u => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); }; let layer = null; const loose3d = stage => { if (!layer || layer.lost) layer = createLoose(stage.plain); return layer; };
// down: string -> { dir: to which side, t0: when it begins, up: since when it stands up again }. ms: the clock of draw().
export function createFall({ calm, clock = () => performance.now(), view = loose3d }) {
  const down = new Map(); let stage = null, due = []; const show = () => { if (stage?.L) stage.lengths([...stage.L]); }, later = (f, ms) => due.push(setTimeout(f, ms));
  return {
    get busy() { return [...down.values()].some(d => d.up || clock() - d.t0 < 400); }, get any() { return down.size > 0; },
    fall(at, s, dir, wait = 0) { stage = at; const drawn = !!view(stage); down.set(s, { dir: dir < 0 ? -1 : 1, t0: clock() + wait, up: 0 }); if (drawn) hidden.gone.add(s); show(); later(() => { if (!down.has(s) || down.get(s).up) return; hidden.down.add(s); show(); stage.burst(s, 'missed', tr('mishap.boom'), GEOM.headX + stage.L[s]); for (let k = 0; k < 13; k++) later(() => { stage.shake[k] = clock(); }, 22 * Math.abs(k - s)); }, 40 + wait); },
    stand(s) { const d = down.get(s); if (!d || d.up) return; d.up = clock(); hidden.down.delete(s); show(); later(() => { down.delete(s); hidden.gone.delete(s); show(); }, calm() ? 0 : RISE + 20); },
    clear() { due.forEach(clearTimeout); due = []; if (!down.size) return; down.clear(); hidden.gone.clear(); hidden.down.clear(); show(); stage = null; },
    draw(o, A, ms) { if (A !== stage || !down.size) return; const things = [...down].map(([s, { dir, t0, up }]) => { const t = (ms - t0) / 1000, lean = up ? Math.PI / 2 * (1 - ease((ms - up) / RISE)) : calm() ? (t > 0 ? Math.PI / 2 : 0) : leanAt(t); return { s, shape: `ji ${JI.kindOf[s]}`, ...jiPose(s, A.L[s], lean, dir) }; }); view(A)?.paint(o, { things, cam: A.camera(A.W, A.H), w: A.W, h: A.H, ratio: A.D, lengths: A.L });
      for (const [s, { dir, t0, up }] of down) if (!up && ms - t0 > 250) { const x = GEOM.headX + A.L[s], [a, b] = A.project([x + dir * .03, stringAcross(s), onString(s, A.L[s], x)[2] - .012]); for (const [c, w] of [['rgba(38,16,40,.75)', 6], ['#fff7ee', 3]]) { o.strokeStyle = c; o.lineWidth = w; o.beginPath(); o.arc(a, b, Math.max(20, A.W * .017), 0, 7); o.stroke(); } }      // a ring, as on the phone: from a distance the bridge is small
    },
  };
}

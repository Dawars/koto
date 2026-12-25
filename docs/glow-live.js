// The live glow of the big screen of "Play together", on the page's side: one helper (glow-worker.js) for each live koto, fed with what its sound thread sees of the wood. glow-bake.js lays the
// picture on the koto. Which koto glows from the sound just now, and why not if it does not, is decided in together.js (stored).
import { binary } from './binary.js'; import { WAVE, NS } from './koto-model.js'; import { W, H, NC } from './glow-worker.js';
export const SLOW = 28, GONE = 600, SOFT = 30;      // SLOW: ms for one picture; there are 43 until the next. GONE: ms without news after which the wood counts as still (a koto that is silent tells nothing). SOFT: ms in which the picture follows the sound
// ear(f, keep): begins to listen to one koto, and with null ends it; give(a): returns the memory of a look. ctx(): the audio clock; late(): seconds until what the sound thread calculates now is heard.
export function createEar({ ear, give, ctx, late, body }) {
  let worker = null, on = false, busy = 0, keep = null, heard = -1e9; const list = [], now = new Float32Array(3 * NC), goal = new Float32Array(3 * NC), cv = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = cv.getContext('2d'), pic = g.createImageData(W, H), q = { took: 0, mesh: true, get slow() { return q.took > SLOW; } }; let before = 0;
  const hear = m => { if (!on || !m.mesh || busy > 3 || document.hidden) { q.mesh = m.mesh !== false; give(m.look); return; } q.mesh = true; busy++; worker.postMessage({ look: m.look, K: m.K, t: m.t, fs: ctx().sampleRate, wave: WAVE, loops: 4 * NS, harmonics: WAVE / 2 - 8 }, [m.look.buffer]); };
  const start = async () => { const b = (await body()).slice(0); if (worker) return; worker = new Worker(`glow-worker.js${globalThis.VERSION ?? ''}`, { type: 'module' }); worker.onerror = e => { console.warn('live glow:', e.message); q.took = 1e9; }; worker.onmessage = ({ data: m }) => { if (m.keep) { keep = m.keep; if (on) ear(hear, keep); return; } busy--; give(m.look); q.took += (m.took - q.took) * (q.took ? .08 : 1); list.push(m); if (list.length > 60) list.shift(); }; worker.postMessage({ body: b }, [b]); };
  q.use = v => { if (v === on) return; on = v; if (!on) { ear(null); list.length = 0; now.fill(0); goal.fill(0); heard = -1e9; } else if (keep) ear(hear, keep); else start().catch(e => { console.warn('live glow:', e.message); q.took = 1e9; }); };
  // The glow at this moment: a small canvas, false while the wood is still, or null as long as nothing has come from the sound yet.
  q.at = ms => {
    const t = ctx().currentTime - late(); while (list.length && list[0].t <= t) { goal.set(list.shift().pic); heard = ms; } if (heard < 0) return null; if (ms - heard > GONE) goal.fill(0); const k = 1 - Math.exp(-Math.min(200, ms - before) / SOFT); before = ms; let sum = 0; for (let i = 0; i < now.length; i++) sum += now[i] += (goal[i] - now[i]) * k; if (sum < NC * .4) return false;
    const d = pic.data; for (let i = 0, p = 0; p < 4 * NC; i += 3, p += 4) { const m = Math.max(now[i], now[i + 1], now[i + 2]); d[p] = m ? 255 * now[i] / m : 0; d[p + 1] = m ? 255 * now[i + 1] / m : 0; d[p + 2] = m ? 255 * now[i + 2] / m : 0; d[p + 3] = m; } g.putImageData(pic, 0, 0); return cv;
  };
  q.close = () => { on = false; ear(null); worker?.terminate(); worker = null; };
  return q;
}
let file = null; export const glowBody = () => file ??= binary('body-glow').catch(e => { file = null; throw e; });

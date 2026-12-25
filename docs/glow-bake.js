// The glow on the wood where it is not worked out live: the still and the flat koto, and every koto of the big screen in together.html. Loaded only there.
// What each string lights up was worked out beforehand on the simulated koto (tools/bake_glow.mjs, glow.png and glow.json): the same resonances and colours as the live
// glow of body-view.js, at the brightest moment of a note, then fading as the note does. What it cannot show: bridges moved for a song, strings ringing along with each other. On the big screen the glow comes live from the sound instead where it can (A.lights).
// The light is added to the wood (plus-lighter), as body-view.js does, on a canvas of its own at half the dots: it is soft anyway, and so weak graphics chips are spared.
import { woodTop } from './body-view.js';
const ver = globalThis.VERSION ?? '', SOFT = .5, NX = 12, NY = 2; let data = null;
const load = () => data ??= Promise.all([fetch(`glow.json${ver}`).then(r => r.json()), new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `glow.png${ver}`; })]);

// How strong the glow of string s is, t seconds after its pluck, against the moment baked: as the note fades (glow.json), after a short rise.
export const strength = ({ key, step, loud }, s, t) => { const L = loud[s], i = t / step, a = Math.floor(i); if (t < 0 || a >= L.length - 1) return 0; return Math.min(1, t / .03, (L[a] + (L[a + 1] - L[a]) * (i - a)) / L[Math.round(key / step)]); };

// How much of each string's glow shows when several glow at once: as light simply added, thirteen would be white from end to end (four already in places). sum: of their strengths.
export const share = sum => sum > 1 ? sum ** -.8 : 1;

// A: the stage (game-stage.js): its camera (project), size and plucks (shake). top: its upper canvas; the glow goes just below it. rim(): the outline of the wood.
export async function glowLayer(A, top, rim, calm) {
  const [J, pic] = await load(), { w: W, h: H, long: LONG, wide: WIDE } = J, strip = Object.assign(document.createElement('canvas'), { width: W, height: H }), s2 = strip.getContext('2d'), c = document.createElement('canvas'), g = c.getContext('2d');
  c.style.cssText = `position:absolute;inset:0;width:100%;height:100%;pointer-events:none;display:none;mix-blend-mode:${CSS.supports?.('mix-blend-mode', 'plus-lighter') ? 'plus-lighter' : 'screen'}`; top.before(c);
  let shown = false; const at = (x, y) => A.project([x, y, woodTop(x, Math.max(-WIDE, Math.min(WIDE, y)))]);
  // Lays the strip on one triangle: t = three corners, each [x, y] in the strip and [x, y] on the screen.
  const lay = t => { const [[u0, v0, x0, y0], [u1, v1, x1, y1], [u2, v2, x2, y2]] = t, du1 = u1 - u0, dv1 = v1 - v0, du2 = u2 - u0, dv2 = v2 - v0, k = 1 / (du1 * dv2 - du2 * dv1), a = (x1 - x0) * dv2 - (x2 - x0) * dv1, b = (y1 - y0) * dv2 - (y2 - y0) * dv1, cc = (x2 - x0) * du1 - (x1 - x0) * du2, d = (y2 - y0) * du1 - (y1 - y0) * du2;
    g.save(); g.setTransform(SOFT, 0, 0, SOFT, 0, 0); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x2, y2); g.closePath(); g.clip(); const A_ = a * k, B = b * k, C = cc * k, D = d * k;
    g.setTransform(SOFT * A_, SOFT * B, SOFT * C, SOFT * D, SOFT * (x0 - A_ * u0 - C * v0), SOFT * (y0 - B * u0 - D * v0)); g.drawImage(strip, 0, 0); g.restore(); };
  return {
    draw(ms) {
      s2.clearRect(0, 0, W, H); s2.globalCompositeOperation = 'lighter'; const all = !A.view && !calm.matches && A.look ? A.shake.map((t, s) => strength(J, s, (ms - t) / 1000)) : [], k = share(all.reduce((a, b) => a + b, 0)); let any = false; const live = calm.matches ? null : A.lights?.(ms) ?? null;      // lights: the glow from the sound of this moment (glow-live.js); false while the wood is still, null when there is none
      if (live !== null) { if (live) { any = true; s2.globalAlpha = 1; s2.drawImage(live, 0, 0, W, H); } } else for (let s = 0; s < all.length; s++) { if (all[s] < .02) continue; any = true; s2.globalAlpha = all[s] * k; s2.drawImage(pic, 0, s * H, W, H, 0, 0, W, H); }
      if (!any) { if (shown) { c.style.display = 'none'; shown = false; } return; }
      const w = Math.round(A.W * SOFT), h = Math.round(A.H * SOFT); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } else g.clearRect(0, 0, w, h);
      if (!shown) { c.style.display = ''; shown = true; } g.save(); g.setTransform(SOFT, 0, 0, SOFT, 0, 0); g.clip(rim()); g.globalCompositeOperation = 'lighter';
      // The top of the wood in pieces, two triangles each, and the strip laid on every triangle exactly (a canvas can only stretch evenly). They are added up,
      // so where two soft edges meet they make one whole: no seams.
      for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { const u = [i, i + 1].map(k => k * W / NX), v = [j, j + 1].map(k => k * H / NY), xy = (a, b) => at(LONG * u[a] / W, WIDE * (2 * v[b] / H - 1));
        const c = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => [u[a], v[b], ...xy(a, b)]); for (const t of [[c[0], c[1], c[2]], [c[1], c[3], c[2]]]) lay(t); }
      g.restore();
    },
    close() { c.remove(); },
  };
}

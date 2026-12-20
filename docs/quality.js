// "Show graphics and sound details": says whether the high quality or the optimized way is in use, and why. In the settings, or with ?debug=1 in the address. Stays on in this browser until switched off.
import { stepTime, SLOW, alive } from './quick.js'; import { EASY } from './sound.js'; import { showCommit } from './settings.js';
export const ALL = 691, REASONS = {
  asked: () => 'The address asks for the optimized way (light=1).',
  'no WebAssembly': () => 'This browser has no fast WebAssembly (with SIMD), which the live sound needs.',
  'no sound thread': s => s.secure ? 'This browser cannot calculate sound in the background (AudioWorklet).' : 'The address is not secure (https), so the browser blocks live sound and 3D.',
  chosen: () => 'You chose this in the settings.',
  'stored notes': () => 'The moving glow needs the live sound, and the settings ask for stored notes.',
  stopped: s => `The browser closed the game by itself last time (${s.where}), so it now runs in the optimized way.`,
  'stopped twice': s => `The browser closed the game by itself twice (last time: ${s.where}), so it now runs without 3D.`,
  'slow JavaScript': s => `JavaScript is slow here: ${s.step.toFixed(0)} ns per step, the limit is ${SLOW}. Its compiler (JIT) is probably off.`,
};
// s: what is in use; why and whySound: the reasons from quick.js. Gives [level, words] for graphics and sound, and the reasons for anything that is not high quality.
export function describe(s) {
  const why = [], quiet = s.whySound ?? s.why, graphics = !s.ready ? ['', 'Loading'] : s.live ? ['High quality', 'live 3D koto with moving glow (WebGPU)'] : s.still ? ['Optimized', 'still 3D koto with simple glow (WebGL)'] : ['Minimal', 'flat drawing, no 3D'];
  const K = s.count ?? (s.few || ALL), live = K >= ALL ? ['High quality', `calculated live, all ${ALL} resonances`] : s.few && K >= s.few ? ['High quality for phones', `calculated live, the ${K} of ${ALL} resonances heard most`] : ['Optimized', `calculated live, only ${K} of ${ALL} resonances`];
  const sound = s.silent ? ['None', 'this browser blocks sound'] : s.soft || quiet ? ['Optimized', 'stored notes'] : live;
  for (const w of new Set([s.why, quiet])) if (w) why.push(REASONS[w](s)); if (quiet) { /* said already */ } else if (s.soft) why.push('The live sound was too slow, so the game changed to stored notes.'); else if (s.few && K < s.few) why.push(s.saving && K >= EASY ? 'To save battery, fewer resonances are calculated.' : 'The sound took too long, so fewer resonances are calculated.');
  if (s.ready && !s.live && !s.why) why.push(s.gpu ? 'The live 3D view could not start.' : s.secure ? 'This browser has no WebGPU for the live 3D view.' : 'The address is not secure (https), so the browser blocks the live 3D view.');
  return { graphics, sound, why };
}
export function qualityView({ st, stage, sound, saving = () => '', way, few, touch, root, slot, box, build, keep, wake }) {
  const panel = Object.assign(document.createElement('div'), { className: 'quality', id: 'quality' }), px = document.createElement('dl'); panel.append(px); let timer = 0, seen = 0, from = 0, step = 0;
  const rows = () => {
    const t = performance.now(), rate = from ? Math.round(1000 * seen / (t - from)) : 0; seen = 0; from = t; const s = { why: way.graphics, whySound: way.sound, few, step, where: alive?.where, saving: saving(), count: sound.count, soft: sound.light, silent: sound.silent, ready: stage.ready, live: !!stage.view, still: !!stage.pic, gpu: !!navigator.gpu, secure: isSecureContext }, d = describe(s), cv = document.querySelector('#koto3d canvas'), took = stage.view?.pace?.took;
    const say = ([a, b]) => a ? `${a}: ${b}` : b, full = stage.D * stage.W, sharp = cv && cv.width && s.live ? Math.min(100, Math.round(100 * cv.width / full)) : 100, out = [['Graphics', say(d.graphics)], ['Picture', `${Math.round(full)} × ${Math.round(full * stage.H / stage.W)} dots, ${sharp < 99 ? `koto at ${sharp}% sharpness to keep up` : s.saving ? 'a little softer' : 'full sharpness'}, ${rate} pictures a second${took > 0 ? ` (graphics chip ${took.toFixed(1)} ms)` : ''}`], ['Sound', say(d.sound) + (sound.ctx || s.silent ? '' : ' (starts with your first tap)')]];
    if (sound.work !== undefined && !s.soft) out.push(['Sound work', `${Math.round(100 * sound.work)}% of the time available`]); if (s.saving) out.push(['Saving battery', s.saving]); if (d.why.length) out.push(['Why', d.why.join(' ')]); if (!build.hidden) out.push(['Version', build.querySelector('a').textContent]); return out;
  };
  const show = () => { const home = st.mode === 'menu' ? slot() : root; if (panel.parentNode !== home) home.append(panel); px.replaceChildren(...rows().flatMap(([a, b]) => [Object.assign(document.createElement('dt'), { textContent: a }), Object.assign(document.createElement('dd'), { textContent: b })])); };
  const set = on => { clearInterval(timer); timer = 0; from = 0; box.checked = on; sound.report(on); if (on) { step ||= stepTime(); showCommit(build); show(); timer = setInterval(show, 1000); wake(); } else panel.remove(); };
  box.onchange = () => { keep.set('game-details', box.checked ? 'yes' : 'no'); set(box.checked); }; set(new URLSearchParams(location.search).get('debug') === '1' || keep.get('game-details', 'no') === 'yes'); return { seen() { seen++; }, show() { if (timer) show(); } };
}

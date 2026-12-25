// "Show graphics and sound details": says whether the high quality or the optimized way is in use, and why. In the settings, or with ?debug=1 in the address. Stays on in this browser until switched off.
import { stepTime, SLOW, alive } from './quick.js'; import { EASY } from './sound.js'; import { RESONANCES } from './koto-model.js'; import { showCommit } from './settings.js'; import { t as tr, num } from './texts.js';
const WHERE = { loading: 'details.where.loading', 'while starting': 'details.where.starting', 'in the menu': 'details.where.menu', 'while playing': 'details.where.playing' }, place = w => WHERE[w] ? tr(WHERE[w]) : w;      // what alive.js has noted
export const ALL = RESONANCES, REASONS = {
  asked: () => tr('details.why.asked'),
  'no WebAssembly': () => tr('details.why.wasm'),
  'no sound thread': s => tr(s.secure ? 'details.why.thread' : 'details.why.insecure'),
  chosen: () => tr('saver.chosen'),
  'stored notes': () => tr('details.why.notes'),
  'no live sound': () => tr('details.why.still'),
  stopped: s => tr('details.why.stopped', { where: place(s.where) }),
  'stopped twice': s => tr('details.why.twice', { where: place(s.where) }),
  'slow JavaScript': s => tr('details.why.slow', { step: s.step.toFixed(0), limit: SLOW }),
  'for the sound': () => tr('details.why.picture'),
};
// How far each way is from the full calculation: the mean difference of the loud third-octave bands in dB, over 13 strings, Sakura and Rokudan (README, "Levels of the sound").
const OFF = { live: [[60, 1.3], [180, .8], [289, .5], [ALL, 0]], stored: 2.2, simple: 4 };
export const offBy = K => { const t = OFF.live; if (K >= ALL) return 0; if (K <= 60) return t[0][1]; const i = t.findIndex(([n]) => K <= n), [a, x] = t[i - 1], [b, y] = t[i]; return x + (y - x) * (K - a) / (b - a); };
// The last changes, the newest first: when, what, and why.
const CAUSE = { battery: 'details.why.battery', late: 'details.why.late', spare: 'details.why.spare', slow: 'details.why.changed', 'no body': 'details.why.body', picture: 'details.why.picture' };
export const changes = (levels, most = 4) => levels.slice(-most).reverse().map(q => `${q.at.toLocaleTimeString([], { hour12: false })} ${q.way === 'still' ? tr('details.still3d') : q.way === 'live' && q.n === undefined ? tr('details.live3d') : q.way === 'simple' ? tr('details.simple') : q.way === 'stored' ? tr('details.stored') : q.n >= ALL ? tr('details.all', { all: ALL }) : tr('details.few', { n: q.n, all: ALL })}${CAUSE[q.why] ? `. ${tr(CAUSE[q.why])}` : ''}`);
// s: what is in use; why and whySound: the reasons from quick.js. Gives [level, words] for graphics and sound, and the reasons for anything that is not high quality.
export function describe(s) {
  const why = [], quiet = s.whySound ?? s.why, graphics = !s.ready ? ['', tr('details.loading')] : s.live ? [tr('details.high'), tr('details.live3d')] : s.still ? [tr('details.optimized'), tr('details.still3d')] : [tr('details.minimal'), tr('details.flat')];
  const K = s.count ?? (s.few || ALL), live = s.simple ? [tr('details.minimal'), tr('details.simple')] : K >= ALL ? [tr('details.high'), tr('details.all', { all: ALL })] : s.few && K >= s.few ? [tr('details.phone'), tr('details.most', { n: K, all: ALL })] : [tr('details.optimized'), tr('details.few', { n: K, all: ALL })];
  const sound = s.silent ? [tr('details.none'), tr('details.blocked')] : s.soft || quiet ? [tr('details.optimized'), tr('details.stored')] : live;
  for (const w of new Set([s.why, quiet])) if (w) why.push(REASONS[w](s)); if (quiet) { /* said already */ } else if (s.simple || s.lack) why.push(tr('details.why.body')); else if (s.soft) why.push(tr('details.why.changed')); else if (s.few && K < s.few) why.push(tr(s.saving && K >= EASY ? 'details.why.battery' : 'details.why.late'));
  if (s.ready && !s.live && !s.why) why.push(tr(s.gpu ? 'details.why.no3d' : s.secure ? 'details.why.webgpu' : 'details.why.insecure3d'));
  return { graphics, sound, why, off: s.silent ? null : s.soft || quiet ? OFF.stored : s.simple ? OFF.simple : offBy(K) };
}
export function qualityView({ st, stage, sound, saving = () => '', way, few, touch, root, slot, box, build, keep, wake }) {
  const panel = Object.assign(document.createElement('div'), { className: 'quality', id: 'quality' }), px = document.createElement('dl'); panel.append(px); let timer = 0, seen = 0, from = 0, step = 0;
  const rows = () => {
    const t = performance.now(), rate = from ? Math.round(1000 * seen / (t - from)) : 0; seen = 0; from = t; const s = { why: way.graphics, whySound: way.sound, few, step, where: alive?.where, saving: saving(), count: sound.count, simple: sound.simple, lack: sound.levels?.at(-1)?.why === 'no body', soft: sound.light, silent: sound.silent, ready: stage.ready, live: !!stage.view, still: !!stage.pic, gpu: !!navigator.gpu, secure: isSecureContext }, d = describe(s), cv = document.querySelector('#koto3d canvas'), took = stage.view?.pace?.took;
    const say = ([a, b]) => a ? `${a}: ${b}` : b, full = stage.D * stage.W, sharp = cv && cv.width && s.live ? Math.min(100, Math.round(100 * cv.width / full)) : 100, out = [[tr('set.graphics'), say(d.graphics)], [tr('details.picture'), tr('details.size', { w: Math.round(full), h: Math.round(full * stage.H / stage.W), sharp: sharp < 99 ? tr('details.less', { pct: sharp }) : tr(s.saving ? 'details.soft' : 'details.sharp'), rate }) + (took > 0 ? tr('details.chip', { ms: took.toFixed(1) }) : '')], [tr('set.sound'), say(d.sound) + (sound.ctx || s.silent ? '' : tr('details.firstTap'))]];
    if (sound.work !== undefined && !s.soft) out.push([tr('details.work'), tr('details.workText', { pct: Math.round(100 * sound.work) })]); if (d.off !== null) out.push([tr('details.near'), d.off ? tr(d.off < 1 ? 'details.nearText' : 'details.farText', { db: num(+d.off.toFixed(1)) }) : tr('details.nearFull')]); { const all = [...sound.levels ?? [], ...way.turns ?? []].sort((a, b) => a.at - b.at); if (all.length > 1) out.push([tr('details.changes'), changes(all).join(' · ')]); } if (s.saving) out.push([tr('details.saving'), s.saving]); if (d.why.length) out.push([tr('details.why'), d.why.join(tr('join.text'))]); if (!build.hidden) out.push([tr('set.version'), build.querySelector('a').textContent]);
    const n = st.players?.numbers(); out.push([tr('details.counter'), n ? tr('details.counts', { visits: num(n.visits), songs: num(n.songs), playing: num(n.playing) }) : tr(st.players ? 'details.silent' : 'details.uncounted')]); return out;      // always, also zeros: the menu shows them only when there is something to show
  };
  const show = () => { const home = st.mode === 'menu' ? slot() : root; if (panel.parentNode !== home) home.append(panel); px.replaceChildren(...rows().flatMap(([a, b]) => [Object.assign(document.createElement('dt'), { textContent: a }), Object.assign(document.createElement('dd'), { textContent: b })])); };
  const set = on => { clearInterval(timer); timer = 0; from = 0; box.checked = on; sound.report(on); if (on) { step ||= stepTime(); showCommit(build); show(); timer = setInterval(show, 1000); wake(); } else panel.remove(); };
  box.onchange = () => { keep.set('game-details', box.checked ? 'yes' : 'no'); set(box.checked); }; set(new URLSearchParams(location.search).get('debug') === '1' || keep.get('game-details', 'no') === 'yes'); return { seen() { seen++; }, show() { if (timer) show(); } };
}
